# Qwen-Audio-Jev 多角色审阅记录与备课档案

- 审阅对象：`Qwen-Audio-Jev-zh.md`、`Qwen-Audio-Jev-en.md`、`assets/src-fig1–5-*.png`、`assets/fig1–fig4-{zh,en}.svg`、`Qwen-Audio-Jev-sharing.pptx`
- 审阅依据：论文 arXiv:2610.21614v4 [cs.SD]（2026-12-08，Token Foundry, Alibaba Group，technical report）；`2026/Knowledge-Sharing-Catalog.md` 条目 #67；博客归档 `2026/articles/sDTyvUi39YRv9Hr5Y8s_Xg.md`（仅作线索）
- 原文事实源：本地 `papers/arxiv-2610.21614.pdf`（13 页，全部逐页阅读：正文 pp. 1–12，参考文献 pp. 12–13；本地 PDF 无 supplementary / appendix）。旧版 MD/PPT 仅作线索；本版所有数字、公式、表行逐项核对自 PDF 页面渲染与文本提取。
- 目标：15 分钟组会分享；面向基础较弱的同学，同时经得起导师追问与原作者核对；视觉达到可对外分享水准。
- 目录定位：`#67`｜决策模型与 Jev 生态 → Jev 多模态扩展 → 音频话轮与音质决策。

## 原文全量清点

| 来源（Fig/Table/Eq/页） | 原文内容（一句话） | 关键数字/符号 | 在 MD 哪里讲 | 配图/SVG 或 source figure | 在 PPT 哪页 | 覆盖方式（完整/精简/明确省略+理由） |
| --- | --- | --- | --- | --- | --- | --- |
| Abstract / Sec. 1, pp. 1–2 | 提出两变体与三种原语，声称直接输出概率/分数、免自回归文本生成与解析 | Jev / Jev-Tiny；CHOICE 79.23% MMAU、82.38% MMSU；NOUL 94.20% VoxCeleb1-O；SCORE 0.1110 NISQA；32 个数据集–任务配置 | 读前 30 秒、0–2 分钟、总账 | `fig2-evidence-{zh,en}.svg` | slide 1、2、8、12 | 完整；摘要中的“overhead/latency”只作为作者动机陈述，明确论文未测延迟 |
| Fig. 1, p. 3 | 共享架构：输入顺序为问题、回答规格、音频、决策 token；三个带类型的读出 | Choice d→64、Noul d→1、Score d→10；affine projection d=2048；`<decide>`、`<decide_streaming>`；Masked candidate softmax / Sigmoid / Masked ordered-level softmax；expected rating s=∑k p(k) | 2–3 分钟、模块 A | `assets/src-fig1-architecture.png`、`fig1-overview-{zh,en}.svg`、`fig3-decision-head-{zh,en}.svg` | slide 3（原图）、slide 4（重绘）、slide 5（toy） | 完整（原图 + 信息清单 + 重绘 + toy） |
| Fig. 2, p. 6 | 监督微调示意：Choice 交叉熵、Noul 二元交叉熵、Score 概率匹配/档位距离/均值误差，直接反传 | 预测概率 0.72/0.18/0.10（Dog/Rain/Music）；P(true)=0.82；评分分布 0.20/0.40/0.30/0.10，Mean 1.3，Target 2 | 模块 B | `assets/src-fig2-sft.png`、`fig4-readouts-{zh,en}.svg` | slide 7（原图）、slide 6（toy） | 完整（原图 + toy 数值复算） |
| Fig. 3, p. 9 | 答案位置稳定性：三个基准的 64 槽扫描曲线与原生轮换均值 | 面板 (a) MMAU-mini n=1,000、(b) MMSU n=5,000、(c) MMAR n=1,000；Jev 实线平稳、Jev-Tiny 随槽位下降；选 None 记为错 | 模块 A 边界、总账、追问备份 | `assets/src-fig3-position-stability.png` | slide 9、backup slide 14 | 完整（原图 + Table 5 数字 + 口径说明） |
| Table 1, p. 3 | 两变体：编码器注意力、LLM、整段/流式支持与用途 | Jev：636M 编码器全注意力 + Qwen3.5-35B-A3B MoE（40 层、d=2048、256 路由专家、每 token 选 8、35B 总参/3B 激活）；Jev-Tiny：160M 编码器 160 ms 局部注意力 + Qwen3.5-0.8B 稠密（24 层、d=1024） | 0–2 分钟、总账与代价 | `fig1-overview-{zh,en}.svg` | slide 2、4 | 完整 |
| Table 2, p. 5 | 三种读出的答案空间与原生输出 | CHOICE 2–64 候选 → 候选概率+选中项；NOUL 二元命题 → 真概率；SCORE 2–10 有序档 → 档位概率+期望档位索引 | 模块 A | `fig3-decision-head-{zh,en}.svg` | slide 5 | 完整 |
| Table 3, p. 8 | 核心评测数据集清单与分组 | 32 配置 = 15 CHOICE + 7 NOUL + 10 SCORE；流式 VAD 与 Rolling SNR；Smart Turn 31,527 clips（最多前 8 秒）；MMAU-mini 1,000 题公开答案；MMAU 10,000 题含 9,000 隐藏答案 | 4–6 分钟评测地图 | 无独立原图（正文表） | slide 8、12 | 完整入 MD；PPT 精简为分组计数与口径 |
| Table 4, p. 9 | CHOICE 在 15 个基准上的准确率与宏 F1 | FLEURS 99.10 vs 40.10；MINDS-14 82.88 vs 46.41；MMSU 82.38 vs 66.58；MMAU 79.23 vs 71.79；MMAR 67.70 vs 52.90；MELD 56.85/38.84 vs 53.93/33.24；MMAU-mini 78.90 vs 71.70；NSynth 73.44 vs 77.20；UrbanSound8K 64.55 vs 65.17；DiDiSpeech 100.00 两者 | 模块 A 证据、总账、追问备份 | `assets/src-fig4-choice-table.png`、`fig2-evidence-{zh,en}.svg` | slide 8（重绘）、slide 9（原表备份 slide 13） | 完整（MD 全表逐行；PPT 图表 + backup 原表） |
| Table 5, p. 10 | 原生轮换与 64 槽扫描下的均值准确率/语义一致性 | Jev：76.49/76.74、82.23/82.07、68.04/68.08，语义一致性 92.43/93.24、95.11/95.26、91.68/91.75；Jev-Tiny：71.01/64.01、65.99/57.47、53.75/47.87 与 91.32/78.06、88.47/74.63、88.81/73.45 | 模块 A 证据与口径 | `assets/src-fig3-position-stability.png` | slide 9、backup slide 14 | 完整 |
| Table 6, p. 10 | NOUL 在 7 个任务上的准确率、ROC AUC、EER、Brier | VoxCeleb1-O 94.20/93.23、98.41/98.01、5.66/6.85、0.0471/0.0532；PodSarc 99.86/99.86；In-the-Wild 69.04/69.46、AUC 72.55/78.70、FNR 59.31%；Smart Turn 96.39/95.49 | 模块 A 总账、边界 | `assets/src-fig5-noul-table.png` | slide 10（原表备份 slide 14） | 完整（MD 全表） |
| Table 7, p. 11 | SCORE 在录音质量、发音、可懂度上的 MAE/RMSE/Pearson/Spearman | NISQA overall 0.1110/0.1090（=0.4439 MOS 点）、0.1405/0.1402、0.8164/0.8057、0.8113/0.7824；VoiceMOS/BVCC 0.0969/0.0918、0.8673/0.8785、0.8616/0.8734；SpeechOcean762 accuracy 0.2164/0.1572、Pearson 0.4117/0.3291；TMHINT-QI 0.1959/0.2340、Pearson 0.6085/0.6415 | 总账、边界、追问备份 | 无独立原图（正文表） | slide 10、backup slide 14 | 完整（MD 全表逐行） |
| Table 8, p. 11 | 流式评测基准与覆盖量 | AISHELL-4 VAD：1,441 段、286,310 个计分读数；Rolling SNR：360 段、29,736 个计分读数；160 ms 决策网格 | 模块 C | 无独立原图（正文表） | slide 11 | 完整 |
| Table 9, p. 11 | Jev-Tiny 流式结果 | VAD：准确率 92.03、F1 95.67、召回 97.35、ROC AUC 89.88、EER 18.35（阈值 0.20）；Rolling SNR：ordinal MAE 0.6348 档、精确档 53.13、±1 档内 88.79 | 模块 C 证据 | 无独立原图（正文表） | slide 11、backup slide 14 | 完整 |
| Eq. (1), p. 2 | 音频经编码器与适配器得到解码器输入表示 | $a=A_\theta(E_\phi(x))$ | 模块 A、0–2 分钟 | `fig1-overview-{zh,en}.svg` | slide 3、4 | 完整（符号解释 + 维度链） |
| Eq. (2), p. 3 | 加决策头之前的 LALM 监督微调：响应条件概率与 teacher forcing | $p_\theta(y\mid x,u)=\prod_{\ell=1}^{L}p_\theta(y_\ell\mid y_{<\ell},a,u)$ | 前因后果、模块 B | `fig1-overview-{zh,en}.svg` | slide 2 | 完整（简明；说明为何先 SFT 再接决策头） |
| Eq. (3), p. 4 | 统一接口：问题 q、回答规格 c、音频 x → 原语对应结果 | $f_\theta(x,q,c)=r_\tau,\ \tau\in\{\mathrm{CHOICE},\mathrm{NOUL},\mathrm{SCORE}\}$ | 核心洞察、模块 A | `fig1-overview-{zh,en}.svg` | slide 3、4 | 完整 |
| Eq. (4), p. 4 | 决策 token 位置状态：序列化问题/规格、融合音频与 `<decide>` 嵌入，取解码器状态 | $\mathbf{H}=D_\theta(\mathrm{Fuse}(\mathrm{Embed}(\mathrm{Serialize}(q,c)),\mathbf{a},e_{\mathrm{decide}}))$，$h_*=\mathbf{H}_{t_*}$ | 模块 A | `fig1-overview-{zh,en}.svg`、`fig3-decision-head-{zh,en}.svg` | slide 3、4、5 | 完整（逐符号 + 因果注意力解释 + toy 维度） |
| Eq. (5), p. 4 | 三个原语专属仿射投影共享同一决策状态 | $W_C\in\mathbb{R}^{64\times d}$、$W_N\in\mathbb{R}^{1\times d}$、$W_S\in\mathbb{R}^{10\times d}$；d=1024 Tiny、2048 Jev | 模块 A | `fig3-decision-head-{zh,en}.svg` | slide 4、5 | 完整（参数量 toy 复算） |
| Eq. (6), p. 5 | CHOICE：仅对前 N 个有效 logits 做 softmax 并取 argmax | $p_i=\exp(z_i^{Choice})/\sum_{j=1}^{N}\exp(z_j^{Choice})$，$\hat{i}=\arg\max_i p_i$ | 模块 A | `fig3-decision-head-{zh,en}.svg` | slide 5 | 完整（4 候选 toy 手算） |
| Eq. (7), p. 5 | NOUL：标量 logit 经 sigmoid 得到命题为真的概率 | $p_{\mathrm{true}}=\sigma(z^{Noul})=1/(1+\exp(-z^{Noul}))$ | 模块 A | `fig3-decision-head-{zh,en}.svg` | slide 5 | 完整（0.82 ↔ logit 1.516 toy） |
| Eq. (8), p. 5 | SCORE：前 K 个有效 logits 的掩码 softmax | $p_k=\exp(z_k^{Score})/\sum_{j=0}^{K-1}\exp(z_j^{Score})$ | 模块 A | `fig3-decision-head-{zh,en}.svg` | slide 5 | 完整 |
| Eq. (9), p. 5 | SCORE：期望档位索引与归一化分数 | $\hat{s}_{\mathrm{idx}}=\sum_{k=0}^{K-1}k p_k$，$\hat{s}_{\mathrm{norm}}=\hat{s}_{\mathrm{idx}}/(K-1)$ | 模块 A、模块 B | `fig3-decision-head-{zh,en}.svg`、`fig4-readouts-{zh,en}.svg` | slide 5、6 | 完整（1.30 / 0.4333 toy） |
| Eq. (10), p. 5 | SCORE：等距量表映射到应用单位；非等距用数值加权和 | $\hat{s}_{[a,b]}=a+(b-a)\hat{s}_{\mathrm{norm}}$；非等距 $\sum_k v_k p_k$ | 模块 A | `fig3-decision-head-{zh,en}.svg` | slide 5 | 完整；非等距情形正文只给加权和，未给具体 benchmark 映射表（标未报告） |
| Eq. (11)–(12), p. 6 | CHOICE 训练：有效候选集 softmax + 交叉熵（硬/软目标）；训练时随机置换候选 | $p_{ik}$ over $k\in C_i$；$\ell_i^{choice}=-\sum_{k\in C_i}t_{ik}\log p_{ik}$；随机置换描述与目标概率 | 模块 B | `fig4-readouts-{zh,en}.svg` | slide 6、7 | 完整（置换 toy） |
| Eq. (13), p. 7 | NOUL 训练：二元交叉熵，支持软标签 | $\ell_i^{noul}=-y_i\log p_i-(1-y_i)\log(1-p_i)$，$y_i\in[0,1]$ | 模块 B | `fig4-readouts-{zh,en}.svg` | slide 6、7 | 完整 |
| Eq. (14), p. 7 | SCORE 训练：前 K_i 个有效 logits 归一化 | $p_{ik}=\exp(z_{ik})/\sum_{j=0}^{K_i-1}\exp(z_{ij})$ | 模块 B | `fig4-readouts-{zh,en}.svg` | slide 6 | 完整 |
| Eq. (15)–(16), p. 7 | 期望档位索引/目标均值与累计概率 | $\hat{s}_i=\sum k p_{ik}$，$s_i^*=\sum k t_{ik}$；$P_{im}=\sum_{k=0}^{m}p_{ik}$，$T_{im}=\sum_{k=0}^{m}t_{ik}$ | 模块 B | `fig4-readouts-{zh,en}.svg` | slide 6 | 完整（CDF toy） |
| Eq. (17)–(19), p. 7 | SCORE 三项分量：交叉熵、CDF 距离、SmoothL1 | $C_i=-\sum t_{ik}\log p_{ik}$；$D_i=\frac{1}{K_i-1}\sum_{m=0}^{K_i-2}(P_{im}-T_{im})^2$；$H(e)=\frac{1}{2}e^2$ 若 $\lvert e\rvert<1$ 否则 $\lvert e\rvert-\frac{1}{2}$ | 模块 B | `fig4-readouts-{zh,en}.svg` | slide 6 | 完整（逐项 toy 数值） |
| Eq. (20), p. 7 | SCORE 组合损失与权重 | $\ell_i^{score}=C_i+\lambda_{cdf}D_i+\lambda_{mean}H(\hat{s}_i-s_i^*)$；$\lambda_{cdf}=0.25$，$\lambda_{mean}=0.10$ | 模块 B | `fig4-readouts-{zh,en}.svg` | slide 6 | 完整（复算总损失 1.263） |
| Eq. (21)–(22), p. 7 | 单样本按激活原语取损失；总 SFT 目标按骨干区分 MoE 辅助项 | $\ell_i^{dec}=\ell_i^{\tau_i}$；$\mathcal{L}_{SFT}=\mathcal{L}_{dec}+\lambda_{lb}\mathcal{L}_{lb}^{Jev}+\mathcal{L}_{rz}$（Jev）或 $\mathcal{L}_{dec}$（Tiny） | 模块 B | `fig4-readouts-{zh,en}.svg` | slide 6、7 | 完整；$\lambda_{lb}$ 数值、原语采样比例、训练数据规模/步数/优化器论文未报告 |
| Sec. 2.1, pp. 2–3 | 两变体骨干配置与适配器下采样 | 编码器 636M（全注意力）/160M（160 ms 局部注意力）；适配器合并相邻帧并投影到解码器宽度 | 0–2 分钟、总账 | `fig1-overview-{zh,en}.svg` | slide 2、4 | 完整 |
| Sec. 2.2, pp. 4 | 输入顺序、决策 token、掩码容量、多问题分别前向、整段/流式布局 | 问题→回答规格→音频→决策 token；CHOICE/SCORE 固定容量仅有效位参与归一化；多问题需分别前向；流式用独立 `<decide_streaming>` | 模块 A、模块 C | `fig1-overview-{zh,en}.svg` | slide 4、5、11 | 完整 |
| Sec. 3, p. 6 | SFT 联合优化编码器、适配器、语言骨干与决策头；每例只激活激活原语损失；Tiny 联合训练整段与流式 | 其余读出无监督；Tiny 整段+流式联合 SFT | 模块 B、模块 C | `assets/src-fig2-sft.png` | slide 7 | 完整 |
| Sec. 3.1–3.3, pp. 6–7 | 异构标注统一为音频–问题–准则–目标；缺标注不监督；任务原语相对频率由采样分布控制 | 统一格式五元组；缺失标注无监督；采样分布控制频率（未报数值） | 模块 B | `assets/src-fig2-sft.png` | slide 6、7 | 完整 |
| Sec. 4.1, p. 8 | 评测覆盖：32 配置（15/7/10）+ 流式两项；MMAU 隐藏子集提交官方服务 | 32 配置；Smart Turn 31,527 clips 最多前 8 秒；MMAU-mini 1,000；MMAU 10,000（9,000 隐藏） | 总账、实验设计 | `fig2-evidence-{zh,en}.svg` | slide 8、12、backup 13 | 完整 |
| Sec. 4.2, pp. 8–9 | CHOICE 指标与结果：top-1 准确率/宏 F1；位置稳定性协议与结果 | 位置稳定性：1,000 MMAU-mini、5,000 MMSU、1,000 MMAR；K 个循环重排；补 None 到 64 槽并轮换正确项；64 槽把选 filler 记错；Jev 均值差 <0.3 个百分点、语义一致性 >91%；Tiny 降 7.00/8.52/5.88 个百分点 | 模块 A 证据、总账 | `assets/src-fig3-position-stability.png`、`fig2-evidence-{zh,en}.svg` | slide 8、9 | 完整 |
| Sec. 4.3, p. 10 | NOUL 指标与结果：0.5 阈值、ROC AUC/EER、Brier、minDCF | In-the-Wild FNR 59.31%、ROC AUC 72.55%；Smart Turn FPR 3.98%、FNR 3.24%；Tiny 93.23% VoxCeleb1-O、95.49% Smart Turn、69.67% Clotho-AQA；minDCF 先验 0.01/0.05 提及但未给数值 | 总账、边界 | `assets/src-fig5-noul-table.png` | slide 10 | 完整；minDCF 数值明确标“论文未报告” |
| Sec. 4.4, pp. 10–11 | SCORE 指标与结果：归一化/原始单位 MAE/RMSE、Pearson/Spearman；录音质量强于发音/韵律 | NISQA overall 0.1110 ≈ 0.4439 MOS 点、Pearson 0.8164、Spearman 0.8113；Tiny 0.1090 与 0.0918 误差更低、Pearson 0.8057 与 0.8785；SpeechOcean762 相关性 0.33–0.43；TMHINT-QI Tiny MAE 0.2340 大于 Jev 0.1959 | 总账、边界 | 无独立原图（正文表） | slide 10、backup 14 | 完整（MD 全表） |
| Sec. 4.5, pp. 11 | 流式设置：16 kHz、160 ms 网格、回放模拟、仅看当前与过去；VAD 与 Rolling SNR 定义 | VAD 阈值 0.20（验证集 F1 选择）；Rolling SNR 十档索引 0–9、边界 −10/−5/0/5/10/15/20/25/30 dB、前 1.28 s 窗口、取最可能档而非期望；回放不测实时延迟 | 模块 C | 无独立原图（正文表） | slide 11 | 完整 |
| Sec. 5, p. 12 | 结论与未来方向：两变体统一接口、异构 SFT、32 配置 + 流式；未来更长音频与扩展流式 | 82.38% MMSU、94.20% VoxCeleb1-O、0.4439 MOS；未来：longer audio、expand streaming | 收束、局限 | 无 | slide 12 | 完整 |
| Sec. 6, pp. 12–13 | 作者名单（按姓氏字母序）与参考文献 | 作者 48 人（Alibaba Token Foundry）；参考文献 27 条（含 Almeida 2026 Jev、Choi & Yu 2026 Gemini Decisions API、Lv et al. 2026 AudioJev、Sakshi et al. 2024 MMAU 等） | 元信息、前因后果 | 无 | slide 1、2 | 精简（作者不逐个念；引用来源保留） |
| 本地 PDF 缺口 | 本地 PDF 共 13 页，无 supplementary / appendix；训练数据规模、步数、优化器、学习率、$\lambda_{lb}$、延迟/FLOPs、外部音频模型横比、模块消融均未报告 | — | 局限与复现 | 无 | slide 12、appendix 15 | 明确披露，不编造 |
| 目录/博客与论文差异 | 目录 #67 写“RLCD 校准概率”“Tiny 话轮 95.49%，每 160ms 流式输出”；论文全文无 RLCD，95.49% 是 Table 6 Smart Turn 整段 NOUL 准确率，160 ms 是流式决策网格而非延迟实测 | RLCD 未在 PDF 出现；95.49% → Table 6；160 ms → Sec. 4.5 | 0–2 分钟、局限、原作者视角 | 无 | slide 2、11、12 | 明确纠正，不沿用旧文案 |

**丢三落四自检**：Fig. 1–3、Table 1–9、Eq. (1)–(22)、Sec. 2.1–2.3/3/4.1–4.5/5/6 均已登记；本地 PDF 无 supplementary，已披露；博客/目录中论文未出现的 RLCD 与“话轮流式 95.49%”已纠正。

### 原图信息清单（抽取前核对）

| 原图 | 来源 | 输入 | 模块/数据流 | 输出/损失 | 图中符号与必讲点 | 抽取检查 |
| --- | --- | --- | --- | --- | --- | --- |
| `src-fig1-architecture.png` | Fig. 1, p. 3 | 自然语言问题、回答规格（候选/二分解释/有序等级与准则）、音频（整段或分块） | 音频编码器→音频适配器→Qwen-Audio-Jev 主干；三个输入框（Question/Spec/Audio）汇入主干；`<decide>` 嵌入作为决策查询 | 决策头三仿射投影（d→64 / d→1 / d→10）；Choice 掩码候选 softmax、Noul sigmoid、Score 掩码有序 softmax + 期望评分；无自回归答案生成 | `d=2048`、`h_t`、`h_1…h_{t-1}`、`<decide>`、`<decide_streaming>`、Streaming/Non-streaming 两布局；必讲：输入顺序、一个状态三头、流式 token 位置 | 已用 250 dpi 紧裁并预览：无 caption 残留，三输入框与顶部决策头完整，1420×765 |
| `src-fig2-sft.png` | Fig. 2, p. 6 | 音频波形、问题与准则 | 编码器→适配器→Audio-LLM backbone→决策头；Choice/Noul/Score 三任务分支仅激活所请求原语 | Choice 预测+目标→交叉熵；Noul P(true)→二元交叉熵；Score 档位分布→概率匹配/档位距离/均值误差；虚线箭头直接反传 | 0.72/0.18/0.10、0.82、0.20/0.40/0.30/0.10、Mean 1.3、Target 2；必讲：只激活一个原语损失、虚线为梯度回传 | 已紧裁预览：无 caption，三行与 Direct backpropagation 完整，1430×496 |
| `src-fig3-position-stability.png` | Fig. 3, p. 9 | 1,000 MMAU-mini / 5,000 MMSU / 1,000 MMAR 问题的 64 槽轮换 | 三面板 (a)(b)(c)：蓝=Jev、橙=Jev-Tiny；实线=64 槽扫描、虚线=原生轮换均值 | 各槽位准确率；选 None 记错 | 横轴 Correct-answer position 1–64；纵轴 Accuracy (%)；必讲：Jev 平稳、Tiny 后段下降；n 值 | 已紧裁预览：无 caption，图例与三面板完整，1290×820 |
| `src-fig4-choice-table.png` | Table 4, p. 9 | — | 15 行 CHOICE 基准 × Jev/Jev-Tiny × Accuracy/Macro-F1 | 数值表 | MMAU-mini/MMAU/MMSU/MMAR 无宏 F1（—）；Tiny 少数任务接近或超过 Jev（NSynth、UrbanSound8K）；必讲：显著线索强、综合任务弱 | 已紧裁预览：15 行全、无 caption，1210×675 |
| `src-fig5-noul-table.png` | Table 6, p. 10 | — | 7 行 NOUL 任务 × 两模型 × Accuracy/ROC AUC/EER/Brier | 数值表 | In-the-Wild 的 AUC 72.55 与 FNR 59.31%；Smart Turn 96.39/95.49；AMI 两行；必讲：阈值 0.5 决策 vs 跨阈值判别力 | 已紧裁预览：7 行全、无 caption，1260×430 |

## 论证图

| Claim ID | 核心主张 | 证据等级 | 证据锚点（PDF 页/Sec/Fig/Table/Eq） | 能证明 | 不能证明/边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 把问题、回答规格、音频与可学习决策 token 按固定顺序输入，可从决策 token 的最终解码器状态一次读出带类型结果，无需自回归生成答案文本 | 直接证据（接口定义与实现），效率收益仅讲者推断/作者声称 | Eq. (3)–(5), p. 4；Sec. 2.2；Fig. 1, p. 3；Table 2, p. 5；Eq. (6)–(10), p. 5 | 接口确实存在：一个共享状态 $h_*\in\mathbb{R}^d$ 经三套仿射投影输出 64/1/10 维 logits；完整片段只需一个 `<decide>`；前向中不生成答案 token | 论文未报告相对自回归文本生成的延迟、FLOPs、吞吐或成本实测；“更快/更省”只是作者动机陈述；多问题仍需分别前向（Sec. 2.2）；不能做开放文本回答 | 0–2 分钟、模块 A、局限 | slide 2（问题）、slide 3（原图）、slide 4（总览）、slide 5（toy） |
| C2 | 固定容量投影 + 仅对有效位归一化，使同一决策头能服务 2–64 个候选与 2–10 个有序档，且输出槽位语义由本次问题的回答规格决定 | 直接证据（实现定义），但无容量/掩码消融 | Eq. (6), Eq. (8), p. 5；Eq. (11), Eq. (14), pp. 6–7；Sec. 2.2, p. 4；Sec. 2.3, p. 5；Table 2 | 未使用槽位不进入 softmax、目标质量为零；同一输出索引可在不同问题里表示不同类别或情感（Sec. 2.3） | 未报告 N/K 容量上限对性能影响、掩码 vs 填充的消融；不能用它证明容量设计带来精度增益 | 模块 A（怎么做/为什么） | slide 4、5 |
| C3 | 原语专属目标（CHOICE 交叉熵 + 候选随机置换、NOUL 二元交叉熵、SCORE 交叉熵 + CDF 距离 + 期望 SmoothL1）可在标签异构、仅部分原语有标注的数据上联合 SFT | 直接证据（目标定义与训练流程），增益未隔离 | Eq. (11)–(22), pp. 6–7；Sec. 3.0–3.3；Fig. 2, p. 6；$\lambda_{cdf}=0.25$、$\lambda_{mean}=0.10$ | 每个问题级样本只对激活原语计损；缺失标注不提供监督；CHOICE 置换时描述与目标概率同步重排；Tiny 联合整段与流式训练 | 论文未报告任何组件消融（置换、CDF 项、SmoothL1 项、预测级损失权重、联合流式训练）；未给训练数据量、步数、优化器、学习率、$\lambda_{lb}$ 与原语采样比例；属于“定义+结果”证据，不能把最终指标归因到单个损失项 | 模块 B、局限 | slide 6（toy 图）、slide 7（原图） |
| C4 | Jev 在显著声学/词汇线索任务上可靠，但在多线索综合、情绪/年龄、发音/韵律与开放场景命题上明显较弱 | 直接证据（描述性基准结果），无外部基线 | Table 4, p. 9；Table 6, p. 10；Table 7, p. 11；Sec. 4.2–4.4 | Jev：FLEURS 99.10、LibriSpeech gender 98.93、MINDS-14 82.88、MMAU 79.23、MMSU 82.38；MMAR 67.70、MELD 56.85/38.84、Samrömur age 67.50；NISQA overall 0.1110；SpeechOcean762 Pearson 0.3249–0.4117（TMHINT-QI 0.6085）；In-the-Wild 69.04 且 FNR 59.31% | 32 配置全部为自评，无任何外部音频模型/ASR/专有任务模型对照，不能声称 SOTA 或“优于某模型”；部分数据协议不一（Table 4 与 Table 5 口径不同；Smart Turn 最多前 8 秒；MMAU 隐藏子集走官方服务）；无法区分是接口、数据配方还是 Qwen3.5 骨干带来结果 | 模块 A 证据、总账、边界 | slide 8（重绘）、slide 9（CHOICE 表/Fig 3）、slide 10（NOUL/SCORE）、slide 12（边界） |
| C5 | Jev 对答案位置的稳定性优于 Jev-Tiny：Jev 在原生轮换与 64 槽扫描间均值准确率差小于 0.3 个百分点，语义一致性高于 91%；Tiny 均值下降 7.00/8.52/5.88 个百分点 | 直接证据（同协议内两模型对比），因果未隔离 | Table 5, p. 10；Fig. 3, p. 9；Sec. 4.2, pp. 8–9 | 同一 64 槽轮换协议（选 None 记错）下：Jev 76.49→76.74、82.23→82.07、68.04→68.08，语义一致性 92.43→93.24、95.11→95.26、91.68→91.75；Tiny 71.01→64.01、65.99→57.47、53.75→47.87，语义一致性 91.32→78.06、88.47→74.63、88.81→73.45 | 两模型同时改变了编码器/骨干规模、注意力、训练数据与流式联合训练，不能把差异归因于单一因素；论文未做固定骨干的容量/置换消融；Table 5 的“Native”数值与 Table 4 主表口径不同（如 MMAU-mini 76.49 vs 78.90），不可混算 | 模块 A 证据与边界、总账 | slide 8、9、backup slide 14 |
| C6 | Jev-Tiny 通过每 160 ms 在音频块后插入 `<decide_streaming>`，可在音频到达过程中给出连续的 VAD 与 Rolling SNR 决策读数 | 直接证据（回放评测结果）；实时性与泛化未证明 | Sec. 2.2, p. 4；Sec. 4.5, p. 11；Table 8–9, p. 11；Fig. 1（Streaming 分支） | 16 kHz、160 ms 网格：AISHELL-4 VAD 准确率 92.03、F1 95.67、召回 97.35、ROC AUC 89.88、EER 18.35（阈值 0.20 由验证集 F1 选定）；Rolling SNR 十档 ordinal MAE 0.6348、精确档 53.13%、±1 档内 88.79%；1,441 段/286,310 读数与 360 段/29,736 读数 | 评测是“回放录音模拟到达”，论文明确“do not measure real-time inference latency”，不能当作真实时延/吞吐证据；仅两个窗口任务、仅 Tiny、未测 Jev 流式；阈值 0.20 为验证集选定并固定，跨域迁移未验证；滚动 SNR 用最可能档 argmax 而非期望值，与连续 SCORE 接口口径不同 | 模块 C、边界 | slide 11、backup slide 14 |
| C7 | 决策结果的“好不好”依赖任务与读法：Tiny 在部分录音质量误差上低于 Jev（NISQA overall 0.1090 vs 0.1110；VoiceMOS/BVCC 0.0918 vs 0.0969），但在语言相关、位置敏感与发音/韵律任务上明显更弱 | 直接证据（描述性跨任务对比）；因果归因缺失 | Table 4, p. 9；Table 7, p. 11；Sec. 4.2–4.4 | Tiny 在 NISQA overall 与 VoiceMOS/BVCC 的 MAE 更低（0.1090/0.0918），但 Pearson 在 NISQA overall 略低（0.8057 vs 0.8164）、在 VoiceMOS/BVCC 略高（0.8785 vs 0.8673）；FLEURS 40.10 vs 99.10、MINDS-14 46.41 vs 82.88、SpeechOcean762 accuracy 0.1572 vs 0.2164 且相关性更低；Tiny 位置稳定性更差 | 两变体不是控制变量对照（骨干、参数、注意力、训练配方都不同）；Tiny 误差更低不等于整体更好；TMHINT-QI 上 Tiny MAE 0.2340 反而大于 Jev 0.1959；无置信区间/多种子/显著性检验 | 总账与代价、边界 | slide 10、12、backup slide 14 |

**最重要 3 个 Claim 反证审查**：

1. **C1（一次读出免生成）**：证据能隔离“有决策读出接口”这一事实（Eq. 4–5、Fig. 1），但不能隔离效率收益——论文没有同骨干下“自回归文本生成 vs 决策读出”的延迟/FLOPs 对照。因此 MD/PPT 只写“无需生成答案 token 的接口”，把“更省更快”标为作者动机与待测问题（slide 2/12）。
2. **C4（结果强/弱边界）**：Table 4/6/7 能证明该模型在这 32 个配置上的实测值，不能证明相对其他模型的排名，因为无外部基线；也不能证明接口设计是原因。因此不写“SOTA”“领先”，只按任务给数字与边界。
3. **C5（位置稳定性）**：Table 5 与 Fig. 3 能证明同协议下 Jev 比 Tiny 稳定（均值差 <0.3 个百分点 vs 7.00/8.52/5.88 个百分点），但不能证明原因是参数量或随机置换增广；两模型多变量同时变化。PPT 在 slide 8/9 明示混淆项，backup slide 14 给完整 Table 5。

## 论文类型路由

主导类型：新机制/新模块
次导类型：新损失/新表示
路由理由：论文的核心贡献是“预训练 LALM + 专用 Jev 决策头 + 决策 token 读出 + CHOICE/NOUL/SCORE 三种带类型原语”的统一接口机制（Sec. 1 三条贡献、Sec. 2 架构、Fig. 1、Eq. 3–10），并用原语专属损失与异构 SFT 支撑（Sec. 3、Fig. 2、Eq. 11–22）；评测是 32 个数据集–任务配置的覆盖性报告（Sec. 4.1、Table 3），没有新 benchmark 定义、没有系统效率对照、也没有外部基线或模块消融，因此不路由为“新任务/Benchmark”“系统/效率”或“实证/分析”。原语损失与带类型输出表示作为次导线，用于解释训练如何匹配三类标签，而不是把论文强拆成三个并列模块卡点。
证据入口：Sec. 2.1–2.3 与 Fig. 1、Table 1–2、Eq. (1)–(10)（接口与三类读出机制）→ Sec. 3 与 Fig. 2、Eq. (11)–(22)（原语损失与异构监督）→ Sec. 4 与 Table 4–9、Fig. 3（覆盖性结果、位置稳定性、Tiny 流式）→ Sec. 5 与全文缺项（边界与后续）。
故事节拍：前因后果（自回归文本回答有界决策的代价）→ 问题现场（F1 输出形状、F2 异构监督、F3 流式）→ 核心洞察（一个决策位、三套带类型读出）→ 模块 A（决策 token 接口与三类读出，Eq. 4–10）→ 模块 B（原语损失与异构 SFT，Eq. 11–22）→ 模块 C（Tiny `<decide_streaming>` 流式，Sec. 4.5）→ 总账与边界（覆盖报告而非 SOTA）→ 讨论。

## 费曼备课蓝图

| 机制 / Claim | 人话动作（输入→操作→输出） | 因果链（区分来源） | 可算的小例子（toy example，与 MD/SVG 同数） | 边界 / 反事实 | 检查题与常见误解（teach-back） | 跨产物落点 |
| --- | --- | --- | --- | --- | --- | --- |
| 决策 token 一次读出（C1） | 先把问题与回答规格写成文本，再接音频表示，最后放一个可学习的 `<decide>` token；语言解码器因果地读完前面所有内容后，只取 `<decide>` 位置的最终隐藏状态 $h_*$，直接送进三个小仿射头，不再逐字生成答案 | [论文原文] 输入顺序固定为问题→回答规格→音频→决策 token；因果注意力使 $h_*$ 概括任务文本与音频证据；该位置是直接读出点，不生成答案 token（Eq. 4、Sec. 2.2）。[讲者推断] 因为没有“生成答案文本再解析”这一步，下游拿到的是结构化概率/分数而不是字符串。[外部补充] 论文引用 TypeSafe Jev 与 Gemini Decisions API 作为接口灵感（Sec. 1），但未给外部实测对比 | 取 Jev 的 $d=2048$：$h_*\in\mathbb{R}^{2048}$；三个头 $W_C\in\mathbb{R}^{64\times 2048}$、$W_N\in\mathbb{R}^{1\times 2048}$、$W_S\in\mathbb{R}^{10\times 2048}$，按 Eq. (5) 共 $75\times 2048=153600$ 个权重（讲者由维度直接算出）；Tiny 的 $d=1024$ 时为 $75\times 1024=76800$。一条序列只前向一次、只读一个位置；若换成自回归文本回答，需要逐 token 解码再解析，但论文没有给出两者的时间对照 | 反事实：把 `<decide>` 删掉就失去固定读出位置，需额外设计池化或生成答案；把多个问题塞进一次请求时当前实现仍逐个问题前向（Sec. 2.2）。边界：论文未测延迟/FLOPs/吞吐，不能把“免生成”讲成“已证明更快”；不能回答开放式长文本 | 检查题 1：为什么读 `<decide>` 位置而不是音频最后一帧？——因果注意力下它已看过问题、规格与全部音频，且是专门学习的读出位置。检查题 2：三个头是各自独立读不同位置吗？——不是，共享同一个 $h_*$。常见误解：把“一次前向”说成“一次前向可同时回答多个问题”（论文明确多问题需分别前向）。 | MD 0–2 分钟、模块 A、toy callout；SVG `fig1-overview`、`fig3-decision-head`；PPT slide 3/4/5 与 notes 的 Board order/Check question/Teach-back |
| CHOICE / NOUL / SCORE 三种带类型读出（C2） | 同一个 $h_*$ 过三条线性投影得 64/1/10 维 logits；CHOICE 只对前 $N$ 个有效候选做 softmax 取最大；NOUL 对 1 个 logit 做 sigmoid 得命题真概率；SCORE 对前 $K$ 个有效档做 softmax，再算期望档位 $\sum k p_k$ 与归一化分数 | [论文原文] 掩码只让有效 logits 进入归一化，未用位置被排除（Sec. 2.2/2.3）；输出槽位语义由本次回答规格定义，同一索引可在不同问题里表示不同类别（Sec. 2.3）；NOUL 阈值是下游决策规则而非额外模型输出（Sec. 2.3）。[讲者推断] 固定容量把“变长标签空间”变成“固定向量 + 掩码”，不用为每个任务换分类头。[外部补充] 无 | CHOICE：$N=4$ 个有效候选、其余 60 槽屏蔽，logits $z=[2.0,1.0,0.0,-1.0]$，$e^z=[7.389,2.718,1.000,0.368]$，和 $11.475$，softmax 得 $[0.644,0.237,0.087,0.032]$（和为 1，argmax 为第 1 项）。NOUL：$p=0.82$ 对应 logit $z=\ln(0.82/0.18)=1.516$，$\sigma(1.516)=0.820$（与 Fig. 2 的 0.82 一致）。SCORE：$K=4$ 档，$p=[0.20,0.40,0.30,0.10]$（Fig. 2 同数），期望 $=0\times0.20+1\times0.40+2\times0.30+3\times0.10=1.30$，归一化 $1.30/3=0.4333$；若等距映射到 $[1,5]$，$\hat{s}_{[1,5]}=1+4\times0.4333=2.733$ | 反事实：如果 64 槽不屏蔽、对全部 logits 做 softmax，则填充分数会分走概率，argmax/阈值都会漂移（这是设计动机，但论文未给该消融数字）。边界：SCORE 非等距档位只用 $\sum v_k p_k$，正文未给具体 benchmark 映射表；NOUL 二值化阈值随任务变（完整片段评测用 0.5，流式 VAD 用 0.20），阈值不是模型输出；CHOICE 上限 64、SCORE 上限 10 | 检查题 1：如果一道题只有 3 个候选，第 4–64 个 logit 会怎样？——被掩码排除，不参与 softmax、目标质量为 0。检查题 2：NOUL 输出 0.82 是什么？——命题为真的概率，不是“置信度”也不是最终二值判断。常见误解：把 SCORE 的期望档位当“置信度”（Fig. 1 明确写 attribute value, not confidence）；把 softmax 输出当校准概率（论文未做概率校准评估）。 | MD 模块 A、toy callout；SVG `fig3-decision-head`；PPT slide 5；notes 的 Check question |
| 原语专属损失与异构 SFT（C3） | 每个训练样本只有“音频 + 问题 + 激活原语 + 回答规格 + 目标”；按激活原语只算对应损失：CHOICE 交叉熵（训练时随机置换选项与目标）、NOUL 二元交叉熵、SCORE 交叉熵 + CDF 距离 + 期望 SmoothL1；没有该原语标注的样本不产生该头监督 | [论文原文] 缺失标注不提供监督，因此不同标注方案的数据集可联合训练（Sec. 1、Sec. 3.1）；CDF 项惩罚有序位移，SmoothL1 项惩罚期望档位误差，权重 $\lambda_{cdf}=0.25$、$\lambda_{mean}=0.10$（Eq. 20）；CHOICE 随机置换防止依赖固定答案位置（Sec. 3.2）。[讲者推断] 交叉熵管“分布形状”，CDF 管“累积排序”，SmoothL1 管“平均分”，三者互补。[外部补充] 无 | 用 Fig. 2 的 Score 预测 $p=[0.20,0.40,0.30,0.10]$、目标为第 2 档 one-hot $t=[0,0,1,0]$（讲者为可算性明确假设）：$C=-\ln 0.30=1.204$；$P=[0.20,0.60,0.90]$、$T=[0,0,1]$，$(0.20)^2+(0.60)^2+(-0.10)^2=0.41$，$D=0.41/(4-1)=0.1367$；均值误差 $1.30-2=-0.70$，$H(-0.70)=0.5\times0.70^2=0.245$；总损失 $=1.204+0.25\times0.1367+0.10\times0.245=1.263$。置换 toy：候选 [Dog, Rain, Music] 目标槽 0，置换为 [Music, Dog, Rain] 后目标槽变 1，描述与目标一起搬，模型不能靠“总选第 1 槽”取巧 | 反事实：去掉 CDF 或 SmoothL1 只留交叉熵，期望档位不再被直接惩罚；去掉随机置换，模型可能记住固定槽位（这两条都是讲者推断的待验证消融，论文未报告）。边界：论文未给 $\lambda_{lb}$、原语采样频率、训练数据规模/步数/优化器/学习率，也没有任何损失项消融；不能把最终成绩归因给某一项；Fig. 2 是训练示意而非实验证据 | 检查题 1：为什么 SCORE 不能只用交叉熵？——交叉熵匹配分布但不管档位顺序与期望值，加入 CDF 惩罚累积分布偏差、SmoothL1 惩罚均值误差。检查题 2：一条只有情绪标签的录音会训练哪些头？——只训练它激活的 CHOICE 头，NOUL/SCORE 头该样本无监督。常见误解：把随机置换当推理时也打乱（只在训练做）；把缺失标注当负样本。 | MD 模块 B、toy callout；SVG `fig4-readouts`、原图 `src-fig2-sft.png`；PPT slide 6/7；notes 的 Board order |
| 流式 `<decide_streaming>`（C6） | Tiny 在每 160 ms 音频块后放一个独立的 `<decide_streaming>` token；每个这样的位置的因果状态只看到当前及之前的音频，于是同一套三头在不同时间点反复给出 VAD 概率或 SNR 档位 | [论文原文] 两模式共用原语头，靠不同决策 token 区分读出模式；流式下多次读出回答同一问题，不同问题仍分别条件化（Sec. 2.2）；16 kHz、160 ms 网格、回放模拟、每个决策只用当前和此前音频（Sec. 4.5）。[讲者推断] 分块插入读出位把“等整段结束再判”改为“每到边界就可判”。[外部补充] 论文引用 AISHELL-4 作为 VAD 标注来源（Fu et al., 2021） | 16 kHz × 0.16 s = 2,560 个采样点/块（讲者由采样率与网格直接计算）；Rolling SNR 看前 1.28 s = 8 个 160 ms 块；十档索引 0–9，边界 −10、−5、0、5、10、15、20、25、30 dB，读出取最大概率档；VAD 概率与阈值 0.20 比较：如 $p=0.35\ge0.20$ 判有语音、$p=0.12<0.20$ 判无语音（toy 数值，非论文样本）。评测量：286,310 读数 / 1,441 段（平均约 199 个/段）、29,736 读数 / 360 段（约 83 个/段） | 反事实：若只在整段末尾放一个 `<decide>`，就要等录音结束，不能按 160 ms 更新；若用未来音频则违反因果掩码。边界：回放模拟不测真实延迟/吞吐；仅 Tiny、仅 VAD 与 Rolling SNR 两项；Jev 不支持流式；阈值 0.20 是验证集选定并固定，跨域未验证；Rolling SNR 用 argmax 档而非期望，不能直接与连续 SCORE MAE 比较；EER 18.35、精确档仅 53.13% 显示仍有明显误差 | 检查题 1：`<decide_streaming>` 与 `<decide>` 有什么区别？——同一个头，不同可学习 token 标识整段或流式读出模式；流式 token 每个音频块后都出现。检查题 2：第 5 个流式读出的状态能看到第 6 块音频吗？——不能，因果注意力只看当前及之前。常见误解：把 160 ms 当推理延迟（论文明确是决策网格，不是时延实测）；把 95.49% 当流式话轮成绩（Table 6 Smart Turn 整段 NOUL）。 | MD 模块 C、toy callout；SVG `fig1-overview` 底部时间线；PPT slide 11；notes 的 Check question |
| 实验设计与证据读法（C4/C5/C7） | 看结果前先问：假设是什么？干预/变量是谁？对照公平吗？指标口径是什么？反事实/混淆项在哪？ | [论文原文] 32 配置 = 15 CHOICE + 7 NOUL + 10 SCORE；阈值 0.5 决策与连续概率 AUC/EER/Brier 互补；Score 同时看误差与相关；位置稳定性用 64 槽轮换且选 None 记错（Sec. 4.2–4.4）。[讲者推断] 由于没有外部基线与消融，这组实验只能回答“这个接口在各任务上实测多少”，不能回答“哪个设计带来增益”。[外部补充] 无 | 读 Table 5 vs Table 4：MMAU-mini 的 Jev “Native” 轮换均值 76.49 与 Table 4 主表 78.90 差 2.41 个百分点，说明协议不同（轮换均值 vs 原始评测），不可混算；Tiny 在 Table 5 的 MMAU-mini 均值从 71.01 降到 64.01，差 7.00 个百分点（71.01−64.01=7.00 可复算）；NISQA overall 归一化 MAE 0.1110 对应 0.4439 MOS 点（尺度范围为 4 分） | 反事实：若补同骨干“自回归文本生成”对照，才能检验效率主张；若做单损失项消融，才能归因；若换外部基线（ASR/专有模型），才能谈排名。边界/混淆：Jev vs Tiny 同时在骨干、编码器、注意力、训练数据上不同；Table 4 的宏 F1 对 MMAU/MMSU/MMAR 等显示为“—”；In-the-Wild 的 FNR 59.31% 与 AUC 72.55% 说明固定 0.5 阈值与跨阈值排序都不理想；VoxCeleb1-O 的 minDCF 数值论文未报告 | 检查题 1：Table 4 的 78.90 和 Table 5 的 76.49 哪个是“最终准确率”？——两者口径不同，Table 4 是主表准确率，Table 5 是原生轮换均值，不能比较或替换。检查题 2：论文证明了 Jev 比某外部模型好吗？——没有，全文没有外部模型对照。常见误解：把描述性覆盖结果当 SOTA；把 Tiny 在 NISQA MAE 更低说成“Tiny 更好”。 | MD 总账与代价、局限与复现、角色审阅；SVG `fig2-evidence`；PPT slide 8/9/10/12；backup slide 13/14 |

**前因后果卡（备课老师）**：

- 旧范式：大音频语言模型（LALM）以自回归方式生成自然语言答案（如 Qwen2.5-Omni、Qwen3-Omni、SALMONN、Qwen-Audio-3.1-ASR-Flash-Next 等，均见 Sec. 1 引用）。[论文原文]
- 当初为何合理：开放问答、描述、推理等任务输出空间不固定，用自由文本最灵活，且 LALM 预训练语料以 captions/开放问答/多选题为主。[论文原文 + 讲者推断]
- 什么条件下暴露瓶颈：高频、吞吐量大的“有界决策”场景（分类、二选一判断、量表打分），输出只需一个类别/概率/分数，却要逐 token 生成再解析校验；论文明确指出额外计算开销与响应延迟，以及下游软件的解析与验证成本（Sec. 1）。[论文原文；注意：论文只给动机陈述，未给延迟实测数字]
- 本文改写什么假设：输出不必是生成的文本；把问题与回答规格放在前面、音频放在后面、再接一个可学习决策 token，从该位置的解码器状态直接读出结构化带类型结果（Eq. 3–5）。[论文原文]
- 为什么是现在/可行条件：预训练 LALM 已具备指令条件下的音频理解能力（Sec. 1、Sec. 2.1），并已有 Jev 带类型原语（Almeida, 2026）、Gemini Decisions API（Choi & Yu, 2026）与音频域 AudioJev（Lv et al., 2026）的接口探索；本文将其扩展到 CHOICE/NOUL/SCORE 三原语 + 异构音频数据联合 SFT。[论文原文]
- 证据入口：Sec. 1 贡献三条；Fig. 1 与 Eq. 3–10；Sec. 3 与 Eq. 11–22、Fig. 2；Sec. 4 与 Table 4–9、Fig. 3。
- 外部线索与纠偏：[外部补充/目录线索] `2026/Knowledge-Sharing-Catalog.md` #67 的“RLCD 校准概率”“Tiny 话轮 95.49%，每 160ms 流式输出”与 PDF 不符：PDF 全文没有 RLCD，95.49% 是 Table 6 Smart Turn 整段 NOUL 准确率，160 ms 是流式决策网格（Sec. 4.5）。博客归档 `2026/articles/sDTyvUi39YRv9Hr5Y8s_Xg.md` 提到官方 Demo、RLCD 检查点与部署细节，本分享不将其作为事实源，只作为线索并在有问题处回 PDF 核对。未做额外 WebSearch；论文 Intro 与参考文献已足够补齐前因后果。

## 分层 Deck 计划

核心收获：

1. **接口机制**：一个可学习决策 token 的状态 $h_*$，接三套带类型仿射头（CHOICE 2–64 候选、NOUL 1 个真概率、SCORE 2–10 有序档），一次前向直接输出概率/分数，不需要生成答案文本（C1/C2）。
2. **训练机制**：原语专属损失（候选随机置换 + 交叉熵、二元交叉熵、交叉熵 + CDF 距离 + 期望 SmoothL1）让标签异构、缺少部分标注的数据能联合 SFT；但论文没有任何消融，不能把结果归因给单个损失项（C3）。
3. **证据与边界**：32 个配置的结果显示 Jev 在显著线索上强（FLEURS 99.10、MMAU 79.23、VoxCeleb1-O 94.20）、在综合推理/情绪/发音上弱（MMAR 67.70、MELD 38.84 宏 F1、SpeechOcean762 相关性约 0.33–0.43）；Tiny 位置稳定性更差（均值降 7.00/8.52/5.88 个百分点）但支持 160 ms 流式回放评测（VAD F1 95.67、SNR MAE 0.6348 档）；没有外部基线、没有延迟实测、没有消融（C4–C7）。

主线（15分钟，12页，对应 slide 1–12）：

- slide 1 封面：标题、arXiv/机构、两变体、一句核心洞察，视觉锚点用三个大数字（79.23 / 94.20 / 0.1110）。
- slide 2 前因后果与问题现场（0–1.5 min）：旧范式“自回归文本回答”为何合理、在有界高频决策上暴露三类卡点 F1/F2/F3；明确标“延迟未实测”和目录/博客纠偏。
- slide 3 核心洞察与原文 Fig. 1（1.5–3 min）：嵌入 `assets/src-fig1-architecture.png`，三输入框 + 决策头三读出 + `<decide>`/`<decide_streaming>`，讲清输入顺序与“一个状态三头”。
- slide 4 总览重绘（3–4.5 min）：嵌入 `fig1-overview-en.svg` 2× PNG，讲维度链（d=2048/1024、64/1/10）与两变体 Table 1，给出 toy 权重量 153600 / 76800。
- slide 5 模块 A 机制（4.5–6.5 min）：嵌入 `fig3-decision-head-en.svg`，手算 CHOICE `[0.644,0.237,0.087,0.032]`、NOUL 0.82↔1.516、SCORE 期望 1.30 / 归一化 0.4333；强调有效位掩码与槽位语义随问题变化。
- slide 6 模块 B 机制（6.5–8.5 min）：嵌入 `fig4-readouts-en.svg`，手算 C=1.204、D=0.1367、H=0.245、总损失 1.263；讲候选随机置换 toy 与缺标注不监督；明示没有损失消融。
- slide 7 原文 Fig. 2 与训练证据边界（8.5–9.5 min）：嵌入 `assets/src-fig2-sft.png`，三原语损失对应；固定写“论文未报告消融/数据规模/$\lambda_{lb}$”。
- slide 8 CHOICE 证据（9.5–11 min）：嵌入 `fig2-evidence-en.svg`，对比 FLEURS 99.10 vs 40.10、MMSU 82.38 vs 66.58、MMAU 79.23 vs 71.79、MELD 56.85 vs 53.93，以及 Tiny 位置稳定性下降 7.00/8.52/5.88 个百分点；画实验设计（无外部基线、无消融）。
- slide 9 CHOICE 表与位置稳定性原图（11–11.5 min）：嵌入 `assets/src-fig3-position-stability.png` 与关键 Table 5 数字，讲 64 槽协议（选 None 记错）与 Table 4/5 口径差（78.90 vs 76.49）。
- slide 10 NOUL 与 SCORE 证据（11.5–12.5 min）：嵌入 `assets/src-fig5-noul-table.png`，加 NISQA 0.1110≈0.4439 MOS、VoiceMOS 0.0969、In-the-Wild FNR 59.31%、SpeechOcean762 0.33–0.43；对比 Tiny 0.1090/0.0918。
- slide 11 模块 C Tiny 流式（12.5–13.5 min）：原生时间线 160 ms 块 + `<decide_streaming>`；VAD F1 95.67、阈值 0.20；Rolling SNR MAE 0.6348、±1 档 88.79；明确“回放模拟、不测实时延迟”。
- slide 12 总账、边界与收束（13.5–15 min）：三句话 + 三个可证伪讨论题；边界表（无外部基线/无消融/无延迟/仅两项流式/位置稳定性混淆）。

追问备份（对应 slide 13–14，放在主线之后，不挤占 15 分钟）：

- slide 13：`assets/src-fig4-choice-table.png` 原始 Table 4 全表 + 口径提示（MMAU-mini 78.90 vs Table 5 76.49；宏 F1 缺失用“—”）。触发问题：“把 Table 4 每一行念一下/为什么 Tiny 在 NSynth、UrbanSound8K 反而更高？”
- slide 14：`assets/src-fig3-position-stability.png` 复看 + Table 5 全数字 + Table 9 流式口径（VAD 阈值 0.20、Rolling SNR 取 argmax 档、1,441 段/286,310 读数、360 段/29,736 读数）。触发问题：“位置稳定性为什么不能归因给参数量？”“流式为什么不用期望值？”

课后附录（对应 slide 15，自读）：

- slide 15：复现清单与论文缺项（训练数据规模/步数/优化器/学习率、$\lambda_{lb}$、原语采样比例、延迟/FLOPs、外部基线、模块消融、minDCF 数值、非等距 SCORE 映射表均未报告）+ 目录/博客纠偏 + 代码/权重链接与许可证来源说明（许可证仅见目录记录，PDF 未写）。
- 剩余完整表（Table 1–9 全行）全部保留在 MD；PPT 主线只放关键数字、图表与原图。

**完整性说明**：主文 3 图、9 表、22 个编号公式均已在 MD 覆盖矩阵登记并落到 MD；PPT 嵌入 5 张原图（Fig. 1/2/3、Table 4/6 紧裁）与 4 张英文重绘 SVG，主线 12 页 + 追问备份 2 页 + 课后附录 1 页，共 15 页。本地 PDF 无 supplementary，相关缺口已在 slide 15 与 MD 局限披露。

## 审阅结论总览

| 角色 | 结论 | 关键问题 | 已落实修改 |
| --- | --- | --- | --- |
| 基础较差的学弟 | 通过（需先补三原语与指标底座） | 初读不知 softmax/sigmoid/期望档位/EER/Brier 区别；目录把 95.49% 说成流式话轮；不清楚 160 ms 是网格不是延迟 | 增加“答题卡三形状”类比、逐符号白话解释、CHOICE/NOUL/SCORE 手算 toy、指标方向表，并在 0–2 分钟显式纠正目录/博客两处误读 |
| 导师 | 通过（定位为接口/技术报告） | 易把覆盖性结果说成 SOTA；无外部基线、无消融、无延迟；创新点需分层 | 新增创新三层（接口层/训练层/工程与评测）、边界清单与 3 个可证伪后续最小实验 |
| UI 设计师 | 通过（图/PPT 已重构） | 旧 SVG 是“标题+圆角框+结论句”，无真实数字/坐标；旧 PPT 仅 4 媒体、备注无教学提示；图 2 过密 | 重绘 4 对 SVG 为数据/几何图（真实柱/曲线/概率条/toy 公式）；PPT 重建为 15 页 9 媒体，每页备注含 Board order/Check question/Teach-back |
| 原作者 | 通过（口径已标） | 目录/博客的 RLCD 与“Tiny 话轮 95.49% 流式”论文没有；Table 4 与 Table 5 口径不同；NISQA 0.1110 与 0.4439 MOS 换算；缺失消融 | 删除 RLCD 表述并三处说明；95.49 归位 Table 6 Smart Turn 整段；标注 Table 4/5 协议差与 0.1110→0.4439 的尺度换算；所有公式数字按 PDF 逐条核对；缺失项标“未报告” |
| 备课老师 | 通过（toy/反事实/检查题/前因后果齐全） | 旧稿缺原文全量清点、论证图、类型路由、费曼蓝图、分层计划与实施设计；教学图缺“为什么有效”的几何/数学原型 | 补齐五个规划节与五角色；新增决策位、三读出、SCORE 损失、流式四个 toy 及反事实/检查题；`fig2-evidence` 画出假设→干预→对照→指标→反事实与混淆项；`fig3/fig4` 用真实数字手算 |

## 1. 基础较差的学弟视角：是否清晰直观

**做得好的地方**

- 开场先不抛结构，而用“客服语音：现在有没有人说话？用户说完没？音质几分？”三个问题对应 CHOICE/NOUL/SCORE，先建立“输出形状”直觉。
- 用“答题卡/打分表”类比：问题与回答规格是题干，音频是材料，`<decide>` 是“把答题卡交给老师”的位置；类比后立即回到论文语言（决策 token 位置、三仿射头）。
- 每个核心公式旁有手算数字：CHOICE 4 个候选 softmax、NOUL 0.82 ↔ 1.516、SCORE 期望 1.30 与损失 1.263，数字与 REVIEW 蓝图和 SVG 一致。
- 指标表给方向与出处：准确率/宏 F1/语义一致性越高越好；MAE/RMSE/EER/Brier 越低越好；ROC AUC/Pearson/Spearman 越高越好。

**发现并修正的问题**

1. 初稿直接写“决策头 $W_C\in\mathbb{R}^{64\times d}$”而没解释 64/1/10 从哪来、为什么是固定容量。→ 在模块 A 先讲“所有任务共用固定形状的答题卡，用掩码划掉不用的格子”，再给维度和 toy；补 $75\times2048=153600$ 的权重量手算。
2. “160 ms 流式”容易被理解成“每 160 ms 出一个答案所以延迟 160 ms”。→ 在模块 C 与局限两处明确：160 ms 是决策网格，论文明确测量基于回放模拟、不测实时推理延迟。
3. 初稿沿用目录“Tiny 话轮 95.49%，流式”与“RLCD 校准”。→ 核对 PDF 后删除 RLCD；把 95.49% 放回 Table 6 Smart Turn（整段 NOUL）并写明流式表只有 VAD F1 95.67 与 Rolling SNR MAE 0.6348。
4. “Table 4 的 78.90 与 Table 5 的 76.49 冲突？”→ 在总账与 slide 9 加入口径说明：Table 4 是主表准确率，Table 5 Native 是 1,000 题原生轮换均值，协议不同不可混算。
5. EER/Brier/ROC AUC 首次出现无定义。→ 在概念 4 指标表给一句话定义与方向。

**尚未解决的提醒**：MoE 路由（256 专家选 8）、router z-loss、Smoothed L1 等术语对基础弱者仍偏专业，PPT 只在 slide 2/4/6 口头点到，不要求记公式。

## 2. 导师视角：理解深度、真实创新点、价值与后续工作

**对文献的理解**

- 问题定义清楚：不是“再训一个更大的音频模型”，而是把高频有界音频决策从“生成文本再解析”改成“固定读出位置 + 带类型概率头”；输出空间由自然语言回答规格声明，下游可直接消费概率/分数。
- 证据链：接口定义（Sec. 2、Eq. 3–10、Fig. 1）→ 训练目标（Sec. 3、Eq. 11–22、Fig. 2）→ 覆盖性评测（Sec. 4、Table 4–9、Fig. 3）。链条完整但缺“因果隔离”与“外部对照”两环，因此定位为“技术报告 + 接口与覆盖性证据”，不是“音频决策 SOTA 论文”。

**真实创新点分层（避免把结果数字当创新）**

1. **接口层（最强）**：在预训练 LALM 上增加可学习 `<decide>` / `<decide_streaming>` 位置与三套固定容量带类型头；输入顺序固定为问题→回答规格→音频→决策 token；一个共享状态服务三种原语；输出索引语义由问题回答规格决定而非固定全局类别。
2. **训练层（中等）**：异构标注的统一五元组格式（缺失标注不监督）；CHOICE 随机置换增广；SCORE 的“交叉熵 + CDF 距离 + 期望 SmoothL1”组合（0.25/0.10）；Tiny 整段与流式联合 SFT；MoE 辅助损失只用于 Jev。
3. **工程与评测层**：两变体配置（35B-A3B MoE + 636M 编码器 / 0.8B 稠密 + 160M 编码器）；32 个配置覆盖 15/7/10 三类原语；64 槽答案位置稳定性协议（补 None 并轮换、选 None 记错）与语义一致性指标；流式 160 ms 网格与两项回放评测。

**价值与边界**

- 可迁移价值：任何“有界输出”的多模态决策都可以借用“声明式回答规格 + 决策 token 读出 + 类型化头”的接口范式；原语损失组合对有序评分任务有参考价值；64 槽轮换协议可作为答题位置鲁棒性的评测模板。
- 边界：无外部基线，不能谈相对排名；无消融，不能把任何增益归因给决策 token、随机置换、CDF/SmoothL1 或联合流式训练；无延迟/FLOPs/吞吐/显存实测，效率主张未证；仅 Tiny 流式且只测回放、仅两项任务；多问题需分别前向；Table 4 宏 F1 对 MMAU/MMSU/MMAR 空缺；In-the-Wild FNR 59.31%、SpeechOcean762 相关性 0.33–0.43、TMHINT-QI Tiny 误差更大；目录/博客的 RLCD 与“话轮流式 95.49%”不属论文。
- 讲者观点（非论文结论）的后续可证伪问题：
  1. 效率：固定同一 Qwen3.5 骨干，对照“自回归生成单个答案 token 再解析”与“决策 token 读出”，测首 token/端到端延迟、FLOPs、吞吐与显存，检验“免生成更省更快”是否成立。
  2. 归因：分别去掉候选随机置换、CDF 项、SmoothL1 项、整段+流式联合训练，测 Table 4/5/9 变化，定位位置稳定性与评分误差来源。
  3. 泛化/校准：给 NOUL/SCORE 加校准评估或校准训练（ECE/Brier/可靠性曲线），并把流式阈值 0.20 迁移到新域/新先验，验证阈值与概率校准是否可迁移；同时补外部基线（专用 VAD/说话人验证/质量模型）定位真实价值。

**结论**：创新点应表述为“在预训练 LALM 上用决策 token 与三种带类型头统一有界音频决策接口，并用原语专属损失在异构标注上做 SFT”，而不是“提出了更强的音频理解模型”。

## 3. UI 设计师视角：presentation 效果

**视觉系统**

- 颜色语义贯穿 SVG 与 PPT：输入/问题蓝 `#2563eb`、音频/编码青 `#0d9488`、决策 token/头紫 `#7c3aed`、读出/关键数字橙 `#ea580c`、遮罩灰 `#94a3b8`；背景 `#f8fafc`、正文 `#0f172a`、辅助 `#475569`。主色一蓝一青，紫/橙只作模块与关键量识别。
- 字体：中文 `Microsoft YaHei`、拉丁 `Segoe UI`；标题 32–44pt（1280×720）、正文 16–22pt、脚注 11–13pt；SVG 内标题 25–27px、正文 12–14px、关键数字 16–20px。

**发现并修正的问题**

1. 旧版 4 张 SVG（`fig1-overview`、`fig2-evidence`、`fig3-decision-head`、`fig4-readouts`）是“4 个圆角卡片 + 箭头 + 结论句”，没有坐标、数值或变化，违反“禁止文本框住文字”。→ 全部重绘：fig1 画 token 序列与因果注意力 + 三读出图表 + 流式时间线；fig2 画真实成对柱（Jev vs Tiny）+ 位置稳定性 dumbbell 降幅 + 实验设计条；fig3 画 64 槽掩码网格 + softmax/sigmoid 曲线/柱 toy；fig4 画预测/目标分布 + CDF 差值 + 损失逐项数值。
2. 图 2 若同时放 CHOICE/NOUL/SCORE 全部指标会过密。→ fig2 只取 6 组 CHOICE 代表柱与 3 个位置稳定性降幅；其余数字留在 MD 全表、slide 9/10 与 backup。
3. 英文长标签可能溢出。→ 所有英文标签控制在卡片/坐标内，逐张用 Edge 无头截图检查；中文与英文共用同一几何布局，仅替换文字。
4. 旧 PPT 仅 12 页、4 个媒体、全为图片卡片、备注无教学提示；方法/证据页未形成“问题→机制→证据”节奏。→ 重建为 15 页（12 主线 + 2 备份 + 1 附录），嵌入 9 个媒体（4 英文 SVG 2× PNG + 5 原图/原表紧裁），连续标题成因果链，方法页用机制图 + 三 callout，证据页用原图/图表 + 大数字 + 实验设计 + 边界。
5. 封面与收束页避免空泛“谢谢”：封面以 79.23 / 94.20 / 0.1110 三个大数字与三原语色块作锚点；收束给 3 句话 + 3 个可证伪问题。

**版式与节奏**：0–3 分钟 3 页（封面/前因后果/原图洞察）→ 3–9.5 分钟 5 页（重绘总览/两机制 toy/原图 SFT/CHOICE 证据）→ 9.5–13.5 分钟 3 页（表与原图/NOUL-SCORE/流式）→ 13.5–15 分钟 1 页收束；每 2–3 页形成小闭环，每节标题就是结论句。

## 4. 原作者视角：原义与事实边界

**逐条核对结果**

- 公式：Eq. (1) $a=A_\theta(E_\phi(x))$；Eq. (2) 自回归 SFT 条件概率；Eq. (3) 接口 $f_\theta(x,q,c)=r_\tau$；Eq. (4) $\mathbf{H}=D_\theta(\mathrm{Fuse}(\mathrm{Embed}(\mathrm{Serialize}(q,c)),\mathbf{a},e_{\mathrm{decide}}))$，$h_*=\mathbf{H}_{t_*}$；Eq. (5) 三个仿射投影与 $W_C\in\mathbb{R}^{64\times d}$、$W_N\in\mathbb{R}^{1\times d}$、$W_S\in\mathbb{R}^{10\times d}$、$d=1024/2048$；Eq. (6) 候选 softmax 与 argmax；Eq. (7) sigmoid；Eq. (8) 档位 softmax；Eq. (9) 期望索引与归一化；Eq. (10) 等距映射与非等距加权和；Eq. (11)–(12) 候选 CE；Eq. (13) BCE；Eq. (14) 档位 softmax；Eq. (15)–(16) 期望与 CDF；Eq. (17)–(19) 三项分量；Eq. (20) 组合与 $\lambda_{cdf}=0.25$、$\lambda_{mean}=0.10$；Eq. (21)–(22) 单样本与总 SFT 目标（Jev 加 $\lambda_{lb}\mathcal{L}_{lb}^{Jev}+\mathcal{L}_{rz}$，Tiny 仅 $\mathcal{L}_{dec}$）。均已按 PDF 页面逐项核对。
- 模型：Jev 编码器约 636M 全注意力 + Qwen3.5-35B-A3B（40 层、d=2048、256 路由专家、每 token 选 8、35B 总参、3B 激活、非流式）；Tiny 编码器约 160M、160 ms 局部注意力 + Qwen3.5-0.8B（24 层、d=1024、整段+流式）；适配器合并相邻帧并投影。已核对。
- 数字：Table 4 十五行逐格核对（含 MMAU-mini 78.90、MMAU 79.23、MMSU 82.38、MMAR 67.70、MELD 56.85/38.84、FLEURS 99.10/40.10、Samrömur age 67.50/55.50、NSynth 73.44/77.20）；Table 5 全格（76.49/76.74、82.23/82.07、68.04/68.08；Tiny 71.01/64.01、65.99/57.47、53.75/47.87）；Table 6 全格（VoxCeleb1-O 94.20/93.23、Clotho-AQA 77.14/69.67、PodSarc 99.86/99.86、In-the-Wild 69.04/69.46、AMI 93.70/91.30 与 89.80/86.90、Smart Turn 96.39/95.49）；Table 7 全部十行逐格（NISQA overall 0.1110/0.1090、RMSE 0.1405/0.1402、Pearson 0.8164/0.8057、Spearman 0.8113/0.7824；VoiceMOS/BVCC 0.0969/0.0918；SpeechOcean762 accuracy 0.2164/0.1572；TMHINT-QI 0.1959/0.2340）；Table 8/9 全格与阈值 0.20。均已核对。
- 口径：“Table 4 的 MMAU-mini 78.90”与“Table 5 的 Jev Native 76.49”不是同一协议（主表准确率 vs 原生轮换均值），MD 与 PPT 均显式说明不混算；NISQA overall 归一化 MAE 0.1110 对应 0.4439 MOS 点（尺度范围 4 分，四舍五入差异），正文表述为“等效/对应”，不写成精确等式；Table 6 的 FNR 59.31% 与 Smart Turn FPR 3.98%/FNR 3.24% 为正文 Sec. 4.3 陈述，不在表 6 列中，已按正文标注；VoxCeleb1-O minDCF 先验 0.01/0.05 只在 Sec. 4.3 提及、无数值，标“未报告”。
- 输出语义：NOUL 原生输出是概率、阈值是下游规则；SCORE 原生输出是期望档位（0..K-1）与档位概率，应用单位映射需与参考评分使用同一映射（Sec. 2.3）；Fig. 1 强调“Attribute value, not confidence”，不要在正文把期望档位叫置信度。
- 纠偏：目录 #67 的“RLCD 校准概率”与“Tiny 话轮 95.49%，每 160ms 流式输出”在 PDF 中无依据；95.49% 是 Table 6 Smart Turn（整段 NOUL），流式是 Tiny 在 160 ms 网格上的回放评测（Table 9）。博客归档中官方 Demo、RLCD 检查点、部署细节等仅作线索，本分享未引用其数字作为论文事实。
- 归属：答题卡类比、$75\times2048=153600$ 权重量计算、2,560 采样点/块、8 块=1.28 s、每条 AISHELL-4 段约 199 个读数等均为讲者由论文维度/采样率直接推算，已在正文标“讲者计算/讲者推断”；后续实验建议均为讲者观点。

**边界与防过度解读**

- 不写“SOTA/领先/超过某模型”：全文无外部音频模型对照。
- 不写“决策头带来 X% 提升”：无消融；结果只能证明该模型在该配置下达到某数值。
- 不把 Tiny 的 NISQA/VoiceMOS 更低 MAE 讲成“Tiny 全面更好”：语言依赖任务、位置稳定性与 TMHINT-QI 误差均更弱。
- 不把 160 ms 讲成延迟；不把 95.49% 讲成流式；不把 SCORE 期望当置信度；不把论文训练流程说成 RLCD（本文只用 SFT 原语损失）。
- 本地 PDF 13 页无 supplementary/appendix；训练数据规模、步数、优化器、学习率、$\lambda_{lb}$、原语采样比例、延迟/FLOPs 等未报告项已明确披露。

## 5. 备课老师视角：前因后果、费曼式原理与实验设计

**前因后果是否讲清**

- 已在 REVIEW 费曼蓝图的“前因后果卡”与 MD 的“前因后果/问题现场”写明：旧范式是 LALM 自回归生成自然语言答案；当初合理是因为开放输出空间灵活；在有界、高频、需下游消费的概率/判断/评分场景下暴露“生成+解析”开销与输出空间不固定问题；本文改写假设为“输出不必是生成的文本，可从决策 token 状态直接读带类型结果”；为什么现在可行是预训练 LALM 已具指令条件音频理解 + Jev/Gemini/AudioJev 的接口探索。论文 Intro 已足够，未强行外部检索；目录/博客作为 `[外部补充/目录线索]` 标注并与 `[论文原文]` 区分，发现并纠正 RLCD 与流式 95.49% 两处误读。

**原理是否达到费曼式可讲**

- 四个 toy 已写入蓝图并落到 MD/图/PPT：
  1. 决策位一次读出（d=2048/1024、75×d 权重、`<decide>` 位置、多问题分别前向）→ MD 模块 A、`fig1-overview`、`fig3-decision-head`、slide 3/4/5；
  2. 三读出 toy（CHOICE `[0.644,0.237,0.087,0.032]`、NOUL 0.82↔1.516、SCORE 期望 1.30/归一化 0.4333/映射 2.733）→ MD 模块 A、`fig3-decision-head`、slide 5；
  3. SCORE 损失 toy（C=1.204、D=0.1367、H=0.245、总 1.263）与置换 toy → MD 模块 B、`fig4-readouts`、slide 6；
  4. 流式 toy（160 ms=2,560 采样点、1.28 s=8 块、286,310/1,441≈199、29,736/360≈83、阈值 0.20）→ MD 模块 C、slide 11。
- 常见误解已修正：160 ms 不是延迟；95.49% 不是流式；SCORE 期望不是置信度；Table 4 78.90 与 Table 5 76.49 口径不同；RLCD 不在论文中；损失没有消融不能归因。

**实验设计可视化与反事实**

- `fig2-evidence` 明确画出实验设计条：假设（接口在显著线索上可用、位置稳定性依赖模型）→ 干预/对象（Jev vs Jev-Tiny、64 槽轮换）→ 对照（原生轮换均值 vs 64 槽；但无外部模型基线、无模块消融）→ 指标（top-1 准确率、语义一致性、EER/Brier、MAE/Pearson/Spearman、F1）→ 反事实/混淆（两模型多变量同时变化；Table 4/5 协议差；回放非实时）。
- 正反事实在 MD/slide 9/12/14 明示：若补自回归文本对照才能验证效率；若补单损失消融才能归因；若换外部基线才能谈排名；若 Tiny 只改骨干不换数据/训练则不能归因容量。
- 主结果 Table 4/5/6/7/9 已逐行入 MD；PPT 用原表/原图 + 大数字 + 边界，不只贴 SOTA。

**检查题与讲者备注**

- 每个核心机制在费曼蓝图给出 2 个 teach-back 问题及常见误解；PPT 每页英文备注均含 `Board order`、`Check question`、`Teach-back` 三个短语，备注 2–5 句含过渡与答案要点。
- 本轮发现并修改：旧 REVIEW 缺五节规划与备课老师角色；旧 SVG 无真实数据/几何；旧 PPT 只有 4 媒体且备注无教学提示；旧 MD 沿用目录 RLCD 与流式 95.49 误读；旧表未逐行核对 PDF。均已在本版修正，见下方校验记录与最终 validator 输出。

## 交付校验清单

- [x] 中英 Markdown 公式全部 LaTeX，无围栏代码块/伪公式；表格列数一致；本地链接存在（`../../../../papers/arxiv-2610.21614.pdf`、`../../../articles/sDTyvUi39YRv9Hr5Y8s_Xg.md`）
- [x] 英文 Markdown 无 CJK；中英十进制数字多重集一致（validator 通过，无 `PARITY` 警告）
- [x] 5 张原文关键图/表紧裁入 `assets/src-fig1–5-*.png`，每张 ≥800 px 宽、>8000 字节、无正文 caption，且中英 MD 均嵌入并配图注
- [x] 4 组双语 SVG（`fig1-overview`、`fig2-evidence`、`fig3-decision-head`、`fig4-readouts`）无 `data-math`、英文无 CJK、真实数据/几何/toy，中英 MD 均嵌入
- [x] 15 页原生 PPTX（12 主线 + 2 追问备份 + 1 课后附录）已生成，嵌入 9 个媒体文件（4 张英文 SVG 2× PNG + 5 张原文图/表）；`check_deck` / `save_document` 0 issue；15 页英文备注均 ≥40 字符并含 Board order / Check question / Teach-back
- [x] 整页视觉预览未做（本机无安全 headless Office 渲染器，full-slide visual preview not performed）；已逐张检查 4 张英文 SVG 的 Edge 无头截图与 5 张原文裁切，并按 `put_page` 图片 frame 尺寸与 `check_deck` 审计核对；`[VISUAL]` 警告保留并在此披露

## 校验与复现记录

- 命令：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/Qwen-Audio-Jev"`
- 实际结果：`Summary: 0 failure(s), 1 warning(s)`。全部 OK 项包括：英文 MD 无 CJK；中/英 MD 与 REVIEW 链接、表格、显式派生算术；论证图 7 条可追溯 Claim；路由 `新机制/新模块`；5 张原文图尺寸；4 组双语 SVG（无 data-math、英文无 CJK、中英互相嵌入）；`bilingual decimal multisets match`；PPTX 9 个嵌入媒体、15 slides / 15 notes pages / 15 teaching-guided notes；`分层 Deck 计划` 页码引用 ≤15。唯一警告为 `[VISUAL]`。
- 已核对项：英/中 MD 链接、表格、显式派生算术；论证图 7 条可追溯 Claim；路由 `新机制/新模块`；5 张原文图尺寸；4 组双语 SVG；双语小数目多重集；PPTX 嵌入媒体 9 个、15 slides / 15 notes pages / 15 teaching-guided notes；`分层 Deck 计划` 页码引用不超过 15。
- 警告 `[VISUAL]`：整页视觉预览未做（full-slide visual preview not performed）；`check_deck` 的几何/文本审计、Edge 无头 SVG 截图检查与原文裁切检查不能替代整页渲染检查，按 skill 规则保留并披露。
- PPTX 保存：`check_deck` 与 `save_document` 使用同一 15 页 requirements（`slideCount=15`，每页 `notes` 必需），均返回 `delivery.status=complete`、`issueCount=0`、`issues=[]`；`save_document` 返回 `saved=true` 与 `saved-file-reopened`。`auditSummary=needs_review` 共 10 条 advisory：slide 2 页脚灰色文字对比度 2.56:1 1 条 + 9 页的小字号可读性建议；未报溢出、遮挡或交付缺项，已在此披露。
- 本地 PDF 缺口：13 页主文 + 参考文献，无 supplement/appendix；训练数据规模、步数、优化器、学习率、$\lambda_{lb}$、延迟/FLOPs、外部基线、模块消融、minDCF 数值、非等距 SCORE 映射表均标“未报告”。
- 目录/博客纠偏：`#67` 的“RLCD 校准概率”“Tiny 话轮 95.49% 流式”与 PDF 不符，已在 MD、PPT 与审阅三处纠正并说明。

<!-- story-v2:start -->
## 故事化重生成记录（v2 升级）

- 以 PDF 13 页全文为唯一事实源，重建 `## 原文全量清点`（3 图 + 9 表 + 22 公式 + 全部章节与缺口）与 7 条证据分级 Claim；新增 `## 论文类型路由`（新机制/新模块，次导 新损失/新表示）与 4 个机制/实验设计费曼蓝图。
- 重新抽取 5 张紧裁原图/表（Fig. 1/2/3、Table 4/6）并嵌入中英 MD；重绘 4 对真实数据/几何 SVG，替换旧版“文字装框”图。
- 15 页原生 PPTX 重建（12 主线 + 2 追问备份 + 1 附录），9 个媒体、全英文教学备注含 Board order / Check question / Teach-back；`check_deck`/`save_document` 0 issue。
- 修正旧稿与目录的 RLCD、95.49% 流式、Table 4/5 口径混用问题；所有未报告项显式标注；validator 结果见上。
<!-- story-v2:end -->

## 原生公式（OMML）注入记录（2026-12-18）

### 触发

- 上一轮交付的 deck 全部数学都是 Unicode 伪文本（`h*`、`λ_cdf=0.25`、`t∈[0,1]`、`/(K−1)`），12pt 卡片里会被读成 `Wq=0qwcdc`，讲者只能临场口头更正。本轮把 deck 文本层**已有**的记法转成 PowerPoint 原生公式对象（`<a14:m><m:oMath>`），只在 OOXML 层用 `scripts/math-inject.mjs` 改写，未调用任何 office MCP 写入。
- 映射文件：`math-map.mjs`（本目录，与 REVIEW.md 同级）。每条 job 旁边注明对应的 `Qwen-Audio-Jev-zh.md` 行号（`-en.md` 同步行号）。
- 备份：`Qwen-Audio-Jev-sharing_bak_1.pptx`（本轮首次备份，无 `_bak_1` 既存冲突）。
- **自此该 deck 永久转为 OOXML 工作流**：`deck-guard.mjs` 判 `HARD BLOCK`。MCP 的 pptx 读取器只解析 `mc:Fallback`，对它保存 = 静默删除全部 21 条原生公式（含用户日后手工做的）。

### 页码映射

`ppt/_rels/presentation.xml.rels` + `<p:sldIdLst>` 实测：`ppt/slides/slideN.xml` **等于**放映第 N 页（15 页全为恒等映射，无重排）。因此下表、`--scan` 的 `pN` 与页脚 `N / 15` 三者一致。

### 逐页公式清单（21 条 / 10 页）

| 页（=文件） | 条数 | 段落（宿主字号） | 原文 → 结构 | MD 交叉核对 |
| --- | --- | --- | --- | --- |
| 1 = slide1 | 1 | 核心洞察卡（1900） | `h*` → `sSub(h, *)` | zh:18、zh:62（Eq. 4 $h_*$） |
| 2 = slide2 | 1 | F2 本文改法（1300 粗） | `h*` → `sSub(h, *)` | zh:18、zh:97 |
| 3 = slide3 | 1 | 输入顺序行（1300） | `h*` → `sSub(h, *)` | zh:62（$h_*=\mathbf{H}_{t_*}$） |
| 4 = slide4 | 3 | 维度链卡（1300） | `75×d` → `75 × 𝑑` | zh:80（$(64+1+10)\times d=75\times d$） |
|  |  | 变体行（1150） | `d=2048`、`d=1024` → `𝑑=值` | zh:66（Eq. 5 $d=1024$ Tiny / $2048$ Jev） |
| 5 = slide5 | 2 | 标题（2500 粗）、关键差异（1200 粗） | `h*` ×2 → `sSub(h, *)` | zh:62、zh:112 |
| 6 = slide6 | 5 | SCORE toy 行（1300） | `C=1.204`、`D=0.1367`、`H=0.245`、`λ_cdf=0.25`、`λ_mean=0.10` | zh:156/157/158（toy 逐项）、zh:145（Eq. 20） |
| 7 = slide7 | 5 | NOUL 卡（1150） | `t∈[0,1]`（方括号为字面 `m:t`） | zh:134（软标签 $\in[0,1]$；deck 用 t，照 deck） |
|  |  | SCORE 卡（1150） | `(K−1)` → `m:d`（默认圆括号）、`λ_cdf=0.25`、`λ_mean=0.10` | zh:141（Eq. 18 $\frac{1}{K_i-1}$，deck 不写 $K_i$ 与求和，按 deck 层级） |
|  |  | 页脚（1000） | `λ_lb` → `sSub(λ, 正体 lb)` | zh:149（Eq. 22）、zh:162、zh:340 |
| 11 = slide11 | 1 | VAD 卡（1150） | `p ≥ 0.20` → `𝑝 ≥ 0.20` | zh:190（阈值 0.20 比较；deck 写不等号，不改成 MD 的等式） |
| 12 = slide12 | 1 | 三句话带走 1（1200） | `h*` → `sSub(h, *)` | zh:18、zh:97 |
| 15 = slide15 | 1 | 未报告清单（1150） | `λ_lb` | zh:162、zh:340 |

- 结构统计（`math-proof.mjs` 的构件普查，按“每条公式是否含该构件”计）：`oMath=21 r=21 t=21 rPr=21 sty=21 ctrlPr=13 e=13 sSub=12 sSubPr=12 sub=12 d=1 dPr=1`，`empty-flatten equations: none`。
- 12 条带下标（6×`h*` + 4×`λ_cdf/λ_mean` + 2×`λ_lb`）、1 条带定界符、0 条分式、0 条 nary、0 条 `m:acc`（deck 文本层没有附加符：组合符扫描为空）。**没有引入堆叠分式或 `undOvr` 求和**，12pt 行盒只增加一个下标组，不会因结构变高。
- 体例说明：`λ_lb` 的下标在 zh:149 写作 `\lambda_{lb}`（LaTeX 斜体），本轮按同页 `\lambda_{\mathrm{cdf}}/\mathrm{mean}` 的缩写词正体统一为 `M.up("lb")`。这是排版选择，不改变任何字符；`--verify` 的 Choice/Fallback 审计对两者都成立。
- 表格单元格：本 deck **无** `<a:tbl>`（实测 `tables: none`），故无“未做（表格内）”项；亦无 `<a:fld>` 段落（实测 `fields: none`），页脚是纯文本 run。

### 刻意保持纯文本的 run（按组给理由）

`--scan` 在注入后仍报 4 条；连同被闸门/规则主动排除的，全量如下。

1. **装饰性 `·` 与正文箭头**（`[product]` 误报，非乘号）：p1 `MMAU（完整）· Jev 准确率`、`VoxCeleb1-O · Jev 准确率`、`NISQA overall · Jev MAE（越低越好）`、`arXiv:2610.21614 · 13 页 · …`；p2 `F1 · 输出空间不固定` 等三张卡标题；p7 `CHOICE · Eq. 11–12`、`NOUL · Eq. 13`、`SCORE · Eq. 14–20`；p9/p10/p14 数据分隔 `76.49 / 76.74 · Tiny 71.01 / 64.01`；p11 `准确率 92.03 · F1 95.67 · 召回 97.35`；p12 `无外部基线 → 不谈 SOTA/排名。` 等三条；p11 时间轴标签 `t →`。理由：分隔符/箭头是版式符号，念的是标签不是数学。
2. **数据对与“前→后”数值迁移**（p9 `92.43 / 95.11 / 91.68 → 93.24 / 95.26 / 91.75`、p14 `Jev：76.49→76.74 / 82.23→82.07 / 68.04→68.08`、`降幅（百分点）：Jev 0.25 / 0.16 / 0.04`、p10 全部 `MAE 0.1110 / 0.1090`、`Pearson 0.8164 / 0.8057` 等）：纯读数，无符号、无脚本，转公式只会把数字搬进数学区。
3. **带单位的算术链**（`[relation]`/`[unit]` 命中）：p11 `16 kHz × 0.16 s = 2,560 采样点/块；1.28 s 窗口 = 8 块`、p11 `160 ms = 0.16 × 16,000 = 2,560 采样点/块；1.28 s = 8 块。`、p11 `1.28 s = 8 块窗口滚动判级；不是连续 dB 回归。`、p14 `1.28 s 窗口 = 8 × 160 ms`、p13 `32 配置 = 15 CHOICE + 7 NOUL + 10 SCORE（Table 4/6/7）`、p1 `主线 12 页（15 分钟）+ 追问备份 2 页 + 课后附录 1 页 = 15 页`。理由：操作数全是数字+单位，`kHz / ms / s / 采样点 / 段 / 块` 必须保持正体，且等式两侧紧贴中文量词——放进数学区要么把 CJK 塞进 Cambria Math（无中文字形，本机无法目测），要么把单位写成斜体变量（错）。zh:189 也把同一句写在 `$…$` 之外（只有 $1.28/0.16=8$ 进了数学模式），与 deck 的 prose 体例一致。
4. **讲者换算的近似式**：p15 `⑥ NISQA 0.1110≈0.4439 MOS 是讲者换算`。理由：无符号参与；MD zh:320 的完整换算链 $0.1110\times4=0.4440$ **不在 deck 文本层**，按“只转已有记法、不补全算式”的硬约束保持原样。
5. **文献/章节引用**：`Eq. 2`、`Eq. 3–10`、`Eq. 6–10`、`Eq. 11–12`、`Eq. 13`、`Eq. 14–20`、`Eq. 21–22`、`Table 4/5/6/7/8/9`、`Fig. 1/2/3`、`Sec. 2/2.1/2.2/2.3/3/4.2/4.3`、`pp.9–10`、`（p.11）`。理由：引用不是表达式（`--scan` 的 `eqcite/refcite` 闸门同样排除）。
6. **代码、模型名、文件名与维度模板**：`<decide>`、`<decide_streaming>`（`[script]` 对 `e_s` 的误报）、`Qwen3.5-35B-A3B`、`Qwen3.5-0.8B`、`arXiv:2610.21614`、`github.com/QwenAudio/Qwen-Audio-Jev`、`sDTyvUi39YRv9Hr5Y8s_Xg.md`、`fig1-overview-en.svg（2× PNG）`、p1 标题 `维度链 2048 → 64/1/10`、`64 槽`、`10 档（0–9）`、`边界 −10…+30 dB`、`53.13%`、`±1 档 88.79%`、`0.3249–0.4117`。理由：标识符/形状模板/百分比与区间，转成公式反而失去等宽语义并引入斜体。
7. **正文里的裸单字母**：p3 `问题 q → 回答规格 c → 音频 a`、p11 轴标签 `t →`。理由：规则明确“散文中的单个字母保持纯文本”；且这些字母在 deck 里没有脚本、没有算子。**代价**：p3 同页已有 `h*` 公式，`q/c/a` 仍是正文字体，属已知混排；若日后要统一，`math-inject.mjs` 支持对已包 shape 的 `<mc:Choice>` 分支增量补注入，无需回滚。
8. **术语/函数名（无自变量）**：`sigmoid`、`softmax`、`argmax`、`SmoothL1`、`CDF`、`Brier`、`ECE`、`MAE/RMSE/Pearson/Spearman/AUC/EER/FNR/minDCF`。理由：`m:func` 需要自变量，deck 只提到名字（p14 `取 argmax 档 → MAE 0.6348 档` 是流程箭头）。
9. **含中文分子的分式**：p7 `CE + CDF 平方误差/(K−1) + 期望 SmoothL1`——只把 `(K−1)` 转成 `m:d`（圆括号允许来自 `M.del` 默认 `begChr/endChr`），除号与中文分子留在正文 run。理由：`m:num` 里放 CJK 会让 Cambria Math 走字体回退，本机没有 headless PPTX 渲染器可核对版式，风险大于收益。
10. **备注页（notesSlides）**：15 页英文备注含 `h*`、`a_cdf` 等伪记法（实测 notes1/notes3/notes7 等）。理由：注入器只处理 `ppt/slides/slideN.xml`；备注是讲者提词，不是投影内容。

### 验证记录（命令 → 实际尾部输出）

- `node .qoder/skills/paper-sharing-prep/scripts/deck-guard.mjs --deck "…/Qwen-Audio-Jev-sharing.pptx"`（注入前）
  → `native equations: 0; mc:AlternateContent groups 0, fallback-blank 0, empty OMML argument groups 0` / `pseudo-formula runs: 8` / `baseline: slides=15 media=9 eqs=0 notes=15` / `CLEAR no native equations in the package`。
- `math-inject.mjs --deck … --scan --all` → `per slide: p1=1 p7=2 p11=3 p15=2` / `candidate runs: 8`（p1 的 `·` 为 `[product]` 误报；`75×d`、`C=1.204`、`h*`×6、`t∈[0,1]` 不在 8 条里，靠 MD 公式清单补出）。
- 干跑 `math-inject.mjs --deck … --map …/math-map.mjs` → `OK slide1 … OK slide15`（14 个 job 全 OK，无 `!!`）/ `xml well-formed: all 72 parts` / `equations per slide: slide1=1 slide2=1 slide3=1 slide4=3 slide5=2 slide6=5 slide7=5 slide11=1 slide12=1 slide15=1` / `(dry run: no --out given, nothing written)`。
- 测试副本 `--out %TEMP%/qaj-test.pptx` → `wrote C:/Users/chenma16/AppData/Local/Temp/qaj-test.pptx (1498163 bytes, read-back verified, 21 equations)`。
- `math-inject.mjs --deck %TEMP%/qaj-test.pptx --verify` → `equations per slide: slide1=1 … slide15=1` / `no prose drift between Choice and Fallback`。
- 安装 `math-inject.mjs --deck … --map … --install --backup …/Qwen-Audio-Jev-sharing_bak_1.pptx` → `installed over 2026/sharing/…/Qwen-Audio-Jev-sharing.pptx; backup at 2026/sharing/…/Qwen-Audio-Jev-sharing_bak_1.pptx; equations now on disk: 21`。
- 安装后 `--verify` → `no prose drift between Choice and Fallback`（同上，逐字审计通过）。
- `pptx-zip.mjs verify …/Qwen-Audio-Jev-sharing.pptx` → `verified 96 entries, 15 slides, 9 media`。
- `deck-guard.mjs --deck …`（安装后）→ `native equations: 21 (1:1 2:1 3:1 4:3 5:2 6:5 7:5 11:1 12:1 15:1); mc:AlternateContent groups 14, fallback-blank 0, empty OMML argument groups 0` / `pseudo-formula runs: 4` / `baseline: slides=15 media=9 eqs=21 notes=15` / `HARD BLOCK 21 native equation(s) live in this deck`。
- 未点名页面零改动（逐 part 哈希比对备份）：`entries: 96 -> 96`、`entry order identical: true`、`missing from new package: none`、`changed parts (10)` = slide1/2/3/4/5/6/7/11/12/15，其余 86 个 part（含全部 media、notesSlides、layout、master、rels、`[Content_Types].xml`）字节相同。
- `math-proof.mjs --deck … --out .tmp-eqproof/qwen-audio-jev` → `Qwen-Audio-Jev-sharing: 21 native equation(s) across 10 slide(s) -> 3 sheet(s)` / `empty-flatten equations: none` / `rendered: math-proof-1.png math-proof-2.png math-proof-3.png`。
- `validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/Qwen-Audio-Jev"` → `OK: EQ: Qwen-Audio-Jev-sharing.pptx has 21 native equation(s) on slide(s) 1=1 2=1 3=1 4=3 5=2 6=5 7=5 11=1 12=1 15=1`、`Summary: 0 failure(s), 6 warning(s)`（本节写入后重跑，见下）。

### proof sheet 能证明什么、不能证明什么

- **能证明**（三张 PNG 已逐张目检）：OMML 经独立解析器（`omml.mjs` 注入 vs MathML→Chromium 渲染两条实现）还原后，21 条公式的**内容与结构**都对——`h*` 的星号落在下标位、`λ_cdf/λ_mean/λ_lb` 下标齐全且为正体、`t ∈ [0,1]` 的方括号存在、`(K − 1)` 的 U+2212 减号与斜体 K 正常、`75 × d`、`d = 2048/1024`、`C/D/H = 值`、`p ≥ 0.20` 无缺字、无“躺平在基线”的整体错位；`empty-flatten equations: none`。粗体页（p2/p5 标题、p5 关键差异）渲染为粗斜体 𝒉，说明宿主 `b="1"` 正确继承。
- **不能证明**：① **版式/行高**——本机没有 headless PPTX 渲染器，proof sheet 是在浏览器里重排的单条公式，不能证明公式在 12pt 卡片里没有把行盒顶出去、没有把相邻卡片挤重叠；② 附加符（本轮无 `m:acc`，故不涉及帽号丢失风险）；③ 字体回退后的实际观感（PowerPoint 用 Cambria Math，浏览器用其数学字体，字重与间距略有差异）。
- 另需注意：proof sheet 不看 `m:type="lin"`，堆叠/线性排布差异由 PowerPoint 自己按 `m:type` 决定——本轮没有分式，不受影响。

### 请在 PowerPoint 里眼看的页

1. **p6、p7**（各 5 条公式，最密）：`C=1.204、D=0.1367、H=0.245；λ_cdf=0.25、λ_mean=0.10` 与 `误差/(K−1) + 期望 SmoothL1；λ_cdf=0.25、λ_mean=0.10。` 是否仍在卡片内换行正常、行高没被下标顶开；p7 页脚 `…/数据规模/λ_lb` 是否溢出页脚框。
2. **p4**（3 条）：`75×d` 与 `d=2048 / d=1024` 在变体长行里的基线对齐。
3. **p5 标题**（2500 粗）：`一个 h*` 的下标星号在 25pt 标题里是否过高/过密。
4. **p11**（1 条）：`阈值 p ≥ 0.20 判有语音` 中文与数学区之间的间距。
5. **p1、p2、p3、p12**（各 1 条 `h*`）：确认公式颜色与同卡正文一致（注入器已复制宿主 `solidFill`，但主题色回退只能眼看）。
6. 顺带确认**未转**的 `16 kHz × 0.16 s = 2,560 …`（p11）保持正文体例是刻意的（见上文第 3 组）。

### 保留警告披露（本轮结束时）

- `[EQ] 4 pseudo-formula run(s) remain on slide(s) 1=1 11=2 15=1`：即上文第 1、3、4 组的装饰符/单位算术/近似读数，**未做原生公式**，理由已逐组写明。
- `[EQ] native equations exist but REVIEW.md never mentions them`：本节即为记录，重跑后应消失。
- `[EQ] 21 equation(s) are mc:Choice-only`：这是原生公式的固有代价（`mc:Fallback` 保留改写前伪文本给老阅读器），处置方式是**禁止**对本 deck 使用任何 office MCP 写入 + `save_document`，改动一律走 `math-inject.mjs`。
- `[DENSITY] 25 run(s) under 12pt carrying >60 chars, 1 more slide(s) at 1000-1400`：注入前实测为 **26** 条（用备份副本跑同一 validator），即该警告是上一轮 prose 密度遗留，注入后减少 1 条；处置建议同 validator 提示（拆分/移入备注/标注为追问备份），留待内容轮次决定。
- `[BASELINE]`：本节末尾补上基线行，重跑后应转为 `OK BASELINE`。
- `[VISUAL] full-slide visual preview is not evidenced`：本机无安全 headless PPTX 渲染器，整页视觉预览仍未做（full-slide visual preview not performed），与上一轮相同，保留披露。

### 工具摩擦（未改共享脚本，仅在映射侧规避）

- `--scan` 的 `REJECT.unit` 单位表含 `GHz|MHz` 但**无 `kHz`**，于是 p11 `16 kHz × 0.16 s = 2,560…` 被当候选、而 `160 ms = 0.16 × 16,000 …` 被当单位串——同类内容两种结论，需人工判断。
- `MEDIUM.product` 要求乘号前是字母（`[A-Za-zα-ω]\s?[·×]`），因此 `75×d`（数字×字母）完全不报；`h*`（星号脚本）也不在任何标记表里，p1/p2/p3/p5/p12 的 6 条全靠对照 MD 公式清单手工补出。
- `--scan` 的 `pN` 是 **slide 文件号**，本 deck 恰好与放映页一致；其他包（有 `deck-renumber` 痕迹的）必须像本节一样先核 `sldIdLst`。

<!-- baseline: slides=15 media=9 eqs=21 notes=15 -->
