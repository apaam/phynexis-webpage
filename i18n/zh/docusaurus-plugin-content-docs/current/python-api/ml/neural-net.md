---
title: "NeuralNet"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::ml::NeuralNet`  
> **Python**: `phynexis.ml.NeuralNet`  
> **Header**: `src/ml/neural_net.hpp`

## 说明

统一的神经网络类，通过 PyTorch 后端支持分类、回归与梯度计算。

## 构造函数

### `NeuralNet()`

创建一个空的神经网络。

**示例：**
```python
import phynexis
net = phynexis.ml.NeuralNet()
print(net)
```

## 方法

### `add_layer(layer_type, out_features)`

添加一个具有指定输出特征数的线性层。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| layer_type | LayerType | 层类型（必须为 `LayerType.Linear`） |
| out_features | int | 输出特征数 |

### `add_layer(layer_type)`

添加一个激活层。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| layer_type | LayerType | 激活类型（ReLU、Tanh、ELU 等） |

### `train(data_x, data_y)`

在给定数据上训练网络。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| data_x | ndarray | 输入数据（特征 × 样本） |
| data_y | ndarray | 目标数据（输出 × 样本） |

### `train(data_x, data_y, config)`

使用自定义 `TrainingConfig` 进行训练。

### `train_with_loss(loss_fn, data_dict)`

使用自定义损失函数进行训练（例如用于 PINN）。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| loss_fn | callable | 损失函数：`loss_fn(model, data_dict) -> loss_tensor` |
| data_dict | dict | 将字符串键映射到数据数组的字典 |

### `predict(data_x)`

执行回归预测。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| data_x | ndarray | 输入数据 |

**返回：** `ndarray` — 预测输出

### `classify(data_x)`

执行分类并返回类别标签。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| data_x | ndarray | 输入数据 |

**返回：** `ndarray` — 类别标签

### `regress(data_x)`

`predict()` 的别名。

### `gradient(data_x)`

计算关于输入的梯度。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| data_x | ndarray | 输入数据 |

**返回：** `ndarray` — 梯度矩阵

### `laplacian(data_x)`

计算关于输入的 Laplace 算子（二阶导数）。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| data_x | ndarray | 输入数据 |

**返回：** `ndarray` — Laplace 值

### `save(filename, label="model")`

将模型保存到文件。

### `load(filename, label="model")`

从文件加载模型。

### `load_from_pytorch_model(pytorch_model)`

从 PyTorch `nn.Module` 对象加载权重。

### `print_info()`

打印基本模型信息。

### `print_detailed()`

打印详细的模型信息，包括各层细节。

### `reset_model()`

重置模型。

## 属性

| 属性 | 类型 | 默认值 | 访问 | 说明 |
|----------|------|---------|--------|-------------|
| `step_size` | `float` | `0.01` | 读/写 | 学习率 |
| `batch_size` | `int` | `32` | 读/写 | 批大小 |
| `decay_rate_moment` | `float` | `0.9` | 读/写 | 动量衰减率 |
| `decay_rate_norm` | `float` | `0.9` | 读/写 | 范数衰减率 |
| `gradient_init_param` | `float` | `1e-8` | 读/写 | 梯度初始化参数 |
| `epochs` | `int` | `100` | 读/写 | 训练轮数 |
| `stop_tol` | `float` | `1e-8` | 读/写 | 停止容差 |
| `enable_logging` | `bool` | `True` | 读/写 | 启用训练日志输出 |
