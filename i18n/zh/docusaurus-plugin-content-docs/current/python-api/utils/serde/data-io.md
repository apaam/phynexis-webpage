---
title: "DataIO"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::DataIO`
> **Python**: `phynexis.utils.DataIO`
> **Header**: `src/utils/serde/data_io.hpp`

用于导入与导出表格数据（CSV、TSV、空格分隔）的工具类，支持自动识别分隔符。


## 方法

### `import_data(filename, lines_to_skip=0)`

从文件导入数值数据。支持逗号、制表符与空格分隔，并自动识别。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `filename` | `str` | — | 数据文件路径 |
| `lines_to_skip` | `int` | 0 | 要跳过的表头行数 |

**返回：** `list[list[float]]` — 双精度二维数组

### `save_data(data, head, filename)`

将表格数据连同给定的表头字符串保存到文件。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `data` | `list[list[int]]` or `list[list[float]]` | 二维数据数组 |
| `head` | `str` | 表头行（例如 `"x,y,z"`） |
| `filename` | `str` | 输出文件路径 |

### `file_exist(filename)`

检查文件是否存在。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `filename` | `str` | 要检查的文件路径 |

**返回：** `bool`


## 示例

```python
import phynexis

# Save integer data
phynexis.utils.DataIO.save_data(
    [[1, 2, 3], [4, 5, 6]],
    "x,y,z",
    "/tmp/data_int.csv"
)

# Save float data
phynexis.utils.DataIO.save_data(
    [[1.5, 2.5, 3.5], [4.5, 5.5, 6.5]],
    "x,y,z",
    "/tmp/data_float.csv"
)

# Import data (auto-detects delimiter)
data = phynexis.utils.DataIO.import_data("/tmp/data_float.csv")
print("rows:", len(data))
print("first row:", data[0])
print("second row:", data[1])

# File existence check
print("exists:", phynexis.utils.DataIO.file_exist("/tmp/data_float.csv"))
print("missing:", phynexis.utils.DataIO.file_exist("/tmp/nonexistent.csv"))
```

**输出：**
```text
rows: 2
first row: [1.5, 2.5, 3.5]
second row: [4.5, 5.5, 6.5]
exists: True
missing: False
```


## 未暴露的 C++ API

- `detect_delimiter()` / `parse_line()` — 内部辅助函数
