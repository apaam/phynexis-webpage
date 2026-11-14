---
title: "Simulator"
displayed_sidebar: pythonApiSidebar
---

> **Python**: `phynexis.parsim`
> **Headers**: `src/parsim/simulator/*.hpp`, `src/parsim/context/*.hpp`

仿真驱动、上下文管理与算子系统。


## Simulator

主仿真驱动。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `Simulator()` | 默认模拟器。 |

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `step()` | — | 推进一个时间步 |
| `run()` | — | 运行至结束条件 |
| `context()` | `Context` | 仿真上下文 |
| `operators()` | `OperatorSystem` | 算子系统 |
| `config()` | `SimulationConfig` | 当前配置 |
| `save_to(path, file, opt)` | — | 保存状态 |
| `load_from(path, file, opt)` | — | 加载状态 |

**示例：**
```python
import phynexis
pm = phynexis.parsim

sim = pm.Simulator()
ctx = sim.context()
print(type(ctx).__name__)  # Context
```


## SimulationConfig

配置结构体。

| 属性 | 类型 | 说明 |
|-----------|------|-------------|
| `time_step` | `float` | 仿真时间步 |
| `end_time` | `float` | 仿真结束时间 |
| `max_steps` | `int` | 最大步数 |
| `enable_gravity` | `bool` | 启用重力 |
| `gravity` | `Vec3d` | 重力向量 |
| `enable_logging` | `bool` | 启用日志 |


## Context

管理所有资源的中心仿真上下文。

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `initialize()` | — | 初始化上下文 |
| `finalize()` | — | 结束上下文 |
| `graph()` | `ComputationalGraph` | 计算图 |
| `domain()` | `DomainSystem` | 域分解系统 |
| `state()` | `RuntimeState` | 运行期状态 |
| `spatial_index()` | `SpatialIndex` | 空间索引（可能为 None） |
| `ensure_spatial_index()` | — | 确保已创建空间索引 |
| `find_resource(name)` | `tuple` | 查找资源句柄 `(index, epoch)` |
| `resource(name)` | `object` | 获取有类型的资源（4 个硬编码键） |
| `save_to(path, file, opt)` | — | 保存上下文 |
| `load_from(path, file, opt)` | — | 加载上下文 |

**资源键：**
- `"computational_graph"` → `ComputationalGraph`
- `"domain_system"` → `DomainSystem`
- `"runtime_state"` → `RuntimeState`
- `"uniform_grid_index"` → `UniformGridIndex`

**示例：**
```python
ctx = pm.Context()
ctx.initialize()
g = ctx.graph()
print(g.is_empty())  # True
```


## OperatorSystem

仿真算子的容器。

### 方法

| 方法 | 说明 |
|--------|-------------|
| `insert(op)` | 插入算子 |
| `insert_with_label(label, op)` | 带标签插入 |
| `get(label)` | 按标签获取算子 |
| `get(handle)` | 按句柄获取算子 |
| `erase(label)` | 按标签移除算子 |
| `enable(handle)` | 启用算子 |
| `disable(handle)` | 禁用算子 |
| `size()` | 算子数量 |
| `empty()` | 没有算子时返回 True |
| `clear()` | 移除所有算子 |

**已知问题：** `BaseOperator` 未在 Python 中绑定，因此 `insert()` 只能用于 C++ 创建的算子。`operators` 子模块暴露了具体算子，但其插入 API 并不完整。

**状态**：已记录

### OperatorSystemEntry

算子的元数据。

| 属性 | 类型 | 说明 |
|-----------|------|-------------|
| `op` | `handle` | 算子句柄 |
| `label` | `str` | 算子标签 |


## RuntimeState

时间与步数跟踪。

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `step()` | `int` | 当前步 |
| `time()` | `float` | 当前时间 |
| `time_step()` | `float` | 时间步长 |
| `set_step(v)` | — | 设置步数 |
| `set_time(v)` | — | 设置时间 |
| `set_time_step(v)` | — | 设置时间步 |
| `advance(dt)` | — | 将时间推进 dt |
| `history()` | — | 获取历史记录器 |


## DomainSystem

用于 MPI 的空间域分解。

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `initialize()` | — | 初始化域分解 |
| `config()` | `DomainSystemConfig` | 配置 |
| `subdomain_count()` | `int` | 子域数量 |
| `domain_bound()` | `BoundingBox` | 全局域边界 |
| `self_subdomain_id()` | `int` | 本地子域 ID |
| `self_subdomain_bound()` | `BoundingBox` | 本地子域边界 |
| `get_overlapped_subdomain(position)` | `int` | 与位置重叠的子域 |
| `is_judge_domain(bbox_a, bbox_b)` | `bool` | 该 rank 是否负责判定这对 bbox |

### DomainSystemConfig

| 属性 | 类型 | 说明 |
|-----------|------|-------------|
| `min_bound` | `Vec3d` | 域最小角点 |
| `max_bound` | `Vec3d` | 域最大角点 |
| `subdivisions` | `Vec3i` | 各轴上的细分数 |


## SpatialIndex

空间索引的抽象基类。

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `build(nodes)` | — | 从 NodeSet 构建索引 |
| `query(position, radius)` | `list[int]` | 查询半径内的节点 |
| `update()` | — | 更新索引 |


## UniformGridIndex

均匀网格空间索引。

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `build(nodes)` | — | 从 NodeSet 构建索引 |
| `query(position, radius)` | `list[int]` | 查询半径内的节点 |
| `update()` | — | 更新索引 |
| `config()` | `UniformGridIndexConfig` | 当前配置 |

### UniformGridIndexConfig

| 属性 | 类型 | 说明 |
|-----------|------|-------------|
| `min_bound` | `Vec3d` | 网格最小角点 |
| `max_bound` | `Vec3d` | 网格最大角点 |
| `grid_size` | `Vec3d` | 单元尺寸 |
| `update_mode` | `str` | 更新策略 |


## ResourceRegistry / ContextResource

用于可扩展上下文资源的资源工厂模式。

### ResourceRegistry

| 方法 | 说明 |
|--------|-------------|
| `register_factory(name, factory)` | 注册资源工厂 |
| `create(name)` | 按名称创建资源 |

### ContextResource

由上下文管理的资源的基类。


## 已知问题

### `OperatorSystem.insert()` 无法在 Python 中使用

`BaseOperator` 未在 Python 绑定中暴露，因此在 Python 中创建的算子无法插入 `OperatorSystem`。

**变通方法：** 在 C++ 侧创建算子，或使用 `Simulator` 的工厂方法。

**状态**：已记录

### `Context.resource()` 仅支持 4 个硬编码键

可扩展资源会直接抛出异常。

**状态**：已记录
