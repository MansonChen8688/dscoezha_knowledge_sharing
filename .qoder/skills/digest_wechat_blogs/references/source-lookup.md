# Source Literature Lookup

## 原则

- 博客/公众号只是线索，不是完整书目信息。拿到模型名、算法名、项目名或论文标题后，必须联网查官方来源。
- 优先确认“真正的源文献”而非依赖文章里的链接：论文页、会议 proceedings、出版商 DOI、官方项目 README、Hugging Face 模型卡。
- 区分以下关系并在目录中准确表达，不能把关联论文冒充专属论文：
  - 专属论文/技术报告
  - 前序工作或预印本（如 SCALAR 预印本之于 SCALAR++）
  - 所属框架/底层组件论文（如 Cordis 之于 DeepSeek Harness、vLLM Semantic Router 之于 d3-turbo）
  - 领域经典原始论文（如 Gabor 1946 之于 Gabor 变换、Chan–Vese / Mumford–Shah 之于水平集分割）
  - 第三方评测/解读论文（如 Jev 相关第三方论文）
- 确认不存在公开论文时，在文献名列和文献链接列记 `—`，并在异常列写 `无公开论文（已联网核查）`；不要臆造标题或把产品页当归档论文。

## 检索路径

1. **arXiv**：按标题/技术名查 `arxiv.org/abs/<id>`，查看 abstract 页面确认标题、作者、日期；下载 PDF 用工具传入 ID。
2. **会议 proceedings**：
   - ICLR：`proceedings.iclr.cc/paper_files/paper/<year>/file/<hash>-Paper-Conference.pdf` 可直接下载；OpenReview 可能被 403/Cloudflare 拦截。
   - CVPR/ICCV/WACV：`openaccess.thecvf.com` 论文页面；PDF 链接一般在页面内。
   - ECCV：`eccv.ecva.net/virtual/.../poster/<id>` 及 `media.eventhosts.cc/Conferences/ECCV<year>/pdfs/<id>.pdf`。
   - NeurIPS/AAAI/ACL 等：官方 proceedings 或 arXiv 版本。
3. **DOI/经典论文**：用 Crossref API 核对标题与 DOI，例如 `https://api.crossref.org/works/<doi>`；经典论文找官方/大学存档 PDF，不以 ResearchGate 为唯一来源。
4. **项目 README / 模型卡**：检索 `paper`、`arXiv`、`bibtex`、`citation`、`technical report` 等关键词，确认项目是否引用底层论文或框架论文；模型卡没有链接时再做标题/技术名搜索。
5. **访问受限判断**：
   - HTTP 401/403、Cloudflare/Turnstile 验证页 → 记为访问被拦截，不要保存响应 HTML。
   - Springer/Elsevier 等返回付费墙 HTML 或 PDF 下载需订阅 → 记为付费墙；尝试 arXiv/预印本/作者主页替代版本。
   - ResearchGate 通常拦截下载或仅显示 Request full-text → 不依赖其下载。
   - OpenReview forum/API/PDF 在部分环境返回 403；若论文已中稿，改从 venue proceedings 找官方 PDF；未正式发表则记录待开放获取。
   - 下载工具的响应必须是 `%PDF-` 文件头，否则视为失败（HTML 验证页、错误页都不能当 PDF）。

## 下载与命名

使用工具下载并校验：

```bash
node tools/download-paper.mjs <arxiv-id|arxiv-url|pdf-url> [more...]
node tools/download-paper.mjs --dir papers --json 2608.25512
node tools/download-paper.mjs --name gabor-1946-theory-of-communication.pdf <pdf-url>
```

命名约定：

- arXiv：`arxiv-<id>.pdf`，如 `arxiv-2608.25512.pdf`
- ICLR：`iclr-<year>-<hash>.pdf`
- CVPR：`cvpr-<year>-<firstauthor>_<shorttitle>.pdf`
- 经典/其他：小写连字符语义名，如 `chan-vese-2001-active-contours-without-edges.pdf`、`gabor-1946-theory-of-communication.pdf`
- 同一 PDF 被多行引用时复用已有文件并在各行「资源 → 本地文件」成员链接它，不重复下载。
- 同一文献/工作被多篇博客报道时只保留一条合并行：`#` 记录全部原始 ID，博客链接写成带文章标题的子列表（`[标题](URL)`），差异字段转子列表；同一 arXiv 论文的 `/abs/` 与 `/pdf/` 链接先规范为 `/abs/` 再去重。主题相近但文献/工作不同的独立文章不要合并。

## 异常与收尾

- 找到但下载失败：资源列「文献链接」成员仍保留（可附替代版本链接），「本地文件」成员写 `—`，异常列写明原因。
- 下载到替代版本（如预印本）而非正式版：资源列「本地文件」指向替代版，异常列明确写“正式版付费墙/受限，已补预印本”。
- 无论文/无项目/无许可/链接 404/待核字段/来源未识别/仅配文，都写入 `资料收集异常` 列。
- 修改后运行 `node tools/audit-catalog.mjs --json`，确认本地链接存在、PDF 文件头有效，并更新目录「数据缺口」中的统计与仍缺失文献说明。
