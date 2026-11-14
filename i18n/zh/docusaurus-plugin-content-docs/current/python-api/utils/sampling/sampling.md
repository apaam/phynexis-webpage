---
title: "sampling"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::sampling`
> **Python**: `phynexis.utils.sampling`
> **Header**: `src/utils/sampling/*.hpp`

用于分布、空间点、朝向以及球面排布的采样工具。

大多数采样器类支持通用接口。分布采样器返回单个值；球面/空间采样器返回单个点或接受 `num_samples` 参数。

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `sample()` | `float` / `Vec3d` | 抽取一个随机样本（分布/空间/朝向） |
| `sample(N)` | `list[Vec3d]` | 一次性抽取 N 个样本（球面采样器） |
| `reset()` | — | 重置内部 RNG 状态 |
| `get_seed()` | `int` | 获取当前随机种子 |
| `set_seed(seed)` | — | 设置随机种子以保证可复现 |


## 分布采样

从概率分布生成随机标量值。

### `Uniform(min, max)`

[min, max] 区间上的均匀分布。别名：`sampling.UniformDistribution`。

**构造函数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `min` | `float` | 下界 |
| `max` | `float` | 上界 |

### `Normal(mean, std)`

正态（高斯）分布。别名：`sampling.Normal`。

**构造函数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `mean` | `float` | 均值 |
| `std` | `float` | 标准差 |

### `Exponential(lambda)`

指数分布。别名：`sampling.Exponential`。

**构造函数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `lambda` | `float` | 速率参数 |

**示例：**
```python
import phynexis

# Uniform distribution
u = phynexis.utils.sampling.UniformDistribution(0.0, 10.0)
print("uniform sample:", u.sample())
print("uniform sample:", u.sample())
u.reset()
print("after reset:", u.sample())

# Normal distribution
n = phynexis.utils.sampling.Normal(0.0, 1.0)
print("normal sample:", n.sample())

# Exponential distribution
e = phynexis.utils.sampling.Exponential(1.0)
print("exponential sample:", e.sample())
```

**输出：**
```text
uniform sample: 3.591168210525055
uniform sample: 9.928038367790007
after reset: 3.591168210525055
normal sample: -0.5704137239746693
exponential sample: 1.3265582842979053
```


## 空间采样

在形状的包围体积内生成点。所有类都以 `Shape` 作为第一个参数，并提供返回 `Vec3d` 的 `sample()`。

| 类 | 别名 | 额外构造参数 |
|-------|-------|------------------------|
| `Random(shape)` | `sampling.Random` | — |
| `Grid(shape, resolution)` | `sampling.Grid` | `resolution: Vec3i` — 网格划分数 |
| `CVT(shape)` | `sampling.CVT` | 可选 `max_iter`、`tol` |
| `Voronoi(shape, seeds)` | `sampling.Voronoi` | `seeds: list[Vec3d]` — 初始种子点 |
| `WCVT(shape, weight_func)` | `sampling.WCVT` | `weight_func` — 可调用对象（需包含 `<functional>`） |

### 附加方法

空间采样器提供：

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `get_shape()` | `Shape` | 获取绑定的形状 |
| `set_shape(shape)` | — | 设置绑定的形状 |
| `volume()` | `float` | 采样体积 |
| `is_inside(point)` | `bool` | 测试点是否在内部 |
| `get_bounding_box()` | `BoundingBox` | 包围盒 |
| `get_center()` | `Vec3d` | 形状中心 |

类型专属：

| 采样器 | 方法 | 说明 |
|---------|--------|-------------|
| `Grid` | `get_resolution()` / `set_resolution(v)` | 网格划分数 |
| `CVT` | `set_max_iter(n)` / `set_tol(t)` | 收敛控制 |
| `WCVT` | `set_weight_func(f)` / `set_max_iter(n)` / `set_tol(t)` | 权重函数与收敛 |
| `Voronoi` | `get_seeds()` / `set_seeds(s)` / `get_voronoi_diagram()` | 种子管理 |

**示例：**
```python
import phynexis

# Create a sphere shape
sphere = phynexis.utils.shape.Sphere(1.0)

# Random points inside sphere
random_sampler = phynexis.utils.sampling.Random(sphere)
print("random point:", random_sampler.sample())
print("volume:", random_sampler.volume())

# Grid sampling
grid_sampler = phynexis.utils.sampling.Grid(sphere, phynexis.utils.Vec3i(3, 3, 3))
print("grid point:", grid_sampler.sample())
```

**输出：**
```text
random point: Vec3d(0.0801163, 0.315637, 0.00687753)
volume: 4.1887902047863905
grid point: Vec3d(0, 0, 0.471405)
```


## 朝向采样

生成随机三维朝向（以 `Vec4d` 表示的旋转四元数）。

| 类 | 构造参数 | 别名 |
|-------|----------------------|-------|
| `Uniform()` | — | `sampling.orientation.Uniform` |
| `ConeDir(target_dir, body_axis, max_angle, roll_mode, ...)` | `target_dir: Vec3d`、`body_axis: Vec3d`、`max_angle: float`、`roll_mode: RollMode` | — |
| `ConeRef(reference_quat, max_angle)` | `reference_quat: Vec4d`、`max_angle: float` | — |

**示例：**
```python
import phynexis

# Uniform orientations
o = phynexis.utils.sampling.orientation.Uniform()
print("orientation quat:", o.sample())
```

**输出：**
```text
orientation quat: Vec4d(0.556432, -0.514359, -0.475483, 0.449191)
```


## 球面采样

在球面上生成均匀分布的点。

| 类 | 别名 | 额外参数 |
|-------|-------|-------------|
| `Uniform()` | `sampling.spherical.Uniform` | — |
| `CVT()` | `sampling.spherical.CVT` | 可选 `max_iters`、`tol` |
| `WCVT(weight_func)` | — | `weight_func: callable`（需包含 `<functional>`） |
| `GoldenSpiral()` | `sampling.spherical.GoldenSpiral` | — |

**示例：**
```python
import phynexis

# Uniform spherical sampling (returns list of Vec3d)
su = phynexis.utils.sampling.spherical.Uniform()
pts = su.sample(3)
print("uniform points:", len(pts), "first:", pts[0])

# Golden spiral distribution
gs = phynexis.utils.sampling.spherical.GoldenSpiral()
pts2 = gs.sample(5)
print("golden spiral points:", len(pts2), "first:", pts2[0])
```

**输出：**
```text
uniform points: 3 first: Vec3d(0.4735, 0.86313, -0.175515)
golden spiral points: 5 first: Vec3d(0.530863, 0, 0.847458)
```


## 工厂

基于字符串的采样器工厂，按类型名创建采样器实例。

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `create_uniform_distribution(min, max)` | `UniformDistribution` | 均匀分布采样器 |
| `create_normal_distribution(mean, std)` | `Normal` | 正态分布采样器 |
| `create_exponential_distribution(lambda)` | `Exponential` | 指数分布采样器 |
| `create_random_spatial_sampler(shape)` | `Random` | 随机空间采样器 |
| `create_grid_spatial_sampler(shape, resolution)` | `Grid` | 网格空间采样器 |
| `create_spatial_sampler_cvt(shape)` | `CVT` | CVT 空间采样器 |
| `create_spatial_sampler_voronoi(shape, seeds)` | `Voronoi` | Voronoi 空间采样器 |
| `create_spatial_sampler_wcvt(shape, weight_func)` | `WCVT` | WCVT 空间采样器 |
| `create_orientation_sampler_uniform()` | — | 均匀朝向采样器 |
| `create_orientation_sampler_cone_dir(...)` | — | cone-dir 朝向采样器 |
| `create_orientation_sampler_cone_ref(ref_quat, max_angle)` | — | cone-ref 朝向采样器 |
| `create_spherical_sampler_uniform()` | — | 均匀球面采样器 |
| `create_spherical_sampler_golden_spiral()` | — | 黄金螺旋球面采样器 |
| `create_spherical_sampler_cvt()` | — | CVT 球面采样器 |
| `create_spherical_sampler_voronoi()` | — | Voronoi 球面采样器 |
| `create_spherical_sampler_wcvt(weight_func)` | — | WCVT 球面采样器 |

### 策略解析器

工厂还提供基于字符串的策略解析器：

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `parse_distribution_strategy(str)` | `DistributionStrategy` | 解析策略名：`"uniform"`、`"normal"`、`"exponential"` |
| `parse_spatial_strategy(str)` | `SpatialStrategy` | 解析空间策略：`"random"`、`"grid"`、`"voronoi"`、`"cvt"`、`"wcvt"` |
| `parse_spherical_strategy(str)` | `SphericalStrategy` | 解析球面策略：`"uniform"`、`"golden_spiral"`、`"voronoi"`、`"cvt"`、`"wcvt"` |
| `parse_orientation_strategy(str)` | `OrientationStrategy` | 解析朝向策略：`"uniform"`、`"cone_ref"`、`"cone_dir"` |

### SamplerType 枚举

| 取值 | 说明 |
|-------|-------------|
| `DISTRIBUTION` | 概率分布采样器 |
| `SPATIAL` | 空间点采样器 |
| `SPHERICAL` | 球面采样器 |
| `ORIENTATION` | 朝向（四元数）采样器 |

## 未暴露的 C++ API

- `DistributionStrategy` / `SpatialStrategy` / `OrientationStrategy` / `SphericalStrategy` — 内部策略基类
