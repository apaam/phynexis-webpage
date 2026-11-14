---
title: "FieldSlot"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::FieldSlot`
> **Python**: `phynexis.fields.FieldSlot`
> **Header**: `src/fields/core/field_slot.hpp`

## 描述

`FieldSlot` 描述 `FieldSchema` 中的单个字段条目。它保存字段的名称、类型、维度以及分量命名规则。可以把它看作结构化数据布局中某一列的蓝图。

`FieldSlot` 是暴露给 Python 的普通数据结构，属性可读可写。

## 构造函数

### `FieldSlot()`

创建一个默认槽，名称为 `"default"`、`FieldType.Scalar`、`ValueType.Double`，维度为 1。

**示例：**
```python
import phynexis
slot = phynexis.fields.FieldSlot()
print(slot.name, slot.field_type, slot.value_type, slot.dimension)
```

**输出：**
```text
default FieldType.Scalar ValueType.Double 1
```

## 工厂方法

工厂方法是创建 `FieldSlot` 实例的推荐方式。它们会设置合理的默认值并生成合适的分量名。

### `FieldSlot.make_scalar(name, type=ValueType.Double)`

创建标量槽。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `name` | `str` | — | 字段名称 |
| `type` | `ValueType` | `ValueType.Double` | 值类型 |

**返回：** `FieldSlot`

**示例：**
```python
import phynexis
F = phynexis.fields

s = F.FieldSlot.make_scalar("pressure", F.ValueType.Double)
print(s.name, s.dimension, s.get_field_names())
```

**输出：**
```text
pressure 1 ['pressure']
```


### `FieldSlot.make_vec3(name, type=ValueType.Double)`

创建 3 分量矢量槽。分量名默认是 `['x', 'y', 'z']`。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `name` | `str` | — | 基础名称（前缀） |
| `type` | `ValueType` | `ValueType.Double` | 值类型 |

**返回：** `FieldSlot`

**示例：**
```python
import phynexis
F = phynexis.fields

s = F.FieldSlot.make_vec3("velocity")
print(s.get_field_names())
print(s.get_component_names())
```

**输出：**
```text
['velocity.x', 'velocity.y', 'velocity.z']
['x', 'y', 'z']
```


### `FieldSlot.make_vec4(name, type=ValueType.Double)`

创建 4 分量矢量槽。分量名默认是 `['x', 'y', 'z', 'w']`。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `name` | `str` | — | 基础名称 |
| `type` | `ValueType` | `ValueType.Double` | 值类型 |

**返回：** `FieldSlot`


### `FieldSlot.make_vec6(name, type=ValueType.Double)`

创建 6 分量矢量槽。分量名默认是 `['xx', 'yy', 'zz', 'xy', 'xz', 'yz']`。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `name` | `str` | — | 基础名称 |
| `type` | `ValueType` | `ValueType.Double` | 值类型 |

**返回：** `FieldSlot`


### `FieldSlot.make_vecn(name, dimension, type=ValueType.Double, delimiter=".", component_names=[])`

创建任意维度的 N 分量矢量槽。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `name` | `str` | — | 基础名称 |
| `dimension` | `int` | — | 分量数量 |
| `type` | `ValueType` | `ValueType.Double` | 值类型 |
| `delimiter` | `str` | `"."` | 基础名称与分量之间的分隔符 |
| `component_names` | `list[str]` | `[]` | 自定义分量名（为空时自动生成） |

**返回：** `FieldSlot`

**示例：**
```python
import phynexis
F = phynexis.fields

s = F.FieldSlot.make_vecn("pos", 5, delimiter="_")
print(s.get_field_names())
```

**输出：**
```text
['pos_c0', 'pos_c1', 'pos_c2', 'pos_c3', 'pos_c4']
```


### `FieldSlot.make_vecx(name, type=ValueType.Double)`

创建变长矢量（`VecX`）槽。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `name` | `str` | — | 字段名称 |
| `type` | `ValueType` | `ValueType.Double` | 值类型 |

**返回：** `FieldSlot`

**示例：**
```python
import phynexis
F = phynexis.fields

s = F.FieldSlot.make_vecx("features")
print(s.name, s.field_type, s.dimension)
```

**输出：**
```text
features FieldType.VecX 1
```

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `name` | `str` | 读/写 | 字段名称或基础名称 |
| `field_type` | `FieldType` | 只读 | `Scalar` 或 `VecX` |
| `value_type` | `ValueType` | 只读 | `Double`、`Int32`、`Bool` 等 |
| `dimension` | `int` | 只读 | 分量数量（标量为 1，vec3 为 3，依此类推） |
| `delimiter` | `str` | 读/写 | 展开字段名中使用的分隔符 |
| `component_names` | `list[str]` | 读/写 | 分量名（例如 `['x', 'y', 'z']`） |

## 方法

### `get_field_names()`

返回该槽完全展开后的字段名。

- **Scalar**：返回 `[name]`
- **Vec3**：返回 `[name.x, name.y, name.z]`
- **VecN**：返回 `[name.c0, name.c1, ...]` 或自定义分量名

**返回：** `list[str]`

**示例：**
```python
import phynexis
F = phynexis.fields

s1 = F.FieldSlot.make_scalar("p")
s2 = F.FieldSlot.make_vec3("v")
s3 = F.FieldSlot.make_vecn("c", 2, component_names=["r", "g"])

print(s1.get_field_names())
print(s2.get_field_names())
print(s3.get_field_names())
```

**输出：**
```text
['p']
['v.x', 'v.y', 'v.z']
['c.r', 'c.g']
```


### `get_component_names()`

返回该槽的分量名。

**返回：** `list[str]`

**示例：**
```python
import phynexis
F = phynexis.fields

s = F.FieldSlot.make_vec6("stress")
print(s.get_component_names())
```

**输出：**
```text
['xx', 'yy', 'zz', 'xy', 'xz', 'yz']
```
