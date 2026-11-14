---
title: "Simulation"
displayed_sidebar: pythonApiSidebar
---

该类表示一个模拟。

### 属性

#### `domain_manager`

模拟中使用的计算域管理器。

#### `mpi_manager`

模拟中使用的 MPI 管理器。

#### `modifier_manager`

模拟中使用的修改器管理器。

#### `scene`

模拟中使用的场景。

#### `dem_solver`

模拟中使用的 DEM 求解器。

#### `mech_time`

模拟中使用的力学时间。

#### `mech_cycles`

模拟中使用的力学循环次数。

#### `enable_logging`

一个标志，指示是否为该模拟启用日志记录。

### 方法

#### `Run()`

运行模拟。

#### `AutoReadRestart()`

自动读取该模拟的重启文件。

#### `SetTimeAndCycles()`(time, cycles)

设置该模拟的力学时间和循环次数。

time（float）：要设置的力学时间。
cycles（int）：要设置的力学循环次数。
