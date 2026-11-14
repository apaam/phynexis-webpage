---
title: "fields"
displayed_sidebar: pythonApiSidebar
---

# phynexis.fields

> **Python**: `phynexis.fields`
> **pybind module**: `pyfields`

用于结构网格与非结构网格的场（数据）结构。提供带类型的标量/矢量场、字段布局、视图、模式（schema）以及数学运算符。


## 模块状态

| 类 | 状态 | 文档 |
|-------|--------|-----|
| `FieldMeta` | 已完成 | [field-meta](core/field-meta.md) |
| `FieldType` | 已完成 | [field-meta](core/field-meta.md) |
| `ValueType` | 已完成 | [field-meta](core/field-meta.md) |
| `Field` / `ScalarField` / `Int32Field` / `Int64Field` / `BoolField` | 已完成 | [field](core/field.md) |
| `FieldHolder` | 已完成 | [field-holder](core/field-holder.md) |
| `FieldBase` | 已完成 | [field-base](core/field-base.md) |
| `FieldLayout` | 已完成 | [field-layout](core/field-layout.md) |
| `FieldManager` | 已完成 | [field-manager](core/field-manager.md) |
| `FieldSlot` | 已完成 | [field-slot](core/field-slot.md) |
| `FieldSchema` | 已完成 | [field-schema](core/field-schema.md) |
| `CSRMatrix` | 已完成 | [csr-matrix](containers/csr-matrix.md) |
| `FieldViewBase` / `ScalarFieldView` / `Vec3FieldView` / `Vec4FieldView` / `Vec6FieldView` / `VecNFieldView` / `VecXFieldView` | 已完成 | [field-views](views/field-views.md) |
| `LinkedFieldView` / `LinkedFieldRowView` | 已完成 | [linked-field-view](views/linked-field-view.md) |
| `Operators`（math, reduction, prefix_sum, sort, radix_sort） | 已完成 | [operators](operators/operators.md) |
| `I/O 与工具`（VTK, binary, JSON, MPI, console） | 已完成 | [io-utils](utils/io-utils.md) |
| 其他 | 待完成 | — |


## 子模块

- **core** — `Field`, `FieldMeta`, `FieldLayout`, `FieldManager`, `FieldSchema`, `FieldSlot`, `FieldBase`, `FieldHolder`
- **containers** — `VecXField`, `CSRMatrix`
- **views** — `ScalarFieldView`, `Vec3FieldView`, `VecXFieldView`, `LinkedFieldView`, `FieldViewBase`
- **schema** — `ScalarFieldSchema`, `Vec3FieldSchema`, `Vec4FieldSchema`, `Vec6FieldSchema`, `VecNFieldSchema`, `VecXFieldSchema`
- **operators** — 数学运算、归约、前缀和、排序、基数排序
- **utils** — I/O、MPI、控制台输出


## 另见

- [手册首页](../../manual/index.md) — 安装、仿真、可视化
- [Python API 概览](../index.md) — 所有子模块一览
- [已弃用的扁平参考](../deprecated/README.md) — 旧版 v0 页面
