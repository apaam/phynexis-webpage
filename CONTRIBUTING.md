# Contributing

This repository publishes the Phynexis technical site at
<https://apaam.github.io/phynexis-webpage/>. It is a public site: treat everything you
commit as visible to users outside the team.

## Where content lives

| What you want to change | Edit here | How it reaches the site |
|---|---|---|
| Manual, examples, tutorials, gallery prose | `docs/` in this repository | Pull request to `apaam/phynexis-webpage` |
| Product version, stage, feature matrix, milestone, known issues | `<product-repo>/docs/status.yaml` | Pull request to the product repository, then sync |
| Release history | Git tags and conventional commit subjects, or `release_notes` in `status.yaml` | Generated during sync |
| Pages, navigation, styles | `src/`, `docusaurus.config.ts` | Pull request to `apaam/phynexis-webpage` |
| Chinese UI strings | `i18n/zh/` | Pull request to `apaam/phynexis-webpage` |

Do not copy product status by hand into this repository. It is generated.

## Access model

Org teams attached to this repository have **triage** permission: they can
manage issues and pull requests, but cannot push branches. Open changes from a
fork; `PR checks` runs on every pull request, and a maintainer merges after the
checks pass.

## Translations

Every documentation page has an English source under `docs/` and a Chinese
mirror at `i18n/zh/docusaurus-plugin-content-docs/current/<same path>`. Keep
code blocks, commands, identifiers, paths, and link targets unchanged; translate
prose, headings, and frontmatter title/sidebar_label/description. The full rules
and glossary are in `scripts/translation-guide.md`.

Run `make check-docs-i18n` after editing docs. It fails when a mirror is missing,
a code fence count differs, a link target disappears, or a mirror has no Chinese
text.

## Local checks

```bash
python3 -m venv .venv
.venv/bin/pip install -r scripts/requirements.txt
make install
npm run typecheck
make check          # product data, changelog safety, typecheck, build
```

`make check` must pass before you open a pull request. CI runs the same gate.

## Updating product status

Product status files live in the product repositories because those
repositories own the truth about versions, tags, and milestones. From this
repository:

```bash
make sync-products
make check-products
npm run build
```

Then commit `src/data/generated/status.json`,
`src/data/generated/releases.json`, and `src/data/generated/.lock.json`
together with any page changes. Never edit those JSON files by hand; the
lock file hashes them and CI will reject the mismatch.

Start with the three public products: `phynexis`, `phynexis-viewer`, and
`phynexis-graph`. The server repository stays out of the public status page.

## Writing rules

- Write documentation in English, matching the deployed site.
- Use kebab-case for files and directories.
- Put static assets under `static/` and resolve them with `useBaseUrl` so the
  `/phynexis-webpage/` base path keeps working.
- Never include internal hostnames, IP addresses, absolute paths, tokens,
  license internals, or private deployment details.
- Generated pages are English-only by design; do not create stale Chinese
  mirrors of them.

## Agent surface and shipped skills

- `npm run build` generates `llms.txt`, `docs-index.json`, `llms-full.txt`, and
  `raw/docs/` from `docs/`. They are build artifacts; do not edit them by hand.
- Product skills live in each product repository; `scripts/products.yaml` names
  the `skill_dir`. When a command, field, or error message changes, update the
  skill and the website in the same change.
- `make sync-products` also refreshes `src/data/generated/skills.json` from the
  committed skill directories. `/skills/` shows their versions and the seven
  completeness checks (triggers, install, discovery, examples, troubleshooting,
  docs link, feedback).
- Each product repository has an `AGENTS.md` that points developers at the user
  skill, the private ops skill, and the local build commands.
- The `/agents/` page is the public protocol for agents: read `llms.txt`, use
  `docs-index.json`, fetch raw Markdown, check the installed version, and load
  the shipped skill through `xiaohe skills status` / `xiaohe skills sync`.

## Release routine

After tagging a product release:

1. Update `<product>/docs/status.yaml` (version, milestone, feature status).
2. In this repository run `make sync-products && make check`.
3. Commit the generated data, open a pull request, and let `PR checks` pass.
4. Merge; the `Deploy to GitHub Pages` workflow publishes the site.

A daily or weekly sync is enough between releases. The status page prints the
sync date, so stale data is visible rather than silent.
