# JEPA 家族分享 · 备课审阅记录（REVIEW）

> 主题：JEPA（目录 `2026/Knowledge-Sharing-Catalog.md` 行 115 / #107）  
> 形式：15 分钟团队分享，一条主线四篇（I-JEPA → V-JEPA → V-JEPA 2 → V-JEPA 2.1）+ 三条旁支（VL-JEPA · LeJEPA · INTACT）  
> 事实来源：仅 `papers/` 下 7 篇本地原始 PDF 为唯一事实依据；归档博客 `2026/articles/174eaffcd2429656.md`（DataCamp）只作线索，不引用其数字。

## 原文全量清点

清点方法：对 7 篇 PDF 全部运行 `pdftotext -layout`，抽取图题、表题、编号公式/算法与章节；关键表格另做 150 DPI 页面渲染人工复核。页数含正文、参考文献与附录/补充材料。

| 论文（本地 PDF） | 页数（含附录） | 图（总数） | 表（总数） | 编号公式 / 算法 | 清点覆盖摘要 |
| --- | --- | --- | --- | --- | --- |
| I-JEPA `arxiv-2301.08243.pdf` | 17 | 8（Fig. 1–8） | 15（Table 1–15） | 公式以正文不编号 L2 损失给出；算法 0 | 正文 §1–§5 + 附录 A–D；已核 Table 1/2/3/4/6/7、Fig. 2/3/4/5/6/7/8 |
| V-JEPA `arxiv-2404.08471.pdf` | 23 | 9（Fig. 1–9） | 16（Table 1–16） | 2（Eq. 1 平滑 L1 目标；Eq. 2 多块损失）；算法 0 | 正文 §1–§5 + 附录 A–E；已核 Table 1/2/3/4/5/6/7/13/15/16、Fig. 1/2/3/4/6/7 |
| V-JEPA 2 `arxiv-2506.09985.pdf` | 48 | 19（Fig. 1–19） | 22（Table 1–22） | 5（Eq. 1–5，含动作条件预测与 CEM 目标）；算法 0 | 正文 §1–§7 + 附录 A–F；已核 Table 1/2/3/4/6/8/10、Fig. 1/2/4/5/6/7 |
| V-JEPA 2.1 `arxiv-2603.14482.pdf` | 37 | 15（Fig. 1–15） | 13（Table 1–13） | 3（Eq. 1–3，损失与上下文损失）；算法 0 | 正文 §1–§6 + 附录 A–E；已核 Table 1/2/3/4/5/6/7/8/9/11、Fig. 1/2/3/4/5/6/7 |
| VL-JEPA `arxiv-2512.10942.pdf` | 15 | 4（Fig. 1–4） | 8（Table 1–8） | 公式以正文不编号给出；算法 0 | 正文 §1–§6 + 附录；已核 Table 1/2/3/4/5/6/7、Fig. 1/2/3/4 |
| LeJEPA `arxiv-2511.08544.pdf` | 50 | 21（Fig. 1–21） | 7（Table 1–7） | 66（编号公式）+ 2（Algorithm 1–2） | 正文 §1–§6 + 大量附录；已核 Fig. 1/2/3/4/5/10/13、Table 1/2/3/4/5/6/7、Theorem 2、Algorithm 1 |
| INTACT `arxiv-2607.26056.pdf` | 15 | 8（Fig. 1–8） | 24 个编号（Table I–XXV，未检出 XXI） | 14（Eq. 1–14）；算法 0 | 正文 §1–§5 + 附录；已核 Table I/II/III/IV、Fig. 1/2/3/4/5/6/7/8 |
| **合计** | **205** | **84** | **105**（INTACT 按 24 个检出计） | 76 个编号公式 + 2 个算法 | — |

逐篇摘要（每篇都含附录/补充页）：

- **I-JEPA**（17 页）：问题定义与架构在 §3、Fig. 2/3；掩码策略 Fig. 4、Table 6；训练细节 §4；主结果 Table 1/2（ViT-H/14 300ep 线性 79.3，@448 81.1；ViT-L 600ep 77.5）；半监督/迁移 Table 3/4；1% IN1K 与像素基线 Table 7（66.9 vs 40.7）；附录含 predictor/目标编码器可视化 Fig. 6/7/8、实现细节与额外结果 Table 8–15。
- **V-JEPA**（23 页）：管道 Fig. 2/3；目标 Eq. 1/2（平滑 L1 + stop-grad/EMA）；掩码消融 Table 3/4；像素 vs 特征目标 Table 1；主结果 Table 6（ViT-H/16 K400 82.0 / SSv2 72.2，H@384 81.9 / 72.2 及 IN1K 77.4 / Places 62.8 / iNat 72.6）；对比像素方法与 SOTA Table 5/7；样本效率 Fig. 4/5、Table 16；参数效率 Table 5（V-JEPA 270M vs OmniMAE 2400M / VideoMAE 410M / Hiera 770M）；附录 E.4 等。
- **V-JEPA 2**（48 页）：总览 Fig. 1（VM22M 22M 视频样本 + 1M 图像、1 小时机器人视频）；多阶段训练 Fig. 2；数据扩展 Fig. 4、Table 1；模型/分辨率扩展 Fig. 5；2-AC 训练 Fig. 6、规划 CEM Fig. 7、Eq. 1–5；主结果 Table 2（平均 88.2 vs DINOv2 81.1）、Table 3（与 Cosmos 同实验室对比）、Table 6（冻结编码器 + 多模态大模型 67.7 vs 61.8）、Table 8（8B MLLM 多项基准）、Table 10（部分单元格口径未能逐项复核，未作为论据）。
- **V-JEPA 2.1**（37 页）：总览 Fig. 1/2；架构 Fig. 4（Depth-Force 预测分支 + DSS + 上下文损失）；组件消融 Table 1/2；数据替换 Table 3；STA Table 4（7.71 vs 6.02）；EK100 Table 5；消融 Table 6/7；NYU 深度/表面与 ADE20K Table 8（深度误差 0.642→0.307、ADE20K 22.2→47.9）；SSv2 Table 9（77.7）；训练超参 Table 11；Table 12/13 列标签在文本抽取中存在歧义，未用于逐列归因。
- **VL-JEPA**（15 页）：架构 Fig. 2、嵌入预测 vs 重建 Fig. 3、选择性解码 Fig. 4；消融 Table 7；主结果 Table 1（视频分类/检索）、Table 2（VQA GQA 61.5 / TallyQA 69.9 / POPE 85.7 / POPEv2 86.3，1.6B 参数）、Table 3（WorldPrediction-WM）、Table 4（EK100 34.2 vs 32.7）、Table 5（COIN 56.2）、Table 6（文本编码器）；§4.6 解码次数少 2.85×；§4.5 15M 数据时 CIDEr 14.8 vs 7.1。
- **LeJEPA**（50 页）：总览 Fig. 1；SIGReg 机制 Fig. 2 + §4.2 + Theorem 2；塌缩/各向同性几何 Fig. 3/4/5；理论分布 Fig. 6；稳定性 Table 1；主结果 56 个模型/多骨干 + 超参扫描 Table 2–7；λ=0.05、2 视图、8 切片；Algorithm 1（线性时间/内存）；摘要称弥合与监督方法 79% 差距，正文主表只支持 77.1（ViT-L）/ 78.5（ConvNeXtV2-H），引用时区分来源层级。
- **INTACT**（15 页）：总览 Fig. 1、训练与候选生成 Fig. 2、与 LeWM 部署对比 Fig. 3、表示几何 Fig. 4/5、ClickBell 案例 Fig. 6/7/8；主表 Table I/II（Direct 4 任务 macro 95.61 vs LeWM 85.75）、Guarded A 96.58% 且触发 384/9000 = 4.27%、Direct 延迟 3.9–4.8 ms；推理/候选数 Table III；共享表示 Table IV（完全共享 87.56 vs 独立 85.00）；ClickBell 24/40 = 60%；Table I 原 PDF 列对齐在文本抽取中有错位风险，逐项核对后只用 Table II 汇总数。

**缺失来源（明确披露）**：目录行 115 同时列出 LeCun 2022 *A Path Towards Autonomous Machine Intelligence*（OpenReview: https://openreview.net/forum?id=BZ5a1r-kVsf ）。该文 **PDF 不在本地 `papers/`**，目录备注“OpenReview 403，PDF 未下载”，因此本分享不引用其原文数字、公式或图；只把它作为目录条目与归档博客提到的历史线索，并在正文、PPT 与速查表中标注为“无本地 PDF、未引用原文”。

**口径异常清单**（均已在正文/PPT 标注或回避）：

1. I-JEPA Table 7：I-JEPA 600 epoch vs 像素基线 300 epoch，非严格同预算，用户要求不得直接宣称“同条件翻倍”。
2. V-JEPA Table 3 图注写 +17.3，表内对应差值为 +17.0（Table 3 caption vs values），本包引用表值并注明图注差异。
3. V-JEPA 2 Fig. 5 图注 +1.7 与正文 +1.5 不一致，仅作趋势描述，不单引该差值。
4. V-JEPA 2 Table 10 部分单元格文本抽取后无法逐项核对，未进入论证图与 deck 论据。
5. V-JEPA 2.1 Table 12/13 列标签有歧义，仅用其总体结论方向，不做逐列增益归因；与 V-JEPA 2 Table 2 的评价协议/检查点不同，不直接比较。
6. INTACT Table I 在文本抽取中存在列错位，主论据改用 Table II；Table IV 完全共享 vs 独立的差值为 2.56 点（87.56 vs 85.00）。
7. LeJEPA 79% 只出现在摘要表述，正文主结果 77.1/78.5，二者来源层级不同。

## 原图信息清单

| 文件（assets/） | 来源（论文/页/图） | 看什么（输入 → 模块/分支 → 输出；符号） | 裁剪与复核 |
| --- | --- | --- | --- |
| `src-fig1-ijepa-architecture.png` | I-JEPA Fig. 3（p. 3） | 输入图像 → 上下文块进 context encoder + mask token → predictor → 预测目标块表示；目标块进 EMA target encoder → stop-grad 目标；损失为表示空间 L2 | 600×790，49920 bytes，裁剪自 150 DPI 渲染页，图内标签与图注完整 |
| `src-fig2-vjepa-pipeline.png` | V-JEPA Fig. 3（p. 4） | 视频 → 管状/块掩码，可见 tube 进 x-encoder，掩码位置加 mask token → predictor → 与 y-encoder（EMA）输出在表示空间做 L1 | 1090×520，含图注，底部图注有轻微裁切但正文可读 |
| `src-fig3-vjepa2-ac-training.png` | V-JEPA 2 Fig. 6（p. 10） | 2-AC 两阶段：先 teacher-forcing 预测动作块表示（T=15），再 rollout 自回归（T=2）；输入为帧表示+动作+目标表示 | 1000×520，图内符号与图注完整 |
| `src-fig4-vjepa21-architecture.png` | V-JEPA 2.1 Fig. 4（p. 5） | 输入视频/图像 → ViT 编码器 → 并行预测分支（latent / depth-force）+ DSS 正则 + 上下文损失 Lctx；输出 4D 密集表示 | 1090×610，图与图注完整 |
| `src-fig5-vljepa-selective-decoding.png` | VL-JEPA Fig. 4（p. 8） | 视频/文本联合嵌入 → 预测器在嵌入空间输出任务相关表示 → 选择性解码器决定是否解码文本；对比持续解码的 token 数 | 1130×420，图与图注完整 |
| `src-fig6-lejepa-sigreg.png` | LeJEPA Fig. 2（p. 3） | 任意输入表示 z → 随机 1D 投影 → 特征函数 φ(t) 与各向同性高斯特征 e^{-t^2/2} 的距离积分 SIGReg；与预测损失加权 | 1150×550，公式与图注完整 |
| `src-fig7-intact-training.png` | INTACT Fig. 2（p. 2） | 训练：离线轨迹 → Forward 递归 + 任务适配器，基线 CEM 作教师；部署：先 Forward 一次得候选，再 Guarded 决定直达或回退 CEM | 1100×480，流程图与图注完整 |
| `src-fig8-vjepa2-overview.png` | V-JEPA 2 Fig. 1（p. 2） | VM22M 22M 视频/1M 图像 + 1 小时机器人交互视频 → V-JEPA 2 世界模型 → 零样本规划/控制，或接 LLM 做理解 | 1100×590，含图注，底边轻微裁切不改语义 |

自制双语 SVG 4 对（全部 1280×720，中文用 Microsoft YaHei，英文无 CJK，无 `data-math`，用无头 Edge 各自独立 profile 渲染检查）：

- `fig1-overview-{zh,en}.svg`：像素重建 vs 表示预测对照 + 四段主线时间轴 + 三条旁支 + 缺失来源声明。
- `fig2-evidence-{zh,en}.svg`：7 面板证据墙，每个面板列出论文、表号、对比双方与边界注释。
- `fig3-mechanism-{zh,en}.svg`：2×2 patch 可算玩具（Route 1 JEPA L=0.50 vs Route 2 pixels L=0.03）+ stop-grad 反事实。
- `fig4-sigreg-toy-{zh,en}.svg`：二维塌缩 vs 各向同性散点 + 1D 可算玩具 Case A/B 对比（0.0163 vs 0.0939，约 5.8×）+ 检查题。

## 论证图

| Claim ID | 主张（论文前缀） | 证据等级 | 证据锚点（论文 + 页码/表/图/节） | 能证明什么 | 不能证明 / 结论边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | I-JEPA：在表示空间预测被掩码块的目标表示，配合 EMA 目标编码器与 stop-grad，可学到强视觉表示 | 直接证据 | I-JEPA §3、Fig. 3；Table 7（1% IN1K 66.9 vs 像素 40.7）；Table 2、Table 6（掩码消融 54.2 vs 17.6） | 表示空间预测目标能支撑线性/半监督评估；目标分支不可见掩码块是架构必要条件 | Table 7 的 I-JEPA 600 epoch vs 基线 300 epoch，不是严格同预算；不能外推到所有数据规模或证明像素重建永远更差 | JEPA-zh.md §主线一 I-JEPA / §机制玩具一；JEPA-en.md 对应节 | slide 5（I-JEPA）、slide 3（机制玩具）、slide 9（证据墙）、slide 14（备份 1） |
| C2 | I-JEPA：多块矩形掩码策略与目标块选择对结果有实质影响 | 直接证据 | I-JEPA Fig. 4、Table 6（54.2 vs 17.6）、§3.3 | 掩码块数/大小/形状的消融带来可测增益 | 单数据集、线性探针协议；未覆盖下游检测/分割的全面敏感性 | §主线一 I-JEPA | slide 5、slide 14 |
| C3 | I-JEPA：训练更省算力（16×A100 少于 72 小时、少于 1200 GPU 小时，约为 MAE 的 1/10、iBOT 的 1/2.5） | 直接证据 | I-JEPA §4、附录训练细节；Table 7 配套图 | 在作者硬件与实现下训练成本明显低于对比方法 | 依赖实现/硬件/epoch 配置；不能直接换算成任意集群的墙钟时间 | §主线一 I-JEPA、§总账与代价 | slide 5、slide 13 |
| C4 | V-JEPA：在特征空间预测被掩码视频片段，比像素重建目标得到更好的冻结评估表示 | 直接证据 | V-JEPA Table 1（73.7 vs 68.6）、Fig. 3、Eq. 1 | 特征预测目标在作者的视频预训练设置下优于像素目标 | 仅在冻结编码器评估与特定预训练数据/模型规模下；不能推出微调或生成任务同样占优 | §主线二 V-JEPA | slide 6、slide 9、slide 14 |
| C5 | V-JEPA：不依赖预训练图像编码器，用更小模型与更少样本即可超过更大基线 | 直接证据 | V-JEPA Table 5（V-JEPA 270M vs OmniMAE 2400M / VideoMAE 410M / Hiera 770M）、Table 16（210M 样本 vs VideoMAEv2 1600M 等）、§4 | 在冻结评估下，V-JEPA 的参数/样本效率优于表中基线 | 基线数据、训练预算与实现各不相同，属同表对照而非完全控制实验；不能证明数据规模不重要 | §主线二 V-JEPA、§总账与代价 | slide 6、slide 14 |
| C6 | V-JEPA：多块管状掩码与预测任务消融能解释大部分设计收益 | 直接证据 | V-JEPA Table 3（平均池化 vs 自适应池化）、Table 4（预测任务消融）、Table 5/6/7 | 掩码块形状、池化方式、预测目标选择在消融中影响显著 | Table 3 图注 +17.3 与表值 +17.0 不一致；消融仅在固定骨干/数据下；L1 与 L2 无受控对照报告 | §主线二 V-JEPA（含口径提醒） | slide 6、slide 14 |
| C7 | V-JEPA 2：VM22M 预训练 + 1 小时机器人视频 + 2-AC 训练，可零样本执行多种机器人操作任务，平均成功率 88.2 | 直接证据 | V-JEPA 2 Fig. 1、Eq. 1–5、Table 2（平均 88.2 vs DINOv2 81.1）、Table 3（同实验室 Cosmos 对比） | 世界模型 + 动作条件预测可在有限机器人数据下迁移到真实机器人 | 仅 7 类任务、每任务有自身启动数据与少量真机示教；不能推出开放环境通用操作 | §主线三 V-JEPA 2 | slide 7、slide 9、slide 14 |
| C8 | V-JEPA 2：冻结视频编码器接 MLLM 可提升视频理解基准（Table 6 平均 67.7 vs DINOv2 61.8） | 直接证据 | V-JEPA 2 Table 6、Table 8、§4 | 在作者的 MLLM 评测协议中，V-JEPA 2 编码器优于 DINOv2 编码器 | 依赖具体 MLLM 与提示/训练配置；Table 8 中 TVBench 60.6 vs 63.5、MVBench 73.5 vs 77.1 落后，不能称全面领先 | §主线三 V-JEPA 2 | slide 7、slide 14 |
| C9 | V-JEPA 2：2-AC 的 CEM 在表示空间最小化目标表示距离来规划动作 | 直接证据 | V-JEPA 2 §3.2、Eq. 5（最小化 ‖P(â;s_k,z_k) − z_g‖_1）、§3.3 | 以表示空间代价代替像素重建代价，可在模拟/真机任务上产生有效动作 | 单步规划约 16 秒、依任务与候选数变化；不是端到端可微策略，不能保证全局最优 | §主线三 V-JEPA 2 | slide 7、slide 15 |
| C10 | V-JEPA 2.1：加入 Depth-Force 预测分支与 DSS 后，得到更强的 4D 密集特征与深度/分割迁移 | 直接证据 | V-JEPA 2.1 Fig. 4、Table 4（STA 7.71 vs 6.02）、Table 5（EK100 40.8 vs 39.7）、Table 8（NYU 0.642→0.307，ADE20K 22.2→47.9） | 4D 预测目标在 STA、深度和语义分割迁移上带来增益，同时不显著损伤 EK100 | 与 V-JEPA 2 Table 2 的评测协议/检查点不同，不可直接对比；深度来自预测目标而非传感器监督 | §主线四 V-JEPA 2.1 | slide 8、slide 14 |
| C11 | V-JEPA 2.1：每个组件的消融（预测目标、DSS、上下文损失）显示稠密化与正则各有作用 | 间接证据 | V-JEPA 2.1 Table 1/2/3/6/7、Fig. 5；Table 12/13 列标签文本抽取有歧义 | 组件级消融显示去掉某项后多数指标下降 | Table 12/13 的列标签未能逐项确认，只用于方向性说明；不同骨干/数据共享使绝对归因受混杂 | §主线四 V-JEPA 2.1（未确认项标注） | slide 8、slide 14 |
| C12 | VL-JEPA：预测联合嵌入空间中的任务相关表示并做选择性解码，在 EK100 等任务上有竞争力且减少解码次数 | 直接证据 | VL-JEPA Fig. 3/4、Table 4（EK100 34.2 vs 32.7）、§4.6（解码次数少 2.85×）、§4.5（15M 数据时 CIDEr 14.8 vs 7.1） | 嵌入空间预测 + 条件解码可减少 token 解码开销并保持下游性能 | 对比学习基线在 EK100 得 39.7 更高；效果依赖解码器与任务设置；仅 1.6B 规模与有限基准 | §旁支一 VL-JEPA | slide 10、slide 14 |
| C13 | VL-JEPA：在 VQA 与检索等基准上具有竞争力，去掉预训练会显著掉点 | 直接证据 | VL-JEPA Table 2（GQA 61.5、TallyQA 69.9、POPE 85.7、POPEv2 86.3）、Table 5（COIN 56.2）、Table 7（去预训练：分类 −21.7、检索 −17.3） | 预训练表示对下游微调价值明显；多个基准上与同期基线可比 | 基准集合有限；与闭源大模型比较不在本地证据范围；Table 7 的消融为任务级指标 | §旁支一 VL-JEPA、§总账与代价 | slide 10、slide 14 |
| C14 | LeJEPA：SIGReg 通过刻画表示分布的期望特征函数距离，理论上有界且可稳定防止塌缩 | 直接证据 | LeJEPA §4.2、Theorem 2、Algorithm 1、Fig. 2/3、Table 1（超参扫描 71.8–75.0） | 无需 EMA/stop-grad 亦可提供可证明的防塌缩正则；高斯各向同性是合适目标 | Theorem 2 的假设（如高斯化映射）需成立；本包 1D 玩具只有 1 个求积点，只是示意不是定理证明 | §旁支二 LeJEPA、§机制玩具二 | slide 11、slide 14 |
| C15 | LeJEPA：简化配方（无启发式）在多骨干/多基准上达到有竞争力的结果与更好的训练稳定性 | 直接证据 | LeJEPA Fig. 1（1.8B ViT-g 稳定）、Table 1（71.8–75.0）、正文 IN1K 线性探针 77.1（ViT-L）/ 78.5（ConvNeXtV2-H）、λ=0.05 | 去掉 EMA/stop-grad/多视图教师-学生等启发式仍可取得强结果且训练稳定 | 摘要“弥合 79% 差距”无正文表格精确对应；与各基线的计算/数据预算未完全对齐 | §旁支二 LeJEPA、§总账与代价 | slide 11、slide 9、slide 14 |
| C16 | INTACT：用 Forward 递归一次生成候选动作，再做 Guarded 搜索回退，可在多任务上达到高成功率并大幅降低规划延迟 | 直接证据 | INTACT Fig. 2、Table II（Direct macro 95.61 vs LeWM 85.75）、Table III（Direct 3.9–4.8 ms）、§3 | 零候选 Direct 与低触发 Guarded 可在测试任务上保持高成功率；推理延迟远低于逐样本 CEM | 每任务需任务专属模块与离线数据；Guarded A 96.58% 依赖 4.27%（384/9000）回退触发；Table I 列对齐不确定，未作为主论据 | §旁支三 INTACT | slide 12、slide 14 |
| C17 | INTACT：完全共享表示与任务独立模块之间存在性能-共享权衡，主要差距集中在少数困难任务 | 直接证据 | INTACT Table IV（完全共享 87.56 vs 独立 85.00）、Table II（PushT 87.44、Cube 100.00、Reacher 97.33、TwoRoom 97.67）、Fig. 4 | 共享表示在多数任务可接近独立训练，且参数/工程更省 | 仅作者基准套件（4 任务 + ClickBell）；共享 vs 独立的差距不能推广到任意任务组合 | §旁支三 INTACT、§总账与代价 | slide 12、slide 14 |
| C18 | 跨论文边界：7 篇论文的绝对数字不能互相直接比较（数据、epoch、骨干、评测协议不同） | 讲者推断 | 各论文 Table 1/2/7/8 与 I-JEPA Table 7、V-JEPA Table 3、V-JEPA 2 Fig. 5、V-JEPA 2.1 Table 4/8、LeJEPA 摘要 vs Table 1 | 只能做“同论文、同表、同协议”内的因果或对比结论 | 跨论文的“谁更强”不在本地证据内；本包不提供跨论文统一榜单 | §总账与代价、§局限、§附录 A | slide 9、slide 13、slide 14 |

## 论文类型路由

主导类型：新损失/新表示  
次导类型：新机制/新模块（V-JEPA 2/2.1 的世界模型与动作条件预测）、系统/效率（V-JEPA 2.1/INTACT 训练与推理效率）

路由理由：7 篇共同的主线不是单一新模块或新任务，而是“改变预测目标所在的表示空间并约束表示不塌缩”：I-JEPA/V-JEPA/V-JEPA 2/V-JEPA 2.1 逐步把预测目标从图像块表示扩展到时空特征、潜在状态与 4D 密集特征；LeJEPA 用 SIGReg 从损失层面替换启发式防塌缩；VL-JEPA 把目标换成联合嵌入空间中的任务相关表示；INTACT 把学到的潜在表示用于无搜索控制。核心证据都以“表示目标 vs 对比目标”的消融/对照呈现（I-JEPA Table 6/7、V-JEPA Table 1、V-JEPA 2 Table 2、V-JEPA 2.1 Table 4/8、LeJEPA Theorem 2/Table 1、VL-JEPA Table 4/7、INTACT Table II/IV），所以主路由为新损失/新表示，而不是新任务或纯实证分析。

证据入口：REVIEW.md 论证图 C1–C18；I-JEPA §3 Fig. 3 + Table 6/7；V-JEPA Fig. 3 + Eq. 1/2 + Table 1；V-JEPA 2 Fig. 1/6 + Eq. 2–5 + Table 2/3/6/8；V-JEPA 2.1 Fig. 4 + Table 4/8/9/11；VL-JEPA Fig. 3/4 + Table 2/4/5/7；LeJEPA Fig. 2 + §4.2 + Theorem 2 + Table 1；INTACT Fig. 2 + Table II/III/IV。

## 费曼备课蓝图

### 蓝图 1：在表示空间预测，而不是重建像素（对应 C1/C4，玩具图 `assets/fig3-mechanism-{zh,en}.svg`）

- 人话动作：给模型看一张 2×2 的图（A B / C D），遮住块 B，让“上下文编码器”只看 A/C/D 的表示，经过“预测器”猜出 B 的**表示向量**；把真正的 B 送进“目标编码器”（EMA、stop-grad）得到目标向量；在向量空间算损失。像素重建则是直接把 B 的每个像素值猜出来。
- 因果链：像素包含纹理/噪声等与语义无关的细节，预测像素会把容量花在重建细节；在表示空间只需对齐语义相关的目标向量。stop-grad 让目标不跟着预测器一起动，否则最省事的解是把所有输入映射成同一个常数（塌缩），损失立刻变成 0。
- 可算 toy：设 B 的目标表示 $y_B=[0.5,-1.0,2.0]$，预测器输出 $\hat{y}_B=[1.0,-0.5,1.0]$，逐维差 $d=[0.5,0.5,-1.0]$，平方 $0.25+0.25+1.00=1.50$，$L_{\mathrm{JEPA}}=1.50/3=0.50$；像素路线设 $p_B=[0.2,0.8,0.4]$、$\hat{p}_B=[0.4,0.6,0.5]$，差 $[0.2,-0.2,0.1]$，平方和 $0.04+0.04+0.01=0.09$，$L_{\mathrm{pixel}}=0.09/3=0.03$。两个损失数值单位不同，不能直接比大小；关键是目标空间不同。
- 边界/反事实：去掉 stop-grad，目标编码器可随预测器一起塌缩为常数 $c$，损失趋近 0，表示维度全废；若目标编码器能看到被掩码块，预测退化为恒等映射。EMA 目标编码器 + 不对称上下文/目标视图是 I-JEPA/V-JEPA 的必要条件（I-JEPA §3，V-JEPA Eq. 1）。
- 检查题 / teach-back：如果目标编码器也能看到掩码块，会发生什么？请用一句话解释为什么“塌缩让损失变小但表示没用”。（答案要点：目标=自身 → 恒等映射；全部输出相同常数 → 损失 0 而非零信息。）

### 蓝图 2：SIGReg 为什么惩罚塌缩（对应 C14/C15，玩具图 `assets/fig4-sigreg-toy-{zh,en}.svg`）

- 人话动作：LeJEPA 对表示 $z$ 做随机一维投影，用特征函数 $\varphi(t)=\mathbb{E}[e^{it\langle t,z\rangle}]$ 把分布与标准高斯（特征函数 $e^{-t^2/2}$）比较，积分平方差得到 SIGReg；再与预测损失加权 $L=\lambda\,\mathrm{SIGReg}(z)+(1-\lambda)L_{\mathrm{pred}}$，论文推荐 $\lambda=0.05$。
- 因果链：若表示塌缩到一点，所有投影的特征函数退化为 $e^{itc}$，与标准高斯特征函数差距大 → 正则项变大；而各向同性高斯散布会让特征函数接近目标，从而阻止塌缩。这样不需要 EMA、stop-grad、教师-学生或负样本。
- 可算 toy：一维点集 $s=[-1,0,0,1]$，取一个求积点 $t=1$，塌缩样本所有投影值 $=1$ 时 $\varphi(1)=1$；未塌缩样本特征函数经验值 $\varphi(1)=(1+\cos 1)/2=(1+0.5403)/2=0.7702$，目标 $e^{-0.5}=0.6065$。Case A 未塌缩：$|0.7702-0.6065|=0.1638$，平方 $\approx 0.0268$，乘目标权重 $0.6065$ 得 $0.0163$；Case B 塌缩：$|1-0.6065|=0.3935$，平方 $\approx 0.1548$，乘 $0.6065$ 得 $0.0939$；比值 $0.0939/0.0163\approx 5.8$。**限制**：只用 1 个求积点手算演示，真实 SIGReg 是带平滑核的积分，数值不等于论文实现值。
- 边界/反事实：Theorem 2 的保证依赖高斯化映射假设；玩具只说明“塌缩→特征函数偏 1→正则大”这一机制，不证明训练动力学；若 λ 过大，预测损失被抑制，可能学不到任务信息。检查题：给 3 个点 $[-1,0,1]$，特征函数和 $e^{-i}+1+e^{i}=1+2\cos 1$，说明什么？（要点：实部对称、虚部抵消；可用特征函数检验分布是否各向同性。）teach-back：让听众口算 Case B 的 $0.0939$ 并解释为何塌缩使正则变大。
- 来源：LeJEPA Fig. 2、§4.2、Theorem 2、Algorithm 1、Table 1（超参扫描 71.8–75.0）。

### 蓝图 3：动作条件预测与 CEM 规划（对应 C7/C9）

- 人话动作：V-JEPA 2-AC 在世界模型里输入当前表示 $s_k$、目标表示 $z_g$ 和一段候选动作 $\hat{a}$，预测执行后的表示 $P(\hat{a};s_k,z_k)$；CEM 采样多组候选动作，挑与目标表示 L1 距离最小的一组，迭代更新分布（Eq. 5）。
- 边界/反事实：目标表示必须是同一编码器空间的真实未来帧表示；若没有动作条件（2-AC 之前的模型），模型只能被动预测下一步，无法规划。局限：每步动作约 16 秒，只在 7 类任务验证。
- 检查题：CEM 为什么在表示空间而不是像素空间优化？（要点：表示预测更便宜且避免重建细节；与训练目标一致。）

### 蓝图 4：Forward 递归 + Guarded 回退（对应 C16/C17）

- 人话动作：INTACT 先运行一次 Forward 递归得候选动作；若候选满足 Guarded 条件就直达执行，否则回退到 CEM 搜索。Direct 是零候选路径，仍含 Forward 递归与任务适配器，推理 3.9–4.8 ms。
- 边界/反事实：Guarded A 96.58% 但只在 384/9000 = 4.27% 样本触发搜索；若去掉 Guarded 直接 CEM，延迟高；若只用 Direct，PushT 等难任务掉点。任务专属模块与离线数据是局限。
- 检查题：零候选是否等于零计算？（要点：不等于，Forward 递归和适配器仍需前向。）

## 前因后果与教学可视化

**前因后果卡**：

- 旧范式：像素级生成式自监督（如 MAE/VideoMAE）通过重建被掩码像素学习表示；对比学习（SimCLR/MoCo）通过正负样本对拉近/推远。两者在图像/视频上都很强，但像素重建把算力花在不可预测的高频细节上，对比学习依赖数据增强与大量负样本（[论文原文] I-JEPA §1、V-JEPA §1、LeJEPA §1）。
- 为何当初合理：像素重建有直接稠密监督信号、实现稳定；对比学习有成熟 InfoNCE 框架和强增强库（[论文原文] 各文 Introduction 引用）。
- 何时失效/暴露瓶颈：I-JEPA 指出像素重建的容量浪费与在表示空间预测的语义优势；LeJEPA 指出 EMA/stop-grad/多视图等启发式复杂且理论上难解释；V-JEPA 2 希望把视频预训练接到机器人规划，像素重建缺少可控的潜在目标（[论文原文] I-JEPA §1、LeJEPA §1、V-JEPA 2 §1）。
- 本文改写什么假设：把预测目标从像素/token 改为目标表示；用 EMA 目标编码器或 SIGReg 防止表示塌缩；把表示预测扩展到时空（V-JEPA）、动作条件与控制（V-JEPA 2/2.1、INTACT）、视觉-语言联合嵌入（VL-JEPA）。
- 为什么是现在：视频规模到 22M 样本/1M 小时级、算力与 ViT 骨干成熟，使 JEPA 从图像表征扩展到视频世界模型与机器人成为可能（[论文原文] V-JEPA 2 Fig. 1/Table 1）。
- [外部补充] LeCun 2022 立场论文 *A Path Towards Autonomous Machine Intelligence*（OpenReview，https://openreview.net/forum?id=BZ5a1r-kVsf ，检索日期 2026-12-15）提出 JEPA 概念；**本地无 PDF，未引用其数字/公式**。目录行 115 与归档博客 `../../../articles/174eaffcd2429656.md`（DataCamp 教程，仅作线索）均提及该文；目录备注 OpenReview 403、PDF 未下载。

**教学可视化选型**：

1. 几何/数值：`fig3-mechanism` 用 2×2 patch、两个向量与逐维平方的玩具，把“表示空间 vs 像素空间”损失算出来，并画出 stop-grad 反事实。
2. 几何/分布：`fig4-sigreg-toy` 用二维散点（塌缩团 vs 各向同性云）+ 1D 特征函数手算，把 SIGReg 的动机画成“分布形状 → 特征函数差 → 惩罚值”。
3. 证据图：`fig2-evidence` 用 7 个面板柱状对比，每根柱标论文/表号/边界，避免跨论文混比。
4. 总览：`fig1-overview` 用时间轴 + 三条旁支卡片把 7 篇串成“一条主线 + 三条改进路线”。

## 分层 Deck 计划

- **核心收获**（3 条，15分钟讲完）：① JEPA 的核心是“预测什么、在哪预测”：在表示空间预测目标表示，而不是重建像素（I-JEPA→V-JEPA 主线）；② 防塌缩决定成败：EMA+stop-grad 是早期配方，LeJEPA 用 SIGReg 从损失层面替代启发式（V-JEPA 2.1 的 DSS 也是正则化思路）；③ 结论必须带口径：样本/epoch/骨干/评测协议不同的数字不能直接横比（证据墙与备份页）。
- **主线**（13 页，现场 15分钟）：slide 1 封面（0–1 min）→ slide 2 路线图与时间分配（1–2 min）→ slide 3 机制玩具：2×2 patch 算 L_JEPA=0.50 vs L_pixel=0.03（2–4 min）→ slide 4 家族地图（4–5 min）→ slide 5 I-JEPA（5–6.5 min）→ slide 6 V-JEPA（6.5–8 min）→ slide 7 V-JEPA 2（8–9.5 min）→ slide 8 V-JEPA 2.1（9.5–10.5 min）→ slide 9 证据墙（10.5–11.5 min）→ slide 10 VL-JEPA（11.5–12.5 min）→ slide 11 LeJEPA/SIGReg 几何玩具（12.5–13.5 min）→ slide 12 INTACT（13.5–14 min）→ slide 13 边界与陷阱（14–15 min）。
- **追问备份**（2 页，不占现场时间）：slide 14 关键表格口径速查（追问时翻）；slide 15 检查题与 teach-back 题库（6 题，每题带出处）。
- **课后附录**（1 页）：slide 16 本地来源、缺口与复现入口（7 篇 PDF、缺失的 LeCun 2022、8 张源图 + 4 对 SVG、16 页结构、未做整页视觉预览声明）。
- **口径与完整性**：完整 7 篇清点、C1–C18 论证图、未确认表格单元格与 LeCun 2022 缺失均保留在 REVIEW.md 与 JEPA-zh/en.md；现场主线只服务 3 条核心收获，不逐篇念全部消融。每页备注含 Board order / Check question / Teach-back。

## 五角色审阅

### 1. 基础较差的学弟（学弟视角）

- 问题：一开始不知道 “patch”“EMA”“stop-grad”“表示空间” 是什么；直接讲 I-JEPA 架构会掉线；把 0.50 和 0.03 当成可比的损失大小会误导。
- 修改/已落实：JEPA-zh.md 开头加“读前 30 秒”和 2×2 patch 玩具（slide 3，fig3-mechanism）；MD §机制玩具一写明“两个损失单位不同，不能直接比大小”；每个术语首次出现给一句人话解释（表示=把一块图压成一串数字的向量）；slide 10 用选择性解码示意解释 VL-JEPA；slide 11 用散点图解释塌缩。已用检查题“目标编码器能不能看到掩码块”验证理解。

### 2. 导师视角

- 问题：要区分真正创新与工程组合；要明确哪些是因果证据、哪些只是同表对比；要防止把 I-JEPA 66.9 vs 40.7 讲成同预算翻倍；需要后续可证伪问题。
- 修改/已落实：REVIEW 论证图为每条 Claim 填证据等级和“不能证明”；主线页 slide 5 明确标注 Table 7 基线仅 300 epoch 而 I-JEPA 600 epoch；slide 13 边界页列出跨论文不可比清单；JEPA-zh/en.md §局限与 §收束给出 3 个可证伪讨论问题（统一预算复现 I-JEPA Table 7；LeJEPA 不同 λ/求积点下的稳定性曲线；INTACT Guarded 触发率对成功率的敏感度）；明确“Table 7 是整体方法对比，不是单模块因果”。真实创新点：把预测目标空间从像素/词扩展到多模态潜在表示，并用可证明的 SIGReg 与 4D/动作条件目标推进到视频、机器人与视觉-语言。

### 3. UI 设计师视角

- 问题：初版 SVG 文本溢出、英文卡片行过长；slide 8（证据墙）初版页脚越界；slide 1/6/13/14 出现小字号可读性提示（14pt/13pt，非阻断 advisory）；证据墙柱状图容易让人误以为可跨论文比大小。
- 修改/已落实：全部 8 张 SVG 用无头 Edge 独立 profile 渲染并逐张目检，修正溢出/截断（fig1-en、fig2-zh/en、fig3-en、fig4-zh/en 重排）；slide 8 页脚改为 13pt 单行后 audit 清空；slide 13/14 用小字号表格页并在 notes 中说明是备份页；证据墙每个面板标注论文+表号+边界，不共享纵轴语义；每页颜色语义一致（深蓝标题、浅蓝信息、红色警示、黄色缺口）。保留 14pt/13pt 备份页文本以容纳表格而不删证据。

### 4. 原作者视角（事实核对）

- 问题：I-JEPA 损失在原文是表示空间 L2 且无编号公式；V-JEPA Eq. 1 为平滑 L1 + stop-grad，Eq. 2 为多块平均；V-JEPA 2 的 CEM 目标 Eq. 5 是最小化 $\|P(\hat{a};s_k,z_k)-z_g\|_1$ 而非像素；LeJEPA 摘要 79% 与正文 77.1/78.5 来源不同；V-JEPA Table 3 图注 +17.3 vs 表值 +17.0；V-JEPA 2 Fig. 5 图注 +1.7 vs 正文 +1.5；INTACT Table I 列对齐不确定；V-JEPA 2.1 Table 12/13 列标签歧义；V-JEPA 2 Table 10 个别单元格未能逐项复核；LeCun 2022 无本地 PDF。
- 修改/已落实：REVIEW 全量清点“口径异常清单”逐条记录；MD 与 PPT 中凡引用上述数字均加论文前缀与表/图号；V-JEPA 2 的 CEM 只在表示空间描述；不引用未确认的 Table 10/12/13 单元格；不引用 LeCun 2022 原文数字；INTACT 主论据改用 Table II。双语数字一致性由校验器 PARITY 检查保证。

### 5. 备课老师视角

- 问题：前因后果不能只靠论文 Intro，需要补历史线索来源标注；机制必须能用 toy 手算；实验设计要写清假设→干预→对照→指标→反事实；讲者备注要有板书顺序与 teach-back。
- 修改/已落实：REVIEW 增设“前因后果与教学可视化”并标 [外部补充] LeCun 2022（无 PDF、仅线索）；MD 每篇按“卡点→怎么做→为什么→证据→过渡”组织，并写实验设计四问；`fig3-mechanism`/`fig4-sigreg-toy` 提供可手算 toy 与反事实；16 页备注全部含 Board order / Check question / Teach-back（已由 apply_ops 写入并校验 notes 数=16）；每页 notes 给出 30 秒检查题与听众复述任务。

## 校验与复现记录

- **语义校验（validator）**：运行 `node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/JEPA"`，最终输出 `Summary: 0 failure(s), 1 warning(s)`；唯一 warning 为 `WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection`。其余关键 `OK` 行：JEPA-en.md 无 CJK；JEPA-zh/en.md 与 REVIEW.md 链接/表格/派生算式通过；论证图 18 条可追溯 claim；论文路由 = 新损失/新表示；8 张源图尺寸有效；`assets: 8 source figure(s), 4 bilingual SVG set(s)`；双语句号数字多重集一致；`JEPA-sharing.pptx: 11 embedded media file(s)`；`JEPA-sharing.pptx: 16 slides, 16 notes pages, 16 teaching-guided notes`。
- **PPTX/ZIP 实际计数**：`JEPA-sharing.pptx`（1,708,815 bytes；part 命名 slide1–8、slide10–17，`presentation.xml` 顺序共 16 页）；`ppt/slides/` 16 个 slide XML；`ppt/notesSlides/` 16 个 notesSlide XML；`ppt/media/` 11 个文件（`merged1.png`–`merged11.png`，不含目录项）；逐页 `<p:pic>` 共 11 个（slide 3/4/5/6/8/9/10/11/12 各 1、slide 7 为 2）；16/16 notes 均含字面量 `Board order`、`Check question`、`Teach-back`；无 `ppt/charts/`、`ppt/embeddings/`，slide XML 内无 `<a:tbl>`（0 个原生图表/表格，内容为原生文本框 + 图片，故 Office 要求只设 slideCount=16 与全 16 页 required notes）。
- **Office MCP 只读校验回执（未调用 save_document）**：`read_context` 返回 `revision: 19, dirty: false, slideCount: 16`，`pageCanvas` 1280×720（EMU 12192000×6858000），无未保存改动；`check_deck`（requirements：`slideCount: 16`，slideIndex 0–15 全部 `required: [{type:"notes"}]`）返回 `revision: 19, dirty: false, slideCount: 16`，`validation: "deterministic-layout-and-table-text; visual-review-not-performed"`，`delivery.status: "complete"`, `issueCount: 0`, `issues: []`；`auditSummary: {status: "needs_review", checkedPageCount: 16, affectedPageCount: 4, messageCount: 4}`，4 条均为小字号可读性 advisory：slide 1（4 个对象，median 18.7px）、slide 6（1 个对象，17.3px）、slide 13（2 个对象，19.3px）、slide 14（1 个对象，19.3px），非阻断。因文件落地态已干净保存（dirty=false）且 delivery complete，本次未调用 `save_document`，不声称执行过保存。
- **已知文字差异（诚实披露，未改动 deck）**：slide 16 附录正文写“嵌入 12 张图片”，实际 ZIP/页面为 11 个 media 文件、11 个图片元素（7 张源图 + 4 张英文 SVG 渲染）；本轮按只读校验范围未修改 deck，差异保留并在此记录。
- **资产与多论文覆盖**：本地 7 篇 PDF 全部覆盖（I-JEPA `arxiv-2301.08243`、V-JEPA `arxiv-2404.08471`、V-JEPA 2 `arxiv-2506.09985`、V-JEPA 2.1 `arxiv-2603.14482`、VL-JEPA `arxiv-2512.10942`、LeJEPA `arxiv-2511.08544`、INTACT `arxiv-2607.26056`）；8 张源图 `assets/src-fig1..8-*.png` + 4 对双语 SVG（8 文件）；LeCun 2022 *A Path Towards Autonomous Machine Intelligence* 本地无 PDF（目录备注 OpenReview 403，未下载），仅在 REVIEW/正文/页 13 作为线索披露，未引用其数字/公式。
- **视觉验收范围（诚实披露）**：8 张 `assets/*.svg` 已用无头 Edge 渲染为 PNG 并逐张目检；16 页 `JEPA-sharing.pptx` 仅完成 Office MCP 的 `read_context`/`check_deck` 几何/文本 audit 与 ZIP 计数核对，**未做整页视觉预览（full-slide visual preview not performed）**；PPTX 的整页视觉渲染检查不在本次完成范围内，保留 validator 的 `WARN [VISUAL]` 并不以 check_deck 冒充整页视觉验收。
- **分层计划与 deck 对齐**：主线 13 页（slide 1–13）、追问备份 2 页（slide 14–15）、课后附录 1 页（slide 16），总 16 页。
- **清理**：`.tmp-jepa/` 临时目录（Edge profile、页面/文本抽取与渲染中间产物）已删除；经 PowerShell 进程筛选（命令行含 `tmp-jepa`）未发现任务自有的无头 Edge/Firefox 进程；`.qoder-office-pptx-locks/` 与备份保留。

## 交付校验清单

- [x] `JEPA-zh.md` / `JEPA-en.md` 存在；CJK、链接、表格、派生算式与双语数字一致性校验通过
- [x] `REVIEW.md` 五角色审阅、论证图（18 claims）、类型路由（新损失/新表示）、分层 Deck 计划完整
- [x] 8 张源图 + 4 对双语 SVG 成对且全部被引用；缺失 LeCun 2022 已明确披露（无本地 PDF、未引用原文）
- [x] `JEPA-sharing.pptx`：16 slides、11 embedded media、16 notes pages、16 条含 Board order / Check question / Teach-back 的 notes（ZIP 计数与 validator 一致）
- [x] Office MCP `read_context` / `check_deck`：revision 19、dirty=false、delivery.status=complete、issueCount=0；4 条小字号 advisory 已披露
- [ ] 整页视觉预览：未做（full-slide visual preview not performed），已在 REVIEW、slide 13 与 validator `WARN [VISUAL]` 中显式披露
- [x] 语义校验：`Summary: 0 failure(s), 1 warning(s)`（唯一 warning 为 `WARN [VISUAL]`）
- [x] `.tmp-jepa/` 与临时 scratch 已清理；无任务自有残留浏览器进程

## Deck 伪文本改原生 OMML 公式（2026-12-18）

- **触发**：20 份 deck 批量改造的本 topic 分片。`JEPA-sharing.pptx` 改前 `native equations: 0`、`pseudo-formula runs: 8`，卡片里的数学是 Unicode 伪文本（`z_{s+1}−z_s`、`sg(z_g)−z_s`、`λ_sig·SIGReg`、`‖P(â;s_k,z_k) − z_g‖_1`），在 15pt 卡片上会读成 `z_s+1` 一类的串。目标是把**真正属于公式**的那几处换成 Microsoft Office 原生数学对象（OMML），其余保持纯文本。全程 OOXML 直改，**未调用任何 office MCP 读写**，未启动 PowerPoint/WPS。
- **页号对照（重要）**：本包没有 `slide9.xml`，`presentation.xml` 顺序为 slide1–8 → 放映第 1–8 页，slide10–17 → 放映第 9–16 页。`--scan`、`--verify`、`deck-guard` 与 validator 打印的都是**文件号**：本轮注入的 `slide13` = 放映第 **12** 页（旁支 C · INTACT），`slide16` = 放映第 **15** 页（追问备份 2 的 Q4）。下文凡出现 `slideN` 均注明两套号。
- **注入范围与数量**：2 个部件、2 个 shape、**5 个原生公式**——`slide13.xml`（第 12 页）4 个：`N=3`（历史长度，符号=值）、`z_{s+1}−z_s`（局部意图，花括号下标转 `m:sSub`）、`sg(z_g)−z_s`（`sg` 用 `M.up` 走 `m:func` 保持正体，`z_g` 斜体下标）、`λ_sig·SIGReg`（λ 下标正体标签 + 中点 + 正体算子名）；`slide16.xml`（第 15 页）1 个：`‖P(â;s_k,z_k) − z_g‖_1`，逐字符对齐 `JEPA-zh.md`/`JEPA-en.md` L154 的 `\min_{\hat{a}}\left\|P(\hat{a};s_k,z_k)-z_g\right\|_1`（V-JEPA 2 Eq. 5）。deck 只印了目标函数、没有 `min_{â}` 前缀，因此**没有补上** `min`——补就是改用户已冻结的正文。**未新增任何 MD 之外的公式**。
- **未擅自修改的正文疑点（披露）**：INTACT 一节在两份 MD 里**全是散文、没有一条 `$…$`**，`z_{s+1}−z_s`、`sg(z_g)−z_s`、`λ_sig`、`N=3` 都是 deck 独有写法（MD 只给出 `\mathrm{sg}` L99、`z_g` L154、`\lambda\,\mathrm{SIGReg}(z)` L224 这些同名字符）。本轮按"照排不改"处理：只换排版体例，符号与下标一律按 deck 原文，未向 LeJEPA 的 λ 或 MD 的 `L_{\mathrm{pred}}` 形式对齐。另外 MD 的另外三条 LaTeX（I-JEPA 的 $\frac{1}{M}\sum\|P(\hat s_y(i))-\mathrm{sg}(s_y(i))\|_2^2$、V-JEPA 的 $\frac{1}{M}\sum_k\|P(\hat s_k)-s_k\|_1$、LeJEPA 的 $L=\lambda\mathrm{SIGReg}(z)+(1-\lambda)L_{\mathrm{pred}}$）在 deck 里**只以散文出现**（"损失 = 预测表示与目标表示的 L2（Eq 1）"、"损失 = L1 + stop-grad + EMA 0.998→1.0（Eq 1）"），从未以伪文本表达式出现，故**没有**把它们塞进页面——那等于新增正文。若作者希望现场板书这三条，请另行授权加行。
- **刻意保留为文本的候选（5 个 run，判定顺序：引用/单位/排版符号 → 可求值表达式）**：① 卡片标题与装饰性分隔点（扫描器只给 `product` 标签）`旁支 A · VL-JEPA：预测连续嵌入，而不是逐 token 生成`、`旁支 B · LeJEPA：把塌缩变成一道 1D 统计检验`、`旁支 C · INTACT：共享意图-动作算子，Direct 免搜索`（文件号 11/12/13，放映第 10/11/12 页）——这里的 `·` 是排版点不是乘号，三张旁支标题必须同一种体例；② 玩具算术结果行 `表示 L2 = 0.50；像素 MSE = 0.03`（文件号 3＝第 3 页）——MD 对应式 `L=1.50/3=0.50` 也写在正文里，`L2`/`MSE` 是指标名不是符号；③ 分辨率模板 `视频 64f/384²，图像 512²` 与 `ViT-B 80M / ViT-L 300M`（文件号 8＝第 8 页）——§3 维度模板保持文本，且该页没有任何公式，不会形成两种体例；④ 同页其余散文符号与超参标签（未列入扫描器候选）：`L_ctx：…（Eq 3）`、`EMA 0.996→1.0`、`T=15`/`T=2`、`τ=1 s`、`λ=0.05、2 视图、8 切片`（MD 也把它写在 `$…$` 之外）、`7/7 协议`、`18.03M + 2.91M`；⑤ 引用与来源行 `Eq 1`、`Table 7`、`Fig 3`、`§3.2`、`arXiv:…` 与路线图箭头 `I-JEPA → V-JEPA → …`。**表格单元格：本包 0 个 `<a:tbl>`，硬边界未触发**；`<a:fld>` 亦为 0，故无页码域风险。
- **工具链限制（未改共享脚本，两条均实测复现）**：(a) `M.acc` 本轮**不可用**——deck 的帽子是**预组合 U+E2（â）**而非组合符，且 `flatAll()` 刻意只在 `m:naryPr` 下读 `m:chr`（`m:accPr` 的 `m:chr` 序列化在 `m:e` 之前），因此结构性帽子会让 Choice 少一个字符：以 `M.acc(M.t("a"),{chr:"\u0302"})` 试跑得到 `!! slide16 Choice/Fallback text drift @295 / choice "…‖Pa;sk,zk-zg‖1…" / fallbk "…‖Pâ;sk,zk-zg‖1…" — DO NOT INSTALL`，故保留原字符 `M.t("â")`。(b) 范数竖线**不能**写成 `m:d` 的 `begChr/endChr`——`asciiFold` 剥 `(){}|^_/` 但不剥 U+2016，以 `{beg:"‖",end:"‖"}` 试跑得到 `drift @293 / choice "…最小化Pâ;sk,zk-zg…" / fallbk "…最小化‖Pâ;sk,zk-zg‖1…"`，故两侧竖线用 `M.raw("‖")` 字面 run、下标 `1` 挂在收尾竖线的 `m:sSub` 上（代价：竖线不随内容自动伸缩）。(c) `--scan` 漏掉了本轮最该转的一条：`slide16` 的 Q4 整行被 `REJECT` 的 `eqcite`（含 "Eq 5"）判成文献引用，且 U+E2 不在 STRONG `accent` 类里，所以 8 条候选里没有它——按参考文档"扫描器只是筛子，最终判断由作者对照 MD 的公式清单做"手工补入；`N=3` 与 `λ_sig·SIGReg` 也是靠 `--filter`/全文 dump 复核的。**未修改 `.qoder/skills/**` 任何脚本。**
- **校验命令与结果尾部**：
  - `deck-guard.mjs --deck JEPA-sharing.pptx`（改前）→ `native equations: 0; mc:AlternateContent groups 0, fallback-blank 0` / `pseudo-formula runs: 8` / `baseline: slides=16 media=11 eqs=0 notes=16` / `CLEAR no native equations in the package`。
  - `math-inject.mjs --deck … --scan` → `per slide: p3=1 p8=1 p11=1 p12=1 p13=4` / `candidate runs: 8`。
  - 干跑 `math-inject.mjs --deck … --map math-map.mjs` → `OK slide13 eqs=4 "任务专属 Forward 预测器 / 局部意图 / 世界损失"`、`OK slide16 eqs=1 "CEM 在优化什么"`、`xml well-formed: all 76 parts`、`equations per slide: slide13=4 slide16=1`，**无任何 `!!`**，无 ambiguous / not-found / 无 `<p:sp>` 宿主等问题。
  - 试写副本 `--out %TEMP%/jepa-test.pptx` → `wrote …jepa-test.pptx (1628127 bytes, read-back verified, 5 equations)`；对该副本 `--verify` → `equations per slide: slide13=4 slide16=1` / `no prose drift between Choice and Fallback`。
  - 安装 `--install --backup …/JEPA-sharing_bak_1.pptx`（备份位原本空闲，未占用 `_2`）→ `installed over …JEPA-sharing.pptx; backup at …JEPA-sharing_bak_1.pptx; equations now on disk: 5`。
  - 安装后 `--verify` → `equations per slide: slide13=4 slide16=1` / `no prose drift between Choice and Fallback`。
  - `pptx-zip.mjs verify "…JEPA-sharing.pptx"` → `verified 102 entries, 16 slides, 11 media`（与改前同为 102 条目，顺序沿用原包、无反斜杠条目名；此处 11 已排除零字节目录项 `ppt/media/`，与 validator 的 `11 embedded media file(s)` 一致）。
  - `deck-guard.mjs`（改后）→ `native equations: 5 (13:4 16:1); mc:AlternateContent groups 2, fallback-blank 0` / `pseudo-formula runs: 5` / `baseline: slides=16 media=11 eqs=5 notes=16` / **`HARD BLOCK`**：本 deck 此后**禁止**任何 office MCP 写入 + `save_document`，否则 5 个公式全被静默删除。
  - `math-proof.mjs --deck … --out .tmp-eqproof/jepa --per-sheet 6` → `JEPA-sharing: 5 native equation(s) across 2 slide(s) -> 1 sheet(s)` / `empty-flatten equations: none`，产物 `math-proof-1.png` 已逐张目视核对，见下条。
  - 结构抽查 `slide13.xml`/`slide16.xml`：`<a14:m>` 均为同一 `<a:p>` 内 `<a:r>` 的兄弟节点（`</a:r><a14:m>` 与 `</a14:m><a:r>` 接缝 8 与 2 处，恰为 4+1 个公式的两端）；`m:r` 19+14 个全部继承宿主 `sz="1500"` / `sz="1450"` 与卡片色 `14213D`；正体 run 带 `<m:rPr><m:sty m:val="p"/></m:rPr>`（10+6 个）；`m:*Pr` 以 `<m:ctrlPr>` 结尾的比例 7/7 与 5/5；每页仅 1 个 `mc:AlternateContent` 组（同 shape 不重复包裹），`mc:Fallback` 保留改写前全文（含 `N=3`、`z_{s+1}−z_s`、`sg(z_g)`、`‖P(â;…`）。本包无 `a16:creationId`（程序化写手产物），Choice/Fallback 复用同一 `p:cNvPr id/name`（`6:TextBox 6`、`5:Shape 5` 各出现两次）。
- **proof 图目视确认（内容与结构）**：5 条全部核对——(1) `N = 3` 斜体 N、等号、数字齐；(2) `z_{s+1} − z_s` 下标嵌套在 `m:sSub` 内、`+1` 落在下标位、U+2212 减号存在；(3) `sg(z_g) − z_s` 的 `sg` 为正体、括号完整、`z_g`/`z_s` 下标不串位；(4) `λ_sig · SIGReg` 的 λ、正体下标 `sig`、中点 `·`、正体 `SIGReg` 均无缺字；(5) `‖P(â;s_k,z_k) − z_g‖_1` 的**双侧双竖线都在**、`â` 的帽子在浏览器 MathML 渲染里可见、`s_k`/`z_k`/`z_g` 下标与收尾 `‖₁` 均正确、无多余操作数。`empty-flatten: none` 说明没有躺平在基线上的空公式。**未能证明的**：Cambria Math 在 PowerPoint 里对预组合 U+E2 的字形配对（proof 用的是浏览器数学字体，非 Cambria Math），以及字面 `‖` 不随 `P(…)` 高度伸缩的观感。
- **未做的检查（重要）**：**未做整页 PPTX 版式渲染**（full-slide PPTX layout not rendered）——本机没有 headless PPTX 渲染器，proof 图是浏览器里对单条 `<m:oMath>` 的重排，只能证明**公式内容与结构**，不能证明"公式在 15pt 卡片里没有把行盒顶出去"。本轮无分式、无积分/求和，故不涉及 `m:type="lin"` 与 `m:limLoc` 的行高风险；但公式都嵌在**已接近满行的中文要点句**里（`slide13` 三条 bullet 各 52–55 字、`slide16` 的 Q4 单 run 111 字），请在 PowerPoint 里眼检放映第 **12** 页（旁支 C · INTACT，四条 bullet 的行高与 `sg`/`λ_sig` 的正体观感）与放映第 **15** 页（追问备份 2 的 Q4 行，重点看 `â` 帽子贴合与 `‖ ‖₁` 是否被折行拆开）。
- **语义校验复跑**：`validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/JEPA"` → `Summary: 0 failure(s), 5 warning(s)`；`OK: EQ: JEPA-sharing.pptx has 5 native equation(s) on slide(s) 13=4 16=1`；`OK: DENSITY: JEPA-sharing.pptx has no slide over 1400 body chars, no run over 260 chars, no sub-12pt long run (9498 body chars over 16 slides)`；`OK: BASELINE`（写入下方基线行后复跑）。三条 `WARN [EQ]` 分别是刻意保留的 5 个残留伪文本 run（`3=1 8=1 11=1 12=1 13=1`，即上文 ①–③ 各类）、5 个公式属 `mc:Choice` 独有（MCP 写入即删）、以及本轮之前 REVIEW.md 未提及原生公式；`WARN [VISUAL]` 为既有的整页预览未做披露。
- **产物与回滚**：交付文件 `JEPA-sharing.pptx` 1,628,127 B（改前 1,708,815 B，仅 `ppt/slides/slide13.xml`、`slide16.xml` 两个部件内容变化，其余 100 个条目逐字节相同、条目顺序沿用原包）；改前原件保存为 `JEPA-sharing_bak_1.pptx`。回滚＝把备份改名为 `JEPA-sharing.pptx`；重做＝`node .qoder/skills/paper-sharing-prep/scripts/math-inject.mjs --deck JEPA-sharing.pptx --map math-map.mjs --install --backup JEPA-sharing_bak_2.pptx`，AST 与判据全部在 `math-map.mjs` 内可审。临时件：`%TEMP%/jepa-test.pptx`（试写副本）与 `.tmp-eqproof/jepa/`（proof 图）、`.tmp-eqproof/jepa-exp/`（帽子/竖线两次反例试验）保留在仓库外的 scratch 目录，未进入 deck 目录。

<!-- baseline: slides=16 media=11 eqs=5 notes=16 -->
