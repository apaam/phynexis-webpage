---
title: "I/O 与工具"
displayed_sidebar: pythonApiSidebar
---

> **Python**: `phynexis.fields`
> **Headers**: `src/fields/utils/*.hpp`

用于字段序列化、MPI 通信和控制台输出的自由函数。这些工具函数与核心场数据结构配套使用。


## 控制台输出

### `field_to_string(field)`

返回标量字段的人类可读字符串表示。

**支持的类型：** `ScalarField`、`Int32Field`、`Int64Field`

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
h = fm.create_field(F.FieldMeta("rho", F.FieldType.Scalar, F.ValueType.Double))
f = fm.get_field(h)
f.resize(3)
f[0] = 1.0
f[1] = 2.0
f[2] = 3.0

print(F.field_to_string(f))
# ' name="rho" size=3 [1, 2, 3]'
```

### `vecx_field_to_string(field)`

返回 `VecXdField` 或 `VecXiField` 的字符串表示。

**支持的类型：** `VecXdField`、`VecXiField`


## 字段 I/O

### VTK I/O

#### `write_vtk(field, path, file)`

把标量字段写入 VTK 文件。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `field` | `ScalarField` / `Int32Field` / `Int64Field` / `BoolField` | 要写入的字段 |
| `path` | `str` | 目录路径 |
| `file` | `str` | 文件名 |

#### `read_vtk(field, path, file)`

把 VTK 文件读入已有字段。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `field` | `ScalarField` / `Int32Field` / `Int64Field` / `BoolField` | 要填充的字段 |
| `path` | `str` | 目录路径 |
| `file` | `str` | 文件名 |

**注意：** VTK I/O 要求字段属于带有相关坐标数据的 `FieldManager`。没有点位置的独立字段不可写入。

**示例（read_vtk）：**
```python
f2 = F.ScalarField()
F.read_vtk(f2, "/tmp/data", "field.vtk")
```

### 二进制 I/O

#### `write_binary(field, path, file)`

把字段写入二进制文件。

#### `read_binary(field, path, file)`

把二进制文件读入已有字段。

**示例：**
```python
F.write_binary(f, "/tmp/data", "field.bin")

f2 = F.ScalarField()
F.read_binary(f2, "/tmp/data", "field.bin")
print([f2[i] for i in range(f2.size())])
```

### JSON I/O

#### `field_to_json(field)`

把字段转换为 Python `dict`。

**返回：** 含 `name`、`size`、`data` 键的 `dict`

**示例：**
```python
j = F.field_to_json(f)
print(j)
# {'name': 'rho', 'size': 3, 'data': [1.0, 2.0, 3.0]}
```

#### `field_from_json(field, json)`

从 Python `dict` 填充字段。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `field` | `ScalarField` / `Int32Field` / `Int64Field` / `BoolField` | 要填充的字段 |
| `json` | `dict` | 包含 `name`、`size`、`data` 键的字典 |

**示例：**
```python
f2 = F.ScalarField(3)
F.field_from_json(f2, {'name': 'copy', 'size': 3, 'data': [10.0, 20.0, 30.0]})
print(f2[0])  # 10.0
```

**所有 I/O 操作支持的类型：** `ScalarField`、`Int32Field`、`Int64Field`、`BoolField`


## 管理器 I/O

### `pack_manager(manager, indices)`

把 `FieldManager` 中一部分字段序列化到 `bytes` 缓冲区。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `manager` | `FieldManager` | 源管理器 |
| `indices` | `list[int]` | 要打包的元素索引 |

**返回：** `bytes`

### `unpack_manager(data, manager, target_indices)`

把 `bytes` 缓冲区反序列化到 `FieldManager` 中指定的目标索引。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `data` | `bytes` | 来自 `pack_manager` 的缓冲区 |
| `manager` | `FieldManager` | 目标管理器 |
| `target_indices` | `list[int]` | 目标元素索引 |

**示例：**
```python
fm = F.FieldManager()
# ... populate fm ...

# Pack elements 0 and 2
blob = F.pack_manager(fm, [0, 2])

# Unpack into a new manager at indices 10 and 11
fm2 = F.FieldManager()
F.unpack_manager(blob, fm2, [10, 11])
```


## VecXField I/O

### `pack_vecx_field(field, indices)`

把 `VecXdField` 或 `VecXiField` 中一部分元素打包到 `bytes` 缓冲区。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `field` | `VecXdField` / `VecXiField` | 源字段 |
| `indices` | `list[int]` | 要打包的行索引 |

**返回：** `bytes`

### `unpack_vecx_field(field, data, target_indices)`

把 `bytes` 缓冲区解包到 `VecXdField` 或 `VecXiField` 的目标行。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `field` | `VecXdField` / `VecXiField` | 目标字段 |
| `data` | `bytes` | 来自 `pack_vecx_field` 的缓冲区 |
| `target_indices` | `list[int]` | 目标行索引 |

**示例：**
```python
vf = F.VecXdField(5)
vf.push_back(0, 1.0)
vf.push_back(0, 2.0)

blob = F.pack_vecx_field(vf, [0])

vf2 = F.VecXdField(5)
F.unpack_vecx_field(vf2, blob, [3])
print(vf2.get_row(3))  # [1.0, 2.0]
```


## MPI 工具

> **注意：** 这些函数需要 `mpi4py` 和 MPI 环境。

### `gather_data(local, global)`

把所有 MPI rank 的数据汇集到根 rank 上的单个 `global` 字段。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `local` | `ScalarField` / `Int32Field` | 各 rank 上的本地数据 |
| `global` | `ScalarField` / `Int32Field` | 根 rank 上的全局缓冲区（预先设定长度） |

**支持的类型：** `ScalarField`、`Int32Field`

### `scatter_data(global, local, root, counts, displs)`

把根 rank 上 `global` 字段的数据分散到所有 rank 的 `local` 字段。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `global` | `ScalarField` / `Int32Field` | 根 rank 上的全局数据 |
| `local` | `ScalarField` / `Int32Field` | 各 rank 上的本地缓冲区（预先设定长度） |
| `root` | `int` | 根 rank |
| `counts` | `list[int]` | 各 rank 的元素数量 |
| `displs` | `list[int]` | 各 rank 的位移偏移 |

**支持的类型：** `ScalarField`、`Int32Field`

**示例：**
```python
from mpi4py import MPI

comm = MPI.COMM_WORLD
rank = comm.Get_rank()

# Gather: each rank has 2 elements
local = F.ScalarField(2)
local[0] = float(rank * 2)
local[1] = float(rank * 2 + 1)

if rank == 0:
    global_field = F.ScalarField(comm.Get_size() * 2)
else:
    global_field = F.ScalarField()

F.gather_data(local, global_field)
```


## 已知问题

### `field_to_json` / `field_from_json` 需要 pybind11_json

如果绑定编译时未包含 `pybind11_json`，`field_to_json` 会抛出
`TypeError: Unregistered type: nlohmann::json...`。

**状态**：已修复（已在 `pyfield_io.cpp` 中加入 `#include <pybind11_json/pybind11_json.hpp>`）
