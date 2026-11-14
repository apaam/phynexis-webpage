---
title: "CFD–DEM 模拟"
---

荷算将离散元固体与基于 **OpenFOAM** 的流体求解器耦合，使用 **hybridCFDdem**、**interIBdem** 和 **semiResolvedCFDdem** 等求解器变体。本页介绍如何运行随 **已授权的荷算 / CFDDEM 源码树**分发的 **OpenFOAM 风格算例**。

:::info 引擎与本站

`cfddem/examples/...` 之类的路径指的是**你的引擎源码副本内部**的目录，而不是本站文档的 **[算例与展示](../showcase/index.mdx)** 栏目。站点上的算例是独立的 **Python 脚本**；CFD–DEM 教程则随 OpenFOAM 算例文件一起位于你收到的发行包中。

:::

### 前置条件

- 一个与你的荷算构建兼容的受支持 **OpenFOAM** 环境（参见发行方的发行说明）。
- 算例脚本可用的**荷算** Python 绑定（通常通过 `pip` / wheel 安装，如[安装](installation.md)所述，或使用开发者构建路径——见下文）。
- 熟悉 OpenFOAM 算例结构（`system/`、`constant/`、`0/`）。

### 算例结构与驱动脚本

耦合算例使用常见的 OpenFOAM 目录结构。离散元耦合由 Python 驱动（例如 `createDEM.py`），而流体网格与场遵循 OpenFOAM 约定。每个算例中，**`system/fvSolution`** → **`coupling`** 指定该次运行所用的离散元脚本与回调——切换耦合策略或离散元输入时在此处调整。

### 运行随包示例

示例算例位于源码发行包中 **`cfddem` 树内**的 **`examples/`** 文件夹下（不在本仓库下）。在算例目录中，通常使用其提供的 Allwclean / Allrun 脚本，例如：

```bash
./Allrun
```

如果算例为并行网格分解提供了 `./Allrun-parallel`，则使用后者。

如果 `createDEM.py` 中出现 **`import phynexis` 失败**，请在导入前插入你的构建对应的库路径，例如：

```python
import sys
sys.path.append("/path/to/phynexis/build/lib/")
import phynexis
```

请使用你实际安装或构建说明中的 `lib` 路径。

### 入水算例（`interIBdem`）

示例工作流（路径相对于你的 **`cfddem`** 源码副本）：

1. **复制**算例树到可写位置：

   ```bash
   cd cfddem
   cp -rf examples/interIBdem/water_entry local/interIBdem/
   ```

2. **运行**（先确认 `system/fvSolution` → `coupling` 指向预期的离散元脚本）：

   ```bash
   cd local/interIBdem/water_entry
   ./Allclean
   ./Allrun-parallel
   ```

3. 若执行失败，请核对 **`createDEM.py`** 中的荷算库路径是否与包含已构建 Python 模块的目录一致。

### 可视化

- 在 ParaView 中打开 **`interIBdem.foam`** 查看流体场；处理分解网格时将 **Case Type** 设为 **Decomposed Case**，并可选地关闭 **Skip Zero Time**。
- 离散元 VTK 序列通常出现在 **`dem/`** 下（例如 `particle_mesh_*.vtk.series`）。对于球形颗粒，可以分组序列并用 ParaView 滤波器映射速度；对于 CFD–流体界面，通常在 `0.5` 处对 **`alpha.water`** 做 **Contour** 以得到两相表面。

当前求解器会在算例旁写入 `<case>.viewer`。当 `dem/` 中存有 VTK 序列时，该文件使用复合读取器，因此荷视可同时打开流体与颗粒。参见 **[荷视（Phynexis Viewer）](viewer.md)**。针对同一 VTK 输出的 ParaView 工作流见 **[ParaView 渲染](paraview-rendering.md)**。

### 修改入水算例

- **流体物性** — `constant/transportProperties`；相名必须与 **`alpha.<phase>`** 场保持一致（例如在 `system/setFieldsDict` 中）。
- **网格 / 几何** — `system/blockMeshDict`。如果在此处施加了**长度尺度**，则构建网格时顶点坐标会相应缩放。
- **网格分辨率** — 由 **`blocks`** → **`hex`** 条目中 **`simpleGrading`** 附近的加密控制；尽可能使用接近立方体的网格单元。
- **初始体积分数** — `system/setFieldsDict`。`blockMeshDict` 中的缩放在此处**不适用**：坐标是**物理坐标**。形如 `box (-0.05 -0.05 -0.15) (0.05 0.05 0.03)` 的 box 条目设置左前下角与右后上角。确保 **`alpha.<phase>`** 名称与 **`transportProperties`** → **`phases`** 一致。
- **时间控制** — `system/controlDict`（结束时间、Δt、写出间隔）。
- **离散元设置** — 在 **`createDEM.py`** 中，**`oneSphere()`** 等函数调整离散元域尺寸、壁面和插入区域。名为 **`scale`** 的参数可能缩放整个离散元盒与插入区，而 **`p_size`** 通常设置物理颗粒直径——请查看你所用语例变体的函数体。

对于你的源码树中不存在的授权、二进制或算例包，请使用 **[关于](../about/index.md)** 中的联系方式。
