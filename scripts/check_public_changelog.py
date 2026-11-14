#!/usr/bin/env python3
"""Reject internal details from the generated public data.

Generated pages are public. This gate runs before the build and fails on
absolute paths, private addresses, infrastructure hostnames, credential
material, and non-HTTPS URLs. Add a narrow allowlist entry here only when a
term is genuinely part of the public product vocabulary.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any, Iterator

ROOT = Path(__file__).resolve().parent.parent
GENERATED = ROOT / "src" / "data" / "generated"

PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    (
        "absolute path",
        re.compile(r"(?:/Users/|/home/|/srv/|[A-Za-z]:\\\\)", re.IGNORECASE),
    ),
    (
        "private address",
        re.compile(
            r"\b(?:100\.64\.\d{1,3}\.\d{1,3}"
            r"|127\.0\.\d{1,3}\.\d{1,3}"
            r"|10\.\d{1,3}\.\d{1,3}\.\d{1,3}"
            r"|192\.168\.\d{1,3}\.\d{1,3}"
            r"|169\.254\.\d{1,3}\.\d{1,3}"
            r"|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b"
        ),
    ),
    ("known host", re.compile(r"\b159\.75\.\d{1,3}\.\d{1,3}\b")),
    (
        "infrastructure host",
        re.compile(
            r"\b(?:gitea|tailscale|ts-xiaohe|ts-linux-ws|ts-mac|dufs|systemd|nginx)\b",
            re.IGNORECASE,
        ),
    ),
    ("infrastructure term", re.compile(r"\b(?:vps|ssh|sudo)\b", re.IGNORECASE)),
    (
        "secret material",
        re.compile(
            r"(?:BEGIN [A-Z ]*PRIVATE KEY"
            r"|\bghp_[A-Za-z0-9]{20,}"
            r"|\bgithub_pat_[A-Za-z0-9_]{20,}"
            r"|\bsk-[A-Za-z0-9]{20,})"
        ),
    ),
    (
        "credential wording",
        re.compile(
            r"\b(?:api[ _-]?token|access[ _-]?token|password|secret)\b",
            re.IGNORECASE,
        ),
    ),
    (
        "license internals",
        re.compile(r"\blicense[ _-]?(?:key|server|file)\b", re.IGNORECASE),
    ),
    ("non-https url", re.compile(r"\bhttp://", re.IGNORECASE)),
    ("email", re.compile(r"\b[\w.+-]+@[\w-]+\.[\w.]+\b")),
]


def walk(value: Any, path: str = "") -> Iterator[tuple[str, str]]:
    """Yield (json path, string) pairs for every string in a document."""
    if isinstance(value, dict):
        for key, child in value.items():
            child_path = f"{path}.{key}" if path else str(key)
            yield from walk(child, child_path)
    elif isinstance(value, list):
        for index, child in enumerate(value):
            yield from walk(child, f"{path}[{index}]")
    elif isinstance(value, str):
        yield path, value


def main() -> int:
    hits: list[tuple[str, str, str, str]] = []
    for name in ("status.json", "releases.json"):
        path = GENERATED / name
        if not path.is_file():
            print(f"error: missing {path.relative_to(ROOT)}", file=sys.stderr)
            return 1
        data = json.loads(path.read_text())
        for json_path, text in walk(data):
            for label, pattern in PATTERNS:
                if pattern.search(text):
                    hits.append((name, json_path, label, text))

    if hits:
        for name, json_path, label, text in hits:
            print(
                f"error: {name}:{json_path}: {label}: {text}",
                file=sys.stderr,
            )
        print(
            "Generated public data contains internal details; "
            "fix the source status.yaml or release_notes and re-sync.",
            file=sys.stderr,
        )
        return 1

    print("ok: generated public data is clean", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
