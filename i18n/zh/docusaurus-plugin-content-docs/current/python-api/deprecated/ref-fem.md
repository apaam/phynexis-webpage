---
title: "TetMesh"
displayed_sidebar: pythonApiSidebar
---

该类表示四面体网格。

### 构造函数

#### `TetMesh()`

创建 TetMesh 类的新实例。

#### `TetMesh(nodes, elements, scale)`

根据给定的节点和单元，按指定缩放比例创建 TetMesh 类的新实例。

- `nodes`（list of Vec3d）：节点列表。
- `elements`（list of Vec3i）：单元列表。
- `scale`（float）：缩放因子。

### 属性

#### `nodes`

节点列表。

#### `elements`

单元列表。

#### `bound_facets`

边界面列表。

#### `bound_edges`

边界边列表。

#### `bound_nodes`

边界节点列表。

#### `surface_nodes`

表面节点列表。

#### `surface_facets`

表面面列表。

#### `surface_node_linked_boundaries`

与表面节点相连的边界列表。

### 方法

#### `GetSurfaceSTL()`

以 STL 格式返回表面网格。

#### `SaveAsVTK(filename)`

将网格以 VTK 格式保存到指定文件。

- `filename`（str）：要保存到的文件名。

#### `Init()`

初始化网格。

-------

## Membrane

该类表示模拟中的膜。

### 构造函数

#### `__init__(radius, height)`

创建 PyMembrane 类的新实例。

- `radius`（float）：膜的半径。
- `height`（float）：膜的高度。

#### `__init__(radius, height, mesh_size)`

创建 PyMembrane 类的新实例。

- `radius`（float）：膜的半径。
- `height`（float）：膜的高度。
- `mesh_size`（float）：网格尺寸。

#### `__init__(radius, height, mesh_size, neo_k, neo_mu, density)`

创建 PyMembrane 类的新实例。

- `radius`（float）：膜的半径。
- `height`（float）：膜的高度。
- `mesh_size`（float）：网格尺寸。
- `neo_k`（float）：膜的 Neo-Hookean 常数。
- `neo_mu`（float）：膜的 Neo-Hookean 系数。
- `density`（float）：膜的密度。

### 属性

#### `radius` (float): 

膜的半径。

#### `height` (float): 

膜的高度。

#### `mesh_size` (float): 

网格尺寸。

#### `center` (tuple of floats): 

膜的中心坐标。

- `neo_k`（float）：膜的 Neo-Hookean 常数。
- `neo_mu`（float）：膜的 Neo-Hookean 系数。
- `density`（float）：膜的密度。
- `thickness`（float）：膜的厚度。
- `damp_coef`（float）：膜的阻尼系数。
- `timestep`（float）：膜的时间步长。

- `nodes`（list of tuples of floats）：膜中节点的坐标。
- `elements`（list of tuples of ints）：膜中单元的连接关系。
- `elemental_stress`（list of tuples of floats）：膜的单元应力。
- `nodal_vols`（list of floats）：膜的节点体积。
- `nodal_vels`（list of tuples of floats）：膜的节点速度。
- `bc_facet_pressure`（list of floats）：膜的边界条件压力。
- `bc_facet_forces`（list of tuples of floats）：膜的边界条件力。
- `bc_nodal_vels` 
(list of tuples of floats): 

膜的边界条件节点速度。

### 方法

#### `Remesh()`

重新划分膜的网格。

#### `SetBCNodalVelocity(nodal_vels)`

设置膜的边界条件节点速度。

- `nodal_vels`（list of tuples of floats）：膜的边界条件节点速度。

#### `Init()`

初始化膜。

#### `Solve()`

求解膜。

#### `SaveAsVTK(filename: str)`

将膜保存为 VTK 文件。

- `filename`（str）：VTK 文件的文件名。
