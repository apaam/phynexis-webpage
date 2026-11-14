---
title: "LevelSetFunction"
displayed_sidebar: pythonApiSidebar
---

该类表示一个水平集函数。

### 构造函数

#### `LevelSetFunction()`

创建 LevelSetFunction 类的新实例。

### 属性

#### `corner`

一个向量，表示水平集函数的角点。

#### `spacing`

一个向量，表示水平集函数的间距。

#### `dim`

一个整数，表示水平集函数的维度。

### 方法

#### `SetCorner(corner)`

设置水平集函数的角点。

- `corner`（vector）：表示要设置的角点的向量。

#### `SetSpacing(spacing)`

设置水平集函数的间距。

- `spacing`（vector）：表示要设置的间距的向量。

#### `SetDimension(dim)`

设置水平集函数的维度。

- `dim`（int）：表示要设置的维度的整数。

#### `SignedDistance(pos)`

计算给定位置处的有符号距离。

- `pos`（vector）：表示要计算有符号距离的位置的向量。

#### `GradientInterpolate(pos) `

使用插值计算给定位置处的梯度。

- `pos`（vector）：表示要计算梯度的位置的向量。

#### `GradientMinus(pos)`

使用负侧计算给定位置处的梯度。

- `pos`（vector）：表示要计算梯度的位置的向量。

#### `GradientPlus(pos)`

使用正侧计算给定位置处的梯度。

- `pos`（vector）：表示要计算梯度的位置的向量。

#### `Reinitialization()`

重新初始化水平集函数。

#### `Reinitialization(iterations, cfl)`

使用指定的迭代次数和 CFL 系数重新初始化水平集函数。

- `iterations`（int）：要执行的迭代次数。默认值为 1。
- `cfl`（double）：要使用的 CFL 系数。默认值为 0.5。

----- 

## STLReader

该类用于读取 STL 文件。

### 构造函数

#### `STLReader()`

创建 STLReader 类的新实例。

### 方法

#### `ReadFile(filename)`

读取 STL 文件并返回顶点和三角形。

- `filename`（string）：要读取的 STL 文件的名称。

-----

## STLModel

该类表示从 STL 文件加载的三维模型。

### 构造函数

#### `STLModel()`

创建 STLModel 类的新实例。

#### `STLModel(vertices, facets)`

使用指定的顶点和面片创建 STLModel 类的新实例。

- `vertices`（list）：模型中的顶点列表，其中每个顶点是一个三维向量。
facets（list）：模型中的面片列表，其中每个面片是一个包含三个顶点索引的元组。

### 属性

#### `vertices`

模型中的顶点列表，其中每个顶点是一个三维向量。

#### `facets`

模型中的面片列表，其中每个面片是一个包含三个顶点索引的元组。

### 方法

#### `InitFromSTL(file_path)`

加载 STL 文件并据此初始化模型。

- `file_path`（string）：STL 文件的路径。

#### `InitFromOFF(file_path)`

加载 OFF 文件并据此初始化模型。

- `file_path`（string）：OFF 文件的路径。

#### `Translate(translation)`

按指定的平移向量平移模型。

- `translation`（list）：表示平移的三维向量。

#### `Rotate(rotation)`

按指定的旋转矩阵旋转模型。

- `rotation`（list）：一个 3x3 旋转矩阵。

#### `CopyPose()`

创建模型当前位姿的副本。

#### `CopyPoseDev()`

在设备上创建模型当前位姿的副本。

#### `SaveAsVTK(file_path)`

将模型保存为 VTK 文件。

- `file_path`（string）：输出 VTK 文件的路径。

#### `SaveAsSTL(file_path)`

将模型保存为 STL 文件。

- `file_path`（string）：输出 STL 文件的路径。

#### `RemoveUnreferencedVertices()`

移除模型中未被任何面片引用的顶点。

#### `RemoveDuplicateVertices()`

移除模型中的重复顶点。

#### `ReorientFacets()`

重新定向模型中的面片，使其法向朝外。

#### `Decimate(target_num_faces)`

使用网格简化减少模型中的面片数量。

- `target_num_faces`（int）：简化后模型中期望的面片数量。

#### `Standardize()`

通过将模型居中到原点并缩放到单位尺寸来标准化模型。

#### `SetSize(size)`

将模型缩放到指定尺寸。

- `size`（float）：模型的期望尺寸。

#### `MakeConvex()`

将模型转换为凸包。

#### `SmoothMesh(smoothing_iterations)`

通过将每个顶点的位置与其相邻顶点的位置取平均来平滑网格。

- `smoothing_iterations`（int）：要执行的光滑迭代次数。

#### `MergeSTLModel(other_model)`

将当前模型与另一个 STLModel 合并。

- `other_model`（STLModel）：要与之合并的模型。

#### `GetTriangleStrips()`

将模型返回为一组三角形条带。

#### `IsFaceOutside(facet_index, point)`

检查给定点是否位于指定索引的面之外。

- `facet_index`（int）：要检查的面的索引。
- `point`（list）：表示要检查的点的三维向量。

#### `IsConvex()`

检查模型是否为凸的。

-----

## WSCVTSampler

该类表示一种采样器，采用加权随机配点（weighted stochastic collocation，WSC）方法结合变量变换技术（variable transformation technique，VTT）。

### 构造函数

#### `WSCVTSampler(max_iters=1000, tol=1e-6)`

创建 WSCVTSampler 类的新实例。

- `max_iters`（int，可选）：优化算法的最大迭代次数。默认值为 1000。
- `tol`（float，可选）：优化算法的容差。默认值为 1e-6。

### 属性

#### `max_iters`

优化算法的最大迭代次数。

#### `tol`

优化算法的容差。

方法

#### `GetInstance()`

返回 WSCVTSampler 类的单例实例。

#### `Get(num_samples, new_random=False)`

使用 WSC 方法结合 VTT 生成一组样本。

- `num_samples`（int）：要生成的样本数量。
- `new_random`（bool，可选）：若为 True，则生成一组新的随机数。默认值为 False。

-----

## Voronoi

该类表示一个 Voronoi 对象。

### 方法

#### `Solve(points, stl_model, bool_val)`

给定一组点和 STLModel，计算 Voronoi 剖分。

- `points`（`VecXT<Vec3d>`）：一个 Vec3d 点的向量。
- `stl_model`（STLModel）：STLModel 的实例。
- `bool_val`（bool）：一个布尔值。

#### `Solve(stl_model, int_val1, int_val2, double_val, bool_val)`

给定 STLModel 及指定参数，计算 Voronoi 剖分。

- `stl_model`（STLModel）：STLModel 的实例。
- `int_val1`（int）：一个整数值。
- `int_val2`（int）：一个整数值。
- `double_val`（double）：一个双精度值。
- `bool_val`（bool）：一个布尔值。

#### `SaveAsVTK()`

将 Voronoi 剖分保存为 VTK 文件。

-----

## Cork

该类提供用于三角形网格布尔运算的方法。

### 构造函数

#### `Cork()`

创建 Cork 类的新实例。

### 方法

#### `MeshIntersect(vertices1, triangles1, vertices2, triangles2, vertices_out=None, triangles_out=None, labels_out=None)`

计算两个三角形网格之间的交集。

- `vertices1`（`VecXT<Vec3d>`）：定义第一个网格的顶点向量。
- `triangles1`（`VecXT<Vec3i>`）：定义第一个网格的三角形向量。
- `vertices2`（`VecXT<Vec3d>`）：定义第二个网格的顶点向量。
- `triangles2`（`VecXT<Vec3i>`）：定义第二个网格的三角形向量。
- `vertices_out`（`VecXT<Vec3d>`，可选）：用于存储输出顶点的向量。若未提供，将创建一个新的向量。
- `triangles_out`（`VecXT<Vec3i>`，可选）：用于存储输出三角形的向量。若未提供，将创建一个新的向量。
- `labels_out`（`VecXT<int>`，可选）：用于存储输出标签的向量。若未提供，将创建一个新的向量。

#### `MeshUnion(vertices1, triangles1, vertices2, triangles2, vertices_out=None, triangles_out=None, labels_out=None)`

计算两个三角形网格的并集。

- `vertices1`（`VecXT<Vec3d>`）：定义第一个网格的顶点向量。
- `triangles1`（`VecXT<Vec3i>`）：定义第一个网格的三角形向量。
- `vertices2`（`VecXT<Vec3d>`）：定义第二个网格的顶点向量。
- `triangles2`（`VecXT<Vec3i>`）：定义第二个网格的三角形向量。
- `vertices_out`（`VecXT<Vec3d>`，可选）：用于存储输出顶点的向量。若未提供，将创建一个新的向量。
- `triangles_out`（`VecXT<Vec3i>`，可选）：用于存储输出三角形的向量。若未提供，将创建一个新的向量。
- `labels_out`（`VecXT<int>`，可选）：用于存储输出标签的向量。若未提供，将创建一个新的向量。

#### `MeshDifference(vertices1, triangles1, vertices2, triangles2, vertices_out=None, triangles_out=None, labels_out=None)`

计算两个三角形网格之间的差集。

- `vertices1`（`VecXT<Vec3d>`）：定义第一个网格的顶点向量。
- `triangles1`（`VecXT<Vec3i>`）：定义第一个网格的三角形向量。
- `vertices2`（`VecXT<Vec3d>`）：定义第二个网格的顶点向量。
- `triangles2`（`VecXT<Vec3i>`）：定义第二个网格的三角形向量。
- `vertices_out`（`VecXT<Vec3d>`，可选）：用于存储输出顶点的向量。若未提供，将创建一个新的向量。
- `triangles_out`（`VecXT<Vec3i>`，可选）：用于存储输出三角形的向量。若未提供，将创建一个新的向量。
- `labels_out`（`VecXT<int>`，可选）：用于存储输出标签的向量。若未提供

-----

## OpenMP

该模块为 `OpenMP` 提供绑定，后者是 C++ 中并行编程的一项规范。

### 函数

`omp_get_max_threads() -> int`

返回并行区段中可使用的最大线程数。

`omp_set_num_threads(num_threads: int) -> None`

设置并行区段中要使用的线程数。

- `num_threads (int)`：要使用的线程数。
