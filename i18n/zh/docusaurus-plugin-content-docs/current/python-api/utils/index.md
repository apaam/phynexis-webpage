---
title: "utils"
displayed_sidebar: pythonApiSidebar
---

# phynexis.utils

工具模块，提供用于控制台日志、字符串处理、时间测量、有符号距离场、网格 I/O、采样、数学等功能的辅助类与函数。

## 导入

```python
import phynexis

# Access submodule directly
phynexis.utils.info("hello")

# Or bind locally
from phynexis import utils
utils.info("hello")
```

## 模块总览

| 类 / 函数 | 说明 |
|------------------|-------------|
| [Config](console.md#config) | 控制台输出配置 |
| [debug / info / warning / error / fatal / plain](console.md) | 日志函数 |
| [set_level / set_verbose / set_color](console.md) | 控制台控制函数 |
| [to_string](string-utils.md) | 数值转字符串 |
| [get_time_micros](time-utils.md) | 高分辨率时间戳 |
| [MiniMapIdx64](mini-map.md) | 轻量索引映射 |
| [SDFCalculator](sdf-calculator.md) | 有符号距离场计算器 |
| [LevelSetField](level-set-function.md) | 水平集场表示 |
| [STLModel / read / read_off / write_off](mesh/stl-model.md) | 三维三角网格与网格 I/O |
| [SurfaceMesh](mesh/surface-mesh.md) | 表面网格结构体 |
| [TriangleMesh](mesh/triangle-mesh.md) | 带 I/O 与几何运算的三角表面网格 |
| [TetraMesh](mesh/tetra-mesh.md) | 四面体体网格 |
| [DataIO](serde/data-io.md) | 表格数据 I/O |
| [SaveOptions / LoadOptions / FileFormat](serde/save-load-options.md) | 文件保存/加载选项与格式解析 |
| [format_from_extension / format_from_path / join_path_file](serde/save-load-options.md) | 文件格式与路径工具 |
| [Voronoi](voronoi/voronoi.md) | Voronoi 剖分（Tessellation / Diagram） |
| [Cork](wrappers/cork.md) | 布尔网格运算（CorkWrapper） |
| [OpenMP / parallel](parallel/open-mp.md) | 线程控制绑定 |
| [FPE Traps](fpe-trap.md) | 浮点异常捕获工具 |
| [Vec2d/Vec2i/Vec3d/Vec3i/Vec4d/Vec4i/Vec6d](types/vector-matrix.md) | 定长向量 |
| [Mat2d/Mat3d](types/vector-matrix.md) | 定长矩阵 |
| [FlatHashMap](types/flat-hash-map.md) | 扁平哈希表 |
| [Shape](shape/index.md) | 几何形状（Sphere、Cuboid、Ellipsoid、Cylinder 等） |
| [math](math/math.md) | 数学常量、向量运算、四元数 |
| [sampling](sampling/sampling.md) | 分布、空间、朝向、球面采样 |
| [vtk](vtk/vtk.md) | VTK 文件 I/O 与转换 |
| [wrappers](wrappers/wrappers.md) | Cork、CGAL、Eigen、igl、TetGen 封装及 MPI 工具 |

## C++ 命名空间

`phynexis::utils`

## pybind 模块

`pyutils`（经 `phynexis.utils` 惰性加载）


## 另见

- [手册首页](../../manual/index.md) — 安装、基本用法、CFD–DEM、可视化
- [Python API 概览](../index.md) — 子模块地图与覆盖说明
- [phynexis.fields](../fields/index.md) — 场类型与布局
- [废弃的扁平参考](../deprecated/README.md) — 旧版 v0 页面
