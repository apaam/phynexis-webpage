---
title: "向量与矩阵"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::Vec2`, `Vec3`, `Vec4`, `Vec6`, `Mat2`, `Mat3`
> **Python**: `phynexis.utils.Vec2d`, `Vec2i`, `Vec3d`, `Vec3i`, `Vec4d`, `Vec4i`, `Vec6d`, `Mat2d`, `Mat3d`
> **Header**: `src/utils/types/vec*.hpp`, `mat*.hpp`

phynexis 中各处使用的小型定长向量与矩阵类型。在支持的情况下以 Python 风格协议（`len()`、索引、迭代）暴露。


## 向量类型

| Python 名称 | C++ 类型 | 元素数 | 分量访问 | 算术 |
|-------------|----------|----------|------------------|------------|
| `Vec2d` | `Vec2<double>` | 2 个浮点数 | `x`、`y` | 与标量和向量的 `+`、`-`、`*`、`/` |
| `Vec2i` | `Vec2<int>` | 2 个整数 | `x`、`y` | `+`、`-` |
| `Vec3d` | `Vec3<double>` | 3 个浮点数 | `x`、`y`、`z` | 与标量和向量的 `+`、`-`、`*`、`/` |
| `Vec3i` | `Vec3<int>` | 3 个整数 | `x`、`y`、`z` | `+`、`-` |
| `Vec4d` | `Vec4<double>` | 4 个浮点数 | `x`、`y`、`z`、`w` | 与标量和向量的 `+`、`-`、`*`、`/` |
| `Vec4i` | `Vec4<int>` | 4 个整数 | `x`、`y`、`z`、`w` | `+`、`-` |
| `Vec6d` | `Vec6<double>` | 6 个浮点数 | `xx`、`yy`、`zz`、`xy`、`xz`、`yz` | — |

### 构造函数

#### `Vec2d(x, y)` / `Vec2i(x, y)`

#### `Vec3d(x, y, z)` / `Vec3i(x, y, z)`

#### `Vec4d(x, y, z, w)` / `Vec4i(x, y, z, w)`

> **注意**：C++ 的 `Vec4` 构造函数顺序为 `(w, x, y, z)`，但 Python 绑定按 `repr` 输出顺序接受 `(x, y, z, w)`。构造完成后，`v.x`、`v.y`、`v.z`、`v.w` 对应预期的分量。

#### `Vec6d(xx, yy, zz, xy, xz, yz)`

对称张量存储（例如应力/应变分量）。

### 属性 / 索引

| 特性 | Vec2d/3d/4d/2i/3i/4i/3u | Vec6d |
|---------|------------------------|-------|
| `len(v)` | 是 | 否 |
| `v[i]` / `v[i] = val` | 是 | 否 |
| 命名分量 | 是 | 是 |
| `for x in v` | 是（迭代） | 否 |

### 方法

#### `dot(other)` — 仅 Vec3d

计算点积。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `other` | `Vec3d` | 另一个向量 |

**返回：** `float`

#### `cross(other)` — 仅 Vec3d

计算叉积。

**参数：**

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `other` | `Vec3d` | 另一个向量 |

**返回：** `Vec3d`


## 矩阵类型

| Python 名称 | C++ 类型 | 形状 | 行访问 |
|-------------|----------|-------|------------|
| `Mat2d` | `Mat2<double>` | 2x2 | `mat[i]` 返回 `Vec2d` |
| `Mat3d` | `Mat3<double>` | 3x3 | `mat[i]` 返回 `Vec3d` |

### 构造函数

#### `Mat2d()` / `Mat3d()`

创建零初始化的矩阵。

### 索引

| 特性 | Mat2d | Mat3d |
|---------|-------|-------|
| `mat[i]` | 返回 `Vec2d` | 返回 `Vec3d` |
| `mat[i] = row_vec` | 是 | 是 |


## 示例

```python
import phynexis

# Vec3d — most commonly used
v = phynexis.utils.Vec3d(1.0, 2.0, 3.0)
print("v:", v)
print("len:", len(v))
print("x:", v.x, "y:", v.y, "z:", v.z)
print("v[0]:", v[0], "v[1]:", v[1], "v[2]:", v[2])

# Element access and mutation
v.x = 10.0
v[1] = 20.0
print("after mutation:", v)

# Arithmetic
a = phynexis.utils.Vec3d(1.0, 0.0, 0.0)
b = phynexis.utils.Vec3d(0.0, 1.0, 0.0)
print("a + b:", a + b)
print("a * 2.0:", a * 2.0)
print("2.0 * a:", 2.0 * a)

# Dot and cross
print("dot:", a.dot(b))
print("cross:", a.cross(b))

# Vec3i
vi = phynexis.utils.Vec3i(1, 2, 3)
print("Vec3i:", vi, "len:", len(vi))

# Vec6d — symmetric tensor
s = phynexis.utils.Vec6d(1.0, 2.0, 3.0, 0.5, 0.6, 0.7)
print("Vec6d xx:", s.xx, "xy:", s.xy)

# Mat3d
m = phynexis.utils.Mat3d()
print("Mat3d:", m)
m[0] = phynexis.utils.Vec3d(1.0, 0.0, 0.0)
m[1] = phynexis.utils.Vec3d(0.0, 1.0, 0.0)
m[2] = phynexis.utils.Vec3d(0.0, 0.0, 1.0)
print("identity:", m)
```

**输出：**
```text
v: Vec3d(1, 2, 3)
len: 3
x: 1.0 y: 2.0 z: 3.0
v[0]: 1.0 v[1]: 2.0 v[2]: 3.0
after mutation: Vec3d(10, 20, 3)
a + b: Vec3d(1, 1, 0)
a * 2.0: Vec3d(2, 0, 0)
2.0 * a: Vec3d(2, 0, 0)
dot: 0.0
cross: Vec3d(0, 0, 1)
Vec3i: Vec3i(1, 2, 3) len: 3
Vec6d xx: 1.0 xy: 0.5
Mat3d: Mat3d([0, 0, 0], [0, 0, 0], [0, 0, 0])
identity: Mat3d([1, 0, 0], [0, 1, 0], [0, 0, 1])
```


## 已知问题

- `Vec3u`（`Vec3<Int64>`）与 `Vec4u`（`Vec4<Int64>`）未在 Python 中暴露。整数向量类型请改用 `Vec3i` / `Vec4i`。
- `Vec6d` **不**支持 `len()`、索引或迭代。仅提供命名分量访问（`xx`、`yy` 等）。
- `Vec4d` 构造函数：C++ 顺序为 `(w, x, y, z)`，但 Python 传入 `(x, y, z, w)`。repr 输出 `Vec4d(x, y, z, w)` 与属性名一致，因此 `Vec4d(1, 2, 3, 4)` 会得到 `x=2, y=3, z=4, w=1`，容易令人困惑。建议明确构造意图，或在完全理解 w 分量语义之前避免使用 `Vec4d`。


## 未暴露的 C++ API

- `VecX<T>`（动态尺寸向量）— 内部使用，部分实例化未向 Python 注册
- `Mat2d`/`Mat3d` 上的矩阵算术运算符（`+`、`-`、`*`）
- `data()` 指针访问
- `operator+=` / `-=` / `*=` / `/=` 复合赋值
