---
title: "SurfaceMesh"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::mesh::SurfaceMesh`
> **Python**: `phynexis.utils.SurfaceMesh`
> **Header**: `src/utils/mesh/surface_mesh.hpp`

以顶点与三角面表示表面网格的最小结构体。


## 构造函数

### `SurfaceMesh()`

创建一个空网格。


## 属性

| 属性 | 类型 | 说明 |
|----------|------|-------------|
| `vertices` | `list[Vec3d]` | 顶点位置（读/写） |
| `facets` | `list[Vec3i]` | 三角面索引（读/写） |


## 示例

```python
import phynexis

sm = phynexis.utils.SurfaceMesh()
sm.vertices = [
    phynexis.utils.Vec3d(0.0, 0.0, 0.0),
    phynexis.utils.Vec3d(1.0, 0.0, 0.0),
    phynexis.utils.Vec3d(0.0, 1.0, 0.0),
]
sm.facets = [phynexis.utils.Vec3i(0, 1, 2)]

print("vertices:", len(sm.vertices))
print("facets:", len(sm.facets))
print("first vertex:", sm.vertices[0])
```

**输出：**
```text
vertices: 3
facets: 1
first vertex: Vec3d(0, 0, 0)
```


## 未暴露的 C++ API

- `SurfaceMesh` 是简单的 POD 结构体。未定义其他方法。
