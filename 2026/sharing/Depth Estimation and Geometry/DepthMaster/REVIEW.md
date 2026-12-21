# DepthMaster 论文分享备课审阅（REVIEW）

- 审阅对象：`DepthMaster: Unified Monocular Depth Estimation for Perspective and Panoramic Images`（arXiv:2606.12368v2，11 Jun 2026，PolyU Visual Computing Lab）
- 原文 PDF：`papers/arxiv-2606.12368.pdf`（共 25 页，含 Appendix A–E；本次逐页读取）
- 阅读范围：正文 p.1–9，References p.9–14（仅目录性核对），Appendix A–E p.15–25（含全部图表与公式）。PDF 为唯一事实来源；博客 `2026/articles/n-8aS-qEXXCaJtrgwJ-MQA.md` 只作为线索，未作为任何数字依据。
- 交付物：`DepthMaster-zh.md`、`DepthMaster-en.md`、`REVIEW.md`、`assets/`（8 张 source figure + 4 组双语 SVG）、`DepthMaster-sharing.pptx`（15 页）。

## 原文全量清点

| 来源（Fig/Table/Eq/页） | 原文内容（一句话） | 关键数字/符号 | 在 MD 哪里讲 | 配图/SVG 或 source figure | 在 PPT 哪页 | 覆盖方式（完整/精简/明确省略+理由） |
| --- | --- | --- | --- | --- | --- | --- |
| Abstract + Sec 1，p.1–2 | 提出统一透视与全景的单目度量深度框架 DepthMaster，称在 13 个未见数据集上零样本 SOTA。 | 13 unseen datasets；15 training datasets（14 perspective + 1 panoramic） | 30 秒电梯陈述；故事主线 | src-fig1-teaser.png | slide 1、slide 2 | 完整：给出主指标与限制口径。 |
| Sec 1 + Fig. 1，p.2 | 指出两大障碍：透视/全景投影几何不一致导致架构锁定；全景度量标注稀缺导致数据失衡；Fig. 1 用 3D 点云对比专家模型与本文。 | 2 challenges；UniDepth / DAP 专家对照 | 问题现场；洞见 | src-fig1-teaser.png | slide 2、slide 3 | 完整：两卡点逐条对应后文消融。 |
| Sec 2 Related Work，p.3 | 回顾透视 MDE、全景 MDE（BiFuse、CubeConv/FoVA-Depth、OmniFusion、UniK3D、DAC）与统一 MDE。 | BiFuse 双分支；18 tangent patches；DAC 需 GT 内参 | 概念铺垫：为什么现有做法是 ad-hoc | 无（文字脉络） | slide 2 提到 | 精简：只保留与两个卡点直接相关的 4 类做法，其余引用不逐一展开。 |
| Fig. 2，p.4 | 对比四种投影策略：ERP、18 个重叠切平面 patch、标准 90° cubemap、本文 95° cubemap（每侧 2.5° 重叠）。 | 18 patches；90°；95°；2.5° | 模块 1：规范化 | src-fig2-projections.png；fig3-canonicalization | slide 4、slide 5 | 完整：图与 5° 重叠的几何推导均给出。 |
| Sec 3.1，p.3–4 | 将全景按切平面展开为 6 个 95° 透视 patch，共享虚拟内参 K；透视 N=1，全景 N=6；推理时 95° cubemap 加权平均回 2D ERP；无需 GT 相机元数据。 | f=(w/2)/tan(95°/2)；N=1 或 N=6；2.5° overlap | 模块 1：规范化（含 toy） | fig3-canonicalization；src-fig2-projections.png | slide 5 | 完整：公式与 toy（w=518 → f≈237.3 px）在 MD/SVG 双语镜像。 |
| Fig. 3，p.4 | 管线总图：输入→透视 patch→token（含 camera token）→前 8 层 Self-Attention→后 16 层交替注意力（Frame/Global）→CLS 汇聚→Scale Head；patch token→Point/Normal Head；底部 CCL。 | 8 self；16 alternating；DPT heads；CLS pooled scale | 核心洞见总览；模块 2 | fig1-overview；src-fig3-pipeline.png | slide 3、slide 4 | 完整：SVG 重绘保留所有分支与损失名。 |
| Sec 3.2 Transformer Backbone，p.4 | 基于 DINOv2 ViT-L/14（24 个 Transformer block）；前 8 层标准自注意力，后 16 层交替注意力，仅靠张量 reshape 实现；N=1 时 global attention 退化为标准自注意力。 | ViT-L/14；24 blocks；8 + 16；N=1 退化 | 模块 1：骨干与交替注意力 | fig3-canonicalization | slide 5 | 完整：reshape 的 [6,1369,C] 与 [1369,6,C] 在 toy 中显式写出。 |
| Sec 3.2 Virtual Camera Conditioning + Eq. 1–2，p.5 | 仅对全景输入加入相机条件：位姿参数 7 维 p=[t;q] 经 MLP 得 e_pose；内参 4 维 r=[fx/W, fy/H, cx/W, cy/H] 经 MLP 得 e_ray；作为特殊 token 前置。 | p∈R^7；r∈R^4；SiLU 两层 MLP；Eq. 1–2 | 模块 1：虚拟相机条件（含 toy r=[0.458, 0.458, 0.5, 0.5]） | fig1-overview；fig3-canonicalization | slide 5、slide 6 | 完整：透视不加 camera token 这一差异明确写出。 |
| Sec 3.2 Dense Prediction Heads，p.5 | 两个共享 DPT 结构的预测头，取骨干 {11,15,19,23} 层多尺度特征；点图头输出 4 通道（前 3 通道 3D 点图 + 第 4 通道有效性掩码），法线头输出 l2 归一化 3 通道法线。 | layers {11,15,19,23}；4-channel P；mask∈[0,1]；N∈R^{H×W×3} | 模块 2：预测头与损失 | fig1-overview；src-fig3-pipeline.png | slide 4、slide 5 | 完整：点图的两套坐标系（全景世界坐标 / 透视仿射相机空间）写明。 |
| Sec 3.2 Eq. 3，p.5 | 仿射不变点云损失：按锚点划分区域并在 3 个尺度上用 ROE 求解尺度/平移后取加权 L1。 | L_S(α)；α∈{1/4,1/16,1/64}；L_S1、L_S2、L_S3；1/z_i 权重；ROE [17] | 模块 2：损失与共享尺度 | fig4-ccl 的损失条 | slide 4、slide 7 | 完整：三尺度与 ROE 明确。 |
| Sec 3.2 Eq. 4，p.5 | 掩码损失拟合非天空区域 1−M_inf；合成数据用 GT，室外场景用 SegFormer [48]。 | L_M=‖M̂−(1−M_inf)‖²₂；M_inf 来源 | 模块 2：损失 | fig1-overview | slide 4 | 完整：掩码物理含义（非天空）写明。 |
| Sec 3.2 Eq. 5，p.5 | 法线损失在有效区域 M 上累加预测法线与 GT 法线夹角。 | L_N=Σ angle(n̂_i, n_i) | 模块 2：损失 | fig1-overview | slide 4 | 完整：与点图头联动解释。 |
| Sec 3.2 Eq. 6，p.5 | 尺度损失：预测 log(ŝ) 逼近 stopgrad(log(s*))；s* 由预测的尺度不变深度与 GT 在线计算；尺度头对所有 patch 的 CLS token 做平均得到单一全局共享尺度，避免 patch 边界尺度漂移。 | log(ŝ)−stopgrad(log s*)；CLS pooled；shared global scale | 模块 2：共享尺度（toy ŝ=1.80 vs s*=2.00 → 0.011） | fig1-overview；fig4-ccl | slide 4、slide 7 | 完整：toy 数值与“单一全局尺度”的动机均写出。 |
| Sec 3.3 Eq. 7–8，p.6 | CCL：把每个 patch 当虚拟透视相机，共享 K、各带旋转 R_i；仅考虑无穷远方向，H_ij=K R_j^{-1} R_i K^{-1} 将 patch i 像素映到 patch j；因目标点常非整数，在特征层用双线性插值采样并做 L2 一致性损失。 | H_ij；F_i^m(p_i) 与 F_j^m(p_j)；O 重叠对；Ω_ij 有效对应；layers {11,15,19,23}（隐含 M=4） | 模块 2：CCL（toy 0.08） | fig4-ccl；src-fig6-ccl-seams.png | slide 7、slide 8 | 完整：特征层 warp 的原因（非整数坐标）与 toy 逐项数值写出；CCL 权重/M 定义在原文 Eq. A.1 中缺失，明确标注“未报告”。 |
| Sec 4.1，p.6 | 训练集与测试集设置：15 个训练数据集（14 透视 + 1 全景 Structured3D），13 个未见测试集（10 透视 + 3 全景）。 | 15 = 14+1；13 = 10+3 | 实验：设置 | 无 | slide 10 | 精简：口径与 Appendix C.1 的 17 数据集表述冲突，在局限中单列。 |
| Sec 4.2 Table 1，p.7 | 三个全景数据集（Stanford2D3D、Matterport3D、PanoSUNCG）上 scale-invariant / affine-invariant / metric depth 三类指标对比；scale-invariant 段取自 DA²，† 为 in-domain 仅参考不计排名。 | Ours Avg：scale-inv 4.77/96.19（DA² 6.05/95.63）；affine-inv 4.58/96.33（DA360 6.39/94.53）；metric 7.25/94.86（DAP 11.79/89.40） | 实验：主结果总账（全景） | fig2-evidence 摘要；MD 表格 | slide 10、slide 13（备份） | 完整：Avg 与 Ours 三个数据集逐项均在 MD 附录表；其余基线逐行仅保留 Avg，逐数据集基线值明确省略并指向原文 Table 1。 |
| Fig. 4，p.7 | 透视图像定性对比：Inputs 与 Depth Pro、UniK3D、UniDepth、MoGe、Ours 的深度图 + 3D 点云，两场景。 | 2 scenes；5 baselines | 实验：定性证据 | src-fig4-qual-perspective.png | slide 11 | 完整：作为定性证据展示，边界是“选例不可量化”。 |
| Sec 4.2 Results on Perspective Images + Table 2，p.7–9 | Table 2 在 10 个透视数据集、8 组指标上比较 12 个方法；Ours 平均排名 1.31，6 组指标平均最佳；非统一基线数字取自 MoGe/MoGe V2。 | Ours Avg Rk 1.31；MoGe 2 2.22；UniK3D 2.75；UniDepth V2 3.75；8 组 Ours：8.27/93.9、8.12/92.1、6.18/93.9、5.34/96.0、14.2/82.3、6.76/92.7、5.18/94.9、6.80/93.8 | 实验：主结果总账（透视） | fig2-evidence 摘要；MD 表格 | slide 10、slide 13（备份） | 完整：Ours 全 8 组 + 主要对手 + Avg Rk 全列；其余方法只列 Avg Rk，明细指向原文 Table 2 / Table A1。 |
| Sec 4.2 Impact 段，p.8 | 逐条解释 CCL、虚拟相机位姿、统一表示（Naive）、训练数据（Panoramic-Only）的影响，以及先验迁移与效率。 | 6.31→7.41；6.31→14.36；6.31→9.45；6.31→8.28；35K vs 1.9M；531 ms vs 427 ms | 实验：消融与效率 | fig2-evidence；src-fig6-ccl-seams.png | slide 6、slide 8、slide 9 | 完整：每个数字配反事实与解释；531 ms 的“慢 24%”如实写出。 |
| Table 3，p.9 | 消融：Naive Baseline、w/o CCL、w/o Camera Pose、Panoramic-Only、Full 在透视/全景上的 Rel 与 δ1。 | Naive 7.74/91.0、9.45/89.7；w/o CCL 7.28/91.7、7.41/92.4；w/o pose 7.47/91.4、14.36/85.8；Panoramic-Only 16.34/78.1、8.28/91.5；Full 7.15/91.8、6.31/93.3 | 实验：消融主表（C1–C4） | fig2-evidence；src-fig6-ccl-seams.png | slide 6、slide 8、slide 13（备份） | 完整：5 行 × 4 数全部逐字入 MD 与 SVG；单次训练无方差、无 90°/95° 与注意力消融明确写为边界。 |
| Fig. 5，p.8 | 全景定性对比：Inputs 与 UniK3D、DA360、DAP、Ours 的深度图 + 点云，室内外两场景；Ours 给出天空掩码。 | 2 scenes；4 baselines；黑天空 mask | 实验：定性证据 | src-fig5-qual-panorama.png | slide 11 | 完整：展示并说明天空掩码。 |
| Fig. 6，p.9 | CCL 定性：同一全景的 Input、GT Depth、w/o CCL、w/ CCL；红框标出去掉 CCL 后重叠区的接缝/几何不一致。 | red box；seams | 实验：CCL 证据 | src-fig6-ccl-seams.png；fig4-ccl | slide 7、slide 8 | 完整：同时说明它是定性示意，不是逐像素误差图。 |
| Sec 5 Conclusion + Limitations，p.9 | 总结：规范化 + CCL + 13 数据集零样本评估；局限：对高度抽象 OOD 数据（水墨画）失效；未来用图像编辑/风格迁移扩充训练数据。 | 13 datasets；ink wash paintings | 边界与收束 | src-fig8-artistic-limit.png | slide 12 | 完整：用水墨画例子说明“抽象风格→平面预测”。 |
| Appendix A.1 + Eq. A.1，p.15 | 训练细节：AdamW、cosine decay、lr 5e-5、宽 518 随机裁剪（纵横比 [1.0, 2.0] 均匀）、32×H100、200K iter、batch 256、颜色抖动/高斯模糊/JPEG 压缩、全景采样比固定 20%；总损失权重 1.0/1.0/0.1/0.1。 | lr 5×10^-5；200K；32 H100；batch 256；518；[1.0,2.0]；20%；Eq. A.1 权重 1.0、1.0、0.1、0.1 | 实验：训练配置；局限：CCL 项缺失 | 无 | slide 13、slide 15 | 完整：权重逐项写出；指出 Eq. A.1 未列出 CCL 项与权重。 |
| Appendix A.2 Eqs. A.2–A.7，p.15–16 | 相对对齐协议：scale-invariant point、affine-invariant point、scale-invariant depth、affine-invariant depth、affine-invariant disparity（在视差空间最小二乘、阈值 1/max）。 | Eqs. A.2–A.7；least squares in disparity | 概念：指标口径；局限：协议细节 | 无 | slide 13 | 精简：MD 只给三句直觉（尺度对齐、仿射对齐、视差对齐），公式不逐个抄写，理由：分享时间有限、指标定义语义已足够。 |
| Appendix A.3 + Eq. A.8，p.16 | 评测协议：metric depth 直接输出不校准不裁剪；metric point 仅全局平移对齐；MoGe 透视协议（高 518、按比例宽、插值回 GT 分辨率）；DA² 全景协议（6 个 518×518 patch，反投影成 512×1024 ERP 再插值回 GT 分辨率）。 | Eq. A.8；518；512×1024；6 patches | 实验：口径注意事项 | 无 | slide 10、slide 13 | 完整：点出两套协议不可直接混比。 |
| Appendix B + Table A1，p.17–18 | 透视 10 个数据集逐项结果（8 组指标 × 各方法）；如 Ours metric depth Avg 14.2/82.3，NYUv2 8.78/95.4，KITTI 15.0/83.5；scale-invariant depth Spring 17.7/74.8（MoGe 2 为 20.0/72.4），NYUv2 3.60/97.9（MoGe 2 3.44/98.2）。 | 10 datasets × 8 groups；Ours Avg 14.2/82.3；Spring 17.7 vs 20.0 | 实验：不均衡与 caveat | fig2-evidence | slide 10、slide 13 | 精简：只引 4 个有代表性对比（有赢有输），其余指向 Table A1。 |
| Appendix C.1 + Table A2a，p.17–19 | 训练数据：17 个公开数据集、约 4.0M 帧、1 个全景 Structured3D + 16 个透视数据集（正文写 14 个，前后不一致）；Table A2a 列 16 透视 + Structured3D 共 17 行及各自权重。 | 17 datasets；~4.0M frames；35K Structured3D；20% sampling；16 perspective rows | 实验：数据规模；局限：前后不一致 | MD 数据表；fig2-evidence | slide 9、slide 15 | 完整：16 个透视数据集名称、领域、帧数在 MD 表中全列，权重百分比省略（只在 REVIEW 记录），并写明 15/14/16/17 四处口径冲突。 |
| Table A2b，p.19 | 评测数据：13 个未见数据集（NYUv2、KITTI、ETH3D、iBims-1、GSO、Sintel、DDAD、DIODE、Spring、HAMMER、Stanford2D3D、Matterport3D、PanoSUNCG）及帧数与采集方式。 | 13 datasets；654/652/454/100/1,030/1,064/1,000/771/1,000/775/1,413/2,024/3,944 frames | 实验：数据集清单 | 无 | slide 15 | 完整：名称、领域、帧数入 MD 附录表。 |
| Appendix C.2，p.19 | 数据采样：全景数据集固定采样比例 20%，其余 80% 分配给透视数据集。 | 20% panoramic；80% perspective | 实验：训练配方 | 无 | slide 9 | 完整：解释 35K 全景帧如何混入 4.0M 总帧。 |
| Appendix C.3 + Eq. C.1，p.19 | 真实数据精修：用合成数据训练的模型预测相对深度，RANSAC 线性回归求全局 scale/shift，再学逐像素尺度图 S，以点云 L1 + ARAP 平滑约束优化，最后边缘感知 Poisson 融合。 | z_init=s·z_pred+t；z_opt=S⊙z_init；Eq. C.1；λ；N(p) | 附录：真实数据精修 | src-fig7-real-enhance.png | slide 14（备份） | 完整：流程与公式；缺 λ、τ 数值与下游消融，标注未报告。 |
| Eq. C.2，p.19 | 飞点过滤：若 4 邻域内最大相对深度跳变超过阈值 τ，则判为不可靠边缘像素并掩码。 | 相对跳变 = max over N_4(p) of abs(z(p)−z(q))/min(z(p),z(q)) > τ；N_4(p) 为 4 邻域；τ 为预设阈值 | 附录：飞点过滤 | 无（文字说明） | slide 14（备份） | 完整：公式含义与示例数字（两组过滤点数 7309 px / 2.4% 与 7753 px / 2.5%）在 MD 说明；τ 数值未报告。 |
| Fig. A1，p.20 | 真实数据深度增强示例：RGB / Source Depth / Enhanced Depth（4 组，带色标），增强后边缘更锐利且尺度保持。 | 4 examples；depth range bars | 附录：真实数据精修 | src-fig7-real-enhance.png | slide 14（备份） | 完整：作为定性示例；无定量指标，明确为“间接证据”。 |
| Fig. A2，p.21 | 飞点过滤前后深度图与 3D 点云对比（两组），标出 Filtered Edge Points 数量与比例。 | 7309 px (2.4%)；7753 px (2.5%) | 附录：飞点过滤 | 无（未单独裁剪，避免小字不可读；MD 文字引用） | slide 14（备份） | 精简：不单独裁剪 Fig. A2，理由：字号过小且与 Fig. A1 同属真实数据清洗流程；在 MD 中记录两组过滤比例并注明图号。 |
| Table A3，p.21 | 训练数据规模对比：透视域 62M/6M/16M/16M/9M/10M/4.0M；全景域 39K/141K/500K/606K/1.9M/35K；DAP 行 Backbone 标为 DINOv3 ViT-Large，但标题写所有方法均 DINOv2。 | ~62M、~6M、~16M、~9M、~10M、~4.0M；~39K、~141K、~500K、~606K、~1.9M、~35K | 实验：数据效率（C4） | fig2-evidence；原生柱状图 | slide 9 | 完整：两域全部数值入 MD 表；caption 与 DAP 行的不一致明确标注。 |
| Appendix C.4，p.20–22 | 数据规模讨论：4.0M 帧比基线少 2–17×；全景 35K 比 PanDA 少 4×、比 DA360 少 14×、比 DA² 少 17×、比 DAP 少 54×；UniK3D 同骨干 39K 仍落后，说明关键在于如何利用数据。 | 4.0M；2–17×；4×、14×、17×、54×；UniK3D 39K | 实验：先验迁移（C4） | fig2-evidence | slide 9 | 完整：倍数关系算清楚（1.9M/35K≈54），并提醒跨方法对比为间接证据。 |
| Appendix D + Fig. A3–A5，p.23–25 | 更多定性：全景室内（Fig. A3）、全景室外（Fig. A4）、透视场景（Fig. A5）。 | 4 scenes each | 附录：更多定性 | 无（正文未嵌，指向原文 p.23–25） | slide 11 提到 | 明确省略：分享时间有限，正文只嵌 Fig. 4/5，附录图指向 PDF 页码；REVIEW 中登记。 |
| Appendix E + Fig. A6，p.25 | 抽象艺术图像局限：水墨画上本文与 Depth Pro、UniK3D、UniDepth、MoGe 均把场景预测为平面。 | 2 ink wash paintings；6 columns | 边界：OOD 局限 | src-fig8-artistic-limit.png | slide 12 | 完整：作为共性失效反例，不羞辱单一方法。 |
| p.1 项目页/代码按钮 + Catalog #109 | 项目页、代码、模型入口；目录另记 NeurIPS 2026 与 MIT 许可，博客同样提及。 | Project Page / Code / Model；catalog NeurIPS 2026；MIT | 复现与出处 | 无 | slide 15 | 标注来源：PDF 中可见项目页/代码/模型按钮，PDF 正文无 venue 与 license 字样，NeurIPS 2026 与 MIT 仅来自 catalog/博客（外部补充）。 |

## 论证图

| Claim ID | 证据等级 | 证据锚点 | 能证明 | 不能证明 | 结论边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 直接证据 | Table 3 p.9；Sec 3.1–3.2 p.4；Fig. 2 p.4；Sec 4.2 p.8 | 把全景规范为 6×95° 透视 patch 并共用标准 DINOv2 骨干，比直接混喂 ERP 的 Naive 基线更好：全景 6.31 vs 9.45，δ1 93.3 vs 89.7；透视 7.15 vs 7.74，δ1 91.8 vs 91.0。 | 不能证明 95° 优于 90°、不能证明交替注意力单独有增益、不能证明提升只来自 2.5° 重叠；Naive 同时移除了规范化与 camera token，非单变量干预。 | “统一表示可行”的直接证据来自合起来的一组改动（Naive→Full），不是每个子设计的独立因果效应；原文无 90°/95° 与注意力结构消融。 | 模块 1；实验：消融主表 | slide 5、slide 6、slide 8、slide 13 |
| C2 | 直接证据 | Table 3 p.9；Sec 4.2 p.8；Eq. 1–2 p.5 | 去掉虚拟相机位姿条件后全景 AbsRel 从 6.31 升到 14.36（δ1 93.3→85.8），说明位姿条件对全景几何不可或缺；对透视仅 7.15→7.47（δ1 91.8→91.4）。 | 不能证明 perspective 输入为何也变差（透视分支本不加 camera token；可能与联合训练/尺度 token 共享有关，原文未解释）；不能区分 pose token 与 ray token 各自贡献。 | 消融只测“去掉 pose”，未单测 ray 内参 token，也未报告 quaternion/MLP 结构选择的影响；透视端 +0.32 的退化原因未报告。 | 模块 1：虚拟相机条件 | slide 5、slide 6、slide 8 |
| C3 | 直接证据 | Table 3 p.9；Fig. 6 p.9；Sec 3.3 Eq. 7–8 p.6；Sec 4.2 p.8 | 去掉 CCL 后全景 AbsRel 从 6.31 升到 7.41（δ1 93.3→92.4），Fig. 6 红框可见重叠区接缝/几何不一致；透视端 7.15 vs 7.28 差异小（δ1 91.8 vs 91.7）。 | 不能证明 CCL 权重 0.1、M=4 层、{11,15,19,23} 层选择最优；不能证明特征层双线性优于点层或图像层 warp；Fig. 6 只是单例，不是误差图。 | CCL 有效性的定量证据仅一个消融行（无方差、无多随机种子）；Eq. A.1 总损失权重表未列出 CCL 项与权重，实际权重与 M 取值未报告。 | 模块 2：CCL | slide 7、slide 8 |
| C4 | 直接证据（Table 3）+ 间接证据（Table A3 跨方法比较） | Table 3 p.9；Table A3 p.21；Sec 4.2 p.8；Appendix C.4 p.20–22；Table A2a p.19 | 同一规范化管线只用单个全景数据集（35K 帧）训练（Panoramic-Only）时，全景 6.31→8.28（δ1 93.3→91.5）、透视 7.15→16.34（δ1 91.8→78.1）；加入透视数据联合训练能显著恢复两端，且 35K 全景帧少于 DAP 1.9M（约 54×）、DA² 606K（约 17×）、DA360 500K（约 14×）、PanDA 141K（约 4×）。 | 不能证明“35K 一定够”或“先验迁移是唯一原因”：Panoramic-Only 同时改变了数据组成与采样；跨方法对比中骨干、协议、训练预算不同（DAP 用 DINOv3，且 Table 1 各行协议不同）；无等算力对照。 | 先验迁移是解释性归因（作者推断），非单变量因果证明；35K 来自单一合成数据集 Structured3D，场景多样性有限。 | 实验：数据效率与先验迁移 | slide 8、slide 9 |
| C5 | 直接证据（带口径限制） | Table 2 p.9；Table 1 p.7；Sec 4.2 p.7–8；Table A1 p.18 | 零样本跨 13 个未见数据集：透视 Table 2 平均排名 1.31（MoGe 2 为 2.22、UniK3D 2.75、UniDepth V2 3.75、Depth Pro 5.50、UniDepth V1 6.44、ZoeDepth 10.25），在 8 组指标中的 6 组平均最佳；全景三类指标 Avg 均最佳：scale-inv 4.77 vs DA² 6.05，affine-inv 4.58 vs DA360 6.39，metric 7.25 vs DAP 11.79。 | 不能证明每个数据集、每组指标都第一：metric point AbsRel 8.27 略逊 UniK3D 8.18 与 MoGe 2 8.19；Table A1 中 NYUv2 scale-inv depth 3.60 略逊 MoGe 2 3.44、KITTI 5.03 逊于 4.11；全景 scale-inv 段取自 DA²，Table 2 非统一方法数字取自 MoGe/MoGe V2；部分基线在测试集上训练（灰字/†）。 | “零样本 SOTA”成立范围是平均排名与多数指标；不等价于全面碾压，且不同相机类型使用不同评测协议，不可混合排名。 | 实验：主结果总账 | slide 10、slide 13 |
| C6 | 间接证据（机制合理但无专门消融） | Sec 3.2 Eq. 6 p.5；Fig. 3 p.4；Eq. A.1 p.15 | 设计上：把所有 patch 的 CLS token 汇聚后预测单一全局尺度 ŝ，可让 6 个 patch 共享同一度量尺度，避免各自预测导致的接缝尺度漂移；Eq. 6 用在线计算的 s* 作 stopgrad 目标。 | 不能证明 pooled CLS 比逐 patch 尺度更好；不能证明尺度损失权重 0.1 敏感度；不能量化该设计对 metric 指标 vs affine 指标的贡献（无对应消融行）。 | 论文未报告“共享尺度 vs 每 patch 尺度”的消融；“避免接缝漂移”是与 CCL、camera pose 共同作用的解释，证据等级为间接证据/讲者推断，需在分享中明说。 | 模块 2：损失与共享尺度 | slide 7 |
| C7 | 间接证据（定性示例 + 公式） | Appendix C.3 Eq. C.1–C.2 p.19；Fig. A1 p.20；Fig. A2 p.21 | 真实数据精修流程（合成模型预测 + RANSAC 全局对齐 + 逐像素尺度图 + ARAP 平滑 + Poisson 融合）在 4 组示例上锐化边缘并保持尺度；飞点过滤按 Eq. C.2 去掉边缘不可靠点（Fig. A2 两组示例分别过滤 7309 px / 2.4% 与 7753 px / 2.5%）。 | 不能证明精修提升下游零样本指标（无下游消融、无定量指标）；不能复现 λ、τ 取值与 RANSAC 阈值（原文未报告）。 | 训练数据清洗是工程贡献，但只有定性证据；τ、λ 数值缺失使复现存在缺口。 | 附录：真实数据精修 | slide 14（备份） |
| C8 | 讲者推断 | Sec 5 p.9；Appendix E + Fig. A6 p.25 | 所有对比方法（Depth Master、Depth Pro、UniK3D、UniDepth、MoGe）在水墨画等高度抽象 OOD 输入上都把场景预测为平面，说明单目度量深度模型依赖自然图像统计先验，风格/语义越界时几何先验失效。 | 不能证明失效源于训练数据缺少艺术图像这一单一原因；不能证明风格迁移/图像编辑数据一定修复。 | 属于 author-stated limitation 的延伸解读；“用生成模型扩充训练数据”是作者未来工作，未在本论文验证。 | 边界与局限 | slide 12 |

## 论文类型路由

主导类型：新机制/新模块
路由理由：论文的核心贡献是一套统一透视与全景单目度量深度的框架机制，而非单纯新损失或新数据集：95° 重叠透视 patch 规范化把两类相机映射到同一标准 Transformer 输入；交替注意力、虚拟相机位姿/内参条件、共享尺度头与 CCL 共同组成方法主体；Sec 4.2 的 Table 3 用 4 个变体做机制级消融（Naive、w/o CCL、w/o Camera Pose、Panoramic-Only）。CCL 有独立一节（Sec 3.3）和 Eq. 7–8，可视为次要的“新损失/新表示”，但证据结构仍以框架机制为主，因此主类型选新机制/新模块，次类型记新损失/新表示。
证据入口：Table 3 p.9（5 个变体 × 透视/全景的 AbsRel 与 δ1，用于 C1–C4）；Table 1 p.7 与 Table 2 p.9（主结果，用于 C5）；Fig. 2–3 p.4、Eq. 1–8 p.5–6、Fig. 6 p.9（机制与定性证据，用于 C1–C3、C6）；Table A3 p.21 与 Appendix C.4 p.20–22（数据效率，辅助 C4）；Fig. A6 p.25（边界 C8）。先读 Table 3 再看 Table 1/2：先用消融把每个机制的增量分清，再用主结果确认这些增量的外部有效性。

## 费曼备课蓝图

| 核心机制 | 人的动作（可观察） | 因果链（因为→所以） | 可算的 toy / 小例子（zh/en 同数） | 边界 / 反事实 | 检查题 / teach-back |
| --- | --- | --- | --- | --- | --- |
| 95° 重叠透视 patch 规范化（Sec 3.1，Fig. 2） | 把一张 ERP 全景切成 6 个 95° 切平面画片，相邻画片各多给 2.5° 视野，因此有一条 5° 的重叠带；网络输入与普通透视照片格式完全一样。 | 因为 ERP 是球面非线性投影、普通 ViT 的 patch 是平面透视 → 直接喂 ERP 会把球面畸变带进 token 且难与透视权重共享 → 所以先把全景投影成 6 个 95° 透视 patch，让 N=1（透视）与 N=6（全景）走同一条标准管线；因为 90° 面没有重叠 → 扩散到 95°（每侧 2.5°）制造重叠带给 CCL 用，畸变增加很小。 | 取 w=518 px：半视场角 47.5°，f=(w/2)/tan(95°/2)=259/tan(47.5°)≈259/1.0913≈237.3 px；90° 面的 f=259 px，所以短了 259−237.3=21.7 px，约 8.4%。ViT patch 14 px → 每 patch 37×37=1369 个 token，6 个 patch 共 8214 个。 | 边界：f 公式假设方形像素、切平面中心投影、忽略径向畸变；仅 2.5° 重叠带（5°/95°≈5.3% 面积）被 CCL 覆盖，非重叠区域靠共享尺度与交替注意力保持一致。反事实：Naive 直接混喂 ERP，全景 AbsRel 9.45（Full 为 6.31）；但原文没有做 90° vs 95° 的消融，所以“2.5° 正好合适”是设计论证（“excessive FoV introduces distortion”），不是实验结论。 | 检查题：不看讲义，画两个相邻 95° 面的方位角区间，说明重叠带多宽；若把 w 改成 256，f 变成多少？teach-back：用一句话向学弟解释为什么“把全景切成 6 张透视照片”能让同一个 ViT 既吃照片又吃全景，并指出这一步没解决什么（尺度不一致、接缝）。 |
| 交替注意力与 DINOv2 骨干（Sec 3.2） | 把 token 张量分别按 [6, 1369, C] 和 [1369, 6, C] 两个顺序看：前者每个 patch 内部做 Frame Attention，后者把 6 个 patch 同一位置放在一起做 Global Attention，交替进行；前 8 层仍是标准 Self-Attention。 | 因为标准 ViT 只有全局自注意力，直接对 8214 个 token 做注意力既贵又丢失 patch 结构 → 所以用 reshape 交替做 patch 内与 patch 间注意力，不加任何新算子；因为 N=1 时“跨 patch”维度大小为 1 → 所以 Global Attention 自动退化成标准自注意力，透视与全景可共用权重。 | 24 个 block = 8 层 Self-Attention + 16 层交替注意力；每个 95° patch 有 37×37=1369 个 token；全景 6 个 patch 共 8214 个 patch token（不含 camera token 与 CLS）；reshape 只改维度顺序，不改参数数量。 | 边界：原文未报告“去掉交替注意力”的消融，也未报告 8/16 分割是否调过；N=1 退化是结构事实（数学上跨 patch 维度为 1），不依赖实验。反事实：若把 6 个 patch 当一张大图直接全局注意力，计算量随 token 数平方增长，且没有显式的 patch 内/间归纳偏置——这是讲者推断，不是原文数字。 | 检查题：写出 [6, 1369, C] 变到 [1369, 6, C] 的维度顺序，并说明 N=1 时 Global Attention 为什么等价于标准 Self-Attention。teach-back：让学弟用“一个班 6 个小组，先组内讨论再按座位跨组交流”的比喻讲清 Frame/Global 交替。 |
| 虚拟相机位姿与内参条件（Sec 3.2，Eq. 1–2） | 仅在全景输入时，把每张虚拟透视相机的朝向/位置换成 7 维向量 p=[t;q]，把焦距和主点换成 4 维归一化向量 r=[fx/W, fy/H, cx/W, cy/H]，各过一个两层 MLP，得到两个特殊 token 放在序列最前面。 | 因为 6 个 patch 是 6 个朝向不同的虚拟相机，单看图像 patch 网络不知道“我朝哪儿、焦距多少” → 所以把相机几何显式喂给 Transformer；因为这些虚拟相机由切平面投影构造，位姿和内参是已知的 → 推理时不需要 GT 相机元数据（与 DAC 需 GT 内参对照）。 | 取 w=518、H=518、f=237.3 px、主点居中：r=[fx/W, fy/H, cx/W, cy/H]=[237.3/518, 237.3/518, 0.5, 0.5]≈[0.458, 0.458, 0.5, 0.5]；p=[t;q] 共 7 维（t 3 维 + 单位四元数 q 4 维）。 | 边界：透视输入不加 camera token；消融只去掉“Camera Pose”整组条件，未分开测 pose token 与 ray token；透视端 AbsRel 7.15→7.47 的小幅退化原因未报告。反事实：w/o Camera Pose 全景 AbsRel 14.36（Full 6.31），δ1 93.3→85.8——比去掉 CCL（7.41）影响大得多，说明全景几何里“知道相机朝向”比“特征对齐”更基础。 | 检查题：r 的 4 个分量为什么都要除以 W 或 H？把 f 从 237.3 改成 500、W=518，r 的前两项变成多少？teach-back：请学弟解释为什么全景需要相机 token，而透视照片不需要，并说出一个原文没回答的问题（为什么透视指标也变差）。 |
| 共享全局尺度 ŝ 与损失（Sec 3.2，Eq. 3–6、Eq. A.1） | 6 个 patch 的 CLS token 被汇聚成一个全局向量，经 Scale Head 输出唯一标量 ŝ；点图头输出尺度不变点图，乘上 ŝ 得度量点图；训练时用预测点图与 GT 在线求最优 s*，对 log(ŝ) 与 stopgrad(log s*) 做平方损失。 | 因为 6 个 patch 各自估尺度会在接缝处出现尺度跳变 → 所以全图共享一个 ŝ；因为度量尺度在仿射不变点云损失里不可辨识 → 所以单独用 Eq. 6 学全局尺度；因为点云损失对尺度/平移不敏感 → 所以 Eq. 3 用 ROE 按三个尺度对齐后再算 L1。 | 损失权重（Eq. A.1）：1.0·L_point + 1.0·L_normal + 0.1·L_scale + 0.1·L_mask；尺度 toy：ŝ=1.80、s*=2.00 → log(1.80)−log(2.00)=−0.105，平方约 0.011；点云三尺度 α∈{1/4, 1/16, 1/64}。 | 边界：Eq. A.1 没写 CCL 项与权重；无“共享尺度 vs 每 patch 尺度”消融（C6 为间接证据）。反事实：若每个 patch 独立预测尺度，重叠带两侧的绝对深度可能不一致，需要额外后处理——这是动机，原文没有给对应数字；透视端仿射相机空间与全景世界坐标的差异也只在方法描述里一句带过。 | 检查题：为什么 log 空间里 ŝ=1.80 与 s*=2.00 的差是 −0.105 而不是 −0.20？为什么 stopgrad 只对 s* 用？teach-back：让学弟用“6 个人量同一间房，最后只能报一个统一比例尺”解释共享尺度的必要性。 |
| CCL 对应一致性损失（Sec 3.3，Eq. 7–8） | 对每一对重叠 patch (i, j)，用共享内参 K 和两个虚拟相机的旋转 R_i、R_j 构造单应 H_ij=K R_j^{-1} R_i K^{-1}，把 patch i 的像素 p_i 映到 patch j 的坐标 p_j；因为 p_j 通常不是整数格点，就在特征图上双线性插值取 F_j^m(p_j)，再与 F_i^m(p_i) 求 L2 并平均。 | 因为 95° patch 有 5° 重叠带，同一方向在两块里都出现 → 所以在那里的特征应该一致；因为像素 warp 到非整数坐标，直接在像素层监督会有量化误差 → 所以在特征层（{11,15,19,23} 层）做可微双线性采样；因为只考虑无穷远方向，H_ij 与深度无关，是纯旋转单应。 | 特征 toy：F_i(p_i)=[1.0, 0.5]，F_j(p_j)=[0.8, 0.7] → 差 [0.2, −0.2] → 平方和 0.04 + 0.04 = 0.08；应用层 m∈{11, 15, 19, 23}（4 层）；重叠带角度 5°（每侧 2.5°）。 | 边界：CCL 是软约束，只覆盖重叠带，不保证非重叠区一致；Eq. A.1 未给 CCL 权重，M 与层选择也未消融。反事实：w/o CCL 全景 AbsRel 7.41（Full 6.31），透视仅 7.28 vs 7.15；Fig. 6 红框显示无 CCL 时重叠区有接缝。 | 检查题：H_ij 里为什么没有 K^{-1}...K 以外的平移或深度项？给定 F_i 与 F_j 的两个二维特征，手算 L2 平方损失（答案 0.08）。teach-back：请学弟先讲“为什么必须在特征层而不是像素层做 warp”，再解释 Eq. 8 里两重求和（层 m、重叠对 (i,j)）各在平均什么。 |
| 透视先验迁移与数据效率（Sec 4.2，Table 3、Table A3） | 把 16 个透视数据集（约 4.0M 帧）与 1 个全景数据集 Structured3D（35K 帧，固定 20% 采样比例）混在一起训练；对照 Panoramic-Only 只用全景数据训练同一管线。 | 因为全景度量标注稀缺（35K 帧 vs 透视百万级）→ 所以若架构不破坏标准 ViT 权重，透视先验可迁移到全景；因为 Naive 混喂 ERP 破坏了透视权重兼容性 → 所以规范化是迁移的前提；因为全景样本只占 20%，模型主要从透视数据学几何先验。 | 35K 全景帧 vs DAP 1.9M ≈ 54×；vs DA² 606K ≈ 17×；vs DA360 500K ≈ 14×；vs PanDA 141K ≈ 4×；透视总帧数 ~4.0M，对比基线 6M–62M。Panoramic-Only：透视 16.34（Full 7.15），全景 8.28（Full 6.31）。 | 边界：跨方法比较为间接证据（骨干、评测协议、训练预算不同；DAP 表里写 DINOv3）；Panoramic-Only 同时改了数据组成与采样比，非单变量；35K 仅来自一个合成数据集。反事实：作者论证“若只扩全景数据会收益递减”，但未给等算力实验。 | 检查题：用 1.9M 除以 35K，说明约 54 倍；Panoramic-Only 的全景指标 8.28 与 Full 的 6.31 差多少（+1.97）？teach-back：让学弟用“少量全景微调 + 大量透视预训练”的思路复述先验迁移，并自己说出两个替代解释（合成数据质量、采样比例）。 |

## 前因后果卡

- 前因（问题现场）[论文原文]：透视相机是针孔线性投影，全景相机是球面非线性投影。现有全景方法（BiFuse 双分支、FoVA-Depth 的 CubeConv、OmniFusion 18 patch、UniK3D 球面表示、DAC 的 ERP 规范化但推理需 GT 内参）都要改结构或加专用算子，导致无法直接继承透视基础模型权重 [论文原文，Sec 1–2，p.1–4]。
- 第二前因 [论文原文]：全景度量标注稀缺；作者用 35K 全景帧（Structured3D）对比 DAP 的 1.9M 全景帧，说明数据失衡与透视数据不能直接迁移是核心障碍 [Sec 4.2 p.8、Table A3 p.21]。
- 动作（洞见）[论文原文]：不改变标准 Transformer；把任意输入规范成透视 patch（全景 6×95°，每侧多 2.5° 重叠；透视 N=1），虚拟相机位姿/内参作为 token 注入，CLS 汇聚求共享尺度，用 CCL 特征一致性替代 ad-hoc 融合算子 [Sec 3.1–3.3]。
- 结果 [论文原文]：Table 3 显示去掉 CCL、位姿条件、规范化或透视数据都会掉点（全景 AbsRel 分别 7.41、14.36、9.45、8.28，Full 6.31；透视 Full 7.15，Panoramic-Only 16.34）；Table 1/2 显示 13 个未见数据集上的平均排名 1.31 与全景三类 Avg 最佳。
- 边界 [论文原文 + 讲者推断]：所有修复都是“同一框架内”的联合证据；数据规模优势是跨方法观察；单次训练、无 90°/95° 与注意力消融、CCL 权重缺失；抽象艺术输入失效 [Sec 5, Fig. A6]。
- 迁移 [讲者推断]：该范式可迁移到“多相机/多投影输入 + 标准 ViT”的其他几何任务（如全景法线、光流、3D 检测），但需重新定义 patch 化几何与对应关系（例如非立方体投影的 patch 重叠区如何构造 H）。

## 分层 Deck 计划

### 核心收获

1. 统一两类相机不必改网络结构：把全景切成 6 个 95°（2.5° 重叠）的透视 patch，标准 DINOv2 ViT-L/14 同时处理 N=1 与 N=6，前 8 层标准自注意力、后 16 层 patch 内/间交替注意力。
2. 几何先验用 token 显式注入 + 用损失软约束：虚拟相机位姿 7 维与归一化内参 4 维作为 camera token（仅全景）；CCL 在重叠带用 H_ij 做特征层双线性一致性；6 个 CLS 汇聚成单一全局尺度。
3. 证据要“先消融再主结果”：Table 3 全景 Full 6.31，w/o Camera Pose 14.36、Naive 9.45、Panoramic-Only 8.28、w/o CCL 7.41；主结果 Table 2 平均排名 1.31，全景 Avg AbsRel 三类均最佳，但有指标/数据集例外与协议口径限制。

### 主线（15分钟，主线 12 页）

- slide 1 封面：标题、一句话结论、三个锚点数字（13 个未见数据集；Avg Rk 1.31；35K 全景帧 vs DAP 1.9M）。0:00–0:30。
- slide 2 为什么做：两个卡点 F1（投影几何差异导致架构锁定）、F2（全景数据失衡）；用两个对照卡片与简单几何小图；0:30–2:30。
- slide 3 核心洞见与总览：嵌 `assets/fig1-overview-en.svg` 渲染图，三行讲清 canonicalize → condition → CCL → shared scale；2:30–4:00。
- slide 4 方法原文证据：嵌 `src-fig3-pipeline.png` 与 `src-fig2-projections.png`，对照原文管线与四种投影策略；4:00–5:30。
- slide 5 模块 1：规范化 + 交替注意力 + camera token：嵌 `assets/fig3-canonicalization-en.svg` 渲染图，讲 f≈237.3 px、1369/8214 token、r=[0.458,0.458,0.5,0.5]；5:30–7:00。
- slide 6 模块 1 证据：原生柱状图（Table 3 全景/透视 AbsRel）与因果链，强调 6.31 vs 14.36 vs 9.45，并如实说透视端 7.15→7.47 未解释；7:00–8:00。
- slide 7 模块 2：CCL 与共享尺度：嵌 `assets/fig4-ccl-en.svg` 渲染图，手算 H_ij 与 0.08 特征损失、ŝ toy 0.011；8:00–9:30。
- slide 8 模块 2 证据与消融总览：嵌 `src-fig6-ccl-seams.png` 与 `assets/fig2-evidence-en.svg` 渲染图，读 5 行消融差值与边界（单次训练、无方差）；9:30–10:30。
- slide 9 数据效率与先验迁移：原生柱状图（全景帧 35K vs 141K/500K/606K/1.9M）与 Table A3 透视 ~4.0M；讲 Panoramic-Only 16.34/8.28；10:30–11:30。
- slide 10 主结果总账：原生表格（Table 1 三类 Avg、Table 2 八组 Ours + Avg Rk 1.31）与三条 caveat（metric point 8.27 vs 8.18；Table A1 个别数据集落后；协议不同不可混比）；11:30–12:30。
- slide 11 定性证据：嵌 `src-fig4-qual-perspective.png` 与 `src-fig5-qual-panorama.png`，各挑一个细节（边缘/天空掩码），说明选例不可量化；12:30–13:15。
- slide 12 边界、局限与收束：嵌 `src-fig8-artistic-limit.png`；三句 takeaway + 三个讨论问题；13:15–15:00。

### 追问备份（slide 13–14）

- slide 13 备份 1：Table 1/2/3 数字、评测协议与口径（DA² 全景协议 6×518²→512×1024、MoGe 透视协议、metric point 仅平移对齐、scale-inv 段取自 DA²、Table 2 非统一基线取自 MoGe/MoGe V2、灰字/† 含义）。
- slide 14 备份 2：真实数据精修（嵌 `src-fig7-real-enhance.png`；Eq. C.1 逐像素尺度图 + ARAP 平滑 + Poisson 融合；Eq. C.2 飞点过滤；λ、τ 未报告）与更多定性图指引（原文 Fig. A3–A5，p.23–25）。

### 课后附录（slide 15）

- slide 15 附录：复现清单（训练配置 lr 5×10^-5、200K iter、batch 256、32×H100、w=518、20% 全景采样、Eq. A.1 权重）、数据清单（16 透视数据集 + Structured3D 35K；13 评测集）、术语表、原文不一致清单（15 vs 17 数据集；Eq. A.1 缺 CCL；Table A3 caption 与 DAP 骨干；透视端 w/o pose 退化未解释）与未报告项（CCL 权重/M、无方差、无 90°/95° 消融）。

主线合计 12 页（slide 1 到 slide 12），追问备份 2 页（slide 13、slide 14），课后附录 1 页（slide 15），总 15 页；15分钟主讲只走主线，备份与附录只在提问时跳转。

## 审阅角色记录（五视角）

### 1. 学弟/基础较差视角

- 问题：初读时不知道 ERP 为什么不能直接进 ViT，也不知道 “metric depth / affine-invariant / scale-invariant” 三个词的区别；看到 H_ij=K R_j^{-1} R_i K^{-1} 直接卡住；Table 1/2 数字太密。
- 修改/已落实：MD 在概念区先用“世界地图 vs 6 张照片”的比喻讲 ERP 与透视，再给三种对齐的一句话定义；toy 用 518/237.3/1369/8214/0.08 五个可手算数字；公式前先写“为什么需要它”；Table 1/2 正文只留 Ours 与 Avg，其余放附录表并给出三条 caveat。

### 2. 导师视角

- 问题：主结果容易讲成“全面 SOTA”，但 Table 2 metric point 8.27 并非第一，Table A1 也有 NYUv2/KITTI 落后；Table 3 是单次训练无方差；Table 1 scale-inv 段来自 DA²，Table 2 多数基线数字来自 MoGe/MoGe V2；15/17 数据集口径前后不一致；CCL 权重未报告。若不在分享中说清，会被质疑过度解读。
- 修改/已落实：REVIEW 论证图把 C1–C7 逐条标注证据等级与“不能证明”；C5 明确例外；实验段单列“口径与限制”；局限页与附录页把 5 个不一致/未报告项逐条列出；SVG fig2-evidence 上写明“仅 Table 3 为直接证据”。

### 3. UI 设计师视角

- 问题：初版图 1 想塞下 8 个模块，信息密度过高；三种以上强调色会让主次不分；16:9 幻灯片中文字号小于 14pt 不可读；Fig. 6 原图带黑底，直接放在深色背景会脏。
- 修改/已落实：fig1-overview 改为“输入→规范化→骨干→双分支输出→损失”五列三泳道，只用蓝/青主色 + 橙/紫强调；4 个 SVG 统一色板（#2563eb、#0d9488、#ea580c、#7c3aed）与圆角卡片；幻灯片标题 27–28pt、正文 12–15pt、关键结论文本 15pt 左右、页面左右边距 ≥40px；Fig. 6 裁剪为 862×372 紧凑图并配浅底卡片；SVG 全部用 headless Edge 截图检查溢出后修正。

### 4. 原作者视角

- 问题：容易把“无需 GT 相机元数据”误写成“不需要相机模型”——原方法仍需切平面投影几何来确定虚拟相机位姿与内参，只是推理输入不需要外部提供 GT 相机参数；容易把 95° / 交替注意力 / 共享尺度说成已被单独消融证明；容易把“35K 全景帧够用”说成因果结论（实际还混入 4.0M 透视帧联合训练）；DAP 在 Table A3 是 DINOv3 而非 DINOv2。
- 修改/已落实：MD 与幻灯片明确“推理不需要 GT 相机元数据；虚拟相机几何由切平面投影定义”；C6 标为间接证据并注明无专门消融；数据效率页写“联合训练 + 35K 全景帧”，并标出 DAP 骨干不一致；所有引用数字按 PDF 逐项核对。

### 5. 备课老师视角

- 问题 1：slide 6 若只放“6.31 vs 14.36”会把 w/o Camera Pose 讲成唯一关键，学生会忽略 Naive 9.45 与 w/o CCL 7.41 的层次。
- 修改 1：slide 6 用 Table 3 全景全 5 行柱状图排序（Full 6.31 → w/o CCL 7.41 → Panoramic-Only 8.28 → Naive 9.45 → w/o pose 14.36），并追问“为什么透视端也 7.15→7.47”，诚实回答“原文未解释”。
- 问题 2：CCL 的 5° 重叠带几何抽象，学生难以把“每侧 2.5°”与 H_ij 的映射对象对应起来。
- 修改 2：slide 7 先在黑板上画两个相邻 95° 面：patch i 方位角 [−47.5°, +47.5°]，patch j 为 [42.5°, 137.5°]，交集 [42.5°, 47.5°] 宽 5°；再写 H_ij 与 toy 特征 [1.0,0.5] vs [0.8,0.7] → 0.08；最后才放 fig4-ccl。
- 问题 3：15 分钟容易在 H 矩阵推导上超时，挤掉主结果与局限。
- 修改 3：时间盒：0–2:30 问题，2:30–5:30 总览与原文管线，5:30–9:30 两个模块 + 证据，9:30–13:15 主结果/数据/定性，13:15–15:00 局限与收束；H_ij 只写构造与用途，推导留追问备份 slide 13。
- 问题 4：学生可能把“4.0M 帧比基线少”当成“数据越少越好”。
- 修改 4：slide 9 在柱状图旁明确“35K 全景帧是联合训练中的全景子集，透视子集约 4.0M；不是只用 35K 训练全模型”，并给 Panoramic-Only 反事实 16.34/8.28。

## 视觉与素材说明

- 原文图全部由 250 DPI 页面渲染后按内容矩形裁剪（无图注、保留图内标签），已逐张 Read 检查并重裁；8 张 `src-fig*.png` 宽度均 ≥862 px、体积均 >247 KB。
- 4 组 SVG 均为手写矢量：`fig1-overview`（管线总览）、`fig2-evidence`（Table 3 消融 + 主结果锚点）、`fig3-canonicalization`（95° 几何、f≈237.3、token 数、camera token、reshape）、`fig4-ccl`（重叠带、H_ij、双线性特征 toy 0.08、共享尺度）。英文 SVG 不含 CJK，全部不含 `data-math`。
- 幻灯片视觉策略：方法/证据页均含图片或原生柱状图/表格；文字卡片使用圆角矩形；全篇 1280×720（15 页：12 主线 + 2 备份 + 1 附录），深蓝 #0f172a + 橙 #ea580c 强调、图表辅以蓝 #2563eb；嵌入 12 个媒体（4 张 EN SVG 的 2× PNG + 8 张原文图，覆盖全部 8 张原文图）。SVG 原图先经 headless Edge 以 2× 导出 PNG 再嵌入；**full-slide visual preview not performed**（本机无安全的 PowerPoint headless 整页渲染器，未启动交互式 Office/WPS），因此 `[VISUAL]` 警告如实保留；已用 `check_deck`（delivery complete，0 issues；advisories 类目见下）审计 + SVG 级截图 + 逐页 `read_slide`/`read_context` 文本检查替代，但这不能等同于整页渲染。`check_deck` 的 17 条 advisory 均为“Readability advisory: small paragraph text / chart labels”，无遮挡（occlusion）问题；`save_document` 重开校验 `saved: true`、`delivery.status = complete`、`issueCount = 0`。

## 校验与复现记录

- 校验命令：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Depth Estimation and Geometry/DepthMaster"`
- 运行记录：PPTX 完成并保存后运行一次完整校验，结果 `Summary: 0 failure(s), 1 warning(s)`；唯一警告为 `[VISUAL]`（已在“视觉与素材说明”中如实披露 full-slide visual preview not performed）。
- Deck 保存记录：`mcp__office__check_deck` 与 `mcp__office__save_document` 使用同一 requirements（slideCount=15；全部 15 页 required notes；slide 5/8 native bar chart editableData；slide 9 table A1:E8；slide 12 table A1:F6），结果 `delivery.status = "complete"`、`issueCount = 0`、`saved = true`、`validation = "saved-file-reopened; visual-review-not-performed"`。

### 实际输出

```text
OK: DepthMaster-en.md: no CJK
OK: DepthMaster-en.md: links, tables, and explicit derived arithmetic checked
OK: DepthMaster-zh.md: links, tables, and explicit derived arithmetic checked
OK: REVIEW.md: links, tables, and explicit derived arithmetic checked
OK: REVIEW.md: 论证图 has 8 traceable claim(s)
OK: REVIEW.md: paper route = 新机制/新模块
OK: assets/src-fig1-teaser.png: source figure 1650x695
OK: assets/src-fig2-projections.png: source figure 1705x390
OK: assets/src-fig3-pipeline.png: source figure 1680x650
OK: assets/src-fig4-qual-perspective.png: source figure 1525x748
OK: assets/src-fig5-qual-panorama.png: source figure 1450x692
OK: assets/src-fig6-ccl-seams.png: source figure 862x372
OK: assets/src-fig7-real-enhance.png: source figure 1670x600
OK: assets/src-fig8-artistic-limit.png: source figure 1625x392
OK: assets: 8 source figure(s), 4 bilingual SVG set(s)
OK: bilingual decimal multisets match
OK: PPTX present: DepthMaster-sharing.pptx
OK: DepthMaster-sharing.pptx: 12 embedded media file(s)
OK: DepthMaster-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes
WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection

Summary: 0 failure(s), 1 warning(s)
Artifact checks passed with warnings; resolve or explicitly disclose them before delivery.
```

---

## 2026-12-18 原生公式注入（OMML）

### 触发

`DepthMaster-sharing.pptx` 注入前 `eqs=0`、伪公式 run 7 条，全部集中在 12pt 正文卡片里
（`518²`、`R⁷`、`H_ij = K R_j⁻¹ R_i K⁻¹`、`ŝ = 1.80` 一类）。这些是 Unicode 伪上下标，
现场只会被读成 `Hij=KRj-1RiK-1`，讲者需临场口头更正；按 `references/pptx-native-math.md`
在 OOXML 层转成 PowerPoint 原生公式对象。注入前守卫为 `CLEAR`（`eqs=0`，MCP 写入不会毁公式），
注入后转为 `HARD BLOCK`。本轮**未**调用任何 office MCP 写入接口（`apply_ops` / `put_page` /
`execute_slide_script` / `begin_deck` / `save_document` / `put_image`），全部改动经
`math-inject.mjs --install` 完成。

### 文件号 / 页码映射（重要）

本包 `ppt/slides/` 缺 `slide2.xml`（15 页占 16 个编号），`--scan` 与 `--verify` 打印的 `pN` / `slideN`
是**文件号**，不等于放映页码。映射由 `ppt/presentation.xml` 的 `<p:sldIdLst>` 顺序推出，并与每页
页脚自述 `· N/15` 逐页核对一致：

| 文件 | slide1 | slide3 | slide4 | slide5 | slide6 | slide7 | slide8 | slide9 | slide10 | slide11 | slide12 | slide13 | slide14 | slide15 | slide16 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 页码 | 1 | 2 | 3 | **4** | **5** | 6 | **7** | **8** | 9 | **10** | 11 | **12** | 13 | 14 | **15** |

### 逐页公式清单（27 条 / 6 页）

映射文件：`math-map.mjs`（与本文件同级，只使用 `M` 构造器，无手写 OMML）。
每条 span 旁已注明对应的 markdown 行号；下列行号同时存在于 `-en.md` 与 `-zh.md`（同一行）。

| 文件 | 页码 | 公式数 | 卡片 | 转换内容 | MD 依据 |
|---|---|---|---|---|---|
| slide5 | 4 | 1 | Input patches | `518²` | en/zh:165、92 |
| slide6 | 5 | 6 | Focal-length toy | `w = 518 → f = 259 / tan(47.5°) ≈ 237.3`、`f = 259` | en/zh:88–89、322 |
| | | | Token count | `518 / 14 = 37 → 37 × 37 = 1369` | en/zh:92、324 |
| | | | Shared intrinsics r | `r ≈ [0.458, 0.458, 0.5, 0.5]`、`p = [t; q] ∈ R⁷`、`r ∈ R⁴` | en/zh:91、109 |
| slide8 | 7 | 13 | Depth-free warp | `H_ij = K R_j⁻¹ R_i K⁻¹`、`F_j`、`p_j ~ H_ij p_i` | en/zh:141 |
| | | | Correspondence toy | `F_i = [1.0, 0.5]`、`F_j = [0.8, 0.7]`、`[0.2, −0.2]`、`0.2² + (−0.2)² = 0.08` | en/zh:143 |
| | | | Shared-scale toy | `ŝ = 1.80`、`s* = 2.00`、`log ŝ − log s* = −0.105` | en/zh:131、133 |
| | | | Source line | `L_CCL`、`{11, 15, 19, 23}`、`(M = 4)` | en/zh:141、119 |
| slide9 | 8 | 1 | Evidence limits | `M = 4` | en/zh:141、149 |
| slide13 | 12 | 1 | Take-home Q2 | `M ≠ 4` | en/zh:149 |
| slide16 | 15 | 5 | Reproduce checklist | `f = (w/2) / tan(47.5°)`、`p ∈ R⁷`、`r ∈ R⁴`、`{1/4, 1/16, 1/64}`、`{11, 15, 19, 23}` | en/zh:89、109、128、141 |

页 1、2、3、6、9、10、11、13、14 无原生公式（这些页只有引用、数字、单位与模型名，见下）。

排版纪律：密集正文卡的分式一律 `m:type="lin"`（`259 / tan(47.5°)`、`518 / 14`、`w/2`、`1/4` 等），
本包 deck 文本层没有 ∑ / ∫ / ∏，故未使用 `M.nary`；`ŝ` 用 `M.acc(M.t("s"))`（deck 里是**预组合**
U+015D，不是 `s`+组合符），避免 Cambria Math 对补充平面斜体字母丢帽号。
`R_j⁻¹` 写成 `sSup(sSub(R, j), −1)` 而非 `sSub(sSup(...), ...)`：审计按文档顺序展平，
外层结构的极限最后落笔，反序会得到 `R-1j` 对上 Fallback 的 `Rj-1`，即假漂移。

### 刻意保留为文本的 run（逐条理由）

`--scan` 注入后仍报 2 条，另有若干条被长度闸门 / `eqcite` / `refcite` / `unit` 闸门挡掉但经人工判定同样保留：

| 页码 | run | 理由 |
|---|---|---|
| 10 | `DA² 6.05` | **未做（表格内）**：该 run 在 `<a:tbl>` 单元格中，注入器只包 `<p:sp>`，把 `<p:graphicFrame>` 包进 `AlternateContent` 未实测，静默丢整表的风险大于收益；且 `DA²` 本身是模型名。 |
| 7 | `, squared ≈ 0.011; one scale per image.` | `squared` 是英文词，`0.011` 是裸数值；整段是散文而非表达式，转成公式会把英文单词斜体化。 |
| 1、2、10、13、14 | `DA²`、`DA360`、`MoGe 2`、`Metric3D V2`、`UniK3D`、`DINOv2/DINOv3`、`ViT-L/14`、`AdamW`、`ROE`、`CCL`、`H100`、`A100` | 模型/方法/硬件**专名**，按 §3「只是数字或名字 → 文本」；台上念的是名字而不是数学。 |
| 6、8 | `δ1` | deck 用**普通 ASCII 数字**书写（非 `δ₁`、非 `δ_1`），文本层没有伪下标；转成 `sSub` 等于替 deck 补上下标关系，属「补全记号」，违反忠实性。 |
| 14、15 | `L1`、`L2` | 同上：损失函数**名称**，deck 写作 `L1` 而非 `L_1`；与 `δ1` 采用同一判据。 |
| 1、4、5、9、12、13、15 | `4.77`、`1.31`、`35K`、`+8.05`、`6.31 / 93.3`、`1.0 / 1.0 / 0.1 / 0.1`、`54×`、`20.00%`、`≈24%` | 纯数值、读数对、比值与百分比；`6.31 / 93.3` 是 Table 3 的两列读数而非除法。 |
| 2、3、4、6、7、8、12、15 | `360°`、`95°`、`90°`、`5°`、`47.5°`（独立出现处） | 角度单位，非表达式（`47.5°` 作为 `tan` 的参数已随公式一并转换）。 |
| 4、13、15、12 | `518×518`、`512×1024`、`1024×2048`、`6 of 8` | 尺寸/形状模板，§3 明确列入保持文本（`1024 × 1024` 同类）。 |
| 5、6、7、8、9、12、14、15 | 时长与像素：`531 ms`、`427 ms`、`7309 px`、`2.4%` | 时长/像素/百分比。 |
| 1、2、3、6、7、8、11、12、13、14、15 | `Eq. 3–4`、`Eq. 7–8`、`Eq. A.1`、`Eq. C.1`、`Fig. 5`、`Table 1`、`Sec. 3.3`、`Appendix C.3` | 文献引用。 |
| 2、3、6、7、8、11、12、14、15 | 卡片标题分隔符 `F1 · Geometry mismatch`、页脚 `DepthMaster · arXiv:2606.12368 · N/15`、正文箭头 `7.28 → 7.15` | 装饰性分隔符、页脚与数据读数。 |
| 5、6、7、8、14、15 | `assets/fig3-canonicalization-en.svg`、`assets/fig4-ccl-en.svg` 一类 | 代码与文件名。 |
| 2、12、14、15 | 卡片标题 `Shared intrinsics r`、散文中的裸字母 `λ`、`τ`、`K`、`M`（`M and layer choice`） | 散文中的**裸单字母**，§3 保持文本；标题是标签而非表达式。 |
| 5 | `Six patches = 8214 tokens, plus camera tokens.` | 含英文词 `Six patches` / `tokens`，转公式会把单词斜体化成数学字母。 |
| 7 | `bilinear-sample`、`diff`、`vs`、`squared` | 散文词，留在公式体外；因此 C2/C3 卡片里的 `→` 保持正文箭头（词与公式交错，跨词成式会吞掉散文）。 |

未转换的「更大公式」说明：markdown en/zh:141 的完整 CCL 损失
（`L_CCL = sum_m sum_(i,j) 1/|Omega_ij| sum ||F_i^m(p_i) - F_j^m(p_j)||_2^2`）
与 en/zh:128 的点损失（`L_S(alpha) = sum sum (1/z_i) ||s_j^alpha p̂_i + t_j^alpha - p_i||_1`）
**没有**注入：deck 文本层里从来没有出现过这些式子（页 7 只写了玩具数值），补写即「发明/补全」。
同理 deck 的 `r ≈ [...]` 不含 `f_x/W` 定义、`F_j` 不含上标 `m`，均按 deck 原样保留缺省。

### 验证输出（原样摘录）

`deck-guard.mjs --deck`（注入前）

```text
  size 9635957 B, 109 entries, 15 slides, mtime 2026-12-15T06:49:57.222Z
  native equations: 0; mc:AlternateContent groups 0, fallback-blank 0, empty OMML argument groups 0
  pseudo-formula runs: 7
  baseline: slides=15 media=12 eqs=0 notes=15
CLEAR       no native equations in the package; an MCP write cannot destroy math.
```

`math-inject.mjs --map ... --out %TEMP%/DepthMaster-test.pptx` 后 `--verify`（测试副本）

```text
wrote C:/Users/chenma16/AppData/Local/Temp/DepthMaster-test.pptx (9535764 bytes, read-back verified, 27 equations)
equations per slide: slide5=1 slide6=6 slide8=13 slide9=1 slide13=1 slide16=5
no prose drift between Choice and Fallback
```

`--install --backup` 与安装后 `--verify`

```text
xml well-formed: all 77 parts
equations per slide: slide5=1 slide6=6 slide8=13 slide9=1 slide13=1 slide16=5
installed over .../DepthMaster-sharing.pptx; backup at .../DepthMaster-sharing_bak_1.pptx; equations now on disk: 27
--- verify ---
equations per slide: slide5=1 slide6=6 slide8=13 slide9=1 slide13=1 slide16=5
no prose drift between Choice and Fallback
```

`pptx-zip.mjs verify`

```text
verified 109 entries, 15 slides, 12 media
```

`deck-guard.mjs --deck`（注入后）

```text
  size 9535764 B, 109 entries, 15 slides
  native equations: 27 (5:1 6:6 8:13 9:1 13:1 16:5); mc:AlternateContent groups 11, fallback-blank 0, empty OMML argument groups 0
  pseudo-formula runs: 2
  baseline: slides=15 media=12 eqs=27 notes=15
HARD BLOCK  27 native equation(s) live in this deck (mc:Choice only; 11 group(s) invisible to a Fallback reader).
```

`empty OMML argument groups = 0`：本轮没有 `[]` 造成的 `<m:sup></m:sup>` 空参数槽，
不触发 PowerPoint「修复此文件」。`fallback-blank 0`：11 个 `mc:AlternateContent` 组的
`mc:Fallback` 全部保留改写前的可读伪文本。

未点名 part 字节不变（逐 part 与备份对比，非抽样）：

```text
entries 109 vs 109
CHANGED (6): ppt/slides/slide13.xml, slide16.xml, slide5.xml, slide6.xml, slide8.xml, slide9.xml
ADDED: none
REMOVED: none
byte-identical parts: 103
```

`math-proof.mjs --deck ... --out .tmp-eqproof/depthmaster`

```text
DepthMaster-sharing: 27 native equation(s) across 6 slide(s) -> 4 sheet(s)
OMML constructs present (counted once per equation): oMath=27 r=27 t=27 rPr=26 sty=26 ctrlPr=20 e=18
sSup=9 sSupPr=9 sup=9 sSub=6 sSubPr=6 sub=6 f=4 fPr=4 type=4 num=4 den=4 d=4 dPr=4 func=3 funcPr=3 fName=3 acc=2 accPr=2 chr=2
empty-flatten equations: none
rendered: math-proof-1.png math-proof-2.png math-proof-3.png math-proof-4.png
```

`validate-sharing.mjs --topic`

```text
OK: EQ: DepthMaster-sharing.pptx has 27 native equation(s) on slide(s) 5=1 6=6 8=13 9=1 13=1 16=5
OK: DepthMaster-sharing.pptx: 12 embedded media file(s)
OK: DepthMaster-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes
Summary: 0 failure(s), 6 warning(s)
```

### proof sheet 能证明什么、不能证明什么

能证明（4 张 PNG 已逐张目视核对，27 条全部读到）：

1. **内容完整**：`empty-flatten equations: none`，且逐条核对无缺字——`→ ≈ ∈ × ≠ ~ ⁻ ² ·` 与
   方括号 `[`、`]`、花括号 `{`、`}` 都按 `M.raw` 落在 `m:t` 上并正常显示；`R⁻¹`、`R⁷`、`R⁴`、`518²`、
   `0.2²`、`s*` 的上下标位置正确；`H_ij = K R_j⁻¹ R_i K⁻¹` 嵌套方向正确（j 在下、−1 在上，未被读成 `R-1j`）。
2. **附加符存活**：这是 `asciiFold` 审计**做不到**的一格。eq15 `ŝ = 1.80` 与 eq17 `log ŝ − log s* = −0.105`
   两张图里帽号确实画在斜体 𝑠 上方，证明 `M.acc` 走 `m:accPr` 而非把 U+0302 塞进 `m:t` 的做法有效。
3. **结构合法**：`omml.mjs`（注入侧）与 OMML→MathML（看图侧）是两条独立实现，两边都对上，
   说明 `m:f` / `m:d` / `m:func` / `m:acc` / `m:sSub` / `m:sSup` 的分组没有写错
   （漏分组会让 `mfrac` 把第二个 run 当分母、或让公式整体躺平在基线上，本次未出现）。
4. `m:sty m:val="p"` 生效：`tan`、`log`、`CCL` 呈正体，拉丁变量呈斜体。

不能证明：

- **版式 / 行高**。本机没有 headless PPTX 渲染器，proof sheet 是在浏览器里重排的单条公式，
  **无法**证明公式在 12pt 卡片里没有把行盒顶出去、没有把卡片撑破边界。本轮**未**对该 deck 做任何
  页面渲染，**版面未经目视验证**，这一点只能由结构性论证支撑：分式全部 `m:type="lin"`、
  无 `m:nary` 堆叠极限、字号与 `solidFill` 从宿主 run 继承、每条公式替换的是等长伪文本。
- proof sheet 里分式画成堆叠式**不是** deck 缺陷：`math-proof.mjs` 不读 `m:type`，
  PowerPoint 会按 `lin` 排成一行。
- 颜色只能间接推断：注入器把宿主 run 的 `<a:solidFill>` 复制进每个 `m:r` 的 `a:rPr`，
  proof sheet 不反映 PowerPoint 取色。

### 请在 PowerPoint 里眼看的页

按「公式密度 × 卡片拥挤度」排序，重点看**行高有没有被顶开、卡片有没有溢出边界、公式颜色是否与同卡正文一致**：

1. **第 7 页**（`slide8.xml`，13 条，最密）：三张 toy 卡 + 底部 source 行；尤其
   `0.2² + (−0.2)² = 0.08` 与 `log ŝ − log s* = −0.105` 所在行，以及 `ŝ` 的帽号是否显示。
2. **第 5 页**（`slide6.xml`，6 条）：`f = 259 / tan(47.5°) ≈ 237.3` 用了线性分式，确认没有变高；
   `p = [t; q] ∈ R⁷` 一行的方括号与 `R⁷`。
3. **第 15 页**（`slide16.xml`，5 条）：checklist 一列 5 个条目、行距紧，看 `{1/4, 1/16, 1/64}` 是否把行顶开。
4. **第 4 页**（`slide5.xml`，1 条）：`518²` 在 12pt 小卡里是否与 `5° overlap` 基线齐平。
5. **第 8 页 / 第 12 页**（各 1 条：`M = 4`、`M ≠ 4`）：夹在散文里的单符号公式，看是否突兀或错位。
6. 顺带确认**第 10 页表格**未被本轮改动（`DA² 6.05` 仍是文本，属预期）。

### 工具侧观察（未修改共享脚本）

- `--scan` 确实只是筛子：本轮 7 条候选里漏掉了 `slide6` 的 `w = 518 → f = 259 / tan(47.5°)`（被 `unit` 闸门
  以 `px` 挡掉）与 `518 / 14 = 37 → 37 × 37 = 1369`（只有 1 个 medium 信号 + 95 字符，落在
  `medium === 1 && length <= 60` 之外）；`slide8` 的 `L_CCL` / `{11, 15, 19, 23}` / `(M = 4)` 整段被
  `eqcite`+`refcite`（"Eq. 7–8"、"Sec. 3.3"）拒掉。这三处共 9 条公式全部靠对照 MD 公式清单人工补上。
- 参考文档 §2 说 `para` 定位「会先做 ASCII 折叠」，但 `math-inject.mjs` 第 278 行用的是
  `p.text.includes(job.para)`，**没有**折叠。因此 locator 与 `find` 必须是字面子串；本轮改用
  不含组合附加符的 locator（如 `vs s* = 2.00` 而非 `ŝ = 1.80`）绕开该差异，未改脚本。
- 文档 §2 称「重叠/重复 `find` 直接拒绝」，但 `rewriteParagraph` 实际只按游标前移、并未拒绝重复
  `find`；本轮通过避免重复 `find` 规避，未改脚本。
- 本包 `ppt/slides/` 编号跳号（无 `slide2.xml`），而 `--scan`/`--verify`/`--map` 全部按**文件号**输出，
  `math-inject.mjs` 的 `part` 也必须写文件号；文档 §2 把两者当同一件事，跨工具引用页码时须自行换算。

<!-- baseline: slides=15 media=12 eqs=27 notes=15 -->
