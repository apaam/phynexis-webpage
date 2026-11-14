---
title: "场视图"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::fields::{FieldViewBase, ScalarFieldView, Vec3FieldView, Vec4FieldView, Vec6FieldView, VecNFieldView, VecXFieldView}`
> **Python**: `phynexis.fields`
> **Headers**: `src/fields/views/*.hpp`

场视图是**不拥有数据**的包装器，包裹已有的标量/矢量字段。它们提供统一、类型安全的接口，
可在不复制内存的情况下读写字段数据。视图常用于 SOA（Structure of Arrays，数组结构）访问模式——
例如把三个标量字段 `x`、`y`、`z` 当作单个矢量字段处理。

所有视图类型都继承自 `FieldViewBase`。


## 类型概览

| Python 类 | C++ 类型 | 元素 / 分量类型 |
|--------------|----------|--------------------------|
| `FieldViewBase` | `FieldViewBase` | —（抽象） |
| `ScalarFieldView`（别名 `FieldView`） | `ScalarFieldView<Double>` | `float` |
| `Int32FieldView`（别名 `Idx32FieldView`） | `ScalarFieldView<Int32>` | `int`（32 位） |
| `Int64FieldView`（别名 `Idx64FieldView`） | `ScalarFieldView<Int64>` | `int`（64 位） |
| `BoolFieldView` | `ScalarFieldView<bool>` | `bool` |
| `Vec3dField` | `Vec3FieldView<Double>` | `float` |
| `Vec3iField` | `Vec3FieldView<Int32>` | `int`（32 位） |
| `Vec4dField`（别名 `QuaternionField`） | `Vec4FieldView<Double>` | `float` |
| `Vec6dField` | `Vec6FieldView<Double>` | `float` |
| `VecNdField` | `VecNFieldView<Double>` | `float` |
| `VecXdFieldView` | `VecXFieldView<Double>` | `float` |
| `VecXiFieldView` | `VecXFieldView<Int32>` | `int`（32 位） |


## 通用 API（FieldViewBase）

所有视图共享以下方法。

### `is_valid()`

若视图引用的底层字段有效（非空），返回 `True`。

### `__bool__()`

等同于 `is_valid()`。支持 `if view:` 语法。

### `size()` / `__len__()`

返回视图中的元素（行）数量。

### `empty()`

若 `size() == 0` 则为 `True`。

### `get_name(delimiter)`

返回视图的基础名称。对于复合视图（Vec3、Vec4 等），会用给定分隔符去掉分量后缀。

**参数：**

| 参数 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `delimiter` | `str` | `"."` | 用于拆分分量名的分隔符 |

**已知问题：** `delimiter` 默认值不会从 Python 自动提供。请显式传入：`view.get_name(".")`。

### `get_field_names()`

返回底层字段名的 `list[str]`。


## ScalarFieldView

单字段视图。包裹一个 `Field<T>`，提供直接的元素访问。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `ScalarFieldView()` | 空（无效）视图。 |
| `ScalarFieldView(field)` | 对 `ScalarField`（或 `FieldBase`）的视图。 |

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
h = fm.create_field(F.FieldMeta("temp", F.FieldType.Scalar, F.ValueType.Double))
f = fm.get_field(h)

view = F.ScalarFieldView(f)
print(view.size(), view.is_valid())  # 0 True

# Element access
view.resize(3)
view[0] = 1.0
view[1] = 2.0
print(view[0], view[1])  # 1.0 2.0
```

### `field_ptr()`

返回底层 `Field<T>*` 指针。

### `field_ref()`

返回底层字段的引用。等同于解引用 `field_ptr()`。

### `data()`

返回原始数据缓冲区的指针。从 Python 使用**不安全**——请改用 `__getitem__` / `__setitem__`。

### `__getitem__(idx)` / `__setitem__(idx, value)`

直接读写元素。不做边界检查；请谨慎使用。

### `__getattr__(name)`

把未知属性访问转发给底层字段对象。允许通过视图调用字段方法。


## Vec3FieldView

对三个标量字段的视图，按 `(x, y, z)` 分量解释。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `Vec3dField(x, y, z)` | 对三个 `ScalarField`（或 `FieldBase`）对象的视图。 |
| `Vec3iField(x, y, z)` | 对三个 `Int32Field` 对象的视图。 |

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
hx = fm.create_field(F.FieldMeta("pos.x", F.FieldType.Scalar, F.ValueType.Double))
hy = fm.create_field(F.FieldMeta("pos.y", F.FieldType.Scalar, F.ValueType.Double))
hz = fm.create_field(F.FieldMeta("pos.z", F.FieldType.Scalar, F.ValueType.Double))

x = fm.get_field(hx)
y = fm.get_field(hy)
z = fm.get_field(hz)

for f in [x, y, z]:
    f.resize(3)

v3 = F.Vec3dField(x, y, z)
print(v3.size())        # 3
print(v3.get_name(".")) # "pos"

# Component access (returns ScalarFieldView)
print(v3.x().size())    # 3

# Indexed component access (returns scalar value)
print(v3.x(0))          # 0.0 (default-initialized)

# __getitem__ returns Vec3d (Double version only)
v3.x()[0] = 1.0
v3.y()[0] = 2.0
v3.z()[0] = 3.0
print(v3[0])            # Vec3d(1.0, 2.0, 3.0)
```

### 分量访问

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `x()` | `ScalarFieldView` | x 分量字段的视图 |
| `y()` | `ScalarFieldView` | y 分量字段的视图 |
| `z()` | `ScalarFieldView` | z 分量字段的视图 |
| `x(i)` | `float` / `int` | 索引 `i` 处的 x 值 |
| `y(i)` | `float` / `int` | 索引 `i` 处的 y 值 |
| `z(i)` | `float` / `int` | 索引 `i` 处的 z 值 |


## Vec4FieldView

对四个标量字段的视图，按 `(w, x, y, z)` 分量解释。以 `Vec4dField` 暴露，并别名为 `QuaternionField`。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `Vec4dField(w, x, y, z)` | 对四个 `ScalarField`（或 `FieldBase`）对象的视图。 |

### 分量访问

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `w()` | `ScalarFieldView` | w 分量字段的视图 |
| `x()` | `ScalarFieldView` | x 分量字段的视图 |
| `y()` | `ScalarFieldView` | y 分量字段的视图 |
| `z()` | `ScalarFieldView` | z 分量字段的视图 |
| `w(i)` | `float` | 索引 `i` 处的 w 值 |
| `x(i)` | `float` | 索引 `i` 处的 x 值 |
| `y(i)` | `float` | 索引 `i` 处的 y 值 |
| `z(i)` | `float` | 索引 `i` 处的 z 值 |


## Vec6FieldView

对六个标量字段的视图，按对称张量分量 `(xx, yy, zz, xy, xz, yz)` 解释。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `Vec6dField(xx, yy, zz, xy, xz, yz)` | 对六个 `ScalarField`（或 `FieldBase`）对象的视图。 |

### 分量访问

| 方法 | 返回 | 说明 |
|--------|---------|-------------|
| `xx()` | `ScalarFieldView` | xx 分量字段的视图 |
| `yy()` | `ScalarFieldView` | yy 分量字段的视图 |
| `zz()` | `ScalarFieldView` | zz 分量字段的视图 |
| `xy()` | `ScalarFieldView` | xy 分量字段的视图 |
| `xz()` | `ScalarFieldView` | xz 分量字段的视图 |
| `yz()` | `ScalarFieldView` | yz 分量字段的视图 |

**注意：** 带索引的分量访问（`xx(i)` 等）在 Python 中**未绑定**。


## VecNFieldView

对 N 个任意维度的标量字段的视图。与 Vec3/Vec4/Vec6 不同，维度在运行时由传入的字段数量决定。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `VecNdField()` | 空（无效）视图。 |

**注意：** 接收字段列表（`VecX<FieldBase*>`）的构造函数在 Python 中**未绑定**，因为 `VecX<FieldBase*>` 未暴露。请改为通过 `FieldManager` 布局或 C++ API 创建视图。

### `__getitem__(index)`

返回对给定索引处字段的 `ScalarFieldView`。


## VecXFieldView

对 `VecXField<T>`（不规则/参差数组字段）的视图。提供行级访问。

### 构造函数

| 签名 | 说明 |
|-----------|-------------|
| `VecXdFieldView(field)` | 对 `VecXdField` 的视图。 |
| `VecXiFieldView(field)` | 对 `VecXiField` 的视图。 |

### `__call__(i, j)`

访问第 `i` 行、第 `j` 列的元素。返回可变引用。

```python
vxf = F.VecXdField(3)
vxf.push_back(0, 1.0)
vxf.push_back(0, 2.0)

view = F.VecXdFieldView(vxf)
print(view(0, 0))  # 1.0
print(view(0, 1))  # 2.0
```

### `row_size(i)`

返回第 `i` 行的元素数量。

### `row_capacity(i)`

返回第 `i` 行已分配的容量。

### `get_total_elements()`

返回所有行合计存储的元素总数。

### `__getitem__(i)`

返回第 `i` 行的 `VecXFieldRowView<T>`。


## 已知问题

### `get_name()` 需要显式传入分隔符参数

C++ 默认参数 `delimiter = "."` 不会通过 pybind11 传播。请始终传入分隔符字符串：

```python
name = view.get_name(".")  # OK
name = view.get_name()      # TypeError
```

**状态**：已记录

### `LinkedFieldRowView.data()` 可能段错误

迭代由 `LinkedFieldView.get_targets()` 或 `get_sources()` 返回的 `LinkedFieldRowView` 可能导致崩溃。底层 C++ `RowView` 是代理类型，其生命周期规则未被 Python 绑定完全捕获。

**变通方法：** 按索引访问单个元素，而不是调用 `.data()`。

**状态**：已记录

### `VecNFieldView` 的列表构造函数未暴露

`VecNdField(fields: list[FieldBase])` 不可用，因为 `VecX<FieldBase*>` 未在 pybind11 中注册。

**变通方法：** 使用默认构造函数；实际构建需要 C++ 侧的 `BoundLayout` 或 `FieldManager` 集成。

**状态**：已记录

### `Vec6FieldView` 的索引访问器未绑定

`xx(i)`、`yy(i)` 等未在 Python 中暴露。请先使用分量视图（`v6.xx()`），再对 `ScalarFieldView` 索引。

**变通方法：**
```python
v6.xx()[i]  # instead of v6.xx(i)
```

**状态**：已记录
