---
title: "Python API 概览"
displayed_sidebar: pythonApiSidebar
sidebar_position: 0
---

顶部 **Docs** 菜单项指向[手册 / 指南](../manual/index.md)。在 API 页面上，左侧边栏**仅**显示这棵 Python 参考树（不含手册大纲）。

荷算通过 pybind11 绑定对外暴露其 C++ 核心。下表列出典型构建中的**九个惰性加载的 Python 子模块**。**在本文档站点上**，详细参考页面主要维护在 **`utils`** 与 **`fields`** 之下（另有一些历史说明位于 **`deprecated`**）。其余各行描述随包分发的模块；页面级覆盖可能仍然较薄——请使用**[覆盖跟踪器](pathname:///logs/python-api-meta/progress.json)**与 **[PDF 导出](#pdf-export)** 获取最全面的自动化快照。

| 模块 | Python 导入 | C++ 命名空间 | 说明 |
|--------|--------------|---------------|-------------|
| **utils** | `phynexis.utils` | `phynexis::utils` | [工具：控制台、SDF、字符串辅助函数](utils/index.md) |
| **fields** | `phynexis.fields` | `phynexis::fields` | [场量与水平集](fields/index.md) |
| **parsim** | `phynexis.parsim` | `phynexis::parsim` | [并行模拟框架](parsim/index.md) |
| **netdem** | `phynexis.netdem` | `phynexis::netdem` | 离散元方法（DEM） |
| **netfem** | `phynexis.netfem` | `phynexis::netfem` | 有限元方法（FEM） |
| **cfddem** | `phynexis.cfddem` | `phynexis::cfddem` | 流体–离散元耦合 |
| **ml** | `phynexis.ml` | `phynexis::ml` | [机器学习接口](ml/index.md) |
| **peridigm** | `phynexis.peridigm` | `phynexis::peridigm` | [近场动力学](peridigm/index.md) |
| **workflow** | `phynexis.workflow` | `phynexis::workflow` | [工作流自动化](workflow/index.md) |

## 导入方式

```python
import phynexis

# Lazy-loaded submodules
scene = phynexis.netdem.Scene()
mesh = phynexis.netfem.TetMesh()
```

## 覆盖状态

按模块查看当前文档覆盖情况，请参阅[进度跟踪器](pathname:///logs/python-api-meta/progress.json)。

## PDF 导出 {#pdf-export}

编译后的 PDF 会合并同一棵 Markdown 树（包括正文稀疏的页面）。在大型绑定更新后，可在本地重新生成：

`python scripts/export-python-api-pdf.py`

已发布的构建：

[下载 phynexis-python-api.pdf](pathname:///pdf/phynexis-python-api.pdf)
