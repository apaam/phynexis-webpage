---
title: "math"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::math`
> **Python**: `phynexis.utils.math`
> **Header**: `src/utils/math/math.hpp`

数学常量、向量运算与四元数工具。


## 常量

| 名称 | 取值 | 说明 |
|------|-------|-------------|
| `PI` | 3.14159... | 圆周率常量 |
| `EPSILON` | 2.22e-16 | 双精度浮点的机器 epsilon |
| `TOL` | 1e-6 | 默认数值容差 |
| `HUGE_VALUE` | 1e20 | 大哨兵值 |
| `SQRT_2` | 1.41421... | 2 的平方根 |
| `SQRT_3` | 1.73205... | 3 的平方根 |


## 向量运算

### `dot(a, b)`

计算两个向量的点积。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `a` | `Vec3d` | 第一个向量 |
| `b` | `Vec3d` | 第二个向量 |

**返回：** `float`

### `cross(a, b)`

计算两个向量的叉积。

**返回：** `Vec3d`

### `norm_l2(v)`

计算向量的 L2 范数（模长）。

**返回：** `float`

### `normalize(v)`

就地归一化向量。

### `to_int64(val)`

将 32 位整数转换为 64 位整数。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `val` | `int` | 32 位整数值 |

**返回：** `int` — 64 位整数


## 四元数

模块 `phynexis.utils.math.quaternion` 提供四元数运算。

### `from_rodrigues(angle, axis)`

由轴角（Rodrigues）表示创建四元数。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `angle` | `float` | 旋转角，单位为弧度 |
| `axis` | `Vec3d` | 旋转轴 |

**返回：** `Vec4d`

### `to_rodrigues(q)` / `to_matrix(q)` / `from_matrix(m)`

在四元数与 Rodrigues 表示、旋转矩阵之间相互转换。

### `multiply(a, b)` / `conjugate(q)` / `normalize(q)` / `add(a, b)`

四元数算术运算。


## 示例

```python
import phynexis

# Constants
print("PI:", phynexis.utils.math.PI)
print("EPSILON:", phynexis.utils.math.EPSILON)

# Vector ops
a = phynexis.utils.Vec3d(1.0, 0.0, 0.0)
b = phynexis.utils.Vec3d(0.0, 1.0, 0.0)
print("dot:", phynexis.utils.math.dot(a, b))
print("cross:", phynexis.utils.math.cross(a, b))
print("norm:", phynexis.utils.math.norm_l2(a))

# Quaternion
q = phynexis.utils.math.quaternion.from_rodrigues(
    phynexis.utils.math.PI / 2,
    phynexis.utils.Vec3d(0.0, 0.0, 1.0)
)
print("quaternion:", q)
```

**输出：**
```text
PI: 3.141592653589793
EPSILON: 2.220446049250313e-16
dot: 0.0
cross: Vec3d(0, 0, 1)
norm: 1.0
quaternion: Vec4d(0, 0, 0.707107, 0.707107)
```


## 球谐函数

由 `SphericalHarmonics` 形状内部使用的球谐函数求值函数。

### `legendre_p(n, m, x)`

连带勒让德多项式 P(n, m, x)。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `n` | `int` | 阶数（degree） |
| `m` | `int` | 次数（order） |
| `x` | `float` | 输入值 |

**返回：** `float`

### `normalization_factor(n, m)`

计算球谐函数归一化因子。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `n` | `int` | 阶数（degree） |
| `m` | `int` | 次数（order） |

**返回：** `float`

### `calculate_ynm_fast(theta, phi, deg)`

在给定角度处求值球谐函数，最高至指定阶数。接受标量或数组输入。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `theta` | `float` or `list[float]` | 极角 |
| `phi` | `float` or `list[float]` | 方位角 |
| `deg` | `int` | 最大阶数 |

**返回：** `list[float]` — Ynm 系数

**示例：**
```python
import phynexis

# Associated Legendre polynomial
p = phynexis.utils.math.legendre_p(2, 1, 0.5)
print("legendre P(2,1,0.5):", p)

# Normalization factor
nf = phynexis.utils.math.normalization_factor(2, 1)
print("normalization factor:", nf)
```

**输出：**
```text
legendre P(2,1,0.5): -1.299038105676658
normalization factor: 2.958039891549808
```

## 未暴露的 C++ API

- `flat_array3d` 工具（内部三维数组布局，未通过 pybind 暴露）
