---
title: "TriangleMesh"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::mesh::TriangleMesh`
> **Python**: `phynexis.utils.TriangleMesh`
> **Header**: `src/utils/mesh/triangle_mesh.hpp`

三角表面网格，提供面向 STL/OFF/VTK 的 I/O 以及几何运算。相比 `SurfaceMesh`，它提供更丰富的面向实例的 API，包括变换、网格简化、凸包以及网格分析。

## 构造函数

### `TriangleMesh()`

创建一个空三角网格。

### `TriangleMesh(vertices, facets)`

从顶点与面数组创建。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `vertices` | `list[Vec3d]` | 顶点位置 |
| `facets` | `list[Vec3i]` | 三角面索引 |

### `TriangleMesh(file_path)`

从文件路径加载（自动识别格式）。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `file_path` | `str` | 网格文件路径 |

## 属性

| 属性 | 类型 | 说明 |
|----------|------|-------------|
| `vertices` | `list[Vec3d]` | 顶点位置（读/写） |
| `facets` | `list[Vec3i]` | 三角面索引（读/写） |

## 方法

### `save_to(path, file, opt=SaveOptions())`

将网格保存到文件。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `path` | `str` | — | 目录路径 |
| `file` | `str` | — | 文件名 |
| `opt` | `SaveOptions` | `SaveOptions()` | 保存选项 |

### `load_from(path, file, opt=LoadOptions())`

从文件加载网格。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `path` | `str` | — | 目录路径 |
| `file` | `str` | — | 文件名 |
| `opt` | `LoadOptions` | `LoadOptions()` | 加载选项 |

### `transpose(disp)` / `rotate(quat)`

应用几何变换。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `disp` | `Vec3d` | 平移向量 |
| `quat` | `Vec4d` | 旋转四元数 |

### `copy_pose(ref)` / `copy_pose_dev(ref, reset)`

从参考网格复制姿态。`copy_pose_dev` 还可接受一个 reset 网格用于计算偏差。

### `remove_unreferenced_vertices()` / `remove_duplicate_vertices()`

通过移除未使用或重复的顶点来清理网格拓扑。

### `reorient_facets()`

确保面法向朝外。

### `decimate(num_nodes)`

通过网格简化降低网格复杂度。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `num_nodes` | `int` | 目标顶点数 |

### `standardize()`

以原点为中心并缩放至单位尺寸。

### `set_size(size)`

缩放至指定尺寸。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `size` | `float` | 目标尺寸（包围盒对角线） |

### `make_convex()`

转换为凸包。

### `refine(num_refines=1)`

将每个三角形细分为 4 个更小的三角形。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `num_refines` | `int` | `1` | 细分迭代次数 |

### `smooth_mesh(num_trials=1)`

拉普拉斯平滑。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `num_trials` | `int` | `1` | 平滑迭代次数 |

### `merge(other)`

与另一个 `TriangleMesh` 合并。

### `size()`

**返回：** `float` — 特征尺寸（包围盒对角线）。

### `get_triangle_strips()`

**返回：** `list[int]` — 三角带索引。

### `is_face_outside(flip_outside=True)`

**返回：** `bool` — 网格面是否朝外。

### `is_convex()`

**返回：** `bool` — 网格是否为凸。

### `enclose(pos)`

**返回：** `bool` — `pos` 是否位于网格内部。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `pos` | `Vec3d` | 要测试的点 |

### `bound_aabb()`

**返回：** `tuple[Vec3d, Vec3d]` — 轴对齐包围盒（min, max）。

### `get_center()`

**返回：** `Vec3d` — 几何中心。

### `get_surface_area()`

**返回：** `float` — 总表面积。

### `volume()`

**返回：** `float` — 封闭体积。

### `inertia()`

**返回：** `Mat3d` — 惯性张量。

### `print_info()`

将网格摘要打印到控制台。

## 示例：从 STL 模型创建

```python
import phynexis

# Create a sphere STL model
sphere = phynexis.utils.shape.Sphere(2.0)
stl = sphere.get_stl_model(100)

# Convert to TriangleMesh
verts = stl.vertices
facs = stl.facets
tm = phynexis.utils.TriangleMesh(verts, facs)

print("vertices:", len(tm.vertices))
print("facets:", len(tm.facets))
print("center:", tm.get_center())
print("surface area:", tm.get_surface_area())
print("volume:", tm.volume())
print("is convex:", tm.is_convex())
print("size:", tm.size())

# Standardize
tm.standardize()
print("after standardize, size:", tm.size())
```

**输出：**

```text
vertices: 100
facets: 196
center: Vec3d(-1.93564e-05, -1.91317e-05, 2.17567e-05)
surface area: 12.185203306519597
volume: 3.960783893791801
is convex: True
size: 1.9630325835510383
after standardize, size: 1.0000000000000009
```

## 示例：从顶点与面创建

```python
import phynexis

# Single triangle
tm = phynexis.utils.TriangleMesh()
tm.vertices = [
    phynexis.utils.Vec3d(0.0, 0.0, 0.0),
    phynexis.utils.Vec3d(1.0, 0.0, 0.0),
    phynexis.utils.Vec3d(0.0, 1.0, 0.0),
]
tm.facets = [phynexis.utils.Vec3i(0, 1, 2)]

print("vertices:", len(tm.vertices))
print("facets:", len(tm.facets))
print("center:", tm.get_center())
print("surface area:", tm.get_surface_area())
print("volume:", tm.volume())
```

**输出：**

```text
vertices: 3
facets: 1
center: Vec3d(0.333333, 0.333333, 0)
surface area: 0.5
volume: 0.0
```
