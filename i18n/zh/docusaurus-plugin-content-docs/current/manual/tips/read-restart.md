---
title: "读取重启动用法"
---

荷算支持两种重启动机制，以便灵活高效地继续大规模离散元模拟。用户可以根据所需的保真度和预期用途（例如可视化还是模拟续算），在**基于 VTK** 与**基于 JSON** 的重启动选项之间选择。

最小 Python 模式与[基础用法](../basic-usage.md)一致：在 `DataDumper` 根目录（例如 `tmp/out/`）下写出检查点，然后用如下所示的 `AutoReadRestart` 加载。

### 重启动机制概览

#### 基于 VTK 的重启动

**VTK** 格式用于通过 `DataDumper` 模块导出基本模拟结果。它支持读取颗粒与壁面等几何信息，但**目前不支持恢复接触信息**。

#### 基于 JSON 的重启动

**JSON** 格式在 `DataDumper` 中启用 `dump_read_restart` 时生成。它包含全面的模拟状态数据，包括颗粒属性、壁面状态与接触信息。对于需要精确续算的高保真重启动场景，推荐使用该机制。

### 使用说明

可以使用以下命令发起重启动：

```python
sim.scene.AutoReadRestart("tmp/out/", 40000, 0, "json")
```

其中：
- `"tmp/out/"` 是包含已保存重启动数据的目录（与[基础用法](../basic-usage.md)相同约定；可使用你通过 `SetRootPath` 配置的任意路径）。
- `40000` 指定目标循环或时间步。
- `0` 是子域 ID（用于并行模拟）。
- `"json"` 或 `"vtk"` 设置要加载的数据格式。

如果选择了 `"vtk"` 格式，请注意接触信息不会恢复。若需要完整状态恢复，请使用 `"json"`。

### 重置模拟时间与步数

读取重启动数据后，可使用以下方式重置模拟时钟与循环计数：

```python
sim.SetTimeAndCycles(0, 0)
```

这适用于清晰地定义新模拟阶段的起点，以及在后期处理中保持一致的时间追踪。

或者，用户可以使用以下方式设置原始时间与循环值（例如来自上一次运行）：

```python
sim.SetTimeAndCycles(4.0, 40000)
```

这使模拟能从实际中断点继续，确保数值推进与时间追踪两方面的连续性。当模拟结果需要在不同阶段之间无缝衔接时，这一点尤为重要。

从先前的模拟重启动时，往往需要恢复 ParaView 用于动画与分析的时间序列。可通过以下方式完成：

```python
data_dumper.ReadTimeSeries("dem/")
```

该函数读取已有的 `.series` 文件，以恢复一致的可视化时间线。否则，该文件可能在重启动过程中被覆盖。

### 为重启动配置 DataDumper

要在初始模拟期间启用重启动功能与数据输出，请相应配置 `DataDumper` 模块。

#### VTK 输出

要以 VTK 格式导出结果以便在 ParaView 中可视化：

```python
data_dumper.SetSaveByTime(0.01)  # Save VTK files every 0.01 seconds
```

这会按固定时间间隔生成几何与场数据，但不包含完整模拟状态（例如接触信息）。当你的目标主要是可视化与后处理时使用该选项。

#### 用于模拟重启动的 JSON 输出

要保存完整模拟状态以便精确重启动：

```python
data_dumper.dump_read_restart = True
data_dumper.SetSaveReadRestartByTime(1.0)  # Save restart data every 1.0 seconds
```

这些设置会以 JSON 格式定期写出完整的模拟快照，包括接触模型、颗粒状态、壁面条件以及精确重启动所需的其他元数据。

### CFD 侧（OpenFOAM）的重启动

在 CFD 侧（例如使用 OpenFOAM），重启动通过位于 `system/` 目录的 `controlDict` 文件配置。要从先前保存的模拟状态继续，请修改 `startFrom` 与 `startTime` 条目如下：

```plaintext
startFrom       latestTime;
```

其中：
- startFrom latestTime 告诉 OpenFOAM 自动从算例目录中最新可用的时间文件夹开始。
- 你也可以将 latestTime 替换为具体的时间值（例如 4.0），以显式地从该点重启动。

注意：如果手动设置 startTime，请确保相应的时间文件夹存在。否则，OpenFOAM 将返回错误。

该配置使 CFD 模拟可以从最新可用时间或选定的较早时间步平滑继续，在与混合模拟中的离散元重启动逻辑耦合时尤其有用。

### 重启动执行脚本

在重启动场景中，建议**不要**使用默认的 `Allrun-parallel` 或 `Allclean` 脚本，因为它们可能覆盖或删除必要数据，例如分解后的时间目录或先前的模拟日志。

取而代之，使用一个基于 `Allrun-parallel` 的最小执行脚本（例如命名为 `All-restart`），并做以下修改：
- 跳过网格生成与分解步骤。
- 备份先前的求解器日志。
- 使用已有的分解算例直接启动求解器。

### 示例：`All-restart` 脚本

```bash
#!/bin/sh
cd "${0%/*}" || exit                                # Run from this directory
. ${WM_PROJECT_DIR:?}/bin/tools/RunFunctions        # Tutorial run functions
#------------------------------------------------------------------------------

# Backup previous log
mv log.$(getApplication) log.$(getApplication)-bak

# Run the solver in parallel (assumes case is already decomposed)
runParallel $(getApplication)

#------------------------------------------------------------------------------
```

注意：执行该脚本前，请确保算例已被分解（即先前已运行 decomposePar），并且必要的 processor*/ 目录存在。

这个精简的脚本确保干净地重启动，而不会覆盖网格或场文件，在 DEM 重启动需要并行协调的 CFD-DEM 耦合模拟中尤其有用。
