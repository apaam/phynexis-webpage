---
title: "vtk"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::vtk`
> **Python**: `phynexis.utils.vtk`
> **Header**: `src/utils/vtk/*.hpp`

用于读写点数据、表面网格、四面体网格与线集的 VTK 文件 I/O 工具。支持传统 VTK 与 VTK-HDF 格式。


## 数据类

| 类 | 说明 |
|-------|-------------|
| `VtkData` | 带点、单元、点数据、单元数据的 VTK 数据集容器 |
| `VtkTopology` | 单元连接关系与类型信息 |
| `PointData` | 附着在网格点上的标量/矢量数据 |
| `CellData` | 附着在网格单元上的标量/矢量数据 |


## 读取函数

| 函数 | 说明 |
|----------|-------------|
| `read_points(filename)` | 从 VTK 读取点云 |
| `read_surface(filename)` | 从 VTK 读取表面网格 |
| `read_tetrahedra(filename)` | 从 VTK 读取四面体网格 |
| `read_lines(filename)` | 从 VTK 读取线/多边形数据 |


## 写入函数

| 函数 | 说明 |
|----------|-------------|
| `write_points(filename, points, point_data=None)` | 将点云写入 VTK |
| `write_surface(filename, vertices, facets, point_data=None, cell_data=None)` | 将表面网格写入 VTK |
| `write_tetrahedra(filename, vertices, tets, point_data=None, cell_data=None)` | 将四面体网格写入 VTK |
| `write_with_lines(filename, vertices, lines, point_data=None)` | 将线集写入 VTK |


## 格式检测

| 函数 | 说明 |
|----------|-------------|
| `is_vtkhdf_format(filename)` | 检查文件是否为 VTK-HDF 格式 |
| `detect_vtkhdf_format(filename)` | 检测 VTK-HDF 格式变体 |


## 示例

```python
import phynexis

# Format detection
print("is_vtkhdf:", phynexis.utils.vtk.is_vtkhdf_format("/path/to/data.vtkhdf"))

# Data classes exist but their constructors and methods may require
# additional VecX type registrations for full functionality.
```


## 转换函数

用于在 VTK 数据与 phynexis 类型之间相互转换的顶层函数。

### `to_vtk(vtk_data, model)`

从 `STLModel` 或 `Shape` 填充 `VtkData` 对象。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `vtk_data` | `VtkData` | 目标 VTK 数据容器（就地修改） |
| `model` | `STLModel` or `Shape` | 源模型 |

### `from_vtk(vtk_data, model)`

从 `VtkData` 对象填充 `STLModel`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `vtk_data` | `VtkData` | 源 VTK 数据 |
| `model` | `STLModel` | 目标模型（就地修改） |

**示例：**
```python
import phynexis

# Create a model from scratch
model = phynexis.utils.STLModel()
model.vertices = [
    phynexis.utils.Vec3d(0.0, 0.0, 0.0),
    phynexis.utils.Vec3d(1.0, 0.0, 0.0),
    phynexis.utils.Vec3d(0.0, 1.0, 0.0),
]
model.facets = [phynexis.utils.Vec3i(0, 1, 2)]
print("original vertices:", len(model.vertices))

# Convert to VtkData
out_data = phynexis.utils.vtk.VtkData()
phynexis.utils.to_vtk(out_data, model)
print("vtk points:", len(out_data.points()))

# Convert back from VtkData to STLModel
model2 = phynexis.utils.STLModel()
phynexis.utils.from_vtk(out_data, model2)
print("restored vertices:", len(model2.vertices))
print("restored facets:", len(model2.facets))
```

**输出：**
```text
original vertices: 3
vtk points: 3
restored vertices: 3
restored facets: 1
```


## 已知问题

- 若在未初始化的对象上调用 `VtkData` 的构造函数与属性访问（`points()`、`facets()` 等）可能失败。访问数据前，务必先通过 `to_vtk()` 或 `read_surface()` 填充。


## 未暴露的 C++ API

- `VtkReader` / `VtkWriter` 内部实现
- `VtkHDF` 针对 HDF5 后端的专用读写器
- `format_detection` 内部实现
