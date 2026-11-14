---
title: "PeriDigmStrength"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::PeriDigmStrength`  
> **Python**: `phynexis.peridigm.PeriDigmStrength`  
> **Header**: `src/peridigm/peridigm_strength.hpp`

## 描述

用于准脆性材料的 Weibull 分布强度模型。针对给定颗粒尺寸计算临界能量释放率，并按 Weibull 分布引入随机强度变化。

## 构造函数

### `PeriDigmStrength()`

默认构造函数，其参考值按典型类岩石材料标定。

**示例：**
```python
import phynexis
strength = phynexis.peridigm.PeriDigmStrength()
print(strength.weibull_modulus)
```

**输出：**
```text
3.1
```

## 方法

### `get_energy_release_rate(size)`

使用 Weibull 分布为给定颗粒尺寸计算随机能量释放率。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| size | float | 颗粒尺寸 |

**返回：** `float` — 能量释放率

**示例：**
```python
strength = phynexis.peridigm.PeriDigmStrength()
rate = strength.get_energy_release_rate(1.0e-3)
print(f"rate = {rate:.2f}")
```

### `get_energy_release_rate(size, percentile)`

计算特定 Weibull 百分位处的能量释放率（确定性）。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| size | float | 颗粒尺寸 |
| percentile | float | Weibull 百分位（0–1） |

**返回：** `float` — 给定百分位处的能量释放率

**示例：**
```python
strength = phynexis.peridigm.PeriDigmStrength()
# Median strength
rate_50 = strength.get_energy_release_rate(1.0e-3, 0.5)
print(f"median rate = {rate_50:.2f}")
```

## 属性

| 属性 | 类型 | 默认值 | 访问 | 说明 |
|----------|------|---------|--------|-------------|
| `ref_size` | `float` | `1.5e-3` | 读/写 | 参考颗粒尺寸 |
| `ref_energy_release_rate` | `float` | `60.0` | 读/写 | 参考能量释放率 |
| `weibull_modulus` | `float` | `3.1` | 读/写 | Weibull 模量 |
| `weibull_coef_a` | `float` | `-0.76` | 读/写 | Weibull 系数 a |
| `weibull_coef_b` | `float` | `1.13` | 读/写 | Weibull 系数 b |
| `min_breakable_size` | `float` | `0.02` | 读/写 | 最小可破碎尺寸分数 |
