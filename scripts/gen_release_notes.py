#!/usr/bin/env python3
"""Build public release notes from git tags and conventional commit subjects.

The output is deliberately terse: version, date, and grouped summaries. Commit
hashes, authors, file paths, and merge commits never leave this module.
"""

from __future__ import annotations

import argparse
import fnmatch
import json
import re
import subprocess
from pathlib import Path
from typing import Any

import yaml

COMMIT_RE = re.compile(
    r"^(?P<type>[A-Za-z]+)(?:\((?P<scope>[^)]*)\))?(?P<breaking>!)?:\s*(?P<summary>.+)$"
)
SECTION_BY_TYPE = {"feat": "features", "fix": "fixes", "perf": "performance"}
DEFAULT_TYPES = ["feat", "fix", "perf"]
DEFAULT_EXCLUDES = [
    "ci",
    "build",
    "release",
    "deploy",
    "license",
    "infra",
    "internal",
    "policy",
]


def git(repo: Path, *args: str) -> str:
    """Run git in `repo` and return stdout."""
    return subprocess.run(
        ["git", "-C", str(repo), *args],
        check=True,
        capture_output=True,
        text=True,
    ).stdout


def list_tags(repo: Path, pattern: str = "v*") -> list[tuple[str, str]]:
    """Return (tag, date) pairs, newest first, filtered by a glob."""
    out = git(
        repo,
        "for-each-ref",
        "--sort=-creatordate",
        "--format=%(refname:short)%09%(creatordate:short)",
        "refs/tags",
    )
    tags: list[tuple[str, str]] = []
    for line in out.splitlines():
        if not line.strip():
            continue
        name, _, date = line.partition("\t")
        if fnmatch.fnmatch(name, pattern):
            tags.append((name, date))
    return tags


def tag_date(repo: Path, tag: str) -> str | None:
    """Return the committer date of the commit a tag points at."""
    try:
        value = git(repo, "log", "-1", "--format=%cs", tag).strip()
    except subprocess.CalledProcessError:
        return None
    return value or None


def commits_between(
    repo: Path, older: str | None, newer: str, limit: int = 200
) -> list[str]:
    """Return commit subjects in `older..newer`, newest first."""
    revision_range = f"{older}..{newer}" if older else newer
    out = git(
        repo,
        "log",
        "--no-merges",
        "--format=%s",
        f"--max-count={limit}",
        revision_range,
    )
    return [line.strip() for line in out.splitlines() if line.strip()]


def parse_subject(subject: str) -> tuple[str, str, bool, str] | None:
    """Parse `type(scope)!: summary`; return None for non-conventional subjects."""
    match = COMMIT_RE.match(subject)
    if not match:
        return None
    return (
        match.group("type").lower(),
        (match.group("scope") or "").strip().lower(),
        bool(match.group("breaking")),
        match.group("summary").strip(),
    )


def filter_subjects(
    subjects: list[str],
    public_types: list[str] | None,
    exclude_scopes: list[str] | None,
) -> dict[str, list[str]]:
    """Group public commit subjects into features, fixes, and performance."""
    types = {value.lower() for value in (public_types or DEFAULT_TYPES)}
    excluded = {value.lower() for value in (exclude_scopes or DEFAULT_EXCLUDES)}
    sections: dict[str, list[str]] = {
        "features": [],
        "fixes": [],
        "performance": [],
    }
    seen: set[tuple[str, str]] = set()
    for subject in subjects:
        parsed = parse_subject(subject)
        if not parsed:
            continue
        commit_type, scope, _, summary = parsed
        if commit_type not in types:
            continue
        if scope and scope in excluded:
            continue
        section = SECTION_BY_TYPE.get(commit_type)
        if not section or not summary:
            continue
        summary = re.sub(r"\s+P[0-3]\b", "", summary).rstrip(".")
        summary = summary[0].upper() + summary[1:]
        key = (section, summary)
        if key in seen:
            continue
        seen.add(key)
        sections[section].append(summary)
    return {name: items for name, items in sections.items() if items}


def display_from_tag(tag: str) -> str:
    """Trim the `v` prefix and release suffixes for display."""
    value = tag[1:] if tag.startswith("v") else tag
    for suffix in ("-release", "-beta", "-alpha", "-rc"):
        if value.endswith(suffix):
            value = value[: -len(suffix)]
    return value


def build_auto(
    repo: Path,
    status_cfg: dict[str, Any],
    tag_pattern: str,
    max_releases: int,
) -> dict[str, Any]:
    """Generate releases from tags and conventional commits."""
    changelog = status_cfg.get("changelog") or {}
    public_types = changelog.get("public_types")
    exclude_scopes = changelog.get("exclude_scopes")
    tags = list_tags(repo, tag_pattern)[:max_releases]
    releases: list[dict[str, Any]] = []
    for index, (tag, date) in enumerate(tags):
        older = tags[index + 1][0] if index + 1 < len(tags) else None
        sections = filter_subjects(
            commits_between(repo, older, tag), public_types, exclude_scopes
        )
        if not sections:
            continue
        releases.append(
            {
                "version": display_from_tag(tag),
                "tag": tag,
                "date": date,
                "sections": sections,
            }
        )

    in_progress = None
    if changelog.get("show_unreleased") and tags:
        sections = filter_subjects(
            commits_between(repo, tags[0][0], "HEAD"),
            public_types,
            exclude_scopes,
        )
        if sections:
            in_progress = {name: items[:10] for name, items in sections.items()}

    return {"releases": releases, "in_progress": in_progress}


def build_curated(
    status_cfg: dict[str, Any], version_cfg: dict[str, Any]
) -> dict[str, Any]:
    """Generate releases from hand-written entries in status.yaml."""
    notes = status_cfg.get("release_notes") or {}
    notes_zh = status_cfg.get("release_notes_zh") or {}
    default_date = version_cfg.get("date")
    display = version_cfg.get("display")
    releases: list[dict[str, Any]] = []
    for version, entry in notes.items():
        sections = {
            name: entry[name]
            for name in ("features", "fixes", "performance")
            if entry.get(name)
        }
        entry_zh = notes_zh.get(version) or {}
        sections_zh = {
            name: entry_zh[name]
            for name in ("features", "fixes", "performance")
            if entry_zh.get(name)
        }
        release = {
            "version": str(version),
            "tag": None,
            "date": entry.get("date")
            or (default_date if display == str(version) else None),
            "sections": sections,
        }
        if sections_zh:
            release["sections_zh"] = sections_zh
        releases.append(release)
    releases.sort(key=lambda item: item.get("date") or "", reverse=True)
    return {"releases": releases, "in_progress": None}


def build_product_releases(
    repo: Path, status_cfg: dict[str, Any], tag_pattern: str
) -> dict[str, Any]:
    """Return {mode, releases, in_progress} for one product."""
    version_cfg = status_cfg.get("version") or {}
    changelog = status_cfg.get("changelog") or {}
    mode = changelog.get("mode", "auto")
    if mode == "curated":
        return {"mode": "curated", **build_curated(status_cfg, version_cfg)}
    return {
        "mode": "auto",
        **build_auto(
            repo,
            status_cfg,
            version_cfg.get("tag_pattern") or tag_pattern,
            int(changelog.get("max_releases", 10)),
        ),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", required=True, type=Path)
    parser.add_argument("--status", required=True, type=Path)
    parser.add_argument("--tag-pattern", default="v*")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    status_cfg = yaml.safe_load(args.status.read_text()) or {}
    result = build_product_releases(args.repo, status_cfg, args.tag_pattern)
    if args.json:
        print(json.dumps(result, indent=2, ensure_ascii=False, sort_keys=True))
    else:
        for release in result["releases"]:
            print(f"{release['version']} ({release.get('date') or 'undated'})")
            for name, items in release["sections"].items():
                for item in items:
                    print(f"  {name}: {item}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
