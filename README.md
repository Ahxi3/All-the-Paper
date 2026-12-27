# All the Paper

版本 1.2.0

本地论文工作台，提供 BabelDOC 中文及双语翻译、动态星图与三维知识图谱、研究推荐、PDF 框选问答、阅读导图和笔记。

## 启动

先安装 [uv](https://docs.astral.sh/uv/getting-started/installation/)，首次启动需要联网安装 Python 3.12、依赖和模型。

- Windows 10/11 需要 WebView2，双击 `启动 ATP-all the paper.cmd`。
- macOS 在项目目录执行 `zsh start-mac.command`，或双击有执行权限的启动脚本。建议使用 Apple Silicon。

拖动左上角图标移动窗口。左下角控制设置和窗口，右下角调整大小。按 Ctrl 或 ⌘ 并滚动缩放论文。

默认星图可拖拽、缩放，Ctrl/Cmd + K 定位论文。悬停会暂停旋转，沿关联线显示流光。右上角可暂停动画或切回三维视图。

图谱的节点颜色区分研究主题。节点亮度从高到低依次为 CCF-A（五角星）、未评级（普通圆点）、CCF-B（正方形）、CCF-C（三角形）。点击顶部等级可突出对应论文，再次点击或按 Esc 恢复。悬停会临时高亮，孤立节点随距离淡化。

翻译页可设置同时翻译 1–4 篇论文，默认 2 篇。调低上限会等正在翻译的论文完成。遇到模型限流或内存不足时可调回 1 篇。

## 论文搜索

在「搜索」中用标题或关键词检索，可将范围扩展至摘要。结果按被引次数降序排列，可按会议、期刊和 CCF 等级筛选。仅在已核实的发表记录上展示来源和等级。搜索词发送给 OpenAlex，标题检索不可用时改用 Crossref 的相关结果，两个来源的引用量分开统计。选择论文标题打开出处，有开放版本时可下载入库。

## 模型与数据

进入「设置 → 模型连接」，选择已安装并登录的 [Codex](https://developers.openai.com/codex/cli/)、[Claude Code](https://code.claude.com/docs/en/cli-reference)、[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness/tree/master/packages/bundle/headless) 或 [Antigravity CLI](https://antigravity.google/docs/cli/headless/)，指定默认模型后点击「测试并设为默认」。留空使用客户端默认值。客户端的登录、权限、计费和配额由各平台决定。DSH 使用临时 headless 配置和官方提供商。图像问答需 Codex 或支持图像的 API，其他客户端使用选区文字。

也可输入 OpenAI 兼容的 Chat Completions Base URL、密钥与模型 ID。远程地址需 HTTPS。本地服务可用 `http://127.0.0.1:端口/v1`。密钥保存到系统凭据库。

Windows 数据目录为 `%LOCALAPPDATA%\PaperAtlas`，macOS 为 `~/Library/Application Support/PaperAtlas`。PDF、阅读记录、笔记与向量库保存在本机。自动推荐和导读会调用所选服务。翻译、问答及研究分析会向该服务发送相关论文内容。文献检索会向公开学术索引查询标识符和关键词。只处理有权发送的材料。

## MCP

在「设置 → MCP 插件」选择权限，再为 Codex、Claude Code 或 DSH 安装。其他客户端可复制所选模式的 stdio 配置。重启客户端后生效。DSH 会备份并追加用户级 `cordis.patch.yml`。移除对应的客户端配置即可断开。

- **只读检索** `atp-all-the-paper` 可检索全库、分段读取论文、查看笔记及推荐。原有连接保留这些权限。
- **可操作** `atp-control` 在上述基础上支持在线搜索、批量入库、本地 PDF 导入、修正标题、翻译和状态查询、置顶、追加页内笔记、阅读跳转、图谱查询及个性化推荐。只为可信客户端开启。控制操作通过本机任务队列交给桌面端执行，必要时自动启动 ATP。

你可以直接对 Codex 说“把这次对话中提到的论文导入 ATP，置顶已核实的 CCF-A 论文，并列出未能导入的原因。”

客户端从可见对话提取论文标识，ATP 不主动读取聊天记录。`import_papers` 每批最多 50 条，支持 DOI、arXiv 编号或链接、准确标题。仅下载可获取的开放版，歧义标题返回候选。`pin_ccf_a` 默认关闭，开启后只置顶已核实的 CCF-A 论文。

`import_papers` 和 `import_pdf` 默认使用 ATP 配置的模型和额度自动翻译，包括本次导入时匹配到的未译馆藏。已翻译、排队中或翻译中的论文会跳过。只想入库时请说“仅导入，不翻译”（`translate=false`）。导入可触发自动推荐，打开论文可触发导读。长任务返回 `task_id`，用 `translation_status` 查询导入结果，再按论文 ID 查询翻译进度。

## 开发

`atp/` 存放 Python 后端，`web/` 存放界面和图谱组件，`data/` 存放 CCF 目录，`tests/` 存放测试。

在项目根目录的虚拟环境中运行 `python -X utf8 -m unittest discover -s tests -v`，桌面界面测试运行 `python -X utf8 -m tests.smoke_desktop`。

[AGPL-3.0](LICENSE) · [第三方组件和数据来源](LICENSES.txt)
