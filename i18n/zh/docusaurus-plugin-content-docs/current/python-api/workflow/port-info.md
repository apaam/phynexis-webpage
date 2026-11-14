---
title: "PortInfo / MethodSignature"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::workflow::PortInfo` / `phynexis::workflow::MethodSignature`
> **Python**: `phynexis.workflow.PortInfo` / `phynexis.workflow.MethodSignature`
> **Header**: `src/workflow/types.hpp`

## 说明

`PortInfo` 描述工作流方法的单个输入或输出端口。`MethodSignature` 将多个端口描述符连同方法名与描述聚合在一起，形成完整的方法签名，用于内省与 GUI 发现。

## PortInfo

### `PortInfo()`

默认构造函数——创建一个空端口描述符，所有字段均使用默认初始化。

### 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `name` | `str` | 读/写 | 端口名称（例如 `"position"`、`"velocity"`） |
| `valueType` | `str` | 读/写 | 值类型字符串（例如 `"Vec3d"`、`"double"`） |
| `optional` | `bool` | 读/写 | 该端口是否可选 |
| `defaultValue` | `json` | 读/写 | 可选且未连接时的默认值 |
| `description` | `str` | 读/写 | 便于阅读的端口描述 |

**示例：**
```python
import phynexis

# Create and configure a port descriptor
port = phynexis.workflow.PortInfo()
port.name = "position"
port.valueType = "Vec3d"
port.optional = False
port.description = "Particle position vector"

print(f"Port: {port.name} ({port.valueType})")
print(f"Optional: {port.optional}")
print(f"Description: {port.description}")
```

**输出：**
```text
Port: position (Vec3d)
Optional: False
Description: Particle position vector
```

## MethodSignature

### `MethodSignature()`

默认构造函数——创建一个空的方法签名。

### 属性

| 属性 | 类型 | 访问 | 说明 |
|----------|------|--------|-------------|
| `methodName` | `str` | 读/写 | 方法名称（例如 `"set_position"`） |
| `inputs` | `VecX[PortInfo]` | 读/写 | 输入端口描述符 |
| `outputs` | `VecX[PortInfo]` | 读/写 | 输出端口描述符 |
| `description` | `str` | 读/写 | 便于阅读的方法描述 |

:::note
直接访问 `inputs` 与 `outputs` 需要 `VecX<PortInfo>` 类型转换器，而该转换器可能未在所有构建配置中注册。若遇到 `TypeError: Unregistered type`，说明内部存储使用 `VecX<PortInfo>`，需要相应的类型转换器。作为变通，这些字段仍可通过图 API 设置。
:::

**示例：**
```python
import phynexis

# Build a method signature manually
sig = phynexis.workflow.MethodSignature()
sig.methodName = "set_position"
sig.description = "Sets the particle position"

# Create input port
input_port = phynexis.workflow.PortInfo()
input_port.name = "position"
input_port.valueType = "Vec3d"
input_port.description = "New position value"

print(f"Method: {sig.methodName}")
print(f"Description: {sig.description}")
print(f"Input port: {input_port.name} ({input_port.valueType})")
```

**输出：**
```text
Method: set_position
Description: Sets the particle position
Input port: position (Vec3d)
```
