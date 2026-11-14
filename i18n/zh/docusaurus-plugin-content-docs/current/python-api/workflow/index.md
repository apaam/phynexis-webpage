---
title: "workflow"
displayed_sidebar: pythonApiSidebar
---

# phynexis.workflow

工作流自动化模块，提供基于图的执行框架，用于构建与运行程序化管线。支持节点注册、方法内省以及由 JSON 驱动的图执行。

## 导入

```python
import phynexis

# Bind locally
from phynexis import workflow
g = workflow.Graph()
print(type(g).__name__)
```

## 模块总览

| 类 / 函数 | 说明 |
|------------------|-------------|
| [PortInfo](port-info.md) | 方法签名 I/O 的端口描述符 |
| [MethodSignature](port-info.md#methodsignature) | 方法签名描述 |
| WorkflowObject | 支持工作流的对象的抽象基类 |
| Node | 工作流图中表示对象实例的节点 |
| MethodCall | 节点内的方法调用 |
| Graph | 管理工作流中节点与方法调用的图 |
| Executor | 按拓扑顺序处理调用的图执行器 |
| Registry | 工作流节点类型的全局注册表 |
| `register_type()` | 将 Python 类注册为工作流节点类型 |
| `run_graph_from_json()` | 由 JSON 字符串运行工作流 |

## 自由函数

| 函数 | 说明 |
|----------|-------------|
| `register_type(name, pycls)` | 将 Python 类注册为工作流节点类型 |
| `run_graph_from_json(json_str)` | 解析 JSON、构建图、执行并返回输出 |
