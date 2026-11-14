---
title: "LaplaceConfig"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::ml::shape::NetLaplace::LaplaceConfig`  
> **Python**: `phynexis.ml.shape.LaplaceConfig`  
> **Header**: `src/ml/shape/net_laplace.hpp`

## 说明

用于 Laplace 场训练与表面提取的配置结构体。继承 `NetField.SurfaceConfig` 的全部字段。

## 构造函数

### `LaplaceConfig()`

创建使用默认值的配置。

## 属性

### 继承自 SurfaceConfig

| 属性 | 类型 | 默认值 | 说明 |
|----------|------|---------|-------------|
| `extraction_method` | `ExtractionMethod` | `SphericalProjection` | 表面提取方法 |
| `projection_tolerance` | `float` | `1e-5` | 表面投影容差 |
| `projection_max_iterations` | `int` | `100` | 最大投影迭代次数 |
| `alpha` | `float` | `0.0` | Alpha shape 参数 |
| `use_alpha_shape` | `bool` | `False` | 使用 alpha shape |
| `grid_resolution` | `int` | `64` | marching cubes 的网格分辨率 |
| `iso_value` | `float` | `0.0` | 等值面数值 |

### Laplace 专用

| 属性 | 类型 | 默认值 | 说明 |
|----------|------|---------|-------------|
| `expansion_factor` | `float` | `1.5` | 边界的 AABB 扩展因子 |
| `num_domain_points` | `int` | `5000` | PDE 训练使用的域点数 |
| `num_interior_points` | `int` | `100` | 内部点数（已废弃） |
| `num_boundary_points` | `int` | `200` | 边界条件训练使用的边界点数 |
| `interior_weight_scale` | `float` | `50.0` | 内部点损失的权重缩放 |
| `use_siren` | `bool` | `True` | 使用 SIREN 激活 |
| `omega_0` | `float` | `30.0` | SIREN 频率参数 |
| `epochs` | `int` | `2000` | 训练轮数 |
| `lr` | `float` | `0.001` | 学习率 |
| `lambda_pde` | `float` | `1.0` | PDE 损失权重 |
| `lambda_bc` | `float` | `10.0` | 边界条件损失权重 |
