---
title: "SDFCalculator"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::SDFCalculator`
> **Python**: `phynexis.utils.SDFCalculator`
> **Header**: `src/utils/sdf_calculator.hpp`

使用由 libigl 加速的 AABB 树，从三角网格计算有符号距离场（SDF）。支持点查询、表面投影、最近面片查询以及批量求值。


## 构造函数

### `SDFCalculator()`

创建一个空的计算器。使用前必须先通过 `init_from_stl()` 初始化。


## 方法

### `init_from_stl(vertices, facets)`

从原始顶点与面数组初始化。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `vertices` | `list[Vec3d]` | 网格顶点位置 |
| `facets` | `list[Vec3i]` | 三角面索引 |

### `init_from_stl(stl_model)`

从 `STLModel` 对象初始化。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `stl_model` | `STLModel` | 已加载的 STL 模型 |

### `initialize()`

重置为空状态。

### `signed_distance(pos)`

计算某点处的有符号距离。负值 = 内部，正值 = 外部（取决于网格朝向）。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `pos` | `Vec3d` | 查询点 |

**返回：**`float` — 有符号距离

### `surface_projection(pos)`

找到网格上的最近表面点。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `pos` | `Vec3d` | 查询点 |

**返回：**`Vec3d` — 最近表面点

### `closest_facet(pos)`

找到最近三角面片的索引。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `pos` | `Vec3d` | 查询点 |

**返回：**`int` — 面片索引

### `signed_distances(points)`

批量计算多个点的有符号距离。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `points` | `list[Vec3d]` | 查询点 |

**返回：**`list[float]` — 有符号距离


## 示例

```python
import phynexis

# Create a mesh from a sphere shape
model = phynexis.utils.shape.Sphere(2.0).get_stl_model(200)

# Build SDF
sdf = phynexis.utils.SDFCalculator()
sdf.init_from_stl(model)

# Query points
center = phynexis.utils.Vec3d(0.0, 0.0, 0.0)
outside = phynexis.utils.Vec3d(2.0, 0.0, 0.0)

print("sd at center:", sdf.signed_distance(center))
print("sd at (2,0,0):", sdf.signed_distance(outside))
```

**输出：**
```text
sd at center: 0.4967424702987953
sd at (2,0,0): -1.5008614999652305
```


## 未暴露的 C++ API

以下构造函数与方法尚未暴露：

- `SDFCalculator(const SDFCalculator&)` — 拷贝构造函数
- `SDFCalculator(SDFCalculator&&)` — 移动构造函数
- 赋值运算符
