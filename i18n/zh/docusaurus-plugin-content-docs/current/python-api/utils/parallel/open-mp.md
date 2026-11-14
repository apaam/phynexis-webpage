---
title: "OpenMP"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::parallel` / OpenMP runtime
> **Python**: `phynexis.utils`
> **Header**: `src/utils/parallel/parallel.hpp`

线程级并行控制。这些函数直接映射到 OpenMP 运行时调用。


## 函数

### `omp_get_max_threads()`

返回可用的最大线程数。

**返回：**`int`

### `omp_set_num_threads(num_threads)`

设置后续并行区域的线程数。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `num_threads` | `int` | 线程数 |

### `parallel_max_threads()`

`omp_get_max_threads()` 的别名。

### `parallel_set_num_threads(num_threads)`

`omp_set_num_threads()` 的别名。

### `parallel_in_parallel()`

若当前代码在并行区域内执行则返回 `True`。

**返回：**`bool`

### `parallel_num_procs()`

返回可用的处理器数量。

**返回：**`int`

### `parallel_thread_num()`

返回并行区域内的当前线程编号（从 0 开始）。

**返回：**`int`


## 示例

```python
import phynexis

print("max threads:", phynexis.utils.omp_get_max_threads())
phynexis.utils.omp_set_num_threads(4)
print("set to 4 threads")
print("num procs:", phynexis.utils.parallel_num_procs())
print("in parallel:", phynexis.utils.parallel_in_parallel())
```

**输出：**
```text
max threads: 10
set to 4 threads
num procs: 10
in parallel: False
```


## 说明

- 这些函数影响**全局** OpenMP 线程池。
- 通过 `parallel_set_num_threads()` 设置线程数时，内部也会调用 `omp_set_num_threads()`。
