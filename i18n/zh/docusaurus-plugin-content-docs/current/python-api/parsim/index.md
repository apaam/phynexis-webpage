---
title: "parsim"
displayed_sidebar: pythonApiSidebar
---

# phynexis.parsim

> **Python**: `phynexis.parsim`
> **pybind module**: `pyparsim`
> **Header**: `src/parsim/parsim.hpp`

颗粒仿真框架。提供节点/边/超边图结构、空间索引、基于算子的仿真循环，以及面向接触力学的模型工厂。


## 模块状态

| 类 / 分组 | 状态 | 文档 |
|---------------|--------|-----|
| Schema 与 BoundLayouts | 已完成 | [schemas](schema/schemas.md) |
| 图（NodeSet、EdgeSet、HyperEdgeSet、ComputationalGraph） | 已完成 | [graph](graph/graph.md) |
| Simulator、Context、OperatorSystem | 已完成 | [simulator](simulator/simulator.md) |
| 模型与工具 | 已完成 | [models-utils](models/models-utils.md) |
| 算子 | 已完成 | [operators](operators/operators.md) |
| 视图 | 已完成 | [views](views/views.md) |


## 子模块

- **schema** — `NodeKinematicsSchema`, `NodeShapeSchema`, `NodeInertiaSchema`, `NodeBoundsSchema`, `NodeNodeLinkSchema`, `NodeGridLinkSchema`, `NodeDomainLinkSchema`
- **graph** — `ComputationalGraph`, `NodeSet`, `EdgeSet`, `HyperEdgeSet`, `SetBase`, `ShapeStore`
- **simulator** — `Simulator`, `Context`, `OperatorSystem`, `RuntimeState`, `DomainSystem`
- **models** — `RepulsionModel`, `LinearRepulsionModel`, `RepulsionModelFactory`
- **utils** — `NodeGenerator`, `FieldSampler`, `SpatialIndex`, `UniformGridIndex`
- **operators** — `phases`, `integration`, `forces`, `interaction`, `output` 子模块


## 快速开始

```python
import phynexis
pm = phynexis.parsim

# Create a graph with nodes
g = pm.ComputationalGraph()
ns = g.nodes()

# Add a node (requires schema + bound layout)
schema = pm.NodeKinematicsSchema()
layout = pm.BoundLayoutNodeKinematicsSchema.make_bound(ns.field_manager(), schema)
ns.set_view(layout)

# Initialize node storage
ns.initialize()
print(ns.size())  # 0
```


## 另见

- [Python API 概览](../index.md)
- [fields 模块](../fields/index.md) — parsim 使用的场数据结构
