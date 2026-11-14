---
title: "PeriDigmSimulator"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::PeriDigmSimulator`  
> **Python**: `phynexis.peridigm.PeriDigmSimulator`  
> **Header**: `src/peridigm/peridigm_simulator.hpp`

## 描述

编排近场动力学仿真的顶层模拟器。管理完整流程：域离散化、材料与损伤模型定义、块分配、边界条件以及求解器执行。

## 构造函数

### `PeriDigmSimulator()`

创建一个使用默认设置的空模拟器。

**示例：**
```python
import phynexis
sim = phynexis.peridigm.PeriDigmSimulator()
print(sim)
```

**输出：**
```text
<phynexis.lib.pyperidigm.PeriDigmSimulator object at 0x...>
```

## 方法

### `insert_material()`

创建并向仿真中插入一个新材料，返回新建材料的引用。

**返回：** `PeriDigmMaterial` — 新材料的引用

**示例：**
```python
sim = phynexis.peridigm.PeriDigmSimulator()
mat = sim.insert_material()
mat.density = 2700.0
mat.youngs_modulus = 70e9
mat.poissons_ratio = 0.33
print(len(sim.materials))
```

**输出：**
```text
1
```

### `insert_damage_model()`

创建并向仿真中插入一个新的损伤模型。

**返回：** `PeriDigmDamageModel` — 新损伤模型的引用

**示例：**
```python
sim = phynexis.peridigm.PeriDigmSimulator()
dm = sim.insert_damage_model()
dm.critical_stretch = 0.01
print(len(sim.damage_models))
```

**输出：**
```text
1
```

### `insert_block()`

创建并向仿真中插入一个新的块。

**返回：** `PeriDigmBlock` — 新块的引用

**示例：**
```python
sim = phynexis.peridigm.PeriDigmSimulator()
block = sim.insert_block()
block.material_id = 0
block.damage_model_id = 0
print(len(sim.blocks))
```

**输出：**
```text
1
```

### `insert_boundary_condition()`

创建并向仿真中插入一个新的边界条件。

**返回：** `PeriDigmBoundaryCondition` — 新边界条件的引用

### `clear()`

从仿真中移除所有材料、损伤模型、块和边界条件。

**示例：**
```python
sim = phynexis.peridigm.PeriDigmSimulator()
sim.insert_material()
sim.insert_block()
print(len(sim.materials), len(sim.blocks))
sim.clear()
print(len(sim.materials), len(sim.blocks))
```

**输出：**
```text
1 1
0 0
```

### `initialize_default_setup()`

基于当前离散化初始化默认仿真配置，使用单个默认材料与损伤模型。

### `initialize_auto_timestep()`

根据材料属性与离散化计算并设置仿真的自动时间步。

### `write_node_file()`

写入仿真的节点文件。

### `write_node_set_file()`

写入仿真的节点集文件。

### `write_input_file()`

以兼容 Peridigm 的格式写入完整输入文件。

### `solve(mech_time)`

运行近场动力学仿真，直至指定的力学时间。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| mech_time | float | 求解到的力学时间 |

### `set_up_result_directory()`

创建 `settings.result_dir` 指定的结果目录。

### `clean_up_result_directory()`

仿真完成后移除结果目录。

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `discretization` | `PeriDigmDiscretization` | 读/写 | 域离散化 |
| `materials` | `list[PeriDigmMaterial]` | 读/写 | 材料列表 |
| `damage_models` | `list[PeriDigmDamageModel]` | 读/写 | 损伤模型列表 |
| `blocks` | `list[PeriDigmBlock]` | 读/写 | 块列表 |
| `boundary_conditions` | `list[PeriDigmBoundaryCondition]` | 读/写 | 边界条件列表 |
| `settings` | `PeriDigmSettings` | 读/写 | 仿真设置 |

## 示例：完整仿真配置

```python
import phynexis

sim = phynexis.peridigm.PeriDigmSimulator()

# Discretize a sphere
disc = sim.discretization
disc.init_from_stl("/tmp/sphere.stl", 20)

# Material
mat = sim.insert_material()
mat.density = 2700.0
mat.youngs_modulus = 70e9
mat.poissons_ratio = 0.33

# Damage model
dm = sim.insert_damage_model()
dm.critical_stretch = 0.01

# Block
block = sim.insert_block()
block.material_id = 0
block.damage_model_id = 0

# Boundary condition
bc = sim.insert_boundary_condition()
bc.type = bc.Type.Body_Force
bc.set_by_loading_rate(0, 0, -1e3)

# Settings
sim.settings.mech_time = 1.0
sim.settings.result_dir = "/tmp/peridigm_out/"

# Initialize and solve
sim.initialize_default_setup()
sim.set_up_result_directory()
sim.write_input_file()
```
