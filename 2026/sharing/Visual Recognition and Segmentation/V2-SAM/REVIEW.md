# V²-SAM 分享材料评审与备课记录（按 paper-sharing-prep 重建）

> 论文：V²-SAM: Marrying SAM2 with Multi-Prompt Experts for Cross-View Object Correspondence（arXiv:2511.20886v2，19 页，PDF：`papers/arxiv-2511.20886.pdf`）。
> 本记录先于写稿与画图完成：先做原文全量清点、Claim–Evidence 论证图、论文类型路由、费曼备课蓝图和分层 Deck 计划，再生成双语 MD、双语 SVG 与 14 页原生 PPTX。
> 事实源：原始 PDF 正文 + supplementary（Table 1–11、Fig. 1–14、Eq. 1–8）。旧版 `bak/V2-SAM-20261215/` 仅作交付质量对照，不作为事实稿源；本轮未联网检索，无 `[外部补充]`。

## 原文全量清点

### 1. 图（正文 Fig. 1–6 + Supplementary Fig. 7–14）

| 编号 | PDF 位置 | 原文内容与关键证据 | 抽取/落点 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- |
| Fig. 1 | p.1 | SAM 路线对比：(a) Vanilla SAM 无结果 / (b) Ref-SAM 选错 / (c) V²-SAM 正确；动机直觉图 | 已裁 `assets/src-fig1-sam-variants.png`（900×636） | 前因后果；问题现场 | slide 2 |
| Fig. 2 | p.3 | V²-SAM 总览：V2-Anchor 与 V2-Visual 两路提示、三个 Mask Decoder 专家、右下 PCCS；虚线为训练监督 | 已裁 `assets/src-fig2-v2sam-overview.png`（1039×491） | 核心洞察；模块总览 | slide 4、5（重绘） |
| Fig. 3 | p.4 | VPMatcher 结构：Feature Mapping Branch 与 Structural Mapping Branch（Mask Prior、FiLM、Mask Encoder/Decoder） | 已裁 `assets/src-fig3-vpmatcher.png`（900×556） | V²-Visual 机制 | slide 7 |
| Fig. 4 | p.8 | 专家场景偏好雷达图/胜率；只统计专家 IoU 差 >0.3 的样本；Anchor 在 Cooking/Health 强，Visual 在 Basketball/Music 强，Fusion 覆盖广 | 已裁 `assets/src-fig4-expert-scenes.png`（900×569） | PCCS 动机与边界 | slide 11 |
| Fig. 5 | p.8 | Ego2Exo 定性案例（锚点/视觉/融合/PCCS） | 已裁 `assets/src-fig5-ego2exo-cases.png`（900×272） | §3.5；附录定性案例 | MD 主图；PPT 追问备份 |
| Fig. 6 | p.8 | Exo2Ego 定性案例 | 已裁 `assets/src-fig6-exo2ego-cases.png`（900×369） | 附录定性案例 | MD；PPT 追问备份 |
| Fig. 7 | p.12 | Supplementary 挑战场景（a 杂乱、b 动态、c 相似外观、d 遮挡）与 overview 标注 | 已裁 `assets/src-fig7-challenges.png`（900×751） | 前因后果；问题现场 | slide 3 |
| Fig. 8 | p.16 | Ref-SAM vs V²-SAM 定性对比：杂乱/相似物体下 Ref-SAM 选错，V²-SAM 正确 | 已裁 `assets/src-fig8-refsam-compare.png`（1482×606） | 附录定性案例 | slide 12 |
| Fig. 9 | p.16 | Ego2Exo 各专家与 PCCS 选择结果案例 | 已裁 `assets/src-fig9-ego2exo-cases.png`（900×385） | §3.5；附录 | slide 11 |
| Fig. 10 | p.17 | Exo2Ego 各专家与 PCCS 选择结果案例 | 已裁 `assets/src-fig10-exo2ego-cases.png`（900×448） | 附录 | MD；PPT 追问备份 |
| Fig. 11 | p.17（4.4 分析） | PCCS 共识距离分析（Ego2Exo）：各专家预测与查询掩码标注位置的 L2 距离，说明 PCCS 选点更接近标注空间 | 未单独裁图（半尺寸页渲染清晰度低；机制与代表案例已由 Fig. 4、Fig. 9、Fig. 10 和 Table 10 支撑） | 附录“补充分析”文字清点 | 不占主线；PPT 追问备份可口头引用 |
| Fig. 12 | p.18 | PCCS 共识距离分析（Exo2Ego） | 同上，未单独裁图并注明原因 | 附录“补充分析”文字清点 | 不占主线；PPT 追问备份可口头引用 |
| Fig. 13 | p.18 | HANDAL-X 定性案例（小目标、长条工具、跨视角） | 已裁 `assets/src-fig13-handal-cases.png`（900×522） | 跨数据集与案例 | slide 13 |
| Fig. 14 | p.19 | DAVIS-17 定性案例（铰接运动、遮挡、多样类别） | 已裁 `assets/src-fig14-davis-cases.png`（1043×523） | 跨数据集与案例 | slide 13 |

### 2. 表（Table 1–11 逐表、逐行核对）

| 编号 | PDF 位置 | 逐行/关键内容 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- |
| Table 1 | p.6 | Ego-Exo4D Correspondences v2 测试集主表 11 行：PSALM/CMX/XSegTx/XMem/XMem+XSegTx/Ref-SAM*/ObjectRelator/O-MaMa(k-NN)/O-MaMa/V²-SAM Single/Multi；V²-SAM Multi Ego2Exo 46.3（Cont.A 0.616, Loc.E 0.056），Exo2Ego 49.6（0.575, 0.078），Total-IoU 48.0，Total Param 543.4M / Train Param 15.3M；O-MaMa 43.4 | 总账与代价（全表） | slide 12 |
| Table 2 | p.6 | DAVIS-2017 val（20 frame gap）J&Fm/Jm/Fm 8 行：SiamMAE 60.7/58.4/62.9；CrocoV2+Cont 40.0/37.4/42.5；Probabilistic Warp Consistency 42.9/42.6/42.7；DINO ViTs/8 64.5/61.6/67.5；DINO ViTb/8 66.4/63.7/69.2；DINOv2+Reg 62.1/59.6/64.8；PCC 70.2/67.8/72.7；V²-SAM 78.8/76.5/81.0 | 跨数据集与案例（全表） | slide 13 |
| Table 3 | p.6 | HANDAL-X 零样本迁移 7 行：XSegTx 1.5；SEEM 2.5；PSALM 14.2；PSALM (Ego-Exo4D) 39.9；ObjectRelator 42.8；V²-SAM Single 66.4；Multi 77.2 | 跨数据集与案例（全表） | slide 13 |
| Table 4 | p.7 | 单专家消融：Anchor 去掉 V2-Anchor 0.8/2.1/1.5 vs 完整 38.7/41.6/40.1；Visual 去掉 V2-Visual 1.0/5.0/3.0 vs 完整 36.2/46.6/41.4（Ego2Exo/Exo2Ego/Total） | §3.2、§3.3 证据；角色审阅 | slide 6、8、9；fig2/fig3 |
| Table 5 | p.8 | 专家组合 5 行：A 38.7/41.6/40.1；B 36.2/46.6/41.4；C 44.5/47.3/45.9；A+B 42.7/48.2/45.5；A+B+C 46.3/49.6/48.0；A+B 使 Ego2Exo 38.7/36.2→42.7 | §3.4 证据；总账 | slide 9、10、12；fig2 |
| Table 6 | p.13 | 数据集统计：Ego-Exo4D Ego2Exo Train 110K pairs/523K masks/~28 classes，Test 41K/200K/~35；Exo2Ego Train 123K/567K/~29，Test 47K/219K/~35；HANDAL-X 39K/78K/17 与 13K/26K/17；DAVIS-17 2.8K/12.7K/8 与 1.4K/5.3K/5 | 数据集与复现 | MD 附录；PPT 追问备份 |
| Table 7 | p.13 | 训练超参：batch/device 16，grad accum 4（effective 64），24 epochs，val every 2 epochs，AdamW，lr 4e-5，betas (0.9,0.999)，wd 0.05，grad clip 1.0，bfloat16，warmup ratio 0.05，cosine；8×H-series GPU，inference batch 1 | 复现与边界 | MD 附录；PPT 追问备份 |
| Table 8 | p.14 | 模型设置：backbone SAM2；decoder SAM2 decoder（trainable）；Encoder1 SAM2 encoder；Encoder2 DINOv3 encoder；pretrained SAM2；resize 1024；point-sampled supervision Yes；BCE 2.0；Dice 0.5（sigmoid + naive Dice） | §3.1/§3.3 实现；复现 | MD 附录；PPT 追问备份 |
| Table 9 | p.14 | Anchor 点数消融：1 pt 38.7/41.6，5 pts 32.2/26.1，10 pts 28.7/18.3，30 pts 21.8/18.5；越密越差 | §3.2 证据 | slide 6；fig3 |
| Table 10 | p.15 | PCCS 选择器 4 行：A+B Cycle-Mask 42.60/46.73，620 ms，2188.58 GF；Cycle-Points 42.71/48.17，510 ms，2173.58 GF；A+B+C Cycle-Mask 46.27/49.43，820 ms，2207.13 GF；Cycle-Points 46.31/49.61，760 ms，2184.63 GF；正文 +1.4 = 48.17−46.73=1.44；省 110 ms | §3.5 证据；代价 | slide 10；fig5 |
| Table 11 | p.15 | 逐行：行1 Semantic+Spatial+Ls 34.19/45.16/39.68；行2 Semantic+Lv 34.98/46.46/40.72；行3 双映射+Lv+Ls 36.17/46.63/41.40；行4 +V2-Anchor 44.51/47.29/45.90；相对增益 +30.2%/+4.7%/+15.7% 以行1 39.68 为分母；行同时切分支与损失 | §3.3 证据；口径 | slide 8、9；fig4 |

### 3. 公式、设置与外部补充

| 项目 | PDF 位置 | 原文内容 | MD 落点 | PPT/配图 |
| --- | --- | --- | --- | --- |
| Eq. 1 | p.3 | 冻结 DINOv3 patch 余弦相似度匹配矩阵 H；前景 patch i 到目标 patch j，j*=argmax | §3.2 | slide 6；fig3 |
| Eq. 2 | p.4 | 贪心点分层：保留与已选点最小距离 > τ 的点；正文另称质心点 | §3.2 | slide 6；fig3 |
| Eq. 3 | p.4 | MaskP 池化得 v_q、v_t；v_t 仅训练监督 | §3.3 | slide 7–8；fig4 |
| Eq. 4 | p.4 | 结构映射：m̃ = m_prior⊙(1+tanh γ)+β+F_mask(Mq)，F_dec 上采样得 M̂_c，再池化 v'_c（原文写 φ(Iq)，忠实标注） | §3.3 | slide 7–8；fig4 |
| Eq. 5 | p.4 | 总损失三项：λ1 Lv + λ2 Ls + λ3 Lm；权重 1:1:10；前 4K 步 λ1=100 | §3.3 | slide 8；fig4 |
| Eq. 6 | p.4 | 双向对称对比损失（余弦 sim，温度 τ，batch 内 N 个样本） | §3.3 | slide 8；fig4 |
| Eq. 7 | p.4 | 掩码损失 Lm = CE + Dice；补充 Table 8 给 BCE 2.0 / Dice 0.5 | §3.3 | slide 8；fig4 |
| Eq. 8 | p.5 | PCCS 反投影：P_k^{t2q}=V²-Anchor(I_t, I_q; M̂_t^k)，选平均 L2 距离最小候选 | §3.5 | slide 10；fig5 |
| 训练/推理边界 | Sec. 3.1、3.4 | SAM2 encoder、DINOv3、V2-Anchor、PCCS 冻结/免训练；仅 VPMatcher 与 Visual/Fusion decoder 可训练；推理无 Mt | 核心洞察；复现 | slide 4、5、14 |
| 外部补充 | 全文 | 本轮未联网检索；背景仅来自 Intro / Related Work / 原图，无 `[外部补充]` 来源 | 前因后果卡 | slide 3 |
| 复现资料 | 摘要/目录条目 | 代码 https://github.com/jaychempan/V2-SAM（MIT，目录条目记录）；本轮未运行代码，不把目录元数据写成实验事实 | 复现与边界 | 追问备份 |

**清点结论**：主文 + supplementary 的 Fig. 1–14、Table 1–11、Eq. 1–8、训练配置与定性案例均已登记；12 张源图已抽并嵌入双语 MD；Fig. 11–12 为 PCCS 共识距离分析，已说明未单独裁图原因并由文字 + 代表案例覆盖。

## 论证图

| Claim ID | 核心主张 | 证据等级 | 证据锚点 | 能证明 | 不能证明/边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 直接拿查询掩码质心当坐标提示、或直接拿掩码池化查询特征当视觉提示，跨视图对应都会失败 | 直接证据 | Sec. 3.2–3.3；Fig. 1；Table 4 的 Anchor 0.8/2.1/1.5 与 Visual 1.0/5.0/3.0 基线（p.7） | 在论文统一协议下，这两个朴素 SAM2 提示生成器分别只有 Total IoU 1.5 与 3.0，而完整模块到 40.1 / 41.4 | 只证明两种朴素基线失败，不能推出所有单提示路线无效；不隔离数据集难度、分辨率与训练实现差异 | 前因后果；问题现场；§3.2/§3.3 卡点 | slide 2–5 |
| C2 | V²-Anchor 用冻结 DINOv3 前景 patch 余弦匹配 + 贪心距离分层 + 投影，生成 SAM2 原生坐标提示，远优于质心提示 | 直接证据 | Sec. 3.2；Eq. 1–2；Fig. 2–3；Table 4（1.5→40.1）；Table 9（1/5/10/30 pt，p.14） | 同协议下 Anchor 从 1.5 到 40.1（+38.6）；Ego2Exo/Exo2Ego 38.7/41.6；点数从 1 增到 30 两方向单调下降（38.7→21.8、41.6→18.5） | Table 9 未消融 τ、候选顺序、投影网格或 DINOv3 骨干；单点平均最好不等于遮挡/近似干扰下可靠；正文“质心点”与 Eq. 2 稀疏集合的实现口径未完全说明 | §3.2 五步与 toy；证据 | slide 6；fig3 |
| C3 | V²-Visual 用 VPMatcher 同时预测目标视角外观嵌入与粗结构，而不是拿查询像素硬匹配，从而修正视觉提示 | 直接证据 | Sec. 3.3；Eq. 3–7；Fig. 3；Table 4（3.0→41.4）；Table 11（p.15） | 去掉 VPMatcher 时 Visual 为 3.0，完整为 41.4；Table 11 逐行 39.68→40.72→41.40→45.90；相对 +15.7% 以行1 39.68 为分母 | 各行同时切换映射分支与损失，不是严格单因子因果隔离；未报告两分支独立参数/推理拆分；依赖训练分布与目标掩码 Mt 监督；Eq. 4 文字把重池化写成 φ(Iq) 的符号口径需忠实保留 | §3.3 双分支、toy、证据 | slide 7–8 |
| C4 | 多提示专家提供互补候选，PCCS 以点级循环一致性选择候选，三专家组合优于任一单专家 | 直接证据 | Sec. 3.4–3.5；Eq. 8；Table 5（p.8）；Table 10（p.15）；Fig. 4（p.8） | A 40.1、B 41.4、C 45.9、A+B 45.5、A+B+C 48.0（+2.1 over C）；Fig. 4 显示报告场景中专家各有强项；PCCS 点级 760 ms/2184.63 GF vs 掩码级 820 ms/2207.13 GF | +2.1 是“候选多样性 + 选择器”联合结果，论文未分解；Fig. 4 仅统计专家 IoU 差 >0.3 子集；无绝对拒绝阈值，全错但彼此自洽时仍会强选；Table 10 未给硬件与测量细节 | §3.4–3.5；Table 5/10 证据 | slide 9–11；fig2/fig5 |
| C5 | V²-SAM 在 Ego-Exo4D 主基准、DAVIS-2017 与 HANDAL-X 上取得有竞争力的结果，但并非所有指标或子组第一 | 直接证据 | Table 1–3 与 Sec. 4（p.6） | Ego-Exo4D Total IoU 48.0 vs 最强列出基线 O-MaMa 43.4；单专家 45.9；DAVIS-2017 J&Fm 78.8；HANDAL-X 零样本 77.2；ObjectRelator 37.8 且参数 1587.3M | 只覆盖论文报告的数据集/协议/对照；Loc.E 并非全项第一（Ego2Exo 0.056 差于 O-MaMa 0.033，Exo2Ego 0.078 优于 0.082）；不能概括为“全面 SOTA”或跨任务普遍有效 | 总账与代价；跨数据集 | slide 12–13 |
| C6 | 方案保留冻结主干，可训练参数少；PCCS 点级选择避免第二次掩码解码，但仍有反投影与多专家推理代价 | 直接证据 | Sec. 3.1、3.4–3.5；Table 1（参数列）；Table 10（p.15）；Table 7–8（p.13–14） | 多专家总参数 543.4M / 可训练 15.3M（单专家 531.3M / 7.6M）；A+B+C 点级 760 ms/2184.63 GF，低于掩码级 820 ms/2207.13 GF，精度基本持平（46.31/49.61 vs 46.27/49.43） | 总参数相近不等于推理成本相同；延迟硬件/测量细节缺失，不能外推到其他设备或 batch；PCCS 仍增加反投影开销；可训练参数少来自冻结 SAM2/DINOv3，不是小模型 | 总览训练/冻结；代价与复现 | slide 5、10、13 |

## 论文类型路由

主导类型：新机制/新模块
次导类型：系统/效率
路由理由：论文的核心贡献是为 SAM2 设计原生的跨视图坐标提示（V2-Anchor）、视觉提示（V2-Visual）、多提示专家与免训练点级选择器（PCCS）；摘要/引言贡献声明与 Table 4/5/9/10/11 的单模块与组合消融直接支撑机制主张；参数量与延迟是让方案可用的次要证据，因此次导类型为系统/效率。
证据入口：Sec. 3.1–3.5；Fig. 2；Table 4、5、9、10、11；Eq. 1–8

## 费曼备课蓝图

### 1. 核心机制五问总表

| 核心机制 | 解决卡点 | 人话动作 | 为什么有效（因果链） | 反事实/证据 | 边界与易错点 |
| --- | --- | --- | --- | --- | --- |
| V²-Anchor | F1 在哪：查询掩码质心跨视角失效（Total 1.5） | 冻结 DINOv3 提 patch 特征；只对 Mq 前景 patch 做 Eq. 1 余弦 top-1 匹配；Eq. 2 贪心距离阈值 τ 去掉聚团；投影 Π 到目标图 SAM2 规范坐标，作为点提示送 Prompt Encoder | 无位姿时也能由语义/结构相似的 patch 给出目标图坐标；稀疏高置信点去掉稠密错配噪声；点提示是 SAM2 原生接口，Anchor 专家免训练直接复用预训练 decoder | 反事实：去掉 V2-Anchor 用查询质心，Total 1.5；完整 40.1（+38.6）；Table 9 点数 1→30 两方向单调下降 | 依赖 DINOv3 特征质量；τ/顺序/骨干未消融；单点在遮挡或相似物体下可能一错全错；正文“质心”与 Eq. 2 集合口径需说明 |
| V²-Visual | F2 长什么样：掩码池化查询特征直接跨视角失效（Total 3.0） | Eq. 3 池化 v_q、v_t（v_t 仅训练）；外观分支 p_f=v_q+F_mask(Mq)，交叉注意 α 抑制背景，经 Res-MLP 预测 v̂_c；结构分支用 m_prior 经 Eq. 4 FiLM 调制、F_dec 上采样得 M̂_c，再池化 v'_c；MLP([v̂_c,v'_c]) 成视觉提示 | 不是拿查询像素跨视角硬匹配，而是学习“查询区域 → 目标视角外观/形状”的映射；外观与结构两路互补 | 反事实：去掉 VPMatcher 直接掩码池化，Total 3.0；完整 41.4（+38.4）；Table 11 39.68→40.72→41.40→45.90 | 依赖训练分布与真值 Mt 监督；Table 11 每行多因子同变；推理无 Mt；+15.7% 分母是行1 39.68 而非行3 |
| 三专家 + PCCS | F3 选谁：单专家/C 45.9，多候选缺选择器 | 三个同结构专家各出候选：A 只用坐标提示、V 只用视觉提示、F 融合两者；Eq. 8 用同一 V²-Anchor 把每个候选掩码反投影回查询点，算到查询掩码采样点的平均 L2 距离，选最小者 | 猜对的掩码反投影会落回查询物体附近；猜错的漂远；点级循环一致性免训练、无需第二次掩码解码；专家场景专长互补 | 证据：三种子 A+B+C Total 48.0（比最强单专家 C +2.1）；Table 10 点级 760 ms vs 掩码级 820 ms；Fig. 4 场景分工 | +2.1 未分解候选多样性 vs 选择器；Fig. 4 仅 IoU 差 >0.3 子集；无绝对拒识阈值，全错但自洽仍会选一个；硬件未说明 |

### 2. 可算 toy / 小例子（写稿与画图共用同一组玩具数字）

| 机制 | 可算小例子 | 边界/反事实 | 检查题 / teach-back |
| --- | --- | --- | --- |
| Eq. 1–2 匹配与点分层 | 4×4 网格；前景 q11、q12；H 行最大 q11→t12（0.89）、q12→t23（0.84）；目标两点距离 0.06；τ=0.4：保留 p1，p2 因 0.06≤0.4 被丢，只剩 1 个锚点 | 若把 q21 背景 patch 也拿来匹配会引入额外错点；若 τ=0.01 两点都留，Table 9 显示稠密锚点反而掉点（1 pt 38.7/41.6 → 5 pts 32.2/26.1） | 检查题：为什么锚点从 1 增到 30 精度反而下降？teach-back：让学生用一句话解释 Eq. 2 的 min_{j<i} 条件与贪心顺序 |
| Eq. 4 FiLM 结构调制 | 2×2 先验 [[0.8,0.1],[0.7,0.2]]，γ=0.5，β=0.15；1+tanh γ=1.462；忽略 F_mask 时输出 [[0.8×1.462+0.15=1.32, 0.1×1.462+0.15=0.30],[0.7×1.462+0.15=1.17, 0.2×1.462+0.15=0.44]] | toy 忽略 F_mask(Mq) 加项；真实分支还加回 mask 嵌入；若去掉结构分支只剩外观，Table 11 行2→行3 变化同时伴随 Ls/Lv 配置变化，不能当纯因果 | 检查题：FiLM 的 γ、β 分别是缩放还是平移？为什么要对 mask prior 做逐元素仿射？ |
| Eq. 6 对比损失 | N 个样本、嵌入 d 维；预测 v̂_c 与真值 v_t 的余弦相似度从 0.21 被拉向 0.83，负样本对分母被推远；sim 输出标量，softmax 在 N 个候选上归一化 | 推理时没有真值 Mt，也没有 v_t；v_t 只在训练时作为目标 | 检查题：推理时从哪里得到 v_t？（答案：不需要 v_t） |
| Eq. 8 PCCS 选择 | 查询掩码采样 5 个参考点；三个候选反投影平均距离 d_A=0.21、d_V=0.29、d_F=2.58 → 选 A；距离最小即循环最一致 | 没有绝对阈值：若 d_A=0.21、d_V=0.29、d_F=0.35 但三个候选都错，仍选相对最小的 A；Table 10 的 +1.4 是 48.17−46.73=1.44 的舍入 | 检查题：PCCS 为什么不用训练一个分类器？teach-back：解释“反投影回查询视角”与“掩码级循环解码”的差别 |
| Table 11 口径 | row1 39.68 → row4 45.90；相对 +15.7% 是 (45.90−39.68)/39.68；若用 row3 41.40 作分母只得 10.9% | 每行同时改 Semantic/Spatial 分支与 Lv/Ls 监督，不是单因子隔离；行4 相对行3 的原始差为 +4.50 | 检查题：+15.7% 的分母是哪一行？（row1 39.68）若写 10.9% 错在哪？ |

### 3. 前因后果卡（含 [论文原文] / [讲者推断] 标注）

| 环节 | 内容 |
| --- | --- |
| 旧范式是什么 | [论文原文] Related Work 将现有方法分两类：匹配式（matching-based，如 O-MaMa、DOMR）先分割再匹配外部掩码提案；可学习模型式（learnable model-based，如 ObjectRelator）端到端学跨视图分割。V²-SAM 属第二类，但改写 SAM2 的提示接口。 |
| 为什么当初合理 | [论文原文] 传统上跨视图对应被当作“分割 + 匹配”：先得到候选掩码，再靠外观/特征匹配，模块清晰、可复用强分割模型；端到端路线则用视觉-文本条件学习跨视图映射。 |
| 什么条件下暴露瓶颈 | [论文原文] 匹配式受外部提案器限制学习与泛化；Ref-SAM 这类视觉提示生成器缺少显式坐标点，在严重外观变化/杂乱/相似物体下会选错（Fig. 1b、Fig. 8），也丢掉 SAM2 原有定位优势；直接把查询坐标贴到目标图不可行。[讲者推断] 真实跨视角还存在相机运动、遮挡与尺度变化，纯外观匹配容易被相似物体带偏。 |
| 本文改写哪个假设 | [论文原文] 不再把跨视图信息塞进一个融合头；保留 SAM2 encoder/prompt encoder/mask decoder、丢弃 memory，把跨视图线索拆成 SAM2 原生的两种提示（坐标 + 视觉），再用多专家与后验选择处理场景差异。 |
| 为什么是现在可行 | [讲者推断] SAM2 的 prompt encoder 与强分割能力、DINOv3 的 patch 级空间特征都已开源；不改主干只造提示的路线在工程上可行。论文未做时间线论证，此条为讲者推断。 |
| 证据入口 | [论文原文] Fig. 1（p.1）、Fig. 2（p.3）、Fig. 3（p.4）、Table 1（p.6）、Table 4–5（p.7–8）、Table 9–11（p.14–15）、Fig. 4–6（p.8）、Fig. 8–14（p.16–19）。 |

### 4. 课堂可视化设计（原理 + 实验设计）

- **几何/空间原型**：`fig3-v2-anchor` 的 4×4 patch 网格 + 余弦矩阵 + 目标点集 + τ 贪心筛选；`fig5-pccs` 的查询掩码网格、反投影点集与距离条；均带坐标、数值与前后变化，不是文本框。
- **数学/数值原型**：`fig4-v2-visual` 的 FiLM 2×2 数值流（[[0.8,0.1],[0.7,0.2]] → [[1.32,0.30],[1.17,0.44]]）、注意力 0.21→0.83 对比学习；`fig1-overview` 的维度链 φ(Iq)∈ℝ^(F×Hq×Wq) → H∈ℝ^((HqWq)×(HtWt))。
- **实验设计原型**：`fig2-evidence` 与各证据页统一按“假设 → 干预 → 对照 → 指标 → 反事实/Δ → 口径边界”呈现；明确 Table 11 +15.7% 分母=行1 39.68、Table 10 +1.4=1.44 舍入、Fig. 4 只统计 IoU 差 >0.3 子集。
- **时长节奏**：0–2 分钟旧范式与任务；2–3 分钟一句话 + 原总览 + 重绘总览；3–6 分钟 Anchor；6–9 分钟 Visual；9–11 分钟 PCCS/专家组合；11–13 分钟主结果与跨数据集；13–14 分钟补充案例与代价；14–15 分钟收束与讨论。
- **板书顺序**：先画三行“where / what / which”对应 1.5→40.1、3.0→41.4、45.9→48.0；再画 Eq. 1/2 的网格匹配与贪心筛选；接着画 Eq. 4 的 2×2 FiLM 数值流与 Eq. 6 拉近/推远；最后画 Eq. 8 的反投影闭环与 Table 10 延迟对比。

## 分层 Deck 计划

核心收获：
1. 跨视图对应的瓶颈不是“SAM 分割不够强”，而是 SAM2 的原生提示接口在目标视角缺可靠坐标与外观；两种朴素提示只得到 1.5 / 3.0 Total IoU（C1）。
2. 两个提示各解一个缺口：V²-Anchor 用冻结 DINOv3 的稀疏坐标锚点回答“在哪”（1.5→40.1），V²-Visual 用 VPMatcher 预测外观与粗结构回答“长什么样”（3.0→41.4），且各有消融与 toy 机制（C2–C3）。
3. 专家各有场景专长；三专家给候选，PCCS 用免训练点级循环一致性选择（45.9→48.0），代价是 15.3M 可训练参数与 760 ms 推理；主结果有竞争力但非每项第一（C4–C6）。

主线（现场 15 分钟，14 页全部作为主线；按 4 段循环：问题→机制→证据→边界）：

| 页码与时间 | 段落/标题结论 | 核心内容 | Claim / 视觉锚点 | 讲者动作与检查题 |
| --- | --- | --- | --- | --- |
| slide 1；0–0.5 分钟 | 封面：48.0 Total IoU，但每个数字先回答在哪/长什么样/选谁 | 标题、V²-SAM 一句话、48.0 vs 43.4、15.3M / 760 ms 大数字 | C5–C6；大字 + 三色提示路径图 | 开场先问：看不到目标物，SAM2 缺什么提示？ |
| slide 2；0.5–2 分钟 | 旧路线不是不努力，而是没有跨视图提示接口 | 原 Fig. 1 三路线对比（Vanilla 无结果 / Ref-SAM 错 / V²-SAM 对）；1.5/3.0 失败基线 | C1；`src-fig1` | 指 Fig. 1(b) 问：Ref-SAM 有 visual reference 为什么还错？ |
| slide 3；2–3 分钟 | 跨视图三卡点：坐标错、外观变、候选没人选 | 任务定义 Iq/Mq→It；原 Fig. 7 四类难点；F1/F2/F3 三个可验证数字 | C1；`src-fig7` | 板书三行 where/what/which；teach-back：质心为何不能直接贴目标图？ |
| slide 4；3–4 分钟 | 原总览：两路提示 → 三专家 → PCCS，训练只动两处 | 原 Fig. 2 逐块读；冻结/可训练清单（SAM2 encoder、DINOv3、Anchor、PCCS 冻结；VPMatcher+Visual/Fusion decoder 可训练） | C1、C6；`src-fig2` | 问：训练时为何需要 Mt？推理时还需要吗？ |
| slide 5；4–5 分钟 | 重绘总览：把论文机制压缩成一张可讲的流程图 | 重绘 fig1：两条提示路线、三专家、PCCS 反投影与 toy 距离 0.21/0.29/2.58 | C4；`fig1-overview-en`（EN SVG 2× PNG） | 沿图指 P_anchor/P_visual 进入哪一类专家；过渡到 F1 |
| slide 6；5–7.5 分钟 | Anchor：不需要位姿和训练，稀疏 patch 锚点也能定位 | 原图 fig3：4×4 网格、H 行最大、τ=0.4 只留 1 点；Table 4 1.5→40.1；Table 9 1→30 点单调降 | C2；`fig3-v2-anchor-en`（toy + 证据） | 手算 toy：p2 距 p1=0.06 ≤0.4 被丢；检查题：点越多为何越差？ |
| slide 7；7.5–8.5 分钟 | Visual：不再硬匹配查询像素，而是预测目标外观与粗结构 | 原 Fig. 3 VPMatcher；Feature Mapping（交叉注意+Res-MLP）与 Structural Mapping（Mask prior+FiLM+F_dec）；v_t 仅训练 | C3；`src-fig3` | 问：k/v 来自查询特征还是目标特征？为什么这样设计？ |
| slide 8；8.5–10 分钟 | Visual toy 与消融：FiLM 数值流 + 逐行 39.68→45.90 | 重绘 fig4：FiLM 2×2 toy、Eq.5–7 损失；Table 4 3.0→41.4；Table 11 四行与 +15.7% 口径（分母行1 39.68） | C3；`fig4-v2-visual-en` | 检查题：+15.7% 分母是哪一行？为什么不能用行3 41.40？ |
| slide 9；10–11 分钟 | 证据总账：两个提示修好后都到 ~40，但组合不是线性相加 | 重绘 fig2：Table 4 双柱 1.5→40.1、3.0→41.4；Table 5 A/B/C/A+B/A+B+C（45.5<45.9，48.0）；Table 11 口径 | C2–C4；`fig2-evidence-en` | teach-back：A+B 45.5 为什么低于 C 45.9？+2.1 归因给谁？ |
| slide 10；11–12.5 分钟 | PCCS：让候选反投影回查询视角自证，选循环距离最小者 | 重绘 fig5：查询网格 + 反投影点 + d_A=0.21/d_V=0.29/d_F=2.58；Table 10 点级 vs 掩码级（760 vs 820 ms，2184.63 vs 2207.13 GF）；+1.4=1.44 舍入 | C4、C6；`fig5-pccs-en` | 检查题：若三个专家都错但自洽，PCCS 会怎样？无拒识阈值是边界 |
| slide 11；12.5–13.5 分钟 | 专家分工与案例：没有全场景最强单专家，选择器才有价值 | 原 Fig. 4 场景雷达（仅 IoU 差 >0.3 子集）+ 原 Fig. 9 Ego2Exo 案例（Anchor/Visual/Fusion/PCCS） | C4；`src-fig4` + `src-fig9` | 问：Fig. 4 的 >0.3 子集口径会夸大差异吗？ |
| slide 12；13.5–14.5 分钟 | 主结果：48.0 vs 43.4，但不是每个指标都第一 | Table 1 关键行与参数：V²-SAM Multi 46.3/49.6/48.0；Single 45.9；O-MaMa 43.4；ObjectRelator 37.8；Loc.E 非全项第一；15.3M 可训练；原 Fig. 8 定性对比 | C5–C6；`src-fig8` + 大数字 | 指出 Loc.E 0.056 vs O-MaMa 0.033；不说“全面 SOTA” |
| slide 13；14.5–15 分钟 | 跨数据集与代价：泛化不差，但 760 ms 是真实成本 | DAVIS-2017 J&Fm 78.8（图 fig14）；HANDAL-X ZSL 77.2（图 fig13）；Table 10 延迟/FLOPs；硬件未报告 | C5–C6；`src-fig13` + `src-fig14` | 问：15.3M 可训练参数能否等同部署便宜？为什么不能？ |
| slide 14；收束 1 分钟（总计 15 分钟节奏） | 三句话 + 三个可证伪讨论题 | 收束：两提示 + 三专家 + PCCS；边界：τ/顺序未消融、无绝对拒识、硬件缺失；讨论：拒识阈值、换小骨干、PCCS 迁移 | C1–C6；三行大字/问题卡 | 留讨论：给 PCCS 加绝对阈值能否测拒识？留 30 秒 teach-back 复述 |

追问备份（当前 PPTX 14 页全部为主线，未单列 backup 页；以下材料保留在 MD/REVIEW，现场追问可口头展开或临时追加在 slide 14 之后，不计入 15 分钟主线）：
- Table 11 四行原始配置与 +15.7% 分母口径（见 MD §3.3 与附录）；Table 9 点数四列与 Table 10 选择器四行（MD §3.2、§3.5）。
- 数据集统计 Table 6、训练超参 Table 7、模型设置 Table 8（MD 复现与附录）。
- 额外定性案例：Main Fig. 5–6、Suppl. Fig. 8/10/13/14 与 Fig. 11–12 共识分析文字清点（MD 附录；PPT 仅主线选 Fig. 4/8/9/13/14）。
- 边界与失败案例：τ/顺序未消融、PCCS 无绝对阈值、硬件事宜缺失、Eq. 4 符号口径（MD 边界与五角色审阅）。

课后附录（不占现场时间，完整保留在 MD / REVIEW）：
- Table 1–11 全量数值、指标方向与口径注释（Total-IoU 为两方向平均；Loc.E 越低越好）。
- Eq. 1–8 全文、符号表、训练/推理差异（推理无 Mt/v_t）。
- Fig. 1–14 清点、12 张已抽源图与 Fig. 11–12 未单独抽图原因。
- 许可证/代码地址、复现风险（未运行代码）、三问讨论与一页速查。

## 五角色审阅记录

| 角色 | 主动找茬发现的问题 | 修改与证据 | 结论 |
| --- | --- | --- | --- |
| 基础较差的学弟 | 第一遍听不懂“prompt encoder 吃什么”“为什么质心不能直接用”；看到 Total-IoU 45.9→48.0 容易误以为 +48%；不清楚 k/v 来自哪幅图 | 在问题现场用厨房/远端相机贯穿例子；§3.1 补 SAM2 提示接口人话与冻结/可训练表；fig1/fig3/fig5 用同一 toy 网格与点集；明确 Total-IoU 是绝对点数、相对提升需标基线；§3.3 写明 k/v=Wk,Wv φ(Iq)；每节结尾加 1 句过渡与 1 个检查题 | 修改已落实，通过 |
| 导师 | 容易把三个模块讲成堆砌；只看 48.0 会把 SOTA 当创新；“15.3M 可训练参数”可能被误读为部署便宜；缺少可证伪 follow-up 与隐含假设 | 用 C1–C6 论证图把“问题定位/机制/证据/边界”分开；明确真正新意是 SAM2 原生跨视图提示接口与点级循环选择，三专家偏系统组合；增加 follow-up：PCCS 拒识阈值、τ/顺序/骨干敏感性、迁移到自有分割模型；把参数量与 760 ms 推理成本分列；标出“质心 vs 稀疏集合”等隐含假设 | 修改已落实，通过 |
| 原作者（事实忠实度） | 第一版论证图遗漏 Table 11 相对增益分母；Table 10 正文 +1.4 与精确差 1.44 易混；Fig. 4 仅 IoU 差 >0.3 子集；Loc.E 并非全项第一；Eq. 4 原文重池化写成 φ(Iq) 的符号口径需保留而不擅自改写；正文“质心点”与 Eq. 2 稀疏集合需并列说明 | 在 REVIEW/MD/SVG 中同时写“+15.7% = (45.90−39.68)/39.68，分母行1 而非行3”；Table 10 标 +1.44≈+1.4；Fig. 4 标 IoU 差 >0.3 子集；Table 1 明确 Loc.E 非全优；Eq. 4 忠实保留 φ(Iq) 并标原文符号；Eq. 2 说明正文质心表述与 Table 9 1 pt 默认；全部数字照 PDF Table 1–11 抄录；未联网无外部补充 | 修改已落实，通过 |
| UI 设计师（presentation 效果） | 上一版文字卡片堆叠、方法页无实质图；图内公式与 toy 容易重叠；颜色语义不统一；方法页与消融页隔开 | 重建 5 组双语 SVG（1280×720 统一蓝/青/橙/紫语义：坐标蓝、视觉青、问题/警示橙、选择紫）；每张 SVG 有轴/网格/toy 数值/前后变化；fig3/fig4/fig5 把机制与 Table 4/9/11/10 放在同一配图或紧邻页；PPT 14 页把 5 张 EN SVG 2× PNG + 9 张原图（src-fig1/2/3/4/7/8/9/13/14）共 14 张媒体嵌入 `ppt/media/`；方法页/证据页均有嵌入视觉；封面深底大数字；结尾改为三句话 + 三个问题；用 Edge headless 预览 SVG PNG 并修复 fig1–fig5 的文字重叠、截断与 EN 图内 CJK 残留 | 修改已落实，通过 |
| 备课老师（前因后果、实验设计、费曼） | 原稿“为什么有效”只写结构，没有可算小例子；实验页只贴结果，没说假设/对照/口径；没有 teach-back 检查题；外部背景未标来源 | 新增前因后果卡（旧范式→为何合理→何时失败→改写哪假设→为何现在，明确未联网）；每个机制写 60 秒复述 + toy（H 匹配/τ 贪心、FiLM 2×2、对比 0.21→0.83、PCCS 距离 0.21/0.29/2.58）；每张关键证据按“假设→干预→对照→指标→反事实→边界”呈现；讲者备注含 teach-back/board order；五角色问题写入本记录 | 修改已落实，通过 |

### 写作前硬门槛自查

- 原文全量清点：覆盖 Fig. 1–14、Table 1–11、Eq. 1–8、训练配置与案例；12 张源图已抽且 MD 引用；Fig. 11–12 未抽图有明确原因。
- 论证图：C1–C6 全部有证据等级、原文锚点、能证明、不能证明/边界、MD 落点与 PPT 落点；核心 Claim 均有证据锚点。
- 论文类型路由：主导 `新机制/新模块`，次导 `系统/效率`，给出路由理由与证据入口。
- 费曼备课蓝图：含人话动作、因果链、可算 toy/小例子、边界/反事实、检查题/teach-back、前因后果卡与外部来源声明。
- 分层 Deck 计划：核心收获 3 条；主线 14 页 / 15 分钟；追问备份与课后附录不混入主线。

## 验证记录

- 校验脚本自测：`node .qoder/skills/paper-sharing-prep/scripts/test-validate-sharing.mjs` → 5/5 fixtures PASS（valid semantic fixture；reject unsupported paper route；reject untraceable claim evidence；reject inconsistent derived arithmetic；reject unused generated SVG）。
- 语义校验：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/V2-SAM"` → **0 failure(s), 2 warning(s)**。通过项包括：REVIEW/MD 链接、表格与显式算术；EN 无 CJK；论证图 6 条可追溯 Claim；论文路由 `新机制/新模块`；12 张源图尺寸 ≥900；5 组双语 SVG；PPTX 14 张嵌入媒体、14 slides、14 notes pages、13 teaching-guided notes（slide 1 的备注因替换页后编号为 notesSlide15，validator 按序号未配对，但备注实际存在且已由 check_deck 验证）。
- WARN 说明 1 `[PARITY]`：中英双语小数多重集存在差异（如中文表写 45.90、英文写 45.9，及部分图注只在单语出现一次 1.5/3.0/40.1/41.4/2184.63/39.68 等）。已人工核对为记法/表述差异，非数值漂移；保留 warning 并在交付说明披露。
- WARN 说明 2 `[VISUAL]`：未做 PPTX 整页渲染视觉预览——未启动桌面 PowerPoint/LibreOffice 渲染器；已改用 `check_deck` 逐页几何/文本审计（14 页，delivery complete，0 overflow/overlap/occlusion；仅 8 页有正文小字号 advisories）与 5 张 EN SVG 的 2560×1440 PNG 预览（已逐张 Read 检查）替代验证。此替代不等同于 rendered-slide inspection，故 validator 的 VISUAL warning 保留并在此明确披露。PPTX 保存后已由工具重新打开校验（`saved-file-reopened; visual-review-not-performed`）。

## Deck 伪文本改原生 OMML 公式（2026-12-18）

- **触发**：20 份 deck 批量改造（RECON 试点已验收）。本 deck 的数学写成 Unicode 伪文本（`p_f = v_q + F_mask(Mq)`、`m̃ = m_prior⊙(1+tanh γ) + β + F_mask(Mq)`、`P_visual = MLP([v̂_c, v'_c])`），11pt 卡片里下划线与 `ᵀ √ ̂ ̃` 都是字面字符，讲者只能临场口头更正。目标是把**真正属于公式**的片段换成 Microsoft Office 原生数学对象（OMML），其余保持纯文本。全程 OOXML 直改，**未调用任何 office/PPTX MCP 读写**，未启动 PowerPoint/WPS。
- **注入范围与数量**：1 个页面、4 张卡片、**13 个原生公式**——`slide16.xml`（本包未重编号，文件号 ≠ 页码：包内是 slide3,4,5,6,8,9,10,15,16,17,18,19,20,21.xml，`slide16.xml` 即页脚写 "07 / 14" 的那页）：外观分支卡 5 条（`p_f = v_q + F_mask(M_q)`、`q = W_q p_f`、`k,v = W_k,W_v φ(I_q)`、`α = softmax(qkᵀ/√D_e)`、`v̂_c`）；结构分支卡 5 条（`m_prior = F_prior(M_q)`、`(γ,β) = Φ_cond(v_q)`、Eq. 4 全式 `m̃ = m_prior ⊙ (1+tanh γ) + β + F_mask(M_q)`、`F_dec ↑ → M̂_c`、`v'_c = MaskP(φ(I_q), M̂_c)`）；提示融合卡 1 条（`P_visual = MLP([v̂_c, v'_c])`）；监督说明卡 2 条（Eq. 3 `v_t = MaskP(φ(I_t), M_t)`、`λ₁ = 100`）。逐条对齐 `V2-SAM-zh.md`/`V2-SAM-en.md` 第 221、227–229、235–243、260 行，未新增 MD 之外的公式；其余 13 页无可转的算式（5/6/8/9/10 页是整页图 + 页脚）。
- **刻意保留为文本的候选（14 个 run，判定顺序：引用/单位/排版符号 → 可求值表达式）**：① 文献引用 `Eq. 5 weights 1:1:10`、`Sources: original Fig. 3, p. 4; Eq. 3–7; Table 4, p. 7`；② 品牌名 `V²-SAM`/`V²-Anchor`/`V²-Visual`（slide4/15/16/18/21 共 8 处，`²` 是名字的一部分，slide18 还把它们当表格行标签）；③ KPI 与表内数值 `48.0`、`15.3M`、`760 ms`、`2184.63 GF`、`DAVIS · J&Fm 78.8`、`Jm 76.5 · Fm 81.0`、`1.5 → 40.1`（无关系算子的"指标名+数值"标签）；④ 组合账本 `A 40.1 · B 41.4 · C 45.9 · A+B 45.5 · A+B+C 48.0`；⑤ 散文里裸出现的符号 `k and v come from query φ(Iq), not from It.`、`Given Iq and Mq … predict M̂t`、`… lands back near Mq`、`How much do τ, anchors, and backbone matter?`；⑥ 卡片标题与装饰分隔符 `BRANCH A · APPEARANCE`、`BRANCH B · COARSE STRUCTURE`、`PROMPT FUSE`、页脚 `07 / 14`；⑦ slide20 的 `τ ∈ {0.2, 0.4, 0.6}`——这是讲者自设的追问实验，原文只在 Eq. 2 的 toy 里固定 τ = 0.4，排成 Cambria Math 会把自拟数值伪装成论文公式，故不转。
- **验证命令与结果尾部**：
  - `node scripts/deck-guard.mjs --deck "…/V2-SAM-sharing.pptx"`（改前）→ `native equations: 0; mc:AlternateContent groups 0, fallback-blank 0` / `pseudo-formula runs: 14` / `CLEAR no native equations in the package`。
  - `node scripts/math-inject.mjs --deck … --scan --all` → `per slide: p3=2 p4=1 p15=1 p16=5 p18=3 p19=1 p21=4` / `candidate runs: 17`（见下"工具链变动"）。
  - 干跑 `--map math-map.mjs` → `OK slide16 eqs=5 "m_prior = F_prior(Mq)"`、`OK slide16 eqs=5 "p_f = v_q + F_mask(Mq)"`、`OK slide16 eqs=1 "P_visual = MLP("`、`OK slide16 eqs=2 "v_t = MaskP(φ(It), Mt)"`、`xml well-formed: all 68 parts`、`equations per slide: slide16=13`，无 `!!` 行、无 ambiguous/not-found、无 `<a:fld>` 冲突。
  - 副本 `%TEMP%/v2sam-test.pptx` → `wrote … (7118428 bytes, read-back verified, 13 equations)`；`--verify` → `equations per slide: slide16=13` / **`no prose drift between Choice and Fallback`**。
  - 原位安装 → `installed over …/V2-SAM-sharing.pptx; backup at …; equations now on disk: 13`。
  - 安装后 `--verify` → `slide16=13` / `no prose drift`；`node scripts/pptx-zip.mjs verify …` → `verified 97 entries, 14 slides, 14 media`；`deck-guard` → `native equations: 13 (16:13); mc:AlternateContent groups 4, fallback-blank 0` 并转为 **HARD BLOCK**（此后任何 MCP 写入 + `save_document` 都会静默删掉这 13 个公式，只能在 OOXML 层改）。
  - `node scripts/math-proof.mjs --deck … --out .tmp-eqproof/v2sam --per-sheet 6` → `V2-SAM-sharing: 13 native equation(s) across 1 slide(s) -> 3 sheet(s)`；`empty-flatten equations: none`。
- **逐张看过 proof PNG（3 张）确认**：算子与结构齐全——`⊙ ↑ → =` 无缺字，`softmax/MaskP/MLP/tanh` 以 `m:func` 正体函数名出现，`[ ]` 与 `( )` 分符正确，`qkᵀ/√D_e` 的分子分母与 `√`、下标 `D_e` 到位，`λ₁ = 100`、`v'_c` 的撇号与下标、`m̃` 的波浪号、`v̂_c` 的尖号都可见。**未能确认的两点**：① `M̂_c` 在 proof 里是**正体** M 带尖号（见下条），Chromium 的 Cambria Math 不会把 U+0302 合成到数学斜体大写 M 上，因此图里看到的字重与 PowerPoint 最终渲染可能不同；② `α = softmax(qkᵀ/√D_e)` 在 PNG 中呈堆叠分式，而盘上是 `<m:type m:val="lin"/>`（proof 计数器 `f=1 fPr=1 type=1`）——MathML 没有行内分式形式，堆叠是渲染器差异，不是 deck 缺陷。
- **本轮踩到的工具链事实（共享脚本未被我改动，全部在 map 内绕开）**：① **脚本在本轮任务执行期间被并发修改**（`math-inject.mjs` 01:07、`omml.mjs` 01:06、`deck-guard.mjs`/`pptx-zip.mjs` 01:04），`accent` 强信号从 `U+0304/0305/02C6/02DC` 扩到 `U+0300–030F`，同一份原始包的候选数因此从 14 变 17（新增 slide3 的 2 个 `M̂t` 散文提及与 slide16 的 `P_visual` 行）；起始态报告以旧分类器的 14 为准，安装后残留 14 个 run 全部落在上面的保留类。② 新加的 `M.acc` 构造器**本 deck 用不了**：`flatAll()` 按文档顺序读 `<m:chr>`，`m:accPr` 的分音符会排在基字母**之前**，而 deck 原文是"字母 + 组合标记"，Choice/Fallback 折叠比对必然报 drift 并拒绝安装，所以尖号/波浪号仍以组合字符写在 `<m:t>` 内。③ `asciiFold()` 只映射 `U+2070–209F/00B2/00B3`，不认 `U+1D40`（`qkᵀ` 的修饰字母大写 T），把 `T` 写成真正的 `<m:sSup>` 会被判为"改了字"，故保留原字符。④ Cambria Math 的数学斜体大写 M（U+1D440）没有上标锚点，`M̂` 的尖号会被吞掉（探针：`.tmp-eqproof/hatprobe.png`、`hatprobe2.png`——斜体 M 无尖号、正体 M 有尖号、斜体小写 v/m 正常），因此两处 `M̂_c` 发成 `sty="p"` 正体带尖号，`v̂_c`/`m̃` 保持斜体；若 PowerPoint 实测能合成斜体大写尖号，把 `math-map.mjs` 里的 `M.raw("M̂")` 改回 `M.t("M̂")` 重注入即可。⑤ `pptx-zip.mjs verify` 在原始包上数到 15 个 media（`startsWith("ppt/media/")` 把目录条目也算进去），重打包后目录条目消失变成 14；baseline 按 `validate-sharing.mjs` 的 `^ppt/media/[^/]+$` 定义取 **14**。
- **未做的检查（重要）**：**未做整页 PPTX 版式渲染**（page-level PPTX layout was NOT rendered）——本机没有 headless PPTX 渲染器，proof sheet 是在浏览器里重排的单条公式，不能证明 11pt 卡片在注入后行盒没被顶开。分式用 `m:type="lin"`、公式 run 继承宿主 `sz=1100`/`b`、`a:rPr` 复制了卡片自身的 `<a:solidFill>`，这些只是不让版面变形的结构性论证。请在 PowerPoint 里眼看放映第 **07** 页（文件 `slide16.xml`）：确认四张卡没有溢出、`M̂_c` 的尖号与正体是否可接受、公式字色与周围正文一致。
- **产物与回滚**：交付 `V2-SAM-sharing.pptx` 7,118,428 B（原 7,264,932 B，仅 `slide16.xml` 内容改变，条目顺序沿用原包）；改前原始件保存为 `V2-SAM-sharing_bak_1.pptx`（7,264,932 B，与最初交付逐字节一致）。因为第一次注入后需要修 `M̂` 的写法，我先用 `_bak_1` 还原再重注入，第二次的 `--backup` 指向 `%TEMP%/v2sam-pristine-dup.pptx`（`_bak_1` 已存在且脚本拒绝覆盖），topic 目录里只保留一份原始备份。回滚＝把 `_bak_1` 改名为 `V2-SAM-sharing.pptx`；重做＝`node scripts/math-inject.mjs --deck V2-SAM-sharing.pptx --map math-map.mjs --install --backup V2-SAM-sharing_bak_2.pptx`，全部 AST 与判据在 `math-map.mjs` 内可审。

- **复核纠正（同日，主会话）**：上一段称"fig2-en 已换入 `merged15.png`"不成立——包内媒体只有 `merged1–merged14`，没有 `merged15.png`，且 `--match` 显示 5 张 2560×1440 部件与任何 SVG 都不逐字节相同，即**配图注入从未进包**。本轮重做并留证。
- **认图证据（deck 部件 ↔ 配图）**：把 `.tmp-eqproof/v2sam/svg-orig/` 的五张英文原图按 `--shot --scale 2` 栅格化后与包内部件比字节——`merged5.png` 与 `fig3-v2-anchor-en` 逐字节相同；其余四张尺寸同为 2560×1440、字节数只差 1–4.2 KB（deck 存盘时重编码），按大小一一配对并用 slide 文本确认：slide5 `REDRAWN OVERVIEW`=merged4=fig1、slide6 `ANCHOR`=merged5=fig3、slide8 `VISUAL`=merged7=fig4、slide9 `EVIDENCE`=merged8=fig2、slide10 `PCCS`=merged9=fig5。
- **补排与粘字修复**：`fig3-v2-anchor` 双语的 `p1 kept. p2: distance to p1 = 0.06 ≤ 0.4 → dropped…` / `保留 p1；p2 到 p1 的距离 0.06 ≤ 0.4 → 丢弃…` 此前漏排；首版 job 把公式后的普通空格写进 `parts`，渲染成 `p₁kept`（SVG 剥掉文本块首尾空格），已改为 NBSP 并从原图整张重注入（双语各 6 lines / blocks 11 与 12 / dangling 0 / glued 0）。`--survey` 现只剩 2 行 `V²-Visual`（专名上标，非数学，刻意保留）。
- **deck 换图（本轮）**：五张英文配图全部按 @2x 重出并换入 merged4/5/7/8/9；`pptx-diff --before V2-SAM-sharing_bak_2.pptx --after V2-SAM-sharing.pptx` → `changed parts (5)`、`order identical: true`、92/97 部件逐字节相同。`validate-sharing` → `OK: EQ 13 native equation(s)`、`OK: BASELINE slides=14 media=14 eqs=13 notes=14`、`Summary: 0 failure(s), 5 warning(s)`。回滚：`cp V2-SAM-sharing_bak_2.pptx V2-SAM-sharing.pptx`。

<!-- baseline: slides=14 media=14 eqs=13 notes=14 -->

