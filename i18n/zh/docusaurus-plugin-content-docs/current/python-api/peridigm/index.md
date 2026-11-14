---
title: "peridigm"
displayed_sidebar: pythonApiSidebar
---

# phynexis.peridigm

近场动力学仿真模块。提供域离散化、近场动力学块管理、边界条件、材料与损伤模型等类，以及编排完整仿真流程的顶层模拟器。

## 导入

```python
import phynexis

# Access submodule directly
sim = phynexis.peridigm.PeriDigmSimulator()

# Or bind locally
from phynexis import peridigm
sim = peridigm.PeriDigmSimulator()
```

## 模块概览

| 类 | 说明 |
|-------|-------------|
| [PeriDigmSimulator](peridigm-simulator.md) | 管理块、材料、边界条件并运行仿真的顶层模拟器 |
| [PeriDigmDiscretization](peridigm-discretization.md) | 从 STL 或距离映射将域离散为近场动力学节点 |
| [PeriDigmBlock](peridigm-block.md) | 带有材料、损伤模型和节点索引的近场动力学块 |
| [PeriDigmBoundaryCondition](peridigm-boundary-condition.md) | 带指定位移或体力的边界条件 |
| [PeriDigmMaterial](peridigm-material.md) | 材料模型（目前为弹性） |
| [PeriDigmDamageModel](peridigm-damage-model.md) | 损伤模型（目前为临界伸长） |
| [PeriDigmSettings](peridigm-settings.md) | 仿真设置：时间步、视界、输出频率等 |
| [PeriDigmStrength](peridigm-strength.md) | 用于准脆性材料的 Weibull 分布强度模型 |
| [DomainSplittor](domain-splittor.md) | 域拆分算法的抽象基类 |
| [LevelSetSplittor](level-set-splittor.md) | 基于水平集表示的域拆分 |
| [TetMeshSplittor](tet-mesh-splittor.md) | 基于四面体网格的域拆分 |

## C++ 命名空间

`phynexis::peridigm`

## pybind 模块

`pyperidigm`（通过 `phynexis.peridigm` 延迟加载）
