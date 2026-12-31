---
title: 使用 Git 配置管理 Hooks
date: 2026-12-31 23:00:00+08
description: |
  Git v2.54 引入了基于配置的 hooks，从此使用原生功能进行管理，尽可能减少第三方依赖。
tags:
  - Git
---
Git v2.54.0 原生支持了使用配置定义 hooks。现在可以这样：

```ini
[hook "eslint"]
    event = pre-commit
    command = npx eslint .
```

在此之前 JS 生态通常使用 simple-git-hooks、husky 或 yorkie。

```json
{
  "simple-git-hooks": {
    "pre-commit": "npx eslint"
  }
}
```

两者的写法基本一致。所以可以简单地替换。

基于配置的 hooks 可以在系统、用户、本地三个层面定义，唯独无法跟随仓库分发。但 git 支持在配置中包含另一份配置。

将 git hooks 配置放在 `./.githooks`，再在本地配置中引用，现在 hooks 就可以由 git 管理了。

```sh
git config include.path ../.githooks
```

由于引用配置的配置还保存在本地，所以选择在 [npm 安装依赖前（`prepare` 脚本）](https://docs.npmjs.com/cli/v12/using-npm/scripts#prepare-and-prepublish)进行引用：

```json
{
  "scripts": {
    "prepare": "git config include.path ../.githooks"
  }
}
```

---

v2.54 同时还引入了 `git history` 命令，可以比起 `git rebase` 更方便地编辑历史，我很喜欢。如果对其他版本更新感兴趣可以查看 [GitHub Blog 的 Highlights from Git 2.54](https://blog.github.com/open-source/git/highlights-from-git-2-54)。
