---
title: "FlatHashMap"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::FlatHashMap<Key, Value>`
> **Python**: `phynexis.utils.FlatHashMap` (alias for `FlatHashMap64_32`)
> **Header**: `src/utils/types/flat_hash_map.hpp`

采用开放式寻址的扁平哈希表。针对缓存友好的迭代与小数据量性能进行优化。以模板实例化的形式暴露，并提供 Python 风格的字典式接口。


## 可用实例化

| Python 名称 | 键类型 | 值类型 | 说明 |
|-------------|----------|------------|-------------|
| `FlatHashMap` | `int64` | `int32` | 默认别名（64→32） |
| `FlatHashMap64_32` | `int64` | `int32` | 64 位键，32 位值 |
| `FlatHashMap64_64` | `int64` | `int64` | 64 位键，64 位值 |
| `FlatHashMap32_32` | `int32` | `int32` | 32 位键，32 位值 |
| `FlatHashMap64_64i` | `int64` | `int64` | `FlatHashMap64_64` 的别名 |


## 构造函数

### `FlatHashMap()`

创建使用默认容量的空哈希表。

### `FlatHashMap(bucket_count)`

创建预分配桶数量的哈希表。

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `bucket_count` | `int` | 初始桶数量 |


## 方法

### `empty()`

若映射不包含任何元素则返回 True。

### `size()` / `__len__()`

返回键值对数量。

### `max_size()`

返回可能的最大尺寸。

### `reserve(count)`

为至少 `count` 个元素预分配空间。

### `clear()`

移除所有元素。

### `insert(key, value)`

插入键值对。返回 `(inserted, value)` 元组。

### `erase(key)`

移除给定键的元素。返回移除的元素数量（0 或 1）。

### `find(key)`

查找键。返回 `(found, value)` 元组。

### `contains(key)` / `key in map`

检查键是否存在。

### `count(key)`

若键存在则返回 1，否则返回 0。

### `at(key)`

带边界检查地按键访问值。

### `load_factor()`

返回当前负载因子（size / capacity）。

### `max_load_factor()` / `max_load_factor(ml)`

获取或设置触发再哈希的最大负载因子阈值。

### `rehash(count)`

强制再哈希到至少 `count` 个桶。


## Python 协议

### `map[key]`（getitem）

访问或默认插入一个值。

### `map[key] = value`（setitem）

插入或更新键值对。

### `key in map`（contains）

检查成员关系。

### `for k, v in map`（iteration）

遍历键值对。

### `len(map)`

返回元素数量。


## 示例

```python
import phynexis

# Create default map (int64 -> int32)
m = phynexis.utils.FlatHashMap()
print("empty:", m.empty())

# Insert via setitem
m[10] = 100
m[20] = 200
m[30] = 300

print("size:", m.size())
print("m[10]:", m[10])
print("m.at(20):", m.at(20))
print("contains 10:", m.contains(10))
print("contains 99:", 99 in m)
print("count 10:", m.count(10))
print("len:", len(m))

# find
found, val = m.find(10)
print("find(10):", found, val)
found2, val2 = m.find(99)
print("find(99):", found2, val2)

# insert method
result = m.insert(40, 400)
print("insert(40, 400):", result)

# items / keys / values
print("items:", m.items())
print("keys:", m.keys())
print("values:", m.values())

# iteration
for k, v in m:
    print(f"  {k} -> {v}")

# erase
m.erase(10)
print("after erase 10, size:", m.size())

# load factor
print("load_factor:", m.load_factor())

# reserve and rehash
m.reserve(100)
print("after reserve, size:", m.size())
m.rehash(256)
print("after rehash, load_factor:", m.load_factor())

# clear
m.clear()
print("after clear, size:", m.size())

# Bucket count constructor
m2 = phynexis.utils.FlatHashMap(64)
print("m2 size:", m2.size())

# 64->64 variant
m64 = phynexis.utils.FlatHashMap64_64()
m64[1] = 100
m64[2] = 200
print("64_64 size:", m64.size())

# 32->32 variant
m32 = phynexis.utils.FlatHashMap32_32()
m32[1] = 100
print("32_32 size:", m32.size())
```

**输出：**
```text
empty: True
size: 3
m[10]: 100
m.at(20): 200
contains 10: True
contains 99: False
count 10: 1
len: 3
find(10): True 100
find(99): False 0
insert(40, 400): (True, 400)
items: [(20, 200), (10, 100), (30, 300), (40, 400)]
keys: [20, 10, 30, 40]
values: [200, 100, 300, 400]
  20 -> 200
  10 -> 100
  30 -> 300
  40 -> 400
after erase 10, size: 3
load_factor: 0.046875
after reserve, size: 3
after rehash, load_factor: 0.01171875
after clear, size: 0
m2 size: 0
64_64 size: 2
32_32 size: 1
```


## 未暴露的 C++ API

以下方法尚未暴露到 Python：

- 拷贝/移动构造函数与赋值运算符
- `emplace()` / `try_emplace()` — 难以绑定的模板方法
- 基于迭代器的 `erase(pos)` — 迭代器未完全暴露
- `cbegin()` / `cend()` — const 迭代器


## 绑定修复记录

**2026-05-03**：`items()` / `keys()` / `values()` 原本返回 `VecX<T>`，由于该类型未注册而抛出 `TypeError`。已改为返回 `py::list`。问题已修复。详情见 `discovery-log.md`。
