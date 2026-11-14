---
title: "TrainingConfig"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::ml::TrainingConfig`  
> **Python**: `phynexis.ml.TrainingConfig`  
> **Header**: `src/ml/neural_net.hpp`

## 说明

将所有训练超参数归入单个结构体，便于传给 `NeuralNet.train(data_x, data_y, config)`。

## 构造函数

### `TrainingConfig()`

创建使用默认值的配置。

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
