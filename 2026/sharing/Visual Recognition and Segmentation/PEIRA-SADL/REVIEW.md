# PEIRA × SADL 备课与核验记录（REVIEW）

范围：`2026/sharing/Visual Recognition and Segmentation/PEIRA-SADL`。原始事实来源仅为两篇本地 PDF：`papers/arxiv-2605.17671.pdf`（PEIRA，57 页）与 `papers/arxiv-2611.21596.pdf`（SADL，49 页），含全部附录与补充页。`2026/articles/8QMdiYuZkdr55ryFL5l97g.md` 与目录第 116 行（#108）只作线索，不作业事实来源。两篇为独立论文，本记录分开标注论文、章节、图表与页码，不合并榜单数字，不把一篇写成另一篇的消融。

## 原文全量清点

| 论文 | 页码范围 | 章节 / 组件 | 全部图、表、公式、算法清点 | 本包处理 |
|---|---|---|---|---|
| PEIRA arXiv 2605.17671v2 | p1–p10 | 正文 Abstract、Sec 1–5 | Eq (1)–(4) p3；Eq (5)–(6) p4；Eq (7)–(11) p5；Eq (12)–(14) p6；Eq (15) p7；Algorithm 1 p8；Table 1 p8；Fig 1 p8；Fig 2 p9；正文与局限至 p10 | 主机制、谱玩具、Table 1、Fig 1–2 与局限进入 MD 与主线 slide 3–6、12、13 |
| PEIRA arXiv 2605.17671v2 | p11–p17 | References、目录 | 参考文献与目录；附录 A 从 p18 开始，目录位于 pp16–17 | 目录结构用于全量清点，不单独上屏 |
| PEIRA arXiv 2605.17671v2 | p18–p46 | 附录 A–F 证明与理论 | 成组证明公式 Eq (16)–(164) pp18–46；A 预备与 CCA pp18–19；B 证明策略 pp19–25；C 证明 pp26–29；D 证明 pp30–32；E 收敛 pp33–39；F 平衡与稳定性 pp40–46 | 只把核心结论 Anchor 到 Props 4.1–4.4、Eq (13)–(14) pp6–7 与 C1；不逐条抄证明 |
| PEIRA arXiv 2605.17671v2 | p47–p57 | 附录 G 实验 | Fig G.1 p47；Table G.1 p48；Tables G.2–G.3 p49；Eq (165)–(167) p50；Fig G.2 p51；Fig G.3 p52；Fig G.4、Table G.4、Table G.5 p53；Tables G.6–G.8 p54；Table G.9、Fig G.5 p55；Fig G.6 p56；Fig G.7 p57 | 源图抽取 G.1、G.5、G.6、G.7，另加主文 Fig 1–2；关键数值 G.4、G.7、G.8、G.9 进入 MD 证据表与边界 |
| SADL arXiv 2611.21596v1 | p1–p10 | 正文 Abstract、Sec 1–5 | Fig 1 p2；Fig 2 p4；Eq (1)–(2) p4；Eq (3)–(7) p5；Eq (8)–(10) p6；Table 1 p7；Tables 2–3 p8；Tables 4–5 p9；Fig 3 p10；局限至 p10 | 主机制、玩具、Table 1/2/13/32、Fig 1–3 与局限进入 MD 与主线 slide 7–10、12、14 |
| SADL arXiv 2611.21596v1 | p11–p15 | References 与 Table 6 p15 | 参考文献；Table 6 p15 | 仅清点，不单独上屏 |
| SADL arXiv 2611.21596v1 | p16–p49 | 附录 A–J 与补充实验 | Eq (11) p17；Eq (12) p18；Eq (13)–(14) p21；Eq (15) p22；Table 7 p23；Table 8 p24；Table 9 p25；Table 10 p26；Tables 11–12 p27；Tables 13–14 p28；Tables 15–16 p29；Table 17 p30；Tables 18–21 p31；Tables 22–24 p32；Tables 25–27 p33；Tables 28–29 p34；Table 30 p35；Table 31 p36；Table 32、Fig 4 p37；Tables 33–34 p38；Fig 5 p40；Fig 6 p41；Tables 35–36 p42；Fig 7、Tables 37–38 p43；Tables 39–40 p44；Tables 41–43 p45；Tables 44–46 p46；Tables 47–49 p47–48；Tables 50–51 p48–49 | 源图抽取 Fig 1、Fig 2、Fig 4、Fig 5、Fig 7；Table 13/16/32/38/43/51 进入证据、边界与附录 slide 9–10、14–15 |
| 外部线索 | 非论文正文 | 目录与博客 | 目录第 116 行（#108）标题与日期；博客对“50%→0%”、erank、Lpred、INTACT 等作概述 | 只作选题线索；每条数字均回原文核对；不引用博客作为证据锚点 |

补充清点：11 张源图均从两篇 PDF 页面直接渲染后裁切，原图宽均 ≥800 px、文件均 ≥8000 bytes，且都在 zh/en 两份 MD 中嵌入：PEIRA 6 张（`src-figG1-peira-algorithm.png`、`src-figG5-peira-strict-rank.png`、`src-fig2-peira-lambda.png`、`src-fig1-peira-dynamics.png`、`src-figG7-peira-init-scale.png`、`src-figG6-peira-toy-dynamics.png`）；SADL 5 张（`src-fig1-sadl-overview.png`、`src-fig2-sadl-supply-demand.png`、`src-fig4-sadl-controlled-deficits.png`、`src-fig5-sadl-geometry.png`、`src-fig7-sadl-image-trajectories.png`）。4 组双语 SVG：`fig1-overview`、`fig2-evidence`、`fig3-peira-cca-toy`、`fig4-sadl-supply-demand`；EN SVG 无 CJK，全部用隔离 profile 的 headless Edge 渲染检查。

## 论证图

| Claim ID | 证据等级 | 证据锚点 | 不能证明/边界 | MD 落点 | PPT 落点 |
|---|---|---|---|---|---|
| C1 | 直接证据 | PEIRA PDF Props 4.3–4.4、Eq (13)–(14) pp6–7；Fig G.5 p55 | 总体分布、不同或聚簇典型相关、最优线性预测器；不保证有限步优化收敛；真实 CIFAR 不出现严格秩跳变 | PEIRA-SADL-en.md §1.1–1.2；PEIRA-SADL-zh.md §1.1–1.2 | slide 3、slide 4、slide 13 |
| C2 | 直接证据 | PEIRA PDF Table 1 p8；Fig 2 p9；Table G.4 p53 | 100 epoch RN50 设置；投影器与优化器按方法各自设置；BYOL/SimSiam/SimCLR 为外部引用而非受控重跑 | PEIRA-SADL-en.md §1.3；PEIRA-SADL-zh.md §1.3 | slide 5 |
| C3 | 间接证据 | PEIRA PDF Fig 1 p8；Fig 2 p9；Fig G.6–G.7 pp56–57 | 真实 λ 窗口为平滑收缩；Fig G.7 的 PEIRA 与自蒸馏使用不同优化设置，不是受控优化器对照 | PEIRA-SADL-en.md §1.3；PEIRA-SADL-zh.md §1.3 | slide 5、slide 6 |
| C4 | 直接证据 | PEIRA PDF Tables G.7–G.8 p54；Table G.9 p55 | 仅在 8×H200 与特定投影器/批大小设置下成立；不能当作架构无关效率定律 | PEIRA-SADL-en.md §1.3；PEIRA-SADL-zh.md §1.3 | slide 5 的口头/备注边界 |
| C5 | 直接证据 | SADL PDF Eq (1) p4；Fig 1 p2；Fig 2 p4；Eq (7)–(10) pp5–6 | 只针对 BatchNorm 投影器；F_tr 仅二阶关联；默认 λ_S = 0.01 校正约 2% 梯度且 k_tr 很少限制 | PEIRA-SADL-en.md §2.1；PEIRA-SADL-zh.md §2.1 | slide 7、slide 8、slide 12 |
| C6 | 直接证据 | SADL PDF Table 32 p37；Fig 4 p37；Table 43 p45 | 受控合成缺口与特定 λ_S；不能证明默认 λ_S 下传输分支是主因 | PEIRA-SADL-en.md §2.2–2.3；PEIRA-SADL-zh.md §2.2–2.3 | slide 9、slide 8 |
| C7 | 直接证据 | SADL PDF Table 1 p7；Table 13 p28；Table 4 p9；Table 5 p9；Table 40 p44 | 50%→0% 是配对秩下降事件，不是精确秩；3 种子与 10 种子审计分开；CIFAR-10 增益近噪声；挽救依赖检查点 | PEIRA-SADL-en.md §2.3；PEIRA-SADL-zh.md §2.3 | slide 10、slide 14 |
| C8 | 间接证据 | SADL PDF Fig 3 p10；Fig 7 p43；Table 38 p43；Table 51 p49 | 配对种子子集与锚点不同；后期增益缩小；CIFAR-10 基线健康；仅 ViT-Tiny/ViT-S 规模 | PEIRA-SADL-en.md §2.3；PEIRA-SADL-zh.md §2.3 | slide 14、slide 15 |

跨论文未解关系不另立主张：两篇没有共同基准或统一理论；SADL 评估 LeWM/INTACT 控制模型，PEIRA 评估 ResNet-50 的 SimSiam/BYOL 风格 SSL；二者关系未验证，写入 MD §3 与 slide 12。

## 论文类型路由

主导类型：新机制/新模块

双论文说明：主路由按包内共享材料定位为“新机制/新模块”；若逐篇细分，SADL 是典型的新机制/新模块（面向 BN 投影器零空间，在编码器 H 上加单边自适应供给正则），PEIRA 更接近新损失/新表示（把最优岭预测器转成显式负迹目标，并给出谱选择理论）。两篇都具有强理论/实证混合属性，但没有共同 benchmark 或统一任务，不能把包路由成单篇方法。

路由理由：本次内部分享的核心不是刷榜，而是理解两种防坍缩机制及其证据边界：PEIRA 用明确目标与谱阈值解释恢复哪些典型方向，SADL 用梯度路径与供给-需求门控解释为什么端点正则不够、何时才对 H 施加校正。两篇都带有可算玩具与清晰反事实，适合 15 分钟机制讲解。

证据入口：PEIRA 以 Props 4.3–4.4、Eq (13)–(14) pp6–7、Table 1 p8、Fig 1–2 pp8–9、Fig G.5 p55 为主入口；SADL 以 Eq (1) p4、Eq (7)–(10) pp5–6、Table 1 p7、Table 13 p28、Table 32 p37、Fig 4 p37、Fig 7 p43 为主入口。

## 费曼备课蓝图

讲者先做的人动作：在白板画两个分开的框，左框写“目标是否良定义、稳定极小值选什么方向”，右框写“梯度能不能到编码器 H 的共享方向”。先让听众用一句话回答“坍缩是什么”，再进入公式；每篇先给可算小例子，再给证据锚点，最后给反事实/边界。

PEIRA 因果链：无负样本 → 需要一个明确目标 → 用岭回归最优预测器 P* 定义负迹损失 + 特征尺度惩罚 → 总体极小值恢复顶部典型子空间 → 谱规则 r_max = #{√c_i > λ} → 有限步优化用停止梯度矩估计的辅助损失近似。可算 toy：取 c = (0.90, 0.75, 0.60, 0.45, 0.30, 0.15)，√c = (0.949, 0.866, 0.775, 0.671, 0.548, 0.387)；λ = 0.65 时 r_max = 4，λ = 0.80 时 r_max = 2，λ = 0.95 时 r_max = 0。边界/反事实：λ ≥ √c_1 时平凡解唯一稳定；真实 CIFAR 的 λ ∈ [0.025, 0.5] 处于平滑收缩区；图 G.7 的自蒸馏对照使用不同优化器；理论是总体层面，不保证有限步收敛。

SADL 因果链：BN 投影器去均值 → 共享分量 1cᵀ 落入 J_P(H) 零空间 → D(Z) 对 H 的共享方向梯度为零 → 需要从 H 读供给、从停止梯度 Z 读需求 → k < q 时用单边 S 校正 H，k ≥ q 时关闭。可算 toy：H 的行 (3, 0)、(3, 1)、(3, 2)、(3, 3) 加共享向量 (1, −1) 后成 (4, −1)、(4, 0)、(4, 1)、(4, 2)，BN 去均值使两批中心化结果相同；数值上 k_exc 0.494 → 0.713，k_tr 0.180 → 0.746；示意 q = 0.70、ε = 0.05、k = 0.494 时 S ≈ 0.103，k = 0.975 时 S = 0。边界/反事实：若投影器不是 BatchNorm，零空间论证不直接适用；默认 λ_S = 0.01 接近纯激励版，传输分支要靠受控缺口与更高 λ_S 证明；50%→0% 是配对秩下降事件；挽救是检查点依赖且非单调（表 16 p29）；CIFAR-10 增益在种子噪声内。

常见误解与修正：误解一，“PEIRA 的 k 是恢复秩”——修正：k 只是上限，恢复秩由 λ 与 √c_i 比较决定；误解二，“SADL 是再加一个更强正则”——修正：它改的是梯度路径，只对 H 且只在 k < q 时推；误解三，“两篇都在讲 JEPA，所以可以拼表”——修正：两篇模型族、基准与损失不同，包内不合并数字。

检查题（teach-back）：1）PEIRA 在给定六个 c 与 λ = 0.65 时的 r_max 是多少，为什么？2）为什么图 G.5 的合成阶梯不能证明 CIFAR 训练会跳秩？3）SADL 为什么对 Z 加更强的 D(Z) 也可能无效？4）λ_S = 0.01 与 0.3 时 SADL 的行为差别是什么？5）各举一篇论文一个数字并解释为什么不能合并。答错时回到对应白板框与玩具重讲，而不是直接背结论。

## 分层 Deck 计划

核心收获：PEIRA 用明确谱目标回答“优化会选哪些典型方向”，SADL 用单边供给门回答“端点正则为何修不了编码器共享方向”；两篇独立，机制可比、数字不可合并，边界必须随结论一起讲。

主线（15分钟，12 页，slide 1–slide 12）：slide 1 标题与范围（两篇独立、不拼榜）；slide 2 两篇对照地图（`fig1-overview-en`）；slide 3 PEIRA 方法：最优岭预测器、负迹目标与 SC-PEIRA（Fig G.1 p47）；slide 4 PEIRA 机制玩具：谱软阈值（`fig3-peira-cca-toy-en`）；slide 5 PEIRA 证据：探针与 λ 敏感性（Fig 2 p9）；slide 6 PEIRA 证据边界：初始化尺度与优化（Figs G.6–G.7）；slide 7 SADL 问题与机制：BN 零空间与门控（Fig 2 p4）；slide 8 SADL 机制玩具：零空间泄漏与单边供给校正（`fig4-sadl-supply-demand-en`）；slide 9 SADL 证据：两类受控缺口（Fig 4 p37）；slide 10 SADL 证据：坍缩审计与精度（原生表 + Fig 5 p40）；slide 11 证据地图：主张、锚点、边界（`fig2-evidence-en`）；slide 12 带走：按失效模式选择、未解关系与 Q&A。时间分配：开场 1 分钟；PEIRA 机制 3 分钟；PEIRA 证据与边界 2 分钟；SADL 机制 4 分钟；SADL 证据与边界 3 分钟；综合与回讲 2 分钟。

追问备份（2 页，slide 13–slide 14）：slide 13 PEIRA 严格秩阶梯与合成实验（Fig G.5 p55）；slide 14 SADL 图像任务轨迹与检查点挽救边界（Fig 7 p43、Table 16 p29）。

课后附录（1 页，slide 15）：源清单、代码仓库、页码范围与复现锚点（SADL Fig 1 p2；PEIRA Fig 1 p8），并声明未做整页视觉预览。

## 五角色评审与已落实修改

- 学弟（基础较差）：问题：初稿直接上 Σ、N、CCA、BN 零空间与 λ_S，听众不知道“坍缩”在修什么，也不清楚 50%→0% 在数什么。修改：MD 加 60 秒地图与两个可算玩具；slide 1 并列两篇独立问题与范围；slide 7 先画共享向量与零空间；slide 10 明确 5/10 与 0/10 是配对秩下降事件。
- 导师：问题：把两篇并列容易被误读成同一方法的不同消融，且容易把“PEIRA 超过 VICReg”或“SADL 完全解决坍缩”讲过头。修改：REVIEW 与两份 MD 都明确两篇独立、基准不同、数字不合并；逐条给出 C1–C8 边界；slide 2 与 slide 12 写明未解关系与不能外推处；PEIRA 外部引用与每方法投影器/优化器差异写进 MD 的 C2/C3 边界与 slide 5 页面边界。
- UI 设计师：问题：首版 SVG 有文字溢出与图例/标题相撞（fig1 边界框溢出、fig2 表头被色条遮住、fig4 注释越界），源图裁切曾带入图注或切掉箭头/坐标标签。修改：重排 SVG 换行与边距，使 8 张渲染全部无溢出；重裁 G.1、G.5、fig2 以去除图注/保留完整箭头和坐标；PPT 首轮两页标题与副标题盒重叠及小字 advisory，已替换页面并复跑 check_deck，最终 issueCount 0、auditSummary 为 no_issues_reported。
- 原作者：问题：初稿曾把 PEIRA 阈值写成 √c_i ≥ λ 且把目标值符号写反，也把 SADL 默认 λ_S = 0.01 说成两分支都活跃。修改：逐页核对 Eq (13)–(14) p6，改为严格 √c_i > λ 与 −½Σ(√c_i−λ)²；SADL 明确默认 k_tr 很少限制、SADL 接近纯激励版，传输分支只由 Table 32 受控缺口与更高 λ_S 的证据支持；所有数字按 PDF 页面复核并标注锚点。
- 备课老师：问题：15 分钟内容容易在 PEIRA 证明上超时，且缺少可检查的理解闭环。修改：主线锁定 12 页与 6 段时间预算；每页备注写入 Board order、Check question、Teach-back；MD 设 5 道回讲题与误解修正；备份页放严格秩阶梯与轨迹挽救，避免主线堆细节。

## 校验与复现记录

最终校验命令：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/PEIRA-SADL"`。运行结果：0 failure(s)，1 warning(s)，唯一警告为预期的 `WARN [VISUAL]`。校验输出摘要（最终实跑）：`REVIEW.md: 论证图 has 8 traceable claim(s)`；`REVIEW.md: paper route = 新机制/新模块`；`PPTX present: PEIRA-SADL-sharing.pptx`；`PEIRA-SADL-sharing.pptx: 15 embedded media file(s)`；`PEIRA-SADL-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes`；11 个 source figure 宽度与字节检查通过；4 个双语 SVG 集检查通过；`bilingual decimal multisets match`；两份 MD 的 links、tables、explicit derived arithmetic 检查通过。

Deck 回执（最终）：原 PPTX 的 slide/notesSlide 部件编号跳过 3、5（末尾为 16–17），导致按序号配对的校验只识别到 13 条教学备注；交付前已按演示顺序将部件规范重编号为连续 1–15（内容、关系与媒体不变），再用 Office MCP `apply_ops setNotes` 更新第 3、5 页备注并复检。`check_deck`（requirements：15 页、15 页均含 notes、第 10 页原生 table）于 revision 27 返回 `delivery.status: complete`、`issueCount: 0`、`auditSummary.status: no_issues_reported`、`checkedPageCount: 15`；`save_document`（同上 requirements）返回 `saved: true`、`revision: 28`、`validation: saved-file-reopened; visual-review-not-performed`、`delivery.status: complete`、`issueCount: 0`。保存后重新解包核对：`slides=15`、`notes=15`、`media=15`，且 15/15 条备注均 ≥40 字符并同时含 `Board order`、`Check question`、`Teach-back`。15 张媒体为 4 张 EN SVG 渲染 PNG（`fig1-overview-en`、`fig2-evidence-en`、`fig3-peira-cca-toy-en`、`fig4-sadl-supply-demand-en`）加 11 张两篇论文源图，覆盖两个论文。

视觉预览披露：full-slide visual preview not performed。没有安全的整页 PPTX 渲染器可用于逐页目检，因此未做整页视觉预览；只做了每张 SVG 的隔离 headless Edge 渲染目检与 Office MCP 的确定性布局/文本审计（check_deck），这不能替代 PowerPoint 兼容性与整页遮挡检查，需人工在 PowerPoint 中打开确认后再正式分享。

复现步骤：1）用 `pdftotext -layout` 抽取两篇全文并按页拆分为 `.tmp-peira/*-pages/pNN.txt`（已在交付前清理）；2）对关键页用 `tools/render-pdf-page.ps1` 200 DPI 渲染，并用 `tools/crop-png.ps1` 裁出 11 张源图；3）运行 Node 生成器输出 4 组双语 SVG，用 `msedge --headless=new --user-data-dir=.tmp-peira/edge-profile --screenshot=...` 渲染检查；4）用 Office MCP `begin_deck`、`set_plan`、`put_page`、`apply_ops`、`check_deck`、`save_document` 原生生成 PPTX；5）运行 validator，确认仅余预期 `WARN [VISUAL]`；6）清理 `.tmp-peira/` 并只终止使用 scratch profile 的任务自有 Edge 进程。

## Deck 伪文本改原生 OMML 公式（2026-12-18）

- **触发**：本 deck 原先 0 个原生公式、`deck-guard` 报 13 个伪公式 run，数学全部写成 Unicode 伪上下标（`J_P(H)ᵀ∇_Z D(Z)`、`q=√(q_reg q_exc)`、`[log((q+ε)/(k+ε))]²₊`、`r_max=#{√c_i>λ}`、`P* = Σ(N + λI)⁻¹`、`λS=0.01`），12–15pt 卡片上会读成 `F_i^m` 一类的串。按用户要求换成 Microsoft 自己的数学格式（Office Math / OMML），只动被识别出的公式 run，其余文字一律不改。全程 OOXML 直改，未调用任何 office MCP 读写工具，也未启动 PowerPoint/WPS。
- **文件号与放映页码不一致（必须记住）**：`presentation.xml` 顺序为 slide1 slide2 **slide14** slide3 **slide15** slide4 **slide5** slide6 **slide7** slide8 slide9 **slide10 slide11 slide12** slide13，即文件号→页码为 1→1、2→2、14→3、3→4、15→5、4→6、5→7、6→8、7→9、8→10、9→11、10→12、11→13、12→14、13→15。`--scan` 与 `--verify` 打印的都是**文件号**。
- **注入范围与数量**：8 个 slide 部件、15 张卡片、**29 个原生公式**（`deck-guard`：`native equations: 29 (1:1 5:10 7:2 10:3 11:2 12:1 14:7 15:3)`）。逐页＝放映页：
  - **page 1**（`slide1.xml`）1 个：封面 SADL 一句话机制里的门控 `k<q`。
  - **page 3**（`slide14.xml`）7 个：`Σ = E[VUᵀ + UVᵀ]`、`N = E[UUᵀ + VVᵀ]`、`P* = Σ(N + λI)⁻¹`、`−Tr(P*)`、`r_max = #{√c_i > λ}`、`Q=(N+λI)⁻¹`、`V=U`（MD §1.1 原式）。
  - **page 5**（`slide15.xml`）3 个：`k=1024`、`k=256`、`λ∈[0.025,0.5]`（MD C2/C3 的符号=值与 λ 区间）。
  - **page 7**（`slide5.xml`）10 个：`Z=P(H)`、`∂D(Z)/∂H = J_P(H)ᵀ∇_Z D(Z)`、`q=√(q_reg q_exc)`、`k=min(k_exc,k_tr)`、`k<q`、`S=[log((q+ε)/(k+ε))]²₊`、`k≥q`、`S=0`、`λ_S=0.01`、`λ_S=0.3`（MD §2.1 全链）。
  - **page 9**（`slide7.xml`）2 个：`λ_S=.01`、`λ_S=.3`。
  - **page 12**（`slide10.xml`）3 个：`r_max = #{√c_i > λ}`、`k<q`、`λ_S=.01`。
  - **page 13**（`slide11.xml`）2 个：`r_max=#{√c_i>λ}`、`λ∈[.025,.5]`。
  - **page 14**（`slide12.xml`）1 个：`λ_S=.01`。
  同一条 `r_max` 规则、同一个 `(N+λI)⁻¹`、同一个门控 `k<q` 在多处复用同一棵 AST，避免同页两种体例。映射文件 `math-map.mjs` 与 REVIEW.md 同级，可整轮重放。
- **刻意保留为文本的候选（判定顺序：引用/单位/排版符号 → 可求值表达式）**：
  1. 文献引用与锚点：`Eq (1) p4 · Fig 2 p4 · Eq (7)–(10) pp5–6`、`Table 1 p8`、`Props 4.3–4.4`、`Table 43 p45`、arXiv 号。
  2. 卡片标题与装饰分隔点：`1 · Signal and noise`、`2 · Population objective`、`3 · Optimization (SC-PEIRA)`、`Deficit A · excitation`、`Deficit B · transmission`、`PEIRA · explicit objective route`、`λ sensitivity on ImageNet-1K`、`Default vs higher λS`、`Why D(Z) cannot fix H`（`·` 是排版点不是乘号，标题里的 `λS`/`D(Z)` 是裸符号名）。
  3. 实验读数行（箭头是散文，不是关系算子）：page 9 的 `k_exc .494 → .713 … k_tr reaches .975 (20 seeds).` 与 `k_tr .180 → .746 … Held-out R² −.018 → .535 (10 seeds).`；page 10 的 `31.9±5.7 D-only → 65.0±3.5 with SADL`、`5/10 rank-drop events → 0/10`；page 12 的 `50%→0%`；page 5 的 `k 1024→256 costs 2.72 pp IN1K`。
  4. 散文里裸出现的符号名：page 7 的 `1cᵀ`、`J_P(H)`、`D(Z)`（BN 零空间那句与图注）、`sg(Z)`、`demand q`、`supply k`、`encoder H`；作主语的 `k_tr`/`k_exc`；page 12 的 `higher λS`；page 3 的 `Hold P* and …` 裸 `P*` 与 `EMA moments Σ, N`；`top-r canonical subspace`。
  5. **MD 里没有的式子一律不转**（否则等于把 deck 的错误写死）：page 6 的 `σ0∈{.01,.1,1,10}` 与 `every σ0 from 1e-2 to 1e-6`（MD 只说"初始化尺度"，没给 σ₀ 取值集合）；page 13 的 `hysteresis (β1/β2)`（两份 MD 全无 β₁/β₂）；page 5 的 `λ=.7`（MD 给 CIFAR 91.36 那行时没有 λ 值）；page 13 的 `c=(.90,.75,.60,.45,.30,.15)` 与聚簇谱元组（MD 以散文列出，RECON 先例：图注里的数值向量保持文本）。这四条属于**内容疑点**，已按"报告而非静默修改"处理，请作者对照 PDF 决定是否更正文字。
  6. 维度/模板与标识串：page 13 的 `linear encoders R^32 → R^12`、`SC-PEIRA`、`Flash+SIGReg`、page 15 的 GitHub/arXiv 串。
  7. 纯数值与单位：大数字卡 `69.17 / 91.68 / 1.36 pp`、`±0.4`、`14–63%`、`2%`、`0.8%`。
- **未做（表格单元格内）**：`slide8.xml`（放映第 10 页）含本 deck 唯一的 `<a:tbl>`（结果表：`31.9±5.7`、`65.0±3.5`、`5/10 events`、`3 seeds, ep1` 等）。注入器只包 `<p:sp>`，把 `<p:graphicFrame>` 包进 `AlternateContent` 未实测，静默丢整表的风险大于收益，故**未手改 XML 强行注入**。该表单元格内只有纯数字与 `±`，不含伪上下标，因此本轮没有公式是被这条硬边界挡掉的——记录边界本身。
- **校验与复现命令（全部实跑，结果尾部照抄）**：
  1. `node .qoder/skills/paper-sharing-prep/scripts/deck-guard.mjs --deck "…/PEIRA-SADL-sharing.pptx"`（改前）→ `native equations: 0; mc:AlternateContent groups 0` / `pseudo-formula runs: 13` / `baseline: slides=15 media=15 eqs=0 notes=15` / `CLEAR`。
  2. `math-inject.mjs --deck … --scan` → `candidate runs: 13`，`per slide: p5=3 p7=3 p10=1 p11=1 p14=5`（文件号）。
  3. 干跑 `math-inject.mjs --deck … --map "…/math-map.mjs"` → 15 行 `OK slideN eqs=k "…"`，**无一行 `!!`**，尾部 `xml well-formed: all 73 parts`、`equations per slide: slide1=1 slide10=3 slide11=2 slide12=1 slide14=7 slide15=3 slide5=10 slide7=2`、`(dry run: no --out given, nothing written)`。
  4. 副本试写 `… --out "$TEMP/peira-test.pptx"` → `wrote C:/Users/chenma16/AppData/Local/Temp/peira-test.pptx (862924 bytes, read-back verified, 29 equations)`；`--verify` 该副本 → `no prose drift between Choice and Fallback`。
  5. 原位安装 `… --install --backup "…/PEIRA-SADL-sharing_bak_1.pptx"`（该路径此前不存在，故用 `_1`）→ `installed over …PEIRA-SADL-sharing.pptx; backup at …_bak_1.pptx; equations now on disk: 29`。
  6. 装后 `--verify` → `no prose drift between Choice and Fallback`（Choice 与 Fallback 按文档顺序展平、ASCII 折叠后逐字符相等，无吞字/重字）。
  7. `pptx-zip.mjs verify "…/PEIRA-SADL-sharing.pptx"` → `verified 103 entries, 15 slides, 15 media`（条目数与改前一致，条目顺序沿用原包）。
  8. `deck-guard.mjs --deck …`（装后）→ `native equations: 29 (1:1 5:10 7:2 10:3 11:2 12:1 14:7 15:3); mc:AlternateContent groups 15, fallback-blank 0` / `pseudo-formula runs: 4` / `baseline: slides=15 media=15 eqs=29 notes=15` / **HARD BLOCK**：29 个公式只存在于 `mc:Choice`，任何 office MCP 写入 + `save_document` 都会全部删除，后续只能走 OOXML 层。
  9. 结构自检（本轮补充）：15 组 `AlternateContent` 的 `p:cNvPr id/name` 与 `a16:creationId` GUID 在 Choice/Fallback 两支**完全一致**（15/15），PowerPoint 视为同一形状；176 个 `m:r` **全部带 `<a:solidFill>`**，继承宿主卡片色，不会退回主题色。
  10. `math-proof.mjs --deck … --out ".tmp-eqproof/peira" --per-sheet 6` → `29 native equation(s) across 8 slide(s) -> 5 sheet(s)`、`empty-flatten equations: none`、构造普查 `sSub=13 sSup=7 d=11 func=3 f=2 begChr=3 endChr=3 sty=29`。
  11. `validate-sharing.mjs --topic "…/PEIRA-SADL"` → `OK: EQ: … has 29 native equation(s) on slide(s) 1=1 10=3 11=2 12=1 14=7 15=3 5=10 7=2`；`WARN [EQ]` 残留 4 个伪文本 run（`slide(s) 7=4`，即上表第 2、3、4 类刻意保留者）与 29 个公式属 `mc:Choice` 独有；`WARN [DENSITY]` `longest single run 281 chars on slide10 … 2 more slide(s) at 1000-1400`——已用 `_bak_1` 对照，改前同样是 281 字符 / slide10=1201、slide13=1051，注入后 slide10 降到 1173，**该警告是既有内容，非本轮引入**；`OK BASELINE`；`Summary: 0 failure(s), 4 warning(s)`（写本节前的 6 条中，"REVIEW 未提及公式"与"缺 baseline 行"两条由本节消掉）。
- **视觉证据（已逐张打开 `.tmp-eqproof/peira/math-proof-1..5.png` 目检）**：29 条全部渲染成功，逐条核对结论——`∂D(Z)/∂H` 的分子分母、`J_P(H)` 下标 P 与 `ᵀ`、`∇_Z` 下标 Z 均在位；`S=[log((q+ε)/(k+ε))]²₊` 的方括号、`log` 正体、`²` 与 `₊` 的上下标嵌套（`m:sSub(m:sSup(…))`）正确，`₊` 未被吞；`√(q_reg q_exc)` 与 `√c_i` 的 `q_reg/q_exc/c_i` 下标正确；`r_max=#{√c_i>λ}` 的 `#`、花括号、`>` 齐全；`P* = Σ(N + λI)⁻¹` 的星号上标与 `−1` 上标齐全；`−Tr(P*)`、`min(...)`、`λ_S`、`k<q`、`k≥q`、`λ∈[0.025,0.5]`、`k=1024/256` 无缺字。`± ∈ ≤ ≥ √ ∂ ∇ ᵀ ² ⁻¹ ₊ ⊙` 一类字形没有丢。
- **未做的检查（重要）**：**未做整页 PPTX 版式渲染**（full-slide layout not rendered / not verified）——本机没有 headless PPTX 渲染器，proof sheet 是在浏览器里用 MathML 重排的，只能证明公式**内容与结构**，不能证明"公式在 15pt 卡片里没有把行盒顶出去"。另需注意 proof 渲染器不认 `m:type="lin"`，PNG 里两个分式显示为堆叠式，而盘上 OMML 写的是 `type="lin"`（普查 `type=2`），所以行高问题只能在 PowerPoint 里眼检。请在 PowerPoint 打开放映第 **1、3、5、7、9、12、13、14** 页（文件 `slide1/14/15/5/7/10/11/12.xml`）确认：卡片没有被顶溢出或换行错位、`ᵀ`（U+1D40）与 `₊`（U+208A）这两个"原字符进公式"的字形高度可接受、`√` 没有横线（见下条工具限制）、公式字色与同卡片正文一致。
- **本轮遇到的工具链限制（未修改 `.qoder/skills/**` 任何文件，全部在 map 里绕行）**：① `omml.mjs` 没有 `m:rad` 构造，`√` 只能作为 `M.raw("√")` 加括号落点，因此 `√(q_reg q_exc)`、`√c_i` 在 PowerPoint 里是"根号字符 + 真下标"，没有覆盖被开方式的横线；② `asciiFold` 的 SUP/SUBS 表不含 U+1D40（`ᵀ`）与 U+208A（`₊`），写成 `T`/`+` 会被漂移审计判为吞字并拒绝安装，只能原字符放进 `m:sSup`/`m:sSub` 槽位（位置仍是结构化的）；③ `flatAll` 只读 `m:t` 与 `m:chr`，读不到 `m:begChr/m:endChr`，而 `asciiFold` **保留** `[` `]`，所以方括号一律写成字面 run（沿用 RECON 约定），花括号则因为两侧都被剥掉可以安全走 `m:d`；④ `--scan` 的 220 字符闸门与"单条 medium 信号需 ≤60 字符"规则漏掉了 10 处真候选（page 7 的 257 字符 `λS=0.01` 段、page 1 的 `k<q`、page 12 的 `k<q`/`λS`、page 13 的 `λ∈`、page 14 的 `λS`、page 5 的 `k=1024`/`k=256`/`λ∈`、page 9 的 `λS`），本轮是逐段导出全部 `<a:t>` 后按 MD 公式清单补齐的——**不能只信 `--scan`**；⑤ 本 deck 没有组合附加符（U+0300–030F 计数为 0），所以 `M.acc` 本轮无用武之地。
- **产物与回滚**：交付文件 `PEIRA-SADL-sharing.pptx` 862,924 B（改前 934,416 B，仅 8 个 slide 部件内容变化，条目数 103 不变；体积差来自重打包压缩级别，`pptx-zip.mjs verify` 已逐条目回读比对）；改前原件保存为 `PEIRA-SADL-sharing_bak_1.pptx`。回滚＝把备份改名为 `PEIRA-SADL-sharing.pptx`；重做＝`node scripts/math-inject.mjs --deck PEIRA-SADL-sharing.pptx --map math-map.mjs --install --backup PEIRA-SADL-sharing_bak_2.pptx`（同一份 map 幂等：已注入的段落会被 `!! already injected` 跳过）。

<!-- baseline: slides=15 media=15 eqs=29 notes=15 -->

## 配图素材里的公式也要排版——svg-math 注入轮（2026-12-18）

- **触发**：上一轮只处理了 slide 文本的 OMML；8 张双语 teaching SVG 里仍是 Unicode 伪数学（`√c_i`、`r_max`、`]^2_+`、`1vᵀ`、`λS`）。本轮用 `scripts/svg-math.mjs` 把 MD 里已有的式子逐行换成 MathJax 排版，只动"怎么画"，不动版式、颜色、数字与措辞；公式写法以两份 MD 的记号与 deck `math-map.mjs` 的 OMML 约定为准（`r_{\max}`、`k_{\mathrm{exc/tr}}`、`q_{\mathrm{reg}}`、`\lambda_S`、`P^{*}`、`^{\mathsf T}`、`]^{2}_{+}`），未新增任何 MD 之外的公式。
- **落地范围（注入行数 en/zh，映射文件 `svg-math-map.mjs`，每图 zh、en 各一次单遍注入，前缀 F1Z/F1E…F4Z/F4E）**：`fig1-overview` 5/5 行（MathJax 块 7/7）；`fig2-evidence` 1/1 行（2/2）；`fig3-peira-cca-toy` 18/18 行（26/25）；`fig4-sadl-supply-demand` 11/11 行（12/12）。8 个 run 全部 `flat math text left: 0 | MathJax blocks > 0 | dangling refs: 0`，无一行 `no job matched`；注入前 SVG 原件备份于 `.tmp-eqproof/peira/svg-orig/`。fig1/fig4 中 `P* = Σ(N+λI)^−1`、`S=[…]²₊`、`1vᵀ`、`∂D(Z)/∂H` 四行不触发计数正则，但属参考文档禁止的伪上标写法且 MD/OMML 有对应式，一并排版。
- **刻意留成文本（含原因）**：fig3 纵轴刻度 `c1…c6` 与 `0.0–1.0`（数据刻度）、阶梯表数据格 `0.40/5/1–5`、`c6 关闭`（纯读数）；fig4 左列矩阵 `H = [[3, 0], …]`、`H mean=[3, 1.5]`、小算例行 `q=.70, k=.494 ⇒ ratio=1.379` 等（数值演算行，无伪上下标）与裸符号主语 `D(Z)`、`sg(Z)`；fig1/fig2 的引用与标识行（`arXiv …· NeurIPS 2026 · 57 pp.`、`Table 1 (p8): 69.17 …`、`BYOL/SimSiam/SimCLR`、`50%→0%`、`5/10→0/10`）、`k=1024`（PEIRA 编码器维度，与 SADL 供给 `k` 跨文歧义，只作数值保留）、图例散文 `PEIRA = 明确目标 / 谱选择；…`（仅含 `=` 的句子）。检查过 survey 与 flat 两个口径，上述行均不再命中。
- **换图与证明（deck 只走 OOXML，未触碰任何 office MCP）**：`svg-math.mjs --match` 在本包崩溃——媒体部件被作者存档重命名为 `mergedN.png`，脚本按 `image(\d+)` 排序取号取不到（未改 `.qoder/skills/**`，改为手工等价匹配）。改前用原始 SVG 以 scale 1 重渲与包内 PNG **逐字节比对**：`merged1.png`=fig1-en、`merged3.png`=fig3-en、`merged8.png`=fig4-en、`merged11.png`=fig2-en，SHA1 全等（如 `79aa080e256b…`、`e81dec420c0d…`、`80b5eee569b3…`、`3e0b14a860c6…`），即包内图就是这批 SVG 的 1280×720 渲染；另 11 个 `mergedN` 为论文源图，尺寸即 assets 源 PNG，未动。zh 图不在 deck 内，仅同步排版供双语一致。备份 `PEIRA-SADL-sharing_bak_2.pptx`（862,924 B，与改前逐字节同）后，用 `pptx-zip.mjs replace` 以**注入后终稿 SVG 的 scale 1 渲染**（与包内媒体同尺寸同 CSS 宽）替换上述 4 个部件。
- **爆炸半径**：`pptx-diff.mjs --before …_bak_2 --after …` → `entries: 103 vs 103 | compared 103 | order identical: true`、`byte-identical parts: 99/103`、`changed parts (4)` 恰为 4 个媒体部件；slide/notes/table/文本零改动。`validate-sharing.mjs`（换图前跑一次记录基线，换图后复跑）：`OK: EQ: … 29 native equation(s)`、`OK: BASELINE … slides=15 media=15 eqs=29 notes=15`、`Summary: 0 failure(s), 4 warning(s)`——前后同一组警告（slide7 残留 4 个伪文本 run、`mc:Choice` 独占、slide10 长度、full-slide preview），非本轮引入。
- **视觉证据（已逐张打开 `.tmp-eqproof/peira/fig{1..4}-…-{zh,en}.png`，2560×1440 全图目检）**：`√c` 根号覆盖被开方式、`r_max`/`k_exc`/`q_reg` 下标、`]²₊` 上下标叠置、`1vᵀ`、`∂D(Z)/∂H` 分式行内高度、`#{i:√c_i>λ}` 的 `#` 与花括号均在位；行内公式与 Segoe/雅黑基线对齐，NBSP 间隙保留原空格节奏；`λ=0.65 → r_max=4` 两条右锚定标签与 `√c=0.949` 六个中锚定标签未漂；颜色/字号继承宿主（表头白色加描边、teal/rose 显示式、金色 11px 标签）；zh 图 CJK 无豆腐块，en 图无 CJK 残留；无溢出面板或压线。
- **回滚**：`cp PEIRA-SADL-sharing_bak_2.pptx PEIRA-SADL-sharing.pptx` 即回到本轮前状态；SVG 侧回滚＝`.tmp-eqproof/peira/svg-orig/` 原件覆回 `assets/`。重做＝按上文两条命令顺序（注入→scale 1 渲染→`pptx-zip.mjs replace`）。
- **仍未做**：整页 PPTX 版式渲染依旧缺（同上一轮披露）；deck 文本层 slide7 的 4 个伪文本 run 属上一轮刻意保留，本轮不涉及。
- **工具后续（同日，主会话）**：上文"未改 `.qoder/skills/**`"已过期——为补 `--survey` 的盲区扩展了 `scripts/svg-math.mjs`：`<tspan x dy>` 折行长句摊平成并列 `<text>` 行、`transform="rotate(...)"` 以 `<g transform>` 原样保留、`--survey` 新增 `BRACED` 信号（`z^{r-1}` 这类不含 `=≤∑` 的纯上下标记号此前漏检）并改为**已注入文件也照实报剩余行**、收尾新增第四项计数 `glued pieces`。`fig3-peira-cca-toy-en` 的 `0.949,r_max` 粘字正是这条规则查出来的：从 `.tmp-eqproof/peira/svg-orig/` 整张重注入（18 lines / 25 blocks / dangling 0 / glued 0），`merged3.png` 重换 84,907→84,694 B，`pptx-diff --before PEIRA-SADL-sharing_bak_2.pptx --after PEIRA-SADL-sharing.pptx` → `changed parts (4)`，`validate-sharing` → `OK: EQ 29 native equation(s)`、`Summary: 0 failure(s), 4 warning(s)`。

<!-- baseline: slides=15 media=15 eqs=29 notes=15 -->
