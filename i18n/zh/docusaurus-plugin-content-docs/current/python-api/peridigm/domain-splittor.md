---
title: "DomainSplittor"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::DomainSplittor`  
> **Python**: `phynexis.peridigm.DomainSplittor`  
> **Header**: `src/peridigm/domain_splittor.hpp`

## 描述

用于将几何体离散为近场动力学节点和体积的域拆分算法的抽象基类。

该类不能直接实例化。请使用具体子类：
- [`LevelSetSplittor`](level-set-splittor.md) — 基于水平集的拆分
- [`TetMeshSplittor`](tet-mesh-splittor.md) — 基于四面体网格的拆分

## 构造函数

无（抽象类）。

## 方法

### `init_from_stl(stl_file, num_ele_each)`

从 STL 文件路径初始化拆分器。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| stl_file | str | STL 文件路径 |
| num_ele_each | int | 每个维度上的单元数 |

### `get_peridigm_nodes()`

返回离散化后的节点及其体积。

**返回：** `(list[Vec3d], list[float])` — （节点位置，节点体积）元组

**示例：**
```python
import phynexis
# Use a concrete subclass
splittor = phynexis.peridigm.LevelSetSplittor()
# ... initialize ...
nodes, vols = splittor.get_peridigm_nodes()
print(f"{len(nodes)} nodes")
```

### `get_stl_model()`

返回表示离散化域的 STL 模型。

**返回：** `STLModel`

### `get_stl_model(indices)`

返回由单元子集构成的 STL 模型。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| indices | list[int] | 要包含的单元索引 |

**返回：** `STLModel`

### `make_porosity(porosity)`

随机移除单元，以达到指定的孔隙率。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| porosity | float | 目标孔隙率（0–1） |
