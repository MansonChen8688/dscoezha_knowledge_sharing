---
name: digest_wechat_blogs
description: 将微信公众号文章链接清单抓取、归档、逐篇解读、分类并整理为团队内部 knowledge sharing 目录（16 列，含资源四成员列表与资料收集异常），并通过联网检索补齐源文献、下载论文和校验本地产物。用于处理或更新 Blogs.md 链接清单、生成或审计 Knowledge-Sharing-Catalog、补齐论文 PDF 与项目元数据。
---

# Digest WeChat Blogs

## 概述

把 `2026/Blogs.md` 中的微信公众号文章清单转化为可检索、可追溯、可离线阅读的知识分享目录。确定性执行使用仓库根目录 `tools/` 下的工具；分类判断、技术解读和源文献语义核对由 agent 完成。

## 输入与产物

- 输入：`2026/Blogs.md`（每行一个公众号文章 URL）
- 抓取工具产物：`2026/htmls/raw/<token>.html`、`2026/htmls/<token>.html`、`2026/articles/<token>.md`、`2026/htmls/index.json`
- 目录：`2026/Knowledge-Sharing-Catalog.md`（16 列，按一级分类分节，每节重复表头；博客/文献/项目/许可/本地文件合并为四成员「资源」列；已删除本地 HTML 列）
- 论文：`papers/*.pdf`
- 约束：行号与 `#ID` 对应 `Blogs.md` 中的文章序号；文件名使用文章 URL token，避免依赖排列顺序。

## 工具

运行前确认仓库根目录。工具均支持 `--help`、`--json`，参数错误退出码为 2。

| 工具 | 用途 |
| --- | --- |
| `node tools/fetch-wechat.mjs` | 抓取公众号文章、提取正文、生成自包含离线 HTML 与索引；默认复用 `2026/htmls/raw/` 缓存 |
| `node tools/download-paper.mjs` | 按 arXiv ID 或 PDF URL 下载论文到 `papers/`，校验 `%PDF-`，幂等复用已有 PDF |
| `node tools/audit-catalog.mjs` | 校验目录 16 列结构、资源列四成员格式、ID 唯一性、本地 PDF 链接与文件头，并报告缺失 PDF 与异常条目 |

## 工作流

### 1. 抓取文章

1. 确认链接清单路径与数量；增量改动先用小批量试点，例如 `node tools/fetch-wechat.mjs --from 1 --count 10 --json`，检查质量后再抓取剩余条目。
2. 默认复用原始 HTML 缓存；仅在需要更新原文或缓存损坏时加 `--refetch`。
3. 检查 `2026/htmls/index.json`：关注 `anti-bot`、`deleted`、`unknown`、`fetch-error`，以及 `picture`（图片分享类信息量有限）。失败条目要重试或在目录「资料收集异常」中记录。
4. 读取每篇的 `2026/articles/<token>.md` 做分类与总结；需要核对图片、表格或格式时再读 `2026/htmls/<token>.html`。

### 2. 逐篇分类与目录填写

按 `references/catalog-schema.md` 的 16 列结构填写目录。每次新增文章都在对应一级分类分区追加行，并保持该分区表头、分隔行和数据行列数一致。

- 分类必须细化到 `一级 → 二级 → 三级`，避免把内容塞进“LLM”“其他”这类过宽桶。
- 简介使用多级列表，至少包含核心观点、创新点、关键数据；数据从原文提取，不臆造。
- 许可优先依据仓库 LICENSE、模型页或文档确认；确认无许可/无公开项目记 `—`，确实无法确认记 `待核`。
- 维护总览计数、数据缺口、同题重复和后续动作建议；同题文章要标注择一或合并关系。

### 3. 联网查找源文献并下载

**不要只照抄博客里的链接，也不要因为博客没给文献就判为无文献。** 得到模型名、算法名、项目名或论文标题后，按 `references/source-lookup.md` 联网检索官方来源：

- 依次核对论文页/arXiv/会议 proceedings/DOI、项目 README、Hugging Face 模型卡与官方文档。
- 区分“专属论文”“前序/预印本”“所属框架论文”“领域经典原始论文”“第三方评测”，写入目录时保持标题准确，并在必要时通过简介或异常列说明关系。
- 确认没有对应论文时，文献名列和文献链接列记 `—`，异常列写“无公开论文（已联网核查）”；找不到项目或许可时同样落到异常列。
- 找到可下载文献后用工具下载，例如：

```bash
node tools/download-paper.mjs 2608.25512 2507.19946 --json
node tools/download-paper.mjs --name cvpr-2026-example.pdf "https://example.org/paper.pdf"
```

- 下载失败（付费墙、OpenReview 403/验证页、ResearchGate 限制、链接 404、响应不是 PDF）不要把 HTML 当论文保存；把原因、已找到的替代版本（如预印本）和待核字段写入「资料收集异常」。
- 资源列固定为四成员列表（`<br/>` 分隔）：`- 博客链接: <url><br/>- 文献链接: <url><br/>- 项目地址: <url>(许可)<br/>- 本地文件: [xxx.pdf](../papers/xxx.pdf)`；多个文献/项目/本地文件链接用 `；` 连接，缺失成员记 `—`。

### 4. 校验与汇报

1. 运行 `node tools/audit-catalog.mjs --json`，确保 `errors` 为空；逐条处理或明确记录 `rowsMissingPdf`、异常行与警告。
2. 确认数据行数、表数量、总列数与当前清单一致；资源列格式正确、本地文件链接全部存在，`papers/` 中 PDF 均以 `%PDF-` 开头。
3. 更新目录「数据缺口」中的 PDF 数量、无公开论文条目数、待核项和异常统计，不要保留过期数字。
4. 向用户汇报：新增/更新了哪些条目、下载了哪些论文、仍缺失的公开文献及原因、工具校验结果。

## 资源

- 目录字段、约定与分类规范：`references/catalog-schema.md`
- 源文献检索、下载与异常记录策略：`references/source-lookup.md`
- 工具契约与用法：仓库根目录 `tools/README.md`
