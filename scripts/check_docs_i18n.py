#!/usr/bin/env python3
"""Check that every documentation page has a Chinese mirror.

Compares docs/ with i18n/zh/docusaurus-plugin-content-docs/current/ and checks
that code fences, link targets, and frontmatter titles survive translation.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
ZH = ROOT / "i18n" / "zh" / "docusaurus-plugin-content-docs" / "current"

LINK_RE = re.compile(r"\[[^\]]*\]\(([^)]+)\)")
IMAGE_RE = re.compile(r"!\[[^\]]*\]\(([^)]+)\)")


def parse_title(text: str) -> str:
    match = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not match:
        return ""
    title = re.search(r"^title:\s*(.+)$", match.group(1), re.M)
    return title.group(1).strip().strip("\"'") if title else ""


def link_targets(text: str) -> set[str]:
    return {
        match.strip()
        for match in LINK_RE.findall(text)
        if not match.startswith(("http://", "https://", "#"))
    }


def main() -> int:
    problems: list[str] = []
    pages = sorted(
        p for p in DOCS.rglob("*") if p.is_file() and p.suffix in (".md", ".mdx")
    )
    for source in pages:
        rel = source.relative_to(DOCS)
        target = ZH / rel
        if not target.is_file():
            problems.append(f"missing Chinese mirror: {rel.as_posix()}")
            continue
        source_text = source.read_text(errors="ignore")
        target_text = target.read_text(errors="ignore")
        if parse_title(source_text) and not parse_title(target_text):
            problems.append(f"{rel.as_posix()}: Chinese mirror has no title")
        if source_text.count("```") != target_text.count("```"):
            problems.append(f"{rel.as_posix()}: code fence count differs")
        source_links = link_targets(source_text) - link_targets(target_text)
        if source_links:
            problems.append(
                f"{rel.as_posix()}: link targets missing in Chinese: "
                + ", ".join(sorted(source_links)[:4])
            )
        if not re.search(r"[一-鿿]", target_text):
            problems.append(f"{rel.as_posix()}: Chinese mirror has no CJK text")

    if problems:
        for problem in problems:
            print(f"error: {problem}", file=sys.stderr)
        print(f"{len(problems)} translation problem(s)", file=sys.stderr)
        return 1

    print(f"ok: {len(pages)} pages with Chinese mirrors", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
