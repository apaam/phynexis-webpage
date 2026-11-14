---
title: "MPIManager"
displayed_sidebar: pythonApiSidebar
---

该类提供基于 MPI 的并行接口。

### 构造函数

#### `MPIManager()`

创建 MPIManager 类的新实例。

### 方法

#### `GetSelfRank()`

返回当前进程的 rank。

#### `GetTotalRank()`

返回进程总数。

#### `SyncShapeToAllProcessors(shape)`

在所有进程之间同步数组的形状。

- `shape`（numpy array）：表示要同步形状的 numpy 数组。

#### `SyncDataAmongProcessors(data)`

在所有进程之间同步数组的数据。

- `data`（numpy array）：表示要同步数据的 numpy 数组。

注意：该方法既可以接受整数数组，也可以接受双精度浮点数数组。
