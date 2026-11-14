#!/usr/bin/env python3
"""Validate the committed files under src/data/generated/.

The site build never touches product repositories. This check is the contract
between `make sync-products` and CI: the JSON must match the schemas, the lock
file hashes must match the files, and every docs link must resolve locally.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path
from typing import Any

import yaml
from jsonschema import Draft7Validator, FormatChecker

ROOT = Path(__file__).resolve().parent.parent
GENERATED = ROOT / "src" / "data" / "generated"
SCHEMAS = ROOT / "scripts" / "schemas"
PRODUCTS = ROOT / "scripts" / "products.yaml"
DOCS = ROOT / "docs"
PAGES = ROOT / "src" / "pages"


def warn(message: str) -> None:
    prefix = "::warning::" if os.environ.get("GITHUB_ACTIONS") else "warning:"
    print(f"{prefix} {message}", file=sys.stderr)


def load_json(path: Path) -> Any:
    return json.loads(path.read_text())


def validate_schema(value: Any, schema_path: Path, label: str) -> list[str]:
    schema = load_json(schema_path)
    validator = Draft7Validator(schema, format_checker=FormatChecker())
    problems: list[str] = []
    for error in sorted(validator.iter_errors(value), key=lambda item: list(item.path)):
        path = "/".join(map(str, error.path)) or "<root>"
        problems.append(f"{label}: {path}: {error.message}")
    return problems


def route_exists(route: str) -> bool:
    """Return True when a site path maps to a local docs or page file."""
    clean = route.split("#", 1)[0].split("?", 1)[0]
    if clean.startswith("/docs/"):
        relative = clean[len("/docs/") :].strip("/")
        base = DOCS / relative if relative else DOCS
        candidates = [
            base.with_suffix(".md"),
            base.with_suffix(".mdx"),
            base / "index.md",
            base / "index.mdx",
        ]
        return any(candidate.is_file() for candidate in candidates)
    if clean in {"/products/", "/status/", "/releases/"}:
        name = clean.strip("/")
        return (PAGES / name / "index.tsx").is_file() or (
            PAGES / f"{name}.tsx"
        ).is_file()
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--max-age-days", type=int, default=60)
    parser.add_argument("--strict", action="store_true")
    args = parser.parse_args()

    problems: list[str] = []
    status_path = GENERATED / "status.json"
    releases_path = GENERATED / "releases.json"
    skills_path = GENERATED / "skills.json"
    lock_path = GENERATED / ".lock.json"
    for path in (status_path, releases_path, skills_path, lock_path):
        if not path.is_file():
            print(f"error: missing {path.relative_to(ROOT)}", file=sys.stderr)
            return 1

    status = load_json(status_path)
    releases = load_json(releases_path)
    skills = load_json(skills_path)
    lock = load_json(lock_path)
    config = yaml.safe_load(PRODUCTS.read_text()) or {}
    configured = {item["id"] for item in config.get("products", [])}

    problems += validate_schema(
        status, SCHEMAS / "generated_status.schema.json", "status.json"
    )
    problems += validate_schema(
        releases, SCHEMAS / "generated_releases.schema.json", "releases.json"
    )
    problems += validate_schema(
        skills, SCHEMAS / "generated_skills.schema.json", "skills.json"
    )

    status_ids = {item["id"] for item in status.get("products", [])}
    release_ids = set(releases.get("products", {}).keys())
    skill_ids = {item["product"] for item in skills.get("skills", [])}
    lock_ids = set(lock.get("products", {}).keys())
    for label, values in (
        ("status.json", status_ids),
        ("releases.json", release_ids),
        ("skills.json", skill_ids),
        (".lock.json", lock_ids),
    ):
        if values != configured:
            missing = sorted(configured - values)
            extra = sorted(values - configured)
            if missing:
                problems.append(f"{label}: missing products {missing}")
            if extra:
                problems.append(f"{label}: unknown products {extra}")

    status_versions = {
        item["id"]: item.get("version", {}).get("display", "")
        for item in status.get("products", [])
    }
    for skill in skills.get("skills", []):
        product = skill.get("product", "<unknown>")
        if skill.get("version") != status_versions.get(product):
            problems.append(
                f"skills.json: {product} skill version {skill.get('version')!r} "
                f"does not match product version {status_versions.get(product)!r}"
            )
        if not skill.get("install_as"):
            problems.append(f"skills.json: {product} has no install_as name")
        if skill.get("passed", 0) < skill.get("total", 1):
            missing = [
                key for key, value in skill.get("checks", {}).items() if not value
            ]
            warn(
                f"{product}: shipped skill is incomplete; missing {missing}"
            )

    for name, digest in (lock.get("files") or {}).items():
        path = GENERATED / name
        if not path.is_file():
            problems.append(f".lock.json: references missing {name}")
            continue
        actual = sha256(path.read_bytes()).hexdigest()
        if actual != digest:
            problems.append(
                f"{name}: sha256 mismatch; run `make sync-products` and commit the result"
            )

    generated_at = status.get("generated_at")
    try:
        timestamp = datetime.fromisoformat(generated_at.replace("Z", "+00:00"))
    except (AttributeError, ValueError):
        problems.append("status.json: generated_at is not an ISO timestamp")
        timestamp = None
    if timestamp is not None:
        age = (datetime.now(timezone.utc) - timestamp).days
        if args.max_age_days and age > args.max_age_days:
            message = (
                f"product data is {age} days old "
                f"(limit {args.max_age_days}); run `make sync-products`"
            )
            if args.strict:
                problems.append(message)
            else:
                warn(message)

    for entry in status.get("products", []):
        product_id = entry.get("id", "<unknown>")
        for key in ("docs", "download", "release_notes"):
            route = (entry.get("links") or {}).get(key)
            if route and not route_exists(route):
                problems.append(
                    f"{product_id}: links.{key} does not resolve: {route}"
                )
        for feature in entry.get("features", []):
            route = feature.get("docs")
            if route and not route_exists(route):
                problems.append(
                    f"{product_id}: feature docs does not resolve: {route}"
                )
        if not (entry.get("sync") or {}).get("ok", True):
            warn(f"{product_id}: last sync failed; the page shows previous data")

    if problems:
        for problem in problems:
            print(f"error: {problem}", file=sys.stderr)
        return 1

    print(
        f"ok: {len(configured)} products, generated {generated_at}",
        file=sys.stderr,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
