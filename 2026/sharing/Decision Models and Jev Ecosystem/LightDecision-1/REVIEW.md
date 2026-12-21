# LightDecision-1 备课复盘（REVIEW）

论文：*LightDecision-1: An Open-Vocabulary Probabilistic Multimodal Decision Model*，arXiv:2611.37375v1 [cs.LG]，2026-11-27，27 页（本地 `papers/arxiv-2611.37375.pdf`）。事实来源仅限该 PDF（含附录页）；旧 MD/Deck 仅作线索，未沿用其中未核实数字。英文 `LightDecision-1-en.md`、中文 `LightDecision-1-zh.md`、Deck `LightDecision-1-sharing.pptx` 与本文同步刷新。

## 原文全量清点

| 原文元素 | 位置 | 清点内容 | 落点 / 处理 |
| --- | --- | --- | --- |
| Fig. 1 | PDF p.1 | 四面板性能柱状图：GameWorld、ALFRED、Habitat、InfographicVQA；金色柱 LD 4B/27B | 提取 `assets/src-fig1-performance.png`；MD §6.2；slide 8/13 |
| Fig. 2 | PDF p.4 | 共享前缀 + K 并行选项分支 + 两个集合注意力块 + 共享双线性头输出 82%/13%/5% | 提取 `assets/src-fig2-architecture.png`；MD §3；slide 4 |
| Fig. 3 | PDF p.5 | RLCD 两阶段与采样/解析梯度拆分，G=16 | 提取 `assets/src-fig3-rlcd.png`；MD §4；slide 6 |
| Fig. 4 | PDF p.8 | 两个案例：ALFRED 179 动作肥皂任务、Wolf3D 7 动作；top-3 概率与三步后状态 | 提取 `assets/src-fig4-case-study.png`；MD §6.9；slide 11/16 |
| Fig. 5 | PDF p.9 | 可靠性曲线（MMMU-Pro 视觉、InfographicVQA），10 个等宽箱，n<20 空心；无数值 ECE | 提取 `assets/src-fig5-calibration.png`；MD §6.6；slide 11/15 |
| Fig. 6 | PDF p.9 | 按选项数分箱的回合成功率，4 箱 n=465/152/106/47，训练最多 77、评测到 305 | 提取 `assets/src-fig6-option-scaling.png`；MD §6.8；slide 15 |
| Fig. S1 | PDF p.23 (App. G.1) | SFT/RLCD 硬软标签分配三面板；单种子 42、4B 设置 | 提取 `assets/src-fig7-sft-rlcd-allocation.png`；MD §6.7；slide 11 |
| App. H 定性图 | PDF p.25 | 8 个定性示例，含示例 01 Las Meninas 99.6%/99.9% | 提取 `assets/src-fig8-qualitative.png`；MD §6.9 汇总表；slide 16 |
| Table 1 | PDF p.7 | 19 行主结果（6 闭源/API + 4B + 27B），列含 P95 与 8 个榜单；符号 —/†/*/‡ | 全文抄录 MD §6.2；讨论混杂边界；slide 8/13 |
| Table 2 | PDF p.10 | 4 行前缀共享延迟（16/128 选项 × 图像+128/2,048 token），中位数 3 次 | MD §6.5；标记正文 1.10× 与 512/1,024 无表格行、未验证；slide 10/14 |
| Table 3 | PDF p.10 | 5 模型在 48 题 × 3 循环轮换（144 次）的漂移与翻转 | MD §6.4；slide 10/14 |
| Table 4 | PDF p.10 | LD 4B 消融：联合选项建模、后训练策略、RLCD 设计共 8 行 | MD §6.3；slide 9/14 |
| Table S1 | PDF p.18 | 4B/27B 主干与决策头规格、head 参数 9.45M/12.07M、token 预算 | MD §5.2；slide 16 |
| Table S2 | PDF p.20 | SFT 116K、主 RL 97K、replay 29K、总 RL 126K；硬标签约 80%/30% | MD §5.1；slide 16 |
| Table S3 | PDF p.20 | 各评测集规模与协议；延迟定义；技能分换算与 GPT-4o 1,716/1,730 | MD §5.3；slide 15/16 |
| Table S4 | PDF p.24 | 文本决策：MMDM 单选/多选/软 Brier、When2Call、BFCL | MD §6.6；slide 11/15 |
| Table S5 | PDF p.25 | MMDM 大 K（255/256/512/1,024）准确率与正确/总数；预算 65,536/131,072 | MD §6.8；slide 15 |
| Eq. 1–2 | PDF p.4 (Sec. 3.1) | q 与 z_i^(0) 投影；双线性 η_i 与 softmax p_i | MD §3.1；toy 三选项；slide 5 |
| Eq. 3 | PDF p.4 (Sec. 3.1) | 软标签 SFT 交叉熵，按决策平均 | MD §4.1；slide 6 |
| Eq. 4 | PDF p.5 (Sec. 3.2) | ℓ_α(p,r) 二次–对数严格恰当评分规则；Eq. S2 失配超额 | MD §1.3/§4.2；toy 计算 0.4023；slide 7 |
| Eq. 5 | PDF p.5 (Sec. 3.2) | 解析预测/KL 梯度 + 采样结果项；k_g、w_g、b_g、μ_i | MD §4.3；toy LOO；slide 7 |
| Eq. S1 | PDF App. A.2 | 置换等变 f(x_P)=P f(x) 与 softmax(PAP^T)=P softmax(A)P^T | MD §1.3/§6.4；slide 10 |
| Eq. S3–S5 | PDF App. A.3 | 无偏估计推导、LOO 基线零期望、票数比例不改变目标分布 | MD §4.3/§4.4；边界标注；slide 7/14 |
| Eq. S6 | PDF App. D.5 | MMDM 软标签 Brier 公式 | MD §6.6；未重复推导 |
| Algorithm 1 | PDF p.6 | RLCD 每步：一次前向、采样 G、二元反馈、LOO、决策平均、AdamW | MD §4.3；slide 7 |
| 训练配方 | PDF Sec. 3.4 p.6 / App. D.5 | 视觉冻结；1 epoch/stage；AdamW；batch 1,024；lr 4e-6/4e-5 与 7.5e-7/7.5e-6；G=16、α=0.5、ε=0.1、β=0.01；同 rank 分片 | MD §5.2；slide 7/16 |
| 数据来源与过滤 | PDF Sec. 3.3 / App. D | OpenJevData-140K 文本 + 视觉来源清单；过滤捷径/冲突/泄漏；多数 2–8 选项；训练最大 77 | MD §5.1；slide 4/16 |
| 评测协议 | PDF Sec. 4 / App. D.1–D.4 / Table S3 | GameWorld 34 游戏 170 任务、100 步、768px；EmbodiedBench 300+300；VL 1,247；MMMU-Pro 1,730；InfoVQA 244；MMDM 4,112/633/703；When2Call 3,423（WeMM 3,652）；BFCL 1,694；P95 单题单卡约 1 PFLOPS BF16 | MD §5.3；slide 8/15 |
| 局限与未报告 | PDF Conclusion / 全文 | 作者：长时域与视觉复杂环境覆盖有限；未来扩展更丰富场景与直接交互。未报告：硬件/GPU 小时、多 seed 方差、逐超参消融、数值 ECE、显存/吞吐、解冻视觉结果、完整许可/去重统计 | MD §7；slide 12；标为未确认 |
| 正文与表格不一致 | PDF Sec. 4.3 vs Table 2 | 正文称 27B 加速从 1.10× 升到 11.03× 并提到 512→1,024 选项；Table 2 无对应行 | MD §6.5/§7；slide 10/12；标为未验证 |

**说明**：27 页全部读过（pdftotext -layout 全文 + 关键页 150/250 dpi 渲染核对 Table 1、S4、S5、Fig. S1 等）。原 PDF 无代码、无附录额外试验；所有引用数字均与 PDF 对照；无凭空补充。

## 论证图

| Claim ID | 证据等级 | 证据锚点 | 能证明 | 不能证明 | 结论边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 直接证据 | Table 1（PDF p.7）、Fig. 1（p.1）、Abstract | 在该套协议下 LD 27B 的 GameWorld PG 41.33、ALFRED 43.00、Habitat 48.67、InfoVQA 95.90 优于表中对比模型；相对 GPT-5.5 精确增益 41.33 − 36.03 = 5.30 与 48.67 − 47.33 = 1.34，摘要取整 5.3/1.3 | Table 1 架构、数据与两阶段训练同时变化，不能归因单一组件；VL-RewardBench 73.21 与 MMMU-Pro 53.18 不是最佳 | 系统级主张；只在报告的数据与 4B/27B 设置内成立；不得称“全面 SOTA” | §0、§6.2、§7 | slide 8、slide 13 |
| C2 | 直接证据 | Table 4 第一块（PDF p.10）、Table D.5、Sec. 4.4 | 4B 单次消融中，独立双线性读出 PG 22.87 vs 仅自身注意力 29.85 vs 完整配方 31.18，支持联合集合注意力有用 | 单次运行、无方差；联合建模块未单独列 31.18 行，完整值取自 RLCD 完整行；只在 4B 上，不能直接外推 27B | “4B 消融条件下联合选项建模带来增益”；不证明每个数据集或 27B 同样幅度 | §6.3、§7 | slide 9、slide 14 |
| C3 | 直接证据 | App. A.2 Eq. S1；Table 3（PDF p.10）；App. D.3 | 架构对有效选项置换等变；48 题 × 3 循环轮换共 144 次中 LD 4B/27B 翻转 0/144，漂移 1.79×10^-7 / 1.19×10^-7，基线最高 15.28% 翻转 | 只测 48 道四选一 InfographicVQA 循环轮换，不是任意 K 或任意置换；顺序无关不等于决策正确 | 架构性质 + 一个榜单切片的经验确认；勿写成“所有情况零翻转” | §1.3、§6.4 | slide 10、slide 14 |
| C4 | 直接证据 | Table 4 后训练与 RLCD 块（PDF p.10）；Table D.5；Fig. S1（p.23） | 4B 消融中仅 SFT PG 19.42/InfoVQA 86.48；SFT+全目标损失 25.82/90.57；完整 RLCD 31.18/92.21（差 11.76 PG、5.73 InfoVQA）；RLCD 优于全采样 29.24 与 PPO 27.15；Fig. S1 给出硬软标签分配启发式 | 只 4B、单 seed；Table 4 无完整损失 vs 仅采样分解；Fig. S1 种子 42 单次；未扫描 α/β/ε/G 逐项消融 | “在该 4B 设置与数据分配下完整 SFT→RLCD 最佳”；不能声称对任意数据集/规模最优 | §6.3、§6.7、§7 | slide 9、slide 11、slide 14 |
| C5 | 直接证据 | Table 2（PDF p.10）、Sec. 4.3、App. D.4 | 共享前缀实际降低 P95 延迟：4B 1.19×–4.70×，27B 2.10×–11.03×；前缀越长、选项越多加速越大 | 正文 1.10× 起点与 512→1,024 选项说法在 Table 2 无行；toy 64.5× 只是主干 token 比，不是延迟；未报告显存节省 | 报告行内延迟结论成立；正文 1.10× 与 512/1,024 标为未验证 | §6.5、§7 | slide 10、slide 14 |
| C6 | 直接证据 | Fig. 6（PDF p.9）、Table S5（p.25）、App. F | 训练最多 77 选项，评测到 K=1,024 时 LD 两规模仍给有效预测；Table S5 中 27B 每个 K 最高（K=1,024 为 38.46%）；Fig. 6 中 27B 四箱均高于 WeMM-JEV-27B | K=256 仅 26 题、K=255 36 题；Fig. 6 最大箱 n=47；混任务、非单调（78–199 箱 59.2 高于 1–77 箱 37.6）；Jev 1.14 在 K=512/1,024 高于 LD 4B | “相对基线扩展性更好”而非“已解决任意大选项集”；小样本需谨慎 | §6.8、§7 | slide 11、slide 15 |
| C7 | 直接证据 | Fig. 5（PDF p.9）、Table S4（p.24）、App. C | MMDM 软标签 Brier：LD 27B 0.0565 最低（WeMM-JEV-27B 0.2327）；When2Call 85.07 最高；单选 76.41 最高；Fig. 5 定性显示 27B 更贴对角线 | Fig. 5 无精确 ECE/Brier；WeMM When2Call 覆盖 3,652 vs 3,423；LD 4B 软 Brier 0.3442 高于 H2O 0.3482 之外多数模型；多选 36.33 低于 WeMM 36.81 | 校准改善有 Brier 数值支持，但 ECE 未报告；不能称“所有校准指标 SOTA” | §6.6、§7 | slide 11、slide 15 |
| C8 | 间接证据 | Sec. 3.2 Eq. 5；App. A.3 Eq. S3–S5；Algorithm 1 p.6；Table 4 | 在所述反馈模型 E[c_g\|a_g=i]=r_i 下，解析项精确、采样结果项加 LOO 基线无偏；Table 4 中完整估计器优于全采样（29.24）与 PPO（27.15） | 无偏性是对估计器的理论陈述，不证明真实反馈已校准；未单独消融 G、α、β、ε 与 uniform exploration；无方差报告 | “在该设置下估计器有理论与初步经验支持”；不能称对任意噪声反馈稳健 | §4.3、§4.4、§7 | slide 7、slide 12 |
| C9 | 讲者推断 | Table 1、Table 4、Sec. 3.4、Sec. 5 Conclusion；未报告项 | 从论文设计可推断：主表提升来自架构 + 多模态数据 + 两阶段训练共同贡献；作者也承认长时域/复杂视觉覆盖有限 | 论文没有 27B 组件消融、没有多 seed、没有硬件/成本/显存、没有逐超参消融；无法量化各因素份额或统计显著性 | 作为审稿/复用风险清单，不作为论文已证事实 | §7、§8 | slide 12 |

## 重点受攻击主张自查

- **“5.3 / 1.3 点提升”**：Table 1 精确差是 5.30（41.33 − 36.03）与 1.34（48.67 − 47.33）；摘要取整。已在 MD 同时写精确值与摘要值，slash 不夸大。
- **“SOTA”**：LD 27B 在 Table 1 的 VL-RewardBench（73.21 < 75.77/75.41）和 MMMU-Pro（53.18 < 54.74）不是最佳；Table S4 多选（36.33 < 36.81）也不是最佳。MD 明确列出不赢的列，避免“全面 SOTA”。
- **“校准已被证明”**：Fig. 5 是可靠性曲线，无数值 ECE；数值证据是 Table S4 软标签 Brier 0.0565。MD 分开陈述，并注明未报告 ECE。
- **“顺序无关”**：Eq. S1 是架构性质；Table 3 只覆盖 48 题 × 3 循环轮换、漂移 1.79×10^-7 / 1.19×10^-7、0/144 翻转。不能外推任意置换/任意 K。
- **“无偏估计”**：依赖 E[c_g|a_g=i]=r_i；MD 与 REVIEW 都写明是估计器在反馈模型下的性质，不证明真实反馈校准。
- **“1.10× 与 512/1,024 选项”**：Table 2 没有这些行；MD §6.5、§7 标为未验证/正文-表格不一致，不用作结论。
- **“大 K 扩展好”**：K=256 只有 26 题且 18 题严格多选；K=255 36 题；Fig. 6 最大箱 n=47 且非单调；Jev 1.14 在 K=512/1,024 优于 LD 4B。MD 已写这些边界。
- **“Table 1 是受控对比”**：不是；架构/数据/训练同时变。MD 与 REVIEW C9 明确标为混杂，组件结论只引用 Table 4 的 4B 消融。

## 论文类型路由

主导类型：新机制/新模块
路由理由：核心创新是置换等变的双块集合注意力决策头（联合选项建模、共享双线性读出）与校准导向的 RLCD 后训练目标（解析预测/KL 梯度 + 采样结果项）。次导类型：系统/效率（共享前缀 KV/Delta 状态缓存与并行选项分支；Table 2 延迟）。
证据入口：方法看 Sec. 3.1–3.2、Eq. 1–5、Algorithm 1、App. A；组件证据看 Table 4；效率看 Table 2；顺序看 Table 3 与 Eq. S1；校准/大 K 看 Table S4/S5 与 Fig. 5/6。

## 费曼备课蓝图

**人话动作**：Agent 站在游戏或家务环境里，面前是一张可变长的“下一步动作菜单”（几十到上千个自然语言选项）。它不写解释、不只回答一个字母，而是在**一次前向**里给整张菜单每个选项一个 0–1 之间的概率，加起来等于 1；执行概率最高项，同时保留完整分布供风险控制或后续决策使用。

**因果链（从输入到收益）**：
1. 状态 $s$ 与查询 $q$ 编码成一条共享前缀 $L$ → 每个选项只解码自己的后缀 $C_i$，缓存复用把主干 token 从 $K L+\sum_i C_i$ 降到 $L+\sum_i C_i$。
2. 每个选项末端状态 $z_i^{(0)}=W_e h_i+b_e+q$ → 两个 8 头双向集合注意力块 + 共享 FFN（512→2048→512 GELU）联合比较有效选项，无选项位置编码、参数共享 → 置换等变 f(x_P)=P f(x)。
3. 共享双线性读出给 η_i，联合 softmax 给 p_i → 一次输出完整分布。
4. SFT 用 Eq. 3 交叉熵建立接口（硬/软标签目标 r）→ RLCD 用严格恰当评分规则 ℓ_α + KL 锚 `β D_KL(p||p_SFT)`（Eq. 4）校准分布；预测项与 KL 项解析求梯度，结果相关项用 G=16 采样二元反馈 + 重要性加权 + LOO 基线估计（Eq. 5）→ 分布既准确又校准。

**可算小例子（zh/en 数字一致）**：
- **集合读出 toy**：K=3、D=512、q=[1,0]、z1=[2,0]、z2=[1,1]、z3=[1,0] → 内积 [2,1,1]，√512=22.627，η=[0.0884,0.0442,0.0442]，exp 和 3.1828，p=[0.3432,0.3284,0.3284] 且和为 1.0000。交换 o2↔o3 只交换后两项。反事实：若读出独立于集合且无注意力，Table 4 的 PG 从 31.18 降到 22.87。
- **评分规则 toy**：K=2、α=0.5、r=[0.7,0.3]、p=[0.9,0.1] → 二次项 0.0200、对数项 0.3823、总损失 0.4023；p=r 最优损失 0.3054；KL 0.1537，失配超额 0.0200 + 0.5×0.1537 = 0.0968（与 0.4023 − 0.3054 = 0.0969 舍入一致）。
- **采样 + LOO toy**：p=[0.8,0.2]、ε=0.1、K=2 → μ=[0.7700,0.2300]；G=2 抽到 [1,2]，y=1，c=[1,0] → k=[1.1688,0.0000]，w=[1.0390,0.8696]，LOO b=[0.0000,1.1688]，调整系数 [1.1688,-1.0164]。
- **软梯度门 toy**：稀有标签 p_y=0.02 → μ_y=0.9×0.02+0.05=0.068 → 16 次全错过概率 0.932^16=0.324，即 32.4% 更新无结果项信号。反事实：若换成完全解析 log-loss 对噪声目标直接求导，就失去这个软门（论文选择采样的动机）。
- **token 账 toy**：L=1,024、K=128、C_i=8 → 朴素 128×1,024+128×8=132,096；共享 1,024+1,024=2,048；比值为 64.5×（仅主干 token，不是 Table 2 的延迟加速）。

**边界与反事实**：Table 1 是系统比较不是组件归因；Table 4 只在 4B 单次运行（独立读出 22.87 / 仅自身注意力 29.85 / 完整 31.18；仅 SFT 19.42 vs 完整 RLCD 31.18；全采样 29.24 / PPO 27.15）；Fig. 5 无 ECE；Table 3 只 48 题；正文 1.10× 与 512/1,024 说法 Table 2 无行；Table S4 中 LD 27B 多选 36.33 低于 WeMM-JEV-27B 36.81、LD 4B 软 Brier 0.3442 仅低于 H2O-Lightning-4B 的 0.3482；Table S5 的 K=256 仅 26 题且 18 题严格多选；多头/多 seed/硬件/显存/完整去重与许可未报告。

**检查题 / teach-back**：
1. 为什么集合注意力 + softmax 能保证置换等变？换选项顺序后读出的 p 行如何变化？请用三选项 toy 复述。
2. 为什么 SFT 交叉熵不是校准目标？ℓ_α 中 α 控制什么，KL 两项各惩罚什么？在 r=[0.7,0.3], p=[0.9,0.1] 上算超额。
3. RLCD 哪部分解析、哪部分采样？k_g、w_g、b_g 各修什么偏差？若 G=16、p_y=0.02，错过概率多少？
4. 64.5× 与 11.03× 分母分别是什么？为什么不能互相替代？
5. 若有人说“LightDecision-1 全面 SOTA”，请用 Table 1 / Table S4 至少两列反驳，并说明 Table 1 的混杂。

## 分层 Deck 计划

**核心收获（听众只记三点）**：① System-1 概率决策 = 共享前缀 + 置换等变集合注意力 + 一次输出选项分布；② 两阶段 SFT→RLCD 用严格恰当评分规则校准，解析项求精确梯度、采样项用重要性加权 + LOO；③ 27B 在交互与校准列很强，但不是全面 SOTA；组件与扩展证据有明确边界。

**主线（15 分钟，共 12 页，slide 1–slide 12）**：
- slide 1 封面与一句话问题（为什么决策不是对话生成）— 30 秒。
- slide 2 人话问题与三类失败模式（选项独立、顺序敏感、大集合扩展）— 1 分钟。
- slide 3 30 秒总览与数字速报（41.33/48.67、73.21/53.18 边界）— 1 分钟。
- slide 4 方法 A：共享前缀、并行选项分支、缓存（Fig. 2 + token toy）— 2 分钟。
- slide 5 方法 A：集合注意力块、双线性读出与置换等变（三选项 toy）— 2 分钟。
- slide 6 方法 B：SFT 接口 + RLCD 目标与 Algorithm 1（Fig. 3）— 1.5 分钟。
- slide 7 方法 B：评分规则 toy、采样/LOO toy、软梯度门 32.4% — 2 分钟。
- slide 8 证据：主结果 Table 1 与 Fig. 1，赢的列与不赢的列 — 1.5 分钟。
- slide 9 证据：Table 4 消融（联合建模、后训练、RLCD 设计）— 1.5 分钟。
- slide 10 证据：顺序无关 Table 3 + 前缀延迟 Table 2（含 1.10× 未验证说明）— 1 分钟。
- slide 11 证据：校准 Fig. 5/Table S4、大 K Fig. 6/Table S5、样本分配 Fig. S1 — 1.5 分钟。
- slide 12 边界、未报告项与三个讨论题 — 1 分钟。

**追问备份（3 页，slide 13–slide 15）**：slide 13 Table 1 全表逐列读法与所有符号；slide 14 Table 4/3/2 数字与 Eq. S1–S5 细节；slide 15 Fig. 5/6、Table S4/S5 与 Fig. S1 深入校准与大 K 争议。

**课后附录（1 页，slide 16，共 16 页）**：slide 16 复现清单（Table S1–S3、训练超参、评测协议）与 App. H 定性示例（Fig. 4 + 8 个示例汇总）。

**每页固定互动**：演讲者备注均写 Board order（板书顺序）、Check question（检查题）与 Teach-back（复述要求），长度 >40 字符；方法/证据页均含图片、原生图表或形状视觉，避免纯文字。

## 学弟 / 基础较差视角

- **问题**：一开始把“一次前向输出 K 个选项概率”误以为 next-token 概率，也不懂为什么不用 CoT；“置换等变”与“严格恰当评分规则”术语太密，听 5 分钟就掉线。
- **修改**：MD 先给 §1 读前底座（System-1 实例、三类失败模式、Eq. 1–2、评分规则、缓存），把数学拆成“一次前向、K 行、一个 softmax”；三选项 toy 从内积到归一化逐步列出中间值；Deck slide 2 用失败模式表开场，slide 5/7 各配一个可现场算的小例子；术语首次出现均附人话解释。已落实在 zh/en MD 与 slide 2/5/7。

## 导师视角

- **问题**：最担心两点：① Table 1 同时改架构、数据和两阶段训练，不能归因；② 摘要 5.3/1.3 与正文 1.10× 起点是否有表格支撑；另外单 seed 与缺少逐超参消融会被审稿人攻击。
- **修改**：REVIEW 论证图将主结果标为系统级直接证据并明确混杂（C1/C9）；MD §6.2 同时给出精确差 5.30/1.34 与摘要取整；Table 2 正文 1.10× 与 512/1,024 标为未验证；MD §7 列出未报告项（硬件、多 seed、ECE、逐超参、显存、解冻视觉）；Deck slide 12 专门讲边界与审稿问题。已落实。

## UI 设计师视角

- **问题**：自绘 SVG 与 Deck 页面信息密度高：初版 fig3 集合注意力图中 B 面板第 2 行高亮盖住文字、中文版 C 面板漂移数字 1.79×10^-7 / 1.19×10^-7 换行截断；fig2 证据图多处长标签靠近边界；Deck 1280×720 下长表与图注易挤压。
- **修改**：调整绘制顺序（高亮矩形先画后写文字）、重排 A/B/C/D 面板并统一配色与字号层级；修复中文 fig3 漂移行换行；fig2 用分区卡片而非散点；Deck 固定 16:9、每页主视觉 + 短要点，表格拆到备份页。已落实在 assets SVG（含 fig3 中文版修正）与 Deck 版式。

## 原作者视角

- **问题**：若作者在场，会质疑三处措辞：① 把实验说成“证明校准普遍更好”（PDF 未给 ECE，只有 Brier 与可靠性曲线）；② 把估计器无偏性说成对真实反馈稳健；③ 把 Table 3 说成全置换保证。
- **修改**：MD §6.6 明确 Fig. 5 为定性曲线、无数值 ECE，数值证据只用 Table S4 软 Brier；§4.3/§4.4 把无偏性限定在 E[c_g|a_g=i]=r_i 反馈模型；§6.4 限定为 48 题 × 3 循环轮换的 144 次观测且漂移为浮点舍入；§7 保留作者自述局限并列出未报告项。已落实。

## 备课老师视角

- **问题**：15 分钟若把 Table 1 全表、5 个附录、4 个 toy 全讲会超时；检查题写成“懂了吗”无法检验理解；备份页容易抢主线时间。
- **修改**：主线压到 12 页、15 分钟（slide 1–slide 12），只保留 4 个核心 toy 与 4 条证据；Table 1 全表、消融/顺序/延迟数字细节、校准与大 K 深入放在追问备份（slide 13–slide 15），复现清单与定性示例放课后附录（slide 16）；每页备注写 Board order / Check question / Teach-back，主干每 2 页至少一次提问或复述；REVIEW 提供 5 道 teach-back 检查题与反事实锚点。已落实。

## 校验与复现记录

- **PDF 阅读**：pdftotext -layout 全文（1765 行）+ 150 dpi 全 27 页渲染 + 关键页 250 dpi（含 Table 1、S4、S5、Fig. S1 等）核对；提取并逐一 Read 检查 8 张原图（均宽 >800px、字节 >8000）。
- **MD 自检（临时脚本 check-md.mjs）**：en/zh 各 397 行；表格列一致、链接无缺失、无 fenced code、EN 无 CJK；en/zh decimal multiset 一致（614/615 个 token，唯一 343 种；差异 token 已修正为 1.34 的句号问题，现完全匹配）；显式减法/均值表达式通过。
- **SVG**：4 对双语 SVG（fig1-overview、fig2-evidence、fig3-set-attention、fig4-rlcd），无 data-math，英文版无 CJK；4 张 EN PNG 以 2× 渲染并目检，中文版 fig1/fig2/fig3/fig4 也目检（fig3 中文漂移行已修）。
- **Deck 构建**：仅通过 Office MCP 生成并保存 `LightDecision-1-sharing.pptx`（1280×720，16 页，主线 12 + 备份 3 + 附录 1；嵌入 12 媒体 = 4 张 EN SVG 2× PNG + 8 张原始图；16 个 notesSlides / 16 条教学引导备注，逐页含 Board order / Check question / Teach-back；2 个原生可编辑柱状图各带嵌入 XLSX 工作簿，Table 1 与 Table 4 为原生表格）；保存后文件 2,303,552 字节（约 2.20 MiB），`unzip -t` 校验通过（No errors detected）。
- **Office check_deck 回执**：requirements 为 slideCount=16，16 页均要求 notes，另要求 slide 9（index 8）bar 图表 e_2d5a3159 可编辑数据、slide 10（index 9）bar 图表 e_afa75492 可编辑数据、slide 13（index 12）表格 e_6ee3bcef、slide 14（index 13）表格 e_879e853c 覆盖 A1:E9；结果 `delivery.status = complete`、`issueCount = 0`、`issues = []`，`validation = deterministic-layout-and-table-text; visual-review-not-performed`；`auditSummary = needs_review`（16 页受检，12 页仅可读性 advisory，共 16 条，涉及小字号正文/图表/表格单元格；无溢出或重叠错误）。
- **Office save_document 回执**：`saved = true`，`expectedRevision = 31` → `revision = 32`，保存后重新打开校验 `saved-file-reopened; visual-review-not-performed`，`delivery.status = complete`、`issueCount = 0`、`issues = []`；磁盘包内 16 个 slide part、12 个 `ppt/media/merged*.png`、2 个原生 chart（chart1/chart2）及对应 `ppt/embeddings/Microsoft_Excel_Worksheet*.xlsx`。
- **视觉预览声明**：full-slide visual preview not performed（未做整页逐页视觉预览；仅做 Office check_deck/read_slide、保存后 XML 结构核对与 SVG 2× 渲染目检；因此 validator 的 VISUAL 警告保留并如实披露）。
- **Validator 实际输出**（`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/LightDecision-1"`）：
  - `OK: LightDecision-1-sharing.pptx: 12 embedded media file(s)`
  - `OK: LightDecision-1-sharing.pptx: 16 slides, 16 notes pages, 16 teaching-guided notes`
  - `WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection`
  - `Summary: 0 failure(s), 1 warning(s)`（唯一警告为如实披露的 VISUAL 提示）；其余 MD/表格/双语/算术/8 张原图与 4 对 SVG 检查均为 OK。

## Deck 伪文本改原生 OMML 公式（2026-12-18）

- **触发**：20 份 deck 批量改造中本 topic 的一份。deck 里的数学是 Unicode 伪文本（`p ∈ Δ^(K−1)`、`ℓ_α(p,r) + β D_KL(p || p_SFT)`、`k_g=(α p_a+1−α)c_g/μ_a`、`softmax(PAP^T) = P softmax(A)P^T`），在 12–13pt 卡片上会被读成 `F_i^m` 一类的串，讲者只能临场口头更正。改前 `deck-guard` 确认 `native equations: 0 / pseudo-formula runs: 22`＝CLEAR；全程只在 OOXML 层改，**未调用任何 office MCP 读写，未启动 PowerPoint/WPS**。
- **注入范围与数量**：6 个页面、10 个 shape、13 个段落、**27 个原生公式**。本包 slide part 编号有缺口（1,2,3,5,6,7,8,10,12,13,14,15,16,18,19,20，缺 4/9/11/17），故 `--scan` 打印的 `pN` 是**文件号**：slide1＝放映第 1 页、slide2＝第 2 页、slide5＝第 4 页、slide7＝第 6 页、slide13＝第 10 页、slide18＝第 14 页。
  - `slide1.xml` 1 个：`p ∈ Δ^(K−1)`（MD L.94 $r\in\Delta^{K-1}$）
  - `slide2.xml` 1 个：`K = 77`（MD L.145/L.52 训练最多 77 个选项）
  - `slide5.xml` 3 个：`L=1,024, K=128, C_i=8`、`C_i`、`h_i`（MD L.47/L.158 后缀 token $C_i$、末端状态 $h_i$）
  - `slide7.xml` 15 个：`r_i = m_i / Σ_j m_j` 与同段第二个 `r_i`（MD L.94）；`ℓ_α(p,r) + β D_KL(p || p_SFT)` 与 `α=0.5、β=0.01、ε=0.1、G=16`（MD L.104 Eq.4/5a、L.394）；Eq.4 全式 `ℓ_α = (α/2)||p−r||² − (1−α)Σ_i r_i log p_i`（MD L.40）；采样项 7 段 `μ=(1−ε)p+ε/K`、`G=16`、`c_g`、`k_g=(α p_a+1−α)c_g/μ_a`、`w_g=p_a/μ_a`、`b_g`、`k_g−w_g b_g`（MD L.110–113）；`E[c_g | a_g=i]=r_i`（MD L.111）；`ℓ_α`、`p=r`（MD L.39–42 严格恰当）
  - `slide13.xml` 2 个：`f(x_P) = P f(x)`、`softmax(PAP^T) = P softmax(A)P^T`（MD L.37）
  - `slide18.xml` 5 个：追问备份页重复的 Eq. S1 两式，加 `E[c_g | a_g=i] = r_i`、`k_g`、`b_g`（MD L.111–112）
  符号、上下标与算子逐条对齐 `LightDecision-1-zh.md`/`-en.md` 的 LaTeX，**未新增 MD 中不存在的公式**；除被替换的公式 run 外未改动任何 slide 文本。
- **刻意保留为文本的候选（10 个残留伪文本 run，判定顺序：引用/单位/排版符号 → 可求值表达式）**：① 文献引用 `（Eq. 3）`、`（Eq. 4）`、`Eq. S1–S5`、`（App. A.3）`、`Table D.5/S5/4`、`Fig. 3/6/S1`、`PDF p.5/p.9`；② 维度与形状模板、复杂度记号 `K×K 集合注意力`、`FFN 512→2048→512 GELU`、`48 题四选一 × 3 循环轮换 = 144 次`、`K=512/1,024`；③ 纯算术 toy 行 `128×1,024 + 128×8 = 132,096`、`1,024 + 1,024 = 2,048`、`→ 132,096 / 2,048 = 64.5×（仅主干 token）`、`（31.18 − 19.42 = 11.76）`；④ 长散文里裸出现的符号与"字母=数值"断言 `大 K：K=256 仅 26 题`、`Table S5 测到 K=1,024`、`基线 K ≥ 256 崩塌到 0%–4.76%`、`G=16、10% 均匀探索…T=1 联合 softmax`、`D=512`、`Brier≈0.172`、`n=47`、`1.79×10^-7`、`0.00%（0/144）`；⑤ 逻辑散文符号 `顺序无关 ≠ 正确`、`条件期望为 0 → 结果项无偏`；⑥ slide7 的 Eq. 3 卡片 `L_SFT = −(1/B) Σ_n Σ_i r_{n,i} log p_{n,i}`（原因见下条①）。本轮统一规则：**带下标/上标的符号 token、真等式、求和、行内分式一律转**（含同页散文里的裸 `r_i`/`c_g`/`b_g`，避免一页两种体例）；裸单字母、单位、维度串、引用、纯数字留文本。
- **本轮踩到的工具链限制（共享脚本一字未改，全部在 map 内规避并如实报告）**：
  ① `asciiFold` 剥掉 `_ ^ ( ) | /` 但**不剥 `{ }`**，而 deck 把 MD 的 $r_{n,i}$ 写成字面 `r_{n,i}`。我用一次性探针 job 实测：注入后审计报 `!! slide7 Choice/Fallback text drift @51 … fallbk: "…Σir{n,i}logp{n,i}（Eq.3）…"` 并 `DO NOT INSTALL`；把花括号塞进 `m:sub` 虽能过审计，却会在公式里渲染出可见的 `{n,i}`，与 MD 的下标语义不符，故 Eq. 3 卡片**保留为文本**。
  ② `--scan` 的 REJECT 规则把三条真公式整条滤掉：`（Eq. 3）`/`（Eq. 4）` 命中 `eqcite`，`D=512` 那条 bullet 超 60 字符只有 1 个 medium 信号。我改从 slide XML 直接 dump 全部 `<a:t>` 段落并对照 MD，把 Eq. 4 全式补进注入范围。
  ③ 段落定位串 `"Eq. 4"`/`"严格恰当"`/`"Eq. S1"` 分别命中 2/2/3 段（`!! paragraph locator is ambiguous`），换成 `||p−r||²`、`最小值在 p=r`、`无选项位置编码 + 参数共享` 后唯一。
  ④ `pptx-zip.mjs verify` 报 `13 media`，因为包里有一条 `ppt/media/` 目录条目；按 `ppt/media/<file>` 严格计数是 12（与 `validate-sharing` 一致），baseline 记 12。
  ⑤ `math-proof.mjs` 的 `case "f"` 直接出 `<mfrac>`，不读 `m:type="lin"`，所以 proof 图里 5 个分式都画成堆叠式；包内 OMML 确实带 `m:type="lin"`（`f=5 type=5`），PowerPoint 会按行内排版——属独立渲染器差异，不是结构错误。
- **校验命令与结果尾部**：
  - `deck-guard.mjs --deck …`（改前）→ `native equations: 0; … pseudo-formula runs: 22` / `CLEAR`
  - `math-inject.mjs --map …`（干跑）→ 10 行 `OK …`、**无 `!!`**、`xml well-formed: all 81 parts`、`equations per slide: slide1=1 slide2=1 slide5=3 slide7=15 slide13=2 slide18=5`
  - `math-inject.mjs --map … --out "$TEMP/ld1-test.pptx"` → `wrote C:/Users/chenma16/AppData/Local/Temp/ld1-test.pptx (2176518 bytes, read-back verified, 27 equations)`；对副本 `--verify` → `no prose drift between Choice and Fallback`
  - `math-inject.mjs --map … --install --backup …_bak_1.pptx` → `installed over …LightDecision-1-sharing.pptx; backup at …LightDecision-1-sharing_bak_1.pptx; equations now on disk: 27`（此前无任何 `_bak_*`，故用 _1）
  - `math-inject.mjs --deck … --verify`（安装后）→ `equations per slide: slide1=1 slide2=1 slide5=3 slide7=15 slide13=2 slide18=5` / `no prose drift between Choice and Fallback`
  - `pptx-zip.mjs verify …` → `verified 113 entries, 16 slides, 13 media`
  - `deck-guard.mjs --deck …`（安装后）→ `native equations: 27 (1:1 2:1 5:3 7:15 13:2 18:5); mc:AlternateContent groups 10, fallback-blank 0`、`pseudo-formula runs: 10`、**`HARD BLOCK`**：本 deck 之后禁止任何 office MCP 写入 + `save_document`，只能在 OOXML 层改
  - `math-proof.mjs --deck … --out ".tmp-eqproof\ld1" --per-sheet 6` → `27 native equation(s) across 6 slide(s) -> 5 sheet(s)`、`empty-flatten equations: none`、构造计数 `sSub=19 sSup=4 f=5/type=5 nary=2/chr=2 func=3 d=8 sty=20`
  - 逐部件字节对比（`.tmp-eqproof/ld1/diff-parts.mjs`）→ `entries: 113 -> 113 | order preserved: true`、`changed parts (6): ppt/slides/slide1.xml slide2.xml slide5.xml slide7.xml slide13.xml slide18.xml`——未点名页面与 notesSlides、媒体、图表、表格一字节未动
- **视觉证据（5 张 proof PNG 已逐张打开目检）**：`math-proof-1..5.png` 覆盖全部 27 条，逐条确认算子与结构无误——`p ∈ Δ^(K−1)` 上标含括号完整；`K = 77`、`G = 16` 保持粗斜体；`C_i`、`h_i`（h 走 U+210E）、`r_i`、`c_g`、`b_g`、`k_g − w_g b_g` 下标位置正确；Eq.4 的 `||p−r||²` 双竖线＋平方、`Σ_i` 空上限、`log` 正体齐全；`ℓ_α` 渲染为 script-l，`D_KL`/`p_SFT` 为正体罗马下标，`p || p_SFT` 竖线未丢；`E[c_g | a_g=i] = r_i` 方括号与条件竖线完整；`softmax(PAP^T) = P softmax(A)P^T` 转置 T 为正体、softmax 为正体函数名；公式内的中文顿号 `、` 正常显示，无缺字/吞字/多字。另核对 124 个 `m:r` 全部带上宿主 run 的 `<a:solidFill>`（slide1 `E2E8F0`、slide7 `334155`、slide13 `0F172A`），公式字色与同卡片正文一致。**未能证明的**：整页 PPTX 版式**没有渲染**（本机无 headless PPTX 渲染器，且按约束不接管用户交互中的 Office；proof sheet 是在浏览器里重排的单条公式，不能证明"公式在 12–13pt 卡片里没有把行盒顶出去"）。这一条目前只是结构性论证：分式全用 `m:type="lin"`、求和限全用 `m:limLoc="subSup"`、公式 run 继承宿主 `sz`/`b`。请在 PowerPoint 里眼看放映第 **1、2、4、6、10、14** 页（文件 `slide1/2/5/7/13/18.xml`）。
- **Validator 复跑**（`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/LightDecision-1"`）：`OK: EQ: … 27 native equation(s) on slide(s) 1=1 2=1 5=3 7=15 13=2 18=5`；`WARN [EQ]: 10 pseudo-formula run(s) remain on slide(s) 2=1 5=1 12=2 13=1 15=2 18=1 19=2`（即上文刻意保留项，理由已逐条记录）；`WARN [EQ]: 27 equation(s) are mc:Choice-only … would delete them`（如实披露，后续禁用 MCP 保存）；`WARN [DENSITY]: 21 run(s) under 12pt carrying >60 chars, 2 more slide(s) at 1000-1400`；`OK: BASELINE: … matches the recorded baseline (slides=16 media=12 eqs=27 notes=16)`；`Summary: 0 failure(s), 4 warning(s)`。**DENSITY 不是本轮引入的**：用同一套密度口径分别跑改前备份与交付件，`LightDecision-1-sharing_bak_1.pptx` 为 23 个 sub-12pt 长 run / 正文 9,794 字 / 最长 run 173 字，交付件为 21 个 / 9,406 字 / 173 字——注入只是把长 run 切成公式加短文本，密度指标略有下降，无 slide 超 1400 字；本文件上一轮记录的 `1 warning(s)` 已不适用于当前包，4 条警告全部为披露项。
- **产物与回滚**：交付文件 `LightDecision-1-sharing.pptx` 2,176,518 B（原 2,303,552 B；仅 6 个 slide part 内容变化，条目顺序沿用原包并逐字节回读比对）；改前原件保存为 `LightDecision-1-sharing_bak_1.pptx`。回滚＝把该备份改名为交付文件名；重做＝先把备份还原，再 `node .qoder/skills/paper-sharing-prep/scripts/math-inject.mjs --deck "…/LightDecision-1-sharing.pptx" --map "…/math-map.mjs" --install --backup "…/LightDecision-1-sharing_bak_2.pptx"`（直接在已注入的包上重跑会被 `!! already injected` 跳过，不会重复包裹）。AST 与判据全部在 `math-map.mjs` 内可审。

## 第 6 页 Eq. 3 补注入 + 空参数组修复（2026-12-18 第二轮）

- **触发**：两件事叠在一起。① 共享脚本升级后，上一轮"Eq. 3 只能留文本"的理由①失效——`asciiFold` 现在把 `{}` 与 `()` 同等剥除，`M.nary` 的上限允许传 `null`，所以省略上限的 `Σ_n Σ_i` 可以如实转成结构；② 我对全 21 个 deck 的 OMML 树做了必填参数组扫描，发现**上一轮注入的包里有 2 个 `<m:sup></m:sup>` 空对**（当时用 `[]` 当 Σ 的上限），schema 非法，PowerPoint 打开会弹"修复"。全仓库仅此一处。
- **修复顺序**：先修 `omml.mjs`（所有参数槽统一走 `arg()`，空值出 `<m:e/>`，即 PowerPoint 自己的写法），再把 deck 还原到 `LightDecision-1-sharing_bak_1.pptx` 重新注入——**不能在已注入包上补**，那会被 `!! already injected` 跳过，非法空对仍留在盘上。
- **本轮新增映射**：`slide7` / para `L_SFT = −(1/B)`，span `L_SFT = −(1/B) Σ_n Σ_i r_{n,i} log p_{n,i}` → `eqS3`（MD L.98 Eq.(3)）。求和号用 **U+03A3 `Σ`** 而不是 U+2211 `∑`：`asciiFold` 没有两者之间的折叠规则，写 `∑` 会被判成"改了字符"。`（Eq. 3）` 仍是引用，留在文本里。
- **工具链连带修复（影响所有 deck，非本 topic 专属）**：`flatAll` 原先无条件把每个 `<m:chr m:val>` 计入文本流。这对 `m:naryPr` 是必要的（∫/Σ 只活在那里），但对 `m:accPr` 是错的——帽号在 accPr 里排在 `m:e` **之前**，而 Fallback 的伪文本 `b̂` 是基字母**之后**跟组合符，于是每条带帽公式都会报一次莫须有的"字符顺序漂移"。现在 `m:chr` 只在父节点为 `m:naryPr` 时入流，同时 `asciiFold` 把 U+0300–U+036F / U+20D0–U+20DC / U+FE20 一律折成空（原来只折 U+0304/U+0305）。**代价**：Choice/Fallback 审计从此不能证明"帽号还在"，那一条改由 `math-proof.mjs` 的渲染图负责；本轮 deck 内 `m:acc` 计数为 0，无历史包受影响。
- **校验命令与结果尾部**：
  - 还原后 `deck-guard.mjs` → `native equations: 0; … pseudo-formula runs: 22` / `CLEAR`
  - `math-inject.mjs --map …`（干跑）→ 10 行 `OK`、无 `!!`、`xml well-formed: all 81 parts`、`equations per slide: slide1=1 slide2=1 slide5=3 slide7=16 slide13=2 slide18=5`
  - `--install --backup .tmp-eqproof/LightDecision-1_sharing_pre-rebuild.pptx` → `equations now on disk: 28`。还原包与 `_bak_1` 经 `cmp` 逐字节相同，所以 `_bak_1` 仍是唯一的原始还原点，临时副本只为满足脚本的强制备份，不进 topic 目录。
  - OMML 树扫描（`.tmp-eqproof/scan-omml.mjs`）→ `eqs=28 acc=0 nary=4 bar=0 func=6 emptyGroups=0`；slide7 内 4 个上限全部为合法的 `<m:sup><m:e/></m:sup>`，`<m:chr m:val="Σ"/>` + `m:limLoc="subSup"`，宿主 `solidFill #334155` 已继承。
  - `--verify` → `no prose drift between Choice and Fallback`；逐部件对比 → `entries 113 -> 113`，改动仅 `slide1/2/5/7/13/18.xml`
  - `deck-guard.mjs`（安装后）→ `native equations: 28 (1:1 2:1 5:3 7:16 13:2 18:5); mc:AlternateContent groups 10, fallback-blank 0`、`pseudo-formula runs: 10`、`HARD BLOCK`
  - `math-proof.mjs --out .tmp-eqproof/lightdecision1-v2` → 4 张 sheet；目检 sheet1 第 8 条：`L`（粗斜体）+ 正体 `SFT` 下标、`−1/B` 行内分式、`Σ_n`/`Σ_i` 下限贴右不上叠、`r_{n,i}`/`p_{n,i}` 双层下标、`log` 正体，无缺字多字。
  - `validate-sharing.mjs --topic …` → `OK: EQ … 28 … 7=16`、`Summary: 0 failure(s), 5 warning(s)`；残留 4 条 WARN 与上一轮同义（10 个刻意保留的伪文本 run、Choice-only 风险、DENSITY、以及本轮刚改基线前的 BASELINE 提示）。
- **仍未证明的**：同上一轮——没有 headless PPTX 渲染器，公式在 13pt 卡片里的行盒高度只能靠 `m:type="lin"` + `m:limLoc="subSup"` 结构性保证。请在 PowerPoint 里眼看放映第 **6** 页（`slide7.xml`）新增的那条 Eq. 3 有没有把行顶开。

<!-- baseline: slides=16 media=12 eqs=28 notes=16 -->
