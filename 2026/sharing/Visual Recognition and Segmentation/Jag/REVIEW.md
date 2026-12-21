# REVIEW — Jag: Direct Box Prediction for Efficient Visual Grounding

- 论文：Jag: Direct Box Prediction for Efficient Visual Grounding（Xiuyuan Zhu, Ke Lu, Hao Wu, Zijin Du, Dongming Zhang, Jian Xue；中国科学院大学 / 中国传媒大学传播内容认知国家重点实验室 / 鹏城实验室；arXiv:2610.13239v2 [cs.CV]，12 Oct 2026，16 页）
- 原文：`papers/arxiv-2610.13239.pdf`（本目录相对路径 `../../../../papers/arxiv-2610.13239.pdf`）
- 交付物：`Jag-zh.md`、`Jag-en.md`、`Jag-sharing.pptx`、`assets/` 下 6 张原文图 PNG、4 组双语 SVG（8 文件）
- 外部检索：未使用；本文所有数字、公式、表格、图注均来自 PDF 原文（仅目录条目 `2026/Knowledge-Sharing-Catalog.md` 用于确认主题与链接，不进入论证）

## 原文全量清点

| 编号 | 来源与页 | 原文内容 | 关键事实、数字与符号 | MD 落点 | 图像资产 | PPT 落点 | 覆盖说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 图 1 | p.4 | 四联图：AR 顺序解码、Jag 单次前向、几何监督与两阶段适配、性能与延迟 | 大象示例指令；t1…tT→Text→Box；Visual Encoder→Visual Merger→Language Backbone←Text；末位有效状态→MLP→(cx,cy,w,h)；L=λ1L_L1+λ2L_GIOU；RefCOCO 79.74→91.28、RefCOCO+ 70.10→85.80、RefCOCOg 77.96→87.72；“Base 605.80 ms / Jag 68.05 ms / 8.90×” | zh/en §2、§3.1–3.3 | `assets/src-fig1-overview.png`、`assets/fig1-overview-zh.svg`、`assets/fig1-overview-en.svg` | slide 3（原图）、slide 4（重绘流程图） | 全覆盖；图 1 的 `Base 605.80 ms` 口径差异在 §6 披露 |
| 图 2 | p.5 | 5 个模型的端到端延迟 vs 峰值显存散点（左下更好） | NExT-Chat 120.01 ms / 15.986 GiB（1.82×）；LocateAnything 239.05 ms / 9.660 GiB（3.62×）；Hi-Token 616.90 ms / 7.910 GiB（9.35×）；Jag 65.97 ms / 2.523 GiB；Base 1293.01 ms / 2.246 GiB（19.60×） | zh/en §4.5、§6 | `assets/src-fig2-efficiency.png`、`assets/fig2-evidence-zh.svg`、`assets/fig2-evidence-en.svg` | slide 6（重绘消融+散点）、slide 10（原图） | 全覆盖；Base 显存 2.246 GiB 低于 Jag 2.523 GiB，落在阴影区外 |
| 图 3 | p.6 | 三个基准的组件消融点图，含 AR 参照线 | Jag 89.62 / 83.10 / 84.84；Frozen backbone 25.99 / 20.35 / 20.18；Text mean 42.76 / 35.37 / 70.60；Input box marker 89.47 / 82.68 / 85.70；Joint from start 89.15 / 82.67 / 85.25；AR 89.93 / 84.35 / 86.41 | zh/en §4.4、§6 | `assets/src-fig3-adaptation.png`、`assets/fig3-readout-head-zh.svg`、`assets/fig3-readout-head-en.svg` | slide 5（读出+反事实读数）、slide 13（原图备份） | 全覆盖；80k 单次训练设定在 §6 披露 |
| 图 4 | p.6 | 数据与更新预算曲线（20k / 40k / 80k / 321k） | RefCOCO 87.69 / 88.90 / 89.62 / 91.28；RefCOCO+ 80.33 / 81.69 / 83.10 / 85.80；RefCOCOg 82.66 / 84.20 / 84.84 / 87.72；更新数 518 / 934 / 1,768 / 6,796；Base 参照 79.74 / 70.10 / 77.96 | zh/en §4.4 | `assets/src-fig4-budget.png`、`assets/fig4-geometry-adaptation-zh.svg`、`assets/fig4-geometry-adaptation-en.svg` | slide 7（重绘预算图）、slide 9（原图+表） | 全覆盖；样本数与更新数同步增加，无法分离两者贡献 |
| 图 5 | p.7 | 按目标面积、表达长度、空间词分组的 Base vs Jag 三面板 | N 计数 2,665 / 8,087 等 24 组；GT 面积小于 1% 无样本；各分组数值与表 8 一致 | zh/en §4.6 | `assets/src-fig5-groups.png` | slide 14（追问备份） | 全覆盖；分组对比为探索性，未做多重比较校正 |
| 图 6 | p.8 | RefCOCOg 四个定性案例 | (a) 两者都对（table with a can…）；(b) 仅 Jag 对（elephant with trunk up）；(c) 仅 Base 对（black and white airplane behind…）；(d) 两者都错（expanse of table above the bowl）；GT 绿实线、Base 灰虚线、Jag 蓝实线 | zh/en §4.7 | `assets/src-fig6-cases.png` | slide 11 | 全覆盖；案例按中位数距离确定性选取，非 cherry-pick |
| 表 1 | p.2 | 三种框输出接口对比（State source / Box output） | NExT-Chat：Generated trigger / Continuous；LocateAnything：Box-aligned blocks / Discrete；Jag：Existing input state / Continuous | zh/en §1、§5 | — | slide 3 | 全覆盖；表 1 为概念对比而非实测 |
| 表 2 | p.5 | Acc@0.5 主结果（五个测试划分） | Base 84.27 / 74.72 / 76.53 / 62.57 / 77.96；Jag 93.90 / 88.36 / 90.69 / 80.08 / 87.72；Δ +9.63 / +13.64 / +14.16 / +17.51 / +9.76；NExT-Chat 89.66 / 77.04 / 83.76 / 66.19 / 79.28；LocateAnything 93.23 / 89.26 / 88.00 / 79.57 / 88.54；合并 88.30 / 88.00 / 79.57（N=30,969） | zh/en §4.2、§5 | — | slide 8（原生图表）、slide 15（附录表） | 全覆盖；Jag 在 3/5 划分最优，LocateAnything 在 2/5 最优 |
| 表 3 | p.7 | 输出形式消融（多 seed，mean±std，80k 子集） | RefCOCO：AR 90.02±0.12、Parallel discrete 73.52±1.88、Jag 89.57±0.07；RefCOCO+：84.57±0.31、68.13±1.26、83.22±0.17；RefCOCOg：86.41±0.01、68.04±1.45、85.12±0.40 | zh/en §4.3、§5 | — | slide 15 | 全覆盖；并行离散同时改变量化与监督，不能单独归因并行性 |
| 表 4 | p.7 | 全量数据 Jag vs 微调 AR（Acc@0.5，Δ 与配对 95% CI） | AR 90.93 / 85.82 / 88.48；Jag 91.28 / 85.80 / 87.72；Δ +0.34 / −0.02 / −0.76；CI [−0.25,+0.93] / [−0.73,+0.70] / [−1.41,−0.13] | zh/en §4.3、§6 | — | slide 8（注）、slide 15 | 全覆盖；RefCOCO 的 +0.34 为未舍入差值（显示值相减为 0.35） |
| 表 5 | p.13 | 合并 Base vs Jag Acc@0.5 与配对 image-cluster CI | Base 79.74 / 70.10 / 77.96；Jag 91.28 / 85.80 / 87.72；Δ +11.53 [+10.62,+12.41] / +15.70 [+14.67,+16.77] / +9.76 [+8.86,+10.73] | zh/en §4.2、§5 | — | slide 4、slide 8 | 全覆盖；RefCOCO +11.53 为未舍入差值（显示值相减为 11.54） |
| 表 6 | p.13 | 各划分 N 与 Base→Jag 差值 | testA 5,657：84.27→93.90 +9.63；testB 5,095：74.72→88.36 +13.64；RefCOCO+ testA 5,726：76.53→90.69 +14.16；testB 4,889：62.57→80.08 +17.51；RefCOCOg 9,602：77.96→87.72 +9.76 | zh/en §4.2、§5 | — | slide 8 | 全覆盖 |
| 表 7 | p.13 | @IoU 0.5 联合结果四格与 Base 非法输出 | RefCOCO：Both 8,345 / Jag only 1,469 / Base only 229 / Neither 709；RefCOCO+：7,063 / 2,045 / 378 / 1,129；RefCOCOg：7,149 / 1,274 / 337 / 842；净增 1,240 / 1,667 / 937；Base 非法 53 / 111 / 78；Jag 非法 0 | zh/en §4.2、§5 | — | slide 8、slide 13 | 全覆盖；净增远大于非法输出数，说明增益非解析修复 |
| 表 8 | p.14 | 24 行分组对比（面积 3 组、长度 3 组、空间词 2 组） | 每组 N、Base、Jag、Δ、95% CI；面积小于 1% 三组 N=0 记 NA；关键：RefCOCO+ Spatial +20.06 [+17.30,+23.13]；RefCOCOg ≥11 words +9.21 [+7.52,+10.90] | zh/en §4.6、§5 | — | slide 14 | 全覆盖；探索性无多重比较校正 |
| 表 9 | p.14 | 组件消融（80k，五配置，Acc@0.5） | Jag 89.62 / 83.10 / 84.84；Text mean 42.76 / 35.37 / 70.60；Input box marker 89.47 / 82.68 / 85.70；Joint from start 89.15 / 82.67 / 85.25；Frozen backbone 25.99 / 20.35 / 20.18 | zh/en §4.4、§5 | — | slide 5、slide 6、slide 7、slide 13 | 全覆盖；未报告 L1 vs GIoU 与语言主干 vs 融合器拆分 |
| 表 10 | p.14 | 2B 规模同一预算组件消融 | RefCOCO AR 91.69 / Jag 91.31；RefCOCO+ 87.33 / 85.77；RefCOCOg 89.12 / 88.28；两者均高于 0.8B，AR 略高 | zh/en §4.4、§5 | — | slide 15 | 全覆盖 |
| 表 11 | p.15 | @0.5 / @0.75 / @0.9 / mAcc 多阈值对照（Base、Jag、AR） | Base 79.74 / 66.29 / 43.64 / 62.63 等；Jag 91.28 / 79.06 / 50.36 / 72.80 等；AR 90.93 / 80.49 / 61.03 / 77.04 等；三基准 mAcc | zh/en §4.3、§5 | — | slide 15 | 全覆盖；@0.75 与 @0.9 上 AR 三个基准都更高；@0.95 RefCOCO Jag 20.89 低于 Base 22.41 |
| 表 12 | p.15 | 单请求模型对比（延迟、P95、吞吐、显存） | Jag 65.97 ms / 68.82 ms / 15.16 samples/s / 2.523 GiB；Base 1293.01 / 1496.69 / 0.77 / 2.246；NExT-Chat 120.01 / 141.00 / 8.33 / 15.986；LocateAnything 239.05 / 384.76 / 4.18 / 9.660；Hi-Token 616.90 / 635.55 / 1.62 / 7.910 | zh/en §4.5、§5、§6 | — | slide 10 | 全覆盖；单卡 A100-40GB、单请求协议 |
| 表 13 | p.15 | 输出形式运行时间消融 AR vs Jag | B1 均值 605.80 vs 68.05 ms；P50 604.26 vs 67.37 ms；P95 623.98 vs 74.28 ms；B1 1.651 vs 14.695 expr/s；B8 9.954 vs 35.244 expr/s | zh/en §4.5、§5 | — | slide 10、slide 15 | 全覆盖；与表 12 的 Base 口径不同 |
| 式 (1) | p.3 | 角框到中心-宽高参数化 | cx=(x1+x2)/2，cy=(y1+y2)/2，w=x2−x1，h=y2−y1；r=(x1,y1,x2,y2)，b=(cx,cy,w,h)∈[0,1]^4 | zh/en §3.1 | `assets/fig3-readout-head-zh.svg`、`assets/fig3-readout-head-en.svg` | slide 5 | 全覆盖；含 toy 数值 |
| 式 (2) | p.3 | 多模态骨干前向 | H=fθ(I,q)∈R^(L×d)；L 为填充后序列长度，d=1024（0.8B） | zh/en §3.1 | 同上 | slide 4、slide 5 | 全覆盖 |
| 式 (3) | p.3 | 最后有效输入状态读出 | j=max{t:m_t=1}，z=H_{j,:}^T；左/右填充规则相同；不追加专用回归 token | zh/en §3.1 | `assets/fig1-overview-zh.svg`、`assets/fig1-overview-en.svg`、`assets/fig3-readout-head-*.svg` | slide 4、slide 5 | 全覆盖；8 token toy |
| 式 (4) | p.3 | MLP 回归头 | u=GELU(W1·LN(z)+a1)，b̂=σ(W2·u+a2)；W1∈R^(d_h×d)，W2∈R^(4×d_h)；0.8B：d=1024、d_h=512、528,900 参数 | zh/en §3.1 | `assets/fig3-readout-head-*.svg` | slide 5 | 全覆盖；sigmoid 限中心与宽高 |
| 式 (5) | p.4 | 角框转换 Γ | Γ(b)=[cx−w/2, cy−h/2, cx+w/2, cy+h/2]^T；损失与推理共用；仅最终预测 clip | zh/en §3.1、§3.4 | `assets/fig3-readout-head-*.svg` | slide 5 | 全覆盖；toy：0.42−0.19=0.23 等 |
| 式 (6) | p.4 | L1 坐标损失 | L_L1=(1/B)ΣΣabs(b̂_{n,k}−b_{n,k})；角框参数化前的中心-宽高 | zh/en §3.2 | `assets/fig4-geometry-adaptation-*.svg` | slide 7 | 全覆盖；toy 0.0225 |
| 式 (7) | p.4 | GIoU 定义 | GIoU(P,G)=a∩/max(a∪,ε)−(a_C−a∪)/max(a_C,ε)，ε>0；附录 ε=10^-7 | zh/en §3.2 | `assets/fig4-geometry-adaptation-*.svg` | slide 7 | 全覆盖；toy 0.8299 |
| 式 (8) | p.4 | 几何总损失 | L_GIoU=(1/B)Σ[1−GIoU(P_n,G_n)]，L=λ_L1·L_L1+λ_GIoU·L_GIoU；λ_L1=5、λ_GIoU=2（附录 A.1）；未裁剪角框上计算 | zh/en §3.2 | `assets/fig4-geometry-adaptation-*.svg` | slide 7 | 全覆盖；toy 总损失 0.4527；未单独消融两项权重 |
| 式 (9) | p.4 | 推理与像素换算 | r̂=clip(Γ(b̂),0,1)，r̂_pixel=(W_I,H_I,W_I,H_I)⊙r̂；一次 backbone+head+转换；无坐标 token 生成与文本解析 | zh/en §3.4 | `assets/fig3-readout-head-*.svg` | slide 4、slide 5 | 全覆盖；toy 640×480 像素框 |
| 流程 1 | p.2–p.4（Sec 3.1–3.5，图 1） | 单次前向直接回归与两阶段训练（正文无伪代码/Algorithm 框） | 阶段 1：冻结全骨干，仅训头，100 次更新，lr 5×10^-4；阶段 2：语言主干（含输入嵌入）+ 视觉融合器 lr 1e-5、头 lr 1e-4，6,696 次联合更新（全量）；视觉编码器始终冻结 | zh/en §3.3、§8 | `assets/fig1-overview-*.svg`、`assets/fig4-geometry-adaptation-*.svg` | slide 4、slide 7 | 全覆盖；流程图重绘自图 1 与 Sec 3.5 |
| 流程 2 | p.15–p.16（App A.3、C.1） | 评测、解析、配对 CI 协议 | 非法/非有限/零面积记 0 并保留在分母；IoU≥τ；按图像整簇重采样 2,000 次，取 2.5/97.5 分位；AR 答案仅监督交叉熵；并行离散四个 1,001 类头 | zh/en §4.1、§8 | — | slide 8、slide 15 | 全覆盖 |
| 流程 3 | p.16（App D.1–D.2） | 运行时与显存测量协议 | 单卡 A100-PCIE-40GB 顺序运行 5 模型；BF16 主干 + FP32 头；计时含图像读取、预处理、传输、执行、解码解析，不含加载与预热；NVML 每 20 ms 采样；PyTorch 2.10.0、CUDA 12.8；P95 秩 ⌈0.95n⌉ | zh/en §4.5、§6、§8 | — | slide 10 | 全覆盖 |
| 定性案例 | p.8（图 6） | RefCOCOg 四个结果类别各一例 | 选例规则：每类取 (Base IoU, Jag IoU) 二维中位数平方欧氏距离最近者，确定性平局规则，图像互异；飞机例两模型选中不同飞机；桌区例两者都高估 | zh/en §4.7 | `assets/src-fig6-cases.png` | slide 11 | 全覆盖 |
| 附录 A | p.11–p.13 | 数据、训练、输入模板与评测 | 训练 321,327 表达 / 28,158 图；评测 10,752 / 10,615 / 9,602（合计 30,969）；共享指令前缀；Qwen3.5-0.8B chat template，禁用 thinking；262,144 像素、2,048 token 上限；Base 为未定位微调的 Qwen3.5-0.8B；LocateAnything-3B、NExT-Chat-7B-336、Hi-Token 各自协议 | zh/en §4.1、§8、§10 | — | slide 10、slide 15 | 全覆盖 |
| 附录 B | p.13（B.1–B.2） | 配对 CI 与分组建模细节 | 空间词 21 个；长度按表达词数 ≤5 / 6–10 / ≥11；面积按归一化 GT 面积；<1% 无样本；CI 为 2,000 次 image-cluster bootstrap；未做多重比较校正 | zh/en §4.1、§4.6、§8 | — | slide 14 | 全覆盖 |
| 附录 C | p.15（C.1–C.2） | AR 与并行离散基线、多阈值补充 | AR：中心-宽高整数 [0,1000] JSON、答案-only 交叉熵、全量 6,796 次联合更新；Jag 全量 100 + 6,696 = 6,796 总更新；AR 可训练参数/更新次数/FLOPs 与 Jag 不同；mAcc 为 10 个阈值 0.50–0.95 平均；RefCOCOg ≥11 words AR 89.98 vs Jag 87.93，差 −2.05 [−3.16,−0.87]，长短对比 −1.70 [−3.38,−0.08]；mAcc 差 4.24 / 4.39 / 6.28 | zh/en §4.3、§6、§8 | — | slide 15 | 全覆盖；mAcc 6.28 与表 11 舍入差 6.29 已披露 |
| 附录 D | p.16（D.1–D.2） | 运行时协议与 AR/Jag 计时 | 单请求与批大小 8：前 256 条 RefCOCO testA 表达（38 张图）；B1 预热 10 条、B8 预热 3 批；AR 贪心、单束、KV cache、最多 64 新 token；Jag 与 AR 在两张独立 A100-40GB 上；Jag 68.05 vs AR 605.80 ms（8.90×），P95 623.98→74.28 ms，B8 吞吐 9.954→35.244（3.54×） | zh/en §4.5、§5、§6 | — | slide 10 | 全覆盖 |
| 附录 E | p.16（E.1–E.3） | 许可、数据来源、AI 使用声明 | 模型/数据/软件沿用原许可；COCO 图像与标注不随模型再分发；基于 RefCOCO/RefCOCO+/RefCOCOg 现有标注，无新基准与人工标注；ms-swift 训练、EvalScope 评测；AI 助手仅润色文字，作者负责 | zh/en §7、§8 | — | slide 12 | 全覆盖 |
| 参考文献 | p.9–p.11 | 参考文献列表 | 不单独讲；RefCOCO/+/g、NExT-Chat、LocateAnything、Hi-Token 等仅作对照来源 | zh/en §1、§4 | — | 无独立页（不omit，融入对照） | 不作为图表清点对象；未逐条讲解属合理省略 |

### 原图信息清单（assets/src-fig*.png）

| 文件 | 对应原文 | 页码 | 尺寸（宽×高）与字节 | 输入 / 模块 / 箭头 / 输出 / 符号 | 使用位置 |
| --- | --- | --- | --- | --- | --- |
| `assets/src-fig1-overview.png` | Fig. 1（四联图） | p.4 | 1897×1098，847,788 bytes | 面板 1：图像+指令→多模态骨干→t1..tT→Text→Box；面板 2：Image I→Visual Encoder（冻结）→Visual Merger（S2）与 Text q→Language Backbone（+输入嵌入，S2）→H→Last valid input state→MLP Regression Head→cx,cy,w,h，One Forward Pass；面板 3：Prediction/GT→L1+GIoU→L=λ1L_L1+λ2L_GIOU，Stage 1 只训 Head、Stage 2 训 Merger/Language/Head；面板 4：三基准 +11.53/+15.70/+9.76 与延迟条形 Base 605.80 ms、Jag 68.05 ms、8.90× | `Jag-zh.md` §2、§5；`Jag-en.md` §2、§5；slide 3 |
| `assets/src-fig2-efficiency.png` | Fig. 2 | p.5 | 952×858，26,504 bytes | 横轴 Mean end-to-end latency (ms) 0–1500，纵轴 Peak GPU memory (GiB) 0–18，Lower is better；阴影左下区域；五点为 NExT-Chat、LocateAnything、Hi-Token、Jag、Base；标注 1.82× / 3.62× / 9.35× / 19.60× | `Jag-zh.md` §4.5；`Jag-en.md` §4.5；slide 10 |
| `assets/src-fig3-adaptation.png` | Fig. 3 | p.6 | 1888×635，47,106 bytes | 三个点图面板 RefCOCO/RefCOCO+/RefCOCOg；纵排 Jag、Text mean、Input box marker、Joint from start、Frozen backbone；蓝色 Jag、灰色 Configuration controls、橙色虚线 AR 参照（89.93 / 84.35 / 86.41） | `Jag-zh.md` §4.4；`Jag-en.md` §4.4；slide 13 |
| `assets/src-fig4-budget.png` | Fig. 4 | p.6 | 1899×640，32,081 bytes | 横轴 20k / 40k / 80k / 321k 训练样本（更新数同步增加）；三条 Acc@0.5 曲线 RefCOCO、RefCOCO+、RefCOCOg；Base 水平参照 79.74 / 70.10 / 77.96 | `Jag-zh.md` §4.4；`Jag-en.md` §4.4；slide 9 |
| `assets/src-fig5-groups.png` | Fig. 5 | p.7 | 1902×890，58,420 bytes | 三面板分组：Area 1–<10%、Area ≥10%、≤5 words、6–10 words、≥11 words、Spatial term、No spatial term；Base 灰方块 vs Jag 蓝点；每行 N 标注；GT 面积 <1% 无样本 | `Jag-zh.md` §4.6；`Jag-en.md` §4.6；slide 14 |
| `assets/src-fig6-cases.png` | Fig. 6 | p.8 | 1809×903，253,168 bytes | RefCOCOg 四例：(a) Both correct，(b) Only Jag correct，(c) Only Base correct，(d) Both incorrect；GT 绿实线、Base 灰虚线、Jag 蓝实线；四句指代表达原文 | `Jag-zh.md` §4.7；`Jag-en.md` §4.7；slide 11 |

## 论证图

| Claim ID | 核心主张 | 证据等级 | 证据锚点 | 能证明 | 不能证明/边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Jag 在一次前向中从最后一个有效输入 token 的隐藏状态直接回归 4 个连续框坐标，不需要专用回归 token、坐标词表解码或文本解析。 | 直接证据 | Eq. (2)–(5)、(9)；Sec 3.1–3.4（p.3–p.4）；Fig. 1 面板 2（p.4）；App A.1（p.11–p.13，528,900 参数与初始化） | 接口定义、读出位置、头部容量与推理路径都有公式和配置支撑；可复算 1024→512→4 与 528,900 参数。 | 不证明每个组件的贡献可拆分到 L1、GIoU、语言主干、融合器中的单项；表 1 是概念对比而非实测。 | §2、§3.1、§3.4 | slide 3、slide 4、slide 5 |
| C2 | Acc@0.5 的主要增益来自语言主干 + 视觉融合器 + 回归头的联合适配，而不是只加一个新回归头。 | 直接证据 | Table 9 与 Fig. 3（p.6、p.14）；Sec 4.4；80k 预算单次训练；App A.1 | 在相同数据与总更新预算下，冻结主干（仅训头）25.99 / 20.35 / 20.18 远低于 Jag 89.62 / 83.10 / 84.84，差距 +63.63 / +62.75 / +64.66；从第 0 步联合 89.15 / 82.67 / 85.25 与 Jag 差 0.47 / 0.43 / 0.41。 | 不能把 +63.63 拆成语言主干与视觉融合器各自的份额（未报告）；组件消融为单次训练；不证明消融变体是最优替代读出；不证明提升来自 L1 或 GIoU 某一项（未报告）。 | §4.4、§6 | slide 5、slide 6、slide 7、slide 13 |
| C3 | Jag 相对未做定位微调的 Base 在三个基准的五个划分与全部有效分组上均提升，且非法输出为 0。 | 直接证据 | Table 2、5、6、7、8（p.5、p.13–p.14）；Fig. 5（p.7）；App A.3（p.15） | 合并 +11.53 / +15.70 / +9.76，五划分 +9.63 到 +17.51；24 行表 8 中全部有样本分组 Δ 为正且 CI 下界 >0；表 7 净增 1,240 / 1,667 / 937 且 Base 非法输出 53 / 111 / 78、Jag 为 0。 | 不证明对所有领域、多目标、视频或分割有效；Base 没有经过定位微调，不是强基线；分组对比为探索性，未做多重比较校正；CI 只反映测试图像抽样，不反映训练随机性。 | §4.2、§4.6 | slide 4、slide 8、slide 14 |
| C4 | 连续回归输出形式优于四个并行离散分类头；“同时输出四个坐标”本身不足以解释优势。 | 直接证据 | Table 3（p.7，多 seed，80k 子集）；Sec 4.2；App C.1（p.15）；Fig. 1 面板 2 | 多 seed 下 Jag 89.57 / 83.22 / 85.12 高于并行离散 73.52 / 68.13 / 68.04；两种方式都同时输出四坐标。 | 并行离散头同时改变量化方式与监督形式，不能把差距单独归因于“连续 vs 并行”；仅在 80k 子集与 Qwen3.5-0.8B 上验证；表 3 的 AR 也是多 seed 但训练更新数不同。 | §4.3、§6 | slide 15 |
| C5 | Jag 与全量微调的 AR 精度接近但并非全面超过：RefCOCOg 与高 IoU 阈值（0.75、0.9）上 AR 更强；Jag 的主要优势是同主干端到端速度约 8.90×。 | 直接证据 | Table 4（p.7）、Table 11 与 App C.2（p.15）、Table 13（p.15）、Fig. 1 面板 4（p.4） | 全量 Acc@0.5：Jag−AR 为 +0.34 / −0.02 / −0.76，RefCOCO 与 RefCOCO+ 的 95% CI 含 0，RefCOCOg CI 为 [−1.41,−0.13] 支持 AR；IoU 0.75 与 0.9 上 AR 三个基准都更高；mAcc 上 AR 领先 4.24 / 4.39 / 6.28。 | 不能说 Jag 精度全面优于 AR；AR 与 Jag 可训练参数、更新次数与 FLOPs 不同，不是严格等算力对照；AR 慢 8.90× 仅在同主干单请求协议下成立；RefCOCO 的 +0.34 为未舍入差值（显示值相减为 91.28−90.93=0.35）。 | §4.3、§6 | slide 8、slide 15 |
| C6 | Jag 的端到端延迟与显存优于所比较的专门定位模型，但必须区分口径：图 1 的 “Base 605.80 ms” 实为表 13 的 AR 值；表 12 的 Base 为 1293.01 ms；Base 显存 2.246 GiB 低于 Jag 的 2.523 GiB。 | 直接证据 | Table 12、13（p.15）；Fig. 2（p.5）；Fig. 1 面板 4（p.4）；App D.1–D.2（p.16） | 表 12：Jag 65.97 ms、15.16 samples/s、2.523 GiB；相对 Base 1293.01 ms 为 19.60×；相对 NExT-Chat 120.01 ms 为 1.82×、LocateAnything 239.05 ms 为 3.62×、Hi-Token 616.90 ms 为 9.35×；显存相对三者降低 84.22% / 73.88% / 68.10%；表 13：AR 605.80→Jag 68.05 ms 为 8.90×，B8 吞吐 9.954→35.244 为 3.54×。 | 仅单卡 A100-40GB、单请求、262,144 像素预算、BF16/SDPA；NExT-Chat 用 336×336 CLIP 与 eager 注意力，协议不同；Base 显存 2.246 GiB 低于 Jag，因此 Fig. 2 阴影区不含 Base；不是所有硬件或部署配置的外推。 | §4.5、§6 | slide 6、slide 10 |
| C7 | 随着训练样本与更新数同步增加，Jag 在三个基准上持续提升并接近全量水平；全量下与 AR 的 Acc@0.5 差距在 1 分以内。 | 直接证据 | Fig. 4（p.6）；Table 4（p.7）；App A.1（p.11）；Table 9 与 App A.1 的更新数 518 / 934 / 1,768 / 6,796 | 20k 到 321k：RefCOCO 87.69→91.28、RefCOCO+ 80.33→85.80、RefCOCOg 82.66→87.72；三基准 Δ vs AR 绝对值均小于 1 分。 | 预算研究把样本数与更新数绑在一起，不能分离两者各自贡献；未报告单独固定更新的数据量曲线；全量训练为单次训练，未给方差。 | §4.4、§6 | slide 7、slide 9 |
| C8 | 原文未报告 L1 与 GIoU 权重拆分、语言主干与视觉融合器各自贡献、组件消融的多 seed 方差；讲解时不得把这些说成已证实。 | 讲者推断 | 原文未报告（检索 Table 9/10、Fig. 3、App A.1、C.1–C.2）；Table 3 有多 seed 但仅覆盖输出形式；App A.1 说明组件消融为单次训练 | 证据边界清晰：可讲联合适配的整体必要性，不可讲单项贡献数值。 | 未报告不等于无效；是把“联合适配”讲成结论时的边界条件，需主动向听众声明。 | §6 | slide 7、slide 13、slide 15 |

### 重点受攻击主张自查（C2 / C5 / C6）

- C2 联合适配归因。最可能的攻击：“收益只是把语言主干微调了，和你说的新头没关系；而且冻结主干配置的学习率/步数没对齐。” 回应：表 9 明确 frozen backbone 仅训练头且跑满同预算（80k 样本、相同总更新数），Jag 89.62 对 25.99，差距 63.63 分；同时从第 0 步联合（89.15 / 82.67 / 85.25）和输入框标记（89.47 / 82.68 / 85.70）都在 Jag 1 分内，说明“读出位置 + 从头联合”不是关键，关键是适配语言主干。承认边界：没有把语言主干与视觉融合器拆开消融，也没有多 seed 方差；不能给出单项贡献数值。slide 13 作为追问备份。
- C5 Jag vs AR 权衡。最可能的攻击：“AR 在 RefCOCOg 的 CI 上显著更好，IoU 0.9 领先 10 分以上，你却说 Jag 更强。” 回应：正文明确说三基准在 1 分内，RefCOCO/RefCOCO+ CI 含 0，RefCOCOg CI [−1.41,−0.13] 偏好 AR；表 11 的 @0.75/@0.9 和 mAcc 都是 AR 更高（mAcc 差 4.24 / 4.39 / 6.28）。讲法应落为“精度接近、速度 8.90×”，而非“精度超过”。同时提醒 AR 与 Jag 可训练参数/更新次数/FLOPs 不同（App C.1），这是非等算力对照。slide 8 与 slide 15。
- C6 延迟/显存口径。最可能的攻击：“图 1 写 Base 605.80 ms，你又说 Base 1293.01 ms，自相矛盾；而且 Base 显存比 Jag 还低。” 回应：605.80 ms 是表 13 中 AR 的 B1 均值，与 Jag 68.05 ms 构成 8.90×（同主干）；表 12 的 Base 是未定位微调 Qwen3.5-0.8B 的 1293.01 ms，与 Jag 65.97 ms 构成 19.60×；两组协议不可混用。显存方面 Base 2.246 GiB 确实低于 Jag 2.523 GiB，Fig. 2 只声称低于 NExT-Chat / LocateAnything / Hi-Token，阴影区也不包含 Base。所有数值仅代表单卡 A100-40GB 单请求协议。slide 10。

## 论文类型路由

主导类型：新机制/新模块
次导类型：系统/效率
路由理由：核心贡献是一个从既有末位输入状态直接回归连续框的轻量 MLP 回归头 + 未裁剪角框上的 L1/GIoU 几何监督 + 语言主干与视觉融合器联合适配的新输出机制；效率收益来自消除坐标 token 序列解码，属于同一机制的直接结果。
证据入口：Eq. (1)–(9) 与 Sec 3.1–3.5（p.3–p.4）；Fig. 1（p.4）；Table 2 与 Table 9（p.5、p.14）；Fig. 2 与 Table 12/13（p.5、p.15）；附录 A.1、C.1、D.1–D.2（p.11–p.16）。

## 费曼备课蓝图

### M1 末位有效状态读出（对应 C1；SVG：fig1-overview、fig3-readout-head；slide 4、5）
- 人话动作：模型读完“图片 + 这句话”之后，最后一个有效输入位置已经看过全部图像 token 和全部文字；直接把这个位置的向量拿去做一个小 MLP，一次吐出中心点和宽高，不再让模型“写”坐标。
- 因果链：
  - [论文原文] 多模态序列 H=fθ(I,q) 中每个位置都已编码多模态上下文；取 j=max{t:m_t=1} 得 z=H_j^T（Eq. 2–3）。
  - [论文原文] 小 MLP：LayerNorm → 512 维 → GELU → 4 维 → sigmoid，输出 b̂=(cx,cy,w,h)∈[0,1]^4（Eq. 4）；四个坐标一次线性映射得到。
  - [讲者推断] 因为读出位置在模板的固定助手前缀末尾，左填充与右填充只需用同一掩码规则即可定位；不需要新增特殊 token，也不破坏原对话模板。原文明确说该位置解码出两个换行符。
  - [论文原文] 角框转换 Γ 与像素换算在损失和推理中共用，只在最终预测时 clip（Eq. 5、9）。
- 可算小例子（toy）：8 个 token：img, img, the, elephant, with, trunk, up, pad；掩码 1,1,1,1,1,1,1,0 → j=6，z=H_6^T∈R^1024。参数账：LN 2,048 + W1 512×1024=524,288 + a1 512 + W2 4×512=2,048 + a2 4 = 528,900。解码 toy：b̂=(0.42,0.51,0.38,0.46) → 0.42−0.19=0.23，0.51−0.23=0.28，0.42+0.19=0.61，0.51+0.23=0.74 → Γ(b̂)=(0.23,0.28,0.61,0.74)；× (640,480,640,480) → (147.2,134.4,390.4,355.2) px。GT r=(0.20,0.25,0.60,0.75) → b=(0.40,0.50,0.40,0.50)。
- 边界与反事实：反事实——如果只在图像或只在文字 token 上读出，或者把四个坐标拆成四个独立分类头，会发生什么？原文用 Text mean（42.76 / 35.37 / 70.60）与 Parallel discrete（73.52 / 68.13 / 68.04）回答；但“最后一个位置”本身不是全部原因——Input box marker 89.47 与 Joint from start 89.15 都在 1 分内（表 9）。边界：toy 中 b̂、Γ、像素数均为讲者构造，非论文实测；sigmoid 限制的是中心与宽高，角框可以超出 [0,1]。
- 检查题：给定掩码 [1,1,1,0] 与右填充，j 是多少？为什么 b̂ 用 sigmoid 而 Γ(b̂) 不 clip 也能训练？teach-back 要求听众用 30 秒复述“为什么不需要专用回归 token”。
- 映射：C1；SVG fig1-overview、fig3-readout-head；slide 4、5。

### M2 几何监督：未裁剪角框上的 L1 + GIoU（对应 C1、C8；SVG：fig4-geometry-adaptation；slide 7）
- 人话动作：让模型预测的是“框的中心和宽高”，但监督直接看“四个角”是否对得齐：L1 管坐标误差，GIoU 管重叠与包围盒贴合；先换成角框，再算损失，且训练时不把角框截断，只有推理输出时才 clip。
- 因果链：
  - [论文原文] 目标 b=(cx,cy,w,h) 与角框 r=(x1,y1,x2,y2) 通过 Eq. (1) 与 Eq. (5) 互换；L1 与 GIoU 都作用在 Γ(b̂)、Γ(b) 上。
  - [论文原文] GIoU 由交面积 a∩、并面积 a∪、最小包围盒面积 a_C 与 ε 定义（Eq. 7），总损失 L=λ_L1·L_L1+λ_GIoU·L_GIoU，λ_L1=5、λ_GIoU=2、ε=10^-7（Eq. 8，App A.1）。
  - [讲者推断] 在角框空间计算 GIoU 使“中心-宽高”预测直接受重叠质量约束；不裁剪训练角框避免了把越界预测的梯度截断，推理时再 clip 保证输出合法。
- 可算小例子（toy）：G=(0.20,0.25,0.60,0.75)，P=Γ(b̂)=(0.23,0.28,0.61,0.74)。a∩=0.37×0.46=0.1702；a_P=0.38×0.46=0.1748；a_G=0.40×0.50=0.20；a∪：0.1748+0.20=0.3748，然后 0.3748−0.1702=0.2046；a_C=0.41×0.50=0.205；GIoU=0.1702/0.2046−(0.205−0.2046)/0.205≈0.8319−0.0020=0.8299；L_GIoU=1−0.8299=0.1701。L1：四个坐标差为 0.02、0.01、0.02、0.04 → L_L1=(0.02+0.01+0.02+0.04)/4=0.0225。总损失 L=5×0.0225+2×0.1701=0.4527。
- 边界与反事实：反事实——如果把角框裁剪到 [0,1] 再算 GIoU，越界框会被投影到边界，损失无法区分“略超界”和“超很多”；原文在未裁剪角框上计算。另一个反事实是只用 L1 或只用 GIoU——原文未报告该消融（C8），不能声称两者各自的贡献。toy 单位正方形与数值为讲者构造。
- 检查题：a∪ 为什么要用 a_P + a_G − a∩？为什么板书必须把“加”和“减”拆成两步写，而不是把三项连成一个等式？teach-back：让听众解释 GIoU 后一项惩罚的是什么。
- 映射：C1、C8；SVG fig4-geometry-adaptation；slide 7。

### M3 两阶段联合适配（对应 C2、C7、C8；SVG：fig4-geometry-adaptation、fig2-evidence；slide 6、7、13）
- 人话动作：先冻结整个骨干，只把新回归头热起来（100 次更新，lr 5×10^-4）；然后放开语言主干（含输入嵌入）和视觉融合器，与回归头一起训（lr 1e-5 与 1e-4，全量 6,696 次联合更新）；视觉编码器始终冻结。
- 因果链：
  - [论文原文] 初始化自 Qwen3.5-0.8B，头新初始化；阶段 1 只优化头参数 φ；阶段 2 保留适配后的头，联合优化语言主干（含输入嵌入）与视觉融合器，剩余视觉编码器冻结（Sec 3.5）。
  - [论文原文] 表 9：冻结主干（仅训头，跑满预算）25.99 / 20.35 / 20.18，Jag 89.62 / 83.10 / 84.84；文本均值读出 42.76 / 35.37 / 70.60；输入框标记 89.47 / 82.68 / 85.70；从第 0 步联合 89.15 / 82.67 / 85.25。正文称联合适配在每个数据集上领先仅训头超过 60 分。
  - [讲者推断] 末位输入状态的表示本来是为“预测下一个文本 token”训练的，不是为“回归框”准备的；只有让语言主干与融合器一起适配，读出向量才变得线性可分，小 MLP 才能直接回归。
  - [论文原文] 表 10（2B 规模）Jag 91.31 / 85.77 / 88.28，AR 91.69 / 87.33 / 89.12；表 4 全量 Jag 与 AR 差在 1 分内。
- 可算小例子（toy）：80k 预算下，RefCOCO Jag 89.62 对冻结 25.99：89.62−25.99=63.63 分；RefCOCO+ 83.10−20.35=62.75 分；RefCOCOg 84.84−20.18=64.66 分。用文本均值替代读出：89.62−42.76=46.86 分，说明读出位置也有实质影响；但输入框标记 89.62−89.47=0.15 分、从第 0 步联合 89.62−89.15=0.47 分，都在 1 分内，说明“从头联合/读出位置微调”不是主因。
- 边界与反事实：反事实——完全不更新语言主干、只训头（已做，25.99 等）；只换读出位置而不改调度（已做，Text mean / 输入框标记）；从第 0 步就联合但预算相同（已做，89.15 等）。未做且不能声称：语言主干 vs 视觉融合器拆分消融、阶段 1 有无的消融、组件消融多 seed 方差、L1/GIoU 权重拆分。预算曲线（Fig. 4）中样本数与更新数同步增加，无法分离两者贡献。
- 检查题：如果有人说“把语言主干换成更大模型、头不换也行”，你用什么数据回应？为什么“冻结主干 + 只训头”与 Jag 差 60 分却不能推出“头没用”？teach-back：让听众画出阶段 1 与阶段 2 谁有梯度。
- 映射：C2、C7、C8；SVG fig4-geometry-adaptation、fig2-evidence；slide 6、7、13。

### M4 单次前向与端到端口径（对应 C5、C6；SVG：fig1-overview、fig2-evidence；slide 4、10）
- 人话动作：AR 要一个 token 一个 token 吐坐标，Jag 只跑一次骨干 + 一次小 MLP，直接拿框；速度快 8.90×（同主干）到 19.60×（对 Base）。
- 因果链：
  - [论文原文] 式 (9)：r̂=clip(Γ(b̂),0,1) 后按 (W_I,H_I,W_I,H_I) 缩放；只有一次骨干 + 头 + 转换，没有坐标 token 生成或文本解析。
  - [论文原文] 表 13：AR B1 均值 605.80 ms、Jag 68.05 ms（8.90×）；P95 623.98→74.28 ms；B1 吞吐 1.651→14.695 expr/s；B8 9.954→35.244 expr/s（3.54×）。表 12：Jag 65.97 ms、2.523 GiB；Base 1293.01 ms（19.60×）；NExT-Chat 120.01 ms / 15.986 GiB；LocateAnything 239.05 ms / 9.660 GiB；Hi-Token 616.90 ms / 7.910 GiB。
  - [论文原文] 计时含图像读取、预处理、主机-设备传输、模型执行、输出解码与解析，不含加载与预热；每次预测峰值显存由 NVML 每 20 ms 采样；P95 取秩 ⌈0.95n⌉（App D.1）。
  - [讲者推断] 8.90× 是消除坐标 token 解码的直接收益；19.60× 还混入了 Base 没有任务微调/常用模板差异，不能全部归给机制本身。
- 可算小例子（toy）：605.80 / 68.05 ≈ 8.90；1293.01 / 65.97 ≈ 19.60；120.01 / 65.97 ≈ 1.82；239.05 / 65.97 ≈ 3.62；616.90 / 65.97 ≈ 9.35；35.244 / 9.954 ≈ 3.54；显存降低：1 − 2.523/15.986 ≈ 84.22%，1 − 2.523/9.660 ≈ 73.88%，1 − 2.523/7.910 ≈ 68.10%。
- 边界与反事实：反事实——如果给 AR 更多 token 预算或换更快解码器，差距会缩小；原文只报告本协议下的端到端测量，并明确说效率依赖输入分辨率、表达长度、硬件与部署设置。图 1 面板 4 的 “Base 605.80 ms” 实为表 13 的 AR 值，不能与表 12 的 Base 1293.01 ms 混用；Base 峰值显存 2.246 GiB 低于 Jag 2.523 GiB。
- 检查题：为什么 AR 在 IoU 0.9 上更高，但这场分享仍推荐 Jag 用于低延迟场景？看到 “8.90× faster” 你第一句要追问什么（同主干、单请求、A100-40GB）？teach-back：让听众用一句话解释表 12 与表 13 的区别。
- 映射：C5、C6；SVG fig1-overview、fig2-evidence；slide 4、10。

## 分层 Deck 计划

- 核心收获（3 条）：
  1. 坐标不需要被“生成”：把框回归接到最后一个有效输入状态上，一次前向直接输出 (cx,cy,w,h)，非法输出为 0。
  2. 增益主要来自联合适配：冻结主干只训头只有 25.99 / 20.35 / 20.18，Jag 是 89.62 / 83.10 / 84.84；但这是单次 80k 训练的结论，未拆分语言主干与融合器。
  3. 定位正确率接近全量 AR（三基准差在 1 分内），同主干端到端 8.90× 加速；但要诚实说明 RefCOCOg 与高 IoU 上 AR 更强、口径差异与单请求 A100-40GB 条件。
- 主线（15分钟；主线 slide 1–12，共 900 秒，含开场与收尾；追问备份为 slide 13–14，课后附录为 slide 15）
- 时间安排：开场 40 秒 + 问题 60 秒 + 路线 75 秒 + 机制 A 100 秒 + 机制 B 105 秒 + 证据主体 90 秒 + 机制 C 85 秒 + 主结果 75 秒 + 预算 65 秒 + 运行时 70 秒 + 案例 70 秒 + 收尾 65 秒 = 900 秒，正好 15 分钟。

| 页码 | 层级 | 页面标题 | 功能 | 视觉资产 | 时长（秒） |
| --- | --- | --- | --- | --- | --- |
| slide 1 | 主线 | Jag: Direct Box Prediction for Efficient Visual Grounding | 封面 + 一句主张 + 三个锚点数字（+11.53 / 8.90× / 65.97 ms） | 原生形状画“图像+指令→单次前向→框”视觉锚点 | 40 |
| slide 2 | 主线 | The hook: why is a box decoded token by token? | 问题场景：大象示例、AR 605.80 ms、1.651 expr/s、Base 非法输出 53 / 111 / 78 | 原生形状：大象指令 → t1…tT 串行链 vs 单框 | 60 |
| slide 3 | 主线 | Insight · Three routes to a box (Table 1) | 三种接口对照：生成触发 token / 离散块 / 既有输入状态 | 原文图 1 `assets/src-fig1-overview.png` | 75 |
| slide 4 | 主线 | Mechanism A · One forward pass, no coordinate tokens | 端到端流程：编码器、融合器、语言主干、末位状态、MLP、Γ、像素框 | `assets/fig1-overview-en.svg` 渲染 PNG | 100 |
| slide 5 | 主线 | Mechanism B · Read the last valid state: 1024 → 512 → 4 | 掩码选位、MLP 528,900 参数、toy 解码与反事实读出 | `assets/fig3-readout-head-en.svg` 渲染 PNG | 105 |
| slide 6 | 主线 | Evidence · Joint adaptation drives the gain; regression buys the speed | 表 9 归因、表 12/图 2 延迟-显存、实验设计五格 | `assets/fig2-evidence-en.svg` 渲染 PNG | 90 |
| slide 7 | 主线 | Mechanism C · Geometric loss + two-stage adaptation | GIoU/L1 toy、两阶段日程、预算曲线、未报告消融边界 | `assets/fig4-geometry-adaptation-en.svg` 渲染 PNG | 85 |
| slide 8 | 主线 | Evidence · Accuracy across five splits (Table 2/4/6/7) | 原生分组柱状图（Base / Jag / NExT-Chat / LocateAnything）+ 四格净增 | 原生可编辑柱状图 | 75 |
| slide 9 | 主线 | Evidence · Data and update budget (Fig. 4) | 20k/40k/80k/321k 数值表与趋势 | 原文图 4 `assets/src-fig4-budget.png` + 原生表格 | 65 |
| slide 10 | 主线 | Evidence · Latency and memory: protocol and caveats | 表 12/13 口径拆分、8.90× 与 19.60×、显存注意 | 原文图 2 `assets/src-fig2-efficiency.png` + 原生形状 | 70 |
| slide 11 | 主线 | Cases · Four RefCOCOg outcomes (Fig. 6) | 四类结果案例与选例规则、失败模式（高估桌区） | 原文图 6 `assets/src-fig6-cases.png` | 70 |
| slide 12 | 主线 | Takeaway & limitations | 三条收获、未报告消融、单目标/静态图像边界、伦理与收尾问题 | 原生形状要点卡 | 65 |
| slide 13 | 追问备份 | Backup · Ablation deep-dive (Table 9 / Fig. 3) | 三基准组件消融与差值计算、单次训练与未报告项 | 原文图 3 `assets/src-fig3-adaptation.png` | 0 |
| slide 14 | 追问备份 | Backup · Subgroup analysis (Table 8 / Fig. 5) | 面积、长度、空间词分组；CI 与探索性声明 | 原文图 5 `assets/src-fig5-groups.png` | 0 |
| slide 15 | 课后附录 | Appendix · Output formulation vs AR (Tables 3/4/10/11/13) | 多 seed 输出形式、全量 AR 对比、mAcc、2B 规模、运行时消融 | 原生表格 + 形状 | 0 |

- 追问备份（slide 13–14）：C2 被追问时切到 slide 13 展示原始 Fig. 3 与三基准差值；C3 被追问“对困难样本也有效吗”时切到 slide 14 展示表 8/图 5 与 CI 边界。
- 课后附录（slide 15）：表 3/4/10/11/13 汇总，供课后复查“Jag 是否全面超过 AR”“多 seed 方差”“2B 规模”“高 IoU 阈值”等问题；统一提示会前 10 分钟先看 slide 15 再听主线。
- 视觉与交互规则：所有方法/证据标题页至少含 1 张图或原生图表；每页备注含 Board order、Check question 与 Teach-back 提示；封面与收尾用原生形状做视觉锚点，不使用 emoji 或装饰角块。

## 学弟视角

- 问题 1：看完“最后有效 token 状态”还是不懂为什么不用加特殊 token，容易把它和 NExT-Chat 的触发 token 混为一谈。
- 修改（已落实）：在 `Jag-zh.md` §3.1 用 8-token 掩码 toy 和“模板末尾固定助手前缀解码为两个换行符”一句讲清；slide 5 把“不追加新 token”写在标题下第一行；术语表把 trigger token 与 existing input state 并列对比。
- 问题 2：GIoU 公式一长串符号记不住，a∪ 与 a_C 容易混。
- 修改（已落实）：`fig4-geometry-adaptation-zh.svg` 画单位正方形框对，逐步列出 0.1748+0.20=0.3748 与 0.3748−0.1702=0.2046；MD §3.2 配 toy 数值；附一张“GIoU 三项各惩罚什么”的板书提示。
- 问题 3：表 8 有 24 行，不知道该看哪几行。
- 修改（已落实）：MD §4.6 与 slide 14 只高亮三行代表性分组（RefCOCO+ Spatial +20.06、RefCOCO+ 6–10 words +16.61、RefCOCOg ≥11 words +9.21），完整表放 §5。

## 导师视角

- 问题 1：“联合适配带来增益”容易被讲成“语言主干与融合器都有贡献”，但后一半没有消融证据。
- 修正（已落实）：C2 的“不能证明/边界”与 MD §6、§4.4 明确写“未报告语言主干 vs 视觉融合器拆分”，REVIEW 重点受攻击主张自查把它列为第一条攻击。
- 问题 2：Jag 与 AR 的对比容易被简化为“Jag 更准”，忽略 RefCOCOg 与高 IoU 的反向证据。
- 修正（已落实）：MD §4.3 把表 4 的 Δ 与 CI 原文列出，并写明 RefCOCOg CI [−1.41,−0.13] 支持 AR、表 11 的 @0.75/@0.9 与 mAcc 都是 AR 更高；slide 8 与 slide 15 保留该结论。
- 问题 3：图 1 的 “Base 605.80 ms” 与表 12 Base 1293.01 ms 并存，答辩时会被质疑数据自相矛盾。
- 修正（已落实）：MD §6 单列“口径核对”小节，指出 605.80 ms 是表 13 的 AR 值、8.90× 是同主干对比、19.60× 是表 12 Base 对比；slide 10 页内直接标注 Caveat。
- 问题 4：训练与评测的数据规模和超参没有交代会让复现性存疑。
- 修正（已落实）：MD §8 复现清单列出 321,327 / 28,158、30,969、更新数 518 / 934 / 1,768 / 6,796、lr 与 AdamW 设置、262,144 像素与 2,048 token 上限、5 模型运行时协议。

## UI 设计师视角

- 问题 1：第一版 `fig2-evidence-en.svg` 中 “Text mean” 行标签显示为 “Text mean undefined”，且数值标签与 AR 橙色虚线重叠，`fig1` 运行时块右缘的 “Hi-Token 7.910” 被裁切。
- 修改（已落实）：补齐英文双行标签 “Text mean / readout”；把条形数值改为条内白色粗体（窄条保留条外右侧）；把显存行拆成两行；重新用无头 Edge 2× 渲染并逐张查看，确认无溢出、重叠或裁切。
- 问题 2：`fig4-geometry-adaptation-en.svg` 中 “Language Backbone” 文字顺序被拆成 Language / + input embeddings / Backbone，阅读不顺；且英文版残留 2 个全角冒号。
- 修改（已落实）：改为 Language Backbone / + input embeddings / S2 · lr 1e-5；中文版同步为 语言主干 / + 输入嵌入 / 阶段 2 · 1e-5；清除全角冒号并复检 EN SVG 中文字符数为 0。
- 问题 3：`fig3-readout-head-en.svg` 的数值标签贴近 AR 虚线（89.62 等几乎等于 AR 89.93），容易误读为被线穿过。
- 修改（已落实）：把数值标签偏移从 5 增至 9，重新渲染确认留出清晰间隙；图例与列标题间距同步复查。
- 问题 4：幻灯片若只用文字卡会出现“文字墙”。
- 修改（已落实）：方法/证据页均使用图片或原生图表；封面与收尾使用原生形状视觉锚点；全篇沿用 #f8fafc 背景、#0f172a 文字、#2563eb 蓝、#0d9488 青、#ea580c 橙、#7c3aed 紫色语义配色。

## 原作者视角

- 问题 1：把 Jag 的增益归因于“单次前向”或“小 MLP 头”会偏离论文结论——论文表 9 的核心信息是联合适配相对仅训头有超过 60 分的差距，而读出位置与是否从头联合都在 1 分内。
- 修正（已落实）：MD §4.4、slide 6/7 与 Feynman M3 均按此叙述；C2 的结论与边界按原文写法列出，不把读出方式说成主要来源。
- 问题 2：论文明确说明并行离散头同时改变量化与监督，不能单独证明“并行性”是原因；若讲义把表 3 说成“连续优于并行”会过度声称。
- 修正（已落实）：MD §4.3 与 C4 边界写明“同时改变量化与监督，同步输出本身不足”；slide 15 表格旁标注该边界。
- 问题 3：论文表 4 与正文说 RefCOCO +0.34、表 5 RefCOCO +11.53 为未舍入差值，直接按显示值相减会得到 0.35 与 11.54，容易被认为抄错。
- 修正（已落实）：MD §6 口径核对明确说明这两处为舍入差；所有推导 toy 与展示用表格保持原文报告值，不擅自改写。
- 问题 4：越界框训练不 clip、推理才 clip；sigmoid 约束中心与宽高而非角框；这两点若省略会误导听众以为输出框永远在图像内。
- 修正（已落实）：MD §3.1/§3.2 与 fig3/fig4 均写明“未裁剪角框上计算 GIoU、仅最终预测 clip”；toy 中给出越界可发生的说明。

## 备课老师视角

- 问题 1：15 分钟容易在 GIoU 推导与表 8 细节上超时。
- 修改（已落实）：主线 12 页严格 900 秒（40+60+75+100+105+90+85+75+65+70+70+65），GIoU toy 只讲 3 步，表 8 只在追问备份 slide 14 展开，表 3/4/11 放到课后附录 slide 15。
- 问题 2：听众可能把 8.90× 与 19.60× 混为同一对比。
- 修改（已落实）：slide 2 只出现 AR 605.80 ms；slide 6/10 并列写“图 1 的 Base 605.80 ms = 表 13 AR 值；表 12 Base = 1293.01 ms”；讲稿备注第一个 Check question 就问口径。
- 问题 3：缺少让听众开口的检查题，分享容易变成单向念稿。
- 修改（已落实）：每页讲稿备注都写 Board order、Check question 与 Teach-back；MD §11 给出 5 道自测题与参考答案要点；slide 12 以“你们的任务里误差该用 @0.5 还是 @0.9 衡量”收尾。
- 问题 4：基础较弱的听众可能连 RefCOCO 的 testA/testB 都不知道。
- 修改（已落实）：MD §9 术语表与 §4.1 定义 testA（多人指代）、testB（多人指代困难子集）与 RefCOCO+（禁止空间方位词）、RefCOCOg（长句）的差异，并在 slide 8 前口头补一句。

## 校验与复现记录

- 复现命令：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/Jag"`
- 图表资产生成：`node .tmp-jag/fig12.mjs`、`node .tmp-jag/fig34.mjs` 生成 8 个 SVG 到 `assets/`；用无头 Edge 以 `--force-device-scale-factor=2 --window-size=1280,720` 将 4 个 EN SVG 渲染为 `.tmp-jag/fig1.png`–`fig4.png` 并逐张目视检查，修复了 fig1 运行时文本裁切、fig2 标签 undefined 与数值标签重叠、fig3 标签贴线、fig4 英文词序与全角冒号问题；EN SVG 的中文字符数为 0，无 `data-math`。
- 图像与表格核对：6 张 `assets/src-fig*.png` 均从原文 PDF 页面渲染后裁剪，宽度 952–1902 px、字节数 26,504–847,788，逐张目视核对图号与坐标；表 1–13 数值与图 2/3/4/5/6 均对照 PDF 页面渲染核对。
- 校验结果（最终一次运行的真实输出摘要）：
  - 失败 0 项、警告 1 项（详见下方原始输出）。
  - 唯一警告为 VISUAL：因未对 PPTX 做整页渲染检查，REVIEW 明确声明 “full-slide visual preview not performed”，校验脚本按规则给出 VISUAL 警告；SVG 预览、`check_deck` 与 `read_slide` 结构检查均已完成，但不等同于整页视觉预览。
- PPTX 结构核对（`unzip -Z1` 与校验脚本）：`Jag-sharing.pptx` 共 15 页、15 个备注页、10 个内嵌媒体（4 个 EN SVG 渲染 PNG + 6 张原文图），方法/证据页均有图片或原生图表，全部备注含 Board order / Check question / Teach-back 指引。
- 原始校验输出（不含本段落自身引用的回显）：

```text
$ node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/Jag"
OK: Jag-en.md: no CJK
OK: Jag-en.md: links, tables, and explicit derived arithmetic checked
OK: Jag-zh.md: links, tables, and explicit derived arithmetic checked
OK: REVIEW.md: links, tables, and explicit derived arithmetic checked
OK: REVIEW.md: 论证图 has 8 traceable claim(s)
OK: REVIEW.md: paper route = 新机制/新模块
OK: assets/src-fig1-overview.png: source figure 1897x1098
OK: assets/src-fig2-efficiency.png: source figure 952x858
OK: assets/src-fig3-adaptation.png: source figure 1888x635
OK: assets/src-fig4-budget.png: source figure 1899x640
OK: assets/src-fig5-groups.png: source figure 1902x890
OK: assets/src-fig6-cases.png: source figure 1809x903
OK: assets: 6 source figure(s), 4 bilingual SVG set(s)
OK: bilingual decimal multisets match
OK: PPTX present: Jag-sharing.pptx
OK: Jag-sharing.pptx: 10 embedded media file(s)
OK: Jag-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes
WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection

Summary: 0 failure(s), 1 warning(s)
Artifact checks passed with warnings; resolve or explicitly disclose them before delivery.
```

- Office MCP 记录：15 页由 `begin_deck` + `put_page` 生成，`apply_ops` 写入 slide 8 的分组柱状图、slide 9/13/15 原生表格与全部 15 页备注；`check_deck`（requirements: slideCount 15，含 chart/table/notes 必需项）返回 `delivery.status = complete`、`issueCount = 0`，仅有排版类 advisory（部分说明文字 10.5–13.5 pt 字号偏小、表格单元格字号偏小、封面深色底文字需目视确认）；`save_document` 返回 `saved = true`、revision 30、`validation = saved-file-reopened; visual-review-not-performed`。未启动或关闭任何用户交互式 Office/PowerPoint/WPS 进程；未做整页幻灯片渲染预览。

## Deck 伪文本改原生 OMML 公式（2026-12-18）

- **触发**：20 份 deck 批量改造的本 topic 分片。`Jag-sharing.pptx` 改前 `native equations: 0`、`pseudo-formula runs: 15`，卡片里的数学是 Unicode 伪文本（`L = 5·L_L1 + 2·L_GIoU`、`a∩ = 0.1702`、`b̂ = (cx, cy, w, h)`），在 12–14pt 卡片上会读成 `L_L1` 一类的串。目标是把**真正属于公式**的那几处换成 Microsoft Office 原生数学对象（OMML），其余保持纯文本。全程 OOXML 直改，**未调用任何 office MCP 读写**，未启动 PowerPoint/WPS。
- **页号对照**：本包没有 `slide4.xml`/`slide5.xml`，`presentation.xml` 的实际顺序是 slide1/2/3 → 放映第 1/2/3 页，slide6 → 4，slide7 → 5，slide8 → 6，slide9 → 7，slide10…17 → 8…15。`--scan` 打印的是**文件号**。
- **注入范围与数量**：4 个部件、4 个 shape、**5 个原生公式**——`slide1.xml`（放映第 1 页）1 个：封面输出定义 `b̂ = (cx, cy, w, h)`，对齐 MD 式 (1) 的 `b=(c_x,c_y,w,h)`；`slide2.xml`（第 2 页）1 个：同一表达式复用同一棵 AST；`slide7.xml`（第 5 页）1 个：toy 读出位置 `j = 6`，对齐 MD 的 `j=\max\{t:m_t=1\}=6`；`slide9.xml`（第 7 页）2 个：总损失 `L = 5·L_L1 + 2·L_GIoU`（MD 式 8 代入 App A.1 的 λ_L1=5、λ_GIoU=2）与 toy 推导 `a∩ = 0.1702, a∪ = 0.3748, GIoU ≈ 0.8299 → L = 0.4527`。符号、下标与数值逐条比对 `Jag-zh.md`/`Jag-en.md` 的式 (1)–(9)，未新增 MD 之外的公式。
- **刻意保留为文本的候选（13 个 run，判定顺序：引用/单位/排版符号 → 可求值表达式）**：① 卡片标题与装饰性分隔点（扫描器只给 `product` 标签）`A · Generate a trigger token`、`B · Generate discrete bins`、`C · Read an existing input state`、`MECHANISM A/B/C · …`、`Mechanism A/B/C · …` 共 9 行——这里的 `·` 是排版点不是乘号，且同排标题必须保持同一种体例；② 英文散文里的系动词 `Readout = the state that already exists; no trigger token.`；③ 参数账 `528,900 params = 524,288 + 512 + 2,048 + 4 + 2,048.`（纯算术，左侧不是符号）；④ 维度/结构链 `LayerNorm 2,048 → Linear 512 → GELU → Linear 4 → sigmoid`、`LN(2×1024) → W1 512×1024 + b1 → GELU → W2 4×512 + b2 → σ`、`1024 → 512 → 4 · 528,900 parameters`——MD 式 (4) 是另一串字符，整行转公式等于改写用户已冻结的正文；⑤ 结果与统计行 `RefCOCOg ≥11 words (N=2,345): Base 78.72 → Jag 87.93, Δ +9.21 […]`、`AR beats Jag … Δ −2.05 [−3.16, −0.87]`、`89.62 − 25.99 = 63.63`、`(N = 30,969)`、`90.02 ± 0.12`、`lr 5e-4`——MD 也全部写在正文/表格里，没有一条进 `$…$`；⑥ 散文里裸出现的符号 `h_j`、`Γ returns a pixel box`、`t1 t2 t3 t4 … tT`。
- **发现的正文疑点（未擅自修改）**：`slide7.xml` 的 `Toy: b̂ = (0.23, 0.28, 0.61, 0.74) vs GT (0.20, 0.25, 0.60, 0.75).` 中，MD 的 `(0.23, 0.28, 0.61, 0.74)` 是 **Γ(b̂)**（未裁剪角框），而 `b̂ = (0.42, 0.51, 0.38, 0.46)`；deck 把角框值标在了 `b̂` 名下。把它提成原生公式等于把式 (4)/(5) 写错，因此保留文本并在此披露，请作者在 PowerPoint 里决定是否改标签。
- **工具链限制（未改共享脚本）**：`omml.mjs` 只导出 `t/up/raw/sSub/sSup/frac/del/nary/fn/bar`，**没有 `m:acc` 构造函数**，因此 `\hat b` 无法写成 PowerPoint 原生的帽子结构；本轮把 U+0302 组合符随斜体 run 一起放进 `m:t`（`M.t("b\u0302")`），proof 图上帽子位置正确，但在 PowerPoint + Cambria Math 里的贴合度仍需眼检。另外 `--scan` 的 STRONG `accent` 正则只覆盖 U+02C6/U+0304/U+0305，**不含 U+0302**，所以 `b̂ = (cx, cy, w, h)` 这类真公式不会被列出——本轮按参考文档"扫描器只是筛子"的约定，对照 MD 手工补入。
- **校验命令与结果尾部**：
  - `deck-guard.mjs --deck Jag-sharing.pptx`（改前）→ `native equations: 0; mc:AlternateContent groups 0, fallback-blank 0` / `pseudo-formula runs: 15` / `CLEAR no native equations in the package`。
  - `math-inject.mjs --deck … --scan` → `per slide: p3=3 p6=2 p7=4 p9=4 p16=2` / `candidate runs: 15`。
  - 干跑 `math-inject.mjs --deck … --map math-map.mjs` → 4 行 `OK`（`slide1 eqs=1`、`slide2 eqs=1`、`slide7 eqs=1`、`slide9 eqs=2`）、`xml well-formed: all 75 parts`、`equations per slide: slide1=1 slide2=1 slide7=1 slide9=2`，**无任何 `!!`**，无 ambiguous / not-found / `<a:fld>` 定位问题。
  - 试写副本 `--out %TEMP%/jag-test.pptx` → `wrote …jag-test.pptx (2303293 bytes, read-back verified, 5 equations)`；`--verify` 该副本 → `no prose drift between Choice and Fallback`。
  - 安装 `--install --backup …/Jag-sharing_bak_1.pptx` → `installed over …Jag-sharing.pptx; backup at …Jag-sharing_bak_1.pptx; equations now on disk: 5`。
  - 安装后 `--verify` → `equations per slide: slide1=1 slide2=1 slide7=1 slide9=2` / `no prose drift between Choice and Fallback`。
  - `pptx-zip.mjs verify` → `verified 104 entries, 15 slides, 11 media`（改前改后同一行输出；条目数与改前一致，条目顺序沿用原包，无反斜杠条目名。这里的 **11 含一个零字节目录项 `ppt/media/`**，真实媒体文件是 10 个 `merged1–10.png`，与 `validate-sharing.mjs` 的 `10 embedded media file(s)` 一致，故下方 baseline 记 `media=10`）。
  - `deck-guard.mjs`（改后）→ `native equations: 5 (1:1 2:1 7:1 9:2); mc:AlternateContent groups 4, fallback-blank 0` / `pseudo-formula runs: 13` / **`HARD BLOCK`**：本 deck 此后**禁止**任何 office MCP 写入 + `save_document`，否则 5 个公式全被静默删除。
  - `math-proof.mjs --deck … --out .tmp-eqproof/jag --per-sheet 6` → `Jag-sharing: 5 native equation(s) across 4 slide(s) -> 1 sheet(s)` / `empty-flatten equations: none`，产物 `math-proof-1.png` 已逐张目视核对：`b̂ = (c_x,c_y,w,h)` 的帽子、下标 x/y 与括号、`j = 6`、`L = 5·L_L1 + 2·L_GIoU` 的中点与正体下标 `L1`/`GIoU`、toy 行的 `a∩`/`a∪` 下标与 `≈ →` 算子均无缺字、无错位、无多余操作数。
  - 结构抽查 `ppt/slides/slide9.xml`：`<a14:m>` 是同一 `<a:p>` 内 `<a:r>` 的兄弟节点；28 个 `m:r` 全部继承宿主 `sz="1400"` 与卡片色 `0F172A`；正体 run 带 `<m:rPr><m:sty m:val="p"/></m:rPr>`；每个 `m:sSubPr` 以 `<m:ctrlPr>` 结尾。
- **未做的检查（重要）**：**未做整页 PPTX 版式渲染**（full-slide PPTX layout not rendered）——本机没有 headless PPTX 渲染器，proof 图是浏览器里对单条 `<m:oMath>` 的重排，只能证明**公式内容与结构**，不能证明"公式在 12–14pt 卡片里没有把行盒顶出去"。本轮无分式与求和/积分，故不涉及 `m:type="lin"` / `m:limLoc` 的行高风险；但封面第 1 页那行 `last valid input state → MLP → b̂ = (cx, cy, w, h)` 与第 5 页 `… (toy: j = 6 of 8)` 前后文衔接、以及 U+0302 帽子在 Cambria Math 下的贴合度，请在 PowerPoint 里眼检放映第 **1、2、5、7** 页。
- **语义校验复跑**：`validate-sharing.mjs --topic "…/Jag"` → `0 failure(s), 5 warning(s)`；`OK: EQ: Jag-sharing.pptx has 5 native equation(s) on slide(s) 1=1 2=1 7=1 9=2`，`OK: BASELINE: … matches the recorded baseline (slides=15 media=10 eqs=5 notes=15)`。披露项为 13 个刻意保留的残留伪文本 run（`3=3 6=2 7=4 9=2 16=2`，即上文 ①–⑥ 各类）、5 个公式属 `mc:Choice` 独有（MCP 写入即删）、`DENSITY` 报 slide12 最长单 run 305 字符（本轮未动正文，属既有状态），以及整页视觉预览未做。
- **产物与回滚**：交付文件 `Jag-sharing.pptx` 2,303,293 B（改前 2,460,544 B，仅 slide1/2/7/9 四个部件内容变化，其余 100 个条目逐字节相同）；改前原件保存为 `Jag-sharing_bak_1.pptx`。回滚＝把备份改名为 `Jag-sharing.pptx`；重做＝`node .qoder/skills/paper-sharing-prep/scripts/math-inject.mjs --deck Jag-sharing.pptx --map math-map.mjs --install --backup Jag-sharing_bak_2.pptx`，AST 与判据全部在 `math-map.mjs` 内可审。

<!-- baseline: slides=15 media=10 eqs=5 notes=15 -->
