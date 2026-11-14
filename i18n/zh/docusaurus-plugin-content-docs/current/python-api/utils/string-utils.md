---
title: "StringUtils"
displayed_sidebar: pythonApiSidebar
---

> **C++**: `phynexis::utils::to_string`
> **Python**: `phynexis.utils.to_string`
> **Header**: `src/utils/string_utils.hpp`

具有一致格式的数值转字符串。


## 函数

### `to_string(value)`

将数值转换为格式化字符串。

**重载：**

| 签名 | 说明 |
|------|------|
| `to_string(value: int) -> str` | 整数格式化 |
| `to_string(value: float) -> str` | 双精度浮点的科学计数法 |

**参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `value` | `int` \| `float` | 要转换的数值 |

**返回：**`str` — 格式化字符串

**示例：**
```python
import phynexis

print(phynexis.utils.to_string(42))
print(phynexis.utils.to_string(3.14))
print(phynexis.utils.to_string(1e-6))
print(phynexis.utils.to_string(-2.5e3))
```

**输出：**
```text
42
3.140000e+00
1.000000e-06
-2.500000e+03
```


## 未暴露的 C++ API

以下 C++ 字符串工具尚未暴露到 Python：

- `SplitString` / `JoinString` — 字符串拆分/拼接
- `Trim` / `ToLower` / `ToUpper` — 字符串变换
- `FormatString` — 格式化字符串（C++ fmt 风格）
