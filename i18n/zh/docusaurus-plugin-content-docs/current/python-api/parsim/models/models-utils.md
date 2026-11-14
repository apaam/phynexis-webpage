---
title: "模型与工具"
displayed_sidebar: pythonApiSidebar
---

> **Python**: `phynexis.parsim`
> **Headers**: `src/parsim/models/*.hpp`, `src/parsim/utils/*.hpp`

接触模型、节点生成工具与空间索引辅助函数。


## RepulsionModel

接触排斥模型的基类。

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `name()` | `str` | 模型名称 |
| `clone()` | `RepulsionModel*` | 深拷贝 |


## LinearRepulsionModel

简单的线性弹簧排斥。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `LinearRepulsionModel()` | 默认刚度。 |
| `LinearRepulsionModel(stiffness)` | 指定刚度。 |

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `stiffness()` | `float` | 当前刚度 |
| `set_stiffness(v)` | — | 设置刚度 |

**示例：**
```python
import phynexis
pm = phynexis.parsim

model = pm.LinearRepulsionModel(1000.0)
print(model.stiffness())  # 1000.0
print(model.name())       # "LinearRepulsionModel"

clone = model.clone()
print(type(clone).__name__)  # LinearRepulsionModel
```


## RepulsionModelFactory

按名称创建排斥模型的工厂。

### 静态方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `create_model(name)` | `RepulsionModel*` | 按名称创建模型 |
| `get_available_models()` | `list[str]` | 列出已注册的模型名称 |
| `is_registered(name)` | `bool` | 检查名称是否已注册 |
| `print_info()` | — | 打印工厂信息 |

**示例：**
```python
print(pm.RepulsionModelFactory.get_available_models())
model = pm.RepulsionModelFactory.create_model("LinearRepulsionModel")
```


## NodeGenerator

根据场采样器生成节点属性集合。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `NodeGenerator()` | 空生成器。 |

### 方法

| 方法 | 说明 |
|--------|-------------|
| `add_field(slot, sampler)` | 添加带采样器的字段槽位 |
| `add_field(name, sampler)` | 按名称添加 Vec3 字段（空间采样器） |
| `add_field(name, dist)` | 按名称添加标量字段（分布） |
| `add_field(name, generator)` | 按可调用对象添加字段（double/Vec3/JSON） |
| `erase_field(name)` | 移除字段槽位 |
| `contains(name)` | 检查槽位是否存在 |
| `slots()` | 获取所有槽位 |
| `num_slots()` | 槽位数量 |
| `slot(i)` / `slot(name)` | 按索引或名称获取槽位 |
| `generate_one()` | 生成单个节点的属性（JSON） |
| `generate(count)` | 生成 `count` 个节点（JSON 列表） |
| `clear()` | 移除所有槽位 |
| `print_slots()` | 将槽位信息打印到 stderr |

**示例：**
```python
import phynexis
pm = phynexis.parsim
U = phynexis.utils

gen = pm.NodeGenerator()

# Add a scalar field with fixed value
gen.add_field("radius", lambda: 0.5)

# Add a Vec3 field with random position
sampler = U.sampling.spatial.UniformBoxSampler(
    U.Vec3d(0, 0, 0), U.Vec3d(1, 1, 1)
)
gen.add_field("pos", sampler)

# Generate 3 nodes
nodes = gen.generate(3)
print(len(nodes))  # 3
print(nodes[0])    # {'radius': 0.5, 'pos': [x, y, z]}
```


## FieldSampler

用于创建 `NodeGenerator` 所使用的场采样器的工厂。

### 静态方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `make_scalar(dist)` | `FieldSampler` | 由分布创建 |
| `make_scalar(generator)` | `FieldSampler` | 由可调用对象 `() -> double` 创建 |
| `make_scalar(value)` | `FieldSampler` | 由常量值创建 |
| `make_vec3(sampler)` | `FieldSampler` | 由空间采样器创建 |
| `make_vec3(generator)` | `FieldSampler` | 由可调用对象 `() -> Vec3d` 创建 |
| `make_vec4(sampler)` | `FieldSampler` | 由朝向采样器创建 |
| `make_json(generator)` | `FieldSampler` | 由可调用对象 `() -> dict` 创建 |


## 节点属性工具

用于操作节点属性的自由函数。

### `apply_density(view, density)`

将密度应用到节点的质量/惯性字段。

### `assign_shape(view, shape_id)`

为节点分配形状 ID。

### `update_node_bounds(nodes, skin_factor=0.05, margin_factor=0.1)`

更新所有节点的 AABB 包围盒。

**示例：**
```python
ns = pm.NodeSet()
# ... setup and initialize ...

pm.update_node_bounds(ns, 0.05, 0.1)
```


## SpatialIndex / UniformGridIndex

完整文档见 [simulator](../simulator/simulator.md)。

快速示例：
```python
idx = pm.UniformGridIndex()
config = idx.config()
config.min_bound = U.Vec3d(0, 0, 0)
config.max_bound = U.Vec3d(10, 10, 10)
config.grid_size = U.Vec3d(1, 1, 1)

idx.build(ns)
result = idx.query(U.Vec3d(5, 5, 5), 2.0)
print(result)  # list of node indices within radius 2.0
```


## 已知问题

### `NodeGenerator.generate()` 返回 `list[dict]` 而非 `VecX[json]`

绑定层出于兼容性将 `VecX<json>` 包装为 `py::list`。

**状态**：已记录
