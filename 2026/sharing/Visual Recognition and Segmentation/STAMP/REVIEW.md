# STAMP 论文分享备课审阅（REVIEW）

- 论文：*Better, Stronger, Faster: Tackling the Trilemma in MLLM-based Segmentation with Simultaneous Textual Mask Prediction*
- 作者：Jiazhen Liu, Mingkuan Feng, Long Chen（HKUST；PDF p1）
- 本地 PDF：`papers/arxiv-2512.00395.pdf`（20 页，含 Supplementary S1–S4、Fig. S1–S6、Table S1–S3；唯一事实来源）
- 博客线索：`2026/articles/rrrrvusRtUAOEd8Cmfac_w.md`（只作线索；与 PDF 不一致处不以博客为准）
- 目标目录：`2026/sharing/Visual Recognition and Segmentation/STAMP/`
- 技能与参考：已全文阅读 `.qoder/skills/paper-sharing-prep/SKILL.md` 及 references（source-inventory、storytelling、review-rubric、teaching-design、document-format、diagram-pipeline、ppt-storyboard）；已检查 `Jag/` 与 `HoliLight/` 两个通过校验的参考主题，未修改它们与 skill。

---

## 原文全量清点

覆盖范围：PDF 全部 20 页（正文 p1–p8、参考文献 p9–p11、补充材料 p12–p20）。状态列 `已用` 表示进入 MD/PPT/REVIEW，`已核对` 表示已读入事实清单但不需要单独上屏，`限制` 表示原文未报告或需标注边界。

| 类型 | 编号 / 位置 | 原文内容要点 | 事实锚点 | 状态 / 用途 |
|---|---|---|---|---|
| 标题与摘要 | p1 | 三难（trilemma）：对话能力、分割性能、推理速度；提出 all-mask prediction 与 STAMP（Simultaneous Textual All-Mask Prediction）；两阶段解耦自回归对话与非自回归掩码预测 | PDF p1, Abstract, footnote 1 | 已用：标题、30 秒摘要、概念页 |
| 图 1 | Fig. 1, p1 | 三难三角：High Segmentation Performance / Fast Generation Speed / General Dialogue Ability；三边标注 Embedding Prediction、Next-token Prediction (Content)、Next-token Prediction (Coordinates) | PDF p1, Fig. 1 | 已用：原图 `assets/src-fig1-trilemma.png`，问题现场 F1–F3 |
| 表 1 | Table 1, p1 | 三类范式对比：Embedding Prediction（LISA/GSVA/PixelLM/M2SA/READ：Embeddings，O(1)，token-only 监督 ✗，decoder-free ✗）；Next-token Prediction（VisionLLM：Coordinates，O(N_points)，✓，✓；Seg-Zero：CoT+Coords，O(N_CoT)，✓，✗；SegAgent：CoT+Coords，O(N_CoT)，✓，✗；Text4Seg：Patch Class.，O(N_patches)，✓，✓）；All-mask Prediction（STAMP：Patch Class.，O(1)，✓，✓） | PDF p1, Table 1 | 已用：范式和核心洞察 |
| 引言失败案例 | p1–p2 | LISA 可能答不出 “How many deer are there?”；嵌入预测的像素级损失与对话目标冲突；稀疏多边形误差累积；CoT 与 patch-wise 分类导致长输出 | PDF p2, Sec. 1 | 已用：F1/F2/F3 |
| 图 2 | Fig. 2, p3 | (a) Embedding Prediction：像素级 L_mask 伤对话；(b) Next-token Prediction：polygon coords 不可靠 / patch-wise classification 序列长且慢；(c) All-mask Prediction：Phase 1 Dialogue Generation → Caches → Phase 2 All-mask Generation（single pass）→ optional SAM | PDF p3, Fig. 2 | 已用：原图 `assets/src-fig2-paradigms.png`，趋势对比 |
| 图 3 | Fig. 3, p4 | STAMP Pipeline：Phase 1 ViT 32×32 grid（1..1024）+ instruction → MLLM 自回归输出 “… <SEG>”，缓存；Phase 2 history + [MASK]×N + A_hyb；E_mask = [MASK] + patch features；MLLM（复用 <SEG> 前 KV）→ Classifier（BG/FG）→ reshape 2D mask → optional SAM | PDF p4, Fig. 3 | 已用：原图 `assets/src-fig3-pipeline.png`，总览页与流程图 |
| 算法 1 | Algorithm 1, p4 | STAMP Inference Pipeline（16 行）：图像 patch、指令、Phase 1 生成 `<SEG>` 并缓存 `(hist_i, cache_i)`、Phase 2 拼接 N 个 [MASK] 与 patch 特征、混合注意力、单次前向、分类 reshape、可选 SAM | PDF p4, Algorithm 1 lines 1–16 | 已用：讲机制时逐步读出 |
| Sec. 3.1 | p4 | Phase 1：ViT patch 特征 F_p ∈ R^{N×D}；标准词表 `<SEG>` 触发 token（不绑定外部 decoder）；缓存 `<SEG>` 前全部前缀 token 的 KV 状态 `(hist_i, cache_i)` | PDF p4, Sec. 3.1 | 已用：模块 A / 两阶段 |
| Sec. 3.2 | p4–p5 | Phase 2：追加 N 个 `[MASK]`；E_mask = Embed([MASK]_{1..N}) + F_p，并与位置编码融合；A_hyb：历史因果、历史×掩码屏蔽、掩码×历史全开、掩码×掩码双向；复用历史 KV 的单次非自回归前向；线性分类器逐占位符 FG/BG；reshape 为 2D mask；可选冻结 SAM-H（从预测 mask 采样 1 个 keypoint） | PDF p4–p5, Sec. 3.2 | 已用：模块 A、模块 B、SAM 小节 |
| 公式 (1) | Eq. (1), p5 | L_text = −Σ_{i=1}^{L} log P(y_i \mid y_<i, I, T)（文本 token 的语言建模损失） | PDF p5, Eq. (1), Sec. 3.3 | 已用：目标函数 |
| 公式 (2) | Eq. (2), p5 | L_mask = L_BCE + L_Dice（mask 占位符的逐 patch 分类损失）；总损失 L = L_text + L_mask | PDF p5, Eq. (2), Sec. 3.3 | 已用：目标函数与 4-patch toy |
| 实现细节 | Sec. 4.1, p5 | 基座 Qwen2-VL-2B / 7B；SAM-H（huge）；[MASK] 数量随分辨率动态变化，1024–1280；Sec. 4.1 提及 H800；最大学习率 3e-5，3% warmup 后线性衰减，weight decay 0，gradient clip 1.0；2B 全参微调，7B 使用 LoRA | PDF p5, Sec. 4.1 | 已用：训练配方；H800 与 A800 速度协议分开标注 |
| RES 训练与评测设置 | Sec. 4.2, p5 | 先在 800k RefCOCO*（RefCLEF+RefCOCO+RefCOCO+RefCOCOg）训练 3 epochs，再在 419k gRefCOCO 训练 2 epochs；采用标准单目标 RES 评测协议；STAMP-7B 平均 cIoU 80.7，STAMP-2B 79.1 | PDF p5, Sec. 4.2 | 已用：实验设置与总账 |
| 表 2 | Table 2, p6 | 单目标 RES 8 个 split：Specialised Baselines（HIPIE/ReLA/PolyFormer-L/UNINEXT-L）；Embedding Prediction（PixelLM/LISA/GSVA/READ）；Token Prediction：Mask-Decoder-Free（Text4Seg Vicuna-13B Avg 70.9；Text4Seg InternLM2.5-7B 71.4；STAMP-2B 75.3；STAMP-7B 76.2）与 With Mask Decoder（Seg-Zero-3B 仅 3 列；Seg-Zero-7B 仅 3 列；SegLLM Vicuna-7B Avg 73.6；Text4Seg Vicuna-7B 74.9；Text4Seg InternLM2.5-7B 75.4；SegAgent Qwen-7B 75.4；Text4Seg Vicuna-13B 76.2；STAMP-2B 79.1；STAMP-7B 80.7） | PDF p6, Table 2 | 已用：C4、主结果表 |
| Sec. 4.3 设置与结果 | p6–p7 | 推理分割遵循 LISA 协议：从 2B 单目标 RES 模型继续在 RefCOCO* + 239 张 ReasonSeg 训练图上微调 1 epoch，不加额外数据；加入 OVSeg 传统基线；STAMP-2B 平均 63.2，超过 READ 61.1，无显式 CoT，基座更小 | PDF p6–p7, Sec. 4.3 | 已用：推理分割结果 |
| 图 4 | Fig. 4, p7 | 定性对比 7 列（GT / STAMP / Text4Seg / LISA）× 4 行：bicycle next to the street lamp、horizontal rope、shadow of the bench、equipment used for lighting roads、all of the black cars、special vehicles、the device used for steering | PDF p7, Fig. 4 | 已用：原图 `assets/src-fig4-qualitative.png`，定性页 |
| 表 3 | Table 3, p7 | gRefCOCO 多目标/无目标 RES：Val/TestA/TestB 每列成对报告 gIoU/cIoU + Avg。Mask-Decoder-Free：Text4Seg InternLM2.5-7B 67.3，Text4Seg Vicuna-13B 67.8，STAMP-2B 71.2，STAMP-7B 71.8。With Mask Decoder：LAVT 59.7，LISA-7B 62.9，ReLA 64.4，LISA-13B 64.7，GSVA-7B 65.6，Text4Seg InternLM2.5-7B 71.1，Text4Seg Vicuna-13B 71.5，STAMP-2B 73.4，STAMP-7B 74.8（较最强竞争者 +3.3%） | PDF p7, Table 3 | 已用：多目标/无目标结果 |
| 表 4 | Table 4, p7 | ReasonSeg Val/Test 成对 gIoU/cIoU + Avg：OVSeg 23.5；LISA 50.9；SegLLM 53.1；Text4Seg 54.5；Seg-Zero 58.5；READ 61.1；STAMP-2B 63.2（Val 65.1/63.9，Test 62.7/60.9） | PDF p7, Table 4 | 已用：推理分割结果 |
| Sec. 4.4 设置 | p7 | 联合训练遵循 Text4Seg 协议：从基座微调 2 epochs，数据为 800k RefCOCO* + 665k LLaVA vision-language 指令样本；VQA 评测 MMMU、MMBench、MMStar、ScienceQA、TextVQA 共 5 个；baseline 基于 LLaVA，STAMP 用 Qwen 基座 | PDF p7, Sec. 4.4 | 已用：对话保持实验；明确只有 5 个 VQA 基准 |
| 表 5 | Table 5, p8 | 联合视觉理解与分割：Qwen2-VL-2B VQA-only 38.3/66.5/42.1/70.2/70.7；STAMP-2B Mix 37.8/68.7/42.4/72.6/69.7，RES 82.2/77.3/79.0（Seg.-only 81.9/77.1/78.5）；LISA-7B Mix 0/0/0/0/0，RES 74.9/65.1/67.9；READ-7B Mix 1.1/0/14.4/23.2/22.6，RES 78.1/68.4/70.1；Text4Seg-7B Mix 34.0/54.8/33.4/68.1/55.0，RES 79.3/72.1/72.1 | PDF p8, Table 5 | 已用：C5、对话保持 |
| 表 6 | Table 6, p8 | 消融（单目标 RES 平均 cIoU 与延迟）：STAMP-2B 896×896：完整 79.1 / 1.3 s；w/o A_hyb 76.2 / 1.3 s；w/o E_mask 73.3 / 1.3 s；w/o SAM 75.3 / 0.9 s；STAMP-2B 726 78.6 / 1.1 s；504 77.1 / 0.9 s；STAMP-7B 896 80.7 / 2.4 s | PDF p8, Table 6 | 已用：C2/C3/C6/C7、消融页 |
| 图 5 | Fig. 5, p8 | 速度–精度散点（cIoU vs 时间）：STAMP-2B/7B 与 LISA、READ、PixelLM、Text4Seg、Seg-Zero、SegAgent 的位置 | PDF p8, Fig. 5 | 已用：原图 `assets/src-fig5-efficiency.png`，效率页 |
| 结论 | Sec. 5, p8 | 总结 all-mask prediction 同时改善分割、速度与对话；提及未来可扩展到更复杂任务/多模态 | PDF p8, Sec. 5 | 已用：收束与讨论 |
| 参考文献 | p9–p11 | [1]–[56]（MLLM、RES、ReasonSeg、VQA benchmark 等） | PDF p9–p11 | 已核对：不逐条上屏 |
| 补充 S1.1–S1.3 | p12 | 训练策略；最小数据集说明；指令构造；Prompt S1：RES 7 种 question styles、11 种 answer styles，均以 `<&#124;seg&#124;>` 结尾 | PDF p12, S1 | 已用：复现与指令模板说明 |
| 补充 Prompt S2 | p13 | 推理分割指令模板 | PDF p13, S2 | 已核对 |
| 补充 S2 实验与 Fig. S1 | p13 | 单张 A800 80GB、隔离运行、同一测例（Fig. S1：“Please segment the trees in the image.”，马群图）；S2.2 总结：STAMP-7B 80.7 对比 SegAgent-7B 75.4、READ-7B 71.9；STAMP-2B 0.9–1.3 s 与 embedding 方法同量级，远快于 SegAgent 15.9 s；w/o mask decoder 75.3 cIoU，最低显存 10.8 GB | PDF p13, S2, Fig. S1 | 已用：C6 速度协议、显存与边界 |
| 表 S1 | Table S1, p14 | 超参：RES Qwen2-2B（RefCOCO*+gRefCOCO 3+2 epochs；batch 96；ZeRO 2；LR 3×10^-5；wd 0；betas (0.9, 0.999)；grad clip 1.0；linear；warmup 0.03；full FT）；Qwen2-7B（同数据/epoch，LR 2×10^-5；LoRA rank 64，alpha 128，dropout 0.05，target modules All）；Reasoning Seg 2B（RefCOCO*+ReasonSeg，1 epoch，LR 3×10^-5）；Dialogue & Seg 2B（RefCOCO*+LLaVA-665k，2 epochs，LR 3×10^-5） | PDF p14, Table S1 | 已用：训练配方页 |
| 补充 S3 | p14 | S3.3 多轮对话；S3.4 原文排版重复 S3.3 并误写 Fig. S4；S3.5 对话与分割交互；S4 代码/文档（README.md；原始数据不随包提供，脚本提供） | PDF p14, S3–S4 | 已用：复现与原文瑕疵记录 |
| 表 S2 | Table S2, p15 | CPT vs SFT 数据对比：LISA、PixelLM、GSVA、READ、Seg-Zero、SegLLM、SegAgent、Text4Seg、STAMP；STAMP CPT 为 None，SFT 使用 RefCOCO、RefCOCO+、RefCOCOg、RefCLEF† | PDF p15, Table S2 | 已用：复现数据说明 |
| 表 S3 | Table S3, p15 | A800 上消融与效率：LISA-7B 336×336 69.9 / 1.1 s / Required SAM / 15.5 GB；LISA-13B 70.1 / 1.8 s / 27.6 GB；READ-7B 71.9 / 1.5 s / Required SAM / 15.7 GB；PixelLM-7B 448 69.2 / 0.7 s / Required Custom Dec. / 14.1 GB；Seg-Zero-7B 840 74.1 / 4.5 s / Required SAM2 / 18.0 GB；SegAgent-7B 448 75.4 / 15.9 s / Required SAM / 20.7 GB；Text4Seg-7B 336 74.9 / 4.0 s / Optional / 20.4 GB；Text4Seg-7B w/o Mask Decoder 70.9 / 3.9 s / 20.4 GB；STAMP-2B 504 77.1 / 0.9 s / 10.8 GB；726 78.6 / 1.1 s / 10.8 GB；896 79.1 / 1.3 s / 10.8 GB；w/o Mask Decoder 896 75.3 / 0.9 s / 10.8 GB；STAMP-7B 896 80.7 / 2.4 s / 25.6 GB；w/o Mask Decoder 896 76.2 / 2.1 s / 25.6 GB | PDF p15, Table S3 | 已用：C6/C7、效率表 |
| 图 S2 | Fig. S2, p16 | 推理分割案例（fruit bowl / clock / fork；STAMP-2B + SAM，896） | PDF p16, Fig. S2 | 已核对：未上屏，MD 提及其为补充定性证据 |
| 图 S3 | Fig. S3, p17 | VQA 案例（baseball、athlete number 13、catcher、batter） | PDF p17, Fig. S3 | 已核对：补充对话能力定性 |
| 图 S4 | Fig. S4, p18 | 多轮对话（frisbee；6 轮：Establishing Scene、Specific Identification & Action、Relational Action & Reference、Injecting Aliases（Memory Test）、Testing Alias Memory（Context Hold）、Topic Switch（Distraction）） | PDF p18, Fig. S4 | 已核对：记忆测试定性 |
| 图 S5 | Fig. S5, p19 | 多轮分割（GT/STAMP/LISA/Text4Seg；Round 1 “Segment the man in the image.”；Round 2 “Segment the other person.”；Round 3 “Segment the object that instance 2 is holding.”；Round 4 “Segment the scarf of instance 2.”） | PDF p19, Fig. S5 | 已用：原图 `assets/src-fig6-multiround-seg.png`，备份页 |
| 图 S6 | Fig. S6, p20 | 分割与对话无缝交错（child on bed；Rounds 1–6 Conv/Seg/Conv/Conv/Conv/Seg；Round 6 利用 Rounds 4–5 对话记忆分割 milk bottle） | PDF p20, Fig. S6 | 已核对：多轮能力补充 |
| 训练细节汇总 | p5, p14, Table S1 | 2B full FT；7B LoRA（rank 64，alpha 128，dropout 0.05）；LR 2B 3e-5 / 7B 2e-5；warmup 3%，linear decay；wd 0；grad clip 1.0；batch 96；ZeRO 2；单卡 A800；RES 800k RefCOCO* 3 epochs + 419k gRefCOCO 2 epochs | PDF p5, p14, Table S1 | 已用：复现清单 |
| 评测细节汇总 | p5–p8, p13–p15 | 单目标 RES（8 splits，Table 2）；多目标/无目标 gRefCOCO（Table 3）；ReasonSeg（Table 4，LISA 协议）；联合 VQA（Table 5，5 个基准）+ RES（RefC/RefC+/RefCg val）；速度/显存单 A800 80GB 隔离运行单一测例（Fig. S1）；STAMP-2B 最小 10.8 GB | PDF p5–p8, p13, p15 | 已用：实验设计页与边界 |
| 局限 / 未报告项 | p1–p20（无专门 Limitations 节） | 原文没有 Limitations 章节；未报告多随机种子方差（单次运行）；速度协议只测单一测例；w/o SAM 是推理期开关而非重训；BCE 与 Dice 未分别消融，未给 reduction/epsilon；未单独隔离 token-level vs pixel-level 监督；Table 5 的 baseline 基座为 LLaVA/7B 而 STAMP 用 Qwen2-VL-2B，存在基座混淆；三难三条腿来自 Table 2、Table 5、Table S3 不同实验而非单一三因素对照；w/o E_mask 是否保留位置编码原文未说明；A_hyb 由 `ConstructHybridMask(len(hist_i), N)` 手工构造且右上块屏蔽依据 KV 缓存描述推断；S3.4 原文重复排版 | PDF p1–p20（未报告/原文缺失） | 已用：C8、局限清单、Teach-back |

> 博客线索与 PDF 不一致、已拒绝写入事实的条目：博客所称 “Text4Seg++（78.9）” 在 PDF 中不存在（PDF Table 2 最强竞争者为 Text4Seg Vicuna-13B 76.2）；博客所称 “六项视觉问答基准（含 VizWiz）” 与 PDF 不符，PDF Table 5 只有 5 个 VQA 基准（MMMU、MMBench、MMStar、ScienceQA、TextVQA），未出现 VizWiz；博客称论文没有 limitations section 这一点与 PDF 一致。

### 原图信息清单（extracted source figures）

| 资源 | 原文位置 | 提取与裁剪 | 尺寸 / 字节 | 用途与说明 |
|---|---|---|---|---|
| `assets/src-fig1-trilemma.png` | Fig. 1, p1 | 250 DPI 渲染后裁去标题与图注 | 800×548 / 20246 | 三难三角；问题现场 |
| `assets/src-fig2-paradigms.png` | Fig. 2, p3 | 250 DPI 渲染后紧裁去图注 | 1790×880 / 288625 | 三范式对比（a/b/c） |
| `assets/src-fig3-pipeline.png` | Fig. 3, p4 | 250 DPI 渲染后裁去图注，保留 Phase 1/2 标注 | 1700×730 / 99440 | 原版 STAMP Pipeline |
| `assets/src-fig4-qualitative.png` | Fig. 4, p7 | 250 DPI 渲染后裁去图注 | 1910×945 / 2516907 | 7 列定性对比 |
| `assets/src-fig5-efficiency.png` | Fig. 5, p8 | 250 DPI 渲染后裁去图注与相邻表行 | 910×560 / 23707 | 速度–精度散点 |
| `assets/src-fig6-multiround-seg.png` | Fig. S5, p19 | 250 DPI 渲染后裁去图注，保留 Round 1–4 与右侧标签 | 1700×2060 / 1166552 | 多轮分割备份页 |

所有原图均用 Read 人工检查并二次裁剪：无图注残留、宽度 ≥800px、字节数 >8000；在 zh/en MD 中全部嵌入并配“原文 Fig./p + 看什么 + 一句话结论”图注。

---

## 论证图

| Claim ID | 主张 | 证据等级 | 证据锚点 | 能证明 | 不能证明 | 结论边界 | MD 落点 | PPT 落点 |
|---|---|---|---|---|---|---|---|---|
| C1 | All-mask prediction 将自回归对话与非自回归掩码预测解耦：mask 步骤为 O(1)、token-level 监督、可无需外部 decoder | 直接证据 | PDF Table 1、Fig. 2、Fig. 3、Sec. 3.1–3.2、Algorithm 1 | 范式在结构与训练目标上把对话和 mask 分开；STAMP 用标准词表 `<SEG>` 触发，Phase 2 单次前向并行分类 N 个占位符 | 不能证明三难被单一受控实验同时解决；也不能证明计算量是 O(1)（Table 1 的 “Steps” 不含文本前缀，指 mask 生成步数） | 步数 ≠ FLOPs；三难三条腿分散在 Table 2/5/S3；证据为单次运行 | STAMP-zh.md 核心洞察 / 模块 A；STAMP-en.md Core insight / Module A | 主线 slide 4–5；追问备份 slide 13 |
| C2 | `E_mask = Embed([MASK]) + F_p (+ Pos)` 让每个占位符携带对应 patch 的视觉特征，是承重设计 | 直接证据 | PDF Sec. 3.2、Fig. 3、Table 6 | 去掉 E_mask 后 STAMP-2B（896×896）从 79.1 降至 73.3（−5.8 cIoU），延迟不变（1.3 s） | 不能证明位置编码在去掉 F_p 时是否保留；不能证明其他数据集/7B 上同幅度 | 原文只在 2B、896×896、单次运行下消融；“w/o E_mask” 实现细节未说明 | STAMP-zh.md 模块 A；STAMP-en.md Module A | 主线 slide 6；追问备份 slide 13 |
| C3 | 混合注意力 `A_hyb`（历史因果、掩码双向、掩码读全部历史）是承重设计 | 直接证据 | PDF Sec. 3.2、Fig. 3、Algorithm 1 lines 8–10、Table 6 | 去掉 A_hyb 后 STAMP-2B（896×896）从 79.1 降至 76.2（−2.9 cIoU），延迟不变（1.3 s） | 不能证明完整注意力矩阵实现细节（右上块屏蔽依据 KV 缓存复用描述推断）；不能单独证明双向性的收益占比 | 原文只在 2B、896×896 单次运行；A_hyb 为手工构造非学习 | STAMP-zh.md 模块 B；STAMP-en.md Module B | 主线 slide 7；追问备份 slide 13 |
| C4 | STAMP 在单目标 RES 上达到新 SOTA：STAMP-7B 平均 80.7，较此前最佳 76.2 高 4.5；STAMP-2B 79.1；无解码器 7B 76.2 也超过此前无解码器最佳 71.4 | 直接证据 | PDF Table 2、Sec. 4.2 | 在 8 个单目标 RES split 的平均 cIoU 上新 SOTA；无 SAM 版本匹配此前带解码器 SOTA（76.2） | 不能证明优势只来自架构：竞争方法部分使用更强 LLM 基座，但 STAMP 也与不同基座比较；不能证明跨种子稳定性 | 单次运行、无方差；Table 2 分带解码器/无解码器两组；博客所称 Text4Seg++ 78.9 不存在于 PDF | STAMP-zh.md 总账 / 核心洞察；STAMP-en.md Results ledger | 主线 slide 2、slide 10；追问备份 slide 13 |
| C5 | 混合训练后 STAMP-2B 保持对话能力（与 VQA-only Qwen2-VL-2B 同量级），且分割反而提升 | 直接证据 | PDF Table 5、Sec. 4.4 | STAMP-2B Mix：MMMU 37.8、MMBench 68.7、MMStar 42.4、ScienceQA 72.6、TextVQA 69.7；RES 从 81.9/77.1/78.5 升至 82.2/77.3/79.0；LISA-7B Mix VQA 为 0/0/0/0/0 | 不能证明与其他基座（LLaVA 系）的对比完全公平；不能证明所有对话能力都不下降（个别基准 0.4–2.0 分差） | Table 5 baseline 基于 LLaVA-1.5-7B/7B 模型，STAMP 用 Qwen2-VL-2B；只有 5 个 VQA 基准，无 VizWiz；单次运行 | STAMP-zh.md 总账 / 对话保持；STAMP-en.md Results ledger | 主线 slide 9–10；追问备份 slide 13 |
| C6 | 推理速度与显存占优：STAMP-2B 含 SAM 1.3 s（不含 0.9 s）、10.8 GB；STAMP-7B 2.4 s / 25.6 GB；相比 SegAgent-7B 15.9 s / 20.7 GB、Seg-Zero 4.5 s、Text4Seg 4.0 s | 直接证据 | PDF Table 6、Fig. 5、Table S3、Fig. S1、Sec. S2.1 | 在同一单 A800 80GB 隔离协议、同一测例下，STAMP 延迟显著低于 next-token 范式方法，2B 含 SAM 与 embedding 方法同量级；w/o decoder 显存最低 10.8 GB | 不能证明所有输入长度/分辨率/批量下都保持该延迟；不能证明严格 O(1) 计算量（仍依赖 N=1024–1280 个占位符的一次前向） | 速度协议只测单一测例、单卡、无多随机种子；延迟包含文本前缀；不同方法使用不同输入分辨率（336–896） | STAMP-zh.md 总账 / 效率；STAMP-en.md Results ledger | 主线 slide 10；追问备份 slide 13 |
| C7 | SAM 是可插拔的推理期精修：2B 加 SAM 从 75.3 升到 79.1（+3.8），延迟 0.9 s → 1.3 s（+0.4 s）；7B 从 76.2 升到 80.7（+4.5），2.1 s → 2.4 s（+0.3 s）；动态分辨率 504/726/896 给出 77.1/78.6/79.1 | 直接证据 | PDF Table 6、Table S3、Sec. 3.2 | 冻结 SAM-H + 单 keypoint 可提升边界质量，且不重训；分辨率越高精度越高、延迟略增 | 不能证明 SAM 增益在不同 backbone/数据上恒定；不能证明 keypoint 采样方式是最优 | 原文未重新训练 w/o SAM；SAM-H 冻结；只在 2B/7B、896 下报告；未给 SAM 消融的方差 | STAMP-zh.md 模块 D / SAM；STAMP-en.md Module D | 主线 slide 8；追问备份 slide 13 |
| C8 | 证据边界：论文无专门 Limitations；单次运行、无多随机种子方差；三难三条腿未在同一受控实验测；部分实现细节未报告；博客有 PDF 不存在的数字 | 讲者推断 | PDF p1–p20（未报告项）；PDF Table 2/5/S3；博客 `2026/articles/rrrrvusRtUAOEd8Cmfac_w.md` | 明确指出哪些结论有直接表格支撑、哪些是讲者推断或未报告；防止把博客的 78.9 和 VizWiz 当成论文事实 | 不能据此否定方法有效性；不能推断未报告实验的结果 | 属于审稿与复现风险清单，不进入“论文声称” | STAMP-zh.md 局限与未报告；STAMP-en.md Limits and unreported items | 主线 slide 12；追问备份 slide 13 |

---

## 论文类型路由

主导类型：新机制/新模块

次导类型：系统/效率

路由理由：论文的核心贡献是提出 all-mask prediction 这一新的掩码生成范式，并用 STAMP 的两阶段机制（Phase 1 自回归对话缓存 + Phase 2 并行 [MASK] 分类）、E_mask、A_hyb、统一 token 级损失 L = L_text + L_mask 实现它；这些属于“新机制/新模块”。同时论文以速度–精度三难为叙事主线，用 Table 6 / Fig. 5 / Table S3 系统比较延迟与显存，故诚实标注次导类型为“系统/效率”，但不把主路由写成纯效率论文。

证据入口：先读 Table 1（范式对照：Output / Steps / Token-only Supv. / Decoder-free）与 Fig. 2–3（两阶段流程），再读 Sec. 3.2–3.3 与 Eq. (1)(2)（E_mask、A_hyb、L_text + L_mask），最后用 Table 6 消融（−5.8 / −2.9 / +3.8）、Table 2（80.7 vs 76.2）、Table 5（对话保持）与 Table S3（1.3 s / 10.8 GB）核对主张。

---

## 费曼备课蓝图

> 每个机制都按“人的动作 → 因果链 → 可算 toy / 小例子 → 边界/反事实 → Teach-back 检查题”备课。toy 数字为讲者构造，仅用于检查公式方向与量级；论文本身没有数值 toy。中文与英文 MD 中的 toy 数字逐项一致。

### M0 三难与范式选择（为什么不是 embedding / next-token）

- 人的动作：把“回答一句话”和“画一张掩码”拆成两件事——先用嘴回答，再拿一张有 N 个小方格的纸，对每格同时打勾“前景/背景”。
- 因果链：[论文原文] embedding prediction 用像素级 L_mask 控制外部 decoder，与文本生成目标冲突，可能伤对话（LISA-7B Mix 五项 VQA 全 0）；[论文原文] next-token 用坐标/CoT/patch 分类，输出序列长（O(N_points)、O(N_CoT)、O(N_patches)），要么慢要么稀疏不准；[讲者推断] 若把 N 个 patch 答案一次并行给出，就能同时避开像素损失和长自回归链。
- 可算 toy / 小例子：32×32 patch 网格 → N = 1024 个 patch；若逐 patch 自回归分类，至少需要 1024 个 mask 步；all-mask 方案 mask 步数为 1（Table 1 记 O(1)）。对照：LISA-7B 1.1 s/69.9 cIoU，READ-7B 1.5 s/71.9，Text4Seg-7B 4.0 s/74.9，SegAgent-7B 15.9 s/75.4，STAMP-2B 1.3 s/79.1（Table S3）。
- 边界 / 反事实：反事实是“如果三难无解，那么提升一边必须牺牲另一边”；论文用 Table 2（性能）、Table 5（对话）、Table S3（速度）分别展示，但不是同一组三因素受控实验，且单次运行无方差，因此只能支持“在各自协议下同时不差”，不能证明理论上的帕累托最优。Table 1 的 O(1) 指 mask 生成步数（不含文本前缀），不是 FLOPs O(1)。
- Teach-back 检查题：请用一句话解释为什么 “O(1) 步” 不等于 “O(1) 计算”；如果删掉 Phase 1 只做全掩码，对话能力会怎样？

### M1 两阶段与 E_mask（模块 A）

- 人的动作：先在对话里正常说完 “Sure, the result is”，说出触发词 `<SEG>`；然后拿出 N 张空白答题卡 `[MASK]`，每张卡先印上对应小方格的图像特征 F_p(k) 和位置编码，再让模型一次看完全部答题卡填 FG/BG。
- 因果链：[论文原文] Phase 1 自回归生成文本与标准词表 `<SEG>`，并缓存 `<SEG>` 前全部前缀的 KV 状态 `(hist_i, cache_i)`（Sec. 3.1）；[论文原文] Phase 2 追加 N 个 `[MASK]`，E_mask = Embed([MASK]_{1..N}) + F_p（+ 位置编码），复用历史 KV 做一次非自回归前向，线性分类器输出每格 FG/BG，reshape 成 2D（Sec. 3.2、Fig. 3）；[论文原文] 去掉 E_mask 后 79.1 → 73.3（−5.8 cIoU），延迟不变（Table 6）；[讲者推断] 没有 F_p 时占位符只凭位置/历史猜前景，局部证据缺失，所以掉点最大。
- 可算 toy / 小例子（d=4 逐分量相加，SVG 与 zh/en MD 同数字）：Embed([MASK]) = [0.10, 0.00, 0.20, −0.10]；F_p(k) = [0.40, 0.20, −0.10, 0.30]；Pos(k) = [0.01, 0.02, −0.01, 0.00]；逐维相加得 E_mask(k) = [0.51, 0.22, 0.09, 0.20]。验算：0.10 + 0.40 + 0.01 = 0.51；0.00 + 0.20 + 0.02 = 0.22；0.20 − 0.10 − 0.01 = 0.09；−0.10 + 0.30 + 0.00 = 0.20。序列计数 toy：history 6 个 token + N = 16 个 [MASK] → 一次前向处理 22 个位置（真实 N = 1024–1280）。
- 边界 / 反事实：反事实：如果 E_mask 只是摆设，去掉它精度应几乎不变；实测 −5.8，说明是承重件。边界：只在 2B、896×896、单次运行下测试；原文没有说明去掉 F_p 时是否仍保留位置编码；动态 N = 1024–1280 与 Fig. 3 画出的 1024 不是矛盾而是分辨率变化（Sec. 4.1）。
- Teach-back 检查题：不看稿，写出 E_mask 的三项并说明哪一项负责“看局部图”、哪一项负责“知道自己在第几格”；如果只保留 Embed([MASK]) 会发生什么？

### M2 混合注意力 A_hyb（模块 B）

- 人的动作：开一场“有人后到”的会议——已经说过的话（历史）只能按顺序回看；所有空白答题卡同时摊在桌上，彼此都能看见，也都能看见历史，但不允许历史回头看答题卡。
- 因果链：[论文原文] 历史 token 保持因果注意力；掩码 token 之间双向全开；掩码可读全部历史；历史×掩码块屏蔽（与缓存 KV 复用一致）（Sec. 3.2、Algorithm 1 lines 8–10）；[讲者推断] 双向让所有 mask 一次前向获得 2D 全局上下文，避免自回归单向限制和误差累积；[论文原文] 去掉 A_hyb 79.1 → 76.2（−2.9 cIoU），延迟不变（Table 6）。
- 可算 toy / 小例子（H=4 历史 token，N=16 掩码 token，SVG 与 MD 同数字）：历史×历史允许格子数 = 4×5/2 = 10（因果下三角）；历史×掩码 = 0（屏蔽）；掩码×历史 = 16×4 = 64（全开）；掩码×掩码 = 16×16 = 256（双向）；合计允许 10 + 64 + 256 = 330 格。若 20 个位置全用因果，只允许 20×21/2 = 210 格。纯因果下第 i 个掩码 token 只能看 4 + i 个位置；A_hyb 下每个掩码 token 都能看全部 20 个位置。
- 边界 / 反事实：反事实：若掩码只单向看前面，后面格无法利用后面图像信息，精度应下降；实测 −2.9，但幅度小于 E_mask。边界：A_hyb 是用 `ConstructHybridMask(len(hist_i), N)` 手工构造的非学习掩码；右上块（历史×掩码）为零与 KV cache 复用一致；消融只测 2B、896×896 单次运行。
- Teach-back 检查题：画 4×4 历史 + 16 掩码的注意力块，标出哪些块是因果、哪些块屏蔽、哪些双向，并算出 330 与 210 的差从哪来；为什么历史×掩码块必须屏蔽才能复用 KV cache？

### M3 统一 token 级目标与训练配方

- 人的动作：一边照常练“把句子写对”（文本 token 的下一词预测），一边练“把每张答题卡判对”（每个 patch 占位符判 FG/BG），两个分数直接相加当总作业分。
- 因果链：[论文原文] Eq. (1) L_text = −Σ_{i=1}^{L} log P(y_i | y_<i, I, T)，只作用在文本 token 上；[论文原文] Eq. (2) L_mask = L_BCE + L_Dice，作用在 N 个 mask 占位符的逐 patch 二分类上；[论文原文] L = L_text + L_mask（Sec. 3.3）；[讲者推断] 因为不再有像素级 decoder loss 反传到语言模型，对话目标不被分割目标拉扯（与 Table 5 的现象一致）。
- 可算 toy / 小例子（4 个 patch，GT = [1, 1, 0, 0]，预测概率 p = [0.90, 0.60, 0.20, 0.10]）：BCE = −¼[ln 0.9 + ln 0.6 + ln 0.8 + ln 0.9] = 0.2362；FG 概率和 = 0.90 + 0.60 = 1.50，全部 p 之和 = 1.80，GT 之和 = 2.00；Soft Dice = 2×1.50/(1.80 + 2.00) = 0.7895；L_Dice = 1 − 0.7895 = 0.2105；L_mask = 0.2362 + 0.2105 = 0.4467。toy 假设：BCE 取均值、soft Dice 不加平滑项；原文只写 L_mask = L_BCE + L_Dice，未给 reduction 方式或 epsilon。
- 训练配方：[论文原文] 基座 Qwen2-VL-2B 全参微调；7B LoRA（rank 64，alpha 128，dropout 0.05，target modules All）；LR 2B 3e-5、7B 2e-5；3% warmup 后线性衰减；weight decay 0；grad clip 1.0；batch 96；ZeRO 2；单卡 A800；RES 先 800k RefCOCO* 3 epochs，再 419k gRefCOCO 2 epochs（Sec. 4.2、Table S1）。
- 边界 / 反事实：原文没有分别消融 BCE 与 Dice，也未报告单独去掉 L_mask 或改用像素损失的结果；因此“token 级监督优于像素级监督”是由架构 + Table 5 现象间接支持，并非单因素受控实验。
- Teach-back 检查题：给定 2 个 patch，GT = [1, 0]，p = [0.8, 0.4]，手算 L_mask（提示：先算 BCE 再算 soft Dice，注意 FG 概率和与 GT 和）；为什么 L_text 和 L_mask 相加不会让文本 token 收到像素级梯度？

### M4 可选 SAM 精修与动态分辨率/延迟

- 人的动作：模型先用粗网格给出一个前景区域，从里面取 1 个“置信关键点”，把它交给一位不动的精修师傅（冻结 SAM-H），师傅沿着真实边缘把 mask 修细；这一步可以开关。
- 因果链：[论文原文] 从预测 mask 采样 1 个 keypoint 输入冻结 SAM-H，得到精修 mask（Sec. 3.2）；[论文原文] 2B 加 SAM 75.3 → 79.1（+3.8 cIoU），延迟 0.9 s → 1.3 s（+0.4 s）；7B 76.2 → 80.7（+4.5），2.1 s → 2.4 s（+0.3 s）（Table 6、Table S3）；[论文原文] 2B 分辨率 504/726/896 分别 77.1/78.6/79.1 cIoU，延迟 0.9/1.1/1.3 s（Table 6、Table S3）。
- 可算 toy / 小例子：w/o SAM 到 with SAM 的差值：79.1 − 75.3 = 3.8；延迟差 1.3 − 0.9 = 0.4（s）；7B 差值 80.7 − 76.2 = 4.5；延迟差 2.4 − 2.1 = 0.3（s）。显存：STAMP-2B 10.8 GB、STAMP-7B 25.6 GB，对比 SegAgent-7B 20.7 GB、Text4Seg-7B 20.4 GB（Table S3）。
- 边界 / 反事实：反事实：如果 SAM 是重训模块或必需 decoder，则去掉 SAM 不应只损失 3.8/4.5；原文明确 w/o SAM 是推理期开关、未重训，SAM-H 冻结；边界：速度协议是单 A800 80GB、隔离运行、同一测例（Fig. S1），不是批量吞吐；分辨率提升带来的精度增益与延迟开销未给方差。
- Teach-back 检查题：为什么说 SAM 是“可选后处理”而不是“必须解码器”？请分别说出 2B 和 7B 加 SAM 的精度与延迟变化，并解释为什么 7B 加 SAM 的时间增量比 2B 小（0.3 s vs 0.4 s，按原文数字）。

---

## 分层 Deck 计划

### 核心收获

1. 三难不是靠更强基座硬解，而是靠**改输出形式**：把 mask 变成 N 个 `[MASK]` 占位符的并行 token 分类，对话保持自回归、掩码一次填满。
2. 两个承重机制可被消融直接量化：E_mask 去后 −5.8 cIoU、A_hyb 去后 −2.9 cIoU，且延迟不变（Table 6，2B/896）；SAM 是推理期 +3.8 的可选精修。
3. 结果与边界要一起讲：STAMP-7B 80.7（+4.5）与 STAMP-2B 79.1、1.3 s / 10.8 GB、混合训练保持对话，但证据是单次运行、单一速度测例，三难三条腿不是同一受控实验；博客的 78.9 与 VizWiz 不在 PDF。

### 主线（15分钟，12页）

- slide 1 封面与路线（30 s）：题目、三难、三个数字 80.7 / 1.3 s / 1 pass；告诉听众 15 分钟路线。
- slide 2 三难与三范式（60 s）：原图 Fig. 2 + Table 1 的 Steps/O(1)/O(N) 对照，抛出核心问题“掩码放在哪一步生成”。
- slide 3 失败现场 F1–F3（60 s）：原图 Fig. 1 + LISA-7B Mix 五项 0、Text4Seg 4.0 s、SegAgent 15.9 s 等数字。
- slide 4 核心洞察与原版 Pipeline（90 s）：原图 Fig. 3 + Algorithm 1 的 Phase 1/Phase 2 分界。
- slide 5 重绘总览：两阶段，一次填满（60 s）：fig1-overview 英文 SVG 2× PNG，强调 `<SEG>` 触发、缓存 KV、N 个占位符、分类 reshape、可选 SAM。
- slide 6 模块 A：E_mask（90 s）：fig3-mask-embeddings SVG 2× PNG，d=4 逐分量相加 toy 与 −5.8 消融。
- slide 7 模块 B：A_hyb（90 s）：fig4-hybrid-attention SVG 2× PNG，H=4/N=16 的 10+64+256=330 与 −2.9 消融。
- slide 8 目标函数与 toy（90 s）：fig5-loss-toy SVG 2× PNG，Eq. (1)(2)、4-patch 手算 0.2362/0.7895/0.4467、SAM 开关与训练配方。
- slide 9 实验设计与证据地图（90 s）：fig2-evidence SVG 2× PNG，一次只改一个因素的消融、主结果与速度平面。
- slide 10 主结果：性能/对话/速度总账（90 s）：原图 Fig. 5 + Table 2/5/S3 关键数字，明确 80.7 vs 76.2、对话保持、1.3 s / 10.8 GB。
- slide 11 定性案例（75 s）：原图 Fig. 4 的 7 列对比，说明边界/细长物体/阴影/多目标等难点。
- slide 12 收束、边界与讨论（45 s）：三句话总结 + 三个可证伪问题，主动说明 Limitations 缺口与博客-论文差异。

时间核算：30 + 60 + 60 + 90 + 60 + 90 + 90 + 90 + 90 + 90 + 75 + 45 = 870 秒 = 14.5 分钟，留 30 秒机动，合计 15 分钟。

### 追问备份

- slide 13 备份：显存/速度/分辨率与“O(1) 不是 O(1) FLOPs”（追问 O(1) 步 vs 1024 占位符、w/o SAM、504/726/896、A800 单一测例时使用）。
- slide 14 备份：多轮分割原图 Fig. S5（Round 1–4 与 instance 指代；被问“多轮指代/记忆”时使用）。

### 课后附录

- slide 15 附录：完整表格与复现清单（Table 2/3/4/5/6/S3 关键行、训练超参 Table S1、benchmark 名单、代码/数据可得性、原文瑕疵 S3.4 与博客不实条目）。

---

## 前因后果卡（背景链路）

- 前因（论文原文 Sec. 1–2，p1–p3）：MLLM 已能统一识别/检测/问答，但分割需要稠密像素级输出，与自回归文本生成天然不匹配；现有三条路线各缺一角——embedding prediction 用像素损失+外部 decoder（性能好但伤对话）；next-token prediction 用坐标/CoT（保对话但稀疏不准或速度慢）或 patch-wise 分类（保对话但仍需 O(N_patches) 步且常需 decoder）。
- 转折（论文原文 Sec. 3.1–3.2，p4–p5）：作者发现 patch-wise 分类的瓶颈在“自回归逐步输出 patch 标签”，于是把 N 个 patch 标签改成 N 个 `[MASK]` 占位符，让它们在**一次前向**里并行分类；对话仍自回归，二者只在 token 级损失处汇合。
- 后果（论文原文 Sec. 4，p6–p8、p13–p15）：单目标 RES 80.7（+4.5）、无解码器 76.2、gRefCOCO 74.8、ReasonSeg 63.2、混合训练保持对话、2B 1.3 s / 10.8 GB；代价是证据边界与实现细节缺口（见 C8 与局限节）。
- 说明：本卡未使用外部搜索；全部事实来自本地 PDF 20 页，博客仅作线索，且已剔除与 PDF 不符的 78.9 与 VizWiz。

---

## 五角色评审

### 学弟/基础较差视角

- 问题 1：一上来看到 `E_mask`、`A_hyb`、KV cache、token-level 监督会失去主线。修改（已落实）：MD 开头增加“30 秒先记住”和两阶段“先说话、再拿出一叠答题卡”的比喻；PPT 第 4–5 页先给原版 Pipeline 与重绘总览，再进模块细节。
- 问题 2：容易把 `[MASK]`（占位符）和输出 mask（二维掩码）混为一谈。修改（已落实）：统一称 `[MASK]` 为“占位符/答题卡”，称输出为“2D mask/掩码”；fig1 与 fig3 SVG 用不同形状和颜色区分。
- 问题 3：A_hyb 矩阵四个块方向容易记反。修改（已落实）：fig4 用 20×20 网格明确标注 hist×hist 10、hist×mask 0、mask×hist 64、mask×mask 256，并加“只看过去 / 彼此全见”的双 lane 图；MD 给出 330 与 210 的手算。
- 问题 4：公式 (2) 的 Dice 与 BCE 不会手算。修改（已落实）：加入 4-patch toy（0.2362 / 0.7895 / 0.2105 / 0.4467）与“FG 概率和 1.50 = 0.90 + 0.60”的分步；fig5 SVG 复现同一组数字。

### 导师视角

- 问题 1：容易把“三难同时解决”讲成定论，但论文没有单一三因素受控实验，也没有多随机种子方差。修改（已落实）：C8 与局限节明确写“三难三条腿分散在 Table 2/5/S3、单次运行无方差”；PPT 第 12 页主动讲边界，不把话说满。
- 问题 2：O(1) 步可能被误读成 O(1) 计算量。修改（已落实）：REVIEW C1/C6、MD 与 PPT 备份页都注明 Table 1 的 Steps 指 mask 生成步数（不含文本前缀），实际仍要对 N = 1024–1280 个占位符做一次前向。
- 问题 3：Table 5 联合训练对比有基座混淆（baseline 为 LLaVA 系，STAMP 为 Qwen2-VL-2B）。修改（已落实）：在 C5 与 MD 中明确标注该比较边界，不把对话保持的优势归因过度；同时保留原文“与 VQA-only Qwen2-VL-2B 同量级”的对照。
- 问题 4：博客里的 Text4Seg++ 78.9 与六项 VQA（含 VizWiz）不在 PDF。修改（已落实）：REVIEW 清点表尾部与 MD 局限节显式列为“博客线索、非 PDF 事实”，PPT 不引用这两个数字。

### UI 设计师视角

- 问题 1：fig2 SVG 初版在 Panel A 实验设计框第三行压到边框、Panel C 的 “Latency (s)” 与协议脚注重叠，PixelLM/Text4Seg 标签与邻近点/标签相碰。修改（已落实）：把实验设计框改成 3 行短句并把字号降到 10.4，Panel C 轴标题上移、脚注下移，重新排布 PixelLM/LISA/Text4Seg 标签；重新渲染 2× PNG 并逐张 Read 检查。
- 问题 2：五张 SVG 的配色与字号不统一，部分标注溢出卡片。修改（已落实）：统一色板（#2563eb / #ea580c / #0d9488 / #7c3aed、浅底 #f8fafc、文字 #0f172a/#475569），每张固定 1280×720 viewBox、标题/副标题/来源脚注结构，卡片内折行；fig1/fig3/fig4/fig5 逐一检查边界与截断。
- 问题 3：PPT 只有文字会违反“方法/证据标题需有视觉”的检查，图片拉伸也会糊。修改（已落实）：主线和备份页嵌入 6 张原图 + 5 张 EN SVG 的 2× PNG（共 11 张媒体），每页保持 16:9 安全边距；方法/证据页都有图片或原生表格/形状；无 emoji、无装饰色条。
- 问题 4：原图带有图注或相邻表格行。修改（已落实）：所有 src-fig 均二次裁剪到无图注、边缘紧贴内容，宽度 ≥800px 且字节 >8000，并在 MD 中统一加“原文位置 + 看什么 + 一句话结论”的图注格式。

### 原作者视角

- 问题 1：`<SEG>` 被误写成需要外部 decoder 的特殊 token；原文 Sec. 3.1 明确它是标准词表 token，用于触发 Phase 2，不绑定外部解码器。修改（已落实）：fig1、MD 与 PPT 均写“标准词表 `<SEG>` 触发 token”，并把 decoder-free 拆成“无外部 mask decoder”，与 Table 1 的 Decoder-free 列一致。
- 问题 2：`w/o SAM` 与 `w/o E_mask` 被误读为重训消融；原文 Table 6 下注说明 w/o SAM 是推理期开关，并未重训；`w/o E_mask` 是否保留位置编码原文未说明。修改（已落实）：C2/C7 与 MD 消融节逐条标注，fig2 面板 A 下加星号注释“inference-time switch, not retrained”，fig3 边界框写明位置编码未说明。
- 问题 3：Table 2 的结果分组容易被写成“STAMP-7B 与 13B 带解码器模型公平对比”；原文区分 Mask-Decoder-Free 与 With Mask Decoder，且指出竞争者使用更强 LLM（Qwen2.5-7B、InternLM2.5-7B vs Qwen2）。修改（已落实）：总账表按两组分别列 76.2/75.3（无解码器）与 80.7/79.1（带解码器），并在 C4 边界写明基座差异；不声称“纯架构因果已隔离”。
- 问题 4：自动 N = 1024–1280 与 Fig. 3 画出 1024 的关系；SAM-H 冻结、单 keypoint；S3.4 排版重复且误写 Fig. S4。修改（已落实）：MD 与 fig1/fig3 注“Fig. 3 画 1024，运行时随分辨率 1024–1280”；SAM 写“冻结 SAM-H + 1 个 keypoint”；REVIEW 清点表记录 S3.4 笔误，不把笔误当内容。

### 备课老师视角

- 问题 1：15 分钟要讲清三难、两阶段、两个模块、损失、实验和边界，容易前松后紧。修改（已落实）：主线 12 页按 30/60/60/90/60/90/90/90/90/90/75/45 秒配时（合计 870 秒 + 30 秒机动 = 15 分钟），两个追问备份 slide 13–14 与附录 slide 15 不占主线时间。
- 问题 2：A_hyb 与 E_mask 只讲文字，听众无法自检是否听懂。修改（已落实）：每页设一个可动手的 toy——E_mask 做 4 维加法、A_hyb 数 330 vs 210 个允许格、损失算 4-patch BCE/Dice、SAM 算 +3.8 / +0.4 s；fig3/fig4/fig5 SVG 与 MD 数字完全一致。
- 问题 3：每页讲完无法确认理解程度，容易“讲完就走”。修改（已落实）：每张幻灯片备注都包含 `Board order`、`Check question`、`Teach-back` 三段（≥40 字符）；MD 末尾给出 3 个可证伪问题，可当堂投票或留作业。
- 问题 4：面对追问“O(1) 是不是吹的 / 为什么 80.7 比 76.2 可信 / 多轮行不行”需要现成答案。修改（已落实）：slide 13 备份显存/速度/分辨率与 O(1) 口径，slide 14 备份 Fig. S5 多轮分割，slide 15 附录放完整表格与复现清单；REVIEW 的 C8 提供统一口径。

---

## 校验与复现记录

- 环境：Windows，Node.js v24.22.1；所有事实读取使用 `pdftotext -layout` 全文（20 页）+ 250 DPI 页面渲染（关键页 p1/p3/p4/p6/p7/p8/p19）；未使用外网检索。
- 源文件：`papers/arxiv-2512.00395.pdf`（20 页）；博客线索 `2026/articles/rrrrvusRtUAOEd8Cmfac_w.md`。原图裁剪与 SVG 预览在 `.tmp-stamp/` 完成，交付前删除。
- 资产检查：6 张 `assets/src-fig*.png`（宽 800–1910px，20 KB–2.5 MB）+ 5 组双语 SVG（`fig1-overview`、`fig2-evidence`、`fig3-mask-embeddings`、`fig4-hybrid-attention`、`fig5-loss-toy`，共 10 个文件），所有 SVG 嵌入 zh/en MD。
- PPT 构建：`STAMP-sharing.pptx` 仅通过 Office MCP 工具（`mcp__office__*`：`read_context` → `set_plan` → `put_page` / `apply_ops` → `check_deck` → `save_document`）创建与保存，1280×720（12192000×6858000 EMU）；主线 12 页 + 追问备份 2 页 + 课后附录 1 页 = 15 页。
- 媒体与原生对象：保存后的 PPTX 内含 11 个嵌入媒体文件（6 张原图：slide 2 Fig. 2、slide 3 Fig. 1、slide 4 Fig. 3、slide 10 Fig. 5、slide 11 Fig. 4、slide 14 Fig. S5；5 张 EN SVG 2× PNG：slide 5 fig1-overview、slide 6 fig3-mask-embeddings、slide 7 fig4-hybrid-attention、slide 8 fig5-loss-toy、slide 9 fig2-evidence）；原生可编辑表格 3 张（slide 10 总账表 6×3、slide 13 效率表 11×5、slide 15 附录 Table S1 6×4 与关键行表 7×3）；标题 25–28pt、正文 12–14pt，方法/证据页均含图片或原生表格。
- 备注：保存后的 PPTX 有 15 个 notesSlide、15 页 notes 均非空且 ≥40 字符；逐页解析确认每页备注同时包含字面量 `Board order`、`Check question`、`Teach-back`，并已按 slide 顺序核对（slide 1→notesSlide1 … slide 15→notesSlide15）。
- 实际文件：`STAMP-sharing.pptx` 5,562,182 字节（约 5.3 MB）；zip 结构校验通过：15 个 `ppt/slides/*.xml`、15 个 `ppt/notesSlides/*.xml`、11 个 `ppt/media/*.png`、`[Content_Types].xml` 中 slides=15 / notes=15。
- 整页视觉预览说明：本环境没有可安全使用的整页渲染器（不启动交互式 Office/WPS），**full-slide visual preview not performed**；改以 `check_deck` 结构检查、11 张嵌入媒体的逐张 Read 检查（6 张原图 + 5 张 SVG 的 2× 渲染）和 SVG 源码复核替代。因此 `[VISUAL]` 警告按实保留，不冒充已做整页视觉预览。
- Office MCP 记录：
  - `check_deck`（requirements：`slideCount = 15`；全部 15 页 `notes`；slide 10 表 `e_7cd36b0f` 区域 `A1:C6`、slide 13 表 `e_8adb350f` 区域 `A1:E11`、slide 15 表 `e_a3087754` 区域 `A1:D6` 与 `e_a4f6ff07` 区域 `A1:C7`）：`validation = deterministic-layout-and-table-text; visual-review-not-performed`，`delivery.status = complete`，`issueCount = 0`，`auditSummary.status = needs_review`（14 条均为 readability advisory / 1 条 visual-review note，无 text overflow、无 contrast advisory）。
  - `save_document`（同一 requirements，`expectedRevision = 33`）：`saved = true`，`validation = saved-file-reopened; visual-review-not-performed`，`delivery.status = complete`，`issueCount = 0`，返回 `revision = 34`、`slideCount = 15`、`dirty = false`。

### 交付校验清单

- [x] 15 页（12 主线 + backup 13–14 + appendix 15），与“分层 Deck 计划”逐页对应，页码/页脚标注 `MAIN · NN / 15` / `BACKUP · NN / 15` / `APPENDIX · 15 / 15`
- [x] 11 个嵌入媒体（6 张原图 + 5 张 EN SVG 2× PNG），超过校验阈值 6
- [x] 3 张原生可编辑表格（slide 10、13、15），全部单元格已填并通过 requirements 区域检查
- [x] 15 页 speaker notes，每页 ≥40 字符且含 `Board order` / `Check question` / `Teach-back`
- [x] `check_deck` 与 `save_document` 均 `delivery.status = complete`、`issueCount = 0`
- [x] `validate-sharing.mjs` 结果：`0 failure(s), 1 warning(s)`，唯一警告为如实保留的 `WARN [VISUAL]`
- [x] 任务临时目录 `.tmp-stamp/` 已清理；未触碰其他专题与 `bak/`

### 实际校验输出

命令：

```text
node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/STAMP"
```

实际输出（节选关键行）：

```text
OK: STAMP-sharing.pptx: 11 embedded media file(s)
OK: STAMP-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes
WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection

Summary: 0 failure(s), 1 warning(s)
Artifact checks passed with warnings; resolve or explicitly disclose them before delivery.
```

- 失败项：无（0 failures）
- 警告项：1 条，仅 `WARN [VISUAL]`；已在“整页视觉预览说明”中如实披露 `full-slide visual preview not performed`，未伪造整页渲染证据
- 复现命令：
  - `node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/STAMP"`
- 本次变更文件（仅限本专题目录）：
  - `STAMP-sharing.pptx`（新建/保存，5,562,182 字节，15 页）
  - `REVIEW.md`（回填本校验与复现记录；此前已含的 Deck 计划、角色评审与资产说明保持不变）

---

## 2026-12-18 原生公式注入（PPTX OMML）

### 触发原因

用户点名：`STAMP-sharing.pptx` 当时 `eqs=0`、7 条伪公式 run，要求把 deck 文本层里已有的记号转成
PowerPoint 原生公式对象（Office Math / OMML），不使用任何会写入或保存该包的 office MCP 工具。
本轮之前该 deck 由 Office MCP 创建（见上一节）；自本次注入起，**永久转为 OOXML 工作流**，
`deck-guard.mjs` 现在对本包报 `HARD BLOCK`，任何 `apply_ops` / `put_page` / `execute_slide_script` /
`begin_deck` + `save_document` 都会因 MCP 读取器只解析 `mc:Fallback` 而静默删除全部 31 条公式。

规格来源：`.qoder/skills/paper-sharing-prep/references/pptx-native-math.md`（2026-12-18 更新版），
映射文件：`2026/sharing/Visual Recognition and Segmentation/STAMP/math-map.mjs`（只用 `M` 构造器，未手写 OMML）。

### slide 文件号 ↔ 放映页号映射（必读）

`math-inject.mjs --scan` 的 `pN` 与 `--map` 的 `part: "slideN"` 都是 **`ppt/slides/slideN.xml` 文件号**。
本包没有 `slide3.xml`，且 `ppt/presentation.xml` 的 `<p:sldIdLst>` 顺序为
rId2,3,5,6,7,8,9,10,11,12,14,15,16,17,18，因此文件号与放映页号**不一致**：

| 文件号 | 1 | 2 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 放映页 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |

deck 自带页脚独立佐证：`slide9.xml` 打印 `MAIN · 08 / 15`、`slide13.xml` 打印 `MAIN · 12 / 15`、
`slide14.xml` 打印 `BACKUP · 13 / 15`、`slide16.xml` 打印 `APPENDIX · 15 / 15`。
所以下表同时给出两个编号；`--scan` 里的 `p16` 是放映第 15 页。

### 逐页公式清单（31 条 / 9 页）

| 文件 | 页 | 条数 | 注入的记号 | MD 依据（STAMP-en.md；zh 行号同） |
|---|---|---|---|---|
| slide1.xml | 1 | 1 | `O(1)` | L61 / L173 |
| slide2.xml | 2 | 4 | `O(1)`；`O(N_points)`；`O(N_CoT)`；`O(N_patches)` | L61；L38 |
| slide5.xml | 4 | 2 | `(hist_i, cache_i)`；`O(1)` | L75 / L344；L61 |
| slide7.xml | 6 | 5 | 标题 `E_mask`；正文 `F_p`、`E_mask`；来源行 `E_mask = Embed([MASK]_{1..N}) + F_p`、`d=4` | L78 / L345；L73 / L86；L81 / L92；L78；L83 |
| slide8.xml | 7 | 5 | 标题 `A_hyb`；正文 `A_hyb`；来源行 `A_hyb`、`H=4`、`N=16` | L346；L108；L346；L110 |
| slide9.xml | 8 | 2 | `L = L_text + L_mask`；`0.2362 + 0.2105 = 0.4467` | L24 / L140 / L347；L150 |
| slide13.xml | 12 | 5 | `E_mask`、`A_hyb`（承重部件）；`E_mask`（Q1）；`O(1)`、`N = 1024–1280` | L78 / L81；L302；L61 / L300 |
| slide14.xml | 13 | 6 | 卡片标题 `O(1)`；`N = 1024–1280`；`E_mask`、`A_hyb`；页标题 `O(1)`；来源行 `O(1)` | L61 / L331；L61 / L300；L302；L346；L61 |
| slide16.xml | 15 | 1 | `E_mask` | L302 |

结构统计（`math-proof.mjs` 独立解析）：`sSub=18`、`d=12`、`func=1`、`rPr/sty=16`，
`empty OMML argument groups = 0`（无 `[]` 造成的空 `<m:sup></m:sup>`，不会触发“修复此文件”）。
本 deck 没有分式、求和、积分、范数或根号：deck 文本层从未写出 Eq. (1) 的
`-\sum_{i=1}^{L}\log P(y_i \mid y_{<i}, I, T)`（MD L134）与 Eq. (2) 的 `L_{mask} = L_{BCE} + L_{Dice}`（MD L140），
也从未写出 toy 里的 `-\frac14[\ln 0.9 + ...]`（MD L147）。按“不臆造、不补全、不更正”的保真红线，
这些**没有**被补进 PPTX；页面上只有 deck 已有的记号。密集正文卡按规范本应使用
`m:type="lin"` / `m:limLoc="subSup"`，本轮无分式与 n-ary，故未涉及。

### 刻意保留为文本的 run（逐条理由）

- **引用与来源行**：`Fig. 3, Table 2, Table 6, Table S3`、`Sec. 3.1–3.2`、`Algorithm 1 lines 8–10`、
  `Eq. (1), Eq. (2)`、`T2/T3/T4/T5`、`S2.1–S2.2`、`arXiv:2512.00395`、`PDF p. 3/p. 4/p7/p.19` —— 文献引用，规范 §3 表格明确保持文本。
  例外：来源行里**夹带的真公式**照转（slide7.xml 的 `E_mask = Embed(...)`、slide8.xml 的 `A_hyb`/`H=4`/`N=16`、
  slide14.xml 的 `O(1)`），因为 `--scan` 用 `refcite` 把整条 run 拒了，而这些 run 里确实有式子。
- **尺寸/形状/模型模板**：`504/726/896`、`336–896`、`896×896`、`32×32`、`2B/896`、`2B/7B/13B`、
  `STAMP-7B + SAM`（“+”=“配合”，不是加法）、`Text4Seg++`、`Qwen2-VL-2B`、`SAM-H`。
- **数值账目与单位**：`80.7`、`1.3 s`、`1 pass`、`10.8 GB`、`15.9 s vs 1.1 s`、
  `79.1 to 73.3 (−5.8 cIoU)`、`(+3.8 on 2B, +4.5 on 7B)`、`VQA 0 / 0 / 0 / 0 / 0`、
  `37.8 / 68.7 / 42.4 / 72.6 / 69.7`、`82.2 / 77.3 / 79.0`、`LR 3e-5; 3% warmup`、`wd 0 · grad clip 1.0`、
  `batch 96, ZeRO 2`、`r64/α128`（LoRA 超参速记）、`dropout 0.05`。
  注：slide9.xml 的 `0.2362 + 0.2105 = 0.4467` 是**等式**而非带单位数值，MD L150 亦用 `$...$`，故已转。
- **代码 / token / 文件名**：`<SEG>`、`[MASK]`（slide8.xml 正文 “[MASK] tokens”）、
  `ConstructHybridMask(len(hist_i), N)`（MD L108 / L302 / L346 全部用反引号写成 Algorithm 1 伪码）、
  `HKUST-LongGroup/STAMP`、`README, scripts, configs`、`check_deck`。
  这条 run 是注入后 `--scan` 仍报的 2 条之一（`p8`，放映第 7 页），**按设计保留**。
- **装饰性分隔与排版箭头**：`MAIN · 01 / 15` … `APPENDIX · 15 / 15`、`Phase 1 ·`、`Q1 ·`、`F1 ·`、
  `1 · The move`、`2 · The load-bearing parts`、`504 → 77.1 cIoU`、
  `“the man” → “the other person” → “instance 2”`、`RefCOCO* 800k ×3 → gRefCOCO 419k ×2`、
  `bicycle next to the street lamp → device used for steering`、`seven instructions × four rows`。
- **散文里的等式**（不是可求值表达式）：`Highlight = predicted mask`（slide12.xml，放映第 11 页）、
  `Speed = one A800 80GB, one test case`（slide13.xml，放映第 12 页）、
  `Table S3 latency = one A800, one test case`（slide16.xml，放映第 15 页）。
- **散文中的裸字母**：`N is the number of input patches`、`compute scales with N`、
  `Phase 2 appends N placeholders`、`over N visual tokens`、`all N masks`。
  注：`N = 1024–1280` 带等号，属“符号=值”，已转；同段裸 `N` 保持文本，两者不冲突。
- **`(+ positional embedding)`（slide7.xml 来源行）**：只把 `E_mask = Embed([MASK]_{1..N}) + F_p` 转成公式，
  括号里的英文限定语留作文本。依据：MD L345 速查表本身就把这段写在数学跨度之外
  （`$E_{mask} = ... + F_p$ plus positional embedding`），且 Cambria Math 里的整句英文不是记号。
- **未做（表格内）**：`<a:tbl>` 单元格无法注入（注入器只包 `<p:sp>`，把 `<p:graphicFrame>` 包进
  `AlternateContent` 未实测，静默丢整表的风险大于收益）。涉及两页：
  - slide11.xml（放映第 10 页）总账表：`w/o E_mask 73.3 (−5.8); w/o A_hyb 76.2 (−2.9); latency 1.3 s in all three rows. w/o SAM 75.3 at 0.9 s is an inference switch, not retrained.`
  - slide16.xml（放映第 15 页）Table 6 行：`79.1 / 1.3 s full; w/o A_hyb 76.2; w/o E_mask 73.3; w/o SAM 75.3 / 0.9 s; 504/726/896 = 77.1/78.6/79.1`
    —— 这是注入后 `--scan` 仍报的第 2 条（`p16`）。
  其余表格单元格（slide13.xml 效率表、slide15.xml 两张表）只有方法名、分辨率、秒数、GB 与
  `15.5 GB · required SAM` 一类标签，本就不含带上下标的记号，无需处理。
- **`<a:fld>` 域**：全包扫描确认 15 个 slide part 内**没有任何 `<a:fld>`**，故无“含域段落不动”的例外。
- **备注页**：`ppt/notesSlides/*.xml` 15 个全部未动（注入器只处理 `ppt/slides/`）。

### 备份与两轮安装说明

`STAMP-sharing_bak_1.pptx` 与 `STAMP-sharing_bak_2.pptx` **逐字节相同**（sha256 前缀 `06ab85d9dc8aae6ba2b7`），
都等于注入前的原始包。原因：第一轮 `--install --backup ..._bak_1.pptx` 成功装入 31 条公式后，
逐张核对 proof sheet 发现放映第 4 页的元组 `(hist_i, cache_i)` 在公式里丢了逗号后的空格
（deck 原文有空格，`M.raw(",")` 未带上）。于是用 `_bak_1` 原样还原 deck（还原后 `deck-guard` 重新报
`native equations: 0`），在 map 里改成带空格的写法，再走一遍干跑 → 测试副本 → `--verify` →
`--install --backup ..._bak_2.pptx`。因工具拒绝覆盖已存在的备份，第二轮只能取 `_bak_2`。
交付包来自 `_bak_2` 这一轮。

### 验证命令与真实尾部输出

1. 干跑（不写文件）：`node .qoder/skills/paper-sharing-prep/scripts/math-inject.mjs --deck "2026/sharing/Visual Recognition and Segmentation/STAMP/STAMP-sharing.pptx" --map "2026/sharing/Visual Recognition and Segmentation/STAMP/math-map.mjs"`

```text
OK slide16 eqs=1 "positional encoding after E_"
xml well-formed: all 73 parts
equations per slide: slide1=1 slide2=4 slide5=2 slide7=5 slide8=5 slide9=2 slide13=5 slide14=6 slide16=1
(dry run: no --out given, nothing written)
```

2. 测试副本 + 事后审计：`... --out "%TEMP%/STAMP-test2.pptx"`，再对该副本 `--verify`

```text
equations per slide: slide1=1 slide2=4 slide5=2 slide7=5 slide8=5 slide9=2 slide13=5 slide14=6 slide16=1
wrote C:/Users/chenma16/AppData/Local/Temp/STAMP-test2.pptx (5424884 bytes, read-back verified, 31 equations)
=== VERIFY TEST COPY ===
equations per slide: slide1=1 slide2=4 slide5=2 slide7=5 slide8=5 slide9=2 slide13=5 slide14=6 slide16=1
no prose drift between Choice and Fallback
```

3. 原位安装：`... --install --backup "2026/sharing/Visual Recognition and Segmentation/STAMP/STAMP-sharing_bak_2.pptx"`

```text
equations per slide: slide1=1 slide2=4 slide5=2 slide7=5 slide8=5 slide9=2 slide13=5 slide14=6 slide16=1
wrote 2026\sharing\Visual Recognition and Segmentation\STAMP\.inject-tmp-STAMP-sharing.pptx (5424884 bytes, read-back verified, 31 equations)
installed over 2026/sharing/Visual Recognition and Segmentation/STAMP/STAMP-sharing.pptx; backup at 2026/sharing/Visual Recognition and Segmentation/STAMP/STAMP-sharing_bak_2.pptx; equations now on disk: 31
```

4. 安装后对交付包本身 `--verify`

```text
equations per slide: slide1=1 slide2=4 slide5=2 slide7=5 slide8=5 slide9=2 slide13=5 slide14=6 slide16=1
no prose drift between Choice and Fallback
```

5. `node .qoder/skills/paper-sharing-prep/scripts/deck-guard.mjs --deck "2026/sharing/Visual Recognition and Segmentation/STAMP/STAMP-sharing.pptx"`

```text
  size 5424884 B, 99 entries, 15 slides, mtime 2026-12-17T17:37:20.803Z
  writer unknown
  native equations: 31 (1:1 2:4 5:2 7:5 8:5 9:2 13:5 14:6 16:1); mc:AlternateContent groups 19, fallback-blank 0, empty OMML argument groups 0
  pseudo-formula runs: 2
  baseline: slides=15 media=11 eqs=31 notes=15

HARD BLOCK  31 native equation(s) live in this deck (mc:Choice only; 19 group(s) invisible to a Fallback reader).
            An office MCP write + save_document would delete them all, including hand-made ones.
            Modify at the OOXML level with scripts/math-inject.mjs --install --backup <pptx> instead.
```

6. `node .qoder/skills/paper-sharing-prep/scripts/pptx-zip.mjs verify "2026/sharing/Visual Recognition and Segmentation/STAMP/STAMP-sharing.pptx"`

```text
verified 99 entries, 15 slides, 11 media
```

7. 逐 part 差分（交付包 vs `_bak_2`，证明只有点名页面变化）

```text
entries: new=99 bak=99 order-identical=true
byte-identical parts: 90 / 99
changed parts (9): ppt/slides/slide1.xml ppt/slides/slide2.xml ppt/slides/slide5.xml ppt/slides/slide7.xml ppt/slides/slide8.xml ppt/slides/slide9.xml ppt/slides/slide13.xml ppt/slides/slide14.xml ppt/slides/slide16.xml
```

   90 个未点名 part 与备份逐字节相同；条目顺序沿用原包；`ppt/media/` 的零字节目录条目未计入媒体数。

8. `node .qoder/skills/paper-sharing-prep/scripts/math-proof.mjs --deck "2026/sharing/Visual Recognition and Segmentation/STAMP/STAMP-sharing.pptx" --out .tmp-eqproof/stamp`

```text
STAMP-sharing: 31 native equation(s) across 9 slide(s) -> 4 sheet(s)
OMML constructs present (counted once per equation): oMath=31 r=31 t=31 ctrlPr=25 e=25 sSub=18 sSubPr=18 sub=18 rPr=16 sty=16 d=12 dPr=12 func=1 funcPr=1 fName=1
empty-flatten equations: none
rendered:
  .tmp-eqproof\stamp\math-proof-1.png
  .tmp-eqproof\stamp\math-proof-2.png
  .tmp-eqproof\stamp\math-proof-3.png
  .tmp-eqproof\stamp\math-proof-4.png
```

9. `node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/STAMP"`（本小节写完后重跑）

```text
OK: EQ: STAMP-sharing.pptx has 31 native equation(s) on slide(s) 1=1 2=4 5=2 7=5 8=5 9=2 13=5 14=6 16=1
WARN [EQ]: STAMP-sharing.pptx: 2 pseudo-formula run(s) remain on slide(s) 8=1 16=1; convert with scripts/math-inject.mjs --scan then --install --backup, or record "未做原生公式" with the reason in REVIEW.md
WARN [EQ]: STAMP-sharing.pptx: 31 equation(s) are mc:Choice-only, so any office MCP write + save_document on this deck would delete them (deck-guard.mjs repeats this)
WARN [DENSITY]: STAMP-sharing.pptx: 4 slide(s) over 1400 body chars (slide11=1650 slide13=1497 slide14=1712 slide16=2637); 34 run(s) under 12pt carrying >60 chars, 2 more slide(s) at 1000-1400; split the page, move the prose to speaker notes, or keep it as labelled 追问备份
OK: BASELINE: STAMP-sharing.pptx matches the recorded baseline (slides=15 media=11 eqs=31 notes=15)
OK: STAMP-sharing.pptx: 11 embedded media file(s)
OK: STAMP-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes
WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection

Summary: 0 failure(s), 4 warning(s)
Artifact checks passed with warnings; resolve or explicitly disclose them before delivery.
```

### proof sheet 逐张核对结论（4 张全部打开看过）

- `math-proof-1.png`（公式 1–8）：`O(1)` 的 `O` 走斜体数学字母、括号由 `m:d` 给出、`1` 正体；
  `O(N_points)` / `O(N_CoT)` / `O(N_patches)` 下标单词完整，无吞字；`(hist_i, cache_i)` 两个下标 `i` 到位；
  `<SEG>` 与 `Cache KV before` 仍在公式之外，未被误并。
- `math-proof-2.png`（公式 9–16）：`F_p` / `E_mask` / `A_hyb` 下标位置正确；
  `E_mask = Embed([MASK]_{1..N}) + F_p` 渲染为 `m:func` + `m:d`，且下标挂在右方括号之后，
  与 LaTeX `[\mathrm{MASK}]_{1..N}` 一致；`[MASK]` 与 `1..` 的字面 run 未丢；`d = 4`、`H = 4` 正常。
- `math-proof-3.png`（公式 17–24）：`N = 16`、`L = L_text + L_mask`、`0.2362 + 0.2105 = 0.4467`
  的算子间距由数学排版自动给出，无缺字；`N = 1024–1280` 的短横 U+2013 原样保留
  （deck 原文即短横，未改成别的字符，也未“更正”成 MD 的 1024 to 1280）。
- `math-proof-4.png`（公式 25–31）：26pt 粗体页标题与 14pt 粗体卡片标题里的 `O(1)` 渲染为粗斜体 `O`，
  证明宿主 `b="1"` 与粗斜体码位同时生效；来源行渲染成 `... questions on , VRAM, ...` 说明只替换了 `O(1)`，
  周围散文一字未动。
- 四张都**没有**出现公式躺平在基线（缺 `<math>` 根）或分式把第二个 run 当分母（缺 `mrow`）的症状；
  `empty-flatten equations: none`。
- 本 deck 无附加符（`b̂` / `x̄` / `v⃗`）：全包扫描 `U+0300–036F` / `U+20D0–20DC` 零命中，故未使用 `M.acc`，
  proof sheet 这一格本轮无需证明。

**proof sheet 能证明的**：OMML 结构被第二个独立解析器（OMML → MathML → Chromium）读成预期形状，
字符没被吞、没被重、下标层级与定界符正确。
**proof sheet 不能证明的**：**页面版式**。本机没有可用的 headless PPTX 渲染器，proof sheet 是在浏览器里
把单条公式重排出来的，**不是**幻灯片版面；因此它不能证明公式在 12pt/13pt 卡片里没有把行盒顶高、
没有把文本框撑破、没有让 26pt 标题换行。另外 Chromium 的 MathML 会把逗号后那个空格在视觉上压掉
（交付包里该空格确实存在，已用回读 XML 确认是 `<m:t>, </m:t>`），所以 proof sheet 也不能替代
PowerPoint 对该空格的真实处理。**本轮未做整页版式目视验证（layout not visually verified）**；
未启动、未接管、未关闭任何 Office/WPS，未渲染整页。

### 请在 PowerPoint 里亲自眼看的页

按风险排序（页号 = 放映页号）：

1. **第 13 页（BACKUP · 13 / 15，`slide14.xml`）** —— 6 条公式最多，且含 26pt 粗体页标题 `O(1)`、
   14pt 粗体卡片标题 `O(1)`、12pt 正文 `N = 1024–1280`。看标题是否被顶成两行、正文卡是否溢出边界。
2. **第 6 页（`slide7.xml`）** —— `E_mask = Embed([MASK]_{1..N}) + F_p` 在 10pt 来源行里，
   是全包最深的一棵树（func + del + sSub + 字面方括号）。看小字号下 `1..N` 下标有没有把行高顶出去。
3. **第 4 页（`slide5.xml`）** —— 11.5pt 粗体卡片 `(hist_i, cache_i)`，逗号后空格的实际效果只有 PowerPoint 能定论。
4. **第 7 页（`slide8.xml`）** —— 26pt 粗体标题 `A_hyb` 与 10pt 来源行里的 `H=4` / `N=16`
   （被拆成 公式 + 文本逗号 + 公式），看逗号两侧间距是否自然。
5. **第 12 页（`slide13.xml`）** —— 5 条公式 + 本来就是 DENSITY 警告页（1512 可见正文字符），
   看 “2 · The load-bearing parts” 卡片和 “Boundaries stated up front” 列表有没有被顶开。
6. **第 2 页 / 第 1 页 / 第 8 页 / 第 15 页** —— 顺带扫一眼：`O(N_points)` 一类下标单词较长，
   第 8 页的 `L = L_text + L_mask` 在 14pt 正文里。
7. 另外确认第 10、13、15 页的**原生表格没有被破坏**（本轮完全没碰 `<a:tbl>`，逐 part 差分已证明，
   但表格与 `AlternateContent` 同页共存，值得眼过一遍）。

### validate-sharing 结果与警告披露

`Summary: 0 failure(s), 4 warning(s)` —— **0 失败**，达到交付门禁。逐条披露：

1. `WARN [EQ] 2 pseudo-formula run(s) remain on slide(s) 8=1 16=1`：
   即上面“代码/文件名”与“未做（表格内）”两条 —— `ConstructHybridMask(len(hist_i), N)` 是 MD 用反引号
   标注的 Algorithm 1 伪码，按规范保持文本；`slide16.xml` 那条在 `<a:tbl>` 单元格内，注入器不支持。
   注意 `slide(s) 8=1 16=1` 用的是**文件号**，对应放映第 7 页与第 15 页。
2. `WARN [EQ] 31 equation(s) are mc:Choice-only ...`：**结构性事实，无法消除**。这是 `pptx-native-math.md` §0 的
   硬前提——MCP 读取器只看 `mc:Fallback`。对策已写在本节开头：本 deck 永久禁用 office MCP 写入路径，
   后续改动一律走 `math-inject.mjs --install --backup`。
3. `WARN [DENSITY] 4 slide(s) over 1400 body chars (slide11=1650 slide13=1497 slide14=1712 slide16=2637)`：
   **注入前就存在**，且该检查已按规范先删 `mc:Fallback` 再计数。逐页比对可见字符数：
   注入后 slide13 由 1546→1512、slide14 由 1757→1721、slide16 由 2661→2655，即注入只会**降低**可见正文字数，
   没有把任何页面推过阈值；`slide11=1650` 本轮完全未点名。属既有 追问备份/附录 页的密度取舍，
   按规范保留为已标注的 backup/appendix 页，不在本轮拆分。
4. `WARN [VISUAL] full-slide visual preview is not evidenced`：与上一轮同源，本机无整页渲染器，
   如实保留（见“proof sheet 不能证明的”）。未伪造整页渲染证据。

已消除的警告（本轮内两次重跑的差异）：注入后首跑曾报 `WARN [EQ] native equations exist but REVIEW.md
never mentions them` 与 `WARN [BASELINE] the last REVIEW.md round has no baseline line`（当时 6 条警告），
补写本小节与末尾基线行后重跑，这两条都转为 `OK: BASELINE: STAMP-sharing.pptx matches the recorded
baseline (slides=15 media=11 eqs=31 notes=15)`，警告数由 6 降到 4。

### 本轮变更文件

- `STAMP-sharing.pptx`：5,562,182 → 5,424,884 字节（重打包后 deflate 结果，条目顺序沿用原包，
  `pptx-zip.mjs verify` 回读逐字节一致）；9 个 slide part 变化，90 个 part 逐字节不变。
- `math-map.mjs`：新增（本轮 22 个 job / 31 条公式的全部 AST 与 MD 行号注释，审阅者可据此从备份重建）。
- `STAMP-sharing_bak_1.pptx`、`STAMP-sharing_bak_2.pptx`：新增，均为注入前原包（逐字节相同，原因见上）。
- `REVIEW.md`：追加本小节。
- 未修改 `.qoder/skills/` 下任何脚本；未写入本专题目录与 `.tmp-eqproof/stamp/` 以外的路径。

### 工具摩擦（本轮实测，未改公共脚本）

1. `--scan` 的 `refcite` 闸门确实会连“来源行里嵌着真公式”的 run 一起拒掉：本轮 `slide7.xml` 的
   `E_mask = Embed([MASK]_{1..N}) + F_p`、`slide8.xml` 的 `A_hyb`/`H=4`/`N=16`、`slide14.xml` 的来源行 `O(1)`
   都不在 7 条候选里，是靠全量 dump `<a:t>` 对照 MD 公式清单才捞出来的（候选 7 → 实做 22 个 job / 31 条公式）。
   另：`slide11.xml` 表格里的 `w/o E_mask 73.3 ...` 因只命中 1 个 medium 信号且长度 >60，`classify()` 直接漏掉，
   连“未做（表格内）”都要靠人工补记。
2. `rewriteParagraph()` 会把**同一 `find` 区间之外**的连续文本用**第一个字符所在 run 的 `rPr`** 合并成单个
   `<a:r>`。本 deck 目标段落恰好都是单 run，所以版式无损；但任何“粗体引导词 + 常规正文”混排段落一旦被点名，
   注入就会抹掉后半段的加粗。写 map 前逐段 dump run 结构是必需步骤，建议在脚本侧加一条“段落内 rPr 不一致”告警。
3. `--scan` 标签与 `--map` 的 `part` 都用文件号，而 deck 页脚和讲者口径用放映页号；本包缺 `slide3.xml`
   导致两者从第 3 页起错位。规范 §2 把 `part: "slideN"` 写成“N = 放映第 N 页”与实现不符（实现是
   `ppt/slides/slideN.xml`），容易让作者按页号写错 part。本轮按实现（文件号）写 map，并在上表给出映射。
4. `M.raw(",")` 不带空格时，元组在渲染里会挤成 `hist_i,cache_i`；而 `asciiFold` 把两侧空白都剥掉，
   所以**漂移审计不会替你抓出丢了空格**，只有 proof sheet / PowerPoint 能看出来。本轮靠逐张看图发现，
   代价是多一轮完整重安装（多出 `_bak_2`）。建议规范里把“逗号/分号后的空格写进 `M.raw`”列为固定写法。
5. `--install` 拒绝覆盖已存在的备份是正确设计，但它与“发现问题 → 还原 → 重来”的流程相冲：还原后原备份仍在，
   第二轮只能另起编号，留下两份相同的 5.4 MB 备份。若脚本支持“校验备份与当前包一致即复用”的开关，
   可避免这种冗余。

<!-- baseline: slides=15 media=11 eqs=31 notes=15 -->
