# dscoezha_knowledge_sharing
OOCL DSCoE-ZHA Knowledge Sharing Preparation

## 文章抓取工具

逐篇抓取 `2026/Blogs.md` 中的公众号文章：原始 HTML 缓存在 `2026/htmls/raw/`，清洗排版后的可离线阅读 HTML 保存在 `2026/htmls/`，提取后的正文存到 `2026/articles/`，索引在 `2026/htmls/index.json`。支持断点续跑：本地已有 HTML 时直接复用，不重复请求。工具契约见 [tools/README.md](tools/README.md)。

```bash
# 抓取第 1–10 篇
node tools/fetch-wechat.mjs --from 1 --count 10

# 抓取剩余 96 篇
node tools/fetch-wechat.mjs --from 11 --count 96

# 忽略缓存强制重新下载
node tools/fetch-wechat.mjs --from 1 --count 10 --refetch

# 用自定义 CSS 替换内置阅读样式
node tools/fetch-wechat.mjs --from 1 --count 10 --theme path/to/theme.css
```

调整正文/标题/发布日期等解析规则时，修改 `tools/lib/extract.mjs`；调整清洗与排版规则时，修改 `tools/lib/render.mjs`（默认样式在 `tools/lib/theme.mjs`）。再重跑命令即可用本地 `2026/htmls/raw/` 重新提取和渲染，不会重新下载。`2026/htmls/` 与 `2026/articles/` 默认被 git 忽略。


## Knowledge Sharing Skill

整套「抓取 → 逐篇分类 → 按文献去重合并 → 联网补源文献 → 下载论文 → 校验目录」流程已固化为项目级 skill：

- 目录产物：`2026/Knowledge-Sharing-Catalog.md`（15 列、无独立标题列；同一文献/工作合并为一条，差异字段转子列表；文章标题写入「资源 → 博客链接」超链接）

- Skill 定义：`.qoder/skills/digest_wechat_blogs/SKILL.md`
- 目录字段与规范：`.qoder/skills/digest_wechat_blogs/references/catalog-schema.md`
- 源文献检索策略：`.qoder/skills/digest_wechat_blogs/references/source-lookup.md`
- 可执行工具：`tools/fetch-wechat.mjs`、`tools/download-paper.mjs`、`tools/audit-catalog.mjs`（契约见 [tools/README.md](tools/README.md)）
