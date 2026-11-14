---
title: "CellManager"
displayed_sidebar: pythonApiSidebar
---

该类表示一个单元管理器。

### 构造函数

#### `CellManager()`

创建 CellManager 类的新实例。

### 方法

#### `SetSpacing(spacing)`

设置单元管理器的间距。

- `spacing`（float）：要设置的间距值。

-----  
               
## Domain

该类表示一个计算域。

### 构造函数

#### `Domain()`

创建 Domain 类的新实例。

### 属性

#### `cell_manager`

CellManager 类的实例。

#### `self_rank`

当前进程的 rank。

#### `total_rank`

进程总数。

#### `bound_min`

计算域的最小边界。

#### `bound_max`

计算域的最大边界。

### 方法

#### `SetBound(bound_min, bound_max)`

设置计算域的边界。

- `bound_min`（Vec3）：计算域的最小边界。
- `bound_max`（Vec3）：计算域的最大边界。

#### `SetCellSpacing(spacing)`

设置单元之间的间距。

- `spacing`（Vec3）：单元之间的间距。

#### `IsJudgeDomain(particle1, particle2)`

检查两个颗粒是否属于同一计算域。

- `particle1`（Particle）：第一个颗粒。
- `particle2`（Particle）：第二个颗粒。

#### `IsJudgeDomain(particle, wall)`

检查颗粒与墙是否属于同一计算域。

- `particle`（Particle）：颗粒。
- `wall`（Wall）：墙。

#### `IsBelongToDomain(particle)`

检查颗粒是否属于该计算域。

- `particle`（Particle）：颗粒。

#### `IsBelongToDomain(particle_data)`

检查颗粒数据是否属于该计算域。

- `particle_data`（ParticleData）：颗粒数据。

-----

## DomainManager

该类在分布式计算环境中管理各个计算域。

### 构造函数

#### `DomainManager()`

创建 DomainManager 类的新实例。

### 方法

#### `SetBound(bound_min, bound_max)`

设置各计算域的包围盒。

- `bound_min`（tuple of floats）：包围盒的最小坐标。
- `bound_max`（tuple of floats）：包围盒的最大坐标。

#### `SetDecomposition(num_subdomains)`

设置分解的子域数量。

- `num_subdomains`（int）：将计算域分解成的子域数量。

#### `SetCellSpacing(spacing)`

设置子域的单元间距。

- `spacing`（float）：子域的单元间距。

#### `GetGhostSubDomains()`

返回幽灵子域列表。

#### `GetSelfGhostSubDomain()`

返回当前进程的幽灵子域。

#### `GetSelfSubDomain()`

返回当前进程的子域。
