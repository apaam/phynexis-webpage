---
title: "Utils 模块设计"
sidebar_label: "Utils 设计"
---

`phynexis::utils` 是基础工具层。它不是一个仿真模块——它提供类型系统、容器、序列化、数学原语、日志、几何抽象，以及所有其他模块所依赖的第三方库封装。

本文说明类型系统、容器选型、序列化架构，以及用于隔离第三方依赖的封装模式背后的设计理念。

---

## 1. 核心设计原则

### 1.1 处处使用 Int64

所有尺寸、索引和容量都使用 `Int64`（有符号 64 位），而不是 `std::size_t` 或 `int`。这是在整个项目范围内于类型系统层面强制执行的约定：

```cpp
// Primitive types (types/primitive_types.hpp)
using Int64 = std::int64_t;
using Int32 = std::int32_t;
using Float = float;
using Double = double;

// Containers use Int64 throughout
template <typename T>
class VecX { using size_type = Int64; ... };
```

原因：

- **符号转换安全**：在物理代码中混用 `size_t`（无符号）与 `Int64`（有符号）会产生没完没了的编译警告和微妙的 bug。
- **大规模支持**：超过 20 亿颗粒的 DEM 仿真需要 64 位索引。`int` 在约 21 亿处溢出。
- **一致性**：每个容器、每个循环计数器、每个数组索引都使用同一类型。无需在脑中切换上下文。

其代价是 `Int64` 对小索引占用更多内存，但在 DEM 代码库中，索引开销相对颗粒数据可以忽略不计。

### 1.2 自定义容器取代 STL

荷算重新实现了 `std::vector`（`VecX`）、`std::array`（`Array`）和 `std::unordered_map`（`FlatHashMap`），采用 `Int64` 尺寸并针对平凡类型进行优化：

| STL | 荷算 | 关键差异 |
|-----|----------|---------------|
| `std::vector<T>` | `VecX<T>` | `Int64` 尺寸；平凡类型走 `memcpy` 快速路径 |
| `std::array<T,N>` | `Array<T,N>` | `Int64` 尺寸；零尺寸特化 |
| `std::unordered_map` | `FlatHashMap` | 开放寻址、线性探测、0.9 负载因子 |

这不是“为了好玩而重新发明轮子”——每一个都服务于 STL 无法提供的特定性能或安全需求。

### 1.3 第三方依赖的封装模式

第三方库（Eigen、libigl、Cork、MPI、TetGen）从不直接在仿真代码中使用，而是封装在静态适配类之后：

```
Simulation code ──► phynexis::utils wrapper ──► Third-party library
     (Vec3d)           (EigenWrapper)            (Eigen::Vector3d)
```

这隔离了依赖边界。如果 Eigen 改变了 API，只有 `EigenWrapper` 需要更新。仿真代码处处使用 `Vec3d`。

### 1.4 I/O 边界处的类型擦除

序列化和 Python 绑定需要运行时类型信息。`ValueType` 枚举 + `void*` 分发把编译期类型桥接到运行时操作，而无需对整条 I/O 管线进行模板化。

---

## 2. 类型系统

### 2.1 VecX — 通用动态数组

`VecX<T>` 是荷算中使用最频繁的容器。它是 `std::vector<T>` 的直接替代品，但有两处关键差异：

```cpp
template <typename T>
class VecX {
  T* data_;
  Int64 size_;
  Int64 capacity_;
public:
  // STL-compatible interface: push_back, insert, erase, emplace_back, iterators
  // Fast path for trivially-copyable types
};
```

**关键行为**：

- `size_` 和 `capacity_` 使用 `Int64`——没有符号转换警告。
- 平凡可复制类型在 resize/重新分配时使用 `std::memcpy`，而非逐元素复制。
- 使用 `::operator new/delete` 获取裸内存，再用 placement-new 构造——精确控制构造函数何时运行。

这一点很重要，因为 DEM 数组常常是包含数百万元素的 `VecX<double>`。对大小为 1000 万的 `std::vector<double>` 执行 resize 会调用 1000 万次复制构造函数（即使对平凡类型也是如此）。`VecX` 使用 `memcpy`，完全避免了这一问题。

### 2.2 Array<T,N> — 带 Int64 的定长数组

`Array<T,N>` 类似 `std::array`，但使用 `Int64` 索引，并带有零尺寸特化：

```cpp
template <typename T, Int64 N>
class Array { T data_[N]; ... };

template <typename T>
class Array<T, 0> { /* no data member */ };
```

零尺寸数组用于模板元编程，并用作占位类型。该特化避免了 `T data_[0]` 带来的未定义行为。

### 2.3 具名小向量与矩阵

| 类型 | 字段 | 用例 |
|------|--------|---------|
| `Vec2<T>` | `x, y` | 二维位置、纹理坐标 |
| `Vec3<T>` | `x, y, z` | 三维位置、速度、力 |
| `Vec4<T>` | `w, x, y, z` | 四元数、齐次坐标 |
| `Vec6<T>` | `x0..x5` | 对称应力/应变张量 |
| `Mat2<T>` | `Vec2[2]` | 二维旋转矩阵 |
| `Mat3<T>` | `Vec3[3]` | 三维旋转/惯性张量 |

具名字段（`v.x` 而非 `v[0]`）使物理代码更易读。这些类型是普通结构体——无继承、无虚函数——因此可平凡复制且对 SIMD 友好。

与 `Array<T,N>` 的相互转换允许与操作定长数组的通用算法互操作。

### 2.4 ValueType — 运行时类型标签

`ValueType` 是编译期 C++ 类型与运行时反射之间的桥梁：

```cpp
enum class ValueType {
  Bool, Char, Int8, Int16, Int32, Int64,
  Float, Double, Unknown
};

template <typename T>
constexpr ValueType value_type_of() { /* if constexpr dispatch */ }

// Type-erased dispatch
void set_value(void* ptr, ValueType vt, const json& j);
```

使用者：

- `FieldFactory` —— 在运行时根据 `ValueType` 枚举创建 `Field<T>`。
- `BinaryPack` —— 在编译期不知道 `T` 的情况下序列化带类型的数据。
- Python 绑定 —— pybind11 类型转换。

---

## 3. 容器架构

### 3.1 ObjectPool — 基于句柄的对象池

`ObjectPool<T>` 是动态创建的仿真对象（颗粒、形状、接触）的内存分配策略。它使用空闲链表 + 基于代次的句柄：

```cpp
template <typename T>
class ObjectPool {
  struct Slot { T value; size_type epoch; bool alive; size_type next_free; };
  VecX<Slot> slots_;
  size_type free_list_head_;
public:
  Handle emplace(Args&&... args);
  void erase(Handle h);
  bool valid(Handle h) const;  // checks epoch match
};

struct Handle {
  Int64 index;
  Int64 epoch;
};
```

**基于代次的安全性**：槽位被释放时，其代次递增。一个陈旧的 `Handle`（指向已回收的槽位）会有 `epoch != slot.epoch`，因此 `valid()` 返回 `false`。这把 use-after-free 变成了可检测的错误，而不是静默的数据损坏。

**空闲链表**：分配与释放均为 O(1)。池内无堆碎片。

**紧凑重建**：`compact_rebuild()` 把所有活跃对象移到数组前部，并重建空闲链表。在大规模删除事件后占用率下降时很有用。

### 3.2 KeyedObjectPool — 命名 + 句柄访问

`KeyedObjectPool<Key,T>` 把 `ObjectPool<T>` 与一个 `std::unordered_map<Key, Handle>` 组合起来：

```cpp
template <typename Key, typename T>
class KeyedObjectPool {
  ObjectPool<T> pool_;
  std::unordered_map<Key, Handle> key_map_;
public:
  Handle find(const Key& key);    // O(1) hash lookup
  Handle emplace(const Key& key, Args&&... args);
  void erase_by_key(const Key& key);
  void erase_by_handle(Handle h);
};
```

`FieldManager` 用它把字段名映射到 `FieldBase*` 句柄。双重访问模式（设置时按名称，热循环中按句柄）是标准用法。

### 3.3 FlatHashMap — 缓存友好的哈希表

`FlatHashMap` 是自定义的开放寻址哈希表，采用线性探测：

```cpp
template <typename Key, typename Value, typename Hash = std::hash<Key>>
class FlatHashMap {
  VecX<bool> occupied_;
  VecX<Entry> entries_;
  Int64 size_;
  static constexpr double kMaxLoadFactor = 0.9;
};
```

设计选择：

- **独立的 `occupied_` 数组**：布尔数组对探测而言是缓存友好的。检查 16 个槽位的时间与检查 4 个完整 `Entry` 对象相当。
- **2 的幂容量**：基于掩码的索引计算（`hash & (capacity-1)`）比取模更快。
- **0.9 负载因子**：高于 `std::unordered_map` 的默认值（约 1.0），因为开放寻址在线性探测下到约 0.9 仍能优雅降级。

用于颗粒到单元的查找、形状注册表，以及任何 `std::unordered_map` 的指针追逐桶会拖慢性能的场景。

---

## 4. 并行抽象

并行层基于策略（policy-based）而非虚函数：

```cpp
// parallel/parallel.hpp
template <typename Backend = OmpBackend>
void parallel_for(Int64 begin, Int64 end, Func&& f);

template <typename Backend = OmpBackend, typename T>
T parallel_reduce(Int64 begin, Int64 end, T init, ReduceOp&& reduce, Func&& f);
```

| 后端 | 行为 |
|---------|----------|
| `OmpBackend` | 分发到 `#pragma omp parallel for` |
| `SeqBackend` | 串行循环——API 完全相同，不依赖 OpenMP |

后端是模板参数，而非运行时虚调用。这意味着：

- 热循环中没有虚分发开销。
- 无论是否使用 OpenMP，代码都能编译并运行。
- 切换后端只需修改一行模板实参。

`parallel_reduce` 采用标准模式：每个线程累加到一个局部变量，然后在临界区合并结果。这避免了归约目标上的伪共享。

---

## 5. 序列化：BinaryPack

`BinaryPack` 是所有荷算数据的统一序列化容器。它以两种模式运行：

```cpp
class BinaryPack {
  enum class Mode { Blob, Object };
  Mode mode_;
  // Blob mode: raw VecX<char> buffer
  // Object mode: ordered key-value list of nested BinaryPacks
};
```

| 模式 | 用例 | 结构 |
|------|----------|-----------|
| `Blob` | 扁平数组（Field<T> 数据、VecX<double>） | 裸字节缓冲区 |
| `Object` | 结构化数据（Shape、Manager 元数据） | 具名字段，每个都是嵌套的 BinaryPack |

**为什么采用双模式设计？** 扁平数据（1000 万个 double）不应承担具名字段的开销。结构化数据（一个包含 20 个属性的形状）需要名称以实现前向兼容。BinaryPack 同时处理两者，而无需两套独立的序列化系统。

`Field`、`Shape`、`FieldManager` 和 `Scene` 之间统一的 `to_binary()` / `from_binary()` 协议都以 `BinaryPack` 作为交换格式。JSON 转换（`binary_json_convert.hpp`）使二进制数据可以进行人类可读的调试。

---

## 6. 几何：Shape 架构

### 6.1 Shape 基类

`Shape` 是荷算中所有几何对象的多态基类：

```cpp
class Shape {
  Tag tag_;           // Geometry family (Sphere, Trimesh, etc.)
  Feature features_;  // Capability bitmask (convex, implicit, SDF, neural, ...)
  Double size_;
  Double volume_;
  Mat3d inertia_;
  VecX<Vec3d> surface_nodes_;
public:
  virtual Double signed_distance(const Vec3d& point) = 0;
  virtual Vec3d support_point(const Vec3d& dir) = 0;
  virtual void get_bounding_box(AABB& box) = 0;
  // ...
};
```

**特性标志**（`convex`、`implicit`、`sdf`、`neural`）允许在无需 RTTI 的情况下进行求解器分发。接触求解器可以检查 `if (shape->has_feature(Feature::Convex))`，而不是 `dynamic_cast<Sphere*>(shape)`。这既更快又更易扩展。

**表面节点**（`surface_nodes_`）支持节点到表面的接触模型。形状会预计算一组表面采样点用于接触检测。

### 6.2 ShapeRegistry + ShapeFactory

形状创建基于工厂并支持自动注册：

```cpp
// shape/factory.hpp
class ShapeRegistry {
  static ShapeRegistry& instance();  // Meyers singleton
  std::unordered_map<String, std::function<Shape*(const json&)>> factories_;
};

#define REGISTER_SHAPE(name, Class) \
  static bool _shape_reg_##Class = \
    ShapeRegistry::instance().register_factory(name, [](const json& j){ return new Class(j); });
```

新增形状类型只需包含对应头文件——无需修改核心代码。`REGISTER_SHAPE` 宏在静态初始化期运行，在 `main()` 之前填充注册表。

---

## 7. 日志：Console

console 系统是基于自定义 `std::streambuf` 构建的、感知 MPI 的日志层：

```cpp
class LoggerStreambuf : public std::streambuf {
  // Buffers output until sync()
  // On sync: prefix with [timestamp] [level], then write
};

namespace console {
  extern std::ostream debug;
  extern std::ostream info;
  extern std::ostream warning;
  extern std::ostream error;
  // _all variants write from all MPI ranks
}
```

**MPI 模式**：

- `ONLY_MASTER`（默认）：仅 rank 0 写入。其他 rank 缓冲后丢弃。
- `ALL_WITH_RANK`：每个 rank 都写入，并加上 `[rank N]` 前缀。

streambuf 方案意味着你像使用 `std::cout` 一样写 `console::info << "step=" << step << std::endl`。前缀注入是透明的。

---

## 8. 封装模式详解

第三方库封装遵循一致的模式：

| 封装 | 第三方库 | 职责 |
|---------|------------|------|
| `EigenWrapper` | Eigen | 稠密线性代数、SVD、特征值分解 |
| `IGLWrapper` | libigl | 网格处理、SDF、抽稀、凸包、marching cubes |
| `CorkWrapper` | Cork | 布尔 CSG 操作（并、交、差、异或） |
| `MPIWrapper` | MPI C API | 类型安全、对 `Int64` 友好的集合操作封装 |
| `TetGenWrapper` | TetGen | 四面体网格生成 |

每个封装都是一个静态方法类（无实例、无状态）。模式如下：

```cpp
// Public API uses phynexis types
static VecX<Vec3d> compute_sdf(const VecX<Vec3d>& verts, const VecX<Vec3i>& faces,
                                const VecX<Vec3d>& query_points);

// Implementation converts to third-party types internally
Eigen::MatrixXd V = to_eigen(verts);
Eigen::MatrixXi F = to_eigen(faces);
// ... call libigl ...
return from_eigen(result);
```

这在文件层面隔离了依赖。不需要 SDF 的代码不会包含 `igl_wrapper.hpp`，也不会链接 libigl。

---

## 9. 设计决策

### 9.1 为什么把 `std::vector` 重新实现为 `VecX`？

三个原因：

1. **Int64 尺寸**——`std::vector` 使用 `size_t`，它无符号且依赖平台。
2. **平凡类型快速路径**——`VecX` 对平凡类型的 resize/重新分配使用 `memcpy`。`std::vector` 会对每个元素执行复制构造。
3. **构造控制**——placement-new 意味着我们精确控制构造函数何时运行。这对默认构造代价高昂的大数组很重要。

### 9.2 为什么使用基于代次的句柄而不是裸指针或 shared_ptr？

| 方案 | 问题 |
|----------|---------|
| 裸指针 | 在池重新分配或槽位复用后悬垂 |
| `shared_ptr` | 引用计数开销；双向链接导致循环引用 |
| 代次句柄 | O(1) 分配/释放、可检测陈旧引用、无引用计数开销 |

`ObjectPool` 面向高频创建/销毁模式（DEM 中的颗粒增删）。`shared_ptr` 会带来随颗粒数量线性增长的内存和缓存开销。

### 9.3 为什么使用开放寻址的 `FlatHashMap` 而不是 `std::unordered_map`？

`std::unordered_map` 使用分离链接（桶数组 + 节点链表）。每个节点都是独立的堆分配。对于小键值对（例如 `Int64 → Int64`），节点开销占据内存使用的主导地位，缓存未命中会摧毁性能。

`FlatHashMap` 把所有内容存储在单个连续数组中。线性探测意味着一条缓存行可容纳多个候选槽位。对于 DEM 单元查找（频繁、小载荷），这快 2-5 倍。

### 9.4 为什么使用 `HUGE_VALUE = 1e300` 而不是 `std::numeric_limits<double>::infinity()`？

无穷大无法序列化为 JSON。`HUGE_VALUE` 是“对物理足够大、对 JSON 足够小”的值。用于距离查询中需要“无接触”哨兵值的场景。

### 9.5 为什么 `normalize` 使用确定性回退而不是断言？

```cpp
Vec3d normalize(const Vec3d& v) {
  Double n = norm_l2(v);
  if (n < EPSILON) return {1.0, 0.0, 0.0};  // deterministic fallback
  return v / n;
}
```

DEM 接触代码可能产生零长度向量（例如完全对齐的颗粒）。在断言处崩溃会带来鲁棒性问题。确定性回退（`[1,0,0]`）让仿真继续运行，同时产生可预测（尽管物理上不正确）的结果，下游检查可以捕获这些结果。

### 9.6 为什么在 `Shape` 上使用特性标志而不是 RTTI？

`dynamic_cast` 需要 RTTI 和虚表查找。特性标志只需一次位掩码比较：

```cpp
// With RTTI
if (dynamic_cast<const Sphere*>(shape)) { /* sphere-specific */ }

// With feature flags
if (shape->has_feature(Feature::Convex | Feature::Implicit)) { /* convex-implicit solver */ }
```

特性标志还支持按能力而非类型进行多态分发。一个神经 SDF 形状和一个解析超二次曲面形状都带有 `Feature::Implicit`——同一个求解器可以在不知道它们具体类型的情况下处理两者。

---

## 10. 代码导航指南

| 想了解…… | 从这里开始 |
|----------------------|-----------|
| VecX 如何避免 vector 开销 | `types/vecx.hpp` → reallocate / grow |
| ObjectPool 代次如何工作 | `types/object_pool.hpp` → `emplace()` / `erase()` |
| FlatHashMap 如何探测 | `types/flat_hash_map.hpp` → `find()` |
| ValueType 如何桥接类型 | `types/value_type.hpp` → `value_type_of<T>()` |
| BinaryPack 双模式如何工作 | `serde/binary_pack.hpp` → `Mode` 枚举 |
| 并行后端如何选择 | `parallel/parallel.hpp` → `parallel_for` 模板 |
| Shape 特性如何分发 | `shape/shape.hpp` → `Feature` 枚举 |
| 自动注册如何工作 | `shape/factory.hpp` → `REGISTER_SHAPE` 宏 |
| MPI 如何封装 Int64 | `wrappers/mpi_wrapper.hpp` → `allgather()` |
| console 如何加前缀 | `console.hpp` → `LoggerStreambuf::sync()` |
