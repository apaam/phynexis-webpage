---
title: "ContactModel"
displayed_sidebar: pythonApiSidebar
---

该类表示一个接触模型。

### 构造函数

#### `ContactModel(label='')`

创建 `ContactModel` 类的新实例。

- `label`（string，可选）：接触模型的字符串标签。默认值为空字符串。

### 属性

#### `label`

接触模型的字符串标签。

### 方法

#### `SetProperty(json_data)`

通过 JSON 对象设置接触模型的属性。

- `json_data`（JSON object）：包含要设置属性的 JSON 对象。

#### `SetProperty(prop_name, prop_value)`

设置接触模型的特定属性。

- `prop_name`（string）：要设置的属性名称。
- `prop_value`（float）：要为该属性设置的值。

------

## LinearSpring

该类表示一个线性弹簧。

### 构造函数

#### `LinearSpring()`

创建 LinearSpring 类的新实例。

#### `LinearSpring(stiffness, damping, rest_length, contact_radius)`

使用指定参数创建 LinearSpring 类的新实例。

- `stiffness`（float）：弹簧刚度。
- `damping`（float）：弹簧阻尼。
- `rest_length`（float）：弹簧的静止长度。
- `contact_radius`（float）：弹簧的接触半径。

-----

## ParallelBond

该类表示平行黏结接触模型。

### 构造函数

#### `ParallelBond()`

创建 ParallelBond 类的新实例。

#### `ParallelBond(kn, kt, gamma, t0)`

使用指定参数创建 ParallelBond 类的新实例。

- `kn`（float）：法向接触刚度。
- `kt`（float）：切向接触刚度。
- `gamma`（float）：黏弹性参数。
- `t0`（float）：屈服强度。

### 继承

`ParallelBond` 继承自 `ContactModel`

-----

## ContactSolverSettings 类

该类表示接触求解器的设置。

### 属性

#### `solver_type` (SolverType)

要使用的接触求解器类型。默认为 SolverType。

#### `gjk_use_erosion` (bool)

是否对 GJK 接触求解器启用侵蚀（erosion）。

#### `gjk_erosion_ratio_initial` (float)

GJK 接触求解器的初始侵蚀比例。

#### `gjk_erosion_ratio_increment` (float)

GJK 接触求解器的侵蚀比例增量。

#### `sdf_potential_type` (int)

SDF 接触求解器要使用的势函数类型。

### SolverType 枚举

该枚举表示接触求解器的类型。

#### `SolverType.gjk`：GJK 接触求解器。

#### `SolverType.sdf`：SDF 接触求解器。

#### `SolverType.automatic`：自动接触求解器。

-----

## ContactSolverFactory

该类负责根据设置创建接触求解器实例。

### 属性

settings (ContactSolverSettings)：接触求解器的设置。

### 方法

__init__()：使用默认设置构造 ContactSolverFactory 类的新实例。

__init__(factory: ContactSolverFactory)：使用从 factory 复制的设置构造 ContactSolverFactory 类的新实例。

__copy__()：将接触求解器工厂的设置复制到 ContactSolverFactory 类的新实例。


-----

## DEMSolver

该类表示离散元方法（DEM）求解器。

### 构造函数

#### `DEMSolver()`

创建 `DEMSolver` 类的新实例。

### 属性

#### `timestep`

模拟所用的时间步长。

#### `contact_solver_factory`

用于为模拟创建接触求解器的接触求解器工厂。

### 枚举

#### `CyclePoint`

表示模拟中不同循环点的枚举。

- `pre`：碰撞前循环点。
- `mid_0`：第一个碰撞中循环点。
- `mid_1`：第二个碰撞中循环点。
- `mid_2`：第三个碰撞中循环点。
- `mid_3`：第四个碰撞中循环点。
- `mid_4`：第五个碰撞中循环点。
- `post`：碰撞后循环点。
