---
title: "CSRMatrix"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::CSRMatrix<ValueType, IndexType>`
> **Python**: `phynexis.fields.CSRMatrix`（别名 `CSRMatrixd`）、`phynexis.fields.CSRMatrixi`
> **Header**: `src/fields/containers/csr_matrix.hpp`

## 描述

`CSRMatrix` 是用于线性代数运算的压缩稀疏行（CSR）矩阵。每一行存储按列索引排序的 `(column, value)` 对。该类支持动态元素插入、按行查询、矩阵–矩阵与矩阵–矢量乘法以及转置。

暴露了两种具体类型：

| Python 类型 | 值类型 | 索引类型 |
|-----------|------|------|
| `CSRMatrixd` / `CSRMatrix` | `double` | `Int64` |
| `CSRMatrixi` | `Int64` | `Int64` |

## 构造函数

### `CSRMatrix()`

创建一个空的 0×0 矩阵。

### `CSRMatrix(num_rows, num_cols)`

创建指定维度的矩阵。所有条目初始为零（不存储）。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `num_rows` | `int` | 行数 |
| `num_cols` | `int` | 列数 |

**示例：**
```python
import phynexis
m = phynexis.fields.CSRMatrix(3, 3)
print(m.get_num_rows(), m.get_num_cols())
```

**输出：**
```text
3 3
```

## 方法

### `resize(num_rows, num_cols)`

调整矩阵尺寸。在可能的情况下保留已有数据。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `num_rows` | `int` | 新的行数 |
| `num_cols` | `int` | 新的列数 |


### `set_element(row, col, value)`

设置单个元素。若该元素已存在，则覆盖其值。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `row` | `int` | 行索引 |
| `col` | `int` | 列索引 |
| `value` | `float` / `int` | 要设置的值 |

**示例：**
```python
import phynexis
m = phynexis.fields.CSRMatrix(3, 3)
m.set_element(0, 0, 1.0)
m.set_element(1, 1, 2.0)
m.set_element(2, 2, 3.0)
print(m.get_element(0, 0), m.get_element(1, 1))
```

**输出：**
```text
1.0 2.0
```


### `get_element(row, col)`

返回 `(row, col)` 处的值。若该元素未显式存储，返回 `0.0`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `row` | `int` | 行索引 |
| `col` | `int` | 列索引 |

**返回：** `float` / `int`


### `has_element(row, col)`

若该元素已显式存储（非零且已插入），返回 `True`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `row` | `int` | 行索引 |
| `col` | `int` | 列索引 |

**返回：** `bool`


### `set_row(row, cols, vals)`

用给定的列索引和值替换整行。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `row` | `int` | 行索引 |
| `cols` | `list[int]` | 列索引 |
| `vals` | `list[float]` | 对应的值 |

**示例：**
```python
import phynexis
m = phynexis.fields.CSRMatrix(3, 3)
m.set_row(0, [0, 2], [1.0, 3.0])
print(m.get_row(0))
print(m.get_row_indices(0))
```

**输出：**
```text
[1.0, 3.0]
[0, 2]
```


### `get_row(row)`

返回给定行中的非零值。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `row` | `int` | 行索引 |

**返回：** `list[float]` / `list[int]`


### `get_row_indices(row)`

返回给定行中非零值的列索引。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `row` | `int` | 行索引 |

**返回：** `list[int]`


### `get_row_size(row)`

返回给定行中的非零元素数量。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `row` | `int` | 行索引 |

**返回：** `int`


### `set_elements(rows, cols, vals)`

批量设置多个元素。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `rows` | `list[int]` | 行索引 |
| `cols` | `list[int]` | 列索引 |
| `vals` | `list[float]` | 值 |

**示例：**
```python
import phynexis
m = phynexis.fields.CSRMatrix(2, 2)
m.set_elements([0, 1], [1, 0], [5.0, 7.0])
print(m.get_row(0), m.get_row(1))
```

**输出：**
```text
[5.0] [7.0]
```


### `add_elements(rows, cols, vals)`

向已有元素增加值。若元素不存在，则创建它。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `rows` | `list[int]` | 行索引 |
| `cols` | `list[int]` | 列索引 |
| `vals` | `list[float]` | 要增加的值 |

**示例：**
```python
import phynexis
m = phynexis.fields.CSRMatrix(2, 2)
m.set_elements([0], [0], [10.0])
m.add_elements([0], [0], [5.0])
print(m.get_element(0, 0))
```

**输出：**
```text
15.0
```


### `multiply(other)`

矩阵–矩阵乘法。返回新的 `CSRMatrix`。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `other` | `CSRMatrix` | 右侧矩阵 |

**返回：** `CSRMatrix`


### `multiply(vector)`

矩阵–矢量乘法。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `vector` | `list[float]` | 稠密矢量（长度必须与列数匹配） |

**返回：** `list[float]`

**示例：**
```python
import phynexis
m = phynexis.fields.CSRMatrix(2, 2)
m.set_elements([0, 1], [0, 1], [2.0, 3.0])
v = m.multiply([1.0, 1.0])
print(v)
```

**输出：**
```text
[2.0, 3.0]
```


### `transpose()`

返回矩阵的转置。

**返回：** `CSRMatrix`

**示例：**
```python
import phynexis
m = phynexis.fields.CSRMatrix(2, 3)
m.set_element(0, 1, 5.0)
mt = m.transpose()
print(mt.get_num_rows(), mt.get_num_cols())
print(mt.get_element(1, 0))
```

**输出：**
```text
3 2
5.0
```


### `get_num_rows()` / `get_num_cols()`

返回矩阵维度。

**返回：** `int`


### `get_total_elements()`

返回存储元素的总数（若存在重复则包含重复项）。

**返回：** `int`


### `get_nnz()`

返回非零元素的数量。

**返回：** `int`


### `get_sparsity()`

返回稀疏率（`1 - nnz / (rows * cols)`）。

**返回：** `float`


### `get_memory_usage()`

返回估算的内存占用（字节）。

**返回：** `int`


### `optimize_memory()`

回收所有行中未使用的容量。


### `size()`

返回存储元素的总数。等同于 `get_total_elements()`。

**返回：** `int`


### `empty()`

若矩阵不含任何存储元素，返回 `True`。

**返回：** `bool`

## 未暴露的 C++ API

以下 C++ API 未通过 pybind 暴露：

- `clear()` —— 移除所有元素
- `row(i)` —— 返回行视图（`CSRMatrixRowView`）
- `get_row_data_ptr(i)` —— 返回原始行数据指针

## 已知问题

### `clear()` 未暴露

`clear()` 方法未绑定到 Python。若要清空矩阵，可创建新实例，或使用 `resize(0, 0)` 作为变通方法。

**状态**：已记录
