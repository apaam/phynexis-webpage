#!/usr/bin/env python3
"""Generate the shipped-skill index from product repositories.

Reads each product's committed skill directory with `git archive`, computes the
same digest used by the product pack scripts, and writes
src/data/generated/skills.json plus a hash entry in .lock.json.

Run after sync_products.py (it reads the generated status data for versions).
"""

from __future__ import annotations

import argparse
import hashlib
import io
import json
import re
import subprocess
import sys
import tarfile
import tempfile
import textwrap
from datetime import datetime, timezone
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS = ROOT / "scripts" / "products.yaml"
OUT = ROOT / "src" / "data" / "generated"
STATUS = OUT / "status.json"
LOCK = OUT / ".lock.json"
SKIP_PARTS = {".git", "__pycache__", ".DS_Store", ".pytest_cache"}


def now_iso() -> str:
    return (
        datetime.now(timezone.utc)
        .replace(microsecond=0)
        .isoformat()
        .replace("+00:00", "Z")
    )


def git(repo: Path, *args: str) -> str:
    result = subprocess.run(
        ["git", "-C", str(repo), *args],
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        raise RuntimeError(result.stderr.strip() or f"git {' '.join(args)} failed")
    return result.stdout


def archive_skill(repo: Path, ref: str, skill_dir: str, dest: Path) -> Path:
    data = subprocess.run(
        ["git", "-C", str(repo), "archive", ref, "--", skill_dir],
        capture_output=True,
        check=True,
    ).stdout
    with tarfile.open(fileobj=io.BytesIO(data)) as tar:
        tar.extractall(dest, filter="data")
    return dest / skill_dir


def compute_digest(skill_dir: Path) -> str:
    h = hashlib.sha256()
    files = sorted(
        p
        for p in skill_dir.rglob("*")
        if p.is_file() and not any(part in SKIP_PARTS for part in p.parts)
    )
    for path in files:
        rel = path.relative_to(skill_dir).as_posix()
        h.update(rel.encode("utf-8"))
        h.update(b"\0")
        h.update(str(path.stat().st_size).encode("ascii"))
        h.update(b"\0")
        h.update(path.read_bytes())
        h.update(b"\0")
    return "sha256:" + h.hexdigest()


def parse_skill(skill_dir: Path) -> dict[str, object]:
    text = (skill_dir / "SKILL.md").read_text(encoding="utf-8", errors="replace")
    front = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    meta_text = front.group(1) if front else ""
    try:
        meta = yaml.safe_load(meta_text) or {}
    except yaml.YAMLError:
        meta = {}
    name = str(meta.get("name") or skill_dir.name)
    triggers = len(meta.get("triggers") or [])
    description = str(meta.get("description") or "")
    description = re.sub(r"[*_`>#]", "", description)
    description = re.sub(r"\s+", " ", description).strip()
    description = textwrap.shorten(description, width=220, placeholder="…")
    lower = text.lower()
    references = skill_dir / "references"
    ref_count = (
        sum(1 for p in references.rglob("*") if p.is_file())
        if references.is_dir()
        else 0
    )
    checks = {
        "triggers": triggers > 0,
        "install": ("install" in lower) or ("安装" in text),
        "discovery": ("--help" in text) or ("dir()" in text) or ("help(" in text),
        "examples": ("examples" in lower) or ("算例" in text),
        "troubleshooting": ("troubleshoot" in lower)
        or ("排错" in text)
        or ("故障" in text),
        "docs": ("apaam.github.io/phynexis-webpage" in text) or ("llms.txt" in text),
        "feedback": ("issues/new" in text)
        or ("反馈" in text)
        or ("feedback" in lower),
    }
    return {
        "name": name,
        "description": description,
        "triggers": triggers,
        "references": ref_count,
        "checks": checks,
        "passed": sum(1 for value in checks.values() if value),
        "total": len(checks),
    }


def last_updated(repo: Path, ref: str, skill_dir: str) -> str:
    try:
        return git(repo, "log", "-1", "--format=%cs", ref, "--", skill_dir).strip()
    except RuntimeError:
        return ""


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--only", help="comma-separated product ids")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    if not STATUS.is_file():
        raise SystemExit("run sync_products.py first: status.json is missing")
    status = json.loads(STATUS.read_text())
    versions = {
        item["id"]: item.get("version", {}).get("display", "")
        for item in status.get("products", [])
    }
    config = yaml.safe_load(PRODUCTS.read_text()) or {}
    wanted = None
    if args.only:
        wanted = {item.strip() for item in args.only.split(",") if item.strip()}

    skills = []
    for cfg in config.get("products", []):
        product_id = cfg["id"]
        if wanted is not None and product_id not in wanted:
            continue
        skill_dir = cfg.get("skill_dir")
        if not skill_dir:
            continue
        repo = (ROOT / cfg["local_path"]).expanduser().resolve()
        ref = cfg.get("ref", "main")
        with tempfile.TemporaryDirectory() as tmp:
            extracted = archive_skill(repo, ref, skill_dir, Path(tmp))
            info = parse_skill(extracted)
            digest = compute_digest(extracted)
        version = versions.get(product_id, "")
        entry = {
            "product": product_id,
            "product_label": cfg.get("label", product_id),
            "skill_product": cfg.get("skill_product", ""),
            "skill": info["name"],
            "version": version,
            "install_as": cfg.get("skill_install_as", info["name"]),
            "digest": digest,
            "description": info["description"],
            "triggers": info["triggers"],
            "references": info["references"],
            "checks": info["checks"],
            "passed": info["passed"],
            "total": info["total"],
            "docs": cfg.get("skill_docs", ""),
            "source": skill_dir,
            "updated": last_updated(repo, ref, skill_dir),
        }
        skills.append(entry)
        print(
            f"{product_id}: {entry['skill']} {version} "
            f"{entry['passed']}/{entry['total']} checks",
            file=sys.stderr,
        )

    if args.dry_run:
        print(json.dumps(skills, ensure_ascii=False, indent=2))
        return 0

    payload = {
        "schema_version": 1,
        "generated_at": now_iso(),
        "skills": skills,
    }
    text = json.dumps(payload, ensure_ascii=False, indent=2, sort_keys=True) + "\n"
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "skills.json").write_text(text)
    if LOCK.is_file():
        lock = json.loads(LOCK.read_text())
        lock.setdefault("files", {})["skills.json"] = hashlib.sha256(
            text.encode("utf-8")
        ).hexdigest()
        LOCK.write_text(
            json.dumps(lock, ensure_ascii=False, indent=2, sort_keys=True) + "\n"
        )
    print(f"wrote {len(skills)} skills", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
