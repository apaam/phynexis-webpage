# Phynexis documentation site

Source for the **Phynexis documentation site**, published at <https://apaam.github.io/phynexis-webpage/>. Built with [Docusaurus](https://docusaurus.io/). The repository is named `phynexis-webpage` so the repository name matches the `/phynexis-webpage/` project-site path. Group website: <https://apaam.github.io/>.

**Site languages:** English and Chinese. Every page under `docs/` has an English source and a Chinese mirror under `i18n/zh/docusaurus-plugin-content-docs/current/`; the Docusaurus UI, navigation, product status, and release pages are bilingual.

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/apaam/webpage)

---

## License and what is public (read this first)

- **The Phynexis simulation core and full product source code are not released as open-source software.** Distribution is typically under a research license (or similar) to academic and industrial collaborators. For binaries, source access, or licensing, use [About](https://apaam.github.io/phynexis-webpage/docs/about/) on the site.
- **What we primarily expose for external use is the Python interface:** this site publishes user guides, examples, and **Python API** reference (in-docs pages plus a downloadable API PDF). If you use Phynexis through the Python library, treat this site and the documentation shipped with your distribution as authoritative. **The C++ API reference is not published on this site.**
- **This repository contains only the documentation website and related static-generation tooling**, not the Phynexis engine sources. Contributions that improve docs or the site are welcome; that **does not** mean the Phynexis core is open source.

If you only want to **use Phynexis (Python)**, open **[Manual home](https://apaam.github.io/phynexis-webpage/docs/manual/)** (header **Docs**), then [Installation](https://apaam.github.io/phynexis-webpage/docs/manual/installation/), and [Software & Tools](https://apaam.github.io/phynexis-webpage/docs/download/) for the API PDF and other assets.

---

## For users

| Goal | Where to go |
|------|-------------|
| New here, or unsure where to begin | [Start here](https://apaam.github.io/phynexis-webpage/start/) |
| Daily check: what works, what changed | [Development status](https://apaam.github.io/phynexis-webpage/status/), [Release notes](https://apaam.github.io/phynexis-webpage/releases/) |
| Install, get started, examples | [Manual home](https://apaam.github.io/phynexis-webpage/docs/manual/) (**Docs**), [Installation](https://apaam.github.io/phynexis-webpage/docs/manual/installation/), [Examples & Gallery](https://apaam.github.io/phynexis-webpage/docs/showcase/) |
| Distribution overview, PDFs, software tables | [Software & Tools](https://apaam.github.io/phynexis-webpage/docs/download/) |
| Use the site or a shipped skill from an agent | [For agents](https://apaam.github.io/phynexis-webpage/agents/), [Shipped skills](https://apaam.github.io/phynexis-webpage/skills/) |
| Contact, collaboration, licensing | [About](https://apaam.github.io/phynexis-webpage/docs/about/) (also linked from Download where relevant) |
| Python API lookup | **Docs → Python API** on the site, plus **phynexis-python-api.pdf** on the download page |

New or updated material under `docs/` should stay in **English**, with the matching Chinese mirror under `i18n/zh/docusaurus-plugin-content-docs/current/` updated in the same change. The sections below describe how to build and maintain the site.

---

## For developers / doc maintainers

### Prerequisites

- Node.js ≥ 18 (latest LTS recommended)

### Setup

```bash
git clone https://github.com/apaam/phynexis-webpage.git
cd phynexis-webpage
make install   # same as npm install
```

### GitHub access on restricted networks

If Git fails against GitHub (`clone` / `pull` / `push` timeouts, HTTP/2 framing errors), route it through a local HTTP accelerator (for example FastGithub on `http://127.0.0.1:38457`) for that terminal session, and retry with `git -c http.version=HTTP/1.1` when HTTP/2 fails.

**Protected `main`:** if force-push to **`main`** is disabled on GitHub, push a **feature branch** and open a **pull request** instead.

### Common tasks

| Task | Command |
|------|---------|
| Local dev server (hot reload) | `make dev` |
| Production build (`./build/`) | `make build` |
| Preview the production build | `make serve` |
| Sync product status and release notes | `make sync-products` |
| Refresh vendored KaTeX CSS/fonts | `make sync-katex` |
| Validate committed product data | `make check` |
| Remove build artifacts | `make clean` |

Local dev URL (see `package.json` / `Makefile` for the port): <http://localhost:3001/phynexis-webpage/>.

### Product status and release notes

The pages `/products/`, `/status/`, and `/releases/` read committed JSON under
`src/data/generated/`. That data is generated from each product repository, not
written here:

- Each public product keeps `docs/status.yaml` in its own repository: channel,
  version, milestone, feature matrix, known issues, and optional curated release
  notes. Optional Chinese fields (`summary_zh`, `features[].name_zh`,
  `milestone.name_zh`, `known_issues[].summary_zh`, `release_notes_zh`) are used
  by the Chinese site.
- `scripts/products.yaml` lists the products and their local checkouts.
- `make sync-products` reads the **committed** tree at each product's `ref` and
  writes `status.json`, `releases.json`, and `.lock.json`. Release entries come
  from git tags plus conventional commit subjects, unless the product sets
  `changelog.mode: curated`.
- `make check` validates the schemas, lock hashes, docs links, and the public
  content gate. Never edit the generated JSON by hand; CI rejects the hash
  mismatch.

Product repositories are private, so the sync runs on a local checkout and CI
only reads the committed JSON. See `CONTRIBUTING.md` for the full workflow.

### Authoring

- **Language:** Write the source in **English** and add the Chinese mirror under `i18n/zh/docusaurus-plugin-content-docs/current/`. `make check-docs-i18n` checks that mirrors exist and preserve code blocks and links.
- Do not repeat the frontmatter `title` as the first `#` or `##` heading; the docs layout already renders the title as the page heading.
- Markdown lives in `docs/`; sidebars in `sidebars.ts`. The Examples & Gallery index is MDX backed by `src/data/showcase.ts` and `src/components/ShowcaseGrid.tsx`; cases and gallery pages live under `docs/showcase/`. Narrative guides sit under **`docs/manual/`** (`userGuideSidebar`). Python API pages under **`docs/python-api/`** use a separate **`pythonApiSidebar`** (module tree + link back to the manual) so the manual nav is not cluttered with API entries.
- Static assets go under `static/` (e.g. `static/img/foo.png` → `/img/foo.png` in Markdown).
- Landing page: `src/pages/index.tsx`.
- Math: KaTeX via `remark-math` + `rehype-katex` — `$inline$` and `$$display$$`. The KaTeX stylesheet and fonts are vendored under `static/assets/katex/`; refresh them with `make sync-katex` after changing the `katex` dependency.

### File / folder naming

Use **kebab-case** for files and directories (e.g. `dem-basics.md`). Keep code identifiers in each language’s usual style (e.g. **snake_case** where applicable).

### Notes

- Use `https://` for external links in Markdown. Some Tencent Cloud video URLs default to `http://`; switch them to `https://` to avoid mixed-content blocking.

---

## Repository name

The repository is named `phynexis-webpage`, matching the GitHub Pages project-site path <https://apaam.github.io/phynexis-webpage/>. The site content covers Phynexis.
