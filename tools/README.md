# Tools

面向 agent / CI 的可执行工具。这里是确定性的"执行层"；需要指导 agent 如何完成整套流程时，另建 skill 并调用这些工具。

## 约定

- 每个工具一个可执行入口 `tools/<name>.mjs`，无交互、可重复执行
- `--help` 自描述；未知或非法参数输出到 stderr 并返回退出码 2
- 诊断/进度输出 stderr，结果输出 stdout；`--json` 时 stdout 仅输出一个 JSON 对象
- 退出码：`0` 全部成功，`1` 存在失败项，`2` 参数错误
- 批量工具默认幂等：已有本地产物时复用，`--refetch` 强制重取

## 工具列表

| 工具 | 用途 | 输入 | 输出 |
| --- | --- | --- | --- |
| `fetch-wechat.mjs` | 逐篇抓取公众号文章并提取正文 | `2026/Blogs.md`（默认） | `2026/htmls/raw/<token>.html`（原始）、`2026/htmls/<token>.html`（清洗排版）、`2026/articles/*.md`、`2026/htmls/index.json` |
| `download-paper.mjs` | 下载论文 PDF 并校验文件头 | arXiv ID / PDF URL | `papers/*.pdf`（arXiv 默认 `arxiv-<id>.pdf`） |
| `audit-catalog.mjs` | 校验目录表格与本地资料完整性 | `2026/Knowledge-Sharing-Catalog.md`、`papers/` | 结构/链接/PDF/去重/缺失 PDF/异常统计 |

### fetch-wechat

```bash
node tools/fetch-wechat.mjs --from 1 --count 10
node tools/fetch-wechat.mjs --from 11 --count 96
node tools/fetch-wechat.mjs --from 1 --count 10 --refetch
node tools/fetch-wechat.mjs --from 1 --count 10 --json
node tools/fetch-wechat.mjs --from 1 --count 10 --theme my-theme.css
```

- 串行逐篇处理，请求间隔 `--delay`（默认 1200ms），失败重试 3 次
- 原始页面缓存在 `2026/htmls/raw/<token>.html`，默认复用，只重新提取与渲染；复用前用 HTML 内的 `og:url` 校验来源，列表增删/重排不会命中错文章
- 提取正文按文章 token 命名为 `2026/articles/<token>.md`，与列表顺序无关
- 清洗规则在 `tools/lib/extract.mjs`（正文/标题/日期/图片提取）；排版在 `tools/lib/render.mjs`；样式在 `tools/lib/theme.mjs`
- 渲染产物为自包含单文件 HTML：移除脚本/内联样式/`mp-*` 组件，图片改为绝对地址并懒加载，支持浅色/深色模式；用 `--theme <css>` 覆盖内置样式
- 状态取值：`ok`、`picture`（图片分享类图文，配文 + 图片画廊）、`anti-bot`、`deleted`、`unknown`、`fetch-error`
- `--json` 返回：`{ ok, range, total, succeeded, cached, failed, failures[], outputs{} }`

### download-paper

```bash
node tools/download-paper.mjs 2608.25512
node tools/download-paper.mjs --json 2608.25512 2507.19946
node tools/download-paper.mjs --name custom-paper.pdf "https://example.org/paper.pdf"
node tools/download-paper.mjs --force 2608.25512
```

- source 支持 arXiv ID / `arxiv:ID` / arXiv abs/pdf URL / 直接 PDF URL
- arXiv 输出 `papers/arxiv-<id>.pdf`；直接 URL 默认取 URL 文件名，可用 `--name` 覆盖（仅单个 source）
- 已有且具备 `%PDF-` 文件头的文件默认复用；`--force` 强制重下
- 校验响应为 PDF 后写入；403、HTML 付费墙/验证页或非 PDF 会重试 3 次并返回失败原因
- 网络异常时可回退系统 `curl`（Windows 下自动带上 `--ssl-no-revoke`）
- `--json` 返回：`{ ok, total, succeeded, cached, failed, files[] }`

### audit-catalog

```bash
node tools/audit-catalog.mjs
node tools/audit-catalog.mjs --json
node tools/audit-catalog.mjs --strict
node tools/audit-catalog.mjs --catalog 2026/Knowledge-Sharing-Catalog.md --papers-dir papers
```

- 校验每张目录表的表头、分隔行、数据行列数一致（当前 15 列，无独立「标题」列）；检查 `#ID` 格式与重复，合并行支持 `#a/#b` 复合序号
- 校验「资源」列四个成员（博客链接、文献链接、项目地址(许可)、本地文件）格式正确；博客链接须为 `[文章标题](URL)`，支持 `<br/>&nbsp;&nbsp;&nbsp;&nbsp;- ...` 嵌套子列表；检查文献名不重复（同文献/同工作应合并）
- 校验本地文件链接目标存在，PDF 具备 `%PDF-` 文件头
- 报告 `papers/` 下 PDF 数量/大小/非法文件、资源列有文献链接但无本地 PDF 的条目、带「资料收集异常」的条目
- 结构错误、断链、非法 PDF、重复文献名返回退出码 1；缺失本地 PDF 默认视为 warning，`--strict` 时也会返回 1
- `--json` 返回：`{ ok, rows, articleIds, tables, columns, localFileLinks, validLocalPdfs, papers{}, anomalyRows, anomalies[], rowsMissingPdf[], errors[], warnings[] }`
