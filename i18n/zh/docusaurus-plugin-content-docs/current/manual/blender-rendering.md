---
title: "Blender 渲染"
---

使用 Blender 的 **BVtkNodes** 工作流进行离线路径追踪渲染，输出静帧与动画。用 VTK 序列驱动随时间变化的导入时，应采用补零索引（例如 `case_000.vtk` … `case_999.vtk`），参见本页末尾的提示。

### 安装 Blender 与插件

- 安装 [Blender](https://www.blender.org)。

- 在 Blender 的 Python 环境中安装 ``VTK``。

    提示：要在 Blender 中添加 VTK 支持，请访问 [https://github.com/simboden/BVtkNodes/blob/master/build_vtk.md](https://github.com/simboden/BVtkNodes/blob/master/build_vtk.md)。

- 安装 ``BVtkNodes`` 插件，可从 [https://github.com/tkeskita/BVtkNodes](https://github.com/tkeskita/BVtkNodes) 获取。感谢 Silvano Imboden（s.imboden@cineca.it）、Lorenzo Celli 与 Paul Mc Manus 的[原始工作](https://github.com/simboden/BVtkNodes)，以及 Tuomo Keskitalo 对功能的扩展与维护。

    提示：在 Blender 中安装插件的方法：进入 ``Edit`` &rarr; ``Preferences`` &rarr; ``add-on``，选择从 GitHub 主分支（main/master）下载的 zip 文件，通过 ``install`` 安装该插件。

### 渲染

- 切换到 ``BVTK Node Tree`` 编辑器，新建一个与下图类似的节点树。

![blender_enditor_layout](/img/blender-editor-layout.png "Layouts of the blender editors.")

![node_example](/img/node-example.png "Example of node layout for importing and rendering vtk polydata in blender.")

- 切换回 ``3D Viewport`` 编辑器，应得到如下场景。

![render_example](/img/render-example.png "Example of layout view.")

- 通过调节 VTK 滤波器与 Blender 功能来打磨场景（颜色表示应力）。下面是薄膜拉伸与扭转的动画，其结果数据由 ``Phynexis`` 模拟生成。

<video controls width="80%" poster="https://1307405355.vod2.myqcloud.com/7eb7938bvodtranscq1307405355/6450ee7e387702294825734594/coverBySnapshot/coverBySnapshot_10_0.jpg">
  <source src="https://1307405355.vod2.myqcloud.com/7eb7938bvodtranscq1307405355/6450ee7e387702294825734594/v.f100840.mp4" type="video/mp4" />
</video>

提示：

- 快捷键：``ctrl``+``alt``+``NumPad 0`` 将相机设为当前视图；``G`` 平移所选对象；``x`` 删除所选对象；``ctrl`` 或 ``shift`` + 鼠标操作可平移、放大和缩小视图。

- 渲染设置：建议使用 ``cycles`` 引擎，将 ``Max Samples`` 设为 ``10``。

- 渲染动画：``Time Selector`` 滤波器会根据帧索引改变文件名。目前文件名应以连续序号索引，即 ``xx_000.vtk``、``xx_001.vtk``、``xx_999.vtk`` 等。可以尝试 VTK 滤波器以作进一步扩展。
