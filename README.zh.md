# dsh-plugins

小型、无需构建的 JavaScript DeepSeek Harness 插件。一次只装一个文件夹。别 pip 装错 dsh。

**注意：别 pip 装错 dsh。** 官方 CLI 是 `@deepseek-ai/dsh`（今天仍是 `0.1.0-rc.6`）。PyPI 上的 `deepseek-harness-cli` 是另一个工具（`dsh doctor` / `dsh chat`）。帮助里该有 `profile` / `web` / `plugin`，不该有 `doctor`。

GitHub topic：`dsh-plugin`。English: [README.md](README.md)

## 包

本仓库是合集。姊妹插件在各自仓库，这里不重复打包。

| 包 | 工具 | 做什么 |
|---|---|---|
| [dsh-cli-guard](packages/dsh-cli-guard) | `check_dsh_cli` | 报告 PATH 上的 `dsh` 是官方还是抢命令的 PyPI 包 |
| [dsh-title-count](packages/dsh-title-count) | `count_title` | 按 Unicode 码点计长，对照小红书 20 / 头条 30 |
| [dsh-handoff](packages/dsh-handoff) | `write_handoff` | 写下双语 `HANDOFF.md` 给下一趟智能体 |
| [dsh-xhs-note](https://github.com/guobinmengxiang-rgb/dsh-xhs-note) | `format_xhs_note` | 排小红书笔记（姊妹仓库） |
| [dsh-memory-canvas](https://github.com/guobinmengxiang-rgb/dsh-memory-canvas) | `memory_offload` / `memory_recall` / `memory_canvas` | 把大日志卸到 refs + Mermaid 画布（姊妹仓库） |

## 装进 profile

纯 JS。哈希必须加引号。

    dsh plugin --profile web add "github:guobinmengxiang-rgb/dsh-plugins#path:/packages/dsh-cli-guard"

    dsh plugin --profile web add "github:guobinmengxiang-rgb/dsh-plugins#path:/packages/dsh-title-count"

    dsh plugin --profile web add "github:guobinmengxiang-rgb/dsh-plugins#path:/packages/dsh-handoff"

先不启动、只看组合后的层：

    dsh --profile web --dump-config

应看见对应插件层，再按平常方式启动。

## 不装 dsh 先跑

    node packages/dsh-cli-guard/demo.mjs
    node packages/dsh-title-count/demo.mjs
    node packages/dsh-handoff/demo.mjs

PATH 上没有 dsh 时，dsh-cli-guard 仍会打印报告（UNKNOWN）。

## 诚实边界

- 这是开发者预览：THERE WILL BE COMPATIBILITY-BREAKING CHANGES.
- Preview will break.
- 插件在你的机器上跑。
- 组合包的 cordis.patch.yml 用的是包名，不是文件系统路径。

## 官方文档与相关

- 第一个插件：https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/
- 打包与安装：https://deepseek-harness.github.io/deepseek-harness/en/develop/basic/publish
- Cordis：https://github.com/cordiverse/cordis
- 课程：https://github.com/guobinmengxiang-rgb/dsh-getting-started
- 精选列表：https://github.com/guobinmengxiang-rgb/awesome-dsh
- 技能包（handoff-md）：https://github.com/guobinmengxiang-rgb/skills

## 许可

MIT (c) 2026 国彬 张
