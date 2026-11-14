---
title: "Cork"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::wrappers::CorkWrapper`
> **Python**: `phynexis.utils.wrappers.CorkWrapper`
> **Header**: `src/utils/wrappers/cork_wrapper.hpp`

通过 Cork 库对三角网格进行布尔运算（交集、并集、差集、异或）。


## 说明

`CorkWrapper` 在 Python 中没有默认构造函数。通常通过 `wrappers` 子模块访问，或在 `use_cork=True` 时经 `Tessellation` 类使用。


## 方法

### `mesh_intersect(v1, f1, v2, f2, out_v, out_f, out_info)`

计算两个网格的交集。

### `mesh_union(v1, f1, v2, f2, out_v, out_f, out_info)`

计算两个网格的并集。

### `mesh_difference(v1, f1, v2, f2, out_v, out_f, out_info)`

计算差集（mesh1 − mesh2）。

### `mesh_xor(v1, f1, v2, f2, out_v, out_f, out_info)`

计算对称差。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `v1, v2` | `list[Vec3d]` | 输入网格顶点 |
| `f1, f2` | `list[Vec3i]` | 输入网格面 |
| `out_v` | `list[Vec3d]` | 输出顶点（inout） |
| `out_f` | `list[Vec3i]` | 输出面（inout） |
| `out_info` | `list[int]` | 输出标签（inout，可选） |


## 说明

- 不带 `out_info` 的重载也可用。
- 存在一个带容差与方向的专用 `mesh_intersect`，用于类射线相交测试。
- 目前 Python 中对 `CorkWrapper` 实例的访问受限。若可用，建议改用基于 STLModel 的布尔运算。


## 未暴露的 C++ API

- 用于直接实例化的默认构造函数
