---
title: "DEMObjectPool"
displayed_sidebar: pythonApiSidebar
---

该类表示一个 DEM 对象池。

### 构造函数

DEMObjectPool 类没有构造函数。

### 方法

#### `init()`

初始化 DEMObjectPool。

#### `GetParticle()`

获取对象池中颗粒对象的引用。

- 返回：Particle 对象的引用。

#### `GetContactPP()`

获取对象池中 ContactPP 对象的引用。

- 返回：ContactPP 对象的引用。

#### `GetContactPW()`

获取对象池中 ContactPW 对象的引用。

- 返回：ContactPW 对象的引用。

#### `Clone(contact_pp)`

在对象池中创建 ContactPP 对象的副本。

`contact_pp`（ContactPP const*）：指向要克隆的 ContactPP 对象的指针。

- 返回：新 ContactPP 对象的引用。

#### `Clone(contact_pw)`

在对象池中创建 ContactPW 对象的副本。

`contact_pw`（ContactPW const*）：指向要克隆的 ContactPW 对象的指针。

- 返回：新 ContactPW 对象的引用。

-------

## Scene

该类表示一个模拟场景。

### 构造函数

#### `Scene()`

创建 Scene 类的新实例。

### 属性

#### `gravity_coef`

表示重力加速度系数的浮点数。

#### `contact_model_map`

将接触模型标签映射到对应 ContactModel 对象的字典。

#### `bond_model_table`

粘结模型名称的列表。

#### `collision_model_table`

碰撞模型名称的列表。

#### `particle_list`

Particle 对象的列表。

#### `particle_proxy_list`

ParticleProxy 对象的列表。

#### `particle_ghost_list`

ParticleGhost 对象的列表。

#### `wall_list`

Wall 对象的列表。

#### `wall_ghost_list`

WallGhost 对象的列表。

#### `particle_map`

将颗粒 ID 映射到对应 Particle 对象的字典。

#### `shape_map`

将形状 ID 映射到对应 Shape 对象的字典。

#### `local_shape_list`

局部形状 ID 的列表。

### 方法

#### `InsertContactModel(contact_model)`

将接触模型插入场景。

- `contact_model`（ContactModel）：要插入的接触模型。

#### `SetNumberOfMaterials(num_materials)`

设置场景中的材料数量。

- `num_materials`（int）：材料数量。

#### `SetCollisionModel(i, j, contact_model)`

设置两种材料之间的碰撞模型。

- `i`（int）：第一种材料的索引。
- `j`（int）：第二种材料的索引。
- `contact_model`（ContactModel）：用于碰撞的接触模型。

#### `InsertShape(shape)`

将形状插入场景。

- `shape`（Shape）：要插入的形状。

#### `InsertShape(shapes)`

将多个形状插入场景。

- `shapes`（Shape 列表）：要插入的形状。

#### `InsertParticle(particle)`

将颗粒插入场景。

- `particle`（Particle）：要插入的颗粒。

#### `InsertParticle(particles)`

将多个颗粒插入场景。

- `particles`（Particle 列表）：要插入的颗粒。

#### `InsertParticle(bonded_spheres)`

将粘结球插入场景。

- `bonded_spheres`（BondedSpheres）：要插入的粘结球。

#### `InsertParticle(bonded_spheres_list)`

将多个粘结球插入场景。

- `bonded_spheres_list`（BondedSpheres 列表）：要插入的粘结球。

#### `InsertParticle(bonded_voronois)`

将粘结 Voronoi 插入场景。

- `bonded_voronois`（BondedVoronois）：要插入的粘结 Voronoi。

#### `InsertParticle(bonded_voronois_list)`

将多个粘结 Voronoi 插入场景。

- `bonded_voronois_list`（BondedVoronois 列表）：要插入的粘结 Voronoi。

#### `InsertWall(wall)`

将墙插入场景。

- `wall`（Wall）：要插入的墙。

#### `InsertWall(walls)`

将多个墙插入场景。

- `walls`（Wall 列表）：要插入的墙。

#### `RemoveShape(shape)`

从场景中移除形状。

- `shape`（Shape）：要移除的形状。

#### `RemoveParticle(particle)`

从场景中移除颗粒。

- `particle`（Particle）：要移除的颗粒。

#### `RemoveParticle(index)`

按索引从场景中移除颗粒。

- `index`（int）：要移除的颗粒索引。

#### `RemoveWall(wall)`

从场景中移除墙。

- `wall`（Wall）：要移除的墙。

#### `RemoveWall(index)`

按索引从场景中移除墙。

- `index`（int）：要移除的墙的索引。

#### `InsertContactModel(contact_model)`

将接触模型插入场景。

- `contact_model`（ContactModel）：要插入的接触模型。

#### `GetShapes()`

返回场景中形状向量的引用。

#### `InScene(shape)`

检查形状是否在场景中。

- `shape`（Shape）：要检查的形状。

#### `InScene(contact_model)`

检查接触模型是否在场景中。

- `contact_model`（ContactModel）：要检查的接触模型。

#### `SetNumberOfMaterials(num_materials)`

设置场景中的材料数量。

- `num_materials`（int）：材料数量。

#### `SetBondModel(i, j, contact_model)`

设置两个颗粒之间的粘结模型。

- `i`（int）：第一个颗粒的索引。
- `j`（int）：第二个颗粒的索引。
- `contact_model`（ContactModel）：用于粘结的接触模型。


#### `SetBondModel(i, j, contact_model_label)`

设置两个颗粒之间的粘结模型。

- `i`（int）：第一个颗粒的索引。
- `j`（int）：第二个颗粒的索引。
- `contact_model_label`（str）：用于粘结的接触模型标签。

#### `SetCollisionModel(i, j, contact_model)`

设置两个颗粒之间的碰撞模型。

- `i`（int）：第一个颗粒的索引。
- `j`（int）：第二个颗粒的索引。
- `contact_model`（ContactModel）：用于碰撞的接触模型。

#### `SetCollisionModel(i, j, contact_model_label)`

设置两个颗粒之间的碰撞模型。

- `i`（int）：第一个颗粒的索引。
- `j`（int）：第二个颗粒的索引。
- `contact_model_label`（str）：用于碰撞的接触模型标签。

#### `SetGravity(gravity)`

设置场景的重力向量。

- `gravity`（Vec3）：重力向量。

#### `GetBondModel(particle1, particle2)`

获取两个颗粒之间的粘结模型。

- `particle1`（Particle）：第一个颗粒。
- `particle2`（Particle）：第二个颗粒。

#### `GetBondModel(particle, wall)`

获取颗粒与墙之间的粘结模型。

- `particle`（Particle）：颗粒。
- `wall`（Wall）：墙。

#### `GetCollisionModel(particle1, particle2)`

返回两个颗粒之间碰撞模型的引用。

- `particle1`（Particle）：第一个颗粒。
- `particle2`（Particle）：第二个颗粒。

#### `GetCollisionModel(particle, wall)`

返回颗粒与墙之间碰撞模型的引用。

- `particle`（Particle）：颗粒。
- `wall`（Wall）：墙。

#### `AutoReadRestart()`

自动读取重启文件并据此建立模拟。

#### `ReadRestartShapes()`

从重启文件读取形状数据。

#### `ReadRestartParticles()`

从重启文件读取颗粒数据。

#### `ReadRestartWalls()`

从重启文件读取墙数据。

#### `ReadRestartContacts()`

从重启文件读取接触数据。

#### `GetContactPPs()`

返回模拟中所有颗粒之间的接触的列表。

#### `GetContactPWs()`

返回模拟中所有颗粒与墙之间的接触的列表。

#### `ClearShapes()`

从场景中移除所有形状。

#### `ClearParticles()`

从场景中移除所有颗粒。

#### `ClearWalls()`

从场景中移除所有墙。

#### `ClearContactModels()`

从场景中移除所有接触模型。

#### `ClearContacts()`

从场景中移除所有接触。

#### `FindParticle(particle_id)`

按 ID 在模拟中查找颗粒。

- `particle_id`（int）：颗粒的 ID。

#### `FindWall(wall_id)`

按 ID 在模拟中查找墙。

- `wall_id`（int）：墙的 ID。

-------

## PackGenerator

该类表示一个堆积生成器。

### 构造函数

#### `PackGenerator()`

创建 PackGenerator 类的新实例。

### 静态方法

#### `GetGridPack()`

使用基于网格的算法生成堆积。

GetGridPack(xmin, xmax, ymin, ymax, zmin, zmax, nx, ny, nz, shapes)：使用基于网格的算法，根据给定的尺寸和各个方向的单元数，并使用所提供的形状生成堆积。

GetGridPack(xmin, xmax, ymin, ymax, zmin, zmax, nx, ny, nz, shape_vec)：使用基于网格的算法，根据给定的尺寸和各个方向的单元数，并使用所提供的形状向量生成堆积。

GetGridPack(xmin, xmax, ymin, ymax, zmin, zmax, nx, ny, nz, bonded_spheres)：使用基于网格的算法，根据给定的尺寸和各个方向的单元数，并使用所提供的粘结球生成堆积。

GetGridPack(xmin, xmax, ymin, ymax, zmin, zmax, nx, ny, nz, bonded_voronois)：使用基于网格的算法，根据给定的尺寸和各个方向的单元数，并使用所提供的粘结 Voronoi 生成堆积。

GetVoronoiPack
使用基于 Voronoi 的算法生成堆积。

GetVoronoiPack(xmin, xmax, ymin, ymax, zmin, zmax, n, shapes)：使用基于 Voronoi 的算法，根据给定的尺寸和各个方向的单元数，并使用所提供的形状生成堆积。

GetVoronoiPack(xmin, xmax, ymin, ymax, zmin, zmax, n, shape_vec)：使用基于 Voronoi 的算法，根据给定的尺寸和各个方向的单元数，并使用所提供的形状向量生成堆积。

GetVoronoiPack(stl_model, n, shape)：使用基于 Voronoi 的算法，根据给定的 STL 模型和各个方向的单元数，并使用所提供的形状生成堆积。

GetVoronoiPack(stl_model, n, shape_vec)：使用基于 Voronoi 的算法，根据给定的 STL 模型和各个方向的单元数，并使用所提供的形状向量生成堆积。


-------

## Particle

该类表示模拟中的一个颗粒。

### 构造函数

#### `Particle()`

创建 Particle 类的新实例。

### 属性

#### `id`

颗粒的 ID。

#### `shape`

颗粒形状的引用。

#### `bound_min`

颗粒的最小边界。

#### `bound_max`

颗粒的最大边界。

#### `margin`

颗粒的裕度。

#### `bound_disp`

颗粒的位移。

#### `material_type`

颗粒的材料类型。

#### `density`

颗粒的密度。

#### `mass`

颗粒的质量。

#### `moi_principal`

颗粒的惯性矩。

#### `damp_global`

颗粒的全局阻尼。

#### `pos`

颗粒的位置。

#### `quaternion`

颗粒的四元数。

#### `vel`

颗粒的速度。

#### `spin`

颗粒的自旋。

#### `vel_m0p5`

颗粒速度除以 0.5。

#### `spin_principal`

颗粒的主自旋。

#### `force`

作用在颗粒上的力。

#### `moment`

作用在颗粒上的力矩。

#### `dynamic_properties`

颗粒的动态属性。

#### `enable_rotation`

颗粒是否允许旋转。

#### `enable_bound_aabb`

颗粒是否受 AABB 约束。

#### `need_update_linked_list`

颗粒的链接列表是否需要更新。

#### `linked_cell_list`

颗粒的链接单元列表。

#### `linked_particle_list`

颗粒的链接颗粒列表。

#### `linked_wall_list`

颗粒的链接墙列表。

#### `contact_pp_lookup_table`

颗粒与颗粒之间的接触查找表。

#### `contact_pw_lookup_table`

颗粒与墙之间的接触查找表。

#### `is_on_edge`

颗粒是否位于边界上。

#### `need_send_out`

颗粒是否需要发送出去。

#### `linked_domain_list`

颗粒的链接计算域列表。

#### `need_update_stl_model`

颗粒的 STL 模型是否需要更新。

#### `stl_model`

颗粒的 STL 模型。

-------

## Wall

该类表示一个墙对象。

### 构造函数

#### `Wall()`

创建 Wall 类的新实例。

#### `Wall(shape)`

使用指定形状创建 Wall 类的新实例。

- `shape`（Shape）：墙的形状。

### 属性

#### `id`

墙的整数 ID。

#### `label`

墙的字符串标签。

#### `shape`

墙的形状。

#### `material_type`

墙的材料类型。

#### `enable_rotation`

一个布尔值，指示墙是否允许旋转。

#### `enable_bound_aabb`

一个布尔值，指示墙是否有轴对齐包围盒。

#### `bound_min`

包围盒的最小位置。

#### `bound_max`

包围盒的最大位置。

#### `bound_disp`

包围盒的位移。

#### `pos`

墙的位置。

#### `quaternion`

墙的四元数姿态。

#### `force`

作用在墙上的力。

#### `moment`
作用在墙上的力矩。

#### `vel`

墙的速度。

#### `spin`

墙的自旋。

#### `vel_spin`

墙的速度自旋。

#### `dynamic_properties`

包含墙的动态属性的映射。

#### `need_update_linked_list`

一个布尔值，指示墙的链接列表是否需要更新。

#### `linked_cell_list`

链接单元的列表。

#### `linked_particle_list`

链接颗粒的列表。

#### `contact_pw_lookup_table`

用于成对接触的查找表。

#### `need_update_stl_model`

一个布尔值，指示墙的 STL 模型是否需要更新。

#### `stl_model`

墙的 STL 模型。

### 方法

#### `SetShape(shape)`

设置墙的形状。

- `shape`（Shape）：墙的形状。

#### `SetPosition(pos)`

设置墙的位置。

- `pos`（Vec3d）：墙的位置。

#### `SetRodrigues(rot)`

设置墙的 Rodrigues 旋转。

- `rot`（Vec3d）：墙的 Rodrigues 旋转。

#### `SetQuaternion(quat)`

设置墙的四元数姿态。

- `quat`（Vec4d）：墙的四元数姿态。

#### `SetVelocity(vel)`
设置墙的速度。

- `vel`（Vec3d）：墙的速度。

#### `SetSpin(spin)`

设置墙的自旋。

- `spin`（Vec3d）：墙的自旋。

#### `SetVelocitySpin(vel, spin)`

设置墙的速度与自旋。

- `vel`（Vec3d）：墙的速度。
- `spin`（Vec3d）：墙的自旋。

#### `GetVelocity()`

返回：墙的速度。

#### `SetDynamicProperty(prop_name, prop_value)`

设置墙的动态属性。

- `prop_name`（string）：要设置的动态属性的名称。
- `prop_value`（float）：要为动态属性设置的值。

#### `GetDynamicProperty(prop_name)`

返回墙某个动态属性的值。

- `prop_name`（string）：动态属性的名称。

#### `AddForce(force)`

向墙施加力。

- `force`（Vec3d）：要施加的力。

#### `AddMoment(moment)`

向墙施加力矩。

- `moment`（Vec3d）：要施加的力矩。

#### `AddForce(f)`

向墙施加力。

- `f`（Vec3d）：要施加的力。

#### `AddMoment(m)`

向墙施加力矩。

- `m`（Vec3d）：要施加的力矩。

#### `AddForceAtomic(f)`

向墙施加原子力。

- `f`（Vec3d）：要施加的原子力。

#### `AddMomentAtomic(m)`

向墙施加原子力矩。

- `m`（Vec3d）：要施加的原子力矩。

#### `ClearForce()`

清除墙上的总力。

#### `ClearMoment()`

清除墙上的总力矩。

#### `ApplyContactForce(contact_pw, contact_force)`

向墙施加接触力。

- `contact_pw` ：墙上的接触点。
- `contact_force` ：要施加的接触力。

#### `UpdateContactForce(contact_pw, contact_force)`

更新墙上的接触力。

- `contact_pw`（Vec3d）：墙上的接触点。
- `contact_force`（Vec3d）：新的接触力。

#### `UpdateMotion()`

更新墙的运动。

- `t`（double，可选）：时间步长。默认值为 0。

#### `UpdateMotion(pos, quat, t)`

更新墙的运动。

- `pos`（Vec3d）：墙的位置。
- `quat`（Vec4d）：墙的四元数。
- `t`（double，可选）：时间步长。默认值为 0。

#### `UpdateMotion(pos, euler, t)`

更新墙的运动。

- `pos`（Vec3d）：墙的位置。
- `euler`（Vec3d）：墙的欧拉角。
- `t`（double，可选）：时间步长。默认值为 0。

#### `UpdateBound()`

更新墙的包围盒。

#### `ClearLinkedCells()`

清除墙的链接单元。

#### `ClearLinkedNeighs()`

清除墙的链接邻居。

#### `BuildContactLookUpTable()`

构建墙的接触查找表。

#### `ClearContactLookUpTable()`

清除墙的接触查找表。

#### `UpdateLinkedCells()`

更新墙的链接单元。

#### `UpdateLinkedNeighs()`

更新墙的链接邻居。

#### `GetContactPWs()`

获取墙的接触点与权重。

#### `UpdateSTLModel() `

更新墙的 STL 模型。

#### `SaveAsVTK(file_name)`

将墙保存为 VTK 文件。

- `file_name`（string）：要保存的文件的名称。

#### `Print()`

打印墙。

#### `FindLinked()`

查找墙的链接对象。

#### `FindContactRef(contact_pw)`

查找墙的接触引用对象。

-------

## WallBoxPlane

### 构造函数

#### `WallBoxPlane(x, y, z, w, h, d)`

使用以下参数创建 WallBoxPlane 类的新实例：

- `x`（float）：长方体中心的 x 坐标
- `y`（float）：长方体中心的 y 坐标
- `z`（float）：长方体中心的 z 坐标
- `w`（float）：长方体的宽度
- `h`（float）：长方体的高度
- `d`（float）：长方体的深度

### 方法

#### `GetShapes()`

返回墙的形状对象列表。

#### `GetWalls()`

返回墙的墙对象列表。

#### `ImportToScene()`

将墙对象导入模拟场景。

-------

## WallBoxPlate

这些类表示模拟场景中的墙对象，其形状为长方体，表面为平面或板。

### 构造函数

#### `WallBoxPlate(x, y, z, w, h, d)`

使用以下参数创建 WallBoxPlate 类的新实例：

- `x`（float）：长方体中心的 x 坐标
- `y`（float）：长方体中心的 y 坐标
- `z`（float）：长方体中心的 z 坐标
- `w`（float）：长方体的宽度
- `h`（float）：长方体的高度
- `d`（float）：长方体的深度


### 方法

#### `GetShapes()`

返回墙的形状对象列表。

#### `GetWalls()`

返回墙的墙对象列表。

#### `ImportToScene()`

将墙对象导入模拟场景。

-------

## BondedSpheres

该函数为 BondedSpheres 类初始化一个 PyBind11 模块。

### 属性

#### `sphere`

表示粘结球的 Sphere 对象。

#### `particle_list`

Particle 对象的列表。

#### `contact_list`

Contact 对象的列表。

#### `bond_pair_list`

粘结颗粒对的列表。

#### `bond_model`

用于计算粘结的 BondModel 对象的引用。

### 方法

#### `init()`

默认构造函数。

#### `init(BondedSpheres)`

拷贝构造函数，从另一个 BondedSpheres 对象初始化 BondedSpheres 对象。

#### `SetBondModel()`

设置用于计算粘结的粘结模型。

#### `Translate()`

平移 BondedSpheres 对象。

#### `RotateByRodrigues()`

使用 Rodrigues 旋转公式旋转 BondedSpheres 对象。

#### `GetCentroid()`
返回 BondedSpheres 对象的质心。

#### `InitFromSTL()`
从 STL 文件初始化 BondedSpheres 对象。

- `filename`（string）：STL 文件的路径。
- `radius`（float）：球体的半径。

#### `InitFromGrid()`

从网格初始化 BondedSpheres 对象。

#### `MakePorosity()`

在 BondedSpheres 对象中生成孔隙。

#### `InitBonds()`

初始化 BondedSpheres 对象中的粘结对。

#### `ImportToScene()`

将 BondedSpheres 对象导入场景。

-------

## BondedVoronois

该类表示一个粘结 Voronois 对象。

### 构造函数

#### `BondedVoronois()`

创建 BondedVoronois 类的新实例。

### 属性

#### `trimesh_list`

三角网格的列表。

#### `particle_list`

颗粒的列表。

#### `contact_list`

接触的列表。

#### `bond_pair_list`

粘结对的列表。

#### `cvt_max_iters`

CVT 算法的最大迭代次数。

#### `cvt_tol`

CVT 算法的容差。

#### `bond_model`

BondedVoronois 对象使用的粘结模型。

### 方法

#### `SetBondModel(bond_model)`

设置 BondedVoronois 对象使用的粘结模型。

- `bond_model`（BondModel）：要设置的粘结模型。

#### `Translate(x, y, z)`

平移 BondedVoronois 对象。

- `x`（float）：沿 x 方向平移的量。
- `y`（float）：沿 y 方向平移的量。
- `z`（float）：沿 z 方向平移的量。

#### `RotateByRodrigues(theta, u)`

按 Rodrigues 公式旋转 BondedVoronois 对象。

- `theta`（float）：旋转角度。
- `u`（array-like）：旋转轴。

#### GetCentroid()

获取 BondedVoronois 对象的质心。

#### `InitFromSTL(stl_file, label='')`

从 STL 文件初始化 BondedVoronois 对象。

- `stl_file`（string）：STL 文件的路径。

- `label`（string，可选）：对象的标签。默认值为空字符串。

#### `MakePorosity(porosity)`

使 BondedVoronois 对象具有孔隙。

- `porosity`（float）：期望的孔隙率。

#### `InitBonds()`

初始化 BondedVoronois 对象的粘结。

#### `RefreshPointers()`

刷新 BondedVoronois 对象的指针。

#### `SaveAsVTK(filename)`

将 BondedVoronois 对象保存为 VTK 文件。

- `filename`（string）：VTK 文件的名称。

#### `ImportToScene(scene)`

将 BondedVoronois 对象导入场景。

- `scene`（Scene）：要导入到的场景。

-------

## ContactPP

该类表示两个颗粒之间的接触模型。

### 构造函数

#### `ContactPP()`

创建 ContactPP 类的新实例。

#### `ContactPP(particle_1, particle_2)`

使用给定的颗粒创建 ContactPP 类的新实例。

- `particle_1`（Particle* const）：指向第一个颗粒的指针。

- `particle_2`（Particle* const）：指向第二个颗粒的指针。

### 属性

#### `particle_1`

指向参与接触的第一个颗粒的指针。

#### `particle_2`

指向参与接触的第二个颗粒的指针。

#### `bond_entries`

接触的粘结条目向量。

#### `collision_entries`

接触的碰撞条目向量。

#### `active`

一个布尔值，指示接触是否处于活动状态。

#### `dynamic_properties`

接触的动态属性字典。

### 方法

#### `SetBondModel(bond_model)`

设置接触的粘结模型。

- `bond_model`（BondModel*）：指向粘结模型的指针。

#### `SetCollisionModel(collision_model)`

设置接触的碰撞模型。

- `collision_model`（CollisionModel*）：指向碰撞模型的指针。

#### `EvaluateForceMoment()`

计算接触的力与力矩。

#### `ApplyToParticle()`

将接触力与力矩施加到颗粒上。

#### `ApplyToParticle1()`

将接触力与力矩施加到第一个颗粒上。

#### `ApplyToParticle2()`

将接触力与力矩施加到第二个颗粒上。

#### `IsActive()`

返回一个布尔值，指示接触是否处于活动状态。

#### `Clear()`

清除接触数据。

#### `Print()`

打印接触数据。

-------

## ContactPW

该类表示颗粒与墙之间的接触。

### 构造函数

#### `ContactPW(particle, wall)`

使用给定的颗粒和墙创建 `ContactPW` 类的新实例。

- `particle`（Particle 对象）：参与接触的颗粒。

- `wall`（Wall 对象）：参与接触的墙。

### 属性

#### `particle`

参与接触的颗粒。

#### `wall`

参与接触的墙。

#### `bond_model`

用于该接触的粘结模型。

#### `collision_model`

用于该接触的碰撞模型。

#### `bond_entries`

该接触的粘结条目列表。

#### `collision_entries`

该接触的碰撞条目列表。

#### `active`

一个布尔标志，指示该接触当前是否处于活动状态。

#### `dynamic_properties`

与该接触关联的动态属性字典。

### 方法

#### `SetBondModel(bond_model)`

设置接触的粘结模型。

- `bond_model`（BondModel 对象）：要用于该接触的粘结模型。

#### `SetCollisionModel(collision_model)`

设置接触的碰撞模型。

- `collision_model`（CollisionModel 对象）：要用于该接触的碰撞模型。

#### `EvaluateForceMoment()`

计算并返回接触的力与力矩。

#### `ApplyToParticle()`

将接触施加到参与接触的颗粒上。

#### `ApplyToWall()`

将接触施加到参与接触的墙上。

#### `IsActive()`

若接触当前处于活动状态则返回 True，否则返回 False。

#### `Clear()`

清除该接触的所有粘结条目和碰撞条目。

#### `Print()`

打印接触的相关信息。

-------
