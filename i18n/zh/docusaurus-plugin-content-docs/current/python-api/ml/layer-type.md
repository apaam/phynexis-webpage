---
title: "LayerType"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::ml::LayerType`  
> **Python**: `phynexis.ml.LayerType`  
> **Header**: `src/ml/neural_net.hpp`

## 说明

供 `NeuralNet.add_layer()` 使用的层类型枚举。

## 取值

| 取值 | 说明 |
|-------|-------------|
| `Identity` | 恒等层（无操作） |
| `Linear` | 全连接线性层 |
| `ReLU` | ReLU 激活 |
| `LeakyReLU` | Leaky ReLU 激活 |
| `ELU` | 指数线性单元 |
| `Tanh` | 双曲正切激活 |
| `Softmax` | Softmax 激活 |
| `LogSoftMax` | 对数 softmax 激活 |

## 示例

```python
import phynexis

net = phynexis.ml.NeuralNet()
net.add_layer(phynexis.ml.LayerType.Linear, 64)
net.add_layer(phynexis.ml.LayerType.ReLU)
net.add_layer(phynexis.ml.LayerType.Linear, 1)
```
