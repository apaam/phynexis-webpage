---
title: "浮点异常捕获"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::fpe`
> **Python**: `phynexis.utils`
> **Header**: `src/utils/fpe_trap.hpp`

用于调试数值问题的浮点异常（FPE）捕获工具。启用后，程序会捕获浮点异常（除零、非法
运算、溢出）并打印带有源码位置的调用栈回溯。

所有函数均以 `fpe_` 为前缀，以避免命名冲突。


## 函数

### `fpe_enable_traps()`

为以下情况启用硬件浮点异常捕获：
- 除零
- 非法运算（例如 `sqrt(-1)`）
- 溢出

**注意：** 在 macOS 上，硬件捕获可能不可用；信号处理器仍然有效。

### `fpe_enable_traps_for_thread()`

为当前线程启用 FPE 捕获。在多线程程序（例如 OpenMP）中，
每个工作线程都应在创建后调用此函数。

### `fpe_hardware_traps_available()`

检查此平台是否支持硬件 FPE 捕获。

**返回：** `bool`

### `fpe_init(enable)`

初始化 FPE 捕获机制：安装 SIGFPE 处理器并可选择
启用硬件捕获。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `enable` | `bool` | 若为 True，则安装处理器并启用捕获 |

### `fpe_init_from_env()`

从 `PHYNEXIS_SIGFPE` 环境变量初始化 FPE 捕获。
FPE 捕获默认启用；设置 `PHYNEXIS_SIGFPE=0` 可禁用。
类似 OpenFOAM 的 `FOAM_SIGFPE`，但默认值相反。

**返回：** `bool` — 若已启用捕获则返回 True

### `fpe_install_sigfpe_handler()`

安装 SIGFPE 信号处理器，在出现浮点异常时
打印调用栈回溯。

### `fpe_print_backtrace()`

打印调用栈回溯到 stderr，用于调试。


## 示例

```python
import phynexis

# Initialize FPE traps from environment
enabled = phynexis.utils.fpe_init_from_env()
print("FPE traps enabled:", enabled)
print("Hardware traps available:", phynexis.utils.fpe_hardware_traps_available())

# Install handler and enable traps
phynexis.utils.fpe_install_sigfpe_handler()
phynexis.utils.fpe_enable_traps()
print("FPE protection active")
```

**输出：**
```text
FPE traps enabled: True
Hardware traps available: True
FPE protection active
```


## 未暴露的 C++ API

- `sigfpe_handler(sig, info, ucontext)` — 原始信号处理器（接收 C 信号类型，无法绑定到 Python）
