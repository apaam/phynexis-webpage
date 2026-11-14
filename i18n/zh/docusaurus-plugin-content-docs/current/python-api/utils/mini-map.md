---
title: "MiniMap"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::MiniMap<Int64, Int64>`
> **Python**: `phynexis.utils.MiniMapIdx64`
> **Header**: `src/utils/mini_map.hpp`

针对索引到索引查找优化的轻量哈希表。内部使用扁平哈希表以实现缓存友好的访问。


## 构造函数

#### `MiniMapIdx64()`

创建一个空映射。


## 方法

### `exist(key)`

检查映射中是否存在某个键。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `key` | `int` | 要查找的键 |

**返回：**`bool` — 若键存在则为 True

### `size()`

返回条目数量。

**返回：**`int` — 条目数

### `clear()`

移除所有条目。


## Python 协议

### `map[key]`（getitem）

按键获取值。若键不存在则抛出 `KeyError`。

### `map[key] = value`（setitem）

插入或更新键值对。

### `key in map`（contains）

检查成员关系。等价于 `exist(key)`。


## 示例

```python
import phynexis

m = phynexis.utils.MiniMapIdx64()

# Insert entries
m[10] = 100
m[20] = 200
m[30] = 300

print(f"size: {m.size()}")
print(f"m[10] = {m[10]}")
print(f"20 in map: {20 in m}")
print(f"99 in map: {99 in m}")
print(f"exist(10): {m.exist(10)}")

# Update
m[10] = 999
print(f"updated m[10] = {m[10]}")

# Clear
m.clear()
print(f"after clear: {m.size()}")
```

**输出：**
```text
size: 3
m[10] = 100
20 in map: True
99 in map: False
exist(10): True
updated m[10] = 999
after clear: 0
```


## 未暴露的 C++ API

`MiniMap` 是模板类。仅暴露 `Int64→Int64` 实例化（`MiniMapIdx64`）。其他实例化（例如 `int→double`）在 Python 中不可用。
