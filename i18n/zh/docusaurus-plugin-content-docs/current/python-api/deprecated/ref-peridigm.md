---
title: "Peridigm"
displayed_sidebar: pythonApiSidebar
---

## DomainSplittor

该类表示一个计算域拆分器。

### 构造函数

#### `DomainSplittor()`

创建 DomainSplittor 类的新实例。

### 方法

#### `InitFromSTL(filename, num_parts)`

从 STL 文件初始化计算域拆分器。

- `filename`（string）：要读取的 STL 文件的名称。
- `num_parts`（int）：将计算域拆分成的部分数量。

-------

## LevelSetSplittor

该类表示一个水平集拆分器，它是计算域拆分器的一种。

### 构造函数

#### `LevelSetSplittor()`

创建 LevelSetSplittor 类的新实例。

### 方法

#### `InitFromDistanceMap(filename)`

从距离图文件初始化水平集拆分器。

- `filename`（string）：要读取的距离图文件的名称。

#### `InitFromDistanceMap (x_min, x_max, y_min, y_max, z_min, z_max, num_parts, distance_map)`

从距离图初始化水平集拆分器。

- `x_min`（double）：计算域的最小 x 坐标。
- `x_max`（double）：计算域的最大 x 坐标。
- `y_min`（double）：计算域的最小 y 坐标。
- `y_max`（double）：计算域的最大 y 坐标。
- `z_min`（double）：计算域的最小 z 坐标。
- `z_max`（double）：计算域的最大 z 坐标。
- `num_parts`（int）：将计算域拆分成的部分数量。
- `distance_map`（`VecXT<double>`）：包含距离图数据的向量。

#### `InitFromSTL(stl_model, num_parts)`

从 STL 模型初始化水平集拆分器。

- `stl_model`（STLModel）：用于初始化的 STL 模型。
- `num_parts`（int）：将计算域拆分成的部分数量。

#### `GetPeriDigmNodes()`

返回计算域的 Peridigm 节点数据。

#### `MakePorosity(radius)`

为计算域添加孔隙。

- `radius`（double）：孔隙的半径。

#### `GetSTLModel()`

返回计算域的 STL 模型。

#### `GetSTLModel(part_ids)`

返回计算域中指定部分集合的 STL 模型。

- `part_ids`（`VecXT<int>`）：包含要纳入模型的各计算域部分 ID 的向量。

--------

## TetMeshSplittor

该类表示一个四面体网格拆分器。

### 构造函数

#### `TetMeshSplittor()`

创建 TetMeshSplittor 类的新实例。

### 方法

#### `InitFromSTL(stl_model, num_partitions)`

从 STL 模型初始化四面体网格拆分器。

- `stl_model`（STLModel）：用于初始化的 STL 模型。
- `num_partitions`（int）：将网格拆分成的分区数量。

#### `GetPeriDigmNodes()`

获取 Peridigm 节点。

#### `MakePorosity()`

在网格中生成孔隙。

#### `GetSTLModel()`

获取 STL 模型。

返回一个表示 STL 模型的 `VecXT<int>` 对象。

#### `GetSTLModel(node_id)

获取 STL 模型。

- `node_id`（`VecXT<int>`）：要获取其 STL 模型的节点 ID。

返回一个表示指定节点 ID 对应 STL 模型的 `VecXT<int>` 对象。

--------

## PeriDigmDiscretization

该类表示 PeriDigm 模型的离散化。

### 构造函数

#### `PeriDigmDiscretization()`

创建 PeriDigmDiscretization 类的新实例。

### 属性

#### `type`

一个枚举，指定离散化的类型。可能的值为：

#### `level_set`

水平集离散化

#### `tetmesh`

四面体网格离散化

#### `domain_splittor`

用于将计算域拆分为块的域拆分器。

#### `nodes`

离散化的节点。

#### `node_block_indices`

节点的块索引。

#### `node_vols`

节点的体积。

### 方法

#### `InitFromSTL(stl_file_path, num_partitions)`

从 STL 文件初始化离散化。

- `stl_file_path`（string）：STL 文件的路径。
- `num_partitions`（int）：将计算域拆分成的分区数量。

#### `InitFromSTL(stl_model, num_partitions)`

从 STL 模型初始化离散化。

- `stl_model`（STLModel）：要使用的 STL 模型。
- `num_partitions`（int）：将计算域拆分成的分区数量。

#### `InitFromDistanceMap(distance_map_file_path, num_partitions)`

从距离图文件初始化离散化。

- `distance_map_file_path`（string）：距离图文件的路径。
- `num_partitions`（int）：将计算域拆分成的分区数量。

#### `InitFromGrid(grid_file_path, num_partitions)`

从网格文件初始化离散化。

- `grid_file_path`（string）：网格文件的路径。
- `num_partitions`（int）：将计算域拆分成的分区数量。

#### `MakePorosity(porosity)`

为离散化添加孔隙。

- `porosity`（float）：要添加的孔隙率。

#### `WriteInputFile(node_file_path)`

写出离散化的输入文件。

- `node_file_path`（string）：写出节点文件的路径。

#### `GetNodeSize()`

获取离散化中节点的尺寸。

--------

## PeriDigmDiscretization

该类表示一个 PeriDigm 离散化。

### 构造函数

#### `PeriDigmDiscretization()`

创建 PeriDigmDiscretization 类的新实例。

### 枚举

#### `Type`

用于表示不同 PeriDigm 离散化类型的一个枚举类。
可用的值有：

- `level_set`
- `tetmesh`

### 属性

#### `type`

表示 PeriDigm 离散化类型的 Type 值。

#### `domain_splittor`

PeriDigm 离散化的域拆分器。

#### `nodes`

表示 PeriDigm 离散化节点的 Node 对象向量。

#### `node_block_indices`

表示节点块索引的 int 值向量。

#### `node_vols`

表示节点体积的 double 值向量。

### 方法

#### `InitFromSTL(filename, numBlocks)`

从 STL 文件初始化 PeriDigm 离散化。

- `filename`（string）：要加载的 STL 文件的文件名。
- `numBlocks`（int）：要创建的块数量。

#### `InitFromSTL(stl_model, numBlocks)`

从 STL 模型初始化 PeriDigm 离散化。

- `stl_model`（STLModel）：用于初始化的 STL 模型。
- `numBlocks`（int）：要创建的块数量。

#### `InitFromDistanceMap(distanceMap, numBlocks)`

从距离图初始化 PeriDigm 离散化。

- `distanceMap`（DistanceMap）：用于初始化的距离图。
- `numBlocks`（int）：要创建的块数量。

#### `InitFromGrid(grid, numBlocks)`

从网格初始化 PeriDigm 离散化。

- `grid`（Grid）：用于初始化的网格。
- `numBlocks`（int）：要创建的块数量。

#### `MakePorosity(porosity)`

设置 PeriDigm 离散化的孔隙率。

- `porosity`（double）：要设置的孔隙率。

#### `WriteInputFile(filename)`

将 PeriDigm 离散化写出到文件。

- `filename`（string）：要写入的文件名。

#### `GetNodeSize()`

返回 PeriDigm 离散化中节点的尺寸。

--------

## PeriDigmMaterial

该类表示 PeriDigm 中的一个材料模型。

### 构造函数

#### `PeriDigmMaterial()`

创建 PeriDigmMaterial 类的新实例。

### 属性

#### `type`

表示材料类型的枚举值。可能的值为：

- `Elastic`

#### `density`

材料的密度。

#### `youngs_modulus`

材料的杨氏模量。

#### `poissons_ratio`

材料的泊松比。

### 方法

#### `WriteInputFile(filename)`

将材料属性写出到输入文件。

- `filename`（string）：要写入的文件的名称。

--------

## PeriDigmDamageModel

该类表示 PeriDigm 库中的一个损伤模型。

### 构造函数

#### `PeriDigmDamageModel()`

创建 PeriDigmDamageModel 类的新实例。

### 属性

#### `type`

表示损伤模型类型的字符串。

#### `critical_stretch`

表示损伤模型临界伸长率的 double 值。

### 方法

#### `InitFromEnergyReleaseRate(energy_release_rate)`

基于能量释放率初始化损伤模型。

- `energy_release_rate`（double）：能量释放率。

#### `GetStretchFromEnergyReleaseRate(energy_release_rate)`

返回基于能量释放率计算得到的伸长率。

- `energy_release_rate`（double）：能量释放率。

#### `WriteInputFile(file_name)`

写出损伤模型的输入文件。

- `file_name`（string）：要写出的输入文件的名称。

--------

## PeriDigmBlock

该类表示 PeriDigm 模拟中的一个块。

### 构造函数

#### `PeriDigmBlock()`

创建 PeriDigmBlock 类的新实例。

### 属性

#### `node_indices`

构成该块的节点索引列表。

#### `material_id`

该块所用材料的整数 ID。

#### `damage_model_id`

用于模拟该块损伤的损伤模型的整数 ID。

#### `horizon`

模拟中使用的作用域。

### 方法

#### `WriteInputFile(file_name)`

将块信息写出到输入文件。

- `file_name`（string）：要写入的文件的名称。

---------

## PeriDigmBoundaryCondition

该类表示 PeriDigm 代码中的一个边界条件。

### 构造函数

#### `PeriDigmBoundaryCondition()`

创建 PeriDigmBoundaryCondition 类的新实例。

### 属性

#### `type`

指定边界条件类型的枚举。可能的值为：

#### `Prescribed_Displacement`

边界条件由指定的位移确定。

#### `Body_Force`

边界条件由体力确定。

#### `node_indices`

指定该边界条件所作用节点索引的整数列表。

#### `dim_activated`

指定该边界条件激活所在维度的整数列表。可能的值为 0、1 和 2，分别对应 x、y 和 z 方向。

#### `disp_rate`

指定该边界条件位移速率的浮点数。

#### `loading_rate`

指定该边界条件加载速率的浮点数。

#### `disp`

指定该边界条件位移的浮点数。

#### `loading`

指定该边界条件加载量的浮点数。

#### `mech_time`

指定该边界条件力学时间的浮点数。

### 方法

#### `InsertNode(node_index)`

向该边界条件所作用的节点列表中插入一个节点。

- `node_index`（int）：要插入的节点索引。

#### `SetActivatedDimensions(dimensions)`

设置该边界条件激活所在的维度。

- `dimensions`（int 列表）：指定该边界条件激活所在维度的整数列表。

#### `SetByDisplacementRate(rate)`

按指定的位移速率设置边界条件。

- `rate`（float）：要使用的位移速率。

#### `SetByLoadingRate(rate)`

按指定的加载速率设置边界条件。

- `rate`（float）：要使用的加载速率。

#### `SetByUltimateDisplacement(displacement)`

按指定的极限位移设置边界条件。

- `displacement`（float）：要使用的极限位移。

#### `SetByUltimateLoading(loading)`

按指定的极限加载量设置边界条件。

- `loading`（float）：要使用的极限加载量。

#### `WriteInputFile(filename)`

将边界条件写出到输入文件。

- `filename`（string）：要写入的文件的名称。

----------

## PeriDigmSettings

该类表示 PeriDigm 代码的设置。

### 构造函数

#### `PeriDigmSettings()`

创建 PeriDigmSettings 类的新实例。

### 属性

#### `result_dir`

表示存储模拟结果目录的字符串。

#### `peridigm_exe`

表示 PeriDigm 可执行文件路径的字符串。

#### `horizon_factor`

用于确定每个颗粒作用域的因子，为浮点数。

#### `use_auto_timestep`

一个布尔值，指示是否使用自动时间步。

#### `timestep`

表示要使用的时间步长的浮点数。

#### `timestep_factor`

用于确定每个颗粒时间步长的因子，为浮点数。

#### `mech_time`

表示模拟总力学时间的浮点数。

#### `loading_radius_factor`

用于确定每个颗粒加载半径的因子，为浮点数。

#### `constrain_radius_factor`

用于确定每个颗粒约束半径的因子，为浮点数。

#### `output_freqency`

表示输出数据频率的整数。

### 方法

#### `WriteInputFile(input_file_path)`

写出 PeriDigm 代码的输入文件。

- `input_file_path`（string）：要写出的输入文件的路径。

----------

## DEMFragment

该类表示一个离散元方法（DEM）片段。

### 构造函数

#### `DEMFragment()`

创建 DEMFragment 类的新实例。

### 属性

#### `shape_type`

表示片段形状类型的整数。

#### `sphere_size`

表示片段球尺寸的浮点数。

#### `stl_model`

表示片段 STL 模型的 STLModel 对象。

#### `vel`

表示片段速度的 Vec3d 对象。

#### `spin`

表示片段自旋的 Vec3d 对象。

### 方法

InitLevelSet(level_set)

根据给定的水平集向片段施加边界力。

- `level_set`（LevelSet）：表示边界的水平集。

#### `ResolverOverlap(other_frag)`

解决该片段与另一片段之间的重叠。

- `other_frag`（DEMFragment）：要与之解决重叠的另一片段。

#### `ReInitSTLModel()`

重新初始化片段的 STL 模型。

--------

## ParticleStrengthParameters

该类表示颗粒的强度参数。

### 构造函数

#### `ParticleStrengthParameters()`

创建 ParticleStrengthParameters 类的新实例。

### 属性

#### `ref_size`

颗粒的参考尺寸。

#### `ref_energy_release_rate`

颗粒的参考能量释放率。

#### `weibull_modulus`

颗粒的 Weibull 模量。

#### `weibull_coef_a`

颗粒的 Weibull 系数 A。

#### `weibull_coef_b`

颗粒的 Weibull 系数 B。

#### `min_breakable_size`

颗粒的最小可破碎尺寸。

### 方法

#### `GetEnergyReleaseRate(size)`

计算给定尺寸下颗粒的能量释放率。

- `size`（float）：颗粒的尺寸。

#### `GetEnergyReleaseRate(size, strength)`

计算给定尺寸和强度下颗粒的能量释放率。

- `size`（float）：颗粒的尺寸。
- `strength`（float）：颗粒的强度。

--------

## PeriDigmSimulator

该类表示一个 PeriDigm 模拟器。

### 构造函数

#### `PeriDigmSimulator()`

创建 PeriDigmSimulator 类的新实例。

### 属性

#### `discretization`

模拟中使用的离散化。

#### `materials`

模拟中使用的材料。

#### `damage_models`

模拟中使用的损伤模型。

#### `blocks`

模拟中使用的块。

#### `boundary_conditions`

模拟中使用的边界条件。

#### `settings`

模拟中使用的设置。

### 方法

#### `Clear()`

清除与该模拟器关联的所有数据。

#### `InsertMaterial(material)`

向模拟器插入一个材料。

- `material`（Material）：要插入的材料。

#### `InsertDamageModel(damage_model)`

向模拟器插入一个损伤模型。

- `damage_model`（DamageModel）：要插入的损伤模型。

#### `InsertBlock(block)`

向模拟器插入一个块。

- `block`（Block）：要插入的块。

#### `InsertBoundaryCondition(boundary_condition)`

向模拟器插入一个边界条件。

- `boundary_condition`（BoundaryCondition）：要插入的边界条件。

#### `InitDefaultSetup()`

使用默认设置初始化模拟器。

#### `InitAutoTimestep()`

使用自动时间步设置初始化模拟器。

#### `WriteNodeFile()`

写出模拟器的节点文件。

#### `WriteNodeSetFile()`

写出模拟器的节点集文件。

#### `WriteInputFile()`

写出模拟器的输入文件。

#### `Solve()`

运行模拟。

#### `SetUpResultDirectory()`

为模拟建立结果目录。

#### `CleanUpResultDirectory()`

清理模拟的结果目录。

--------

## PeriDigmDEMCoupler

该类表示近场动力学与 DEM 模型之间的耦合器。

### 构造函数

#### `PeriDigmDEMCoupler()`

创建 PeriDigmDEMCoupler 类的新实例。

### 属性

#### `particle`

近场动力学颗粒系统。

#### `pd_sim`

近场动力学模拟。

#### `base_dir`

输出文件的基础目录。

#### `sub_dir_index`

输出文件的子目录索引。

#### `mesh_res`

DEM 网格的分辨率。

#### `node_size_ave`

DEM 网格节点的平均尺寸。

#### `mech_time`

力学时间步长。

#### `surface_stl`

表示模拟计算域表面的 STL 文件的路径。

#### `boundary_force_nodes`

边界上施加力的节点。

#### `boundary_force_node_vols`

与边界受力节点关联的体积。

#### `boundary_force_values`

边界力的值。

#### `unbalanced_force_nodes`

施加不平衡力的节点。

#### `unbalanced_force_values`

不平衡力的值。

#### `use_customized_loading_rate`

一个标志，指示是否使用自定义加载速率。

#### `loading_rate`

加载速率。

#### `loading_steps`

加载步数。

#### `is_broken`

一个标志，指示材料是否已破碎。

#### `damage_fraction_limit`

损伤分数上限。

#### `fragment_vol_limit`

片段体积上限。

#### `ignore_fines`

一个标志，指示是否忽略细屑。

#### `use_alpha_shape`

一个标志，指示是否使用 alpha 形状。

#### `fragment_alpha`

用于生成片段的 alpha 值。

#### `strength_params`

强度参数。

#### `material_params`

材料参数。

### 方法

#### `Init()`

初始化 DEM 耦合器。

#### `ApplyBoundaryForce()`

施加边界力。

#### `Solve()`

求解 DEM 耦合器。

#### `CheckBreakage()`

检查破碎情况。

#### `GetFragments()`

获取片段。
