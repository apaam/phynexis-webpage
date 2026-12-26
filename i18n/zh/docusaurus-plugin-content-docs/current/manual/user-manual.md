---
title: "荷算概览"
---

荷算（Phynexis）是一款物理保真、面向真实工程的高性能 C++ 颗粒引擎，用于颗粒与颗粒材料的计算力学。它将离散元方法（DEM）模拟、CFD-DEM 流体–颗粒耦合以及机器学习加速统一在单一框架之下，可从桌面工作站扩展到 HPC 集群。这一框架的通用入口是 **parsim** 并行仿真层：把一次仿真描述为场景图，由算子驱动各求解器——Python 接口正是建立在这一抽象之上。

### 核心模块

| 模块 | 描述 |
|--------|-------------|
| **parsim** | 并行仿真框架：场景图、算子与求解器调度，各方法模块都接入其中；也是 Python 接口的统一入口。 |
| **NetDEM** | 离散元求解器，支持球体、GJK 与有符号距离场（SDF）接触算法，可处理任意颗粒形状。支持 OpenMP/MPI 混合并行。 |
| **CFDDEM** | 耦合 CFD-DEM 求解器（hybridCFDdem、interIBdem、semiResolvedCFDdem），用于流体–颗粒相互作用，基于 OpenFOAM 构建。 |
| **Peridigm** | 基于近场动力学的颗粒破碎分析，采用水平集域分裂进行碎片重建。 |
| **FEM** | 有限元模块，用于可变形颗粒与薄膜，采用 neo-Hookean 本构模型。 |
| **ML Interface** | PyTorch 集成，用于基于神经网络的形状表示（NetSDF、NetSPF）以及带 GPU 加速的 ANN 接触求解器。 |

上表以**能力为导向**。Python 中的导入路径遵循 **`phynexis.<submodule>`** 命名（`netdem`、`cfddem`、`netfem` 等）——权威的子模块列表及其在本网站上的覆盖情况请参见 **[Python API 概览](../python-api/index.md)**。

### 支持的颗粒形状

荷算支持一整套颗粒几何表示：

- **解析式**：球体、椭球、圆柱、平面、三角形
- **参数化**：多超椭球、多超二次曲面、球谐函数
- **基于网格**：三角网格（STL/OFF）、水平集
- **神经**：NetSDF、NetSPF（学习得到的隐式表示）

### 站点布局

**Docs**（页头）打开[手册首页](index.md)。使用侧栏进行完整导航；[安装](installation.md)通常是你下一步进行环境配置的入口。

**使用荷算** — 安装完成后：[基础用法](basic-usage.md)、[荷视（Phynexis Viewer）](viewer.md)、[ParaView](paraview-rendering.md)、[CFD–DEM 耦合](cfddem-simulation.md)、[重启动与检查点](tips/read-restart.md)，以及 [Python API](../python-api/index.md)（也可通过页头的 **Docs → Python API** 进入）。

**扩展荷算** — [架构与代码设计](developer-manual.md)、[Pybind11 绑定约定](dev-pybind-styles.md)、[理论背景](dem-wiki.md)、侧栏中的颗粒模型与均匀化，以及 [HPC 与容器](docker-hpc.md)。
