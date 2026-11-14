---
title: "关于"
sidebar_label: "关于"
---

## 帮助与支持

荷算正在积极开发中。如有技术问题、bug 报告或合作意向，请直接与我们联系。

### 联系方式

- **赖正首 博士**，副教授  
  中山大学土木工程学院  
  邮箱：[laizhengsh@mail.sysu.edu.cn](mailto:laizhengsh@mail.sysu.edu.cn)

### 技术支持请求应包含的内容

为帮助我们高效地诊断问题，请提供：

1. 荷算版本或提交哈希
2. 操作系统与编译器版本
3. 能复现该问题的最小脚本或算例
4. 相关的错误信息或日志输出
5. 并行运行时：MPI 实现及 rank 数量

### 学术合作

我们欢迎在颗粒力学、基于颗粒的仿真以及计算岩土力学等相关主题上开展学术合作。请通过邮件联系我们，讨论潜在的合作项目。

---

## 致谢

### 如何引用

荷算目前尚无单一专门的参考文献。当你发表使用了荷算的工作时，请引用**描述你所依赖的数值方法的同行评审论文**（例如 CFD–DEM 耦合、不规则颗粒或接触模型，视具体情况而定）。文献目录与论文列表仅维护在 **[APAAM 实验室网站](https://lzhshou.github.io/docs/publications/papers/)** 上——本档网站不重复收录。

### 第三方软件

同一批依赖（外加工作流工具）的表格化汇总也出现在 **[软件与工具](../download/index.md)** 中——当技术栈发生变化时，请同步更新这两处。

荷算集成或调用了许多开源组件。引擎耦合 **OpenFOAM** 实现 CFD–DEM，链接 **Peridigm** 以支持基于近场动力学的断裂，在 C++ 核心中广泛使用 **Eigen**、**Boost** 和 **pybind11**，并通过 **`phynexis.utils.wrappers`** 暴露可选的几何 / 网格栈（包括 **CGAL**、**libigl**、**Cork**、**TetGen**）。机器学习加速的工作流在 C++ 侧使用 **mlpack**，在 Python 环境中通常使用 **PyTorch**（NetSDF、NetSPF、ANN 接触等）。并行运行依赖 **MPI** 和 **OpenMP**。结果通常通过内置 I/O 辅助函数以 **VTK** 系列文件格式交换。

| 项目 | 在荷算中的角色 |
|---------|------------------|
| [OpenFOAM](https://www.openfoam.com) | CFD–DEM 耦合求解器 |
| [Peridigm](https://github.com/peridigm/peridigm) | 用于断裂 / 碎片的近场动力学接口 |
| [Eigen](https://eigen.tuxfamily.org) | 线性代数 |
| [Boost](https://www.boost.org) | C++ 工具 |
| [CGAL](https://www.cgal.org) | 计算几何（封装） |
| [libigl](https://libigl.github.io/) | 网格处理（封装） |
| [Cork](https://github.com/gilvi/cork) | 网格布尔运算（封装） |
| [TetGen](https://wias-berlin.de/software/index.jsp?id=TetGen) | 四面体网格划分（封装） |
| [mlpack](https://www.mlpack.org) | 加速工作流中的机器学习原语 |
| [pybind11](https://pybind11.readthedocs.io) | Python 绑定 |
| [PyTorch](https://pytorch.org) | 可选的 Python 机器学习栈（见安装说明） |
| MPI / OpenMP | 分布式与共享内存并行 |

荷算周边使用的可视化与文档工具（不属于求解器二进制本身）包括 [ParaView](https://www.paraview.org)、[Blender](https://www.blender.org)，以及用于本网站的 [Docusaurus](https://docusaurus.io/)。
