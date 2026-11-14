---
title: "架构与开发"
---

本指南面向扩展或维护**荷算仿真引擎**（C++ 核心与 pybind11 层）的开发者。它假定你已获得授权的荷算**源码树**，而非本仓库——本仓库仅托管公开文档站点。

### 代码架构

荷算由多个模块化的 C++ 库组成，并通过 pybind11 提供 Python 绑定。核心模块包括：

| 面向用户 / Python | 内部库（本源码树） |
|---------------------|--------------------------------|
| DEM / **`phynexis.netdem`** | `dem`、`domain`、`scene`、`shape`、`modifier`、`mpi` |
| FEM / **`phynexis.netfem`** | `fem` |
| CFD–DEM / **`phynexis.cfddem`** | 流体–颗粒耦合栈（配合 OpenFOAM） |
| 近场动力学 / **`phynexis.peridigm`** | `peridigm` |
| ML 辅助 / **`phynexis.ml`** | `mlpack` 及相关神经网络钩子 |

| 模块 | 职责 |
|--------|---------------|
| `dem` | 接触检测、接触模型、DEM 求解器、时间积分 |
| `domain` | 空间分解、链式单元管理、MPI 区域划分 |
| `scene` | 颗粒与墙体容器、形状注册表、接触模型表 |
| `shape` | 几何形状模板与碰撞查询 |
| `modifier` | 外力、数据输出、边界控制、自定义回调 |
| `mpi` | rank 间颗粒与接触数据交换 |
| `fem` | 有限元网格划分与可变形体力学 |
| `peridigm` | 用于断裂的近场动力学库 Peridigm 的接口 |
| `mlpack` | 神经接触与形状模型的机器学习封装 |
| `pybind` | 将 C++ 类暴露给 `phynexis` 的 Python 绑定层 |

#### 仿真生命周期

一次典型的 DEM 仿真循环如下：

1. **前置修饰器执行** —— 重力、速度指定以及其他外部修饰器。
2. **幽灵颗粒交换** —— MPI rank 识别跨越边界的颗粒，并向邻居发送代理。
3. **链式单元更新** —— 重建空间哈希网格；对颗粒和幽灵分箱。
4. **接触检测** —— 遍历相邻单元对；初始化新接触、更新已有接触。
5. **力计算** —— 接触模型根据几何重叠计算力和力矩。
6. **幽灵接触回传** —— 把代理接触上的力发回给拥有方 rank。
7. **运动积分** —— 牛顿-欧拉方程更新速度与位置。
8. **区域迁移** —— 已离开本 rank 区域的颗粒被发送给新的拥有者。
9. **后置修饰器执行** —— 数据输出、断裂分析以及自定义回调。
10. **幽灵清理** —— 移除不活跃的幽灵颗粒和陈旧接触。

### 编码规范

我们遵循 [Google C++ Style Guide](https://google.github.io/styleguide/cppguide.html)，并附加以下项目专属约定。

#### 命名

| 实体 | 约定 | 示例 |
|--------|-----------|---------|
| 文件 | `snake_case`，扩展名为 `.hpp`/`.cpp` | `particle.hpp`、`contact_pp.cpp` |
| 变量 | `snake_case` | `dir_n`、`time_step` |
| 类 / 结构体 | `PascalCase` | `DataDumper`、`ContactSolver` |
| 宏 | `ALL_CAPS` | `PI`、`DEM_DEBUG` |
| 缩写 | 下一个词首字母大写 | `GJKsolver`、`DEMgjk` |

#### 注释与文档

- 在头文件中为公开 C++ 类写文档；本站不发布 C++ API 参考。
- 类的块注释：
  ```cpp
  /** Brief description of the class. */
  ```
- 行内注释：
  ```cpp
  /// Brief description of the member
  ```
- 在适当处使用 `@todo`、`@warning`、`@bug`。

#### 格式

- 使用项目 `.clang-format` 文件配合 [clang-format](https://clang.llvm.org/docs/ClangFormat.html)。
- 类型明显时，局部变量优先使用 `auto`。
- 未被修改的参数标记为 `const`。
- 只读对象按 `const` 引用传递；可能被修改的对象按指针传递。
- 优先使用 C++ 标准库头文件（`<cmath>`）而非 C 头文件（`<math.h>`）。
- **不要**在核心引擎中使用智能指针（`std::unique_ptr`、`std::shared_ptr`）。
- **绝不**在头文件中使用 `using namespace`。

#### 内存管理

荷算在性能关键的代码路径中使用裸指针和手动内存管理。新增类时：

- 由 `Scene` 拥有的对象（颗粒、墙体、形状）由场景内部容器管理。
- 修饰器和外部对象应在栈上分配，或由调用方管理。
- 在非场景代码中，`new` 必须始终与显式的 `delete` 配对。

### 性能剖析

在 Linux 上使用 `perf` 进行性能剖析：

```bash
sudo perf stat build/bin/your_binary
sudo perf record -e task-clock -g build/bin/your_binary
sudo perf report -i perf.data
```

火焰图可视化：

```bash
git clone --depth 1 https://github.com/brendangregg/FlameGraph.git
sudo perf script > out.perf
FlameGraph/stackcollapse-perf.pl out.perf > out.folded
FlameGraph/flamegraph.pl out.folded > out.svg
```

### 添加新特性

扩展荷算时：

1. **新形状**：在 `src/shape/` 中实现 `Shape` 接口，添加碰撞查询，并在 pybind 层注册。
2. **新接触模型**：继承 `ContactModel`，实现力计算，并加入场景的模型表。
3. **新修饰器**：继承 `Modifier`，重写 `Execute()`，并绑定到修饰器管理器。
4. **Python 暴露**：遵循 [Pybind11 绑定约定](dev-pybind-styles.md)。

所有新代码必须在 `-Wall -Wextra` 下无警告编译，并通过 **荷算源码仓库根目录**的现有测试套件（路径可能因分支而异）：

```bash
./scripts/run_tests.sh
```

### 相关文档

- [Fields 模块设计](dev-design/fields.md) —— 数据结构、模式展开、SOA 存储，以及管理器/视图架构
- [Utils 模块设计](dev-design/utils.md) —— 类型系统、容器、序列化、几何抽象以及封装模式
- [Parsim 模块设计](dev-design/parsim.md) —— 计算图、基于阶段的算子、区域分解以及 MPI 并行化
- [Pybind11 绑定约定](dev-pybind-styles.md) —— 如何把新类型暴露给 Python
- [Docker 与 HPC](docker-hpc.md) —— 容器与集群
- [开发者工具](computer-tips.md) —— GitHub CLI、代理、工作站配置
- C++ 类参考：请阅读授权源码树的头文件；本站只发布 Python API。
