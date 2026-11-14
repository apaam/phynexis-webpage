---
title: "Parsim 模块设计"
sidebar_label: "Parsim 设计"
---

`phynexis::parsim`（Parallel Simulation，并行仿真）是荷算的核心仿真框架。它不是一个物理模型——它是编排层，定义了仿真如何组织、执行和并行化。所有领域相关模块（DEM、FEM、CFD-DEM、近场动力学）都构建在 parsim 之上。

本文说明计算图模型、基于阶段的算子系统、区域分解，以及使领域扩展成为可能的延迟初始化模式。

---

## 1. 核心设计原则

### 1.1 计算图模型：G = (V, E, H)

荷算中的每个仿真都表示为一个计算图：

| 组成 | 符号 | 含义 | 示例 |
|-----------|--------|---------|---------|
| NodeSet | V | 物理实体 | 颗粒、墙体、FEM 节点 |
| EdgeSet | E | 成对相互作用 | 接触、键合、排斥力 |
| HyperEdgeSet | H | 多节点单元 | FEM 四面体、约束 |

该图是**纯结构**的——不包含任何仿真逻辑。所有物理都实现为读取并修改该图的**算子**。这种分离使框架与领域无关：同一套图基础设施服务于 DEM（颗粒 + 接触）、FEM（节点 + 单元）以及混合仿真。

### 1.2 基于阶段的算子系统

仿真执行不是硬编码为一系列函数调用，而是**算子管线**：

```
Simulator.step():
  for phase in pipeline:
    for operator in operators_for(phase):
      operator.execute(phase)
```

每个算子注册它所关心的阶段。管线是一个可配置的 `VecX<PhaseId>`。领域相关模块可以插入自定义阶段（例如 MPI 交换、接触模型求解），而无需修改核心框架。

### 1.3 纯数据容器，逻辑在算子中

`ComputationalGraph`、`NodeSet`、`EdgeSet` 和 `HyperEdgeSet` 只是数据容器。它们拥有用于 SoA 存储的 `FieldManager`、用于 ID 分配的 `IdPool`，以及用于几何目录的 `ShapeStore`——但它们对重力、接触力或时间积分一无所知。

所有仿真逻辑都位于算子中（`Integrator`、`Gravity`、`RepulsionForce`、`MpiExchanger` 等）。这是框架层面的**策略模式**：parsim 提供舞台，算子完成演出。

### 1.4 延迟初始化

`Simulator` 使用延迟初始化模式，允许领域相关的派生类注入自己的 `Context` 和 `Solver` 类型：

```cpp
class Simulator {
  Simulator(DeferredSimulatorInit);  // base ctor: no bootstrap
  virtual void init();               // virtual: derived class overrides
protected:
  virtual Context* create_context() = 0;  // netdem::Scene, netfem::MeshContext, etc.
  virtual Solver* create_solver() = 0;    // DEMSolver, FEMSolver, etc.
};
```

`netdem::Simulator` 派生自 `parsim::Simulator`，并重写 `create_context()` 以返回一个 `Scene`（一个带有 DEM 专属资源（如接触模型表）的 `Context`）。基类无法知道 `Scene` 的存在——延迟初始化打破了这种循环依赖。

---

## 2. 类架构

### 2.1 顶层：Simulator

```
Simulator
├── Config { time_step, end_time, max_steps, gravity }
├── MPIRuntime              # MPI comm, rank, size
├── Context (unique_ptr)    # Resource container
│   ├── ComputationalGraph
│   ├── DomainSystem
│   ├── SimulationState
│   ├── SpatialIndex
│   └── [extensible resources]
└── Solver (unique_ptr)     # Phase pipeline executor
    ├── OperatorSystem
    ├── PhaseRegistry
    ├── StepPipeline
    └── ParsimProfiler
```

`Simulator` 是面向用户的 API。一个典型的 DEM 仿真：

```cpp
auto sim = netdem::Simulator(config);
sim.context().graph().nodes().emplace(particle_data);
sim.context().graph().edges().emplace(contact_data);
sim.init();
for (int i = 0; i < max_steps; ++i) {
  sim.step();
}
```

### 2.2 Context — 资源容器

`Context` 是一个带类型化访问器的 `KeyedObjectPool<std::string, ContextResource>`：

```cpp
class Context {
  KeyedObjectPool<String, ContextResource> resources_;
public:
  ComputationalGraph& graph() { return *ensure_resource<ComputationalGraph>("graph"); }
  DomainSystem& domain() { return *ensure_resource<DomainSystem>("domain"); }
  SimulationState& state() { return *ensure_resource<SimulationState>("state"); }
  // ...
};
```

默认资源通过 `ResourceRegistry` 自动创建（静态工厂 + `REGISTER_DEFAULT_RESOURCE` 宏）：

| 键 | 资源类型 | 用途 |
|-----|--------------|---------|
| `"graph"` | `ComputationalGraph` | V/E/H 数据 |
| `"domain"` | `DomainSystem` | 区域分解 |
| `"state"` | `SimulationState` | 步序号、物理时间 |
| `"spatial_index"` | `SpatialIndex` | 邻居查询 |

基于池的设计意味着无需修改 `Context` 即可新增资源。`ensure_resource<T>(key)` 在资源不存在时惰性创建它。

### 2.3 ComputationalGraph

```cpp
class ComputationalGraph : ContextResource {
  NodeSet nodes_;           // V
  EdgeSet edges_;           // E
  HyperEdgeSet hyper_edges_; // H
  ShapeStore shape_store_;   // Shared shape catalog
};
```

**ShapeStore** 是 `Shape*` 对象的 `KeyedObjectPool`。节点通过句柄（而非指针或副本）引用形状，因此一个球体形状可以被 100 万个颗粒共享，而不必有 100 万份网格数据副本。

### 2.4 SetBase — 生命周期管理

所有图集合（`NodeSet`、`EdgeSet`、`HyperEdgeSet`）都继承自 `SetBase`：

```cpp
class SetBase {
protected:
  FieldManager field_manager_;   // SoA field storage
  IdPool id_pool_;               // MPI-safe ID allocation
  SetView set_view_;             // (id, alive, epoch) lifecycle slots
  FlatHashMap<Int64, Int64> id_to_index_map_;  // O(1) id → slot lookup
};
```

**MPI 安全的 ID**：`IdPool` 把 ID 编码为 `(process_id << 48) | local_id`。本地位 ID 占 48 位、进程 ID 占 16 位，每个 MPI rank 可独立分配多达 2^48 个 ID——ID 分配无需通信。ID 仅在同一进程内回收。

**生命周期槽位**：每个实体都有 `(id, alive, epoch)` 字段：

- `id` —— 全局唯一标识符
- `alive` —— 布尔值，false 表示逻辑删除（压缩时槽位复用）
- `epoch` —— 代次计数器，用于检测陈旧引用

**O(1) 查找**：`id_to_index_map_` 提供快速的 ID 到槽位转换。这对边的构建至关重要（边存储节点 ID 而非索引，因为索引在压缩时会改变，而 ID 稳定）。

### 2.5 基于阶段的算子系统

#### PhaseRegistry

标准阶段为保留阶段（0–9）。自定义阶段从 10 开始：

| 阶段 | ID | 用途 |
|-------|-----|---------|
| PreStep | 0 | 步前进之前的准备 |
| PreBoundary | 1 | 边界条件准备 |
| PostBoundary | 2 | 边界条件施加 |
| PreInteraction | 3 | 相互作用检测准备 |
| PostInteraction | 4 | 相互作用检测 |
| PreForces | 5 | 力计算准备 |
| PostForces | 6 | 力计算 |
| PreIntegration | 7 | 积分准备 |
| PostIntegration | 8 | 积分 |
| PostStep | 9 | 清理 / 输出 |

自定义阶段（示例）：

- `MpiPreIntegrationWeightedAverage`（10）—— 幽灵节点加权平均
- `MpiPostIntegrationExchange`（11）—— 积分后 MPI 交换

#### BaseOperator

算子在构造函数中注册阶段处理器：

```cpp
class Gravity : public BaseOperator {
  Gravity() {
    register_phase_handler(phases::PostForces, "apply_gravity",
                           [this]() { execute_apply_gravity(); });
  }
  void execute_apply_gravity() {
    // Read mass from NodeSet, write force to NodeSet
  }
};
```

`execute(PhaseId)` 对处理器执行 O(1) 的索引式分发。每个阶段没有虚函数调用——处理器存储在一个以阶段 ID 索引的 `VecX<std::function>` 中。

#### OperatorSystem

在 `KeyedObjectPool` 中管理算子，并按标签建立索引。在每个阶段内，算子按 `order`（优先级）排序。`timing_map_` 预计算了哪些算子在哪个阶段运行，因此 `execute(phase)` 不扫描所有算子——只遍历相关子集。

### 2.6 Solver::step() 执行

```cpp
void Solver::step() {
  flush_config_if_stale();           // Propagate config changes once
  for (PhaseId phase : pipeline_) {  // 10 phases by default
    ops_.execute(phase);              // Run phase handlers
  }
  context_->state().advance(time_step_);  // Increment step, time
}
```

**配置陈旧检查**：`Simulator` 和 `Solver` 跟踪 `config_last_pushed_`。修改配置（例如重力、时间步）不会立即传播。`flush_config_if_stale()` 每步施加一次变更，从而批量合并多个配置更新。

### 2.7 DomainSystem — 区域分解

```cpp
class DomainSystem : ContextResource {
  Config config_;                    // domain_bound, decomposition strategy
  VecX<BoundingBox> subdomain_bounds_;  // Per-rank bounding box
  Int64 self_rank_;
  Int64 total_ranks_;
public:
  Int64 get_overlapped_subdomain(const Vec3d& pos);
  VecX<Int64> get_overlapped_other_subdomains(const BoundingBox& bbox);
  bool is_judge_domain(const BoundingBox& a, const BoundingBox& b);
};
```

**判定区域（judge domain）**：对于两个包围盒 A 与 B 之间的成对相互作用，只有包含“判定点”的子区域会计算该相互作用。判定点是两个最小角的逐分量最大值：

```
judge_point = max(A.min, B.min)  // componentwise
owner = domain_system.get_overlapped_subdomain(judge_point)
```

这保证每对相互作用恰好由一个 rank 计算——既不重复，也不遗漏。

**子区域重叠**：`get_overlapped_other_subdomains(bbox)` 返回子区域与给定包围盒重叠的所有 rank。用于确定哪些 rank 需要某个颗粒的幽灵副本。

### 2.8 SpatialIndex — 邻居查询

`SpatialIndex` 是抽象接口。默认实现是 `UniformGridIndex`：

```cpp
class UniformGridIndex : SpatialIndex {
  Vec3d corner_;      // Grid origin
  Vec3d spacing_;     // Cell size
  Vec3i dim_;         // Grid dimensions
  FlatArray3D<VecX<Int64>> cells_;  // Cell → node indices
};
```

由 `RepulsionEdgeBuilder` 用于查找候选的相互作用节点对。网格由 `UniformGridIndexBuilder` 算子每步重建（或增量更新）。

---

## 3. MPI 并行化

### 3.1 幽灵克隆

parsim 中的 MPI 交换采用**幽灵克隆**模式：

1. 靠近子区域边界的节点（颗粒）被识别为需要在相邻 rank 上建立幽灵副本。
2. 拥有该节点的 rank 把其数据发送给重叠的 rank。
3. 接收方 rank 把该节点插入本地 `NodeSet`，标记为 `alive = GhostCloned`，并附带一个权重因子。
4. 力计算之后，幽灵克隆把加权值回馈给原始节点。
5. `MpiExchanger` 在自定义阶段（10 和 11）运行，对幽灵贡献做平均并交换更新后的状态。

### 3.2 MpiExchanger

实现 `IExchangeAdapter` 接口：

```cpp
class MpiExchanger : BaseOperator, IExchangeAdapter {
  void gather(Int64 target_rank, VecX<char>& buffer);   // Pack local nodes
  void merge(Int64 source_rank, const VecX<char>& buffer); // Receive, mark GhostCloned
  void run_exchange();                                      // Non-blocking MPI send/recv
};
```

交换使用单一 MPI 标签以及非阻塞的 `MPI_Isend`/`MPI_Irecv`。积分之后，根据幽灵节点当前位置与子区域边界的关系，重新分类它们（活跃 vs. 幽灵）。

---

## 4. Parsim 中的 SoA + Schema + View

parsim 一致地使用 fields 模块的三层模式：

```
Schema (compile-time)          BoundLayout (runtime)          View (typed access)
    |                                |                              |
NodeKinematicsSchema              layout.bind(manager)      NodeKinematicsView
  - position (vec3)                → position.x, .y, .z      → view.pos(i)
  - velocity (vec3)                → velocity.x, .y, .z      → view.vel(i)
  - force (vec3)                   → force.x, .y, .z         → view.force(i)
```

模式定义位于 `parsim/schema/`。视图位于 `parsim/views/`。模式如下：

1. Schema 定义逻辑字段布局（例如 `NodeKinematicsSchema` = position + velocity + force）。
2. `ensure_fields(schema)` 在 `NodeSet` 的 `FieldManager` 中创建缺失字段。
3. `BoundLayout` 把模式槽位解析为实际的 `FieldBase*` 句柄。
4. `CachedView` 在布局变化时惰性重建类型化视图。

这与 [Fields 模块设计](fields.md) 中描述的是同一模式，只不过应用于仿真实体而非通用数据数组。

---

## 5. 与其他模块的集成

### 5.1 netdem（DEM 特化）

```
netdem::Simulator ──► parsim::Simulator
  create_context() ──► Scene (has contact model table)
  create_solver() ──► DEMSolver (adds contact resolution)

Scene ──► parsim::Context
  + contact_model_table
  + wall_manager
  + particle_group_manager
```

`DEMSolver` 通过接触模型管理扩展了 `Solver`。阶段管线在 `PostInteraction` 和 `PostForces` 阶段加入 DEM 专属算子（`ContactDetector`、`ContactResolver`）。

### 5.2 fields（数据层）

每个 `SetBase` 都拥有一个 `FieldManager`。所有节点/边/超边数据都以 SoA 字段存储。模式/视图系统为这些数据提供类型化、零开销的访问。

### 5.3 utils（基础设施）

- `KeyedObjectPool` —— Context 资源、OperatorSystem、ShapeStore
- `FlatHashMap` —— id 到索引的映射
- `BinaryPack` —— 检查点/重启动序列化
- `MPIWrapper` —— 类型安全的 MPI 集合操作
- `BoundingBox`、`Vec3d` —— 几何原语

---

## 6. 设计决策

### 6.1 为什么采用计算图而不是场景层次结构？

场景层次结构（例如 `Scene` 拥有 `Particles`，`Particles` 拥有 `Contacts`）把实体关系硬编码了。图模型（V/E/H）更灵活：

- 同一套基础设施用于 DEM（颗粒 + 接触）、FEM（节点 + 单元）以及混合仿真。
- 边可以表示任何成对相互作用——接触、键合、弹簧、约束。
- 超边无需特殊处理即可支持任意多节点单元。

其代价是样板代码略多（使用图集合而非直接的 `particles_` 向量），但这种灵活性在多物理场耦合中值得。

### 6.2 为什么采用基于阶段的算子而不是硬编码的步进函数？

硬编码的 `step()` 大致如下：

```cpp
void step() {
  apply_boundary_conditions();
  detect_contacts();
  compute_forces();
  integrate();
}
```

这对简单 DEM 可行，但当出现以下需求时会失效：

- 你需要在力计算与积分之间进行 FEM 刚度矩阵组装。
- 你需要在管线中的特定位置进行 CFD-DEM 耦合。
- 你需要自定义的输出或分析算子。

基于阶段的算子让领域相关模块可以在任意位置插入逻辑，而无需修改核心循环。管线是数据（`VecX<PhaseId>`），而不是代码。

### 6.3 为什么采用 MPI 安全的 ID 而不是全局 ID 分配？

全局 ID 分配需要在每次创建实体时执行一次 MPI_Allreduce 或集中式计数器——对于颗粒频繁创建/销毁的动态仿真而言，这是一个同步瓶颈。`(process_id << 48) | local_id` 编码让每个 rank 拥有 2^48 个独立 ID，且零通信。

48 位本地 ID 上限意味着单个 rank 最多可拥有约 281 万亿个实体。对于每个 rank 有 100 万颗粒的典型 DEM 仿真而言，这实际上是无上限的。

### 6.4 为什么采用判定区域而不是空间哈希来做相互作用分配？

空间哈希根据几何位置分配相互作用。判定区域使用一条确定性规则（最小角的逐分量最大值），它：

- 不需要额外的数据结构。
- 是对称的：两个 rank 计算出相同的判定点。
- 保证每对相互作用恰好只有一个所有者。

其代价是，如果相互作用聚集在子区域边界附近，可能出现负载不均衡。对大多数 DEM 仿真而言这是可接受的，因为颗粒运动动态地分散了相互作用。

### 6.5 为什么采用延迟初始化而不是模板参数？

另一种设计是把 `Simulator` 对 `ContextT` 和 `SolverT` 进行模板化：

```cpp
template <typename ContextT, typename SolverT>
class Simulator { ... };
```

这避免了虚函数调用，但会急剧膨胀编译时间和二进制体积。延迟初始化使用虚工厂方法（`create_context()`、`create_solver()`），在初始化时只进行一次虚调用。热路径（`step()`）没有虚分发——算子以 `std::function` 回调的形式存储，通过函数指针内联。

### 6.6 为什么采用带权平均的幽灵克隆而不是力回传？

并行颗粒方法的两种常见 MPI 模式：

| 模式 | 工作方式 | 代价 |
|---------|-------------|-----------|
| 力回传 | 在幽灵上计算力，再把力发回给拥有者 | 需要交换力数据，对多体力而言较复杂 |
| 幽灵克隆 + 加权平均 | 每个 rank 为幽灵计算完整状态，之后对状态做平均 | 对复杂相互作用更简单，但会重复计算 |

parsim 采用幽灵克隆，因为：

- 它可以推广到任何相互作用类型（不仅仅是成对力）。
- 它能自然处理约束方程和隐式求解器。
- 重复计算通常只占总工作量的一小部分（幽灵仅是边界上的颗粒）。

---

## 7. 代码导航指南

| 想了解…… | 从这里开始 |
|----------------------|-----------|
| 步进循环如何工作 | `simulator/solver.cpp` → `step()` |
| 算子如何注册阶段 | `operators/base_operator.hpp` → `register_phase_handler()` |
| 图如何存储数据 | `graph/computational_graph.hpp` → `NodeSet`、`EdgeSet` |
| ID 如何分配 | `utils/id_pool.hpp` → `allocate()` |
| 区域分解如何工作 | `context/domain_system.hpp` → `is_judge_domain()` |
| MPI 交换如何工作 | `operators/mpi_exchanger.hpp` → `run_exchange()` |
| 空间索引如何工作 | `context/uniform_grid_index.hpp` → `query()` |
| 模式如何绑定到字段 | `schema/node_kinematics_schema.hpp` + `views/node_kinematics_view.hpp` |
| 延迟初始化如何工作 | `simulator/simulator.hpp` → `DeferredSimulatorInit` |
| 配置如何传播 | `simulator/solver.hpp` → `flush_config_if_stale()` |
