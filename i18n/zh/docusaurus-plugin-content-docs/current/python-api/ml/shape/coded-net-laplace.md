---
title: "CodedNetLaplace"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::ml::shape::CodedNetLaplace`  
> **Python**: `phynexis.ml.shape.CodedNetLaplace`  
> **Header**: `src/ml/shape/coded_net_laplace.hpp`

## 说明

带隐码调制的 Laplace 场。在 [`NetLaplace`](net-laplace.md) 的基础上扩展出一个隐码，用于调制神经网络输出。

## 构造函数

### `CodedNetLaplace()`

创建一个空的带隐码 Laplace 场。

## 方法

### `init_from_model_files(net_laplace_file, latent_code_file, id)`

从模型文件与隐码文件初始化。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| net_laplace_file | str | Laplace 模型文件的路径 |
| latent_code_file | str | 隐码文件的路径 |
| id | int | 对象 ID |

### `initialize()`

从内存初始化。

### `signed_distance(pos)`

计算某位置处的有符号距离（场值）。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| pos | Vec3d | 位置 |

**返回：** `float` — 场值

### `print_info()`

打印带隐码 Laplace 场的基本信息。

### 继承自 NetLaplace

- `laplacian(pos)`, `laplacians(points)`
- `verify_surface_bc(surface_points)`, `verify_interior_bc(interior_points)`, `verify_boundary_bc(boundary_points, boundary_value=-1.0)`, `verify_pde_constraint(domain_points)`
- `extract_isosurface(bounds_min, bounds_max, iso_value=NaN)`
- `fit_from_surface_points(surface_points, layers)`
- `get_stl_model(num_nodes=200)`
- `surface_projection(pos)`
- `sample_surface_points()`
- `compute_bounds_from_points(points)`

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `latent_code` | `list[float]` | 读/写 | 隐码向量 |
| `laplace_config` | `LaplaceConfig` | 读/写 | Laplace 专用配置 |

### 继承自 NetField

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `net_model` | `NeuralNet` | 读/写 | 神经网络模型 |
| `field_type` | `FieldType` | 读/写 | 场类型 |
| `surface_config` | `SurfaceConfig` | 读/写 | 表面提取配置 |
