---
title: "Schema 定义"
displayed_sidebar: pythonApiSidebar
---

> **Python**: `phynexis.parsim`
> **Headers**: `src/parsim/schema/*.hpp`

颗粒节点属性的模式定义。每个模式描述一组字段槽位（位置、速度、半径等），这些槽位在 `FieldManager` 中分配，并通过 `BoundLayout` 绑定到 `NodeSet`。

所有模式均继承自 `phynexis.fields.FieldSchema`。


## 模式类型

| Python 类 | 说明 | 槽位 |
|--------------|-------------|-------|
| `NodeKinematicsSchema` | 位置、速度、加速度、朝向 | `pos`, `vel`, `acc`, `quat` |
| `NodeShapeSchema` | 形状 ID 与半径 | `shape_id`, `radius` |
| `NodeInertiaSchema` | 质量与惯性张量 | `mass`, `inertia` |
| `NodeBoundsSchema` | AABB 包围盒 | `min_bound`, `max_bound` |
| `NodeNodeLinkSchema` | 节点到节点的连接关系 | `target`, `link_type` |
| `NodeGridLinkSchema` | 网格单元关联 | `cell_id`, `grid_level` |
| `NodeDomainLinkSchema` | MPI 域关联 | `domain_id`, `rank` |

### 构造函数

所有模式都有默认构造函数：

```python
schema = pm.NodeKinematicsSchema()
```

### `with_prefix(prefix)`（仅 NodeNodeLinkSchema）

返回带有指定槽位名前缀的模式副本。静态方法。

```python
schema = pm.NodeNodeLinkSchema.with_prefix("bond_")
```


## BoundLayout

`BoundLayout` 将模式绑定到具体的 `FieldManager`，并分配实际字段。

| Python 类 | 模式 |
|--------------|--------|
| `BoundLayoutNodeKinematicsSchema` | `NodeKinematicsSchema` |
| `BoundLayoutNodeShapeSchema` | `NodeShapeSchema` |
| `BoundLayoutNodeInertiaSchema` | `NodeInertiaSchema` |
| `BoundLayoutNodeBoundsSchema` | `NodeBoundsSchema` |
| `BoundLayoutNodeNodeLinkSchema` | `NodeNodeLinkSchema` |
| `BoundLayoutNodeGridLinkSchema` | `NodeGridLinkSchema` |
| `BoundLayoutNodeDomainLinkSchema` | `NodeDomainLinkSchema` |
| `BoundLayoutSetSchema` | 通用集合模式 |

### 工厂方法

#### `make_bound(manager, schema)`

静态工厂。创建绑定的布局，并在给定的 `FieldManager` 中分配字段。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `manager` | `FieldManager` | 目标字段管理器 |
| `schema` | `*Schema` | 模式实例 |

**返回：** `BoundLayout*`（具体子类）

**示例：**
```python
import phynexis
pm = phynexis.parsim
F = phynexis.fields

fm = F.FieldManager()
schema = pm.NodeKinematicsSchema()
layout = pm.BoundLayoutNodeKinematicsSchema.make_bound(fm, schema)
print(layout.is_valid())  # True
```

### 实例方法

| 方法 | 说明 |
|--------|-------------|
| `bind(manager)` | （重新）绑定到另一个字段管理器 |
| `refresh()` | 从管理器刷新字段句柄 |
| `is_valid()` | 所有槽位均已绑定时返回 `True` |
| `manager()` | 返回所绑定的 `FieldManager` |
| `handles()` | 返回 `FieldHandle` 对象列表 |
| `fields()` | 返回 `FieldBase*` 对象列表 |
| `slot_fields(slot)` | 返回指定名称槽位的字段 |
| `slot_fields_count(slot)` | 返回槽位中的字段数量 |
| `slot_fields_offset(slot)` | 返回槽位在句柄列表中的偏移 |

**示例：**
```python
# Access fields via the layout
fields = layout.fields()
print(len(fields))

# Access a specific slot
pos_fields = layout.slot_fields("pos")
print(len(pos_fields))
```


## 已知问题

### `fields()` 返回 `FieldBase*`，不进行 RTTI 解析

`layout.fields()` 返回 `FieldBase*` 指针列表。当前绑定不会通过 RTTI 解析出具体子类（例如 `ScalarField`）。

**变通方法：** 使用 `layout.handles()` 获取 `FieldHandle` 对象，再通过 `manager.get_field(handle)` 取出字段。

**状态**：已记录
