---
title: "shape"
displayed_sidebar: pythonApiSidebar
---

# phynexis.ml.shape

基于神经网络场的机器学习形状表示。提供有符号距离函数（SDF）与 Laplace 场，用于几何表示、表面提取与点云拟合。

## 类

| 类 | 说明 |
|-------|-------------|
| [NetField](net-field.md) | 神经网络场表示的基类 |
| [NetSDF](net-sdf.md) | 基于神经网络的有符号距离函数 |
| [NetLaplace](net-laplace.md) | 基于神经网络且支持 PDE 验证的 Laplace 场 |
| [CodedNetSDF](coded-net-sdf.md) | 带隐码调制的 SDF |
| [CodedNetLaplace](coded-net-laplace.md) | 带隐码调制的 Laplace 场 |
| [LaplaceConfig](laplace-config.md) | 训练与提取配置 |
| [FieldType](field-type.md) | 场类型枚举（SDF / Laplace） |

## C++ 命名空间

`phynexis::ml::shape`
