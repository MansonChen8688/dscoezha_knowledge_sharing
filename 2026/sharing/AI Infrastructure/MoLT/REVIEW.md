# REVIEW —— MoLT 分享包审阅记录

- 主题：2026/sharing/AI Infrastructure/MoLT（目录条目 #110，Mixture-of-Loops Transformer，MoLT-R / MoLT-KV / U-MoLT）
- 唯一事实来源：`papers/arxiv-2611.34923.pdf`（35 页：正文 pp. 1–20，参考文献 pp. 21–24，附录 A pp. 25–28，附录 B pp. 28–35）
- 交付物：`MoLT-zh.md`、`MoLT-en.md`、`REVIEW.md`、`MoLT-sharing.pptx`、`assets/`（8 张原文裁剪图 + 4 组中英 SVG）
- 流程文件：`.qoder/skills/paper-sharing-prep/SKILL.md` 及 references/、scripts/validate-sharing.mjs 全部通读并按其执行

## 原文全量清点

| 来源（Fig/Table/Eq/页） | 原文内容（一句话） | 关键数字/符号 | 在 MD 哪里讲 | 配图/SVG 或 source figure | 在 PPT 哪页 | 覆盖方式（完整/精简/明确省略+理由） |
| --- | --- | --- | --- | --- | --- | --- |
| 标题/摘要/第 1 页 | 题目、作者、单位、arXiv 号、贡献与头条数字 | arXiv:2611.34923v1；1.7×；−0.75 PPL；+2.1 分；100B CT 1.4×；996.6 vs 1,000.6 ms | 第 1、2 节；9.2–9.5 | — | slide 1、9、10、11、13 | 完整 |
| Fig. 1（p. 1） | MoLT 家族四变体总览（Loop Model、MoLT-R、MoLT-KV、U-MoLT） | (a)–(d)；残差 vs KV 接口 | 第 6 节 | src-fig1-molt-family.png；fig1-overview-{zh,en}.svg | slide 2、4 | 完整 |
| Fig. 2（p. 2） | 质量雷达图（11 域 PPL + 10 任务准确率）与推理时间柱状图 | 1,000.6；1,974.3；1,976.8；1,980.1；989.5；1,006.6；1,467.5；996.6 ms | 9.2、9.4 | src-fig2-quality-efficiency.png；fig2-evidence-{zh,en}.svg Panel C | slide 9、11 | 完整 |
| Table 1（p. 5） | 11 种循环/记忆设计的跨圈载体、可见来源与解码遍历对比 | decode traversals：1 / N / N+1 等 | 第 4、14 节 | —（口头对照） | slide 2 | 精简（11 列 4 行压缩为关键轴摘要，原文细节见 Table 1） |
| Fig. 3（p. 6） | 四种设计的可见注意力关系网格（查询 r、l=2、t=3） | (a) Loop Model、(b) MoLT-R、(c) MoLT-KV、(d) U-MoLT | 第 5、6 节 | src-fig3-attention-visibility.png；fig3-loopkv-mechanism-{zh,en}.svg Panel A | slide 3、4 | 完整 |
| Eq. (1)（p. 7） | MoLT-R 更新：残差启动 + MoLA（序列 KV 与跨层/跨圈深度 KV） | $X_t^{r,0}=z_t^{r-1}$；$D_{c<\ell}^r\cup D_{prev}$ | 第 7 节第 3 点 | — | slide 4 | 完整 |
| Eq. (2)（p. 7） | MoLT-KV 更新：嵌入重启 + MoLA（记忆 KV 与当前圈局部 KV） | $X_t^{r,0}=e(x_t)$；$0\le k\le\ell$ | 第 7 节第 2 点 | fig3-loopkv-mechanism-{zh,en}.svg | slide 5 | 完整 |
| Eq. (3)（p. 7） | 局部 KV 定义（含自身位置 j=t） | $k^{\mathrm{loc}}_j=\mathrm{RoPE}_j\mathrm{Norm}(XW_{K,loc})$ | 第 7 节第 1 点 | fig4-umolt-ablation-{zh,en}.svg | slide 5、7 | 完整 |
| Eq. (4)（p. 7） | 记忆 KV 定义（来自上一圈归一化输出 z^{r-1}，j<t） | $k^{\mathrm{mem}}_j=\mathrm{RoPE}_j\mathrm{Norm}(z_j^{r-1}W_{K,mem})$ | 第 7 节第 2 点 | fig3-loopkv-mechanism-{zh,en}.svg | slide 5 | 完整 |
| Eq. (5)（p. 7） | MoLA：序列/记忆 KV 与深度 KV 的单一 softmax 联合注意力 | $s(q,k)=h^{-1/2}q^\top k$；玩具权重 0.521/0.191/0.191/0.070/0.026 | 第 6、7 节 | fig3-loopkv-mechanism-{zh,en}.svg Panel C | slide 4、5 | 完整 |
| Eq. (6)（p. 8） | 解码器查询与按层解码器 KV 投影（来自 z^r，j≤t） | $q_t^{r,d}$；$k_{j,enc}^{r,d}$；$v_{j,enc}^{r,d}$ | 第 8 节第 1 点 | fig4-umolt-ablation-{zh,en}.svg | slide 7 | 完整 |
| Eq. (7)（p. 8） | 每圈输出分布（普通堆叠 H^r=X^{r,L}，U-MoLT H^r=Y^{r,L_D}） | $\mathrm{softmax}(\mathrm{Norm}(H_t^r)W_{vocab})$ | 第 7、8 节 | — | slide 5、7 | 完整 |
| Eq. (8)（p. 8） | Loop forcing 多圈损失与归一化权重 | $L=\sum_r\alpha_r L_r$；$\alpha_r=w_r/\sum_k w_k$；1:1/1:2/1:4 | 第 7 节第 4 点 | — | slide 5、14 | 完整 |
| Fig. 4（p. 9） | U-MoLT 架构、MoLT 编码器块、MoLT 解码器块 | (a)(b)(c)；$L_E$、$L_D$；$Y^{r,0}=X^{r,L_E}$ | 第 8 节 | src-fig4-umolt-architecture.png；fig4-umolt-ablation-{zh,en}.svg | slide 7 | 完整 |
| Table 2（p. 12） | S 规模 32 行接口/深度来源/解码器 KV 消融总表 | 3.318→3.273；ΔParams/ΔFLOPs；CE；Step ms | 第 7、8 节（分块节选）+ 第 14 节（完整 32 行） | fig2-evidence-{zh,en}.svg Panel A；fig4-umolt-ablation-{zh,en}.svg Panel B | slide 6、8、14 | 完整 |
| Table 3（p. 13–14） | 循环损失权重扫描 1:1/1:2/1:4 的逐圈 CE | 3.306/3.279；3.315/3.276；3.322/3.272 | 第 7、14 节 | — | slide 14 | 完整 |
| Sec. 4.3（p. 10–15） | 700M/1.5B/3B MoE 预训练与配对运行设置 | 400B token；4,096 ctx；95,368 步；4.19M batch；AdamW；64×H20 | 9.1 | — | slide 10、14 | 精简（超参关键项保留，完整表单见原文 Sec. 4.3） |
| Table 4（p. 15） | 最终检查点 10 项下游准确率 | 56.6→59.1；61.2→62.6；60.1→62.2；MoLT-R 59.2 | 9.2、14 | fig2-evidence-{zh,en}.svg Panel B | slide 9 | 完整 |
| Table 5（p. 15） | 最终检查点 10 域验证困惑度 | 15.64→14.86；13.86→13.15；13.99→13.24 | 9.2、14 | fig2-evidence-{zh,en}.svg Panel B | slide 9 | 完整 |
| Table 6（p. 16） | 解码排程质量保持与耗时（固定圈/MoL/MoL-Hybrid-1/2） | ΔCE∈[−0.0005,+0.0014]；ΔPPL∈[−0.012,+0.039]；46.7%/46.5%；31.5%/28.0% | 第 7 节 | — | slide 6 | 完整 |
| Table 7（p. 17） | S 规模延迟：P128/P4096 × 预填充/解码/总，11 种排程 | 1.9801；0.9895；1.0066；1.4675；0.9966 s；73.8402 s | 9.4、14 | fig2-evidence-{zh,en}.svg Panel C | slide 11、14 | 完整 |
| Table 8（p. 17） | Qwen3.5-0.8B 100B 继续预训练 11 域验证 CE | 2.496；2.480；2.483；CT1 11 域全胜；+0.003 | 9.5、14 | —（正文表格） | slide 13 | 完整 |
| Fig. 5（p. 18） | Qwen CE 轨迹 11 面板与追平加速标注 | 1.41×、1.34×、1.41×、1.39×、1.34×、1.28×、1.36×、1.51×、1.32×、1.40×、1.44× | 9.5 | src-fig5-qwen-ce-trajectories.png | slide 13 | 完整 |
| Sec. 4.5（p. 18–19） | Qwen3.5-0.8B 适配细节：24 层（18 GDN + 6 全注意力）拆 12+12 | +3.15M 参数；752.39M→755.54M；+0.42%；CT1/CT2；28-token 窗口 | 9.5、10 | — | slide 13 | 完整 |
| Table 9（p. 20） | 变体速查：MoLT-R / MoLT-KV / U-MoLT 的预填充/解码块与持久 KV | N L / kL / k L_E；1× KV | 9.6 | —（正文表格） | slide 14 | 完整 |
| 参考文献（pp. 21–24） | 引用列表 | — | 未转录 | — | — | 明确省略（仅书目，无本文事实数字；需要时查原文） |
| Fig. 6（p. 25） | 700M/400B 训练 CE 与 11 域验证 CE 曲线（1.5× 与 1.7×） | 232.8B；0.045；1.5×；0.035 | 9.3 | src-fig6-token-efficiency.png | slide 10 | 完整 |
| Table 10（p. 25） | 700M/400B 每域验证 CE、ΔCE、ΔPPL、追平 token、加速 | 2.598→2.553；−4.40%；232.8B；1.7× | 9.3、14 | fig2-evidence-{zh,en}.svg Panel B；src-fig7-per-domain-ce.png | slide 10、15 | 完整 |
| Fig. 7（p. 26） | 11 域验证 CE 轨迹（12.6B→400B token） | 11 面板；全部领先 | 9.3 | src-fig7-per-domain-ce.png | slide 15 | 完整 |
| Table 11（p. 26） | 700M/400B 配对成本账：参数/块执行/FLOPs/墙钟/GPU 小时/显存/追平 token | 700.53M vs 711.02M；2.446×10^6 vs 4.918×10^6；110.1 vs 219.2 h；7,049 vs 14,026；43.6 vs 58.4 GiB | 第 8 节末尾 + 9.2 + 9.7 + 10 | —（正文表格） | slide 10、14 | 完整 |
| Fig. 8（p. 27） | 11 个下游基准的答案 BPB 轨迹 | 55 项中 44 项改善；1.094→1.075；243.3B；1.4×–2.6× | 9.3 | src-fig8-downstream-bpb.png | slide 15 | 完整 |
| Sec. A.2（p. 27–28） | 55 项答案 BPB 评测与加速汇总 | 1.6×；243.3B；2.6×/2.4×/2.2×/2.1×/1.7× | 9.3 | src-fig8-downstream-bpb.png | slide 15 | 精简（按任务逐项差距数值未转录，图示含全部面板） |
| Eq. (9)（p. 28） | 严格三角递推 $z_t^r=F_t(x_t,z_{<t}^{r-1})$ | r≥2；仅依赖严格更早位置 | 第 7 节 | fig3-loopkv-mechanism-{zh,en}.svg Panel B | slide 5 | 完整 |
| Prop. 1（p. 28） | 有限前缀稳定：位置 t 对所有 r≥t+2 等于稳定解 z* | r≥t+2；T=5 玩具 | 第 7 节 | fig3-loopkv-mechanism-{zh,en}.svg Panel B | slide 5 | 完整 |
| Cor. 1（p. 28–29） | 按 token 顺序的等价递推 | token-ordered recurrence | 第 7 节第 3 点 | — | slide 5 | 精简（结论引用，证明细节不展开） |
| Cor. 2（p. 29） | 提示词条件稳定：混合预填充 s≥m+2 | s≥m+2；Eq. (10) | 第 7 节第 3、5 点 | — | slide 11 | 精简（结论引用，证明细节不展开） |
| Eq. (10)（p. 30） | 混合解码递推 $z_t^{hyb}=F_t(x_t,z_{<P}^k,z_{P:t-1}^{hyb})$ | t≥P；k=1 或 2 | 第 7 节第 5 点 | — | slide 11 | 完整 |
| Sec. B.1（p. 30–31） | 因果路径深度：普通 ≤L；MoLT-KV ≤2L；U-MoLT ≤2L_E+L_D；均分 3L/2；MoL (t−j+1)L_E+L_D | L=12→18；2L_E=12=L | 第 8 节第 4 点 | fig4-umolt-ablation-{zh,en}.svg Panel C | slide 8 | 完整 |
| Eq. (11)（p. 31） | 持久化 KV 存储：$C_{Nloop}$ vs $C_{MoL}$ | 2(2·6+6)=36；2·12=24；24/36/48 玩具 | 第 8 节第 5 点 | fig4-umolt-ablation-{zh,en}.svg Panel C | slide 8 | 完整 |
| Eq. (12)（p. 31） | 深度注意力开销与占比 | 求和 L_E(L_E+1)/2；21 vs 24,576 ≈ 0.085% | 第 8 节第 5 点 + 第 7 节玩具 | fig4-umolt-ablation-{zh,en}.svg Panel C | slide 8 | 完整 |
| Prop. 2（p. 32） | 省略未用解码器遍历不改变所请求最终预测 | 固定 2 圈 18 块 vs 24 块；评测 57 vs 38 | 第 8 节第 3 点 | fig4-umolt-ablation-{zh,en}.svg Panel A | slide 7、8 | 完整 |
| Table 12（p. 33） | 各排程块遍历计数（固定圈完整/省略解码器、MoL、MoL-Hybrid） | N(L_E+L_D) vs N L_E+L_D；P×L_E；k L_E | 第 8 节末尾 | — | slide 8 | 完整 |
| Table 13（p. 33） | 训练/推理记忆对象清单（z^r、序列 KV、解码器 KV、深度 KV） | 2TH_kv h(L_E+L_D) 等 | 9.6 | — | slide 14 | 完整 |
| Sec. 5/6 讨论与局限（p. 19–20） | 讨论：规模、等算力缺口、混合骨干、未来 Encoder–Neck–Decoder | 198.9B 中段；28-token 依赖；0.003 差距 | 第 10 节 | — | slide 12、14 | 完整 |
| 附录 B 其余证明与实现细节（pp. 28–35） | 命题证明过程与实现补充说明 | — | 第 7、8、10 节仅引结论 | — | slide 5、8 口头 | 明确省略（证明过程不在 15 分钟主线；实现细节未发布代码，无法核对，已在第 10 节标为未验证） |

## 论证图

| Claim ID | 核心主张 | 证据等级 | 证据锚点（PDF 页/Sec/Fig/Table/Eq） | 能证明 | 不能证明/边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 把循环接口从残差放大为 MoLA 读取深度 KV，可在零新增参数下降低 S 规模末圈 CE（2 圈残差 3.299 → MoLT-R 3.284/3.293） | 直接证据 | Table 2 第 (1)–(6) 行，p. 12；Fig. 1 与 Fig. 3，p. 1/6；Eq. (1)，p. 7 | 同一骨干、同数据、同种子下，接口变化本身带来 CE 改善；参数量不变 | 仅 S 规模、单种子 11、3B token；FLOPs 有 0.03%–0.16% 差异；无下游评测与方差；不能外推 400B | 第 5、7 节（F1、证据段） | slide 4、6 |
| C2 | MoLT-KV 稀疏深度 KV 方案可达家族可比 CE（最佳 3.286），并支持单遍解码 | 直接证据 | Table 2 第 (7)–(14) 行，p. 12；Table 6，p. 16；Eq. (2)(4)(11)，p. 7/31 | 稀疏比稠密少 1.770M 参数且 CE 不差（0.011–0.012）；跨圈来源（X loop）优于无/当前层；7,168 目标上 MoL 系保持 CE | 单种子；ΔCE 约 0.002 的差距不具统计显著性；MoL 解码模型未做下游评测；跨圈变体不支持 MoL | 第 7 节（证据段） | slide 5、6 |
| C3 | 重启 + 严格前缀使递推严格三角，位置 t 在 r≥t+2 稳定，单遍 MoL 与混合解码可保持质量 | 直接证据 | Eq. (9)、Prop. 1，p. 28；Cor. 2，p. 29；Eq. (10)，p. 30；Table 6，p. 16 | 定理保证超出训练圈数的状态等于稳定解；Table 6 中 ΔCE ∈ [−0.0005,+0.0014]；T=5 玩具 10 遍 vs 5 遍 | 定理只刻画递推本身，不承诺生成质量或下游性能；Table 6 为单检查点、7,168 目标、单卡；T 必须按序列长度计，长上下文稳定所需 r 更大 | 第 5、7 节 | slide 3、5、6 |
| C4 | 解码器 KV 按层重投影（re-proj.）优于 self 与 shared；shared 省 1.475M 参数但 CE 更差 | 直接证据 | Table 2 第 (15)–(32) 行，p. 12；Eq. (6)(11)，p. 8/31 | 六组配对三连 6/6 均为 re-proj. 最优；表值差距 0.015–0.021（正文未舍入 0.014–0.021）；同等参数下更新耗时变化低于 1% | 仅 S 规模单种子；400B 运行采用 re-proj. 但未做 400B 消融；表值与正文口径差 0.001 需注明 | 第 8 节（证据段） | slide 8、14 |
| C5 | 解码器移出反馈回路并跳过未用遍历，使每步块数 24→18（固定 2 圈）或 12（MoL），均分预填充深度 2L_E=L，S 规模延迟可追平非循环 | 间接证据 | Prop. 2，p. 32；Eq. (11)–(12)，p. 31；Table 12，p. 33；Table 7，p. 17；Fig. 2(b)，p. 2 | 机制层面遍历计数与 KV 账（36/24、24/18/12）；S 规模实测 1.9801→0.9895/1.0066 s 与 1.4675→0.9895/0.9966 s | 块数与 KV 节省不等于大模型墙钟；Table 7 为单张 H20、batch 1、S 规模；kernel 细节未公开；不能证明 700M/3B 服务吞吐 | 第 8、9.4 节 | slide 7、8、11 |
| C6 | 400B token 下 U-MoLT 在 700M/1.5B/3B MoE 上质量领先；700M 用 232.8B token 追平 OLMo3 400B 验证 CE（1.7×） | 直接证据 | Tables 4–5，p. 15；Table 10，p. 25；Table 11，p. 26；Figs. 2, 6, 7，p. 2/25/26 | 三个尺度 10 任务均值 +2.5/+1.4/+2.1 分；11 域 PPL 均更低；700M/400B 配对追平点 232.8B（少 41.8%）；11 域全部领先 | 追平 token 而非追平 FLOP：训练 FLOPs 2.01×，无等算力退火到底运行（198.9B 中段限定）；规模止于 3B MoE；单检查点无方差；Table 10 与 Table 5 切分不同 | 第 9.1–9.3、9.7、10 节 | slide 9、10 |
| C7 | S 规模推理延迟可由 U-MoLT + MoL-Hybrid-2（或 MoLT-KV Hybrid-1）追平非循环基线 | 直接证据 | Table 7，p. 17；Fig. 2(b) 与图注，p. 2 | 4,096 提示 + 64 步解码：1.0006 s 基线 vs U-MoLT Hybrid-2 0.9966 s、MoLT-KV Hybrid-1 0.9895 s；相对固定 2 圈降 49.9%/49.2% 与 32.6%/32.1% | 单一 S 规模（约 113M）、单张 H20、BF16、batch 1；纯 MoL 在长提示上退化到 73.8402 s；非批量服务基准，不能直接外推大模型 | 第 9.4、10 节 | slide 11 |
| C8 | Qwen3.5-0.8B 100B 继续预训练中，U-MoLT-CT1/CT2 在 11 域全部降低 CE；CT1 最优，严格仅交叉 CT2 落后 0.003 | 直接证据 | Table 8，p. 17；Fig. 5，p. 18；Sec. 4.5，p. 18–19 | 均值 2.496→2.480/2.483；CT1 在 11 域全胜 CT2；追平 token 66.3–78.3B → 1.28–1.51×，平均 1.4× | 增益需要训练时额外的共享权重循环计算（非免费墙钟）；CT2 仍因 GDN 层长度 4 卷积有 28-token 尾随依赖；混合骨干可能更适合普通 MoLT；单次运行无方差 | 第 9.5、10 节 | slide 13 |

## 论文类型路由

主导类型：新机制/新模块
次导类型：系统/效率
路由理由：论文的主贡献是一个新的循环接口机制与注意力模块（MoLA：序列/记忆 KV 与深度 KV 共享 softmax；MoLT-R / MoLT-KV / U-MoLT 三种跨圈接口变体），并给出严格三角递推（Eq. 9、Prop. 1）、解码器省略规则（Prop. 2）与单遍/混合解码排程；机制收益通过 S 规模 32 行消融（Table 2）与 400B 预训练质量/ token 效率（Tables 4–5、10、11）证明；效率部分（Eq. 11–12、Tables 6–7、11–12）是第二个支柱，说明单遍解码与块/KV 账如何把循环成本拉回，因此次导类型为系统/效率。路由由证据决定：最直接的证据是机制消融表与理论递推（第 7、8 节），其次才是延迟与算力账（第 9.4、9.7 节）。
证据入口：先看 Table 2（p. 12）第 (1)–(14) 行的接口阶梯与第 (15)–(32) 行的 U-MoLT 解码器 KV 消融；再看 Eq. (9) 与 Prop. 1（p. 28）的严格三角递推、Prop. 2（p. 32）的解码器省略；主结果入口是 Tables 4–5（p. 15）与 Table 10/Fig. 6（p. 25）；延迟入口是 Table 7（p. 17）与 Fig. 2(b)（p. 2）。对应图：src-fig1（Fig. 1）、src-fig3（Fig. 3）、src-fig4（Fig. 4）、Fig. 2/6/7。

## 费曼备课蓝图

### 贯穿例子（全篇同一例）

S 规模模型：宽度 768、12 层、2 圈、3B token、种子 11。机制玩具缩小为 T = 5 个 token（j = 0..4）、L = 12 层；查询固定在层 l = 2、位置 t = 3、圈 r > 1。涉及解码时取 4,096 token 提示 + 64 步解码、单张 H20、BF16、batch 1。所有玩具数字在 MD、SVG、PPT 中一致复用。

### 前因后果卡

- 旧做法：循环 Transformer 把上一圈隐状态 z^{r-1} 当残差喂回下一圈；加圈就加串行深度，参数不增。
- 当时的合理性：参数预算不变；残差流是标准的跨深度载体。
- 卡点：残差流窄且同位置——层读不到上一圈其它位置/层作为 KV（F1）；z_t^r 依赖 z_t^{r-1}（F2）；循环的算力与 KV 成本随圈数线性增长，朴素稀疏化反而掉点（F3）。
- 一句话反转：把"跨圈传残差"换成"跨圈传 KV 记忆（共享 softmax）"，并让跨圈边只连严格更早位置，再把解码器搬出反馈回路。

### 可算玩具（toy，逐个可手算）

1. **接口阶梯 CE 账**：3.318（1 圈）→ 3.299（2 圈残差，收益 0.019，耗时 494→942 ms）→ 3.284（MoLT-R X loop 稠密，再收益 0.015）→ 3.273（U-MoLT X loop 稠密 re-proj.）；稀疏 MoLT-KV 最佳 3.286（比稠密少 1.770M 参数）。
2. **共享 softmax 玩具**（MoLA，5 个 KV 来源）：logits 2.0、1.0、1.0、0.0、−1.0 → exp 7.389、2.718、2.718、1.000、0.368，Σ=14.193 → 权重 0.521、0.191、0.191、0.070、0.026，合计 1.000；手算 7.389 / 14.193 = 0.521，0.368 / 14.193 = 0.026。
3. **三角稳定玩具**（T = 5）：位置 t 在 r ≥ t + 2 稳定；固定 2 圈解码 2 × 5 = 10 遍块深度，单遍 MoL 为 1 × 5 = 5 遍；反事实恢复同位置边则必须按圈串行。
4. **遍历与存储玩具**（L = 12、L_E = L_D = 6、N = 2）：每步解码块数 MoLT-KV 固定 2 圈 24 → U-MoLT 固定 2 圈 18（省略第一圈解码器，2 × 6 + 6）→ MoL-Hybrid-2 12；持久化 KV 单位：非循环 24、U-MoLT 固定 2 圈 2 × (2 × 6 + 6) = 36、MoLT-KV 固定 2 圈 48、MoL 24；均分预填充 2L_E = 12 = L。
5. **深度注意力占比玩具**（Eq. 12）：全历史 K_l = l + 1，6 层求和 1+2+3+4+5+6 = 21 对/token；序列注意力 6 × 4,096 = 24,576 对/token；占比 21 / 24,576 ≈ 0.085%，即论文的 O(L_E/T)，小于 0.1%。
6. **延迟账本**：4,096 提示 + 64 步：OLMo3 1.0006 s；MoLT-KV 固定 2 圈 1.9801 s（+98%）；U-MoLT 固定 2 圈 1.4675 s；MoLT-KV Hybrid-1 0.9895 s；U-MoLT Hybrid-2 0.9966 s（1.0006 − 0.9966 = 0.0040 s 更快）。
7. **400B token 效率账**：700M 下 232.8B 追平 400.0B 基线，少 41.8%，1.7×；验证 CE 终局差 0.045，训练 CE 1.5× 加速、差 0.035；代价 2.01× FLOPs、1.99× GPU 小时、1.34× 峰值显存。

### 边界与反事实（counterfactual）

- 去掉深度 KV：MoLT-KV 稀疏 3.310，比 2 圈残差 3.299 还差 0.011（Table 2 第 8 行）——所以"KV 接口"必须配"深度来源放置"才有收益。
- 恢复同位置跨圈边：单遍 MoL 不再精确，必须回到固定 N 圈；MoLT-R 虽 3.284 最强但只支持固定圈（Table 1、Table 2）。
- 解码器 KV 改 shared：省 1.475M 参数但 CE 贵 0.009–0.018；改 self：不省参数还贵（Table 2 第 15–32 行）。
- 不等算力：2.01× FLOPs 下 1.7× token 效率不等于算力效率；论文未报告退火到底的等算力运行（p. 26），198.9B 中段预算限定必须同时讲。
- 纯 MoL 在长提示：4,096 token 下 73.8402 s（MoLT-KV）/47.1784 s（U-MoLT），因为提示逐 token 处理——混合排程不是可选项而是必需（Table 7）。
- 混合骨干：Qwen3.5-0.8B 的严格仅交叉 CT2 仍受 GDN 28-token 窗口影响，均值落后 CT1 0.003（Table 8、Sec. 4.5）。
- 规模与种子边界：S 规模单种子；400B 止于 3B MoE；下游表无方差；代码/许可证未发布，计时为 S 规模单卡。

### 检查题与 teach-back（含答案）

1. **问：为什么 MoLT-KV 能"一遍顶多圈"？请用一句话说清两条被删掉的边。** 答：重启去掉了 z_t^{r-1} → X_t^{r,0} 的残差边；记忆 KV 只读 j < t 去掉了 j = t 的同位置 KV 边；剩下 z_t^r = F_t(x_t, z_{<t}^{r-1}) 严格三角，按 token 顺序一遍即可，位置 t 在 r ≥ t+2 已稳定。
2. **问：MoL 与 MoL-Hybrid-1/2 区别？** 答：MoL 每次只跑 1 遍、提示也逐 token 串行；Hybrid-1/2 先在提示上并行跑 k = 1 或 2 圈构建 z_{<P}^k，再逐 token 单遍解码，因此长提示不退化；提示条件稳定位置为 s ≥ m + 2。
3. **问：U-MoLT 的 18 块和 12 块怎么来的？** 答：L = 12、L_E = L_D = 6；固定 2 圈省掉第一圈解码器 = 2 × 6 + 6 = 18 块（原本 2 × 12 = 24）；MoL 每 token 1 遍编码 6 块 + 解码 6 块 = 12 块；预填充 Hybrid-2 为 2L_E = 12。
4. **问：为什么 re-proj. 比 shared 好，而不是"参数越多越好"的反例？** 答：shared 与 re-proj. 的 CE 差 0.009–0.018，而 self 与 re-proj. 参数量相同、CE 也差 0.015–0.021；收益来自按层从 z^r 独立读取记忆的表示解耦，不是参数量。
5. **问：1.7× 到底是不是"训练快 1.7 倍"？** 答：不是。1.7× 是 token 效率（232.8B 追平 400B 验证 CE）；训练 FLOPs 为 2.01×、GPU 小时 1.99×；等 FLOP 下是否更快论文明确说需要专门退火到底实验，尚未报告。
6. **问：400B 结果里 U-MoLT 在 700M 的 PPL 比 MoLT-R 略差，为什么还选 U-MoLT？** 答：700M 平均 PPL 14.86 vs 14.84（差 0.02），准确率 59.1 vs 59.2（差 0.1）；但 MoLT-R 固定 N 圈需 N 倍预填充/解码与 N 倍持久 KV，U-MoLT 支持单遍解码与近似非循环延迟（996.6 vs 1,000.6 ms），是工程折中。
7. **teach-back 任务：** 让听众用自己的话画出 MoLT-KV 在 (r, l = 2, t = 3) 的可见性网格（记忆 j = 0,1,2 ✓、j = 3 ✕；局部 k = 0,1,2 ✓），并当场算 5 个来源的 softmax 权重；若说不出 j = 3 为什么被划掉，回到 F2 重讲。

### 常见误解卡

- "MoL 把多圈压成一层" → 错：计算转移到了前缀记忆，块深度仍为 L，Eq. (9) 展开仍是 (t−j+1)L_E+L_D。
- "MoL-Hybrid 等于 MoL" → 错：Hybrid 先在提示上并行 k 圈。
- "1.7× 是算力加速" → 错：是 token 效率；训练 FLOPs 2.01×。
- "MoLT-R 和 U-MoLT 差不多，随便选" → 错：MoLT-R 只有固定 N 圈，延迟接近翻倍（1.9768 vs 1.0006 s）。

### 外部来源与检索记录

- 本次准备未做外部网络检索；所有数字、公式、设置与限制均来自原始 PDF（`papers/arxiv-2611.34923.pdf`）及其中引用的设置描述；归档博客 `2026/articles/VyqiXC2QMDbMuyhWEe2LsQ.md` 仅用于锁定选题，未用其数字。
- 标注为 `[讲者推断]` 的内容：为什么现在（GQA/KV 缓存、QK-norm、loop forcing、OLMo3 等基线成熟）、直觉解释（严格三角去边的因果直觉）、所有玩具数字（按 Eq. 5/11/12 与表格构造）与代价权衡解读。
- 未验证项：代码仓库是否已发布及许可证、融合 MoLA kernel 实现与显存布局、400B 下解码器 KV/深度放置的消融、MoL 解码模型的下游质量、等算力退火到底运行。

### 教学可视化选择（证据 → 图 → 实现）

| 证据 | 图 | 类型 | 说明 |
| --- | --- | --- | --- |
| Fig. 1 / Table 1 | `fig1-overview-{zh,en}.svg` + `src-fig1-molt-family.png` | 重绘四列总览 + 原文裁剪 | 四列对比循环输入、可读来源、同位置依赖、解码遍历、定位；英文版用于 PPT 底图 |
| Fig. 3 + Eq. 2–5 + Prop. 1 | `fig3-loopkv-mechanism-{zh,en}.svg` + `src-fig3-attention-visibility.png` | 重绘 + 原文裁剪 | 面板 A 可见性网格（j = 0,1,2 ✓、j = 3 ✕；k = 0,1,2 ✓）；面板 B 三角稳定表（T = 5，r ≥ t+2）；面板 C softmax 玩具表（Σexp = 14.193，Σw = 1.000） |
| Table 2 + Tables 4,5,7,10 | `fig2-evidence-{zh,en}.svg` + `src-fig2-quality-efficiency.png` | 重绘 + 原文裁剪 | 面板 A 组件阶梯（3.318→3.273）+ 实验设计框；面板 B 400B 账本；面板 C 延迟柱状（1.0006/1.9801/0.9966 s） |
| Fig. 4 + Eq. 6/11/12 + Table 2 第 15–32 行 + Table 12 | `fig4-umolt-ablation-{zh,en}.svg` + `src-fig4-umolt-architecture.png` | 重绘 + 原文裁剪 | 面板 A 编解码数据流；面板 B 六组解码器 KV 三连点图；面板 C 块遍历 24/18/12 与 KV 单位 24/36/48 玩具 |
| Fig. 5（Qwen CT） | `src-fig5-qwen-ce-trajectories.png` | 原文裁剪 | 11 域 CE 轨迹与追平加速标注 |
| Fig. 6/7/8（700M/400B 效率与逐域） | `src-fig6-token-efficiency.png`、`src-fig7-per-domain-ce.png`、`src-fig8-downstream-bpb.png` | 原文裁剪 | Fig. 6 双边训练/验证 CE；Fig. 7 11 域轨迹；Fig. 8 11 基准 BPB |

配色语义（MD/SVG/PPT 一致）：背景 #f8fafc、正文 #0f172a、弱化 #475569、蓝 #2563eb（循环 KV / U-MoLT）、青 #0d9488（局部 KV / MoLT-R）、橙 #ea580c（上一圈记忆 / 循环 KV）、紫 #7c3aed（解码器 KV / 反馈启动）。生成的 4 个英文 SVG 均经无头 Edge 以独立临时 profile 渲染为 2560×1440 PNG 用于 PPT 嵌入；中文/英文 SVG 均做过 1.5× 视觉复核（无溢出、无遮挡）。

## 分层 Deck 计划

核心收获：① 循环 Transformer 的瓶颈是圈间接口：MoLA 让序列/记忆 KV 与深度 KV 共享一个 softmax，并用"嵌入重启 + 记忆 KV 只读 j < t"删掉同位置跨圈边，使递推严格三角化、单遍 MoL 解码精确（T = 5 时 10 遍变 5 遍）。② U-MoLT 把解码器搬出反馈回路并按层从 z^r 投影 KV，跳过未用遍历：每步块数 24→18（固定 2 圈）→12（MoL），S 规模延迟由 1.9801 s 回到 0.9966 s（对 OLMo3 1.0006 s）。③ 400B token 下三个尺度质量全胜（+2.5/+1.4/+2.1 分），700M 用 232.8B token 追平 OLMo3 400B（1.7× token 效率），但训练 FLOPs 2.01×、等算力对照缺失。

主线：12 页（slide 1–slide 12，15分钟；每页约 70–90 秒，slide 1 与 slide 12 各 45 秒）。

- slide 1 封面：标题、三个大数字（1.7× token 效率；996.6 vs 1,000.6 ms；3.273 最佳 CE）、可信来源标识。
- slide 2 前因后果：循环 Transformer 的两笔账（免费深度 vs 串行与 KV 成本），四变体一图（嵌入 fig1-overview-en.png），抛出"跨圈传什么"。
- slide 3 问题现场：F1/F2/F3 与可见性网格（嵌入 src-fig3-attention-visibility.png），贯穿例子 S 规模 / T = 5 / t = 3。
- slide 4 核心洞察：MoLA 单一 softmax + 家族总览（嵌入 src-fig1-molt-family.png），口算 0.521/0.191/0.191/0.070/0.026。
- slide 5 机制 A：MoLT-KV 重启 + 严格前缀 + loop forcing + 三种解码排程（嵌入 fig3-loopkv-mechanism-en.png），10 遍 vs 5 遍。
- slide 6 证据 A：接口阶梯与消融（嵌入 fig2-evidence-en.png Panel A），3.318→3.299→3.284→3.273；Table 6 ΔCE 保持；实验设计框。
- slide 7 机制 B：U-MoLT 编解码拆分与解码器出回路（嵌入 src-fig4-umolt-architecture.png），2L_E = L = 12，18 块 vs 24 块。
- slide 8 消融 B：解码器 KV 三选一 + 块/KV 玩具（嵌入 fig4-umolt-ablation-en.png），24/18/12 块与 24/36/48 KV 单位；re-proj. 6/6。
- slide 9 主账本：400B 三个尺度质量 + 雷达/柱状（嵌入 src-fig2-quality-efficiency.png），Tables 4/5 关键行。
- slide 10 Token 效率：232.8B 追平 400B（嵌入 src-fig6-token-efficiency.png），Table 10 均值行，训练代价（Table 11 摘要）。
- slide 11 延迟账本：Table 7 精简原生表格（1.0006/1.9801/0.9895/1.0066/1.4675/0.9966 s），MoL 与 Hybrid 区别，纯 MoL 长提示退化。
- slide 12 收束与边界：三句话 + 三个可证伪问题 + 最大缺口（等算力退火到底、规模止于 3B MoE）。

追问备份：2 页（slide 13–slide 14，主线结束后备用）。

- slide 13 追问备份 B1：Qwen3.5-0.8B 100B 继续预训练（嵌入 src-fig5-qwen-ce-trajectories.png + Table 8 精简三行），CT1/CT2 差异与 28-token 依赖。
- slide 14 追问备份 B2：代价账与细节（原生表：Table 11 成本、Table 3 循环权重、Table 9 变体速查、Table 13 记忆对象），回答"到底贵多少、怎么选"。

课后附录：1 页（slide 15）。

- slide 15 课后附录：逐域与下游证据（嵌入 src-fig7-per-domain-ce.png 与 src-fig8-downstream-bpb.png）+ 复现清单与证据锚点表（Table 2/4/5/7/10/11/12 页码）。

幻灯片备注规则：每页备注 ≥ 40 字符，均包含 `Board order`（板书顺序）、`Check question`（检查题）、`Teach-back`（回讲任务）；方法/证据页均含嵌入图或原生表格。视觉披露：无法做整页幻灯片渲染预览，见"校验与复现记录"。

## 五角色审阅

| 角色 | 位置 | 问题 | 修改/已落实 |
| --- | --- | --- | --- |
| 学弟（基础较差） | MD 第 5、7 节；slide 3、5 | 问题：分不清"记忆 KV 只读 j < t"与"同一圈可以读自己位置（含自身 KV）"为什么不矛盾；也不知道"深度 KV"与"KV 缓存"差别。 | 已落实：第 5 节先定义术语（深度 KV 沿层轴、记忆 KV 沿序列轴）；fig3 面板 A 用可见性网格标出 j = 0,1,2 ✓、j = 3 ✕、局部 k = 0,1,2 ✓；slide 3、5 的检查题要求当场说出被划掉的原因；T = 5 时 10 遍 vs 5 遍便于手算。 |
| 导师 | MD 第 11 节；REVIEW 费曼蓝图；slide 12 | 问题：容易把贡献讲成"又一个高效注意力"；需要区分机制新意（接口选择 + 严格三角 + 解码器省略）与工程技巧（MoL-Hybrid），并给出可检验的后续研究问题。 | 已落实：第 11 节改为三句话收束并列出三个可证伪问题（等 FLOP 退火到底、深度放置规模化、纯注意力骨干上的严格仅交叉解码器）；REVIEW 论证图把 C1–C5 与 C6–C8 分开记账。 |
| UI 设计师 | slide 1–15；SVG；MD 表格 | 问题：32 行 Table 2 与四张主表塞进主线会造成认知过载；部分原始图（Fig. 2 雷达）信息密度高、颜色语义不统一。 | 已落实：主线只保留 3 个核心收获与 6 个数字锚点，32 行表与完整 Tables 4/5/7/10/12/13 移入附录与 backup slide 14；每张英文 SVG 渲染为 2560×1440 PNG 嵌入对应机制/证据页；统一四色语义（蓝循环 KV、青局部 KV、橙上一圈记忆、紫解码器 KV）；每个方法/证据 slide 标题间构成因果链，且都有嵌入图或原生表格。 |
| 原作者 | MD 第 7、8、9、10 节；REVIEW 论证图 | 问题：① 正文写解码器 re-proj. 对 self 的 CE 收益为 0.014–0.021，但按 Table 2 舍入行计算为 0.015–0.021；② Table 2 是 S 规模单种子（11），不能把 0.001–0.006 写成定论；③ 1.7× 是追平 token 不是追平 FLOPs，论文未做等算力退火到底运行；④ 目录称"开源可复现"，但 PDF 只说"will release"，且无许可证声明；⑤ MoL 解码模型没有下游评测。 | 已落实：第 8 节明确标注"表值 0.015–0.021 / 正文未舍入 0.014–0.021，差 0.001 口径"；第 7、8、10 节统一标"单种子、仅 S 规模、无方差、描述性"；摘要与第 9.7、10 节并列写出 2.01× FLOPs 与 198.9B 中段限定，并在第 11 节问题 1 设为可证伪实验；元信息与第 10 节标代码/许可证"未确认"；第 10 节第 7 条明确"MoL 解码模型未做下游评测"；slide 12 备注把等算力缺口列为最大未决问题。 |
| 备课老师 | REVIEW 费曼蓝图；slide 备注；MD 第 5–8、11 节 | 问题：讲机制时容易直接念公式，缺可手算例子；听众可能误以为"MoL 压缩层数""Hybrid 等于 MoL""1.7× 是算力加速"；缺回讲检验。 | 已落实：所有玩具可手算并写进 MD、SVG、PPT（softmax 权重 0.521/0.191/0.191/0.070/0.026；T = 5 稳定 r ≥ t+2；块数 24/18/12；KV 单位 24/36/48；深度占比 21 / 24,576 ≈ 0.085%）；误解卡列出三条并逐条纠正；每页备注含 Board order / Check question / Teach-back，REVIEW 给出 7 道检查题及参考答案；slide 4 与 slide 5 各留一个当场口算检查题。 |

## 校验与复现记录

- 双语 MD 十进制多重集自检（模拟 validator 规则：去 URL 与图片/文件路径后匹配 `(?<![\w./-])\d+\.\d+(?![\w./-])`）：`node .tmp-molt/check.mjs` 输出 `CJK in EN: false`，无 DIFF（EN 与 ZH 均 1208 个十进制匹配，键计数逐个一致；初检的 11 个差异均为英文句末裸小数被正则排除或中文补充句，已通过"小数后加词"与补齐两端句子修正）。
- 校验命令：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/AI Infrastructure/MoLT"`
- 校验结果（2026-12-15 交付后复跑，同一命令）：`Summary: 0 failure(s), 1 warning(s)`，唯一警告为 `WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced`。其余全部 OK：双语 MD 无 CJK 且链接/表格/派生算式通过、`bilingual decimal multisets match`、8 张源图与 4 对双语 SVG 计数通过、`MoLT-sharing.pptx: 12 embedded media file(s)`、`15 slides, 15 notes pages, 15 teaching-guided notes`、`REVIEW.md: 论证图 has 8 traceable claim(s)`。
- 幻灯片统计：`MoLT-sharing.pptx` 1,871,569 bytes，1280×720 原生 15 页（0 起索引 0 至 14，对应 12 主线 + 2 追问备份 + 1 课后附录，与"分层 Deck 计划"逐页对应）。ZIP 实测：`ppt/slides/slideN.xml` 15 个、`ppt/notesSlides/notesSlideN.xml` 15 个（validator 判定 15 条含 Board order / Check question / Teach-back 的教学型备注，逐页解包二次核验 15/15 通过，备注长度 273–541 字符）、`ppt/media/` 12 个 PNG、`ppt/charts/chart1.xml` 1 个 + `ppt/embeddings/Microsoft_Excel_Worksheet1.xlsx`（图表数据可编辑）、原生表格 9 张（`<a:tbl>` 计数）、`<p:pic>` 12 个。12 个 media 与素材按字节数一一对应：4 张 2560×1440 英文 SVG 无头渲染（merged1/4/5/7 = fig1-overview / fig3-loopkv / fig2-evidence / fig4-umolt-ablation）+ 全部 8 张原文裁剪（merged2/3/6/8/9/10/11/12 = src-fig3/1/4/2/6/5/7/8）。占位版 1 页 PPTX 已在 `begin_deck` 前移至 `.tmp-molt/placeholder-1slide.pptx`。
- Office MCP 回执（`Presentations:pptx`，未调用任何用户交互式 PowerPoint/Office/WPS 实例）：`check_deck` @ revision 29 → `delivery.status = complete`、`issueCount = 0`、`auditSummary = {status: needs_review, checkedPageCount: 15, affectedPageCount: 15, messageCount: 21}`，21 条全部为可读性 advisory（13–14pt 段落文本、10–11pt 表格单元格、图表小标签），阻塞性重叠为 0：slide 7 的表头/正文重叠与 slide 13、14 的表格/页脚重叠已通过 `findReplace` 收敛文案与 `setTableRowHeight`（30px / 28px 行高）清除；`save_document` @ revision 29 → `revision 30`、`dirty = false`、`slideCount = 15`、`saved = true`、`validation = "saved-file-reopened; visual-review-not-performed"`、`delivery.status = complete`、`issueCount = 0`。
- 可读性披露：4 张英文 SVG 渲染按 1280px 设计宽生成，嵌入后显示宽度约为设计宽的 59%，其中 9–13px 的小标签换算到页面上约 5–8px；承载数值的结论（CE、token、延迟、成本比）同时以原生文本与原生表格呈现，不依赖图内小字。此项与下条视觉披露一并计入 `WARN [VISUAL]`。
- 视觉披露：full-slide visual preview not performed（无安全的整页幻灯片渲染器；仅对 4 组中英 SVG 与 8 张裁剪 PNG 做了 1.5× 视觉复核，并对英文 SVG 做无头 Edge 2× 渲染嵌入 PPT；因此校验器预期保留 `[VISUAL]` 警告，属诚实披露）。
- 清理记录：交付前用 PowerShell 命令行过滤 `Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'tmp-molt' -and $_.Name -match '^(msedge|chrome|chrome_proxy|msedgewebview2|POWERPNT|wps|et|wpp|node)\.exe$' }` 复查，结果为 `NO_TASK_OWNED_BROWSER_OR_OFFICE_PROCESS_MATCHES`（本轮英文 SVG 直接复用上一步已产出的 2560×1440 渲染，未新建无头浏览器；命中的仅有查询命令自身的 shell/powershell 进程，未被终止），因此无需 kill；随后整体删除 `.tmp-molt/`（含 21 个 `edge-*` 临时 profile、`render/`、`pages/`、`review/`、`placeholder-1slide.pptx`、`check.mjs`、`gen-*.mjs`、`molt.txt`/`raw.txt` 与本次 ZIP 核验目录）。本主题目录下的 `.qoder-office-pptx-locks/`（空）与仓库根目录的 `bak/` 未触碰，任何用户交互式 Edge/Office/PowerPoint/WPS 会话未被调用或终止。

## 交付校验清单

- [x] `MoLT-zh.md` / `MoLT-en.md` 存在；EN 无 CJK、链接/表格/派生算式与双语十进制多重集校验通过（本轮未改动，保持已通过状态）
- [x] `REVIEW.md` 五角色审阅、论证图（8 claims）、类型路由（新机制/新模块）、分层 Deck 计划（12 主线 + 2 备份 + 1 附录）完整
- [x] 8 张原文裁剪 + 4 对双语 SVG 成对且全部被引用；数字全部来自 `papers/arxiv-2611.34923.pdf`（`.tmp-molt/molt.txt` 抽取文本），未新增原文之外的能力或数值
- [x] `MoLT-sharing.pptx`：15 slides、12 embedded media、15 notes pages、15 条含 Board order / Check question / Teach-back 的教学型备注（ZIP 解包计数与 validator 一致；12 media = 4 张 2560×1440 英文渲染 + 8 张原文裁剪，按字节数与素材 1:1 对应）
- [x] 原生对象：9 张原生表格（slide 9 三尺度、slide 10 Table 10 成本、slide 11 Table 7 延迟精简、slide 13 Table 8、slide 14 Tables 11/3/9/13 共 4 张、slide 15 证据锚点表）+ 1 张原生 bar 图表（Table 7 总延迟，含嵌入 XLSX 数据源）；每个方法/证据页都有嵌入图或原生表格，无"整页截图假页"
- [x] Office MCP `Presentations:pptx`：`check_deck` @ revision 29 → delivery complete / issueCount 0 / 21 条 advisory（无阻塞重叠）；`save_document` @ revision 29 → revision 30、dirty=false、slideCount=15、saved=true；全程未调用用户已打开的 PowerPoint/Office/WPS
- [ ] 整页视觉预览：未做（full-slide visual preview not performed），已在 REVIEW、渲染缩放披露与 validator `WARN [VISUAL]` 中显式披露，未声称做过
- [x] 语义校验：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/AI Infrastructure/MoLT"` → `Summary: 0 failure(s), 1 warning(s)`（唯一 warning 为 `WARN [VISUAL]`）
- [x] `.tmp-molt/` 及 18 个临时 Edge profile 已清理；PowerShell 命令行过滤确认无任务自有浏览器/Office 进程存活；`.qoder-office-pptx-locks/`、`bak/` 保留

## 原生公式注入（OMML）

- 触发：用户要求把 deck 内的伪公式文本（Unicode/TeX 风格上下标）全部转为 Microsoft 原生公式对象；本主题属于 RECON 试点验证后的批量铺开。起点 `deck-guard`：15 slides、原生公式 0、伪公式 run 16（CLEAR；注入后本 deck 永久转为 OOXML 工作流，本轮全程未调用任何 office MCP 写入 / `save_document`，未启动 PowerPoint/WPS）。
- 映射文件：本目录 `math-map.mjs`（结构与注释风格复制 RECON 试点）。备份 `MoLT-sharing_bak_1.pptx`（原不存在，使用 _1）。
- 已转换（按 XML 文件名，括号为放映页）：
  - `slide6.xml`（第 4 页）3 条：`e(x_t)`（MD zh:123 Eq.2）、`j < t`、`0 ≤ k ≤ l`（MD en:125 k≤l + zh:58 层从 0 计）；
  - `slide7.xml`（第 5 页）4 条：`r ≥ t+2`、`z_t^r`（MD zh:70/en:144）、`s ≥ m+2`（Cor. 2）、Toy 卡 `r ≥ t + 2`；
  - `slide11.xml`（第 8 页）4 条：`≤ 2L_E + L_D = 18`、`(t − j + 1)L_E + L_D`（MD en:227 Sec. B.1）、`T = H_kv = h = 1`（Eq. 11 归一化，MD zh:76/231）、`L = 12, L_E = L_D = 6`（MD zh:221/233）。
  - 合计 11 个 `<m:oMath>`；3 个宿主 shape 各包一次 `mc:AlternateContent`（Choice 带公式、Fallback 保留改写前原文）。
- 刻意保留为文本（`math-map.mjs` 头注释同步记录）：
  - 引用与模型名标签：`Prop. 1`、`Cor. 2`、`U-MoLT`/`MoL`/`MoLT-KV`；
  - 纯算术玩具行：`7.389 · 2.718 · 2.718 · 1.000 · 0.368; sum = 14.193`（MD zh:106）、`T = 5`、`2 × 5 = 10`、`1 × 5 = 5`；
  - 正文内裸符号提及：`L_E layers`（试点先例 D_i/B_i/N_i）；`z*` —— MD 从未写出 z-star 记号，转换它等于背书 deck-only 公式，保留；
  - 数值与占比：`21 pairs vs 24,576 sequence pairs ≈ 0.085%` 及 24/36/48/24 计数；
  - TeX 风格花括号两处：`slide6` 段内 `z^{r-1}` 与 `slide10`（第 7 页）`z^r = Norm(X^{r,L_E})`。`{` `}` 在 asciiFold 中存活（脚本只剥 `() |^_/`），用真实 sSup 吞掉花括号必触发 Choice/Fallback drift 审计（DO NOT INSTALL），保留字面 `{}` 则公式框里原样渲染伪文本，违背任务目标；共享脚本在批量并行期不可修改，故两处保持原文，工具摩擦如实记录；
  - `slide17.xml`（第 14 页附录）全部 9 条候选位于 `<a:tbl>` 表格单元格：math-inject 只包 `<p:sp>`（包 graphicFrame 会静默丢形状，参考 §5），现工具链无法注入，全部保留。
- 验证命令与结果尾部：
  - 干跑 `math-inject.mjs --deck ... --map ...` → `OK slide6 eqs=3` / `OK slide7 eqs=4` / `OK slide11 eqs=4`，`xml well-formed: all 75 parts`，无 `!!`；
  - 测试副本 `--out $TEMP/molt-test.pptx` → `wrote ... (1717921 bytes, read-back verified, 11 equations)`；副本 `--verify` → `no prose drift between Choice and Fallback`；
  - `--install --backup .../MoLT-sharing_bak_1.pptx` → `installed over .../MoLT-sharing.pptx; backup at ..._bak_1.pptx; equations now on disk: 11`；
  - `deck-guard` → `native equations: 11 (6:3 7:4 11:4); mc:AlternateContent groups 3, fallback-blank 0`，`HARD BLOCK`（今后禁止对本 deck 做 MCP 写入）；
  - `pptx-zip.mjs verify` → `verified 106 entries, 15 slides, 12 media`；
  - 安装后 `--verify` → `equations per slide: slide6=3 slide7=4 slide11=4 / no prose drift between Choice and Fallback`；
  - `math-proof.mjs --out .tmp-eqproof/molt --per-sheet 6` → `11 native equation(s) across 3 slide(s) -> 2 sheet(s)`，`empty-flatten equations: none`。
- 证明 PNG 已逐张人工目检（`.tmp-eqproof/molt/math-proof-1.png`、`math-proof-2.png`）：11 条结构全部正确 —— `e(x_t)` 圆括号内 x 带下标 t；`j < t`、`0 ≤ k ≤ l`、`r ≥ t +2`、`s ≥ m +2` 关系符齐全；`z_t^r` 双上下标落位；`T = H_kv = ℎ =1`、`L =12, L_E = L_D =6`、`≤ 2L_E + L_D =18`、`( t − j +1 )L_E + L_D` 的下标、减号与括号无缺字。
- 版式披露：proof PNG 是浏览器内由盘上 OMML 经独立解析器重排，只证明公式内容与结构；本机无 headless PPTX 渲染器，第 4/5/8 页 13–14pt 卡片注入后行高是否被顶出边界未经逐页渲染验证，请在 PowerPoint 中眼看这三页。
- 残留伪公式 run 16 → 12：9 条 slide17 表格 + slide6 数值玩具行 + slide10 花括号行 + slide11 数值半句；另 `slide6` 段内 `z^{r-1}` 属花括号类，扫描器 caret 规则不匹配 `^{` 故不再报，仍为伪文本。

<!-- baseline: slides=15 media=12 eqs=11 notes=15 -->


## 原生公式第二轮：花括号伪 TeX 补注入（2026-12-18）

- 触发：全批次排查发现第一轮把 `z^{r-1}` 与第 10 页整页判为"不可转"，理由是 `math-inject.mjs` 的 `asciiFold` 只剥 `() |^_/`，花括号留在折叠串里，真下标会触发 Choice/Fallback 吞字告警。该前提已过期：脚本第 177 行现在剥 `[(){}|^_/]`，`X^{r,L_E}` → `m:sSup` 与 Fallback 原文折叠后完全一致。
- 做法是**从 `_bak_1` 重建**而不是原位补打：已注入的段落再跑一次会命中 `!! already injected`，花括号伪文本会永久留在盘上。重建前先证明无损——用第一轮映射跑 `_bak_1` 得 `slide6=3 slide7=4 slide11=4`，与现场 deck `6:3 7:4 11:4` 逐 part 哈希**完全相同（changed parts 0）**，说明第一轮之后没人手工改过这页，重建不会覆盖谁的编辑。
- 新增 16 条（11 → 27）：第 6 页两条 bullet 的 `z^{r-1}`、`j ≤ t`、`0 ≤ k < l`；第 10 页四段全部（`L_E`/`L_D` 参数标签、`z^r = Norm(X^{r,L_E})`（Eq. 5）、`Y^{r,0} = X^{r,L_E}`（Eq. 6）、`z^r`、`j ≤ t`、toy 账本 `L = 12` / `L_E = L_D = 6` / `2 L_E = L = 12`）。第 10 页原先一条公式都没有，`L_E` 这类裸下标在第一轮按"正文裸符号"保留；同页现在有真公式，按参考文档"同页已有公式则参数标签一并转"改判，避免一页两种体例。
- 保持纯文本（理由已写进映射头）：第 6 页 softmax toy `7.389 · 2.718 · …; sum = 14.193` 与 `7.389 / 14.193 = 0.521`（纯算式，同 VideoJev `0.6 + 2.6 + …` 判例）；第 7 页 `(T = 5)`、`2 × 5 = 10`、`z*`（MD 从未写出 z-star，转了等于替 deck 造公式）；第 10 页 `(2 × 6 + 6) vs 24 (2 × 12)`；第 11 页 `21 pairs vs 24,576 … ≈ 0.085%` 与尾部计数；第 17 页附录 **9 条全部在 `<a:tbl>` 单元格内 → 未做（表格内）**，注入器只包 `<p:sp>`。
- 验证尾巴：dry run `xml well-formed: all 75 parts`、无 `!!`；`--verify` `no prose drift between Choice and Fallback`；`deck-guard` `native equations: 27 (6:7 7:4 10:12 11:4); groups 6, fallback-blank 0, empty OMML argument groups 0`；`pptx-zip verify` `106 entries, 15 slides, 12 media`；对备份逐 part 比对 `changed parts (4)` = 恰好 `slide6/7/10/11`，条目顺序一致，其余 102 个 part 字节不变；`pseudo-formula runs 12 → 11`。
- `math-proof.mjs` 出 4 张（27 条，`empty-flatten: none`），逐张看过：`𝑧^𝑟 = Norm(𝑋^{𝑟,𝐿𝐸})` 的"上标里套下标"层级正确（若写成先下标后上标会塌成 `XrLE` 并伪造漂移），`𝑌^{𝑟,0} = 𝑋^{𝑟,𝐿𝐸}`、`2𝐿𝐸 = 𝐿 =12`、`𝑇 = 𝐻_{𝑘𝑣} = ℎ =1`、`0 ≤ 𝑘 < 𝑙` 全部齐字。
- 仍无法证明：本机没有 headless PPTX 渲染器，proof sheet 是浏览器重排，**不能证明公式没把 12–14pt 卡片行高顶开**。请在 PowerPoint 里眼看第 6 页（两条 bullet 各 3–4 个公式）、**第 10 页（本轮新增 12 条，最密）**、第 11 页。
- 回滚：`cp MoLT-sharing_bak_1.pptx MoLT-sharing.pptx`（`_bak_1` 仍是第一轮之前的原始包，本轮未新增备份文件）。

## 配图素材里的公式也要排版：SVG MathJax 注入 + deck 换图（2026-12-18）

- 触发：deck 的原生公式做完后，**配图**仍是 `<text>` + Unicode 伪上下标（`Y^{r,0} = X^{r,L_E}`、`L = 12 -> L_E = 6`、`2L_E + L_D = 3L/2`），在图里读起来就是坏掉的 TeX。参考文档 §3 明确禁止这种写法，要求用 `svg-math.mjs` 把 MathJax 的真排版嵌进 SVG。只改"数学怎么画"，版面、配色、数字、措辞一律不动。
- 映射：新建 `svg-math-map.mjs`（**没碰** `math-map.mjs`，那是 deck 注入的另一条流水线）。`formulas` 中英共用，两版图不可能在数学上跑偏；每条 TeX 逐字取自 `MoLT-zh.md` / `MoLT-en.md` 里的 `$...$`（Eq. 2–5、9–12 与第 8 节拆分/深度段），没有一条是新写或"顺手改好"的。
- 注入结果（改写行数 / MathJax 块 / 悬空引用）：`fig1-en 9 / 9 / 0`、`fig1-zh 12 / 15 / 0`、`fig3-en 16 / 26 / 0`、`fig3-zh 16 / 26 / 0`、`fig4-en 22 / 35 / 0`、`fig4-zh 22 / 35 / 0`，六个文件都报 `flat math text left: 0`、无 `!! no match`、无歧义命中。
- 收尾普查：`fig*.svg 8 | MathJax-injected 6 | leftover data-math markers 0 | still carrying flat math text: 0`。但 `--survey` 看不见 `<tspan>` 里的内容，所以另写脚本把"注入后仍以纯文本画出的伪数学节点"逐条列净：fig3/fig4 双语 **0 条**，fig1 剩 9 条 = 1 条竖排边标签（节点带 `transform="rotate(...)"`，注入器会丢掉 transform，标签会躺平）+ 8 条两 `<tspan>` 的换行正文（注入器把节点重排到**一条基线**，换行会丢、下一行会撞）。这 9 条是工具边界，不是漏判，`fig2-evidence-*.svg` 本来就 0 处伪数学。
- 第一轮范围判窄了（把 `>90` 字符的行一律当"副标题不注入"），复查后按协议**从备份还原重打**而不是二次注入：`cp .tmp-eqproof/molt/svg-orig/*` 回去并 `cmp` 证明逐字节一致，再跑**一次**补全的映射，多出 12 个单行节点 —— fig3/fig4 双语副标题（`z_t^r=F_t(x_t,z_{<t}^{r-1})`、`r\ge t+2`、`X^{r,L_E}`、`j\le t`）、fig3 双语 panel A 的"记忆 KV 来自 z^{r−1}"与因果链 ③④ / 反事实三行、fig1-zh 两条放得下一行的正文（同一句在 en 版被排成两行 `<tspan>`，故 en 无法注入，两版图此处体例不同是工具所致）。
- 版面用 `--verbose` 逐行核对宽度，最长的几条：fig4-en 副标题 `1044.0px from x=30`、fig3-en `859.1px`、fig4-zh `827.9px`、fig1-zh `memFrom 219.5px from x=670`（面板 c 可用宽 ~260px）—— 全部不越画布、不压相邻面板。
- 渲染：`--shot --scale 2` 出 2560×1440，与 deck 里现有 PNG 同尺寸同比例。六张逐张看过：公式基线与周围正文齐平、无重叠、无裁切、颜色/字号沿用节点原属性、中文版 CJK 完好、英文版注入片段内无 CJK 与全角（脚本查过）。
- **deck 对应关系**：这个包的 media 叫 `mergedN.png` 而不是 `imageN.png`，`svg-math.mjs --match` 在 418 行崩 `Cannot read properties of null (reading '1')`（排序正则只认 `image(\d+)`）。改用像素比对：从 `_bak_2` 抽出每个 part，与**未改动前**的 SVG 渲染比 —— `merged1↔fig1-en meanAbs 0.005（0.02% 像素）`、`merged4↔fig3-en 0.088（0.29%）`、`merged7↔fig4-en 0.115（0.34%）`，其余候选 meanAbs 19–22。这同时证明"哪张图在 deck 里"和"这套渲染器能逐像素复现 deck 现成素材"，所以新 PNG 是等价替换。`merged5` = fig2-evidence-en（本轮未动），`merged2/3/6/8/9/10/11/12` 是论文原图裁图；deck 只用英文版配图，中文版 SVG 只随 markdown 发布。
- 换图只动 media 字节：`cp MoLT-sharing.pptx MoLT-sharing_bak_2.pptx`（两边 SHA1 `e5dda721…` 相同）→ 三次 `pptx-zip.mjs replace`，**每张图只换一次**：`merged1 305792→304488`、`merged4 367418→400528`、`merged7 340343→385882`。全程未启动 Office。
- 验证尾巴：`pptx-diff --before _bak_2 --after deck` → `entries: 106 vs 106 | order identical: true | byte-identical parts: 103/106 | changed parts (3)` 恰为那三个 media；换完再 `get` 出来 `sha1sum` 与 `new-fig{1,3,4}-*-en.png` **逐字节相同**。`pptx-zip verify` `106 entries, 15 slides, 12 media`。`validate-sharing --topic` 换前后完全一致：`OK: EQ … 27 native equation(s) on slide(s) 6=7 7=4 10=12 11=4`、`OK: BASELINE … (slides=15 media=12 eqs=27 notes=15)`、`Summary: 0 failure(s), 3 warning(s)`（两条 EQ + 一条 VISUAL，文字未变）；`deck-guard` 仍报 27 条原生公式、`pseudo-formula runs: 11` —— deck 文字一个字没动。
- 像素改动量（deck 原图 vs 新图，全图 368 万像素）：fig1-en 0.36%、fig3-en 1.68%、fig4-en 2.42%、fig1-zh 0.54%、fig3-zh 1.39%、fig4-zh 2.19%，即只有数学字形那几处像素变了。
- 仍无法证明：本机没有 headless PPTX 渲染器，上面是"浏览器重排 PNG"的比对，**不能证明 PowerPoint 自己的图片缩放/锐化管线不会让 2× 图在放映时发虚**。请在 PowerPoint 里眼看第 3、7、11 页（依次为 fig1/fig3/fig4-en）。
- 回滚：`cp MoLT-sharing_bak_2.pptx MoLT-sharing.pptx`；SVG 原件在 `.tmp-eqproof/molt/svg-orig/`，改前改后的 2× 渲染都在 `.tmp-eqproof/molt/`。

- **工具后续（同日，主会话）**：`svg-math.mjs --match` 的排序正则已修（`image(\d+)` → 取部件名里任意数字，另加只比对 `.png` 部件），现在本包能直接跑通并复核本轮结论：`merged1.png = fig1-overview-en.svg @2x bytes identical`、`merged4 = fig3-loopkv-mechanism-en`、`merged7 = fig4-umolt-ablation-en`，`merged5` 仍是未排版的 `fig2-evidence-en`（本轮 0 伪公式，故不动）。`--survey` 同时新增 `not typesettable by this script (rotated transform or multi-<tspan> line)` 一栏，把上文那 9 类行显式列出来（本包现在报 `fig1-overview-en 2`、`fig1-overview-zh 1`、`fig3-loopkv-mechanism-en 1`），不再让 `still carrying flat math text: 0` 掩盖它们。

- **工具后续（同日，主会话，第二轮）**：注入器现已支持 `<tspan x dy>` 折行长句（把父级 `<text>` 摊平成并列 `<text>` 行、逐行按累计 `dy` 定基线，未命中的行原样保留）与 `transform="rotate(...)"`（重排后的行整体套回同一 `<g transform>`），上一轮记为"工具极限"的 8 段折行散文与旋转轴标签因此全部可排。从 `.tmp-eqproof/molt/svg-orig/` 整张重注入后的计数：`fig1-overview-en` 15 lines / 20 blocks / dangling 0 / glued 0，`fig1-overview-zh` 15 / 20 / 0 / 0；`fig3-loopkv-mechanism-en` 补 toy 两行（同一父级 → 1 个部件，29 blocks）；`fig4-umolt-ablation-zh` 补 `x_{t+1}` 项目符号并把 ` →` 两侧普通空格改 NBSP，23 / 36 / 0 / 0。`--survey` 现报 `carrying flat math text: 0 files`、`not typesettable: 0`。
- **deck 换图（本轮）**：`merged1.png ← fig1-overview-en@2x`（304,488→308,097 B）、`merged4.png ← fig3-loopkv-mechanism-en@2x`（400,528→402,771 B）；`merged7 = fig4-umolt-ablation-en@2x` 未受影响。`pptx-diff --before MoLT-sharing_bak_3.pptx --after MoLT-sharing.pptx` → `changed parts (2)`、`order identical: true`、104/106 部件逐字节相同；换图后 `--match` 复核 merged1/merged4/merged7 三张仍与英文配图逐字节相同。`validate-sharing` → `OK: EQ 27 native equation(s)`、`OK: BASELINE slides=15 media=12 eqs=27 notes=15`、`Summary: 0 failure(s), 3 warning(s)`（三条 WARN 均为上一轮已披露的 deck 文本层伪公式、mc:Choice-only 与整页预览缺失）。回滚：`cp MoLT-sharing_bak_3.pptx MoLT-sharing.pptx`。

<!-- baseline: slides=15 media=12 eqs=27 notes=15 -->
