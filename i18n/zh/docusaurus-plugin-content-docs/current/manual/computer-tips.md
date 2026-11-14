---
title: "开发者工具"
sidebar_label: "Git 与工作站"
---

在 Linux 和 macOS 工作站上，于荷算开发过程中使用 Git、GitHub 及相关工具的注意事项。此处链接的第三方工具**并非**荷算的一部分；使用前请自行评估安全性与许可。

### 使用 `gh` CLI 进行 GitHub 认证

GitHub 已不再接受账户密码用于 HTTPS 上的 Git 操作。一种实用的工作流是 [GitHub CLI](https://cli.github.com)（`gh`）。你仍需为首次 `gh auth login` 创建一次[个人访问令牌](https://github.com/settings/tokens)，之后由 `gh` 管理凭据。

### `fastgithub` 与 Git 代理（中国 / DNS 不稳定环境）

如果 GitHub 资源间歇性失败（通常与 DNS 有关），一些开发者会使用 [FastGithub](https://github.com/dotnetcore/FastGithub)。使用前请遵循该项目的证书说明。

FastGithub 在本地运行后，可在需要时通过其 HTTP 代理路由 Git：

```bash
alias fastgithub=/path/to/fastgithub

alias git_proxy_set='\
  git config --global http.proxy http://127.0.0.1:38457 && \
  git config --global https.proxy http://127.0.0.1:38457'
alias git_proxy_unset='\
  git config --global --unset http.proxy && \
  git config --global --unset https.proxy'
```

典型流程：启动 FastGithub，运行 `git_proxy_set`，执行 `git pull` / `push`，然后运行 `git_proxy_unset`。如果你的 FastGithub 构建使用不同的监听地址，请调整代理端口。
