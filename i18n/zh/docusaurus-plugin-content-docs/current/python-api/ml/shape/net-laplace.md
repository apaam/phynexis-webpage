---
title: "NetLaplace"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::ml::shape::NetLaplace`  
> **Python**: `phynexis.ml.shape.NetLaplace`  
> **Header**: `src/ml/shape/net_laplace.hpp`

## 说明

基于神经网络的 Laplace 场。支持 PDE 验证、通过 marching cubes 或球面投影进行表面提取，以及从表面点云拟合。继承自 [`NetField`](net-field.md)。

## 构造函数

### `NetLaplace()`

创建一个 `field_type = FieldType.Laplace` 的 Laplace 场。

## 方法

### `init_from_model_files(net_laplace_file)`

从保存的 Laplace 模型文件初始化。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| net_laplace_file | str | 模型文件的路径 |

### `laplacian(pos)`

计算单个位置处的 Laplace 算子（$\\nabla^2 f$）。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| pos | Vec3d | 位置 |

**返回：** `float` — Laplace 值

### `laplacians(points)`

计算多个点的 Laplace 值。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| points | list[Vec3d] | 位置 |

**返回：** `list[float]` — Laplace 值

### `verify_surface_bc(surface_points)`

验证表面边界条件（$f=0$）。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| surface_points | list[Vec3d] | 表面点 |

**返回：** `float` — 均方误差

### `verify_interior_bc(interior_points)`

验证内部边界条件（$f=1$）。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| interior_points | list[Vec3d] | 内部点 |

**返回：** `float` — 均方误差

### `verify_boundary_bc(boundary_points, boundary_value=-1.0)`

使用自定义值验证边界条件。

**参数：**
| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| boundary_points | list[Vec3d] | — | 边界点 |
| boundary_value | float | `-1.0` | 目标场值 |

**返回：** `float` — 均方误差

### `verify_pde_constraint(domain_points)`

验证 PDE 约束（$\\nabla^2 f = 0$）。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| domain_points | list[Vec3d] | 域点 |

**返回：** `float` — 均方误差

### `extract_isosurface(bounds_min, bounds_max, iso_value=NaN)`

使用 marching cubes 提取等值面。

**参数：**
| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| bounds_min | Vec3d | — | 最小边界 |
| bounds_max | Vec3d | — | 最大边界 |
| iso_value | float | `NaN` | 等值面数值（默认：`laplace_config.iso_value`） |

**返回：** `STLModel`

### `fit_from_surface_points(surface_points, layers)`

使用 PINN 训练从表面点云拟合 Laplace 场模型。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| surface_points | list[Vec3d] | 表面点 |
| layers | list[int] | 网络各层尺寸（例如 `[3, 64, 64, 64, 1]`） |

### `get_stl_model(num_nodes=200)`

从 Laplace 场生成 STL 模型。

**参数：**
| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| num_nodes | int | `200` | 目标表面节点数 |

**返回：** `STLModel`

### `surface_projection(pos)`

使用牛顿法将点投影到表面。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| pos | Vec3d | 待投影的位置 |

**返回：** `Vec3d` — 投影后的表面点

### `sample_surface_points()`

采样表面点。

### `compute_bounds_from_points(points)`

计算带扩展的轴对齐包围盒。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| points | list[Vec3d] | 点云 |

**返回：** `(Vec3d, Vec3d)` — (bounds_min, bounds_max)

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `laplace_config` | `LaplaceConfig` | 读/写 | Laplace 专用配置 |

### 继承自 NetField

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `net_model` | `NeuralNet` | 读/写 | 神经网络模型 |
| `field_type` | `FieldType` | 读/写 | 场类型（始终为 `Laplace`） |
| `surface_config` | `SurfaceConfig` | 读/写 | 表面提取配置 |
