---
title: "FieldBase"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::FieldBase`
> **Python**: `phynexis.fields.FieldBase`
> **Header**: `src/fields/core/field_base.hpp`

## 描述

`FieldBase` 是 phynexis 中所有字段容器的抽象基类。它定义了 `ScalarField`、`Int32Field`、`Int64Field`、`BoolField` 以及其他带类型字段特化共有的接口。

**重要**：`FieldBase` 不能在 Python（或 C++）中直接实例化。请改用 `ScalarField` 之类的具体子类。

**已知问题**：由于 pybind11 绑定缺陷，`Field<T>` 当前未注册为 `FieldBase` 的子类。因此，仅属于 `FieldBase` 的方法（`ensure_capacity`、`erase_indices`、`reorder`、`swap_elements`、`copy_element`、`reset_value`、`is_same_type`）**无法从任何具体字段实例访问**。确实可用的方法（`size`、`empty`、`resize`、`reserve`、`clear`、`name`）之所以可用，是因为每个子类都单独重新绑定了它们。

## 构造函数

`FieldBase` 没有暴露构造函数。它是一个抽象类。

## 方法

### `size()`

返回字段中的元素数量。

**返回：** `int` —— 元素数量

**示例：**
```python
import phynexis
sf = phynexis.fields.ScalarField("pressure", 100, 0.0)
print(sf.size())
```

**输出：**
```text
100
```


### `empty()`

若字段不含任何元素，返回 `True`。

**返回：** `bool`

**示例：**
```python
import phynexis
sf = phynexis.fields.ScalarField("empty_field", 0, 0.0)
print(sf.empty())
```

**输出：**
```text
True
```


### `resize(new_size, value=None)`

改变元素数量。若提供 `value`，新元素初始化为该值；否则使用默认构造。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `new_size` | `int` | — | 新的元素数量 |
| `value` | `float` / `int` / `bool` | `None` | 新元素的取值 |

**示例：**
```python
import phynexis
sf = phynexis.fields.ScalarField("x", 3, 1.0)
sf.resize(5)
print("size after resize:", sf.size())
sf.resize(5, 7.0)
print("values:", [sf[i] for i in range(5)])
```

**输出：**
```text
size after resize: 5
values: [1.0, 1.0, 1.0, 7.0, 7.0]
```


### `reserve(capacity)`

预分配内部存储，容量至少为 `capacity` 个元素，但不改变逻辑大小。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `capacity` | `int` | 最小存储容量 |


### `clear()`

移除所有元素，把大小设为 0。

**示例：**
```python
import phynexis
sf = phynexis.fields.ScalarField("x", 5, 1.0)
sf.clear()
print(sf.size(), sf.empty())
```

**输出：**
```text
0 True
```


### `ensure_capacity(total_needed)`

确保字段至少能容纳 `total_needed` 个元素。若容量不足，等同于 `reserve(total_needed)`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `total_needed` | `int` | 所需的最小容量 |

**状态**：⚠️ 不可达——见下方“已知问题”。


### `erase_indices(idx_sorted_unique)`

移除给定索引处的元素。索引必须按升序排列且互不重复。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `idx_sorted_unique` | `list[int]` | 要移除的、已排序且唯一的索引 |

**状态**：⚠️ 不可达——见下方“已知问题”。


### `reorder(new_to_old)`

按照置换映射原地重排元素。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `new_to_old` | `list[int]` | 对于每个新位置 `i`，`new_to_old[i]` 给出旧索引 |

**状态**：⚠️ 不可达——见下方“已知问题”。


### `swap_elements(i, j)`

交换索引 `i` 和 `j` 处的元素。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `i` | `int` | 第一个索引 |
| `j` | `int` | 第二个索引 |

**状态**：⚠️ 不可达——见下方“已知问题”。


### `copy_element(src_index, dst_index)`

把 `src_index` 处的值复制到 `dst_index`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `src_index` | `int` | 源索引 |
| `dst_index` | `int` | 目标索引 |

**状态**：⚠️ 不可达——见下方“已知问题”。


### `reset_value(index)`

把 `index` 处的元素重置为该类型的默认值（`0.0`、`0` 或 `False`）。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `index` | `int` | 要重置的索引 |

**状态**：⚠️ 不可达——见下方“已知问题”。


### `is_same_type(other)`

若 `other` 具有相同的 `ValueType` 和 `FieldType`，返回 `True`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `other` | `FieldBase` | 用于比较的另一个字段 |

**返回：** `bool`

**状态**：⚠️ 不可达——见下方“已知问题”。

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `name` | `str` | 读/写 | 字段名称标识符 |

**示例：**
```python
import phynexis
sf = phynexis.fields.ScalarField("old_name", 10, 0.0)
print(sf.name)
sf.name = "new_name"
print(sf.name)
```

**输出：**
```text
old_name
new_name
```

## 未暴露的 C++ API

以下 C++ API 未通过 pybind 暴露：

- `append(other)` —— 追加另一个同类型字段
- `reset_values()` —— 把所有元素重置为默认值
- `set_value(index, void* value)` —— 无类型的值设置器（对 Python 不友好）
- `get_value_ptr(index)` —— 返回无类型指针（对 Python 不友好）
- `value_type()` —— 返回 `ValueType` 枚举
- `field_type()` —— 返回 `FieldType` 枚举
- `subset(mask)` —— 提取 `mask[i]` 为 `True` 的元素；返回 `FieldHolder`
- `subset_inplace(mask)` —— 原地取子集
- `to_binary(out)` / `from_binary(in)` —— 二进制序列化
- `pack(out, indices)` / `unpack(in, target_indices)` —— 选择性二进制 I/O

## 已知问题

### `Field<T>` 未注册为 `FieldBase` 的子类

`pyfield.cpp` 使用 `pybind11::class_<Field<T>>(m, name)`，但没有把 `FieldBase` 声明为基类。因此：

- `isinstance(scalar_field, FieldBase)` 返回 `False`
- 在 `pyfield_base.cpp` 中绑定的、仅属于 `FieldBase` 的方法，在具体字段实例上不可见
- 在子类上**确实**可用的方法（`size`、`empty`、`resize`、`reserve`、`clear`、`name`）之所以可用，是因为 `pyfield.cpp` 单独重新绑定了它们

**变通方法**：无。需要在 `phynexis/bindings/fields/core/pyfield.cpp` 中修复绑定：
```cpp
// Current (broken)
pybind11::class_<Field<T>>(m, name.c_str(), pybind11::buffer_protocol())

// Fixed
pybind11::class_<Field<T>, FieldBase>(m, name.c_str(), pybind11::buffer_protocol())
```
修复后，`Field<T>` 上重复绑定的 `size`、`empty`、`resize`、`reserve`、`clear`、`name` 即可移除（改为从 `FieldBase` 继承）。

**文件**：`phynexis/bindings/fields/core/pyfield.cpp`
**状态**：未解决——记录于 `binding-repair-backlog.md`
