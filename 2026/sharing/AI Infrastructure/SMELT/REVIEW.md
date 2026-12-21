# SMELT 论文分享备课审阅记录（REVIEW）

- 主题：SMELT: Scaling Laws for Compute-Matched MoE Looped Transformers（arXiv:2609.01343v3，36 页，含附录/补充材料）
- 运行环境：`2026/sharing/AI Infrastructure/SMELT/`
- 唯一事实来源：`papers/arxiv-2609.01343.pdf`；公众号旧文 `2026/articles/7MYE-XEYGov-5izTgVNyRA.md` 只作为选题线索，未用作文本事实来源。
- 外部检索：本轮未联网检索，无 `[外部补充]` 证据；所有数字与判断均回查原文 PDF。
- 产物：`SMELT-zh.md`、`SMELT-en.md`、`SMELT-sharing.pptx`（15 页，1280×720）、`assets/` 下 11 张原图裁切与 5 组中英双语 SVG。

## 原文全量清点

抽取方法：`pdftotext -layout -enc UTF-8` 全量落地到 `.tmp-smelt/smelt.txt`（2087 行，154121 字节），并用 110 dpi/300 dpi 渲染页逐页核对图表与版面；36 页（正文 p.1–23、参考文献与附录 p.24–36）全部纳入清点。下表覆盖原文全部编号图、表、公式及非编号关键协议项。

| 编号/类型 | 位置 | 内容与作用（原文事实） | 处理与落点 |
| --- | --- | --- | --- |
| Fig. 1 | p.2 | (a) SMELT 配方：中间 50% 循环 2 次、收窄 H、加专家、残差 ×1/2、调头维度/GQA；(b) 计算最优前沿，C=10^21、S≈97% 处 CE Gain 14.7%；(c) 1.6B（54B 总参）下游雷达图，六轴领先 | 裁切 `assets/src-fig1-overview.png`；重绘 `fig1-overview-{zh,en}.svg`；ZH/EN 正文 + slide 4 |
| Table 1 | p.4 | 与 Huginn、Ouro、Saunshi、Schwethelm、Prairie、Lee/LoopMoE/Gao 等循环 Transformer 工作的对比：是否匹配预算、是否拟合缩放律、关键结论 | ZH/EN 前因后果；slide 2；原文不作逐项复述 |
| Eq. 1 | p.5 | $N_{act}=(F/F_0)N_0$，$S=1-N_{act}/N$：FLOPs 等价稀疏度定义 | 费曼小例子核对（200M 密度 0.946；SMELT 的 0.9635 口径差异）；slide 3/6 |
| Table 2 | p.6 | 预算匹配手段与典型误差：FLOPs <4%、参数 <1%、KV <4%（12 个稀疏格最大 3.9%/1.0%/3.6%） | ZH/EN 方法与 `fig3-compute-matching`；slide 3/6 |
| Table 3 | p.7 | 200M、L=12 的循环跨度扫描（S≈85%/95% 两列，跨度 0–12 共 7 档）：验证损失、DCLM Completion、DCLM Core | ZH/EN 附表复刻 + slide 5 要点 |
| Table 4 | p.7 | 200M S≈85% 的等有效深度扫描（Baseline 9/12/15/18 与 Looped 8/12、10/15、12/18、14/21） | ZH/EN 方法边界 + slide 5 引用；证明 2× 不是单纯“层数变多” |
| Table 5 | p.8 | 200M S≈85% 的循环次数扫描（1×–4×，有效深度 12/18/24/30）：2× 三项最优，3×/4× 不单调 | slide 5 原生图表数据来源；ZH/EN 消融表 |
| Table 6 | p.10 | 拟合系数：Baseline E=1.4439、A=1.366e3、K=1.975e6、a=0.3703、b=0.1530、c=0.6594、RMSE=0.00554；SMELT E=1.4493、A=1.963e3、K=5.264e6、a=0.3892、b=0.1460、c=0.7011、RMSE=0.00952 | `fig4-scaling-frontier`；slide 8 原生表；ZH/EN 缩放律 |
| Table 7 | p.11 | 前沿 CE Gain 与 cell-bootstrap 95% 区间：C=10^20 为 10.0% [1,22]、7.8% [3,15]、6.8% [4,14]；C=10^21 为 18.0% [8,28]、15.8% [10,25]、14.7% [8,25]；C=10^22† 外推 23.5% [8,42]、20.9% [0,48]、19.6% [0,51] | `fig2-evidence`；slide 9 图表；ZH/EN 核心证据 |
| Table 8 | p.12 | 1e21 处 TPP：Baseline 56/78/91，SMELT 56/75/86（S=85/95/97%）；点估计差 ≤6%，区间重叠 | ZH/EN 缩放律；slide 8 口头补充 |
| Table 9 | p.30 | Baseline 16 格配置：四尺度（100M/200M/600M/1.6B）× S=0/≈85/≈95/≈97%，H、L、专家数、active/total 参数与 S | ZH/EN 附录配置表；slide 3/6 玩具数值来源 |
| Table 10 | p.31 | SMELT 16 格配置：循环层位置、H、专家数、active/total 参数、实测 F 比值与 KV 比值 | 预算匹配数字来源；slide 6 + `fig3-compute-matching` |
| Table 11 | p.36 | 评测任务清单：Reading 3、World Knowledge 4、Commonsense 4、Language 6、Symbolic 5（共 22 项 DCLM Core），另报 MMLU 5-shot | ZH/EN 评测说明；未逐项贴表 |
| Eq. 2 | p.9 | $L(F,S,D)=E+A(1-S)^b/F^a+K/D^c$ | 缩放律推导；ZH/EN + slide 8 |
| Eq. 3 | p.10 | 最优分配 $F^*=[aA(1-S)^bC^c/(cK)]^{1/(a+c)}$，$D^*=C/F^*$ | ZH/EN 缩放律与 TPP 讨论 |
| Eq. 4 | p.10 | 前沿 $L^*(C,S)=E+f(A,K,a,b,c,S)C^{-\gamma}$，$\gamma=ac/(a+c)$ | `fig4-scaling-frontier`；slide 8 |
| Eq. 5 | p.10 | $\mathrm{CE\ Gain}=1-C_{tgt}/C_{ref}$ | `fig2-evidence`；slide 9；反算 toy |
| Eq. 6 | p.13 | 四参数单调 sigmoid 校准曲线（Baseline 96 个端点） | ZH/EN 下游残差；slide 10 |
| Eq. 7 | p.13 | 残差 $\delta_i=s(y_i-\hat y(\ell_i))$ | ZH/EN 下游残差；slide 10 |
| Eq. 8–9 | p.17 | 循环块残差缩放：$\Delta x^{attn}=(1/r)Attn(LN(x))$，$\Delta x^{moe}=(1/r)MoE(LN(x+\Delta x^{attn}))$ | `fig1-overview` 标注；slide 4 |
| Eq. 10 | p.20 | 注意力 $Q,K,V,P=\mathrm{softmax}(QK^T/\sqrt{d_k}),PV$，$O=PVW_O$ | 机制探针 Q/K vs V 分化的记法；slide 12 |
| Eq. 11 | p.35 | 中心化准确率 $c_t=(a_t-\rho_t)/(1-\rho_t)$ | ZH/EN 指标说明；未单独做图 |
| Fig. 2 | p.9 | 600M 与 1.6B、S≈97% 训练稳定性：稳定段 + 6 条 cosine 衰减分支 | 全量清点；未裁切（与主论证重复，文本说明训练协议） |
| Fig. 3 | p.9 | 验证损失 vs 累计训练 FLOPs，四稀疏度面板（S=0/85/95/97%），圆点 Baseline、方块 SMELT | 裁切 `assets/src-fig3-loss-vs-flops.png`；slide 7；ZH/EN |
| Fig. 4 | p.11 | 可约损失 $L-E$ vs 算力，S=85/95/97% 三面板，SMELT 曲线在各尺度更陡 | 裁切 `assets/src-fig4-reducible-loss.png`；slide 14 备份；ZH/EN |
| Fig. 5 | p.12 | DCLM Completion vs FLOPs，96 对中 SMELT 全胜 | ZH/EN 下游证据（未裁切，结论由 Fig. 9/文本支撑） |
| Fig. 6 | p.13 | DCLM Core vs FLOPs，96 对中 83 胜 | ZH/EN 下游证据（未裁切） |
| Fig. 7 | p.13 | MMLU vs FLOPs，25% 随机线；30 个合格端点中 29 胜 | ZH/EN 下游证据（未裁切） |
| Fig. 8 | p.14 | 三基准成绩 vs 验证损失校准曲线，Baseline R²=0.997/0.974/0.911 | ZH/EN 下游方法；slide 10 文字引用 |
| Fig. 9 | p.14 | (a) 按尺度残差；(b) 按领域残差：Completion 全为正且随尺度增大 | 裁切 `assets/src-fig9-downstream-residual.png`；slide 10；ZH/EN |
| Fig. 10 | p.15 | C=10^21、S≈95% 的 CE Gain：按领域（Code 20.4% 最高）与按基线损失四分位（Q1 18.0% 到 Q4 15.9% 的 U 形） | 裁切 `assets/src-fig10-ce-gain-domain.png`；slide 11；ZH/EN |
| Fig. 11 | p.16 | (a) 长度桶归一化增益（长样本 1.52 vs 短样本区间更差）；(b) 16 个 few-shot 任务均值；(c) Dyck Languages 随 k 提升 | 裁切 `assets/src-fig11-length-icl.png`；slide 11；ZH/EN |
| Fig. 12 | p.17 | 两次访问共享专家数分布（四稀疏度面板）：S=0 几乎全部 8 个，S≈97% 仅 2–3 个；随机期望 $8^2/n$ | 裁切 `assets/src-fig12-expert-overlap.png`；slide 13 备份 + `fig5-second-pass` |
| Fig. 13 | p.18 | 重复块内残差流（S≈85%，4 尺度）：第二次访问写入绝对值更大 | ZH/EN 机制段文字（未裁切） |
| Fig. 14 | p.19 | 16 格跨访问诊断 8 面板：token/注意力/专家重叠、残差余弦、四个范数比 | 裁切 `assets/src-fig14-cross-visit-diagnostics.png`；slide 13 备份 + `fig5-second-pass` |
| Fig. 15 | p.19 | 残差更新余弦矩阵（1.6B S≈85）：跨访问同层 0.42–0.65、均值 0.56，非匹配均值 0.16 | `fig5-second-pass`；ZH/EN 机制段 |
| Fig. 16 | p.20 | 跨访问注意力各阶段余弦（16 格）：X/Q/K 高（约 0.84–0.93），V/PV/O 递减 | `fig5-second-pass`；slide 12；ZH/EN |
| Fig. 17 | p.21 | 注意力 top-8 被关注 token 重叠 56–66% vs 不同头对照 28–34%；top-1 更窄 | ZH/EN 机制段文字；slide 14 口头 |
| Fig. 18 | p.22 | Dyck 1.6B S≈85 第 14 层第 14 头部 k=4 的 Visit1/Visit2/差：BOS 0.60→0.02，示例答案 0.24→0.85 | 裁切 `assets/src-fig18-dyck-attention.png`；slide 12；`fig5-second-pass` |
| Fig. 19 | p.23 | 1M token 样本：Visit1 段起始汇集中、Visit2 下降；Baseline 汇随深度增长，SMELT visit2 低于 visit1 | 裁切 `assets/src-fig19-sink.png`；slide 14 备份 + `fig5-second-pass` |
| Fig. 20 | p.32 | 附录 B：100M 全部 16 格训练曲线 | 全量清点（附录补充，未裁切） |
| Fig. 21 | p.32 | 附录 B：200M 全部 16 格训练曲线 | 全量清点（未裁切） |
| Fig. 22 | p.33 | 附录 B：600M 全部 16 格训练曲线 | 全量清点（未裁切） |
| Fig. 23 | p.33 | 附录 B：1.6B 全部 16 格训练曲线 | 全量清点（未裁切） |
| Fig. 24 | p.34 | 附录 C：逐任务 ICL 准确率曲线（16 个任务中 14 个在最优 shot 下 p<0.05） | 全量清点；slide 11 文字引用 14/16 |
| Fig. 25 | p.35 | 附录 D：四尺度 sink profile（100M 到 1.6B） | 裁切 `assets/src-fig25-sink-profiles.png`；slide 14 备份；ZH/EN |
| 训练与分支协议 | p.9、附录 | WSD AdamW；stable 196,075 步、batch 256 序列（约 1M token/步）、六条 cosine 衰减分支（10k/20k/50k/100k/150k/196,075 步，各 10B token）；stable≈205B token，最长≈215B，无重复数据；配对模型共享同一 token 序列 | ZH/EN 协议段；slide 7 |
| 评测协议 | p.12–16、附录 | 39 个验证源、5 大类；4096-token 打包上下文与段级注意力掩码；DCLM Core 22 项中心化准确率（Eq. 11）、10 种子或确定性指标；DCLM Completion 9 项自由文本答案 token 加权 CE；MMLU 5-shot 单列；few-shot 扫描单独协议（k∈{0,1,2,4,8}，5 任务加 16/32） | ZH/EN 评测段；slide 10/11 |
| 机制探针样本 | p.17–23 | 留出的 1M-token 验证样本，用于 Sec. 6 全部探针；论文明确只作描述，不给因果解释 | ZH/EN 机制段 + slide 12/13/14 |
| 局限与复现声明 | p.23–29 正文/附录 | 架构与训练栈为专有 Transformer 家族，不能公开模型/代码/许可证；每个配置只训练 1 次；预算匹配为算术 FLOPs/参数/KV，不是墙钟时间；循环设计消融只在 200M（≤3.9B 非嵌入参数）做；S=0 不进入缩放律拟合 | ZH/EN 局限与风险；REVIEW 诚实边界；slide 15 |

## 论证图

下表把每条主张压到“证据等级—证据锚点—不能证明的边界—文本落点—幻灯片落点”，不把讲者推断冒充原文结论。

| Claim ID | 主张 | 证据等级 | 证据锚点 | 不能证明 / 结论边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | 固定层数/固定参数的循环对比会把“架构收益”与额外 FLOPs、参数、KV 缓存混在一起；SMELT 用收窄 H、增加专家、调头维度/GQA 把三条预算同时匹配到典型误差 <4% FLOPs、<1% 参数、<4% KV | 直接证据（配置与算术） | Sec. 3.1–3.2、Table 2、Tables 9–10、Eq. 1（p.5–6, p.30–31） | 只能证明“匹配设计成立”，不能证明任何性能收益；匹配的是算术量，不含墙钟时间、通信或稀疏路由开销 | 问题现场 F1；方法与 `fig3-compute-matching` | slide 3、slide 6；备份 slide 13 的预算表 |
| C2 | 在三条预算匹配下，200M 规模上把中间 50% 循环 2 次最优：跨度扫描偏好中间 50%，等有效深度与循环次数扫描都指向 2×（2× 三项指标 1.9257 / 27.57 / 2.2635 均优于 1× 的 1.9445 / 24.92 / 2.2887 与 3×/4×） | 直接证据 | Tables 3–5、Sec. 3.3–3.5（p.7–8） | 消融只做到 200M、≤3.9B 非嵌入参数；DCLM 不用于选型；每个配置只训练 1 次；± 为评测种子标准误，不含训练方差；不能外推最优跨度/次数到更大尺度 | 故事主线“为什么是 2×”；附表 Tables 3–5 | slide 5 |
| C3 | Baseline 与 SMELT 分别拟合缩放面后，SMELT 计算最优前沿下降更快：$\gamma=ac/(a+c)$ 约 0.237→0.250（约 +5.5%），在 C=10^20/10^21 上前沿 CE Gain 为 6.8–10.0% 与 14.7–18.0%，1e21、S≈97% 时 14.7% [8,25] | 直接证据（拟合 + cell bootstrap） | Eq. 2–5、Table 6–7、Fig. 4（p.9–11）；Sec. 4 | 系数来自 72+72 个端点、窗口 1.3e19–2.2e21 FLOPs、S=0 被排除；1e22† 属外推，区间很宽（S97 [0,51]）；E 相差 0.005 nats 小于 RMSE；单次训练；TPP 点估计差 ≤6% 且区间重叠，不能说“样本效率显著更高” | 核心洞察“更快前沿”；`fig4-scaling-frontier`；`fig2-evidence`；机制段 | slide 8、slide 9；附录 slide 15 |
| C4 | 下游收益不是验证损失能解释的全部：DCLM Completion 96/96 胜、DCLM Core 83/96 胜、MMLU 29/30 胜；用 Baseline 校准曲线（R²=0.997/0.974/0.911）扣掉验证损失预测后，残差在三基准上均为正并随尺度增大 | 直接证据（校准残差） | Eq. 6–7、Figs. 5–9、Sec. 4.3（p.12–14） | 残差是“预测差”而非因果机制；校准曲线只用 Baseline 96 个端点；MMLU 有 30 个合格端点、5-shot 单列；DCLM 为中心化准确率；不能把残差直接归因于循环机制 | 总账“下游放大”；附表残差 | slide 10 |
| C5 | 收益集中在结构化数据、长样本与上下文学习：C=10^21、S≈95% 时 Code 20.4% 最高；长样本桶归一化增益 1.52× 短桶；16 个 few-shot 任务平均差距从 k=0 的 0.9 pp 扩大到 k=1 的 1.9 pp 并保持到 k=8；Dyck k=32 为 29.8% vs 26.4% | 直接证据 | Fig. 10、Fig. 11、Fig. 24、Sec. 4.4–4.5（p.15–16、p.34） | 子集拟合沿用总拟合的 a,b,c，只拟合截距；Q4 回升 15.9% 未解释；few-shot 扫描是单独评测协议，数字不能与 DCLM Core 直接对齐；14/16 任务显著（p<0.05）不等于 16/16 | 收益形状段；附表分类增益 | slide 11 |
| C6 | 机制探针显示第二次执行不是简单重复：S≈97% 时两次访问只共享 2–3 个专家（随机期望 0.19）；16 格中 visit2 的更新范数全部大于 visit1（1.66–3.25×）；同层跨访问残差更新余弦均值 0.56 vs 非匹配 0.16；Q/K 跨访问余弦 0.89–0.93、V 为 0.65–0.74、O 为 0.49–0.64；Dyck 中 BOS 注意力 0.60→0.02、示例答案 0.24→0.85（总量 0.84→0.87） | 直接证据（描述性） | Sec. 6、Figs. 12–19、Eq. 8–10（p.17–23） | 论文明确说这是描述性分析，没有因果归因；探针只在 1M-token 留出样本上做；不能证明“复用/放大/sink 重分配”导致了性能提升，也不能说明其他循环设计也会如此 | 机制段“第二次执行”；`fig5-second-pass`；备份 sliders | slide 12；备份 slide 13、slide 14 |
| C7 | 结论有明确适用边界：循环最优设计只在 200M 验证；只考察“完全共享的连续中间块循环两次”这一种最简单形式；预算匹配未覆盖墙钟速度、通信与路由开销；单次训练且 S=0 不进拟合；架构与训练栈专有，无公开代码/许可证 | 直接证据（限制声明）+ 讲者推断 | Sec. 7、p.1/p.23–29、Tables 3–5 范围、Table 6 注 | 不能据此断言更大尺度上 2× 或 50% 跨度仍最优；也不能断言硬件实测吞吐也按 FLOPs 比例获益；更不能声称结果可被独立复现（当前无公开实现） | 局限性段；复现风险清单 | slide 15；slide 5/8 口头限定 |

## 论文类型路由

主导类型：实证/分析

次导类型：系统/效率

路由理由：论文的研究问题不是“提出一个全新循环模块”，而是“在把每 token FLOPs、非嵌入参数、KV 缓存三条预算锁定后，循环是否仍带来建筑学收益”。主证据是 4×4 匹配网格（四尺度 × 四稀疏度）、按架构分开的缩放面拟合、前沿 CE Gain 与 cell-bootstrap 区间、以及校准后的下游残差；200M 消融与预算匹配公式是保证比较公平的实验设计，不是独立模块贡献。因此以“实证/分析”为主路由，“系统/效率”为次导（预算匹配与成本口径是核心实验手段）。

证据入口：Sec. 3.1–3.2（Eq. 1–4、Table 2、Tables 9–10 的预算匹配）、Sec. 3.3–3.5（Tables 3–5 的 200M 循环设计）、Sec. 4（Table 6–8、Figs. 3–9 的缩放律与前沿 CE Gain、下游校准残差）、Sec. 5–6（Figs. 10–19 的收益结构与机制探针）。

## 费曼备课蓝图

受众设定：研一学弟/基础较差，懂“Transformer 有注意力和 FFN、MoE 是多个专家选 top-k、缩放律是 loss 随算力幂律下降”，但没接触过“计算最优前沿”和“预算匹配”。

一句话讲法：别人做循环 Transformer 常被质疑“你只是多花了算力”；这篇先把 FLOPs、参数、KV 三条预算锁到几乎一样，再问“同样一笔预算，把中间一半层算两遍，值不值？”——答案是：在 200M 到 1.6B、稀疏度约 85–97% 的网格上，值，而且算力最优前沿下降更快。

可算小例子（toy，所有数字可在 30 秒内手算复核）：
1. 预算匹配 toy（200M、S≈95%）：基线 L=12、H=1280、192 专家，实测 F=1.33e9 FLOPs/token、P=3.87e9 非嵌入参数。把中间 6 层循环 2 次后有效深度 $L_{eff}=3+6\times2+3=18$。为把 FLOPs 拉回，宽度乘子取 $\sqrt{12/18}=0.8165$，$H=1280\times0.8165\approx1045$，对齐到 1056；再验算：$(18/12)\times(1056/1280)^2=1.5\times0.6806=1.021$，即预期只多 2.1% FLOPs，实测 1.029（1.37e9，+2.9%）；专家 192→288（×1.5）乘宽度平方 0.6806 也给出 1.5×0.6806=1.021，实测参数 3.89e9（+0.4%）；KV 实测比值 1.031（+3.1%）。结论：三条预算都落在 4%/1%/4% 的典型误差内，才有资格谈性能。
2. Eq. 1 的坑：200M 基线 $S=1-0.209/3.87=0.946$（标签 S≈95%）；但 SMELT 的 active params 只把共享循环块算 1 次而 FLOPs 算两次，$1-0.142/3.89=0.9635$，不等于标签 94.7%——所以 SMELT 的 S 必须用 FLOPs 口径，不能套 active params。
3. CE Gain 反算：$C_{tgt}=10^{21}$、CE Gain 14.7% 时，$C_{ref}=10^{21}/(1-0.147)=1.172\times10^{21}$，即基线需要多 17.2% 算力才能达到 SMELT 同损失。反过来，实算损失差只有约 0.01 nats，因为前沿在接近 $E$ 处很平——要讲清“算力差百分比”与“loss 差”不是一回事。
4. 专家复用随机线：top-8 从 n 个专家里随机选，两次期望重叠 $8^2/n$；S=0 时 n=8 得 8（论文观察到几乎全复用）；S≈97% 时 n≈336，随机期望约 0.19，但实测 2–3 个，约是随机的 10 倍以上。
5. sink 守恒核对：Dyck 中 BOS 注意力从 0.60 降到 0.02（少 0.58），示例答案从 0.24 升到 0.85（多 0.61），总注意力 0.84→0.87：几乎 1:1 搬迁，而不是总量消失。
6. γ 手算：$\gamma=ac/(a+c)$；用四舍五入后的 a=0.6594? 注意 a 与 c 别混：Baseline a=0.3703、c=0.6594，$\gamma=0.3703\times0.6594/(0.3703+0.6594)=0.237$；SMELT a=0.3892、c=0.7011，$\gamma=0.250$；比值 1.055（约 +5.5%）。用未舍入系数重算约 +5.58%，正文如实说明“四舍五入后约 5.5%”。

边界与反事实（必须主动讲）：① 拟合曲线是“模型拟合”，1e22 是外推，Table 7 明确给 †，S97 区间 [0,51] 下限为 0，不能当作已验证收益；② E 相差 0.005 nats 小于拟合 RMSE，不能说两条曲线在同一渐近线上有显著差异；③ 消融只在 200M，2× / 50% 不能直接当成大尺度最优；④ 所有预算匹配都是算术 FLOPs/参数/KV，不是墙钟速度，串行重执行和稀疏路由可能让硬件实测偏离；⑤ 每个配置只训练 1 次，± 只是评测种子标准误；⑥ 机制探针是描述性的，论文没有因果归因——反事实问题是“如果把第二次执行的专家强行做成不共享，性能会掉吗？”，原文没有做这个干预，所以不能回答；⑦ S=0 被排除在缩放律拟合之外（作者视作不同机制），因此“缩放律对比”只覆盖稀疏区间。

检查题 / teach-back（讲完必须能答）：
- Q1：为什么不能直接拿“12 层基线 vs 12 物理层+循环 24 次执行”比 loss？（答：执行 FLOPs、激活参数/KV 都变了，需先对齐三条预算，否则混淆了“多花算力”与“结构优势”。）
- Q2：200M 例子中为什么把 H 从 1280 缩到 1056 后 FLOPs 仍接近 1？（答：有效层数 ×1.5，宽度平方 ×0.6806，乘积 1.021，实测 1.029。）
- Q3：CE Gain 14.7% 是“省了 14.7% 算力”还是“同算力 loss 低 14.7%”？（答：是在同一条前沿上达到同一 loss，SMELT 所需算力是 Baseline 的约 85.3%，即 Baseline 要多花约 17.2% 算力；不是 loss 数值下降 14.7%。）
- Q4：1e22 的 19.6% 能写进结论吗？（答：外推，区间 [0,51]，必须标注 † 并说明超出 2.2e21 拟合窗口，不能当已验证。）
- Q5：第二次执行“共享专家少、写入幅度大、sink 搬走”说明了什么、不能说明什么？（答：说明它不是简单重复；不能说明这些现象就是性能提升的原因，原文明确无因果归因。）

## 分层 Deck 计划

核心收获（3 条，讲完要留下）：① 公平比较循环 Transformer 必须先锁定 FLOPs、非嵌入参数、KV 三条预算；② 在匹配预算下，SMELT 的中间 50% 循环 2× 在 200M 消融胜出，并把计算最优前沿变陡（$\gamma$ 约 0.237→0.250），前沿 CE Gain 在 1e21 达 14.7%（S≈97%）；③ 下游收益超过验证损失可解释部分，但 1e22 外推、单次训练、200M-only 消融和“描述性非因果”探针必须如实讲。

主线（15分钟，共 12 页：slide 1 到 slide 12）：
- slide 1（40 秒）封面：论文标题、核心数字 6.8–18.0% FLOPs 节省、主题定位。
- slide 2（70 秒）前因后果：循环 Transformer 的混淆问题与已有工作定位（Table 1），用条形对比视觉化“固定层数比较 vs 同预算比较”。
- slide 3（80 秒）三条预算与匹配手段：Eq. 1、Table 2、Table 9–10，配 `src-fig1-overview.png`。
- slide 4（70 秒）SMELT 配方总览：重绘图 `fig1-overview-en` 渲染图，讲清循环块、残差 ×1/2、H/专家/头调整。
- slide 5（90 秒）200M 循环设计消融：Tables 3–5，原生图表展示 1×–4× 的验证损失与 DCLM 指标，强调 2× 最优但仅 200M。
- slide 6（80 秒）预算匹配 toy：`fig3-compute-matching-en` 渲染图，手算 (18/12)×(1056/1280)^2 与 Eq. 1 口径坑。
- slide 7（70 秒）缩放网格与训练协议：4×4 网格、72+72 端点、WSD/六分支，配 `src-fig3-loss-vs-flops.png`。
- slide 8（90 秒）分离拟合与前沿：Eq. 2–4、Table 6 系数、γ=0.237 vs 0.250、CE Gain 反算，配 `fig4-scaling-frontier-en` 渲染图与原生表。
- slide 9（90 秒）CE Gain 证据与区间：Table 7、bootstrap 区间、外推 † 警告，配 `fig2-evidence-en` 渲染图与原生表。
- slide 10（80 秒）下游放大：胜率 96/96、83/96、29/30，校准 R² 与残差，配 `src-fig9-downstream-residual.png`。
- slide 11（70 秒）收益结构：领域、长度、few-shot/ICL，配 `src-fig10-ce-gain-domain.png` 与 `src-fig11-length-icl.png`。
- slide 12（70 秒）第二次执行在做什么：四组描述性探针与 Dyck 注意力，配 `fig5-second-pass-en` 渲染图与 `src-fig18-dyck-attention.png`。

追问备份（2 页：slide 13 与 slide 14）：
- slide 13（追问 Q&A）专家复用与残差几何的原始证据：`src-fig12-expert-overlap.png` 与 `src-fig14-cross-visit-diagnostics.png`，回答“共享专家少是否等于没学到东西/范数比怎么读”。
- slide 14（追问 Q&A）可约损失与 sink 全尺度证据：`src-fig4-reducible-loss.png`、`src-fig19-sink.png`、`src-fig25-sink-profiles.png`，回答“为什么说各尺度更陡/汇是否只在 1.6B 存在”。

课后附录（1 页：slide 15）：速查与复现边界：拟合系数、鲁棒性区间、外推与单次训练限制、专有实现不可复现、墙钟时间未匹配。

幻灯片视觉与备注规则：封面（slide 1）用原生深色色块与大号核心数字，不嵌图片；其余每页至少 1 张原图、EN SVG 渲染图或原生图表/表格；方法/证据页标题含图片或原生对象；备注逐页写 Board order、Check question、Teach-back，且不少于 40 字符；全套 15 页、16 个媒体对象（11 张原图 + 5 张 EN SVG 渲染）。

## 前因后果卡

- 前因（Before）：循环/共享权重 Transformer（Huginn、Ouro、Saunshi、Schwethelm、Prairie、Lee/LoopMoE/Gao 等，Table 1）常以“固定层数”或“固定参数”对比——例如把 12 层模型循环到 24 次执行，却仍按 12 层计 FLOPs/KV，或把循环模型做窄以凑回 FLOPs 却没补回参数。于是读者无法区分收益来自结构本身还是额外算力/参数/KV，且不同工作结论互相打架（例如等深度 vs 等参数设定下结论方向不同）。
- 变化（What SMELT does）：作者提出三条预算同时匹配的实验设计：收窄隐藏维 H 支付额外执行、加专家补回总参数、用更小头维度/更高 GQA 比例匹配 KV，并把循环块的两次子层残差写入各乘 1/r（Eq. 8–9）。随后在 100M/200M/600M/1.6B × S=0/≈85/≈95/≈97% 网格上分别拟合缩放面，用计算最优前沿的 CE Gain 与下游校准残差检验收益。
- 后果（After / So what）：在匹配预算后，中间 50% 循环 2× 的前沿下降更快（γ≈0.237→0.250），1e21、S≈97% 前沿 CE Gain 14.7% [8,25]；下游收益超出验证损失预测（Completion 96/96 胜，残差随尺度正增长）。但结论限于 200M 设计的消融、拟合窗口内（1.3e19–2.2e21 FLOPs）与外推须标注，机制部分只给描述性证据。
- 外部检索来源：本轮未做联网检索，未采用外部补充；所有前因叙述来自原文 Introduction/Related Work/Table 1，事实核对以 PDF 为准。

## 五角色评审

### 学弟 / 基础较差

问题 1：一上来就出现“FLOPs 等价稀疏度 S”“计算最优前沿 CE Gain”“TPP”，容易直接掉线。已落实修改：正文把这三个词各配一句人话定义与手算 toy（S 用 200M 的 0.946 算例；CE Gain 用 10^21/(1−0.147)=1.172×10^21 反算；TPP 用“每参数 token 数”解释并与 Chinchilla 约 20 对照）。问题 2：看 Table 3–5 不知道重点列是哪一列。已落实修改：slide 5 只突出选择用的验证损失与 DCLM Completion/Core 差异，并明说 ± 是评测种子标准误、不是训练方差；正文附表给出完整表。问题 3：误以为“循环=多算几遍所以当然更强”。已落实修改：在 fig1 与正文强调先匹配预算再比较，并写出反事实问题“若把第二次执行的专家强行设为不共享会怎样”（原文未做）。

### 导师

问题 1：容易把“拟合曲线下降更快”说成“显著优于”，但 E 相差 0.005 nats 小于 RMSE，且 1e22 是外推。已落实修改：正文与 slide 8 把拟合窗口、S=0 排除、E 差与 RMSE 对比、1e22† 区间 [0,51] 明示，结论措辞改为“前沿更陡/前沿收益”，不写“全面显著”。问题 2：只说 14.7% 而不说口径，可能被追问是省算力还是降 loss。已落实修改：加入 CE Gain 反算 toy 与“同损失下 Baseline 需多 17.2% 算力”的等价表述。问题 3：TPP 点估计 91 vs 86 容易被过度解读。已落实修改：明确点估计差约 6% 且 95% 区间重叠，不作样本效率优越性主张；并指出 c/(a+c) 分配指数近乎相同（约 0.64）解释为何 TPP 接近。问题 4：消融仅在 200M，外推到大尺度有风险。已落实修改：在“总账与代价”和 slide 15 写明 200M、≤3.9B 参数范围，禁止把 50%/2× 当普适最优。

### UI 设计师

问题 1：原论文 Fig. 1a 在 PDF 渲染中顶部/底部文字出现缺字方块，直接当封面图不专业。已落实修改：重绘 `fig1-overview-{zh,en}.svg` 替代（仅保留可读标签），原图裁切仍放 slide 3 作对照。问题 2：一页堆多张图会互相挤压、字号过小。已落实修改：全部页面按 1280×720 固定版式设计，正文 ≥13pt，图与文分区；`fig3`/`fig4`/`fig5` 重建时用渲染 PNG 逐张目检，修掉文本溢出色块/图例压线问题（如 fig2 右侧说明文字缩短、fig3 卡片标题缩短、fig4 图例左移）。问题 3：颜色语义不一致会误导。已落实修改：统一配色——Baseline 蓝 #2563eb、SMELT 橙 #ea580c、证据/区间青 #0d9488、机制/反事实紫 #7c3aed、外推琥珀斜线，并在 `fig2` 用斜线柱显式区分外推。

### 原作者

问题 1：原文明确机制探针“descriptive, not causal”，分享里若写成“专家复用导致性能提升”会歪曲。已落实修改：`fig5-second-pass` 标题与副标题、正文机制段、slide 12 标题/备注均写明“描述性探针，无因果归因”。问题 2：Eq. 1 的 S 对 SMELT 不能直接用 active params 算（共享块只计一次），若听众用 1−0.142/3.89 会得到 0.9635 而非标签 94.7%。已落实修改：在 `fig3` 与正文加入这个反例与正确口径说明（用 FLOPs 口径）。问题 3：γ 的 +5.5% 来自四舍五入系数；用未舍入系数重算约 +5.58%。已落实修改：正文脚注式说明这一点，避免吹毛求疵时的口径争议；并声明 DCLM 不用于选型、few-shot 扫描为独立协议、MMLU 只有 30 个合格端点。问题 4：我们重绘的缩放前沿曲线是按 Table 6 系数做的示意（为了可读性），不是逐点复刻所有测量点。已落实修改：在 `fig4` 页脚与正文标注“按系数计算的示意曲线，标注/区间来自 Table 6–7”，避免把示意曲线当原始测量点；不伪造任何未在原文出现的端点。

### 备课老师

问题 1：15 分钟容易讲成“论文摘要朗读”，缺少可带走的检查题。已落实修改：分层计划给主线 12 页配分钟数与 5 道 teach-back 检查题，答案写在费曼蓝图；每页备注强制含 Board order、Check question、Teach-back。问题 2：听众会问“sink 变小是不是注意力更专注”或“共享专家少是不是模型没学会”。已落实修改：备注和备份 slide 13/14 准备回应——Q/K 跨访问余弦高（0.89–0.93）说明检索方向稳定、V/O 变化大说明内容读取在变；sink 质量从 BOS 搬到示例答案（0.84→0.87，近似守恒），不是注意力总量消失；同时提醒这仍只是描述。问题 3：若只放正文不放原始图，证据链不可追溯。已落实修改：正文嵌入全部 11 张裁切原图 + 5 张双语 SVG；每张原图带图号、页码和“读什么”一句话；事实均可回查 PDF。问题 4：slide 备注写“自己看”不合格。已落实修改：15 页逐页写 3 段式教学备注（≥40 字符），主线页均给出板书顺序与追问答案。

## 校验与复现记录

### 1. 校验命令与实际输出

```bash
node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/AI Infrastructure/SMELT"
```

最终运行结果（退出码 0）：

- `OK: REVIEW.md: links, tables, and explicit derived arithmetic checked`
- `OK: SMELT-en.md: no CJK` / `SMELT-en.md: links, tables, and explicit derived arithmetic checked`
- `OK: SMELT-zh.md: links, tables, and explicit derived arithmetic checked`
- `OK: REVIEW.md: 论证图 has 7 traceable claim(s)`
- `OK: REVIEW.md: paper route = 实证/分析`
- `OK: assets/src-fig1…src-fig25`: 11 张原图尺寸逐个通过（如 `src-fig1-overview.png: source figure 2010x675`、`src-fig25-sink-profiles.png: source figure 1600x1380`）
- `OK: assets: 11 source figure(s), 5 bilingual SVG set(s)`
- `OK: bilingual decimal multisets match`
- `OK: PPTX present: SMELT-sharing.pptx`
- `OK: SMELT-sharing.pptx: 16 embedded media file(s)`
- `OK: SMELT-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes`
- `WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection`

汇总：`Summary: 0 failure(s), 1 warning(s)`；仅保留预期的 `WARN [VISUAL]`。

### 2. 实际计数（解包落盘文件复核）

- 幻灯片：15 页（`ppt/slides/slide1.xml`–`slide15.xml`，12 页主线 + 2 页追问备份 + 1 页课后附录），画布 1280×720。
- 媒体：16 个嵌入对象（`ppt/media/merged1.png`–`merged16.png` = 11 张原图 + 5 张 EN SVG 渲染图）。
- 备注：15 个 notesSlide，15/15 均含 `Board order`、`Check question`、`Teach-back`，每页备注纯文本长度均 ≥330 字符（要求 ≥40 字符）。
- 原生图表 2 个：slide 2（`e_c7abb998`，三预算比值条形图）、slide 5（`e_27f96df5`，1×–4× 验证损失图，单序列）。
- 原生表格 4 个：slide 5（`e_009ac516`，Table 5）、slide 8（`e_581bc8e9`，Table 6 系数）、slide 9（`e_1ac31f61`，Table 7 CE Gain 与区间）、slide 15（`e_5b339565`，速查表）；均已用 `read_slide` 回读核对单元格数值、位置与无溢出。

### 3. Office MCP 构建与保存回执

- 全流程仅使用 `Presentations:pptx` 工具链：`begin_deck` → `set_plan` → `put_page` → `apply_ops`（修订 16→21，含 `setTableCell`/`setTableStyle`/`setChart`/`setText`/`setTransform` 修正）→ `check_deck` → `save_document`；未启动/终止任何 Office/PowerPoint/WPS 或用户应用。
- `check_deck` 回执（修订 21）：`validation: deterministic-layout-and-table-text; visual-review-not-performed`；`delivery: {scope: "deck", status: "complete", issueCount: 0, issues: []}`；`auditSummary: {status: "needs_review", checkedPageCount: 15, affectedPageCount: 15, messageCount: 17}`，17 条均为小字号可读性提示（正文/图表标签，属 advisory），无文本重叠、遮挡或表格溢出。
- `save_document` 回执（`expectedRevision: 21`，附与 `check_deck` 相同的 15 页 requirements）：返回 `revision: 22`、`saved: true`、`dirty: false`、`slideCount: 15`、`validation: "saved-file-reopened; visual-review-not-performed"`、`delivery: {scope: "deck", status: "complete", issueCount: 0, issues: []}`。

### 4. 视觉检查披露

- **未做整页视觉预览（full-slide visual preview not performed）**：当前环境没有安全的整页幻灯片渲染器，无法把 15 页逐页渲染成图目检。这是 `WARN [VISUAL]` 被如实保留的原因；`check_deck` 与逐张 SVG 预览不能替代整页渲染检查。
- 已完成的替代性检查：5 组双语 SVG 全部用 headless Edge（独立 `.tmp-smelt/` 临时配置文件）逐张渲染为 1280×720 PNG 并目检，修正了文本溢出色块/图例压线；其中 5 张 EN 渲染图嵌入 PPTX。
- 交付方如需最终视觉签收，建议在 PowerPoint 中按页浏览一次（重点：slide 5 图表+表格、slide 8 系数表、slide 9 证据表、slide 15 速查表）。

### 5. 清理

- 最终校验完成后删除临时目录 `.tmp-smelt/`（含 PDF 文本抽取、逐页渲染、SVG 渲染草稿与 Edge 临时配置）；仅清理命令行匹配 `tmp-smelt` 的任务自有 Edge 进程，未触碰其他应用。

## 原生公式注入（OMML）

- 触发：用户要求把 deck 内的伪公式文本（ASCII `_` / `^` 写法，如 `L_eff`、`H^2`、`C_target / C_ref`）转为 Microsoft 原生公式对象；本主题属于 RECON 试点 + MoLT/Jev/Jag 等 deck 验证后的批量铺开。起点 `deck-guard`：15 slides、原生公式 0、伪公式 run 10、`CLEAR`（注入后本 deck 永久转为 OOXML 工作流，本轮全程未调用任何 office MCP 写入 / `save_document`，未启动 PowerPoint/WPS）。
- 页码映射：`ppt/presentation.xml` 的 `sldIdLst` 按 rId2→slide1 … rId16→slide15 顺序排列，页脚亦为 `N / 15`，故 `--scan` 打印的 `pN` 就是放映第 N 页，无偏移。
- 映射文件：本目录 `math-map.mjs`（结构与注释风格复制 MoLT）。备份 `SMELT-sharing_bak_1.pptx`（原不存在，使用 _1，即注入前的原始 deck）。
- 已转换 14 条（按 XML 文件名＝放映页，均对照 `SMELT-zh.md` / `SMELT-en.md` 的 LaTeX 发出，未新增 deck-only 公式）：
  - `slide3.xml`（第 3 页）2 条：`N_act = (F/F0) N0`、`S = 1 - N_act/N`（MD zh/en:62 Eq. 1）；
  - `slide4.xml`（第 4 页）3 条：`L_eff = 12 + 6 = 18`（MD zh/en:37/68）、`H^2`（MD zh/en:86 FLOPs 对宽度近似二次）、`1/r = 1/2`（MD zh/en:71，Eqs. 8-9 的 r=2）；
  - `slide6.xml`（第 6 页）4 条：`L_eff = 12 + 6 = 18`、`S = 1 - 0.209/3.87 = 0.946` 与 `1 - 0.142/3.89 = 0.9635`（MD zh/en:88 Eq. 1 口径反例）、`H^2`；
  - `slide8.xml`（第 8 页）2 条：`L(F,S,D) = E + A(1-S)^b / F^a + K / D^c`（MD zh/en:142 Eq. 2）、`CE Gain = 1 - C_target / C_ref`（MD zh/en:198 Eq. 5）；
  - `slide9.xml`（第 9 页）1 条：Eq. 5 同式；`slide12.xml` / `slide13.xml`（第 12、13 页）各 1 条：`8^2/n = 0.19`（MD zh/en:265/272 随机路由期望）。
  - 9 个宿主 shape 各包一次 `mc:AlternateContent`（Choice 带公式、Fallback 保留改写前原文）；`m:type="lin"` 分式共 10 处（13–14pt 正文卡，参考 §1.6，避免顶高行盒）；`act`/`eff`/`target`/`ref`/`CE Gain` 用 `<m:sty m:val="p"/>` 正体（对应 MD 的 \mathrm），单字母变量用数学斜体码位；宿主 `<a:solidFill>` 已复制进公式 run（第 6 页 Eq. 1 trap 卡为 9A3412 加粗，其余 334155）。
- 刻意保留为文本（`math-map.mjs` 头注释同步记录；判定顺序＝先引用/单位/排版符号，再可求值性）：
  - 浮点字面量 `1e19/1e20/1e21/1e22`（第 1 页 3 条、第 7 页、第 9 页表格、第 15 页表格）：MD 写 $10^{21}$，deck 写 `1e21`，asciiFold 无 `e21 → ^{21}` 映射，改成真幂会触发 drift，原样写入则公式框里出现斜体 𝑒；同 Jev 保留 `lr 5e-4` 的先例。
  - 区间与读数：`(95% CI [8,25])`、`10.0 / 7.8 / 6.8%`、`23.5 [8,42]`、`+12.3 mn`、`29.8% vs 26.4%`——MD 全部写在正文/表格，不进 `$...$`。
  - 正文内数值赋值：`L = 12`、`H = 1280`、`S=0`、`n = 336`、`k=0 … k=32`、`1x/2x/3x/4x`（Jev 先例：prose 里的 `q = 0.3` 类不转）。
  - ASCII 乘号 `x` 与 `*`：`H = 1280 x sqrt(12/18) = 1045`、第 6 页 FLOPs 账 `(18/12) x (1056/1280)^2 = 1.5 x 0.6806 = 1.021`、`experts x 1.5`、`1.17x`、`1.66-3.25x`、`C = F*D`——MD 用 \times，deck 用字母 x；写进公式即变斜体变量 𝑥，且这些行本身是全数字算账行（§3 保留）。
  - `sqrt(...)` / `f(.)` / 单词 `gamma`（第 4 页 "Why sqrt(2/3)…"、第 8 页 `L*(C,S) = E + f(.) C^-gamma, gamma = ac/(a+c)`）：omml.mjs 无 `m:rad` 构造器，且用 √/γ 替换字面 "sqrt"/"gamma" 会删掉 Fallback 仍保留的字符（drift 判失败），保留字面词又等于把伪文本搬进公式框；故第 8 页模型卡只转 Eq. 2 主式，后半句留文本。
  - 第 10 页 `delta_i = s(y_i - y_hat(l_i)) (Eq. 7)`：MD Eq. 7 为 $\delta_i=s(y_i-\hat y(\ell_i))$，deck 把 TeX 名写成单词（delta、y_hat、l 代 \ell），`m:acc` 与希腊字母都会丢字触发 drift，忠实写法只能把 "delta"/"y_hat" 原样塞进公式框——保留文本，不臆造字形。
  - 第 13 页 `||dx2||/||dx1||`：MD zh/en:266 只在正文说 "visit2 update-norm ratios 1.66–3.25×"，从未写出该商式，转换等于背书 deck-only 公式，保留。
  - 卡标题/装饰箭头/图例/页脚：`gamma 0.237 -> 0.250`、`H 1280 -> 1056`、`192 -> 288`、`Source: … | N / 15`、`arXiv:2609.01343`。
- 未做（表格单元格内）：第 9 页 Table 7 行标签 `C = 1e20 (in fit)` / `C = 1e21 (in fit)` / `C = 1e22 (extrap.)`（原 10 条候选中的 3 条）、第 5 页 Table 5 数值格、第 8 页 Table 6 系数格（E/A/K/a/b/c/gamma）、第 15 页速查表全部格。原因：`<a:tbl>` 位于 `<p:graphicFrame>`，math-inject 只包 `<p:sp>`，把 graphicFrame 包进 `AlternateContent` 未实测，静默丢整表的风险大于收益；未手改 XML 强行注入。
- 工具摩擦（如实记录，未修改共享脚本）：第 12 页 `8^2/n` span 被替换后，残余片段 ` at n = 336.` 长度从 133 字符降到 12 且不再含 "Fig. 12"，于是从 refcite 过滤变为命中 `relation` 筛子——这是切分带来的新暴露，不是新伪公式。仍按“正文数值赋值”规则保留文本，以免第 12/13 页同一张 Fig. 12 出现两种体例。
- 验证命令与结果尾部：
  - 干跑 `math-inject.mjs --deck … --map …` → 9 行 `OK slideN eqs=k`（slide3=2 slide4=3 slide6=4 slide8=2 slide9=1 slide12=1 slide13=1），`xml well-formed: all 77 parts`，无 `!!`、无 drift；
  - 测试副本 `--out $TEMP/smelt-test.pptx` → `wrote … (1065585 bytes, read-back verified, 14 equations)`；副本 `--verify` → `no prose drift between Choice and Fallback`；
  - `--install --backup …/SMELT-sharing_bak_1.pptx` → `installed over …/SMELT-sharing.pptx; backup at …_bak_1.pptx; equations now on disk: 14`；
  - 目检 proof PNG 时发现第 8 页 Eq. 2 的不可约损失 `E` 被写成直体（与同式 𝐴/𝐾/𝐿 不一致），已从 `SMELT-sharing_bak_1.pptx` 还原 deck 并用修正后的 map 重装（第二轮 `--backup` 写入 `.tmp-eqproof/smelt-reinstall/SMELT-sharing_bak_2.pptx`，主题目录的 bak_1 仍是注入前原件）；重装后 `E` 为 U+1D438 数学斜体；
  - 安装后 `--verify` → `equations per slide: slide3=2 slide4=3 slide6=4 slide8=2 slide9=1 slide12=1 slide13=1 / no prose drift between Choice and Fallback`；
  - `pptx-zip.mjs verify` → `verified 113 entries, 15 slides, 16 media`；逐条比对备份与成品：条目顺序与 113 个名字完全一致，仅 7 个 `ppt/slides/slide{3,4,6,8,9,12,13}.xml` 变化，媒体/备注/rels 逐字节相同（包体 1349921→1065587 B 只是 deflate 级别差异，解压后总字节 1507003→1547394，增量为 Fallback 副本）；
  - `deck-guard` → `native equations: 14 (3:2 4:3 6:4 8:2 9:1 12:1 13:1); mc:AlternateContent groups 9, fallback-blank 0, empty OMML argument groups 0`，`pseudo-formula runs: 10 → 8`，`HARD BLOCK`（今后禁止对本 deck 做 MCP 写入）；
  - `math-proof.mjs --out .tmp-eqproof/smelt --per-sheet 6` → `14 native equation(s) across 7 slide(s) -> 3 sheet(s)`，`empty-flatten equations: none`；
  - `validate-sharing.mjs --topic …` → `OK: EQ … 14 native equation(s) on slide(s) 3=2 4=3 6=4 8=2 9=1 12=1 13=1`、`WARN [EQ] 8 pseudo-formula run(s) remain on slide(s) 1=3 8=1 9=3 12=1`、`WARN [EQ] … mc:Choice-only`、`WARN [DENSITY] 1 slide over 1400 body chars (slide15=1586), 6 more at 1000-1400`（注入前为 8 页，注入后降到 6 页）、`OK: BASELINE … matches the recorded baseline`，`Summary: 0 failure(s)`。
- 证明 PNG 已逐张人工目检（`.tmp-eqproof/smelt/math-proof-1.png`、`-2.png`、`-3.png`）：14 条结构全部正确——`N_act = F/F₀ · N₀` 与 `S = 1 − N_act/N` 的分子分母与下标落位；`L_eff = 12 + 6 = 18` 两页一致；`H²` 上标；`1/r = 1/2` 双分式；`S = 1 − 0.209/3.87 = 0.946`、`1 − 0.142/3.89 = 0.9635` 减号与等号齐全且随宿主 run 加粗；`L(F,S,D) = E + A(1−S)^b/F^a + K/D^c` 的嵌套正确（指数 b 落在 (1−S) 组之上、分母为 F^a，E/A/K/L/F/D/S 全为数学斜体）；`CE Gain = 1 − C_target/C_ref` 两页一致且 "CE Gain"/"target"/"ref" 为正体；`8²/n = 0.19` 两页一致。未发现缺字、吞字或算子丢失。
- 版式披露：**整页 PPTX 版式未做渲染验证**（page-level layout NOT rendered）。proof PNG 是浏览器内由盘上 OMML 经独立解析器（OMML → MathML → Chromium）重排，只证明公式内容与结构；且该渲染器不读 `m:type="lin"`，图里分式呈堆叠状，而 PowerPoint 会按 lin 排成同行 `a/b`。本机没有 headless PPTX 渲染器，无法证明 13–14pt 卡片注入后行高未被顶出边界。请在 PowerPoint 中眼看：第 3 页（Eq. 1 两条分式）、第 4 页（三行账本卡，同 shape 内 3 条公式）、第 6 页（加粗棕字 Eq. 1 trap 卡 + 教回卡）、第 8 页（模型卡 Eq. 2 双分式，最长的一条）、第 9 页（证据卡）、第 12/13 页（`8²/n` 分式）。

<!-- baseline: slides=15 media=16 eqs=14 notes=15 -->
