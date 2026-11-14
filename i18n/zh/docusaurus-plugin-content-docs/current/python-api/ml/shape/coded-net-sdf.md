---
title: "CodedNetSDF"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::ml::shape::CodedNetSDF`  
> **Python**: `phynexis.ml.shape.CodedNetSDF`  
> **Header**: `src/ml/shape/coded_net_sdf.hpp`

## 说明

带隐码调制的有符号距离函数。在 [`NetSDF`](net-sdf.md) 的基础上扩展出一个隐码，用于调制神经网络输出。

## 构造函数

### `CodedNetSDF()`

创建一个空的带隐码 SDF。

## 方法

### `init_from_model_files(net_sdf_file, latent_code_file, id)`

从模型文件与隐码文件初始化。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| net_sdf_file | str | SDF 模型文件的路径 |
| latent_code_file | str | 隐码文件的路径 |
| id | int | 对象 ID |

### `initialize()`

从内存初始化。

### `signed_distance(pos)`

计算某位置处的有符号距离。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| pos | Vec3d | 位置 |

**返回：** `float` — 有符号距离

### `print_info()`

打印带隐码 SDF 的基本信息。

### 继承自 NetSDF / NetField

- `init_from_model_files(model_file)`
- `initialize()`

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `latent_code` | `list[float]` | 读/写 | 隐码向量 |

### 继承自 NetField

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `net_model` | `NeuralNet` | 读/写 | 神经网络模型 |
| `field_type` | `FieldType` | 读/写 | 场类型 |
| `surface_config` | `SurfaceConfig` | 读/写 | 表面提取配置 |
