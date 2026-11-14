---
title: "运算符"
displayed_sidebar: pythonApiSidebar
---

> **Python**: `phynexis.fields`
> **Headers**: `src/fields/operators/*.hpp`

对 `Field` 对象进行逐元素数学运算、归约、前缀和与排序的自由函数。所有函数都作用于
`phynexis.fields` 类型，并返回新的字段或标量值。


## 数学运算

逐元素数学运算。所有函数都接受 `ScalarField`，并返回相同长度的新 `ScalarField`。

| 函数 | 签名 | 说明 |
|----------|-----------|-------------|
| `sqrt` | `sqrt(field)` | 平方根 |
| `sqr` | `sqr(field)` | 平方（`x * x`） |
| `sin` | `sin(field)` | 正弦 |
| `cos` | `cos(field)` | 余弦 |
| `exp` | `exp(field)` | 指数（`e^x`） |
| `abs` | `abs(field)` | 绝对值 |
| `log` | `log(field)` | 自然对数 |
| `pow` | `pow(field, exponent)` | 幂（`x ** exponent`） |
| `tan` | `tan(field)` | 正切 |
| `floor` | `floor(field)` | 向下取整 |
| `ceil` | `ceil(field)` | 向上取整 |
| `round` | `round(field)` | 四舍五入到最接近的整数 |
| `fabs` | `fabs(field)` | 浮点绝对值 |
| `atan` | `atan(field)` | 反正切 |
| `sinh` | `sinh(field)` | 双曲正弦 |
| `max` | `max(a, b)` / `max(field, value)` | 逐元素最大值 |
| `min` | `min(a, b)` / `min(field, value)` | 逐元素最小值 |

**示例：**
```python
import phynexis
F = phynexis.fields

fm = F.FieldManager()
h = fm.create_field(F.FieldMeta("x", F.FieldType.Scalar, F.ValueType.Double))
f = fm.get_field(h)
f.resize(3)
f[0] = 1.0
f[1] = 4.0
f[2] = 9.0

print(F.sqrt(f)[0])   # 1.0
print(F.sqrt(f)[1])   # 2.0
print(F.sqr(f)[0])    # 1.0
print(F.pow(f, 0.5)[1])  # 2.0
```

### 工厂函数

| 函数 | 签名 | 说明 |
|----------|-----------|-------------|
| `zeros` | `zeros(size)` | 全零的 ScalarField |
| `ones` | `ones(size)` | 全一的 ScalarField |
| `linspace` | `linspace(start, end, num)` | `num` 个均匀间隔的值 |
| `arange` | `arange(start, end, step=1)` | 带步长的区间 |
| `fill` | `fill(field, value)` | 用标量值填充字段 |

**示例：**
```python
z = F.zeros(5)
o = F.ones(3)
ls = F.linspace(0.0, 1.0, 5)   # [0.0, 0.25, 0.5, 0.75, 1.0]
ar = F.arange(0.0, 5.0, 1.0)   # [0.0, 1.0, 2.0, 3.0, 4.0]
```

### 矢量运算

#### `dot(a, b)`

两个 `Vec3dField` 对象的逐元素点积。返回 `ScalarField`。

**示例：**
```python
a = F.Vec3dField(ax, ay, az)
b = F.Vec3dField(bx, by, bz)
d = F.dot(a, b)  # ScalarField of a[i] . b[i]
```

#### `cross(a, b)`

两个 `Vec3dField` 对象的逐元素叉积。

**返回：** `_Vec3dFieldCrossResult` —— 调用 `.get()` 获取 `Vec3dField`。

**示例：**
```python
c = F.cross(a, b)
cv = c.get()
print(cv.x(0), cv.y(0), cv.z(0))
```

**已知问题：** 由于内部 `shared_ptr` 字段的生命周期问题，调用 `.get()` 在某些情况下可能导致段错误。


## 归约

返回单个标量值的聚合运算。

| 函数 | 签名 | 说明 |
|----------|-----------|-------------|
| `sum` | `sum(field)` | 所有元素之和 |
| `mean` | `mean(field)` | 算术平均值 |
| `variance` | `variance(field)` | 总体方差 |
| `std_dev` | `std_dev(field)` | 标准差 |
| `max_element` | `max_element(field)` | 最大值 |
| `min_element` | `min_element(field)` | 最小值 |
| `any` | `any(bool_field)` | 任一元素为 `True` 则为 `True` |
| `all` | `all(bool_field)` | 所有元素为 `True` 则为 `True` |
| `count` | `count(bool_field)` | `True` 元素的个数 |

**示例：**
```python
print(F.sum(f))         # 14.0
print(F.mean(f))        # 4.666666666666667
print(F.max_element(f)) # 9.0
print(F.min_element(f)) # 1.0
```


## 前缀和

累积求和运算。

### `PrefixSumMode` 枚举

| 取值 | 说明 |
|-------|-------------|
| `PrefixSumMode.Inclusive` | 求和中包含当前元素 |
| `PrefixSumMode.Exclusive` | 求和中不含当前元素 |

### 函数

| 函数 | 签名 | 说明 |
|----------|-----------|-------------|
| `prefix_sum_inclusive` | `prefix_sum_inclusive(field)` | 包含式扫描（返回新字段） |
| `prefix_sum_exclusive` | `prefix_sum_exclusive(field)` | 排除式扫描（返回新字段） |
| `prefix_sum` | `prefix_sum(field, mode=Inclusive)` | 通用扫描（返回新字段） |
| `prefix_sum_serial` | `prefix_sum_serial(field, mode=Inclusive)` | 单线程扫描 |
| `prefix_sum_inplace_inclusive` | `prefix_sum_inplace_inclusive(field)` | 原地包含式扫描 |
| `prefix_sum_inplace_exclusive` | `prefix_sum_inplace_exclusive(field)` | 原地排除式扫描 |
| `prefix_sum_inplace` | `prefix_sum_inplace(field, mode=Inclusive)` | 通用原地扫描 |

**示例：**
```python
f.resize(5)
for i in range(5):
    f[i] = float(i + 1)  # [1, 2, 3, 4, 5]

ps = F.prefix_sum_inclusive(f)
print([ps[i] for i in range(5)])  # [1, 3, 6, 10, 15]

ps2 = F.prefix_sum_exclusive(f)
print([ps2[i] for i in range(5)])  # [0, 1, 3, 6, 10]
```


## 排序

### `sort(field)`

对 `ScalarField` 进行原地升序排序。

### `sort(keys, values)`

对 `keys` 排序并相应重排 `values`（键值排序）。

### `sort_by_value(keys, values)`

按对应的 `values` 对 `keys` 排序（间接排序）。

**支持的类型：** `keys` 与 `values` 均支持 `ScalarField`、`Int32Field`、`Int64Field`。

**示例：**
```python
k = F.Int32Field(5)
v = F.Int32Field(5)
for i in range(5):
    k[i] = 4 - i
    v[i] = i

F.sort_by_value(k, v)
print([k[i] for i in range(5)])  # [4, 3, 2, 1, 0] (k permuted so v is sorted)
```


## 基数排序

使用基数排序算法的高性能整数排序。

### `radix_sort(keys, values)`

对整数 `keys` 排序并相应重排 `values`。

### `radix_sort_by_value(keys, values)`

按整数 `values` 对 `keys` 排序。

**支持的类型：** `keys` 与 `values` 均支持 `Int32Field`、`Int64Field`。

**示例：**
```python
k = F.Int32Field(5)
v = F.Int32Field(5)
for i in range(5):
    k[i] = 4 - i
    v[i] = i

F.radix_sort(k, v)
print([k[i] for i in range(5)])  # [0, 1, 2, 3, 4]
```


## 已知问题

### `cross().get()` 可能段错误

`cross()` 函数返回 `_Vec3dFieldCrossResult` 对象。由于 pybind11 与内部 `Vec3Field`
视图之间的 `shared_ptr` 生命周期管理问题，在某些环境中调用其 `.get()` 可能导致崩溃。

**变通方法：** 若需要稳定性，请手动进行逐分量叉积。

**状态**：已记录
