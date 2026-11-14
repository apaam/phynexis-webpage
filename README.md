# Phynexis webpage

Source for the **Phynexis documentation site**, published at <https://apaam.github.io/webpage/>. Built with [Docusaurus](https://docusaurus.io/). The C++ API reference is generated with [Doxygen](https://www.doxygen.nl/) and styled with [doxygen-awesome-css](https://github.com/jothepro/doxygen-awesome-css).

**Site languages:** English and Chinese. Every page under `docs/` has an English source and a Chinese mirror under `i18n/zh/docusaurus-plugin-content-docs/current/`; the Docusaurus UI, navigation, product status, and release pages are bilingual.

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/apaam/webpage)

---

## License and what is public (read this first)

- **The Phynexis simulation core and full product source code are not released as open-source software.** Distribution is typically under a research license (or similar) to academic and industrial collaborators. For binaries, source access, or licensing, use [About](https://apaam.github.io/webpage/docs/about/) on the site.
- **What we primarily expose for external use is the Python interface:** this site publishes user guides, examples, and **Python API** reference (in-docs pages plus a downloadable API PDF). If you use Phynexis through the Python library, treat this site and the documentation shipped with your distribution as authoritative.
- **This repository contains only the documentation website and related static-generation tooling**, not the Phynexis engine sources. Contributions that improve docs or the site are welcome; that **does not** mean the Phynexis core is open source.

If you only want to **use Phynexis (Python)**, open **[Manual home](https://apaam.github.io/webpage/docs/manual/)** (header **Docs**), then [Installation](https://apaam.github.io/webpage/docs/manual/installation/), and [Software & Tools](https://apaam.github.io/webpage/docs/download/) for the API PDF and other assets.

---

## For users

| Goal | Where to go |
|------|-------------|
| New here, or unsure where to begin | [Start here](https://apaam.github.io/webpage/start/) |
| Daily check: what works, what changed | [Development status](https://apaam.github.io/webpage/status/), [Release notes](https://apaam.github.io/webpage/releases/) |
| Install, get started, examples | [Manual home](https://apaam.github.io/webpage/docs/manual/) (**Docs**), [Installation](https://apaam.github.io/webpage/docs/manual/installation/), [Examples & Gallery](https://apaam.github.io/webpage/docs/showcase/) |
| Distribution overview, PDFs, software tables | [Software & Tools](https://apaam.github.io/webpage/docs/download/) |
| Use the site or a shipped skill from an agent | [For agents](https://apaam.github.io/webpage/agents/), [Shipped skills](https://apaam.github.io/webpage/skills/) |
| Contact, collaboration, licensing | [About](https://apaam.github.io/webpage/docs/about/) (also linked from Download where relevant) |
| Python API lookup | **API → Python** on the site, plus **phynexis-python-api.pdf** on the download page |

New or updated material under `docs/` should stay in **English**, with the matching Chinese mirror under `i18n/zh/docusaurus-plugin-content-docs/current/` updated in the same change. The sections below describe how to build and maintain the site.

---

## For developers / doc maintainers

### Prerequisites

- Node.js ≥ 18 (latest LTS recommended)
- `doxygen` (only when regenerating the C++ API static pages)

### Setup

```bash
git clone --recurse-submodules https://github.com/apaam/webpage.git
cd webpage
make install   # same as npm install
```

If you cloned without submodules, run `git submodule update --init` (required for the `doxygen-awesome-css` theme).

### GitHub access via local proxy (FastGithub)

If GitHub is unreachable or Git fails (`git clone` / `pull` / `push` timeouts, **HTTP/2 framing** errors, etc.), run a local accelerator such as **[FastGithub](https://github.com/dotnetcore/fastgithub)** and route Git through its HTTP proxy.

1. **Start FastGithub** on your machine. The default HTTP proxy is **`http://127.0.0.1:38457`** (confirm in the app logs or upstream docs for your OS).
2. **One terminal session** — export proxy variables, then use Git as usual:

   ```bash
   export http_proxy=http://127.0.0.1:38457 https_proxy=http://127.0.0.1:38457
   export HTTP_PROXY=http://127.0.0.1:38457 HTTPS_PROXY=http://127.0.0.1:38457
   ```

3. **TLS / certificate warnings** — FastGithub may MITM HTTPS; trust its CA per upstream instructions (`cacert/fastgithub.cer`), or only if you accept the risk use per-command `git -c http.sslVerify=false` for GitHub.
4. **HTTP/2 issues** — try `git -c http.version=HTTP/1.1 …` on top of the proxy.

Optional shell helpers (e.g. in `~/.zshrc`):

```bash
git_proxy_set_fastgithub() {
  export http_proxy=http://127.0.0.1:38457 https_proxy=http://127.0.0.1:38457
  export HTTP_PROXY=http://127.0.0.1:38457 HTTPS_PROXY=http://127.0.0.1:38457
}
git_proxy_unset() { unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY; }
```

**Protected `main`:** if force-push to **`main`** is disabled on GitHub, push a **feature branch** and open a **pull request** instead.

### Common tasks

| Task | Command |
|------|---------|
| Local dev server (hot reload) | `make dev` |
| Production build (`./build/`) | `make build` |
| Preview the production build | `make serve` |
| Regenerate Doxygen under `static/doxygen/` | `make doxygen` |
| Sync product status and release notes | `make sync-products` |
| Refresh vendored KaTeX CSS/fonts | `make sync-katex` |
| Validate committed product data | `make check` |
| Remove build artifacts | `make clean` |

Local dev URL (see `package.json` / `Makefile` for the port): <http://localhost:3001/webpage/>.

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

### Doxygen (C++ API reference)

`Doxyfile` writes to `static/doxygen/` so Docusaurus serves it as static files. The navbar entry **API → C++ (Doxygen)** opens `/webpage/doxygen/html/index.html` in a **new tab** (`target="_blank"`) because Doxygen uses separate styling from the Docusaurus site.

```bash
make doxygen   # writes static/doxygen/html/...
```

The `INPUT` paths in `Doxyfile` expect a Phynexis source tree on your machine (e.g. `../phynexis/src`). **Regenerating Doxygen requires access to the corresponding licensed sources.** `static/doxygen/` is usually `.gitignore`d — generate in a trusted environment before deploy when needed.

### File / folder naming

Use **kebab-case** for files and directories (e.g. `dem-basics.md`). Keep code identifiers in each language’s usual style (e.g. **snake_case** where applicable).

### Notes

- Use `https://` for external links in Markdown. Some Tencent Cloud video URLs default to `http://`; switch them to `https://` to avoid mixed-content blocking.

---

## 关于仓库命名

本仓内容已面向 Phynexis（原 APAAM 项目），**计划改名为 `phynexis-webpage`，目前暂缓**。原因有二：

1. **项目站地址绑定仓库名。** GitHub Pages 的项目站沿用仓库名作为路径，改名后 `https://apaam.github.io/webpage/` 会永久 404，GitHub 不会为项目站建立重定向。
2. **发布通道绑定仓库名。** 本仓的 GitHub Actions 已开启，Pages 的 `build_type` 为 `workflow`；`.github/workflows/deploy.yml` 在 `push main` 后自动构建并部署，`.github/workflows/ci.yml` 在 PR 上跑同一套检查。改名会让旧项目站地址 404，GitHub 不会为项目站建立重定向，因此仍暂缓。

首次重新部署已于 2026-11-14 验证通过。后续若改名，需连同 `docusaurus.config.ts` 中的 `baseUrl`、`projectName`、`editUrl` 与外部引用一并修改，并接受旧地址失效。

**状态：** Actions 已开启，`main` 与线上一致；`push main` 自动部署，PR 跑 `PR checks`。
