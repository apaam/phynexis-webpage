---
title: "荷视（Phynexis Viewer）"
description: 在荷视中打开荷算 dump。导出器会写出算例文件；远程服务器转换算例，窗口在本地绘制。
---

荷视（Heshi）可打开已完成的 dump：离散元导出、OpenFOAM 算例，或两者合在一起。窗口负责绘制场景。读取网格的滤波器在存放文件的机器上运行。

当前版本的荷算导出会为你写出该算例文件。较早的 dump 仍可打开：将荷视指向包含 `.vtk`、`.vtk.series` 或 `.foam` 文件的目录即可。

## 打开结果

在桌面应用中，**Open** 会要求选择一个 `.viewer` 文件或文件夹。命令行也可使用相同路径，它会启动页面服务并打开浏览器：

```bash
phynexis-viewer open path/to/random-packing-geometric.viewer
```

也可以用原始算例目录代替该文件。首次打开会将其转换为缓存并构建默认场景。下一次打开会复用该包。

针对同一批 VTK 文件的 ParaView 做法保留在 [ParaView 渲染](paraview-rendering.md)中。准备就绪场景的 Cycles 静帧见 [Blender 渲染](blender-rendering.md)；`phynexis-viewer blender` 可从包渲染一帧。

## 算例文件

在离散元 dump 或 OpenFOAM 算例旁，导出器会写出 `<directory-name>.viewer`：

```json
{
  "format": "phynexis-viewer/case",
  "version": 1,
  "source": "phynexis.exporter",
  "name": "random-packing-geometric",
  "reader": "netdem",
  "path": "."
}
```

`reader` 选择目录的读取方式：

| `reader` | 目录包含 |
|----------|------------------------|
| `netdem` | 离散元 dump（`particles.vtk.series` 及随其写出的通道） |
| `openfoam` | 一个 OpenFOAM 算例。`path` 是 `.foam` 桩文件，缺失时由导出器创建 |
| `composite` | 一个 OpenFOAM 算例，旁边有一个离散元序列，通常位于 `dem/` 下。`particles` 指定该序列目录 |

只要 `source` 不是 `phynexis.exporter`，你自己编辑过的文件就不会被改动。当导出器确实重写它自己的文件时，其中已保存的 `pipeline` 或 `scene` 会被复制过去。

## 在窗口中

时间、颜色、可见性与相机都留在窗口中。管线编辑器对算例运行切片、阈值、等值面、流线与 glyph，然后窗口显示结果。导出会从当前视图写出静帧或短视频。

## 另一台机器上的算例

将文件留在运行写出它们的位置。在那台机器上启动转换服务器，并列出每个应显示为文件夹的目录：

```bash
phynexis-viewer server start --detach --host <address> --root <cases>
```

不带 `--host` 时，服务器监听回环地址。`--host` 是桌面端可访问的任意地址。首次启动会写出 `~/.config/phynexis-viewer/server-key` 并打印该路径。将密钥粘贴到连接对话框中一次。窗口会记住主机与密钥；字段旁边的控件可显示或隐藏密钥。之后连接已保存的主机时，会使用为该主机存储的密钥。

**Open** 会列出当前目录，起始于主目录。路径与 Up 可在目录之间移动。places 列可跳转到 Home 或先前打开过的文件夹。算例文件夹或 `.viewer` 文件会复用已为其构建的包，或开始构建：先单帧，然后其余部分。服务器读取算例、运行管线滤波器并写出包。窗口负责绘制。

```bash
phynexis-viewer server status
phynexis-viewer server restart
phynexis-viewer server stop
```

省略标志时，`restart` 会保留先前的地址、端口与根目录。`serve` 在前台运行同一个服务器，且不记录可供之后停止的进程。`server status` 打印密钥文件路径，而不是密钥本身。
