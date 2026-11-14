---
title: "控制台"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::console`
> **Python**: `phynexis.utils`
> **Header**: `src/utils/console.hpp`

phynexis 的控制台日志与输出控制。支持分级输出（debug/info/warning/error/fatal）、彩色终端输出、时间戳以及 MPI rank 显示。

## Level

> **C++**: `phynexis::utils::console::Level`
> **Python**: `phynexis.utils.Level`

控制输出过滤的最低日志级别的枚举。

| 取值 | 数值 | 说明 |
|-------|---------|-------------|
| `Level.DEBUG` | 0 | 调试消息 |
| `Level.INFO` | 1 | 提示消息（默认最低级别） |
| `Level.WARNING` | 2 | 警告消息 |
| `Level.ERROR` | 3 | 错误消息 |
| `Level.FATAL` | 4 | 致命错误消息 |


## MPIOutputMode

> **C++**: `phynexis::utils::console::MPIOutputMode`
> **Python**: `phynexis.utils.MPIOutputMode`

控制 MPI 输出行为的枚举。

| 取值 | 说明 |
|-------|-------------|
| `MPIOutputMode.ONLY_MASTER` | 仅 rank 0 输出（默认） |
| `MPIOutputMode.ALL_WITH_RANK` | 所有 rank 输出并带 rank 前缀 |

## Config

> **C++**: `phynexis::utils::console::Config`
> **Python**: `phynexis.utils.Config`

控制控制台输出外观与过滤的配置对象。

### 构造函数

#### `Config()`

创建使用默认设置的配置（min_level=info、启用时间戳、启用颜色）。

### 静态方法

#### `Config.debug()`

创建 `min_level=DEBUG` 的 Config，用于详细的调试输出。

#### `Config.release()`

创建 `min_level=WARNING` 的 Config，用于生产/发布输出（仅警告及以上）。

#### `Config.verbose()`

创建 `min_level=DEBUG` 且 `show_location=True` 的 Config，用于详细调试输出。

### 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `min_level` | `Level` | 读/写 | 要显示的最低日志级别 |
| `show_timestamp` | `bool` | 读/写 | 在输出中显示时间戳 |
| `show_level` | `bool` | 读/写 | 显示级别标签（INFO、WARN 等） |
| `show_location` | `bool` | 读/写 | 显示文件/行号位置 |
| `color_output` | `bool` | 读/写 | 启用 ANSI 颜色码 |
| `show_rank` | `bool` | 读/写 | 显示 MPI rank 前缀 |

### 方法

#### `set_min_level(level)`

设置最低显示级别。返回 Config 对象以支持链式调用。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `level` | `Level` | 要显示的最低级别 |

#### `set_show_timestamp(enabled)`

切换时间戳显示。返回 Config 对象以支持链式调用。

#### `set_show_level(enabled)`

切换级别标签显示。返回 Config 对象以支持链式调用。

#### `set_show_location(enabled)`

切换源码位置显示。返回 Config 对象以支持链式调用。

#### `set_color_output(enabled)`

切换彩色输出。返回 Config 对象以支持链式调用。

#### `set_show_rank(enabled)`

切换 MPI rank 前缀显示。返回 Config 对象以支持链式调用。

**示例：**
```python
import phynexis

cfg = phynexis.utils.custom()
cfg.show_timestamp = False
cfg.color_output = False

phynexis.utils.info("no timestamp, no color")

# Config factory methods
debug_cfg = phynexis.utils.Config.debug()
release_cfg = phynexis.utils.Config.release()
print("debug min_level:", debug_cfg.min_level)
print("release min_level:", release_cfg.min_level)
```

**输出：**
```text
[INFO] no timestamp, no color
debug min_level: Level.DEBUG
release min_level: Level.WARNING
```


## 日志函数

用于分级控制台输出的模块级函数。

### `debug(msg)`

打印调试级别消息。仅在 min_level ≤ 0 时可见。

### `info(msg)`

打印提示级别消息。

### `plain(msg)`

打印不带任何级别前缀或格式的纯文本消息。

### `warning(msg)`

打印警告级别消息。

### `error(msg)`

打印错误级别消息。

### `fatal(msg)`

打印致命级别消息并终止。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `msg` | `str` | 要打印的消息字符串 |

### 广播变体

每个级别都有一个 `_all` 变体，会向所有 MPI rank 广播：

- `debug_all(msg)`
- `info_all(msg)`
- `warning_all(msg)`
- `error_all(msg)`
- `fatal_all(msg)`

**示例：**
```python
import phynexis

phynexis.utils.info("simulation started")
phynexis.utils.debug("debug info: dt=1e-5")
phynexis.utils.warning("mesh quality low")
phynexis.utils.plain("raw output without prefix")
```

**输出：**
```text
[INFO] [12:01:05.232] simulation started
[DEBUG] [12:01:05.233] debug info: dt=1e-5
[WARNING] [12:01:05.233] mesh quality low
raw output without prefix
```


## 控制函数

### `set_level(level)`

设置全局最低日志级别。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `level` | `Level` | 最低级别，例如 `Level.WARNING` |

### `set_verbose(enabled)`

启用或禁用详细（debug）输出。等价于 `set_level(0)`。

### `set_color(enabled)`

全局启用或禁用彩色输出。

### `custom()`

返回全局 `Config` 对象的引用。对返回对象的修改会立即生效。

**返回：** `Config` — 全局配置（可变引用）

**示例：**
```python
import phynexis

phynexis.utils.set_level(phynexis.utils.Level.WARNING)  # Only warning and above
phynexis.utils.info("hidden")
phynexis.utils.warning("visible")
```

**输出：**
```text
[WARNING] visible
```
