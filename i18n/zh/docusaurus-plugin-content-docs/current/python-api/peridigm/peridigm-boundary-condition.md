---
title: "PeriDigmBoundaryCondition"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::PeriDigmBoundaryCondition`  
> **Python**: `phynexis.peridigm.PeriDigmBoundaryCondition`  
> **Header**: `src/peridigm/peridigm_boundary_condition.hpp`

## 描述

定义近场动力学仿真的边界条件。支持指定位移或体力，并可采用随时间变化或恒定的加载曲线。

## 构造函数

### `PeriDigmBoundaryCondition()`

默认构造函数，`type = Type.Prescribed_Displacement`，且所有维度均激活。

**示例：**
```python
import phynexis
bc = phynexis.peridigm.PeriDigmBoundaryCondition()
print(bc.type)
```

**输出：**
```text
Type.Prescribed_Displacement
```

## 方法

### `insert_node(node_set_id)`

向边界条件集合中添加一个节点。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| node_set_id | int | 要添加的节点索引 |

**示例：**
```python
bc = phynexis.peridigm.PeriDigmBoundaryCondition()
bc.insert_node(0)
bc.insert_node(1)
print(list(bc.node_indices))
```

**输出：**
```text
[0, 1]
```

### `set_activated_dimensions(x, y, z)`

设置该边界条件激活哪些维度。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| x | bool | 激活 x 轴 |
| y | bool | 激活 y 轴 |
| z | bool | 激活 z 轴 |

### `set_by_displacement_rate(x, y, z)`

按位移速率设置随时间变化的边界条件。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| x | float | 沿 x 方向的位移速率 |
| y | float | 沿 y 方向的位移速率 |
| z | float | 沿 z 方向的位移速率 |

### `set_by_ultimate_displacement(x, y, z, t)`

按最终位移设置恒定边界条件。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| x | float | 沿 x 方向的最终位移 |
| y | float | 沿 y 方向的最终位移 |
| z | float | 沿 z 方向的最终位移 |
| t | float | 力学时间 |

### `set_by_loading_rate(x, y, z)`

按加载速率（体力）设置随时间变化的边界条件。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| x | float | 沿 x 方向的加载速率 |
| y | float | 沿 y 方向的加载速率 |
| z | float | 沿 z 方向的加载速率 |

### `set_by_ultimate_loading(x, y, z, t)`

按最终荷载设置恒定边界条件。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| x | float | 沿 x 方向的最终荷载 |
| y | float | 沿 y 方向的最终荷载 |
| z | float | 沿 z 方向的最终荷载 |
| t | float | 力学时间 |

### `write_input_file(os, node_set_id)`

将边界条件写入 Peridigm 输入文件流。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| os | file-like | 输出流 |
| node_set_id | int | 节点集索引 |

### `write_node_set_file(result_dir, node_set_id)`

将节点集文件写入指定目录。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| result_dir | str | 输出目录 |
| node_set_id | int | 节点集索引 |

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `type` | `PeriDigmBoundaryCondition.Type` | 读/写 | 边界条件类型 |
| `node_indices` | `list[int]` | 读/写 | 受影响的节点索引 |
| `dim_activated` | `list[bool]` | 读/写 | 激活的维度 `[x, y, z]` |
| `disp_rate` | `Vec3d` | 读/写 | 位移速率 |
| `loading_rate` | `Vec3d` | 读/写 | 加载速率 |
| `disp` | `Vec3d` | 读/写 | 最终位移 |
| `loading` | `Vec3d` | 读/写 | 最终荷载 |
| `mech_time` | `float` | 读/写 | 力学时间 |

## 枚举

### `Type`

| 取值 | 说明 |
|-------|-------------|
| `Prescribed_Displacement` | 固定或随时间变化的位移 |
| `Body_Force` | 外部体力荷载 |
