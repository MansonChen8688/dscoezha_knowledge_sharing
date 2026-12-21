# 图示生成流水线（原文关键图抽取 + 主动重绘 SVG + LaTeX）

图是叙事骨架，不是装饰。顺序必须是：**全量清点原文 → 建立 Claim–Evidence 论证图 → 按论文类型路由 → 抽取原图并列信息清单 → 写费曼 toy 蓝图 → 重绘/主动 draw → 按主线/backup/附录嵌入**。禁止先写文字再凭印象编一个泛化流程图，禁止从旧 Markdown 抄图意；图的详略由论证作用决定，不由数量指标决定。

## 0. 主文 + supplementary 原图抽取（必做，不只是 Fig. 1）

- 除主文 pipeline/overview/模块图外，**必须翻 supplementary**：补充消融表（逐行数值）、补充对比图、qualitative case、per-expert/per-scene 分析、跨数据集 case 图都要抽取为 `assets/src-figN-<slug>.png` 或完整抄录为表格。至少 1 张 supplementary qualitative case 图进入 MD 与 PPT（或写清 deck 省略理由但 MD 必须嵌入）。
- 抽取的每张图都要预览：完整、无正文 caption 残留、无左右栏文字残边、标签/箭头/图例完整、PNG 宽度 ≥ 800 px；不达标重新调 rect 再导。
- 生成配图前，先在 `REVIEW.md` 覆盖矩阵写明每张原图/原表/原公式在 MD 哪节、哪张 SVG/source fig、PPT 哪页。

## 1. 原文关键原理图抽取（必做）

### 找什么
- 先找 **pipeline / framework / overview** 原图（通常是 Fig. 1 或 Fig. 2），它决定全局数据流和分支；
- 再找每个核心模块的 **architecture / module** 原图（如 temporal aggregation、attention、decoder、head、loss 结构）；
- 如有动机分析、qualitative 对比、失败样例图，可抽取作为“问题现场/证据”的锚点；
- 保留原图 Figure 编号与页码，之后所有文字、重绘图、PPT 注释都要能追到这张原图或论文正文。

### 怎么抽取
1. 用 PDF 工具（office-pdf `read_pages` 先看图注/页码，`read_page_region` 预览整页与目标区域）定位图表矩形。
2. 用 `export_pdf_asset` 的 `regionImage`（或等效高分辨率渲染）紧裁为 PNG，建议 3× 渲染（宽度 ≥ 1200 px；机制图文字必须清晰）。
3. 裁剪边界：
   - **去掉**正文 caption 文字，但保留图内所有标题/标签/公式/箭头/图例；
   - 四边留 4–8 px 余量，不能切掉箭头、最左/最右模块或上标；
   - 白色背景保持干净，不做模糊缩放或二次 JPEG 压缩。
4. 命名：`assets/src-figN-<slug>.png`，例如 `assets/src-fig2-pipeline.png`、`assets/src-fig3-module.png`。语言中立，中英 Markdown 共用。
5. 抽取后必须 `read_page_region`/打开 PNG 目视检查一次：是否完整、清晰、未截断；不合格重新调 rect 再导。

### 原图信息清单（写进临时笔记或 REVIEW）
每张原图记录：
- 原图来源：`Fig. N, p. X`；
- 输入：文本/图像/latent/噪声/时间步等，及其张量与维度；
- 主干与位置：哪些分支冻结、哪些模块可训练、模块画在 pipeline 的哪一段；
- 数据流与分支：每条箭头的起止、融合方式（concat / sum / gating / attention / cross-attention）；
- 输出与头：输出模态、decoder/head、loss 在哪；
- 图中全部符号/缩写与对应正文公式；
- 必讲要点：听众不看正文时，图上必须能指出哪 3–4 个关键结构。

## 2. 重绘与主动 draw 的规则

“主动 draw” = 根据 presentation 的讲解任务，把原图信息重新组织成观众一眼能懂的示意，不是复制一句标题，也不是只贴模糊截图。**更进一步，教学图要画“变化、关系和因果”，不是把结论句塞进圆角框再配箭头。**

### 教学可视化原型（至少选 2 种贯穿全篇，优先服务备课老师）
| 原型 | 适合讲什么 | 必画元素（缺一不够） |
| --- | --- | --- |
| 几何/空间 | 坐标/框/掩码、特征图、attention、投影、采样轨迹 | 坐标轴或网格、形状/区域/向量、轨迹或局部放大、颜色语义和尺寸标注 |
| 数学/数值 | 公式、加权、softmax、损失、维度变换 | 符号→变量表、维度链、具体 toy 数字代入（如 3 个时间步权重和为 1）、前后对比、曲线拐点 |
| 物理/直觉 | 扩散/噪声、梯度、信号、流/滤波、能量 | 带方向和量的物理类比图、类比量与原变量的对应标注、最后回到论文语言 |
| 实验设计 | 消融、对照、泛化、失败模式 | 假设→干预→对照→指标→反事实；控制变量；增益分解；confound/未解释项 |
| 过程/时间 | pipeline、多步/多时间步、分支汇合 | 时间轴、每步输入输出、分支汇合、每步张量形状/维度 |

教学图硬规则：
- 一图一概念；图里必须有轴/单位/维度/具体数字或明确前后变化，读者能回答“看哪里、变了什么、所以呢”。
- 至少 1 张图解释**原理为什么有效**（几何/数学/物理变化），至少 1 张图解释**实验如何证明**（假设-干预-对照-指标-反事实）。
- 只有圆角框 + 箭头 + 一句结论，没有操作、状态变化或可计算标注，不算教学可视化；方框必须承载真实操作/状态。
- 需要动态过程时，可主动拆成 2–4 张静态“分镜”：初始状态 → 干预 → 中间量 → 结果；PPT 中可连续两页或同页多格呈现。

### 四张双语 SVG 的叙事角色
> 只画“圆角框 + 箭头 + 一句结论”的流程图一律返工；每张机制图必须有几何网格/坐标、数学 toy 数值/维度链、前后对比或可计算标注。

| 图 | 叙事任务 | 画什么 | 必须带 |
| --- | --- | --- | --- |
| 图 1 总览 | 讲清全局输入输出与核心对照 | 严格按原图信息清单重绘 pipeline：输入 → 冻结 DiT/骨干 → 特征抽取 → 融合/模块 → 任务头 → 输出；可含 baseline vs 本文路径对照；标注 loss/训练分支 | 一句话 takeaway 标题、颜色语义图例、分支完整、关键维度/时间步 |
| 图 2 证据/卡点 | 证明问题确实存在或哪条路线更优 | 论文真实测量柱状/折线/失败模式对比；数字标在柱上并标来源；只算作实验设计图时须含假设/干预/对照/指标/反事实 | 对比结论、基线、单位；实验设计标注（对照是否公平/口径）；不画无来源数字 |
| 图 3 模块 A 机制 | 回答“作者怎么做 + 为什么有效” | 用几何/数学 toy 把核心公式画出来（如 patch 网格相似度、top-1 匹配、贪心点筛选、维度链、toy 输入→操作→输出），旁注“解决卡点 F#” | 坐标/网格/维度、toy 数值、输入→操作→输出、关键公式、因果提示 |
| 图 4 模块 B/selector 机制 | 展开第二个模块或 selector/后处理 | 机制流或几何/数学 toy（如 3 候选反投影距离、加权和、门控、前后对比）或消融增益瀑布；辅助补充消融可放同图 or 证据页 | 每点增益数字 / 与卡点对应 / 反事实标注 / toy 数字与公式一致 |
| 增补图（可选但推荐） | 讲清实验设计或多模块组合 | 假设→干预→对照→指标→反事实；或 expert/scene 分工、runtime-FLOPs 权衡图 | 控制变量、口径、confound/未解释项、数据来源 |

### 忠实性红线
- 重绘图的每个模块、分支、箭头、公式、张量维度必须能回到原图或论文正文；不能少画关键分支（如 discriminative 分支、concept attention 分支、skip/gating）或改变融合顺序。
- 原图与重绘图不是二选一：**总览/方法小节优先并排或先后给出原图 + 重绘讲解图**；原图保持权威，重绘图负责“中文可读 / 步骤化 / 因果标注”。
- 原图信息过密时，不要硬把所有文字塞进重绘 SVG；拆成“总览保留原图 + 模块放大重绘 + PPT callout”。
- 若论文没有独立 pipeline 图：在 REVIEW 明确写“原论文无独立 pipeline 图”，主动 draw 必须基于正文的模块顺序/公式，并标为“讲者重绘”。
- 统一配色：可见光蓝 `#2563eb`、热红外橙 `#ea580c`、恢复青 `#0d9488`、转换紫 `#7c3aed`；背景 `#f8fafc`，文字 `#0f172a`。中英布局共用同一几何，仅替换文字。
- 图内主标题写结论而不是“Overview”；图注写清“该看什么 + 一句结论 + 来源”。
- 数学/几何图优先画“量的变化”而不是名词框：如权重随 timestep 的曲线、softmax 权重和、张量维度链、坐标框偏移向量、注意力网格高亮、前后特征对比小图；必要时配 toy example 数值。

### 可比性红线（同轴对照）

“把两样东西放在一起”只有在共享刻度时才是比较，否则只是两张并排的画。

- 同一张图或并排子图里被比较的曲线/柱子，必须共享**横轴定义、纵轴定义、量纲与取值范围**；量程不同的两条曲线不得并排冒充可比，要么归一化并写明，要么拆页各自给轴。
- 每个面板先自答四件事再动笔：横轴是什么、纵轴是什么、曲线/柱子代表什么、变大是更好还是更差。任一项答不出，这张图就是装饰。
- 差异要画在读者看得见的地方：同一语义固定同一颜色，共享网格线，增益直接标 `+x / −y`；不能把结论只写在图注里让读者自己心算。
- 要比较“同一把尺子在答案正确 / 错误时的行为”，两种 case 必须落在同一张图上（或严格同轴的左右子图），不允许一页画对的、下一页画错的让读者回忆上一页。
- 判定量（阈值、gate、boundary）必须在图上标出位置，并展示其邻域：正确侧“差一点就被拦”、错误侧“差一点就放过”的样本要能被指出来（放大 inset、局部刻度或标注具体样本）。没有邻域的阈值图等于没讲机制。

## 3. 文本中的公式不能留纯文本

1. 建临时目录（不要放进仓库），下载 `tex-svg.js`（MathJax 3.2.2）：
   `curl -L -o tex-svg.js https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js`
2. 用 `scripts/svg-math.mjs` 一次完成“渲染 + 量宽 + 注入”，不要手写 `formulas.json`，也不要用 `<text>` 里的 Unicode 上标（`q²`、`∂E[s]/∂q`）冒充公式——那种字形进了 2× PNG 就是伪 TeX：
   `node scripts/svg-math.mjs --svg assets/figN-<slug>-zh.svg --map <TOPIC>/svg-math-map.mjs --figure figN --lang zh --prefix F NZ`
   `node scripts/svg-math.mjs --svg assets/figN-<slug>-en.svg --map … --figure figN --prefix F NE`
   出图用同一脚本的 `--shot out.png --scale 2`，量宽与栅格化共用一个无头浏览器内核，公式才不会顶开同行散文。
3. topic 侧写 `svg-math-map.mjs`，导出 `figures.<key> = { formulas, jobs, zh }`：`formulas` 是 `key -> TeX`，**中英共用同一份**（两张图不可能在数学上跑偏），`jobs` / `zh` 只放两侧不同的散文。一个 job 重写一个 `<text>`：`replace` 整行精确匹配（**写的是原文本**，替换进去的 TeX 取 `formulas[job.key]`——把 TeX 写进 `replace` 只会得到 `no match`）、`find` 子串匹配，标签重复时加 `at: [x, y]`，同一标签出现多处要注入同一式子时用 `all: true`；`parts` 必须逐字复写原行文本，公式写成 `{ key }`。覆盖 `size / x / y / color / anchor / gap / fat`（`fat: true` 给标题与主式加同色描边，压得住底色）。不需要 `<g data-math>` 占位符——直接改写已画好的 `<text>`。
4. 注入结果是嵌套 `<svg x y width height viewBox overflow="visible" xmlns xmlns:xlink style="color:…">`；MathJax 内部 `id` 必须加唯一前缀（前缀不能含 `.`，独立 SVG XML 里不是合法 NCName），且 **`href="#X"` 与 `id="X"` 要分别替换**（`#` 在引号里面，只改 `"X"` 会留下悬空引用，公式整条不可见，画面只剩一根孤零零的分数线）。基线：MathJax viewBox 的数学基线在 `vy = 0`，故嵌套 svg 的 `y = textY + minY * scale`。
5. **宽度不能按 `viewBoxWidth * fontSize / 1000` 估**：MathJax 输出 `width="Nex"`，浏览器按宿主字体 x-height 解析 `ex`（Segoe UI ≈0.5 em，MathJax 内部 exFactor 0.442），估法会小约 1.13 倍。正确做法是把排版好的 `<svg>` 塞进带目标 `font-family/font-size` 的宿主 div 读 `getBoundingClientRect()`，再取 `scale = rect.width / viewBoxWidth`。
6. SVG 会剥掉每段文本**首尾**的普通空格，所以公式**两侧**的空格都必须写成 NBSP（U+00A0），用 `String.fromCharCode(0xa0)` 常量拼接——只在公式前补、漏掉公式后那个空格，就会渲染成 `p₁kept`。中文侧的标点（`）`、`，`、`；`）前不要放 NBSP，原句本来没有空格的地方也不要补。两个公式相邻时别用空格分隔（会被剥），把它并进同一 `tex`。行内幂次（`q^{2}/2`）优先于 `\tfrac`——真分式会撑高作者按单行排好的版式。自检：注入器每次收尾打印第四项计数 `glued pieces: 0`，非 0 就是这种粘字。
7. 先做中文、再按同一份 `formulas` 做英文；脚本每次打印 `flat math text left` / `MathJax blocks` / `dangling refs`，三项都必须是 `0 / >0 / 0`。脚本给生成的散文片段打 `data-sm="1"`、给注入块打 `data-sm-blk="1"`，扫描时先屏蔽这两类区域，否则第二轮会把上一轮注入出来的散文尾巴当成本尊、把整行重复排一遍（fig13 实测：块数从 3 变 7）。即便如此，改式子的正确姿势仍是回退到未注入副本重跑一遍（原件留在仓库外的备份目录，或用 `--out` 写副本），不要在已注入的 SVG 上叠第二遍。
8. 同一份公式在 PPTX 里不能用 Markdown/SVG 的体例带过去：deck 侧一律转成 PowerPoint 原生公式对象，符号、上下标与分式结构必须与这里内嵌的 MathJax 式子逐项一致，见 `references/pptx-native-math.md`。

## 4. 嵌入 Markdown 与 PPT（强制）

- Markdown：在总览/对应模块小节内嵌入语言匹配的 SVG，**并在总览或方法开头嵌入至少一张 `assets/src-figN-*.png` 原图**；补充材料的消融表/定性 case 图也要嵌入对应小节。图注写“看什么 + 一句结论 + 来源”，原图注明 `原论文 Fig. N, p. X`（supplementary 注明 `Suppl. Fig. N / Table N, p. X`）。
- PPT：把原文关键对比/overview/模块图/补充 case 直接放入对应页（等比适配，旁边配 2–3 个 callout 解释），把英文 SVG 用无头浏览器渲成 2× PNG 嵌入机制/证据页；`PPTX` 内 `ppt/media/` 至少 4 个媒体文件（原文图 + 重绘图，实际建议 8+：包含 Fig1 变体对比、pipeline overview、模块图、supp case 与全部 SVG）。纯文字方法页/实验页不合格。
- 每个 module 的图必须和它的“怎么做/为什么/消融增益”同页或相邻；原图不能被放到不相关页面当装饰。
- **先认图再换图**：`node scripts/svg-math.mjs --match <deck>.pptx [--assets <dir>]` 把包内每个 PNG 与 `fig*.svg` 的重新栅格化做逐字节比对，输出 `= figN-en.svg @2x bytes identical` / `~ N en figures share this size` / `- no fig*.svg at this size`。必须跑它：几乎所有 16:9 配图都栅格化成 2560×1440，光看尺寸认不出是谁；媒体名也不一定是 `imageN.png`（Office 存盘会改名成 `mergedN.png`）。`~` 的行要把部件导出来和自己的渲染图肉眼比对，`-` 的行是原文裁图/GIF，别动。deck 里嵌的是英文配图，一般只换 `-en`。
- **只换配图 PNG 时也要走 OOXML**：deck 一旦含原生公式，任何 MCP 保存都会删掉它们，所以用 `node scripts/pptx-zip.mjs replace <deck>.pptx ppt/media/imageN.png --with <new>.png`（保序重打包 + 逐字节回读自检）。换之前先证明"未改动的源 SVG 重新栅格化 == 包内现有 PNG"（`--match` 的 `bytes identical` 即 drop-in 忠实；SVG 后来改过就只能肉眼认图）。若包内 PNG 与旧版 SVG 的栅格化只差几十字节，说明它就是这张图的**较早版本**——用该页标题确认配对后照样该换（StartLux 的 `image28` 比旧 `fig2-evidence-en` 渲染多 7 B，deck 里一直躺着一张过期的证据图）。换之后再跑一次 `--match`（此时应当是注入版 SVG 与包内 PNG 逐字节相同），并用 `scripts/pptx-diff.mjs --before <bak> --after <live>` 出 `changed parts (3)` + `order identical: true` 作为爆炸半径证据。
- 嵌入图片在 1280×720 fit-to-window 预览中要能看清关键文字；原图太密时用局部放大或重绘讲解图，而不是缩到看不清。

## 5. 质量校验

- 原文图：存在、非空、紧裁未截断箭头/模块/文字、图内标签清晰；中英 md 都引用；图注含原论文 Fig/页。
- 中文 SVG 无 `data-math` 残留；英文 SVG 无 `data-math` 且无 CJK。
- **图内数学必须已排版**：`svg-math.mjs` 的四项计数 `flat math text left: 0`、`MathJax blocks > 0`、`dangling refs: 0`、`glued pieces: 0` 逐张贴进 `REVIEW.md`。清点待处理范围用 `node scripts/svg-math.mjs --survey 2026/sharing [--limit N]`：判定是三信号——`BRACED`（`z^{r-1}`、`x_t` 这种把 TeX 打进文本节点的记号，单独就成立）、`MATHY`（这行会被当数学念）+ `REAL`（这种记号 Unicode 排不靠谱，含 `S(p1, t)` 这种"该是下标却写成普通数字"）；纯数值刻度 `q=0.3` 不算漏网，`V2`、`V²-SAM` 一类专名会误伤，样本要人过一眼。**已注入过的文件也会照实报剩余行**：注入器只改 `jobs` 覆盖到的行，`MathJax-injected: 6` 不等于这 6 张干净。survey 末尾单列 `not typesettable (<tspan> nested inside a wrapped line)`——只有"折行里再套样式 tspan"这一类排不了；旋转标签和 `<tspan x dy>` 折行长句注入器现在都能处理（折行摊平成并列 `<text>` 行，旋转以 `<g transform>` 原样保留），不必再手改结构。目视除整图外还要按 `viewBox` 裁 3–4× 局部放大，逐条看基线是否落在同一字线、上下标是否错位、公式与相邻中文标点之间有没有多余空隙、逗号/分号后面紧跟公式时有没有留白。
- **改图从原图重跑，不要在已注入版上补**：把首次注入前的 SVG 存进 `.tmp-eqproof/<topic>/svg-orig/`，加完 `jobs` 后从原图整张重注入。这样每个 job 都参与匹配（在已注入文件上补跑会把上一轮的 9 行报成 `no match`，没人能分辨它是"已做过"还是"写错了"），末尾计数才覆盖整张图，产物也能从 map 一键复现。原图已丢时先 `git show HEAD:<path>` 取回。
- 用无头 Edge/Chrome 生成整图 PNG 并逐张目视检查：
  - 文本不溢出容器/画布，不重叠；
  - 公式与前后文字间距合理，不压字；
  - 图中数字与论文一致；
  - 英文长句优先缩短或换行，不要把字号缩到不可读；
  - 方法图上有明确的输入→操作→输出与“解决哪个卡点”的注释；
  - 教学检查：至少 1 张图用几何/数学/物理/实验设计原型回答“为什么有效”，至少 1 张图解释“实验如何证明”；不能只有圆角框+箭头+结论句；
  - 图中有轴/单位/维度/toy 数字/前后变化或反事实标注；公式与图内数字一致。
- 修改布局时同时改中文与英文（或英文专用 post-process），重新生成并重截图，不只改一方。
- 嵌入 PPT 后再用 `unzip -Z1 <deck>.pptx | grep 'ppt/media/'` 核对图片确实进包，并用 `read_slide` 核对图片元素/位置。
- 不要把中间脚本/截图提交进仓库；最终只保留 `assets/src-fig*.png` 与 `assets/fig*-{zh,en}.svg`。
