---
title: "wrappers"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::wrappers`
> **Python**: `phynexis.utils.wrappers`
> **Header**: `src/utils/wrappers/*.hpp`

围绕外部库（Cork、CGAL、Eigen、igl、TetGen）的轻量封装，提供网格布尔运算、线性代数、网格处理与四面体网格生成。


## CorkWrapper

通过 Cork 库进行布尔网格运算。

| 方法 | 说明 |
|--------|-------------|
| `mesh_union(m1, m2)` | 两个网格的并集 |
| `mesh_intersect(m1, m2)` | 两个网格的交集 |
| `mesh_difference(m1, m2)` | 差集（m1 − m2） |
| `mesh_xor(m1, m2)` | 对称差 |

**注意**：`CorkWrapper` 没有暴露默认构造函数。请通过类本身（静态/类方法）访问方法。


## EigenWrapper

通过 Eigen 提供的线性代数工具。

| 方法 | 说明 |
|--------|-------------|
| `solve_linear_eqn(A, b)` | 求解 Ax = b |
| `get_eigen_vector(A, index)` | 按索引获取特征向量 |


## IGLWrapper

通过 libigl 提供的网格处理工具。

| 方法 | 说明 |
|--------|-------------|
| `convex_hull(vertices, facets)` | 计算凸包 |
| `mesh_decimate(vertices, facets, target)` | 网格简化 |
| `mesh_refine(vertices, facets)` | 网格细分 |
| `reorient_facets(vertices, facets)` | 确保一致的面片朝向 |
| `remove_duplicate_vertices(vertices, facets)` | 移除重复顶点 |
| `remove_unreferenced_vertices(vertices, facets)` | 清理未引用顶点 |
| `marching_cubes(field, corner, spacing, isovalue)` | 提取等值面 |
| `mesh_intersect(ray_origin, ray_dir, vertices, facets)` | 射线-网格相交 |
| `facet_components(vertices, facets)` | 连通分量标记 |
| `check_winding(vertices, facets)` | 检查绕序 |
| `get_points_inside_mesh(points, vertices, facets)` | 点在网格内测试 |
| `tetmesh_boundary(vertices, tets)` | 从四面体网格提取边界面 |


## CGALWrapper

通过 CGAL 提供的计算几何工具。

| 方法 | 说明 |
|--------|-------------|
| `get_alpha_shape(points, alpha)` | 计算 alpha 形状 |
| `get_tetmesh(vertices, facets)` | 四面体网格生成 |
| `smooth_mesh(vertices, facets, iterations)` | 网格平滑 |


## mpi

MPI 封装工具（若可用 MPI）。

| 函数 | 说明 |
|----------|-------------|
| `comm_rank()` | 获取当前进程的 rank |
| `comm_size()` | 获取 MPI 进程总数 |
| `is_initialized()` | 检查 MPI 是否已初始化 |

**返回：** `int` / `bool`


## TetGenOptions

四面体网格生成的配置对象。

### 构造函数

#### `TetGenOptions()`

默认：`max_volume=0.0`、`min_dihedral=0.0`、`verbose=False`、`quiet=True`、`no_boundary_split=False`、`refine=False`。

### 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `max_volume` | `float` | 读/写 | 最大四面体体积（0 = 不限制） |
| `min_dihedral` | `float` | 读/写 | 最小二面角约束 |
| `verbose` | `bool` | 读/写 | 启用详细输出 |
| `quiet` | `bool` | 读/写 | 抑制控制台输出 |
| `no_boundary_split` | `bool` | 读/写 | 保留边界面片 |
| `refine` | `bool` | 读/写 | 细化现有网格 |

### 静态方法

#### `default_options()`

返回默认选项实例。

#### `quality()`

返回用于高质量网格生成的选项预设。

#### `volume_constrained()`

返回用于体积约束网格的选项预设。

#### `from_mesh_size()`

返回由网格尺寸推导的选项预设。


## `tetgen_get_tetmesh(vertices, facets, options)`

使用 TetGen 由表面网格生成四面体网格。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `vertices` | `list[Vec3d]` | 表面网格顶点 |
| `facets` | `list[Vec3i]` | 表面三角面索引 |
| `options` | `TetGenOptions` | 可选（默认：`default_options()`） |

**返回：** `tuple(list[Vec3d], list[Vec4i])` — 四面体网格（vertices、tets）


## 示例

```python
import phynexis

# List available methods
print("CorkWrapper:", [x for x in dir(phynexis.utils.wrappers.CorkWrapper) if not x.startswith("_")])
print("IGLWrapper:", [x for x in dir(phynexis.utils.wrappers.IGLWrapper) if not x.startswith("_")])
print("CGALWrapper:", [x for x in dir(phynexis.utils.wrappers.CGALWrapper) if not x.startswith("_")])

# TetGenOptions usage
opts = phynexis.utils.wrappers.TetGenOptions()
print("TetGenOptions defaults:", opts.max_volume, opts.verbose, opts.quiet)

# Presets
quality_opts = phynexis.utils.wrappers.TetGenOptions.quality()
print("quality preset max_volume:", quality_opts.max_volume)

# mpi info
print("mpi initialized:", phynexis.utils.wrappers.mpi.is_initialized())
```

**输出：**
```text
CorkWrapper: ['mesh_difference', 'mesh_intersect', 'mesh_union', 'mesh_xor']
IGLWrapper: ['check_winding', 'convex_hull', 'facet_components', 'get_points_inside_mesh', 'marching_cubes', 'mesh_decimate', 'mesh_intersect', 'mesh_refine', 'remove_duplicate_vertices', 'remove_unreferenced_vertices', 'reorient_facets', 'tetmesh_boundary']
CGALWrapper: ['get_alpha_shape', 'get_tetmesh', 'smooth_mesh']
TetGenOptions defaults: 0.0 False True
quality preset max_volume: 0.0
mpi initialized: False
```


## 已知问题

- `CorkWrapper` 没有默认构造函数。方法必须以 `CorkWrapper.mesh_union(...)` 的形式调用，而不能先创建实例。
- 大多数封装方法在其 lambda 绑定中使用 `VecX<Vec3d>&`（可变引用）参数。尽管 `VecX<T>` type_caster 现已注册，pybind11 无法将临时转换对象绑定到非 const 引用。诸如 `IGLWrapper.convex_hull`、`CorkWrapper.mesh_union` 等方法需要修复绑定，以接受按值传参，或改用输出元组而非输出引用参数。
- `TetGenOptions` 已暴露，但其构造函数与属性的绑定覆盖可能有限。


## 未暴露的 C++ API

- `EigenAdapter` / `EigenWrapper` 内部矩阵转换辅助函数
- `mpi` 封装完整的 MPI 集合操作
