# Phynexis technical site — agent protocol

This site documents the Phynexis particle engine, the Hetu graph editor, and the
Heshi viewer. Read the machine-readable index before fetching individual pages.

## Read order

1. `llms.txt` — curated entry points.
2. `docs-index.json` — every page with title, description, URL, raw Markdown
   URL, section, product, version, and update date.
3. `/raw/docs/...` — exact Markdown source when you need the full text.
4. `llms-full.txt` — the complete documentation in one file.

## Ground truth

- Current versions: `/status/` and `docs-index.json.versions`.
- Documentation is available in English (`/docs/`) and Chinese (`/zh/docs/`).
  `docs-index.json` carries `zh_url` and `zh_raw_url` when a Chinese mirror
  exists. Automatically generated release notes remain English.
- Run `phynexis-v1 --version`, `phynexis-graph --version`, or
  `phynexis-viewer --version` on the target machine and compare with the site
  version before following command examples.
- CLI signatures come from `--help`; Python signatures come from `dir()` and
  `help()`. Do not copy a signature from a page without checking the installed
  version.

## Skills shipped with the product

Each product bundles an agent skill. After installing the product, the installer
registers a provider; materialize the skill in the workspace with:

```bash
xiaohe skills status
xiaohe skills sync
```

The skill appears as `.agents/skills/<name>/`. Read its `SKILL.md` and
`references/` before improvising a workflow. See `/skills/` for the current
shipped skills and versions.

## Report a gap

If a page is wrong, missing, or does not match the installed version, open:

https://github.com/apaam/phynexis-webpage/issues/new?template=docs-skill-gap.yml

Include the product, version, skill (if any), page URL, what you tried, and what
happened.
