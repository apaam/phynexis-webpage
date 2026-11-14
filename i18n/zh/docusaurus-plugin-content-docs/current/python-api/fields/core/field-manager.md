---
title: "FieldManager"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::FieldManager`
> **Python**: `phynexis.fields.FieldManager`
> **Header**: `src/fields/core/manager.hpp`

## 描述

`FieldManager` 为一组字段提供集中的生命周期管理。它维护一个存放 `FieldBase*` 指针的 `KeyedObjectPool`，跟踪一个 `FieldLayout`，并确保所有受管字段具有相同长度。可用它来一起创建、调整、取子集以及持久化一组字段。

## 构造函数

### `FieldManager()`

创建一个不含字段、长度为 0 的空管理器。

**示例：**
```python
import phynexis
fm = phynexis.fields.FieldManager()
print(fm.field_size(), fm.get_field_count())
```

**输出：**
```text
0 0
```

## 方法

### `create_field(meta)`

根据元数据创建单个字段并注册它。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `meta` | `FieldMeta` | 新字段的元数据 |

**返回：** `FieldHandle` —— 所创建字段的句柄

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
meta = F.FieldMeta("pressure", F.FieldType.Scalar, F.ValueType.Double)
h = fm.create_field(meta)
print(h)
fm.resize_fields(10)
print(fm.field_size())
```

**输出：**
```text
FieldHandle(index=0, epoch=0)
10
```


### `create_fields(metas)`

根据 `FieldLayout`（或 `FieldMeta` 列表）创建多个字段。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `metas` | `FieldLayout` 或 `list[FieldMeta]` | 描述要创建字段的布局 |

**返回：** `list[FieldHandle]`

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
layout = F.FieldLayout([
    F.FieldMeta("x", F.FieldType.Scalar, F.ValueType.Double),
    F.FieldMeta("v", F.FieldType.VecX, F.ValueType.Double),
])
handles = fm.create_fields(layout)
print([str(h) for h in handles])
```

**输出：**
```text
['FieldHandle(index=0, epoch=0)', 'FieldHandle(index=1, epoch=0)']
```


### `ensure_fields(layout)` / `ensure_fields(metas)` / `ensure_fields(schema)`

确保布局/模式描述的所有字段都存在；缺失的会被创建。已有字段保持不变。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `layout` | `FieldLayout` | 要确保存在的布局 |
| `metas` | `list[FieldMeta]` | 元数据列表（自动转换为布局） |
| `schema` | `FieldSchema` | 要确保存在的模式 |

**返回：** `bool` —— 若创建了任何新字段则为 `True`

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
fm.create_field(F.FieldMeta("x", F.FieldType.Scalar, F.ValueType.Double))
fm.resize_fields(5)

# "x" already exists, "y" will be created
fm.ensure_fields([
    F.FieldMeta("x", F.FieldType.Scalar, F.ValueType.Double),
    F.FieldMeta("y", F.FieldType.Scalar, F.ValueType.Double),
])
print(fm.get_field_count())
```

**输出：**
```text
2
```


### `remove_field(name)` / `remove_field(handle)`

按名称或句柄移除字段。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `name` | `str` | 字段名称 |
| `handle` | `FieldHandle` | 字段句柄 |

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
fm.create_field(F.FieldMeta("x", F.FieldType.Scalar, F.ValueType.Double))
fm.remove_field("x")
print(fm.has_field("x"))
```

**输出：**
```text
False
```


### `has_field(name)`

若存在给定名称的字段，返回 `True`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `name` | `str` | 要检查的字段名 |

**返回：** `bool`


### `valid_field_handle(handle)`

检查句柄是否仍然有效（索引在范围内且 epoch 匹配）。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `handle` | `FieldHandle` | 要校验的句柄 |

**返回：** `bool`


### `get_field(handle)`

获取句柄对应的具体字段实例。运行时类型通过 RTTI 解析（例如 `ScalarField`、`VecXdField`）。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `handle` | `FieldHandle` | 字段句柄 |

**返回：** 具体的 `Field` 子类（例如 `ScalarField`）

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
h = fm.create_field(F.FieldMeta("p", F.FieldType.Scalar, F.ValueType.Double))
fm.resize_fields(5)
f = fm.get_field(h)
print(type(f).__name__)
```

**输出：**
```text
ScalarField
```


### `find_field(name)`

按名称查找字段并返回其句柄。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `name` | `str` | 字段名称 |

**返回：** `FieldHandle`


### `field_size()`

返回所有受管字段共享的元素数量。

**返回：** `int`


### `resize_fields(new_size)`

把**所有**受管字段调整为 `new_size`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `new_size` | `int` | 所有字段新的元素数量 |


### `reserve_fields(capacity)`

为所有受管字段预留容量，不改变其长度。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `capacity` | `int` | 要预留的容量 |


### `clear_fields()`

清空所有字段的所有元素（长度变为 0）。字段本身仍保持注册。


### `clear()`

移除所有字段，把管理器重置为初始空状态。


### `subset_fields(mask)`

提取 `mask[i]` 为 `True` 的元素子集，返回新的 `FieldManager`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `mask` | `BoolField` | 布尔掩码字段 |

**返回：** `FieldManager` —— 包含该子集的新管理器

**已知问题**：即使子集非空，返回的管理器也可能出现 `field_size() == 0`。这似乎是 C++ 源码侧的行为；字段数量和名称是正确的。

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
fm.create_field(F.FieldMeta("x", F.FieldType.Scalar, F.ValueType.Double))
fm.resize_fields(5)

mask = F.BoolField("mask", 5, True)
mask[0] = False
mask[2] = False

fm2 = fm.subset_fields(mask)
print(fm2.get_field_count(), fm2.get_field_names())
```

**输出：**
```text
1 ['x']
```


### `subset_fields_inplace(mask)`

与 `subset_fields` 相同，但原地修改当前管理器。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `mask` | `BoolField` | 布尔掩码字段 |


### `check_size_consistency()`

若所有字段长度相同，返回 `True`。

**返回：** `bool`


### `get_inconsistent_fields()`

返回长度与多数不一致的字段名称。

**返回：** `list[str]`


### `reset_field_values(index)`

把 `index` 处所有字段的值重置为各自类型的默认值。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `index` | `int` | 要重置的元素索引 |


### `copy_field_values(src_index, dst_index)`

把所有字段的值从 `src_index` 复制到 `dst_index`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `src_index` | `int` | 源索引 |
| `dst_index` | `int` | 目标索引 |


### `set_field_value(index, name, value)`

在给定索引处按名称设置单个字段值。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `index` | `int` | 元素索引 |
| `name` | `str` | 字段名称 |
| `value` | `float` / `int` / `bool` | 要设置的值 |

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
fm.create_field(F.FieldMeta("p", F.FieldType.Scalar, F.ValueType.Double))
fm.resize_fields(3)
fm.set_field_value(1, "p", 99.5)
ok, val = fm.get_field_value(1, "p")
print(val)
```

**输出：**
```text
{'p': 99.5}
```


### `get_field_value(index, name)`

在给定索引处按名称读取单个字段值。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `index` | `int` | 元素索引 |
| `name` | `str` | 字段名称 |

**返回：** `tuple[bool, dict]` —— `(success, {name: value})`


### `set_field_values(index, values)`

在某个索引处从类似 JSON 的字典设置多个字段值。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `index` | `int` | 元素索引 |
| `values` | `dict` | `{field_name: value, ...}` |


### `get_field_values(index)`

以字典形式读取某个索引处的所有字段值。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `index` | `int` | 元素索引 |

**返回：** `dict` —— `{field_name: value, ...}`

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
fm.create_field(F.FieldMeta("p", F.FieldType.Scalar, F.ValueType.Double))
fm.create_field(F.FieldMeta("t", F.FieldType.Scalar, F.ValueType.Double))
fm.resize_fields(2)
fm.set_field_value(0, "p", 1.0)
fm.set_field_value(0, "t", 300.0)
print(fm.get_field_values(0))
```

**输出：**
```text
{'p': 1.0, 't': 300.0}
```


### `save_to(path, file, opt=None)`

把所有字段保存到二进制文件。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `path` | `str` | — | 父目录 |
| `file` | `str` | — | 文件名 |
| `opt` | `SaveOptions` | `SaveOptions()` | 保存选项 |


### `load_from(path, file, opt=None)`

从二进制文件加载字段。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `path` | `str` | — | 父目录 |
| `file` | `str` | — | 文件名 |
| `opt` | `LoadOptions` | `LoadOptions()` | 加载选项 |

**示例：**
```python
import phynexis, tempfile, os
F = phynexis.fields

fm = F.FieldManager()
fm.create_field(F.FieldMeta("p", F.FieldType.Scalar, F.ValueType.Double))
fm.resize_fields(5)

with tempfile.TemporaryDirectory() as td:
    fm.save_to(td, "snapshot.dat")
    fm2 = F.FieldManager()
    fm2.load_from(td, "snapshot.dat")
    print(fm2.get_field_count(), fm2.field_size())
```

**输出：**
```text
1 5
```


### `inspect(filepath)`

从快照文件读取元数据，而不加载数据。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `filepath` | `str` | 快照文件的完整路径 |


### `get_field_layout()`

返回描述所有已注册字段的当前 `FieldLayout`。

**返回：** `FieldLayout`


### `get_field_count()`

返回已注册字段的数量。

**返回：** `int`


### `get_field_names()`

返回所有已注册字段的名称。

**返回：** `list[str]`


### `get_field_ptrs()`

返回具体字段实例的列表。每个元素都是运行时解析的类型（例如 `ScalarField`、`VecXdField`）。

**返回：** `list[Field]`


### `print_info()`

把管理器的摘要打印到标准输出。

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
fm.create_field(F.FieldMeta("p", F.FieldType.Scalar, F.ValueType.Double))
fm.resize_fields(5)
fm.print_info()
```

**输出：**
```text
=== FieldManager ===
field count: 1
field size: 5
 - p (double)
```

## 未暴露的 C++ API

以下 C++ API 未通过 pybind 暴露：

- `remove_fields(handles)` / `remove_fields(names)` —— 按 `VecX<FieldHandle>` 或 `VecX<String>` 批量移除

## 已知问题

### `subset_fields` 返回的管理器 `field_size() == 0`

调用 `subset_fields(mask)` 时，返回的 `FieldManager` 正确包含子集字段（名称和数量都准确），但 `field_size()` 报告为 0。这似乎是 C++ 源码侧的行为，而不是绑定问题。

**变通方法**：若可接受原地修改，请使用 `subset_fields_inplace(mask)`；或用 `get_field_count()` 和逐字段 `size()` 校验字段长度。

**状态**：已记录——源码问题，不是绑定缺陷
