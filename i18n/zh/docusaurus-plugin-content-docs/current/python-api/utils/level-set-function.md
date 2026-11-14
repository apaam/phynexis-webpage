---
title: "LevelSetField"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::LevelSetField`
> **Python**: `phynexis.utils.LevelSetField`
> **Header**: `src/utils/level_set_field.hpp`

在规则三维网格上表示水平集函数 $\phi$。用于隐式曲面表示、界面追踪以及形状运算。


## 构造函数

### `LevelSetField()`

使用默认网格参数创建水平集场：
- 角点：`(-0.5, -0.5, -0.5)`
- 间距：`0.05`
- 尺寸：`(21, 21, 21)`


## 方法

### `get_corner()`

返回网格角点位置。

**返回：**`Vec3d`

### `get_spacing()`

返回网格间距。

**返回：**`float`

### `get_dimensions()`

返回网格尺寸。

**返回：**`Vec3i`

### `set_corner(corner)`

设置网格角点。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `corner` | `Vec3d` | 网格的下角点 |

### `set_spacing(sp)`

设置网格间距。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `sp` | `float` | 单元间距 |

### `set_dimension(dim)`

设置网格尺寸。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `dim` | `Vec3i` | 每个维度上的单元数 |

### `get_phi(id)` / `set_phi(id, value)` / `phi(i, j, k)`

访问网格单元处的水平集取值。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | `Vec3i` | 网格单元索引 |
| `i, j, k` | `int` | 各维索引 |
| `value` | `float` | 新的 phi 值 |

### `init_from_sdf_calculator(sdf)`

通过对 `SDFCalculator` 采样来初始化 phi 值。

### `signed_distance(pos)`

对空间中的任意点插值有符号距离。

### `gradient_interpolate(pos)`

在某点处插值梯度。

### `gradient_minus(id)` / `gradient_plus(id)`

使用后向/前向差分计算网格点处的梯度。

### `reinitialization()` / `reinitialization(iterations, dt)`

重新初始化水平集函数，以维持有符号距离性质。

### `is_initialized()`

检查 phi_table 是否已分配。

**返回：**`bool`

### `index_3d(i, j, k)`

计算三维网格坐标对应的扁平数组索引。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `i` | `int` | 第一维索引 |
| `j` | `int` | 第二维索引 |
| `k` | `int` | 第三维索引 |

**返回：** `int` — 扁平数组索引

### `get_phi_table()`

返回内部 phi 表的引用（扁平的 `VecX<double>` 数组）。

**返回：** `list[float]` — 内部 phi 值


## 示例

```python
import phynexis

# Create and configure grid
lsf = phynexis.utils.LevelSetField()
lsf.set_corner(phynexis.utils.Vec3d(0.0, 0.0, 0.0))
lsf.set_spacing(0.1)
lsf.set_dimension(phynexis.utils.Vec3i(11, 11, 11))

print("corner:", lsf.get_corner())
print("spacing:", lsf.get_spacing())
print("dimensions:", lsf.get_dimensions())

# Set phi values
lsf.set_phi(phynexis.utils.Vec3i(5, 5, 5), 1.0)
print("phi at center:", lsf.phi(5, 5, 5))

# Query signed distance
pos = phynexis.utils.Vec3d(0.5, 0.5, 0.5)
print("sd at", pos, ":", lsf.signed_distance(pos))
```

**输出：**
```text
corner: Vec3d(0, 0, 0)
spacing: 0.1
dimensions: Vec3i(11, 11, 11)
phi at center: 1.0
sd at Vec3d(0.5, 0.5, 0.5) : -0.5
```


## 未暴露的 C++ API

- `get_phi_array()` — 返回 `FlatArray3D<double>`（模板类型，无法直接暴露）
