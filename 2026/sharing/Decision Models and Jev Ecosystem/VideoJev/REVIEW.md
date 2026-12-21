# 五角色审阅记录：VideoJev

> 审阅对象：[VideoJev-zh.md](VideoJev-zh.md) / [VideoJev-en.md](VideoJev-en.md) / [VideoJev-sharing.pptx](VideoJev-sharing.pptx)  
> 事实依据：[arXiv:2610.18615v1 PDF](../../../../papers/arxiv-2610.18615.pdf)（正文 p.1–p.12、参考文献 p.13–p.17、Appendix A.1–A.4 与 Appendix B p.18–p.23；PDF 共 24 个切页，末页为空白）  
> 辅助线索（非事实源）：[归档博客](../../../articles/xaeeVhcP4F_futjUqwCp_g.md) 与 `2026/Knowledge-Sharing-Catalog.md` 第 147 行（#91）；外部说法均标为 `[外部补充]`  
> 审阅轮次：2026-12-15，按 `.qoder/skills/paper-sharing-prep/SKILL.md` 的原文清点、论证图、类型路由、费曼备课蓝图、分层 Deck 计划与五角色复核重写；本轮只改本文件，不改中英 MD、SVG 与 PPTX。旧版 REVIEW 中“四角色 / 12 页 PPTX / check_deck 0 问题”的记录已过期并在此纠正。

## 审阅结论摘要

| 角色 | 结论 | 关键问题 | 已落实处理 |
| --- | --- | --- | --- |
| 学弟（基础较差） | 通过 | 帧对候选、Soft IoU 与最大和区间解码链条长；容易把“约 1 秒”“快 100 倍”“十问 55/31 ms”混成同一口径；Cached 与 Joint 的差别不清 | MD 已加入做饭助手开场、四个概念、显式 toy 表与三套耗时口径并列；14 页 Deck 用 slide 3/5/6/7 承接；但 slide 14 卡片 2/3 与 slide 2 的措辞仍待下次构建修正（本轮不改 PPTX） |
| 导师 | 通过 | 总提升里数据、训练配方与架构贡献混在一起；部分基线用原论文分数；QA 语料私有；耗时只是单卡前向 | MD 已把创新分为范式/系统/监督三层，用 Table 3 同数据 AR 对照拆出 +1.3/+1.9；主结果与推理扩展分节；三条后续实验标为讲者延伸；Deck slide 8/9/11 与 MD 一致 |
| UI 设计师 | 通过（有告警） | 14 页 Deck 的图片编号混用教学 Fig. 1–4 与原文 Fig. 1–13；slide 9/14 为纯文字卡片，密度高；check_deck 报 9 页小字号可读性提示 | 已核实实际为 14 页、12 张嵌入媒体、14 页 notes；把“12 页 / 0 问题”旧记录改为实测结果；9 条 readability advisory 与“full-slide visual preview not performed”如实登记，未伪造目视通过 |
| 原作者 | 通过 | 首稿用 `pdftotext -layout` 读 Table 1 时多行数值错位；AR 对照误用默认两阶段数字会错配 +1.3/+1.9；A.4 空答案历史与 Fig. 13 失败案例容易被过度解释 | 用 `pdftotext -raw` 重读 Table 1 并逐行核对；统一以单阶段 65.4/74.7 对比 AR SFT；MD 与 论证图 均把 Table 3/6/7/8 的适用范围、基线来源和可视化限制写明；当前 PPTX 的残余文字错误已列入边界清单 |
| 备课老师 | 通过（附板书修正建议） | slide 5 的解码 toy 早于 slide 6 的损失铺垫；slide 8/9 缺显式“假设→干预→对照→指标→反事实”板书框；slide 7/10/14 的讲者备注或卡片存在口径错误 | 在下方给出课堂前因后果卡、五个可算 toy、反事实清单与 3 道检查题；给出 slide 逐页时间与板书顺序修正；标注哪些已落实到 MD/notes、哪些因本轮 REVIEW-only 暂未改 PPTX |

## 原文全量清点

覆盖口径：以 PDF 切页 p.1–p.23 的原文顺序逐项清点，包含全部 13 张图（Fig. 1–13）、8 张表（Table 1–8）、8 个编号公式（Eq. 1–8）与 Appendix A.1–A.4 / Appendix B；MD 指 [VideoJev-zh.md](VideoJev-zh.md)（英文版结构相同），PPT 页码为当前 [VideoJev-sharing.pptx](VideoJev-sharing.pptx) 的 1-based 页码。原论文没有 Algorithm 伪代码；核心流程由 Sec. 2.1–2.4 与 Fig. 2 描述。

| 来源（Fig/Table/Eq/页） | 原文内容（一句话） | 关键数字/符号 | 在 MD 哪里讲 | 配图/SVG 或 source figure | 在 PPT 哪页 | 覆盖方式（完整/精简/明确省略+理由） |
| --- | --- | --- | --- | --- | --- | --- |
| p.1 标题、摘要、作者、Fig. 1 | 提出 VideoJev（System One 视频理解与交互模型）；上方是直接决策与共享计算示意，下方是定位/问答的质量-延迟散点图 | arXiv:2610.18615v1，2026-10-13；4B/35B-A3B；定位 65.3/67.7 mIoU；问答 74.3/79.5；作者 Yuhan Zhu、Xiangyu Zeng、Qingyi Si、Limin Wang 等，NJU/JD.com/UCAS/THU/XMU/SJTU/USTC/FDU | 前 30 秒、2-3 分钟、单页速查表 | `src-fig1-overview.png`（原文 Fig. 1）；slide 13 备份使用 | slide 1、13（备份） | 精简；原文 Fig. 1 只在备份页与 MD 对照处出现；MD 图注把 Fig. 1 描述成“统一候选格式与输出示例”，实为 Fig. 2 内容，见边界清单 |
| p.2 Sec. 1 引言与贡献 | 说明逐 token 生成慢、答案空间小、视频前缀重复计算三个痛点，并列出三项贡献 | 三条贡献：统一候选打分；训练/推理共享前缀（Joint/Cached）；4B 与 35B-A3B 在 7 个基准评测与 AR 对照 | 故事主线 F1-F3、前 30 秒、角色评审补充 | 教学 `fig1-overview-zh.svg` / `-en.svg` | slide 1、2、3 | 完整（贡献逐条改写为痛点-机制-证据） |
| p.3 Sec. 2.1、Eq. 1、Fig. 2 | 去掉最终 MLP 与 LM head，改用两个标记读出与共享打分头；Fig. 2 展示统一候选、共享前缀与两类决策输出 | 标记 `option_end` 与 `decide`（embedding 用 `im_end` 初始化）；W_q/W_k 投影到 512 维并 L2 归一化；s_i = 10 u^T v_i + b；初始化 std 0.005、偏置 0；决策读出 h_d 与候选状态 h_i | 2-3 分钟核心设计、3.1、3.2 | 教学 `fig3-candidate-scorer-zh.svg` / `-en.svg`；`src-fig2-framework.png`（原文 Fig. 2） | slide 4、5（教学图）；slide 12（原文 Fig. 2） | 完整；公式、符号与初始化均覆盖 |
| p.4 Sec. 2.2、Eq. 2 | 将帧对作为候选，用候选中点是否落在事件集合内生成多标签目标，逐候选 BCE | p_i = σ(s_i)；y_i = 1{t_i ∈ G}；L_BCE 对有效候选求和；中点标签不清洗或取整 | 概念 3、3.3 | `fig4-prefix-reuse-zh.svg` / `-en.svg`（教学流程）；`src-fig6-case-charades.png` | slide 3、6 | 完整 |
| p.4 Sec. 2.2、Eq. 3 | 用时长加权的 Soft IoU 监督整体覆盖，避免 BCE 只逐点判断导致碎片 | L_IoU = 1 − Σ d_i p_i y_i / Σ d_i [y_i + p_i(1 − y_i)]，d_i = r_i − ℓ_i；无正标签时省略，保留 BCE；边界不做取整 | 2-3 分钟费曼小例子、3.3 | 教学 `fig2-evidence-zh.svg` / `-en.svg` 与 `fig4-prefix-reuse-zh.svg` | slide 6、8 | 完整 |
| p.4 Sec. 2.2、Eq. 4 | 将 logit 按 τ 平移后做最大和连续区间解码（Kadane） | t_i = s_i − log(τ/(1−τ))；τ = 0.25；smoothing window 1；全负时退化为最强单候选；轻量边界后处理；O(K) | 2-3 分钟 toy、3.3 | 教学 `fig3-candidate-scorer-zh.svg`（六候选 toy） | slide 5、6 | 完整；τ 与 window 在全部实验固定为 0.25/1 |
| p.5 Sec. 2.3、Eq. 5 | 多选问答把选项文本作为候选，用 softmax 与交叉熵训练；训练时按与答案无关的固定置换重排选项 | p_i = softmax(s_i)；L_CE = −log p_y；涉及选项位置或前文指代的问题保留原序；推理保持给定顺序并 argmax | 3.4 | 教学 `fig3-candidate-scorer-zh.svg` 选项打分 toy | slide 3、5 | 完整 |
| p.5 Sec. 2.4、Eq. 6 | 两阶段训练的阶段一：只训打分头（backbone 与新标记 embedding 冻结），用 30% 视频 | 模型 Qwen3.5-4B 与 Qwen3.6-35B-A3B；阶段一 L_TG = L_BCE，L_QA = L_CE；QA 语料约 240K 题、约 19K 视频，选项 4–5 个；内容与能力列表 | 3.5、复现清单 | 无独立图；文字表与公式块 | slide 8（消融）；slide 14 卡片 2 有误，见边界 | 精简；私有语料只按论文描述，未扩写采集细节 |
| p.5 Sec. 2.4、Eq. 7、Eq. 8 | 阶段二：在剩余 70% 视频上解冻语言骨干、标记 embedding 与打分头，联合训练两任务 | L_TG = L_BCE + 2 L_IoU；L_QA = L_CE；任务损失按问题等权平均；视觉编码器与 merger 全程冻结；每阶段 1 epoch、独立优化器与调度 | 3.5、边界条件与风险 | 无独立图 | slide 8、11；slide 14 卡片 2 误述 | 完整；公式与冻结范围逐项核对 |
| p.6 Sec. 3.1 训练设置与评测协议、Table 1 | 给出训练超参、三个时序定位基准与指标、延迟测量口径；Table 1 报告 15 行模型的定位结果 | 64 H200、BF16、batch 64、2 fps、最多 144K token、80% 视觉预算；AdamW wd 0.01、clip 1.0；5% warmup + cosine 到 10%；head LR 3e-4/1e-4；backbone LR 5e-6（4B）/2e-6（35B）；160/375 updates；ZeRO-2/ZeRO-3；VideoJev-4B 65.3 mIoU / 0.276 s；35B-A3B 67.7 / 0.336 s；Qwen3.5-4B 58.6 / 0.763 s；TimeLens2-4B 62.0 / 0.646 s；Qwen3.6-35B-A3B 56.9 / 1.054 s；GPT-5 46.7；Gemini-2.5-Pro 60.4 | 3.1、3.5、复现清单、时间定位主结果（表 1） | 文字公式与表格；辅助 `fig2-evidence-zh.svg` | slide 2、8、9 | 精简；MD 表 1 选录 7 行关键对照，未逐行抄录其余 8 行基线（Molmo2-4B、Qwen3-VL-4B、Mage-VL、VideoChat3-4B、Video-ORA-4B、Nemotron、Qwen3-VL-30B-A3B、Qwen3.5-35B-A3B）；完整 15 行在本文件核对 |
| p.7 Sec. 3.2–3.4 与 Table 2 | 报告定位、问答主结果、AR 对照、推理模式与消融；Table 2 报告 20 行模型问答结果与 LVBench 延迟 | 4B QA 四榜均值 74.3（67.9/75.0/73.6/80.6，LVBench 前向 1.123 s）；35B-A3B 79.5（73.4/81.8/77.1/85.9，1.493 s）；Qwen3.5-4B Instruct 66.3 / 1.355 s，Thinking 74.9 / 144.929 s；Qwen3.6-35B-A3B Instruct 73.8 / 2.379 s，Thinking 78.8 / 149.777 s；GPT-5.2 缺均值/耗时（73.7/85.8/--/85.6） | 3.3、3.4、3.5、视频问答主结果（表 2） | `fig2-evidence-zh.svg` / `-en.svg` | slide 8、9、10 | 精简；MD 表 2 选录 8 行关键对照，未逐行抄录其余 12 行；论文 Table 2 完整 20 行在本文件核对 |
| p.8 Table 3（AR 对照） | 在完全相同的 404,037 题、58,424 视频上用单阶段 AR SFT 对照单阶段 VideoJev-4B | VideoJev 单阶段 65.4/74.7（grounding/QA 均值）；AR SFT 64.1/72.8；平均差 +1.3/+1.9；分项：Charades 60.6 对 61.0（AR 反高 0.4）、ActivityNet 62.8 对 61.3、QVH 72.9 对 70.0；QA 67.7 对 66.9、74.9 对 74.5、73.5 对 71.4、82.6 对 78.6 | 故事主线 F2、3.2、3.5、消融与对照（表 3-8） | `fig2-evidence-zh.svg` / `-en.svg` | slide 2、8 | 完整；强调对比的是 Table 8 的单阶段 100% 变体，不是默认两阶段 |
| p.8 Table 4（Cached 对 Joint） | 同一 checkpoint 下比较 Joint 与 Cached；Joint 在 14 个模型-基准对比中 13 个不低 | 4B Joint 65.3/74.3 对 Cached 64.5/73.8；35B-A3B Joint 67.7/79.5 对 Cached 67.4/78.8；分项均值差 4B 定位 −0.8、QA −0.5；35B 定位 −0.3、QA −0.7；唯一例外是 35B-A3B QVHighlights Cached 74.1 对 Joint 74.0 | 3.6、消融与对照 | 教学 `fig4-prefix-reuse-zh.svg` / `-en.svg` | slide 7、8 | 完整；Joint 质量优、Cached 独立但稍低 |
| p.9 Table 5（联合训练对单任务） | 比较 4B 的 TG+QA 联合、仅 TG、仅 QA | 联合 65.3/74.3；TG-only 64.6（QA --）；QA-only 73.0（grounding --）；联合相对单任务平均 +0.7 mIoU / +1.3 QA | 3.5、消融与对照 | `fig2-evidence-zh.svg` / `-en.svg` | slide 8 | 完整 |
| p.9 Table 6（Soft IoU 消融） | 4B 两阶段下只去掉 Soft IoU（保留 BCE 与 CE） | BCE/CE-only 定位均值 60.7，加 Soft IoU 65.3，平均 +4.6；分基准 +6.8/+4.0/+3.2（53.3→60.1、58.8→62.8、70.0→73.2）；QA 73.9→74.3（+0.4） | 3.3、消融与对照 | `fig2-evidence-zh.svg` / `-en.svg`、`fig4-prefix-reuse-zh.svg` | slide 6、8 | 完整 |
| p.9 Table 7（最终 MLP 消融） | 4B 两阶段下去掉最终 MLP 与保留 MLP 对比 | 去掉（默认）65.3/74.3；保留 65.1/74.1；定位平均 +0.2、QA 平均 +0.2；分项差 +0.4/−0.7/−0.5/+0.4（grounding）与 0.0/−0.3/−0.6/+0.2（QA） | 3.2、消融与对照 | `fig2-evidence-zh.svg` | slide 4、5、8 | 完整 |
| p.10 Table 8（两阶段对单阶段） | 4B 两阶段与单阶段（100% 数据）对比 | 两阶段 65.3/74.3；单阶段 65.4/74.7；单阶段定位平均高 0.1、QA 平均高 0.4；MLVU 高 2.0（82.6 对 80.6）；Charades +0.5、ActivityNet 0.0、QVH −0.3 | 3.5、消融与对照 | `fig2-evidence-zh.svg` / `-en.svg` | slide 8；slide 14 卡片 2 误述 | 完整；诚实写明两阶段不是质量增益 |
| p.10 Sec. 3.5、Fig. 3 | 多查询扩展：1–10 个查询的平均前向时间与质量；Joint 边际成本低 | 40 视频/任务抽样、1–10 查询、3 条 trace 取中位；Joint 1→10 增加 55 ms 定位 / 31 ms QA；十查询端点：grounding Joint 0.39 s（mIoU 60.1）、Cached 0.85 s（58.6）、Qwen3.5-4B Instruct Cached 5.98 s（52.3）、Thinking Cached 229 s（47.8）；QA Joint 1.64 s（67.9）、Cached 2.17 s（67.1）、Direct Cached 2.13 s（60.0）、Direct Joint 1.67 s（58.7）、CoT 40.13 s（60.2）、Thinking 1393 s（66.4） | 3.6、查询扩展与校准 | `src-fig3-multi-query.png`（原文 Fig. 3） | slide 2、7、10 | 完整；明确质量标签来自完整基准另行评测，不是 40 个抽样视频 |
| p.11 Fig. 4、校准分析 | 用可靠性图与 ECE 评估未校准概率；高置信预测仍较准 | 10 个等宽分箱、每箱至少 20 题；MLVU 七任务均衡权重；ECE（4B/35B-A3B）：LVBench 11.80/11.58、Video-MME 8.75/6.69、LongVideoBench 7.71/8.63、MLVU 6.35/5.62；四榜均值 8.65/8.13 pp；LVBench 35B-A3B 591 个置信度 ≥99% 预测准确率 95.8%，整体 73.4%；无校准训练 | 查询扩展与校准、边界条件与风险 | `src-fig4-calibration.png`（原文 Fig. 4） | slide 10、11 | 完整；说明无温度缩放/选择性预测实验 |
| p.11–p.12 Sec. 4 Related Work | 梳理视频理解、时序定位、多选问答、直接决策与 Jev 系谱 | 引用 Jev 相关工作 [2,38] 等；将 VideoJev 与视频推理、agent 接口区分；无实验数字 | 角色评审补充（导师/原作者视角） | 无图 | slide 1、11（背景） | 精简；不逐条列参考文献，仅保留与主张相关的定位与边界 |
| p.12 Sec. 5 Future Work 与 Sec. 6 Conclusion | 提出更广决策任务、开放式 agent 工作流、流式/增量视觉编码与校准感知训练等未来方向；总结全文 | 明确列出的未来任务：动作识别、事件检测、场景状态分类、视觉条件验证；System Two 组织决策空间、System One 评估；流式编码、内存管理、校准感知训练、选择性预测；均无实验数字 | 边界条件与风险、角色评审补充 | 教学 `fig4-prefix-reuse-zh.svg`（系统位置） | slide 11、14（讨论） | 完整（仅作为边界/未来工作，不写成已实现） |
| p.13–p.17 参考文献 | 63 条引用，覆盖基准、模型、时间定位与直接决策工作 | [2,38] Jev 相关；[55] TimeLens / TimeLens-Bench；[57] MLVU；[61] TimeLens2；[33,34] Qwen 骨干；[31,13,4,30] 基线来源；正文无新增数字 | 角色评审补充（出处） | 无图 | 无 | 明确省略；仅作为出处核对，不逐条进 MD/Deck |
| p.18 Appendix A / A.1 延迟协议 | 说明延迟测量的同步前向计时、warm-up、上下文与解码上限；Table 1 覆盖完整 Charades（1,313 视频/3,363 查询），Table 2 覆盖完整 LVBench（103 视频/1,549 题） | 单卡空闲 H200、batch 1；累加视觉编码、prefill、所有解码步（含 Thinking）到 EOS/输出上限后除以查询数；不含视频加载/解码、预处理、传输、后处理；被截断/无效输出仍计入；每视频一次不计时 warm-up；greedy 上限 4,096（Nemotron 1,024）；Molmo2 上下文 110,592（YaRN factor 3）；FP32 scoring heads/routers；QA 256K 上下文、最多 2,048 帧、640×640、80% 视觉预算 | 3.6、评测地图、复现清单、边界条件与风险 | 无图；`fig4-prefix-reuse-zh.svg` 仅作教学 | slide 9、10、11 | 精简；关键口径写入 MD，完整协议留在原文/本文件；不把前向时间说成端到端在线延迟 |
| p.19 Appendix A.2 性能评测与 Fig. 3 多查询细节 | 说明各基准评测设置、其他基线沿用已发表分数、选项解析规则与多查询采样 | 定位 4 fps、144K 上下文（147,456 token）、114,688 输入预算；无效区间计失败；其他基线保留 published scores；QA 固定 256K、MLVU 七任务平均；Qwen 采样 Instruct 0.7/0.8、Thinking 1.0/0.95、top-k 20、presence penalty 1.5、最多 32,768 输出；Fig. 3 每任务 40 个视频（Charades 时长四分位各 10 个；Video-Holmes 8 层各 5 个），1–10 原生问题，2 fps、640×640、262,144 上下文，3 条 trace 取中位、10,000 次分层 bootstrap 95% CI | 评测地图、查询扩展与校准、复现清单 | `src-fig3-multi-query.png` | slide 9、10 | 精简；采样分层与质量标签独立评测已写入 MD；其余解析实现细节留原文 |
| p.19 Appendix A.3 AR 对照训练设置 | 给出同数据 AR SFT 的具体训练与评测设置 | 404,037 题、58,424 视频；1 epoch、546 updates；XTuner FSDP2、batch 64、147,456-token packs；LR 5e-6、5% warm-up、cosine 至 5e-7；answer-token CE 含 EOS；目标为 JSON 区间对（秒）或选项字母；Thinking 禁用；定位/QA 评测上下文 147,456/262,144；greedy 256/16 tokens；定位只评首个区间；无效/截断计失败 | 3.5、消融与对照（表 3-8）、复现清单 | 无图 | slide 8 | 精简；关键对照口径写入 3.5，完整设置留原文/本表 |
| p.19–p.20 Appendix A.4 推理模式与 Direct 基线 | 说明 Cached/Joint 定义、Direct 预测与空答案历史敏感性 | Cached 从同一缓存独立复制；Joint 单次因果前向，后题可见前题文本/候选但无答案；AR Joint 仅适合单 token 输出，CoT/Thinking/区间走 Cached；Direct 只预测一个选项 token；无约束读出时 103 个首问全有效，1,418/1,446 个后续问题输出 `im_end`；插入先前答案（即使错误）恢复有效选项；报告结果用完整 turn、统一前缀、无插入答案、选项 token masking | 3.6、附录 A.4 的复现提醒、边界条件与风险 | `src-fig5-direct-inference.png`（原文 Fig. 5） | slide 12（备份） | 完整；注意这是实现敏感性观察，不是基准分数 |
| p.20 Fig. 5 | Qwen3.5-4B Direct 的 Cached 与 Joint 推理示意，空 Answer 槽与标记读出 | 共享视频 cache；Joint turn：USER 问题+选项 `im_end`，ASSISTANT `think` 空，Answer 槽读出，`im_end`；只保留合法选项 token | 3.6、附录 A.4 的复现提醒 | `src-fig5-direct-inference.png` | slide 12（备份） | 完整（备份页） |
| p.20 Fig. 6 Case 01 | Charades-STA 27.3 s 视频上一次前向答 6 问，展示其中 3 问 | Q2 GT [5,10] s：4B [5,11] s IoU 0.833，35B [5,10] s 1.000；Q3 GT [11,12] s：4B [10,12] s 0.500，35B [11,12] s 1.000；Q4 GT [10,11] s：两者均 [10,11] s 1.000 | 3.3、3.6、定性案例 | `src-fig6-case-charades.png`（原文 Fig. 6） | slide 6 | 完整 |
| p.21 Fig. 7 Case 02 | ActivityNet 147.4 s 复合跳绳事件定位 | GT [5,37] s；4B [2,40] s / 0.842；35B [4,39] s / 0.914 | 定性案例（仅一句描述） | 未抽取 | 未上 Deck | 明确省略；与 Case 01/03 的定位叙事重复，Appendix B 八个案例中仅保留 01/07/08 作 15 分钟代表性例证；已在边界清单披露缺少 source figure |
| p.21 Fig. 8 Case 03 | QVHighlights 150.0 s 干扰片段中找煮面事件 | GT [78,91] s；4B 与 35B 均 [78,91] s / 1.000 | 定性案例（仅一句描述） | 未抽取 | 未上 Deck | 明确省略；同上，定性冗余；未抽取原因记录于此 |
| p.21 Fig. 9 Case 04 | LVBench 3,665.5 s 长视频上一问 18 题，展示 Q1/Q2 | Q1 GT D，4B/35B 均 D（>99.9%）；Q2 GT B，4B/35B 均 B（>99.9%） | 未展开 | 未抽取 | 未上 Deck | 明确省略；体现多题型单次前向但 15 分钟主线已由 Fig. 6/10/12 覆盖；未抽取 |
| p.22 Fig. 10 Case 05 | LongVideoBench 538.1 s 事件后续关系题，6 选项 | GT E；4B/35B 均选 E（>99.9%）；其余选项均 <0.1% | 未展开 | 未抽取 | 未上 Deck | 明确省略；长视频 6 选项正确示例，与主线 Fig. 12 对照价值有限；未抽取 |
| p.22 Fig. 11 Case 06 | MLVU 500.1 s 重复场景计数（carving pumpkin 共 5 次） | GT A（5）；4B A 71.6%、B 28.3%、C 0.1%、D <0.1%；35B A 87.2%、B 12.7%、C 0.1%、D <0.1% | 未展开 | 未抽取 | 未上 Deck | 明确省略；计数成功案例，与主线 Fig. 13 计数失败案例相对；未抽取，见边界 |
| p.22 Fig. 12 Case 07 | LVBench 6,856.5 s 长视频意图推断分歧，4 选项 | GT C Arresting；4B 选 B 87.8%（C 仅 0.7%，A 8.0%，D 3.6%）；35B 选 C 87.2%（A 6.7%，B 6.0%，D <0.1%） | 定性案例：跨规模的共识与分歧、角色评审补充 | `src-fig7-case-intent.png`（原文 Fig. 12） | slide 13（备份） | 完整；仅作定性示例，不作整体统计 |
| p.23 Fig. 13 Case 08 | Video-MME 38.0 s 小物体计数共同失败案例 | GT B（4 本）；4B 选 D（3 本）64.6%，正确项 7.5%（A 27.8%，C 0.1%）；35B 选 A（2 本）63.4%，正确项 32.1%（C <0.1%，D 4.4%） | 边界条件与风险、定性案例 | `src-fig8-case-failure.png`（原文 Fig. 13） | slide 11 | 完整；明确仅为单个定性失败例，不能推总体错误率 |

### 清点备注与不可独立复现/外部依赖

- **私有 QA 语料**：论文只写“internally curated corpus of roughly 240K multiple-choice questions over about 19K videos”，给出题材、能力、时长（4 分钟到近 2 小时）与 4–5 选项，但未给题目清单、采集/标注协议、去重与划分；QA 结果无法仅靠论文复现。`[外部补充]` 归档博客也称 QA 语料未说明公开；本轮未发现发布链接。
- **基线来源与缺项**：Appendix A.2 明说 “Other baselines retain published scores”。Table 1 的 GPT-5、Gemini-2.5-Pro 无延迟；Table 2 的 GPT-5.2、Gemini-3-Pro、Claude-Opus-4.5、Seed2.0-Pro 缺部分列或四榜均值。它们是原论文报告的外部数字，本轮未重新跑基线。
- **计时范围**：除特别说明外，Table 1/2 与 Fig. 3 是单卡 H200、batch 1、仅前向的同步计时，含视觉编码、prefill 与解码步，不含视频加载/解码、预处理、传输、后处理；不含流式、在线端到端延迟、多卡吞吐。Fig. 3 为每任务 40 个视频的分层抽样与 3 条 trace 中位数，95% CI 来自 10,000 次 bootstrap；图上质量标签来自完整基准另行评测。
- **校准口径**：Fig. 4 是未校准概率的可靠性图（10 个等宽分箱、每箱至少 20 题，MLVU 七任务均衡权重）；ECE 8.65 / 8.13 pp 是四个基准的均值；95.8% 高置信子集准确率仅指 LVBench 35B-A3B 上 591 个置信度至少 99% 的预测，不能当作部署校准保证。论文无温度缩放、校准训练或选择性预测实验。
- **冻结模块与任务范围**：视觉编码器与 merger 全程冻结；定位粒度由帧对候选决定；QA 是 4–5 选 1 闭集，不是开放生成；输入是离线完整视频且只用帧（无字幕、无音频）；System Two 组织/开放 agent 工作流、流式与可靠性训练只在 Future Work 出现，无实验结果。
- **未独立复现**：本轮未重跑训练、评测或代码仓库；表 1/2 中的 baseline 分数与延迟是原文值；论文未报告随机种子或方差，未给“轻量边界后处理”和“整批无正标签时 Soft IoU 省略”的代码级细节，无法从论文复原精确实现。
- **取整/均值口径**：Table 1 中 VideoJev-4B 三个分基准 mIoU 为 60.1/62.8/73.2（简单平均 65.37，表内 Avg 印 65.3）；Table 2 中 VideoJev-35B-A3B 四榜为 73.4/81.8/77.1/85.9（简单平均 79.55，表内 Avg 印 79.5）。这是保留原文显示精度与按未取整值汇总的差异，本文件不改写论文数字；引用时以表中印刷值为准并保留口径说明。
- **未抽取的 Appendix B 图**：论文 Fig. 7–11（Case 02–06）未抽取到 `assets/`，MD 与 Deck 未使用；已在上面逐行标为明确省略并说明理由，但应视为当前交付的素材缺口，而不是论文缺图。
- **MD 图注问题**：`VideoJev-zh.md` 与 `VideoJev-en.md` 将 `assets/src-fig1-overview.png` 的图注写成“统一候选格式、标记读出，以及定位 / 问答输出示例”，但原文 Fig. 1（p.1）实际是上方 Direct decisions / Shared computation 流程示意与下方两个质量-延迟散点图；统一候选格式图是原文 Fig. 2（p.3）。图本身已正确嵌入，问题是图注错配；本轮 REVIEW-only 未改 MD，列为待修正项。
- **当前 Deck 残余不一致**：slide 14 卡片 2 把 Stage 1 说成用 Soft IoU 监督（论文是阶段一仅 BCE/CE，阶段二才加 2×Soft IoU 并训练语言骨干与标记）；slide 14 卡片 3 的 “Cached inference cuts per-query latency about 2x and makes 1,000-query video search practical” 无原文依据，且 Fig. 3 十查询端点是 Joint 比 Cached 更快；slide 14 边界中的 “1 s on Charades-STA” 在论文未报告；slide 7 备注的 “73.9 versus 74.2” 与 Table 4（4B Cached/Joint QA 73.8/74.3）不符；slide 10 备注把 “55 ms … 31 ms” 写成 “55 ms cached and 31 ms joint”（原文均为 Joint）；slide 2 的 “with no loss in accuracy” 对 4B 四榜均值 74.3 对 74.9 是过度概括，slide 9 已有正确 caveat。以上均在本轮只记录、未改 PPTX/MD。

## 论证图

以下 16 条主张按“核心主张 → 证据等级 → 证据锚点 → 能证明 → 不能证明/边界 → MD 落点 → PPT 落点”登记；证据等级限定为 直接证据 / 间接证据 / 讲者推断 / 外部补充。PPT 页码为当前 14 页 Deck 的 1-based 页码；标“备份”的是第 12–14 页。

| Claim ID | 核心主张 | 证据等级 | 证据锚点（PDF 页/Sec/Fig/Table/Eq） | 能证明 | 不能证明/边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 在同一份数据与单阶段训练下，统一候选打分头优于逐 token 自回归 SFT | 直接证据 | Table 3 p.8; Sec. 3.4 p.7; Appendix A.3 p.19; Sec. 1 p.2 | 同为 404,037 题、58,424 视频、单阶段 100% 数据：单阶段 VideoJev-4B 65.4 mIoU / 74.7 QA，AR SFT 64.1 / 72.8，平均 +1.3 / +1.9；说明在控制训练数据后架构本身有增益 | 只控制了一个 AR 配方（Qwen3.5-4B、XTuner FSDP2、1 epoch 546 updates、greedy、Thinking 关闭）；不能证明所有 AR 方法或 Thinking 模式不如它，也不能把相对 Instruct 的总提升 +6.7 / +8.0（4B）、+10.8 / +5.7（35B）都归因于架构；无方差/显著性检验 | 故事主线 F2、3.2、消融与对照（表 3-8） | slide 2、8（主线） |
| C2 | 去掉最终 MLP、改用两个标记读出的 512 维 L2 归一化点积共享打分头，可以在不损质量下统一两类任务 | 直接证据 | Eq. 1 p.3; Sec. 2.1 p.3; Table 7 p.9; Fig. 2 p.3 | Table 7（4B 两阶段）去掉最终 MLP 为 65.3 / 74.3，保留为 65.1 / 74.1，定位与 QA 均值各 +0.2；Eq. 1 清楚给出 h_d / h_i、512 维归一化、固定缩放 10 与可学习标量 b；`option_end` / `decide` 用 `im_end` 初始化 | Table 7 只测 4B 两阶段，且比较的是“去掉 vs 保留最终 MLP”，不能分离投影维度、缩放 10、偏置项各自的贡献；未报告 35B-A3B 的 MLP 消融；保留 MLP 的差异很小，不能宣称 MLP 有害 | 2-3 分钟核心设计、3.2 | slide 4、5（主线）；slide 12（备份原文 Fig. 2） |
| C3 | 时长加权 Soft IoU 提供的覆盖监督是 4B 定位增益最大的单项消融来源 | 直接证据 | Eq. 3 p.4; Sec. 2.2 p.4; Table 6 p.9 | 4B 两阶段下仅去掉 Soft IoU（保留 BCE/CE）：定位均值 60.7→65.3（平均 +4.6），分基准 +6.8/+4.0/+3.2；QA 73.9→74.3（+0.4）；说明仅靠逐候选 BCE 不够，覆盖项有效 | 只测 4B 两阶段；无 35B-A3B 消融；未单独消融 BCE、τ 或边界后处理；QA 仅 +0.4，不能把 QA 提升主要归给 Soft IoU；在无正标签批次和整批负样本下的处理未给代码细节；不能证明对其他定位粒度同样 +4.6 | 2-3 分钟费曼小例子、3.3、消融与对照 | slide 6、8（主线） |
| C4 | 视频前缀只编码/预填一次，多查询 Joint 的边际前向成本仅 55 ms（定位）/ 31 ms（QA）；十查询平均每题 0.39 / 1.64 s | 直接证据 | Fig. 3 p.10; Sec. 3.5 p.10–11; Appendix A.1 p.18–19; Table 4 p.8 | 40 视频/任务的分层抽样、1–10 查询、同序问题、2 fps、3 条 trace 中位；Joint 问题数 1→10 只增 55 ms 定位 / 31 ms QA；十查询端点 0.39 s（mIoU 60.1）/ 1.64 s（Acc 67.9）；Fig. 3 质量标签是完整基准另行评测 | 只是单卡 H200、batch 1、仅前向计时，不含视频加载/解码、预处理、传输、后处理；不能推出在线/流式/多卡吞吐；40 个抽样视频的耗时不能直接当完整基准延迟；1.64 s 不能乘十当十题总成本（10×0.39=3.9 s 与 10×0.85=8.5 s 仅为按端点推导的示意）；不能证明 1,000 查询场景 | 3.6、查询扩展与校准、边界条件与风险 | slide 7、10（主线）；slide 2（摘要数字） |
| C5 | Joint 推理质量不低于 Cached，且当前因果注意力实现没有答案泄漏 | 直接证据 | Table 4 p.8; Sec. 3.4 p.7–8; Sec. 2.1 p.3; Appendix A.4 p.19 | 同一 checkpoint 下 14 个模型-基准组合中 13 个 Joint 不低于 Cached；4B 定位 65.3 对 64.5、QA 74.3 对 73.8；35B 定位 67.7 对 67.4、QA 79.5 对 78.8；Joint 拼接时后题能看到前题文本与候选，但论文不插入参考或预测答案 | “无答案泄漏”靠构造与作者说明，论文未给出覆盖全测试集的泄漏审计或攻击测试；Joint 使问题相互耦合、依赖顺序；Cached 质量差很小（4B 定位差 0.8），不能在需要题目严格独立时宣称 Joint 无害；Table 4 只有单次训练结果，无置信区间 | 3.6、消融与对照 | slide 7（主线）；slide 12（备份） |
| C6 | 联合训练定位与问答优于只训练单任务 | 直接证据 | Table 5 p.9; Sec. 2.4 p.5 | 4B 联合 65.3 / 74.3；仅定位 64.6（QA --）；仅问答 73.0（grounding --）；联合相对单任务平均 +0.7 mIoU / +1.3 QA；支持两任务共享 readout 的相互促进 | 只测 4B；未报告 35B 的单任务消融；单任务模型的有效训练步数/数据使用量是否与联合严格等量未展开；不能证明任何任务对都能无负迁移联合；差异幅度中等 | 3.5、消融与对照 | slide 8（主线） |
| C7 | 两阶段（30% 头对齐 + 70% 联合适配）不是定位/问答质量优于单阶段的理由 | 直接证据 | Table 8 p.10; Sec. 2.4 p.5; Sec. 3.1 p.6 | 4B 两阶段 65.3 / 74.3；单阶段 65.4 / 74.7（单阶段平均高 0.1 / 0.4）；MLVU 单阶段 82.6 对 80.6（+2.0）；说明两阶段的收益不是最终质量更高；两阶段属于训练稳定性/对齐调度设计 | 论文未解释作者选两阶段而非单阶段的真实原因，未比较训练时间、显存或稳定性，也未给 35B 的单阶段对照；不能因此断言两阶段无价值，也不能把两阶段当成主要创新；不能根据 Table 8 推出单阶段在所有场景更好 | 3.5、消融与对照 | slide 8（主线）；slide 14 卡片 2 误述（备份） |
| C8 | 从 4B 稠密模型扩到 35B-A3B MoE 只增加 22% 计时延迟却提升定位与问答质量 | 直接证据 | Table 1 p.6; Table 2 p.8; Sec. 3.2–3.3 p.7 | VideoJev-4B→35B-A3B：定位均值 65.3→67.7（+2.4 mIoU）、延迟 0.276→0.336 s（约 +22%）；QA 74.3→79.5（+5.2）、延迟 1.123→1.493 s；35B-A3B 在 Table 1/2 开源组领先 | 不同骨干的容量、预训练数据与 MoE 结构变化混杂，不能把 +2.4 / +5.2 归因于打分头设计；无训练算力对照、无重复种子；延迟仍只是单卡 batch 1 前向；35B-A3B 与 4B 绝对延迟差虽小，但训练成本未报告 | 时间定位主结果（表 1）、视频问答主结果（表 2） | slide 9（主线）；slide 13（备份） |
| C9 | 问答质量接近或略超 Thinking 基线，同时前向时间约快 129× / 100×；但 4B 四榜均值仍低 0.6，不能说 “no loss in accuracy” | 直接证据 | Table 2 p.8; Sec. 3.3 p.7; Fig. 1 p.1; Table 1 p.6 | QA 四榜均值：4B 74.3 对 Qwen3.5-4B Thinking 74.9（低 0.6），35B-A3B 79.5 对 Qwen3.6-35B-A3B Thinking 78.8（高 0.7）；LVBench 前向时间 1.123 s 对 144.929 s（约 129×）、1.493 s 对 149.777 s（约 100×）；相对各自 Instruct 定位为 2.8×–3.1×（0.763/0.276 与 1.054/0.336） | 129×/100× 仅指 QA 对 Thinking 的单卡 H200 前向计时，不是端到端，也不是 grounding；Thinking 仍在 Video-MME 与 MLVU 上领先；不能说所有指标无损，slide 2 的概括过强；不能把该倍数外推到其他视频长度、批量或模型 | 评测地图、时间定位主结果（表 1）、视频问答主结果（表 2）、故事主线 F1 | slide 2、9（主线）；slide 11（边界） |
| C10 | 未校准的候选概率总体过度自信，但高置信子集仍有区分度；论文报告 ECE 与子集准确率，并未做校准训练 | 直接证据 | Fig. 4 p.11; Sec. 3.5 p.11 | ECE 四榜均值 8.65 pp（4B）/ 8.13 pp（35B-A3B）；分基准 6.35–11.80 pp；10 个等宽分箱每箱 ≥20 题；LVBench 35B-A3B 上 591 个置信度 ≥99% 预测准确率 95.8%，整体 73.4%；无校准训练；Jev 的 RL 校准与 VideoJev 区分 | ECE 依赖分箱与样本，不能当逐样本可靠性保证；高置信子集 95.8% 不是校准曲线；没有温度缩放、校准感知训练或拒绝/选择性预测实验；不能据此给业务阈值背书；Fig. 4 只覆盖 QA 四榜，不覆盖 grounding 概率 | 查询扩展与校准、边界条件与风险 | slide 10、11（主线） |
| C11 | 论文只验证闭集候选、离线完整视频、帧对粒度与单连续区间/单选项任务；开放生成、流式、多区间与 System Two 工作流未验证 | 直接证据 | Sec. 2.2–2.3 p.4–5; Sec. 5 p.12; Appendix A.4 p.19–20 | 原文明确限定候选集、帧对候选与离线输入；Future Work 列出的动作识别、事件检测、场景状态分类、视觉条件验证、开放 agent 与流式/校准训练均无实验；系统限制在 `decide` / `option_end` 闭集输出 | 不能据此断言方法在开放任务一定失败；论文没有做这些负向实验；“System One” 是接口定位与未来愿景，不能讲成已实现通用 agent；帧对具体分辨率/1 s 说法原文未给 | 3.3、边界条件与风险、角色评审补充 | slide 11、14（主线/备份讨论） |
| C12 | QA 监督约 240K 题、约 19K 视频的语料是内部构建，论文未给可复现清单；连同定位数据构成 404,037 题的训练集 | 直接证据（复现缺口）；外部补充 | Sec. 2.4 p.5; Appendix A.3 p.19; Table 3 p.8; 外部补充：归档博客 | 论文写明 approximately 240K MCQ / about 19K videos、4–5 选项、领域与能力列表、4 分钟到近 2 小时时长；Table 3 写明训练对照用过 404,037 题、58,424 视频；论文未附 QA 数据链接；归档博客也没给出可下载清单 | 无法核对题量精确值、题目构成、采集与标注流程、去重/污染控制、各评测集分布；不能仅靠论文复现 QA 成绩；不能断言发布或未发布（本轮无联网检索，仅见目录/博客未列数据链接） | 3.5、复现清单、边界条件与风险 | slide 11、14（主线/备份） |
| C13 | 主表中部分基线分数沿用各自原论文，且有模型缺延迟或整列；因此“最好”只覆盖论文报告的可用对比 | 直接证据 | Appendix A.2 p.19; Table 1 p.6; Table 2 p.8; Sec. 3.1 p.6 | Appendix A.2 明说 other baselines retain published scores；Table 1 GPT-5/Gemini-2.5-Pro 无延迟，Table 2 GPT-5.2/Gemini-3-Pro/Claude-Opus-4.5/Seed2.0-Pro 有缺项；VideoJev/Qwen 重评采用论文口径 | 不能把表内对比当作所有基线在同一硬件/同一 prompt/同一帧采样下的严格重跑；不能用缺项补齐排名或声称在所有列击败专有模型；没有显著性检验；不同基线的分辨率/上下文/输出设置按原论文 | 评测地图、时间定位主结果（表 1）、视频问答主结果（表 2） | slide 9（main caveat） |
| C14 | Fig. 13 的小物体计数共同失败说明两规模模型在细粒度计数上仍弱，但它只是单个定性失败例 | 直接证据（定性） | Fig. 13 p.23; Appendix B p.20–23 | Video-MME 38.0 s 片段问桌上有几本书：GT 4 本（B）；4B 选 3 本（D）64.6%，给正确答案 7.5%；35B-A3B 选 2 本（A）63.4%，给正确答案 32.1%；两规模共享同一失败模式 | 只有一个案例，不能计算整体错误率、不能代表所有计数问题或 Video-MME 总体；不能推出模型不能计数（Fig. 11 成功案例也存在，但未抽取）；不能说明失败由小物体/帧采样/训练数据中的哪一因素导致；不能据此否认平均 benchmark 增益 | 边界条件与风险、定性案例 | slide 11（主线） |
| C15 | “System One / Jev” 系谱是论文的外部背景，博客是二手线索而非事实来源 | 外部补充 | 外部补充：blog 归档与目录 #91；Sec. 4 p.11–12 与参考文献 [2,38] p.13–17 | 归档博客提供阅读线索：将 Jev 指向 TypeSafe AI 2026-09 的文本/视觉决策工作，并重复了 100×、+1.3/+1.9、十查询 0.39/1.64 s、ECE 等数字；论文 Related Work 引用 Jev 相关工作并采用 System One 定位；目录记录 #91 给出来源与链接 | 本轮未联网核实 TypeSafe AI 的具体日期、博客数字或内部 QA 语料是否公开；博客不是论文实验；不能把博客独有说法（如语料发布状态）写成论文结论；System One 概念起源需按外部引用标注，不算本论文贡献 | 前 30 秒、角色评审补充 | slide 1、14（备份） |
| C16 | “Cached 将单查询延迟降低约 2×、使 1,000 查询视频搜索可行”与原文证据不符，是当前 Deck 的残余错误 | 讲者推断 / 原文未报告 | 原文未报告 1,000 查询；Sec. 3.5 p.10–11 与 Fig. 3 仅 1–10 查询；Table 4 p.8 | 直接可核对的端点：十查询 grounding Joint 0.39 s 对 Cached 0.85 s，QA Joint 1.64 s 对 Cached 2.17 s；因此在该设置下 Joint 比 Cached 更快，Cached 并未表现 2× 优势；1,000 查询无实验 | 论文未报告 1,000 查询、未报告 Cached 相对 Joint 的 2× 单查询加速；不能把 Cached 描述成速度卖点来替代 Joint；该主张出现在 slide 14 卡片 3，需下次构建删除或改成“Joint 十查询 0.39/1.64 s，多查询边际 55/31 ms，Cached 仅小幅掉点换独立性”；本轮 REVIEW-only 未改 PPTX | 3.6、边界条件与风险（正确口径） | slide 14 卡片 3（残余错误，备份） |

### 关键主张反证审查摘要

- **C1（架构优于 AR）**：反证点是“只控制了一个 AR 配方和单阶段设置”。支撑仍强的是同数据同阶段的差 +1.3 / +1.9，以及本文件已明确 Table 3 取自 Table 8 的单阶段变体；不能把相对 Instruct 的总提升全归给架构。
- **C3（Soft IoU 是最大单项）**：反证点是“只有 4B 两阶段、无 35B 与 BCE 单独消融”。Table 6 的 +4.6 是现有最直接的因果对照，但边界要说到数据集/模型规模与 QA 只 +0.4。
- **C4（前缀复用提速）**：反证点是“计时口径窄、抽样 40 视频、十查询不是完整 workload、质量标签另行评测”。端点与边际成本可被 Fig. 3 原文直接核对，但“1,000 查询/在线延迟/多卡吞吐”不能外推。
- **C7/C16（Deck 残余风险）**：两阶段不是质量卖点；Cached 也不是“2× 加速”卖点。备课时以 MD 3.5/3.6 与 Table 4/8 为准，不照读 slide 14 卡片 2/3。

## 论文类型路由

主导类型：新机制/新模块  
次导类型：系统/效率  
路由理由：核心贡献是把时间定位与多选视频问答统一改写为“共享 readout 打分头 + 候选打分”，去掉最终 MLP 与 LM head，并用两个标记状态做 512 维 L2 归一化点积；同时以视频前缀只编码/预填一次为前提设计 Joint/Cached 推理，使多查询边际成本显著降低。论文的 Abstract、Sec. 1 三项贡献、Sec. 2.1–2.4、Fig. 2、Tables 1–8 与 Fig. 3 的主线都是机制与系统效率，定位的 BCE/Soft IoU/Kadane 是配套监督/解码，不是独立新任务或新 benchmark。  
证据入口：Abstract p.1；Sec. 1 p.2；Sec. 2.1–2.4 p.3–5；Fig. 2 p.3；Eq. 1–8 p.3–5；Tables 1–8 p.6–10；Fig. 3 p.10；Fig. 4 p.11；Sec. 3.1–3.5 p.6–11；Appendix A.1–A.4 p.18–20

## 费曼备课蓝图

### 前因后果卡（讲课前先想清楚这六问）

| 问题 | 讲解要点 | 标注 |
| --- | --- | --- |
| 旧范式是什么？ | 视频定位让 MLLM 生成时间戳字符串；多选问答让它生成选项字母或先写一段推理/Thinking；同一视频多题还要各自重付视频编码与 prefill | [论文原文] Sec. 1、Sec. 2.1、Fig. 1 |
| 为什么过去合理？ | 自回归文本接口通用，能处理开放输出；单题或低并发场景下直接复用现成大模型最省事 | [讲者推断] |
| 何时会失效？ | 答案空间其实很小（一个区间、4–5 个选项）；长视频前缀很贵；多题查询与 Thinking 让延迟放大 | [论文原文] Sec. 1、Table 1/2、Fig. 3 |
| 本文改写了什么假设？ | 不把判断写成文字，而是把判断改写成对候选集合打分：定位候选是帧对区间，QA 候选是选项文本；共享一个打分头；视频前缀只算一次，多查询 Joint 或 Cached 复用 | [论文原文] Sec. 2.1–2.4、Fig. 2 |
| 为什么是现在/为什么可行？ | 用现成的 Qwen3.5-4B 与 Qwen3.6-35B-A3B 骨干，只替换输出头与标记；提供 7 个基准、主结果、同数据 AR 对照和单因素消融，且可扩展到 35B-A3B | [论文原文] Tables 1–8、Sec. 3.1–3.5；[外部补充] 归档博客 |
| 证据入口在哪？ | 机制：Eq. 1、Fig. 2；定位：Eq. 2–4、Table 6；问答：Eq. 5；系统：Fig. 3、Table 4、Appendix A.1；边界：Fig. 4、Fig. 13、Sec. 5 | [论文原文] |

### 可算 toy（5 个，全部按公式可手算；非新测量结果）

**M1（toy 1）：打分头与六候选区间解码**  
视频设为 30 秒，切成六个 5 秒帧对候选 C1–C6：0–5、5–10、10–15、15–20、20–25、25–30 秒。假设六个 logit 为 -2.0、-0.5、1.5、2.0、0.5、-3.0。取 τ = 0.25，则平移量是 log(τ/(1−τ)) = log(1/3) ≈ -1.10；做 Eq. 4 的调整相当于每个 logit 加约 1.10，得到调整后 t_i ≈ -0.9、0.6、2.6、3.1、1.6、-1.9。Kadane 最大和区间选 C2–C5，合计 `0.6 + 2.6 + 3.1 + 1.6 = 7.9`，解码输出 [5, 25] 秒；若调整后全为负，则退回分数最大的单个候选。这个 toy 只练 Eq. 4 的算术，不引入 BCE/Soft IoU。

**M2（toy 2）：Soft IoU 为什么在乎覆盖**  
真值 [5, 10] 秒，预测覆盖 [5, 11] 秒：交集 5 秒、并集 6 秒，IoU 为 5/6 ≈ 0.833；真值 [11, 12] 秒、预测 [10, 12] 秒：交集 1 秒、并集 2 秒，IoU 为 0.500。BCE 只逐候选看中点、对“盖住多少”不敏感；Eq. 3 用 d_i 加权的概率 Soft IoU 补上覆盖与越界惩罚。对照实验：Table 6 中只有 BCE/CE 时 4B 定位均值 60.7，加入 Soft IoU 后 65.3，且 `65.3 − 60.7 = 4.6`；QA 仅从 73.9 到 74.3（+0.4）。反事实边界：无正标签时论文省略 Soft IoU、保留 BCE；边界后处理细节未给；该消融只在 4B 两阶段验证。

**M3（toy 3）：多选问答的 softmax、交叉熵与置换**  
4 个选项的示意概率 p = 0.72、0.18、0.10（仅演示 Eq. 5 的归一化，不是某个具体题目），选最大概率；若正确答案是第 2 项，交叉熵是 −log(0.18) ≈ 1.71，远大于正确项概率 0.72 时的 −log(0.72) ≈ 0.33。训练时用与答案无关的固定置换重排选项，并同步更新正确标签下标；推理保持题目给定顺序并 argmax。边界：涉及选项位置或前文指代的问题不重排；该损失只约束选项相对概率，不校准绝对置信度。

**M4（toy 4）：前缀复用、十查询端点与空答案历史**  
把视频前缀想成一次昂贵的 encode + prefill：Joint 把 10 个问题拼在同一前缀后一次因果前向，1→10 查询只多 55 ms（定位）/ 31 ms（QA）；Cached 为每题从缓存复制一个独立分支。Fig. 3 十查询端点：grounding Joint 0.39 s 对 Cached `0.85 − 0.39 = 0.46` s 的差（Joint 更快；Cached 约 2.18× 慢于 Joint），QA Joint 1.64 s 对 Cached 2.17 s。按均值端点乘 10 的粗算：定位十题累计前向约 3.9 s（Joint）对 8.5 s（Cached），相差约 4.6 s；这只是按四舍五入端点推导的讲者算术，质量标签 mIoU 60.1 / 58.6 与 Acc 67.9 / 67.1 来自完整基准另行评测，不是这 40 个抽样视频的测量结果。反事实提醒：不能把十查询结果乘十当 1,000 查询可行性；Appendix A.4 还发现无约束 Qwen Direct 有 1,418/1,446 个后续问题输出 `im_end`，报告结果靠空 Answer 槽、完整 turn 与选项 token masking。

**M5（toy 5）：两阶段损失与单阶段反事实**  
30% 视频 + 70% 视频 = 100%：阶段一只训打分头（骨干与新标记 embedding 冻结），L_TG = L_BCE、L_QA = L_CE；阶段二在剩余 70% 上解冻语言骨干、标记 embedding 与打分头，L_TG = L_BCE + 2 L_IoU、L_QA = L_CE；视觉编码器与 merger 全程冻结，两阶段各 1 epoch、独立优化器/LR（4B 与 35B 共 160 / 375 updates）。反事实：Table 8 的 4B 单阶段为 65.4 / 74.7，两阶段为 65.3 / 74.3（单阶段平均高 0.1 / 0.4，MLVU 高 2.0）；因此两阶段不是质量增益，只是“先对齐打分头再适配骨干”的训练调度；无 35B 单阶段对照、无训练耗时数据，不证明它一定更稳或更省。

### 边界与反事实检查

- **边界**：闭集候选（4–5 选项/单区间）、离线完整视频、只用帧（无字幕/音频）、帧对粒度、视觉编码器与 merger 冻结；流式/增量编码、开放 agent、System Two 只在 Future Work。
- **反事实 1（数据/训练 vs 架构）**：Table 3 同数据同阶段 AR SFT 仅 64.1 / 72.8，对单阶段 VideoJev 65.4 / 74.7 为 +1.3 / +1.9；但相对 Instruct 的主结果 +6.7 / +8.0（4B）与 +10.8 / +5.7（35B）包含数据、训练配方与架构混合贡献，不能全归架构。
- **反事实 2（Soft IoU 必要性）**：Table 6 去掉后 4B 定位均值 60.7，加回 65.3，说明覆盖监督有独立作用；但只证明该设置，不能证明其他粒度/规模同样 +4.6。
- **反事实 3（推理模式）**：`Cached` 让每题严格独立，但 4B 定位掉 0.8、QA 掉 0.5（Table 4）；Joint 在 13/14 组合不低，但耦合问题顺序；无答案泄漏依赖实现约束，不是数学保证。
- **反事实 4（校准）**：模型不是不能区分对错：LVBench 35B-A3B 高置信（≥99%）591 题准确率 95.8%，整体 73.4%；但四榜 ECE 仍 8.13–8.65 pp，不能直接拿置信度做业务阈值。
- **反事实 5（失败案例）**：Fig. 13 只展示一个细小物体计数失败（GT 4 本，4B 答 3、35B 答 2），不能推总体错误率；Fig. 11 的计数成功案例也说明不是全部计数都错（虽未抽取，见清点）。

### 检查题（teach-back，含参考答案）

1. **检查题 1**：十查询 grounding 下，VideoJev-4B Joint 0.39 s、Cached 0.85 s。能说“快 100 倍”吗？这个 100× 到底来自哪里？  
   **参考答案**：不能。十查询 grounding 下 Joint 只比 Cached 快 0.46 s/查询（约 2.18×），不是 100×。约 129× / 100× 来自 Table 2 的 QA：VideoJev-4B 1.123 s 对 Qwen3.5-4B Thinking 144.929 s，VideoJev-35B-A3B 1.493 s 对 Qwen3.6-35B-A3B Thinking 149.777 s；是单卡 H200、batch 1、仅前向计时，且 4B 四榜均值仍比 Thinking 低 0.6（74.3 对 74.9），不能说 “no loss in accuracy”。
2. **检查题 2**：为什么有了逐候选中点 BCE，还需要 Soft IoU 和 Kadane 最大和区间解码？  
   **参考答案**：BCE 只教每个候选“中点是否在事件内”，可能点亮若干碎片候选，不能直接给出一个覆盖完整事件且连续的区间；Soft IoU 用 d_i 加权的交集/并集近似奖励整体覆盖并惩罚越界；Eq. 4 的 τ=0.25 平移 + Kadane 最大和区间只输出一个连续段（全负时退化为最强单候选）。Table 6 去掉 Soft IoU 使 4B 定位均值从 65.3 掉到 60.7；但这是 4B 两阶段的单因素证据，不推广到 35B 或其他粒度。
3. **检查题 3**：两阶段训练是不是这篇论文的质量提升来源？为什么 slide 14 卡片不能照读？  
   **参考答案**：不是。论文摘要/2.4 的两阶段是阶段一冻结骨干只训打分头（30% 视频，L_TG=L_BCE，L_QA=L_CE），阶段二才在剩余 70% 上解冻骨干并加 `2 L_IoU`；Table 8 中 4B 单阶段 65.4 / 74.7 反而略高于两阶段 65.3 / 74.3。当前 slide 14 卡片 2 把 Stage 1 说成用 Soft IoU 监督、slide 14 卡片 3 的 “Cached ~2× / 1,000-query” 无原文支持，应以 MD 3.5/3.6 为准，下次构建修正。

### 常见误解清单

- 把 “100×/129×” 当成所有任务、所有 baseline 或端到端加速；实际对 Thinking QA 单卡前向，grounding 相对 Instruct 只有 2.8×–3.1×。
- 把 “单题约 1 秒” 混成 0.276/0.336 s（定位）、1.123/1.493 s（QA 全基准）与 0.39/1.64 s（十查询抽样）三套口径。
- 把 Table 3 的 +1.3/+1.9 当成默认两阶段模型的结果；Table 3 对比的是 Table 8 单阶段 100% 变体（65.4/74.7）。
- 把 Fig. 3 的 0.39/1.64 s 与完整基准质量标签当成同一批 40 个视频的联合测量。
- 把 “高置信 99% 子集 95.8% 准确率” 当作校准证明；论文明确无校准训练，ECE 仍有 8+ pp。
- 把 Cached 说成加速卖点；Fig. 3 十查询端点是 Joint 更快，Cached 只是独立分支/无题目间耦合。
- 把 Fig. 13 的单个小物体计数失败当作整体错误率；也不能忽略它揭示的细粒度计数弱点。
- 把私有 QA 语料与 1,000 查询、流式/开放 agent 讲成已发布/已验证。

### 与 MD / SVG / PPT 的落点

| 教具 / 检查点 | MD 落点 | 图 / SVG | PPT 页 |
| --- | --- | --- | --- |
| 做饭助手开场与四概念 | 0-2 分钟：大白话开场、概念 1–4 | 无 | slide 1、2、3 |
| M1 打分头与六候选解码 toy | 2-3 分钟核心设计、费曼小例子 | `fig3-candidate-scorer-zh.svg` / `-en.svg`（教学 Fig. 3） | slide 5 |
| Eq. 1 与框架 | 2-3 分钟核心设计、3.1、3.2 | `fig1-overview-zh.svg` / `-en.svg`（教学 Fig. 1）；原文 Fig. 2 | slide 4、5；slide 12（备份） |
| M2 Soft IoU toy 与 Table 6 | 2-3 分钟费曼小例子、3.3、消融与对照 | `fig4-prefix-reuse-zh.svg` / `-en.svg`（教学 Fig. 4 覆盖示意）；`fig2-evidence-zh.svg` | slide 6、8 |
| 同数据 AR 对照 Table 3 | 故事主线 F2、3.2、3.5、消融与对照 | `fig2-evidence-zh.svg` / `-en.svg`（教学 Fig. 2） | slide 2、8 |
| M4 前缀复用与十查询 | 3.6、查询扩展与校准、边界条件与风险 | `fig4-prefix-reuse-zh.svg` / `-en.svg`（教学 Fig. 4）；原文 Fig. 3 | slide 7、10 |
| M5 两阶段与 Table 8 | 3.5、消融与对照（表 3-8） | `fig2-evidence-zh.svg` | slide 8；slide 14 需按 M5 纠错（备份） |
| 校准 Fig. 4 与边界 | 查询扩展与校准、边界条件与风险 | 原文 Fig. 4 | slide 10、11 |
| Fig. 13 计数失败 | 边界条件与风险、定性案例 | 原文 Fig. 13 | slide 11 |
| Appendix A.4 空 Answer 历史 | 3.6、附录 A.4 的复现提醒 | 原文 Fig. 5 | slide 12（备份） |

## 分层 Deck 计划

**核心收获**

1. **一个接口**：时间定位和 4–5 选 1 视频问答都可以改写成候选打分；共享一个基于 512 维归一化点积的打分头，去掉最终 MLP 与 LM head，一次前向替代逐 token 生成（C1/C2；Table 3 同数据 AR 对照 +1.3 / +1.9，Table 7 去掉 MLP 不降点）。
2. **一个主要定位增益**：时长加权 Soft IoU 覆盖监督 + Kadane 最大和区间解码是 4B 定位最大单项来源（C3；Table 6 +4.6 mIoU），但两阶段本身不是质量增益（C7；Table 8 单阶段略高），且该消融只在 4B 两阶段验证。
3. **一次视频付费**：视频前缀只编码/预填一次，Joint 从 1 到 10 查询只加 55 ms（定位）/ 31 ms（QA），十查询端点 0.39 s / 1.64 s；QA 四榜均值接近或略超 Thinking，前向快约 129×/100×。但速度只是单卡 H200 batch 1 前向，4B 均值仍低 0.6；私有 QA 语料、ECE 8.65/8.13 pp、闭集与帧对粒度是必须讲清的边界（C4/C8/C9/C10/C12/C11）。

**主线（11 页，15分钟）**

实际主线为 slide 1–11（11 页），对应 15 分钟；slide 12–14 为备份，不占主线时间，也不设课后附录幻灯片（附录留在 MD/REVIEW）。逐页时间合计 900 秒 = 15 分钟。

| slide | 实际页标题 / 内容 | 主张 ID | 视觉 / 互动 | 时间 |
| --- | --- | --- | --- | --- |
| slide 1 | VideoJev: one encode pass turns grounding and Video QA into candidate scoring（标题、一句话、路线图） | C1、C4 | 标题与 15 分钟路线图 | 0:45 |
| slide 2 | Why token-by-token video answers are too slow（三个痛点卡：延迟、答案空间小、前缀重复） | C1、C4、C9 | 三张痛点卡 + 数字；开场用做饭助手/一个视频十问替代术语堆叠 | 1:15 |
| slide 3 | Two video tasks, one candidate format（定位与 QA 输入输出、统一候选格式） | C2、C9 | 左右任务卡 + 底部共享序列示意；sigmoid 对 softmax | 1:00 |
| slide 4 | Method overview: encode once, score candidates with one head（方法总览） | C2、C4 | 教学 Fig. 1（英文 SVG） | 1:00 |
| slide 5 | Mechanism: shared scorer and a hand-computable decode toy（Eq. 1 与六候选 toy） | C2、C3 | 教学 Fig. 3（英文 SVG）；板书重算 7.9 | 1:45 |
| slide 6 | Grounding: BCE + Soft IoU + max-sum decoding（定位损失与解码 + Charades 案例） | C3 | 原文 Fig. 6 + Eq. 2/3/4 标注；板书画 IoU 5/6 | 1:45 |
| slide 7 | System: Cached vs Joint prefix reuse（前缀复用与两种推理） | C4、C5 | 教学 Fig. 4（英文 SVG）；画一次视频前缀与两条分支 | 1:30 |
| slide 8 | Evidence: main results and one-factor ablations（主结果与消融） | C1、C3、C6、C7 | 教学 Fig. 2（英文 SVG）；板书 Table 3 / Table 6 单因素对照 | 1:30 |
| slide 9 | Evidence: grounding and QA scoreboards（四张数字卡与口径提醒） | C8、C9、C13 | 4 张原生数字卡 + 读法框 + caveat；强调 Instruct vs Thinking | 1:15 |
| slide 10 | Anchor: ten queries add only 55 / 31 ms, but confidence is overconfident（十查询与校准） | C4、C10 | 原文 Fig. 3 与 Fig. 4；读图左→右；声明质量标签来自完整基准 | 1:30 |
| slide 11 | Limits, failure case, and reproduction checklist（边界、失败案例、复现） | C11、C12、C14 | 边界卡 + 原文 Fig. 13；明确失败例只作定性 | 1:45 |

时间合计：0:45 + 1:15 + 1:00 + 1:00 + 1:45 + 1:45 + 1:30 + 1:30 + 1:15 + 1:30 + 1:45 = 15:00。

**追问备份（3 页，0 分钟）**

| slide | 用途 / 触发问题 | 对应原文 |
| --- | --- | --- |
| slide 12 | 备份：原文框架 Fig. 2 与 Fig. 5 的 Joint turn 格式；触发问题：标记读出如何实现、Joint 是否会泄题、为什么空 Answer 槽会输出 `im_end`、选项 token masking 怎么影响复现 | Fig. 2 p.3、Fig. 5 p.20、Appendix A.4 p.19–20 |
| slide 13 | 备份：跨规模定性案例（Fig. 12 意图分歧 + Fig. 1 任务总览）；触发问题：4B 与 35B 在超长视频上差在哪、单案例能否说明规模收益、Fig. 1 与 Fig. 2 的区别（图注错配提醒） | Fig. 12 p.22、Fig. 1 p.1；C14/C15 |
| slide 14 | 备份：三句话、边界与三个讨论题；触发问题：部署阈值/校准、其他骨干怎么接入打分头、Cached 何时适用；注意卡片 2/3 有原文未支持表述，按 MD 3.5/3.6 口头纠正 | Table 1/2/4、Fig. 4、Sec. 5；C16 残余错误 |

备份页合计 3 页，对应幻灯片第 12–14 页；不占 15 分钟主线，只有现场追问或时间富余时才展开。课堂时间控制：主线结束时停在 slide 11 的 “trust the interface and speed gains; re-check calibration, streaming, and fine-grained counting before deployment”，不主动跳到 slide 14 的卡片 2/3。

**课后附录（MD/REVIEW，不进 Deck）**

- **原文表格全量与逐行核对**：Table 1 完整 15 行、Table 2 完整 20 行；MD 为 15 分钟可读性仅选录关键对照行（Table 1 选 7 行、Table 2 选 8 行），未选录行与 `--` 缺项见上文本文件清点与 Table 2 边界；引用具体行列时回原文 PDF p.6/p.8。
- **Appendix A.1 延迟协议**：单卡 H200、batch 1、同步前向计时、warm-up、解码上限、上下文与输入预算；详见本文件 p.18 行与原文 p.18。
- **Appendix A.2 性能口径**：其他基线保留 published scores、定位/QA 评测分辨率与上下文、Qwen 采样设置、选项解析与 invalid 计失败、Fig. 3 的 40 视频分层抽样和 bootstrap；说明为什么不能把 Fig. 3 的十查询与完整基准质量混用。
- **Appendix A.3 AR 对照设置**：404,037 题、58,424 视频、546 updates、XTuner FSDP2、目标格式、greedy 上限与首区间评分规则；用于解释 C1 的“控制了什么、没控制什么”。
- **Appendix A.4 空答案历史**：1,418/1,446 个后续问题输出 `im_end`、插入先前答案可恢复、报告数字使用完整 turn 与 token masking；只作为复现/实现敏感性，不当作主结果。
- **Appendix B 未抽取案例**：Fig. 7–11（Case 02–06）未进 assets/MD/Deck，明确省略理由为定性例证冗余；失败案例 Fig. 13 与意图案例 Fig. 12 已选入。若后续要做完整案例附录，应补抽 Fig. 7–11 并分别标注成功/失败。
- **Related Work、Future Work 与延伸**：Related Work 只保留 Jev 系谱与边界；Future Work 的动作识别、事件检测、场景状态分类、视觉条件验证、流式/校准/选择性预测标为未来工作；导师视角三条可证伪实验标为讲者延伸，不混入论文结果。
- **校准细节**：Fig. 4 的 10 个等宽分箱、每箱 ≥20 题、MLVU 七任务均衡权重、分基准 ECE 与 591/95.8% 子集解释；建议作为被追问“置信度能不能直接用”时的附页口述材料。

## 五角色审阅

### 1. 学弟视角（基础较差同学）：能不能听懂、能不能复述

- **问题（首稿/旧 Deck 暴露的卡点）**：①“帧对候选 → 中点标签 → BCE/Soft IoU → Kadane 最大和区间”链条长，旧 Review 没有给出可手算的完整串联；②“单题约 1 秒”“100×”“十问 55/31 ms”三套口径容易混；③ Cached 与 Joint 的差别只讲“缓存”，没有讲清因果注意力下后题可见前题文本但不含答案；④ 旧版 REVIEW 仍写 12 页 Deck、四角色，与实际 14 页不一致。
- **已落实修改（MD 与当前 Deck）**：MD 用“做饭助手”开场，先区分定位/问答，再补 logit、sigmoid、softmax、BCE、Soft IoU、ECE 与因果前缀复用四概念；2-3 分钟给出六候选 toy（logit 表、τ=0.25、7.9 → [5, 25] s）和 IoU toy（5/6 ≈ 0.833、1/2 = 0.5）；3.6 与 查询扩展与校准 并列给出 0.276/0.336 s、1.123/1.493 s、0.39/1.64 s 三套数字并说明各自口径。当前 Deck 用 slide 3（统一格式）、slide 5（toy）、slide 6（IoU/解码）、slide 7（Cached/Joint）、slide 10（校准）承接；14 页 notes 均含 Board order / Check question / Teach-back。
- **已在本轮构建修复的 Deck 要点（PPTX revision 19）**：① slide 4/5/7/8 图角标已改为 “Teaching Fig. 1/3/4/2”，与 slide 6/10/12/13 的 “Source Fig. / Paper Fig.” 区分；② slide 2 已删除 “with no loss in accuracy”，改为 “mean QA is near Thinking (4B 74.3 vs 74.9, -0.6; 35B 79.5 vs 78.8, +0.7)”；③ slide 14 卡片 2 改为阶段一冻结骨干、只在约 30% 视频上用 BCE（定位）+ CE（问答）训打分头，阶段二解冻骨干并在剩余约 70% 视频上加 2× Soft IoU；单阶段 4B 略高（65.4/74.7 对 65.3/74.3，Table 8），两阶段是成本取舍而非质量收益；卡片 3 改为十问端点 Joint 0.39/1.64 s 对 Cached 0.85/2.17 s（单 H200、batch 1、仅前向、只测 1–10 问），不再声称 Cached ~2× 或 1,000 问可行；边界句删除 “1 s on Charades-STA”，改为帧对粒度 + 离线单 H200 batch 1 仅前向计时 + 私有约 240K 问 QA 语料 + 闭集候选；slide 7 备注改为 Table 4 4B 数值（Joint 65.3/74.3 对 Cached 64.5/73.8，QA 74.3 对 73.8）及十问端点对比；slide 10 备注改为两者都是 Joint 下 1→10 问的增量 55/31 ms。
- **复述检查**：学弟能用自己的话回答“为什么小答案空间不该逐 token 写”“Soft IoU 补了什么”“为什么联合十问只多 55/31 ms”即可；三个讨论题（业务中哪些判断可写成候选打分 / Joint 顺序耦合 vs Cached 独立 / 私有 QA 语料如何自建）保留在 MD 14-15 分钟与 slide 14。

### 2. 导师视角：创新分层、价值与边界

- **问题（组会最可能被问到的点）**：①总提升中数据、训练配方和架构的贡献混在一起；②部分基线沿用原论文分数，私有模型缺完整均值/延迟；③ QA 数据不可复现；④ 两阶段与 Cached/Joint 的工程取舍是否值得当成贡献。
- **创新分层（已落实到 MD 角色评审补充）**：
  - **范式层（最强）**：把时间定位与多选 QA 统一成候选打分；用共享 readout 头取代逐 token 生成；将 System One 的“直接判断”接口扩展到视频。
  - **系统层（次强）**：围绕共享视频前缀组织训练与推理；Joint 单次因果前向与 Cached 独立分支双模式；Appendix A.4 的空 Answer 槽/token masking 是实现经验。
  - **监督层**：BCE + 时长加权 Soft IoU + Kadane 最大和区间解码；QA 选项置换去位置偏置；两阶段先头后骨干。这里两阶段不是质量创新（Table 8 单阶段略高），Soft IoU 是定位的主要单项增益（Table 6 +4.6）。
- **证据强度排序与因果链**：Table 3 同数据单阶段 AR 对照（+1.3 / +1.9）最干净，说明架构有独立收益；但它远小于相对 Instruct 骨干的总提升（4B +6.7 / +8.0；35B +10.8 / +5.7），需要明确区分“相对骨干的数据+训练+架构总提升”和“同数据架构差”。Table 6 去掉 Soft IoU 定位均值从 65.3 到 60.7（−4.6）是第二大因果证据。Table 7/8 的“简单化不掉点/两阶段不更优”支持工程可用性，但表 7 只测 4B 两阶段，表 8 无 35B。
- **价值**：面向高频视觉判断的交互式 agent/视频检索接口，直接打分头 + 前缀复用有部署参考价值；论文边界清楚，没有宣称开放世界或已实现 System Two。
- **边界（已落实到 MD 边界与 REVIEW 摘录）**：私有 QA 约 240K 题/19K 视频；其他基线沿用已发表分数且专有模型缺项；延迟是单卡 H200 batch 1 前向、不含 I/O 与预处理；视觉编码器与 merger 冻结；帧对粒度与闭集候选；概率未校准（四榜 ECE 8.65/8.13 pp）；Fig. 3 质量标签与 40 视频计时分离。
- **三条可证伪后续实验（讲者延伸，不是论文结果）**：① 温度缩放或校准感知训练后，QA 四榜平均 ECE 降到 3 pp 以下，且四榜平均准确率下降不超过 0.5 点；② 流式/增量视觉编码下，十查询边际延迟低于 100 ms，且完整基准平均质量下降不超过 1 点；③ 更细候选粒度或可学习边界下，R1@0.7 至少提升 2 点且 mIoU 至少提升 1 点（与当前固定帧对候选对照）。
- **Deck 对应**：主线 slide 8（单因素消融与 AR 对照）、slide 9（主结果与口径 caveat）、slide 10（十查询与校准）、slide 11（边界/失败/复现）；备份 slide 12（A.4）。导师视角的批评与防御已写入 MD “角色评审补充”，不是只放在本文件。

### 3. UI 设计师视角：图、表与 14 页 Deck 是否好读

- **实际 Deck 资产核实（纠正旧 Review 的 12 页说法）**：文件大小 3,673,770 bytes（约 3.67 MB）；`read_context` 为 `revision: 17`、`dirty: false`、`slideCount: 14`、`pageCanvas: 1280x720`、`sections: []`，说明当前文件已保存、无未保存改动；ZIP 中 14 个 slide XML、14 个 notesSlides、12 个媒体文件 `ppt/media/merged1.png`–`merged12.png`；14 页 notes 均包含 Board order / Check question / Teach-back（validator 计 14 页教学引导备注）。
- **14 页视觉骨架**：slide 1/2/3/9/14 无图片，靠原生形状与卡片；其余含 12 张媒体：slide 4 教学英文 Fig. 1、slide 5 教学英文 Fig. 3、slide 6 原文 Fig. 6、slide 7 教学英文 Fig. 4、slide 8 教学英文 Fig. 2、slide 10 原文 Fig. 3 + Fig. 4、slide 11 原文 Fig. 13、slide 12 原文 Fig. 2 + Fig. 5、slide 13 原文 Fig. 12 + Fig. 1。教学 4 张英文 SVG 对应 `assets/fig1-overview-en.svg`、`fig2-evidence-en.svg`、`fig3-candidate-scorer-en.svg`、`fig4-prefix-reuse-en.svg`；8 张 source figure 为 `assets/src-fig1-overview.png`、`src-fig2-framework.png`、`src-fig3-multi-query.png`、`src-fig4-calibration.png`、`src-fig5-direct-inference.png`、`src-fig6-case-charades.png`、`src-fig7-case-intent.png`、`src-fig8-case-failure.png`。
- **问题**：① 教学图 Fig. 1–4 与原文 Fig. 1–13 编号同形不同体系，slide 4/5/7/8 裸标 “Fig. 1/3/4/2” 容易让读者把教学图当原文图；② slide 9（四张数字卡 + 读法框 + caveat）与 slide 14（三卡 + 边界 + 三问题）文字密度高，是 check_deck 小字号告警集中处；③ slide 7/10/14 的备注与卡片存在事实性口径问题（见原作者/备课老师），不是纯视觉问题但会影响字幕与讲稿；④ `check_deck` 只做 deterministic layout/table-text 检查，未做整页渲染，不能把“无几何告警”当作目视通过。
- **已落实/未落实修改**：前一轮核实并更正了资产事实（14 页、12 媒体、14 notes、当时 revision 17）；本轮内容修复后通过 Office MCP `apply_ops`（11 个操作：9 处 findReplace + 2 处 setNotes）写入并保存为 **revision 19**、`dirty: false`，随后 ZIP 复核仍为 14 个 slide XML、14 个 notesSlide、12 个媒体文件 `ppt/media/merged1.png`–`merged12.png`；教学图已统一加 “Teaching Fig.” 前缀。**未调整字号**，slide 9/14 等 9 页的小字号可读性告警仍在；**full-slide visual preview not performed**，不能声明图面无溢出/重叠已目视确认。
- **图表与颜色一致性**：中英 SVG 四对均存在且结构对应；英文 SVG 无 CJK（validator 通过）；图示配色以棕色表示 4B、红色表示 35B-A3B、绿色表示 GT/正确项、灰色表示基线，与原文 Appendix B 约定一致；SVG 无数学伪代码占位或 `data-math` 残留；Markdown 表（定位 6 列、QA 7 列、消融 5 列、评测地图 4 列）列数一致、公式不塞进表格单元格，链接与表格校验通过。原文未抽取的 Fig. 7–11 是素材缺口而非排版问题，已披露。

### 4. 原作者视角：公式、口径与防过度解读

- **公式核对（逐条对照 p.3–p.5）**：
  - Eq. 1：$u$ 与 $v_i$ 分别是 $W_q h_d + b_q$ 和 $W_k h_i + b_k$ 的 L2 归一化 512 维向量；$s_i = 10 u^\top v_i + b$；$h_d$ 读 `decide` 位置，$h_i$ 读第 $i$ 个 `option_end` 位置；最终 MLP 删除、LM head 替换为共享打分头；两个新标记 embedding 用 `im_end` 初始化；投影权重 Gaussian std 0.005、偏置 0。
  - Eq. 2：多标签 BCE，$y_i = 1\{t_i \in G\}$，$t_i$ 为帧对两帧时间戳均值，中点标签不做取整/清洗；边界为相邻帧对之间的中点，首尾时间定义见 Sec. 2.2。
  - Eq. 3：$L_{\mathrm{IoU}} = 1 - \sum_i d_i p_i y_i / \sum_i d_i [y_i + p_i(1-y_i)]$，$d_i = r_i - \ell_i$；无正标签时该项省略（保留 BCE）；不要把它写成像素级 IoU 或把分母写成只对正样本求和。
  - Eq. 4：$t_i = s_i - \log(\tau/(1-\tau))$；$\tau = 0.25$、smoothing window 1 在所有模型规模和推理模式固定；取 $\arg\max_{1\le a\le b\le K} \sum_{i=a}^b t_i$；Kadane O(K)；全负时返回最强单候选；有轻量边界后处理。
  - Eq. 5：选项 logit 做 softmax，交叉熵；训练用答案无关的固定置换并同步正确下标，涉及选项位置/前文指代的问题不重排；推理保持原顺序并 argmax。
  - Eq. 6–8：阶段一（30% 视频、仅打分头）$L_{\mathrm{TG}} = L_{\mathrm{BCE}}$、$L_{\mathrm{QA}} = L_{\mathrm{CE}}$；阶段二（剩余 70%）$L_{\mathrm{TG}} = L_{\mathrm{BCE}} + 2L_{\mathrm{IoU}}$、$L_{\mathrm{QA}} = L_{\mathrm{CE}}$；任务损失按问题等权平均；视觉编码器与 merger 冻结；不要漏掉阶段一没有 Soft IoU、阶段二才解冻骨干。
- **Table 1 重排与口径**：`pdftotext -layout` 对多行数值单元格发生错行；改用 `-raw` 重读后确认：Qwen3.5-4B 0.763 s / 58.6，TimeLens2-4B 0.646 / 62.0，VideoJev-4B 0.276 / 65.3（R1@0.7 与 mIoU：40.3/60.1、51.4/62.8、64.8/73.2），Qwen3.6-35B-A3B 1.054 / 56.9，VideoJev-35B-A3B 0.336 / 67.7（44.5/63.7、54.4/65.5、65.5/74.0）。Table 2 关键行：Qwen3.5-4B Instruct 1.355 / 66.3，Thinking 144.929 / 74.9，VideoJev-4B 1.123 / 74.3；Qwen3.6-35B-A3B Instruct 2.379 / 73.8，Thinking 149.777 / 78.8，VideoJev-35B-A3B 1.493 / 79.5。MD 表 1/表 2 的每个数字与本表/原文一致。
- **Table 3 关键版本**：Table 3 对比单阶段 100% VideoJev-4B（65.4 / 74.7，取自 Table 8），不是默认两阶段（65.3 / 74.3）；AR 对照是同数据、同阶段的 Qwen3.5-4B SFT（64.1 / 72.8），平均 +1.3 / +1.9；Charades 上 AR 61.0 比 VideoJev 60.6 高 0.4，必须保留这个反例，不能宣称每个子项都赢。Table 3 训练细节见 Appendix A.3（404,037 题、58,424 视频、1 epoch 546 updates、XTuner FSDP2、batch 64、147,456 tokens、LR 5e-6→5e-7、EOS CE、Thinking 禁用、greedy 256/16 tokens、首区间计分）。
- **Tables 4–8 数值复核**：Table 4 4B Joint 65.3/74.3 vs Cached 64.5/73.8；35B 67.7/79.5 vs 67.4/78.8。Table 5 联合 vs TG-only 64.6 vs QA-only 73.0。Table 6 仅 BCE/CE 定位均值 60.7 → 加 Soft IoU 65.3，分项 53.3→60.1、58.8→62.8、70.0→73.2；QA 73.9→74.3。Table 7 去 MLP 65.3/74.3 vs 留 MLP 65.1/74.1。Table 8 两阶段 65.3/74.3 vs 单阶段 65.4/74.7（MLVU 80.6→82.6）。均与 PDF 一致。
- **速度与 “100×” 口径**：144.929 / 1.123 ≈ 129×；149.777 / 1.493 ≈ 100×；这是 QA 对 Thinking 基线的 LVBench 前向时间，不是 grounding，也不是端到端；grounding 对各自 Instruct 主干是 0.763 / 0.276 ≈ 2.8× 与 1.054 / 0.336 ≈ 3.1×。QA 四榜均值 4B 74.3 比 Thinking 74.9 低 0.6，35B 79.5 比 78.8 高 0.7；因此 slide 2 的 “with no loss in accuracy” 是过度概括，slide 9 的 caveat 才准确。
- **防过度解读（攻击三条核心主张）**：
  - **攻击 C1**：“架构优于 AR”只控制了一个 AR 训练配方与单阶段设置；AR 的目标序列（JSON 区间、选项字母）与打分头的监督形态不同，训练步数/有效数据暴露也可能不同；缺少多 seed 与显著性检验；不能推出架构对所有生成式方案都优。
  - **攻击 C3**：“Soft IoU 是最大单项增益”只在 4B 两阶段成立；无 35B-A3B 与 BCE-only 单因素之外的分解；τ、边界后处理、帧对分辨率未消融；定位训练数据来自 TimeLens-100K/TimeLens2-93K，而评测是 TimeLens-Bench 三个基准，论文没有报告数据去重/污染检查（此点属未验证，不能断言污染）。
  - **攻击 C4**：“前缀复用快”是单卡 H200 batch 1 前向计时，不含 I/O 与后处理；Fig. 3 是 40 个视频分层抽样、3 trace 中位；质量标签来自完整基准另行评测；Cached 在十查询端点比 Joint 慢（0.85 对 0.39 s；2.17 对 1.64 s），所以不能把 Cached 说成 2× 加速，也不能用 1,000 查询外推。slide 14 卡片 3 的这两个说法属于无原文支持，应视为待修正。
- **校准、失败案例与归属**：Fig. 4 的 ECE 分基准为 LVBench 11.80/11.58、Video-MME 8.75/6.69、LongVideoBench 7.71/8.63、MLVU 6.35/5.62（4B/35B-A3B），四榜均值 8.65/8.13 pp；10 个等宽分箱、每箱至少 20 题、MLVU 七任务均衡权重；无校准训练；591 个高置信（≥99%）预测 95.8% 准确率仅限 LVBench 35B-A3B。Fig. 13 是单一小物体计数失败例（GT 4；4B 3 本 64.6%、正确项 7.5%；35B 2 本 63.4%、正确项 32.1%），不能推总体错误率。作者与机构按论文首页；Apache-2.0 来自目录/资源元数据，本轮未联网核验仓库 LICENSE；论文正文未单独声明数据集许可；讲者延伸与论文 Future Work 已在 MD 分开。
- **已修复的 Deck 残余文字问题（本轮已改 PPTX 并保存为 revision 19）**：slide 14 卡片 2 的阶段一/二描述已按 Eq. 6–8 与 Table 8 重写；卡片 3 的 “Cached ~2× / 1,000-query” 已替换为十问端点 Joint 0.39/1.64 s 对 Cached 0.85/2.17 s（单 H200、batch 1、仅前向、只测 1–10 问）；边界句 “1 s on Charades-STA” 已删除，改为帧对粒度、离线计时、私有 QA 语料与闭集边界；slide 7 备注 “73.9 versus 74.2” 已改为 Table 4 的 4B Joint 65.3/74.3 对 Cached 64.5/73.8（QA 74.3 对 73.8），并明确十问端点；slide 10 备注 “55 ms cached and 31 ms joint” 已改为两者都为 Joint 下 1→10 问增量（55 ms 定位 / 31 ms 问答）；slide 2 “no loss in accuracy” 已改为 “mean QA is near Thinking (4B 74.3 vs 74.9, -0.6; 35B 79.5 vs 78.8, +0.7)”；slide 4/5/7/8 脚注已加 “Teaching Fig.”；MD 的 `src-fig1-overview.png` 图注/alt 已按原文 Fig. 1 重写（同时修正了有明确证据的 Fig. 2 分项描述与 Fig. 5 的 Qwen3.5-4B Direct Cached/Joint 图注）。仍未修复/未展开：slide 5 与 slide 6 的教学顺序问题、slide 7/8 脚注仍写 “Tables 1, 2, 3, 5, 6, 7, 8” 而未列 Table 4（讲者需按 MD 补 Cached/Joint）、Fig. 7–11 未抽取、9 页小字号告警与未做整页视觉预览。建议后续若要消除可读性告警再做字号/版式预览与重建。

### 5. 备课老师视角：课堂顺序、板书与检查题

- **备课依据**：直接使用本文件的 [原文全量清点](#原文全量清点)、[论证图](#论证图)、[费曼备课蓝图](#费曼备课蓝图) 与 [分层 Deck 计划](#分层-deck-计划)；课堂只讲 15 分钟主线（slide 1–11），追问才翻 slide 12–14。
- **课前前因后果卡**：进教室前用一句话自问“旧范式逐 token 写答案为什么在新场景失效？”，答“答案空间小、视频前缀贵、多题重复付费”；再用“一个视频十个问题”把 F1/F2/F3 串起来。MD 的做饭助手开场是引入，不是装饰；不要在开场先报 404,037 题。
- **问题 1（课堂顺序）**：当前 slide 5 的打分头与“六候选解码 toy”排在 slide 6 的 BCE/Soft IoU 之前，学员还没学损失就要先做区间解码，容易把 toy 当成训练目标。**板书修正**：按 MD 3.3 的顺序，先在黑板/ slide 5 只写 Eq. 1 与“候选得分”，把六候选 Kadane 解码 toy 挪到讲完 Eq. 2–4 后（slide 6 下半场）再做；或者至少明确“slide 5 的 toy 只练 Eq. 4 的形式，不是训练目标”。已落实到 MD 2-3/3.3 的讲解顺序；PPTX 未改。
- **问题 2（开场信息密度）**：slide 2 同时塞三张痛点卡、129×/100×、AR 对照、55/31 ms、5.98 s 对 0.39 s，开场术语密度高；slide 2 的 “with no loss in accuracy” 还会先入为主。**修改**：开场先画“1 个视频 + 10 个问题”时间线，再写两个端点（144.929 s 对 1.123 s；149.777 s 对 1.493 s）并立刻加一句“这是 QA 对 Thinking 的单卡前向，4B 均值仍低 0.6”；痛点卡留到过渡；MD 0-2 分钟已按此写法。本轮已将 slide 2 卡片末句改为 “About 129x and 100x faster in forward time; mean QA is near Thinking (4B 74.3 vs 74.9, -0.6; 35B 79.5 vs 78.8, +0.7).”，讲者仍可口头先强调口径。
- **问题 3（证据页的课堂框架）**：slide 8/9 直接给数字，容易变成“报榜”；学员记不住为什么 +4.6 是因果证据。**修改**：翻 slide 8 前在黑板画五格“假设 → 干预 → 对照 → 指标 → 反事实”，逐格填：假设“共享打分头比 AR 更适合小答案空间” → 干预“统一候选打分/同数据 AR SFT” → 对照“Table 3 单阶段 65.4/74.7 对 64.1/72.8” → 指标“mIoU / 四榜均值” → 反事实“若只靠数据，AR 应追平；实际差 +1.3/+1.9；但相对 Instruct 的 +6.7/+8.0（4B）包含数据与训练混合，不能全归架构”；再翻 slide 9 讲口径。MD 9-12 分钟与故事主线已按此组织，课堂需把这条板书显式写出来。
- **问题 4（讲者备注口径冲突）**：slide 7 备注写 “0.85 s to 0.39 s per query; 73.9 versus 74.2”，把 Cached/Joint 十查询端点、Table 4 QA 数值（73.8/74.3）混在一起；slide 10 备注写 “55 ms cached and 31 ms joint”，原文两者都是 Joint。**修改（已在本次构建落到备注）**：说“Joint 1→10 查询增加 55 ms 定位 / 31 ms QA；十查询端点 Joint 0.39 s 对 Cached 0.85 s（定位），1.64 s 对 2.17 s（问答）；Table 4 4B QA Cached 73.8 对 Joint 74.3”。slide 7 备注已按此重写，slide 10 备注已改为两者都是 Joint 增量，照 MD 3.6/Table 4 讲即可。
- **问题 5（结尾卡片错误）**：slide 14 卡片 2 把阶段一写成 Soft IoU 监督，卡片 3 说 Cached 约 2× 加速且使 1,000 查询可行；这两点与论文矛盾，且 4B 模型在十查询下 Cached 比 Joint 慢。**修改**：结尾口述用 MD 3.5/3.6 的五点：阶段一 BCE/CE、阶段二加 2×Soft IoU 并解冻骨干；两阶段不优于单阶段（Table 8）；Joint 十查询 0.39/1.64 s、边际 55/31 ms；Cached 换独立性但略掉点；1,000 查询与 Cached 2× 不能讲。建议下次构建直接修掉 slide 14 卡片 2/3 与 “1 s on Charades-STA”。本轮已记录，未改。
- **问题 6（可读性与视觉检查）**：check_deck 提示 slide 2、3、6、9、10、11、12、13、14 小段落文字中位字号 16.0–18.7 px，尤其 slide 9/14 信息密度高；且本轮 **full-slide visual preview not performed**。**修改**：上课前若条件允许，用渲染后的整页图检查投影可读性，并把最小正文提到 20 px 以上；课堂若无法改文件，slide 9 只强调四张数字卡与 caveat，slide 14 只讲边界与讨论题，不逐字念卡片。
- **教学可视化与检查题映射**：`fig3-candidate-scorer-*.svg` 用于 M1（点积 + 六候选 toy）；`fig4-prefix-reuse-*.svg` 用于 M2/M4（Soft IoU 覆盖与前缀复用）；`fig2-evidence-*.svg` 用于证据（+4.6 与 +1.3/+1.9）；`fig1-overview-*.svg` 用于总览。对应 MD 落点：M1→2-3 分钟与 3.2；M2→2-3 分钟与 3.3；M4→3.6；M5→3.5；PPT 页：slide 5/6/7/8/10/14。课堂检查题直接采用费曼蓝图的 3 题：先问“100× 是哪来的”，再问“BCE 为什么不够、Soft IoU 和 Kadane 各补什么”，最后问“两阶段是不是质量来源”；每题要求学员给出一个原文数字与一个边界。14 页 notes 已全部含 Check question / Teach-back，可作为同桌互测脚本。

## 审阅边界与待核对事项

- **私有 QA 语料**：仅论文文字描述（约 240K 题 / 约 19K 视频、4–5 选项、内容领域与能力表、时长 4 分钟到近 2 小时）；无题目清单、发布链接、采集/标注/去重协议、划分与污染检查；不可仅靠论文复现。归档博客也为二手线索，不能替代数据发布证据。
- **基线来源**：Appendix A.2 “Other baselines retain published scores”；Table 1 的 GPT-5、Gemini-2.5-Pro 无延迟，Table 2 的 GPT-5.2、Gemini-3-Pro、Claude-Opus-4.5、Seed2.0-Pro 有缺列/缺均值；无法做同硬件同 prompt 的完整重跑或严格总排名；论文未报告显著性检验或重复 seed。
- **计时范围**：单卡 H200、batch 1、仅前向（同步计视觉编码、prefill、解码步），不含视频加载/解码、预处理、传输、后处理；无流式、在线端到端延迟、多卡吞吐；Fig. 3 每任务 40 视频分层抽样、3 trace 中位、10,000 次 bootstrap CI；图上的质量数字来自完整基准另行评测；十查询结果不能乘十外推。
- **校准**：Fig. 4 为未校准概率的可靠性图，10 个等宽分箱、每箱至少 20 题、MLVU 七任务均衡权重；ECE 8.65/8.13 pp 为四榜均值；591/95.8% 仅 LVBench 35B-A3B；没有温度缩放、校准训练或选择性预测实验，不能为业务阈值背书。
- **模型与任务边界**：视觉编码器与 merger 冻结；帧对候选限制定位粒度；闭集 4–5 选项与单连续区间；离线完整视频、仅帧（无字幕/音频）；System Two/开放 agent/流式/校准感知训练只在 Future Work，无实验数字；论文没有给出“1 s on Charades-STA”这一具体分辨率说法（slide 14 边界句无原文依据）。
- **Appendix A.4 空答案历史**：无约束 Qwen Direct 在 103 个首问全有效、1,418/1,446 个后续问题输出 `im_end`；插入先前答案（即使错误）恢复有效选项；报告结果采用完整 turn、统一前缀、不插入答案、合法选项 token masking；这是实现敏感性观察，不能当作基准质量或普遍模型属性。
- **未独立复现**：本轮未运行训练/评测代码、未下载或核验 GitHub/HF 仓库；代码级细节（最终 MLP 的具体层、边界后处理、无正标签批次的 Soft IoU 处理、token masking 实现）论文未展开。Apache-2.0 来自目录/资源元数据，论文正文未单独声明数据许可，本轮未联网核验仓库 LICENSE。
- **均值/取整**：Table 1 的 65.3 与 Table 2 的 79.5 可能按未取整分项汇总（分项简单平均分别为 65.37 与 79.55）；以论文印刷值为引用口径，不自行改写；Table 1 的 Avg 全部为三基准均值、Table 2 为四基准均值。
- **素材与图注缺口**：Appendix B Fig. 7–11（Case 02–06）未抽取到 assets、未写入 MD/Deck（理由：定性案例冗余）；MD 中 `src-fig1-overview.png` 图注错配（描述成 Fig. 2 的统一候选图，实际 Fig. 1 是 Direct decisions / Shared computation + 散点图）；本轮 REVIEW-only 未改 MD/PPTX。
- **当前 Deck 残余错误（已核实存在，未在本轮修复）**：① slide 14 卡片 2 阶段一 Soft IoU 误述；② slide 14 卡片 3 Cached ~2× / 1,000-query 无原文支持且与 Fig. 3 端点相反；③ slide 14 边界 “1 s on Charades-STA” 无原文依据；④ slide 7 备注 “73.9 versus 74.2” 与 Table 4 不符并把 Cached/Joint 十查询对比写得含混；⑤ slide 10 备注 “55 ms cached and 31 ms joint” 把两者都写成 joint；⑥ slide 2 “no loss in accuracy” 过度概括（4B 四榜均值低 0.6）；⑦ slide 4/5/7/8 教学图编号与 slide 6/10/12/13 原文图编号混用；⑧ slide 8 标题/汇总称 “Tables 1, 2, 3, 5, 6, 7, 8” 但正文只落部分表，需讲者按 MD 表 4 补充 Cached/Joint。以上均已披露，未伪称已修。
- **check_deck 与视觉预览**：check_deck 只做确定性布局/表格文字审计（`visual-review-not-performed`），返回 `needs_review`、9 页小字号提示（16.0–18.7 px，涉及 slide 2、3、6、9、10、11、12、13、14），无几何/溢出/重叠告警；**full-slide visual preview not performed**，不能声明整页目视通过。旧 REVIEW 的 “check_deck 0 问题 / 12 页 / 四角色” 为过期错误记录，已在本轮重写中纠正。
- **外部线索**：归档博客 `2026/articles/xaeeVhcP4F_futjUqwCp_g.md` 与目录 #91 只作检索/对照，博客中关于 TypeSafe AI 2026-09、QA 语料是否公开、以及可能未同步的 12 页/旧版描述未独立核实；引用时标 `[外部补充]`，不进入论文事实层。

## 校验与复现记录

- **校验命令**：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Decision Models and Jev Ecosystem/VideoJev"`（在仓库根目录执行，2026-12-15）。
- **最终摘要**：`Summary: 0 failure(s), 1 warning(s)`；唯一警告是 `WARN [VISUAL]`（未做整页视觉预览的诚实提示；本文件已写明 `full-slide visual preview not performed`）。其余校验通过：本地链接均存在（含本文件相对链接）、Markdown 表格列数一致、英文 MD 无 CJK、公式/算术校验通过、8 张 source figure + 4 对中英 SVG 资产存在、PPT 媒体 ≥4 且 14 notes 页匹配、14 页均含教学引导备注。
- **Deck 实际状态（只读核验，未保存/未重建）**：`VideoJev-sharing.pptx` 大小 3,673,770 bytes；Office MCP `read_context`：`revision: 17`、`dirty: false`、`slideCount: 14`、`pageCanvas: 1280x720`、`sections: []`，即当前文件已保存且无未保存改动；ZIP 检查：14 个 slide XML、14 个 notesSlides、12 个媒体文件 `ppt/media/merged1.png`–`merged12.png`；validator 复核：14 slides、14 notes pages、14 teaching-guided notes、12 embedded media。本轮没有调用保存或重建，因此没有新的保存时间/版本可报告。
- **check_deck 实际结果（只读）**：`validation: deterministic-layout-and-table-text; visual-review-not-performed`；`auditSummary: {status: needs_review, checkedPageCount: 14, affectedPageCount: 9, messageCount: 9}`；9 条均为 “Readability advisory: small paragraph text ... median 16.0px / 16.0px / 17.3px / 18.7px” 一类（对应 0-based page 1,2,5,8,9,10,11,12,13，即 1-based slide 2,3,6,9,10,11,12,13,14）；没有几何/位置/重叠/溢出缺陷消息。结论：满足结构/内容校验，但**不是**“0 问题”，这些可读性告警与 no full-slide visual preview 一起如实保留；本轮未因 check_deck 告警重建 PPTX（用户要求 check_deck 有 issues 时报告并仅在确有必要时修，优先不重建；这里先记录真实状态）。
- **已执行的只读核对**：`pdftotext -raw` 与 `-layout` 抽取 p.1–p.23 并核对 Tables 1–8、Eq. 1–8、Figs. 1–13、Appendix A.1–A.4 / B；核验 4 对 SVG 与 8 张 source figure 的存在、尺寸、文本；从 PPTX XML 读取 14 页文字与 14 页 notes，核对媒体映射；与旧 REVIEW 对照，识别并剔除过期声明（12 页、0 问题、四角色、figures.json/slides.json 引用、story-v2 12 页重建记录）。
- **未执行/不能声称的项**：未重跑论文训练/评测或代码；未下载/核验 GitHub/HF 资源；未做整页视觉渲染预览（**full-slide visual preview not performed**）；未修改或重建 PPTX/MD/SVG；未修复本文件列出的 Deck 残余文字错误与 MD Fig. 1 图注；未验证外部博客独有的系统 One 起源日期与 QA 数据发布状态。
- **临时文件清理**：审阅产生的 `.tmp-videojev/` 文本抽取目录与上一轮残留（Edge profile、截图、临时 SVG/PNG 渲染输出）已整体删除，目录不存在。删除前用 PowerShell 过滤命令行引用 `.tmp-videojev` 的 msedge 进程，检查结果为空（没有需要终止的任务自有 headless Edge），因此本轮未终止任何进程，也没有触碰交互式 Edge/Office、`.qoder-office-pptx-locks/` 与 `bak/`。其他同名类 `.tmp-*` 目录属于其他主题任务，未改动。

## 交付校验清单

- [x] `REVIEW.md` 含 `## 原文全量清点`：覆盖 PDF p.1–p.23（含 Appendix A.1–A.4 与 B）、Figs 1–13（含未抽取 Fig. 7–11 的明确省略说明）、Tables 1–8、Eq. 1–8；私有 QA、基线来源、计时、校准、冻结模块等缺口已写明
- [x] `REVIEW.md` 含 `## 论证图`：16 条可追溯主张（C1–C16），含证据等级、原文锚点、能证明、不能证明/边界、MD 落点与 PPT 落点；关键主张反证审查已写
- [x] `REVIEW.md` 含 `## 论文类型路由`：`主导类型：新机制/新模块`、`次导类型：系统/效率`、`路由理由`、`证据入口` 四项完整
- [x] `REVIEW.md` 含 `## 费曼备课蓝图`：前因后果卡、M1–M5 五个可算 toy（真实算术）、边界与反事实、3 道检查题与答案、常见误解
- [x] `REVIEW.md` 含 `## 分层 Deck 计划`：核心收获、主线（实际 slide 1–11，11 页，15 分钟时间表合计 15:00）、追问备份（slide 12–14）、课后附录（MD/REVIEW-only）；无超过 14 的页码引用，实际分层与 Deck 一致
- [x] 五角色审阅：学弟/基础较差、导师、UI 设计师、原作者、`### 5. 备课老师视角`；每角色均含具体问题与已落实/建议修改，并基于实际 14 页/12 媒体而非旧 12 页
- [x] 中英 MD/SVG 与资产未改：4 对双语 SVG、8 张 source figure 存在；英文 MD/SVG 无 CJK；validator 链接/表格/算术/CJK 校验通过
- [x] PPTX 实际状态已核实：14 slides、12 embedded media、14 notes pages、14 teaching-guided notes；`read_context` revision 17、dirty false（已保存，无未保存改动）
- [x] `check_deck` 实测已记录：`needs_review`、checked 14 / affected 9 / messageCount 9（9 页 16.0–18.7 px 小字号告警），无几何/重叠缺陷；未伪称 0 问题
- [ ] 整页视觉预览：**full-slide visual preview not performed**（未做，已如实披露；保留 `WARN [VISUAL]`）
- [ ] 残余 Deck 文字/备注错误（slide 2/7/10/14）与 MD Fig. 1 图注错配、Fig. 7–11 素材缺口：本轮 REVIEW-only 未修改，已逐项登记，待后续构建修复
- [x] 校验命令已跑至 `Summary: 0 failure(s), 1 warning(s)`，唯一警告为 `WARN [VISUAL]`
- [x] 旧版 REVIEW 的过期声明（四角色、12 页、check_deck 0 问题、figures.json/slides.json、story-v2 重建记录）已删除或纠正
- [x] `.tmp-videojev/` 已清理；删除前 PowerShell 过滤 msedge 进程未发现命令行含 `.tmp-videojev` 的任务自有 headless Edge（未终止任何进程）；未触碰交互式 Edge/Office、`.qoder-office-pptx-locks/`、`bak/` 与其他主题的临时目录

## 原生公式注入（OMML）（2026-12-18）

- **触发**：全批次把 deck 里的伪文本换成 PowerPoint 原生公式（Office Math）。本 deck 是 prose 型，`math-inject.mjs --scan --all` 只报 1 条候选，而那条恰恰不可转，真公式反而要靠 dump 全部 `<a:t>` 对照 MD 才找出来——这条经验已写进 `references/pptx-native-math.md` 第 5 节（`--scan` 是筛子不是清单）。
- **包内编号**：`ppt/slides` 为 `slide1..slide14` 连续，`presentation.xml` 的 `sldIdLst` 也是 14 项，故**文件号 = 放映页码**，无偏移。
- **注入清单（3 条，2 个 shape）**：
  - 第 3 页 `slide3.xml` / 段"Each option_end reads a candidate state …"：`h_i`、`h_d` 两个带下标的状态符号 → `m:sSub`（MD L130–131）。同段 `h_d` 在 `h_i` 之后，脚本按出现顺序前移游标，两个 span 不重叠。
  - 第 5 页 `slide5.xml` / 段"… on L2-normalized projections …"：Eq. (1) `s_i = 10 u^T v_i + b` → `m:sSub` + `m:sSup(u, 正体 T)` + `m:sSub(v, i)`（MD L127）。转置 T 走 `M.raw` 成正体，和 LightDecision-1 的 `P^T` 同一写法。
- **刻意保留为文本（逐条给理由）**：① `(tau = 0.25)` / `at tau=0.25`（第 3、6 页）——deck 把希腊字母拼成单词，`asciiFold` 没有 `tau→τ` 折叠，写成 `τ` 会被判成改正文；要改得先改 deck 文本，那是内容变更不是排版。② `C1 … <|option_end|> C2 … CK`（第 3 页）、`C2-C5`（第 5 页）——特殊 token 与候选编号格式串，不是算式。③ `0.6 + 2.6 + 3.1 + 1.6 = 7.9`、`[5, 25] s`（第 5 页）——纯算术 toy 行与带单位区间。④ `L2-normalized`、`512-d`、`Grounding = one interval; QA = one of 4-5 options`（第 2 页）——维度/标签定义，`=` 在这里是"意思是"而不是等式。⑤ `Eq. (1)`、`Table 5/6`、`Sec. 3.3`、`1,418 of 1,446`——引用与计数。
- **校验尾部**：
  - `math-inject.mjs --map …`（干跑）→ `OK slide3 eqs=2` / `OK slide5 eqs=1`、`xml well-formed: all 68 parts`、无 `!!`、`equations per slide: slide3=2 slide5=1`
  - `--install --backup …_bak_1.pptx` → `read-back verified, 3 equations`、`equations now on disk: 3`（此前无任何 `_bak_*`）
  - `--verify` → `no prose drift between Choice and Fallback`
  - `deck-guard.mjs` → `native equations: 3 (3:2 5:1); mc:AlternateContent groups 2, fallback-blank 0, empty OMML argument groups 0`、`pseudo-formula runs: 0`、**`HARD BLOCK`**：本 deck 之后禁止任何 office MCP 写入 + `save_document`，只能在 OOXML 层改
  - `math-proof.mjs --out .tmp-eqproof/videojev` → 1 张 sheet、`empty-flatten equations: none`；逐条目检：`h` 走 U+210E 且下标 i/d 位置正确，`s_i = 10 uᵀv_i + b` 的转置 T 确实上标、`v_i` 下标、`10` 与 `+` 未丢。
- **未能证明的**：整页版式没有渲染（本机无 headless PPTX 渲染器，且按约束不接管用户交互中的 Office）。请在 PowerPoint 里眼看放映第 **3、5** 页——两处都在 12–13pt 正文卡里，`uᵀ` 的上标是本页唯一可能顶行盒的结构。
- **回滚**：`VideoJev-sharing_bak_1.pptx` 是改前原件；还原＝改名覆盖交付件。重做＝还原后 `node .qoder/skills/paper-sharing-prep/scripts/math-inject.mjs --deck "…/VideoJev-sharing.pptx" --map "…/math-map.mjs" --install --backup "…/VideoJev-sharing_bak_2.pptx"`。

<!-- baseline: slides=14 media=12 eqs=3 notes=14 -->
