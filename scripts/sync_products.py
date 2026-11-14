#!/usr/bin/env python3
"""Aggregate product status and release notes into the site's data files.

The script reads committed state from each product checkout (`git show`), never
the working tree, so uncommitted work cannot leak into the public site. It
writes three files under src/data/generated/ and leaves network access and
authentication entirely outside CI.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import sys
from datetime import date, datetime, timezone
from datetime import date as Date
from datetime import datetime as DateTime
from pathlib import Path
from typing import Any

import yaml
from jsonschema import Draft7Validator, FormatChecker

import gen_release_notes as release_notes

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS = ROOT / "scripts"
OUT = ROOT / "src" / "data" / "generated"
STATUS_SCHEMA = SCRIPTS / "schemas" / "status.schema.json"


def git(repo: Path, *args: str, check: bool = True) -> str:
    """Run git in `repo` and return stdout."""
    result = subprocess.run(
        ["git", "-C", str(repo), *args],
        capture_output=True,
        text=True,
    )
    if check and result.returncode != 0:
        message = result.stderr.strip() or f"git {' '.join(args)} failed"
        raise RuntimeError(message)
    return result.stdout


def read_committed(repo: Path, ref: str, path: str) -> str:
    """Read a file from the committed tree at `ref`."""
    return git(repo, "show", f"{ref}:{path}")


def json_safe(value: Any) -> Any:
    """Turn YAML dates into ISO strings so JSON Schema sees plain values."""
    if isinstance(value, dict):
        return {str(key): json_safe(child) for key, child in value.items()}
    if isinstance(value, list):
        return [json_safe(child) for child in value]
    if isinstance(value, (Date, DateTime)):
        return value.isoformat()
    return value


def file_date(repo: Path, ref: str, path: str) -> str | None:
    """Return the last commit date that touched `path` at `ref`."""
    value = git(repo, "log", "-1", "--format=%cs", ref, "--", path, check=False)
    return value.strip() or None


def validate_status(data: dict[str, Any], product_id: str) -> None:
    """Validate a product status file against the shared schema."""
    schema = json.loads(STATUS_SCHEMA.read_text())
    validator = Draft7Validator(schema, format_checker=FormatChecker())
    errors = sorted(validator.iter_errors(data), key=lambda error: list(error.path))
    if errors:
        details = "; ".join(
            f"{'/'.join(map(str, error.path)) or '<root>'}: {error.message}"
            for error in errors[:5]
        )
        raise ValueError(details)
    if data["product"]["id"] != product_id:
        raise ValueError(
            f"product.id is {data['product']['id']}, expected {product_id}"
        )


def derive_version(
    data: dict[str, Any],
    repo: Path,
    ref: str,
    status_path: str,
    tag_pattern: str,
) -> dict[str, Any]:
    """Return the display version, tag, date, and where the values came from."""
    version_cfg = data.get("version") or {}
    display = version_cfg.get("display")
    tag = version_cfg.get("latest_tag")
    tag_date = None
    if tag:
        tag_date = release_notes.tag_date(repo, tag)
    elif not display:
        # Only infer a tag when the status file does not name the version.
        # An explicit display wins over an old or unrelated tag.
        tags = release_notes.list_tags(
            repo, version_cfg.get("tag_pattern") or tag_pattern
        )
        if tags:
            tag, tag_date = tags[0]

    if not display:
        display = release_notes.display_from_tag(tag) if tag else "unversioned"

    date_value = (
        version_cfg.get("date")
        or tag_date
        or data.get("updated")
        or file_date(repo, ref, status_path)
    )
    source = "status" if version_cfg.get("display") or version_cfg.get("date") else (
        "tag" if tag else "none"
    )
    return {
        "display": display,
        "tag": tag,
        "date": date_value,
        "source": source,
    }


def normalize(
    data: dict[str, Any],
    cfg: dict[str, Any],
    repo: Path,
    ref: str,
    revision: str,
) -> dict[str, Any]:
    """Project a product status file into the public status shape."""
    product = data["product"]
    status_path = cfg["status_path"]
    entry: dict[str, Any] = {
        "id": product["id"],
        "label": product["label"],
        "label_zh": product.get("label_zh"),
        "order": product["order"],
        "channel": product["channel"],
        "summary": product["summary"],
        "summary_zh": product.get("summary_zh"),
        "version": derive_version(
            data,
            repo,
            ref,
            status_path,
            cfg.get("tag_pattern", "v*"),
        ),
        "platforms": data.get("platforms", []),
        "milestone": data.get("milestone"),
        "features": data["features"],
        "known_issues": data.get("known_issues", []),
        "links": data["links"],
        "updated": data.get("updated") or file_date(repo, ref, status_path),
        "sync": {
            "ok": True,
            "last_success": date.today().isoformat(),
        },
        "source": {
            "ref": ref,
            "revision": revision[:12],
            "private": True,
        },
    }
    return {key: value for key, value in entry.items() if value is not None}


def load_json(path: Path) -> Any:
    """Load JSON, returning None when the file does not exist."""
    if not path.exists():
        return None
    return json.loads(path.read_text())


def dump_json(value: Any) -> str:
    """Serialize with a stable layout so hashes are reproducible."""
    return json.dumps(value, indent=2, ensure_ascii=False, sort_keys=True) + "\n"


def sha256_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def now_iso() -> str:
    return (
        datetime.now(timezone.utc)
        .replace(microsecond=0)
        .isoformat()
        .replace("+00:00", "Z")
    )


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--products", type=Path, default=SCRIPTS / "products.yaml")
    parser.add_argument("--only", help="comma-separated product ids")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    config = yaml.safe_load(args.products.read_text()) or {}
    entries_cfg = config.get("products") or []
    wanted = None
    if args.only:
        wanted = {item.strip() for item in args.only.split(",") if item.strip()}

    previous_status = load_json(OUT / "status.json") or {}
    previous_releases = load_json(OUT / "releases.json") or {}
    previous_lock = load_json(OUT / ".lock.json") or {}
    previous_entries = {
        item["id"]: item for item in previous_status.get("products", [])
    }
    previous_release_entries = previous_releases.get("products", {})
    previous_lock_entries = previous_lock.get("products", {})

    entries: dict[str, dict[str, Any]] = {}
    release_entries: dict[str, dict[str, Any]] = {}
    lock_entries: dict[str, dict[str, Any]] = {}
    failures = 0

    for cfg in entries_cfg:
        product_id = cfg["id"]
        if wanted is not None and product_id not in wanted:
            if product_id in previous_entries:
                entries[product_id] = previous_entries[product_id]
            if product_id in previous_release_entries:
                release_entries[product_id] = previous_release_entries[product_id]
            if product_id in previous_lock_entries:
                lock_entries[product_id] = previous_lock_entries[product_id]
            continue

        repo = (ROOT / cfg["local_path"]).expanduser().resolve()
        ref = cfg.get("ref", "main")
        try:
            if not (repo / ".git").exists():
                raise RuntimeError(f"not a git checkout: {repo}")
            revision = git(repo, "rev-parse", ref).strip()
            data = json_safe(
                yaml.safe_load(read_committed(repo, ref, cfg["status_path"]))
            )
            if not isinstance(data, dict):
                raise ValueError("status file must be a mapping")
            validate_status(data, product_id)
            entry = normalize(data, cfg, repo, ref, revision)
            releases = release_notes.build_product_releases(
                repo,
                data,
                cfg.get("tag_pattern", "v*"),
            )
            entries[product_id] = entry
            release_entries[product_id] = {
                "label": data["product"]["label"],
                **releases,
            }
            lock_entries[product_id] = {
                "ref": ref,
                "revision": revision[:12],
            }
            print(
                f"{product_id}: {entry['version']['display']} "
                f"({len(releases['releases'])} releases)",
                file=sys.stderr,
            )
        except Exception as exc:  # noqa: BLE001 - report per product, keep going
            failures += 1
            previous = previous_entries.get(product_id)
            if previous:
                kept = dict(previous)
                kept["sync"] = {
                    "ok": False,
                    "last_success": previous.get("sync", {}).get("last_success", ""),
                }
                entries[product_id] = kept
                if product_id in previous_release_entries:
                    release_entries[product_id] = previous_release_entries[product_id]
                if product_id in previous_lock_entries:
                    lock_entries[product_id] = previous_lock_entries[product_id]
            print(f"warning: {product_id}: {exc}", file=sys.stderr)

    generated_at = now_iso()
    products = sorted(entries.values(), key=lambda item: item.get("order", 999))
    status_obj = {
        "schema_version": 1,
        "generated_at": generated_at,
        "products": products,
    }
    releases_obj = {
        "schema_version": 1,
        "generated_at": generated_at,
        "products": release_entries,
    }
    status_text = dump_json(status_obj)
    releases_text = dump_json(releases_obj)
    lock_obj = {
        "schema_version": 1,
        "generated_at": generated_at,
        "products": lock_entries,
        "files": {
            "status.json": sha256_text(status_text),
            "releases.json": sha256_text(releases_text),
        },
    }

    if args.dry_run:
        for entry in products:
            print(
                f"{entry['id']}: {entry['version']['display']} "
                f"{entry['channel']} ({entry['updated']})"
            )
        return 2 if failures else 0

    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "status.json").write_text(status_text)
    (OUT / "releases.json").write_text(releases_text)
    (OUT / ".lock.json").write_text(dump_json(lock_obj))
    print(
        f"wrote {len(products)} products; {failures} failed",
        file=sys.stderr,
    )
    if failures and failures == len([c for c in entries_cfg if wanted is None or c["id"] in wanted]):
        return 1
    return 2 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
