---
title: "SaveOptions / LoadOptions"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::SaveOptions`, `LoadOptions`, `SaveVtkOptions`, `FileFormat`
> **Python**: `phynexis.utils.SaveOptions`, `LoadOptions`, `SaveVtkOptions`, `FileFormat`
> **Header**: `src/utils/serde/save_options.hpp`

供 `Shape.save_to()` / `Shape.load_from()` 及其他可序列化类型使用的文件保存/加载配置对象。


## FileFormat

定义所支持文件格式的枚举。

| 取值 | 说明 |
|-------|-------------|
| `FileFormat.Auto` | 由文件扩展名推断 |
| `FileFormat.Json` | JSON 格式 |
| `FileFormat.Binary` | 二进制格式 |
| `FileFormat.VTK` | VTK 格式 |
| `FileFormat.Stl` | STL 网格格式 |
| `FileFormat.Off` | OFF 网格格式 |


## SaveOptions

### 构造函数

#### `SaveOptions()`

默认：`overwrite=True`、`create_directories=True`、`format_hint=Auto`。

### 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `overwrite` | `bool` | 读/写 | 覆盖已存在的文件 |
| `create_directories` | `bool` | 读/写 | 创建父目录 |
| `format_hint` | `FormatHint` | 读/写 | 格式覆盖提示 |


## SaveVtkOptions

继承自 `SaveOptions`。新增 VTK 专属设置。

### 构造函数

#### `SaveVtkOptions()`

默认：`binary=False`、`use_double=False`。

### 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `binary` | `bool` | 读/写 | 以二进制模式写入 VTK |
| `use_double` | `bool` | 读/写 | 使用双精度 |


## LoadOptions

### 构造函数

#### `LoadOptions()`

默认：`create_directories=False`、`format_hint=Auto`。

### 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `create_directories` | `bool` | 读/写 | 创建父目录 |
| `format_hint` | `FormatHint` | 读/写 | 格式覆盖提示 |


## 示例

```python
import phynexis

# Save options with JSON format
opt = phynexis.utils.SaveOptions()
opt.overwrite = True
opt.create_directories = True
opt.format_hint.value = phynexis.utils.FileFormat.Json
print("format:", opt.format_hint.value)

# VTK options
vtk_opt = phynexis.utils.SaveVtkOptions()
vtk_opt.binary = True
vtk_opt.use_double = True
print("vtk binary:", vtk_opt.binary)

# Load options
load_opt = phynexis.utils.LoadOptions()
load_opt.create_directories = False
print("load create_dirs:", load_opt.create_directories)
```

**输出：**
```text
format: FileFormat.Json
vtk binary: True
load create_dirs: False
```


## 格式工具函数

用于解析文件格式的顶层工具函数。

### `format_from_extension(ext)`

由文件扩展名（带点）查找 `FileFormat` 枚举值。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `ext` | `str` | 包含点的文件扩展名，例如 `".stl"` |

**返回：** `FileFormat`

### `format_from_path(path)`

通过提取扩展名，由文件路径查找 `FileFormat` 枚举值。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `path` | `str` | 文件路径 |

**返回：** `FileFormat`

### `join_path_file(path, file)`

将基础目录路径与文件名拼接。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `path` | `str` | 基础目录路径 |
| `file` | `str` | 文件名 |

**返回：** `str`

**示例：**
```python
import phynexis

# Format resolution
fmt_ext = phynexis.utils.format_from_extension(".stl")
print("from .stl:", fmt_ext)

fmt_path = phynexis.utils.format_from_path("/data/model.stl")
print("from path:", fmt_path)

# Path joining
joined = phynexis.utils.join_path_file("/output", "result.txt")
print("joined:", joined)
```

**输出：**
```text
from .stl: FileFormat.Stl
from path: FileFormat.Stl
joined: /output/result.txt
```
