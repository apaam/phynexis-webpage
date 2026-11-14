---
title: "FieldHolder"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::FieldHolder`
> **Python**: `phynexis.fields.FieldHolder`
> **Header**: `src/fields/core/field_holder.hpp`

围绕堆分配的 `FieldBase` 的所有权型、仅可移动智能指针。C++ 代码使用
`FieldHolder` 以值方式返回多态字段实例，同时保持所有权清晰（析构时删除内部指针）。
在 Python 中最常见的获取方式是通过 `Field<T>.subset(mask)`。

`FieldHolder` 不可复制；移动构造函数未暴露给 Python，因此请把每个持有者视为一次性使用。


## 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `FieldHolder()` | 空持有者；`get()` 为 `None`，`bool(h)` 为 `False`。 |
| `FieldHolder(ptr)` | 接管已有的 `FieldBase*`。传入 `None` 可构造空持有者。 |

持有者的实际来源：

- `field.subset(mask)` —— 返回包含掩码子集的新持有者。

**示例：**

```python
import numpy as np
import phynexis

F = phynexis.fields

empty = F.FieldHolder()
print("empty bool:", bool(empty), "get():", empty.get())

sf = F.ScalarField.from_numpy(np.array([10.0, 20.0, 30.0, 40.0, 50.0]))
mask = F.BoolField.from_numpy(np.array([True, False, True, False, True]))
holder = sf.subset(mask)
print("holder bool:", bool(holder))
print("inner field:", holder.get().to_numpy())
```

**输出：**

```text
empty bool: False get(): None
holder bool: True
inner field: [10. 30. 50.]
```


## 方法

### `get()`

返回所包含的字段，但不转移所有权。返回的 Python 对象反映字段的**运行时**类型
（例如 `ScalarField`），因此可以直接调用其完整接口。若持有者为空，返回 `None`。

**返回：** `ScalarField` / `Int32Field` / `Int64Field` / `BoolField` / `None`。

### `release()`

把内部字段的所有权从持有者转移出去。释放后持有者为空（`bool(holder)` 为 `False`），
返回的对象归 Python 解释器所有——即使持有者被垃圾回收，它仍然存活。

**返回：** 内部字段（以具体类型返回，例如 `ScalarField`），若持有者本已为空则为 `None`。

### `reset(ptr=None)`

替换内部指针。之前的内容（若有）会被删除。无参调用 `reset()` 或 `reset(None)` 会清空持有者。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `ptr` | `FieldBase` 或 `None` | `None` | 要接管的新指针。 |

### `as_field_double()`

把内部字段向下转型为 `Field<double>`（别名 `ScalarField`）。若内部字段不是双精度字段，
或持有者为空，则抛出 `RuntimeError("std::bad_cast")`。

**返回：** `ScalarField`。

### `as_field_int()`

把内部字段向下转型为 `Field<Int32>`（别名 `Int32Field`）。类型不匹配或持有者为空时
抛出 `RuntimeError("std::bad_cast")`。

**返回：** `Int32Field`。

### `__bool__()`

持有者拥有非空指针时为 `True`。


## 示例

### 生命周期语义

`get()` 返回借用引用——持有者仍拥有数据，因此持有者被回收后，返回的字段即失效。
`release()` 把所有权转移给返回对象，可以安全地在持有者生命周期之外继续使用。

```python
import numpy as np
import phynexis

F = phynexis.fields

sf = F.ScalarField.from_numpy(np.array([10.0, 20.0, 30.0]))
mask = F.BoolField.from_numpy(np.array([True, False, True]))
h = sf.subset(mask)

inner = h.release()
print("released:", inner.to_numpy())

del h  # safe — ownership already transferred
print("still alive after del h:", inner.to_numpy())

# Re-releasing an empty holder yields None
print("second release:", h.release())  # noqa: F821
```

（此处复用 `h` 实际上会失败，因为 `del h` 移除了绑定——该注释仅作示意。）

### 向下转型与类型不匹配

```python
import numpy as np
import phynexis

F = phynexis.fields

double_holder = F.ScalarField.from_numpy(
    np.array([1.0, 2.0, 3.0])
).subset(F.BoolField.from_numpy(np.array([True, True, True])))

int_holder = F.Int32Field.from_numpy(
    np.array([10, 20, 30], dtype=np.int32)
).subset(F.BoolField.from_numpy(np.array([True, False, True])))

print("as double:", double_holder.as_field_double().to_numpy())
print("as int:", int_holder.as_field_int().to_numpy())

# Wrong cast raises bad_cast
try:
    double_holder.as_field_int()
except RuntimeError as e:
    print("wrong cast:", repr(e))
```

**输出：**

```text
as double: [1. 2. 3.]
as int: [10 30]
wrong cast: RuntimeError('std::bad_cast')
```

### 重置

```python
import numpy as np
import phynexis

F = phynexis.fields

sf = F.ScalarField.from_numpy(np.array([1.0, 2.0]))
mask = F.BoolField.from_numpy(np.array([True, True]))
h = sf.subset(mask)
print("before reset:", bool(h))

h.reset()       # equivalent to reset(None)
print("after reset():", bool(h))
```

**输出：**

```text
before reset: True
after reset(): False
```


## 已知问题

- 转型只覆盖 `double` 与 `Int32`。没有 `as_field_int64()` 或
  `as_field_bool()`，因此 `Int64Field` / `BoolField` 子集只能通过 `get()` 访问。
- `subset()` 不会传播源字段的 `name`；结果字段的 `name` 为 `""`。
- 由于 `Field<T>` 未注册为 `FieldBase` 的子类
  （见 `binding-repair-backlog.md`），把通用的 `FieldBase` 类型引用传回
  Python 在实践中不会丢失信息——pybind 已经通过运行时类型信息解析到具体子类——
  但 `isinstance(holder.get(), FieldBase)` 仍为 `False`。


## 未暴露的 C++ API

- `template <typename T> T &as()` —— 通用模板转型；只有 `Double`
  与 `Int32` 实例化通过命名的 `as_field_double` / `as_field_int` lambda 暴露。
- 移动构造函数 / 移动赋值 —— 未绑定（pybind 转移所有权时不需要它们；
  `release()` 是 Python 侧可见的等价操作）。
