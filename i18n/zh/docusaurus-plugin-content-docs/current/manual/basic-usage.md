---
title: "基础用法"
---

本指南介绍使用荷算（Phynexis）Python API 时的常见任务。

示例在包作用域直接暴露符号时使用简短的 `phynexis.<Class>` 名称。规范布局使用惰性加载的子模块（`phynexis.netdem`、`phynexis.workflow` 等）；参见 [Python API 概览](../python-api/index.md)，若你的构建不同请相应调整导入。

### 运行模拟

一个最小的模拟脚本遵循如下模式：

```python
import phynexis

# 1. Create the simulation
sim = phynexis.Simulation()
sim.domain_manager.SetBound(-0.6, -0.6, -0.6, 0.6, 0.6, 0.6)
sim.domain_manager.SetCellSpacing(0.3, 0.3, 0.3)

# 2. Define contact model
cnt_model = phynexis.LinearSpring(2.0e6, 1.0e6, 0.7, 0.5)
cnt_model_prt = sim.scene.InsertContactModel(cnt_model)
sim.scene.SetNumberOfMaterials(1)
sim.scene.SetCollisionModel(0, 0, cnt_model_prt)

# 3. Create particle shape
shape = phynexis.Sphere(0.02)
shape_ptr = sim.scene.InsertShape(shape)

# 4. Generate particles
pack_gen = phynexis.PackGenerator()
particles = pack_gen.GetGridPack(
    0.7, 0.7, 0.1, 0, 0, 0.2, 25, 20, 2, shape_ptr
)
for p in particles:
    p.SetVelocity(0, 0, -2.0)

# 5. Add boundaries
wall_box = phynexis.WallBoxPlane(1, 1, 1, 0, 0, 0)
wall_box.ImportToScene(sim.scene)

# 6. Register modifiers
grav = phynexis.Gravity()
grav.Init(sim)
sim.modifier_manager.Insert(grav)
sim.modifier_manager.Enable(grav.label)

dumper = phynexis.DataDumper()
dumper.Init(sim)
dumper.SetRootPath("tmp/out/")
dumper.SetSaveByCycles(100)
sim.modifier_manager.Insert(dumper)
sim.modifier_manager.Enable(dumper.label)

# 7. Run
sim.Run(2.0)
```

结果写入由 `SetRootPath` 指定的目录（默认为 `tmp/out/`），可在 [ParaView](https://www.paraview.org) 中可视化。

### 数据输出与重启动

配置 `DataDumper` 来控制保存内容与保存频率：

```python
dumper.dump_particle_info = True      # particle positions, velocities
dumper.dump_wall_info = True          # wall positions
dumper.dump_contact_info = True       # contact forces
dumper.dump_shape_info = True         # shape geometry
dumper.SetSaveByTime(0.01)            # save every 0.01 seconds
# or
dumper.SetSaveByCycles(100)           # save every 100 cycles
```

要从已保存的状态重启动模拟：

```python
sim.scene.AutoReadRestart("tmp/out/", 40000, 0, "json")
sim.SetTimeAndCycles(0, 0)
```

完整细节见[重启动与检查点](tips/read-restart.md)。

### 可视化

当前版本的导出还会在 dump 旁写入一个 `.viewer` 算例文件。在荷视中打开该文件；操作步骤见 **[荷视（Phynexis Viewer）](viewer.md)**。`DataDumper` 输出的 VTK 仍可在 ParaView 中打开。点精灵、重建网格、接触管束、OSPRay 与动画的做法保留在 **[ParaView 渲染](paraview-rendering.md)** 中。

## 后处理

提供了一套 Python 与 MATLAB 脚本用于常见后处理任务，包括 VTK 读写、应力–应变曲线提取和接触组构分析。如需使用后处理工具集，请联系作者获取访问权限。
