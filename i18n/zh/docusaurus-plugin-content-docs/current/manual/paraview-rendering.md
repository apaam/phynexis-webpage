---
title: "ParaView 渲染"
---

`DataDumper` 输出的 VTK（参见[基础用法](basic-usage.md)）可在 [ParaView](https://www.paraview.org/) 中打开。文件命名通常遵循时间步或循环索引；使用 **File → Open** 选择运行产生的 `*.vtk` 或 `*.vtk.series` 集合。

### 球形颗粒

- 将颗粒数据导入 ParaView。
- 将 **Representation** 设为 **Point Gaussian**，并调整 glyph 半径。
- 对于多分散半径，打开 **Toggle advanced properties**，启用 **Use Scale Array**，选择缩放数组分量，并调节 **Range**。

### 一般颗粒与壁面

- 在 `DataDumper` 上设置 `dump_reconstructed = True`，使非球形颗粒导出重建的表面网格。
- 在 ParaView 中打开重建后的 VTK 文件。

### 接触力链

- 启用接触输出：`dumper.dump_contact_info = True`（`dumper` 为你的 `DataDumper` 实例）。
- 在 ParaView 中加载接触 VTK 数据。
- 对接触线段施加 **Tube** 滤波器，并调整管半径以便观察。

### 光线追踪

- 在 **Properties** 面板底部启用 **Ray Tracing**。
- 将 **Back end** 设为 **OsPRay pathtracer**。
- 使用 **Samples Per Pixel** ≈ 5，以获得合理的速度/质量折中。
- 将 **Background mode** 设为 **Backplate**（白色在出版物中效果较好）。
- 按需在 **Properties** 中调整 **Material** 设置。

### 创建动画

- **File → Save Animation**；选择 AVI（或偏好的容器格式）。
- 建议：**1920×1080**、**24 fps** 以获得流畅播放。
- 嵌入网页前，用 `ffmpeg` 或云端转码器重新编码。

对于 **腾讯云** 工作流（中文界面），先前的站点方法仍然适用：在 **云点播 → 媒资管理** 中上传，转码（例如 **TESHD-H264-MP4-720P**），然后从 **管理** 复制播放 URL。

### 客户端 / 服务器

为远程 **pvserver** 建立隧道：

```bash
ssh -L 11111:localhost:11111 -p [port] [user]@[remote-ip]
```

在远程主机上：

```bash
pvserver
```

在本地打开 ParaView，通过 **File → Connect** 连接，模式为 **Client / Server**，主机 `localhost`，端口 `11111`。
