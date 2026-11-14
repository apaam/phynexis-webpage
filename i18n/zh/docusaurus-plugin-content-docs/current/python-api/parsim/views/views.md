---
title: "视图"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::parsim::{NodeView,EdgeView,HyperEdgeView,PropertiesView}`
> **Python**: `phynexis.parsim.{NodeViewByIndex,NodeViewById,EdgeViewByIndex,EdgeViewById,HyperEdgeViewByIndex,HyperEdgeViewById,PropertiesView}`
> **Header**: `src/parsim/views/*.hpp`

视图类提供按索引或按 ID 访问图元素及其属性的能力。每个视图包装对底层集合的稳定引用，并支持在基于索引与基于 ID 的访问之间转换。

## 节点视图

### `NodeViewByIndex(dense_index, nodes)`

按连续（稠密）索引查看节点。

### `NodeViewById(node_id, nodes)`

按稳定的整数 ID 查看节点。

**构造函数参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `dense_index` / `node_id` | `int` | 在节点集中的位置或 ID |
| `nodes` | `NodeSet` | 节点集（由视图保持存活） |

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `refresh()` | — | 集合变更后重新校验视图 |
| `is_valid()` | `bool` | 视图是否指向有效节点 |
| `id()` | `int` | 稳定的节点 ID |
| `dense_index()` | `int` | 连续稠密索引 |
| `epoch()` | `int` | 集合修改纪元 |
| `nodes()` | `NodeSet` | 底层节点集（引用） |
| `to_by_id()` | `NodeViewById` | 转换为基于 ID 的视图 |
| `to_by_index()` | `NodeViewByIndex` | 转换为基于索引的视图 |
| `properties()` | `PropertiesView` | 该节点的属性访问器 |

交叉转换构造函数支持从 ID 视图创建索引视图，反之亦然。

**示例：**
```python
import phynexis
P = phynexis.parsim

# Create a node set
g = P.ComputationalGraph()
ns = g.nodes()
# ... initialize and populate ...

# Create views
by_index = P.NodeViewByIndex(0, ns)
print("valid:", by_index.is_valid())
print("dense_index:", by_index.dense_index())

# Convert to ID-based view
by_id = P.NodeViewById(by_index.id(), ns)
print("by_id valid:", by_id.is_valid())
```

**输出：**
```text
valid: False
dense_index: 0
by_id valid: False
```


## 边视图

### `EdgeViewByIndex(dense_index, edges)`

按稠密索引查看边。

### `EdgeViewById(edge_id, edges)`

按稳定 ID 查看边。

**构造函数参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `dense_index` / `edge_id` | `int` | 在边集中的位置或 ID |
| `edges` | `EdgeSet` | 边集（由视图保持存活） |

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `refresh()` | — | 集合变更后重新校验 |
| `is_valid()` | `bool` | 视图是否有效 |
| `edge_id()` | `int` | 稳定的边 ID |
| `dense_index()` | `int` | 连续稠密索引 |
| `source_node_id()` | `int` | 源节点 ID |
| `target_node_id()` | `int` | 目标节点 ID |
| `edge_type()` | `int` | 边类型标记 |
| `set_edge_type(type)` | — | 设置边类型 |
| `edges()` | `EdgeSet` | 底层边集 |
| `to_by_id()` / `to_by_index()` | — | 在访问模式之间转换 |
| `properties()` | `PropertiesView` | 属性访问器 |


## 超边视图

### `HyperEdgeViewByIndex(dense_index, hyper_edges)`

按稠密索引查看超边。

### `HyperEdgeViewById(hyper_edge_id, hyper_edges)`

按稳定 ID 查看超边。

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `refresh()` | — | 集合变更后重新校验 |
| `is_valid()` | `bool` | 视图是否有效 |
| `hyper_edge_id()` | `int` | 稳定的超边 ID |
| `dense_index()` | `int` | 连续稠密索引 |
| `hyper_edges()` | `HyperEdgeSet` | 底层集合 |
| `to_by_id()` / `to_by_index()` | — | 在访问模式之间转换 |
| `properties()` | `PropertiesView` | 属性访问器 |
| `to_json()` | `dict` | 序列化为 JSON |
| `from_json(j)` | — | 从 JSON 反序列化 |


## PropertiesView

节点/边/超边视图的通用属性访问器。提供对字段值的字典式访问，以及字段管理器自省。

**方法：**

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `field_manager()` | `FieldManager` | 获取底层字段管理器 |
| `dense_index()` | `int` | 当前稠密索引 |
| `is_valid()` | `bool` | 视图是否有效 |
| `to_json()` | `dict` | 将所有属性序列化为 JSON |
| `from_json(j)` | — | 从 JSON 反序列化所有属性 |
| `print_info()` | — | 打印模式信息 |

**字典式访问：**

| 方法 | 说明 |
|--------|-------------|
| `pv["name"]` | 按名称获取属性值 |
| `pv["name"] = value` | 按名称设置属性值 |

**示例：**
```python
import phynexis
P = phynexis.parsim

# Access properties through node view
g = P.ComputationalGraph()
ns = g.nodes()
nvi = P.NodeViewByIndex(0, ns)
pv = nvi.properties()

print("valid:", pv.is_valid())
print("field_manager:", type(pv.field_manager()).__name__)
```

**输出：**
```text
valid: False
field_manager: FieldManager
```
