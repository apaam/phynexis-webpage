---
title: "叶片搅拌"
description: "采用 STL 导入墙体与叶片几何的旋转叶片搅拌器。"
---

相关指南：[基本用法](../../manual/basic-usage.md)、[Python API 概览](../../python-api/index.md)。

本算例演示叶片搅拌模拟：球形颗粒在由旋转螺旋桨叶片驱动的圆柱形搅拌器内被搅动。搅拌器墙体与叶片几何从 STL 文件导入，并转换为边界墙体。

### 完整脚本

```python
import phynexis
import math


def import_walls(sim):
    # Outer cylinder
    cylinder_stl = phynexis.STLModel()
    cylinder_stl.InitFromSTL("data/cylinder.stl")
    for vert in cylinder_stl.vertices:
        vert[2] *= 0.5
    for facet in cylinder_stl.facets:
        tri = phynexis.Triangle(
            cylinder_stl.vertices[facet[0]],
            cylinder_stl.vertices[facet[1]],
            cylinder_stl.vertices[facet[2]],
        )
        shape_ptr = sim.scene.InsertShape(tri)
        wall = phynexis.Wall(shape_ptr)
        sim.scene.InsertWall(wall)

    # Inner cylinder
    for vert in cylinder_stl.vertices:
        vert[0] *= 0.15
        vert[1] *= 0.15
        vert[2] *= 0.64
        vert[2] -= 0.10
    for facet in cylinder_stl.facets:
        tri = phynexis.Triangle(
            cylinder_stl.vertices[facet[0]],
            cylinder_stl.vertices[facet[1]],
            cylinder_stl.vertices[facet[2]],
        )
        shape_ptr = sim.scene.InsertShape(tri)
        wall = phynexis.Wall(shape_ptr)
        sim.scene.InsertWall(wall)

    # Rotating propeller
    propeller_stl = phynexis.STLModel()
    propeller_stl.InitFromSTL("data/copyleft/propeller.stl")
    propeller_stl.Standardize()
    for vert in propeller_stl.vertices:
        vert[0] *= 0.14
        vert[1] *= 0.14
        vert[2] *= 0.8
        vert[2] -= 0.075
    for facet in propeller_stl.facets:
        tri = phynexis.Triangle(
            propeller_stl.vertices[facet[0]],
            propeller_stl.vertices[facet[1]],
            propeller_stl.vertices[facet[2]],
        )
        tri.skin *= 10.0
        shape_ptr = sim.scene.InsertShape(tri)
        wall = phynexis.Wall()
        wall.SetShape(shape_ptr, True)
        wall.SetVelocitySpin(0, 0, -2.0 * math.pi)
        sim.scene.InsertWall(wall)


# Simulation setup
sim = phynexis.Simulation()
sim.domain_manager.SetBound(-0.6, -0.6, -0.6, 0.6, 0.6, 0.6)
sim.domain_manager.SetCellSpacing(0.2, 0.2, 0.2)

# Contact model
cnt_model = phynexis.LinearSpring(1.0e4, 1.0e4, 0.7, 0.5)
sim.scene.InsertContactModel(cnt_model)
sim.scene.SetNumberOfMaterials(1)
sim.scene.SetCollisionModel(0, 0, cnt_model.label)

# Particle shape
sphere = phynexis.Sphere(0.02)
sphere.skin *= 1.0
shape_ptr = sim.scene.InsertShape(sphere)

# Particle generation
particle_list = phynexis.PackGenerator().GetGridPack(
    0.7, 0.7, 0.1, 0, 0, 0.2, 25, 20, 2, sim.scene.GetShapes()
)
for p in particle_list:
    p.SetVelocity(0, 0, -2.0)

# Import mixer geometry
import_walls(sim)

# Gravity
grav = phynexis.Gravity()
grav.Init(sim)
sim.modifier_manager.Insert(grav)
sim.modifier_manager.Enable(grav.label)

# Data output
dumper = phynexis.DataDumper()
dumper.Init(sim)
dumper.SetRootPath("tmp/out/")
dumper.SetSaveByCycles(100)
dumper.dump_wall_info = True
dumper.dump_shape_info = True
sim.modifier_manager.Insert(dumper)
sim.modifier_manager.Enable(dumper.label)

# Run
for i in range(20):
    sim.scene.InsertParticle(particle_list)
    sim.Run(0.1)
sim.Run(2.0)
```

### 逐步说明

**墙体几何导入。** `import_walls` 函数读取圆柱形搅拌器 STL，并由三角面片构建边界。外筒在 z 方向缩放为一半高度。通过对同一网格进一步缩放并向下平移，创建内筒。加载螺旋桨 STL，经标准化、缩放后转换为绕 z 轴以角速度 $-2\pi$ rad/s 旋转的墙体。

**模拟设置。** 创建 `Simulation` 实例，计算域边界为 $[-0.6, 0.6]^3$，用于接触检测的单元间距为 `0.2`。

**接触模型与颗粒形状。** 创建线性弹簧接触模型，并指定给场景中的单一材料。插入半径为 `0.02` 的球形颗粒形状。

**颗粒生成。** 生成 $25 \times 20 \times 2$ 的网格堆积颗粒，并赋予 `2.0` 的向下速度。

**物理与输出。** 通过修正器添加重力。配置 `DataDumper` 每 100 个循环将墙体与形状数据导出至 `tmp/out/`。

**执行。** 颗粒分 20 批注入，每批历时 `0.1` 个时间单位；随后进行 `2.0` 个时间单位的松弛阶段，使混合物在叶片搅动下演化。

### 模拟结果
