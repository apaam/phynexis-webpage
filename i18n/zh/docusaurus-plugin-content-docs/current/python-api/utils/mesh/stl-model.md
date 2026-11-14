---
title: "STLModel"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::STLModel`
> **Python**: `phynexis.utils.STLModel`
> **Header**: `src/utils/mesh/stl_model.hpp`

三维三角网格模型，支持 STL/OFF 文件 I/O、几何变换、网格简化、凸包以及网格分析。


## 构造函数

### `STLModel()`

创建一个空模型。

### `STLModel(vertices, facets)`

从顶点与面数组创建模型。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `vertices` | `list[Vec3d]` | 顶点位置 |
| `facets` | `list[Vec3i]` | 三角面索引 |

### `STLModel(file_path)`

从文件路径加载（自动识别格式）。


## 属性

| 属性 | 类型 | 说明 |
|------|------|------|
| `vertices` | `list[Vec3d]` | 模型顶点（读/写） |
| `facets` | `list[Vec3i]` | 三角面索引（读/写） |


## 方法

### `init_from_stl(file_path)` / `init_from_off(file_path)`

从 STL 或 OFF 文件加载。

### `save_to(path, file, options)`

使用格式选项将模型保存到文件。

### `load_from(path, file, opt=LoadOptions())`

使用加载选项从文件加载模型。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `path` | `str` | 目录路径 |
| `file` | `str` | 文件名 |
| `opt` | `LoadOptions` | 加载选项（create_directories、format_hint） |

### `transpose()` / `rotate(rotation)`

应用几何变换。

### `copy_pose()` / `copy_pose_dev()`

复制模型当前的姿态。

### `remove_unreferenced_vertices()` / `remove_duplicate_vertices()`

清理网格拓扑。

### `reorient_facets()`

确保面法向朝外。

### `decimate(target_num_faces)`

通过网格简化减少面数。

### `standardize()`

以原点为中心并缩放至单位尺寸。

### `set_size(size)`

缩放至指定尺寸。

### `make_convex()`

转换为凸包。

### `refine()` / `smooth_mesh(iterations)`

细分或平滑网格。

### `merge(other_model)`

与另一个 STLModel 合并。

### `size()`

返回特征尺寸（包围盒对角线）。

### `get_center()` / `get_surface_area()` / `volume()` / `inertia()`

计算几何属性。

### `is_convex()` / `is_face_outside(facet_index, point)` / `enclose(point)`

凸性与包含性测试。

### `bound_aabb()`

返回轴对齐包围盒。

### `print_info()`

打印模型摘要。


## 静态方法

### `CenterOf(vertices, facets)` / `SurfaceAreaOf(vertices, facets)` / `VolumeOf(vertices, facets)` / `InertiaOf(vertices, facets)` / `check_convexity_of(vertices, facets)`

从原始网格数据计算属性，无需创建 STLModel 实例。


## 示例

```python
import phynexis

# Create a mesh from a sphere shape
model = phynexis.utils.shape.Sphere(2.0).get_stl_model(200)

print("size:", model.size())
print("center:", model.get_center())
print("volume:", model.volume())
print("surface area:", model.get_surface_area())
print("is convex:", model.is_convex())

# Transformations
model.standardize()
print("after standardize, size:", model.size())
```

**输出：**
```text
size: 1.9814485316774066
center: Vec3d(-3.05057e-06, -1.61383e-05, -4.46186e-05)
volume: 4.073305749647874
surface area: 12.374617224062705
is convex: True
after standardize, size: 0.9999999999999999
```


## 示例：从顶点与面创建

```python
import phynexis

model = phynexis.utils.STLModel()
model.vertices = [
    phynexis.utils.Vec3d(0.0, 0.0, 0.0),
    phynexis.utils.Vec3d(1.0, 0.0, 0.0),
    phynexis.utils.Vec3d(0.0, 1.0, 0.0),
]
model.facets = [phynexis.utils.Vec3i(0, 1, 2)]

print("vertices:", len(model.vertices))
print("facets:", len(model.facets))
print("center:", model.get_center())
print("volume:", model.volume())
print("surface area:", model.get_surface_area())
```

**输出：**
```text
vertices: 3
facets: 1
center: Vec3d(0.333333, 0.333333, 0)
volume: 0.0
surface area: 0.5
```


## 网格 I/O 函数

用于读写网格文件的顶层函数。

### `read(filename)`

从 STL 文件读取网格。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `filename` | `str` | STL 文件路径 |

**返回：** `STLModel`

### `read_off(filename)`

从 OFF 文件读取网格。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `filename` | `str` | OFF 文件路径 |

**返回：** `STLModel`

### `write_off(filename, model)`

将 `STLModel` 写入 OFF 文件。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `filename` | `str` | 输出 OFF 文件路径 |
| `model` | `STLModel` | 要保存的模型 |

**示例：**
```python
import phynexis

# Read STL
model = phynexis.utils.read("data/sphere.stl")
print("vertices:", len(model.vertices), "facets:", len(model.facets))

# Write OFF
phynexis.utils.write_off("/tmp/sphere.off", model)
```

**输出：**
```text
vertices: 162
facets: 320
```


## 未暴露的 C++ API

- `get_triangle_strips()` — 返回类型未完全暴露


## 可视化预览

将网格导出为 VTK，并用任意兼容 VTK 的查看器查看：

```python
import phynexis

model = phynexis.utils.shape.Sphere(2.0).get_stl_model(200)
opts = phynexis.utils.SaveOptions()
opts.overwrite = True
model.save_to('/tmp/', 'stl_preview.vtk', opts)
```

![STLModel 可视化预览](/img/python-api/stlmodel-preview.png){width=240}

![带边线的 STLModel（平行投影）](/img/python-api/stlmodel-preview-edges.png){width=240}
