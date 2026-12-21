# D3-Turbo 论文分享备课审查（REVIEW）

**唯一事实源**：`papers/arxiv-2603.04444.pdf`（vLLM Semantic Router: Signal Driven Decision Routing for Mixture-of-Modality Models，arXiv:2603.04444v4，2026-06-03，61 页，33 位作者）。
**主题目录**：`2026/sharing/Decision Models and Jev Ecosystem/D3-Turbo/`。
**命名与范围声明（先看）**：目录第 148 行（#105）的算法/模型名是 `d3-turbo`，标题填的是本 PDF 的 VSR 论文，并在第 223 行注明“#105 d3-turbo 无专属论文，已补入其所属框架 vLLM Semantic Router 论文”。归档博客 `2026/articles/hliQwO7wFzx7J3rGl4KErQ.md` 属于产品线索（26.09B、Jev 指数 71.7、255 问 2.12 秒等），**全部不在 PDF 中**，仅作背景线索、不进入任何论文事实与数字。本包严格以 PDF 的 VSR 框架事实为骨架，并在 MD、Deck 与备份页显式披露“d3-turbo 产品数字未验证”。

---

## 原文全量清点

原 PDF 共 61 页：正文 p1–57（Sec 1–18），参考文献 p58–61（[1]–[47]）；**无独立附录或补充材料章节**。图片 25 张（Fig 1–25）、表格 10 张（Table 1–10）、算法 1 个（Algorithm 1）、编号公式 45 个（Eq 1–45）。以下矩阵逐项覆盖页面、图、表、算法、公式与参考文献；页码为 PDF 页序，已与渲染页核对（Tables 4–8 在 p51–53 逐格目视核读）。

| 来源 Fig/Table/Eq/页 | 原文内容 | 关键数字/符号 | 在 MD 哪里讲 | 配图/SVG 或 source figure | 在 PPT 哪页 | 覆盖方式 |
|---|---|---|---|---|---|---|
| p1–3 Sec 1 / Fig 1 p2 | 问题、贡献、组织；Shannon 通信系统与路由流水线结构对应 | 3 项贡献；不确定性削减视角 | §1 为什么值得讲；§2 旧范式 | `assets/src-fig1-shannon-correspondence.png` | slide 2 | 完整讲述 + 原图 |
| Fig 2 p3 | 信号提取导致路由熵坍缩（示意，非实测） | H(M \| r_raw) ≈ log2 K；信号逐步降熵 | §3 玩具与直觉；§4 决策几何 | `assets/fig3-decision-geometry-{zh,en}.svg`（重画并标“示意”） | slide 5 | 概念重画 + 玩具 |
| p4–6 Sec 2 / Fig 3 p6 | 三层架构与闭环反馈；部署配置 Γ；组合式信号编排 | Γ=(SΓ,DΓ,ΠΓ,EΓ)；p6 | §2 核心思想；§4 系统结构 | `assets/src-fig3-three-layer-architecture.png`、`assets/fig1-overview-{zh,en}.svg` | slide 4、slide 15 | 原图 + 重画 |
| p7–12 Sec 3 / Fig 4 p8 | 信号层：启发式与学习型信号、并行惰性求值、信息论解释、混合嵌入 | 13 类信号（4 启发式 + 9 学习型）；BM25 阈值 0.1；N-gram 三元组 Jaccard 0.4；需求驱动 3–5/13 活跃、声称降延迟 50–70%（无表） | §3 信号清单与成本；§4 玩具 | `assets/src-fig4-signal-taxonomy.png` | slide 3、slide 6 | 原图 + 表 4 数字 |
| Eq 1（p7） | 路由策略的上下文 bandit 训练目标 | θ(t+1)=θ(t)+η∇E[Q] | §2 旧范式 | 无 | slide 2（口头） | 公式锚点 |
| Eq 2（p7） | 信号向量定义 | S(r)={ρi, 1[fi(r)], ci(r)} | §3 信号模型 | `assets/fig1-overview-en.svg` | slide 4 | 公式 + 图上标注 |
| Eq 3（p9） | 嵌入相似度匹配 | max cos(e_r,e_ti) ≥ θ | §3 信号模型 | 无 | slide 3（口头） | 公式锚点 |
| Eq 4（p10） | 复杂度信号差值 | δ = max sim(q,h) − max sim(q,e) | §3 学习型信号 | 无 | slide 3（口头） | 公式锚点 |
| Eq 5（p10） | 对比式越狱信号差值 | δ(m)=max sim(m,j) − max sim(m,b) | §3、§7 安全信号 | 无 | slide 3、slide 8（口头） | 公式锚点 |
| p12–20 Sec 4 / Fig 5 p13 | 决策模型与嵌入策略对比（稠密 Transformer 嵌入 vs 可解释信号向量） | d=(n,φ,Md,Πd,p) | §4 决策引擎 | 无（MD 文字比较） | slide 5（口头） | 概念比较 |
| Eq 6（p13） | 规则节点求值 | eval(ϕi,S(r)) | §4 布尔求值 | `assets/fig3-decision-geometry-{zh,en}.svg` | slide 5 | 公式 + 玩具计算 |
| Fig 6 p14 | 规则表达式树：扁平 AND、NOR、XOR | 深度 1/2/3 树形 | §4 布尔表达 | `assets/src-fig6-rule-trees.png` | slide 13 | 原图 |
| Eq 7–9（p14） | 置信度均值、优先级 argmax、置信度 argmax | conf=均值 c_j；d*=argmax p_d；d*=argmax conf | §4 优先级 vs 置信度 | `assets/fig3-decision-geometry-{zh,en}.svg` | slide 5 | 公式 + 玩具对比 |
| Algorithm 1（p15） | 决策评估算法（优先级/置信度策略） | O(M·Lmax)，M≤50，Lmax≤10，<0.1 ms | §4 决策算法；§5 开销 | `assets/fig3-decision-geometry-{zh,en}.svg` | slide 5、slide 13 | 算法讲解 |
| Sec 4.5 p15–17 / Prop 1–2 | AND/OR/NOT 函数完备性证明 | 任意布尔策略可表达 | §4 表达力 | 无（公式/证明引用） | slide 5、slide 13 | 证明结论 |
| Fig 7 p17 | 组合逻辑电路与决策引擎三级对应（PLA、一般电路、任意深度） | Level 1–3 | §4 表达力 | `assets/src-fig7-circuit-correspondence.png` | MD 嵌入（Deck 备选未上） | 原图 MD |
| Eq 10（p18） | 模糊布尔运算 min/max/1−x | 模糊 AND=min；OR=max；NOT=1−x | §4 模糊语义 | `assets/fig3-decision-geometry-{zh,en}.svg` | slide 5 | 公式 + 玩具 |
| Sec 4.6–4.7 p18 | 模糊评估例子与可组合决策配置 | (0.95,0.88,0.72)→0.72；(0.99,0.98)→0.98 | §4 模糊语义 | 无 | slide 5（口头） | 例子引用 |
| Fig 8 p19 | MoE 门控与 VSR 布尔决策的结构类比 | 符号门 vs 学习 softmax | §4 MoE 类比 | `assets/src-fig8-moe-analogy.png` | slide 14 | 原图 + 边界 |
| Eq 11–12（p19） | 分层熵折叠解释 | U_l=H(M\|s,Z1:l)；U_l+1=U_l−I(...)≤U_l | §4 熵视角 | `assets/fig3-decision-geometry-{zh,en}.svg` | slide 5 | 公式 + 示意 |
| Fig 9 p20 | Transformer 式分层控制深度可视化 | 信号向量共享、逐层门控 | §4 类比 | 无（MD 文字） | slide 5（口头） | 类比说明 |
| p20–22 Sec 5 / Eq 13–15 | 插件执行模型、组合、语义缓存 | π 映射；Ψ=πn∘…∘π1；cos(eq,ee)≥θd；前顺序 fast_response→cache→RAG→modality→memory→system_prompt→header_mutation；四种后端；SSE/JSON 快返 | §5 插件链 | `assets/src-fig21-request-pipeline.png`（MD 嵌入） | slide 8、slide 13 | 公式 + 流程 |
| p22–27 Sec 6 / Fig 10 p23 | DSL 五类块（SIGNAL/ROUTE/PLUGIN/BACKEND/GLOBAL）示例配置 | 文中写 "12 supported types"，实际列出并示例 13 类信号（不一致，见边界） | §5 DSL 与可编程性 | 无（MD 引用） | slide 10（口头） | 文本清点 |
| Eq 16–19（p23） | DSL 布尔文法（OR/AND/NOT/SignalRef） | BoolExpr/AndTerm/Factor/SignalRef | §5 DSL | 无 | slide 10（口头） | 文法锚点 |
| Fig 11 p24 | 布尔表达式 AST 示例 | WHEN keyword("urgent") AND NOT domain("math") | §4 玩具查询、§5 DSL | 无（MD 文字） | slide 5 | 例子引用 |
| Fig 12 p25 | DSL 编译流水线：词法/语法/解析→YAML/CRD/Helm，反编译 round-trip | RouterConfig；3 种发射目标 | §5 DSL | 无（MD 引用） | slide 10（口头） | 流程说明 |
| Fig 13 p26 | 三级校验架构（语法/引用/语义）与 QuickFix | Error/Warning/Constraint | §5 DSL | 无（MD 引用） | slide 10（口头） | 流程说明 |
| Fig 14 p27 | 智能体策略合成：自然语言→DSL→路由质量反馈闭环 | coding agent + feedback | §5 DSL；§10 开放评估 | 无（MD 引用） | slide 10（口头） | 流程说明 |
| Sec 6.8–6.9 p26–28 | 初步实验（无数字）、可编程神经符号推理引擎定位 | 无数值结果 | §5、§10 边界 | 无 | slide 11、slide 15 | 诚实缺口 |
| p28–30 Sec 7 / Eq 20–23 / Fig 15 p30 | 安全层：越狱/PII 分类器、四后端、并行安全、分级响应 | Eq20 gjb；Eq21–22 对比最大链 Δ≥θ，默认 0.10；Eq23 gpii token NER；阈值例 0.4 严格/0.65 标准、0.65 公开/0.9 内部；零边际延迟=max(safety,intent) 声称；优先级 1001 block c≥0.9、500 warning 0.4≤c<0.9 | §7 安全信号与边界 | 无（MD 引用） | slide 8（口头） | 公式 + 文本 |
| p31–32 Sec 8 / Fig 16 p31 / Eq 24–27 | HaluGate 三阶段门控：Sentinel→Detector→Explainer；动作策略 | 40–60% 非事实查询跳过；Eq27 E[Cost]=Csent+pfactual·Cdet+k̄·Cnli；pfactual=0.5 时称 Det+Exp 降约 50%（解析式，无基准表） | §8 HaluGate 与成本玩具 | `assets/src-fig16-halugate.png` | slide 8、slide 14 | 原图 + 公式 + 玩具 |
| Table 1 p32 | HaluGate 四种动作：block/header/body/none | 语义四行（注意 pdf 文本抽取列错位，已按语义还原） | §8 动作策略 | `assets/fig4-lora-halugate-{zh,en}.svg` | slide 8、slide 9 | 表 + 图 |
| p32–35 Sec 9 / Eq 28–31 / Fig 17 p34 | LoRA 共享底座：线性内存问题、低秩适配、推理架构、模型家族、训练法 | n=6 时 900M 参数；r=32,d=768→2rd=49,152（原文称 ~0.02%，算术为 ~0.033%）；6 适配器 ≈295K；r∈{16,32,64} 训练；Q/V 投影；~6× 内存节省 | §6 LoRA 与内存 | `assets/src-fig17-lora-mom.png`、`assets/fig4-lora-halugate-{zh,en}.svg` | slide 7、slide 9 | 原图 + 公式 + 玩具 |
| Table 2 p35 | MoM 模型家族列表（11 个模型：domain/pii/jailbreak/sentinel/detector/explainer/feedback/modality/embedding/toolcall/intent） | 与 Sec 9.4 “ten tasks” 不一致（见边界） | §6 LoRA；§11 不一致清单 | 无（MD 表格） | slide 14 | 表 + 诚实标注 |
| p35–39 Sec 10 / Eq 32–33 / Fig 18 p36 | 语义模型选择：问题、评分法（Static/Elo，Eq33 P=1/(1+10^((Rj−Ri)/400))）、13 种算法分类 | Eq32 Quality−λCost；13 类算法 | §9 模型选择 | `assets/src-fig18-selection-taxonomy.png` | slide 10 | 原图 + 公式 |
| Eq 34–36（p36） | 嵌入选择、混合评分、级联期望成本 | Eq34 cos；Eq35 αR+βcos+γ(1−c)，权重和 1；Eq36 E[C]=Ck(1−P(q̂≥τ)) | §9 选择算法 | 无 | slide 10（口头） | 公式锚点 |
| Eq 37–43（p37） | 特征、KNN、KMeans、MLP、Thompson、GMTRouter、延迟评分 | Eq37–43 各自公式；延迟分 TPOT/TTFT | §9 选择算法 | 无 | slide 10（口头） | 公式锚点 |
| Fig 19 p38 / Eq 44 p39 / Sec 10.10 | ReMoM 广度调度 b=[4,2]；统一 Select 接口；成本感知两阶段 | b=[4,2]；Select:(eq,z,M,Θ)→(m*,c) | §9 选择与推理 | 无（MD 文字） | slide 10（口头） | 公式 + 示意 |
| p39–42 Sec 11 / Table 3 p40 / Fig 20 p40 | 四运行时（Candle/Linfa/ONNX/NLP Binding）、CGo、ModernBERT-32k YaRN、L4 基准、Matryoshka、runtime 选择 | Table 3 四运行时；L4：1K ~94 ms C1/~970 ms C10；4K ~955 ms C1/~9,389 ms C10（93%，7 OOM）；8K ~3,525 ms C1 失败 C10；CPU 较 GPU 慢约 45×（512 token）；Matryoshka 层 6/11/16/22 of 22，维 768→64/128/256/512 | §7 运行时与长上下文 | 无（MD 表/文字） | slide 15（口头） | 表 + 数字 |
| p42–45 Sec 12 / Fig 21 p43 / Eq 45 | Envoy ExtProc 双向流水线；10 步有序请求管线；多端点/多提供商；Responses API；授权工厂 | Eq45 r→r'→S(r')→d*→Πpre→m*→e*；提供商 OpenAI/Azure/Anthropic/Bedrock/Vertex/Gemini/vLLM；auth API key/OAuth2/OIDC/Cloud IAM/passthrough/custom | §7 请求管线 | `assets/src-fig21-request-pipeline.png` | slide 13 | 原图 + 公式 |
| p45–49 Sec 13 / Fig 22 p47 / Fig 23 p48 / Fig 24 p48 | 记忆生命周期、混合检索、RAG 后端、会话状态 | Q:/A: 片段 16KB 上限；熵门；滑窗 s=3,w=5；ReflectionGate 安全/时效/去重 Jaccard/预算；混合检索 cosine+BM25(k1=1.2,b=0.75)+n-gram Jaccard(n=3)，权重 0.7/0.2/0.1 或 RRF k=60；4× top-k 扩展；6 后端；memory/Redis/Milvus 状态 | §7 记忆与 RAG | 无（MD 引用） | slide 15（口头） | 流程 + 数字 |
| p49–50 Sec 14–15 | 可观测性（Prometheus 4 类指标 + OpenTelemetry spans）；部署（pip/K8s/operator/CRD/dashboard） | pip install vllm-sr && vllm-sr serve；standalone/gateway | §7 可观测与部署 | 无 | slide 15（附录） | 清单覆盖 |
| Table 4 p51 | 各信号延迟（A100，ModernBERT base） | Keyword/Context/Authz <0.1 / <0.5 ms；Language <0.5 / <1 ms；Embedding 15/45；Domain 60/120；Fact-check 55/110；Modality 50/100；Feedback 55/115；Complexity 50/105；Preference 55/110 ms | §3 信号成本；§8 证据总账 | `assets/fig2-evidence-{zh,en}.svg` | slide 6 | 表 + 重画 |
| Table 5 p51 | mmBERT-32K CPU FP32 vs GPU SDPA FP16（batch 1） | 512: 120/6.0 ms/20×；1,024: 263/7.7/34×；2,048: 809/14.1/57×；4,096: 2,664/57.6/46×；8,192: 9,656/237/41×；ONNX 算子 2,902→1,342、模型 1.2GB→587MB | §7 运行时；§8 证据总账 | 无（MD 表格；fig2 脚注涉及 Table 5 口径） | slide 15 | 表完整列出 |
| Table 6 p52 | SDPA vs CK FA（FP16、ROCm EP、3 分类器并行、C=1、MI300X） | 512 19/19/1.0×；1,024 26/23/1.1×；2,048 51/32/1.6×；4,096 167/51/3.3×；8,192/16,384/32,768 SDPA OOM vs FA 105/259/756 ms；局部窗口 128 | §7 长上下文；§8 证据 | `assets/fig2-evidence-{zh,en}.svg` | slide 6、slide 9 | 表 + 图 |
| Table 7 p52 | CK FA 并发负载（median/p95，C=1/10/20） | 512: 19/19, 77/123, 142/238；1,024: 23/24, 104/167, 189/325；2,048: 32/32, 141/234, 275/456；4,096: 51/52, 281/998, 521/847；8,192: 105/105, 601/873, 1,058/1,732；16,384: 259/260, 1,567/2,426, 3,089/4,817；32,768: 756/763, 5,406/7,503, 9,872/14,862 | §7 长上下文；§8 | `assets/fig2-evidence-{zh,en}.svg`（C=20 摘要） | slide 6 | 表完整列出 + 图摘要 |
| Table 8 p53 | 独立微调模型 vs LoRA 适配器内存（ModernBERT base 150M） | n=1 573/573；n=3 1,719/574；n=6 3,438/575 MB；称 ~6× 节省；延迟收益来自并行而非 LoRA | §6 LoRA；§8 证据 | `assets/fig2-evidence-{zh,en}.svg`、`assets/fig4-lora-halugate-{zh,en}.svg` | slide 6、slide 9 | 表 + 图 + 玩具 |
| Table 9 p53 | 四类部署场景的组合式编排（医疗隐私、成本优化、多云企业、多轮助手） | 每场景不同信号子集/选择算法/插件链；同一二进制；定性配置矩阵 | §10 场景与边界 | 无（MD 表格） | slide 11 | 表 + 场景讲解 |
| Table 10 p54 | 端到端测试框架 8 个 profile（多端点、多提供商认证、AuthZ-RBAC、ML 选择、关键词路由、嵌入路由、RAG+Responses、路由策略） | 8 行“验证行为”，无数值准确率 | §10 验证方式 | 无（MD 表格） | slide 11 | 表 + 缺口说明 |
| Fig 25 p55 / Sec 16.9 | 统一 MoM 评估流水线（数据/模型加载、ProcessPoolExecutor、OOM 恢复） | 配置规范 MMLU-Pro/Presidio；weighted F1/per-class P/R；JSON/CSV | §10 评估流水线 | `assets/src-fig25-mom-eval.png` | slide 11 | 原图 |
| Sec 16.5 p53 | 决策引擎开销 | <0.1 ms（10 决策×3 条件）；<0.5 ms（100 决策×5 条件），正文数字无表 | §5 决策开销；§8 | `assets/fig2-evidence-en.svg` | slide 6 | 文本 + 图上摘要 |
| Sec 16.6–16.8 p53 | 组合场景验证；端到端测试；语义缓存 | 8 profile；语义缓存 θ=0.92：精确 100% 命中 <5 ms；改写 60–80% 命中（无数据集细节） | §10 验证与边界 | `assets/fig2-evidence-{zh,en}.svg`（缓存数字） | slide 11 | 文本 + 边界 |
| Sec 16.10 p54 | 开放评估（Open Evaluation） | 明确指出模型选择质量对比、HaluGate 在 HaluEval/FActScore 的准确率、大规模路由质量评估“under preparation”；无路由准确率/精度结果 | §10 开放评估；§11 边界 | 无 | slide 11、slide 15 | 缺口明示 |
| p55–57 Sec 17–18 | 相关工作；结论；未来方向 | 结论称生产上 600+ merged contributions、50+ engineers；结论另称 signal extraction “sub-10 ms”（与 Table 4 学习型 15–120 ms 口径不一致，见边界） | §7 相关工作；§11 边界 | 无 | slide 12、slide 15 | 文本覆盖 |
| p58–61 References | 参考文献 [1]–[47]（含 Shannon 1938/1948、RouteLLM、RouterDC、AutoMix、LoRA、ModernBERT、YaRN、MoE、Envoy、Milvus 等） | 47 条 | §11 延伸阅读 | 无 | slide 15（链接） | 参考文献清点 |

**原图信息清单（11 张 source figure 抽取，均为 1700×2200 页渲染后像素裁切，宽 ≥800px 且 >8KB，无整页 dump）**

| 文件 | 原文页/图 | 输入→分支→输出与箭头 | 关键符号/文字 |
|---|---|---|---|
| `assets/src-fig1-shannon-correspondence.png` | p2 Fig 1 | 信源→发射机→信道→接收机→信宿；下方 VSR 信号提取→决策→模型→响应；虚线分信息论/路由区 | Shannon 系统 ↔ VSR 流水线 |
| `assets/src-fig3-three-layer-architecture.png` | p6 Fig 3 | 请求→Layer1 信号提取→Layer2 布尔决策→Layer3 插件链→模型/响应；底部 Response signals 闭环虚线回 Layer1/2 | Γ、S(r)、d*、e*、closed loop |
| `assets/src-fig4-signal-taxonomy.png` | p8 Fig 4 | 请求并行进入启发式（4）与学习型（9）信号；仅被引用的信号求值，汇聚为 S(r) | 13 类信号、lazy evaluation |
| `assets/src-fig6-rule-trees.png` | p14 Fig 6 | 三个表达式树：(a) 扁平 AND 三叶；(b) NOR；(c) XOR 用 AND/OR/NOT 组合 | 深度 1/2/3、布尔树 |
| `assets/src-fig7-circuit-correspondence.png` | p17 Fig 7 | Level1 PLA（与平面/或平面）↔扁平决策；Level2 一般组合电路↔树；Level3 任意深度 | 与/或/非对应、表达力 |
| `assets/src-fig8-moe-analogy.png` | p19 Fig 8 | 左：稀疏 MoE 学习门控 top-k 专家；右：VSR 布尔公式选决策/候选池 | 符号门 vs 学习 softmax |
| `assets/src-fig16-halugate.png` | p31 Fig 16 | 查询→Sentinel→（非事实 40–60% 虚线跳过）→事实型进入 Detector→Explainer→动作策略 | 三阶段门控、40–60% |
| `assets/src-fig17-lora-mom.png` | p34 Fig 17 | 输入 x→冻结底座 W 与任务适配器 BiAi 并行→组合输出→任务头 | 单底座多适配器、n 任务 |
| `assets/src-fig18-selection-taxonomy.png` | p36 Fig 18 | 13 种选择算法按机制分族：评分、嵌入、级联、经典 ML、RL 等 | 13 类选择算法 |
| `assets/src-fig21-request-pipeline.png` | p43 Fig 21 | 请求路径（解析→信号→决策→前置插件→选择→路由）与响应路径（后置安全/HaluGate→缓存→响应）双向 | ExtProc、pre/post、short-circuit |
| `assets/src-fig25-mom-eval.png` | p55 Fig 25 | 配置/数据集→加载器→模型注册表→进程池推理→混淆矩阵/指标→结果 | Per-class P/R、OOM 恢复 |

---

## 论证图

Claim–Evidence 图（证据等级只用“直接证据 / 间接证据 / 讲者推断 / 外部补充”四档；边界列写不能证明什么）：

| Claim ID | 核心主张 | 证据等级 | 证据锚点 | 能证明 | 不能证明/边界 | MD 落点 | PPT 落点 |
|---|---|---|---|---|---|---|---|
| C0 | PDF 是 VSR 框架论文，不含 d3-turbo 专属实验；目录 #105 以 d3-turbo 命名并注明无专属论文、用本框架论文替代；博客 d3-turbo 数字不在 PDF，不能当论文事实 | 直接证据（PDF 全文负向核查 + 目录行 148/223 + 博客线索） | PDF p1–61 全文无 “d3-turbo/Jev/2.12/71.7/255”；目录第 148、223 行；归档博客 `2026/articles/hliQwO7wFzx7J3rGl4KErQ.md` | 命名与来源关系、为何本包讲 VSR 而非产品评测 | 不能证明 d3-turbo 产品性能、Jev 指数或与 VSR 的具体实现差距（均未验证） | §0 口径、§11 边界 | slide 1、slide 11、slide 14、slide 15 |
| C1 | 决策层用 AND/OR/NOT 布尔公式表达规则，函数完备；同一套三层结构可按配置组合信号、决策与插件 | 直接证据（形式命题 + 架构定义） | Prop. 1–2（Sec 4.5, p15–17）；Eq 6/10/16–19；Fig 3/7/10 | 可表达任意布尔策略；配置化编排的设计空间 | 表达力不等于路由准确率；假设信号已经被正确提取且置信度已校准 | §4 决策引擎、§2 核心思想 | slide 4、slide 5、slide 13 |
| C2 | 路由可视为不确定性削减：信号把候选模型熵从 log2 K 往下压；优先级在命中规则中取最大 p，置信度策略取最大均值/模糊值，两者可给出不同选择 | 间接证据（原文 Fig 2 明确为示意 + 形式定义 Eq 7–12；本包玩具为讲者推断） | Fig 2（p3，illustrative）；Eq 7/8/9/10；Eq 11–12；Sec 4.2–4.3/4.6 | 决策几何、优先级与置信度的机制差异、可手算例子 | 不能证明真实流量上的熵下降幅度或优先级优于置信度（无对比实验） | §3 玩具、§4 决策几何 | slide 2、slide 5 |
| C3 | 信号层需求驱动并行求值：启发式亚毫秒、学习型 15–120 ms；并行墙上时间由最慢活跃信号主导；决策引擎开销 <0.1/<0.5 ms；原文称 3–5/13 活跃可降延迟 50–70% | 直接证据（Table 4、Sec 16.5）+ 声称边界（Sec 3.4 无表） | Table 4（p51）；Sec 3.4（p11）；Sec 16.5（p53）；Algorithm 1 复杂度 O(M·Lmax) | 实测信号延迟范围、并行 vs 串行机制、决策层开销量级 | 50–70% 降幅无对应数据表/口径；Table 4 为单 A100、ModernBERT base；未报告与基线路由器端到端延迟对比 | §3 信号成本、§5 决策开销、§8 证据 | slide 6、slide 13 |
| C4 | LoRA 适配器让 n 个分类器共享一个冻结底座：内存从线性 n×底座参数 降到 底座参数+n·2rd；实测 n=6 时 3,438→575 MB（≈6×）；每个适配器 2rd=49,152 参数 | 直接证据（Table 8 实测 + Eq 28–31 解析） | Table 8（p53）；Eq 28–31（p33）；Fig 17（p34）；Sec 16.4 | 共享底座显著降内存；参数开销小（约 0.03%/适配器） | 原文称每适配器 ~0.02%，算术为 49,152/150M≈0.033%；Table 8 按整数 MB 取整（正文 ~0.2 MB/适配器与 +2 MB/6 个不完全对齐）；延迟收益来自并行执行而非 LoRA；每个任务仍需一次前向 | §6 LoRA、§8 证据、§11 边界 | slide 7、slide 9、slide 14 |
| C5 | 长上下文分类器存在 SDPA 内存墙：SDPA 在 8K 及以上 OOM，CK Flash Attention 可跑到 32K；4K 时 167→51 ms（3.3×）；并发 C=20 时 4K 521/847 ms、32K 9,872/14,862 ms（median/p95） | 直接证据（Tables 6–7 实测） | Table 6/7（p52）；Sec 16.3；Fig 20/Table 3 | 特定硬件/配置下 CK FA 消除 OOM 并给延迟数据 | 仅 AMD MI300X ROCm EP、FP16、3 分类器；是分类器推理延迟，不是路由准确率；未与其它注意力实现全面对比 | §7 运行时长上下文、§8 证据 | slide 6、slide 9、slide 15 |
| C6 | 决策级插件链与 HaluGate 门控：Sentinel 先识别事实型查询（称非事实型 40–60% 跳过），仅事实型进入 Detector/Explainer；解析式 E[Cost]=Csent+pfactual·Cdet+k̄·Cnli，pfactual=0.5 时称 Det+Exp 期望成本降约 50%；语义缓存 θ=0.92 精确 100%/<5 ms、改写 60–80% | 间接证据（设计 + 解析成本模型 + 正文声称；无检测准确率表） | Fig 16（p31）；Eq 24–27（p31–32）；Table 1（p32）；Sec 16.8（p53） | 门控设计、成本模型、动作策略、缓存阈值与声称命中行为 | 40–60% 与 50% 均为正文/解析声称，无基准表；Eq 27 只把 C_det 乘 pfactual，若 k̄ 是仅事实型均值则 Explainer 项未按门控缩减；HaluGate 准确率（HaluEval/FActScore）原文 Sec 16.10 明确尚未报告；缓存无数据集与基线 | §8 HaluGate、§9 插件与部署、§11 边界 | slide 8、slide 9、slide 11、slide 14 |
| C7 | 同一系统二进制可通过配置覆盖多场景（医疗隐私、成本优化、多云、多轮助手），端到端测试框架有 8 个 profile；Table 9/10 给出场景-信号-选择算法-插件映射 | 间接证据（配置矩阵 + 定性测试行为清单） | Table 9（p53）；Table 10（p54）；Sec 16.6–16.7；Fig 25（p55） | 组合化部署的设计覆盖范围、验证了哪些行为类别 | Table 9/10 为定性描述，无每场景准确率/延迟数值，不是受控性能对比 | §10 场景与验证、§11 边界 | slide 11、slide 14 |
| C8 | 论文尚未给出端到端路由质量/模型选择算法准确率对比，也未报告 HaluGate 标准基准检测精度；评估部分聚焦延迟、内存、规则与定性行为 | 直接证据（原文 Sec 16.10 明示“under preparation”） | Sec 16.10（p54）；Sec 6.8 初步实验无数值；Tables 4–10 内容核查 | 当前证据边界：本论文不能支撑“更准/更优路由质量”的结论 | 不能证明 VSR 相对 RouteLLM/RouterDC/AutoMix 的准确率或成本优势；不能证明任一路由策略的质量上限 | §10 开放评估、§11 边界 | slide 11、slide 14、slide 15 |
| C9 | 工程实现横跨 DSL 编译/校验、四运行时（Candle/Linfa/ONNX/NLP）、ExtProc 双向流水线、记忆与 RAG 混合检索；结论称生产 600+ 合并贡献、50+ 工程师 | 间接证据（架构与工具链描述 + 结论自述；无独立吞吐/质量表） | Fig 10–14、Table 3、Fig 20–24、Eq 45；Sec 12–15；Sec 18（p56） | 系统边界与工程规模自述、组件如何拼装 | 无编译成功率、运行时全面对比、长期稳定性的独立数据；结论“sub-10 ms signal extraction”与 Table 4 学习型信号 15–120 ms 口径不一致；正文“12 supported types”与实际 13 类不一致；Sec 9.4 “ten tasks”与 Table 2 的 11 个模型不一致 | §5 DSL、§7 管线、§11 边界 | slide 10、slide 13、slide 14、slide 15 |

---

## 论文类型路由

主导类型：系统/效率
次要类型：新机制/新模块

路由理由：论文的核心贡献是把异构信号、布尔决策、插件链、LoRA 多任务分类器与多运行时推理组织成一个可部署的路由系统，并用 Tables 4–8 实测延迟/内存/并发（A100、MI300X），同时尚未给出路由准确率或精度对比（Sec 16.10 明确 open evaluation）；因此主线必须是“系统机制 + 效率证据”，把“新机制”作为服务系统目标的次要类型，而不能按“实证/分析（准确率对比）”或“新任务/Benchmark”来讲，否则会越出原文证据边界。
证据入口：Table 4–8（pp. 51–53）延迟/内存/注意力墙；Sec 16.5 决策开销；Sec 16.8 缓存；Sec 16.10 Open Evaluation（p54）；Fig 3/4/16/17/18/21/25；式 6–12、24–31、44–45。

---

## 费曼备课蓝图

**一句话人话**：给大模型请求做“分流”时，不要只让一个难度分数决定；先把请求拆成可解释的信号，用布尔公式按优先级选出一条决策，再让这条决策带着自己的插件和候选模型池去执行；每个分类器不要各存一份大模型，而是共享一个冻结底座加小适配器；昂贵检查（幻觉检测）先用轻量哨兵把大部分请求挡在门外。

**旧范式 → 新假设的因果卡**

| 项目 | 内容 |
|---|---|
| 旧范式 | 基于单维难度/奖励分数的二选一路由（如 RouteLLM 类），或人工 if/else + 全局中间件；每个分类任务独立微调一份模型 |
| 为何曾经合理 | 单一强/弱模型切换简单，打分规则易部署；独立微调实现直观，前期任务少时内存可承受 |
| 何时失败 | 请求同时含意图、语言、领域、安全、PII、成本、多轮状态；单分数不可解释且难组合；全局插件无法按决策裁剪；n 个分类器 → n 倍内存；长上下文分类器在 8K 以上 SDPA OOM |
| 本文改写假设 | 路由 = 信号提取 + 布尔决策 + 决策级插件链三层；信号按需并行提取，决策层用函数完备的 AND/OR/NOT + 优先级/置信度；分类器共享冻结底座（LoRA）；昂贵检测用轻量 Sentinel 门控；同一二进制靠配置覆盖场景 |
| 证据入口 | 架构 Fig 3（p6）/ Fig 4（p8）；表达力 Prop. 1–2（p15–17）与 Fig 7（p17）；信号/内存/注意力实测 Table 4–8（pp. 51–53）；插件/HaluGate Fig 16、Eq 24–27（p31–32）；场景 Table 9–10（p53–54） |

**四问式讲解（每模块）**
1. 卡点是什么：请求维度多且要求可解释/可组合；每任务独立模型内存线性增长；长上下文分类器 O(N²) 显存墙。
2. 本文怎么做：三层流水线（信号→决策→插件）；布尔公式+优先级策略（或置信度/模糊策略）；LoRA 适配器；CK Flash Attention；Sentinel 门控；DSL 编译。
3. 为什么 work：信号把不确定候选集压缩；AND/OR/NOT 函数完备可表达任意布尔策略；LoRA 只增 2rd 参数/任务；分块注意力避开稠密 mask；门控把昂贵阶段只留给事实型查询。
4. 边界是什么：表达力≠准确率；延迟表是特定硬件与分类器推理，不是路由质量；HaluGate 准确率与路由准确率未报告；部分声称只有解析式/正文数字；命名是框架论文而非 d3-turbo 专属实验。

**可算 toy（全部可手算，数值同时写入 MD/SVG/Deck 备份；除标注外均为讲者构造，不是论文实测）**

- **Toy 1｜布尔决策、优先级与模糊语义**：玩具查询 “urgent math problem”。两信号：`keyword("urgent")` → s=1, c=0.80；`domain("math")` → s=1, c=0.90。规则：D1 p=300: keyword AND NOT domain；D2 p=200: keyword AND domain；D3 p=100: domain。求值：D1 = 1 AND (1−1) = 1 AND 0 = 0；D2 = 1 AND 1 = 1；D3 = 1。优先级（Eq 8）选 D2（200 > 100）。清晰置信（Eq 7）取命中叶子均值：(0.80 + 0.90) / 2 = 0.85。置信度策略（Eq 9）会选 D3（0.90 > 0.85）；模糊 AND（Eq 10）D2 = min(0.80, 0.90) = 0.80，D3 = 0.90。候选模型从 4 个先验（log2 4 = 2 bits）经 domain 信号缩到 2 个（1 bit），经决策缩到 1 个（0 bits；与原文 Fig 2 同类的示意，不是实测）。若 keyword 翻为 s=0（c=0.20），只剩 D3 命中，D3 以 0.90 胜出；若用置信度策略也同样选 D3，因此该玩具证明“优先级与置信度可以分歧”，但不证明哪个更准。
- **Toy 2｜信号并行的算术**：Table 4 的 7 个学习型信号中位延迟：embedding 15 + domain 60 + fact-check 55 + modality 50 + feedback 55 + complexity 50 + preference 55 = 340 ms（讲者串行算术，原文未给串行基线）；并行墙上时间约等于最慢活跃信号 60 ms 中位（120 ms p99）。这只说明“并行应看最大值”，不能把 340 ms 当成论文测得的加速基线。
- **Toy 3｜LoRA 内存与参数**：每个适配器参数 2rd = 2 × 32 × 768 = 49,152；6 个适配器 = 6 × 49,152 = 294,912 ≈ 295K，占 150M 底座约 0.197% ≈ 0.20%。注意 49,152 / 150,000,000 ≈ 0.0328%（约 0.033%），原文写“~0.02%/适配器”偏低约 1.6×，但“开销可忽略”的方向不变。Table 8 实测 n=1: 573 vs 573 MB；n=3: 1,719 vs 574 MB；n=6: 3,438 vs 575 MB；n=6 节省 3,438 MB 减去 575 MB 得 2,863 MB（3,438 / 575 ≈ 5.98×）。
- **Toy 4｜HaluGate 门控成本**：取 Eq 27 `E[Cost] = Csent + pfactual·Cdet + k̄·Cnli`；玩具输入 Csent=1、Cdet=10、Cnli=4、pfactual=0.5（任意单位，非实测）。不门控：1 + 10 + 4 = 15。若 k̄=0.5 为无条件平均（0.5 × 1 个被标记 span）：1 + 0.5×10 + 0.5×4 = 1 + 5 + 2 = 8.0；Detector+Explainer 从 10+4=14 降到 5+2=7，正好降 50.0%，总成本从 15 降到 8（降约 46.7%）。若 k̄=1.0 是“仅事实型查询”的均值，则公式给出 1 + 5 + 4 = 10.0，Detector+Explainer 从 14 降到 9（降约 35.7%），不再是 50%。这暴露 Eq 27 中 k̄ 定义的口径问题：要让原文“约 50%”在公式下成立，k̄ 必须已把被门控跳过的查询按 0 span 计入平均，或 Explainer 也被 pfactual 门控。

**边界与反事实（必须主动讲）**
1. 无路由准确率/模型选择质量对比：Sec 16.10 明说在准备中；因此不能声称 VSR “更准”，只能讲系统机制与延迟/内存实测。
2. 无可解释性消融：没有 priority vs confidence vs fuzzy 的准确率/延迟对照；本包玩具只说明语义差异。
3. 延迟表条件特定：Table 4 是 A100 + ModernBERT base；Tables 5–7 是 MI300X/ROCm/CK；Table 8 内存是整数 MB 取整；不可无条件外推到其它 GPU/模型。
4. 部分数字仅正文/解析式：3–5/13 活跃降 50–70%（Sec 3.4 无表）；40–60% 跳过与约 50% 成本降（Eq 27 解析）；决策开销 <0.1/<0.5 ms（Sec 16.5 正文）；结论“sub-10 ms signal extraction”与 Table 4 学习型 15–120 ms 冲突。
5. 论文内部不一致：Sec 6.2 写 “12 supported types” 但列出并示例 13 类信号；Sec 9.4 写 “ten tasks” 但 Table 2 列 11 个 MoM 模型；每适配器 “~0.02%” 与算术 0.033%；Table 8 正文 “~0.2 MB each” 与 n=6 仅 +2 MB（取整）不精确对齐；Eq 27 的 k̄ 定义不明。
6. 反事实检查：把 keyword 翻成 0 → 只剩 D3 命中；把 D2/D3 优先级互换 → D3 以 100? 若 D2=100、D3=200 则 D3 胜；去掉 Sentinel 门控（p变 1）→ 玩具成本 15；把 SDPA 用回 8K/32K → Table 6 显示 OOM；把 LoRA 去掉（独立模型）→ Table 8 到 3,438 MB；把全部学习型信号串行 → 玩具算术 340 ms。
7. 命名范围：上述所有“论文/原文”均指 VSR PDF；d3-turbo 的产品数字（26.09B、255 问 2.12 秒、Jev 71.7 等）来自归档博客，未在 PDF 验证，不进入任何结论。

**teach-back 检查题（含答案与落点）**
1. 问：同一个玩具查询，为什么优先级选 D2 而置信度策略会选 D3？答：D2 优先级 200 > D3 的 100；置信度看命中叶子均值 0.85 低于 D3 的 0.90；两策略目标不同。（MD §4，slide 5）
2. 问：若 keyword 匹配翻为 0，哪条规则赢？答：只剩 D3 命中，D3 以 0.90 胜出；优先级不再起区分作用。（MD §4 toy，slide 5/13）
3. 问：n=6 时 LoRA 省了多少内存？为什么不能说延迟收益来自 LoRA？答：3,438 MB 减去 575 MB 得 2,863 MB，约 6×；原文 Sec 16.4 说延迟下降来自并行执行，不是 LoRA 本身。（MD §6/§8，slide 9/14）
4. 问：HaluGate 的 50% 成本下降在什么条件下才与 Eq 27 一致？答：若 k̄ 是无条件均值（含被跳过的 0 span 查询）或 Explainer 也被门控；若 k̄ 仅事实型均值则公式只给出约 36%。（MD §8，slide 9/14）
5. 问：本论文能不能回答“VSR 比 RouteLLM 路由更准”？答：不能；Sec 16.10 明确路由质量对比尚未报告；本包只支持系统机制和 Tables 4–8 的延迟/内存证据。（MD §10/§11，slide 11/15）

**教学落点矩阵**

| 内容 | MD 落点 | SVG/原图 | Deck 落点 |
|---|---|---|---|
| 三层架构与组合式编排 | §2、§4 | `src-fig3`、`fig1-overview-*` | slide 4、slide 15 |
| 布尔决策/优先级/模糊与玩具 | §4 | `fig3-decision-geometry-*`、`src-fig6/7` | slide 5、slide 13 |
| 信号延迟与决策开销 | §3、§5、§8 | `fig2-evidence-*` | slide 6 |
| LoRA 内存/注意力墙/HaluGate 成本 | §6–§8 | `fig4-lora-halugate-*`、`src-fig17/16` | slide 7–9、slide 14 |
| 选择算法、场景、开放评估与命名范围 | §9–§11 | `src-fig18/25`、`fig2-evidence-*` | slide 10–11、slide 15 |

---

## 分层 Deck 计划

核心收获：听众离场时应能用自己的话讲清三件事——（1）VSR 的路由不是单分数，而是“信号提取→布尔决策（优先级/置信度/模糊）→决策级插件链”的三层机制；（2）为什么内存和长上下文可行——LoRA 共享底座把 n=6 的 3,438 MB 降到 575 MB，CK Flash Attention 让 8K–32K 不再 OOM；（3）证据边界——论文只报了信号/决策/分类器延迟、内存、并发与场景配置，路由质量与 HaluGate 检测准确率仍开放，且 PDF 是 VSR 框架论文而非 d3-turbo 专属实验。

主线（12 页，slide 1–slide 12，15分钟）：
- slide 1 封面与范围（0.5 分钟）：标题、三层/13 信号/15 分钟数字、d3-turbo 命名声明；口播：“今天讲的是 VSR 框架论文，目录把它挂在 d3-turbo 主题下，但产品数字不在论文里。”
- slide 2 旧范式与因果（1 分钟）：单分数路由与独立分类器的旧路径，为何失效；配 `src-fig1-shannon-correspondence.png`。
- slide 3 问题场景（1.5 分钟）：信号维度多、策略要组合、资源受限三大张力；配 `src-fig4-signal-taxonomy.png`；检查题 1 的铺垫。
- slide 4 核心思想（1 分钟）：同一三层机器换配置就换行为；配 `fig1-overview-en.png`；高亮 S(r)、d*、插件链与闭环。
- slide 5 机制 A：布尔决策与决策几何（1.5 分钟）：玩具查询、2×2 分区、优先级 vs 置信度、模糊 AND；配 `fig3-decision-geometry-en.png`；teach-back 题 1/2。
- slide 6 证据 A：信号延迟与决策开销（1.5 分钟）：Table 4 数值、并行 vs 串行 340 ms 玩具、决策 <0.1/<0.5 ms；配 `fig2-evidence-en.png`；明确 50–70% 声称无表。
- slide 7 机制 B：LoRA 共享底座（1.5 分钟）：2rd = 49,152、6 个 ≈295K、n=6 内存 3,438→575 MB；配 `src-fig17-lora-mom.png`；指出 0.02% vs 0.033% 与“并行带来延迟收益”。
- slide 8 机制 C：决策级插件与 HaluGate（1.5 分钟）：Sentinel→Detector→Explainer、40–60% 跳过、Eq 27 与成本玩具、Table 1 动作策略；配 `src-fig16-halugate.png`；teach-back 题 4。
- slide 9 证据 B：内存曲线、注意力墙与成本（1.5 分钟）：Table 8 内存曲线、SDPA OOM vs CK FA 756 ms@32K、HaluGate 成本 15→8 与 k̄ 两种口径；配 `fig4-lora-halugate-en.png`。
- slide 10 机制 D / 选择算法（1 分钟）：13 种语义选择算法与 Eq 32/44、ReMoM b=[4,2]；配 `src-fig18-selection-taxonomy.png`；讲清选择器在 d* 的候选池内工作。
- slide 11 证据 C / 场景与开放评估（1.5 分钟）：Table 9 四场景、Table 10 八 profile、语义缓存 θ=0.92、Sec 16.10 未报告路由质量与 HaluGate 准确率；配 `src-fig25-mom-eval.png`；teach-back 题 5。
- slide 12 收束（0.5 分钟）：三句话总结 + 三个可证伪检查 + 命名/证据边界；大字 KPI 版式（无外图）。

追问备份（2 页，slide 13–slide 14）：
- slide 13 追问：布尔表达力与请求管线细节——规则树/电路对应/属性与 Algorithm 1、Eq 45 请求-响应路径；配 `src-fig6-rule-trees.png` 与 `src-fig21-request-pipeline.png`；准备回答“AND/OR/NOT 真的完备吗、插件在哪执行、短路在哪里”。
- slide 14 追问：证据边界与论文内部不一致——Table 2 与 “ten tasks”、12 vs 13 类型、0.02% vs 0.033%、Eq 27 k̄、Table 8 取整、结论 sub-10 ms 口径；配 `src-fig8-moe-analogy.png`；准备回答“哪些结论不能声称”。

课后附录（1 页，slide 15）：
- slide 15 附录：论文/代码/目录与复现入口、61 页全量清点索引、构建与校验命令；配 `src-fig3-three-layer-architecture.png`；供课后自查与延伸阅读（Sec 17 相关工作、p58–61 参考文献）。

时间箱：主线 12 页共 15 分钟，每页约 1–1.5 分钟；追问备份每页 2–3 分钟按需展开；附录 1 分钟或不讲。slide 13–15 不计入 15 分钟主线。

---

## 五角色评审

**学弟/基础较差（目标：听懂且能复述）**
- 问题 1：初稿把 “Mixture-of-Modality” 和 MoE 混在一起，容易以为是在讲多模态生成模型架构。修改：在 MD §0 与 slide 1/2 先定义“MoM = 多个完整模型组成的池，router 负责选模型”，并把原文 Fig 8 放在备份 slide 14 只作类比，不当作生成架构。
- 问题 2：优先级（priority）和置信度（confidence）都是“打分”，容易分不清。修改：在 MD §4 与 slide 5 用同一玩具查询给出分歧结果（D2 vs D3），并配 2×2 信号空间分区图；图与 MD 数值一致（0.80/0.90/0.85/0.80）。
- 问题 3：“并行信号”容易误以为所有 13 类每次都算。修改：明确原文是需求驱动 3–5/13 active、未引用信号惰性不求值；slide 6 标出 Table 4 与“50–70% 声称无表”的区别，并在附录给术语小抄。
- 问题 4：公式太多容易放弃。修改：MD 只保留主干公式（Eq 7/8/9/10/27/28–31），其余给锚点；slide 5/9 均先给手算 toy 再回公式；teach-back 3 题放进 MD 与 slide 5/9/11。

**导师（目标：证据链、边界、可复现性）**
- 问题 1：初稿按“系统更强/更准”叙事，但原文 Sec 16.10 明确路由质量对比尚在准备，没有准确率表。修改：把主导类型定为“系统/效率”，在论证图 C8 与 slide 11 明示 Open Evaluation；底部结论改为“机制+延迟/内存证据”，不写路由质量优劣；增加可复现证据锚点（Table 4 的单 A100/ModernBERT 条件、Tables 6–7 的 MI300X/ROCm/3 分类器/C=1/10/20、Table 8 取整）。
- 问题 2：50–70% 降延迟、HaluGate 40–60% 与 50% 成本降、决策 <0.1/<0.5 ms 的来源等级不同，初稿混在一起。修改：在 REVIEW 论证图区分“直接证据（Table 4/5–8、Sec 16.5）”与“解析/正文声称（Sec 3.4、Eq 27）”；MD §11 与 slide 11/14 列“未报告/仅解析”清单；HaluGate k̄ 口径歧义显式写出两种算例 8.0 与 10.0。
- 问题 3：结论 “sub-10 ms signal extraction” 与 Table 4 学习型 15–120 ms 冲突。修改：不采用 sub-10 ms 作为结论数字；在 MD §11 与 slide 14 作为口径不一致记录，主线只用 Table 4 区间。
- 问题 4：命名范围若不写清，会被误读成 d3-turbo 评测。修改：REVIEW C0 + MD §0/§11 + slide 1/11/15 四重声明；所有外部产品数字仅标注“博客线索，未验证”。

**UI 设计师（目标：可读、可查、视觉不是文本框堆叠）**
- 问题 1：旧版 SVG 是“文字装在圆角框里”的流程堆叠，缺坐标轴、尺度、图例，不能支撑机制与证据讲解。修改：重画 4 对双语 SVG：`fig1-overview` 保留三层与短路/闭环并嵌入玩具读数；`fig2-evidence` 用带坐标刻度的横向条形图（Table 4 的 11 行）、分组柱图（Table 8 三组 n=1/3/6）、对数轴（Tables 6–7 的 C=1 SDPA vs CK FA）与实验设计条（假设/干预/对照/指标/反事实）；`fig3-decision-geometry` 用熵阶梯、2×2 优先级划分、可算表格与检查题；`fig4-lora-halugate` 用内存折线图、门控流程与成本条形对比（15/10/8）。统一色板（蓝 #2563eb / 青 #0d9488 / 橙 #ea580c / 紫 #7c3aed，底 #f8fafc），EN 无 CJK。
- 问题 2：自检初版 SVG 渲染后发现：fig2 Panel A 的 “60/120、55/110” 数值在右边缘被裁；fig3 Panel A 的坐标轴标题与 “2 bits” 标签/柱子重叠；fig3 Panel B 的说明文字伸到规则框下；fig4 右栏成本注意事项溢出右侧边界。修改：fig2 将作图区收窄至 x=120..308 并复测；fig3 将 “2 bits/1 bit” 移入柱内、重排熵阶梯坐标与标签；缩短图内说明；fig4 把注意事项改为三行换行并整体上移、动作策略分两行；随后重新渲染确认全部文字在画布/面板内。
- 问题 3：原要求 headless Edge 渲染检查，但本机 Edge 在隔离 `--user-data-dir` 下执行 `--headless=new --screenshot` 与 `--dump-dom` 均返回 exit 0 且无输出文件（多次参数组合复现；未触碰用户已运行的 Edge 进程）。修改/披露：保留尝试记录，改用同机 headless Firefox（`--profile .tmp-d3turbo/ff-profile`，仍为隔离临时 profile，不改用户浏览器）完成 8 张 SVG 的 1200×700 PNG 渲染与目视检查；在“校验与复现记录”中如实写明 Edge 失败与 Firefox 替代，不混称 Edge 已成功。
- 问题 4：Deck 视觉规范。修改：定 1280×720、白底深字、单一主强调蓝 + 次强调橙；标题 30–36pt，正文 ≥13pt（以 13–18pt 为主），脚注 10.5–11pt；每页一图或原生表格/KPI 版式，method/evidence 页全部带图；不使用 emoji 与装饰性竖条；封面用大数字（3 layers / 13 signals / 0 accuracy tables? 避免否定式大数字—用 3 / 13 / 15 min）与色块做视觉锚点。

**原作者（目标：准确、别替我补没说过的结论）**
- 问题 1：把 “ten tasks” 当成恰好 10 个模型。核对：Sec 9.4 写 “single base model binary serves all ten tasks”，但 Table 2 列 11 个模型（domain/pii/jailbreak/sentinel/detector/explainer/feedback/modality/embedding/toolcall/intent）。修改：MD §6/§11 与 backup slide 14 明确列出 11 个并指出正文 “ten tasks” 不一致，不私自改数。
- 问题 2：Sec 6.2 “12 supported types” 与正文实际 13 类信号冲突。修改：MD §3/§11、REVIEW 清点表与 slide 14 均写“文中称 12，列出且示例为 13（keyword, context, language, authorization, embedding, domain, fact_check, feedback, modality, complexity, jailbreak, pii, preference）”，不掩盖。
- 问题 3：LoRA 参数占比 “~0.02%” 与算术不符。修改：保留原文引用并给出计算 49,152 / 150,000,000 ≈ 0.0328%（约 0.033%），并在 MD/SVG/REVIEW 标“差约 1.6×，方向不变”；同时 Table 8 正文 “~0.2 MB each” 与 n=6 仅 +2 MB 的取整差也写明。
- 问题 4：HaluGate Eq 27 的 “~50%” 声称与 k̄ 定义。修改：不把 50% 当实测；在 MD §8、fig4、slide 9/14 给出两种 k̄ 口径（无条件 0.5 → 50.0%；仅事实型 1.0 → 35.7%）并说明公式成立条件。
- 问题 5：结论 “sub-10 ms” 与 Table 4 学习型信号冲突；声称与实现细节无表（50–70%、40–60%、决策开销）。修改：统一在 MD §11 与 slide 11/14 列“口径冲突/未报告声明”，主线只使用可核对表格数字。
- 问题 6：避免补造 d3-turbo 细节。修改：全文搜索确认 PDF 无 d3-turbo/Jev/2.12/71.7/255 等；博客仅作为 `[外部线索]` 列在 MD §0/§11 与附录，不给任何数字背书。

**备课老师（目标：可教、可算、可验、可收束）**
- 问题 1：机制/证据/玩具散落在多个文件，讲授时容易跳步或数字对不上。修改：统一玩具数值（keyword 0.80、domain 0.90、D2 0.85、模糊 0.80、LoRA 49,152/295K、3,438→575 MB、HaluGate 15→8 与 k̄=1 时 10）；MD 的 §4/§6/§8、fig3/fig4 与 slide 5/9/13/14 逐处对齐；所有 toy 明确标“讲者构造/示意”，与论文实测分开。
- 问题 2：缺少反事实与检查题，听众只会点头。修改：在 MD §4/§8 与 slide 5/9/11 放可回答的 teach-back 题；REVIEW 费曼蓝图给 5 题带答案与落点；备份 slide 13/14 承接“为什么完备/哪里不一致”的追问。
- 问题 3：时间容易超。修改：主线严格 12 页 15 分钟，逐页给口播钩子与检查题；备份 2 页与附录 1 页不计入主线；slide 13–15 标记为追问备份/课后附录。
- 问题 4：幻灯引用与文件一致性。修改：Deck 计划中所有页码在 1–15 内，与实际 PPTX 15 页（12 主线 + 2 备份 + 1 附录）一致；每页 notes 写入 `Board order`、`Check question`、`Teach-back` 且 ≥40 字符；MD 链接指向 `../../../../papers/arxiv-2603.04444.pdf` 与 `../../../articles/hliQwO7wFzx7J3rGl4KErQ.md`，图片引用 `assets/...` 相对路径。

**外部补充与来源标注**
- `[外部线索·命名与产品]` 归档博客 `2026/articles/hliQwO7wFzx7J3rGl4KErQ.md`（抓取归档日期见仓库 2026-11-01；本次访问 2026-12-15）与目录 `2026/Knowledge-Sharing-Catalog.md` 第 148、223 行：仅用于说明 d3-turbo 与 VSR 的目录映射及“存在产品声称”，**未作为数值事实**；博客所称 26.09B、255 问 2.12 秒、Jev 指数 71.7、255 候选码、Box IoU 0.50、AUROC 0.96 等均未在 PDF 出现，已排除出本包事实。
- `[论文原文]` 背景先例均在 PDF Sec 1 与 Sec 17 及参考文献 p58–61 中可查（Shannon、RouteLLM、RouterDC、AutoMix、LoRA、ModernBERT、YaRN、Envoy、Milvus 等）；未额外联网抓取外部网页。

---

## 校验与复现记录

- **SVG 渲染自检**：8 张 SVG（4 对）均以 1200×700 渲染检查。headless Edge 在本机隔离 `--user-data-dir=.tmp-d3turbo/edge-profile` 下多次尝试 `--headless=new/--headless --screenshot/--dump-dom` 均 exit 0 且无输出文件，未触碰用户现有 Edge 进程；随后使用 headless Firefox（`--profile .tmp-d3turbo/ff-profile`）渲染 8 张 PNG 并目视检查、修正 2 轮（详见 UI 设计师评审）；最终 8 张均无裁切、溢出或 CJK 泄漏（EN SVG 无 CJK）。
- **PPTX 原生构建（仅 Office MCP `Presentations:pptx`）**：`begin_deck` 创建 1280×720 新稿（先移除旧稿到 `.tmp-d3turbo/old-D3-Turbo-sharing.pptx`，未用覆盖写），`set_plan` 记录风格/大纲，`put_page` 逐页写入 15 页，`apply_ops` 在 slide 14 加 7×2 原生表格（headerDarkBlue）并给 15 页写入讲者备注，随后修正 3 页小字号 caption 至 15pt。数量：**15 slides**（12 主线 + 2 备份 + 1 附录）、**15 media**（4 张 EN SVG 的 PNG 渲染 + 11 张裁剪原图，全部嵌入且无重复）、**15 notes pages**（每页均含 `Board order`、`Check question`、`Teach-back`，均 ≥40 字符）。未启动、终止或干扰任何 Microsoft Office / PowerPoint / WPS / 用户应用进程。
- **`check_deck` 回执（最终修订 24）**：`auditSummary: {"status":"no_issues_reported","checkedPageCount":15,"affectedPageCount":0,"messageCount":0}`；`delivery: {"scope":"deck","status":"complete","issueCount":0,"issues":[]}`；`validation: deterministic-layout-and-table-text; visual-review-not-performed`。
- **`save_document` 回执**：`saved: true`，`revision: 25`，`slideCount: 15`，`validation: saved-file-reopened; visual-review-not-performed`，`delivery.status: complete`，`issueCount: 0`；文件大小约 4.55 MB，zip 内 `ppt/slides/slide1..15.xml`、`ppt/notesSlides/notesSlide1..15.xml`、`ppt/media/merged1..15.png` 计数一致。
- **视觉声明**：Deck 仅通过 Office MCP 原生构建与 `check_deck` 几何/文本审计，**未进行整页截图渲染检查**；因此明确披露：**full-slide visual preview not performed**（保留 `[VISUAL]` 警告；`check_deck` 与 SVG 预览不能替代逐页渲染目视检查）。
- **校验器实际命令与输出摘要**：在仓库根目录执行 `node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/D3-Turbo"`。最终输出 `Summary: 0 failure(s), 1 warning(s)`，唯一警告为 `WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced...`。通过项包括：EN 无 CJK；3 个 MD 的链接/表格/派生算术检查 OK；论证图 10 条可追溯 claim；类型路由 `系统/效率`；11 张源图尺寸检查 OK 且 ≥800px/≥8000B；11 source figure + 4 bilingual SVG set；`bilingual decimal multisets match`；PPTX 15 个嵌入媒体；15 slides / 15 notes pages / 15 teaching-guided notes。迭代中曾修复：含千分位逗号的减法被验证器按 `a-b=c` 误解析（改为文字表述“3,438 MB 减去 575 MB 剩 2,863 MB”）；REVIEW 表格 C4 单元格内的 `|` 破坏列数（改为文字公式）；双语小数多重集 8 个键差异（补 `×`、句末加词避免裸小数紧邻句点、统一 `16.10` 与 `2.12` 出现次数），最终全部归零。
- **清理**：收尾删除 `.tmp-d3turbo/` 全部临时文件（旧稿、PDF 文本、SVG 生成/补丁脚本、隔离浏览器 profile、渲染中间件）；仅清理本任务创建的隔离 profile，未触碰 `bak/`、其他主题或用户应用/进程。

## 全 deck 公式改原生 OMML（2026-12-18）

- **触发**：用户要求把各分享 deck 里的伪文本公式（Unicode 伪下标，读起来像 `F_i^m`）改成 Microsoft 自己的数学格式（PowerPoint 原生 OMML 公式对象），沿用 Jev 试点与 StartLux/RECON/LightDecision 的约定（`mc:Fallback` 保留改写前的伪文本、行内公式是同一 `<a:p>` 里 `<a:r>` 的兄弟节点、每个 `m:r` 继承宿主 `sz`/`b` 与 `<a:solidFill>` 颜色）。本轮开始前 `deck-guard` 报 `native equations: 0`、`pseudo-formula runs: 12`、`CLEAR`，因此可在 OOXML 层直接注入；注入后该 deck 永久转为 OOXML 工作流，**任何 office MCP 写入 + `save_document` 都会静默删掉这 23 个公式**（`deck-guard` 现在报 `HARD BLOCK`）。本轮全程未调用任何 office/PPTX MCP 写入或保存，未启动 PowerPoint/WPS。
- **页号映射**：本 deck `ppt/slides/slide1..15.xml` 连续无缺号，且每页页脚写 `slide N/15`，所以 **`--scan` 打印的文件号 = 放映页号，无偏移**（与 LightDecision 那类跳号 deck 不同）。
- **映射与产物**：`D3-Turbo/math-map.mjs`（`jobs[].part/para/spans[].find|nodes`，构造全部走 `scripts/omml.mjs`，未手写 OMML 字符串，未改任何脚本）。共 **5 页 23 个原生公式**：`slide7=4`（Eq 28 两条内存式 `M = n × base params`、`M = base params + n * 2rd`；Eq 29 `W_i' = W + B_i A_i`，撇号按 MD 落在 `W_i` 的右上；Eq 30 `2rd = 2 × 32 × 768 = 49,152`），`slide8=6`（**Eq 27 主式 `E[Cost] = C_sent + p_factual × C_det + k_bar × C_nli`**、手算设定 `C_sent=1, C_det=10, C_nli=4, p_factual=0.5`、情形 A `k_bar=0.5`、情形 B `k_bar=1.0`、Boundary 卡里的 `C_det` 与 `p_factual`），`slide9=5`（`2rd = 49,152`、`p=0.5, k_bar=0.5`、`k_bar=1.0`、Wording check 句中的 `k_bar` 与 `p_factual`），`slide10=6`（`d*`、`m*`、嵌套脚本 `M_d*`；Eq 44 接口 `Select(e_q, z, M, Theta) -> (m*, c)`；Eq 32 目标式 `Quality(e_q, z, m; Theta) - lambda × Cost(m)`；`b=[4,2]`），`slide13=2`（`O(M × L_max)` 与其后的 `L_max`）。逐条与 `D3-Turbo-zh.md` / `D3-Turbo-en.md` 对齐（zh/en L.107、L.172、L.174、L.176、L.252、L.256、L.259-260、L.262、L.270、L.274、L.279），**没有新增任何只存在于 deck 或只存在于 MD 一侧的公式**；MD 用 `\cdot` 处 deck 写 `×`，一律照 deck。
- **刻意保留为文本（注入后 `--scan` 仍报 7 条，全部逐条判过）**：① 纯算术/纯逻辑推演行——slide5 `keyword AND NOT domain -> 1 AND 0 = 0`、`AND=min, OR=max, NOT=1-x`、`min(0.80, 0.90) = 0.80`、`200 > 100`，slide8 `No gate: 1 + 10 + 4 = 15.`，slide8/9 的 `1 + 5 + 2 = 8`、`1 + 0.5×10 + 0.5×4 = 8`、`14 -> 7 (50%)`（MD 把它们写成已求值的算术，无下标/分式/算子可取，与试点同一判断）；② 数字比值与单位串——`49,152 / 150M ≈ 0.0328%`、`294,912 ≈ 295K`、`0.197%`、`n=1 573/573; n=3 1,719/574; n=6 3,438/575 MB`、`1.6×`、`under 0.1 ms`、`15-120 ms`、`8K+`、`32K`（其中 4 条是注入后从原长 run 里露出的尾部数字，注入前被整行的长度/引用闸门遮住，故计数由 12 降到 7 而非 5）；③ 引用与标题——`Eq 27/29-31/32/44`、`Fig 16-18/21/25`、`Table 1/4/8`、`Sec 16.x`、`Prop. 1-2`、页脚 `slide N/15`，以及 slide10 标题里的 `d*`/`m*`（标题按试点惯例保持文本）；④ 行文里的裸符号——slide4 `parallel S(r)`、`candidate pool M_d, plugin chain Pi_d, and priority p`（MD 写 `\Pi_d`，deck 写 ASCII `Pi`，只转 `M_d` 会把同一句的三个字段名劈成两种体例，转 `Pi` 又等于把 Π 换成单词），slide6/12 的 `n=6`；⑤ ASCII `<=`/`>=` 关系式与 ASCII 希腊转写单独成值——`cosine similarity >= theta_d`、`M <= 50 and ... <= 10`、`theta=0.92`（`≤`/`θ` 会改码位，Choice 比 Fallback 少字，审计必判漂移；公式盒里排印单词 "theta" 也无排版收益）；⑥ 代码/文件名/DSL——`fast_response -> semantic_cache -> RAG -> ...`、`SIGNAL, ROUTE, PLUGIN, BACKEND, GLOBAL`、`YAML / Kubernetes CRD / Helm`、`assets/src-fig-*.png`、`d3-turbo, Jev`；⑦ **表格单元格（硬边界）**——slide14 表格里的 `Only C_det × p_factual; 50% claim needs k_bar.` 未做，原因是注入器只把 `<p:sp>` 包进 `mc:AlternateContent`，把 `<a:tbl>` 所在的 `<p:graphicFrame>` 包进去未经验证、有静默丢整表的风险；同页正文卡里的孪生提法 `Eq 27 gates only C_det by p_factual` 也一并留作文本，避免同一页同一个术语出现两种体例。
- **验证（全部通过，命令与结果尾部如实摘录）**：
  - 干跑 `math-inject.mjs --deck D3-Turbo-sharing.pptx --map .../math-map.mjs` → 6 行 `OK`（无 `!!`）+ `xml well-formed: all 73 parts` + `equations per slide: slide7=4 slide8=6 slide9=5 slide10=6 slide13=2`。
  - 副本 `--out "$TEMP/d3-test.pptx"` → `wrote C:/Users/chenma16/AppData/Local/Temp/d3-test.pptx (4484607 bytes, read-back verified, 23 equations)`；对副本 `--verify` → `no prose drift between Choice and Fallback`。
  - 原位安装 `--install --backup ".../D3-Turbo-sharing_bak_1.pptx"`（该备份名此前不存在，故用 `_1`）→ `installed over ...D3-Turbo-sharing.pptx; backup at ...D3-Turbo-sharing_bak_1.pptx; equations now on disk: 23`。
  - 安装后 `--verify` → `equations per slide: slide7=4 slide8=6 slide9=5 slide10=6 slide13=2` + `no prose drift between Choice and Fallback`；`pptx-zip.mjs verify` → `verified 103 entries, 15 slides, 15 media`；`deck-guard` → `native equations: 23 (7:4 8:6 9:5 10:6 13:2); mc:AlternateContent groups 6, fallback-blank 0`、`pseudo-formula runs: 7`（注入前 12）、`HARD BLOCK`（预期结果，用于阻止后续 MCP 保存）。
  - 逐部件比对（`unzip -p` + md5，脚本 `.tmp-eqproof/d3-partdiff.mjs`）：除 slide7/8/9/10/13 外其余 **10 个 slide 部件与备份逐字节相同**，**15 个 notes 部件全部逐字节相同**；删掉 `mc:Fallback` 后可见正文字数 slide7 855→760、slide8 1307→1174、slide9 947→889、slide10 849→744、slide13 935→915（文字从 `a:t` 移入 `m:t`，未新增或删除任何正文）。
  - `math-proof.mjs --out .tmp-eqproof/d3 --per-sheet 6` → `23 native equation(s) across 5 slide(s) -> 4 sheet(s)`、`empty-flatten equations: none`。已用 Read 工具逐张看完 `math-proof-1..4.png`：23 式全部按 OMML→MathML→Chromium 正确成形——`E[Cost]` 的方括号与 `C_sent/C_det/C_nli/p_factual` 的正体词下标齐全；`W_i'` 的撇号落在 `W_i` 右上（未误写成 `W'_i`）；`M_d*` 呈 M 带下标、下标内 `d` 再带上标 `*` 的正确嵌套；`2rd` 的 `r d` 为斜体、`×` 与 `=`、`≈` 无缺字；`Select(...)`/`Quality(...)`/`Cost(...)` 作为 `m:func` 正体函数名，`e_q` 下标与 `m*` 上标到位，`->`、`-`、`lambda`、`Theta`、`base params` 按 deck 原字符保留（见下条）；`b=[4,2]` 的方括号、`O(M × L_max)` 的定界符与 `L_max` 正体下标均正常；每张卡的 “prose” 行显示原句其余部分仍在公式两侧，证明行内公式是 `<a:r>` 的兄弟节点而非独占段落。
- **口径与工具摩擦（记录以免下轮误判）**：① `--scan` 的 `eqcite/refcite` 拒绝规则会把**真正带编号的公式行整条筛掉**——本 deck 的 Eq 27 主式、Eq 29-31 的 `W_i' = W + B_i A_i`、Eq 44 接口、Eq 32 目标式、`O(M × L_max)` 复杂度行全都不在 12 条候选里（`--scan` 只报了 12 条，其中 5 条真公式被漏掉），必须按参考文档 §5 回到 MD 公式清单人工补，本轮即据此补入 5 处；② `M.bar`/`M.acc` 不给 flatten 贡献字符（`m:pos` 不是 `m:chr`，U+0304/U+0305 在 `asciiFold` 里折成空），所以 deck 拼成 ASCII `k_bar` 的 `\bar{k}` 若写成顶横线，字面 “bar” 会被判成吞字，故按 `k`+正体下标 `bar` 注入（与 MD 的 `\bar{k}` 有可见差异，已在此披露）；③ 为守住“不改正文”的冻结要求，本轮**不做任何字形升级**（不把 `-` 换成 `−`、`->` 换成 `→`、`Theta` 换成 `Θ`），公式盒里出现的是 deck 自己的 ASCII 字符；④ 分式内 `M.raw(", ")` 的空格在浏览器 MathML 渲染里被折叠（`C_sent = 1,C_det = 10`），XML 中空格仍在，PowerPoint 侧需眼看确认；⑤ 未修改 `.qoder/skills/**` 任何脚本，全部绕行都在 map 里完成。
- **交付门禁**：`validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/D3-Turbo"` → `Summary: 0 failure(s), 4 warning(s)`。`OK: EQ: D3-Turbo-sharing.pptx has 23 native equation(s) on slide(s) 7=4 8=6 9=5 10=6 13=2`；`OK: BASELINE: D3-Turbo-sharing.pptx matches the recorded baseline (slides=15 media=15 eqs=23 notes=15)`。四条 WARN：残留 7 条伪公式 run（即上一条①②③④⑤⑥⑦逐条判过的保留项，含 slide14 表格单元格）、23 式均为 `mc:Choice-only`（预期，用于阻止后续 MCP 保存）、`[DENSITY]`、`[VISUAL]`。**DENSITY 与本轮改写无关**：用与校验器相同的算法对 `D3-Turbo-sharing_bak_1.pptx` 与现文件对测（`.tmp-eqproof/d3-density.mjs`），注入前后同为 `tiny(<12pt,>60ch)=14`、`maxRun=202@slide11`、`heavy=none`，可见正文字数 14,398→13,990 只因文字从 `a:t` 移入 `m:t`；上一轮记录只报 1 条警告，是当时尚无该规则，不是本轮新增。
- **未做的检查（诚实披露）**：**整页 PPTX 版式没有渲染**——本机无 headless PowerPoint/LibreOffice，proof sheet 是在浏览器里重排公式，只能证明公式**内容与结构**正确，不能证明“公式在 15–16pt 卡片里没有把行高顶出去”。本轮没有分式（`m:f`）也没有积分/求和（`m:nary`），唯一可能的行高来源是 `slide10` 接口式与 `slide13` 复杂度式里的 `m:d` 定界符（默认自动高度，不会超过一行文字），其余全是 `m:sSub`/`m:sSup` 单层脚本，因此顶破边界的概率低，但这是结构性论证，不是像素证据。请在 PowerPoint 里眼看**第 7 页**（LoRA 三行公式 + 每适配器参数行）、**第 8 页**（Eq 27 卡 + 手算设定卡 + 两条 k_bar 情形卡，卡片最密）、**第 10 页**（接口式与目标式两条长公式）、**第 9 页与第 13 页**（备份页，行内公式夹在长句中间）。
- **产物与回滚**：交付 `D3-Turbo-sharing.pptx` 4,484,607 B（原 4,552,017 B，仅 5 个 slide 部件被改写，其余条目按原顺序逐字节回读校验）；注入前原件保存为 `D3-Turbo-sharing_bak_1.pptx`（`native equations: 0`，`pseudo-formula runs: 12`，mtime 2026-12-15T07:21:04.514Z）。

<!-- baseline: slides=15 media=15 eqs=23 notes=15 -->
