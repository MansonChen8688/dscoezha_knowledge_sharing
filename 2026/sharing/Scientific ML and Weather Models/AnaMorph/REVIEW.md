# AnaMorph 组会深读 · REVIEW（备课与审阅记录）

- 论文：**AnaMorph: Analog-Initialized Latent Transport for Probabilistic Downscaling across Regional Domains**，arXiv:2612.23252v1 [cs.LG]，提交日 2026-12-14，正文 + 附录 + 参考文献共 **29 页**。
- 作者与机构：Ophélia Miralles（通讯）、John Bjørnar Bremnes、Aram Farhad Shafiq Salihi —— **挪威气象局 Norwegian Meteorological Institute（MET Norway），Oslo**。作者声明无利益冲突。
- 本地原文：[arxiv-2612.23252.pdf](../../../../papers/arxiv-2612.23252.pdf)（17,327,533 B，`%PDF-1.7`，29 页）。
- 目录条目：`2026/Knowledge-Sharing-Catalog.md` **#113**（科学ML与气象大模型 / 机器学习天气预报 / 区域概率降尺度）。
- 姊妹论文（单域前身）：Miralles 2026，*Efficient analog-initialized latent transport for spatially coherent probabilistic downscaling from global to kilometer scales*，NeurIPS 2026 第一届 Physical World AI workshop。**注意题名极易与本篇混淆**：带 "Efficient … from global to kilometer scales" 的那条是 workshop 论文，本篇题名里没有 "Efficient"。本篇 Sec 6 明确把受控单域实验的完整设置与评测协议推给该文，因此凡引用"单域设置细节"都标 `[外部补充]`。
- 代码与数据：实现开发在 ECMWF **Anemoi Core 的 downscaling transport 分支**（commit `0050fcd978b5e1bfea9763620dceb54bbc223505`，p.21 给出 URL，可访问）；实验专用脚本仓库 `OpheliaMiralles/downscaling_flowmatch_transport`（commit `807871ae9ee69d7dcfbd73e3e2869a8f68ee5cfc`）**当前返回 404**；派生源库与权重"可向通讯作者索取"，即**不公开**。CERRA 经 Copernicus CDS 可得，TITAN 在 HuggingFace（`meteofrance/titan`）。
- 清点方式：本地 PDF **逐页 `read_pages` 全文通读**（p.1–8、p.9–14、p.15–21、p.22–29 四批，覆盖标记 `rangeComplete: true / batchTextComplete: true`），表格数值逐行抄录；arXiv HTML 全文仅作交叉核对线索，不作为事实源。**PDF 的章节编号与 HTML 不同**（PDF 用 Sec. 2a–2f / 3a–3c / 4a–4b / 5a–5b / 6 / 7a–7c / 8，附录 A/B.a/C.a–C.c），本材料一律以 PDF 可见页码 + PDF 章节号为准。
- 分享场景：组会 **15 分钟现场主线 + 追问备份 + 课后附录**；听众为做视觉/生成方向的工程师，默认**没有数值天气预报与集合预报背景**。

## 原文全量清点

覆盖矩阵登记正文 8 节 + 附录 A/B/C + **14 张图**（Fig 1–10、B1、C1–C3）+ **8 张表**（Table 1–7、C1）+ **17 个编号公式**（Eq 1–17）+ **1 个附录公式**（Eq B1）。"落点"指最终产物位置。

| 元素 | 类型 | 原文位置（可见页 / Sec） | 关键内容（一句话） | 关键数值 / 符号 | MD 落点 | 配图 / SVG | PPT 落点 | 状态 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Abstract | 陈述 | p.1 | 全球预报保住天气尺度但不解千米级区域结构；AnaMorph 检索完整历史区域残差再适配到当前条件，同一套权重跨多个欧洲区域产品 | ≈3,840 GPU-h / ≈30 h 墙钟 / 20 成员 <5 min 单卡 | §读前 30 秒、§成本 | fig1 | slide 2、12 | 已核对 |
| Significance Statement | 陈述 | p.1 | 千米级集合对气象服务/航空/可再生能源有用但贵；本文给出从业务全球预报到类分析区域概率产品的实用路径 | — | §这篇是什么 | — | slide 2 | 已核对 |
| Sec 1 Introduction | 动机 | p.2–3 | 海岸线/山脉/下垫面组织局地风温降水，同一个粗预报可对应多个千米级实现 → 降尺度必须是概率的 | — | §问题现场 | fig1 | slide 3 | 已核对 |
| Sec 1 相关段落 | 定位 | p.2 | 标准扩散从高斯噪声起步；residual downscaling 是常见做法；检索增强生成通常只把检索结果当条件/记忆，而本篇把它当**初始状态** | — | §问题现场、§前因后果 | fig2-overview | slide 4 | 已核对 |
| Sec 1 评估声明 | 边界 | p.3 | 明确写 "transfer to unseen regional grids is not evaluated here" | — | §边界 | — | slide 11、备份 21 | 已核对 |
| Fig 1 | pipeline 图 | p.3 / Sec 2a | Current IFS + Historical residual bank → PCA + grid compression →（64 analog candidates）→ Latent transport → Native-grid decoder（← High-res. spatial features）→ 20-member regional ensemble，底部注 "+ current background" | 五步 | §方法总览 | `src-fig1-overview.png` | slide 5 | 已裁图，1358×364 |
| Sec 2a Method overview | 流程 | p.3 | 五步：全球插值成共同背景 → 紧凑描述子比对历史全球态 → 64 近邻成候选集 → target-free ranker 选 20 个不同个例 → 大气与降水分别 transport → decoder 重建、降水走固定插值，两者都加回各自当前全球背景 | 64 → 20 | §方法总览 | fig1 | slide 5 | 已核对 |
| Sec 2b 数据 | 数据 | p.4 | 全球输入 = 业务 IFS 缩减高斯网格 **N320 ≈ 31 km**；区域 = 5 个业务/再分析产品 | N320、31 km | §数据底座 | `src-fig2-domains.png` | slide 6、备份 17 | 已裁图 |
| Fig 2 | 域图 | p.4 / Sec 2b | 左：全球源网格 + 五个区域配置范围；右：欧洲上空的各自原生网格 | 5 个区域域 | §数据底座 | `src-fig2-domains.png` | 备份 17 | 已裁图，1416×615 |
| Sec 2b 产品说明 | 数据 | p.4 | MEPS（Nordic，1 h 预报 + 6 h 分析）、AROME Arctic（6 h 分析，北诺尔威/斯瓦尔巴/北极海）、CERRA（5.5 km、6 h 再分析）、TITAN（法国 AROME 1 h 分析）、UWC-West（3 h HARMONIE–AROME 分析，西欧 + 北大西洋） | 5.5 km（CERRA） | §数据底座 | — | 备份 17 | 已核对 |
| Eq (1) | 公式 | p.5 / Sec 2c | 区域气压层夹在两个 IFS 层之间时，先各自 IDW4 再按 log-pressure 线性插值 | $\lambda=(\log p-\log p_0)/(\log p_1-\log p_0)$ | §符号表、§残差怎么造 | — | 备份 16 | 已核对 |
| Sec 2c 元数据等价 | 方法 | p.4–5 | 按物理量/垂直坐标/单位/时间聚合定义匹配通道，availability mask 记录哪个产品提供哪个场；瞬时量同时刻配对，累计/平均/极值量还要求起止时刻一致 | — | §数据底座 | — | 备份 17 | 已核对 |
| Sec 2c 排除项 | 边界 | p.5 | IFS 归档里没有 TITAN 的云/雨/雪/霰/冰水凝物的元数据等价场，且 IFS 给比湿而非气压层相对湿度 → 这些 TITAN 变量被排除在当前目标集外 | — | §边界 | — | 备份 21 | 已核对 |
| Sec 2c PCA | 表示 | p.5 | 160 个大气场（五域并集）→ 共享 PCA 基；残差先按"该场 × 该产品"的均值方差归一化（避免 UWC-West 大方差主导），逐对估计协方差，负特征值裁剪后重归一成正半定相关阵 | **160 → 71 因子，≈90% 合并标准化方差，每个区域数据集内 ≥89.5%** | §压缩 | fig3 | slide 7 | 已核对 |
| Sec 2c 高度层例外 | 细节 | p.5 | 高度层场按物理高度线性插值，模式层用模式坐标；区域层超出 IFS 垂直范围时用最近兼容层——UWC-West 的 100 m 风用 IFS 10 m 风作背景 | 100 m ← 10 m | §残差怎么造 | — | 备份 16 | 已核对 |
| Sec 2d + Table 1 | 数据切分 | p.5–6 | "case" = 一段连续区域状态块（2–7 步，随产品原生频率），同一 case 不跨 split | 训练 5,000 case / 18,500 状态；验证 128 / 492；测试 96 / 368（每行 16 case） | §数据底座 | — | 备份 17 | 已逐行核对 |
| Table 1 | 表 | p.6 | 六个区域配置（MEPS forecast 1h×7、MEPS analysis 6h×2、AROME Arctic 6h×2、CERRA 6h×2、TITAN 1h×7、UWC-West 3h×3）的训练/验证/测试窗口与 case 数 | 总 case/状态：538/3,766、538/1,076、1,037/2,074、1,037/2,074、1,037/7,259、1,037/3,111 | §数据底座 | — | 备份 17 | 已逐行核对 |
| Sec 2e + Eq (2) | 空间压缩 | p.6 | 因子分场从原生网格投影到覆盖同域的 **100,000 节点三角网格**；网格从粗三角网出发，反复插入"最大内三角形质心"细化（Delaunay refinement），保留区域形状与连通性 | $F_{1,p}=E_p(\bar r_p B)\in\mathbb R^{100000\times 71}$ | §压缩 | `src-fig3-latent-mesh.png` | slide 7 | 已核对 |
| Fig 3 | 网格构造图 | p.7 / Sec 2e | 一个代表性区域域上潜空间网格的构造过程（粗网 → 逐步加密到 100,000 节点） | 100,000 节点 | §压缩 | `src-fig3-latent-mesh.png` | slide 7 | 已裁图，1416×598 |
| Sec 2f + Eq (3) | 降水变换 | p.7 | 降水不进大气 PCA：干点极多 + 长上尾使 PCA 被少数强事件支配；改为单通道空间场，先截负再 $\mathrm{tp}'=\log(1+\max\{\mathrm{tp},0\}/0.1)$ | 0.1 mm 尺度 | §降水为什么单飞 | fig4 | slide 8 | 已核对 |
| Eq (4)(5) | 湿度坐标 | p.7 | 比湿用饱和相对坐标 $h_{d,p}=\mathrm{logit}[\mathrm{clip}(q/(c_{d,p}q_{sat}),10^{-5},1-10^{-5})]$；$q_{sat}$ 用混合相 Buck 公式；$c_{d,p}=\max\{1.05,\,1.02\max_{\mathrm{train},d}(q_p/q_{sat})\}$ | MEPS 300/500/850/1000 hPa = **2.70 / 2.41 / 1.68 / 1.19**；UWC-West = **2.39 / 2.71 / 1.83 / 1.17** | §湿度物理一致性 | fig4 | 备份 18 | 已核对 |
| Eq (6) | 湿度头 | p.8 | 由重建的 $\hat T_p$ 与无约束 $\tilde q_p$ 得基线 $\tilde h_{d,p}$，小湿度头预测 $\Delta h_{d,p}$，再 $\hat q_p=c_{d,p}q_{sat}(\hat T_p,p)\,\mathrm{sigmoid}(\hat h_{d,p})$ | — | §湿度物理一致性 | — | 备份 18 | 已核对 |
| Sec 2f 配对约束 | 关键设计 | p.8 | 大气与降水 transport **必须用同一历史 case 的 analog**，以保持每个成员内部的配对 | — | §方法总览 | fig1 | slide 5 | 已核对 |
| Sec 3a 检索 | 机制 | p.8 | 每个全球态用 **32 个成分**（温度/风/气压/位势/湿度导出）描述，中心化并等方差缩放为 $e(x)$；欧氏距离取同区域同频率的 **64 近邻**；邻居数由 12/24/32/64 的小消融选定，32 与 64 差别很小 | 32 维、64 候选、消融 12/24/32/64 | §检索 | `src-fig4-analog-selection.png` | slide 6 | 已核对 |
| Fig 4 | 示意图 | p.9 / Sec 3a | 归一化描述子空间里的模拟选例：1,000 训练场（灰）、64 最近邻（绿）、当前 GLOB 上下文（蓝星）、选中的 4 个源（橙环，标 $F_0$ member 1–4）；图注自述"位置是示意，不代表真实 case 或采样分布" | — | §检索 | `src-fig4-analog-selection.png` | slide 6 | 已裁图（矢量图，整区渲染），1428×722 |
| Sec 3a ranker 选择规则 | 机制 | p.8 | target-free ranker 选 20 个不同源：最高分先选 → $e(x)$ 最近邻若不同则保留 → 其余按学习排序且不重复 | 64 → 20 | §检索 | fig2 | slide 6、备份 19 | 已核对 |
| Eq (7)(8) | flow matching | p.8 / Sec 3b | 直线插值 $F_t=(1-t)F_0+tF_1,\ t\sim U(0,1)$；$\mathcal L_{\mathrm{atm}}(\psi)=\mathbb E[\,\|u_\psi(F_t,t,c(x),s_p)-(F_1-F_0)\|_F^2/(NK)\,]$ | $N=100{,}000$、$K=71$ | §transport | fig3 | slide 7 | 已核对 |
| Eq (9) | 降水损失 | p.9 / Sec 3b | $\mathcal L_{\mathrm{tp}}=\mathcal L_{\mathrm{vel}}+0.20\,\mathcal L_{\mathrm{grad}}+1.0\,\mathcal L_{\mathrm{spec}}$；梯度项沿潜网格边比较速度差，谱项投到原生网格 stride-8 子集、去空间均值后比 2D 实傅里叶归一化 log-power | 权重 0.20 / 1.0 | §降水为什么单飞 | fig4 | 备份 18 | 已核对 |
| Eq (10) | 推理 ODE | p.9 / Sec 3b | $\mathrm dF/\mathrm dt=u_\psi(F,t,c(x),s_p),\ F(0)=F_0$，**20 步等步长 Heun**（二阶预测–校正）；选定 analog 后 transport 是**确定性**的，20 个不同历史残差提供集合多样性 | 20 Heun steps | §transport | fig3 | slide 7 | 已核对 |
| Sec 3b 骨干 | 架构 | p.8–9 | 速度模型用天气领域常见的 graph encoder–processor–decoder；**一套权重跨所有区域产品**，用"区域数据集嵌入 + 采样频率嵌入"区分；静态地形/土地覆盖场投影到每个数据集的 100,000 节点网格，同时喂给大气与降水 transport | — | §transport | fig1 | slide 5、7 | 已核对 |
| Sec 3c 解码器 | 架构 | p.10 | Anemoi `GraphTransformerBackwardMapper` 把 71 个 transport 后的因子从 100,000 节点映射回区域网格，每个原生点取**最近 3 个网格节点**；潜因子 + **15 个静态地表场**升到 256 通道，图映射器 **8 个注意力头、边分 4 块**处理；图输出叠加到"对 transport 后因子做逆 PCA 的固定线性重建"上；再串 4 个 depthwise 残差块（dilation **1, 2, 4, 8**）在原生网格上补投影损失的结构；decoder 输入含 dataset/频率/lead-time 嵌入、IDW4 全球背景、场可用性掩膜、该网格上的地形与土地覆盖；权重跨数据集共享，但图连接与插值算子随各区域网格 | **≈54 M 参数** | §重建 | `src-fig5-static-context.png` | slide 8 | 已核对 |
| Sec 3c 大气重建损失 | 训练 | p.10 | 场均衡的残差 MSE + 原生网格梯度损失 + 因子 2/4/8 下采样的多尺度误差 + log-Fourier 谱损失；湿度头额外用"饱和相对坐标"与"归一化物理比湿"两个等权 MSE | 4 类项 | §重建 | — | 备份 20 | 已核对 |
| Sec 3c 降水旁路 | 关键设计 | p.10 | **降水绕过大气 decoder**：单独 transport 的单通道残差用固定网格→原生插值返回；也试过专用降水 decoder 与联合 decoder，**都没有比固定插值带来明显提升，原因待查** | — | §降水为什么单飞 | fig4 | slide 8、备份 21 | 已核对 |
| Sec 4a 评测口径 | 口径 | p.10 | 报告端点分的 5 个区域配置 = MEPS 1h、MEPS 6h、AROME Arctic、CERRA、UWC-West；**TITAN 不进端点分**。降水/2 m 温度/地面气压用 80 case（每配置 16）；露点与两个 10 m 风分量用 64 case（CERRA 不提供这些场）。日期选取与观测降水无关；降水 CRPS 先在所有原生网格点（含干点）上平均，再对 case 等权 | 80 / 64 case | §口径与坑 | — | slide 9 | 已核对 |
| Eq (11)(12) | 指标 | p.10–11 | 逐点集合标准差（除数 $M$）取域内 RMS 得 $S_c^2$，集合均方根误差 $E_c^2$；合并 spread–skill $\mathrm{SSR}=\sqrt{(M+1)/(M-1)}\sqrt{(\sum_c S_c^2)(\sum_c E_c^2)}$，$M=20$；1 为可交换集合参考值 | 有限样本校正因子 | §指标底座 | — | 备份 15 | 已核对 |
| Fig 5 | 静态场图 | p.11 / Sec 4a | 一个欧洲区域网格上的高分辨率静态上下文：高程与地形粗糙度来自 30 m Continental Europe DTM 重采样到 500 m + 30 弧秒 ETOPO 2022；土地覆盖分数来自 300 m ECOCLIMAP-SG | 30 m→500 m、30″、300 m | §重建 | `src-fig5-static-context.png` | slide 8 | 已裁图，1416×736 |
| Sec 4a 结构指标口径 | 口径 | p.11 | SSIM 比局部强度/对比/结构；"high-pass SSIM"先减掉 4 网格尺度高斯平滑背景；LSD 改成 2D 径向平均谱的窗功率谱 RMS 差（dB）。CRPS/RMSE/spread–skill 用全部有效原生点；**结构类诊断只保留每第 $s$ 行/列，$s$ 是使最长网格轴 ≤512 格的最小整数**，目标与所有成员用同一批格子 | 512 格上限 | §口径与坑 | — | 备份 15 | 已核对 |
| Sec 4a bootstrap | 统计 | p.11–12 | 10,000 次重采样：每次从每个区域配置内有放回抽 16 case（→ 80 或 64），取前后值算配对变化；spread–skill 是**非线性比值**，每次重算完整有限样本校正合并比再取"距 1 的绝对距离"的减少，**不是逐 case 比值变化的均值**。95% CI = 第 2.5/97.5 百分位 | 10,000 次 | §口径与坑 | — | slide 9、备份 15 | 已核对 |
| Sec 4b 降水诊断 | 指标 | p.12 | 湿事件概率 = 超过 0.1 mm 的成员比例；用 Brier、可靠性图、逐 case 湿频绝对偏差；FSS 阈值 0.1/1/5/10 mm × 邻域 10/25/50/100/200 km；RMSE 量毫米 amplitude 且对位移敏感（double penalty）；降水 SSIM 先做 $\log(1+x)$ | 4 阈值 × 5 邻域 | §指标底座 | — | 备份 15 | 已核对 |
| Eq (13)(14) | Phase-F | p.12 | $R=\mathcal F_2\{w(r-\bar r)\},\ M=\mathcal F_2\{w(m-\bar m)\}$；Phase-F 取覆盖 4–128 诊断格的傅里叶单元的 $\mathrm{Re}\sum R_kM_k$ 除以模长乘积（下限 $10^{-20}$）；复系数保留结构位置与朝向信息，该频带无能量的比较记 0 | 4–128 格 | §自定义指标 | fig2 | 备份 15 | 已核对 |
| Eq (15) | Event-F | p.12 | 取目标能量最大的至多 3 个可重叠方窗做能量加权 Phase-F；窗边长 = 短边的 30%，夹在 64–192 格之间，相邻窗重叠一半宽度；干目标用全域 | 3 窗、30%、64–192 | §自定义指标 | — | 备份 15 | 已核对 |
| Eq (16)(17) | spectral-CV | p.12–13 | $C^f_b=\mathrm{sd}_\theta(P^f_{b,\theta})/\mathrm{mean}_\theta(P^f_{b,\theta})$，30 个波长带（5–200 km）× 18 个 10° 方向扇区（一个共轭半平面）；$S_{CV}=\exp\{-[(1/\lvert B\rvert)\sum_b(\log(1+C^m_b)-\log(1+C^r_b))^2]^{1/2}\}$；作者自述"比较随尺度的各向异性与方向纹理，但通常不保留特征的位置或移动" | 30 × 18 | §自定义指标 | — | 备份 15 | 已核对 |
| Sec 5a + Table 2 | 主结果 | p.13 | 同一批检索 analog 构造的三种 20 成员集合的 6 h 降水 CRPS 三段分解 | MEPS 1h 0.54/0.30/0.25；MEPS 6h 0.52/0.35/0.28；AROME Arctic 0.22/0.16/0.13；CERRA 0.40/0.27/0.22；UWC West 0.56/0.44/0.36；**全部降水 case 0.45/0.30/0.25** | §三段分解 | fig2 | slide 9 | 已逐行核对 |
| Sec 5a 正文口径 | 口径 | p.13 | 用当前全球背景把 CRPS 从 0.45 降到 0.30（约 1/3）；transport 再降到 0.25，比未 transport 残差集合低约 **19%**、比原始历史 analog 低约 **45%**；五个数据集排序一致，两次相邻改善的配对 CI 都不含 0 | 19%、45% | §三段分解 | — | slide 9 | 已核对 |
| Table 3 | 主表 | p.14 | transport 前后降水分数（同 80 case），末列"有利变化"，粗体 = 配对区间不含 0 | CRPS 0.303→0.247（+0.056 [0.051,0.061]）；集合均值 RMSE 1.398→1.060（+0.338 [0.273,0.414]）；**单成员 RMSE 2.450→1.356（+1.094 [0.923,1.287]）**；SSIM 0.459→0.544（+0.085）；high-pass SSIM 0.349→0.437（+0.087）；Event-F 0.678→0.685（+0.007 [−0.008,0.022]）；**Phase-F 0.545→0.539（−0.006 [−0.016,0.005]）**；CV 0.825→0.827（+0.002 [−0.001,0.005]）；LSD 6.646→4.485 dB（+2.161 [1.694,2.636]） | §成员级增益、§边界 | fig2 | slide 10 | 已逐行核对 |
| Sec 5b 个例 | 定性 | p.14–15 | UWC West 个例含丹麦以西气旋与自中欧北伸的窄对流带；transport 成员保住气旋尺度环流与连通降水结构，同时改变雨带位置与强度；**Member 3 视觉上最贴近弯曲雨幕与窄对流带** | — | §个例 | `src-fig6-uwc-case.png` | slide 13 | 已裁图：内嵌栅格仅 695 px，改为两条 3× 页面条带（重叠 40 pt 逐像素对齐，误差 0）拼成 1376×642 |
| Fig 6 | 个例图 | p.15 | 2023-08-12 1800 UTC UWC West 验证个例：上行 IDW4 IFS 背景 / 区域目标 / 四个成员均值 / 集合离散度，下行这四个 transport 后的成员（6 h 降水） | 4 个成员 | §个例 | `src-fig6-uwc-case.png` | slide 13 | 已裁图 |
| Fig 7 | 双域个例 | p.15 | (a) AROME Arctic 2 m 露点 2023-12-21 0000 UTC（北欧海上丝状结构、斯瓦尔巴周边更锐梯度）；(b) MEPS 10 m 经向风 2023-10-05 2300 UTC（锋面、海岸、地形相关变率）；每格显示 IDW4 背景 / 区域目标 / 一个 transport 成员 / 集合均值，同一物理色标 | 同一套 transport + decoder 权重 | §个例 | `src-fig7-two-grids.png` | slide 13 | 已裁图，1416×825 |
| Table 4 | 上表面变量 | p.16 | transport 后地表变量分数变化（上半：集合 CRPS / 集合均值 RMSE / 单成员 RMSE；下半：target-free member 0 的 SSIM / high-pass SSIM / LSD） | 2 t +0.0140/+0.0233/+0.0381；2 d +0.0098/+0.0168/+0.0853；10 u +0.0145/+0.0213/+0.0251；10 v +0.0139/+0.0196/+0.0167；**地面气压 −0.0068/−0.0052/−0.0237（三项全退）**；member 0：2 t SSIM −0.0008、high-pass −0.0117、LSD +0.0454；2 d −0.0003/−0.0086/+0.1582；10 u +0.0022/−0.0023/+0.1998；10 v +0.0003/−0.0023/+0.2450；气压 −0.0008/−0.0126/+0.0052 | §边界 | — | slide 11、备份 18 | 已逐行核对 |
| Table 5 | spread–skill | p.16 | 有限集合校正的合并 spread–skill 前后值（参考值 1） | 2 t 0.931→0.928（−0.003）；2 d 1.035→0.979（+0.014）；10 u 0.990→0.998（+0.008）；10 v 0.980→0.994（+0.014）；**地面气压 0.365→0.384（+0.019 [0.015,0.023]）**；**6 h 降水 2.029→0.818（+0.847 [0.639,1.025]）** | §校准 | fig2 | slide 10、11 | 已逐行核对 |
| Sec 5c 离散度与降水发生 | 结果 | p.16 | 露点与两风分量 spread–skill 前后都接近 1，温度轻微欠散；**地面气压尽管向 1 移动仍强欠散**；降水当前背景集合离散度过大，transport 把它大幅拉近参考值但留下一些欠散。transport 在**每个**区域数据集都改善 >0.1 mm 的降水概率：Brier 与湿频绝对偏差都下降，**transport 湿频率 0.326 vs 区域目标 0.325** | 0.326 / 0.325 | §校准 | `src-fig8-reliability.png` | slide 10 | 已核对 |
| Fig 8 | 可靠性图 | p.17 | 20 成员 >0.1 mm 降水概率的可靠性（测试集，先在各区域数据集内分组再等权），虚线对角 = 完美可靠 | 两条曲线 + ideal | §校准 | `src-fig8-reliability.png` | slide 10 | 已裁图，936×645 |
| Sec 6 受控基准 | 实验设计 | p.17 | 单域（MEPS）实验与上面的多域评估分开：源消融用**同架构同训练预算、分别训练**的 flow-matching 模型，源分别为 matched historical residuals / randomly selected historical residuals / Gaussian noise；再与等尺寸 CorrDiff-like（**CorrDiff-mini**）和 full-grid EDM 对比；这些扩散基线从**高斯噪声逐步去噪**生成区域细节，而不是 transport 检索到的残差；完整设置与评测协议见 Miralles (2026)；该文还对比了在欧盟中部数据上训练的已发布 CorrDiff checkpoint（NVIDIA 2026） | — | §源消融 | fig2 | slide 12 | 已核对 |
| Sec 6 结论句 | 结果 | p.17 | matched analog transport 在 RMSE / CRPS / variogram error / spectral error 上都优于 Gaussian-initialized transport；相对随机历史源也提升点评分；**transport 又优于直接解码 matched analog** → 增益同时依赖检索到的初始化和其后的 transport。CorrDiff-mini 的大气 RMSE 与逐成员谱误差更低，而 analog transport 的降水 RMSE 更低、常更接近目标 variogram → **度量依赖的强弱 + 质量–成本折衷**；与原生网格扩散基线不同，analog 系统在压缩潜表示里做重复生成更新，最后才重建到原生网格。所有基准模型都只在这个单一区域域上训练 | — | §源消融、§对比扩散 | `src-fig10-diffusion-compare.png` | slide 12 | 已核对 |
| Fig 9 | 源消融图 | p.18 | 五条件（Gaussian + transport / Random historical + transport / Raw matched analog / Matched analog + transport / Covariance-matched + transport）× 四指标（RMSE、CRPS、归一化 variogram 误差、谱 LSD dB）差值，正值偏向 matched analog + transport，误差棒为配对区间 | 读图（见缺口 3） | §源消融 | `src-fig9-source-ablation.png` | slide 12 | 已裁图，1416×957 |
| Fig 10 | 扩散对比 | p.19 | analog transport vs CorrDiff-mini vs full-grid EDM 的单域对比；正值表示 analog transport 误差更低；须为配对 95% case-bootstrap 区间 | — | §对比扩散 | `src-fig10-diffusion-compare.png` | 备份 19 | 已裁图，1416×1065 |
| Sec 7a + Table 6 | 训练成本 | p.17–18 | 选定的 one-to-one 多域模型完整实测分配 | 大气 transport 32 GPU / 10 h 07 min / **324**；降水 transport 32 / 6 h 53 min / **220**；decoder 基础阶段 260 / 7 h 34 min / **1,969**；decoder 局部精修 256 / 5 h 11 min / **1,325**；湿度头 64 / 2 min / **1.8**；target-free analog ranker 1 / 9 min / **0.2**；bank/PCA/索引 仅 CPU / 0；**整链 29 h 56 min ≈ 3,840 GPU-h**（NVIDIA A100） | §成本 | — | slide 12、备份 20 | 已逐行核对 |
| Sec 7a 对比句 | 成本 | p.19 | 已发表的四场台湾 CorrDiff 实验（单区域域）用 21,504 GPU-hours（Mardani et al. 2025）；AnaMorph 完整多域链约为该**报告值的 18%**，同时产出跨多个区域配置的多层大气与降水集合。作者自己加限定："这是跨不同硬件、任务与输出集的原始 GPU 小时比较" | 18%、21,504 | §成本 | — | slide 12 | 已核对 |
| Sec 7b + Table 7 | 时序实验成本 | p.20 | 附录 C 的历史条件化与序列模型各自的大气/降水 transport 训练成本（复用多域潜表示与原生网格 decoder），**与 ≈3,840 GPU-h 分开计** | 2→1：652.6 + 528.8 = 1,181.4；3→1：904.8 + 757.6 = 1,662.4；3→3：1,578.2 + 942.5 = 2,520.6；合计 3,135.5 + 2,228.9 = **5,364.5** | §成本 | — | 备份 20 | 已逐行核对 |
| Sec 7c 推理成本 | 成本 | p.19–20 | 20 成员集合在**一张 A100** 上需 **2 min 45 s – 5 min**（随区域网格大小）；每个区域配置一张卡可让六个配置并发，**4 min 52 s**；重复 flow 更新在 100,000 节点潜空间上做，每成员只做一次原生网格重建 | 2′45″–5′、4′52″、6 配置 | §成本 | — | slide 12 | 已核对 |
| Sec 8 结论 | 结论 | p.20–21 | 自述贡献与四条局限：地面气压 amplitude 分数轻微退步且集合仍强欠散；transport 后降水集合也欠散、秩直方图非均匀 → 显式校准阶段是自然的下一步；target-free 大气成员 SSIM 几乎不变而 high-pass SSIM 小幅下降；加输入历史在被测配置里不改善匹配端点，三输出个例尚未做 lead-dependent 评分；有限的归档也界定了可用天气型范围；下一步是把 AnaMorph 套到 IFS ENS / AIFS 的每个全球成员上，合并"全球预报不确定性"与"历史 analog 的区域变率"两个来源 | — | §边界、§带走的东西 | — | slide 11、14 | 已核对 |
| 致谢 / 作者贡献 / 数据可得性 | 元信息 | p.21 | Destination Earth **DE_376**（Configurable Regional AI Modelling Capability）提供区域数据访问；挪威气象局资助；Manuel Carrer 提供科学反馈与 Anemoi CERRA 基准推理；实现见 anemoi-core downscaling transport 分支；实验脚本仓库见上（当前 404）；派生源库与权重需向作者索取 | commit `0050fcd…`、`807871a…` | §元信息与可复现性 | — | 未上页 | 已核对 |
| Appendix A | 训练细节 | p.22 | AdamW，lr **1.5×10⁻⁵**，500 步 warm-up，$\beta=(0.9,0.95)$，weight decay 0.1，数值容差 $10^{-7}$；每 250 步验证一次；一个模型副本每步吃**一整个 100,000 节点轨迹样本**，梯度在分布式副本间平均；**每个报告的端点集合都用 20 步 Heun 采样**；训练采样在区域数据集与采样频率之间做均衡（Salihi et al. 2026），缺失目标通过 Anemoi 的 imputer 从损失中排除；降水的梯度损失沿潜网格边评估，谱项投到原生网格 stride-8 子集 | — | §训练配置 | — | 备份 20 | 已核对 |
| Appendix B.a | 成员评估 | p.22–23 | 图注式说明：Member 3 给出最清晰的平流雨幕与窄对流带，但**并没有在 RMSE/LSD/CV 上排第一**；CV 能识别同样不均匀的降水场却认不出结构是否在正确位置；图 B1 按 Phase-F 降序排列（作者认为这是被测指标中**唯一**在 Fig 6 个例上把 Member 3 排为最接近区域目标的）。所有诊断都依赖区域目标场、只能用于验证；被检查的个例中**没有任何单一诊断给出气象真实性的令人满意排序**。推理时区域目标不可得 → ranker 只在 transport **之前**挑历史源候选，其分数是残差一致性的代理，不是生成成员视觉质量的验证度量 | — | §成员排序为什么难 | `src-figB1-member-ranking.png` | slide 6、备份 19 | 已核对 |
| ranker 结构 | 机制 | p.22 | 结合全局描述子 $e(x)$ 与从当前上下文 $c(x)$ 及归档候选上采样的稀疏大气/降水值；**1.28 M 参数双编码器 MLP**；query 编码器接收 $e(x)$ + 在固定 **128 个网格节点**上从 $c(x)$ 抽的 16 个大气因子与降水；第二编码器接收历史描述子与同一批节点上存储的大气/降水残差；两个两层 MLP 把 query 与每个候选映到 **256 维**，缩放点积给出排序分 | 1.28 M、128 节点、16 因子、256 维 | §检索 | fig3 | 备份 19 | 已核对 |
| Eq (B1) + ranker 训练 | 公式 | p.23 | 对 64 个 analog 候选，在同一 128 节点/16 因子（有降水时含降水坐标）上算归档残差与真实区域残差的 RMS 距离 $d_i$，软目标 $\pi_i=\exp(-d_i/0.15)/\sum_{j=1}^{64}\exp(-d_j/0.15)$，用 **64 类交叉熵**拟合。推理只需当前全球态 + 训练归档。**用 ranker 后第一名候选的平均残差距离比只用 $e(x)$ 检索下降约 20%**。局限：ranker 对所有大气变量给联合分，不显式奖励降水的相位或位置；未来可用"大气残差距离 + Phase-F/Event-F/FSS"组合定义软目标 | $\tau=0.15$、64 类、−20% | §检索 | fig3 | 备份 19 | 已核对 |
| Appendix C.a | 实验设置 | p.24 | 三个任务训练相同步数：1-to-1 只给当前全球态；2-to-1 / 3-to-1 各多给 1 或 2 个前置全球态与对应 analog 历史，预测同一端点；偏移随数据集采样频率（1 h 数据 $( -2,-1,0)$ h、UWC West $(-6,-3,0)$ h、6 h 数据 $(-12,-6,0)$ h），**时刻 0 不提供区域场**。三者都用 20,000 更新、20 成员、20 Heun 步、同一 decoder 与同一测试端点。另有独立 3-to-3 实验在原生频率上生成三个未来区域态，每成员从同一历史 analog 的三张连续高分辨率态出发，query 在每个未来输出时刻用可得的全球预报做条件，不提供任何未来区域场，损失里加一阶/二阶差分项鼓励物理 lead 间隔上的连贯演化 | 20,000 更新、偏移表 | §历史条件化 | — | 备份 22 | 已核对 |
| Fig C1 | 图 | p.24 | 五个含降水的区域配置里，历史场 / 当前背景重建 / transport 后三线的降水 CRPS；每面板内三点比较单态与两个紧凑历史条件化分支；竖棒为按完整 case 重采样的 95% CI，越低越好。作者指出蓝/橙/绿三线间距在各产品间稳定 → analog 供组织化区域结构、当前背景重建对齐大尺度态、transport 再做 case 依赖修正 | — | §三段分解、§历史条件化 | `src-figC1-history-crps.png` | 备份 22 | 已裁图，1416×408 |
| Table C1 | 表 | p.25 | 各任务平均降水 CRPS | 1→1：0.45 / 0.30 / **0.25**；2→1：0.45 / 0.30 / 0.28；3→1：0.45 / 0.30 / 0.28 | §历史条件化 | — | 备份 22 | 已逐行核对 |
| Sec C.b | 结果 | p.24–25 | 两个紧凑历史条件化模型保住了"当前背景重建 + transport"的收益，但最终集合 CRPS 比单态模型**高约 12%**；对每个含降水的区域数据集单态系统都最好 → 在这些配置里**额外输入历史不改善匹配端点**。FSS 在所有空间尺度上给出同一排序（Fig C2）→ 附加输入态没有产生更聚焦的端点集合 | ≈12% | §历史条件化 | `src-figC2-fss.png` | 备份 22 | 已核对 |
| Fig C2 | 图 | p.25 | 四个降水阈值 × 五个邻域尺度的集合概率 FSS，跨五个含降水区域配置平均，越高越好；图例 one to one matched / two to one / three to one | 0.1/1/5/10 mm × 10–200 km | §历史条件化 | `src-figC2-fss.png` | 备份 22 | 已裁图，1416×375 |
| Sec C.c + Fig C3 | 定性扩展 | p.25–26 | 3-to-3 模型用历史高分辨率 analog 序列 + 每个输出时刻可得的全球预报，生成三个未来区域态。Fig C3 跟踪一个 UWC West 成员在 +3/+6/+9 h 的演变：气旋与锋面降水随风场演变，输出在区域网格上保持连续。**作者明确写：这是被挑选的示意成员，lead-dependent skill 未在此评估** | +3/+6/+9 h | §历史条件化 | `src-figC3-rollout.png` | 备份 22 | 已裁图，1416×666 |
| References | 文献族谱 | p.27–29 | 关键上游：stochastic interpolants（Albergo 2024/2025）、flow matching（Lipman 2023）、analog ensemble（Delle Monache 2013）、retrieval-augmented diffusion（Blattmann 2022）、KNN-Diffusion（Sheynin 2023）、CorrDiff（Mardani 2025）、Anemoi-D2（Dumont Le Brazidec 2026）、GraphCast（Lam 2022）、stretch-grid（Nipen 2024 / Nordhagen 2025）、CRPS 严格proper（Gneiting & Raftery 2007）、spread–skill（Leutbecher & Palmer 2008；Fortin 2014）、SSIM（Wang 2004）、LSD（Gray & Markel 1976）、FSS（Roberts & Lean 2008）、Buck 1981、Heun（Hairer 1993） | — | §来源 | — | 课后附录 | 已核对 |

### 清点缺口（诚实记录，不用替代图伪造）

1. **Fig 4 是矢量图**（页面无嵌入 raster），本材料按整区渲染裁取（`regionImage`，p.9 顶部至图注上沿），已目视确认图例、四个橙环、蓝星、坐标轴与轴标签完整、无正文残边。作者自己在图注里写明"位置是示意，不代表真实 case 或采样分布"——所以**不能把它当作实测散点图来讲**。
2. **模型容量只给了两个数**：mesh-to-grid 大气 decoder ≈54 M 参数、ranker 1.28 M 参数。**速度模型（transport 骨干）的参数量、层数、隐藏维、图粗细化/加密比例、训练 batch size 与更新步数（除附录 C 的 20,000 之外）正文均未给出** → 记 `未确认`。
3. **Fig 9 / Fig 10 的柱值论文没有以数字形式给出**（正文只给定性排序与"positive favours matched analog + transport"的轴说明）。本材料若出现具体柱高，一律标为**讲者读图估计**，不作为论文数值；可复算的只有 Table 2/3/4/5/6/7/C1 的表内数字。
4. **CERRA 不提供露点与 10 m 风**（p.10：这两个变量用 64 case 正是因为 CERRA 缺这些场）。但 Table 1 又列 CERRA 的 1,037 case / 2,074 状态用于训练与验证——**"哪些变量在哪些数据集上参与训练"的完整矩阵正文没有列出** → 记 `未确认`。
5. **Table 4 的下半部分口径是 "target-free member 0"**，即只用第 0 号成员算结构分数，与上半部分的集合分数不同口径；MD/PPT 引用时必须分开标注，不能混着念。
6. **CorrDiff-mini 与 full-grid EDM 的具体配置、训练预算数值**本篇未给（推给 Miralles 2026 workshop 论文，本仓库未下载该文）→ 标 `[外部补充]`/`未确认`。
7. **实验脚本仓库当前 404**（`OpheliaMiralles/downscaling_flowmatch_transport`），权重与派生源库需向作者索取 → 本材料的"可复现性"结论只能建立在 anemoi-core 分支可读 + 论文正文描述之上。
8. **TITAN 完全不进端点评分**，只在训练里出现；正文没有给 TITAN 单独的任何分数 → 讲跨域泛化时不能说"六个数据集都评了"。
9. **Fig 6 与 Fig B1 是整幅内嵌栅格**（PDF 内嵌位图 695 px 宽，约 109 dpi）。PDF 导出器对"完全包含内嵌图的裁取区"直接返回原生位图，对"只覆盖一部分的裁取区"才按 3× 重绘。本材料把这两张图各切成若干条带（每条带都越过位图边界）分别按 3× 渲染，再按条带重叠区逐像素对齐（平均绝对差 0.000）拼回整图。**代价要讲清楚**：地图像素本身仍是原生 695 px 的重采样，变清晰的是标题、坐标轴、色标刻度这些矢量文字与线框；所以这两张图只能证明"结构长什么样"，不能当作可放大的数值来源。

## 论证图

| Claim ID | 核心主张（可证伪） | 证据等级 | 证据锚点（PDF 页 / Sec / Fig / Table / Eq） | 能证明什么 | 不能证明 / 结论边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 把生成模型的**源分布**从高斯噪声换成"检索到的完整历史区域残差"，在同架构同训练预算下确实带来额外技巧，而不只是省了采样步数 | 直接证据 | Fig 9（p.18）+ Sec 6（p.17）：Gaussian / random historical / matched analog 三种源用**分别训练**的同架构同预算 transport | RMSE、CRPS、variogram 误差、谱 LSD 四项上 matched analog + transport 都优于 Gaussian-initialized transport；且 transport 优于"直接解码 matched analog" → 增益同时来自初始化与后续 transport | 只在 **MEPS 单域**这一套协议下测；该协议本身推给 Miralles (2026)；未测"更多采样步数的高斯基线"是否追平；未测跨域迁移 | §源消融 | slide 12（主线） |
| C2 | 多域主实验里最大的降水收益来自**把历史残差重新贴回当前全球背景**，learned transport 是第二层、更小的修正 | 直接证据 | Table 2（p.13）三段 0.45 → 0.30 → 0.25；Sec 5a（p.13）；Fig C1（p.24）蓝/橙/绿三线跨五个配置排序稳定 | 背景重建贡献 −0.15 CRPS（约 1/3），transport 再贡献 −0.05（约 19%）；两次改善的配对 CI 都不含 0，且五个区域数据集排序一致 | 三段用的是**同一批检索 analog**，所以这是"同一批源的不同处理"对照；不能推广成"任何 transport 都只有二阶价值"；也不能拆出"检索本身值多少"（那要靠 random/Gaussian 源对照，即 C1） | §三段分解 | slide 9（主线） |
| C3 | transport 的收益主要落在**单个成员**上，集合平均只保留一部分 | 直接证据 | Table 3（p.14）：单成员 RMSE −45%、集合均值 RMSE −24%、CRPS −19%（同一 80 case） | 成员级误差改善幅度显著大于集合均值 → 成员变"更像真实天气"而不是被抹平 | 三个数字来自同一对照的不同指标，**不是三次独立实验**；作者没有做"只用 1 个成员 vs 只用 20 个成员"的技巧–成本曲线；未报告逐 lead-time 分解 | §成员级增益 | slide 10（主线） |
| C4 | transport 让降水**发生概率**更可靠，且改善出现在每一个区域配置 | 直接证据 | Sec 5c（p.16）：Brier 与湿频绝对偏差都下降，transport 湿频率 0.326 vs 目标 0.325；Fig 8（p.17）可靠性曲线明显更贴对角线；Table 5（p.16）6 h 降水 spread–skill 2.029 → 0.818 | 当前背景 analog 集合降水**离散度过大**，transport 把它拉回参考值 1 附近（CI [+0.639, +1.025] 不含 0） | 0.818 意味着**过冲成欠散**，作者也写"留下一些欠散"；秩直方图仍非均匀；降水集合仍需要显式校准（作者列为下一步）；可靠性图按"数据集内分组再等权"聚合，不是逐 lead-time | §校准 | slide 10（主线） |
| C5 | **一套 transport + decoder 权重**能跨不同几何、分辨率、采样频率的区域产品给出内部一致的场（结构跟海岸线/地形/系统边界走，且风场与降水场互相一致） | 间接证据 | Sec 5b（p.14）、Fig 6（p.15）、Fig 7（p.15）、Table 2（p.13）五域排序一致、Sec 3c 的 dataset/频率嵌入 | 定性个例显示成员是"完整天气态"；定量上五个配置都同向改善 | **这是 case study 而非统计证据**；作者明确写 "transfer to unseen regional grids is not evaluated here"（p.3），所有域都参与过训练 → 只能说"共享权重在见过的域上不退化"，不能说"零样本迁移" | §个例 | slide 13（主线，标清证据等级） |
| C6 | 地面气压是**明确的失败面**：transport 后三项幅度分数全部变差，集合仍强欠散 | 直接证据（负向） | Table 4（p.16）气压行 −0.0068 / −0.0052 / −0.0237（CI 均不含 0）；Table 5（p.16）0.365 → 0.384；Sec 8（p.20）自述局限 | 幅度退步与欠散都是统计显著的，作者没有掩盖 | 未报告**为什么**（未做归因实验）；未报告是否可用后处理校准修掉；气压的 SSIM 类变化极小（−0.0008 / −0.0126），所以问题主要在振幅与离散度而非纹理 | §边界 | slide 11（主线） |
| C7 | transport **没有**显著改善降水的"位置/相位"类指标 | 直接证据（负向） | Table 3（p.14）Phase-F −0.006 [−0.016, 0.005]、Event-F +0.007 [−0.008, 0.022]、CV +0.002 [−0.001, 0.005]；Sec 5a 末段（p.13–14）解释 | 三个自定义位置/纹理指标的配对区间都含 0，Phase-F 甚至略负 → "振幅与谱分布变好"不等于"雨带放对了地方" | 这三个指标是**本篇自定义**诊断（作者称 roughly inspired by Miralles 2026b 的 Fourier Correlation loss），没有第三方验证其判别力；作者自己说"这也解释了为什么在没有区域目标时最难挑出最有用的成员" | §边界 | slide 11（主线） |
| C8 | 完整多域系统的训练与推理成本**落在业务可接受区间**：整链 ≈3,840 A100 GPU-h / 29 h 56 min 墙钟，20 成员单卡 <5 min，六域并发 4 min 52 s | 直接证据 | Table 6（p.18）、Sec 7c（p.19–20）、Abstract（p.1） | 成本结构清楚：decoder 两阶段占 3,294 / 3,840 ≈ 86%，transport 只占 544；推理瓶颈在原生网格重建次数而非 flow 步数 | 与 CorrDiff 的 21,504 GPU-h 比是**跨硬件/任务/输出集的原始 GPU 小时比较**（作者自加限定）；未报能耗、单价、端到端业务链路延迟；附录 C 的 5,364.5 GPU-h 是**另算**的，不能与 3,840 相加当作"AnaMorph 的总成本" | §成本 | slide 12（主线） |
| C9 | 增加输入历史（2 或 3 个前置全球态 + 对应 analog 历史）**不改善**匹配端点 | 直接证据 | Table C1（p.25）0.25 vs 0.28 vs 0.28；Sec C.b（p.24–25）"约高 12%"；Fig C2（p.25）FSS 同序 | 在两个紧凑历史条件化分支上，单态系统在**每个**含降水数据集都最好；FSS 在所有阈值与邻域尺度上排序一致 | 只测了"紧凑"历史条件化（1–2 个额外态），不是任意长历史；3-to-3 序列实验**没有做 lead-dependent 评分**（作者声明），所以"历史无用"不能推广到轨迹任务 | §历史条件化 | 备份 22 |
| C10 | target-free ranker 的作用是**在 transport 之前挑历史源**，不是"挑出最好的生成成员"；且没有任何单一验证指标能给出令人满意的成员排序 | 直接证据 | Appendix B.a（p.22–23）：Member 3 视觉最好却没在 RMSE/LSD/CV 上排第一；Fig B1（p.23）按 Phase-F 降序；Eq (B1)（p.23）；ranker 使第一名候选平均残差距离降约 20% | ranker 的分数是"残差一致性代理"，与生成成员的视觉质量是两件事；作者列出全部诊断都依赖区域目标场，推理时不可得 | "约 20%"没有给 CI 与样本量；ranker 对所有大气变量给**联合分**，不显式奖励降水相位/位置（作者自述并给出未来改法）；单靠 $e(x)$ 检索的对照没有报具体数字 | §检索 + §成员排序为什么难 | slide 6（主线，只讲"挑源不挑成员"）+ 备份 19 |
| C11 | 降水必须**绕开大气 PCA 与大气 decoder**（单独单通道 transport + 固定插值），因为它的统计特性与大气变量不同 | 直接证据（含负结果） | Sec 2f（p.6–7）：干点极多 + 长上尾使 PCA 被少数强事件支配；Sec 3c（p.10）：专用降水 decoder 与联合 decoder 都没比固定插值带来明显提升，"原因待查" | 这是一个被消融支持的设计选择，且作者诚实报告了**没起作用的两个替代方案** | 没有给出"如果把降水放进 PCA 会掉多少"的定量对照；"原因待查"= 机制未解释，讲的时候要按未解问题处理 | §降水为什么单飞 | slide 8（主线） |
| C12 | 该工作可迁移的方法论是"把生成模型的源分布换成经验检索分布"，与 retrieval-augmented diffusion / KNN-Diffusion 同族，但用在**连续场 + 集合**上 | 讲者推断 + 外部补充 | Sec 1（p.2）自述与 Blattmann 2022 / Sheynin 2023 的区别（"作为条件/记忆" vs "作为初始状态"）；外部文献 | 说明为什么值得在组会讲：这是"检索 × 生成"在科学场数据上的一次可复用范式 | 不是论文的量化主张；跨领域优劣没有对照实验支撑 | §带走的东西 | slide 14（主线，明确标"讲者观点"） |

## 论文类型路由

**主导类型：新机制/新模块**

改写的是生成模型的源分布 —— 从"高斯噪声起步去噪"改为"检索到的完整历史残差起步做确定性 transport"。

**次导类型：系统/效率**（一套权重跨 5 个异构区域网格 + 3 种采样频率；3,840 GPU-h 训练链与单卡 <5 min 的推理账）。

**路由理由**：原文自述依据 —— Sec 1 直接把核心思想写成一句话 —— "The key idea of the proposed stochastic model is to start the generation from a historically observed regional weather pattern"（p.2）；Sec 6 专门为这一句话设计了**同架构同训练预算的源分布消融**（Fig 9），这是新机制类论文最典型的"干预 → 对照 → 指标"闭环；Abstract 与 Sec 7 的成本数字（≈3,840 GPU-h、<5 min）与"跨异构网格共享权重"则构成次导的系统线。架构本身（graph encoder–processor–decoder、Anemoi 的 backward mapper、Delaunay 网格）都是既有组件的组合，论文没有为它们做单独消融，因此**不能**按"新架构"路由；也没有新数据集/新任务，不按 benchmark 路由。

**按此路由采用的故事线**：失败现场（全球预报抹平区域结构 + 标准扩散要从噪声里"无中生有"造出千米级细节）→ 机制改写（检索完整历史残差当 $F_0$，潜空间确定性 flow，原生网格重建补静态下垫面）→ 证据（C1 源消融 + C2 三段分解 + C3 成员级增益 + C4 校准）→ 边界（C6 气压退步、C7 位置指标不显著、C5 未见网格未测、C11 降水旁路的"原因待查"）→ 成本账（C8）。

**不强凑的东西**：本篇没有"模块 F1/F2/F3 → 逐模块消融增益"的完整账（只有源分布消融与两个失败替代方案），所以不编造逐模块增益表；同理不写"三阶段课程"一类论文里没有的训练策略。

**证据入口**：Fig 1（p.3，五步总览）→ Fig 4（p.9，检索示意）→ Eq (7)(8)(10)（p.8–9，transport 本体）→ Fig 3 + Fig 5（p.7、p.11，潜网格与静态上下文）→ Table 2（p.13，三段分解）→ Table 3 + Table 5（p.14、p.16，成员级增益与校准）→ Fig 9（p.18，受控源消融）→ Table 4（p.16，负结果）→ Table 6（p.18，成本）。

## 费曼备课蓝图

### 概念底座卡

1. **降尺度（downscaling）与"残差"**
   日常动作：拿一张全国地图，想看出你家那条街的积水，得"补细节"。
   论文术语：从全球场（IFS N320 ≈ 31 km）生成区域高分辨率场（5.5 km 甚至更细）叫降尺度；**残差 = 区域高分辨率场 − 全球场插值到该区域网格后的背景**（`[论文原文]` Sec 1、Sec 2c）。
   在本篇里：模型不直接预报区域场，而是**生成残差再贴回背景**。所有集合的起点都是"当前全球背景 + 某个历史残差"。
   最小例子：CERRA 某时刻 2 m 温度 288.0 K，IFS 插值到同一点是 285.5 K，则残差 = +2.5 K；本篇生成的是这个 +2.5 K，而不是 288.0 K。
   来源：`[论文原文]` Sec 2c（IDW4 背景定义）、Sec 2a（"Both corrections are added to their current global backgrounds"）。

2. **IDW4 = 反距离平方加权、取最近 4 点**
   日常动作：查不到某个点的值，就找离它最近的 4 个已知点，越近的说话声音越大。
   论文术语：在球面 N320 网格上取最近 4 个点、按**弦长平方倒数**加权（`[论文原文]` Sec 2c："interpolate it horizontally to the native regional nodes using the four nearest points on the spherical N320 grid, weighted by inverse squared chord distance. We refer to this interpolation as IDW4 throughout the study"）。
   在本篇里：IDW4 既是背景的造法，也是全篇最重要的**基线**（表格里"IDW4 IFS baseline"就是"只做插值、什么都不生成"）。
   最小例子：权重 $1/d^2$，$d=(0.1,0.2,0.3,0.4)^\circ$ → 未归一权重 $(100,25,11.1,6.25)$，和 142.35 → 归一化 $(0.702,0.176,0.078,0.044)$，最近点占七成话语权。
   来源：`[论文原文]` Sec 2c；权重数值为 `[讲者推断]` 构造示例。

3. **集合预报、成员、CRPS 与 spread–skill**
   日常动作：与其给一个"明天 12 mm"，不如给 20 个"明天可能的雨"，让决策者看到分布。
   论文术语：20 个成员 $x_{cmi}$；集合均值 $\bar x_{ci}$；**CRPS** 评经验分布（对确定性预报退化为绝对误差，所以 IDW4 用 MAE 比）；逐点集合标准差（除数 $M$）取域内 RMS 得 $S_c$，集合均值 RMSE 得 $E_c$；$\mathrm{SSR}=\sqrt{(M+1)/(M-1)}\sqrt{(\sum_c S_c^2)(\sum_c E_c^2)}$（`[论文原文]` Sec 4a、Eq (11)(12)）。
   在本篇里：CRPS 越低越好；**SSR = 1 是可交换集合的参考值**，小于 1 = 离散度不够（欠散），大于 1 = 过度发散。$\sqrt{(M+1)/(M-1)}$ 是 20 成员有限样本校正。
   最小例子：本篇 6 h 降水 SSR 从 2.029（过度发散）→ 0.818（略欠散），|2.029−1| = 1.029 → |0.818−1| = 0.182，所以"距 1 的距离"减少 0.847 —— 这正是 Table 5 末列的数（可复算）。
   来源：`[论文原文]` Sec 4a、Table 5；"距 1 距离"复算为 `[讲者推断]`。

4. **analog ensemble（类比集合）—— 本篇的"旧范式"**
   日常动作：想找"今天像历史上的哪几天"，然后把那几天的实际天气直接当作今天的候选答案。
   论文术语：传统 analog ensemble **直接把检索到的历史结果当预报**（`[论文原文]` Sec 1 引 Delle Monache et al. 2013）。
   在本篇里：AnaMorph 保留检索，但**不直接用**——把历史残差当生成模型的初始状态 $F_0$，再用学到的概率流把它"搬运"到当前条件下。Table 2 的第一列就是"直接用 analog"的值（0.45），用来量出这一步的代价。
   最小例子：Table 2 全部降水 case：直接用 0.45 → 贴回当前背景 0.30 → 再 transport 0.25。
   来源：`[论文原文]` Sec 1、Sec 2a、Table 2。

5. **flow matching / stochastic interpolants / 速度场 / Heun**
   日常动作：不学"从纯噪声一步步擦干净"，而是学"从 A 照片走到 B 照片的最短直线上的行进方向"。
   论文术语：$F_t=(1-t)F_0+tF_1,\ t\sim U(0,1)$，模型学 $u_\psi\approx F_1-F_0$（`[论文原文]` Eq (7)(8)）；推理时积分 $\mathrm dF/\mathrm dt=u_\psi$，用 **20 步等步长 Heun**（二阶预测–校正：先用当前速度 Euler 预测，再在预测点重新取速度，用两个速度的平均更新）（Eq (10)、Sec 3b）。
   在本篇里：$F_0$ 是检索到的历史残差（不是噪声），$F_1$ 是当前条件下的真实残差；**选定 analog 后整条轨迹是确定性的，集合多样性全部来自 20 个不同的 $F_0$**。
   最小例子：见下面"机制 2 的 toy"。
   来源：`[论文原文]` Eq (7)(8)(10)、Sec 3b；Heun 的教科书出处 Hairer et al. 1993（p.28）。

6. **潜空间：PCA 因子 + 100,000 节点 Delaunay 网格**
   日常动作：先把 160 个变量压成 71 个"综合指标"，再把不规则的地图点搬到一张均匀的三角网上，模型就只在三角网上算。
   论文术语：共享 PCA 基把 160 场压到 **71 因子**（≈90% 合并标准化方差，各域 ≥89.5%）；再把因子分场投影到覆盖同域的 **100,000 节点三角网格**，网格由"反复插入最大内三角形质心"的 Delaunay 加密得到（`[论文原文]` Sec 2c、Sec 2e、Eq (2)、Fig 3）。
   在本篇里：$F\in\mathbb R^{100000\times 71}$ 就是 transport 的工作空间；重复的生成更新只在这个压缩表示上做，每个成员只做**一次**原生网格重建（Sec 7c）。
   最小例子：$100{,}000\times 71$ 个浮点 ≈ 7.1 M，而 5.5 km 的欧洲域原生网格是百万级点 × 160 场 → 压缩比在两个轴上同时发生。
   来源：`[论文原文]` Sec 2c/2e/7c；数量级对比为 `[讲者推断]`。

7. **静态下垫面（terrain / roughness / land cover）**
   日常动作：模型要认得"这里是海岸、那里是山脊、这片是城市"，才知道细节该长在哪。
   论文术语：15 个静态地表场；高程与地形粗糙度来自 30 m Continental Europe DTM 重采样到 500 m + 30 弧秒 ETOPO 2022；土地覆盖分数来自 300 m ECOCLIMAP-SG（`[论文原文]` Fig 5 图注、Sec 3c）。
   在本篇里：这些场**同时**投影到潜网格（作为 transport 的条件 $s_p$）与原生网格（作为 decoder 输入）——这是"跨域共享权重但每个产品保留自己的几何与高分辨率静态上下文"的实现方式。
   最小例子：同一次 transport 结果，喂给挪威海岸的静态场和喂给阿尔卑斯山区的静态场，重建出的细节形态不同。
   来源：`[论文原文]` Fig 5、Sec 3b/3c。

8. **double penalty（双重惩罚）**
   日常动作：把一条雨带挪了 20 km，逐点比较会同时罚"原来该下雨的地方没下"和"现在下雨的地方不该下"——一个错误记了两次账。
   论文术语：RMSE 量毫米级振幅误差且**对位移敏感，通过 double penalty 体现**（`[论文原文]` Sec 4b："RMSE measures precipitation-amplitude error in millimetres and is sensitive to displacement through the double penalty"）。
   在本篇里：这正是为什么作者要自己造 Phase-F / Event-F / spectral-CV 三个位置/纹理指标，也是为什么"集合平均会抹掉成员里才有的特征"。
   最小例子：目标在 $x=0$ 有一条 10 mm 雨带，预报在 $x=20$ km 有一条一模一样的 → RMSE 在两个位置都不为 0，而 Phase-F 会给出位移方向的信息。
   来源：`[论文原文]` Sec 4b；概念的一般性背景 `[外部补充]` Roberts & Lean 2008（FSS 原文，本文引用）。

9. **CorrDiff / EDM / Anemoi —— 三个对照对象**
   日常动作：一个是 NVIDIA 的"从噪声去噪出区域细节"的扩散降尺度，一个是"整张网格上做扩散"的经典生成模型，一个是 ECMWF 的 ML 天气框架（本文的实现底座）。
   论文术语：CorrDiff（CNN 基，Mardani et al. 2025）、Anemoi-D2（graph 基，Dumont Le Brazidec et al. 2026）、full-grid EDM、Anemoi（ECMWF 2024）（`[论文原文]` Sec 1、Sec 3c、Sec 6）。
   在本篇里：**CorrDiff-mini** = 与本文等尺寸、同数据、单域训练的 CorrDiff-like 模型；关键区别是"这些扩散基线从高斯噪声逐步去噪生成区域细节，而 analog 系统 transport 的是检索到的残差"，并且"与原生网格扩散基线不同，analog 系统在压缩潜表示里做重复生成更新"。
   最小例子：Sec 6 的结论是**度量依赖**——CorrDiff-mini 的大气 RMSE 与逐成员谱误差更低，analog transport 的降水 RMSE 更低、常更接近目标 variogram。
   来源：`[论文原文]` Sec 6；Mardani 2025 的 21,504 GPU-h 出处见 p.19。

10. **Phase-F / Event-F / spectral-CV（本篇自定义的三个"看结构"指标）**
    日常动作：不看"每个点差多少"，而看"雨带的纹路对不对、朝向对不对、有没有摆在该摆的地方"。
    论文术语：三个都从 $\log(1+\cdot)$ 后的场出发，去空间均值、加可分离 Hann 窗、做 2D 傅里叶（Eq 13）。**Phase-F** 用复系数在 4–128 格的结构频带上算归一化实部相关 → 对位置与朝向敏感；**Event-F** 只在目标降水最集中的至多 3 个重叠方窗上加权算 Phase-F；**spectral-CV** 比"随波长变化的方向纹理变异系数"，作者自述**不保留特征位置或移动**（Eq 16/17）（`[论文原文]` Sec 4b）。
    在本篇里：这三个是"作者自己造的尺子"，用来诚实地说明"我的 transport 没把位置挪对"。
    最小例子：Table 3 里 Phase-F = −0.006（CI 含 0）→ 位置没有可声称的改善；CV = +0.002（含 0）→ 方向纹理也没有。
    来源：`[论文原文]` Sec 4b、Eq (13)–(17)、Table 3。

### 符号表（MD LaTeX / SVG / PPTX 三处唯一基准）

| 符号 | 含义 | 维度 / 取值 | 首次出现 |
| --- | --- | --- | --- |
| $x$ | 当前全球大气态（IFS N320） | — | Sec 2a |
| $e(x)$ | 全球态的紧凑描述子：32 个成分，中心化并等方差缩放 | $\mathbb R^{32}$ | Sec 3a |
| $c(x)$ | 当前全球天气在潜网格上的表示（transport 条件） | $100{,}000\times\cdots$ | Sec 3b |
| $s_p$ | 区域 $p$ 的静态场（地形/土地覆盖），投影到该域潜网格 | — | Sec 3b |
| $B$ | 共享 PCA loading 矩阵（160 场 → 71 因子） | $160\times 71$ | Sec 2c/2e |
| $\bar r_p$ | 区域 $p$ 的归一化大气残差场 | — | Sec 2e |
| $E_p$ | 区域 $p$ 的原生网格 → 潜网格 barycentric 投影 | — | Eq (2) |
| $F_0$ | 检索到的**历史** analog 潜残差（transport 起点） | $\mathbb R^{100000\times 71}$ | Sec 3b |
| $F_1$ | 当前 IFS 状态下**实际观测**的目标潜残差 | $\mathbb R^{100000\times 71}$ | Sec 3b |
| $F_t$ | 直线插值中间态，$t\sim U(0,1)$ | 同上 | Eq (7) |
| $u_\psi$ | 速度模型，$\psi$ 为参数 | 输出与 $F_t$ 同形 | Eq (8) |
| $N,K$ | $N=100{,}000$ 网格节点数，$K=71$ 大气因子数 | — | Eq (8) |
| $\mathcal L_{\mathrm{atm}},\mathcal L_{\mathrm{vel}},\mathcal L_{\mathrm{grad}},\mathcal L_{\mathrm{spec}},\mathcal L_{\mathrm{tp}}$ | 大气 flow-matching 损失；单通道降水的速度项/图梯度项/谱项/总损失（$\mathcal L_{\mathrm{tp}}=\mathcal L_{\mathrm{vel}}+0.20\mathcal L_{\mathrm{grad}}+1.0\mathcal L_{\mathrm{spec}}$） | — | Eq (8)(9) |
| $M$ | 集合成员数 = 20 | 20 | Eq (11)(12) |
| $S_c,E_c$ | case $c$ 的 RMS 集合离散度、集合均值 RMSE | — | Eq (11) |
| SSR | 有限集合校正的合并 spread–skill 比，参考值 1 | — | Eq (12) |
| $\mathrm{tp}$ / $\mathrm{tp}'$ | 原始降水（mm）与变换后降水 $\log(1+\max\{\mathrm{tp},0\}/0.1)$ | — | Eq (3) |
| $q,q_{\mathrm{sat}},\hat q$ | 比湿、饱和比湿（Buck 混合相）、最终输出比湿 | — | Eq (4)(6) |
| $c_{d,p}$ | 数据集 × 气压层的湿度缩放系数 | MEPS 2.70/2.41/1.68/1.19；UWC-West 2.39/2.71/1.83/1.17 | Eq (5) |
| $h_{d,p}$ | 饱和相对坐标 $\mathrm{logit}[\mathrm{clip}(q/(c_{d,p}q_{\mathrm{sat}}),10^{-5},1-10^{-5})]$ | — | Eq (4) |
| $r,m$ | $\log(1+y)$ 目标场与 $\log(1+\hat y)$ 成员场 | — | Eq (13) |
| $R,M$（Fourier） | 加窗去均值后的 2D 傅里叶系数（与成员数 $M$ 同名，讲的时候要区分） | — | Eq (13) |
| Phase-F / Event-F / $S_{CV}$ | 位置敏感结构相似、事件窗加权版、方向纹理相似 | 越高越好 | Eq (14)(15)(17) |
| $d_i,\pi_i$ | 第 $i$ 个候选的 RMS 残差距离、ranker 软目标分布 | 64 类；温度 0.15 | Eq (B1) |
| IDW4 | 球面 N320 上最近 4 点的反弦长平方加权插值 | — | Sec 2c |

> **同名冲突提醒（写稿与讲稿都要注意）**：$M$ 在 Eq (11)(12) 里是成员数 20，在 Eq (13) 里是成员场的傅里叶系数。本材料在指标小节统一写成 $M=20$、把傅里叶系数写成 $M_{\text{Fourier}}$ 或直接引 Eq (13) 原式，避免读者串线。

### 人话审计（首次卡壳位置 → 原句问题 → 改写后句子）

1. **卡壳点：读前 30 秒第一句**
   原句（论文 Abstract 直译）："业务全球预报保留天气尺度演变但不解千米级区域结构。"
   问题：三个未解释术语（业务全球预报、天气尺度、千米级区域结构）同句；"不解"是解析度术语的压缩。
   改写：**"欧洲中心那套全球预报能告诉你'有个低压正在往东北走'，但告诉不了你'挪威西海岸哪条山谷会下暴雨'——因为它的格子是 31 公里一个，山谷只有几公里宽。"**

2. **卡壳点：机制名**
   原句："analog-initialized latent transport"。
   问题：三个抽象名词连读，零基础听众无法拆词。
   改写：**"三步名字：先从历史档案里'找相似的日子'（analog-initialized），再把要生成的东西压进一个'小箱子'（latent），最后学一条把历史那天搬到今天的路（transport）。"**

3. **卡壳点：残差与背景**
   原句："区域状态表示为以全球为背景的残差。"
   问题："以…为背景"是行话。
   改写：**"模型不负责预报整张天气图，只负责预报'全球图少了的那部分细节'。补完细节后再加回全球图。"**

4. **卡壳点：确定性 transport 提供多样性**
   原句："选定 analog 后 transport 是确定性的，20 个不同历史残差提供集合多样性。"
   问题：乍看自相矛盾（确定性怎么会有随机性）。
   改写：**"路是固定的：给定起点，走 20 步必然到同一个终点。随机性全在'选哪 20 个历史日子当起点'。所以 20 个成员 = 20 个不同的起点，而不是 20 次掷骰子。"**

5. **卡壳点：spread–skill 与"欠散"**
   原句："地面气压仍强欠离散。"
   问题："离散度"未先建立。
   改写：**"20 个成员彼此差得够不够开，要和'它们平均离真值有多远'比。比值 1 是刚好；0.38 意思是成员之间太一致了——模型在假装确定。"**

6. **卡壳点：Phase-F / double penalty**
   原句："Phase-F 的配对区间含 0，说明位置没有改善。"
   问题：先讲了指标名却没讲指标量什么。
   改写：**"作者另造了一把尺子，专门量'雨带有没有摆在该摆的位置'（而不是每个点差多少）。这把尺子的变化是 −0.006，误差棒压住 0 —— 所以位置这件事，论文不能声称改好了。"**

7. **卡壳点：ranker 到底在排什么**
   原句："target-free ranker 选 20 个不同源。"
   问题："target-free"与"源"都没定义，容易被听成"挑最好的成员"。
   改写：**"它挑的是'历史上哪一天最值得当起点'，而且挑的时候不许偷看答案（区域目标场此时还不存在）。它不是给生成出来的 20 张图打分。"**

### 前因后果卡

1. **旧范式：analog ensemble（2013 年起进入业务）**
   日常动作：翻历史相册，找和今天最像的 20 天，把这 20 天的实际天气直接当"今天的 20 种可能"。
   为何当初合理：便宜、天然有离散度、不需要训练大模型，而且"历史给的结构一定是真实存在过的"。
   失效条件：**历史那 20 天不是"今天"的**——大尺度形势像，不代表降水该落在同一条山谷；而且 analog 集合的离散度会系统性偏离（本篇实测：当前背景 analog 集合的降水 SSR = **2.029**，过度发散）。
   来源：`[论文原文]` Sec 1（引 Delle Monache et al. 2013）、Table 5；`[外部补充]` Delle Monache et al. 2013, *Mon. Wea. Rev.* 141(10):3498–3516（本文 p.27 列出）。

2. **中间范式：retrieval-augmented 生成（图像领域 2022–2023）**
   日常动作：不直接抄历史答案，而是把检索到的相似样本当"提示"喂给模型。
   论文自述的区别：**"retrieval-augmented generators generally use them as conditioning information or memory"**，而本篇 **"each complete historical regional residual initializes one member"**（`[论文原文]` Sec 1，p.2）。
   为什么是现在做：① flow matching / stochastic interpolants 提供了"任意源分布 → 目标分布"的统一框架（Albergo 2024/2025、Lipman 2023）；② Anemoi 已能在同一框架里训练扩散与 flow matching（Lang 2026）；③ Destination Earth DE_376 让 MET Norway 拿到跨国家、跨频率的区域分析档案，第一次有足够的"历史日子池"支撑多域共享权重（`[论文原文]` Sec 1、p.3、致谢 p.21）。

3. **被改写的假设**
   旧假设：生成模型的起点应当是**噪声**（标准扩散），检索到的东西只配当条件。
   新假设：起点应该是**经验分布**——一个真实存在过的、结构完整的区域天气态；模型要学的只是"从那天到今天需要搬多少"。
   证据：Fig 9 显示 matched analog 源优于高斯源与随机历史源，且"直接解码 matched analog"（不 transport）又比"transport 后"差 → **两头都要**（C1）。
   来源：`[论文原文]` Sec 1、Sec 6、Fig 9。

4. **为什么"在潜空间做"是这件事能便宜的前提**
   原失败模式：在百万点原生网格上重复 20 步生成 × 20 成员 × 160 场，算力不可接受；CNN 用 patch 省钱但"逐 patch 生成可能破坏 patch 边界的空间结构"（`[论文原文]` Sec 1）。
   本篇解法：71 因子 × 100,000 节点的图上做 20 步 Heun，**每成员只做一次**原生网格重建（Sec 7c）；同时用 graph 模型而非 patch，"因为它们天然适配不同区域网格且在天气领域广泛使用"。
   残留代价：重建阶段吃掉整链 86% 的 GPU 小时（Table 6：1,969 + 1,325 = 3,294 / 3,840）→ 成本重心不在生成器而在解码器，这是本篇成本账最反直觉的一条。

### 外部检索来源

| 背景条目 | 来源标题 / URL | 检索日期 | 用途 | 标注 |
| --- | --- | --- | --- | --- |
| 论文题名与提交日、作者机构、arXiv 分类 | arXiv:2612.23252v1 [cs.LG]，14 Dec 2026（本地 PDF p.1 页脚 + arXiv 摘要页） | 2026-12-19 | 校正目录条目与讲稿题名 | `[论文原文]` |
| 姊妹 workshop 论文题名（易与本篇混淆） | Miralles 2026, *Efficient analog-initialized latent transport…*, NeurIPS 2026 1st Workshop on Physical World AI, openreview `jVQiqYxdY1`（本篇 p.28 参考文献条目） | 2026-12-19 | 说明"带 Efficient 的那条是 workshop 论文" | `[论文原文]` 引文 + `[外部补充]` |
| anemoi-core downscaling transport 分支 | `https://github.com/ecmwf/anemoi-core/tree/0050fcd978b5e1bfea9763620dceb54bbc223505`（HTTP 200，且存在 `downscaler` 分支） | 2026-12-19 | 可复现性判断 | `[外部补充]` |
| 实验脚本仓库 | `https://github.com/OpheliaMiralles/downscaling_flowmatch_transport/tree/807871ae9ee69d7dcfbd73e3e2869a8f68ee5cfc` → **当前 404** | 2026-12-19 | 目录条目"项目地址"与缺口 7 | `[外部补充]`（不可得） |
| 是否存在机构博客/新闻稿 | WebSearch 检索 MET Norway / arXiv 报道，命中仅 arXiv 本身（1 条） | 2026-12-19 | 支撑目录 #113 资源列"博客链接 = —（说明）" | `[外部补充]` |
| analog ensemble 原始定义 | Delle Monache et al. 2013, *Mon. Wea. Rev.* 141(10):3498–3516, DOI 10.1175/MWR-D-12-00281.1（本篇 p.27） | 2026-12-19 | 概念卡 4、前因后果卡 1 | `[外部补充]` |
| spread–skill 参考值 1 与有限样本校正 | Leutbecher & Palmer 2008（*J. Comp. Phys.* 227:3515–3539）；Fortin et al. 2014（*J. Hydrometeorology* 15:1708–1713）（本篇 p.27–28） | 2026-12-19 | 概念卡 3 | `[外部补充]` |
| FSS 与 double penalty 的原始出处 | Roberts & Lean 2008, *Mon. Wea. Rev.* 136(1):78–97（本篇 p.29） | 2026-12-19 | 概念卡 8、指标底座 | `[外部补充]` |
| 饱和水汽压 Buck 公式 | Buck 1981, *J. Appl. Meteor.* 20:1527–1532（本篇 p.27） | 2026-12-19 | 湿度 toy 的 $q_{\mathrm{sat}}$ 手算 | `[外部补充]` |
| CorrDiff 的 21,504 GPU-h 与任务口径 | Mardani et al. 2025, *Communications Earth & Environment* 6:124（本篇 p.19、p.28） | 2026-12-19 | 成本比较的限定条件 | `[论文原文]` 转述 |
| 850 hPa、0 °C 附近的饱和比湿量级（≈4.5 g/kg） | 由 Buck 1981 公式在 $T=273.15$ K、$p=850$ hPa 手算：$e_s\approx6.112$ hPa，$q_{\mathrm{sat}}=0.622e_s/(p-0.378e_s)\approx4.49$ g/kg | 2026-12-21 | 仅用于湿度 toy 的可算示例 | `[讲者推断]`（论文未给 $q_{\mathrm{sat}}$ 数值表） |

### 可视化选型

| 教学原型 | 用在哪张图 | 要画出的"变化/关系" | 服务的 Claim |
| --- | --- | --- | --- |
| 过程/时间（pipeline 分镜） | **fig1-overview** | 严格按 Fig 1 的六框数据流重绘，但把"64 → 20 候选筛选""大气/降水两条 transport 分开""+ current background 加回"三处论文正文有、原图没画的关系补上，并标注每步张量形状（$160\to71$、$\mathbb R^{100000\times71}$） | C2、C5、C11 |
| 实验设计（假设→干预→对照→指标→反事实） | **fig2-evidence** | 左：Table 2 三段瀑布（0.45→0.30→0.25，标 −0.15 / −0.05 与"CI 不含 0"）；右：Fig 9 源消融的"同架构同预算"控制变量框 + Table 3 三个含 0 的区间（诚实画成"没证明"）；confound 明确标"单域协议推给 Miralles 2026" | C1、C2、C3、C7 |
| 几何/空间（检索空间 + 网格） | **fig3-retrieval-latent** | 上：描述子空间里 1,000 → 64 → 20 的漏斗（用 Fig 4 的真实语义，但标"示意"）；下：Delaunay 加密三步（粗网 → 插最大三角形质心 → 100,000 节点）+ 原生网格点"取最近 3 个节点"的反向映射小图 | C10、C5 |
| 数学/数值（flow matching 与 toy） | **fig4-transport-toy** | 一条 $t\in[0,1]$ 直线轨迹：$F_0$（历史残差）→ $F_t$ → $F_1$（真实残差）；配 2 节点 × 1 步的 Heun 手算表（Euler 预测 → 重取速度 → 平均更新）；右侧 Eq (9) 三项损失权重 0.20/1.0 与"降水为什么走单通道"的 $\log(1+\mathrm{tp}/0.1)$ 压缩曲线（0.1→0.693、1→2.398、10→4.615、50→6.217 mm） | C1、C11、C3 |
| 原图锚点（不重绘） | `src-fig1/2/3/4/5/6/7/8/9/10/B1/C1/C2/C3` | 保留论文权威；MD 与 PPT 里"原图 + 重绘讲解图"配对出现 | 全部 |

### 机制 1：analog 检索 + target-free ranker（对应 C1、C10）

**人话动作**：拿今天的全球形势压成 32 个数，去历史档案里找"长得最像的 64 天"，再用一个小网络（1.28 M 参数）从这 64 天里挑 20 天当 20 个成员的起点。挑的标准不是"哪天最像今天"，而是"哪天的**区域细节差异**最接近今天真正该有的差异"。

**因果**：标准扩散从噪声起步，必须自己"无中生有"造出千米级结构；本篇让模型从一张**真实存在过的区域差异图**起步，结构、变量间关系、跨层一致性都由历史免费提供，模型只需要修正振幅与位置 → 所以 Fig 9 里 matched analog 源在 RMSE/CRPS/variogram/谱误差上都赢过高斯源，而且"直接解码 matched analog 不 transport"又比 transport 后差 → **检索提供结构，transport 提供修正**，两者不可互相替代（`[论文原文]` Sec 6）。

**可算 toy**：候选集 64 个，ranker 软目标 $\pi_i\propto\exp(-d_i/0.15)$。若 $d_A=0.30$、$d_B=0.45$、$d_C=0.60$，则相对权重 $\exp(-2)=0.135$、$\exp(-3)=0.050$、$\exp(-4)=0.018$ → 归一化 $\pi=(0.663,0.244,0.093)$。含义：**距离差 0.15 就是概率差 $e$ 倍（≈2.7 倍）**，所以 ranker 被训练成"强烈偏好真实残差接近的候选"，而不是"温和偏好最像的今天"。论文给的实测结果：用 ranker 后第一名候选的平均残差距离比只用 $e(x)$ 检索**降约 20%**（p.23，未给 CI 与样本量）。

**边界/反事实**：① ranker 对**所有大气变量给一个联合分**，不显式奖励降水的相位或位置（作者自述，并建议未来用"大气残差距离 + Phase-F/Event-F/FSS"组合定义软目标）；② 邻居数 64 是 12/24/32/64 小消融的结果，且"32 与 64 差别很小"（p.8）→ 这个超参不敏感；③ 检索是**按区域数据集 + 采样频率分别做**的（p.3："retrieval remains specific to each regional dataset and sampling frequency"），所以"跨域共享权重"不等于"跨域共享候选池"。

**检查题**：Q：ranker 在推理时能不能看到今天的区域分析场？A：不能，那时还没有；它看的是当前全球态 + 训练归档，分数是"残差一致性代理"。Q：既然路是确定性的，20 个成员的随机性从哪来？A：全部来自 20 个不同的历史起点。

### 机制 2：潜空间确定性 flow matching（对应 C1、C3、C8）

**人话动作**：把"历史那天的区域细节"和"今天真正该有的细节"都压进同一个 71 因子 × 100,000 节点的小箱子，画一条直线连起来，训练网络在直线上任意位置回答"该往哪走、走多快"；推理时从历史端点出发，沿这条线走 20 步到另一端。

**因果**：① 生成更新只在压缩表示上做 → 20 步 × 20 成员的成本与原生网格点数解耦，这是"单卡 <5 min 出 20 成员"的直接原因（Sec 7c）；② 用 graph 而不是 patch → 不会在 patch 边界撕开空间结构（Sec 1）；③ 确定性 ODE（选定 $F_0$ 后）→ 成员之间不会因采样噪声而失去物理内部一致性，多样性全部由 $F_0$ 提供（Sec 3b）。

**可算 toy**：只有 2 个节点、1 个因子。$F_0=[1.0,\ 3.0]$（历史残差），$F_1=[2.0,\ 1.0]$（今天该有的残差）。直线插值 $F_t=(1-t)F_0+tF_1$，$t=0.5$ 时 $F_t=[1.5,\ 2.0]$。目标速度恒为 $F_1-F_0=[+1.0,\ -2.0]$（Eq 8 的回归目标）。取 2 步 Heun（$\Delta t=0.5$）：第一步 Euler 预测 $F^{p}=F_0+0.5[1,-2]=[1.5,2.0]$，在预测点再取速度（常速度场仍是 $[1,-2]$），平均速度 $[1,-2]$ → $F(0.5)=[1.5,2.0]$；第二步同理 → $F(1)=[2.0,1.0]=F_1$，**精确命中**。教学要点：因为 flow matching 的插值路径是直线，速度场在理想情况下是常向量，所以二阶 Heun 对线性场无误差；真实数据上速度场非线性，20 步是为了把这个误差压住（论文对**每个**报告的端点集合都用 20 步，Appendix A）。

**边界/反事实**：① 速度模型的容量（参数量/层数/隐藏维）**未报告** → 无法判断"20 步够不够"是否随容量变化；② 论文没有报"10 步 vs 20 步 vs 50 步"的技巧–成本曲线 → `未报告`；③ transport 只在 71 个大气因子上是"共享"的，降水用**另一个**独立 transport 模型（Eq 9），且两者必须取同一批 analog 以保持成员内配对（Sec 2f）。

**检查题**：Q：$F_1$ 在训练时从哪来？A：从当前 IFS 状态下实际观测到的区域残差（即区域分析场减 IDW4 背景）。Q：推理时有 $F_1$ 吗？A：没有，$F_1$ 正是模型要生成的东西。

### 机制 3：原生网格重建 + 静态下垫面（对应 C5、C11、C8）

**人话动作**：小箱子里算完的 71 个因子，先做一次"固定线性反变换"（逆 PCA）回到 160 个变量，再用图映射器把每个原生网格点连到最近的 3 个潜网格节点取值；然后让网络看着**高程、粗糙度、水体、植被、城市分数**这些"地图本身长什么样"的静态信息，在真实网格上再修几轮细节。

**因果**：PCA 只保留 ≈90% 方差、潜网格只有 100,000 节点，**亚网格的海岸线与城市边界在这两步里必然丢**；所以重建阶段用（a）15 个静态地表场、（b）4 个 dilation 1/2/4/8 的 depthwise 残差块（多尺度感受野）、（c）dataset/频率/lead-time 嵌入来把丢掉的高频补回来，同时让同一套权重服务不同几何（Sec 3c）。反事实证据来自论文自己：作者试过**专用降水 decoder** 和**大气+降水联合 decoder**，两者都没比"固定插值"带来明显提升，原因待查（Sec 3c）→ 说明"细节该由谁补"这件事在降水变量上并不成立，是一个诚实的负结果。

**可算 toy**：dilation 链的感受野。单个 $3\times3$ 卷积在 dilation $d$ 下横向覆盖 $2d+1$ 格；依次串 $d=1,2,4,8$ 且不夹下采样，则总覆盖为 $1+2(1+2+4+8)=31$ 格。CERRA 网格距 5.5 km → 31 格 ≈ **170 km** 的结构尺度；而 1 km 级网格上同一条链只覆盖 ≈31 km。这就是"同一套卷积权重在不同产品上看到的物理范围不同"的量化说法（`[讲者推断]`，论文只给 dilation 数值与"能在多个空间尺度上用信息"的定性说法）。

**边界/反事实**：① 湿度必须在原生网格上做物理修正（Eq 4–6），因为逆 PCA 出来的比湿可能超饱和；② 地面气压的幅度在 transport 后退步（Table 4），而它的 SSIM 几乎不动 → 问题出在振幅/离散度而不是纹理，decoder 没有修好它；③ 解码器占整链 86% GPU 小时 → "在潜空间生成所以便宜"这句话的完整版是"生成便宜、重建贵"。

**检查题**：Q：为什么降水不进大气 PCA？A：大量干点 + 长上尾会让 71 个因子被少数强事件支配（Sec 2f 原述）。Q：静态下垫面在模型里出现几次？A：两次——投影到潜网格当 transport 条件 $s_p$，以及在原生网格当 decoder 输入（Sec 3b/3c、Fig 5）。

### 机制 4：湿度的饱和相对坐标（对应 C5、C11）

**人话动作**：不直接预报"比湿是多少 g/kg"，而是预报"离饱和还差多远"（压到一个 logit 坐标上），最后再换算回物理量。这样即使温度预报偏了，湿度也不会给出"相对湿度 130%"这种非物理答案。

**可算 toy**（$q_{\mathrm{sat}}$ 由 Buck 1981 手算，`[讲者推断]`）：取 $p=850$ hPa、$\hat T=273.15$ K → $e_s\approx6.112$ hPa → $q_{\mathrm{sat}}=0.622e_s/(p-0.378e_s)\approx4.49$ g/kg；MEPS 在 850 hPa 的拟合系数 $c_{d,p}=1.68$（论文 p.7 实数）。若 decoder 无约束输出 $\tilde q=4.0$ g/kg，则 $q/(c\,q_{\mathrm{sat}})=4.0/7.543=0.530$，$\tilde h=\mathrm{logit}(0.530)=+0.121$；湿度头预测 $\Delta h=+0.200$ → $\hat h=0.321$ → $\mathrm{sigmoid}=0.580$ → $\hat q=7.543\times0.580=4.37$ g/kg。**要点**：$\Delta h$ 是在"相对饱和"的坐标上加的，所以修正会自动随 $\hat T$ 变化而缩放——温度报暖了，同样的 $\hat h$ 就对应更大的比湿，物理上一致。

**边界**：$c_{d,p}$ 的最小值 1.05 允许"适度超饱和"，1.02 是训练最大值之上的余量（Sec 2f）；MEPS 与 UWC-West 的系数在 300/500 hPa 上顺序相反（2.70/2.41 vs 2.39/2.71）→ 系数确实是"数据集 × 层"各自拟合的，不能跨域共用。

### 检查题与常见误解

1. **1 分钟复述稿**：AnaMorph 干的事是"从历史档案里找 20 个和今天全球形势像的日子，把那天'区域图减全球图'的差异搬过来，先贴回今天的全球图，再用一个在 71 因子 × 10 万节点潜空间里学的 flow matching 走 20 步修正，最后靠地形/土地覆盖在真实网格上重建细节"。它跨 5 个欧洲区域产品共用一套权重，整链 3,840 GPU 小时训练、单卡 5 分钟出 20 个成员。降水收益最大（CRPS 0.45→0.30→0.25），成员级误差降 45%，但雨带位置没有可声称的改善（Phase-F −0.006，CI 含 0），地面气压反而略微变差且仍强欠散。
2. **teach-back 1**：问"这篇和 CorrDiff 的根本差别是什么？" 期望答："起点不同——CorrDiff 从高斯噪声去噪，AnaMorph 从检索到的真实历史残差出发；而且 AnaMorph 的重复生成步骤在压缩潜空间里做，原生网格只重建一次。"（`[论文原文]` Sec 6）
3. **teach-back 2**：问"Table 2 的 0.45→0.30→0.25 三列分别是什么？" 期望答："同一批检索到的 20 个 analog：直接用历史场 / 把历史残差贴回当前全球背景 / 贴回之前先做 transport。所以 0.15 是'对齐当前大尺度'的钱，0.05 是'学到的搬运'的钱。"
4. **最容易讲错的一条**：**不能说"AnaMorph 比 CorrDiff 更好"**。论文 Sec 6 的原话是"metric-dependent strengths and a quality–cost trade-off"——CorrDiff-mini 的大气 RMSE 与逐成员谱误差**更低**，只有降水 RMSE 与 variogram 更接近目标。
5. **第二条易错点**：**不能说"跨域零样本泛化"**。作者 p.3 明确写"transfer to unseen regional grids is not evaluated here"，所有评测域都参与过训练。
6. **第三条易错点**：**不能把 3,840 与 5,364.5 GPU-h 相加**当作 AnaMorph 的总成本；Table 7 是附录 C 时序实验的**独立**开销（Sec 7b 明确"separate from"）。

## 分层 Deck 计划

### 现场主线（15 分钟，14 页）—— 只服务 3 个收获

核心收获（听众 24 小时后应该还记得的东西）：
① **生成模型的"起点"是一个可设计的自由度**：把噪声换成检索到的真实样本，结构就免费来了（C1/C2）。
② **收益的分布是有形状的**：成员级 −45% ≫ 集合均值 −24% ≫ CRPS −19%，而且**位置类指标不显著**、**地面气压退步**（C3/C6/C7）。
③ **成本重心不在生成器**：86% 的 GPU 小时花在原生网格重建，20 步 flow 只占 14%；换来单卡 <5 min 出 20 成员（C8）。

| # | 页标题 | 内容 / 视觉 | 关键数字 | 来源锚点 | 服务的 Claim |
| --- | --- | --- | --- | --- | --- |
| 1 | 封面 | 题名 + MET Norway + arXiv 编号 + 一句话副题"把生成模型的起点从噪声换成历史" | — | p.1 | — |
| 2 | 读前 30 秒 | 一句话问题 + 三个数字（31 km 全球 / 5.5 km 区域 / 20 成员 <5 min） | N320≈31 km；CERRA 5.5 km；2′45″–5′ | Abstract、Sec 2b、Sec 7c | C8 |
| 3 | 问题现场 | 全球图 vs 区域图：同一个粗预报可以对应多个千米级实现 | — | Sec 1 p.2 | C2 |
| 4 | 两条旧路线为什么都不够 | analog ensemble（直接用历史答案，离散度 2.029 过度发散）vs 标准扩散（从噪声无中生有） | SSR 2.029 | Sec 1、Table 5 | C1、C4 |
| 5 | 核心一图 | **fig1-overview（重绘）** + `src-fig1-overview.png`（原图）配对；标出 64→20、大气/降水两条 transport、"+ current background" | 160→71、100,000、20 | Fig 1 p.3、Sec 2a | C2、C5、C11 |
| 6 | 机制 A：找相似的日子 | `src-fig4-analog-selection.png` + **fig3-retrieval-latent** 上半；ranker 的 $\tau=0.15$ 手算（0.663/0.244/0.093）；强调"挑源不挑成员" | 32 维、64→20、−20% | Sec 3a、Eq (B1)、p.22–23 | C10 |
| 7 | 机制 B：潜空间搬运 | **fig4-transport-toy** 左半（直线轨迹 + Heun 2 步手算表）+ Eq (7)(8)(10) 原生公式 | $F\in\mathbb R^{100000\times71}$、20 步 Heun | Eq (7)(8)(10)、Sec 3b | C1、C3 |
| 8 | 机制 C：把细节长回真实网格 | `src-fig3-latent-mesh.png` + `src-fig5-static-context.png`；dilation 1/2/4/8 → 31 格；湿度 logit 坐标一句话 | 71→160、最近 3 节点、15 静态场、≈54 M | Sec 2e/3c、Fig 3/5 | C5、C11 |
| 9 | 证据 1：三段分解 | **fig2-evidence** 左半（Table 2 瀑布 0.45→0.30→0.25）+ 五域排序一致表 | −0.15 / −0.05；−1/3、−19%、−45% | Table 2 p.13、Sec 5a | C2 |
| 10 | 证据 2：成员级增益 + 校准 | Table 3 三行对比（2.450→1.356 / 1.398→1.060 / 0.303→0.247）+ `src-fig8-reliability.png` + SSR 2.029→0.818、湿频 0.326 vs 0.325 | 见左 | Table 3 p.14、Fig 8 p.17、Table 5 p.16 | C3、C4 |
| 11 | 边界（必须讲，不能跳） | 三块红区：Phase-F −0.006 [−0.016,0.005] 含 0；Table 4 气压三行全负；"unseen grids not evaluated" 原句 | 见左 | Table 3 p.14、Table 4 p.16、p.3 | C6、C7、C5 |
| 12 | 证据 3：受控源消融 + 成本账 | `src-fig9-source-ablation.png`（假设→干预→对照→指标→反事实四角标注）+ Table 6 成本条（decoder 86% vs transport 14%）+ 与 CorrDiff 21,504 GPU-h 的 18% 及其限定语 | 3,840 / 29 h 56 min / 4′52″ | Fig 9 p.18、Table 6 p.18、Sec 7a p.19 | C1、C8 |
| 13 | 个例：成员"看起来像完整天气" | `src-fig6-uwc-case.png` 或 `src-fig7-two-grids.png` + 3 个 callout（气旋雨幕 / 窄对流带 / 风与降水一致）；**明确标"case study，非统计证据"** | Member 3 | Fig 6/7 p.15、Sec 5b | C5 |
| 14 | 带走的东西 + 未确认清单 | 三条收获 + 四条可证伪的后续问题 + 未确认清单 | — | Sec 8、缺口 | C12 |

### 追问备份（现场不主动讲，被问再翻，8 页）

| # | 页 | 触发问题 | 内容 | 来源 |
| --- | --- | --- | --- | --- |
| 15 | 指标底座 | "CRPS / spread–skill / FSS 到底怎么算？" | Eq (11)(12) 原生公式 + SSR 距 1 复算（1.029→0.182）+ 结构指标的 512 格抽样口径 + 10,000 次 bootstrap 的三步 | Sec 4a p.10–12 |
| 16 | 残差怎么造 | "区域层比 IFS 层多怎么办？" | Eq (1) log-pressure 插值 + 高度层/模式层规则 + UWC-West 100 m 风用 10 m 背景 + 元数据等价排除项 | Sec 2c p.4–5 |
| 17 | 数据集与切分 | "训练数据到底多少？" | Table 1 全表 + case/state 双口径 + 5,000/128/96 case 与 18,500/492/368 状态 + TITAN 不进端点分 | Table 1 p.6、Sec 2d/4a |
| 18 | 降水与湿度公式 | "降水为什么单飞？湿度怎么保证物理一致？" | Eq (3) 压缩曲线 + Eq (9) 三项损失（0.20 / 1.0）+ Eq (4)(5)(6) 与 $c_{d,p}$ 两组实测系数 + 湿度 toy | Sec 2f p.6–8、Sec 3b p.9 |
| 19 | 成员排序为什么难 | "能不能挑出最好那个成员？" | Fig B1（按 Phase-F 降序，Member 3 才在 RMSE/LSD/CV 之外排第一）+ 六个诊断各自偏爱的侧面 + ranker 结构（1.28 M、128 节点、16 因子、256 维） | Appendix B.a p.22–23 |
| 20 | 训练配置与成本明细 | "怎么训的？每阶段多少卡？" | Appendix A（AdamW 1.5e-5、500 warm-up、β=(0.9,0.95)、wd 0.1、每 250 步验证、每副本每步 1 条完整 100,000 节点轨迹、20 Heun）+ Table 6 全表 + Table 7 时序实验另算 5,364.5 | Appendix A p.22、Table 6/7 |
| 21 | 对比扩散的细节 | "和 CorrDiff 比谁强？" | `src-fig10-diffusion-compare.png` + Sec 6 原话"metric-dependent strengths and a quality–cost trade-off" + CorrDiff-mini 大气 RMSE 与逐成员谱误差更低 + NVIDIA 已发布 CorrDiff checkpoint 的比较在 Miralles 2026 | Sec 6 p.17、Fig 10 p.19 |
| 22 | 历史条件化与轨迹 | "多喂几帧会不会更好？" | Table C1（0.25 vs 0.28 vs 0.28，约 +12%）+ `src-figC1-history-crps.png` + `src-figC2-fss.png`（FSS 同序）+ `src-figC3-rollout.png`（3-to-3，作者声明未做 lead-dependent 评分）+ Table 7 成本 | Appendix C p.24–26 |

### 课后附录（MD 完整保留，deck 省略理由）

| 内容 | deck 处置 | 省略理由 |
| --- | --- | --- |
| Eq (13)–(17) Phase-F / Event-F / spectral-CV 的完整定义（含 30 波长带 × 18 方向扇区、窗边长 30% 夹 64–192 格） | 只在 slide 11 引用结论数字，公式进 MD | 15 分钟内推不清三个自定义谱诊断的定义，且它们是**负结果**的载体，讲定义会稀释主线 |
| Table 4 下半（member 0 结构分数 15 个区间） | 进 MD + 备份 slide 18 提及口径 | 口径特殊（target-free member 0），现场容易和集合分数混读 |
| Table 1 六个配置的完整日期窗口 | 备份 slide 17 | 业务细节，非理解机制所需 |
| 全部参考文献族谱（stochastic interpolants / KNN-Diffusion / stretch-grid / AdaGrid 等） | 进 MD §来源 | 组会不做文献综述 |
| 致谢、DE_376、作者贡献、数据可得性（含 404 的脚本仓库） | 进 MD §元信息与可复现性 | 属于可信度账，放课后 |

### Baseline（首次规划时的预期产物量，收尾时与实际对账）

`<!-- baseline: slides=22 media=14 eqs=10 notes=22 -->`

- slides：14 主线 + 8 备份 = 22。
- media：14 张原图裁图 + 4 张英文 SVG 栅格 = 目标 ≥14（主线至少用到 fig1/3/4 三张重绘图与 6 张原图）。
- eqs：Eq (1)(2)(3)(5)(7)(8)(9)(10)(12)(B1) 十条以 PowerPoint 原生公式对象呈现；其余（4)(6)(11)(13)–(17) 在 MD/SVG 中保留 LaTeX。
- notes：每页都有讲者备注（含 toy 数字与来源页码）。
