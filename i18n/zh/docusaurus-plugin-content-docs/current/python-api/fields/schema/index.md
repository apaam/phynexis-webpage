---
title: "字段模式"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::{Scalar,Vec3,Vec4,Vec6,VecN,VecX}FieldSchema`
> **Python**: `phynexis.fields.{ScalarFieldSchema,Vec3FieldSchema,Vec4FieldSchema,Vec6FieldSchema,VecNFieldSchema,VecXFieldSchema}`
> **Header**: `src/fields/schema/*.hpp`

扩展 [FieldSchema](../core/field-schema.md) 的带类型字段模式类。每个类定义具有特定分量布局（标量、定长矢量、变长或运行时确定长度）的单槽字段。

所有构造函数都接受一个 `base_name`（槽名前缀）和一个可选的 `ValueType`（默认 `Double`）。

## 模式类型

| 类 | 分量数 | 槽名模式 | 额外参数 |
|-------|-----------|-------------------|-----------------|
| `ScalarFieldSchema` | 1 | `{base_name}` | — |
| `Vec3FieldSchema` | 3 | `{base_name}_x`, `{base_name}_y`, `{base_name}_z` | — |
| `Vec4FieldSchema` | 4 | `{base_name}_w`, `{base_name}_x`, ... | — |
| `Vec6FieldSchema` | 6 | `{base_name}_xx`, `{base_name}_yy`, ... | — |
| `VecNFieldSchema` | N（定长） | `{base_name}_0` ... `{base_name}_{N-1}` | `dimension: int`（默认 1） |
| `VecXFieldSchema` | 运行时 | `{base_name}`（单槽） | — |

## 用法

创建各个模式，并把它们组合成一个多槽的 `FieldSchema`：

**示例：**
```python
import phynexis
F = phynexis.fields

# Create typed field schemas
density_schema = F.ScalarFieldSchema("density")
velocity_schema = F.Vec3FieldSchema("velocity")
stress_schema = F.Vec6FieldSchema("stress")
data_schema = F.VecNFieldSchema("data", F.ValueType.Double, 7)
misc_schema = F.VecXFieldSchema("misc")

# Compose into a multi-slot schema
model = F.FieldSchema()
model.append(density_schema)
model.append(velocity_schema)
model.append(stress_schema)
model.append(data_schema)
model.append(misc_schema)

print("Model name:", model.name())
print("Slots:", model.num_slots())
```

**输出：**
```text
Model name: default
Slots: 5
```

组合后的模式可用于创建 `FieldMeta` 条目（通过 `make_layout()`），以便用 `FieldManager` 构建字段。
