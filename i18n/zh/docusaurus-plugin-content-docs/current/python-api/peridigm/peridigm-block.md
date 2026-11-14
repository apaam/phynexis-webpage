---
title: "PeriDigmBlock"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::PeriDigmBlock`  
> **Python**: `phynexis.peridigm.PeriDigmBlock`  
> **Header**: `src/peridigm/peridigm_block.hpp`

## 描述

表示一个近场动力学块：共享同一材料与损伤模型的一组节点。

## 构造函数

### `PeriDigmBlock()`

创建一个属性值均为默认的空块。

**示例：**
```python
import phynexis
block = phynexis.peridigm.PeriDigmBlock()
print(block.material_id, block.damage_model_id)
```

**输出：**
```text
0 0
```

## 方法

### `write_input_file(os, block_id)`

以 Peridigm 输入格式将块定义写入流。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| os | file-like | 输出流 |
| block_id | int | 块索引 |

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `node_indices` | `list[int]` | 读/写 | 该块中节点的索引 |
| `material_id` | `int` | 读/写 | 材料索引 |
| `damage_model_id` | `int` | 读/写 | 损伤模型索引 |
| `horizon` | `float` | 读/写 | 用于邻域搜索的视界 |
