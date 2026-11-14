---
title: "FieldSchema"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::FieldSchema`
> **Python**: `phynexis.fields.FieldSchema`
> **Header**: `src/fields/core/field_schema.hpp`

## 描述

`FieldSchema` 定义字段的结构化布局。它是一组 `FieldSlot` 对象，描述数据模型中所有字段的名称、类型和维度。模式可以转换为 `FieldLayout`（供 `FieldManager` 创建字段），也可用于解析/规范化 JSON 字典。

## 构造函数

### `FieldSchema()`

创建一个空模式，默认名称为 `"default"`。

**示例：**
```python
import phynexis
schema = phynexis.fields.FieldSchema()
print(schema.name(), schema.num_slots())
```

**输出：**
```text
default 0
```

## 方法

### `append(slot)` / `append(schema)`

追加一个 `FieldSlot`，或合并另一个 `FieldSchema`。重复的槽名会被静默跳过。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `slot` | `FieldSlot` | 要追加的槽 |
| `schema` | `FieldSchema` | 其槽会被追加的模式 |

**示例：**
```python
import phynexis
F = phynexis.fields

schema = F.FieldSchema()
schema.append(F.FieldSlot.make_scalar("pressure"))
schema.append(F.FieldSlot.make_vec3("velocity"))
print(schema.num_slots())

# Merge another schema
schema2 = F.FieldSchema()
schema2.append(F.FieldSlot.make_scalar("temperature"))
schema.append(schema2)
print(schema.num_slots())
```

**输出：**
```text
2
3
```


### `name()`

返回模式名称。

**返回：** `str`


### `num_slots()`

返回槽的数量。

**返回：** `int`


### `slots()`

以列表形式返回所有槽。

**返回：** `list[FieldSlot]`

**示例：**
```python
import phynexis
F = phynexis.fields

schema = F.FieldSchema()
schema.append(F.FieldSlot.make_scalar("p"))
schema.append(F.FieldSlot.make_vec3("v"))
for s in schema.slots():
    print(s.name, s.dimension)
```

**输出：**
```text
p 1
v 3
```


### `slot(index)`

返回给定索引处的槽。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `index` | `int` | 从 0 开始的槽索引 |

**返回：** `FieldSlot`


### `make_layout()`

把模式转换为 `FieldLayout`。矢量槽（例如 `vec3`）会展开为各个标量分量条目。

**返回：** `FieldLayout`

**示例：**
```python
import phynexis
F = phynexis.fields

schema = F.FieldSchema()
schema.append(F.FieldSlot.make_scalar("pressure"))
schema.append(F.FieldSlot.make_vec3("velocity"))
schema.append(F.FieldSlot.make_vecx("features"))

layout = schema.make_layout()
print(len(layout))
for meta in layout:
    print(meta.name, meta.field_type, meta.value_type)
```

**输出：**
```text
5
pressure FieldType.Scalar ValueType.Double
velocity.x FieldType.Scalar ValueType.Double
velocity.y FieldType.Scalar ValueType.Double
velocity.z FieldType.Scalar ValueType.Double
features FieldType.VecX ValueType.Double
```


### `resolve_json(j)`

按模式规范化 JSON 字典。

- 与模式槽匹配的键会被保留。
- 矢量值（列表）会展开为分量键（`velocity` → `velocity.x`、`velocity.y`、`velocity.z`）。
- 不在模式中的多余键会被丢弃。
- `null` 值会被跳过。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `j` | `dict` | 输入字典 |

**返回：** `dict` —— 规范化后的字典

**示例：**
```python
import phynexis
F = phynexis.fields

schema = F.FieldSchema()
schema.append(F.FieldSlot.make_scalar("pressure"))
schema.append(F.FieldSlot.make_vec3("velocity"))

j = {
    "pressure": 1.0,
    "velocity": [2.0, 3.0, 4.0],
    "extra": 999,  # will be dropped
}
result = schema.resolve_json(j)
print(result)
```

**输出：**
```text
{'pressure': 1.0, 'velocity.x': 2.0, 'velocity.y': 3.0, 'velocity.z': 4.0}
```


### `print_info()`

把模式的人类可读摘要打印到标准输出。

**示例：**
```python
import phynexis
F = phynexis.fields

schema = F.FieldSchema()
schema.append(F.FieldSlot.make_scalar("pressure"))
schema.append(F.FieldSlot.make_vec3("velocity"))
schema.print_info()
```

**输出：**
```text
FieldSchema: default
  Slots: 2
    pressure (scalar, double, 1)
    velocity (scalar, double, 3)
```

## 未暴露的 C++ API

以下 C++ API 未通过 pybind 暴露：

- 模式构建辅助函数（`add_scalar`、`add_vec3`、`add_vec4`、`add_vec6`、`add_vecn`、`add_vecx`）——在 Python 中等同于 `append(FieldSlot.make_*(...))`。
- `to_json` / `from_json` 自由函数——模式本身的 JSON 序列化。

## 已知问题

### `slots()` 返回快照

`schema.slots()` 返回由 `FieldSlot` 对象组成的 Python `list`。如果在调用 `slots()` 之后又调用 `append()`，返回的列表不会自动更新。再次调用 `slots()` 以获取最新状态。
