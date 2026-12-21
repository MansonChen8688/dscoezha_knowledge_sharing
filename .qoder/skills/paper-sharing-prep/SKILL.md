---
name: paper-sharing-prep
description: 为团队 internal knowledge sharing 准备可讲的论文深读材料与演示稿：从原文全量清点建立 Claim–Evidence 论证图，按论文类型路由故事，以零基础概念底座、人话可读性审计、费曼蓝图和教学可视化解释原理与实验，再分现场主线/追问备份/课后附录生成中英 Markdown、原文图、双语 SVG 与原生 PPTX，经五角色审阅和语义校验交付。用于从 Knowledge-Sharing-Catalog 选定论文制作 15 分钟组会分享，或改进已有材料的忠实度、论证强度、可讲性与视觉质量。
---

# Paper Sharing Prep

## 概述

把一篇论文从“能读”推进到“能讲、经得住追问、看起来专业”。核心不是写摘要，而是完成一个可审计的闭环：

1. **原文全量清点**：逐页通读正文 + supplementary + appendix，清点所有图、表、公式、算法与 case，写入覆盖矩阵；旧 MD/博客只作线索。
2. **论证图**：把核心 Claim 连到原始证据，并写明证据等级、能证明什么、不能证明什么；禁止把整体提升冒充模块因果。
3. **论文类型路由**：根据主导贡献选择新机制、新损失/表示、新任务/Benchmark、系统/效率、实证/分析或多阶段时序主线，不强凑 F1/F2/F3。
4. **概念底座（备课老师）**：假设学弟/听众没有任何 background，先把任务、缩写、关键符号、评价指标与相邻概念整理成“一句人话解释 + 在本篇里指什么 + 必要来源引用”的概念卡；解释里不得用更多未解释术语堆术语，必要时联网查原始定义/survey/官方文档并区分 `[论文原文]`、`[外部补充]`、`[讲者推断]`。
5. **人话可读性（备课老师）**：中文稿先让零基础听众听懂，再谈术语完整；每句最多引入一个新术语，并按“日常动作 → 论文术语 → 在本篇里的作用”展开。定稿前朗读 `读前 30 秒`、概念底座和各模块第一句；无法被非专业者复述的句子视为不合格。
6. **费曼先行备课**：每个核心机制先写人话动作、因果、可算 toy、边界/反事实和检查题，再写 MD、绘图、做 PPT。
7. **原图锚定与主动绘图**：先抽取并核对原文 pipeline/模块/对比/case 图，再忠实重绘或主动 draw；教学图必须画真实变化与关系。
8. **分层 Deck**：现场主线只服务 2–3 个核心收获；追问备份承载额外消融/case；课后附录保留完整证据，完整性不等于现场全讲。
9. **五角色评审**：学弟、导师、UI 设计师、原作者、备课老师主动找茬，记录具体位置、修改与修改后证据。
10. **双语交付**：中文重理解、英文重现场表达；公式全部 LaTeX，事实、toy、图示与备注跨产物一致。
11. **语义校验**：除链接/CJK/表格外，检查论证图、类型路由、分层计划、SVG 使用、PPT 页级视觉与备注、派生算式和视觉验收范围。

## 输入与输出

- 输入：
  - 目录条目：`2026/Knowledge-Sharing-Catalog.md` 对应行（资源列含文献/PDF/代码）；
  - 论文：`papers/*.pdf`，缺 PDF 时先联网补源；
  - 可选：博客解读、官方 repo、补充材料。
- 输出目录：`2026/sharing/<L1>/<TOPIC>/`（一级分类使用英文目录名，如 `Visual Recognition and Segmentation`、`Depth Estimation and Geometry`、`Image Generation and Editing`、`Decision Models and Jev Ecosystem`）
  - `<TOPIC>-zh.md`、`<TOPIC>-en.md`（中文快速理解、英文实际分享）
  - `REVIEW.md`（五角色审阅记录 + 前因后果卡/外部检索来源/教学可视化选型 + 已落实修改）
  - `assets/src-figN-<slug>.png`（从原文 PDF 紧裁的论文关键原理图/机制图，语言中立，保留原图权威锚点）
  - `assets/fig1-overview-{zh,en}.svg`、`fig2-evidence-{zh,en}.svg`、`fig3-<module1>-{zh,en}.svg`、`fig4-<module2>-{zh,en}.svg`（基于原图主动重绘/归纳的双语配图）
  - `<TOPIC>-sharing.pptx`（可选但默认交付；如生成）
- 路径约定：从 topic 文件夹到论文为 `../../../../papers/<file>.pdf`，到博客归档为 `../../../articles/<id>.md`；图片为 `assets/figN-...-{zh,en}.svg`。
- 目录组织规则（必须遵守）：
  - 每个 topic 必须放在英文一级分类下：`2026/sharing/<L1>/<TOPIC>/`，禁止直接放到 `2026/sharing/<TOPIC>/`。
  - 先复用已有 L1 目录，不重复造同义分类。现有分类及归属：
    - `Visual Recognition and Segmentation`：检测、分割、定位、多模态视觉感知等，如 RECON、LLMSeg、V2-SAM、WeVisOne-VL、MMDiff、Jag、STAMP；
    - `Depth Estimation and Geometry`：深度估计、几何/度量学习等，如 MetricAnything；
    - `Image Generation and Editing`：图像生成、编辑、光照/渲染等，如 HoliLight；
    - `Decision Models and Jev Ecosystem`：决策模型、Jev 及相关应用等，如 Jev、JevRSI、D3-Turbo、LightDecision-1、Qwen-Audio-Jev、StartLux-Decision、VideoJev。
  - 仅当主题确实不属于以上分类时，才新建简短的英文 Title Case 一级目录；`<TOPIC>` 沿用算法名/缩写并保持原有大小写（如 `V2-SAM`、`JevRSI`）。
  - 因固定为两级目录，Markdown 内指向仓库根资源的链接统一为 `../../../../papers/...` 与 `../../../articles/...`。

## 工具与资源

| 资源 | 用途 |
| --- | --- |
| `references/source-inventory.md` | **写作前硬门槛**：原文覆盖矩阵 + Claim–Evidence 论证图 + 费曼备课蓝图；记录证据等级、结论边界与跨产物落点 |
| `references/storytelling.md` | 六类论文类型路由 + 故事线编织；按主导贡献选主线，不强凑模块/卡点 |
| `references/review-rubric.md` | 五角色评审清单（含备课老师）、必答问题、通过门槛与迭代规则 |
| `references/teaching-design.md` | 备课老师工作法：零基础概念底座卡、人话可读性审计、前因后果补全与联网检索标注、Feynman 四问、实验设计还原、几何/数学/物理/实验设计教学可视化、teach-back 检查 |
| `references/document-format.md` | 双语文档结构、LaTeX 公式规范、表格与链接约定 |
| `references/diagram-pipeline.md` | 原文关键原理图抽取与命名、忠实重绘/主动 draw 规范、几何/数学/物理教学图原型、四张 SVG 的叙事角色、LaTeX 公式内嵌与 PNG 嵌入 QA |
| `references/ppt-storyboard.md` | 现场主线/追问备份/课后附录分层计划、按类型删改的页面节拍、原生 PPTX 与视觉校验 |
| `references/pptx-native-math.md` | deck 原生公式（OMML）线格式、注入工作流、转换边界与离线验证清单 |
| `scripts/validate-sharing.mjs` | 结构 + 语义硬门禁：规划契约、链接/表格/CJK、SVG 全引用、PPT 页级视觉/备注、派生算式与双语数字漂移；deck 侧 warn 门禁 `EQ`（原生公式数 / 残留伪公式 run）、`DENSITY`（>1400 字符页、>260 字符单 run、<12pt 长文）、`BASELINE`（REVIEW.md 记录与包内实际 slides/media/eqs/notes 是否一致） |
| `scripts/test-validate-sharing.mjs` | 在临时目录构造合格/缺陷 fixture，回归语义校验器，不修改论文 topic |
| `scripts/deck-guard.mjs` | **改 .pptx 前必跑**：清点包内原生公式、识别 PowerPoint 重存痕迹，判定 MCP 保存是否会删公式 |
| `scripts/pptx-zip.mjs` | 纯 Node 读写 OPC 包（list/get/unpack/pack/replace/verify），保序重打包并逐字节回读自检；`replace` 单换 `ppt/media/imageN.png` 而不碰其余 part |
| `scripts/pptx-diff.mjs` | 逐 part 哈希比对两份 .pptx：证明"只动了点名的页"，或在从备份重建前确认无人工改动 |
| `scripts/omml.mjs` | OMML 构造库（`t/up/raw/sSub/sSup/frac/del/nary/fn/bar`），按 PowerPoint 自身序列化产出公式 XML |
| `scripts/math-inject.mjs` | 伪公式 → 原生公式：`--scan` 候选、`--dump` 无闸门全文 run 清单、`--map` 注入（干跑/`--out`/`--install --backup`）、`--verify` 审计 |
| `scripts/math-proof.mjs` | 把包内 `<m:oMath>` 反解成 MathML 并用 headless Edge/Chrome 出图：不打开 PowerPoint 也能目视每条公式 |
| `scripts/svg-math.mjs` | 配图 SVG 里的伪公式 → MathJax 真排版（`--map` 注入，能处理 `<tspan x dy>` 折行长句与带 `transform` 的旋转标签 / `--shot` 出 2× PNG / `--survey <dir>` 清点仍带扁平数学文本的 `fig*.svg`，已注入的文件也照实报剩余行，并单列注入器排不了的嵌套 `<tspan>` 行 / `--match <deck.pptx>` 逐字节认出哪个 `ppt/media/*.png` 是哪张图）；量宽、注入、栅格化共用一个 CDP 内核，公式不会顶开同行散文 |

PPT 生成必须调用已安装的 `Presentations:pptx`（office MCP 工具）和 UI 设计 skill（如 `ui-ux-pro-max-skill:slides`）；不要用图片冒充整页 PPT，优先原生文本/形状/图表。

deck 一旦含原生公式，就退出 MCP 写入路径（其读取器只看 `mc:Fallback`，保存会静默清空全 deck 公式），
改用 `scripts/math-inject.mjs` 在 OOXML 层注入并 `--install --backup`；细节见 `references/pptx-native-math.md`。

## 工作流

### 0. 原文清点 → 论证图 → 类型路由 → 费曼蓝图（写作前硬门槛）

按 `references/source-inventory.md` 与 `references/storytelling.md` 执行：
1. **全文清点**：登记正文/supplementary/appendix 的所有图表、numbered equation、训练/推理流程与 case；逐行核对表格数值、脚注、baseline 和指标口径。
2. **建立论证图**：在 `REVIEW.md` 的 `## 论证图` 为每个核心 Claim 填证据等级、原始锚点、能证明/不能证明、MD 与 PPT 落点。最重要 3 个 Claim 必须经得起反证审查。
3. **论文类型路由**：在 `## 论文类型路由` 写一个主导类型、可选次导类型、路由理由和证据入口；按类型选择故事，不根据旧稿或方法名字猜测。
4. **抽取原始图证据**：紧裁并预览关键 pipeline/模块/对比/case；记录输入、分支、箭头、输出、符号和来源页码。无法紧裁的整页拼图诚实记录，不伪造替代图。
5. **概念底座卡**：从论证图和覆盖矩阵反推听众必须学会的最小概念集（任务、指标、缩写、关键符号、baseline/前序方法、相邻概念），逐条写“日常动作或具体对象 → 论文术语 → 在本篇里指什么 → 一个最小例子 → 来源标注”；论文自定义术语优先标 `[论文原文]`，通用背景可标 `[外部补充]` 并给来源，讲者类比/推断标 `[讲者推断]`，查不到标 `未确认`。
6. **人话可读性审计**：逐句检查概念卡和机制开场句：每句最多一个新术语，不得用未解释术语解释术语；把“单遍读取选项字母 logit”“决策加权恰当评分的提升”一类压缩句拆成可朗读的动作，先讲模型正在做什么，再括注论文名。把首次卡壳位置与改写句写入 `REVIEW.md` 的 `### 人话审计`。
7. **费曼备课蓝图**：每个核心机制回答人话动作、因果、可算 toy、边界/反事实、检查题，并关联 Claim ID 与跨产物落点。
8. **分层计划**：在 `## 分层 Deck 计划` 先划主线、追问备份与课后附录，再写 MD/figures/slides；任何重要缺项必须回原文或明确披露，不靠删减掩盖。

### 1. 锁定论文与事实

1. 读取 `Knowledge-Sharing-Catalog.md` 对应条目，确认论文题名、算法名、PDF 路径、代码地址、许可证/异常。
2. 通读论文 PDF，优先提取：核心问题、已有方法为何失败、动机测量（如有）、方法三要素、全部关键公式与符号、主表/消融/跨数据集、局限、训练配置、代码链接与 LICENSE。
3. **先搭因果账本**：在起草前列出 `卡点 F1/F2/F3 → 模块 M1/M2 → 对应消融/证据数字与增益` 映射；没有单独消融的模块明确标“未报告”。这个账本决定故事线和图表分工。
4. **抽取原文关键原理图（必做，先于写作与绘图）**：
   - 逐页看 PDF 的图与图注，定位最能解释全局机制的原图：pipeline/framework/teaser overview、核心模块结构图、关键动机或 qualitative 图；优先取正文 Fig. 1/2 的 pipeline 和 Figure 3+ 的模块图。
   - 用 PDF 工具（如 office-pdf `read_page_region` / `export_pdf_asset`）把图紧裁为高分辨率 PNG，去掉正文 caption 但保留图内标签，保存到 `assets/src-figN-<slug>.png`（语言中立）。裁剪后预览一次：箭头、分支、模块名、公式和输入输出必须完整可见且清晰。
   - 为每张原图写一份“原图信息清单”：输入、模块与分支、箭头方向、融合/损失位置、输出、符号与维度、来源页码/图号。它是后续重绘、MD 讲解和 PPT 注释的唯一结构基准。
   - 若论文确实没有可用原理图（纯表格/仅 teaser），在图注/REVIEW 中明确写“原论文无独立 pipeline 图”，再依据方法正文主动绘制并在 REVIEW 标注为“讲者重绘”；不得编造模块。
5. **搭概念底座（备课老师，先于写稿）**：假设听众没有任何 background，列出理解核心 Claim 所必需的概念卡：任务是什么、输入输出是什么、每个缩写/符号第一次出现是什么意思、评价指标如何理解、与相邻概念差别是什么。每张卡先给一个日常动作或具体物件，再给论文术语，最后说明在本篇中的作用；论文自定义概念引论文原句/章节，通用背景可联网补 survey/原始论文/官方文档并标 `[外部补充]` 来源，讲者类比标 `[讲者推断]`，查不到标 `未确认`。
6. **中文稿人话改写（备课老师）**：重点审计读前 30 秒、概念底座和各模块第一句。连续名词短语、公式符号和三个以上术语同句是退回信号；改成“谁/模型做什么 → 看到什么变化 → 所以怎样”，保留原意与来源。英文稿可用正式术语，但不能把中文稿改写成另一种术语墙。
7. **补全前因后果（备课老师，先于写稿）**：回答“旧范式是什么 → 为何当初合理 → 什么条件下失效 → 本文改写什么假设 → 为什么是现在”。论文 background/Intro 信息不足时允许用 WebSearch/WebFetch 检索原始文献、survey、官方博客补充，并标注 `[外部补充]` 来源标题/URL/检索日期；与 `[论文原文]`、`[讲者推断]` 严格区分，查不到就写 `未确认`，不得编造。把结果写成“前因后果卡”放进 REVIEW 并融入问题现场/Hook。
8. **拆透原理与实验设计（备课老师）**：对每个核心机制回答 Feynman 四问（它到底在做什么/为什么有效/一个可算的小例子/边界）；对每张关键表还原假设、变量、对照、指标、口径、反事实与 confound。不能用“结构更高效”替代机制解释；必要时联网检索背景或查 code/blog 核对。
9. 建立“事实-出处”映射（Table/Sec/Fig 编号）。分享文档每节末或速查表标注来源；无法确认的信息明确标 `未确认`，不要编造。

### 2. 故事线与五角色评审迭代（硬门槛）

先按 `references/storytelling.md` 检查：主导类型是否有原文依据？故事是否服务核心 Claim？新机制类论文的每个模块是否回答“怎么做/为什么有效/消融增益”，其他类型是否用对应的对照/成本/发现闭环？标题连读是否成因果链？
再按 `references/review-rubric.md` 与 `references/teaching-design.md` 依次以五个角色主动找茬，把具体位置、问题、修改与修改后证据写进 `REVIEW.md`；未通过的门槛必须回改文档/图/PPT。

- **基础较差的学弟**：能否 1 句话说明问题？每个术语首次出现是否解释？每个卡点后面是否直观解释“为什么这招管用”？类比是否准确不误导？图能否脱离正文读懂？如“下采样表格 + 两副眼镜类比”。
- **导师**：问题定义是否准确？真实创新点（新问题/新机制/新证据）是什么，哪些只是组合工程？每个模块的消融是否给出逐点增益并归因正确？价值与边界？给后续工作什么接口与可证伪问题？补“导师追问”与“后续工作”。
- **UI 设计师**：15 分钟节奏是否有张力（Hook→问题→洞察→机制+证据→边界）？方法页/证据页是否都有嵌入视觉、没有纯文字页？每页一个核心信息？图/表的视觉层级、颜色语义、字号、留白、对比度是否专业？给出具体修改并落到图/幻灯片。
- **原作者**：公式符号、eq 编号、维度、初值、指标口径、消融结论是否忠于原文？区分“论文原意 / 讲者类比 / 延伸问题”；检查容易讲错的地方（如 Eq.(1) 是线性投影 `U_i^m r_i^m` 而非逐元素乘法、Table 4 与 Table 1 口径差）。
- **备课老师**：零基础听众是否能靠概念底座卡跟上？中文稿是否真的讲人话，还是把论文摘要重新压缩了一遍？读前 30 秒、概念底座、各模块第一句能否被非专业者朗读并复述？前因后果是否讲清（背景不足时是否检索并标注来源）？原理是否已备到能用费曼式人话 + toy example 讲清？实验设计（假设/干预/对照/指标/反事实）是否可视化而非只贴表？图是否从几何/数学/物理等角度画出“变化与因果”，而不是把句子装进圆角框？讲者备注是否有检查题/板书提示？

### 3. 双语 Markdown

按 `references/storytelling.md` 与 `references/document-format.md` 写：
- 中文版便于快速理解，保留口语解释与类比；英文版做忠实翻译并适配展示表达。
- 每个方法模块按四拍写：卡点（回指 F#）→ 怎么做（嵌入机制图 + 步骤 + 公式）→ 为什么能解决（因果链）→ 证据（消融行 + 每个点增益）；末尾一句过渡。
- 禁止把全部消融堆到独立实验节；总账页只放主结果与代价权衡。
- 所有数学内容使用 LaTeX：行内 `$...$`、独立公式 `$$...$$`；禁止用代码块/反引号写伪公式。
- 含 ≥3 个公式的主题，在第一个公式前给符号表（`references/teaching-design.md` 1.0.1）：符号 / 在本篇里的人话含义 / 取值范围或量纲 / 首次出现 / 谁冻结谁被学习；它同时是 SVG 内嵌公式与 PPTX 原生公式的唯一基准，一个字母不得有两个含义。
- 表格列数一致；图注写“看什么 + 一句结论 + 来源”，图嵌入对应小节；公式必须以论文为准，符号解释紧随公式。
- 按 `references/teaching-design.md` 把备课结果写进正文：问题现场前补概念底座卡与“前因后果”（外部补充标来源）；概念先用人话动作讲，再附论文术语，避免 StartLux 式“底座”本身变成术语墙；关键公式/机制旁配 toy example 或几何/物理/数值解释；实验段写清“假设→干预→对照→指标→反事实”；章末或角色审阅补“备课老师视角”。

### 4. 原文图锚定、双语 SVG 与主动 draw

按 `references/diagram-pipeline.md` 执行：
1. **原图入 MD**：总览/方法节嵌入对应 `assets/src-figN-<slug>.png`，图注写清“原论文 Fig. N, p. X + 该看什么 + 一句结论”。原图是权威 pipeline 锚点，不能用泛泛方框替代；main comparison/overview/module 图、supplementary 消融表与 qualitative case 图都要进 MD；若原图信息过密，可在旁边配简化重绘图解释。
2. **忠实重绘 + 主动 draw**（4 张图：总览、证据、模块 A、模块 B/消融）：
   - 图 1 总览：按原图信息清单重绘“输入→DiT/骨干→特征抽取→模块/融合→输出”，保留真实分支与关键符号；也可与原图组成“原图 + 讲解图”双视觉；
   - 图 2 动机或关键证据（真实测量柱状/折线/失败模式对比）；
   - 图 3 模块 A 机制：把原图某一块放大成可讲的“输入→操作→输出→消除哪个卡点”，带公式/维度；
   - 图 4 模块 B 展开，或消融增益分解（基线→+模块→最终，逐点增益）。
   - **主动 draw** 指根据 presentation 节奏自己设计清晰的流程/对照/因果示意（步骤卡、分支、张量形状、前后对比、类比图），不是把原图模糊截图塞进幻灯片，也不是只写标题；重绘的每个框/箭头必须能回到原图或正文依据。
   - **教学可视化（备课老师）**：不能停留在“文字+圆角框”。至少用几何（坐标/网格/向量/轨迹/局部放大）、数学（维度链/toy 数字/曲线拐点/差距变化）、物理直觉（噪声/信号/流/能量类比并回映变量）或实验设计（假设-干预-对照-指标-反事实）画清“变化与因果”；方框必须承载操作/状态变化或有可计算标注。
3. 方法图必须能看出“输入→操作→输出→消除哪个卡点”，并至少 1 张图回答“为什么有效”的教学解释；证据图必须有逐点增益 + 实验设计逻辑，不只写总 SOTA。
4. 中英各一版；英文图不得含 CJK；图内文本不溢出、不重叠、字号可读。生成后用无头浏览器截图逐张检查并修正（原图也要检查紧裁边界与清晰度）。
5. **图内公式必须排版，不能留扁平 Unicode**：`q²`、`s(q,1)-s(q,0)=W(q)`、`∂E[s]/∂q` 这类字形进了 2× PNG 就是伪 TeX，deck 文本框治好了、配图里还留着同一毛病。在 topic 目录写 `svg-math-map.mjs` 导出 `figures.<key> = { formulas, jobs, zh }`（`formulas` 中英共用，逐条与 `<TOPIC>-zh.md` 的 LaTeX 对应），先 `--lang zh` 再英文，最后 `--shot --scale 2` 出嵌图 PNG；含原生公式的 deck 只能整图重出后用 `scripts/pptx-zip.mjs replace <deck>.pptx <ppt/media/…png> --with <new>.png` 换进包（媒体名可能是 `mergedN.png`，且 deck 嵌的是 @1x 还是 @2x 要看原部件尺寸）。换之前跑 `--match <deck>.pptx` 认图：它把每张 SVG 按包内比例重新栅格化并逐字节比对，`bytes identical` 才算认出，`~` 的行要导出部件肉眼比对，`-` 的行是论文原图裁图/GIF。脚本每次打印 `flat math text left / MathJax blocks / dangling refs / glued pieces`，必须为 `0 / >0 / 0 / 0`（`glued` 是公式两侧空格被 SVG 剥掉造成的 `p₁kept` 粘字）；增删 `jobs` 后从 `.tmp-eqproof/<topic>/svg-orig/` 里的**原图**整张重注入，不要在已注入版上补，否则旧 job 全部报 `no match`、末尾计数也不再覆盖整图。尺寸、id 前缀、NBSP、`\tfrac` 等坑见 `references/diagram-pipeline.md` §3。范围清点：`node scripts/svg-math.mjs --survey 2026/sharing`。

### 5. 生成 PPTX

调用 `Presentations:pptx` 与 UI 设计 skill，按 `references/ppt-storyboard.md`：
1. 用 `begin_deck` 建 1280×720 新 deck；按 `## 分层 Deck 计划` 写 `set_plan`，主线通常 10–14 页/15 分钟，backup 放在主线之后，不为覆盖全部 supplementary 而打断故事。
2. **把原文关键原理图、关键 case 与英文 SVG 渲成的 2× PNG 真正嵌入对应主线或 backup 页**：至少 1 张原图（若论文有）；所有生成的英文 SVG 至少使用一次。方法/证据页禁止纯文字，每个核心 Claim 的机制与证据同页或紧邻。
3. 添加讲者备注（英文 deck 默认英文备注，每页 2–5 句，含过渡句；关键页加 1 句直观类比、1 个 teach-back 检查问题或 1 步板书顺序）。
4. `check_deck` → 修正 → `save_document`；保存后用 `read_slide`/`read_text` 核对每页确实有图片元素、数字一致、无溢出。
5. 包结构检查用 `node scripts/pptx-zip.mjs verify <TOPIC>-sharing.pptx`（页数、媒体数、条目名合法性一并给出，不依赖 `unzip`）：媒体必须 ≥ 4（原文图 + 4 张重绘图，默认全部嵌入）。
6. **公式转原生（每次 deck 文本大改后重做）**：`scripts/deck-guard.mjs --deck <pptx>` 判 hazard → `scripts/math-inject.mjs --scan --all` 列出伪公式 run → 在 topic 目录写 `math-map.mjs`，AST 与 `<TOPIC>-zh.md` 的 LaTeX 逐项对应 → 干跑核对日志 → `--install --backup <TOPIC>-sharing_bak_<N>.pptx` → `--verify` 出四项结构验证 → `scripts/pptx-diff.mjs --before <bak> --after <pptx>` 出“改了哪几个 part”的爆炸半径证据（预期只有点名页） → `scripts/math-proof.mjs --deck <pptx> --out .tmp-eqproof` 把包内 OMML 反解成 MathML 并用 headless Edge 出图，逐张确认没有丢算子、上下标错位或空公式（不打开 PowerPoint 时唯一的视觉证据，仍不能替代整页版式检查）。该轮 `REVIEW.md` 末尾写 `<!-- baseline: slides=… media=… eqs=… notes=… -->`，数字取包内实际，供下一轮 `BASELINE` 比对。仍未注入的 run 在 REVIEW.md 逐条写“未做原生公式 + 原因”（引用/单位/装饰符不算遗漏）。此后该 deck 禁止再经 MCP 保存，一切改动走 OOXML；规则与验证清单见 `references/pptx-native-math.md`。

### 6. 校验与交付

运行：

```bash
node .qoder/skills/paper-sharing-prep/scripts/test-validate-sharing.mjs
node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/RECON"
```

断言通过：五个 REVIEW 规划节与五角色齐全；论证图 Claim 有证据锚点、边界与落点；类型路由和三层 deck 可机读；MD 链接/表格/CJK、SVG 成对且全引用、原文图逐张引用；PPT 媒体覆盖生成图、逐页 notes 与方法/证据视觉存在；派生算式可复算。双语数字漂移与未做整页视觉预览必须显式报告，不能用 `All checks passed` 掩盖 warning。

再人工核对故事线、费曼清单和视觉渲染；`check_deck` 只证明几何/文本检查，不等于整页视觉验收。最后向用户汇报：论文类型与核心理由、Claim–Evidence 主线、三层内容分配、产物路径、媒体数、语义校验结果与未验证事项。

## 质量红线

- 不编造论文数字/公式/实验；无法核实的点标注为“待核对”，没有单独消融就标“未报告”，不编增益。
- **禁止依赖旧 Markdown/博客改写**：必须从原文 PDF（含 supplementary/appendix）做 `原文全量清点` 覆盖矩阵 + `费曼备课蓝图`；主文/supplementary 的重要图、表、公式、case 缺一或未落位就返工。
- **禁止照抄旧表**：所有表格逐行对照 PDF 核对；Table 口径不一致（正文 vs 表格、不同 baseline/重训/split）必须显式标注。
- **禁止“摘要式丢三落四”**：supplementary 消融、failure case、per-scene/per-expert 分析、runtime/FLOPs 都要进 MD；按论证作用进入主线或 backup，课后附录项写明原文定位与省略理由。
- **禁止无证据的因果叙事**：核心 Claim 必须进论证图并标证据等级；整体结果、跨表差值或 toy 不得冒充单模块因果证据。
- **禁止模板反客为主**：论文类型路由决定故事；不为凑 F1/F2/F3、固定模块页数或 evidence 页数扭曲论文。
- **禁止把完整等同全讲**：15 分钟主线只服务 2–3 个核心收获；额外消融/case 进 backup，完整记录留 MD/附录。
- 不把类比当结论；导师视角必须明确“真实创新点 vs 工程组合”。
- **禁止方法与证据割裂**：每个方法模块必须紧跟“怎么做→为什么有效→消融增益”，不能把消融全留到最后。
- **禁止丢失原论文 pipeline**：起草前必须先从 PDF 抽取关键原理图并列出“原图信息清单”；总览/方法页必须体现真实 pipeline 的输入、分支、模块与输出，不能只画泛化方框。原图确实不存在时须在 REVIEW 标注为“讲者重绘”。
- **禁止纯文字 PPT**：方法页与证据页必须有嵌入的机制图/流程图/图表；整份 PPTX 至少嵌入 4 张图（`ppt/media/` ≥ 4，含至少 1 张原文关键图或忠实重绘），Markdown 对应小节也要嵌入原图与重绘图。
- **禁止“文本框住文字”的伪可视化**：教学图必须画几何/数学/物理/实验设计中的真实变化或关系（带轴、维度、toy 数字、前后对照或反事实），不能只是把结论句放进圆角框配箭头。
- **禁止未标注的外部背景**：联网补充的前因后果/背景必须标 `[外部补充]` 来源；不得把外部说法冒充论文原文或编造历史。
- 英文版/英文图不得残留中文；图中不留公式占位 marker。
- 不破坏已有 `2026/sharing/<L1>/<其他 topic>/`；增量处理先试点一个 topic 再批量。
