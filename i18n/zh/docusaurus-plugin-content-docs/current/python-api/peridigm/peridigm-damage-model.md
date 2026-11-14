---
title: "PeriDigmDamageModel"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::PeriDigmDamageModel`  
> **Python**: `phynexis.peridigm.PeriDigmDamageModel`  
> **Header**: `src/peridigm/peridigm_damage_model.hpp`

## 描述

近场动力学仿真的损伤模型。目前支持临界伸长模型。

## 构造函数

### `PeriDigmDamageModel()`

创建一个使用默认临界伸长值的损伤模型。

**示例：**
```python
import phynexis
dm = phynexis.peridigm.PeriDigmDamageModel()
print(dm.type, dm.critical_stretch)
```

**输出：**
```text
Type.Critical_Stretch 0.01
```

## 方法

### `initialize_from_energy_release_rate(youngs_modulus, poissons_ratio, horizon, energy_release_rate)`

根据能量释放率和材料属性计算临界伸长。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| youngs_modulus | float | 杨氏模量 |
| poissons_ratio | float | 泊松比 |
| horizon | float | 近场动力学视界 |
| energy_release_rate | float | 能量释放率 |

### `get_stretch_from_energy_release_rate(youngs_modulus, poissons_ratio, horizon, energy_release_rate)`

静态方法：根据能量释放率计算伸长值，且不修改对象本身。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| youngs_modulus | float | 杨氏模量 |
| poissons_ratio | float | 泊松比 |
| horizon | float | 近场动力学视界 |
| energy_release_rate | float | 能量释放率 |

**返回：** `float` — 计算得到的伸长值

**示例：**
```python
dm = phynexis.peridigm.PeriDigmDamageModel()
stretch = dm.get_stretch_from_energy_release_rate(70e9, 0.33, 0.001, 100)
print(f"stretch = {stretch:.6f}")
```

### `write_input_file(os, damage_model_id)`

将损伤模型定义写入流。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| os | file-like | 输出流 |
| damage_model_id | int | 损伤模型索引 |

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `type` | `PeriDigmDamageModel.Type` | 读/写 | 损伤模型类型 |
| `critical_stretch` | `float` | 读/写 | 临界伸长阈值 |

## 枚举

### `Type`

| 取值 | 说明 |
|-------|-------------|
| `Critical_Stretch` | 临界伸长损伤模型 |
