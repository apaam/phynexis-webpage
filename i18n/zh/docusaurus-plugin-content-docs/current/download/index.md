---
title: "软件与工具"
---

### 荷算

荷算依照研究许可协议分发给学术与工业合作者。如需获取源代码、预编译二进制，或有许可方面的咨询，请[联系我们](../about/index.md)。

### 后处理脚本

另有一套用于常见后处理任务的 MATLAB 与 Python 脚本可供单独获取：

- VTK 文件 I/O 与场提取
- DEM 仿真的应力–应变分析
- 接触各向异性直方图与组构张量
- 球谐形状重建

请联系作者申请获取后处理工具包。

### Python API 参考

phynexis Python API 的完整 PDF 参考（由文档自动生成）：

[下载 phynexis-python-api.pdf](pathname:///pdf/phynexis-python-api.pdf)

### 相关开源软件

本表应与 [关于](../about/index.md) 中的**第三方软件**一节保持一致；依赖变化时请同步修改两处。

荷算**直接对接**或为其提供**封装**的项目：

| 软件包 | 角色 | 许可证（典型） |
|---------|------|-------------------|
| [OpenFOAM](https://www.openfoam.com) | CFD–DEM 耦合 | 开源 |
| [Peridigm](https://github.com/peridigm/peridigm) | 近场动力学 / 断裂 | BSD |
| [Eigen](https://eigen.tuxfamily.org) | 线性代数 | MPL2 |
| [Boost](https://www.boost.org) | C++ 工具 | Boost |
| [CGAL](https://www.cgal.org) | 计算几何 | GPL/LGPL（取决于组件） |
| [libigl](https://libigl.github.io/) | 网格算法 | MPL2 |
| [Cork](https://github.com/gilvi/cork) | 网格布尔运算（封装） | LGPL |
| [TetGen](https://wias-berlin.de/software/index.jsp?id=TetGen) | 四面体网格划分（封装） | AGPL / 商业 |
| [mlpack](https://www.mlpack.org) | 机器学习算法 | BSD |
| [pybind11](https://pybind11.readthedocs.io) | Python 绑定 | BSD |
| [PyTorch](https://pytorch.org) | 可选的 Python 机器学习（NetSDF、ANN 接触等） | BSD 风格 |
| MPI / OpenMP | 分布式与共享内存并行 | （取决于实现） |

与荷算配合使用的常见**工作流工具**（可视化、网格等）：

| 软件包 | 角色 | 许可证 |
|---------|------|---------|
| [ParaView](https://www.paraview.org) | VTK 可视化 | BSD |
| [Blender](https://www.blender.org) | 离线渲染 | GPL |

论文引用与文献目录列于 [APAAM 实验室网站](https://lzhshou.github.io/docs/publications/papers/)，不在本下载章节中。
