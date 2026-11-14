---
title: "LinkedFieldView"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::LinkedFieldView`
> **Python**: `phynexis.fields.LinkedFieldView`
> **Header**: `src/fields/views/linked_field_view.hpp`

基于两个 `VecXField<Int64>` 存储（`a_to_b` 与 `b_to_a`）的双向多对多链接视图。每一行存储一组被链接的索引。`LinkedFieldView` 本身不分配索引存储；它借用这两个 `VecXField` 对象，并提供线程安全的 `link()` / `unlink()` 操作。

`LinkedFieldView` 还支持**附加数据**：`VecXField<T>` 对象可以通过 `attach()` 注册。当创建或移除链接时，附加字段会同步更新（链接时追加，解除链接时交换移除）。


## 相关类型

| Python 类 | C++ 类型 | 说明 |
|--------------|----------|-------------|
| `LinkedFieldView` | `LinkedFieldView` | 双向链接管理器 |
| `LinkedFieldRowView` | `LinkedFieldRowView` | 单行链接的只读视图 |
| `ILinkedFieldAttachedData` | `ILinkedFieldAttachedData` | 附加数据适配器的抽象基类 |
| `VecXFieldAttachedAdapterDouble` | `VecXFieldAttachedAdapter<Double>` | 用于 `VecXdField` 附加数据的适配器 |
| `VecXFieldAttachedAdapterInt32` | `VecXFieldAttachedAdapter<Int32>` | 用于 `VecXiField` 附加数据的适配器 |


## LinkedFieldView

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `LinkedFieldView()` | 空（无效）视图。 |
| `LinkedFieldView(a_to_b, b_to_a)` | 基于两个 `VecXlField` 实例的链接。 |

构造函数接收**指针**（由 pybind11 保持存活）并在内部保存。

**示例：**
```python
import phynexis
F = phynexis.fields

# Two VecXlField storages: 3 targets (A) x 3 sources (B)
a2b = F.VecXlField(3)
b2a = F.VecXlField(3)

lfv = F.LinkedFieldView(a2b, b2a)
print(lfv.size_targets(), lfv.size_sources())  # 3 3

# Create links
lfv.link(0, 1)
lfv.link(0, 2)
lfv.link(1, 0)

# Query targets of A=0
row = lfv.get_targets(0)
print(row.size())       # 2
print(row[0], row[1])   # 1 2

# Query sources of B=1
row2 = lfv.get_sources(1)
print(row2[0])          # 0
```

### `link(a, b)`

在 `a`（目标索引）与 `b`（源索引）之间创建双向链接。线程安全。

### `unlink(a, b)`

移除 `a` 与 `b` 之间的双向链接。内部行使用交换移除，因此链接顺序不会保留。线程安全。

### `clear_links()`

移除所有链接并清空附加数据行。

### `size_targets()` / `size_sources()`

分别返回 `a_to_b` / `b_to_a` 的行数。

### `get_targets(a)` / `get_sources(b)`

返回包含目标 `a` / 源 `b` 所链接索引的 `LinkedFieldRowView`。

### `a_to_b_ptr()` / `b_to_a_ptr()`

返回底层 `VecXlField` 指针。

### `attach(field)`

附加一个 `VecXdField` 或 `VecXiField`，使其与链接保持同步。`link(a, b)` 时，向附加字段的第 `a` 行追加一个新元素。`unlink(a, b)` 时，对同一索引处的元素执行交换移除。

**支持的字段类型：** `VecXdField`、`VecXiField`

### `attached_count()`

返回已附加数据字段的数量。


## LinkedFieldRowView

`LinkedFieldView` 中单行的只读视图。由 `get_targets()` 或 `get_sources()` 创建。

### `size()` / `__len__()`

返回该行中被链接索引的数量。

### `__getitem__(i)`

返回位置 `i` 处的被链接索引。

### `data()`

以 Python `list` 返回原始行数据。**已知问题：** 由于底层代理指针的生命周期问题，此方法可能段错误。

**变通方法：** 使用 `__getitem__` 迭代，或 `for i in range(row.size()): row[i]`。


## 附加数据适配器

`ILinkedFieldAttachedData` 是附加数据的抽象基类。暴露了两个具体适配器：

### `VecXFieldAttachedAdapterDouble(field)`

包装 `VecXdField` 用作附加数据。该字段必须与 `a_to_b` 存储具有相同的行布局。

### `VecXFieldAttachedAdapterInt32(field)`

包装 `VecXiField` 用作附加数据。

**示例：**
```python
# Create a VecXdField with matching row layout
weights = F.VecXdField(3)
weights.push_back(0, 1.0)
weights.push_back(1, 2.0)

# Attach to LinkedFieldView
lfv.attach(weights)
print(lfv.attached_count())  # 1

# Now link() will append a default value to row 'a' of weights
lfv.link(0, 2)
```


## 已知问题

### `LinkedFieldRowView.data()` 段错误

对 `LinkedFieldRowView` 调用 `.data()` 可能导致崩溃。底层 C++ `RowView` 持有指向 `VecXField` 行数据的原始指针；Python 绑定没有延长父 `LinkedFieldView` 的生命周期。

**变通方法：** 按索引访问元素。

**状态**：已记录

### `LinkedFieldView` 默认构造函数未绑定

`LinkedFieldView()`（无参默认构造函数）在 Python 中**未暴露**。

**变通方法：** 始终用两个 `VecXlField` 参数构造。

**状态**：已记录

### `get_name()` 需要显式分隔符

与其他场视图相同：`view.get_name(".")` 可用；`view.get_name()` 会抛出 `TypeError`。

**状态**：已记录
