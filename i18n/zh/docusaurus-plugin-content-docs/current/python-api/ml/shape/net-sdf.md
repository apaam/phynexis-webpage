---
title: "NetSDF"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::ml::shape::NetSDF`  
> **Python**: `phynexis.ml.shape.NetSDF`  
> **Header**: `src/ml/shape/net_sdf.hpp`

## 说明

基于神经网络的有符号距离函数。继承自 [`NetField`](net-field.md)。

## 构造函数

### `NetSDF()`

创建一个 `field_type = FieldType.SDF` 的 SDF。

## 方法

### `init_from_model_files(net_sdf_file)`

从保存的模型文件初始化 SDF。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| net_sdf_file | str | SDF 模型文件的路径 |

### 继承自 NetField

- `initialize()`

## 属性

### 继承自 NetField

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `net_model` | `NeuralNet` | 读/写 | 神经网络模型 |
| `field_type` | `FieldType` | 读/写 | 场类型（始终为 `SDF`） |
| `surface_config` | `SurfaceConfig` | 读/写 | 表面提取配置 |
