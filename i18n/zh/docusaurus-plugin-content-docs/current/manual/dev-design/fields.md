---
title: "Fields 模块设计"
sidebar_label: "Fields 设计"
---

`phynexis::fields` 是按索引存储和访问数据数组的存储与访问层。它贯穿整个荷算（DEM、FEM、CFD–DEM、近场动力学、ML），用于存储颗粒属性、网格节点属性、接触对数据，以及其他任何随连续索引变化的量。

本文说明该模块类层次结构背后的设计理念，以及元数据、模式（schema）、布局、存储和视图之间的关系。

---

## 1. 核心设计原则

### 1.1 数组结构（SOA）

每个仿真对象（颗粒、网格节点、接触对）都拥有多个标量属性。荷算不把对象存为结构体（结构体数组，AOS），而是把每个属性存为各自独立的连续数组（数组结构，SOA）。

```
AOS: [{x, y, z, mass, vel_x, vel_y, vel_z}, ...]  // one struct per particle
SOA:  x[] | y[] | z[] | mass[] | vel_x[] | vel_y[] | vel_z[]  // separate arrays
```

选择 SOA 的原因：

- **缓存效率**：对单个属性做 SIMD 运算时可在连续内存上跨步访问。
- **稀疏访问**：大多数算法只读取部分字段，SOA 可避免加载未使用的属性。
- **模式可变**：不同仿真使用不同的字段集合。在 SOA 中新增字段只需追加一个新数组，而不必改动结构体布局。

### 1.2 三层抽象

fields 模块将三类关注点分离到不同的层：

```
Layer 1 — Logical: FieldSchema
  "I want a field named 'position' of type Vec3"

Layer 2 — Flat: FieldLayout (= VecX<FieldMeta>)
  "position expands into 3 scalar fields: position.x, position.y, position.z"

Layer 3 — Storage: FieldManager
  "I own 3 Field<double> instances with names 'position.x', 'position.y', 'position.z'"
```

这种分离使面向用户的配置（第 1 层）可以使用高层名称（`position`、`velocity`），而运行时则使用扁平、带类型的数组（第 3 层）。展开逻辑位于第 2 层。

### 1.3 注册表处类型擦除，边缘处类型化访问

`FieldManager` 以 `FieldBase*` 指针存储字段（类型擦除）。这样就避免让整个管理器针对每一种可能的字段类型进行模板化。不过，操作特定字段的算法接收的是带类型的 `Field<T>*` 或 `Vec3FieldView<T>` 对象。类型转换发生在管理器与算法之间的边界处，而不在热循环内部。

---

## 2. 类概览

### 2.1 关系图

```
FieldSchema                    FieldManager
    |                              |
    | (make_layout)                | (owns)
    v                              v
FieldLayout (VecX<FieldMeta>)   FieldBase* (pool)
    |                              |
    | (factory creates)            | (dynamic_cast)
    v                              v
Field<T>  VecXField<T>      FieldView (typed wrappers)
    ^                              ^
    |                              |
    +---- FieldSlot describes ----+
         (dimension, delimiter,
          component_names)
```

### 2.2 完整类族

| 类 | 文件 | 职责 |
|-------|------|------|
| `FieldMeta` | `core/field_meta.hpp` | 单个标量字段的最小元数据（名称、类型、值类型）。 |
| `FieldSlot` | `core/field_slot.hpp` | 逻辑“槽位”的完整描述符，可展开为多个标量字段。 |
| `FieldSchema` | `core/field_schema.hpp` | `FieldSlot` 的集合。由逻辑槽位构建扁平的 `FieldLayout`。 |
| `FieldLayout` | `core/field_layout.hpp` | 别名：`VecX<FieldMeta>`。运行时的扁平元数据列表。 |
| `FieldBase` | `core/field_base.hpp` | 所有字段存储类型的抽象接口。 |
| `Field<T>` | `core/field.hpp` | 具体的一维连续数组。拥有内存。 |
| `VecXField<T>` | `containers/vecx_field.hpp` | 二维锯齿数组（每个索引对应变长行）。 |
| `FieldHolder` | `core/field_holder.hpp` | `FieldBase*` 的 RAII 封装。仅可移动。 |
| `FieldFactory` | `core/factory.hpp` | 静态工厂。把运行时类型枚举桥接到编译期的 `Field<T>` 实例化。 |
| `FieldManager` | `core/manager.hpp` | 中央注册表。拥有所有字段，并强制尺寸一致性。 |
| `BoundLayout<SchemaT>` | `core/bound_layout.hpp` | 绑定模式的句柄缓存。把模式槽位映射到实际的 `FieldBase*` 指针。 |
| `CachedLayoutView<SchemaT, ViewT>` | `core/cached_layout_view.hpp` | 惰性视图。仅在布局失效时重建类型化视图。 |
| `FieldViewBase` / 具体视图 | `views/*.hpp` | 非拥有、带类型的封装（例如 `Vec3FieldView<T>` 封装 3 个 `Field<T>*`）。 |

---

## 3. 第 1 层：逻辑层 — FieldSchema

### 3.1 FieldSlot

`FieldSlot` 描述模式中单个逻辑字段条目。它回答这样一个问题：“如果我说 `position`，我实际指的是什么？”

```cpp
struct FieldSlot {
  String name;              // e.g., "position"
  FieldType field_type;     // Scalar or VecX
  ValueType value_type;     // Double, Int32, etc.
  Int64 dimension;          // 1, 3, 4, 6, or N
  String delimiter;         // "." → "position.x"; "_" → "position_x"
  VecX<String> component_names;  // ["x", "y", "z"] or custom
};
```

**展开规则**：

| `field_type` | `dimension` | 在 `FieldLayout` 中的结果 |
|-------------|------------|------------------------|
| `Scalar` | 1 | 1 个名为 `"position"` 的 `FieldMeta` |
| `Scalar` | 3 | 3 个 `FieldMeta`：`"position.x"`、`"position.y"`、`"position.z"` |
| `Scalar` | N | N 个带自动生成分量名的 `FieldMeta` |
| `VecX` | — | 1 个 `VecXField` 类型的 `FieldMeta`（每行变长） |

`delimiter` 与 `component_names` 控制命名约定。一个 `Vec3` 槽位若为 `"position"`、`dimension=3`、`delimiter="."`、`component_names=["x","y","z"]`，会展开为 `position.x`、`position.y`、`position.z`。

常见模式提供了工厂辅助函数：

- `make_scalar(name, value_type)` → dimension=1
- `make_vec3(name)` → `Scalar`、`Double`、dimension=3
- `make_vecn(name, n)` → `Scalar`、`Double`、dimension=N
- `make_vecx(name, value_type)` → `VecX` 类型

### 3.2 FieldSchema

`FieldSchema` 拥有一个 `VecX<FieldSlot>` 和一个模式名。它是人类友好的逻辑名称与扁平运行时布局之间的桥梁。

```cpp
class FieldSchema {
  String name_;
  VecX<FieldSlot> slots_;
public:
  FieldLayout make_layout() const;     // expands all slots → flat metadata
  void resolve_json(json& j) const;    // {"pos":[1,2,3]} → {"pos.x":1,...}
  void append(const FieldSchema& other); // merge schemas (dedup by name)
};
```

具体模式继承自 `FieldSchema`，并定义一个槽位名枚举：

```cpp
class Vec3FieldSchema : public FieldSchema {
public:
  enum class Slot { X, Y, Z };
  // constructor populates slots: [make_scalar("x"), make_scalar("y"), make_scalar("z")]
};
```

这种继承模式允许编译期槽位访问（`schema.slot(Slot::X)`），同时让基类保持足够通用以支持运行时反射。

**JSON 解析**是一个细微但重要的特性。从 JSON 加载仿真数据时，用户会写 `{"position": [1.0, 2.0, 3.0]}`。`resolve_json` 会把它展开为 `{"position.x": 1.0, "position.y": 2.0, "position.z": 3.0}`，从而让 `FieldManager::set_field_values` 可以直接赋值给扁平字段。模式中不存在的键会被静默丢弃。

---

## 4. 第 2 层：扁平层 — FieldLayout

`FieldLayout` 就是 `VecX<FieldMeta>`。它是“存在哪些字段”的运行时表示。

```cpp
struct FieldMeta {
  String name;
  FieldType field_type;   // Scalar or VecX
  ValueType value_type;   // Double, Int32, ...
};
```

`FieldMeta` 刻意保持最小化。它不包含运行时数据、缓冲区指针或尺寸。它纯粹是元数据。这使布局保持轻量——可以廉价地复制、比较和序列化布局。

`FieldMeta` 的二进制格式包含一个魔数（`0x464d5431` = 'FMT1'）和一个用于前向兼容的版本字段。

---

## 5. 第 3 层：存储层 — FieldManager

`FieldManager` 是仿真的“数据库”。它拥有所有字段数组，并强制 SOA 不变量：**管理器中的所有字段共享同一行数**。

### 5.1 内部状态

```cpp
class FieldManager {
  FieldPool field_pool_;          // KeyedObjectPool<String, FieldBase*>
  FieldLayout field_layout_;       // flat metadata, kept in sync with pool
  Int64 field_size_;               // shared row count
  FieldSchema logical_schema_;     // accumulated from ensure_fields() calls
};
```

`FieldPool` 是基于句柄的键控池（来自 `phynexis::utils`）。它把字段名映射到 `FieldBase*` 指针。与裸指针不同，句柄在池重新分配后依然有效。

### 5.2 主要能力

| 操作 | 作用 |
|-----------|-------------|
| `ensure_fields(schema)` | 创建缺失字段、展开槽位、追加到 logical_schema_ |
| `resize_fields(n)` | 将所有字段设置为大小 `n`（批量调整） |
| `reserve_fields(n)` | 批量预留容量 |
| `clear_fields()` | 将大小设为 0，但不释放内存 |
| `subset_fields(mask)` | 返回一个新管理器，仅包含 `mask[i]` 为真的行 |
| `subset_fields_inplace(mask)` | 同上，但修改当前管理器 |
| `reorder_fields(order)` | 按 `order` 重排行 |
| `set_field_values(i, json)` | 将 JSON 值赋给第 `i` 行（处理 vecn 展开） |
| `get_field_values(i)` | 以 JSON 返回第 `i` 行 |
| `save_to(path)` / `load_from(path)` | 通过 `manager_io` 进行二进制 I/O |
| `check_size_consistency()` | 报告尺寸 ≠ field_size_ 的字段 |

### 5.3 批量操作

所有批量操作（`resize`、`reserve`、`clear`、`subset`、`reorder`）同时作用于所有字段。这对维护 SOA 不变量至关重要。如果仿真创建了一个新颗粒，`resize_fields(new_size)` 会原子地增长每一个字段数组。

`erase_indices` 使用两阶段并行方案：先通过布尔掩码 + 前缀和计算目标索引，再进行并行复制。这避免了重复 `erase` 带来的 O(n²) 开销。

---

## 6. 访问层：BoundLayout 与视图

### 6.1 BoundLayout

`BoundLayout` 把编译期模式解析到运行时的 `FieldManager` 上。

```cpp
template <typename SchemaT>
class BoundLayout {
  SchemaT schema_;
  VecX<Handle> handles_;      // per-flat-field handle into FieldPool
  VecX<FieldBase*> fields_;   // cached pointer cache (may become stale)
public:
  static BoundLayout make_bound(FieldManager& manager);
  void refresh();             // re-lookup handles by name
  void bind(FieldManager& manager);  // idempotent rebind
  VecX<FieldBase*> slot_fields(Slot slot);  // O(1) via offset table
};
```

句柄缓存（`handles_`）在池重新分配后保持稳定。指针缓存（`fields_`）若管理器重新分配则可能失效。`refresh()` 通过重新查找句柄并更新指针缓存来恢复。

`slot_fields(slot)` 利用预计算的偏移表返回给定模式槽位的 `FieldBase*` 数组。对于 `Vec3` 槽位，返回 3 个指针；对于 `VecX` 槽位，返回 1 个指针。

### 6.2 CachedLayoutView

`CachedLayoutView` 在 `BoundLayout` 之上增加了一个惰性重建的类型化视图。

```cpp
template <typename SchemaT, typename ViewT>
class CachedLayoutView {
  BoundLayout<SchemaT> layout_;
  ViewT view_;              // cached typed view
  bool valid_;
public:
  void bind(FieldManager& manager);
  ViewT& view();            // rebuilds if invalid, then returns cached view
};
```

只有当 `valid_` 为 false（例如在调用 `bind()` 或手动失效之后）时才会重建视图。这对性能至关重要：许多算子把视图作为成员变量跨多个时间步保存。如果没有惰性重绑定，每个时间步都会重新转换每一个字段指针。

### 6.3 类型化视图

具体的视图类在 SOA 存储之上提供类似 AOS 的 API：

```cpp
// Vec3FieldView wraps 3 Field<T>* pointers
template <typename T>
class Vec3FieldView {
  Field<T>* x_, *y_, *z_;
public:
  Vec3<T> operator[](size_t i) const { return {(*x_)[i], (*y_)[i], (*z_)[i]}; }
  void set(size_t i, const Vec3<T>& v) { (*x_)[i]=v.x; (*y_)[i]=v.y; (*z_)[i]=v.z; }
};
```

视图是非拥有的。它们由 `BoundLayout` 或裸 `FieldBase*` 数组构造。模式校验发生在构造时，而非访问时。

---

## 7. 存储实现

### 7.1 `Field<T>` — 一维连续数组 {#71-field--一维连续数组}

`Field<T>` 是承担主要工作的标量存储。它拥有一个带显式 `size_` 与 `capacity_` 的裸 `T*` 缓冲区（没有 `std::vector` 的开销）。动态操作经过优化：

- **填充/赋值**：使用 `simd_for` 执行对 SIMD 友好的批量操作。
- **删除/重排**：对非平凡可复制类型使用 `parallel_for`；对平凡可复制的批量操作使用 `std::memcpy`。
- **流压缩**（`erase_indices`）：布尔掩码 + 前缀和 → 两阶段并行复制。

### 7.2 `VecXField<T>` — 二维锯齿数组 {#72-vecxfield--二维锯齿数组}

`VecXField<T>` 按行存储变长数据（例如邻居列表、接触对）。每一行都是单独分配的 `T*`，拥有自己的 `size_`/`capacity_`。

它被视为独立的 `FieldType::VecX`，而不是 `Field<T>` 的特例。这使 `Field<T>` 保持简单、连续且对 SIMD 友好，而由 `VecXField` 处理不规则的访问模式。

---

## 8. 设计决策

### 8.1 为什么采用三层（Schema → Layout → Manager）而不是两层？

两层（Schema → Manager）会要求管理器理解槽位展开。这会把“存在哪些字段”的关注点与“如何分配内存”的关注点耦合在一起。三层设计：

- 让 `FieldSchema` 面向用户（JSON 配置、Python 模式）。
- 让 `FieldLayout` 成为序列化与 I/O 的规范格式。
- 让 `FieldManager` 纯粹关注存储与一致性。

### 8.2 为什么在管理器中使用类型擦除（`FieldBase*`）？

让 `FieldManager` 针对每一种可能的字段类型进行模板化会导致编译时间和二进制体积急剧膨胀。管理器是注册表，不是热循环。注册表层类型擦除 + 算法层类型化访问是标准的性能权衡。

### 8.3 为什么使用裸 `new T[]` 而不是 `std::vector`？

`Field<T>` 使用裸分配，以避免 `std::vector` 在 resize 时的初始化行为，并支持自定义 SIMD 对齐（未来）。`Field<T>` 的 API 刻意设计为类似 `std::vector`，但不会在 `resize()` 时隐式零初始化。

### 8.4 为什么使用基于句柄（`KeyedObjectPool`）而不是裸指针？

指向池的裸指针在池重新分配后会变成悬垂指针。句柄在重新分配后依然有效，因为它们索引到稳定的句柄表。`BoundLayout::refresh()` 用句柄恢复当前的指针。

### 8.5 为什么把 `VecXField` 与 `Field<T>` 分开？

锯齿二维数组的内存布局和访问模式与一维数组根本不同。若把它们合并为一个类，每次访问都需要分支。分开后，`Field<T>` 可以保持简单快速，而 `VecXField` 可以针对行内局部访问进行优化。

---

## 9. 代码导航指南

| 想了解…… | 从这里开始 |
|----------------------|-----------|
| 模式如何展开槽位 | `core/field_schema.hpp` → `make_layout()` |
| 字段如何分配 | `core/manager.hpp` → `ensure_fields()` |
| 批量删除如何工作 | `core/field.hpp` → `erase_indices()` |
| 视图如何封装 SOA | `views/vec3_field_view.hpp` |
| 惰性重绑定如何工作 | `core/cached_layout_view.hpp` → `view()` |
| 二进制 I/O 如何工作 | `utils/manager_io.cpp` → `save_to()` / `load_from()` |
| 工厂如何桥接枚举 | `core/factory.hpp` → `create_field()` |
