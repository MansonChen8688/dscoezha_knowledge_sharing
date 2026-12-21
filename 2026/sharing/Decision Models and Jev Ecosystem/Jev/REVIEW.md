# Jev 主题 · 备课与审阅记录（REVIEW）

- 主题路径：`2026/sharing/Decision Models and Jev Ecosystem/Jev/`
- 交付物：`Jev-zh.md`、`Jev-en.md`、`Jev-sharing.pptx`、`assets/`（11 张原图裁切 + 4 组中英 SVG）
- 唯一事实来源：`papers/arxiv-2503.23303.pdf`（6 页）、`papers/arxiv-2510.01237.pdf`（4 页）、`papers/arxiv-2507.16806.pdf`（39 页）；产品信息只能来自博客线索 `2026/articles/ynHlQijihuEZ3cqkQtXvrA.md`（外部未验证）
- 主题定位（沿用旧目录范围并经原文核对）：Jev 本身是闭源商业 API，无公开论文与权重；本主题是“Jev 科普教程 + 三篇被引用参考论文”的组合。三篇论文相互独立，全文均未提及或评测 Jev，**不是** Jev 的内部模块、组件或消融项。
- 当前状态：原文清点、论证图、路线、费曼蓝图、Deck 计划、审阅、校验记录已写；Deck 校验回执见文末“校验与复现记录”。

## 原文全量清点

清点方法：对三份 PDF 运行 `pdftotext -layout -enc UTF-8` 逐页提取，并用 `tools/render-pdf-page.ps1`（Ghostscript，220–450 dpi）和 `tools/crop-png.ps1` 渲染关键页做视觉核对。表格数字以高分辨率裁切图核对为准（表 1、表 I–III 等）。以下覆盖矩阵逐页列出三份文档的全部图、表、公式、算法、附录与定性样例，不以“重点页”代替全量。

| 文档 | 页/结构 | 图、表、公式、算法 | 清点结论与用途 |
| --- | --- | --- | --- |
| Paper 1 SalesRLAgent（arXiv:2503.23303，6 页，单作者，2025-03-30 v1） | p.1 摘要/引言；p.2 相关工作；p.3 方法（状态表示、RL 设定、合成数据）；p.4 Table I、Table II 与 90 天部署结果；p.5 Table III 消融、Limitations and Future Work、Conclusion；p.6 参考文献 | 图：无；公式：无独立编号公式；算法：Algorithm 1（Conversion Probability Estimation，p.3）；表：Table I（准确率/AUC-ROC，p.4）、Table II（延迟/吞吐，p.4）、Table III（消融，p.5）；附录：无 | 全量清点完毕。数据为 GPT-4o 合成对话（>1.2M，15 行业，3–27 轮、中位 8 轮，56% 负面）；Table III 各项与满配差值可复算 |
| Paper 2 Confidence-Aware Routing（arXiv:2510.01237，4 页，单作者，2025-09-23 v1） | p.1 摘要/引言；p.2 方法 Eq.(1)–(5)；p.3 Table I、Table II、72 条训练样本与阈值、成本“约 40%”表述；p.4 讨论与局限、伦理、结论、参考文献 | 图：无；公式：Eq.(1)–(5)（p.2）；表：Table I（幻觉检测/误报/F1/成本，p.3）、Table II（F1/Precision/Recall 消融，p.3）；算法：无；附录：无 | 全量清点完毕。训练 72 条（33 高/27 低/12 中），30 epochs，总损失 0.1633；阈值 0.75/0.55/0.35；权重数值未报告 |
| Paper 3 Beyond Binary Rewards / RLCR（arXiv:2507.16806v2，39 页，MIT，ICLR 2026） | p.1–2 引言、Fig.1、Eq.(1)；p.3 预备 Eq.(2)–(7)；p.4 Eq.(8)、Fig.2、Theorem 1；p.5 Eq.(9)–(10)；p.6 训练细节；p.7 Table 1(a)(b)；p.8 Fig.3；p.9 Fig.4 与 4.6 节；p.10 Table 2 与相关工作；p.11 结论；p.12–15 参考文献；p.16–17 App.A 定理证明；p.18–19 App.B 实验设置与数据；p.20 App.C 系统提示；p.21 App.D LLM 使用；p.22–23 App.E Eq.(12)(13)、Fig.5、Fig.6 与玩具臂；p.24 Tables 3–5 App.F；p.25 Fig.7 App.G；p.26–27 Fig.8–10 App.H；p.28 Table 6 App.I；p.29 Table 7 App.J；p.30 Fig.11 App.K；p.31 App.L 全量结果表；p.32 App.M 全量结果表；p.32–39 定性样例与附录续 | 图：Fig.1（p.2）、Fig.2（p.4）、Fig.3（p.8）、Fig.4（p.9）、Fig.5（p.22）、Fig.6（p.23）、Fig.7（p.25）、Fig.8–9（p.26）、Fig.10（p.27）、Fig.11（p.30）；公式：Eq.(1)–(13)；表：Table 1–7（p.7/10/24/24/24/28/29）、Tables 8–15（App.L/M，p.31–32）；算法：无独立算法框（修改 GRPO 流程见 p.6）；证明：App.A pp.16–17 | 全量清点完毕。主实验 Qwen2.5-7B Base，HotpotQA-Modified 20,000 条与 Big-Math 子集 15,000 题；32 响应/提示，有效批 2048，1 epoch；指标 Acc/AUROC/Brier/ECE（10 bins）；评审模型 Llama-3.1-8B-Instruct。原文自述局限见 p.11 结论与 4.6 节 pp.9–10 |
| 博客线索（`2026/articles/ynHlQijihuEZ3cqkQtXvrA.md`，Datawhale 归档） | 介绍 Jev 产品、官方 Score 示例、生态与产业数据、失败模式、对三篇论文的引用 | 图/表/公式：非 PDF，不计入原文全量；关键二手信息：三种原语 Choice/Score/Noul、Score 官方示例、置信度定义、定价与性能数字、“十大形态”列表（实际列出 8 项）、对三篇论文的转述 | 仅作线索和“产品语境”来源；所有产品数字标记为外部补充/未验证；与 PDF 冲突处逐条列出（见 C5） |

**原图裁切资产清单（全部嵌入中英 MD，英文 Deck 选用关键图）**

| 资产文件 | 来源 | 内容与裁切要点 |
| --- | --- | --- |
| `assets/src-fig1-rlcr-fig1-teaser.png` | Paper 3 Fig.1，p.2 | 三联示例：HotpotQA 问题与答案、置信度与校准含义（2230×627，2230 宽） |
| `assets/src-fig2-rlcr-fig2-reward.png` | Paper 3 Fig.2，p.4 | 奖励曲线：RLVR 阶梯 vs RLCR 二次曲线（1990×775） |
| `assets/src-fig3-rlcr-fig3-scaling.png` | Paper 3 Fig.3，p.8 | 测试时扩展：(a) 准确率/加权投票 (b) Brier 随集成规模变化（1845×785） |
| `assets/src-fig4-rlcr-fig5-expected-reward.png` | Paper 3 Fig.5，p.22 | 期望奖励随真实正确率变化：Brier 单调递增 vs Log 先降后升（860×670） |
| `assets/src-fig5-rlcr-fig6-toy-table.png` | Paper 3 Fig.6，p.23 | 玩具臂结果表：RLCR-Brier 34.4%/0.22/0.02 与 RLCR-Log 0%/0.00/0.00（1080×390） |
| `assets/src-fig6-rlcr-toy-outputs.png` | Paper 3 App.E.2，p.23 | 玩具臂两组模型输出样例（含置信度与 -1 弃答行为） |
| `assets/src-fig7-rlcr-fig9-ood-calibration.png` | Paper 3 Fig.9，p.26 | OOD 置信度校准三联图 |
| `assets/src-fig8-rlcr-table1.png` | Paper 3 Table 1，p.7 | 主结果 (a) HotpotQA 训练与 (b) Big-Math 训练，含 OOD 均值（2250×1830） |
| `assets/src-fig9-salesrlagent-tables.png` | Paper 1 Table I+II，p.4 | 准确率/AUC 对比与延迟/吞吐对比（1380×1460） |
| `assets/src-fig10-salesrlagent-table3.png` | Paper 1 Table III，p.5 | 组件消融（1100×760） |
| `assets/src-fig11-routing-tables.png` | Paper 2 Table I+II，p.3 | 路由方法对比与置信度信号消融（2635×510） |

**生成 SVG（4 组中英对照，均无 `data-math`，英文版无 CJK）**

| 文件基名 | 尺寸 | 内容 |
| --- | --- | --- |
| `fig1-overview` | 1200×700 | 四列总览：Jev 产品（博客，闭源）与 Paper 1/2/3 独立参考论文；底部证据边界横幅 |
| `fig2-evidence` | 1200×700 | RLCR 证据图：实验设计条（假设→干预→对照→指标→反事实）、ECE/准确率分组柱、Table 2 消融柱、能/不能证明两栏 |
| `fig3-reward-toy` | 1200×680 | 机制与算术玩具：奖励曲线、q 表与 E(q)=q−q^2 抛物线、Log 反例、玩具臂与 30 秒 teach-back |
| `fig4-routing` | 1200×700 | 路由机制：三信号→加权→四档阈值数轴、Table I/II 证据、假设权重玩具（0.675→rag）、边界与歧义 |

## 论证图

说明：下表按文档分列（“文档”列标明来源），每条主张给出唯一 Claim ID、证据等级、可回查锚点（PDF 页/表/图/公式）、结论边界、MD 落点与 PPT 落点。证据等级取值：直接证据（原文直接陈述或列出）、间接证据（跨文档对照或由原文数字推出）、讲者推断（教学解释，原文未直接说）、外部补充（仅博客/官方示例，PDF 无法验证）。

| Claim ID | 文档 | 主张 | 证据等级 | 证据锚点 | 不能证明 / 结论边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 博客（Jev 产品） | Jev 是闭源商业 API（TypeSafe AI，Diogo Almeida，2026-09-15 发布），无公开论文、权重与训练细节 | 外部补充 | 外部：博客 `2026/articles/ynHlQijihuEZ3cqkQtXvrA.md`；三份 PDF 均未提及 Jev | 无法从 PDF 验证；不构成技术证据，只能说明产品定位 | §6 引言 | slide 2 |
| C2 | 博客（Jev 产品） | 三种原语 Choice/Score/Noul；输出选项概率而非自由文本；单次前向、无自回归循环；并发隔离问题共享状态；Score 为概率加权档位；confidence 为 0–1 离散度；Noul 无置信度 | 外部补充 | 外部：博客产品机制段与官方文档引述 | 博客未给出置信度与归一化公式；无独立复现；不能当作已核实规格 | §6.1 | slide 2 |
| C3 | 博客（Jev 产品） | 官方 Score 示例：概率 0/0.57/0.43，score = 0.57×1 + 0.43×2 = 1.43，confidence 0.35，input_tokens 332，output_tokens 18（区间 18–212），model jev-1.13.0 | 外部补充 | 外部：博客所引官方示例 | 单一示例；confidence 具体计算未公开；不能推出一般准确率或校准误差 | §6.2 | slide 2、slide 14 |
| C4 | 博客（Jev 产品） | 生态与商业数字：24 小时内 13% 付费团队、3600 万浏览、Laya 3 天 8820 stars、Laya 32.8 ms、Metask-Jev-4B 约 24 ms/260k 上下文（4096 已核实）、定价 $0.042/M 输入、输出免费、64k 上下文、1200 rpm | 外部补充 | 外部：博客生态与定价段（未验证） | 均为二手/宣传口径；无基准脚本、无误差条、无独立复测；不能作为性能结论 | §6.3 | slide 14（备份 B2） |
| C5 | 博客 vs PDF | 博客对论文的转述有出入：Paper 1 称“序列隐表示”，原文是 3072 维 Azure OpenAI 嵌入加手工特征；Paper 2 标注“2025 年 10 月”，arXiv v1 为 2025-09-23，且 PDF 中未见“公开数据集与权重”；“十大决策形态”只列出 8 项；RLCR 归属 MIT 正确 | 间接证据 | 外部博客 vs Paper 1 Sec.III p.3；Paper 2 p.1 与全文；Paper 3 p.1、p.11 | 只能说明博客转述不严谨，不能推断 Jev 产品本身如何工作 | §6.4 | slide 3、slide 14 |
| C6 | Paper 3 RLCR | 奖励定义：R_RLCR = 1[y=y*] − (q − 1[y=y*])^2，即正确性奖励加 Brier 项；q 由结构化思维链里的 `<confidence>` 标签给出 | 直接证据 | Eq.(1) p.2、Eq.(8) p.4、Fig.1 p.2 | 奖励形式本身不保证模型诚实报 q；依赖格式正确、标签可解析与答案判分；未验证 Jev | §7.2 | slide 4 |
| C7 | Paper 3 RLCR | Theorem 1：二值正确性、Bernoulli(p_y) 下期望 RLCR 在 q=p_y 取最大；校准之后在预测间选 p_y 最高者；对任意有界恰当评分规则成立；Log 分数无界，可能偏好故意答错 | 直接证据 | Theorem 1 p.4；证明 App.A pp.16–17；Eq.(12)–(13) p.22；Fig.5 p.22 | 仅限单答案二值正确性与有界评分；不含开放题/多级评分/长程多轮；假设 q 被忠实表达 | §7.3 | slide 4、slide 5 |
| C8 | Paper 3 RLCR | 玩具臂（K=5，N~Unif{0..5}，允许 -1 且 q=0，Qwen2.5-7B，10,000 训练样本）：RLCR-Brier 准确率 34.4%、Brier 0.22、ECE 0.02；RLCR-Log 0%、0.00、0.00，塌缩为恒输出 -1 | 直接证据 | App.E.2 pp.22–23；Fig.6 p.23；输出样例 p.23 | 玩具分布为均匀 N、单一模型与配置；不能直接外推到开放域问答 | §7.3 | slide 6 |
| C9 | Paper 3 RLCR | HotpotQA 训练主结果（Table 1a）：RLCR 62.1%/AUROC 0.69/Brier 0.21/ECE 0.03，RLVR 63.0%/0.50/0.37/0.37；OOD 均值 56.2%/0.68/0.21/0.21 对 53.9%/0.50/0.46/0.46 | 直接证据 | Table 1(a) p.7 | 准确率持平略降；OOD ECE 0.21 仍偏高；评审依赖 Llama-3.1-8B 与规则判分；未报告多种子方差 | §7.4 | slide 7 |
| C10 | Paper 3 RLCR | Big-Math 训练主结果（Table 1b）：RLCR 72.7%/0.67/0.17/0.10 对 RLVR 72.9%/0.47/0.28/0.26；OOD 准确率 50.9% 对 52.5%，但 Brier 0.28 对 0.49；SFT+RLCR 72.2%/0.78/0.14/0.08，OOD 准确率 43.8% | 直接证据 | Table 1(b) p.7；Table 7 p.29 | SFT+RLCR 的 OOD 准确率下降；Table 7 题注写“43.8% to 48%”，正文与表格为 49.8%，存在内部不一致 | §7.4 | slide 7、slide 14 |
| C11 | Paper 3 RLCR | 校准消融（Table 2）：RLCR 62.1%/249 token/0.21/0.03；去 Analysis 61.7%/113/0.23/0.09；RLVR 加 Analysis 62.3%/224/0.35/0.34；RLVR 63.0%/92/0.37/0.37；Table 3 中 RLCR-Log 59.5%/0.68/0.22/0.07，但真实 QA 中未塌缩 | 直接证据 | Table 2 p.10；Table 3 p.24；Sec.4.6 pp.9–10 | 推理句式与校准奖励的作用相互纠缠；token 成本约 2.7 倍；只在单一训练集验证；Log 塌缩仅玩具臂出现 | §7.4 | slide 8 |
| C12 | Paper 3 RLCR | 泛化与基线（Tables 4–7）：OlMo-2-7B-Instruct RLCR 61.3%/0.58/0.24/0.09（OOD 49.3%/0.65/0.22/0.20）；Qwen-3-8B RLCR 61.8%/0.58/0.28/0.23（OOD 65.6%/0.71/0.17/0.17）；RL-Calibration Full Seq RL 0.00 塌缩；Analysis+Conf 62.0%/0.53/0.24/0.08 | 直接证据 | Table 4 p.24；Table 5 p.24；Table 6 p.28；App.F、App.I | 模型规模有限（0.5B–8B）；不同模型收益不一；基线复现条件由作者设定 | §7.4 | slide 9 |
| C13 | Paper 3 RLCR | 测试时扩展与分析（Fig.3、Fig.4、Fig.7–11）：置信度加权多数投票 N=16 时准确率约 0.60；Brier 从 K=1 的 0.214 到 K=16 约 0.207；推理模型在 0.5B/1.5B/7B 上的对比；训练曲线显示 RLCR 补全约 250 token 对 RLVR 约 100 token | 直接证据 | Fig.3 p.8；Fig.4 p.9；Fig.7 p.25；Fig.8–9 p.26；Fig.10 p.27；Fig.11 p.30 | Brier 改善幅度小；集成带来额外推理成本；图轴读数需以原图为准 | §7.4 | slide 8 |
| C14 | Paper 3 RLCR | 作者自述局限：域外校准误差绝对值仍偏高、可能对多个矛盾答案都高置信；主要实验为 Qwen2.5-7B 与两个训练集；判分与数学验证存在噪声；未评测 Jev | 直接证据 | Sec.6 p.11；Sec.4.6 pp.9–10；App.F p.24 | 这是作者自述边界，不能反推模型在所有开放任务都可靠 | §7.5、§11 | slide 10、slide 11 |
| C15 | Paper 2 Routing | 三信号置信度：C_sem = cos(P(h_final), e_ref)（SBERT 384 维归一化参考），C_conv 为前半/后半隐藏状态方差比，C_learned = φ(h_final)（4 层 MLP）；C_overall 为三者加权和；四档阈值 0.75/0.55/0.35 路由 local/rag/large/human | 直接证据 | Eq.(1)–(5) p.2；p.3 阈值段 | 权重 w_i 数值未报告；语义参考依赖固定嵌入；阈值静态手设；仅在 SmolLM2-360M 验证 | §8.2 | slide 10 |
| C16 | Paper 2 Routing | 训练与实现：SmolLM2-360M-Instruct；参考嵌入 all-MiniLM-L6-v2；AdamW lr 2e-4、wd 1e-4；72 条示例（33 高/27 低/12 中），30 epochs，总损失 0.1633 | 直接证据 | p.2–3 方法段 | 72 条样本过少，无划分与误差条；标签构造主观；不能证明可迁移 | §8.2 | slide 10、slide 13 |
| C17 | Paper 2 Routing | Table I：Our Method 检测 0.74/误报 0.09/F1 0.82/成本 1.6x；Baseline 0.42/0.15/0.61/1.0x；SelfCheckGPT 0.68/0.12/0.76/4.2x；RAG Always 0.71/0.08/0.80/2.8x | 直接证据 | Table I p.3 | 未报告数据集规模、划分与置信区间；成本口径不明确；正文称“约 40%”降本，但相对基线 1.0x 实为 1.6x（+60%），相对 RAG Always 2.8x 才约 −42.9% | §8.4 | slide 13 |
| C18 | Paper 2 Routing | Table II 消融：C_sem 单独 F1 0.76/P 0.82/R 0.71；C_conv 0.69/0.74/0.65；C_learned 0.72/0.78/0.67；三者合并 0.82/0.84/0.80 | 直接证据 | Table II p.3 | 仅 F1/P/R 自报，无显著性检验；与 Table I 的行定义是否完全一致未说明 | §8.4 | slide 13 |
| C19 | Paper 1 SalesRLAgent | 架构与算法：3072 维 Azure OpenAI 嵌入加手工特征（参与度/技术性/异议信号），策略/价值/元置信度网络，8-bit 量化、缓存、增量状态；Algorithm 1 按轮输出概率与置信度；CPU 训练约 6 小时 | 直接证据 | Sec.III p.3；Algorithm 1 p.3；p.2–3 数据段 | 单作者 6 页短文；RL 算法与超参未给；元学习细节不足；无代码/数据/权重链接 | §9.2 | slide 11 |
| C20 | Paper 1 SalesRLAgent | Table I：满配 0.967/0.98，基础版 0.92/0.94；最佳商业基线 0.73/0.78；GPT-4 zero-shot 0.59/0.63、few-shot 0.62/0.68；混合 LLM+ML 0.75/0.81；正文称超最佳商业 23.7 个百分点、超最佳 LLM 34.7 个百分点 | 直接证据 | Table I p.4；摘要 p.1 | 评测数据为 GPT-4o 合成对话；划分、评测协议、置信区间未报告；商业基线匿名且定义不明；不能推出真实分布同等表现 | §9.3 | slide 11 |
| C21 | Paper 1 SalesRLAgent | Table III 消融：满配 0.967；去嵌入 0.89（−0.077）；去序列建模 0.86（−0.107）；去元学习 0.94（−0.027）；去高级编排 0.92（−0.047）；去缓存 0.95（−0.017）；全部特化组件去掉后 0.68（−0.287） | 直接证据 | Table III p.5 | 仅单点准确率，无误差条与显著性；缓存与元学习的差值小于可能噪声；不能说明各组件在真实数据上的因果贡献 | §9.3 | slide 11 |
| C22 | Paper 1 SalesRLAgent | Table II 延迟/吞吐：SalesRLAgent CPU 85 ms/12 req/s；GPT-4 API 3450 ms/0.3 req/s；GPT-3.5 API 980 ms/1.0 req/s；Claude API 2750 ms/0.4 req/s；本地 LLM 1650 ms/0.6 req/s | 直接证据 | Table II p.4 | 未给出硬件、并发与测量方法；API 延迟受网络影响；不能当作跨环境基准 | §9.3 | slide 11 |
| C23 | Paper 1 SalesRLAgent | 90 天部署（217 名销售、12,433 段对话）：转化率 +43.2%、销售周期 −22%、单均金额 +14%、满意度 +9% | 直接证据（自报） | p.4 部署结果段 | 未报告对照组设置、基线、置信区间与选择偏差；只能作为作者自报的业务结果 | §9.3 | slide 11 |
| C24 | Paper 1 SalesRLAgent | 作者自述局限：仅英文文本、个性化不足、因果性未建立、长期效果未知；音频特征初步实验称可在 96.7% 基础上再提升 2–3 个百分点 | 直接证据 | p.5 Limitations and Future Work；p.5 Conclusion | 音频为初步实验；全文未提及 Jev；无公开数据/权重/代码 | §9.4、§11 | slide 14 |

## 论文类型路由

主导类型：新损失/新表示
次导类型：实证/分析（辅以 系统/效率、新表示 两份短文）
路由理由：本主题是多文档科普包，主证据链落在 Paper 3（ICLR 2026）：其核心贡献是把 Brier 校准项加进可验证奖励（Eq.(1) p.2、Eq.(8) p.4），并用 Theorem 1（p.4，App.A pp.16–17）证明校准与正确性激励相容，再以 Table 1（p.7）、Table 2（p.10）、Table 3（p.24）与 Fig.2/3/5/6/9 给出实证，因此“新损失/新表示”是主导；Paper 2 以三个置信度信号表示支撑预生成路由（Eq.(1)–(5) p.2），Paper 1 以 RL 系统与合成数据流程为主（Algorithm 1 p.3），二文均属短文式实证/系统，故列为次导；Jev 产品无 PDF，仅作科普语境，不参与类型路由。
证据入口：Paper 3 Eq.(1) p.2、Eq.(8) p.4、Theorem 1 p.4、App.A pp.16–17、Table 1 p.7、Table 2 p.10、Table 3 p.24、Fig.2 p.4、Fig.5 p.22、Fig.6 p.23、Fig.9 p.26；Paper 1 Table I–III（p.4–5）、Algorithm 1 p.3；Paper 2 Eq.(1)–(5) p.2、Table I–II p.3；博客仅作外部线索（C1–C5）。

## 费曼备课蓝图

统一口径：先讲“它替你做了什么动作”，再讲“为什么这个动作导致这个结果”，每个模块配一个能手算的小例子（toy）、一条边界/反事实、一道 30 秒 teach-back 检查题，并落到 MD 与 Deck。

**模块 1（Jev 产品语境，外部补充）：把生成题改成选择题**
- 平白动作：对话历史一次性喂进去，模型对“A/B/C 档位”各给一个概率，直接算加权分数；不逐字写答案，所以一次前向就结束。
- 因果：没有自回归循环→输出 token 很少（官方示例 332 进/18 出）→延迟低且可并发隔离；代价是只能问预先设计好的选项，不能自由生成。
- 可算 toy：概率 0 / 0.57 / 0.43 → 分数 = 0.57×1 + 0.43×2 = 1.43；置信度 0.35（博客口径：离散度，公式未公开）。
- 边界/反事实：闭源、无 PDF、无权重；若改成自由文本生成，就要逐 token 解码，单次前向与低 token 特性不再成立；0.35 无法从概率手算复现，只能当示例。
- Teach-back 检查题：如果三个选项概率是 0.2/0.5/0.3，加权分数是多少？（答：0.5×1 + 0.3×2 = 1.1）为什么这不能证明模型校准好？（答：分数只是加权档位，未给可靠性证据，需单独校准评测）
- 落点：§6.1–§6.2，slide 2、slide 14。

**模块 2（Paper 3 RLCR）：奖励从“对不对”改成“对不对 + 报得准不准”**
- 平白动作：模型答完题，在标签里写一个 0–1 的置信度 q；答对得分 1−(q−1)^2，答错得 −q^2；两者相加就是 RLCR 奖励。
- 因果：二值奖励下，答对后 q 是多少都不影响拿分，模型没有动力报真实不确定；Brier 项对“答对却低报”或“答错却高报”都扣分，于是诚实报 q=p_y 成为期望最优，同时仍偏好选对的答案。
- 可算 toy（真实答案概率 p=0.5）：答对且 q=0.5 → 1−(0.5−1)^2 = 0.75；答错且 q=0.5 → −0.25；期望 E(q)=0.5×0.75 + 0.5×(−0.25) = 0.25。对 p=0.5，E(q)=0.5×[1−(q−1)^2] + 0.5×(−q^2) = q − q^2，在 q=0.5 取最大 0.25；q=0 或 q=1 时期望为 0。RLVR 则答对恒 1、答错恒 0，与 q 无关。
- 反事实（Log 分数）：p=0.25 时诚实报 q=p 的期望为 p(1+log p)+(1−p)log(1−p) ≈ −0.31，而故意答错并报 q=0 可得 0；0 > −0.31，所以无界的 Log 分数会诱导“放弃作答换零分”。Brier 有界，不会出现此反例（Theorem 1 p.4；Fig.5 p.22）。
- 边界：定理假设单答案二值正确性、Bernoulli 独立、q 被忠实表达；开放题、多级评分、T>0 采样未验证；真实 QA 中 Log 版并未塌缩（Table 3 p.24）。
- Teach-back 检查题：p=0.5 时，模型答对后报 q=0.3 的 RLCR 奖励是多少？报 q=0.9 呢？哪个更高，为什么？（答：1−(0.3−1)^2 = 0.51 与 1−(0.9−1)^2 = 0.99；q=0.9 更高，因为模型答对时校准项鼓励高置信）
- 落点：§7.2–§7.3，slide 4–6。

**模块 3（Paper 2 Routing）：先估风险，再把问题分给四条路**
- 平白动作：在生成之前，用三个信号打分：回答与参考语义是否一致、隐藏状态前后两半是否稳定、一个小 MLP 的习得置信度；加权成 C_overall，再按 0.75/0.55/0.35 四档分别走本地小模型、RAG、大模型、人工。
- 因果：不同问题需要不同成本；单一信号容易误判，多信号加权后用静态阈值把“便宜且稳”的问题留在本地，把“高风险”问题升级。
- 可算 toy（假设权重，非论文数值）：w=(0.5, 0.25, 0.25)，信号 (0.80, 0.60, 0.50) → 0.40 + 0.15 + 0.125 = 0.675，落在 0.55–0.75 区间 → rag。反事实：若 w=(0.2, 0.3, 0.5)，信号 (0.2, 0.9, 0.9) → 0.04 + 0.27 + 0.45 = 0.76 ≥ 0.75 → local；可见权重会改变路由，而原文并未报告 w_i 数值。
- 边界/反事实：72 条训练样本、单模型 360M、阈值手设不随分布自适应；成本口径与“约 40%”表述冲突（相对基线 1.0x 实为 1.6x，即 +60%）；无数据集规模与误差条。
- Teach-back 检查题：给定 w=(0.5, 0.25, 0.25) 与信号 (0.6, 0.8, 0.8)，C_overall 是多少、走哪条路？（答：0.30 + 0.20 + 0.20 = 0.70 → rag）为什么不能把 0.70 当校准概率？（答：权重是假设，信号与阈值未经检验，原文未评校准）
- 落点：§8.2–§8.4，slide 10、slide 13。

**模块 4（Paper 1 SalesRLAgent）：把销售对话逐轮打分并闭环**
- 平白动作：每一轮把对话编码成状态，输出“本段对话最终成交的概率 + 置信度”；用合成对话训练，再在真实业务中给销售实时提示。
- 因果：作者把序列建模、元学习、多网络编排、缓存与手写特征叠加到同一预测器；消融里“去掉全部特化组件”掉最多，说明增益主要来自组合而非单点。
- 可算 toy：满配 0.967；去序列建模 0.86 → 差 0.967 − 0.86 = 0.107；全部特化去掉 0.68 → 差 0.967 − 0.68 = 0.287；与最佳商业基线 0.73 的差为 0.967 − 0.73 = 0.237（23.7 个百分点）。
- 反事实/边界：若换成真实而非 GPT-4o 合成数据，0.967 未必保持；正文未给划分、置信区间与多种子；去缓存只掉 0.017，与噪声量级难以区分；A/B 无对照组细节，不能当因果效应。
- Teach-back 检查题：Table III 中哪个单项移除损失最大？比去序列建模大多少？（答：全部特化组件 0.287；0.287 − 0.107 = 0.18 个百分点）为什么这仍不能证明真实业务里各组件有因果贡献？（答：无误差条/划分/真实数据复验）
- 落点：§9.2–§9.4，slide 11、slide 14。

## 分层 Deck 计划

规模：15 页 = 主线 12 页（slide 1–12）+ 追问备份 2 页（slide 13–14）+ 课后附录 1 页（slide 15）。画布 1280×720；主线 15 分钟。

**核心收获（听众离场时必须能说出）**
1. Jev 是闭源商业 API：把生成改成对选项给概率、单次前向输出分数与置信度；这些只是博客口径，三份 PDF 没有任何 Jev 内容。
2. Paper 3 的 RLCR 把“正确性 + Brier 校准项”放进奖励：手算可验证 E(q)=q−q^2 在 q=p_y 取最大、校准与正确性激励相容；代价是补全 token 约 92→249，且 OOD ECE 仍约 0.21。
3. Paper 2 和 Paper 1 是两条相邻但独立的路线：前者在生成前用三信号 + 四阈值路由，后者用 RL + 合成数据逐轮预测成交；两者各有口径缺口，不能拼成“Jev 的内部流水线”。

**主线（15 分钟，主线 12 页，slide 1–12）**

| Slide | 标题 | 时间 | 可视化 / 媒体 | 讲述任务与口径 |
| --- | --- | --- | --- | --- |
| slide 1 | Jev：一个闭源 API 与三篇独立参考论文 | 0.5 分钟 | 标题页 + 议程与时间条（原生形状） | 先立边界：产品语境 vs 论文证据；给出 15 分钟分配 |
| slide 2 | 问题现场：Jev 在卖什么（博客口径） | 1.5 分钟 | 原生表：Choice/Score/Noul、示例 1.43/0.35、无权重与闭源声明 | 只讲博客能支持的内容，逐条标“外部补充/未验证” |
| slide 3 | 一张图看四列：产品 + 三篇独立论文 | 1.5 分钟 | `fig1-overview-en.png`（EN SVG 渲染） | 用总览图指认四列关系；强调没有任何一列是另一列的模块或消融 |
| slide 4 | RLCR 机制：正确性 + Brier 校准奖励 | 1.5 分钟 | `src-fig1-rlcr-fig1-teaser.png`、`src-fig2-rlcr-fig2-reward.png` | 读 Eq.(1)/(8)；用 Fig.2 指出 RLVR 阶梯与 RLCR 曲线的差别 |
| slide 5 | 算给你看：q 表、期望奖励与 Theorem 1 | 1.5 分钟 | `fig3-reward-toy-en.png` + `src-fig4-rlcr-fig5-expected-reward.png` | 现场手算 p=0.5 的 0.75/−0.25/0.25；讲 Log 反例 −0.31 < 0 |
| slide 6 | 反例与玩具臂：Log 分数为何塌缩 | 1 分钟 | `src-fig5-rlcr-fig6-toy-table.png`、`src-fig6-rlcr-toy-outputs.png` | Brier 34.4% vs Log 0%；点明玩具分布限制 |
| slide 7 | 证据一：主结果 Table 1(a)(b) | 1.5 分钟 | `src-fig8-rlcr-table1.png`、`fig2-evidence-en.png` | 读数：ECE 0.37→0.03（域内）、OOD 0.46→0.21；准确率 63.0→62.1 略降；OOD 准确率 53.9→56.2 |
| slide 8 | 证据二：消融、测试时扩展与 OOD 校准 | 1 分钟 | `src-fig3-rlcr-fig3-scaling.png`、`src-fig7-rlcr-fig9-ood-calibration.png` | Table 2 四行；token 92→249；投票准确率约 0.60；Brier 0.214→0.207 |
| slide 9 | 泛化与边界：其它模型、基线与代价 | 1 分钟 | 原生可编辑表（Tables 4/5/6/7 选摘） | 展示不同模型收益不一与 Calibration RL 全序列塌缩；SFT+RLCR OOD 准确率 43.8% |
| slide 10 | 相邻路线：置信度感知路由（Paper 2） | 2 分钟 | `fig4-routing-en.png`、`src-fig11-routing-tables.png` | Eq.(1)–(5) 三信号四阈值；手算 0.675→rag；Table I F1 0.82/成本 1.6x 与“约 40%”口径冲突 |
| slide 11 | 相邻路线：SalesRLAgent（Paper 1） | 1.5 分钟 | `src-fig9-salesrlagent-tables.png`、`src-fig10-salesrlagent-table3.png` | Algorithm 1；Table I 0.967 vs 0.73；Table III 0.287；A/B 自报 +43.2% 无对照组细节 |
| slide 12 | 收束：四份文档总账与三个可证伪问题 | 1 分钟 | 原生表（能证明 / 不能证明 / 下一步验证） | 三句话收束；留三个问题给讨论；预告备份与附录 |

**追问备份（2 页，slide 13–14）**
- slide 13（备份 B1）：Paper 2 深度追问——Eq.(1)–(5) 权重未报告、72 条样本、Table I/II 全部数字与成本口径核对。媒体：`src-fig11-routing-tables.png` 重排 + 原生表。
- slide 14（备份 B2）：论文与博客口径核对——博客的“序列隐表示 / 2025 年 10 月 / 公开数据集与权重 / 十大形态仅 8 项”；Paper 1 缺口（无代码/划分/CI、音频 +2–3 为初步）；Paper 3 Table 7 题注 48% 与表 49.8% 不一致；Jev 生态数字（13%、3600 万、8820 stars、32.8 ms、$0.042/M、64k、1200 rpm）全部标未验证。原生表即可。

**课后附录（1 页，slide 15）**
- slide 15（附录 A1）：复现与校验清单——三份 PDF 页数（6/4/39）、运行过的 `pdftotext`/渲染/裁切/校验命令、11 张原图与 4 组 SVG 文件索引、如何用 15 分钟主线 + 2 备份 + 1 附录组织 45 分钟研讨。原生表与流程图。

**时间分配（主线合计 15 分钟）**：slide 1 0.5 分钟；产品与总览（slide 2–3）3 分钟；RLCR 机制与玩具（slide 4–6）4 分钟；RLCR 证据与边界（slide 7–9）3.5 分钟；Paper 2 与 Paper 1 坐标（slide 10–11）3.5 分钟；收束（slide 12）0.5 分钟。合计 0.5 + 3 + 4 + 3.5 + 3.5 + 0.5 = 15 分钟。产品语境与论文证据分段讲，不混用口径。

## 五角色审阅

| 角色 | 具体问题 | 修改 / 已落实 |
| --- | --- | --- |
| 学弟（基础较差） | “校准”“Brier”“ECE”三个词一上来就堆在一起，听不懂为什么要给奖励加一项 | 在费曼蓝图与 MD §7.1–§7.3 先讲“答对但乱报置信度”的场景，再用 p=0.5 的 q 表手算；Deck slide 5 用同一张图；每个模块加 30 秒 teach-back 检查题 |
| 导师 | 初稿把 “Jev 流水线”写成 RLCR→路由→SalesRLAgent 的串联，容易被误读为同一系统；此外 Paper 2 “约 40% 降本”与 Table I 的 1.6x 矛盾未被指出 | 修改：§2/§3/§6 与 slide 3 明确四列并列、互不隶属；将矛盾写入 C17、§8.5、slide 10/13；结论统一为“可证伪问题”而非产品结论 |
| UI/设计师 | 初版 SVG 出现文本溢出卡片、图例遮挡曲线、数轴标签压线；英文版长句超出 1200 宽 | 已落实：逐张用 headless Edge 在隔离 scratch profile 渲染检查，缩短英文标题/边界句、移动 fig3 右栏注释 y=432→424、下移 fig4 数轴 6px、重排 fig3 端点标签；8 张 SVG 最终渲染全部目检通过 |
| 原作者 | 三篇论文的作者若看到转述，会质疑：Paper 3 的 Theorem 1 被说成“保证诚实”、Paper 2 的权重被当成公开数值、Paper 1 的 0.967 被当真实分布精度 | 修正：C7/C15/C20 的边界列写明定理前提（二值、Bernoulli、忠实表达）与“权重数值未报告”“合成数据”；MD §7.3、§8.3、§9.4 与 slide 5/10/11 的讲稿均加限定语 |
| 备课老师 | 15 分钟主线容易在 RLCR 上超时，Paper 1/2 被压缩成一句带过；备份页与主线重复；没有检查学习效果的提问 | 已落实：分层计划给主线 12 页逐页配时（RLCR 7.5 分钟、Paper 1/2 3.5 分钟、产品 3 分钟、收束 0.5 分钟）；备份 13–14 只放追问细节不重复主线；每页讲稿含 Board order、Check question、Teach-back 三段 |

### 前因后果卡（备查）

| 环节 | 内容 | 证据标签 |
| --- | --- | --- |
| 前因 | 生成式 LLM 输出自由文本：逐 token 解码、成本与延迟高，且“说得自信”不等于“说得对”；二值可验证奖励只奖励对错，不约束置信度表达 | 讲者推断（由 Paper 3 引言 p.1–2 与 Paper 2 引言 p.1 归纳） |
| 产品侧后果 | Jev 类 API 改为对预设选项输出概率并单次前向，宣称低延迟与可校准；但闭源，无法核实 | 外部补充（博客，C1–C4） |
| 研究侧后果 | Paper 3 用 RLCR 把校准写进奖励；Paper 2 用预生成置信度路由；Paper 1 用 RL 系统做逐轮成交预测 | 直接证据（C6–C23） |
| 共同代价 | 需要额外假设或成本：RLCR 补全 token 约 2.7 倍；路由依赖固定参考嵌入与手设阈值；SalesRLAgent 依赖合成数据与人工特征 | 直接证据（C11、C15、C19） |

## 交付校验清单

- [x] 中英 Markdown 公式全部 LaTeX，无伪公式代码块；`Jev-en.md` 无 CJK（`validate-sharing.mjs` 通过）
- [x] 4 套双语 SVG 成对、英文图无 CJK；中英小数集一致（`bilingual decimal multisets match`）
- [x] 11 张 `src-fig*.png` 源图存在且宽度 ≥800px，全部由本地 PDF 渲染裁切而来
- [x] 15 页原生 PPTX：15 slides / 14 embedded media / 15 notes pages，slide 顺序与分层 Deck 计划（主线 12 + 备份 2 + 附录 1）一致
- [x] 15 页英文讲者备注全部 ≥40 字符并含 `Board order` / `Check question` / `Teach-back`；`notesSlideN.xml` 与 `slideN.xml` 一比一顺序对应（解包核对 rels）
- [x] 方法/证据页均有真实视觉承载：slide 3、4、5、6、7、8、10、11 共 14 处 picture（1:2:1:2:2:2:2:2），对应 14 个互不重复的 PNG 媒体（`merged1–10.png` + `image1–4.png`）；slide 9、12、13、14、15 为原生表（graphicFrame），slide 15 另含原生 chevron 流程图；未新增冗余媒体
- [x] 兼容性：包内 `ppt/svg/` 部件数 0、`asvg:svgBlip` 引用 0、`mc:AlternateContent` 0，图片全部为 PNG，PowerPoint 2019 可直接渲染与编辑（双语 SVG 只作为 `assets/` 里的源文件，未整份嵌入 deck）
- [x] Office MCP `check_deck`（requirements：`slideCount=15`，15 页均要求 notes，slide 9/12/13/14/15 另要求原生表）：`delivery.status=complete`、`issueCount=0`
- [x] `save_document`（expectedRevision 37，同 requirements）：`saved=true`、`revision=38`、`dirty=false`、`slideCount=15`、`validation=saved-file-reopened; visual-review-not-performed`
- [x] 保存后复核 `check_deck`（revision 38）：`delivery` 仍为 `complete / issueCount 0`；`auditSummary=needs_review`，15 条 advisory（1 条标题页文本框相交 340×12px + 14 条小字号可读性提示），文本溢出类消息已归零
- [x] `.tmp-jev/` 任务 scratch（507 MB，含 `arxiv-*.txt` 与 Edge 渲染用 `edge-check-*` / `edge-profile*` 目录）已删除；未通过 shell 启动或结束任何 Office / WPS / 用户应用进程，deck 全部读写只走 Office MCP
- [x] 已知限制已披露：**整页视觉预览未做（full-slide visual preview not performed）**；`check_deck` 的确定性几何/表格文本审计与 SVG 渲染目检不能替代逐页整页渲染验收，因此 `[VISUAL]` 警告保留

## 校验与复现记录

**执行步骤**

1. 三份本地 PDF（arXiv:2503.23303 6 页 / arXiv:2510.01237 4 页 / arXiv:2507.16806 39 页）用 `pdftotext -layout -enc UTF-8` 提取全文，逐页核对 Fig./Table/Eq. 编号与数字；截图用 Ghostscript 220–450 dpi 渲染后由 `tools/crop-png.ps1` 裁成 11 张源图，数字一律以源图/正文为准，不凭记忆补数。
2. `read_context` 读取 deck 起始状态：`revision 30`、草稿 14 页（含前一代理人未保存的 slide 14 草稿）、磁盘已保存 13 页、14 个嵌入媒体、0 个 notes。因此只补第 15 页，不重建已完成页面。
3. `put_page`（`operationId jev-append-slide15-001`，`slideIndex=14` 等于当时页数 → 追加而非覆盖）新增附录 A1；`apply_ops jev-slide15-table-002` 插入原生表 `e_b210c9f9`，`jev-slide15-cards-cells-003` 逐格 `setTableCell` 填入 6 步复现清单（提取/渲染/裁切/SVG 渲染检查/deck 校验/未闭合缺口）。
4. `apply_ops jev-set-notes-15-005` 一次批量 15 条 `setNotes`（按 slideIndex 0–14 顺序），每条含 `Board order`、`Check question`、`Teach-back` 与具体分钟数；写 notes 前后均使用当时的 `expectedRevision` 与唯一 `operationId`。
5. 单位坑（重要，可复现教训）：`read_slide`/`read_context` 报像素（`emuPerPx=9525`，画布 1280×720），而 `apply_ops setTransform.box` 与 `addTable.offset`、insets 使用 EMU。首轮误把像素值当 EMU 传入，导致 `e_da7df285`、`e_12977145`、`e_304e9a3f` 尺寸塌成约 0、审计报“超出框高 582/2475/9316px”。`jev-fix-emu-transform-004` 按 px×9525 重发几何并删除重复标题框后恢复正常。
6. 收尾确定性排版：`jev-overflow-geometry-006` 上调 slide 2/3/5/6 既有文本框高度与卡片尺寸（不改内容、不改图、不改表）清除旧有的文字溢出；`jev-keyboundary-refit-007` 把 slide 3 “Key boundary” 框改为 13pt 标题 + 12pt 正文并加 `autofit:"shrink"` 与 EMU insets，全 deck 文本溢出消息归零。审计消息数 22 → 16 → 15。
7. `check_deck`（revision 37，requirements：`slideCount=15`、15 页均 `notes`、slideIndex 8/11/12/13/14 另要求 `table`；deck 无原生图表，`read_slide.charts` 为空，故未加 chart 要求）：`delivery {status:"complete", issueCount:0, issues:[]}`，`auditSummary {status:"needs_review", checkedPageCount:15, affectedPageCount:14, messageCount:15}`。
8. `save_document`（expectedRevision 37，同 requirements）：`saved=true`、`revision 38`、`dirty=false`、`slideCount=15`、`validation="saved-file-reopened; visual-review-not-performed"`。保存后再次 `check_deck` 复核，结果与第 7 步一致。
9. 打包结构核对（`unzip -Z1` / `unzip -p`）：`ppt/slides/slide1–15.xml` 共 15 页、`ppt/notesSlides/notesSlide1–15.xml` 共 15 条、`ppt/media/` 14 个文件；逐页 `notesSlideN.xml.rels` 指向 `../slides/slideN.xml`，即 slide↔notes 严格顺序对应；每页 note 均含三个标记词，长度 528–773 字符。逐页 picture/graphicFrame 计数：slide 3/4/5/6/7/8/10/11 有图（1/2/1/2/2/2/2/2 个 `p:pic`），slide 9/12/13/14/15 各有 1 个原生表。
10. 清理 `.tmp-jev/`：其中只有任务自建的 `arxiv-*.txt` 提取文本与 `edge-check-*` / `edge-profile*` 渲染 scratch 目录；结束前用 `Get-CimInstance Win32_Process`（只读）核查命令行含 `tmp-jev` 的进程仅为当轮 shell 自身，无 Edge/Firefox 残留，因此无需终止任何进程，目录已整份删除。

**`validate-sharing.mjs` 实际输出（最终运行）**

```text
OK: Jev-en.md: no CJK
OK: Jev-en.md: links, tables, and explicit derived arithmetic checked
OK: Jev-zh.md: links, tables, and explicit derived arithmetic checked
OK: REVIEW.md: links, tables, and explicit derived arithmetic checked
OK: REVIEW.md: 论证图 has 24 traceable claim(s)
OK: REVIEW.md: paper route = 新损失/新表示
OK: assets/src-fig1-rlcr-fig1-teaser.png: source figure 2230x627
OK: assets/src-fig10-salesrlagent-table3.png: source figure 1100x760
OK: assets/src-fig11-routing-tables.png: source figure 2635x510
OK: assets/src-fig2-rlcr-fig2-reward.png: source figure 1990x775
OK: assets/src-fig3-rlcr-fig3-scaling.png: source figure 1845x785
OK: assets/src-fig4-rlcr-fig5-expected-reward.png: source figure 860x670
OK: assets/src-fig5-rlcr-fig6-toy-table.png: source figure 1080x390
OK: assets/src-fig6-rlcr-toy-outputs.png: source figure 2233x745
OK: assets/src-fig7-rlcr-fig9-ood-calibration.png: source figure 2125x520
OK: assets/src-fig8-rlcr-table1.png: source figure 2250x1830
OK: assets/src-fig9-salesrlagent-tables.png: source figure 1380x1460
OK: assets: 11 source figure(s), 4 bilingual SVG set(s)
OK: bilingual decimal multisets match
OK: PPTX present: Jev-sharing.pptx
OK: Jev-sharing.pptx: 14 embedded media file(s)
OK: Jev-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes
WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection

Summary: 0 failure(s), 1 warning(s)
Artifact checks passed with warnings; resolve or explicitly disclose them before delivery.
```

复核命令：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/Jev"`

说明：唯一的 `WARN [VISUAL]` 来自本节末尾的诚实披露——整页视觉预览未做（full-slide visual preview not performed）。内容为 0 failure。剩余 15 条 `check_deck` advisory 属可读性/排版建议（小字号 16–18.7px 段落、标题页 “Jev” 文本框与副标题框 340×12px 相交），不在 delivery 判定范围内，留待真人在 PowerPoint/WPS 里做整页视觉验收时一并处理；本记录不把未渲染的整页预览写成已验收。

## 全 deck 公式改原生 OMML（2026-12-18）

- **触发**：用户要求把各分享 deck 里的伪文本公式（Unicode 上下标，读起来像 `F_i^m`）改成 Microsoft 自己的数学格式（PowerPoint 原生 OMML 公式对象），StartLux 那一份的约定（密集卡片用线性分数与 `subSup` 限、`mc:Fallback` 保留改写前的伪文本）沿用为本轮基准。本轮开始前 `deck-guard` 报 `native equations: 0`、`pseudo-formula runs: 16`，属 `CLEAR`，因此可以在 OOXML 层直接注入；注入完成后该 deck 永久转为 OOXML 工作流，**任何 office MCP 写入 + `save_document` 都会静默删掉这 7 个公式**（`deck-guard` 现在报 `HARD BLOCK`）。本轮全程未调用任何 MCP 写入或保存，未启动 PowerPoint/WPS。
- **映射与产物**：`Jev/math-map.mjs`（与 StartLux/RECON 同一结构：`jobs[].part/para/spans[].find|nodes`，构造函数全部走 `scripts/omml.mjs`，不手写 OMML 字符串）。共 **2 页 7 个原生公式**：`slide4=4`（Eq.(1)/(8) 主奖励式 `R_RLCR = 1[y = y*] − (q − 1[y = y*])²`；同式的续行 `= R_correctness + R_Brier`；Fig.2 两条分支 `1 − (q − 1)²` 与 `−q²`），`slide5=3`（手算 `E(q) = 0.5[1 − (q − 1)²] + 0.5(−q²) = q − q²`；Theorem 1 句中的 `q = p_y` 与其后单独出现的 `p_y`）。逐条与 `Jev-zh.md` / `Jev-en.md` 的 LaTeX 对齐（RLCR 式见 zh §“奖励形式”、E(q) 与 p=0.5 手算见 zh 第 144 行、Theorem 1 见 zh 第 130 行），**没有新增任何只存在于 deck 或只存在于 MD 一侧的公式**；`R_RLCR` 的 `RLCR`、`R_Brier` 的 `Brier` 写成 `<m:sty m:val="p"/>` 正体（对应 `\text{...}`），指示函数按 deck 原样保留普通数字 `1`（MD 写 `\mathbb{1}`，但 `asciiFold` 对 U+1D7D9 无折叠规则，换成黑板体会被吞字审计判为 Choice/Fallback 漂移）。
- **刻意保留为文本（11 条候选 run，全部逐条判过）**：① 纯算术/无下标的数字行——slide2 `score = 0.57 × 1 + 0.43 × 2 = 1.43`、`0.5×1 + 0.3×2 = 1.1`、slide5 的 q→E(q) 取值表与 `Maximum 0.25 at q = 0.5`；② **原文未披露的公式**——slide2 `confidence = 0.35 (dispersion; the formula is not disclosed)`，写成公式等于替博客编一个定义；③ 文献引用与编号——`Eq.(1)/(8)`、`Fig.1-2`、`Table 1-3`、`Sec. 5`、`App.C/E`；④ 标题与图注——slide4 `reward = correctness + Brier calibration term`、slide5 `Worked toy: compute E(q) at p = 0.5 …`、`Hand-computed table (p = 0.5)`、`Log counterexample at p = 0.25`、生成的 Fig.2 长图注；⑤ 表格列头 `q      E(q)`（制表空白会被 `m:r` 破坏）；⑥ 行文里的裸符号 `w_i`（slide10/12/13，MD 也只写 $w_i$ 且明确“数值未报告”，转成公式会伪装成已知量）；⑦ 单位/维度/标识串——`input_tokens 332`、`18-212`、`model jev-1.13.0`、`~40%`、`3072-d`、`1.6x`、`32.8 ms`、`q in [0,1]`、页码 `4 / 15`、slide15 的 `check_deck`/`save_document`。
- **验证（全部通过，命令与结果尾部如实摘录）**：
  - 干跑 `math-inject.mjs --deck Jev-sharing.pptx --map Jev/math-map.mjs`：5 行 `OK`（无 `!!`）→ `xml well-formed: all 73 parts` / `equations per slide: slide4=4 slide5=3` / `(dry run: no --out given, nothing written)`。
  - 副本 `--out "$TEMP/jev-test.pptx"` → `wrote C:/Users/chenma16/AppData/Local/Temp/jev-test.pptx (2469736 bytes, read-back verified, 7 equations)`；`--verify` 于副本 → `no prose drift between Choice and Fallback`（即 Choice 与 Fallback 展平后逐字符相等，无吞字/重字）。
  - 原位安装 `--install --backup "…/Jev-sharing_bak_1.pptx"`（该备份名此前不存在，故用 `_1`）→ `installed over …Jev-sharing.pptx; backup at …Jev-sharing_bak_1.pptx; equations now on disk: 7`。
  - 安装后 `--verify` → `equations per slide: slide4=4 slide5=3` + `no prose drift between Choice and Fallback`；`pptx-zip.mjs verify` → `verified 102 entries, 15 slides, 15 media`；`deck-guard` → `native equations: 7 (4:4 5:3); mc:AlternateContent groups 5, fallback-blank 0`、`pseudo-formula runs: 11`（注入前 16）、`HARD BLOCK`（预期结果，用于阻止后续 MCP 保存）。
  - 逐页部件比对（`unzip -p` + md5）：除 `slide4.xml`、`slide5.xml` 外其余 13 个 slide 部件与备份**逐字节相同**；删掉 `mc:Fallback` 后正文字符数 slide4 834→757、slide5 919→865（文字从 `a:t` 移入 `m:t`），因此 `validate-sharing` 报的 DENSITY（slide13=1492 / 14=1780 / 15=1855 超 1400）是**注入前就存在的**，与本轮改写无关，本轮也未新增任何正文。
  - `math-proof.mjs --out .tmp-eqproof/jev --per-sheet 6` → `7 native equation(s) across 2 slide(s) -> 2 sheet(s)`、`empty-flatten equations: none`。已用 Read 工具逐张看过 `math-proof-1.png` / `math-proof-2.png`：7 式全部按 OMML→MathML→Chromium 正确成形——`R` 带正体 `RLCR` 下标、`y*` 的星号落在上标位、`²` 作为括号组的右上标、`0.5(−q²)` 的 2 在括号**内**作 q 的上标（与 MD `-q^2` 一致，未被误写成 `(−q)²`）、`q = p_y` 与独立的 `p_y` 均为斜体 p 带下标 y，减号是 U+2212 而非连字符，方括号与圆括号无缺字、无多余字符。proof 页里“prose”一行显示原句其余部分仍在公式两侧，说明行内公式是 `<a:r>` 的兄弟节点而非独占段落。
- **未做的检查（诚实披露）**：**整页 PPTX 版式没有渲染**——本机无 headless PowerPoint/LibreOffice，proof sheet 是在浏览器里重排公式，只能证明公式**内容与结构**正确，不能证明“公式在 12–15pt 卡片里没有把行高顶出去”。本轮没有分式与积分/求和（唯一可能的行高来源），且每个 `m:r` 继承宿主 `sz` 与 `b`、颜色从宿主 `<a:solidFill>` 复制，因此顶破边界的概率低，但这是结构性论证，不是像素证据。请在 PowerPoint 里眼看第 4 页（奖励定义卡 + 右侧分支两句）与第 5 页（`E(q)` 卡 + Theorem 1 卡）。
- **工具口径差异（记录以免下轮误判漂移）**：`pptx-zip.mjs verify` 用 `startsWith("ppt/media/")` 计数，把 `ppt/media/` 目录条目也算进去，故报 15；`validate-sharing.mjs` 用 `^ppt/media/[^/]+$` 只数真实文件，为 14（`merged1-10.png` + `image1-4.png`）。下面的 baseline 取**真实文件数 14**，与 `validate-sharing` 的 BASELINE 比对器一致。
- **产物与回滚**：交付 `Jev-sharing.pptx` 2,469,736 B（原 2,669,242 B，仅 slide4/slide5 两个部件被改写，其余条目按原顺序逐字节回读校验）；注入前原件保存为 `Jev-sharing_bak_1.pptx`（`native equations: 0`，`pseudo-formula runs: 16`，mtime 2026-12-15T08:02:27Z）。

<!-- baseline: slides=15 media=14 eqs=7 notes=15 -->
