---
title: "Shape"
displayed_sidebar: pythonApiSidebar
---

该类表示一个形状。

### 构造函数

#### `Shape()`

创建 Shape 类的新实例。

### 属性

#### `id`

形状的整数 ID。

#### `label`

形状的字符串标签。

#### `shape_type`

表示形状类型的枚举。

#### `shape_name`

形状的字符串名称。

#### `size`

表示形状尺寸的 Vec3d 向量。

#### `volume`

表示形状体积的双精度值。

#### `inertia`

表示形状惯性张量的 Vec3d 向量。

#### `bound_sphere_radius`

表示形状包围球半径的双精度值。

#### `skin`

一个布尔值，指示形状是否带有蒙皮。

#### `skin_factor`

表示形状蒙皮系数的双精度值。

#### `bound_aabb_min`

表示形状轴对齐包围盒最小角点的 Vec3d 向量。

#### `bound_aabb_max`

表示形状轴对齐包围盒最大角点的 Vec3d 向量。

#### `use_node`

一个布尔值，指示形状是否使用节点。

#### `node_num`

表示形状所用节点数量的整数。

#### `node_spacing`

表示形状节点间距的双精度值。

#### `nodes`

表示形状节点的 Vec3d 向量组成的向量。

#### `is_convex`

一个布尔值，指示形状是否为凸。

#### `use_customized_solver`

一个布尔值，指示形状是否使用自定义求解器。

### 方法

#### `PackJson()`

将形状数据打包为 JSON 对象。

#### `InitFromJson(json_data)`

从 JSON 对象初始化形状。

- `json_data`（JSON object）：包含初始化形状所需数据的 JSON 对象。

#### `InitFromJsonFile(json_file)`

从 JSON 文件初始化形状。

- `json_file`（string）：要加载的 JSON 文件的路径。

#### `UpdateNodes()`

更新形状的节点。

#### `UpdateShapeProperties()`

更新形状的属性。

#### `SetSize(size)`

设置形状的尺寸。

- `size`（Vec3d）：形状的新尺寸。

#### `Clone()`

创建一个当前形状副本的新形状实例。

#### `GetSTLModel()`

获取形状的 STL 模型。

#### `SaveAsVTK(filename)`

将形状保存为 VTK 文件。

- `filename`（string）：要保存的文件的路径。

#### `SaveAsSTL(filename)`

将形状保存为 STL 文件。

- `filename`（string）：要保存的文件的路径。

#### `GetBoundAABB()`

获取形状的轴对齐包围盒。

#### `SignedDistance(point)`

计算一个点与形状表面之间的有符号距离。

- `point`（Vec3d）：要计算有符号距离的点。

#### `SurfacePoint(point)`

查找形状上距离给定点最近的表面点。

- `point`（Vec3d）：要查找最近表面点的点。

#### `Enclose(shapes)`

创建一个包围一组形状的新形状。

- `shapes`（Shape 对象的向量）：要包围的形状集合。

#### `Print()`

将形状的属性打印到控制台。

------

## Sphere

表示一个球体。

### 构造函数

#### `Sphere()`

创建 Sphere 类的新实例。

#### `Sphere(radius: float)`

使用给定半径创建 Sphere 类的新实例。

- `radius`（float）：球体的半径。

------

## PointSphere

表示一个点球。

### 构造函数

#### `PointSphere()`

创建 PointSphere 类的新实例。

#### `PointSphere(radius: float)`

使用给定半径创建 PointSphere 类的新实例。

- `radius`（float）：点球的半径。

------

## Plane

表示一个平面。

### 构造函数

#### `Plane()`

创建 Plane 类的新实例。

#### `Plane(center: Vec3d, dir_n: Vec3d, extent: float)`

使用给定的中心、法向量和范围创建 Plane 类的新实例。

- `center`（Vec3d）：平面的中心点。
- `dir_n`（Vec3d）：平面的法向量。
- `extent`（float）：平面的范围。

属性

#### `center`

平面的中心点。

#### `dir_n`

平面的法向量。

#### `extent`

平面的范围。

方法

#### `SetExtent(extent: float)`

设置平面的范围。

- `extent`（float）：要为平面设置的范围。

#### `SetCenter(center: Vec3d)`

设置平面的中心点。

- `center`（Vec3d）：要为平面设置的中心点。

#### `SetNormal(dir_n: Vec3d)`

设置平面的法向量。

- `dir_n`（Vec3d）：要为平面设置的法向量。

------

## Triangle

表示一个三角形。

### 构造函数

#### `Triangle()`

创建 Triangle 类的新实例。

#### `Triangle(v1: Vec3d, v2: Vec3d, v3: Vec3d)`

使用给定顶点创建 Triangle 类的新实例。

- `v1`（Vec3d）：三角形的第一个顶点。
- `v2`（Vec3d）：三角形的第二个顶点。
- `v3`（Vec3d）：三角形的第三个顶点。

### 属性

#### `vertices`

三角形的顶点。

#### `dir_n`

三角形的法向量。

### 方法

#### `SetVertices(v1: Vec3d, v2: Vec3d, v3: Vec3d)`

设置三角形的顶点。

- `v1`（Vec3d）：三角形的第一个顶点。
- `v2`（Vec3d）：三角形的第二个顶点。
- `v3`（Vec3d）：三角形的第三个顶点。


------

## Cylinder
该类表示一个圆柱体。

### 构造函数

#### `Cylinder()`

使用默认值创建 Cylinder 类的新实例。

#### `Cylinder(radius, height)` 

使用给定的半径和高度值创建 Cylinder 类的新实例。

### 属性

#### `radius`

圆柱体的半径。

#### `height`

圆柱体的高度。

### 方法

#### `Init()`

使用默认值初始化圆柱体。

#### `Init(radius, height)`

使用给定的半径和高度值初始化圆柱体。

------

## Ellipsoid

该类表示一个椭球体。

### 构造函数

#### `Ellipsoid()`

使用默认值创建 Ellipsoid 类的新实例。

#### `Ellipsoid(axis_a, axis_b, axis_c)` 

使用给定的 axis_a、axis_b 和 axis_c 值创建 Ellipsoid 类的新实例。

### 属性

#### `axis_a`

沿 x 轴的半轴长度。

#### `axis_b`

沿 y 轴的半轴长度。

#### `axis_c`

沿 z 轴的半轴长度。

### 方法

#### `Init()`

使用默认值初始化椭球体。

#### `Init(axis_a, axis_b, axis_c)`

使用给定的 axis_a、axis_b 和 axis_c 值初始化椭球体。

------

## SphericalHarmonics

该类表示一个球谐形状。

### 构造函数

#### `SphericalHarmonics()`

使用默认值创建 SphericalHarmonics 类的新实例。

#### `SphericalHarmonics(degree)`

使用给定的阶数创建 SphericalHarmonics 类的新实例。

### 属性

#### `degree`

球谐形状的阶数。

#### `a_nm`

球谐形状的系数。

### 方法

#### `Init()`

使用默认值初始化球谐形状。

#### `Init(degree)`

使用给定的阶数初始化球谐形状。

#### `InitFromSTL(file_path)`

从位于 file_path 的 STL 文件初始化球谐形状。

#### `InitFromSTL(stl_model)`

从 STLModel 对象 stl_model 初始化球谐形状。

------

## PolySuperEllipsoid

该类表示一个多面超椭球形状。

### 构造函数

#### `PolySuperEllipsoid()`

创建 PolySuperEllipsoid 类的新实例。

### 属性

#### `axis_a`

多面超椭球的轴 a 值。

#### `axis_b`

多面超椭球的轴 b 值。

#### `axis_c`

多面超椭球的轴 c 值。

#### `order_ab`

多面超椭球的阶 ab 值。

#### `order_c`

多面超椭球的阶 c 值。

### 方法

#### `Init(axis_a, axis_b, axis_c, order_ab, order_c)`

使用给定参数初始化多面超椭球。

- `axis_a`（float）：要设置的轴 a 值。
- `axis_b`（float）：要设置的轴 b 值。
- `axis_c`（float）：要设置的轴 c 值。
- `order_ab`（float）：要设置的阶 ab 值。
- `order_c`（float）：要设置的阶 c 值。

------

## PolySuperQuadrics

该类表示一个多面超二次曲面形状。

### 构造函数

#### `PolySuperQuadrics` 
(axis_a=1, axis_b=1, axis_c=1, order_a=2, order_b=2, order_c=2, x=0, y=0, z=0, qx=0, qy=0, qz=0)

创建 PolySuperQuadrics 类的新实例。

- `axis_a`（float，可选）：x 轴的缩放因子。默认值为 1。
- `axis_b`（float，可选）：y 轴的缩放因子。默认值为 1。
- `axis_c`（float，可选）：z 轴的缩放因子。默认值为 1。
- `order_a`（float，可选）：x 轴多项式的阶数。默认值为 2。
- `order_b`（float，可选）：y 轴多项式的阶数。默认值为 2。
- `order_c`（float，可选）：z 轴多项式的阶数。默认值为 2。
- `x`（float，可选）：位置的 x 坐标。默认值为 0。
- `y`（float，可选）：位置的 y 坐标。默认值为 0。
- `z`（float，可选）：位置的 z 坐标。默认值为 0。
- `qx`（float，可选）：旋转四元数的 x 分量。默认值为 0。
- `qy`（float，可选）：旋转四元数的 y 分量。默认值为 0。
- `qz`（float，可选）：旋转四元数的 z 分量。默认值为 0。

### 属性

#### `axis_a`

x 轴的缩放因子。

#### `axis_b`

y 轴的缩放因子。

#### `axis_c`

z 轴的缩放因子。

#### `order_a`

x 轴多项式的阶数。

#### `order_b`

y 轴多项式的阶数。

#### `order_c`

z 轴多项式的阶数。

### 方法

#### `Init()`

初始化多面超二次曲面形状。

#### `InitFromJSON(json_data)`

从 JSON 对象初始化多面超二次曲面形状。

- `json_data`（JSON object）：包含要设置参数的 JSON 对象。

#### `Init(axis_a, axis_b, axis_c, order_a, order_b, order_c)`

初始化多面超二次曲面形状。

- `axis_a`（float）：x 轴的缩放因子。
- `axis_b`（float）：y 轴的缩放因子。
- `axis_c`（float）：z 轴的缩放因子。
- `order_a`（float）：x 轴多项式的阶数。
- `order_b`（float）：y 轴多项式的阶数。
- `order_c`（float）：z 轴多项式的阶数。

------

## LevelSet

该类表示一个水平集。

### 构造函数

#### `LevelSet()`

创建 LevelSet 类的新实例。

### 方法

#### `InitFromSTL(stl_file, sign)`

从 STL 文件初始化水平集。

- `stl_file`（string）：STL 文件的名称。
- `sign`（int）：水平集的符号。

#### `InitFromSTL(stl_model, sign)`

从 STL 模型初始化水平集。

- `stl_model`（STLModel）：STL 模型。
- `sign`（int）：水平集的符号。

#### `InitFromDistanceMap(distance_map)`

从距离图初始化水平集。

- `distance_map` ：距离图。

#### `SurfacePoint(point)`

获取水平集的表面点。

- `point`（Vector3d）：该点。

#### `AlignAxes()`

对齐水平集的各轴。

------

## TriMesh

该类表示一个三角形网格。

### 构造函数

#### `TriMesh()`

创建 TriMesh 类的新实例。

### 属性

#### `vertices`

构成网格的顶点列表。

#### `facets`

构成网格的面片列表。

### 方法

#### `Init()`

初始化三角形网格。

#### `InitFromSTL(file_name)`

从 STL 文件初始化三角形网格。

- `file_name`（string）：STL 文件的名称。

#### `InitFromOFF(file_name)`

从 OFF 文件初始化三角形网格。

- `file_name`（string）：OFF 文件的名称。

#### `Decimate(num_faces)`

简化网格以减少面片数量。

- `num_faces`（int）：简化后网格的目标面片数量。

#### `MakeConvex()`

将网格转换为凸的。

#### `AlignAxes()`

对齐网格的各轴。

------

## InitPyShapeModule

该函数初始化一个包含各种形状类和函数的 Python 模块。调用以下函数将各自的类添加到模块中：

### `InitPyShape`
### `InitPySphere`
### `InitPyPointSphere`
### `InitPyPlane`
### `InitPyTriangle`
### `InitPyCylinder`
### `InitPyEllipsoid`
### `InitPySphericalHarmonics`
### `InitPyPolySuperEllipsoid`
### `InitPyPolySuperQuadrics`
### `InitPyLevelSet`
### `InitPyTriMesh`
