---
title: "PeriDigmMaterial"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::PeriDigmMaterial`  
> **Python**: `phynexis.peridigm.PeriDigmMaterial`  
> **Header**: `src/peridigm/peridigm_material.hpp`

## 描述

近场动力学仿真的材料模型。目前支持线弹性材料。

## 构造函数

### `PeriDigmMaterial()`

创建一个使用默认弹性属性的材料。

**示例：**
```python
import phynexis
mat = phynexis.peridigm.PeriDigmMaterial()
print(mat.type)
```

**输出：**
```text
Type.Elastic
```

## 方法

### `write_input_file(os)`

以 Peridigm 输入格式将材料定义写入流。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| os | file-like | 输出流 |

## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `type` | `PeriDigmMaterial.Type` | 读/写 | 材料类型 |
| `density` | `float` | 读/写 | 质量密度 |
| `youngs_modulus` | `float` | 读/写 | 杨氏模量 |
| `poissons_ratio` | `float` | 读/写 | 泊松比 |

## 枚举

### `Type`

| 取值 | 说明 |
|-------|-------------|
| `Elastic` | 线弹性材料 |
