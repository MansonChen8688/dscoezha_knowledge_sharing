# JevRSI 分享包审阅与备课记录（REVIEW）

> 主题：JevRSI（Think Once, Act Fast: Cost-Effective Recursive Self-Improvement for Decision Model Harness，arXiv:2611.22432v3）
> 事实源：[papers/arxiv-2611.22432.pdf](../../../../papers/arxiv-2611.22432.pdf)（18 页，含附录 A–D）。归档博客（[cxxeTdMG850L8x2YxJr-DQ.md](../../../articles/cxxeTdMG850L8x2YxJr-DQ.md)）与旧版文件夹只作为线索，所有数字与结论均已回原文核对。
> 产出：JevRSI-zh.md、JevRSI-en.md、JevRSI-sharing.pptx（15 页）、assets/（6 张原文裁剪图 + 4 组双语 SVG）。
> 资料关系披露：论文披露使用 TypeSafe API 调用 Jev-1.14，Fig. 2 全部决策模型调用按 TypeSafe Jev API 统一计价，作者单位为 HKUST-GZ 与 LIGHTSPEED；未声明其他商业关联。目录中的 MIT 许可证未在 PDF 中核查。

## 原文全量清点

**清点范围**：PDF 全 18 页，含正文、参考文献、附录 A（数据）、附录 B（实现细节 B.1–B.3）、附录 C（实验设置 C.1–C.5）、附录 D（提示模板 D.1–D.7）。编号对象：图 6 幅（Fig. 1 p. 3；Fig. 2–4 p. 6；Fig. 5 p. 7；Fig. 6 p. 8），表 2 张（Table 1–2 p. 5），公式 20 条（Eqs. 1–6 p. 2；Eqs. 7–10 p. 3；Eqs. 11–20 p. 4）。附录 B–D 没有新的编号图/表/公式，只有提示模板与配置文字。

| 页 | 位置与内容 | 关键事实 / 数字与锚点 | MD 落点 | 素材 | PPT 落点 | 覆盖方式 |
|---|---|---|---|---|---|---|
| p. 1 | 标题、摘要、Sec. 1 引言开头 | 标题；作者 Siqi Lai（HKUST-GZ，LIGHTSPEED 实习）、Haitao Li（LIGHTSPEED）、Hao Liu；arXiv:2611.22432v3；摘要：三数据集、若干设置匹配或超过 LLM 智能体、System-2 介入随 harness 演化下降 | 元信息；读前 30 秒；前因后果 | 无（文本） | slide 1–2 | 精读 |
| p. 2 | Sec. 1 贡献、Sec. 2 Preliminaries、Sec. 3.1–3.1.1 | 三项贡献（首个执行期递归自改进框架、模块化 harness 融合探索历史/行动指导/反事实预测、实验）；Eqs. 1–3（决策、更新、目标含开发成本 $c_k$）；Eqs. 4–6（检索、上下文、$\arg\max$ 置信度）；$\eta$ 缓冲定义延至 p. 3 Eq. 7 | 核心洞察；M1；总账 | 无（文本） | slide 3–4 | 精读 + 公式核对 |
| p. 3 | Fig. 1、Sec. 3.1.2、Sec. 3.2.1–3.2.2 开头 | Fig. 1 双模块框架图；Eq. 7 低置信缓冲 $B_{t+1}$；Eq. 8 模块三元组 $(\kappa_m,\mu_m,b_m)$；Eq. 9 上下文 $c^{past},c^{now},c^{future}$；Eq. 10 流程 $\langle s_m\to\hat a_m\rangle$ | 核心洞察；M1–M3 | assets/fig1-overview-{zh,en}.svg；assets/src-fig1-overview.png | slide 3–5 | 图示精读 |
| p. 4 | Sec. 3.2.2–3.2.3 | Eqs. 11–12 状态图 $G_t=(N_t,E_t)$ 与节点/边更新；Eqs. 13–14 世界模型 $Y_{t+1}$ 含状态/奖励/DONE；Eqs. 15–17 相关性、过滤 $s>0,f<L$、Top-K；Eqs. 18–20 环境证据、效用 $u=n^+/n$、更新 $(M^{new},M^{rev})=\pi(M_t,B_t)$ | M2；M3；M4 | assets/fig3-utility-context-{zh,en}.svg | slide 5–7 | 公式核对 |
| p. 5 | Sec. 4.1–4.2、Table 1、Table 2 | Table 1 数据规模：ALFWorld 200/140/134，BabyAI 200/150/150，TextCraft 200/150/150；Table 2 SR@1：9 条 JevRSI × 6 设置；基线含 JevHarness、JevAgentHarness、三种 vanilla 决策模型与三种 LLM 智能体；7/54 负格 | 总账；M4；局限 | 无（表格进 Markdown 与 PPT 原生表） | slide 2、8–10、13 | 数据核对 |
| p. 6 | Fig. 2、Fig. 3、Fig. 4、Sec. 4.2–4.4 | Fig. 2 成功率 vs 评测成本（TextCraft ID：$0.36 vs $5.38，约省 93%，按 TypeSafe Jev API 计价）；Fig. 3 推理时延 0.08–0.58 s vs 2.14–15.58 s；Fig. 4 触发数 22→3、126→75、6→0（每 20 回合，训练划分），措辞“suggests”；GPT-6.1 Sol 在 BabyAI + StartLux-27B 仅发起 10 步，Qwen 67 步、DeepSeek 49 步 | M1；M4；总账；局限 | assets/src-fig2-cost.png；src-fig3-latency.png；src-fig4-triggers.png；fig2-evidence-{zh,en}.svg；fig4-recursive-gain-{zh,en}.svg | slide 6、10、11、14 | 图示 + 数据核对 |
| p. 7 | Fig. 5、Sec. 4.5、Sec. 5 开头 | Fig. 5 消融（StartLux-27B / Qwen，5 变体 × 6 设置）：完整 84.3/82.8/64/64/100/70.7；去流程 73.6/82.1/46.7/54.7/99.3/65.3；去状态记忆 68.6/64.9/58.7/62/99.3/68.7；去世界模型 75.7/75.4/37.3/36/98.7/69.3；Relevance only 81.4/84.3/58/58.7/100/64；正文给出 ALFWorld 去状态记忆 −15.7/−17.9、BabyAI 去流程 −17.3、去世界模型 64.0→37.3 等 | M3；总账；局限 | assets/src-fig5-ablation.png | slide 8、14 | 读图 + 数据核对 |
| p. 8 | Fig. 6、Sec. 5 讨论、Sec. 6 结论与局限 | Fig. 6 三案例：流程（训练 ep1→ID ep5，desklamp 路径 t=1/14/15）、状态记忆（训练 ep196→OOD ep14，carried=true t=8，成功 t=27）、世界模型（训练 ep0→OOD ep0，craft C：A 3→1、B 3→2、C 0→1）；结论：更强独立推理不必然带来更好 harness 开发；局限：未测真实场景、噪声观测/连续交互/不确定动态需更丰富表示 | M3；M4；局限；收束 | assets/src-fig6-cases.png | slide 7、11 | 图示 + 精读 |
| p. 9 | 参考文献（前半） | 决策模型、LLM 智能体、系统协作相关工作线索（ReAct、Reflexion、Voyager、Decision Transformer 等） | 前因后果 | 无 | 不单列 | 索引 |
| p. 10 | 参考文献（后半） | Jev（Almeida 2026 / TypeSafe AI Blog）、StartLux、JevHarness（Chen 2026）、JevAgentHarness（Zhu et al. 2026）、AutoHarness/self-evolving harness 等 | 前因后果；局限 | 无 | 不单列 | 索引 |
| p. 11 | 附录 A（A.1–A.3）、附录 B 开头（B.1） | ALFWorld：200/140/134，6 类任务，30 步上限；MiniGrid/BabyAI：自建 200/150/150，5 类任务，每类 40 训练/30 评测，去重，150 步上限；TextCraft：训练 200（深度 2–4）、ID 150（2–4）、OOD 150（5–6）；B.1 决策模型 | 复现清单；局限 | 无 | slide 15（附录部分） | 精读 |
| p. 12 | 附录 B（B.2–B.3）、附录 C（C.1–C.5） | B.2 三类 LLM 角色；B.3 两个协同基线（DeepSeek-V4.1-Flash + StartLux-27B；JevAgentHarness 置信度低于 0.8 即调用 LLM）；C.1 η=0.5、每次评审 3 步、4 工作进程、队列 64、同类最多 8 模块；C.2 K=3、L=3、最近 8 步；C.3 状态程序 ≤6,000 字符/50 ms/20,000 行、摘要 ≤1,200 字符、12 状态/12 出边；C.4 世界模型 ≤20,000 字符/300 ms/500,000 行、effect ≤160 字符、400/200 转移、约 150 重放、初始 ≥50% 可检查且 ≥60% 准确、修订降幅 ≤2 个百分点、最多 8 个预测错误；C.5 模型部署与权重冻结 | M1–M4；复现清单 | assets/fig4-recursive-gain-{zh,en}.svg | slide 6、14、15 | 精读 + 数据核对 |
| p. 13 | 附录 D.1–D.2（提示模板） | D.1 System-1 输入 schema（task、goal、current_observation、step、inventory、graph_summary、history、procedure_blocks；动作候选含 predicted effect）；D.2 System-2 诊断消息（每次最多选一个组件：NEW procedure / NEW state / REVISE name / NONE；轨迹标注不确定步） | 复现清单；M1/M4 | 无 | slide 15 | 索引 |
| p. 13–14 | 附录 D.3–D.4 | D.3 流程开发（frontmatter kind: procedure，IF/THEN 正文；观测截断 1,200 字符、背包 300 字符、最多 40 合法动作）；D.4 状态程序 `def state(goal, observation, inventory, history)`，纯 Python 无 import（re/json/math 可用），每步后运行 | 复现清单 | 无 | slide 15 | 索引 |
| p. 15–17 | 附录 D.5–D.6 | D.5 世界模型 `def predict(goal, observation, inventory, history, actions, outcomes)`，返回每个动作的预测（effect ≤160 字符 + 至少一个可检查字段 same/ends/reward/see/carry；最多 30 条图转移、40 个近步）；D.6 准入修复提示 | 复现清单 | 无 | slide 15 | 索引 |
| p. 17–18 | 附录 D.7（LLM 智能体动作选择） | 要求输出恰好两行 ACTION 与 CONFIDENCE（0.00–1.00）；LLM 智能体基线与 JevRSI 共用检索/上下文结构，仅替换 System-1 决策器 | 局限（基线不同构） | 无 | slide 15 | 索引 |

**未发现/未报告项**：附录没有额外编号图表或公式；正文没有随机种子数、误差条（除 Fig. 3 图中误差条外，Table 2 与 Fig. 5 无）、没有 async-off、η/K/L 扫描或总成本表；论文未给出代码运行结果之外的许可文本。

### 原图清单（输入 → 分支 → 箭头 → 输出）

| 图 | 页 | 输入 | 分支/内部结构 | 箭头与流程 | 输出/符号 | 本包用法 |
|---|---|---|---|---|---|---|
| Fig. 1 | p. 3 | 环境观测、任务目标、历史、候选动作 | 上：System-1 快回路（检索→上下文→决策）；下：System-2 异步开发（缓冲→诊断→开发→发布）；右：共享 harness 库（PAST 图、PRESENT 流程、FUTURE 预测） | 环境→检索→上下文→System-1→环境；环境反馈→缓冲→System-2→库→检索复用 | 动作 $a_t$、上下文 $x_t$、库 $M^t$、模块 $(\kappa_m,\mu_m,b_m)$ | 裁剪为 assets/src-fig1-overview.png/全图嵌入 MD 并用 fig1-overview SVG 重绘 |
| Fig. 2 | p. 6 | 六个 benchmark 设置的成功率与评测成本 | 6 个子图（ALFWorld/BabyAI/TextCraft × ID/OOD） | 曲线/散点比较 JevRSI、LLM 智能体、决策模型 | 评测成本（USD）、成功率 | 裁剪 TextCraft 区域作 src-fig2-cost.png；数字进总账与 slide 10 |
| Fig. 3 | p. 6 | 三基准决策模型、JevRSI、LLM 智能体 | 3 个子图按模型家族分组 | 柱状+误差条，对数纵轴 | 推理时延（ms，log10） | 裁剪全图为 src-fig3-latency.png；数字进 M1 与 slide 10 |
| Fig. 4 | p. 6 | 训练划分 200 回合的执行轨迹 | 3 个子图（ALFWorld/BabyAI/TextCraft） | 柱=每 20 回合 System-2 触发数；线=平滑趋势 | 触发次数、回合轴 | 裁剪为 src-fig4-triggers.png；重绘图右下条形 + slide 6/14 |
| Fig. 5 | p. 7 | StartLux-27B / Qwen 在 6 设置的 SR@1 | 6 个子图 × 5 变体（完整、去流程、去状态记忆、去世界模型、Relevance only） | 柱高比较各变体 | 成功率（%） | 裁剪为 src-fig5-ablation.png；全量数字进 MD 表与 slide 8/14 |
| Fig. 6 | p. 8 | 三个案例（流程、状态记忆、世界模型） | (a) ALFWorld 流程；(b) BabyAI 状态图；(c) TextCraft 世界模型预测表 | 轨迹步骤与图节点/预测对照 | 动作、状态图节点、预测值（A 3→1 等） | 裁剪为 src-fig6-cases.png；toy 与案例进 M3 与 slide 7 |

### 公式清单（Eqs. 1–20）

| 公式 | 页 | 内容 | 讲义落点 |
|---|---|---|---|
| Eq. 1 | p. 2 | $a_{k,t}\sim p(\cdot\mid F_{M_k}(h_{k,t}),A)$ | M1 |
| Eq. 2 | p. 2 | $M_{k+1}=\pi(M_k,k,e_k)$ | M4 |
| Eq. 3 | p. 2 | $R_{task}(M_B)=\frac1N\sum_{i=1}^N b_i(M_B)-\sum_{k=0}^{B-1}c_k$ | 总账/边界 |
| Eq. 4 | p. 2 | $M_t=Retrieve(q_t,M^t)$ | M2 |
| Eq. 5 | p. 2 | $x_t=F_{M_t}(q_t,\cdot)$ | M2 |
| Eq. 6 | p. 2 | $a_t=\arg\max_{a\in A_t}c(a\mid x_t,A_t)$ | M1/核心洞察 |
| Eq. 7 | p. 3 | $B_{t+1}=B_t\cup\{e_t\}$ if $c_t<\eta$, else $B_t$ | M1 |
| Eq. 8 | p. 3 | $m=(\kappa_m,\mu_m,b_m)$ | M2/M3 |
| Eq. 9 | p. 3 | $x_t=F_{M_t}(q_t,c_t^{past},c_t^{now},c_t^{future})$ | M2 |
| Eq. 10 | p. 3 | $b_m=\langle s_m\to\hat a_m\rangle$ | M3 |
| Eq. 11 | p. 4 | $G_t=(N_t,E_t), E_t\subseteq N_t\times A\times N_t$ | M3 |
| Eq. 12 | p. 4 | $N_{t+1}=N_t\cup\{v_{t+1}\}, E_{t+1}=E_t\cup\{(v_t,a_t,v_{t+1})\}$ | M3 |
| Eq. 13 | p. 4 | $Y_{t+1}=m(s_t,G_t,A_t)$ | M3 |
| Eq. 14 | p. 4 | $Y_{t+1}=\{(s_{t+1}^a,R(s_t\mid a),DONE(s_{t+1}\mid a))\}_{a\in A_t}$ | M3 |
| Eq. 15 | p. 4 | $s_t(m)=Rel(q_t,tag(m))$ | M2 |
| Eq. 16 | p. 4 | $C_t=\{m\in M^t: s_t(m)>0,\ f_t(m)<L\}$ | M2 |
| Eq. 17 | p. 4 | $M_t^{proc}=TopK_{m\in C_t^{proc}} s_t(m)$ | M2 |
| Eq. 18 | p. 4 | $e_t^{env}=(M_t,U_t,a_t,R(s_t\mid a_t),s_{t+1})$ | M4 |
| Eq. 19 | p. 4 | $u_t(m)=n_t^+(m)/n_t(m)$ if $n_t(m)>0$, else 0 | M2/M4 |
| Eq. 20 | p. 4 | $(M_t^{new},M_t^{rev})=\pi(M_t,B_t)$ | M4 |

## 论证图

| Claim ID | 证据等级 | 证据锚点 | 不能证明 / 结论边界 | MD 落点 | PPT 落点 |
|---|---|---|---|---|---|
| C1 | 直接证据 | Fig. 3 (p. 6)；Table 2 (p. 5)；Eq. 7 (p. 3) | 只证明 JevRSI 的 System-1 平均时延 0.08–0.58 s 低于 LLM 智能体 2.14–15.58 s，且最终 SR@1 多数提升；不能证明异步机制单独贡献，无 async-off 消融，时延为决策调用而非端到端 | M1 四拍；总账 | slide 10 |
| C2 | 直接证据 | Table 2 (p. 5) | 9 条 JevRSI × 6 设置 = 54 格中 43 正、4 持平、7 负；只在若干设置匹配或超过 LLM 智能体，不普遍超越；相对提升以同决策模型 vanilla 为分母，非 LLM 智能体 | 读前 30 秒；总账；收束 | slide 2、9、13 |
| C3 | 直接证据 | Fig. 5 (p. 7) | 去任一模块在六设置全部下降，但只测 StartLux-27B / Qwen 一组模型；无误差条/种子；Relevance only 在 ALFWorld OOD 反而 84.3 高于完整 82.8 | M2；M3；总账 | slide 8、14 |
| C4 | 直接证据 | Fig. 5a,d (p. 7)；Sec. 4.5 | ALFWorld 上去掉状态记忆掉 15.7（ID）/17.9（OOD）百分点为三类最大；仅单组模型点估计，无显著性检验 | M3 状态记忆四拍；总账 | slide 8 |
| C5 | 直接证据 | Fig. 5b,c,f (p. 7)；Sec. 4.5 | BabyAI 去流程 −17.3 ID、去世界模型 64.0→37.3 ID（−26.7）；TextCraft ID 接近天花板（−0.7/−0.7/−1.3），OOD 仍有效；不能推出其他模型或真实任务同样排序 | M3 流程/世界模型四拍；总账 | slide 8、14 |
| C6 | 直接证据 | Fig. 4 (p. 6)；Sec. 4.4 | 训练划分每 20 回合触发数前半→后半：22→3、126→75、6→0；原文用 suggests，未做因果估计，未折算总成本；有局部波动 | M4 四拍；总账 | slide 6、14 |
| C7 | 直接证据 | Fig. 2 (p. 6)；Table 2 (p. 5)；Sec. 4.2 | 仅 TextCraft ID 单格：$0.36 vs $5.38，同为 100.0% 成功率，约省 93%；按 TypeSafe Jev API 统一计价，不含 System-2 开发成本 $c_k$；不能外推所有设置或总成本 | 总账；前因后果 | slide 2、10 |
| C8 | 间接证据 | Sec. 4.2；Fig. 4 上下文 (p. 6) | 更强独立推理不必然带来更有效 harness 开发：BabyAI + StartLux-27B 下 GPT-6.1 Sol 仅发起 10 步，Qwen 67 步、DeepSeek 49 步；属相关性观察，未隔离推理能力与机会识别，无种子/误差条 | M4 证据；局限 | slide 11 |
| C9 | 间接证据 | Fig. 6 (p. 8)；Sec. 5 | 三个成功案例证明跨回合/跨划分复用确实发生（流程 ep1→ID ep5；状态 ep196→OOD ep14；世界模型训练 ep0→OOD ep0）；作者挑选的成功样例，不能代表平均复用率或负迁移比例 | M3 案例证据 | slide 7 |
| C10 | 直接证据 | App. C.5 (p. 12)；Sec. 2 | 作者声明所有模型权重在实验中固定、提升只来自 harness；本讲义未运行代码核验（标注未验证），因此不能独立排除隐性微调或实现差异 | 元信息；读前 30 秒；局限 | slide 4 |

**论证图补充说明**：
- 直接证据指论文直接报告的测量/消融；间接证据指依赖案例或相关性解释的主张；讲者推断不单列 Claim，只出现在讲义标注的玩具、比喻与审阅意见中。
- 关键反例已写入边界列：C2 的 7/54 负格（Jev/GPT BabyAI ID −9.28%、TextCraft OOD −6.09%；Jev/Qwen TextCraft OOD −9.09%；StartLux-9B/GPT BabyAI OOD −5.25%；StartLux-9B/DeepSeek BabyAI ID −9.09%、BabyAI OOD −7.90%、TextCraft OOD −14.16%）；C3 的 ALFWorld OOD 反转；C7 的成本口径。

## 论文类型路由

主导类型：新机制/新模块

路由理由：论文的首要贡献是提出并实现一个可在执行期递归自改进的决策模型 harness 框架（Sec. 1 贡献 1–2）：异步双回路 + 低置信缓冲（Eq. 7）、三类可复用模块（Eqs. 8–14）、相关性/失败/效用检索（Eqs. 15–19）、反馈驱动的定向修订与准入（Eq. 20），并以模块消融（Fig. 5）与案例（Fig. 6）为主证据。成本和时延（Figs. 2–4）是伴随优势与效率论据，服务于机制主张，故次导类型为“系统/效率”，而非以新损失/表示、新任务/基准或纯实证为主。

次导类型：系统/效率

证据入口：Sec. 2–3 与 Eqs. 1–20；Fig. 1（p. 3）；Table 2（p. 5）；Figs. 2–4（p. 6）；Fig. 5（p. 7）；Fig. 6（p. 8）；App. C.1–C.5（p. 12）。

落选类型说明：不是“新任务/Benchmark”——三个环境均为已有文本基准，只做了自建划分（App. A）；不是“新损失/新表示”——效用式 Eq. 19 是简单使用成功率，未见新训练目标；不是“多阶段生成/时序”——虽然异步评审在时间上展开，但核心不是生成管线或时序预测架构；不是“实证/分析”——论文核心交付是可运行机制与系统。若后续出现跨模型、带种子的系统分析，可再评估“实证/分析”作为次导。

## 费曼备课蓝图

### 前因后果卡（30 秒可复述）

- **旧做法**：便宜的决策模型（Jev/StartLux）+ 写死的提示/记忆，或者贵的 LLM 智能体每步同步反思（[论文原文] Sec. 1、Table 2、Fig. 3）。
- **为什么曾合理**：决策模型快且可控，LLM 智能体会反思；过去只能在“快但不能改”和“能改但慢”之间二选一（[论文原文] Sec. 1–2）。
- **哪里崩**：静态 harness 会帮倒忙（JevHarness TextCraft OOD 1.33%），全步同步反思又太贵太慢（$5.38；2.14–15.58 s/步）。
- **改写假设**：harness 不必预写、也不必同步参与每步；可以在执行期由后台 System-2 递归改进，System-1 只读当前快照。
- **为什么是现在**：开源决策模型（Jev-1.14、StartLux）与强 LLM 开发者的组合已可用，且文本 agent 基准提供了可测的成功率-成本-时延三维指标（[论文原文] Sec. 4、App. B–C）。
- **外部来源说明**：未做额外联网检索；所有背景来自论文 Intro/Related Work 与引用文献，未引入无出处的行业数字。

### M1 双回路异步协作（Eq. 7；C1）

- **人话动作**：前台(System-1)每步用现有便签立刻行动；只有当它举手说“这单不确定”（$c_t<\eta$）时，才把这几步写进后台收件箱；后台(System-2)异步看件、改便签，前台从不等后台。
- **为什么有效**：把慢反思从关键路径移除；稀疏触发降低后台负载。
- **可算小例子（toy）**：$c=[0.82,0.41,0.47,0.66]$，$\eta=0.50$ → 步 2、3 进缓冲，步 1、4 直接执行。
- **边界与反事实**：若把 $\eta$ 提到 0.80，则缓冲 3 步、后台负载升高；论文未做该扫描，也无 async-off 消融，因此不能断言“异步不损质量”。
- **检查题与 teach-back**：问“低置信步一定错吗？为什么只缓冲它们？”参考回答：不一定；置信度只是“值得送审”的代理信号，类似主动学习里的不确定采样。再问“Fig. 3 能证明省了开发成本吗？”参考回答：不能，只测 System-1 推理时延/评测调用。
- **常见误解**：把 JevRSI 当成“每步都调两次 LLM”的 agent loop；实际后台异步且在评测时延外。
- **落位**：MD M1 四拍；slide 4–6。

### M2 效用驱动检索与上下文拼装（Eqs. 15–19；C3 检索部分）

- **人话动作**：给每条便签按当前任务打相关分；零分和“连续三次搞砸”的便签先拦掉；再取前 3 条流程、1 条状态记忆、1 条世界模型；每回合结束按“用过它的回合成功率”给便签记信用。
- **为什么有效**：少而准的上下文降低干扰；失败封禁防止过时模块反复误导；平滑让世界模型不被一次失败判死。
- **可算小例子（toy）**：P1–P5 分数 0.90/0.70/0.60/0.40/0.00，P4 f=3、P5 s=0 → 保留 P1–P3（K=3）。效用 3 成 4 用 → 0.75；再成 4/5=0.80，再败 3/5=0.60。平滑准确率 3 成 4 用 → (3+1)/(4+2)=4/6≈0.67；5 成 6 用 → 6/8=0.75。
- **边界与反事实**：若只剩相关性（Relevance only），BabyAI ID 64→58、TextCraft OOD 70.7→64 下降，但 ALFWorld OOD 82.8→84.3 上升；说明封禁可能误伤。效用把整回合结果记给所有用到的模块，无逐模块信用消融。
- **检查题与 teach-back**：问“为什么 P4 被拦而 P5 直接出局？”参考回答：P4 相关性仍为正但连续失败 3 回合触发 $f_t<L$ 封禁；P5 相关性为 0，未进候选集。再问“为什么世界模型要用平滑准确率？”参考回答：先验 1 成 1 败防止早期一次失败就永久弃用模块。
- **常见误解**：以为模块越多越好；论文消融显示三类各有用但任务依赖明显，检索噪声会伤性能。
- **落位**：MD M2 四拍 + fig3-utility-context；slide 5–6。

### M3 三类模块：过去 / 现在 / 未来（Eqs. 10–14；C3–C5、C9）

- **人话动作**：状态记忆把“已经拿到钥匙、下一步找盒子”画成有向图摘要（过去）；流程把“需要灯且找到灯→开灯”写成 IF-THEN 便签（现在）；世界模型在动作旁标“craft C：A 3→1、B 3→2、C 0→1”（未来）。
- **为什么有效**：三类上下文分别补决策模型的跨步记忆、局部动作经验与反事实预判；由不同选择规则（回合初 1 条/步 3 条/按平滑准确率 1 条）避免互相挤占。
- **可算小例子（toy）**：Fig. 6b 状态图 unseen →(turn left) visible →(pick up) carried=true，t=8 给 System-1“红钥匙已携带”，选 turn right，t=27 成功；Fig. 6c 预测 A 3→1、B 3→2、C 0→1，t=7 执行后吻合。
- **边界与反事实**：去掉状态记忆 ALFWorld ID 84.3→68.6（−15.7）、OOD 82.8→64.9（−17.9）；去掉世界模型 BabyAI ID 64.0→37.3（−26.7）；去掉流程 BabyAI ID 64→46.7（−17.3）；TextCraft ID 近天花板仅掉 0.7–1.3。无误差条、仅单组模型；Fig. 6 是挑选的成功案例。
- **检查题与 teach-back**：问“为什么 TextCraft ID 上消融差距很小，能否说世界模型没用？”参考回答：不能；ID 已接近 100% 上限，OOD 上世界模型去掉仍有 70.7→69.3 下降，且上限效应掩盖差异。再问“状态记忆和世界模型都在预测状态，区别是什么？”参考回答：状态记忆记录已访问状态与转移供当前进度识别（程序可在 50 ms 内命名与建图），世界模型是对未执行动作做一步反事实预测并配奖励/DONE。
- **常见误解**：把三者都当“更长提示词”；实际上状态/世界模型是可执行程序 + 准入验证，流程是受封禁约束的文本建议。
- **落位**：MD M3 四拍表 + Fig. 6 裁剪 + 消融总账；slide 7–8。

### M4 递归改进闭环与摊销（Eqs. 18–20；C6–C8、C10）

- **人话动作**：回合结束后把“谁被用了、结果如何”记账；低置信/预测矛盾触发评审；System-2 诊断并写/改模块；模块先编译、重放、测准确率，再进共享库；连续失败 3 回合的模块被拦到修好。
- **为什么有效**：信用与触发对齐；准入闸门限制坏修订；复用降低后续 System-2 调用。
- **可算小例子（toy）**：模块 3/4 使用成功 $u=0.75$；若修订后重放准确率从 0.75 掉到 0.70（−5 个百分点，超过 2 个百分点上限）则修订被拒。Fig. 4 触发数 22→3、126→75、6→0。
- **边界与反事实**：没有“关闭递归改进”消融；静态 JevHarness 是外部基线（架构多个变量不同），TextCraft OOD 1.33% 不能单独归因给“无递归”；触发数下降是描述性，Eq. 3 含 $c_k$ 但无总成本核算；C8 的 GPT 10 步 vs Qwen 67 步是相关观察。
- **检查题与 teach-back**：问“为什么触发数下降不能直接说总成本降了？”参考回答：只统计 System-2 触发，没乘单次开发 tokens/算力，也没扣解码与后台资源；评测成本图 2 还不含开发成本。再问“若让你补一个最有说服力的消融，做什么？”参考回答：async-off（同步开发者、同模型同预算）并配总成本与墙钟时延，能检验 C1 与 C6 的因果核心。
- **常见误解**：把“更强 LLM 开发者”当作充分条件；论文显示 GPT-6.1 Sol 在 BabyAI + StartLux-27B 只触发 10 步，提示强推理还需会识别改进机会。
- **落位**：MD M4 四拍 + fig4-recursive-gain；slide 6、9–11。

### 教学可视化选型说明

- `fig1-overview-{zh,en}.svg`：双回路流程图 + 每步 toy 数值（不是空泛圆角框），承担“机制总览”。
- `fig2-evidence-{zh,en}.svg`：实验设计五段式 + 实测条形/数字 + 边界条，承担“为什么算证明、证明到哪”。
- `fig3-utility-context-{zh,en}.svg`：分数条形图、置信度折线阈值图、分数格与平滑公式、图摘要节点几何，承担“几何/数值为什么有效”。
- `fig4-recursive-gain-{zh,en}.svg`：闭环五拍 + 触发条形图 + 准入门槛数值，承担“递归与摊销证据”。

## 分层 Deck 计划

**核心收获**（保证 15 分钟后听众能带走）：
1. JevRSI 把 LLM 反思移出关键路径：低置信/预测错误触发后台异步开发，System-1 始终快（C1）。
2. 三类模块（过去状态记忆/现在流程/未来世界模型）+ 相关性、失败封禁、效用信用与准入闸门，让失败变成可复用且可撤回的上下文（C3–C5、C9）。
3. 效果是“有条件的成本-效果胜利”：54 格中 43 正 4 平 7 负，TextCraft ID 评测成本约低 93%，但单组消融、无误差条、无 async-off（C2、C6、C7）。

**主线（15 分钟，主线 12 页，slide 1–12）**：

| slide | 角色 | 内容与要点 | 视觉/原生组件 | 互动/检查题 | notes 要素 |
|---|---|---|---|---|---|
| 1 | 封面 | 标题、副标题“把 LLM 反思移出关键路径”；三项数字（0.08–0.58 s、约 93%、43/54） | assets/fig1-overview-en.svg 渲染图作主视觉 | 举手：谁用过每步反思的 agent？ | Board order / Check question / Teach-back |
| 2 | 钩子 | 贵 agent vs 便宜决策模型 + 静态 harness 反而更差：TextCraft OOD 1.33%/4.00% vs 22.00%/82.00%；TestCraft ID $5.38 | assets/src-fig2-cost.png | 问：为什么越便宜越需要好 harness？ | 同上 |
| 3 | 洞察 | 把时间尺度拆开：快执行与慢开发；harness 在执行期改进 | assets/fig1-overview-en.svg | teach-back：用“收银员/后台主管”复述 | 同上 |
| 4 | 原文锚点 | 论文 Fig. 1 原图与符号映射：Eqs. 1–9、15–20；权重冻结 C10 | assets/src-fig1-overview.png + 原生小表（符号→含义） | 问：为什么不是普通 agent loop？ | 同上 |
| 5 | 机制 1 | 低置信缓冲 Eq. 7；toy 置信度 0.82/0.41/0.47/0.66 与 η=0.50；检索过滤 | assets/fig3-utility-context-en.svg | 检查题：哪些步进缓冲？为什么？ | 同上 |
| 6 | 机制 1 证据 | 触发下降 22→3、126→75、6→0；时延保持 0.08–0.58 s；为何只是“suggests” | assets/fig4-recursive-gain-en.svg + 原生表（触发数字） | 问：触发少能直接推出总成本低吗？ | 同上 |
| 7 | 机制 2 | 三类模块与三个案例：流程 ID ep5、状态 OOD ep14、世界模型 OOD ep0 | assets/src-fig6-cases.png + 原生三行表 | teach-back：说出三类模块各自补什么 | 同上 |
| 8 | 机制 2 证据 | Fig. 5 消融：去状态记忆 ALFWorld −15.7/−17.9；去世界模型 BabyAI 64.0→37.3；Relevance only 例外 | assets/src-fig5-ablation.png + 原生条形/数字 | 问：哪类模块最不可替代？为什么随任务变？ | 同上 |
| 9 | 证据设计 | 假设→干预→对照→指标→反事实；54 格总账与 7 格负 | assets/fig2-evidence-en.svg | 检查题：7 个负格说明什么？ | 同上 |
| 10 | 成本/时延 | Fig. 3 时延图、$0.36 vs $5.38 口径、测评调用不含开发成本 | assets/src-fig3-latency.png + 原生表（成本/时延/触发口径） | 问：这 93% 能不能说总成本省 93%？ | 同上 |
| 11 | 边界 | 单组模型消融、无误差条、无 async-off/η 扫描、案例挑选、未测真实场景、商业披露 | 原生表（缺口→影响→补法）+ 原生小图/大数字（7/54） | 投票：最想补哪个实验？ | 同上 |
| 12 | 收束 | 三句话 + 三个可证伪问题 + 讨论入口 | 原生三栏形状/编号卡 | 留一个可证伪问题给听众带走 | 同上 |

**追问备份（slide 13–14）**：
- slide 13：Table 2 全量相对提升矩阵（9 条 JevRSI × 6 设置 + 8 条基线，原生可编辑表格，负格用橙色标出）；回答“到底哪些格提升、提升多少”。
- slide 14：Fig. 5 全量消融表 + 超参/准入门槛（K=3、L=3、η=0.50、字符与时间限额、修复次数、准入 50%/60%/2 个百分点）与触发条形图；回答“机制细节与复现参数”。

**课后附录（slide 15）**：
- slide 15：复现与提示模板速查（App. A 数据划分、App. B.3 协同基线置信度 0.8、App. C 关键配置、App. D.1–D.7 模板用途、运行风险与披露）；原生两列表格。

**只留 MD 不上 PPT 的内容与理由**：
- 20 条公式全表与逐条推导：现场读公式会拖慢故事，留在 MD 的公式清单与各模块四拍，PPT 只保留 Eq. 编号锚点。
- Fig. 6 三案例的完整轨迹文字（t=1/14/15、t=8/27）：PPT 用裁剪图+一行结论，完整叙述留在 MD M3。
- 五角色审阅全过程与外部背景说明：属于备课档案，留在 REVIEW.md 与 MD 角色审阅补充。
- 30 秒电梯版全文：作为 MD 结尾自测材料，PPT 封面与收束页只留关键词。

## 五角色审阅

### 1. 学弟（基础较差）

- **问题**：初读时“harness”“决策模型”“System-1/2”“Top-K/效用”连续出现，不知道各指什么；把图里的 0.82、0.41 当成论文实验数据；不明白为什么便宜模型还要“加上提示和记忆”。
- **修改（已落实）**：核心洞察改成“前台收银员/后台主管/便签墙”比喻；首次出现的术语给中英对照；每张图注与正文明确橙色/蓝色 toy 为讲者示例；M1–M4 每节先写“人话动作”再写公式；一页速查表可课后带走。
- **证据**：JevRSI-zh.md 核心洞察与 M1–M4；assets/fig1-overview-zh.svg 底部来源标注；REVIEW 本表。

### 2. 导师

- **问题**：① 不能把“TextCraft ID 评测成本降约 93%”说成总成本或所有任务；② 需要明确论文声明与讲者推断的界限，尤其“异步不损质量”与“触发下降=摊销”都无消融/因果检验；③ 必须交代与商业 Jev 的关系与口径；④ 原文单组模型消融不能支撑普遍结论。
- **修改（已落实）**：C7 与总账表明确“仅 TextCraft ID、仅评测调用、按 TypeSafe Jev API 统一计价、不含 $c_k$”；论证图分直接/间接证据，C1/C6 写清无 async-off 与 suggests；元信息与附录披露 Jev-1.14/TypeSafe API/LIGHTSPEED，并注明 MIT 许可未在 PDF 核对；C3–C5 全部标注仅 StartLux-27B / Qwen 单组、无误差条。
- **证据**：REVIEW 论证图 C1–C10 边界列；JevRSI-zh.md 元信息、总账、局限；slide 10–11、13–14 计划。

### 3. UI 设计师

- **问题**：旧版图容易变成“圆角框里塞句子”；英文版图曾出现中文/溢出；图表需有坐标、数值、几何比例；颜色语义需统一且不能堆装饰；PPT 字体与字号需可读。
- **修改（已落实）**：4 组 SVG 全部重写：fig1 为双回路+库列+数值条；fig2 为实验设计条+横向点数条形+成本/时延/触发 mini 图；fig3 含分数条形（0–1 比例）、置信度折线阈值图、效用分数条与图节点几何；fig4 含五拍闭环+触发条形坐标图与准入门槛数值。统一语义（蓝=System-1、紫=System-2、青=共享库/正向、橙=低置信/边界/负格），背景 #f8fafc、正文 #0f172a；英文 SVG 经脚本与肉眼检查无 CJK；全部 8 张 SVG 经 headless Edge 2× 渲染逐张 Read 检查，修掉库列文字截断、fig2 标签与边界行重叠、fig3 P5 行被覆盖与 x 轴 “[object Object]” 错误、fig4 边界溢出与 “loop” 标签遮挡后复检通过。
- **证据**：assets/fig1-overview-{zh,en}.svg 等 4 组；.tmp-jevrsi/svg-render 检查记录（已清理）；REVIEW 校验与复现记录。

### 4. 原作者

- **问题**：① 摘要只说“matching or surpassing LLM agents in several settings”，不能写成全面超越；② 消融仅一组模型且无误差条；③ Fig. 6 是挑选案例；④ GPT 更强但 harness 开发更弱是作者的解释而非受控结论；⑤ 不要替作者宣称代码/许可已核验。
- **修改（已落实）**：读前 30 秒、C2、总账“怎么读”写明 43 正/4 平/7 负、BabyAI OOD GPT 智能体 100.0% 高于 JevRSI 最高 68.66%、TextCraft ID 仅打平 100.0%；C3–C5 标注单组模型与无误差条；C9 标注作者挑选样例；C8 标为间接相关观察并保留原文 “suggests” 措辞；C10 写“作者声明，本讲义未运行代码核验”。
- **证据**：REVIEW 论证图 C2–C10；JevRSI-zh.md / JevRSI-en.md 总账与局限；assets/fig2-evidence-*.svg 边界条。

### 5. 备课老师

- **问题**：① 前因后果要能用 30 秒复述成一条链；② 每个核心机制要有可算小例子、边界反事实与检查题，不能只念公式；③ 15 分钟主线不能塞下 Table 2 全部 17 行与全部超参；④ 需要 teach-back 问题与参考答案，防止听众只会点头；⑤ 视觉必须承载“为什么有效/如何证明”，不是装饰。
- **修改（已落实）**：费曼备课蓝图给出前因后果卡与 M1–M4 四拍（人话动作/为什么/可算 toy/边界反事实/检查题+参考答案/常见误解/落位）；主线 12 页每页只留一个动作与一个检查题，Table 2 全量与超参移入追问备份 slide 13–14，提示模板移入附录 slide 15；每页 notes 均含 Board order、Check question、Teach-back；fig1/fig3 解释机制为何有效，fig2/fig4 解释实验设计与证据边界。
- **证据**：REVIEW 费曼备课蓝图、分层 Deck 计划；JevRSI-zh.md M1–M4 与收束讨论；PPTX 第 1–15 页 notes（见校验记录）。

## 诚实缺口与限制

1. **单组消融**：Fig. 5 只测 StartLux-27B / Qwen，三模块贡献排序不能外推到 Jev 或 StartLux-9B。
2. **统计不确定性缺失**：Table 2 与 Fig. 5 无随机种子与误差条，0.7 个百分点级差异不可判显著（Figs. 2–3 的图中误差条不覆盖消融）。
3. **缺关键消融**：无 async-off、无低置信缓冲关闭、无 η/K/L 扫描、无准入门槛放宽/收紧；因此 C1/C6 的因果机制未被隔离。
4. **成本口径不全**：Fig. 2 的 93% 仅 TextCraft ID 评测成本且不含 System-2 开发成本 $c_k$ 与后台资源；Fig. 4 仅触发次数。
5. **基线不同构**：LLM 智能体基线共用检索/上下文框架但提示仅两行 ACTION/CONFIDENCE（App. D.7），可能不是最强 LLM agent 配置；JevAgentHarness 置信度低于 0.8 即调用 LLM（App. B.3），与 JevRSI 的 η=0.5 阈值角色不同。
6. **案例选择偏差**：Fig. 6 三例均为成功复用，未报负迁移或复用失败率；效用把整回合结果记给所有模块，无信用消融。
7. **真实场景未测**：论文自认未验证具身/驾驶等真实场景与噪声连续交互（Sec. 6）。
8. **资料与代码未独立核验**：预印本未同行评审；项目代码、MIT 许可与目录“开源可复现”标注未在本任务中运行或核验。
9. **商业关系披露边界**：论文仅披露 Jev-1.14 通过 TypeSafe API 调用与统一计价、作者含 LIGHTSPEED；是否存在其他资助/商业关联论文未说明，本讲义不推测。

## 校验与复现记录

**原文提取与视觉核对**：
- `pdftotext -layout papers/arxiv-2611.22432.pdf .tmp-jevrsi/jever_orig.txt`：18 页全部提取，核对标题/作者/版本、Eqs. 1–20、Tables 1–2、Figs. 1–6、App. A–D 标题。
- 页面渲染：`tools/render-pdf-page.ps1 -Pdf papers/arxiv-2611.22432.pdf -Page 3/5/6/7/8 -Out .tmp-jevrsi/*.png -Dpi 200/300`；重点页 p. 3、6、7、8 以 300 DPI 检查并裁剪。
- 裁剪（`tools/crop-png.ps1`）：6 张 `assets/src-fig*.png` 全部 ≥800 px 宽且 ≥8,000 bytes（src-fig1-overview 2110×1075；src-fig2-cost 1045×600；src-fig3-latency 1136×462；src-fig4-triggers 1124×438；src-fig5-ablation 1045×635；src-fig6-cases 2120×1735，均经 Read 目检无页头/相邻子图/图注残余）。Fig. 3/4 裁剪在初版出现左侧 y 轴标签被切，已向左侧扩边并复检（Fig. 4 还上移 18 px 去掉 Fig. 3 图注残字）。
- 数字核对：Table 2 的 54 个相对提升百分比全部用 vanilla 基线重算；Fig. 5 全部 30 个数与正文差值（−15.7/−17.9/−17.3/−26.7/64.0→37.3 等）交叉核对；Fig. 2/3/4/6 数字逐项回读原文。旧版讲义中不准确的“4 角色”“v3 13 页”等表述均未沿用。

**SVG 生成与渲染检查**：
- 生成脚本（临时，已不保留在仓库）：`.tmp-jevrsi/build-svgs.mjs` 从同一几何模板输出 4 组 zh/en 共 8 个 SVG，英文由同一几何+英文文案生成，避免布局漂移。
- 渲染：headless Edge（`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`）以 `--headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=1280,720` 与独立 scratch profile（`.tmp-jevrsi/ep-*`）逐张输出 2560×1440 PNG；逐张 Read 检查中文/英文 8 张，确认无截断/重叠/CJK（英文）/残留 marker 后定稿。所有任务自有 Edge 进程仅使用 `.tmp-jevrsi/` profile，未触碰其他应用。

**双语一致性**：
- 自建脚本按校验器规则（去除 URL 与 `*.png|svg|pptx|pdf` 文件串后提取十进制 token）比对：zh 320 个 / en 320 个，差异键 0；en 无 CJK；两文件均无 ``` 代码围栏；所有表格连续块列数一致；全部相对链接存在；两文件各嵌入 10 张图（4 张对应语言 SVG + 6 张源图）。
- 英文中原本以裸小数结尾的句子（`$5.38.`、`3/5=0.60.`）与 `0.7-point` 连字符均已改写，避免漏计与奇偶不一致。

**REVIEW 与笔记格式**：
- 本文件包含机器可检查标题：`## 原文全量清点`、`## 论证图`（六列：Claim ID / 证据等级 / 证据锚点 / 不能证明 / 结论边界 / MD 落点 / PPT 落点）、`## 论文类型路由`（主导类型：新机制/新模块）、`## 费曼备课蓝图`、`## 分层 Deck 计划`；五角色含“学弟（基础较差）/导师/UI 设计师/原作者/备课老师”；每条含问题与修改。分层计划中 slide 引用均 ≤15。

**PPTX 构建与回执**：
- 唯一构建通道：Office MCP `Presentations:pptx`（`begin_deck` 创建新稿 → `set_plan` revision 35 固化风格/大纲 → 逐页 `put_page` 建 15 页 → `apply_ops` 填表/图表/样式/notes → `check_deck` → `save_document`），未启动/关闭/终止 PowerPoint、WPS 或其他用户应用。
- 交付结构：15 页 = 主线 12 页 + 追问备份 2 页（slide 13 Table 2 全量矩阵、slide 14 消融全表+超参+触发折线备份）+ 课后附录 1 页（slide 15 复现/模板速查）；1280×720。
- 媒体与原生对象：ZIP 复核 `slides=15`、`media=10`（`ppt/media/` 共 10 个图片文件，另含 1 个 `merged1.png` 归并资产，校验器计 10 个嵌入媒体）、`notes=15`、`charts=1`；嵌入全部 4 张英文 SVG 渲染 PNG 与 6 张源图（关键图全覆盖）；原生可编辑表格 9 张（slide 4、6、7、10、11、13、14×2、15）、原生条形图 1 张（slide 8，按 Fig. 5 差值绘制）。
- 逐页 notes：15/15 页均 ≥40 字符且全部包含 `Board order`、`Check question`、`Teach-back`；主要内容为中文讲授顺序、检查题、teach-back 任务与时间控制。
- `check_deck`（requirements：`slideCount=15`，15 页均要求 notes，相关页要求原生表格范围 `A1:B7`/`A1:C4`/`A1:C4`/`A1:C4`/`A1:C6`/`A1:G18`/`A1:G6`+`A1:D8`/`A1:B8` 与 slide 8 `kind=bar` 原生图表）：`delivery.status=complete`、`issueCount=0`、`issues=[]`；`validation=deterministic-layout-and-table-text; visual-review-not-performed`。`auditSummary`：`status=needs_review`，15 页中 9 页有 9 条**可读性建议**（8 页为高密度表格小字号、slide 8 为原生图表小标签、slide 9 为个别 14 pt 标签；无溢出、遮挡、越界、重叠或低对比度硬告警）。备份页表格采用 9–10 pt 以容纳全量数据，属有意取舍，已在诚实缺口说明。
- `save_document`（`expectedRevision=35`，同一 requirements）：`saved=true`、`revision=36`、`dirty=false`、`validation=saved-file-reopened; visual-review-not-performed`、`delivery.status=complete`、`issueCount=0`。已复核保存后磁盘 PPTX ZIP 计数：15 slides / 10 media / 15 notes / 1 chart。

**校验器命令与输出**：
- 实际执行：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/JevRSI"`
- 结果摘要：`Summary: 0 failure(s), 1 warning(s)`（仅保留预期的 `WARN [VISUAL]`）。关键 OK 项：`JevRSI-en.md` 无 CJK；`JevRSI-zh.md` / `JevRSI-en.md` / `REVIEW.md` 链接、表格与显式推导算术通过；`REVIEW.md` 论证图 10 条可追溯 claim；论文路由通过（`新机制/新模块`）；6 张源图尺寸合规（2110×1075、1045×600、1136×462、1124×438、1045×635、2120×1735）；6 张源图 + 4 组双语 SVG；双语十进制多重集一致；`JevRSI-sharing.pptx` 存在、10 个嵌入媒体、15 页、15 个 notes 页、15 份教学引导 notes。

**视觉披露**：
- full-slide visual preview not performed（PPTX 整页视觉预览未执行）。本环境没有安全的整页幻灯片渲染器，因此只对嵌入的图片/渲染后的 SVG 做了逐张目检，未对 PPTX 逐页整页渲染；`check_deck` 结构校验与校验器 `[VISUAL]` 警告如实保留，不伪造逐页视觉确认。
<!-- baseline: slides=15 media=10 eqs=0 notes=15 -->

## 伪文本公式改原生 OMML（2026-12-18）

- **触发**：用户要求把本 deck 文本层里的伪文本数学（`c_t`、`η=0.50`、`f≥L=3`、`c_k` 这类靠下划线/Unicode 拼出来的记号）改成 PowerPoint 原生公式对象（OMML），只在 OOXML 层动手。本轮开始前 `deck-guard` 报 `native equations: 0`、`pseudo-formula runs: 6`、`empty OMML argument groups 0`，判定 `CLEAR`，因此可以安全注入；注入完成后该文件永久转为 OOXML 工作流——**任何 office MCP 写入 + `save_document` 都会静默删掉这 5 个公式**（该阅读器只解析 `mc:Fallback`），`deck-guard` 现在报 `HARD BLOCK`。本轮全程未调用任何 MCP 写入/保存工具（连只读的 `check_deck` 也没再跑），未启动、接管、退出或杀死 PowerPoint / WPS，未保存或关闭任何无关文档。
- **文件号 ≠ 放映页号（重要）**：`--scan` 打印的是 `ppt/slides/slideN.xml` 的 N。本包 slide 部件编号有缺口（1,5,6,7,8,9,10,11,12,13,14,15,16,17,18），`presentation.xml` 的 `p:sldIdLst` 按同一顺序放映，故映射为：

| 部件 | slide1 | slide5 | slide6 | slide7 | slide8 | slide9 | slide10 | slide11 | slide12 | slide13 | slide14 | slide15 | slide16 | slide17 | slide18 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 放映页 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |

  所以 `--scan` 报的 `p7=3 p8=2 p13=1` 实际是放映第 **4 / 5 / 10** 页；本轮真正被改写的 `slide8 / slide9 / slide13` 是放映第 **5 / 6 / 10** 页。
- **映射与产物**：`JevRSI/math-map.mjs`（与 `Jev`、`LightDecision-1`、`StartLux-Decision` 同结构：`jobs[].part/para/spans[].find|nodes`，全部走 `scripts/omml.mjs` 的 `M` 构造器，未手写任何 OMML 字符串）。共 **3 页 5 个原生公式**：

| 部件（页） | 卡片原文 | 原生公式 | MD 依据（zh / en 行号一致） |
|---|---|---|---|
| slide8（第 5 页） | `η=0.50` | η = 0.50（正体希腊 + 数字） | L.116 `$\eta=0.50$`（L.89 亦为明文 `η=0.50`） |
| slide8（第 5 页） | `c_t<η` | sSub(𝑐,𝑡) < η | L.89 / L.112 `$c_t<\eta$`（Eq. 7 触发条件） |
| slide8（第 5 页） | `f≥L=3` | 𝑓 ≥ 𝐿 = 3 | L.90 `$f_t(m)\ge L=3$`——**deck 卡片省略了 `f_t(m)` 自变量，本映射照 deck 走，不补全**（补了会让 Choice 比 Fallback 多出字符，逐字审计即失效） |
| slide9（第 6 页） | `c_k` | sSub(𝑐,𝑘) | L.123 / L.199（Eq. 3 的开发成本项 `$c_k$`） |
| slide13（第 10 页） | `c_k` | sSub(𝑐,𝑘) | L.253 评测成本行“不含 System-2 开发成本 `$c_k$`” |

  忠实度：5 式全部只写 deck 文本层已有的记号，未新增、未“修正”任何一条；MD 里存在但 deck 从未写出的式子（`s_t(m)=Rel(q_t,tag(m))`、`B_{t+1}=B_t∪{e_t}`、`M_t^{proc}=TopK…`、`x_t=F_{M_t}(q_t,c_t^{past},…)`、`R_{task}(M_B)=1/N Σ…−Σc_k`、`a_t=argmax…`、`u_t(m)=n_t^+(m)/n_t(m)`、`m=(κ_m,μ_m,b_m)`）**一律不注入**。体例：本轮无分式、无求和/积分、无根式、无附加符、无 `m:d` 定界符，因此 `m:type="lin"`、`m:limLoc="subSup"`、`M.acc`、`M.del` 均无用武之地；`<` `≥` `=` 与 η、数字保持原码位，只有拉丁字母 c/t/f/L/k 经 `M.t` 变数学斜体；每个 `m:r` 继承宿主 `sz="1500"` 并从宿主 `<a:solidFill>` 复制 `0F172A`，避免公式与同一卡片正文不同色。
- **刻意保留为文本（逐条判过，含理由）**：
  - **未做（表格内）**——注入器只包 `<p:sp>`，`<a:tbl>` 单元格无法注入，手改 XML 有丢整表风险：slide7（第 4 页）符号地图 3 条 `低置信缓冲：c_t<η 才追加证据`、`上下文 x_t=F(q_t, past, now, future)`、`递归改进：(M_new, M_rev)=π(M,B)`；slide13（第 10 页）`不能推及其他任务；不含 System-2 开发成本 c_k`；slide10（第 7 页）`t=8 已携带，t=27 成功`、`t=1 选 desklamp…`、`A=3/B=3/C=0 → 预测 1/2/1`、`carried=true`；slide17（第 14 页）超参表 `η（低置信缓冲阈值）0.50`、`连续失败封禁 L 3 回合`；slide18（第 15 页）速查表 `η=0.50、…、K=3、L=3、温度 0`。这些页会继续显示伪下标，与第 5/6/10 页的原生公式并存。
  - 引用与编号：`Eq. 7`、`Eq. 3`、`Eqs. 15–17`、`Eqs. 7–9、15–19`、`Eqs. 18–20`、`Eqs. 11–12`、`Eq. 10`、`Eqs. 13–14`、`Fig. 2–6`、`Table 2`、`App. C.1–C.5`、`arXiv:2611.22432`、页脚 `… · 5 / 15`。
  - 百分比 / 金额 / 时长 / 计数 / 维度模板：`≈ 93%`、`93%`、`100.0%`、`1.33%`、`4.00%`、`22.00%`、`82.00%`、`68.66%`、`0.7 个百分点`、`$0.36 vs $5.38`、`0.08–0.58 s`、`2.14–15.58 s`、`43 / 54`、`7 / 54`、`9 条 JevRSI × 6 设置`、`5 个变体 × 6 设置`、`≤6,000 字符 / 50 ms`、`≥50% 可检查 & ≥60% 准确`、`log10 轴`、`200 / 150 / 150`。
  - 纯算术 toy 轨迹（无脚本符号，讲者念的是数字不是式子）：`0.82 / 0.41 / 0.47 / 0.66 → 只缓冲步 2、3`、`64→58`、`70.7→64`、`84.3→68.6（−15.7）`、`64.0→37.3（−26.7）`、`22→3、126→75、6→0`、`−15.7 / −17.9`。
  - 行文里的裸单字母 / 裸希腊字母（转了就是改正文，不是改排版）：slide8 `才追加到缓冲 B`、检查题 `若把 η 调到 0.80 会怎样？`；slide14 投票项 `A 关闭异步 / B 多组模型 + 多种子 / C 成本总账 / D η、K、L 扫描`。
  - 名称、标识与代码式串：`Top-K`、toy 过程号 `P4`/`P5`/`P1–P3`、`IF-THEN`、`System-1`/`System-2`、`TypeSafe Jev API`、`async-off`、`Jev-1.14`、`JevHarness`/`JevAgentHarness`、`StartLux-27B`、`merged1.png` 一类资产名。
- **验证（命令与真实输出尾部，逐条摘录）**：
  - 筛子 `math-inject.mjs --deck JevRSI-sharing.pptx --scan --all` → `per slide: p7=3 p8=2 p13=1` / `candidate runs: 6`。这 6 条里 **4 条在 `<a:tbl>` 内不可注入**（slide7×3、slide13 表格×1），只有 2 条可转；另有 2 条真公式（slide9、slide13 正文形状里的 `c_k`）**完全没被 `--scan` 列出**——前者被 `eqcite` 闸门（同段含 `Eq. 3`）连带拒掉，后者是 66 字符长 run 只剩 1 个 medium 信号被长度闸门挡掉。因此本轮按规范另跑了一遍“无闸门”清点：把全部 `<a:t>` 连同 `sz`/`b`/是否在 `<a:tbl>` 内一起导出，再逐条对 MD 的公式清单判定，未采用批量注入。
  - 干跑 `math-inject.mjs --deck … --map JevRSI/math-map.mjs`（只打日志、不写盘）：
    `OK slide8 eqs=1 "过掉相关性"` / `OK slide8 eqs=2 "η=0.50"` / `OK slide9 eqs=1 "开发成本"` / `OK slide13 eqs=1 "TypeSafe Jev API 统一计价"` / `xml well-formed: all 75 parts` / `equations per slide: slide8=3 slide9=1 slide13=1` / `(dry run: no --out given, nothing written)`——无 `!!`，无 `MISSING`，无歧义定位。
  - 测试副本 `--out "$TEMP/jevrsi-test.pptx"` → `wrote C:/Users/chenma16/AppData/Local/Temp/jevrsi-test.pptx (2065276 bytes, read-back verified, 5 equations)`；对副本 `--verify` → `equations per slide: slide8=3 slide9=1 slide13=1` + `no prose drift between Choice and Fallback`。
  - 原位安装 `--install --backup "…/JevRSI-sharing_bak_1.pptx"`（`_bak_1` 此前不存在，故直接用 `_1`，未占用后续编号）→ `installed over 2026/sharing/Decision Models and Jev Ecosystem/JevRSI/JevRSI-sharing.pptx; backup at 2026/sharing/Decision Models and Jev Ecosystem/JevRSI/JevRSI-sharing_bak_1.pptx; equations now on disk: 5`。
  - 安装后 `--verify` → `equations per slide: slide8=3 slide9=1 slide13=1` + `no prose drift between Choice and Fallback`（Choice 与 Fallback 的 `a:t`/`m:t`/`m:chr` 展平后逐字符相等，证明无吞字/重字）。
  - `pptx-zip.mjs verify JevRSI-sharing.pptx` → `verified 104 entries, 15 slides, 10 media`。
  - `deck-guard.mjs --deck JevRSI-sharing.pptx` → `native equations: 5 (8:3 9:1 13:1); mc:AlternateContent groups 4, fallback-blank 0, empty OMML argument groups 0`、`pseudo-formula runs: 4`（注入前 6，残留 4 条全部是上面列出的表格单元格）、`baseline: slides=15 media=10 eqs=5 notes=15`，判定 `HARD BLOCK`（预期结果，正是它阻止后续 MCP 保存）。**`empty OMML argument groups = 0`**：本轮没有省略槽位（无 `M.nary`/`M.sSup` 空槽），规范要求的 `null` 传法未被触发但仍按规范写。
  - 逐部件比对（备份 vs 交付包，`readPackage` 后逐条 `Buffer.equals`）：`order identical: true`、`missing parts: none`、`changed parts: ppt/slides/slide8.xml ppt/slides/slide9.xml ppt/slides/slide13.xml`，其余 **101 个条目（含全部 notesSlide、chart、media、rels、docProps）与备份逐字节相同**；三个被改部件 8425→14026、13635→15960、14123→16755 字节（增量即 `mc:Choice`+`mc:Fallback` 双份）。包体积 2,240,192 → 2,065,276 B 是 `pptx-zip.mjs` 重新压缩所致，与内容增减无关。
  - `math-proof.mjs --deck JevRSI-sharing.pptx --out .tmp-eqproof/jevrsi` → `JevRSI-sharing: 5 native equation(s) across 3 slide(s) -> 1 sheet(s)`、`OMML constructs present (counted once per equation): oMath=5 r=5 t=5 rPr=3 sty=3 sSub=3 sSubPr=3 ctrlPr=3 e=3 sub=3`、`empty-flatten equations: none`、`rendered: .tmp-eqproof\jevrsi\math-proof-1.png`。
  - `validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/JevRSI"` → 见本节末尾“最终校验”一条。
- **proof sheet 证明了什么、不能证明什么**：已用 Read 工具逐张看过唯一一张 `math-proof-1.png`（5 式同页）。可见 `η = 0.50` 为正体 η 配等号与数字、`c_t < η` 的 𝑐 为数学斜体且 𝑡 落在右下标位、`f ≥ L = 3` 的 𝑓/𝐿 为斜体而 `≥` `=` 为正体运算符、两处 `c_k` 均为斜体 𝑐 带下标 𝑘；每格“prose”一行显示句子其余部分（`；若 才追加到缓冲 B。toy 四步 …`、`… 的开发成本 未逐项报告。`）仍在公式左右，说明公式是 `<a:r>` 的兄弟节点、没有吞掉相邻正文；`empty-flatten equations: none` 说明没有哪条 OMML 展平后为空。它**不能**证明：整页版式（proof sheet 是浏览器里 OMML→MathML 重排，不是 PowerPoint 排版）、行内基线是否把 15 pt 卡片行盒顶高、以及 Cambria Math 在真机上是否装了数学字母字形。本轮没有分式/求和/根式/附加符，因此不存在“堆叠分式顶高行盒”或“帽号掉落”这两类已知风险，但仍属结构性论证而非像素证据。
- **请在 PowerPoint 里眼看这几页**：第 **5** 页（两张 15 pt 卡片共 3 式，最密集，`η=0.50；若 c_t<η 才追加到缓冲 B。` 一行里有两个公式）、第 **6** 页（长句中段插入 `c_k`，看换行处上下标是否被截）、第 **10** 页（`口径：…` 段末的 `c_k`，同页表格里的 `c_k` 仍是伪文本，两体例并排最容易看出差异）；另外第 **4** 页符号地图整张表仍是 `c_t`/`x_t`/`M_new` 伪下标（表格不可注入），若要在讲台上统一体例，需要人工把那三格改成文本框或缩小表格。
- **最终校验**：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/JevRSI"` → `Summary: 0 failure(s), 4 warning(s)`。关键 OK：`EQ: JevRSI-sharing.pptx has 5 native equation(s) on slide(s) 8=3 9=1 13=1`、`BASELINE: JevRSI-sharing.pptx matches the recorded baseline (slides=15 media=10 eqs=5 notes=15)`、`PPTX present`、`10 embedded media file(s)`、`15 slides, 15 notes pages, 15 teaching-guided notes`、双语与 MD 链接/表格/算术检查全 OK。剩余 4 条警告逐条披露：① `WARN [EQ] 4 pseudo-formula run(s) remain on slide(s) 7=3 13=1` —— 全部在未做（表格内）清单里，非遗漏；② `WARN [EQ] 5 equation(s) are mc:Choice-only` —— 原生公式的固有代价，也是本轮禁止 MCP 写入的原因（`deck-guard` 同报 `HARD BLOCK`）；③ `WARN [DENSITY] slide16=1642 正文超 1400 + 12 条 <12pt 长 run` —— **注入前就存在**：本轮未新增任何正文，且逐部件比对显示 slide16.xml 与备份字节相同；实测 `<12pt 长 run` 分布在 slide10=3、slide16=1、slide17=1、slide18=7，备份与交付包完全一致（12 → 12），全部是追问备份页/附录页的表格单元，属上一轮已披露的有意取舍；④ `WARN [VISUAL] full-slide visual preview is not evidenced` —— 本机无 headless PPTX 渲染器，整页预览确实没做。
- **工具口径与坑（只记录，不改共享脚本）**：① `references/pptx-native-math.md` §2 说 `para` 定位“会先做 ASCII 折叠”，但 `math-inject.mjs` 实际是 `p.text.includes(job.para)` 原样子串匹配，不做折叠——本轮定位串一律写成 deck 原文的连续子串（如 `η=0.50`、`TypeSafe Jev API 统一计价`）以规避；② `--scan` 的 `eqcite`/长度闸门会漏真公式、也会把表格单元格算进候选（见上一条），计数不能当清单用；③ `--scan` 打印的是部件号不是放映页号，页码映射见本文开头；④ 本轮未使用 `M.del`，故 `m:dPr` 排在 `m:e` 之前的吞字陷阱未触发；⑤ `pptx-zip.mjs verify` 与 `deck-guard`/`validate-sharing` 在本包上媒体计数一致（都是 10），无需像 `Jev` 那样在 baseline 里另取真实文件数。
- **产物与回滚**：交付 `JevRSI-sharing.pptx` 2,065,276 B（15 页 / 5 原生公式 / 4 个 `mc:AlternateContent` 组）；注入前原件为 `JevRSI-sharing_bak_1.pptx` 2,240,192 B（`native equations: 0`、`pseudo-formula runs: 6`、mtime 2026-12-15T07:24:23.951Z）。回滚 = 用该备份覆盖交付文件；重建 = 从备份跑 `math-inject.mjs --map JevRSI/math-map.mjs --install --backup <新备份>`。proof 工作表在 `.tmp-eqproof/jevrsi/`（`math-proof-1.html` + `math-proof-1.png`）。

<!-- baseline: slides=15 media=10 eqs=5 notes=15 -->
