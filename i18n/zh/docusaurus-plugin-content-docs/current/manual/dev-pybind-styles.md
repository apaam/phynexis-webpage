---
title: "Pybind11 绑定约定"
---

本文总结在 **荷算源码树**中通过 pybind11 把 C++ 类和函数暴露给 Python 的约定。面向最终用户的导入位于 `phynexis` 包下；子模块映射（`phynexis.netdem`、`phynexis.utils` 等）见 [Python API 概览](../python-api/index.md)。

### `__repr__` 绑定

对于每个提供 `Print` 方法的类，将其绑定到 Python 的 `__repr__`，以便在 REPL 和 notebook 中获得信息丰富的对象表示。

```cpp
pybind11::class_<Sphere>(m, "Sphere")
  .def("__repr__", &Sphere::Print);
```

### 构造函数

构造函数绑定使用 `pybind11::init<...>()`。当存在多个重载构造函数时，逐一显式定义。

```cpp
pybind11::class_<LinearSpring>(m, "LinearSpring")
  .def(pybind11::init<>())
  .def(pybind11::init<double, double, double, double>());
```

### 属性与 property

简单属性通过 `.def_readwrite` 暴露公有数据成员；当需要 getter/setter 逻辑时使用 `.def_property`。

```cpp
pybind11::class_<Particle>(m, "Particle")
  .def_readwrite("pos", &Particle::pos)
  .def_readwrite("vel", &Particle::vel);
```

### 模块组织

让绑定与 [Python API 概览](../python-api/index.md) 中的 Python 布局保持一致：把相关的 C++ 类型归入 `phynexis` 子模块（`utils`、`fields`、`parsim`、`netdem`、`netfem`、`cfddem`、`ml`、`peridigm`、`workflow` 等）。每个领域尽量使用一个翻译单元（例如 `py_scene.cpp`、`py_shape.cpp`），由主模块初始化器注册，从而使子模块的惰性加载保持可预测。

新增类型时，请沿用 Doxygen 及随包发布的 wheel 中现有的命名空间到子模块映射，以确保文档与运行时导入保持一致。
