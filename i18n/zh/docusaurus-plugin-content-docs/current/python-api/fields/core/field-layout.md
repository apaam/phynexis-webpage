---
title: "FieldLayout"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::FieldLayout`（`VecX<FieldMeta>` 的别名）
> **Python**: `phynexis.fields.FieldLayout`
> **Header**: `src/fields/core/field_layout.hpp`

## 描述

`FieldLayout` 是 `FieldMeta` 对象的顺序容器。它描述一组字段的结构——例如仿真域中存在哪些字段、它们的类型以及值类型。每个元素都是一个 `FieldMeta` 实例。

在 C++ 中，`FieldLayout` 是 `VecX<FieldMeta>` 的类型别名。在 Python 中，它以具有类列表语义的独立类形式暴露。

## 构造函数

### `FieldLayout()`

创建一个空布局。

**示例：**
```python
import phynexis
fl = phynexis.fields.FieldLayout()
print(len(fl), fl.empty())
```

**输出：**
```text
0 True
```


### `FieldLayout(metas)`

从 `FieldMeta` 对象列表创建布局。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `metas` | `list[FieldMeta]` | 初始字段元数据条目 |

**示例：**
```python
import phynexis
F = phynexis.fields

meta1 = F.FieldMeta("pressure", F.FieldType.Scalar, F.ValueType.Double)
meta2 = F.FieldMeta("velocity", F.FieldType.VecX, F.ValueType.Double)
fl = F.FieldLayout([meta1, meta2])
print(len(fl))
```

**输出：**
```text
2
```

## 方法

### `__len__()`

返回 `FieldMeta` 条目数。

**返回：** `int`


### `__getitem__(index)`

返回 `index` 处的 `FieldMeta`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `index` | `int` | 从 0 开始的索引 |

**返回：** `FieldMeta`

**注意**：**不支持**负索引，会抛出 `IndexError`。

**示例：**
```python
import phynexis
F = phynexis.fields

meta = F.FieldMeta("temperature", F.FieldType.Scalar, F.ValueType.Double)
fl = F.FieldLayout([meta])
print(fl[0])
```

**输出：**
```text
<FieldMeta object at 0x...>
```


### `size()`

等同于 `len(layout)`。返回条目数。

**返回：** `int`


### `empty()`

若布局不包含任何条目，返回 `True`。

**返回：** `bool`


### `append(meta)`

把一个 `FieldMeta` 追加到布局末尾。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `meta` | `FieldMeta` | 要追加的元数据 |

**示例：**
```python
import phynexis
F = phynexis.fields

fl = F.FieldLayout()
fl.append(F.FieldMeta("x", F.FieldType.Scalar, F.ValueType.Double))
fl.append(F.FieldMeta("y", F.FieldType.Scalar, F.ValueType.Double))
print(fl.size())
```

**输出：**
```text
2
```

## 已知问题

### 不支持负索引

`layout[-1]` 会抛出 `IndexError`，而不是返回最后一个元素。绑定层直接做边界检查，未对负索引做规范化。

**变通方法**：使用 `layout[len(layout) - 1]`，或遍历布局。

**文件**：`phynexis/bindings/fields/core/pyfield_layout.cpp`
**状态**：已记录
