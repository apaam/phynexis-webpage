# Documentation translation guide

Every `docs/**/*.md` or `docs/**/*.mdx` has a Chinese mirror at:

```
i18n/zh/docusaurus-plugin-content-docs/current/<same relative path>
```

The English file in `docs/` is the source of truth for structure and links. The
Chinese file is a full translation, not a summary.

## Rules

- Translate prose, headings, table headers, and frontmatter `title`,
  `sidebar_label`, and `description` into Simplified Chinese.
- Keep every fenced code block byte-for-byte identical, including comments,
  commands, identifiers, paths, and URLs.
- Keep inline code, class names, method names, CLI flags, file names, image
  paths, and link targets unchanged.
- Keep the same heading hierarchy, code blocks, tables, lists, images, and
  internal links. Do not add or remove sections.
- Keep `docs/` files untouched; only write the mirror under `i18n/zh/...`.
- For `.mdx`, keep imports and JSX components unchanged; translate only the
  visible frontmatter/prose.
- Use Chinese punctuation in Chinese prose. Keep English terms in code style
  where they refer to an identifier.

## Glossary

| English | Chinese |
|---|---|
| Phynexis / engine | 荷算 / 引擎 |
| Phynexis Viewer / Heshi | 荷视 |
| Phynexis Graph / Hetu | 荷图 |
| particle | 颗粒 |
| DEM / discrete element | 离散元 |
| CFD–DEM | 流体–离散元耦合 |
| contact | 接触 |
| packing | 堆积 |
| mixing | 混合 |
| solver | 求解器 |
| case / example | 算例 |
| dump | dump（结果数据） |
| field | 场（数据）或字段（结构字段，按上下文） |
| boundary condition | 边界条件 |
| scene | 场景 |
| pipeline | 管线 |
| license / activation | 许可 / 激活 |
| prefix | 前缀（安装目录） |
| wheel | wheel 包 |
| probe / query | 探测 / 查询 |
| restart | 重启动 |
| checkpoint | 检查点 |

When a product or command is named, keep the command exactly as written and add
the Chinese product name only when it helps the sentence.
