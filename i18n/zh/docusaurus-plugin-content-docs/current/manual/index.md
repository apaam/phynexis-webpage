---
title: 用户手册
sidebar_label: 从这里开始
description: 荷算指南、安装、算例与 API 参考的入口。
sidebar_position: 0
---

使用侧栏浏览所有指南——在 **入门** 下，**荷算概览** 首先提供产品概述；**从这里开始**（本页）是手册中枢，包含安装表格以及通往其他所有内容的链接，随后是安装、用法与可视化。页头的 **API** 菜单可直接跳转到 Python 或 C++ 参考页面。

## 安装配置

| 步骤 | 页面 |
|------|------|
| 阅读产品概览 | [荷算概览](user-manual.md) |
| 安装 Python 包 | [安装](installation.md) |
| 从 Python 运行模拟 | [基础用法](basic-usage.md) |

## 产品概览

| 页面 | 内容 |
|------|------|
| [荷算概览](user-manual.md) | 模块、颗粒形状、能力 |
| [CFD–DEM 模拟](cfddem-simulation.md) | 流体–颗粒耦合 |
| [重启动与检查点](tips/read-restart.md) | 继续运行 |

## 可视化

| 页面 | 内容 |
|------|------|
| [荷视（Phynexis Viewer）](viewer.md) | 在荷视中打开 dump，包括算例文件与远程服务器 |
| [ParaView 渲染](paraview-rendering.md) | 科学可视化 |
| [Blender 渲染](blender-rendering.md) | 离线渲染 |

## 开发者指南

面向扩展 C++ 核心或绑定的读者：请先阅读 **[架构与开发](developer-manual.md)**（性能剖析、pybind 规则、Doxygen）。构建或在集群上运行的环境与工具也归在下方。

| 页面 | 内容 |
|------|------|
| [架构与开发](developer-manual.md) | 代码布局、生命周期、编码规范 |
| [模块图](module-graph.md) | 包边界以及哪个库依赖哪个库 |
| [Pybind11 绑定风格](dev-pybind-styles.md) | Python 绑定约定 |
| [Docker 与 HPC](docker-hpc.md) | 容器与集群 |
| [开发者工具](computer-tips.md) | GitHub CLI、代理、工作站设置 |

## 理论与模型

| 页面 | 内容 |
|------|------|
| [理论概览](dem-wiki.md) | 链接离散元基础、均匀化、颗粒模型的入口 |
| [离散元基础](dem-basics.md) | 离散元基本原理 |
| [离散到连续](discrete-to-continuum.md) | 连续介质应力 / 均匀化*（正文为中文——草稿）* |
| [颗粒模型](particle-models.md) | 多超椭球公式*（正文为中文——草稿）* |

## API 参考

Python 参考页面使用**自己的左侧栏**（仅模块树）。打开 **API → Python** 或 [Python API 概览](../python-api/index.md) 进行切换。

| 资源 | 打开方式 |
|------|----------|
| Python | 页头 **API → Python**，或 [Python API 概览](../python-api/index.md) |
| C++ | 页头 **API → C++ (Doxygen)**（新标签页），或 [Doxygen HTML](pathname:///doxygen/html/) |

## 本手册之外

- [算例与展示](../showcase/index.mdx) — 可运行脚本与可视化结果
- [展示 — 动画](../showcase/gallery/animations.md)、[快照](../showcase/gallery/snapshots.md)
- [下载](../download/index.md) — 软件、工具、PDF 导出
