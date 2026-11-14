---
title: "ModifierManager"
displayed_sidebar: pythonApiSidebar
---

该类管理一组可启用或禁用的修改器。

### 构造函数

#### `ModifierManager()`

创建 ModifierManager 类的新实例。

### 方法

#### `Insert(modifier)`

向管理器插入一个修改器。

- `modifier`（Modifier）：要插入的修改器。

#### `Enable(modifier)`

启用一个修改器。

- `modifier`（Modifier）：要启用的修改器。

#### `Enable(name)`

按名称启用修改器。

- `name`（string）：要启用的修改器名称。

#### `Disable(modifier)`

禁用一个修改器。

- `modifier`（Modifier）：要禁用的修改器。

#### `Disable(name)`

按名称禁用修改器。

- `name`（string）：要禁用的修改器名称。

-------

## Modifier

该类表示一个修改器。

### 构造函数

#### `Modifier()`

创建 Modifier 类的新实例。

### 属性

#### `label`

修改器的字符串标签。

#### `cycle_point`

一个整数，表示修改器将在哪个循环点执行。

#### `sim`

指向与该修改器关联的模拟对象的指针。

#### `scene`

指向与该修改器关联的场景对象的指针。

#### `update_with_scene`

一个布尔值，表示修改器是否应随场景更新。

#### `enable_logging`

一个布尔值，表示是否应为该修改器启用日志记录。

### 方法

#### `Clone()`

创建修改器的新实例。

#### `Init()`

初始化修改器。

#### `Enable()`

启用修改器。

#### `Disable()`

禁用修改器。

#### `Execute()`

执行修改器。

#### `Update()`

更新修改器。

-------

## BreakageAnalysisPD

该类表示 DEM 模拟中颗粒的破碎分析。

### 构造函数

#### `BreakageAnalysisPD()`

创建 BreakageAnalysisPD 类的新实例。

### 属性

#### `particle_id_list`

要纳入破碎分析的颗粒 ID 列表。

#### `use_particles_in_scene`

一个布尔值，表示是使用场景中的所有颗粒，还是仅使用 particle_id_list 中的颗粒。

#### `pd_dem_coupler`

PdDemCoupler 类的实例，用于将破碎分析与 DEM 模拟耦合。

### 方法

#### `SetRootPath(root_path)`

设置破碎分析输出文件的根路径。

- `root_path`（string）：输出文件根目录的路径。

#### `SetExecuteByTime(start_time, end_time, time_step)`

设置按时间执行破碎分析的时间范围和时间步长。

- `start_time`（float）：破碎分析的开始时间。
- `end_time`（float）：破碎分析的结束时间。
- `time_step`（float）：破碎分析的时间步长。

#### `SetExecuteByCycles(start_cycle, end_cycle, cycle_step)`

设置按循环执行破碎分析的循环范围和循环步长。

- `start_cycle`（int）：破碎分析的起始循环。
- `end_cycle`（int）：破碎分析的结束循环。
- `cycle_step`（int）：破碎分析的循环步长。

#### `SetParticlesFromScene()`

根据当前 DEM 模拟场景中的颗粒，设置要纳入破碎分析的颗粒。

#### `SetParticles(particles)`

设置要纳入破碎分析的颗粒。

- `particles`（list of ints or initializer list of ints）：要纳入破碎分析的颗粒 ID 列表。

#### `Cast()`

将 BreakageAnalysisPD 类的当前实例作为 Modifier 对象返回引用。

-------

## DataDumper

该类负责将模拟数据 dump 到文件。

### 构造函数

#### `DataDumper()`

创建 DataDumper 类的新实例。

### 属性

#### `dump_particle_info`

一个布尔标志，表示是否 dump 颗粒信息。

#### `dump_wall_info`

一个布尔标志，表示是否 dump 墙信息。

#### `dump_contact_info`

一个布尔标志，表示是否 dump 接触信息。

#### `dump_shape_info`

一个布尔标志，表示是否 dump 形状信息。

#### `dump_mesh`

一个布尔标志，表示是否 dump 网格信息。

#### `dump_reconstructed`

一个布尔标志，表示是否 dump 重构信息。

#### `time_stamp_adjustable`

一个布尔标志，表示时间戳是否可调。

### 方法

#### `SetRootPath(root_path)`

设置数据 dump 的根路径。

- `root_path`（string）：数据 dump 的根路径。

#### `SetSaveByTime(save_by_time, time_interval)`

设置是否按时间间隔保存数据。

- `save_by_time`（bool）：一个布尔标志，表示是否按时间间隔保存数据。
- `time_interval`（float）：保存数据的时间间隔。

#### `SetSaveByCycles(save_by_cycles, cycle_interval)`

设置是否按循环间隔保存数据。

- `save_by_cycles`（bool）：一个布尔标志，表示是否按循环间隔保存数据。
- `cycle_interval`（int）：保存数据的循环间隔。

#### `ClearHistories()`

清除数据历史。

#### `SaveParticleInfoAsVTK(particles, file_name)`

将颗粒信息保存为 VTK 文件。

- `particles`（list）：颗粒列表。
- `file_name`（string）：要保存的文件名。

#### `SaveParticleMeshAsVTK(particles, file_name)`

将颗粒网格信息保存为 VTK 文件。

- `particles`（list）：颗粒列表。
- `file_name`（string）：要保存的文件名。

#### `SaveShapeInfoAsSTL()`

将形状信息保存为 STL 文件。

#### `SaveShapeInfoAsJson()`

将形状信息保存为 JSON 文件。

#### `Print()`

打印数据导出器的当前配置。

#### `Cast()`

将 Modifier 实例转换为 DataDumper 实例。

-------

## MembraneWall

该类表示膜系统中的墙。

### 构造函数

MembraneWall 类提供多个构造函数来创建该类的新实例。每个构造函数接受不同的参数集合。

#### `MembraneWall()`

无参数的默认构造函数。

#### `MembraneWall(double)`

单参数构造函数，参数为墙的厚度。

#### `MembraneWall(double, double)`

双参数构造函数，参数为墙的厚度和弯曲模量。

#### `MembraneWall(double, double, double)`

三参数构造函数，参数为墙的厚度、弯曲模量和拉伸模量。

#### `MembraneWall(double, double, double, double, double, double)`

六参数构造函数，参数为墙的厚度、弯曲模量、拉伸模量、排斥强度、摩擦系数和黏附能。

### 属性

#### `enable_deformation`

一个布尔标志，表示墙是否可变形。

#### `dump_info`

一个布尔标志，表示是否 dump 墙的信息。

#### `facing_outside`

一个布尔标志，表示墙朝外还是朝内。

#### `wall_list`

墙的列表。

### 方法

#### `SetRootPath(path)`

设置墙的根路径。

#### `SetSaveByTime(interval)` 

设置保存墙的时间间隔。

#### `SetSaveByCycles(num)`

设置保存墙之间的循环数。

#### `Init()`

初始化墙。

#### `SetDimensions(nx, ny, nz)`

设置墙的尺寸。

#### `SetPressure(pressure)` 

设置墙上的压力。

#### `Cast()`

将墙转换为 MembraneWall 对象。

-------

## ParticleGroup

该类表示一组颗粒。

### 构造函数

#### `ParticleGroup()`

创建 ParticleGroup 类的新实例。

### 属性

#### `particle_list`

对组内颗粒列表的引用。

### 方法

#### `Add(id)`

向组中添加一个颗粒。

- `id`（int）：要添加的颗粒 ID。

#### `Remove(id)`

从组中移除一个颗粒。

- `id`（int）：要移除的颗粒 ID。

#### `Add(id_list)`

向组中添加多个颗粒。

- `id_list`（list of int）：要添加的颗粒 ID 列表。

#### `Remove(id_list)`

从组中移除多个颗粒。

- `id_list`（list of int）：要移除的颗粒 ID 列表。

#### `SetVelocity(v)`

设置组中所有颗粒的速度。

- `v`（Vec3d）：要设置的速度矢量。

#### `SetSpin(w)`

设置组中所有颗粒的自旋。

- `w`（Vec3d）：要设置的自旋矢量。

#### `Clear()`

从组中移除所有颗粒。

#### `Cast()`

将 Modifier 对象转换为 ParticleGroup 对象。

-------

## ParticleMotionControl

该类表示控制颗粒运动的修改器。

### 构造函数

#### `ParticleMotionControl()`

创建 ParticleMotionControl 类的新实例。

### 方法

#### `SetFixed(fixed)`

将颗粒设置为固定。

- `fixed`（bool）：一个布尔值，表示颗粒是否应被固定。

#### `SetLinearVelocity(velocity)`

设置颗粒的线速度。

- `velocity`（Vec3d）：表示颗粒线速度的三维矢量。

#### `SetSinVelocity(velocity, frequency)`
设置颗粒的正弦速度。

- `velocity`（Vec3d）：表示颗粒正弦速度幅值的三维矢量。
- `frequency`（float）：正弦速度的频率。

#### `SyncToAllProcessors()`

将所有处理器上的颗粒状态同步。

#### `Clear()`

清除颗粒状态。

### 继承

该类继承自 Modifier 类。

-------

## WallGroup

该类表示模拟中的一组墙。

### 继承

WallGroup 继承自 Modifier 类。

### 构造函数

#### `WallGroup()`

创建 WallGroup 类的新实例。

### 属性

#### `wall_list`

对组内墙列表的引用。

### 方法

#### `Add(wall_id)`

按 ID 向组中添加一堵墙。

- `wall_id`（int）：要添加的墙 ID。

#### `Remove(wall_id)`

按 ID 从组中移除一堵墙。

- `wall_id`（int）：要移除的墙 ID。

#### `Add(wall_ids)`

按 ID 向组中添加多堵墙。

- `wall_ids`（list of int）：要添加的墙 ID。

#### `Remove(wall_ids)`

按 ID 从组中移除多堵墙。

- `wall_ids`（list of int）：要移除的墙 ID。

#### `SetVelocity(vel)`

设置组中所有墙的速度。

- `vel`（Vec3d）：要设置的速度。

#### `SetSpin(spin)`

设置组中所有墙的自旋。

- `spin`（Vec3d）：要设置的自旋。

#### `Clear()`

从组中移除所有墙。

#### `Cast()`

将 WallGroup 对象转换为 Modifier 对象。

-------

## WallDispControl

该类表示控制墙位移的修改器。

### 构造函数

#### `WallDispControl()`

创建 WallDispControl 类的新实例。

### 属性

#### `vel`

墙的速度。

#### `spin`

墙的自旋。

### 方法

#### `SetVelocity(vel)`

设置墙的速度。

- `vel`（Vec3d）：要设置的速度。

#### `SetSpin(spin)`

设置墙的自旋。

- `spin`（Vec3d）：要设置的自旋。

#### `SetWalls(wall_ids)`

设置该修改器作用的墙。

#### `wall_ids` (`VecXT<int>` or list of int): 要作用的墙 ID。

#### `Cast()`

将 Modifier 基类转换为 WallDispControl 对象。

#### `__init__()`

WallDispControl 类的 Python 构造函数。

-------

## WallMotionIntegrator

该类表示墙运动积分器。

### 构造函数

#### `WallMotionIntegrator()`

创建 WallMotionIntegrator 类的新实例。

### 属性

#### `mass`

墙的质量。

#### `moi_principal`

墙的主惯性矩。

#### `enable_translation`

一个布尔值，表示是否启用墙的平动。

#### `enable_rotation`

一个布尔值，表示是否启用墙的转动。

### 方法

#### `Cast()`

返回指向 WallMotionIntegrator 对象的指针。

#### `SetMass(mass)`

设置墙的质量。

- `mass`（float）：要为墙设置的质量。

#### `SetMomentOfInertia(principal_moments)`

设置墙的主惯性矩。

- `principal_moments`（Vec3d）：包含主惯性矩的三维矢量。

#### `SetTranslationEnabled(enabled)`

设置是否启用墙的平动。

- `enabled`（bool）：是否启用墙的平动。

#### `SetRotationEnabled(enabled)`
设置是否启用墙的转动。

- `enabled`（bool）：是否启用墙的转动。

-------

## WallServoControl

该类表示墙伺服控制。

### 构造函数

#### `WallServoControl(kn, area)`

创建 WallServoControl 类的新实例。

- `kn`（float）：弹簧常数。
- `area`（float）：墙的面积。

### 属性

#### `kn`

墙伺服控制的弹簧常数。

#### `area`

墙伺服控制的面积。

#### `target_pressure`

墙伺服控制的目标压力。

#### `vel_max`

墙伺服控制的最大速度。

#### `study_rate`

墙伺服控制的研究速率。

#### `tol`

墙伺服控制的容差。

#### `enable_warning`

启用墙伺服控制警告的标志。

#### `enable_auto_area`

启用墙伺服控制自动面积计算的标志。

#### `achieved`

墙伺服控制是否达成的标志。

### 方法

#### `SetWalls(walls)`

设置墙伺服控制的墙。

- `walls`（list or array of integers）：要设置的墙。

#### `AddWall(wall)`

向墙伺服控制添加一堵墙。

- `wall`（integer）：要添加的墙。

#### `Cast()`

将修改器转换为 WallServoControl 对象。
