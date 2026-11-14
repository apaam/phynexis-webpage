---
title: "Voronoi"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::voronoi`
> **Python**: `phynexis.utils.voronoi`
> **Header**: `src/utils/voronoi/*.hpp`

在曲面与体上的 Voronoi 剖分。Python API 暴露 `Tessellation`（静态计算方法）与 `Diagram`（结果容器）。


## TessellationParams

Voronoi 计算的配置。

### 构造函数

#### `TessellationParams()`

默认：`max_iter=1000`、`tol=0.001`、`use_cork=True`。

### 属性

| 属性 | 类型 | 说明 |
|------|------|------|
| `max_iter` | `int` | 最大迭代次数 |
| `tol` | `float` | 收敛容差 |
| `use_cork` | `bool` | 使用 Cork 进行布尔裁剪 |


## Tessellation

用于计算 Voronoi 图的静态方法。

### `compute(vt_seeds, stl_model, params)`

由表面网格上的种子点计算 Voronoi 剖分。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `vt_seeds` | `list[Vec3d]` | 种子点 |
| `stl_model` | `STLModel` | 表面网格 |
| `params` | `TessellationParams` | 可选参数 |

**返回：**`Diagram`

### `compute_centroidal(num_seeds, stl_model, params)`

计算质心 Voronoi 剖分（CVT），并自动放置种子点。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `num_seeds` | `int` | 种子数量 |
| `stl_model` | `STLModel` | 表面网格 |
| `params` | `TessellationParams` | 可选参数 |

**返回：**`Diagram`


## Diagram

剖分的结果容器（无公开构造函数）。


## 示例

```python
import phynexis

# Create a mesh from a sphere shape
model = phynexis.utils.shape.Sphere(2.0).get_stl_model(200)

# Compute CVT
params = phynexis.utils.voronoi.TessellationParams()
params.max_iter = 100
params.tol = 0.01

diag = phynexis.utils.voronoi.Tessellation.compute_centroidal(5, model, params)
print("diagram:", diag)
```

**输出：**
```text
diagram: <phynexis.lib.pyutils.voronoi.Diagram object at 0x...>
```


## 未暴露的 C++ API

- `SphericalDiagram`、`SphericalTessellation` — 部分绑定
- 带隐式曲面的 `Tessellation::compute` 重载
