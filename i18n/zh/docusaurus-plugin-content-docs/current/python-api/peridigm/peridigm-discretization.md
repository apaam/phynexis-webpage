---
title: "PeriDigmDiscretization"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::PeriDigmDiscretization`  
> **Python**: `phynexis.peridigm.PeriDigmDiscretization`  
> **Header**: `src/peridigm/peridigm_discretization.hpp`

## 描述

表示将域离散为近场动力学节点的空间离散化。支持从 STL 文件、STL 模型、距离映射或规则网格初始化。

## 构造函数

### `PeriDigmDiscretization()`

默认构造函数。创建一个 `type = Type.level_set` 的空离散化。

**示例：**
```python
import phynexis
disc = phynexis.peridigm.PeriDigmDiscretization()
print(disc.type)
```

**输出：**
```text
Type.level_set
```

## 方法

### `init_from_stl(stl_file, num_ele_each)`

从 STL 文件初始化离散化。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| stl_file | str | STL 文件路径 |
| num_ele_each | int | 每个维度上的单元数 |

**示例：**
```python
disc = phynexis.peridigm.PeriDigmDiscretization()
# Requires a valid STL file:
# disc.init_from_stl("/path/to/model.stl", 20)
# print(len(disc.nodes))
```

### `init_from_stl(stl_model, num_ele_each)`

重载版本，直接接受 `STLModel` 对象。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| stl_model | STLModel | STL 模型对象 |
| num_ele_each | int | 每个维度上的单元数 |

**示例：**
```python
# stl = phynexis.utils.STLModel()
# ... load or create stl ...
# disc = phynexis.peridigm.PeriDigmDiscretization()
# disc.init_from_stl(stl, 20)
```

### `init_from_distance_map(txt_file)`

从距离映射文本文件初始化离散化。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| txt_file | str | 距离映射文件路径 |

### `initialize_from_grid(corner, len, num_ele_each)`

从规则网格初始化离散化。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| corner | Vec3d | 网格角点（x、y、z 最小值） |
| len | Vec3d | 网格在各维度上的长度 |
| num_ele_each | int | 每个维度上的单元数 |

**示例：**
```python
disc = phynexis.peridigm.PeriDigmDiscretization()
corner = phynexis.utils.Vec3d(0, 0, 0)
length = phynexis.utils.Vec3d(1, 1, 1)
disc.initialize_from_grid(corner, length, 10)
print(len(disc.nodes))
```

### `make_porosity(porosity)`

缩放节点体积，以达到指定的孔隙率。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| porosity | float | 目标孔隙率（0–1） |

### `write_node_file(result_dir)`

将节点信息写入指定目录。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| result_dir | str | 输出目录路径 |

### `get_node_size()`

返回根据相邻节点间距计算的平均节点尺寸。

**返回：** `float` — 平均节点尺寸

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `type` | `PeriDigmDiscretization.Type` | 读/写 | 离散化类型（`level_set` 或 `tetmesh`） |
| `domain_splittor` | `DomainSplittor` | 读/写 | 所用的域拆分器 |
| `nodes` | `list[Vec3d]` | 读/写 | 节点位置 |
| `node_block_indices` | `list[int]` | 读/写 | 每个节点所属的块索引 |
| `node_vols` | `list[float]` | 读/写 | 每个节点的体积 |

## 枚举

### `Type`

| 取值 | 说明 |
|-------|-------------|
| `level_set` | 基于水平集的离散化 |
| `tetmesh` | 基于四面体网格的离散化 |
