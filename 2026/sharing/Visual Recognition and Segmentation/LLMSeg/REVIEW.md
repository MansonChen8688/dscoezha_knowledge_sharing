# LLMSeg 多角色审阅记录

- 审阅对象：`LLMSeg-zh.md`、`LLMSeg-en.md`、`assets/fig1–fig4-{zh,en}.svg`、`assets/src-fig*.png`、`LLMSeg-sharing.pptx`
- 审阅依据：论文 arXiv:2610.29409v1（2026-10-21）、`2026/Knowledge-Sharing-Catalog.md` 条目 #50（line 108）、项目页 https://github.com/ajhamdi/llmseg-code（MIT，按目录记录）
- 目标：15 分钟组会分享；面向基础较弱的师弟师妹，同时经得住导师追问、视觉上达到可对外分享的 presentation 水准。
- 原文事实源：本地 `papers/arxiv-2610.29409.pdf`（50 页：正文 pp. 1–9，参考文献 pp. 9–15，附录 A–F pp. 16–50，附录含无训练提示词全文 pp. 48–50）。正文与附录全部表格数值已用 250 dpi 页面渲染逐行核对；旧博客 `2026/articles/Jeqx2SuXLF9Y4qxZtG1grA.md` 仅作线索，未作为事实来源。

## 原文全量清点

| 来源（Fig/Table/Eq/页） | 原文内容（一句话） | 关键数字/符号 | 在 MD 哪里讲 | 配图/SVG 或 source figure | 在 PPT 哪页 | 覆盖方式（完整/精简/明确省略+理由） |
| --- | --- | --- | --- | --- | --- | --- |
| Fig. 1, p. 1 | teaser：同一冻结 MLLM 完成 detect → trace → refine，三阶段示意 | 冻结 MLLM $f_\phi$；确定性几何；box-confined traces | 2–3 分钟 | `assets/src-fig1-teaser.png`；`fig1-overview-{zh,en}.svg` | slide 2（重绘）、slide 15（原图备份） | 完整（原图 + 重绘） |
| Fig. 2, p. 3 | 三阶段流水线：Detect / Segment / Refine 的数据流 | 每阶段 1–2 次调用；overlay $I\oplus M^{(t-1)}$；final union $M$ | 3.1–3.4 | `assets/src-fig2-pipeline.png`；`fig1-overview-{zh,en}.svg` | slide 4（备份原图 + 流程）、slide 14 | 完整 |
| Fig. 3, p. 3 | ReasonSeg 推理型查询可直接工作（两个例子） | 无 agent 包装、无查询改写 | 3.1 一句话 | 无（文字描述） | 明确省略（图小且非机制必需，备份页已覆盖） | 精简 |
| Fig. 4, p. 6 | 六列定性对比：ReasonSeg / LVIS 多实例 / 难负例 / 稀有域 / RefCOCO / 失败首描 | 列内 IoU：0.81 / 0.92 / no mask / 0.76 / 0.92 / 0.91；难负例 SAM 3 误报 FP | 10–11 分钟边界、12 分钟失败 | `assets/src-fig4-qualitative.png` | slide 14（备份原图） | 完整（备份页） |
| Fig. 5, p. 8 | 21 个后端中 18 个的 stage-2 gIoU 与 SAM 3 / SAM 3 Agent 参考线 | 跨度 13.4–74.2；SAM 3 13.1；SAM 3 Agent 72.4 | 10 分钟后端研究 | `assets/src-fig5-backend-bars.png`；`fig2-evidence-{zh,en}.svg` | slide 11（原图） | 完整 |
| Fig. 6, p. 9 | 在 200 个 ReasonSeg val 条目上按 pass 预算打分 | cIoU 72.6 / gIoU 67.7 饱和于 $T=8$；$T$=8 为正文预算 | 3.4 提前停止、8 分钟收敛 | `fig4-refine-softlock-{zh,en}.svg` 内嵌曲线 | slide 9 | 精简（与 Fig. 15 合并讲） |
| Fig. 7, p. 20 | “the spare wheel” 逐步剖析：stage-1 框、stage-2 控制点、4 个 pass 的 signed focus boxes 与变化 | IoU 84.1 → 91.9；pass 1 去掉 15,118 px（面积 9.4%），+7.3；pass 3 提案 7,791 px（4.8%）仅改 1 px；d=3，24 个控制点；停于 4/12 | 3.3 toy、8 分钟案例 | `assets/src-fig7-spare-wheel.png`；`fig4-refine-softlock-{zh,en}.svg` | slide 8（原图） | 完整 |
| Fig. 8, p. 27 | 跨基准与任务格式的更多样例 | 同一 Gemini-3.7-Flash 配置 | 明确省略 | 无 | 明确省略（定性备份已由 Fig. 4 承担） | 明确省略+理由：样例量多，时间只够 Fig. 4/7 |
| Fig. 9, p. 28 | Cityscapes 稠密语义标注对比 | LLMSeg 53.3 mIoU vs SAM 3 65.2 | 11 分钟局限 | 无 | 明确省略（数字在 Table 2 讲） | 精简 |
| Fig. 10, p. 29 | LLMSeg 与两种 SAM 3 基线差异明显的样例 | ReasonSeg/RefCOCO/LVIS 等 | 明确省略 | 无 | 明确省略（与 Fig. 4 重叠） | 明确省略+理由 |
| Fig. 11, p. 30 | 多实例场景（LVIS/COCO/SA-Co/Gold）样例 | 每格标 IoU | 10 分钟实例数 | 无 | slide 14 定性备份以 Fig. 4 代替 | 精简 |
| Fig. 12, p. 31 | 难负例：查询概念不在图中 | SA-Co/Gold 六例 | 10 分钟难负例 | `assets/src-fig4-qualitative.png` 第 3 列 | slide 14 | 精简（由 Fig. 4 列覆盖） |
| Fig. 13, p. 32 | 稀有域 RF-100VL 分割样例 | 文档/航拍/医学等 | 10 分钟稀有域 | `assets/src-fig4-qualitative.png` 第 4 列 | slide 14 | 精简 |
| Fig. 14, p. 33 | 单次 refinement pass 的效果样例（每格式一例） | 每格式 1 例 | 3.3 说明 refinement 是局部修正 | 无 | 明确省略 | 精简 |
| Fig. 15, p. 34 | 停止行为与预算曲线（200 ReasonSeg val，$T=12$） | 79% 在 cap 前停（进入 loop 的 81%）；median 6 passes；36% ≤4 passes；18.5% 到 cap；cap 组 stage-2 60.0 vs 65.7、final 62.3 vs 69.3；首 pass +2.0、4 pass 拿 2.7/3.2、8–12 pass <0.1；calls 14.7 | 3.4 提前停止、8 分钟 | `assets/src-fig15-convergence.png` | slide 9（原图） | 完整 |
| Fig. 16, p. 35 | 开发集 16 张图逐项残差曲线 | 首 pass 残差 0.2%–27%（175× 跨度）；11/16 自行停；最早 pass 3，median 6，5 项到 cap | 3.4 提前停止边界 | 无 | 明确省略（文字引 0.2%–27% 即可） | 精简 |
| Fig. 17–21, pp. 36–40 | 后端研究图：final gIoU 排序、能力轴相关、价格–质量、定性对比 | 能力轴斜率 vision 7.7 / reasoning 6.9 / software 6.0 / agentic 0.6（均不显著，r=0.43 p=0.09 最高）；$\rho=0.25$（价格） | 10 分钟后端研究 | `assets/src-fig5-backend-bars.png`（Fig. 5 为主图） | slide 11 | 精简（只引结论与显著性） |
| Fig. 22, p. 43 | 多边形 vs B-spline 的 stage-2 描边对比 | 125/195 物体选 d=1；cubic 28.9 控制点/图 vs polygon 48.5（1.7×）；最大四分位 75.6 vs 73.4 gIoU、76.0 vs 69.7 cIoU | 3.2 度数选择、7 分钟消融 | `fig3-bspline-geometry-{zh,en}.svg` | slide 5、slide 6 | 完整（数字进图） |
| Fig. 23, p. 43 | 显式孔洞（“the sewage outlet”） | 孔洞样例 1 个；holed 目标占比：ReasonSeg val 7.1% / test 6.6% / LVIS 4.7% / RefCOCO 各 0–1.4% | 3.4 拓扑说明 | 无 | 明确省略（一句话+数字） | 精简 |
| Fig. 24, p. 44 | 各 IoU 阈值下 box AP 与 mask AP（匹配 LVIS/COCO 子集） | LVIS $n=48$：AP50 box 79.3 vs 79.6；COCO $n=62$：box 87.4 vs 79.5，mask 80.0 vs 81.3；IoU 0.90 处 LLMSeg 16.4 vs SAM 3 42.5（LVIS）/ 24.3（COCO）；refinement +10.4 LVIS、+12.5 COCO（≤0.85），0.95 处降至 +2.4/+1.5 | 8 分钟边界与定位 | `assets/src-fig24-boundary-ap.png` | slide 10（原图） | 完整 |
| Fig. 25, p. 45 | 质量 vs 成本散点（ReasonSeg val 200 项） | 花费 $1.4–$324（238×）；最佳比次佳贵 21× 换 +3.5 gIoU | 10 分钟成本 | 无 | slide 11 文字+柱状 | 精简 |
| Fig. 26, p. 47 | 失败模式：细结构（视网膜血管）、无定形类（Cityscapes）、深窄凹（手） | 每例标 IoU | 12 分钟失败模式 | `assets/src-fig26-failure-modes.png` | slide 12（原图） | 完整 |
| Table 1, p. 5 | 推理/指代分割 cIoU 主表（ReasonSeg + RefCOCO/+/g） | w/o refine：64.6/58.2、65.5/65.7/72.9、59.7/61.4/61.1、64.8/69.3；full：71.5/65.8、71.2/73.8/76.0、67.0/69.9/64.9、70.9/74.5；SAM 3*：9.9/11.3、42.0/42.8/44.2、33.6/37.0/32.9、40.0/39.7；SAM 3 Agent* Gemini-3.7-Flash：62.0/63.2、73.2/76.7/75.5、68.4/72.0/68.5、76.5/76.9 | 8 分钟主战场一 | `fig2-evidence-{zh,en}.svg`；正文表 | slide 7 | 完整（正文全表；PPT 精简为 5 列代表值） |
| Table 2, p. 7 | 语义分割（ADE20K/Cityscapes）与零样本检测（ODinW13/RF-100VL） | w/o refine：56.6/60.5/48.8；52.0/48.7/48.7/50.0；30.4/42.1/50.8/58.7；full：59.2/64.7/53.3；57.2/54.2/55.7/57.5；31.4/43.6/53.2/61.7；SAM 3：Cityscapes 65.2、ODinW13 61.0、RF-100VL 15.2；SAM 3*：57.9/67.3/63.7/51.5/48.3/51.5/39.6/14.2/13.8/21.7/11.4 | 10 分钟主战场二 | 正文表 | slide 10 | 完整（正文全表） |
| Table 3, p. 7 | 开放词表实例分割（LVIS/COCO） | LLMSeg full：LVIS 53.9/64.2/47.2、COCO 56.1/66.6/50.5；w/o refine：50.4/57.1/36.9、50.4/59.6/38.0；SAM 3：37.2/53.6/48.5、56.4；SAM 3*：50.1/69.1/62.2、52.4/68.0/59.2；SAM 3 Agent*：51.0/56.2/50.9、49.9/48.9/42.0 | 10 分钟主战场二 | 正文表 | slide 10 | 完整（正文全表） |
| Table 4, p. 9 | 设计消融（每 split 200 项，Gemini-3.7-Flash） | w/o refinement 67.2±2.72 / 2.0 calls（RefCOCO 64.6 / 2.0）；w/o detection 72.1±0.87 / 8.8（78.8 / 10.4）；w/ topology 72.6±0.23 / 14.3（77.3 / 16.8）；Polygon loops 73.1±3.16 / 14.7（79.1 / 16.6）；Per-instance refine 74.9±0.91 / 21.3（77.7 / 18.8）；Main conditioning 74.7±1.62 / 14.6（79.8 / 17.5）；去检测使初始 cIoU 68.3→60.3、66.0→63.5；63 个 GT 不连通目标上初始优势 +11.3 | 6 分钟消融总账 | `fig2-evidence-{zh,en}.svg`；正文表 | slide 6 | 完整 |
| Table 5, p. 21 | 基准清单与协议（查询类型、负例比例、评分项数、指标） | ReasonSeg val/test 200/779；RefCOCO 500 子集；LVIS/COCO 1,500；SA-Co/Gold 2,500；ADE20K 1,000；Cityscapes 500；ODinW13 6,237；RF-100VL 1,987 | 10 分钟口径 | 无 | slide 11 口径脚注 | 精简 |
| Table 6, p. 24 | ReasonSeg 与 RefCOCO 的 gIoU 补充结果 | gIoU 补充表 | 明确省略 | 无 | 明确省略（正文只报 cIoU） | 明确省略+理由：与 Table 1 同表不同指标 |
| Table 7, p. 25 | 匹配 500 项 cIoU（含 SAM 3 Agent* 其余 split） | SAM 3 Agent*（Gemini-3.7-Flash）：RefCOCO 73.2/76.7/75.5；RefCOCO+ 68.4/72.0/68.5；RefCOCOg 76.5/76.9（与 Table 1 同） | 8 分钟基线口径 | 无 | slide 7 表注 | 完整（数字已在 Table 1 行内） |
| Table 8, p. 26 | 开放词表补充：pmFI 与 SA-Co/Gold | full：LVIS cgFI/pmFI 53.9/57.3、COCO 56.1/60.6、SA-Co/Gold 35.4/55.4；SAM 3*：36.4/55.2；SAM 3 Agent*：43.4/55.2；w/o refine：31.9/48.6 | 10 分钟 SA-Co/Gold | 无 | slide 10 一句 | 完整（数字进表/文字） |
| Table 9, p. 37 | 21 个后端的 stage-2 / final gIoU 与 Δ（200 ReasonSeg val，$T=12$，topology on） | GPT-6 Astra 74.2/72.9（Δ−1.2）；Gemini 3.7 Flash 65.7/69.4（+3.7）；Gemini 3.8 Flash 63.4/66.7（+3.3）；Gemini 3.5 Flash 62.9/66.2（+3.3）；GPT-5.6 Sol 61.2/61.6；Gemini 3 Flash 58.9/58.6；Gemma 4 31B 57.6/56.2；Gemma 4 26B 56.9/56.1；GPT-5.6 Terra 56.2/55.9；GPT-5.6 Luna 54.4/55.1；Gemini 3.1 Flash-Lite 51.3/44.5（−6.8）；Qwen3.5 397B 50.2/49.5；Qwen3.8 27B 49.6/51.0；Claude Opus 5 49.0/46.6；GLM 5.3 Flash 48.8/49.6（+0.7）；Muse Spark 1.2 41.2/43.2；GPT-5.4 35.4/27.1（−8.3）；Gemini 2.5 Flash-Lite 29.9/28.8；Qwen3 VL 235B 25.2/25.1；Muse Glimmer 30B 21.3/23.5；GLM 4.6V 13.4/14.2；11/21 后端 refinement 掉点 | 10 分钟后端研究 | `assets/src-fig5-backend-bars.png`；`fig2-evidence-{zh,en}.svg` | slide 11 | 完整（正文表+柱状，PPT 摘 8 个代表后端） |
| Table 10/11, p. 42 | ReasonSeg val / RefCOCO val（各 200 项，$T=12$）14 个变体消融（gIoU/cIoU/calls/s） | 报告配置 70.7±0.74/74.7±1.62/14.6/177±9 s（RefCOCO 79.3/79.8/17.5）；+topology 69.2/72.6/14.3（77.3）；w/o refinement 63.8/67.2/2.0；w/o morphology 69.9/73.4；low reasoning 68.5/72.3/133 s；low detail 67.2/71.5；w/o detect 69.5/72.1/8.8；per-instance cropped calls 71.8/75.4/14.2；polygon loops 69.8/73.1/14.7；per-instance refine 71.7/74.9/21.3 | 6–7 分钟消融细节 | 正文表 | slide 6 表注 | 完整（数字进正文表） |
| Table 12, p. 44 | 成本核算（200 ReasonSeg val） | LLMSeg Gemini 3.7 Flash：15.0 calls/0、153 s、$15.6/1k img、final gIoU 69.4；GPT-6 Astra：11.7/0、218 s、$323.9、72.9；SAM 3 Agent（Gemini 3.7 Flash）：2.4/1.4、11 s、$8.3、72.4；SAM 3：0/1、2 s、$4.3、13.1；stage 3 占 76–94% wall-clock（Gemini 3.7 Flash 89%） | 10 分钟成本 | `fig2-evidence-{zh,en}.svg` 文字 | slide 11 | 完整 |
| Eq. (1), p. 4 | 周期 B-spline 定义 | $C_{P,d}(u)=\sum_{i=1}^{n}B_{i,d}(u)p_i$，$u\in[0,n]$，$p_{i+n}=p_i$，每控制点影响 $d+1$ 段 | 3.2 | `fig3-bspline-geometry-{zh,en}.svg` | slide 5 | 完整 |
| Eq. (2), p. 4 | 采样+夹取+奇偶填充得区域 | $R_{b,d}(P)=\mathrm{Fill}(\mathrm{clip}_b(C_{P,d}(u_r))_{r=1}^{m})$，$u_r=\frac{r-1}{m-1}n$；$m=\min\{2000,\max\{64,\mathrm{round}(2(w_b+h_b))\}\}$；d=1 直接填控制多边形 | 3.2 toy | `fig3-bspline-geometry-{zh,en}.svg` | slide 5 | 完整 |
| Eq. (3), p. 4 | 精修 pass 的组合式 | $\{(k_j,\beta_j,\sigma_j)\}_j=f(I\oplus M^{(t-1)},q)$；$M_k^{(t)}=\mathrm{Compose}(M_k^{(t-1)},\{(\sigma_j,R_{\beta_j,3}(P_j))\}_{j:k_j=k})$；先负后正；effect gate；cleanup | 3.3 | `fig4-refine-softlock-{zh,en}.svg` | slide 6 | 完整 |
| Eq. (4), p. 18 | soft lock 逐像素提交规则 | 自由/同意/反对侵蚀（$\kappa=1$）/反对翻转（$\delta=1$）；$\kappa=0$ 会永久冻结 | 3.3 toy | `fig4-refine-softlock-{zh,en}.svg` | slide 6 | 完整 |
| Sec. 4.1, p. 6 | 配置与停止准则 | $T=8$；$N_{\max}=200$；focus-box 预算 6/实例/pass；$\lvert M^{(t)}\triangle M^{(t-1)}\rvert<\varepsilon\lvert\cup_k b_k\rvert$，$\varepsilon=0.005$，连续 $s=3$ pass；最多 $2T+2=18$ 次；mean 13.4（median 14）；mean wall-clock 159 s/图 | 3.4、8 分钟 | `fig4-refine-softlock-{zh,en}.svg`（toy） | slide 9 | 完整 |
| Sec. B.1–B.3, pp. 18–19 | 结构化回复、坐标约定、栅格化/组合细节、逐步示例 | 截断回复保留已完成实例；实例按 ID 升序输出 | 3.1–3.3 | 无 | slide 16 附录 | 精简 |
| Sec. C.2–C.6, pp. 21–23 | 报告配置 vs study 配置、评估协议、SAM 3 Agent 复现、后端研究协议、成本口径 | 报告配置：Gemini-3.7-Flash、topology off、$T=8$；study 配置：$T=12$、topology on；ablation 参考行为 topology off at $T=12$；reasoning gap 口径 | 10 分钟口径 | 无 | slide 11 脚注、slide 16 | 完整 |
| Sec. D, pp. 24–33 | 补充表与定性图（Tables 6–8、Figs. 8–14） | 覆盖度：17,703 评分项中 9,703 完整评估；LVIS/COCO AP 仅在 48/1,449 与 62/1,304 张图上有可计 AP 掩码 | 10 分钟口径、13 分钟复现 | 无 | slide 14 | 精简 |
| Sec. E.1–E.8, pp. 34–47 | 扩展分析：收敛、后端、消融、孔洞、定位/边界、成本、胜负、失败模式 | topology：396 项配对差 −0.3（[−1.8,1.2]），19 个有孔项 +0.1；holed 目标 7.1%/6.6%/4.7%/0–1.4%；AP 0.90 处 gap 3–6× box gap | 8–12 分钟 | `assets/src-fig15-convergence.png`、`assets/src-fig24-boundary-ap.png`、`assets/src-fig26-failure-modes.png` | slide 9、10、12 | 完整 |
| Sec. F, pp. 48–50 | 三个固定提示词模板：Prompt #1 Instance Detection、#2 Outline Tracing、#3 Proposing Focus Regions（第 4 次调用按 focus region 重述 box-2 规则） | 每实例 1–6 个 focus box；refinement 4–12 控制点；stage-2 16–64 控制点；颜色表；degree 1 vs 3 规则 | 3.1–3.3 一句话、13 分钟复现 | 无 | slide 16 附录 | 精简（结构 + 关键数字，不逐字抄录） |
| Appendix A, pp. 16–17 | 扩展相关工作：MLLM 定位、经典边界表示、顶点预测器 | Polygon-RNN++、Curve-GCN、spline snakes | 2 分钟背景 | 无 | 明确省略 | 明确省略+理由：与 15 分钟主线无关 |

**丢三落四自检**：Fig. 1–26、Table 1–12、Eq. (1)–(4)、Sec. B/C/D/E/F 均在上表登记并落到 MD 与 PPT 主线/备份/附录；未在正文找到的数（如每个 split 的逐项 IoU、提示词逐字全文）不作推断，仅按原文表格与文字引用。

## 论证图

| Claim ID | 核心主张 | 证据等级 | 证据锚点（PDF 页/Sec/Fig/Table/Eq） | 能证明 | 不能证明/边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 一个冻结的通用 MLLM 不需要任何分割头或微调，三阶段“提框→描 B-spline→精修”就能做文本提示分割，并在推理/指代基准上超过文本提示的 SAM 3、逼近 SAM 3 Agent | 直接证据 | Table 1 p. 5；Table 2/3 p. 7；Fig. 1 p. 1；Fig. 2 p. 3；Sec. 3 | 同一 Gemini-3.7-Flash 后端下 ReasonSeg val cIoU 71.5（SAM 3 文本 9.9；SAM 3 Agent 62.0）；RefCOCO val/testA/testB 71.2/73.8/76.0；RF-100VL AP0 31.4 为 SAM 3 的 2.2× | 只对 Gemini-3.7-Flash 报告配置成立；Cityscapes mIoU 53.3 落后 SAM 3* 63.7；LVIS/COCO mask AP 47.2/50.5 仍低于 SAM 3* 62.2/59.2；不是全面 SOTA，不是新训练方法 | 2–3 分钟、8 分钟主战场 | slide 3、7 |
| C2 | 盒内约束的周期 B-spline 表示（式 1–2）让“控制点乱写也画不出框外”，因此一次批量调用可描多个实例，检测框质量上界决定分割质量 | 直接证据 | Eq. (1)–(2) p. 4；Sec. 3.2 p. 3–4；Table 4 p. 9；Sec. 5.3 p. 9 | 逐坐标 clamp 到框 b 再填充；去检测阶段（全图描边）初始 cIoU 从 68.3→60.3（ReasonSeg）、66.0→63.5（RefCOCO）；逐实例裁图调用把 calls 从 14.3 抬到 21.3（+49%）只换 2.3 cIoU | 框外像素虽然不会被画到，但重叠实例框仍可产生重叠 mask；框本身错了就无法靠 clamp 修正；批处理下同一调用共享一个 degree d | 3.1、3.2、6 分钟消融 | slide 4、5、6 |
| C3 | 由模型自选曲线度数（d=1/3）并用 B-spline 而不是折线，整体质量接近但在曲线物体与最大四分位上更好、控制点更省 | 间接证据 | Sec. 3.2 p. 4；Table 4 p. 9；Table 10/11 p. 42；Fig. 22 p. 43；Sec. E.3 p. 43 | 125/195 个物体选 d=1；cubic 项均 28.9 控制点 vs 折线 48.5（1.7×）；最大四分位 75.6 vs 73.4 gIoU、76.0 vs 69.7 cIoU；多边形变体 73.1±3.16 vs 主配置 74.7±1.62 | 平均 cIoU 差距在 3 次运行波动内（±3.16 vs ±1.62），不能讲成 B-spline 平均大幅领先；消融是自限的（后端自己选度数） | 3.2、7 分钟消融 | slide 5、6 |
| C4 | 迭代 signed focus-box 精修（式 3–4、soft lock、早停）是最强组件：局部修边界、拒绝来回翻转、多自行停止 | 直接证据 | Eq. (3) p. 4；Eq. (4) p. 18；Sec. B.2 pp. 18–19；Table 4 p. 9；Fig. 6 p. 9；Fig. 7 p. 20；Fig. 15 p. 34；Fig. 24 p. 44 | 去掉 refinement：topology-on 消融中 cIoU 降 5.4（ReasonSeg）与 12.7（RefCOCO）；Table 1 中 +6.9 cIoU（71.5 vs 64.6）；79% 项在 cap 前停、median 6 pass、首 pass +2.0 gIoU、4 pass 拿 2.7/3.2；spare wheel 由 84.1→91.9，pass 3 在承诺场下只改 1 px（空场会加 7,791 px）；边界 AP ≤0.85 提升 +10.4/+12.5 | loop 无收敛保证；在 11/21 后端上掉点（GPT-5.4 −8.3、Gemini 3.1 Flash-Lite −6.8）；占 76–94% wall-clock；1 px vs 7,791 px 是单个定性案例，不是统计结论 | 3.3、3.4、8 分钟 | slide 6、8、9 |
| C5 | 分割质量由后端能力决定、换更强 MLLM 不用重训即可迁移，但通用榜单能力并不能可靠预测分割质量 | 直接证据 | Fig. 5 p. 8；Table 9 p. 37；Sec. 5.1 p. 8；Fig. 17–21 pp. 36–40 | 21 个后端 stage-2 gIoU 13.4–74.2、final 14.2–72.9；GPT-6 Astra 74.2/72.9 超过 SAM 3 Agent 72.4；能力轴斜率 vision 7.7 / reasoning 6.9 / software 6.0 / agentic 0.6 均不显著（reasoning r=0.43 p=0.09）；Claude Opus 5 仅 49.0/46.6；价格–质量 $\rho=0.25$ | 只有 21 个后端、200 个 ReasonSeg val 项；研究配置为 $T=12$ topology on，与正文数值不可直接混比；refinement 在 11/21 后端掉点说明“质量=后端质量”不等于“换谁都自动更好” | 10 分钟后端研究 | slide 11 |
| C6 | 成本与评测口径是这篇工作的硬边界：调用次数有上界但墙钟贵，开放词表 AP 只在小子集上可比 | 直接证据 | Sec. 4.1 p. 6；Sec. C.2–C.3 pp. 21–22；Table 12 p. 44；Fig. 25 p. 45；Fig. 24 p. 44 | 最多 $2T+2=18$ 次调用；报告配置 mean 13.4（median 14）、159 s/图；$T=12$ 研究 14.7 次、177 s；Gemini 3.7 Flash $15.6/1k 图（GPT-6 Astra $323.9）；stage 3 占 76–94% 时间；17,703 项中 9,703 完整评估；AP 可计掩码仅 48/1,449（LVIS）与 62/1,304（COCO）张图 | 时间/金额随服务与运行环境变化，非可复现基准；AP 子集结果不能与已发表全量 AP 直接比较；成本估算用固定单 token 预算；没有与 SAM 3 的同等机器时延对比 | 10 分钟成本、13 分钟复现 | slide 11、16 |
| C7 | 显式拓扑（孔洞环）是可选项而非精度来源：对总体精度无显著影响，只在少数有孔目标上提供表达能力 | 直接证据 | Sec. 3.1–3.2 p. 3–4；Table 10/11 p. 42；Sec. E.4 p. 42；Fig. 23 p. 43 | holed 目标仅占 ReasonSeg val 7.1%、test 6.6%、LVIS 4.7%、RefCOCO 0–1.4%；396 项配对差 −0.3（[−1.8,1.2]），19 个有孔项 +0.1（[−5.3,5.3]）；所以报告配置三阶段都关 topology | 有孔项只有 19 个、置信区间宽；拓扑-on 与拓扑-off 也别与 $T$ 不同混比；不能把 topology 讲成提升点 | 3.4 拓扑、6 分钟消融 | slide 6 注 |

## 论文类型路由

- 主导类型：新机制/新模块
- 次导类型：实证/分析
- 路由理由：论文没有一个新训练损失或新网络，而是把冻结 MLLM 的输出空间换成“框内 B-spline 控制点 + signed focus box”的确定性几何接口（机制/模块创新），再由 21 个后端研究、收敛曲线与 14 变体消融支撑“为什么有效、贵在哪、何时失效”的实证分析；不强行套三卡点模板。效率（预算/早停/成本）作为机制约束在 3.4 与 10 分钟明确结账，不单列新类型。
- 证据入口：Sec. 3 与 Fig. 2（三阶段机制）→ Eq. (1)–(2) 与 Fig. 7/22（几何表示）→ Eq. (3)–(4) 与 Table 4/10/11、Fig. 6/15（refinement 与消融）→ Table 1/2/3 与 Fig. 4（主结果与边界）→ Table 9/12、Fig. 5/24/26（后端、成本、边界与失败）。
- 故事节拍：问题现场（冻结 MLLM 没有 mask head）→ 核心洞察（分割可以写成“几何文本 + 确定性栅格化”）→ 模块 A（盒内 B-spline，怎么做/为什么/消融）→ 模块 B（signed focus box + soft lock + 早停，怎么做/为什么/消融）→ 总账与边界（主表、后端、成本、失败模式）→ 追问备份原图。

## 费曼备课蓝图

| 机制 / Claim | 人话动作（输入→操作→输出） | 因果链（区分来源） | 可算的小例子（toy example） | 边界 / 反事实 | 检查题与常见误解（teach-back） | 跨产物落点 |
| --- | --- | --- | --- | --- | --- | --- |
| 盒内 B-spline 表示（C2/C3） | 冻结 MLLM 读图+查询，一次批量调用输出每个物体的 8 个二维控制点与共享度数 d∈{1,3}；代码把它们按周期 B-spline 采样成闭合折线、逐坐标夹到检测框内、奇偶填充成 mask | [论文原文] 周期基函数 $B_{i,d}$ 只支撑 $d+1$ 个节点段，每个控制点只影响 $d+1$ 段；[讲者推断] 所以一个点写错只坏一段弧，且 clamp 保证不画出框外 | **toy｜8 个控制点的环形物体，d=3**：n=8 段，每个控制点只影响 4 段（$d+1=4$）；把 $p_1$ 向外挪，只有连着它的 4 段曲线变化，另外 4 段逐像素不变。盒宽 $w_b=420$、高 $h_b=530$：$m=\min\{2000,\max\{64,\mathrm{round}(2(420+530))\}\}=1900$ 个采样点；若某控制点 x=600 而框右边界是 540，则被 clamp 到 540，框外永远不着色 | 反事实：去掉检测阶段、直接在整图上描边，初始 cIoU 从 68.3 掉到 60.3（ReasonSeg）与 66.0 掉到 63.5（RefCOCO，Table 4 读法）；把批量调用改成逐实例裁图，calls 从 14.3 升到 21.3（+49%）只换 +2.3 cIoU。边界：框错了 clamp 救不了；重叠框仍可重叠 mask | “控制点写错会画花整张图吗？”（不会，只坏 d+1=4 段且被 clamp 在框内）；“B-spline 比折线平均强很多吗？”（不是，73.1 vs 74.7 在运行波动内，强在曲线物体与最大四分位 75.6 vs 73.4）；“为什么采样数按框周长算？”（小物体大物体边界分辨率一致） | MD 3.2；SVG fig3；slide 4/5；notes 的 Board order 与 Check question |
| signed focus box + soft lock（C4） | 每个 pass：把当前 mask 画回原图，连同查询再问 MLLM“哪里错了、加还是减、在哪个小框里改”；第二次调用只在这些 focus box 内重描三次 B-spline，代码按先负后正的顺序把一个一个有符号区域合进 mask；同像素反复被反对时先扣“承诺值”再翻面 | [论文原文] 式 (3) 组合有符号区域；式 (4) 维护每个实例的有符号承诺场，反对编辑先侵蚀 κ=1，v=\lvert s\rvert−κ≤0 才翻转；[讲者推断] 这样边界不会在两个 pass 之间来回抖，早停才有可能 | **toy｜一个像素的承诺账本**：pass 1 与 pass 2 都把它判为前景，承诺 s=+2；pass 3 提案把它删掉（−1）：$\lvert\cup_k b_k\rvert=200\times200=40{,}000$v=lvert2vert-1=1>0$\lvert\cup_k b_k\rvert=200\times200=40{,}000$，规则是“侵蚀”，s 变 +1、像素仍是前景；要到下一次再被反对（$\lvert\cup_k b_k\rvert=200\times200=40{,}000$v=1-1=0$\lvert\cup_k b_k\rvert=200\times200=40{,}000$）才翻成背景。**toy｜停止准则**：设框并集 $\lvert\cup_k b_k\rvert=200\times200=40{,}000$\lvert\cup_k b_k\rvert=200\times200=40{,}000$\lvert\cup_k b_k\rvert=200\times200=40{,}000$ px，阈值 $\lvert\cup_k b_k\rvert=200\times200=40{,}000$\varepsilon\cdot40{,}000=0.005\times40{,}000=200$\lvert\cup_k b_k\rvert=200\times200=40{,}000$ px；连续 s=3 个 pass 的对称差都 <200 px 即停 | 反事实：spare wheel 的 pass 3 提议加回楔形区，在承诺场下只改 1 px，在空场下会加 7,791 px（物体的 4.8%）；去掉 refinement，topology-on 消融 cIoU 掉 5.4（ReasonSeg）与 12.7（RefCOCO）；但 11/21 后端 refinement 掉点（GPT-5.4 35.4→27.1 这类的降幅为 −8.3） | “为什么不让代码直接删掉模型说要删的区域？”（会与上一 pass 的加法来回打架，soft lock 是阻尼器）；“1 px vs 7,791 px 能当统计结论吗？”（不能，是单例机制演示，统计靠 Table 4/10）；“refinement 总能涨点吗？”（不能，11/21 后端掉点，后端提不出对的框就白走 pass） | MD 3.3–3.4；SVG fig4；slide 6/7/8；notes |
| 提前停止与调用预算（C4/C6） | 每个 pass 最多 2 次调用（提案 + 重描），效果门控丢掉“改也改不动”的框并跳过重描；连续 3 个 pass 对称差低于框并集的 0.5% 就停，最多 T=8 pass | [论文原文] 上限 $2T+2=18$ 次；报告配置 mean 13.4（median 14）、159 s/图；[讲者推断] 分母用框并集而不是全图，让阈值与小物体/大物体无关 | **toy｜预算账本**：T=8 → 最多 $2\times8+2=18$ 次调用；ReasonSeg val 200 项平均 13.4 次、中位 14 次，说明大量项在 8 pass 前停；$T=12$ 研究里 79% 在 cap 前停、median 6 pass、18.5% 到 cap，平均 14.7 次（相对无早停的 26 次几乎腰斩）；Stage 3 占 76–94% wall-clock（Gemini 3.7 Flash 89%） | 边界：loop 无收敛保证；把 T 从 8 抬到 12 只让 gIoU 变 <0.1（Fig. 6）；到 cap 的项质量更差（stage-2 60.0 vs 65.7）；成本 $15.6/1k 图 vs SAM 3 $4.3/1k 图 | “为什么早停阈值要除以框并集？”（可改动区域只在框并集内，除以全图会让大小物体阈值失衡）；“最多 18 次调用为什么平均只有 13.4 次？”（效果门控 + 早停把大多数 loop 提前结束）；“T 越大越好吗？”（8→12 的增益 <0.1） | MD 3.4、8 分钟收敛；SVG fig4 与 `assets/src-fig15-convergence.png`；slide 9；notes |
| 后端研究（C5） | 流水线、提示词、阈值完全固定，只换回答三次调用的 MLLM，在 200 个 ReasonSeg val 项上看 stage-2 与 final gIoU | [论文原文] 21 个后端来自 6 家开发者，stage-2 gIoU 13.4–74.2；GPT-6 Astra 74.2/72.9 超过 SAM 3 Agent 72.4；[外部补充] 无 | **toy｜同一条流水线换大脑**：Gemini 3.1 Flash-Lite 51.3 → 44.5（refinement −6.8）；Gemini 3.5 Flash 62.9 → 66.2（+3.3）；Gemini 3.7 Flash 65.7 → 69.4（+3.7）；GPT-6 Astra 74.2 → 72.9（−1.2）；GPT-5.4 35.4 → 27.1（−8.3）。同一产品线从 Gemini 3 Flash 58.6 → 3.5 Flash 66.2 → 3.7 Flash 69.4 → 3.8 Flash 66.7 | 边界：只有 200 个 ReasonSeg val 项、研究配置为 $T=12$ topology on；能力轴斜率均不显著（reasoning r=0.43 p=0.09 最高）；价格与质量 $\rho=0.25$；Claude Opus 5 49.0/46.6 说明通用榜强≠分割强 | “换更强的 MLLM 要重训吗？”（不用，流水线完全固定）；“refinement 对所有后端都涨点吗？”（不，11/21 掉点）；“榜高分就代表分割好吗？”（不，能力轴不显著） | MD 10 分钟后端研究；SVG fig2 与 `assets/src-fig5-backend-bars.png`；slide 11；notes |
| 定位 vs 边界（C4/C6） | 用同一批预测 mask 的包围盒与掩码分别算 COCO 式 AP（LVIS 48 张、COCO 62 张有可计掩码的图） | [论文原文] box AP 曲线贴合、mask AP 曲线随 IoU 阈值升高而分叉；refinement 在 0.65–0.85 带提升最大；[讲者推断] 模型“找得到”但边界精度有限，refinement 买的正是边界 | **toy｜两条曲线的分叉**：COCO 子集 IoU 0.50 时 box AP 87.4 vs 79.5、mask AP 80.0 vs 81.3；到 IoU 0.90 时 LLMSeg 只剩 16.4，SAM 3 42.5（LVIS）/ 24.3（COCO）；refinement 的 mask AP 增益在 0.85 前为 +10.4（LVIS）与 +12.5（COCO），0.95 处降至 +2.4/+1.5 | 边界：n 只有 48 与 62 张图，属于 AP-eligible 子集，不能与全量 AP 比较；COCO box AP 上 LLMSeg 反而高于 SAM 3（87.4 vs 79.5）；mask AP 总体仍落后 SAM 3* | “LLMSeg 的分割差在哪？”（主要是边界/细结构，定位并不差）；“为什么 AP 只在几十张图上算？”（只有这些图有可计的 SAM 3 掩码，口径有限） | MD 8 分钟边界、11 分钟局限；SVG fig2、`assets/src-fig24-boundary-ap.png`；slide 10；notes |

**丢三落四自检**：5 个核心机制（盒内 B-spline、focus box+soft lock、早停与预算、后端研究、定位 vs 边界）均配“人话动作 / 因果链 / 可算 toy / 反事实或边界 / 检查题”，toy 数字在 MD、SVG、PPT 备注中保持一致。

## 分层 Deck 计划

**核心收获**（现场只要求带走 3 件事）：
1. 冻结的 MLLM 不会画 mask，但会写几何：把输出限制成“框内周期 B-spline 控制点 + 度数”，再用确定性代码 clamp→采样→填充，就得到文本提示分割器（C1/C2）。
2. 初始描边不够好，靠 signed focus box 的局部精修：先负后正、soft lock 防抖、按框并集 0.5% 的对称差连续 3 pass 早停；这是最强组件（去掉 −5.4 / −12.7 cIoU），也是主要成本（76–94% 时间）（C4/C6）。
3. 质量上限由后端决定且不用重训，但成本高、边界 AP 弱、11/21 后端 refined 掉点、Cityscapes 等稠密任务仍明显落后（C5/C6）。

**主线**（15分钟，13页，对应 slide 1–13）：
- slide 1 封面：标题、论文信息、一句核心洞察“冻结 MLLM 写几何，确定性代码画 mask”。
- slide 2 Hook：三阶段总览（重绘 `fig1-overview`），问题一句话：“没有 mask head，怎么切出任意文本指定的物体？”
- slide 3 核心洞察与主结果预告：ReasonSeg val 71.5 vs SAM 3 9.9 / SAM 3 Agent 62.0；RefCOCO testB 76.0；最多 18 次调用、均值 13.4 次、159 秒。
- slide 4 Stage 1–2 机制：提示词→框+形态→盒内 B-spline（Eq. 1–2），“一个点写错只坏 4 段弧、框外永不着色”。
- slide 5 几何细节：d=1 vs d=3、控制点数、clamp 与采样 toy（重绘 `fig3-bspline-geometry`）。
- slide 6 Stage 3 机制：signed focus boxes + soft lock（Eq. 3–4）+ 早停 toy（重绘 `fig4-refine-softlock`）。
- slide 7 消融证据：Table 4 的 calls–cIoU 账本与 Fig. 22 的 B-spline vs 多边形（重绘 `fig2-evidence`）。
- slide 8 主结果 Table 1：ReasonSeg/RefCOCO/+/g 的 w/o refine、full、SAM 3、SAM 3 Agent 对照表。
- slide 9 案例：the spare wheel（原始 Fig. 7），84.1→91.9，pass 3 的 1 px vs 7,791 px。
- slide 10 收敛与早停：原始 Fig. 15（79% 早停、median 6 pass、18.5% 到 cap）。
- slide 11 任务版图与边界：Table 2/3 概要 + 原始 Fig. 24（定位好、边界弱）。
- slide 12 后端研究与成本：原始 Fig. 5 + Table 9/12 要点（质量随大脑、refinement 11/21 掉点、$15.6 vs $4.3/1k）。
- slide 13 局限、失败模式与收束：原始 Fig. 26 + 3 句话 + 3 个讨论题。

**追问备份**（对应 slide 14–15，放在主线之后，不挤占 15 分钟）：
- slide 14：原论文 Fig. 2 流水线原图 + Fig. 4 六列定性对比原图，追问 pipeline 细节、多实例/难负例/失败首描时展示。
- slide 15：原论文 Fig. 1 teaser 原图，追问“和 SAM 3 / SAM 3 Agent 的差别”时展示。

**课后附录**（对应 slide 16，自读）：
- slide 16：提示词 Section F 的三段结构、报告配置 vs study 配置常量表、复现清单与代码/许可（MIT, https://github.com/ajhamdi/llmseg-code）。

**完整性与省略说明**：Table 1/2/3/4/9/10/11/12 关键行在 MD 完整保留；PPT 主线只放代表行与真实比例图，全表与口径差异（200 项子集 vs 500 项子集、报告配置 vs study 配置）在 MD 与 slide 16 交代；Fig. 3、8–14、16–21、23、25 与 Tables 5–7 在原文清点中登记并说明省略理由。

## 结论总览

| 角色 | 结论 | 关键问题 | 已落实修改 |
| --- | --- | --- | --- |
| 基础较差的学弟 | 通过（需读前锚点） | 冻结 MLLM、B-spline、focus box、承诺场、cIoU/AP 等术语门槛高；表 1 与表 4 口径不同易混 | 增加“读前 30 秒”三句话与五个概念的 2–4 句人话类比；每模块先讲“为什么需要”再讲公式；两个 toy callout 把 4 段弧与承诺账本算成具体数字；表 1/4 前写读法口径 |
| 导师 | 通过（补足创新点分层与边界） | 容易把贡献说成“又一个用 GPT 打点的分割”；需区分表示层/控制层/系统层贡献，以及为何不是效率工作 | 新增导师视角：创新三层（输出空间与几何约束、signed 控制与阻尼、无训练系统与实证）；给出 3 个可追问的后续方向与 3 个口径风险 |
| UI 设计师 | 通过（图/PPT 已重构） | 英文标签长度难控；Table 1 10 列在 16:9 上会挤；需要每页 action title 与节奏 | 4 张 SVG 全部实测截图修正溢出；PPT 表 1 只留 5 个代表列；每页标题写成结论句；媒体 12 个（4 张重绘图 + 8 张原文图） |
| 原作者 | 通过（边界已标注） | 防“全面 SOTA”“B-spline 平均大胜”“refinement 总涨点”“AP 可比全量”误读 | 按原文保守表述核对全部数字：71.5 只称“非微调方法中最好”；B-spline 73.1 vs 74.7 写明在波动内；11/21 后端掉点；AP 仅 48/62 张图子集；报告配置与 study 配置分开写 |
| 备课老师 | 通过（补 toy/反事实/检查题/前因后果） | 初版缺显式 toy、原文清点与五节规划；正文与附录口径不同；RefCOCO 主表数值容易与 SAM 3 Agent 行串行 | 新增五处 toy callout、五个机制的费曼蓝图与检查题；新增原文全量清点/论证图/类型路由/分层 Deck 计划；Table 1 数值用 250 dpi 裁剪逐行核对，修正了初稿把 SAM 3 Agent 行误读为 LLMSeg 的错误 |

## 1. 基础较差的学弟视角：是否清晰直观

**做得好的地方**
- 开场用“让一个只会看图说话的模型，用文字报出 8 个坐标点，我们替你画出来”把三阶段说成一条手工作坊流水线：提框 → 描线 → 修边。
- 三个类比有效：周期 B-spline 像“一串用 4 根桩子控制的弹性绳”（拔一根桩只动相邻 4 段）；clamp 像“画纸边界”（线可以想出界，颜色出不了框）；soft lock 像“记账本”（同一像素被反对两次才会翻面）。
- 两个 toy 都给了可算数字：8 个控制点 d=3 只影响 4 段；420×530 的框采 1900 个点；框并集 40,000 px 时阈值 200 px；承诺 s=+2 被反对一次变 +1 不翻面。

**发现并修正的问题**
1. 初稿直接写 Eq. (1) 的周期求和，学弟不知道“周期”和“$d+1$ 支撑”在讲什么。→ 在公式前先用弹性绳讲“一圈 n 段、每段只由相邻 4 个控制点决定”，公式后紧接 toy 算 8 段里的 4 段。
2. 初稿把“w/o detection 初始 cIoU 68.3 vs 60.3”说成最终指标，读者以为去掉检测只掉 8 分。→ 明确标注这是“初始描边（stage-2）cIoU”，最终配置的差异见 Table 4 的 w/o detection 行（72.1 vs 74.7）。
3. Table 1 的 LLMSeg 行与 SAM 3 Agent* 行在小字号下容易串行，初稿一度把 SAM 3 Agent*（Gemini-3.7-Flash）的 76.1/78.9/72.8 写成 LLMSeg w/o refine。→ 250 dpi 裁剪核对后改正为 w/o refine 65.5/65.7/72.9、full 71.2/73.8/76.0，并在 MD 表下写“读法：同一列从上到下 w/o refine → full → SAM 3* → SAM 3 Agent*”。
4. “为什么停在 8 pass 而不是 12 pass”容易困惑。→ 用 Fig. 6 的 toy 讲清：4 pass 拿到 2.7/3.2 gIoU，8→12 变化 <0.1，所以正文用 8，附录研究用 12 看后端与消融。
5. `m=min{2000,max{64,round(2(w+h))}}` 的“为什么是周长”未解释。→ 加一句“大约每个框周长像素一个采样点，小物体和大物体的边界分辨率一致”。

**尚未解决的提醒**：periodic B-spline 的基函数细节、even-odd fill 规则与 COCO AP 的逐阈值定义仍偏专业，讲授时按 slide 5/11 口头补充；Section F 的提示词只给结构摘要，不逐字念。

## 2. 导师视角：理解深度、真实创新点、价值与后续工作

**对文献的理解**
- 问题定义清楚：MLLM 已经能“指”（框、点），但分割要求闭合边界；现有路线要么训练 mask head/适配器，要么在外部接 SAM 3 当工具（SAM 3 Agent）。作者的判断是：把输出空间从“像素/掩码 token”换成“可确定性栅格化的几何文本”，冻结 MLLM 就能直接当分割器。
- 证据链完整：Sec. 3（三阶段与式 1–4）→ Sec. 4.1 配置与停止准则 → Table 1/2/3 主结果 → Table 4/10/11 消融 → Sec. 5 后端研究、收敛、定位/边界 → Sec. E 成本与失败模式；附录给了逐字提示词，可复现性强。

**真实创新点分层（避免把 SOTA 当创新）**
1. **表示层（最强）**：把 mask 写成“检测框内 + 周期 B-spline + 可选孔洞环 + 度数自选”，并证明只靠确定性 clamp/采样/填充就能把冻结 MLLM 的自由文本几何变成合法 mask；单次批量调用与逐实例裁图（+49% calls 换 +2.3 cIoU）给出了设计取舍的实证。
2. **控制层（中等）**：signed focus box 的“先负后正 + effect gate + soft lock（式 4）+ 早停（框并集 0.5% × 连续 3 pass）”，解决了迭代修正的振荡与成本两个矛盾；spare wheel 的 1 px vs 7,791 px 是很干净的机制演示，但仍是单例。
3. **系统与实证层（强）**：21 个后端 × 3 个产品线的质量迁移研究、与 SAM 3 Agent 的同后端对照、成本核算、边界 AP 诊断，说明“质量=后端质量，成本=stage 3”，并诚实报告 refinement 在 11/21 后端掉点。
4. **不是贡献的部分**：没有新训练数据/新损失；没有超过微调专家（表格上半区仍在 73–85 cIoU）；Cityscapes 等稠密任务明显落后。

**价值与边界**
- 可迁移价值：任何“能输出结构化坐标”的冻结模型都可以复用同一套确定性栅格化 + 有符号组合 + 阻尼场；soft lock 的“承诺值”思路可迁移到任何迭代编辑 mask 的 agent loop（如 point-prompt 修图）。
- 边界：单例机制演示多、平均收益有限（B-spline 平均差异在波动内）；评测口径复杂（500 项 RefCOCO 子集、200 项消融子集、AP-eligible 48/62 张图）；成本比 SAM 3 高 3.6 倍（$15.6 vs $4.3/1k 图），比 SAM 3 Agent 高约 1.9 倍且慢 14 倍（153 s vs 11 s）。

**后续工作（讲者可抛给组里的 3 个延伸）**
1. 把 refinement 的 loop 换成“后端自评 + 置信度”驱动的自适应预算，能否让 11/21 掉点后端不亏、并压掉 76–94% 的 stage-3 时间？
2. 当前只有 $I\oplus M$ 的 2D overlay；加入边界带放大 crop 或 SAM 3 做“只见证人”的 verifier，能否补上细结构与边界 AP 的短板？
3. 报告配置中 topology 关掉、显式孔洞无显著增益；若把孔洞环改成“带符号的洞区域提案”并与 soft lock 共用承诺场，能否在 7.1% 的有孔目标上拿到真实收益？

## 3. UI 设计师视角：presentation 效果

**做得好的地方**
- 4 张重绘 SVG 全部用真实几何或真实比例数据说话：fig1 是三阶段+真实小框；fig2 是 Table 1 代表值条形图 + Table 4 的 calls–cIoU 散点 + 21 后端分布；fig3 是真实计算的周期三次 B-spline 挪点前后对比与基函数隆起；fig4 是承诺账本、IoU 轨迹与 1 px vs 7,791 px 柱。没有任何“圆角框里写句子”的伪可视化。
- 配色统一：背景 `#f8fafc`、正文 `#0f172a`、次要 `#475569`、主蓝 `#2563eb`、青 `#0d9488`、橙 `#ea580c`、紫 `#7c3aed`；中文 Microsoft YaHei，英文 Segoe UI。

**发现并修正的问题**
1. 初版 fig1 试图放四列文字说明，超过 1280 宽导致右列溢出。→ 砍到三阶段 + 底部一条数字带，箭头与数字成为视觉主体。
2. fig3 最初把挪点后的曲线整条都画成橙色，学生误以为“整条曲线都变了”。→ 只把受影响的 4 段画橙、其余 4 段保持蓝色，并标“4/8 segments”；截图确认图例不压线。
3. fig2 三个面板字号 10 在 2× 截图下仍清楚，但 Table 1 的 10 个 split 全画会挤成一团。→ 只取 5 个代表 split（ReasonSeg val/test、RefCOCO val、RefCOCO+ val、RefCOCOg val），并在 MD 文本里给全 10 列。
4. fig4 的承诺账本初版画成 2×2 表格，右侧 IoU 曲线没有空间放。→ 改为三栏：左“焦点框几何”、中“像素承诺账本”、右“IoU 轨迹 + 1 px vs 7,791 px 柱”，底部放停止准则数字条。
5. PPT 表 1 在 16:9 上 10 列会换行错位。→ 压缩成“方法 + 5 个代表 split + 平均说明”的 6 列表，其余列留在 MD；表头 12 pt、正文 10 pt，行高统一。
6. 原文图 7 非常竖长（1340×1648），在 720 高的页面上与文字并排难。→ slide 8 采用“左图 620 高 + 右侧 3 条数字注记”的版式，裁切时去掉原图下方 caption。

**尚未解决的提醒**：原文 Fig. 7 顶部的列标签（Input / Stage 1: box / …）字号在原 PDF 中很小，缩到 620 高后约 8–9 pt，现场需靠右侧注记口头解释；如果投屏分辨率低，建议改用 slide 8 右栏的数字要点。

## 4. 原作者视角：原义与事实边界

**核对过的原义**
- “Training-free”指没有任何参数更新、没有分割头、没有工具调用，只通过固定文本提示访问冻结 MLLM；确定性代码负责调度与栅格化（Sec. 3 开头）。
- “Box-confined”指采样边界逐坐标 clamp 到检测框后才填充（Eq. 2），因此控制点不会画出框外；但重叠实例框仍可产生重叠 mask，作者明确说“detection quality upper-bounds segmentation quality”。
- “Refinement”不是重画物体，而是每次最多 2 次调用：先对 focus boxes（每实例每 pass 最多 6 个，σ∈{+1,−1}）提案，再在同一 overlay 上批量重描三次 B-spline；组合顺序是先负后正，再用 cleanup 与 effect gate。
- 停止准则的分母是框并集 $|\cup_k b_k|$ 而非全图，$\varepsilon=0.005$，连续 $s=3$ 个 pass 满足即停；报告配置 $T=8$、$N_{\max}=200$、topology 三阶段全关；study 配置 $T=12$、topology 开（Sec. 4.1、C.2）。
- 数据集口径：Table 1 的 RefCOCO/+/g 是 500 项随机子集、ReasonSeg 用完整 split；Table 4/10/11 是每 split 200 项；Table 8 SA-Co/Gold 2,500 项；LVIS/COCO 的 AP 只在 AP-eligible 子集（48 与 62 张图）上计算，作者在 Table 8 注里提醒不能与全量比较。

**防过度解读的提醒（写进 MD/PPT 的保守表述）**
1. 不写“LLMSeg 超过 SAM 3”：只在 cgF1 与 ReasonSeg 等指标上超过文本提示 SAM 3；mask AP 仍低于 SAM 3*（LVIS 47.2 vs 62.2、COCO 50.5 vs 59.2）；Cityscapes mIoU 53.3 落后 10.4 点。
2. 不写“refinement 稳定涨点”：11/21 后端掉点，GPT-5.4 35.4→27.1、Gemini 3.1 Flash-Lite 51.3→44.5；作者说 refinement 增益是 Gemini-3.7-Flash 的，并且每个后端的预算都应重查。
3. 不写“B-spline 显著优于折线”：73.1 vs 74.7 的差异在 ±3.16 vs ±1.62 的运行波动内，作者只用“degrades performance on some instances”与最大四分位差异支持它。
4. 不写“topology 提升精度”：396 项配对差 −0.3、19 个有孔项 +0.1，作者明确说不把它当作精度来源。
5. 不写“多后端全面 SOTA”：SAM 3 Agent 在 RefCOCO/+/g 多数 split 仍更高（如 RefCOCO val 73.2 vs 71.2、RefCOCOg val 76.5 vs 70.9）；GPT-6 Astra 的 74.2/72.9 是 study 配置。

## 5. 备课老师视角：前因后果、费曼式原理与实验设计

**前因后果（为什么会走到这篇论文）**
- 前因：MLLM 定位很强（能说“在哪”），但分割要闭合 mask；训练路线（LISA/PSALM/…）需要标注与训练，工具路线（SAM 3 Agent）需要另一个分割模型和 agent 多轮调用。问题是：能不能只让一个冻结 MLLM 把边界写成一种“代码一定能正确栅格化”的文本几何？
- 机制：B-spline 的局部支撑（每点只影响 d+1 段）+ 框内 clamp 让自由文本几何变成安全几何；focus box 把“整图重画”降维成“局部重描”，soft lock 用承诺值阻尼迭代振荡，早停把无收敛保证的 loop 变成有限预算。
- 结果：在推理/指代上靠后端质量拿到与 SAM 3 Agent 同档的成绩；但边界 AP、稠密语义、成本与后端敏感性是清晰的代价。
- 后果：把“分割”从训练一个分割器，改写为“约束一个会写坐标的通用模型 + 一套确定性几何与迭代控制”；后续可把 loop 控制与边界验证做得更省更稳。

**发现并修正的问题**
1. 初版讲稿把 Eq. (4) 当纯公式念，没讲“为什么需要承诺场”。→ 改成“若每 pass 直接覆盖，pass 1 删掉的边界会被 pass 3 加回来”的反事实先讲，再用 spare wheel 的 1 px vs 7,791 px 见证，最后才写四种转移（自由/同意/侵蚀/翻转）。
2. 实验设计容易被读成“堆数字”。→ 按“每一分是谁买的”重排：Table 4 的 six rows 对应六个设计决定（refinement、detection、topology、degree、batching、conditioning），每个决定配一行“代价 calls”与一句“买到了什么”；Table 10/11 只做脚注支撑。
3. 收敛实验的口径要问清：Fig. 15/16 是 $T=12$ 研究配置，主结果是 $T=8$。→ 在 MD 与 slide 9 都标注“研究配置 $T=12$，与正文不可混比”，并给出 Fig. 6 的 $T=8$ 饱和曲线作为正文预算依据。
4. 成本数字有两个墙钟（159 s 报告配置 vs 177 s Table 10 的 $T=12$ 参考行）。→ 在表注中分列，讲成本时统一用 Table 12 的 153 s 中位时延与 159 s 平均值并注明“前者中位、后者 TB/T=8 报告配置”。
5. 失败模式只放 Fig. 26 太“致郁”。→ 在收束页给三句对照：谁适合用（稀有域、推理查询、低标注预算）、谁不适合（稠密语义、严格边界/细结构、超低时延）、下一步该改什么。

**检查题（课堂 teach-back 备选，按 slide 使用）**
1. （slide 4）“把控制点写出框外会怎样？”——被 clamp 到框边界，框外不受影响；但检测框错则整体错。
2. （slide 5）“8 个控制点的三次周期 B-spline，为什么只坏 4 段？”——每个基函数只支撑 $d+1=4$ 个节点段。
3. （slide 6）“soft lock 里 s 从 +2 被反对一次会翻转吗？”——不会，$v=2-1=1>0$，只侵蚀到 +1。
4. （slide 9）“为什么正文用 T=8 而附录研究用 T=12？”——4 pass 已拿 2.7/3.2 gIoU，8→12 变化 <0.1；附录为观察后端与消融更充分。
5. （slide 11）“换更强的 MLLM 需要重训吗？换谁都会更好吗？”——不用重训；但 11/21 后端 refinement 掉点，能力轴也不能可靠预测。
6. （slide 13）“LLMSeg 的 mask AP 比 SAM 3 高吗？”——不，LVIS 47.2 vs 62.2、COCO 50.5 vs 59.2；赢在 cgF1 与零样本检测，弱在边界与稠密语义。

## 交付校验清单

- [x] 中英 Markdown 公式全部 LaTeX（$...$ 与块级），无围栏代码块，无伪公式
- [x] 4 组双语 SVG（`fig1-overview`、`fig2-evidence`、`fig3-bspline-geometry`、`fig4-refine-softlock`），无 `data-math`，英文图无 CJK，全部嵌入中英 MD
- [x] 8 张原文图（`src-fig1/2/4/5/7/15/24/26`）宽均 ≥1280 px、字节均 ≥25 KB，全部嵌入中英 MD
- [x] 表格列数一致、本地链接存在、英文 md 无 CJK、中英小数多重集一致（`validate-sharing.mjs`）
- [x] 4 张 SVG 逐张用 headless Edge 2× 截图目视检查（无溢出/遮挡/标签截断），原文图逐张 Read 检查并重裁
- [x] 16 页原生 1280×720 PPTX（13 页主线 + 2 页追问备份 + 1 页课后附录，slide 编号与“分层 Deck 计划”一致）已生成并保存；每页含行动标题、kicker、来源页脚与页码；嵌入 12 个媒体（4 张英文重绘 2× PNG，2560×1440 + 8 张原文图）；机制页（slide 4）除流程图与 Eq.(1)(2) 外含原生阶段调用表，主结果页（slide 8）与后端页（slide 12）与附录页（slide 16）含原生表格；16 页备注均含 Board order / Check question / Teach-back（359–512 字符/页）；`check_deck` 与 `save_document` 均返回 `delivery.status=complete`、`issueCount=0`；整页视觉预览未做（本机无安全的 headless Office 渲染器），已检查 4 张英文 SVG 截图与 8 张原文图裁切，保留并披露 `[VISUAL]` 警告

## 校验与复现记录

- 命令：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/LLMSeg"`
- 结果：实际最终运行 **0 failure / 1 warning**（退出码 0）。
  - 通过：中英 MD 链接/表格/显式算术、7 条可追溯 Claim、论文类型路由 `新机制/新模块`、8 张原文图尺寸、8 原文图 + 4 组双语 SVG、双语小数多重集一致、PPTX 12 个媒体、16 slides / 16 notes pages / 16 teaching-guided notes。
  - 警告 `[VISUAL]`：未做整页视觉预览（full-slide visual preview not performed）；`check_deck` 的确定性结构审计、SVG 2× 截图检查与原文图裁切检查不能替代整页渲染检查，按 skill 规则保留并披露。
- PPTX 保存：最终草稿 `check_deck`（revision 42，`validation: deterministic-layout-and-table-text; visual-review-not-performed`）与 `save_document`（revision 42，`saved: true`，`validation: saved-file-reopened; visual-review-not-performed`）使用同一 16 页 requirements（`slideCount: 16`，每页 `required: [{type: "notes"}]`），均返回 `delivery.status=complete`、`issueCount=0`、`issues=[]`。
- 版式审计如实记录：最终 `auditSummary.status=needs_review` 仅由 19 条可读性建议（16 页中的小字号正文/表格单元格，如 10.5–11pt 卡片正文与三张表内 9.5pt 单元格）构成，`affectedPageCount=16`、`messageCount=19`；无文本溢出、遮挡或越界项。未做整页视觉渲染，故不对渲染后的像素级观感作任何额外声明。
- 本地 PDF 缺口：无——论文正文、附录 A–F、提示词全文均在本地 50 页 PDF 内；仍不可核对的是竞品/后台服务价格随时间的变化（Table 12 为论文自报估算）。

**最终运行输出**（实际运行 stdout 摘要）：

- `OK: LLMSeg-en.md: no CJK`
- `OK: LLMSeg-en.md / LLMSeg-zh.md / REVIEW.md: links, tables, and explicit derived arithmetic checked`
- `OK: REVIEW.md: 论证图 has 7 traceable claim(s)`；`OK: REVIEW.md: paper route = 新机制/新模块`
- `OK: assets/src-fig{1-teaser,15-convergence,2-pipeline,24-boundary-ap,26-failure-modes,4-qualitative,5-backend-bars,7-spare-wheel}.png: source figure ...`
- `OK: assets: 8 source figure(s), 4 bilingual SVG set(s)`；`OK: bilingual decimal multisets match`
- `OK: PPTX present: LLMSeg-sharing.pptx`；`OK: LLMSeg-sharing.pptx: 12 embedded media file(s)`
- `OK: LLMSeg-sharing.pptx: 16 slides, 16 notes pages, 16 teaching-guided notes`
- `WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection`
- `Summary: 0 failure(s), 1 warning(s)`

## 2026-12-18 原生公式（OMML）注入轮次

### 触发与范围

- 触发：`LLMSeg-sharing.pptx` 注入前 `deck-guard` 报 **0 个原生公式**、7 个伪公式 run（`_`/`^` 记号与 `=` 关系式全部以普通文本 run 呈现）。按 `references/pptx-native-math.md` 把**文本层已经写出的**记号改写为 PowerPoint 原生 OMML（`<a14:m><m:oMath>` 内联在原有 `<a:p>` 中，整形 `<p:sp>` 包进 `mc:AlternateContent`，`mc:Fallback` 保留可读文本）。
- 全程只在 OOXML 层操作：`math-inject.mjs` + `pptx-zip.mjs`，未使用任何 office MCP 写/保存接口（`apply_ops`/`put_page`/`execute_slide_script`/`begin_deck`/`save_document`/`put_image` 均未调用）。原因：该阅读器只看得见 `mc:Fallback`，一次 MCP 保存会静默删掉全部 56 个原生公式（`deck-guard` 的 HARD BLOCK 即此）。
- 映射文件：`math-map.mjs`（本主题目录内，只用 `M` 构造器，未手写任何 OMML）。

### 文件号 ↔ 放映页码映射

`--scan`/`--verify` 打印的是包内文件名 `ppt/slides/slideN.xml` 的 N，与本 deck 的放映页码不一致（文件序列缺 slide2、slide5、slide12）。按 `ppt/presentation.xml` 的 `<p:sldIdLst>` 映射：

| 页码 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 文件 | slide1 | slide3 | slide4 | slide6 | slide7 | slide8 | slide9 | slide10 | slide11 | slide13 | slide14 | slide15 | slide16 | slide17 | slide18 | slide19 |
| 原生公式 | 2 | 2 | 2 | 17 | 8 | 4 | 2 | 0 | 1 | 8 | 0 | 4 | 1 | 1 | 0 | 4 |

合计 **56 个原生公式，分布在 13 张幻灯片**；页 8（slide10）、页 11（slide14）、页 15（slide18）为原文图备份页，文本层无公式，保持 0。

### 逐页公式清单（含 MD 交叉核对行号）

每条都在 `math-map.mjs` 的 job 注释里标了 `LLMSeg-en.md` / `LLMSeg-zh.md` 行号；deck 与 MD 记号不一致时**以 deck 为准**（不补全、不纠错）。

- 页 1（slide1，2）：`2T + 2`、`T = 8` — en.md:127,188 / zh.md:127,188。
- 页 2（slide3，2）：`N <= 200` — en.md:119（MD 写 $N_{\max}=200$，deck 无上标、用 ASCII `<=`，照 deck）；`d + 1 = 4` — en.md:71。
- 页 3（slide4，2）：`T = 8`（报告配置）、`T = 12`（研究配置）— en.md:99。
- 页 4（slide6，17）：`d + 1 = 4`（en.md:71,153）；`N <= 200`（en.md:119,142）；`d = 3`、`d = 1`（en.md:72,161）；Eq. (1) 三处 `C_{P,d}(u) = Σ_{i=1..n} B_{i,d}(u) · p_i`、`p_{i+n} = p_i`、`d + 1`（en.md:150）；Eq. (2) 四处 `R_{b,d}(P) = Fill(clip_b(C_{P,d}(u_r)_{r=1..m}))`、`u_r = ((r − 1)/(m − 1)) · n`、`clip_b`、`d = 1`（en.md:151）；`d = 3`（en.md:155）；`d + 1 = 4`、`p0`（en.md:153,155,159）；`m = min(2000, max(64, round(2(420 + 530)))) = 1900`（en.md:155）；`x = 600`、`x = 540`（**仅 deck**，两份 MD 写的是 $x=500$，无 600/540 → 见“明确披露”）。
  - Eq. (1) 的求和号在 deck 里只有一个下标 `i=1..n`、没有上限，故用 `M.nary("Σ", sub, null, e)` 让上限槽保持 PowerPoint 自己写省略槽时的 `<m:sup><m:e/></m:sup>`，未替论文补 `^{n}`。
  - 求和字形取 deck 实际码位 U+03A3（Greek capital sigma），不是 U+2211；点号 U+00B7、减号 U+2212、约等 U+2248、圈加 U+2295、rho U+03C1 同样按 deck 原码位写，否则 Choice/Fallback 漂移审计会报“吃掉字符”。
- 页 5（slide7，8）：`n = 8`、`d = 3`（en.md:159）；`d + 1 = 4`（en.md:71,153）；`p0`（en.md:159，MD 为 $p_0$）；`x ≈ 511`（en.md:155）；`d = 3`、`d = 1`、`d = 1`（en.md:72,161,163）。
- 页 6（slide8，4）：`sigma = +1`（en.md:83,169；deck 拼写为单词 sigma，MD 为 $\sigma$，按 deck 保留为 upright 词 run）；`s = +2`、`v = |2| − 1 = 1 > 0`、`v = 0`（en.md:176；deck 只写第一步 ledger，MD 的 $v=|1|-1=0$ 未出现在页面上，因此未注入）。
- 页 7（slide9，2）：`T = 12` ×2（en.md:99,209）。
- 页 9（slide11，1）：`d = 3`（en.md:248）。
- 页 10（slide13，8）：`T = 12`、`T = 8`（en.md:99,250）；`T = 12`；`T = 12`、`T = 8`（en.md:189,254）；`T = 8`（en.md:188）；`T = 8`、`T = 12`（en.md:186–189）。
- 页 12（slide15，4）：`T = 12`（en.md:99,264）；`r = 0.43`、`p = 0.09`、`ρ = 0.25`（en.md:287）。
- 页 13（slide16，1）：`I ⊕ M`（en.md:346）。
- 页 14（slide17，1）：`I ⊕ M^(t−1)`（en.md:136；deck 用脱字符写指数，上标组照 deck 写 `(t-1)`）。
- 页 16（slide19，4）：`T = 8`（en.md:99）；`d = 1`、`d = 3`（en.md:328）；`T = 8`（en.md:329）。

### 刻意保留为文本的 run 及理由

`kept.mjs`（临时脚本）对注入前后各 `<a:t>` 做过全量清点：注入前含 `_`/`^` 伪记号的**正文形状 run 共 3 条**（slide6 两条、slide17 一条），注入后为 **0 条**；其余保留项按类别如下。

1. **未做（表格内）**——`math-inject.mjs` 不注入 `<a:tbl>` 单元格，4 条：
   - 页 4 slide6：`Boxes, confidence, morphology; N <= 200`、`Control points + one degree d (d = 3 or 1)`、`<=2 per pass`；
   - 页 16 slide19：`0.005 x |box union|, 3 consecutive passes`。
   （页 12 slide15 表格里的 `2.4 (+1.4 tool)` 属数值成本，不在伪公式判定内，同样留在表格中。）
2. **引用与页码**：`Eq. (1)`、`Eq. (2)`、`Source Fig. 15 (p. 34)`、`Table 4`、`Fig. 5 (p. 8)`、`Section F (pp. 48–5)` 等——`classify` 的 `eqcite`/`refcite` 规则本就排除，且它们是导航信息不是数学。
3. **尺寸/算术模板与单位**：`Box 420 x 530`、`200 x 200 = 40,000 px`、`0.005 x 40,000 = 200 px`、`71.5 − 64.6 = 6.9`、`159 s`、`76–94%`、`4B/27B`、`1024 × 1024` 类版式模板。
4. **纯数值序列与增量**：`68.3 → 60.3`、`84.1 → 91.3 → 91.7 → 91.9`、`8 → 12`、`16–64`、`4–12`、`±3.16`、`±1.62`。
5. **指标阈值标签**：`IoU >= 0.9`、`IoU >= 0.5`（IoU 是指标名，MD 也写在数学模式外）；`AP0 / AP50` 标签同理。
6. **正文里的裸字母与量名**：`one degree d`、`clamp to box b`、`8 control points`——散文中的单字母不构成等式。
7. **英文词夹在数学符号内，补齐即等于发明记号**：`u in [0, n]`（deck 用单词 in 表示 ∈）、`0.005 × |union of focus boxes|`、`0.005 × |box union|`（MD 186 行是 $\varepsilon|\bigcup_k b_k|$，deck 缺 ε 与 ∪，转写要么吃掉英文词、要么补出页面上没有的记号）。
8. **散文式定义句**：页 6 slide8 卡片标题 `A pass = 2 calls`（deck-guard 仍计为 1 个伪公式 run；左侧是英文短语，转数学体会把 A/pass/calls 变成斜体变量）；`SAM 3* = SAM 3 with a text prompt`；基函数值 `1/6, 2/3, 1/6`（MD 亦为正文）。
9. **明确披露（deck-only 公式）**：页 4 slide6 的 `x = 600` / `x = 540` 只存在于 deck 文本层，两份 MD 都没有 600/540（MD 写 $x=500$）。按“只转换文本层已有记号”的规则仍予注入，但不声称与 MD 行号对应。

### 执行顺序与命令尾部实际输出

1) 候选清点：`node .qoder/skills/paper-sharing-prep/scripts/math-inject.mjs --deck "…/LLMSeg-sharing.pptx" --scan --all`（仅作筛子，最终清单以全量 `<a:t>` dump + MD 公式清单交叉核对得出，见“工具摩擦”）。

2) 干跑（从注入前原件 `LLMSeg-sharing_bak_1.pptx` 出发）：

```
OK slide19 eqs=1 "Constants: T = 8"
OK slide19 eqs=2 "color list, d = 1 vs d = 3 r"
OK slide19 eqs=1 "same code, different pass bu"
xml well-formed: all 77 parts
equations per slide: slide1=2 slide3=2 slide4=2 slide6=17 slide7=8 slide8=4 slide9=2 slide11=1 slide13=8 slide15=4 slide16=1 slide17=1 slide19=4
(dry run: no --out given, nothing written)
```

3) 测试副本 + 副本审计：

```
wrote .tmp-eqproof/llmseg/llmseg-build2.pptx (7574184 bytes, read-back verified, 56 equations)
equations per slide: slide1=2 slide3=2 slide4=2 slide6=17 slide7=8 slide8=4 slide9=2 slide11=1 slide13=8 slide15=4 slide16=1 slide17=1 slide19=4
no prose drift between Choice and Fallback
```

4) 安装：`--install --backup` 需要新备份路径，而 `LLMSeg-sharing_bak_1.pptx` 已是注入前原件且 `--install` 拒绝覆盖已存在的备份。因此改为**从 bak_1 重建测试副本、再按字节覆盖主文件**（副本由 `pptx-zip` 写入器生成，未手工重打包），bak_1 保持原件不变，未占用 `_bak_2`。安装后主文件审计：

```
equations per slide: slide1=2 slide3=2 slide4=2 slide6=17 slide7=8 slide8=4 slide9=2 slide11=1 slide13=8 slide15=4 slide16=1 slide17=1 slide19=4
no prose drift between Choice and Fallback
```

5) `deck-guard.mjs --deck`：

```
  size 7574184 B, 104 entries, 16 slides, mtime 2026-12-17T17:44:26.615Z
  writer unknown
  native equations: 56 (1:2 3:2 4:2 6:17 7:8 8:4 9:2 11:1 13:8 15:4 16:1 17:1 19:4); mc:AlternateContent groups 25, fallback-blank 0, empty OMML argument groups 0
  pseudo-formula runs: 2
  baseline: slides=16 media=12 eqs=56 notes=16

HARD BLOCK  56 native equation(s) live in this deck (mc:Choice only; 25 group(s) invisible to a Fallback reader).
NOTE        no docProps/app.xml: this deck was never saved by Office; its shapes came from a programmatic writer.
TODO        2 run(s) still carry pseudo-formula text (subscripts/superscripts); scripts/math-inject.mjs --scan lists them.
```

   `empty OMML argument groups = 0`（无 `<m:sup></m:sup>` 这类会触发修复对话框的空对）、`fallback-blank = 0`、`pseudo-formula runs: 2` = 上文第 1 条（slide6 表格单元格）与第 8 条（slide8 `A pass = 2 calls`）。

6) `pptx-zip.mjs verify`：安装后 `verified 104 entries, 16 slides, 12 media`；备份 `verified 104 entries, 16 slides, 12 media`。

7) 逐部件字节差分（bak_1 → 主文件，`partdiff.mjs`）：

```
entries 104 -> 104
changed entries: 13; name/order drift: 0; identical: 91
```

   改动部件恰为 slide1/3/4/6/7/8/9/11/13/15/16/17/19 共 13 个，其余 91 个部件（含全部 notesSlide、media、presentation.xml、rels）与备份逐字节相同，条目名与顺序无漂移。表格块单独比对（`tbldiff.mjs`）：`slide6/slide15/slide19/slide10: tables 1 -> 1; identical=true`。

8) `math-proof.mjs --deck … --out .tmp-eqproof/llmseg`：

```
LLMSeg-sharing: 56 native equation(s) across 13 slide(s) -> 7 sheet(s)
OMML constructs present (counted once per equation): oMath=56 r=56 rPr=56 sty=56 t=56 ctrlPr=9 e=9 sSub=7 sSubPr=7 sub=7 d=4 dPr=4 sup=2 nary=1 naryPr=1 chr=1 limLoc=1 f=1 fPr=1 type=1 num=1 den=1 func=1 funcPr=1 fName=1 sSup=1 sSupPr=1
empty-flatten equations: none
rendered: .tmp-eqproof\llmseg\math-proof-1.png … math-proof-7.png
```

9) `validate-sharing.mjs --topic`（本轮最终运行，见下一小节）。

### 证明单（proof sheets）能证明什么、不能证明什么

- 能证明：`m:oMath` 树被独立解析器（OMML→MathML→Chromium）读出且内容正确——下标 `C_{P,d}`/`p_{i+n}`/`clip_b`/`p0`、上标 `M^(t−1)`、仅带下限的 `\Sigma_{i=1..n}`、线性分式 `(r−1)/(m−1)`、嵌套函数 `min(max(round(…)))`、范数竖线 `|2| − 1 = 1 > 0`、圈加 `I ⊕ M`、希腊 `ρ`、deck 原码位 `≤` 写作 ASCII `<=` 等全部逐张目视核对；同时证明继承宿主 run 的加粗（页 5 `d = 3`、页 10 `T = 8`）与 upright 样式（`Fill`/`clip`/`sigma`）生效；`empty-flatten equations: none` 说明没有塌成空白的公式。
- 不能证明：**页面版式**。本机没有可用的 headless PPTX 渲染器，且不允许启动/接管 Office，因此 1280×720 页面上公式卡片的换行、行高、是否溢出或遮挡均未做视觉验证。证明单还忽略 `m:type="lin"`（把线性分式画成叠层分式），所以页 4 的 `u_r = ((r−1)/(m−1))·n` 在真实页面上比证明单更矮。
- 建议在 PowerPoint 里优先目视：页 4（slide6，17 个公式、含 Eq. (1)/(2) 与 `min/max/round` 长链，最挤）、页 5（slide7，8 个）、页 10（slide13，8 个）、页 6（slide8，`v = |2| − 1 = 1 > 0` 的竖线）、页 16（slide19，4 个）、页 12（slide15，`ρ = 0.25` 与表格同页）。

### 备份与回滚

- 原件备份：`2026/sharing/Visual Recognition and Segmentation/LLMSeg/LLMSeg-sharing_bak_1.pptx`（7,698,819 B，`--verify` 报 `equations per slide: none`，即注入前状态）。
- 回滚方式：把 bak_1 复制回 `LLMSeg-sharing.pptx` 即可；重跑注入的命令见本节第 2–4 步。

### 工具摩擦（未修改 `.qoder/skills/` 下任何脚本，仅在 map 与流程里绕开）

1. `--scan` 的 `classify` 有长度门（`medium >= 2` 要求 ≤140 字符、`medium == 1` 要求 ≤60），deck 里 Eq. (2) 那一整行 172 字符被当成长散文丢弃；`eqcite`/`refcite` 又把卡片标题含 `Eq. (1)`、`Source Fig. 15` 而正文确有公式的 run 整条拒绝。→ 候选清单改为“dump 全部 `<a:t>` + 按 MD 公式行号反查”，`--scan` 只当筛子。
2. 参考文档称 `para` 定位串会做 ASCII 折叠，实际 `inject()` 用未折叠的 `p.text.includes`。→ map 里的定位串全部取 XML 原样 ASCII 子串。
3. `--scan`/`--verify` 打印的是包文件编号而非放映页码，本 deck 两者错位（缺 slide2/5/12 文件）。→ 上表给出映射，报告一律用页码。
4. `omml.mjs` 没有根号构造器（无 `m:rad`），`√` 只能作字面 run；本 deck 文本层无根号，未触发。
5. `<a:tbl>` 单元格不可注入，导致 `deck-guard`/`validate-sharing` 永远会留 1 条表格内伪公式 run（页 4）。已按规则记为“未做（表格内）”。
6. 同一 deck 上重跑会跳过已注入段落，修订 map 无法就地叠加。→ 本轮 build 2 从 bak_1 重建后覆盖主文件。
7. 排版细节：把 `+1=` 这类算子塞进单个 `m:t` run 时，Chromium 渲染成 `d +1= 4`（无算子间距）。→ 拆成 `M.raw("+"), M.raw("1"), M.raw("=")` 一算子一 run（与仓库其他主题 map 一致），拆分对漂移审计无影响（审计按拼接后的文本比较）。

### 本轮最终校验输出

`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/LLMSeg"`

```
OK: EQ: LLMSeg-sharing.pptx has 56 native equation(s) on slide(s) 1=2 3=2 4=2 6=17 7=8 8=4 9=2 11=1 13=8 15=4 (+3 more)
OK: BASELINE: LLMSeg-sharing.pptx matches the recorded baseline (slides=16 media=12 eqs=56 notes=16)
OK: LLMSeg-sharing.pptx: 12 embedded media file(s)
OK: LLMSeg-sharing.pptx: 16 slides, 16 notes pages, 16 teaching-guided notes
WARN [EQ]: …2 pseudo-formula run(s) remain on slide(s) 6=1 8=1…
WARN [EQ]: …56 equation(s) are mc:Choice-only, so any office MCP write + save_document on this deck would delete them…
WARN [DENSITY]: …6 slide(s) over 1400 body chars (slide6=1571 slide14=1733 slide15=1920 slide16=2367 slide18=1497 slide19=2104)…
WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced…
Summary: 0 failure(s), 4 warning(s)
```

追加本节之前同一条命令为 **0 failure / 6 warning**，多出的 `WARN [EQ]: native equations exist but REVIEW.md never mentions them` 与 `WARN [BASELINE]: the last REVIEW.md round has no baseline line` 由本节记录后消除。

警告逐条披露：`[EQ] 2 pseudo-formula runs` = 表格单元格 1 条（工具不可注入）+ `A pass = 2 calls` 1 条（散文定义句，见上文理由）；`[EQ] mc:Choice-only` = 原生公式的固有属性，也是本轮禁止 MCP 写入的原因；`[DENSITY]` = 注入前既有的正文密度，非本轮引入——同一度量（剥离 `mc:Fallback` 后的 `<a:t>` 字符数）在备份上为 `slide6=1850 slide14=1733 slide15=1954 slide16=2373 slide18=1497 slide19=2130`（合计 21111），注入后合计 20536、slide6 降至 1571，因为被转换的文本移入 `<m:t>` 不再计入正文；属讲稿分页取舍而非公式问题；`[VISUAL]` = 本机无 headless PPTX 渲染器，整页视觉预览未做。

<!-- baseline: slides=16 media=12 eqs=56 notes=16 -->
