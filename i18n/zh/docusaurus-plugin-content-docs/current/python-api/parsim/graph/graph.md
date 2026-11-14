---
title: "Graph"
displayed_sidebar: pythonApiSidebar
---

> **Python**: `phynexis.parsim`
> **Headers**: `src/parsim/graph/*.hpp`

用于颗粒仿真的图数据结构。`ComputationalGraph` 是顶层容器，持有 `NodeSet`、`EdgeSet`、`HyperEdgeSet` 和 `ShapeStore`。


## ComputationalGraph

顶层图容器。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `ComputationalGraph()` | 空图。 |

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `nodes()` | `NodeSet` | 节点集 |
| `edges()` | `EdgeSet` | 边集 |
| `hyper_edges()` | `HyperEdgeSet` | 超边集 |
| `shape_store()` | `ShapeStore` | 形状存储 |
| `node_count()` | `int` | 节点数 |
| `edge_count()` | `int` | 边数 |
| `hyper_edge_count()` | `int` | 超边数 |
| `clear()` | — | 清空所有集合 |
| `is_empty()` | `bool` | 所有集合为空时返回 True |
| `save_to(path, file, opt)` | — | 将图保存到文件 |
| `load_from(path, file, opt)` | — | 从文件加载图 |
| `inspect(filepath)` | — | 检查文件元数据 |

**示例：**
```python
import phynexis
pm = phynexis.parsim

g = pm.ComputationalGraph()
print(g.is_empty())  # True

ns = g.nodes()
print(type(ns).__name__)  # NodeSet
```


## SetBase

`NodeSet`、`EdgeSet`、`HyperEdgeSet` 的抽象基类。

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `ensure_fields()` | — | 确保所有模式字段存在 |
| `schema()` | `FieldSchema` | 该集合的模式 |
| `field_manager()` | `FieldManager` | 底层字段管理器 |
| `set_view(layout)` | — | 将 `BoundLayout` 绑定到该集合 |
| `count()` / `size()` | `int` | 元素数量 |
| `empty()` | `bool` | size == 0 时返回 True |
| `clear()` | — | 移除所有元素 |
| `emplace()` | `int` | 添加新元素（返回 ID） |
| `emplace_with_id(id)` | — | 以指定 ID 添加新元素 |
| `erase(id)` | — | 按 ID 移除元素 |
| `allocate_id()` | `int` | 分配新的唯一 ID |
| `save_to(path, file, opt)` | — | 保存集合数据 |
| `load_from(path, file, opt)` | — | 加载集合数据 |
| `inspect(filepath)` | — | 检查文件元数据 |


## NodeSet

颗粒/节点存储。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `NodeSet()` | 空节点集。 |

### 方法

| 方法 | 说明 |
|--------|-------------|
| `add_node(id, data)` | 以 JSON 数据添加节点 |
| `add_nodes(data_list)` | 从 JSON 列表批量添加节点 |
| `remove_node(id)` | 按 ID 移除节点 |
| `remove_nodes(ids)` | 批量移除节点 |
| `has_node(id)` | 检查节点是否存在 |
| `initialize()` | 初始化内部存储 |
| `print_info()` | 打印调试信息 |
| `inspect_fields()` | 检查字段布局 |
| `views()` | 返回节点视图 |

**示例：**
```python
import phynexis
pm = phynexis.parsim
F = phynexis.fields

ns = pm.NodeSet()

# Bind a schema layout
fm = F.FieldManager()
schema = pm.NodeKinematicsSchema()
layout = pm.BoundLayoutNodeKinematicsSchema.make_bound(fm, schema)
ns.set_view(layout)
ns.initialize()

# Add nodes
ns.add_node(0, {"pos": [0.0, 0.0, 0.0]})
ns.add_node(1, {"pos": [1.0, 0.0, 0.0]})
print(ns.size())  # 2
```


## EdgeSet

成对边/连接存储。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `EdgeSet()` | 空边集。 |

### 方法

| 方法 | 说明 |
|--------|-------------|
| `initialize()` | 初始化内部存储 |
| `print_info()` | 打印调试信息 |
| `views()` | 返回边视图 |

**注意：** 未暴露直接调用 `add_edge` / `remove_edge` 的方法。批量操作请使用 `SetBase.emplace()` / `erase()`。


## HyperEdgeSet

多对多超边存储。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `HyperEdgeSet()` | 空超边集。 |

### 方法

| 方法 | 说明 |
|--------|-------------|
| `initialize()` | 初始化内部存储 |
| `print_info()` | 打印调试信息 |
| `views()` | 返回超边视图 |


## ShapeStore

以稳定句柄存储几何形状。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `ShapeStore()` | 空存储。 |

### 方法

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `insert(shape)` | `int` | 插入形状副本，返回自动分配的 ID |
| `insert_with_id(id, shape)` | `int` | 以指定 ID 插入 |
| `id_at(handle)` | `int` | 从句柄获取 ID（无效时为 -1） |
| `find(id)` | `ShapeStoreHandle` | 按 ID 查找句柄 |
| `get(handle)` | `ShapeStoreEntry` | 按句柄获取条目 |
| `erase(id)` | — | 按 ID 删除形状 |
| `contains(id)` | `bool` | 检查 ID 是否存在 |
| `valid(handle)` | `bool` | 检查句柄是否有效 |
| `set_label(id, label)` | — | 设置标签 |
| `set_need_sync(id, need_sync)` | — | 设置同步标志 |
| `get_label_of(id)` | `str` | 获取标签 |
| `initialize_mpi()` | — | 初始化 MPI 支持 |
| `sync()` | — | 在 MPI rank 间同步 |
| `get_shape_ids()` | `list[int]` | 所有形状 ID |
| `size()` | `int` | 形状数量 |
| `to_json()` | `dict` | 将所有形状导出为 JSON |
| `save_to(path, file, opt)` | — | 保存到文件 |
| `load_from(path, file, opt)` | — | 从文件加载 |
| `inspect(filepath)` | — | 检查文件元数据 |

**示例：**
```python
import phynexis
pm = phynexis.parsim
U = phynexis.utils

ss = pm.ShapeStore()
sphere = U.shape.Sphere(0.5)
sid = ss.insert(sphere)
print(sid)  # 0

entry = ss.get(ss.find(sid))
print(entry.label)  # ''

ss.set_label(sid, "particle")
print(ss.get_label_of(sid))  # "particle"
```

### ShapeStoreEntry

由 `ShapeStore.get()` 返回的只读条目。

| 属性 | 类型 | 说明 |
|-----------|------|-------------|
| `shape` | `Shape` | 所存储的形状 |
| `label` | `str` | 用户定义的标签 |
| `need_sync` | `bool` | MPI 同步标志 |

### ShapeStoreHandle

带有 `index` 和 `epoch` 字段的轻量句柄。


## 视图

### NodeViewById / NodeViewByIndex

| 类 | 说明 |
|-------|-------------|
| `NodeViewById` | 按稳定 ID 查看节点 |
| `NodeViewByIndex` | 按连续索引查看节点 |

### EdgeViewById / EdgeViewByIndex

| 类 | 说明 |
|-------|-------------|
| `EdgeViewById` | 按稳定 ID 查看边 |
| `EdgeViewByIndex` | 按连续索引查看边 |

### HyperEdgeViewById / HyperEdgeViewByIndex

| 类 | 说明 |
|-------|-------------|
| `HyperEdgeViewById` | 按稳定 ID 查看超边 |
| `HyperEdgeViewByIndex` | 按连续索引查看超边 |

### PropertiesView

用于节点/边的通用属性访问视图。


## 已知问题

### EdgeSet / HyperEdgeSet 缺少添加/移除的便捷方法

仅暴露了 `initialize()`、`print_info()` 和 `views()`。修改请使用 `SetBase.emplace()` / `erase()`。

**状态**：已记录

### ShapeStoreHandle 使用 `module_local()`

`ShapeStoreHandle` 使用 `pybind11::module_local()` 注册，以避免与 `phynexis.fields` 中的 `FieldHandle` 冲突。跨模块类型检查（例如 `isinstance(handle, FieldHandle)`）将无法工作。

**状态**：已记录
