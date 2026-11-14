---
title: "TimeUtils"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::get_time_micros`
> **Python**: `phynexis.utils.get_time_micros`
> **Header**: `src/utils/time_utils.hpp`

高分辨率时间测量工具。


## 函数

### `get_time_micros()`

返回自任意纪元以来的当前时间（微秒）。适合用于测量两次调用之间的耗时。

**返回：**`int` — 时间，单位为微秒

**示例：**
```python
import phynexis
import time

t0 = phynexis.utils.get_time_micros()
time.sleep(0.1)  # 100 ms
t1 = phynexis.utils.get_time_micros()

elapsed_ms = (t1 - t0) / 1000.0
print(f"elapsed: {elapsed_ms:.2f} ms")
```

**输出：**
```text
elapsed: 100.12 ms
```


## 未暴露的 C++ API

- `Timer` 类 — 带自动日志的作用域 RAII 计时器
- `SleepMicros` / `SleepMillis` — 休眠函数
