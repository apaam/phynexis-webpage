---
title: "ml"
displayed_sidebar: pythonApiSidebar
---

# phynexis.ml

机器学习模块。提供神经网络训练与推理（通过 PyTorch 后端），以及基于有符号距离函数（SDF）和 Laplace 场的机器学习形状表示。

## 导入

```python
import phynexis

# Access submodule directly
net = phynexis.ml.NeuralNet()

# Or bind locally
from phynexis import ml
net = ml.NeuralNet()
```

## 模块总览

| 类 | 说明 |
|-------|-------------|
| [NeuralNet](neural-net.md) | 支持分类、回归与梯度计算的统一神经网络 |
| [TrainingConfig](training-config.md) | 训练超参数（步长、批大小、轮数等） |
| [LayerType](layer-type.md) | 层类型枚举（Linear、ReLU、Tanh 等） |
| [PyTorchUtils](pytorch-utils.md) | PyTorch 互操作的工具函数 |
| [NetField](shape/net-field.md) | 神经网络场表示的基类 |
| [NetSDF](shape/net-sdf.md) | 基于神经网络的有符号距离函数 |
| [NetLaplace](shape/net-laplace.md) | 基于神经网络的 Laplace 场 |
| [CodedNetSDF](shape/coded-net-sdf.md) | 带隐码调制的 SDF |
| [CodedNetLaplace](shape/coded-net-laplace.md) | 带隐码调制的 Laplace 场 |
| [LaplaceConfig](shape/laplace-config.md) | Laplace 场训练与提取的配置 |
| [FieldType](shape/field-type.md) | 场类型枚举（SDF / Laplace） |

## C++ 命名空间

`phynexis::ml`

## pybind 模块

`pyml`（经 `phynexis.ml` 惰性加载）
