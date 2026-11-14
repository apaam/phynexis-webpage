---
title: "TetraMesh"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::mesh::TetraMesh`
> **Python**: `phynexis.utils.TetraMesh`
> **Header**: `src/utils/mesh/tetra_mesh.hpp`

四面体体网格：存储顶点与四面体，并带懒计算的边界派生数据（表面面片、边、节点以及面片面积）。

## 构造函数

### `TetraMesh()`

创建一个空四面体网格。

### `TetraMesh(other)`

拷贝构造函数。

### `TetraMesh(vertices, tetrahedra)`

从顶点与四面体数组创建。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `vertices` | `list[Vec3d]` | 顶点位置 |
| `tetrahedra` | `list[Vec4i]` | 四面体顶点索引（每个单元 4 个） |

### `TetraMesh(surface, mesh_size)`

由三角表面网格生成四面体网格。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `surface` | `TriangleMesh` | 要生成四面体网格的表面网格 |
| `mesh_size` | `float` | 目标单元尺寸 |

### `TetraMesh(stl_model, mesh_size)`

由 STL 模型生成四面体网格。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `stl_model` | `STLModel` | 要生成四面体网格的 STL 模型 |
| `mesh_size` | `float` | 目标单元尺寸 |

### `TetraMesh(vertices, facets, mesh_size)`

由原始顶点与表面面片生成四面体网格。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `vertices` | `list[Vec3d]` | 顶点位置 |
| `facets` | `list[Vec3i]` | 表面三角面索引 |
| `mesh_size` | `float` | 目标单元尺寸 |

## 属性

| 属性 | 类型 | 说明 |
|----------|------|-------------|
| `vertices` | `list[Vec3d]` | 顶点位置（读/写） |
| `tetrahedra` | `list[Vec4i]` | 四面体顶点索引（读/写） |
| `surface_facets` | `list[Vec3i]` | 表面三角面片（懒计算） |
| `surface_nodes` | `list[Vec3d]` | 表面顶点位置（懒计算） |
| `bound_facets` | `list[Vec3i]` | 边界面片（懒计算） |
| `bound_edges` | `list[Vec2i]` | 边界边（懒计算） |
| `bound_nodes` | `list[int]` | 边界节点索引（懒计算） |
| `bound_facet_areas` | `list[float]` | 每个边界面片的面积（懒计算） |
| `surface_node_linked_boundaries` | `list[list[int]]` | 与每个表面节点关联的边界组（懒计算） |

## 方法

### `sync_boundary()`

重新计算所有懒缓存的边界数据（表面面片、边、节点、面积）。在修改后首次访问边界属性时会自动调用。

### `invalidate_boundary_data()`

将边界缓存标记为失效。下次访问边界属性时会触发重新计算。

### `get_surface_stl()`

**返回：** `STLModel` — 从四面体边界提取的表面网格。

### `save_to(path, file, opt=SaveOptions())`

将网格保存到文件。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `path` | `str` | — | 目录路径 |
| `file` | `str` | — | 文件名 |
| `opt` | `SaveOptions` | `SaveOptions()` | 保存选项 |

## 示例：对 STL 模型生成四面体网格

TetGen 会在内部向 stdout 打印计时与统计信息；由于浮点运算顺序，实际的顶点/四面体数量在不同运行之间可能略有差异。

```python {no-extract}
import phynexis

# Create an STL sphere model
sphere = phynexis.utils.shape.Sphere(2.0)
stl = sphere.get_stl_model(100)

# Generate tetrahedral mesh with target cell size 0.5
tet = phynexis.utils.TetraMesh(stl, 0.5)

print("vertices:", len(tet.vertices))
print("tetrahedra:", len(tet.tetrahedra))
print("surface facets:", len(tet.surface_facets))
print("surface nodes:", len(tet.surface_nodes))

# Extract surface as STL
surface = tet.get_surface_stl()
print("surface stl vertices:", len(surface.vertices))
print("surface stl facets:", len(surface.facets))

# Save to VTK
opts = phynexis.utils.SaveOptions()
opts.overwrite = True
tet.save_to("/tmp/", "tetra_demo.vtk", opts)
```

## 示例：从顶点与四面体创建

```python
import phynexis

# Simple single-tetrahedron mesh
tet = phynexis.utils.TetraMesh()
tet.vertices = [
    phynexis.utils.Vec3d(0.0, 0.0, 0.0),
    phynexis.utils.Vec3d(1.0, 0.0, 0.0),
    phynexis.utils.Vec3d(0.0, 1.0, 0.0),
    phynexis.utils.Vec3d(0.0, 0.0, 1.0),
]
tet.tetrahedra = [phynexis.utils.Vec4i(0, 1, 2, 3)]

print("vertices:", len(tet.vertices))
print("tetrahedra:", len(tet.tetrahedra))
```

**输出：**

```text
vertices: 4
tetrahedra: 1
```
