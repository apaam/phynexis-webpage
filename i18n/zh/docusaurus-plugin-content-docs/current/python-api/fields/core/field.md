---
title: "Field / ScalarField"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::Field<T>`
> **Python**: `phynexis.fields.ScalarField` / `Int32Field` / `Int64Field` / `BoolField`
> **Header**: `src/fields/core/field.hpp`

具体的一维同质字段容器，是 `fields` 模块的主力类型。C++ 模板 `Field<T>` 在 Python 中按原始值类型逐个暴露为非模板类。`Field` 是 `ScalarField` 的别名（即 `Field<double>`），`Idx32Field` / `Idx64Field` 是 `Int32Field` / `Int64Field` 的别名。

| Python 类 | C++ 实例化 | 元素类型 |
|--------------|-------------------|--------------|
| `ScalarField`（别名 `Field`） | `Field<double>` | `float`（64 位） |
| `Int32Field`（别名 `Idx32Field`） | `Field<Int32>` | `int`（32 位） |
| `Int64Field`（别名 `Idx64Field`） | `Field<Int64>` | `int`（64 位） |
| `BoolField` | `Field<bool>` | `bool` |


## 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `ScalarField()` | 空字段，无名称。 |
| `ScalarField(size)` | 长度为 `size`、默认初始化的字段。 |
| `ScalarField(size, value)` | 长度为 `size`、填充为 `value` 的字段。 |
| `ScalarField(name, size=0)` | 带名称的字段，可选预设长度。 |
| `ScalarField(name, size, value)` | 带名称、预设长度并填充的字段。 |
| `ScalarField(data, name)` | 从带名称的 `VecX<T>` 缓冲区构建。 |
| `ScalarField(other)` | 拷贝构造函数。 |

绑定中存在 `ScalarField(data: VecX<T>)` 与 `ScalarField(name, data: VecX<T>)` 重载，
但它们需要 `VecX<T>` 实例，而该类型未在 Python 中暴露。
numpy 往返请改用 `from_numpy`（见下文）。

**示例：**

```python
import phynexis

F = phynexis.fields

print(repr(F.ScalarField()))
print(repr(F.ScalarField(5)))
print(repr(F.ScalarField(5, 3.14)))
print(repr(F.ScalarField("rho", 5)))
print(repr(F.ScalarField("rho", 5, 1000.0)))
```

**输出：**

```text
ScalarField(size=0, name='')
ScalarField(size=5, name='')
ScalarField(size=5, name='')
ScalarField(size=5, name='rho')
ScalarField(size=5, name='rho')
```


## NumPy 互操作

### `to_numpy()`

返回带有字段数据**副本**的一维 `numpy.ndarray`。

**返回：** `numpy.ndarray` —— 与字段元素类型相同的 dtype。

### 类方法 `from_numpy(array)`

创建一个新字段，其内容从 `array` 复制而来。元素类型由绑定类型固定，因此 dtype 必须匹配
（`ScalarField` 用 `float64`，`Int32Field` 用 `int32`，依此类推）。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `array` | `numpy.ndarray` | 一维数组；dtype 必须与字段类型匹配 |

**示例：**

```python
import numpy as np
import phynexis

F = phynexis.fields

sf = F.ScalarField.from_numpy(np.linspace(0.0, 1.0, 5))
print(repr(sf))
print(sf.to_numpy())
```

**输出：**

```text
ScalarField(size=5, name='')
[0.   0.25 0.5  0.75 1.  ]
```


## 元素访问

| 方法 / 运算符 | 说明 |
|-------------------|-------------|
| `field[idx]` | 读/写元素。**不做边界检查** —— 越界索引会读取未初始化的内存。 |
| `len(field)` | 等同于 `field.size()`。 |
| `at(index)` | 带边界检查的读/写。越界时抛出 `IndexError`。 |
| `at_const(index)` | 带边界检查的只读访问。 |
| `data()` | 返回索引 0 处的值（不是缓冲区）。主要用于存在性检查。 |

**示例：**

```python
import phynexis

F = phynexis.fields

sf = F.ScalarField("v", 4, 0.0)
sf[0], sf[1], sf[2], sf[3] = 1.0, 2.0, 3.0, 4.0
print("len(sf):", len(sf))
print("sf[2]:", sf[2])
print("sf.at(2):", sf.at(2))

try:
    sf.at(99)
except IndexError as e:
    print("sf.at(99):", repr(e))
```

**输出：**

```text
len(sf): 4
sf[2]: 3.0
sf.at(2): IndexError('Field index out of range')
```

:::warning
`field[idx]` 不会校验索引。负索引或超出 `size()` 的索引会返回任意内存内容，而不是抛出异常。
只要索引不是静态已知，就应使用 `field.at(idx)`。
:::


## 容量

| 方法 | 说明 |
|--------|-------------|
| `size()` | 当前存储的元素数量。 |
| `empty()` | 若 `size() == 0` 则为 `True`。 |
| `capacity()` | 已分配的缓冲区大小；始终 `>= size()`。 |
| `resize(new_size)` | 增长/收缩到 `new_size`；新元素默认初始化。 |
| `resize(new_size, value)` | 增长到 `new_size`，用 `value` 填充。 |
| `reserve(capacity)` | 预分配以避免重新分配。不改变 `size()`。 |
| `clear()` | 把 `size()` 设为 0。容量保留。 |
| `push_back(value)` | 追加单个元素。 |
| `pop_back()` | 移除最后一个元素。 |

**示例：**

```python
import phynexis

F = phynexis.fields

sf = F.ScalarField()
sf.reserve(100)
print("after reserve(100): size=", sf.size(), "capacity=", sf.capacity())

sf.push_back(1.0)
sf.push_back(2.0)
print("after 2 push_back:", sf.to_numpy(),
      "size=", sf.size(), "capacity=", sf.capacity())

sf.pop_back()
print("after pop_back:", sf.to_numpy())

sf.clear()
print("after clear: size=", sf.size(), "capacity=", sf.capacity())

sf.resize(3)
print("resize(3):", sf.to_numpy())

sf.resize(5, 9.0)
print("resize(5, 9.0):", sf.to_numpy())
```

**输出：**

```text
after reserve(100): size= 0 capacity= 100
after 2 push_back: [1. 2.] size= 2 capacity= 100
after pop_back: [1.]
after clear: size= 0 capacity= 100
resize(3): [0. 0. 0.]
resize(5, 9.0): [0. 0. 0. 9. 9.]
```


## 批量操作

| 方法 | 说明 |
|--------|-------------|
| `fill(value)` | 把所有元素设为 `value`。 |
| `append(other)` | 把 `other`（相同字段类型）拼接到当前字段末尾。 |
| `append_span(buffer)` | 从 `VecX<T>` 缓冲区追加（未在 Python 中暴露——见下方说明）。 |
| `swap(other)` | 与另一个同类型字段交换内容，包括名称。 |
| `subset(mask)` | 构建一个 [`FieldHolder`](field-holder.md)，只包含 `mask[i] == True` 的元素。掩码必须是长度相同的 `BoolField`。 |

**示例：**

```python
import numpy as np
import phynexis

F = phynexis.fields

# fill
sf = F.ScalarField("a", 4, 0.0)
sf.fill(7.0)
print("after fill(7):", sf.to_numpy())

# append
a = F.ScalarField("a", 3, 1.0)
b = F.ScalarField("b", 2, 9.0)
a.append(b)
print("a.append(b):", a.to_numpy())

# swap (note: name is swapped too)
a = F.ScalarField("a", 3, 1.0)
b = F.ScalarField("b", 3, 2.0)
a.swap(b)
print(f"after swap: a name={a.name} data={a.to_numpy()}")
print(f"            b name={b.name} data={b.to_numpy()}")

# subset
sf = F.ScalarField.from_numpy(np.array([10.0, 20.0, 30.0, 40.0, 50.0]))
mask = F.BoolField.from_numpy(np.array([True, False, True, False, True]))
holder = sf.subset(mask)
print("subset returns:", type(holder).__name__)
```

**输出：**

```text
after fill(7): [7. 7. 7. 7.]
a.append(b): [1. 1. 1. 9. 9.]
after swap: a name=b data=[2. 2. 2.]
            b name=a data=[1. 1. 1.]
subset returns: FieldHolder
```


## 算术运算（仅 Double）

`ScalarField`（即 `Field<double>`）支持与标量以及同长度的其他 `ScalarField`
进行逐元素算术运算。**整数与布尔字段不实现这些运算符**——只有 `Field<double>` 支持。

| 运算符 | 字段, 字段 | 字段, 标量 | 标量, 字段 |
|----------|--------------|---------------|---------------|
| `+` | 逐元素 | 广播 | 广播 |
| `-` | 逐元素 | 广播 | 广播 |
| `*` | 逐元素 | 广播 | 广播 |
| `/` | 逐元素 | 广播 | — |

**示例：**

```python
import phynexis

F = phynexis.fields

a = F.ScalarField("a", 4, 1.0)
b = F.ScalarField("b", 4, 2.0)

print("a + b:", (a + b).to_numpy())
print("a - b:", (a - b).to_numpy())
print("a * b:", (a * b).to_numpy())
print("b / a:", (b / a).to_numpy())
print("a + 5:", (a + 5).to_numpy())
print("5 + a:", (5 + a).to_numpy())
print("5 - a:", (5 - a).to_numpy())
print("3 * a:", (3 * a).to_numpy())
```

**输出：**

```text
a + b: [3. 3. 3. 3.]
a - b: [-1. -1. -1. -1.]
a * b: [2. 2. 2. 2.]
b / a: [2. 2. 2. 2.]
a + 5: [6. 6. 6. 6.]
5 + a: [6. 6. 6. 6.]
5 - a: [4. 4. 4. 4.]
3 * a: [3. 3. 3. 3.]
```

长度不匹配的情况会抛出 `RuntimeError("Field sizes must match")`。


## 比较语义

`==` 与 `!=` 检验的是**同一性**，而不是值相等：

```cpp
return data_ == other.data_ && name_ == other.name_;
```

也就是说，两个字段只有在共享同一内部指针*并且*具有相同名称时才比较相等——
实际上只有把字段与自身或其别名比较时才会相等。

```python
import phynexis

F = phynexis.fields

a = F.ScalarField("x", 3, 1.0)
b = F.ScalarField("x", 3, 1.0)  # same name and contents, different storage
print("identical contents, separate fields a == b:", a == b)
print("self-comparison           a == a:", a == a)
```

**输出：**

```text
identical contents, separate fields a == b: False
self-comparison           a == a: True
```

如需**值相等**比较，请比较 `to_numpy()` 数组。


## 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `name` | `str` | 读/写 | 字段名称（供 `FieldManager`、I/O 等使用）。 |


## 类型别名与整数 / 布尔字段

```python
import phynexis

F = phynexis.fields

print("Field is ScalarField:    ", F.Field is F.ScalarField)
print("Idx32Field is Int32Field:", F.Idx32Field is F.Int32Field)
print("Idx64Field is Int64Field:", F.Idx64Field is F.Int64Field)

i32 = F.Int32Field("idx", 5, 7)
i32[2] = 999
print("Int32Field:", i32.to_numpy())

i64 = F.Int64Field("idx", 3, 10**12)
print("Int64Field:", i64.to_numpy())

bf = F.BoolField("active", 4, True)
bf[1] = False
print("BoolField :", bf.to_numpy())
```

**输出：**

```text
Field is ScalarField:     True
Idx32Field is Int32Field: True
Idx64Field is Int64Field: True
Int32Field: [  7   7 999   7   7]
Int64Field: [1000000000000 1000000000000 1000000000000]
BoolField : [ True False  True  True]
```


## 已知问题

- **`field[idx]` 不做检查。** 只要索引可能越界或为负，就应使用 `field.at(idx)`——
  `field[-1]` 会返回垃圾值，而不是最后一个元素。
- **`data()` 返回第一个元素**，不是缓冲区指针。若要获取数组形式的数据，请使用 `to_numpy()`。
- **`np.array(field, copy=False)` 会导致段错误。** 该类声明了
  `pybind11::buffer_protocol()`，但没有 `def_buffer` 回调。请使用 `to_numpy()`。
- **`==` 是同一性相等**，不是值相等（见上文）。
- **`Field<T>` 未在 pybind 中注册为 `FieldBase` 的子类**，因此
  `isinstance(field, FieldBase)` 为 `False`，且仅属于 `FieldBase` 的方法
  （`ensure_capacity`、`is_same_type`、`erase_indices`、`reorder`、`reset_value`、
  `swap_elements`、`copy_element`）无法从 Python 字段实例访问。
  记录于 `binding-repair-backlog.md`（2026-05-03 条目）。


## 未暴露的 C++ API

`Field<T>` 上存在以下 C++ 方法，但未绑定：

- `value_type()` / `field_type()` —— 类型标签查询（`ValueType`、`FieldType`）。
- `is_same_type(other)` —— 字段层面等价于 `isinstance` 的类型标签比较。
- `erase_indices(indices)`、`reorder(new_to_old)` —— 批量索引操作。
- `reset_value(i)` / `reset_values()` / `set_value(i, void*)` / `get_value_ptr(i)`
  —— `FieldHolder` 内部使用的通用值存取。
- `subset_inplace(mask)` —— `subset` 的原地变体。
- `save_to(path, file, opt)` / `load_from(path, file, opt)` —— 文件持久化；
  备用的自由函数入口是 `write_binary` / `read_binary`
  （在字段 I/O 部分另行说明）。
- `to_binary(out)` / `from_binary(in)` / `pack(out, idx)` / `unpack(in, idx)` ——
  管理器使用的二进制序列化钩子。
- `Field<T>(name, comp_id, size, value)` —— 模式驱动布局使用的分量字段构造函数。
- 通过 `begin()` / `end()` 迭代 —— Python 侧可通过 `to_numpy()` 或 `[i]` 访问进行迭代。
