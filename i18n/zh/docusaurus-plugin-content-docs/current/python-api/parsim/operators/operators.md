---
title: "算子"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::parsim::operators`
> **Python**: `phynexis.parsim.operators`
> **Header**: `src/parsim/operators/*.hpp`

注册到 `OperatorSystem` 并在特定仿真阶段执行的仿真算子。每个算子都定义 `order()`（执行优先级）和 `enabled()` 状态。

## 基类

### `BaseOperator`

所有仿真算子的抽象基类。

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `name()` | `str` | 算子名称 |
| `order()` | `int` | 执行优先级（数值越小越早） |
| `set_order(n)` | — | 设置执行优先级 |
| `enabled()` | `bool` | 算子是否启用 |
| `set_enabled(b)` | — | 启用或禁用算子 |
| `timings()` | — | 打印耗时统计 |
| `print_info()` | — | 打印算子信息 |

## 阶段标识

阶段常量定义算子在仿真循环中的执行时机。

| 常量 | 取值 | 说明 |
|----------|-------|-------------|
| `PreStep` | 0 | 时间步开始前 |
| `PreBoundary` | 1 | 边界条件处理前 |
| `PostBoundary` | 2 | 边界条件处理后 |
| `PreInteraction` | 3 | 相互作用检测前 |
| `PostInteraction` | 4 | 相互作用检测后 |
| `PreForces` | 5 | 力计算前 |
| `PostForces` | 6 | 力计算后 |
| `PreIntegration` | 7 | 积分前 |
| `PostIntegration` | 8 | 积分后 |
| `PostStep` | 9 | 时间步结束后 |

**示例：**
```python
import phynexis
ops = phynexis.parsim.operators

print("Phase IDs:", ops.PreStep, ops.PreForces, ops.PostStep)
```

**输出：**
```text
Phase IDs: 0 5 9
```


## 积分算子（`operators.integration`）

### `IntegratorOperator(method=Verlet)`

使用 Euler 或 Verlet 格式的时间积分算子。

**构造函数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `method` | `IntegratorMethod` | `Verlet` | 积分格式 |

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `initialize(nodes)` | — | 绑定到 `NodeSet` |
| `set_time_step(dt)` | — | 设置时间步长 |
| `time_step()` | `float` | 当前时间步 |
| `config()` | `IntegratorOperatorConfig` | 当前配置 |
| `set_config(cfg)` | — | 设置配置 |

### `IntegratorMethod`

| 取值 | 说明 |
|-------|-------------|
| `Euler` | 前向 Euler 积分 |
| `Verlet` | 速度 Verlet 积分（默认） |

### `IntegratorOperatorConfig`

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `method` | `IntegratorMethod` | 读/写 | 积分方法 |

**示例：**
```python
import phynexis
ops = phynexis.parsim.operators

# Velocity Verlet (default)
io = ops.integration.IntegratorOperator()
io.set_time_step(0.001)
print("method:", io.config().method)
print("dt:", io.time_step())

# Euler
io2 = ops.integration.IntegratorOperator(
    ops.integration.IntegratorMethod.Euler)
print("Euler method:", io2.config().method)
```

**输出：**
```text
method: IntegratorMethod.Verlet
dt: 0.001
Euler method: IntegratorMethod.Euler
```


## 力算子（`operators.forces`）

### `Gravity(label="gravity")`

重力算子。对所有节点施加重力。

**构造函数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `label` | `str` | — | 算子标签 |
| `gx, gy, gz` | `float` | — | 重力分量 |
| `gravity_vector` | `Vec3d` | — | 以向量表示的重力（需要 label） |

**属性：**

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `gravity_vector` | `Vec3d` | 读/写 | 重力向量（默认 `(0,0,-9.81)`） |

### `Damping(label, coefficient)`

黏性阻尼算子。施加与速度成正比的阻尼。

**构造函数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `label` | `str` | — | 算子标签 |
| `coefficient` | `float` | — | 阻尼系数 |

**属性：**

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `coefficient` | `float` | 读/写 | 阻尼系数 |

### `RepulsionForce`

接触排斥力算子。需要一个 `RepulsionModel` 来定义力律。

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `initialize(nodes, edges)` | — | 绑定到 `NodeSet` 和 `EdgeSet` |
| `set_model(model)` | — | 设置排斥模型（会克隆） |
| `set_model_by_name(name)` | — | 从工厂按名称设置模型 |
| `model()` | `RepulsionModel` | 获取当前模型（引用） |

**示例：**
```python
import phynexis
ops = phynexis.parsim.operators

# Gravity
g = ops.forces.Gravity()
print("gravity:", g.name(), g.gravity_vector)

# Damping
d = ops.forces.Damping("viscous", 0.1)
print("damping:", d.name(), d.coefficient)
```

**输出：**
```text
gravity: gravity Vec3d(0, 0, -9.81)
damping: damping 0.1
```


## 相互作用算子（`operators.interaction`）

### `InteractionUpdate(label="")`

根据当前节点位置更新相互作用（边/超边）。

### `AdjacencyBuilder`

使用空间索引构建邻接结构。

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `initialize(spatial_index, nodes, domain_system)` | — | 使用空间索引初始化 |
| `config()` | `AdjacencyBuilderConfig` | 当前配置 |
| `set_config(cfg)` | — | 设置配置 |

**`AdjacencyBuilderConfig` 属性：**

| 属性 | 类型 | 默认值 | 说明 |
|----------|------|---------|-------------|
| `max_dirty_ratio` | `float` | 0.3 | 最大脏数据重建比例 |
| `max_invalid_ratio` | `float` | 0.3 | 最大无效数据重建比例 |

### `UniformGridIndexBuilder`

构建均匀网格空间索引。

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `initialize(uniform_grid_index, nodes)` | — | 使用网格索引与节点初始化 |


## 输出算子（`operators.output`）

### `UnifiedOutput(output_dir="output/", format=VTK, frequency=100)`

支持 VTK 和 HDF5 格式的仿真输出写出器。

**构造函数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `output_dir` | `str` | `"output/"` | 输出目录 |
| `format` | `OutputFormat` | `VTK` | 文件格式 |
| `frequency` | `int` | 100 | 输出频率（步数） |

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `initialize(graph, state)` | — | 绑定到图与运行期状态 |
| `config()` | `UnifiedOutputConfig` | 当前配置 |

### `OutputFormat`

| 取值 | 说明 |
|-------|-------------|
| `VTK` | VTK 文件格式 |
| `HDF5` | HDF5 文件格式 |

### `OutputLogStyle`

| 取值 | 说明 |
|-------|-------------|
| `Summary` | 精简日志输出 |
| `Verbose` | 详细日志输出 |
| `Silence` | 不输出日志 |

### `OutputMode`

| 取值 | 说明 |
|-------|-------------|
| `ByStep` | 每 N 步输出一次 |
| `ByTime` | 每 N 个时间单位输出一次 |

### `UnifiedOutputConfig`

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `format` | `OutputFormat` | 读/写 | 输出文件格式 |
| `output_dir` | `str` | 读/写 | 输出目录 |
| `frequency` | `int` | 读/写 | 输出频率 |
| `output_mode` | `OutputMode` | 读/写 | 输出模式（按步/按时间） |
| `time_interval` | `float` | 读/写 | ByTime 模式的时间间隔 |
| `time_stamp_adjustable` | `bool` | 读/写 | 时间戳可调整 |
| `edges` | `bool` | 读/写 | 输出边 |
| `hyper_edges` | `bool` | 读/写 | 输出超边 |
| `shapes` | `bool` | 读/写 | 输出形状 |
| `log_style` | `OutputLogStyle` | 读/写 | 日志详细程度 |

**示例：**
```python
import phynexis
ops = phynexis.parsim.operators

# VTK output (default)
uo = ops.output.UnifiedOutput("sim_output/", ops.output.OutputFormat.VTK)
print("output:", uo.name())

cfg = uo.config()
print("format:", cfg.format)
print("frequency:", cfg.frequency)
```

**输出：**
```text
output: unified_output
format: OutputFormat.VTK
frequency: 100
```
