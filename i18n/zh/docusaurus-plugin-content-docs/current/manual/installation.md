---
title: "安装"
---

页头的 **Docs** 链接会打开[手册首页](index.md)。如果你需要安装或升级 Python 包，请先使用本页；其他所有指南请使用侧栏。

荷算以 Python 包的形式分发。推荐的安装方式是使用作者提供的 wheel 文件通过 `pip` 安装。

本网站的随附资源（API PDF、工具链接）位于 **[软件与工具](../download/index.md)**——如果安装后需要可下载的参考材料或相关链接，请打开该页面。

### 要求

- Python 3.9 或更新版本
- 64 位操作系统：Linux、macOS 或 Windows（通过 WSL）
- 用于 CFD-DEM 耦合：OpenFOAM（参见 [CFD-DEM 模拟](cfddem-simulation.md)）

### 安装荷算

```bash
pip install phynexis-<version>-<platform>.whl
```

或者，如果包托管在内部索引上：

```bash
pip install phynexis --index-url <internal-index-url>
```

在 Python 中导入该包以验证安装：

```python
import phynexis
print(phynexis.__version__)
```

### GPU 支持（可选）

对于神经网络加速的接触求解器（NetSDF、NetSPF、ANN 接触），推荐使用支持 CUDA 的 GPU。如果在同一环境中安装了带 CUDA 的 PyTorch，GPU 功能会自动可用：

```bash
pip install torch --index-url https://download.pytorch.org/whl/cu118
```

### 更新

更新到较新版本：

```bash
pip install --upgrade phynexis --index-url <internal-index-url>
```

### 卸载

```bash
pip uninstall phynexis
```
