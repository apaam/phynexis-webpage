#!/usr/bin/env python3
"""Generate agent-facing artifacts after the Docusaurus build.

Outputs into the build directory:
  llms.txt           curated index for LLM agents
  llms-full.txt      full Markdown text of every documentation page
  docs-index.json    machine-readable page index
  raw/docs/...       raw Markdown/MDX sources

Run via `npm run build`; this script only uses the standard library.
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
from datetime import datetime, timezone
from pathlib import Path

SITE = "https://apaam.github.io/phynexis-webpage"
ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
ZH_DOCS = ROOT / "i18n" / "zh" / "docusaurus-plugin-content-docs" / "current"
STATUS = ROOT / "src" / "data" / "generated" / "status.json"
FEEDBACK = "https://github.com/apaam/phynexis-webpage/issues/new?template=docs-skill-gap.yml"
SKIP_PARTS = {".git", "__pycache__", ".DS_Store", ".pytest_cache"}


def now_iso() -> str:
    return (
        datetime.now(timezone.utc)
        .replace(microsecond=0)
        .isoformat()
        .replace("+00:00", "Z")
    )


def parse_frontmatter(text: str) -> tuple[dict[str, str], str]:
    match = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not match:
        return {}, text
    meta: dict[str, str] = {}
    for line in match.group(1).splitlines():
        if ":" not in line or line[:1].isspace():
            continue
        key, value = line.split(":", 1)
        meta[key.strip()] = value.strip().strip("\"'")
    return meta, text[match.end() :]


def first_paragraph(body: str) -> str:
    """Extract a short description when frontmatter has none."""
    lines: list[str] = []
    in_code = False
    for line in body.splitlines():
        stripped = line.strip()
        if stripped.startswith("```"):
            in_code = not in_code
            continue
        if in_code:
            continue
        if not stripped:
            if lines:
                break
            continue
        if stripped.startswith(("#", "|", ">", "![")):
            continue
        lines.append(stripped)
        if len(" ".join(lines)) > 220:
            break
    text = " ".join(lines)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"[`*_#>]", "", text)
    return re.sub(r"\s+", " ", text).strip()[:180]


def route_for(path: Path) -> str:
    rel = path.relative_to(DOCS).as_posix()
    if rel in ("index.md", "index.mdx"):
        return "/docs/"
    if rel.endswith("/index.md") or rel.endswith("/index.mdx"):
        return "/docs/" + rel.rsplit("/", 1)[0] + "/"
    stem = re.sub(r"\.mdx?$", "", rel)
    return "/docs/" + stem + "/"


def raw_url_for(path: Path) -> str:
    return "/raw/docs/" + path.relative_to(DOCS).as_posix()


def zh_raw_url_for(path: Path) -> str:
    return "/raw/zh/docs/" + path.relative_to(DOCS).as_posix()


def section_for(route: str) -> str:
    parts = route.strip("/").split("/")
    return parts[1] if len(parts) > 1 else "docs"


def product_for(route: str) -> str:
    if route.startswith(("/docs/manual/", "/docs/python-api/", "/docs/showcase/")):
        return "phynexis"
    return "family"


def updated_for(path: Path) -> str:
    rel = path.relative_to(ROOT).as_posix()
    try:
        out = subprocess.run(
            ["git", "-C", str(ROOT), "log", "-1", "--format=%cs", "--", rel],
            capture_output=True,
            text=True,
            check=True,
        ).stdout.strip()
        return out
    except Exception:  # noqa: BLE001 - metadata is best effort
        return ""


def load_versions() -> dict[str, str]:
    if not STATUS.is_file():
        return {}
    data = json.loads(STATUS.read_text())
    return {
        item["id"]: item.get("version", {}).get("display", "")
        for item in data.get("products", [])
    }


def write_llms_txt(build: Path, versions: dict[str, str]) -> None:
    version_line = ", ".join(
        f"{name} {value}" for name, value in versions.items() if value
    )
    lines = [
        "# Phynexis",
        "",
        "> Phynexis is a particle engine family: the engine (NetDEM + CFD–DEM), "
        "the Hetu graph editor, and the Heshi viewer. This file is the agent "
        "entry point for the technical documentation site.",
        "",
        f"Latest documented versions: {version_line or 'see /status/'}.",
        "",
        "## Start",
        "",
        f"- [Start here]({SITE}/start/): role-based entry for newcomers, daily users, developers, and evaluators.",
        f"- [Products]({SITE}/products/): the product family and current versions.",
        f"- [Development status]({SITE}/status/): what works now, milestones, and known issues.",
        f"- [Release notes]({SITE}/releases/): what changed in each release.",
        "",
        "## Documentation",
        "",
        f"- [Manual]({SITE}/docs/manual/): install, run, concepts, and troubleshooting.",
        f"- [Python API]({SITE}/docs/python-api/): classes, methods, and signatures.",
        f"- [Examples & Gallery]({SITE}/docs/showcase/): runnable cases and visual results.",
        f"- [Download]({SITE}/docs/download/): installers, PDFs, and packages.",
        f"- [About]({SITE}/docs/about/): contact, licensing, and acknowledgements.",
        "",
        "## For agents",
        "",
        f"- [Agent guide]({SITE}/agents/): protocol, version checks, and skill installation.",
        f"- [Shipped skills]({SITE}/skills/): skills bundled with each product.",
        f"- [docs-index.json]({SITE}/docs-index.json): every page with title, description, English and Chinese URLs.",
        f"- [llms-full.txt]({SITE}/llms-full.txt): full English text of the documentation.",
        f"- [AGENTS.md]({SITE}/AGENTS.md): short protocol for agents.",
        "",
        "## Languages",
        "",
        f"- English documentation: {SITE}/docs/",
        f"- Chinese documentation: {SITE}/zh/docs/",
        "- `docs-index.json` carries `zh_url` and `zh_raw_url` when a Chinese mirror exists.",
        "- `/raw/zh/docs/...` serves the Chinese Markdown source.",
        "",
        "## Feedback",
        "",
        f"- [Report a documentation or skill gap]({FEEDBACK}).",
        "",
    ]
    (build / "llms.txt").write_text("\n".join(lines), encoding="utf-8")


def write_full(build: Path, entries: list[dict[str, str]]) -> None:
    parts = [
        "# Phynexis documentation — full text",
        "",
        f"Source: {SITE}/  Generated: {now_iso()}",
        "",
    ]
    for entry in entries:
        path = DOCS / entry["source"]
        _, body = parse_frontmatter(path.read_text(errors="ignore"))
        parts.extend(
            [
                f"## {entry['title']}",
                "",
                f"URL: {entry['url']}",
                f"Raw: {entry['raw_url']}",
                "",
                body.strip(),
                "",
                "---",
                "",
            ]
        )
    (build / "llms-full.txt").write_text("\n".join(parts), encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build-dir", type=Path, required=True)
    args = parser.parse_args()
    build = args.build_dir.resolve()
    if not build.is_dir():
        raise SystemExit(f"build directory does not exist: {build}")

    versions = load_versions()
    entries: list[dict[str, str]] = []
    raw_root = build / "raw" / "docs"
    zh_raw_root = build / "raw" / "zh" / "docs"

    for path in sorted(DOCS.rglob("*")):
        if path.suffix not in (".md", ".mdx") or not path.is_file():
            continue
        if any(part in SKIP_PARTS for part in path.parts):
            continue
        text = path.read_text(errors="ignore")
        meta, body = parse_frontmatter(text)
        route = route_for(path)
        title = meta.get("title") or path.stem.replace("-", " ").title()
        description = meta.get("description") or first_paragraph(body)
        product = product_for(route)
        entry = {
            "title": title,
            "description": description,
            "url": f"{SITE}{route}",
            "raw_url": f"{SITE}{raw_url_for(path)}",
            "source": path.relative_to(DOCS).as_posix(),
            "section": section_for(route),
            "product": product,
            "version": versions.get(product, ""),
            "updated": updated_for(path),
        }
        zh_path = ZH_DOCS / path.relative_to(DOCS)
        if zh_path.is_file():
            entry["zh_url"] = f"{SITE}/zh{route}"
            entry["zh_raw_url"] = f"{SITE}{zh_raw_url_for(path)}"
            zh_target = zh_raw_root / path.relative_to(DOCS)
            zh_target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(zh_path, zh_target)
        entries.append(entry)
        target = raw_root / path.relative_to(DOCS)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, target)

    index = {
        "site": SITE,
        "generated_at": now_iso(),
        "languages": ["en", "zh"],
        "versions": versions,
        "feedback_url": FEEDBACK,
        "pages": entries,
    }
    (build / "docs-index.json").write_text(
        json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    write_llms_txt(build, versions)
    write_full(build, entries)
    # The Chinese /zh/agent pages link to these endpoints under the locale path;
    # serve the same English artifacts there so the links resolve.
    zh_build = build / "zh"
    if zh_build.is_dir():
        for name in ("llms.txt", "llms-full.txt", "docs-index.json"):
            shutil.copy2(build / name, zh_build / name)
    print(
        f"[agent-docs] {len(entries)} pages; "
        f"llms.txt, llms-full.txt, docs-index.json, raw/docs/"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
