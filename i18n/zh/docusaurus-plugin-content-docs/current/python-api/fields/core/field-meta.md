---
title: "FieldMeta"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::FieldMeta`
> **Python**: `phynexis.fields.FieldMeta`
> **Header**: `src/fields/core/field_meta.hpp`

模式（schema）级元数据，描述字段的名称、值类型和字段类型（标量还是变长矢量）。供 `FieldSchema` 与 `FieldManager` 用于运行时字段注册和 I/O。


## 枚举

### `FieldType`

区分标量字段与变长矢量字段。

| 取值 | 说明 |
|-------|-------------|
| `Scalar` | 每个网格索引一个值 |
| `VecX` | 每个网格索引一个变长矢量 |

### `ValueType`

标量值的类型标签，对应 phynexis 的原始类型。

| 取值 | C++ 类型 | 大小 |
|-------|----------|------|
| `Bool` | `bool` | 1 字节 |
| `Char` | `char` | 1 字节 |
| `Float` | `float` | 4 字节 |
| `Double` | `double` | 8 字节 |
| `Int8` | `int8_t` | 1 字节 |
| `Int16` | `int16_t` | 2 字节 |
| `Int32` | `int32_t` | 4 字节 |
| `Int64` | `int64_t` | 8 字节 |


## 构造函数

### `FieldMeta()`

默认构造函数。创建一个名为 `"default"` 的双精度标量字段。

### `FieldMeta(name, field_type, value_type)`

使用显式参数创建元数据。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `name` | `str` | 字段名称 |
| `field_type` | `FieldType` | `FieldType.Scalar` 或 `FieldType.VecX` |
| `value_type` | `ValueType` | `ValueType` 枚举值之一 |


## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `name` | `str` | 读/写 | 字段名称 |
| `field_type` | `FieldType` | 读/写 | 标量或 VecX |
| `value_type` | `ValueType` | 读/写 | 基本值类型 |


## 示例

```python
import phynexis

# Default construction
meta = phynexis.fields.FieldMeta()
print("default:", meta.name, meta.field_type, meta.value_type)

# Explicit construction
meta2 = phynexis.fields.FieldMeta(
    "velocity",
    phynexis.fields.FieldType.VecX,
    phynexis.fields.ValueType.Double,
)
print("explicit:", meta2.name, meta2.field_type, meta2.value_type)

# Modify properties
meta2.name = "pressure"
meta2.field_type = phynexis.fields.FieldType.Scalar
meta2.value_type = phynexis.fields.ValueType.Float
print("modified:", meta2.name, meta2.field_type, meta2.value_type)

# Enum values
print("FieldType:", list(phynexis.fields.FieldType.__members__.keys()))
print("ValueType:", list(phynexis.fields.ValueType.__members__.keys()))
```

**输出：**

```text
default: default FieldType.Scalar ValueType.Double
explicit: velocity FieldType.VecX ValueType.Double
modified: pressure FieldType.Scalar ValueType.Float
FieldType: ['Scalar', 'VecX']
ValueType: ['Bool', 'Char', 'Float', 'Double', 'Int8', 'Int16', 'Int32', 'Int64']
```


## 未暴露的 C++ API

- `to_string(FieldType)` / `from_string(String)` —— 字符串转换辅助函数
- `to_json(json&, FieldType)` / `from_json(json&, FieldType&)` —— JSON 序列化
- `to_json(json&, const FieldMeta&)` / `from_json(json&, FieldMeta&)` —— JSON 序列化
