---
title: "PeriDigmSettings"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::peridigm::PeriDigmSettings`  
> **Python**: `phynexis.peridigm.PeriDigmSettings`  
> **Header**: `src/peridigm/peridigm_settings.hpp`

## 描述

一次近场动力学运行的仿真设置。控制时间步计算、视界尺寸、输出频率和结果目录路径。设置由 `write_input_file()` 写入 Peridigm 输入文件。

## 构造函数

### `PeriDigmSettings()`

使用合理的默认值创建设置。

**示例：**
```python
import phynexis
settings = phynexis.peridigm.PeriDigmSettings()
print(settings.horizon_factor, settings.use_auto_timestep)
```

**输出：**
```text
3.01 True
```

## 方法

### `write_input_file(os)`

以兼容 Peridigm 的格式，将完整的求解器、compute class 和输出段落写入流。

**参数：**
| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| os | file-like | 输出流 |

## 属性

| 属性 | 类型 | 默认值 | 访问 | 说明 |
|----------|------|---------|--------|-------------|
| `result_dir` | `str` | `"tmp/out/peridigm/"` | 读/写 | 输出目录 |
| `peridigm_exe` | `str` | `"Peridigm"` | 读/写 | 可执行文件名 |
| `horizon_factor` | `float` | `3.01` | 读/写 | 视界 = node_size × 系数 |
| `use_auto_timestep` | `bool` | `True` | 读/写 | 使用自动时间步 |
| `timestep` | `float` | `1.0e-6` | 读/写 | 固定时间步（关闭自动时间步时） |
| `timestep_factor` | `float` | `0.95` | 读/写 | 自动时间步的安全系数 |
| `mech_time` | `float` | `0.0` | 读/写 | 仿真力学时间 |
| `loading_radius_factor` | `float` | `1.5` | 读/写 | 接触加载半径倍数 |
| `constrain_radius_factor` | `float` | `1.5` | 读/写 | 接触约束半径倍数 |
| `output_freqency` | `int` | `10` | 读/写 | 输出写入频率 |
