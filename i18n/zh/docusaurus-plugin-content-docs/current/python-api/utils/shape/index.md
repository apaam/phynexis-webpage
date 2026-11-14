---
title: "Shape"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::shape::Shape`
> **Python**: `phynexis.utils.Shape` (alias), `phynexis.utils.shape.Shape`
> **Header**: `src/utils/shape/shape.hpp`

phynexis 中所有几何形状的基类。提供用于体积、惯性、包围盒、有符号距离、表面采样与序列化的通用接口。子类实现具体的几何体（球、长方体、椭球等）。


## 构造函数

### `Shape()`

创建默认形状（类似球体的默认值：size=1.0、volume=0.5236）。


## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `tag` | `int` | 只读 | 几何族标签（见 Tag 枚举） |
| `shape_type` | `int` | 只读 | `tag` 的别名 |
| `features` | `int` | 只读 | 能力/特性标志位 |
| `name` | `str` | 只读 | 注册的形状名 |
| `render_mesh` | `STLModel` | 只读 | 用于渲染的表面网格 |


## 方法

### `size()`

返回形状尺寸（等体积球的直径）。

**返回：** `float`

### `volume()`

返回形状的体积。

**返回：** `float`

### `inertia()`

返回惯性张量。

**返回：** `Mat3d`

### `inertia_principal()`

以 Vec3d 返回主惯性矩。

**返回：** `Vec3d`

### `bound_sphere_radius()`

返回用于宽相接触检测的包围球半径。

**返回：** `float`

### `bound_aabb()` / `bound_aabb(pos, quat)`

以 `(min, max)` 元组返回轴对齐包围盒。

**参数（重载）：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `pos` | `Vec3d` | 位置偏移 |
| `quat` | `Vec4d` | 四元数朝向 |

**返回：** `tuple[Vec3d, Vec3d]`

### `is_convex()`

检查形状是否为凸。

**返回：** `bool`

### `signature()`

返回用于求解器查找与缓存的稳定整数签名。

**返回：** `int`

### `signed_distance(pos)`

计算从某点到形状表面的有符号距离。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `pos` | `Vec3d` | 查询点 |

**返回：** `float`

### `enclose(pos)`

检查某点是否位于形状内部。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `pos` | `Vec3d` | 查询点 |

**返回：** `bool`

### `support_point(dir)`

获取给定方向上的支撑点。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `dir` | `Vec3d` | 方向向量 |

**返回：** `Vec3d`

### `surface_projection(pos)`

找到距入侵节点最近的表面点。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `pos` | `Vec3d` | 查询点 |

**返回：** `Vec3d`

### `get_stl_model(num_nodes=200)`

生成形状的 STL 模型表示。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `num_nodes` | `int` | 200 | 网格生成的节点数 |

**返回：** `STLModel`

### `update_surface_nodes()` / `update_render_mesh(num_nodes=200)` / `update_shape_properties()`

刷新内部数据（表面节点、渲染网格、缓存属性）。

### `enable_surface_nodes()` / `disable_surface_nodes()` / `surface_nodes_enabled()`

切换并查询供接触求解器使用的表面节点。

### `surface_node_num()` / `surface_node_spacing()`

返回表面节点数与节点间距。

**返回：** `int` / `float`

### `surface_nodes()` / `surface_node_areas()`

访问表面节点位置与各节点面积。

**返回：** `list[Vec3d]` / `list[float]`

### `sample_surface_points(n)`

在形状表面采样随机点。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `n` | `int` | 要采样的点数 |

**返回：** `list[Vec3d]`

### `support_points(dir)`

获取支撑点（某方向上所有与接触相关的点）。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `dir` | `Vec3d` | 方向向量 |

**返回：** `list[Vec3d]`

### `set_size(d)` / `set_surface_node_num(num)`

设置形状尺寸或表面节点数。

### `set_surface_nodes(nodes)`

直接设置表面节点位置。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `nodes` | `list[Vec3d]` | 表面节点位置 |

### `transpose(pos)`

将形状平移到新位置。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `pos` | `Vec3d` | 新位置 |

### `clone()`

创建形状的副本。

**返回：** `Shape`

### `check_principal()`

检查形状是否处于主朝向。

**返回：** `bool`

### `print_info()`

将形状属性打印到控制台。

### `save_to(path, file, opt=SaveOptions())` / `load_from(path, file, opt=LoadOptions())`

将形状保存到文件/从文件加载。

### `to_json()` / `from_json(js)`

将形状序列化为 JSON/从 JSON 反序列化。


## 示例

```python
import phynexis

# Create a sphere of size 2.0 (radius 1.0)
s = phynexis.utils.shape.Sphere(2.0)
print("tag:", s.tag, "name:", s.name)
print("size:", s.size(), "volume:", s.volume())
print("inertia:", s.inertia())
print("bound_aabb:", s.bound_aabb())
print("is_convex:", s.is_convex())

# Signed distance and enclosure
print("sd at origin:", s.signed_distance(phynexis.utils.Vec3d(0, 0, 0)))
print("enclose(0,0,0):", s.enclose(phynexis.utils.Vec3d(0, 0, 0)))
print("enclose(2,0,0):", s.enclose(phynexis.utils.Vec3d(2, 0, 0)))

# Support point
print("support:", s.support_point(phynexis.utils.Vec3d(1, 0, 0)))

# Generate STL model
stl = s.get_stl_model(50)
print("stl size:", stl.size())

# Transform
s.transpose(phynexis.utils.Vec3d(1.0, 0.0, 0.0))
print("aabb after translate:", s.bound_aabb())
```

**输出：**
```text
tag: 2 name: sphere
size: 2.0 volume: 4.1887902047863905
inertia: Mat3d([1.67552, 0, 0], [0, 1.67552, 0], [0, 0, 1.67552])
bound_aabb: (Vec3d(-1, -1, -1), Vec3d(1, 1, 1))
is_convex: True
sd at origin: 1.0
enclose(0,0,0): True
enclose(2,0,0): True
support: Vec3d(1, 0, 0)
stl size: 0.18819206523895264
aabb after translate: (Vec3d(0, -1, -1), Vec3d(2, 1, 1))
```


## Shape 子类

所有子类均继承自 `Shape`，并在 `phynexis.utils.shape` 下可用。

### Sphere

```python
s = phynexis.utils.shape.Sphere()      # default size=1.0
s = phynexis.utils.shape.Sphere(2.0)   # size=2.0
```

### Cuboid

```python
c = phynexis.utils.shape.Cuboid()  # default center=(0,0,0), length=(1,1,1)
```

| 属性 | 类型 | 说明 |
|----------|------|-------------|
| `center` | `Vec3d` | 中心位置（读/写） |
| `length` | `Vec3d` | x、y、z 方向上的边长（读/写） |

### Ellipsoid

```python
e = phynexis.utils.shape.Ellipsoid()              # default axes (1,1,1)
e = phynexis.utils.shape.Ellipsoid(2.0, 3.0, 4.0) # semi-axes a, b, c
```

| 属性 | 类型 | 说明 |
|----------|------|-------------|
| `axis_a` | `float` | 半轴 a（读/写） |
| `axis_b` | `float` | 半轴 b（读/写） |
| `axis_c` | `float` | 半轴 c（读/写） |

### Cylinder

```python
cy = phynexis.utils.shape.Cylinder()         # default r=0.5, h=1.0
cy = phynexis.utils.shape.Cylinder(1.0, 2.0) # radius=1.0, height=2.0
```

| 属性 | 类型 | 说明 |
|----------|------|-------------|
| `radius` | `float` | 圆柱半径（读/写） |
| `height` | `float` | 圆柱高度（读/写） |

### Plane

```python
p = phynexis.utils.shape.Plane()
p.set_extent(10.0)
p.set_center(0, 0, 0)
p.set_normal(0, 1, 0)
```

| 属性 | 类型 | 说明 |
|----------|------|-------------|
| `center` | `Vec3d` | 平面中心（读/写） |
| `dir_n` | `Vec3d` | 法向方向（读/写） |
| `extent` | `float` | 平面范围（读/写） |

### Triangle

```python
t = phynexis.utils.shape.Triangle()
t = phynexis.utils.shape.Triangle(v0, v1, v2)  # three Vec3d vertices
t.set_vertices(v0, v1, v2)
```

| 属性 | 类型 | 说明 |
|----------|------|-------------|
| `vertices` | `Mat3d` | 顶点位置的 3x3 矩阵（读/写） |
| `dir_n` | `Vec3d` | 法向方向（读/写） |

### PointSphere

表示点质量的退化球体（size=1.0、volume=0.5236）。

```python
ps = phynexis.utils.shape.PointSphere()
```

### 其他形状

以下形状也已暴露，但具有更专用的 API：

- `PolySuperEllipsoid` — 带多项式修正的超椭球
- `PolySuperQuadrics` — 超二次曲面形状
- `SphericalHarmonics` — 以球谐系数表示的形状
- `TriMesh` — 三角网格形状封装
- `LevelSet` — 隐式曲面形状（底层网格表示见 [`LevelSetField`](../level-set-function.md)）
- `Polybezier` — 基于贝塞尔曲线的形状
- `BoundingBox` — 轴对齐包围盒形状


## ShapeFactory

按名称创建形状的静态工厂。

| 方法 | 说明 |
|--------|-------------|
| `create(name, js)` | 按注册名创建形状，带 JSON 参数 |

**注意：** `ShapeFactory` 没有公开构造函数；直接使用 `ShapeFactory.create()`。


## ShapeRegistry

可用形状类型的单例注册表。

| 方法 | 说明 |
|--------|-------------|
| `instance()` | 获取单例注册表实例 |
| `is_registered(name)` | 检查某形状类型是否已注册 |
| `print_info()` | 打印已注册的形状类型 |

**注意：** `get_registered_types()` 返回 `VecX<String>`（未注册的类型）；可改用 `print_info()` 作为变通方案。


## 示例：表面节点与采样

```python
import phynexis

s = phynexis.utils.shape.Sphere(2.0)
s.enable_surface_nodes()
s.update_surface_nodes()

print("surface_node_num:", s.surface_node_num())
print("surface_nodes_enabled:", s.surface_nodes_enabled())
print("surface_node_spacing:", s.surface_node_spacing())

# Access surface nodes and areas
nodes = s.surface_nodes()
areas = s.surface_node_areas()
print("num nodes:", len(nodes), "num areas:", len(areas))
print("first node:", nodes[0])

# Sample surface points
pts = s.sample_surface_points(5)
print("sampled points:", len(pts))
for p in pts:
    print(" ", p)

# Support points in a direction
supp = s.support_points(phynexis.utils.Vec3d(1.0, 0.0, 0.0))
print("support points:", supp)

# Render mesh
s.update_render_mesh(50)
rm = s.render_mesh
print("render_mesh size:", rm.size())
```

**输出：**
```text
surface_node_num: 1000
surface_nodes_enabled: True
surface_node_spacing: 0.12629780026048754
num nodes: 1000 num areas: 1000
first node: Vec3d(0.0191123, 0.0177418, 0.999641)
sampled points: 5
  Vec3d(0.510644, -0.334648, 0.790675)
  Vec3d(-0.547768, -0.458434, 0.699488)
  Vec3d(0.170926, 0.70943, 0.683829)
  Vec3d(-0.252001, -0.842175, 0.475395)
  Vec3d(-0.93542, -0.101945, 0.338865)
support points: [Vec3d(1, 0, 0)]
render_mesh size: 0.18819206523895264
```


## 未暴露的 C++ API

- `Feature` 枚举与 `FeatureMask` 位标志
- `pack_common` / `pack_specific` / `unpack_common` / `unpack_specific`（内部序列化钩子）
- `vertices_of_aabb` 静态方法
