---
title: "LevelSetSplittor"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::LevelSetSplittor`  
> **Python**: `phynexis.peridigm.LevelSetSplittor`  
> **Header**: `src/peridigm/level_set_splittor.hpp`

## 描述

使用水平集（符号距离）函数定义几何形状的域拆分器。支持从 STL 模型或距离映射文件初始化。

继承自 [`DomainSplittor`](domain-splittor.md) 和 `LevelSetField`。

## 构造函数

### `LevelSetSplittor()`

创建一个空的水平集拆分器。

**示例：**
```python
import phynexis
splittor = phynexis.peridigm.LevelSetSplittor()
print(type(splittor))
```

**输出：**
```text
<class 'phynexis.lib.pyperidigm.LevelSetSplittor'>
```

## 方法

### `init_from_stl(stl_model, num_ele_each)`

从 `STLModel` 对象初始化拆分器，并在内部创建水平集表示。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| stl_model | STLModel | STL 模型对象 |
| num_ele_each | int | 每个维度上的单元数 |

### `init_from_distance_map(file_name)`

从距离映射文本文件初始化。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| file_name | str | 距离映射文件路径 |

### `init_from_distance_map(corner_x, corner_y, corner_z, sp, dim_x, dim_y, dim_z, dist_list)`

从规则网格上显式给出的距离列表初始化。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| corner_x | float | 网格角点的 X 坐标 |
| corner_y | float | 网格角点的 Y 坐标 |
| corner_z | float | 网格角点的 Z 坐标 |
| sp | float | 网格间距 |
| dim_x | int | 沿 x 方向的网格点数 |
| dim_y | int | 沿 y 方向的网格点数 |
| dim_z | int | 沿 z 方向的网格点数 |
| dist_list | list[float] | 距离值（展平后的网格） |

### 继承自 DomainSplittor

- `get_peridigm_nodes()`
- `get_stl_model()` / `get_stl_model(indices)`
- `make_porosity(porosity)`
