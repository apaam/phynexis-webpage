---
title: 模块图
sidebar_label: 模块图
description: 荷算的包边界与库依赖关系。
---

箭头指向被依赖的包。该图是一个有向无环图（DAG）：包之间不存在循环依赖，因此许可证可以下载一个分支而不必拉取另一个。

`core` 包含在每一份授权中。其他包单独出售。`cfddem` 与 `pd` 都依赖 `netdem`。`cfdfem` 依赖 `netfem`。`netcfd`、`netdda`、`netabm`、`ml` 与 `netfem` 依赖 `core`。

引擎仓库中的源文件是 `docs/dev/module-graph.json`。打包时会读取该文件。同一张图也放在下载服务器上：[module-graph.png](https://download.xiaohe.team/phynexis-v1/module-graph.png)。

![Phynexis 模块图](./module-graph.png)
