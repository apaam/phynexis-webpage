---
title: "随机堆积"
description: "采用 STL 模板的雨落法不规则颗粒堆积。"
---

相关指南：[基本用法](../../manual/basic-usage.md)、[Python API 概览](../../python-api/index.md)。

本算例演示如何采用雨落法对不规则形状颗粒进行随机堆积模拟。颗粒以网格形式在容器上方生成，随后在重力作用下下落，形成密实堆积。

### 完整脚本

```python
import phynexis

sim = phynexis.Simulation()
sim.domain_manager.SetBound(-0.6, -0.6, -0.6, 0.6, 0.6, 0.6)
sim.domain_manager.SetCellSpacing(0.3, 0.3, 0.3)

cnt_model = phynexis.LinearSpring(2.0e6, 1.0e6, 0.7, 0.5)
cnt_model_prt = sim.scene.InsertContactModel(cnt_model)
sim.scene.SetNumberOfMaterials(1)
sim.scene.SetCollisionModel(0, 0, cnt_model_prt)

tri_mesh = phynexis.TriMesh()
tri_mesh.InitFromSTL("data/particle_template.stl")
tri_mesh.Decimate(400)
tri_mesh.MakeConvex()
tri_mesh.AlignAxes()
tri_mesh.SetSize(0.1)
tri_mesh_ptr = sim.scene.InsertShape(tri_mesh)

pack_generator = phynexis.PackGenerator()
particle_list = pack_generator.GetGridPack(1, 1, 0.2, 0, 0, 0.4, 5, 5, 1, tri_mesh_ptr)
for p in particle_list:
    p.SetVelocity(0, 0, -2.0)

wall_box = phynexis.WallBoxPlane(1, 1, 1, 0, 0, 0)
wall_box.ImportToScene(sim.scene)

grav = phynexis.Gravity()
grav.Init(sim)
sim.modifier_manager.Insert(grav)
sim.modifier_manager.Enable(grav.label)

data_dumper = phynexis.DataDumper()
data_dumper.Init(sim)
data_dumper.SetRootPath("tmp/out/")
data_dumper.SetSaveByCycles(100)
data_dumper.dump_contact_info = True
data_dumper.dump_wall_info = True
data_dumper.SaveShapeInfoAsSTL()
sim.modifier_manager.Insert(data_dumper)
sim.modifier_manager.Enable(data_dumper.label)

for i in range(20):
    sim.scene.InsertParticle(particle_list)
    sim.Run(0.1)

sim.Run(2.0)
```

### 逐步说明

**模拟设置。** 创建 `Simulation` 实例，并将计算域定义为一个以原点为中心、各方向边界均为 `[-0.6, 0.6]` 的立方体。用于链式单元接触检测的单元间距设为 `0.3`。

**接触模型。** 定义线性弹簧接触模型，其刚度 `2.0e6`、阻尼 `1.0e6`、恢复系数 `0.7`、摩擦系数 `0.5`。该模型被插入场景，并指定为材料对 `(0, 0)` 的碰撞模型。

**颗粒形状。** 从 STL 模板文件加载三角网格，抽稀至 400 个面片，转换为凸包，并对齐到主轴。随后将网格缩放到特征尺寸 `0.1`，并注册到场景中。

**颗粒生成与初始化。** 基于网格的堆积生成器创建按 5×5 网格排列的颗粒，间距 `0.2`、高度 `1.0`，位于 `z = 0.4` 处。每个颗粒被赋予 `2.0` 的初始向下速度，以加速雨落过程。

**边界条件。** 创建一个盒状墙体（`WallBoxPlane`）用于约束颗粒，并导入场景。

**重力与数据输出。** 初始化并启用重力修正器。配置 `DataDumper` 每 100 个循环将颗粒、墙体与接触数据保存至 `tmp/out/`。形状信息也导出为 STL 文件以便可视化。

**执行。** 模拟分两个阶段运行：颗粒分 20 批注入，每批历时 `0.1` 个时间单位；随后进行 `2.0` 个时间单位的松弛阶段，使堆积得以稳定。

### 模拟结果
