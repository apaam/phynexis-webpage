---
title: "Docker 与 HPC"
---

荷算可以容器化，以便在本地工作站或 HPC 集群上进行可复现的部署。以下片段假定你按发行条款持有**荷算 C++ 源码**（本文档仓库不附带引擎）。

容器有助于在开发、测试与生产机器之间保持编译器、MPI 与依赖栈的一致性。

官方或实验室维护的镜像（如有）优先于临时编写的 Dockerfile——在依赖下面的草图之前，请先咨询你的荷算发行方。

### 构建 Docker 镜像

以下是一个基于 Ubuntu 22.04 的**最小** Dockerfile。实际构建通常还需要发行说明中列出的物理 / MPI / OpenFOAM 依赖。`make sync_submodule` 等目标必须存在于**你的**引擎 `Makefile` 中；如果你的源码树使用其他引导流程，请重命名或拆分步骤。

```dockerfile
FROM ubuntu:22.04

RUN apt-get update && apt-get install -y \
    build-essential cmake git openmpi-bin libopenmpi-dev \
    libboost-all-dev libgmp-dev

# Copy Phynexis source into the image
COPY phynexis /opt/phynexis
WORKDIR /opt/phynexis
RUN make sync_submodule && make -j$(nproc)
```

构建并运行：

```bash
docker build -t phynexis .
docker run --rm -it -v $(pwd)/data:/data phynexis
```

### 用于 HPC 的 Singularity / Apptainer

许多 HPC 中心不直接支持 Docker。可将镜像转换为 Singularity/Apptainer 格式：

```bash
# From a local Docker daemon
singularity build phynexis.sif docker-daemon://phynexis:latest

# Run on the cluster
singularity exec phynexis.sif ./build/bin/your_simulation
```

对于多节点 MPI 运行，请查阅集群的 Singularity 文档，了解如何绑定宿主 MPI 与网络结构。

### HPC 最佳实践

- **预装依赖**：构建包含所有第三方库的基础镜像，避免每次部署都重新编译。
- **绑定挂载**：将算例目录与输出文件夹挂载进容器，而不是把数据复制进去。
- **MPI 兼容性**：确保容器的 MPI 与宿主 MPI 匹配，或使用宿主 MPI 来启动容器。

:::info
详细的 Dockerfile 与 HPC 部署脚本在内部维护。如需针对你的集群环境的生产级配置，请联系作者。
:::
