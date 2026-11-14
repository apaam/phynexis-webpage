---
title: "NetField"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::ml::shape::NetField`  
> **Python**: `phynexis.ml.shape.NetField`  
> **Header**: `src/ml/shape/net_field.hpp`

## 说明

神经网络场表示的基类。持有神经网络模型、场类型与表面提取配置。

## 构造函数

### `NetField()`

默认构造函数，使用 `FieldType.SDF`。

### `NetField(type)`

创建指定类型的场。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| type | FieldType | 场类型（`SDF` 或 `Laplace`） |

## 方法

### `init_from_model_files(model_file)`

从保存的模型文件初始化场。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| model_file | str | 模型文件的路径 |

### `initialize()`

从内存初始化场。

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `net_model` | `NeuralNet` | 读/写 | 神经网络模型 |
| `field_type` | `FieldType` | 读/写 | 场类型 |
| `surface_config` | `SurfaceConfig` | 读/写 | 表面提取配置 |

## 嵌套类型

### `SurfaceConfig`

表面提取的配置。

| 属性 | 类型 | 默认值 | 说明 |
|----------|------|---------|-------------|
| `extraction_method` | `ExtractionMethod` | `SphericalProjection` | 提取表面的方法 |
| `projection_tolerance` | `float` | `1e-5` | 投影收敛容差 |
| `projection_max_iterations` | `int` | `100` | 最大投影迭代次数 |
| `alpha` | `float` | `0.0` | Alpha shape 参数 |
| `use_alpha_shape` | `bool` | `False` | 用 alpha shape 进行提取 |
| `grid_resolution` | `int` | `64` | marching cubes 的网格分辨率 |
| `iso_value` | `float` | `0.0` | 等值面数值 |

### `SurfaceConfig.ExtractionMethod`

| 取值 | 说明 |
|-------|-------------|
| `SphericalProjection` | 球面投影方法 |
| `MarchingCubes` | marching cubes 方法 |
