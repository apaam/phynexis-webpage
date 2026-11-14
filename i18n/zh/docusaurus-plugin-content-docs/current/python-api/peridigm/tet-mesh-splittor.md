---
title: "TetMeshSplittor"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::TetMeshSplittor`  
> **Python**: `phynexis.peridigm.TetMeshSplittor`  
> **Header**: `src/peridigm/tetmesh_splittor.hpp`

## 描述

使用四面体网格定义几何形状的域拆分器。内部 `tetmesh` 字段保存用于离散化的 `netfem::TetraMesh`。

继承自 [`DomainSplittor`](domain-splittor.md)。

## 构造函数

### `TetMeshSplittor()`

创建一个空的四面体网格拆分器。

**示例：**
```python
import phynexis
splittor = phynexis.peridigm.TetMeshSplittor()
print(type(splittor))
```

**输出：**
```text
<class 'phynexis.lib.pyperidigm.TetMeshSplittor'>
```

## 方法

### `init_from_stl(stl_model, num_ele_each)`

从 `STLModel` 对象初始化拆分器，并在内部生成四面体网格。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| stl_model | STLModel | STL 模型对象 |
| num_ele_each | int | 每个维度上的单元数 |

### 继承自 DomainSplittor

- `get_peridigm_nodes()`
- `get_stl_model()` / `get_stl_model(indices)`
- `make_porosity(porosity)`

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `tetmesh` | `TetraMesh` | 读/写 | 内部四面体网格 |
