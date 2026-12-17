window.PORTFOLIO_DATA = {
  "schema_version": 2,
  "updated_at": "2026-12-17",
  "owner": {
    "name": "杨福康",
    "school": "华中科技大学",
    "degree": "人工智能与自动化 硕士（2023.09–2027.06）",
    "target": "2027 届春招 · AI Agent / 大模型应用 · 多模态算法 · 全栈架构",
    "email": "M202373774@hust.edu.cn"
  },
  "heroStats": [
    {
      "label": "一作论文（含在投）",
      "value": "5",
      "unit": "篇"
    },
    {
      "label": "生产级 AI 与系统交付",
      "value": "13.5",
      "unit": "万行"
    },
    {
      "label": "OminiFlow 自动化门禁",
      "value": "878",
      "unit": "项测试"
    },
    {
      "label": "线上服务累计打分",
      "value": "115",
      "unit": "万次"
    }
  ],
  "projects": [
    {
      "id": "ominiflow",
      "name": "幻流 · OminiFlow",
      "category": "engineering",
      "pillar": "core-venture",
      "domain_label": "AI Agent · 生产系统",
      "featured": true,
      "role": "联合创始人 & 核心架构师",
      "period": "2026 至今",
      "one_liner": "FDE 一线驻场 + AI-Native 极速研发交付的生产级供应链 Agent 底座：以单事实源与受控网关，实现单月百万级锁单零差错入账。",
      "highlights": [
        "FDE + AI-Native 研发范式：深入实体生鲜/团餐一线拆解业务流，数月交付 13.5 万行生产代码与 878 项测试，极大幅度压缩传统 ERP+Agent 交付周期",
        "防幻觉与事务强一致：推翻 Dify/n8n/FastAPI 重型拼装，用 83 项受控能力 + SHA-256 指纹 + 乐观锁 + savepoint + Decimal 内核保证并发零重单、算账零补零",
        "多模态防注入与极速云原生：视觉大模型直连替代 OCR 并做 untrusted 隔离；BuildKit 单层叠加上下文降 99.1%，13.8s 构建、27.23s 零中断发布"
      ],
      "metrics": [
        {
          "label": "AI-Native 交付",
          "value": "13.5 万行"
        },
        {
          "label": "自动化门禁",
          "value": "878 项"
        },
        {
          "label": "受控能力",
          "value": "83 项"
        },
        {
          "label": "零中断发布",
          "value": "27.23s"
        }
      ],
      "stack": [
        "AI-Native Engineering",
        "MCP / Tool-Use",
        "DeepSeek Vision",
        "Python / Decimal",
        "ERPNext v16",
        "Redis",
        "k3d / BuildKit",
        "Capacitor 8"
      ],
      "diagram": "assets/diagrams/ominiflow.svg",
      "tags": [
        "AI Agent",
        "FDE + AI-Native",
        "防幻觉网关",
        "多模态",
        "云原生"
      ],
      "links": [
        {
          "label": "线上系统",
          "url": "https://www.axiomoa.com"
        }
      ],
      "detail": {
        "summary": "拒绝「能聊天的套壳 ERP」，采取 FDE（前线部署工程师）深度贴近实体供应链一线 + AI-Native 极速迭代范式，在真实零容错账务约束下，完成从多组件重型拼装到「ERPNext v16 单一事实源 + 同站点唯一 Flow Agent + 受控能力网关」的架构收敛，将传统以年计的交付周期压缩至周/月级迭代。",
        "challenges": [
          "大模型账务幻觉与并发重单：商业交易场景零容错。将 LLM 严格限制在只读语义路由与解释，金额、税率与三层利润核算全量收口至 Python Decimal 内核，缺失成本显式阻断且严禁补零；写操作引入权限校验 → 内存 validate → SHA-256 预览指纹绑定 → savepoint + 唯一键回执 + 乐观锁，并发重试自动返回原单链接实现零重单。",
          "单据照片 Prompt 注入与 OCR 脆弱性：传统 OCR 极易丢失复杂表格上下文且图片内可能夹带恶意文本。覆写附件链路做 EXIF 纠偏与 1600px 缩图后直连视觉模型，输出强制包裹 <recognized_business_document untrusted=\"true\"> 隔离层，配合 0.92 严格模糊阈值消歧与多候选强制确认。",
          "重型控制面运维过重与发布断线：果断退役 Dify、n8n 与第二控制面，并通过 BuildKit RUN --mount=type=bind 单层叠加解决 OverlayFS 层溢出，将构建上下文从 352MB 压至 3.17MB，配合 @sha256 不可变镜像与 cgroup v2 内存硬保护实现单人可运维的 27.23 秒零中断滚动发布。"
        ],
        "architecture": [
          "受控能力网关：显式注册 83 项业务能力与 56 个标准化 @tool，依据当前用户 RBAC 权限动态投影能力边界，彻底封死任意 SQL 与通用 CRUD 逃生通道。",
          "多端一致与离线容灾：单一移动 Web 源码驱动 Capacitor 8 双端与外勤离线 PWA（IndexedDB 离线排队 + 现场称重/照片证据先于交易落库），移动端实现 Lighthouse 可访问性/最佳实践/SEO 三项满分（100/100/100）。"
        ],
        "outcomes": [
          "业务与稳定性验证：支撑真实多法人生产环境与单月百万级锁单零差错自动入账，878 项自动化测试全通，线上运行错误日志保持归零。",
          "知识产权与方法论沉淀：围绕核心业务 Agent 状态机、双模实体记忆、鲜度时钟仲裁及视觉单据采集等关键技术，完成多套专利交底与软著申报材料体系建设。"
        ]
      }
    },
    {
      "id": "cvpr2027",
      "name": "CVPR 2027 · 三篇一作在投",
      "category": "research",
      "pillar": "research",
      "domain_label": "多模态科研 · VLM / 视频编辑 / KV 复用",
      "featured": true,
      "role": "第一作者",
      "period": "2026",
      "one_liner": "直击多模态大模型三大底层痛点：GUI 多查询视觉绑定、VACE 视频编辑局部性、多模态 KV 前缀复用安全。",
      "highlights": [
        "GUI 多查询视觉绑定：设计四条件因果干预协议（120 页密封测试），合法共指配对准确率 21.67% → 71.67%，删除查询拒答 0% → 43.33%",
        "VACE 因果视频编辑：提出预测式编辑支撑边界建模（80 对留出样本），旁观者跟踪误差从 199.4px 降至 1.04px（Pres@10 0.003 → 0.984）",
        "BranchSafe-VSC 推理加速：不可变多模态 capsule 保障多分支隔离与 80/80 精确 token 对齐，fanout=8 时 3B 省 65.2%、7B 省 70.8% 端到端开销"
      ],
      "metrics": [
        {
          "label": "一作在投",
          "value": "3 篇"
        },
        {
          "label": "GUI 配对率",
          "value": "71.67%"
        },
        {
          "label": "旁观者误差",
          "value": "1.04px"
        },
        {
          "label": "推理降本",
          "value": "65–71%"
        }
      ],
      "stack": [
        "PyTorch",
        "Multimodal VLM",
        "Qwen2.5-VL",
        "KV-Cache Prefix Reuse",
        "Causal Intervention Eval",
        "Video Editing"
      ],
      "tags": [
        "多模态大模型",
        "KV 缓存复用",
        "视频编辑",
        "评测协议"
      ],
      "links": [],
      "detail": {
        "summary": "三篇独立第一作者论文工作，分别面向视觉语言模型（VLM）在 Agent GUI 定位中的伪相关、生成式视频编辑中的背景漂移，以及多分支 Agent 推理场景下的 KV-Cache 前缀安全复用问题。",
        "challenges": [
          "GUI 场景下的多查询共指错位与拒答失效：现有 VLM 在屏幕元素增删干预下容易盲目输出高置信错框。通过四条件干预协议揭露该盲区，并以 Query-Local 训练重塑绑定局部性。",
          "视频编辑支撑与事件创建混淆：扩散编辑模型容易把局部区域条件扩散到无关旁观者。提出支撑局部性预测，在不破坏目标动作的前提下把旁观者跟踪误差压低两个数量级。",
          "多模态前缀复用的分支串扰与状态失配：在 Tree-of-Thought / 多分支 Agent 探索中，视觉 token 与前缀 KV 复用极易发生状态污染，如何在零精度损失下稳定大幅降本是核心难点。"
        ],
        "architecture": [
          "GUI Query-Local Training：构建四条件因果干预基准与 120 页密封测试集，联合优化合法配对与反事实拒答边界。",
          "VACE Support Locality：解耦支撑区域预测与内容事件生成，将条件约束精准锚定至目标编辑掩码外延。",
          "BranchSafe-VSC：设计不可变多模态 capsule 状态容器与严格分支隔离协议，实现 80/80 精确 token 对齐。"
        ],
        "outcomes": [
          "GUI 配对准确率 21.67% → 71.67%、删除查询拒答率 0% → 43.33%、身份互换鲁棒性 69.58% → 82.08%。",
          "VACE 旁观者跟踪误差 199.4px → 1.04px，支撑外区域 Pres@10 从 0.003 跃升至 0.984。",
          "BranchSafe-VSC 在 fanout=8 并行推理下为 3B / 7B 模型分别节省 65.2% 与 70.8% 端到端算力开销。"
        ]
      }
    },
    {
      "id": "singseq-quant",
      "name": "天枢量化 · QuantStudio v3.0",
      "category": "engineering",
      "pillar": "core-venture",
      "domain_label": "量化基础设施 · Rust / MCP",
      "featured": true,
      "role": "联合创始核心",
      "period": "2026 至今",
      "one_liner": "Local-First 机构级量化投研与 Agent 原生实盘平台：Rust Iroh P2P + 49+ MCP 工具 + 6,400 零前视因子 + 0.07 ms 协议直连。",
      "highlights": [
        "三层物理隔离架构：Electron 44 + React 19 15 面板桌面工作台联动 DuckDB/Polars/HiGHS，策略源码与券商凭据 100% 留在本机",
        "原生 AI Agent 闭环与密码学验真：49+ Stdio/HTTP MCP 工具驱动数据、Barra CNE6、Qlib+Nautilus 双回放、Clean-Room 四门审计（DSR 0.9802 / PBO 0.0000）与 Ed25519 本地零上传验签",
        "底层协议极限突破：Rust Iroh QUIC+AEAD 分级分发；逆向国信 iQuant 共享内存环形队列，实现 0.07 ms（p50）零桥接下单查询热路径"
      ],
      "metrics": [
        {
          "label": "平台版本",
          "value": "v3.0.0"
        },
        {
          "label": "零前视因子",
          "value": "6,400"
        },
        {
          "label": "Agent MCP",
          "value": "49+ 工具"
        },
        {
          "label": "内存直连延迟",
          "value": "0.07 ms"
        }
      ],
      "stack": [
        "Python 3.12 / DuckDB / Polars",
        "Rust (Iroh QUIC / Nautilus)",
        "Electron 44 / React 19",
        "MCP (:8765)",
        "Shared-Memory IPC",
        "Barra CNE6 / Qlib",
        "Ed25519 / BLAKE3"
      ],
      "diagram": "assets/diagrams/quantstudio.svg",
      "tags": [
        "量化工程",
        "MCP 平台",
        "Rust P2P",
        "防过拟合审计",
        "共享内存逆向"
      ],
      "links": [
        {
          "label": "线上门户",
          "url": "https://quant.singseq.com"
        },
        {
          "label": "Ed25519 零上传验签",
          "url": "https://quant.singseq.com/verify"
        },
        {
          "label": "开源研究套件",
          "url": "https://github.com/weihaoyang/singseq-quant-research"
        },
        {
          "label": "iQuant 协议逆向",
          "url": "https://github.com/weihaoyang/iquant-miniqmt-public"
        }
      ],
      "detail": {
        "summary": "面向个人与机构投研的 Local-First 三层解耦量化平台：彻底解决「云端平台泄露因子源码」与「本地脚本难以做机构级风控和过拟合审计」的两难困境，同时把整个投研与实盘调度能力原生开放为 49+ MCP 工具。",
        "challenges": [
          "零泄露研究主权与极速 P2P 分发：依托 Rust iroh-sync QUIC + AEAD 信封加密实现增量行情高速分发，本机强制执行 ts_available <= ts_event 反向 ASOF 对齐，并由零公式泄露单测守护边界。",
          "彻底杜绝回测美化与未来函数：所有 6,400 个研报因子通过 3 历史截断零前视校验（max_diff == 0.0），强制经过 Barra CNE6 归因（identity_gap == 0.0）与 Clean-Room 四门审计（DSR / CSCV PBO / OOS / 相关性）。",
          "国内券商实盘下单通道锁死与高延迟：常规文件轮询/GUI 桥接延迟高达 100–200ms 且极脆弱。逆向国信 iQuant 的 up_queue_xtquant 75.5MB 共享内存环形队列（131,072 槽位），让外部进程直接成为一等客户端。"
        ],
        "architecture": [
          "三层解耦与插件化：公开基础引擎 → 强隔离插件系统 v2（券商/数据源/衍生品/远端 GPU 五类 Hook）→ AST 安全扫描 + Ed25519 验签的 .qspkg 安全封包。",
          "实盘风控与 Agent 调度：SQLite WAL 幂等引擎 + 8 门放行预检 + BLAKE3 防篡改审计链；49+ Stdio/HTTP MCP 工具直接串联盘后 DAG、多策略赛马与飞书交互驾驶舱。"
        ],
        "outcomes": [
          "旗舰 CSI 1000 V3 策略在 Clean-Room 打包环境下达成 Qlib 与 Nautilus 双引擎零偏差对齐（N_SR = 1.4050），DSR = 0.9802、PBO = 0.0000 全门通过，并生成 22 份 Ed25519 密码学验真回执。",
          "开源研究套件 v0.4.0（含 jq2quant AST 聚宽编译器）与 iQuant 共享内存直连方案（查询热路径 0.07 ms p50）已公开发布。"
        ]
      }
    },
    {
      "id": "hbdc-dance-assistant",
      "name": "HBDC 舞会运营系统",
      "category": "engineering",
      "pillar": "personal-flagship",
      "domain_label": "全栈系统 · TypeScript 单仓",
      "featured": true,
      "role": "主导开发",
      "period": "2026-07 至今",
      "one_liner": "TypeScript 全栈单仓生产系统：API、React 管理后台与原生微信小程序共用单一领域契约，高并发抢位零超发。",
      "highlights": [
        "契约驱动与状态机收口：32k 行 TypeScript 单仓，名额锁、候补自动递补、换班与权限规则 100% 在后端事务状态机闭环",
        "协作内容引擎与跨系统联调：实现编辑锁、历史版本并排 Diff 回滚、定时发布、全文检索及 OpenAPI/Webhook 外部联动",
        "工程质量护栏：58 个可回滚数据库迁移、36 个测试文件、78 篇架构/ADR 文档与生产校验脚本，支撑线上稳定服务"
      ],
      "metrics": [
        {
          "label": "TypeScript",
          "value": "32k 行"
        },
        {
          "label": "数据库迁移",
          "value": "58 个"
        },
        {
          "label": "测试文件",
          "value": "36 个"
        },
        {
          "label": "架构/ADR",
          "value": "78 篇"
        }
      ],
      "stack": [
        "TypeScript Monorepo",
        "Node.js",
        "React",
        "微信小程序",
        "SQLite WAL",
        "Docker",
        "OpenAPI"
      ],
      "diagram": "assets/diagrams/hbdc.svg",
      "tags": [
        "全栈架构",
        "TypeScript 单仓",
        "高并发状态机",
        "微信小程序",
        "生产运维"
      ],
      "links": [
        {
          "label": "线上系统",
          "url": "https://hbdcdance.cn"
        }
      ],
      "detail": {
        "summary": "从零主导架构并上线生产的协会级多端运营系统。以单一 TypeScript Monorepo 共享 DTO 与错误码契约，端到端承载高并发活动抢位、候补递补、现场签到及协作内容发布。",
        "challenges": [
          "活动抢位并发与候补递补一致性：报名开放瞬间存在高频并发抢位、退坑候补顺延与换班锁定，必须保证名额绝对不超发、隐私字段按作用域严格脱敏。",
          "多端演进同步与可回滚运维：管理后台、微信小程序与外部排曲系统并行迭代，需要极强的静态契约校验与零停机变更回退能力。"
        ],
        "architecture": [
          "packages/contracts 作为单一接口契约源，后端以显式事务状态机统一执行业务规则，彻底杜绝前端信任边界漏洞。",
          "内置攻略协作 CMS（编辑锁、版本 Diff、定时发布、全文搜索）与独立运维 CLI v2，打通外部系统扫码统一身份与 Webhook 同步。"
        ],
        "outcomes": [
          "累计交付 32,022 行 TypeScript（个人核心提交 168 次），沉淀 58 个可回滚迁移与 36 套自动化测试，在 hbdcdance.cn 长期稳定服务真实用户。"
        ]
      }
    },
    {
      "id": "grad-exam-ra",
      "name": "研究生自命题试卷审核系统 RA",
      "category": "engineering",
      "pillar": "personal-flagship",
      "domain_label": "本地多模态 Agent · 规则引擎",
      "featured": true,
      "role": "主导开发",
      "period": "2026-10 至今",
      "one_liner": "面向高校涉密内网环境的本地多模态试卷审核 Agent：双通道隔离试做 + 确定性规则核验 + 原文证据溯源。",
      "highlights": [
        "严格涉密隔离设计：正式审核通道与多模态模型独立试做通道物理隔离，严防参考答案泄露污染试做推理判断",
        "复杂版面与跨页解析：支持 DOCX/PDF 批量审核、Poppler 渲染切片、跨页续题几何锚点绑定与选择题答案表双向核验",
        "工业级单兵交付：单一 PyInstaller EXE + 网页工作台输出 4 种审计报告，339 项本地自动化测试与冻结包冒烟门禁全通"
      ],
      "metrics": [
        {
          "label": "自动化测试",
          "value": "339 项"
        },
        {
          "label": "当前版本",
          "value": "v1.1.6"
        },
        {
          "label": "报告格式",
          "value": "4 种"
        },
        {
          "label": "公网依赖",
          "value": "0"
        }
      ],
      "stack": [
        "Python",
        "Local Multimodal VLM",
        "Rule Engine",
        "PyInstaller",
        "Poppler",
        "Pytest"
      ],
      "diagram": "assets/diagrams/grad-exam-ra.svg",
      "tags": [
        "内网 AI 应用",
        "双通道隔离",
        "版面解析",
        "证据溯源",
        "工程测试"
      ],
      "links": [],
      "detail": {
        "summary": "专为命题教师与高校涉密内网打造的离线桌面端 AI 审核工作台。将确定性格式/逻辑规则引擎与内网多模态大模型能力解耦结合，保证每条缺陷提示都能精确定位到原文页码、题号与截图证据。",
        "challenges": [
          "答案污染与幻觉控制：若直接把标准答案和试卷一起喂给模型，模型会「顺着答案凑过程」而漏掉题目本身的歧义或缺失条件。通过独立通道隔离设计彻底阻断参考答案进入试做上下文。",
          "跨页公式、图表与续题断裂：传统按页切割会导致跨页大题上下文丢失，通过版面几何规则与题干锚点绑定算法恢复完整题目语义。"
        ],
        "architecture": [
          "输入层支持 DOCX 结构化解析与 PDF Poppler 高清切片；双核引擎分别执行分值/题号/答题卡确定性审计与逐题独立试做。",
          "内置完整模型调用诊断日志（耗时、重试与原文快照），打包为免配置单文件 EXE 并通过自动化 ZIP 完整性校验。"
        ],
        "outcomes": [
          "迭代至 v1.1.6，累计沉淀 339 项自动化测试，全部通过冻结 EXE 冒烟验收，输出 HTML / XLSX / Markdown / JSON 四类可追溯报告。"
        ]
      }
    },
    {
      "id": "guanxiang-vocal",
      "name": "观象 · 发声物理建模与医疗声学 AI",
      "category": "research",
      "pillar": "core-venture",
      "domain_label": "PINNs · 医疗声学 · 实时流式",
      "featured": true,
      "role": "核心创始团队",
      "period": "2026 至今",
      "one_liner": "40 ms 因果声学流式逆推理（PINNs + GRU）、50Hz/16D 上气道物理轨迹合成与医院内网纯本地嗓音筛查工作站。",
      "highlights": [
        "StreamingInverse 因果流式逆推理：40 ms 因果窗 / 10 ms 步进，observation-v2 抗噪隔离循环隐状态，实时反推 28 维 VTL 发声参数",
        "Sequence 物理参考合成：G2P/MusicXML 对齐 → VTL 5ms 原生状态 → 50 Hz / 16D 标准上气道动作参考轨迹（严格界定参考与控制边界）",
        "临床内网闭环与开源审计：Electron + 本地推理工作站（数据不出院）、声带流固耦合 FEM v2 原型与 LOCO 阈值迁移开源审计"
      ],
      "metrics": [
        {
          "label": "因果窗口",
          "value": "40 ms"
        },
        {
          "label": "动作空间",
          "value": "28 维 VTL"
        },
        {
          "label": "参考序列",
          "value": "50Hz / 16D"
        },
        {
          "label": "协同系统",
          "value": "6 套"
        }
      ],
      "stack": [
        "PyTorch",
        "PINNs",
        "Stateful GRU",
        "VocalTractLab (C++)",
        "CUDA",
        "Electron",
        "TypeScript"
      ],
      "diagram": "assets/diagrams/guanxiang.svg",
      "tags": [
        "PINNs",
        "实时流式推理",
        "医疗声学",
        "物理仿真",
        "开源审计"
      ],
      "links": [
        {
          "label": "阈值迁移开源审计",
          "url": "https://github.com/weihaoyang/voice-threshold-transport-audit"
        }
      ],
      "detail": {
        "summary": "把不可见的声带与上气道发声运动转化为可实时反推、可确定性物理合成、可在医院内网闭环筛查的声学智能工作流，涵盖实时逆推理、Sequence 参考合成、院内筛查端、有限元仿真与跨语料迁移审计。",
        "challenges": [
          "流式抗噪与实时因果约束：如何在 40 ms 因果窗口与 10 ms 步进下保持动作估计连续性，并确保背景噪声拒绝帧不污染 GRU 循环隐状态。",
          "临床 Fail-Closed 与科学边界诚实：医院筛查端必须全部推理留在本机内网；外部模型或几何服务未就绪时严格拒绝静默降级并显式报错。"
        ],
        "architecture": [
          "六大固定工作区工作站（Lab / Coach / Clinic / Sequence / Analysis / System），统一反推入口仅接纳 PINNs 与 Physical 引擎。",
          "跨语料库 LOCO 审计工具严谨分离排序迁移（ranking transport）与固定阈值迁移（fixed-threshold transport），避免临床假阳性盲区。"
        ],
        "outcomes": [
          "落地实时 PINNs 逆推理、Sequence SaaS、院内筛查桌面端、FEM v2 声带仿真及开源声学阈值迁移审计等 6 套协同工程。"
        ]
      }
    },
    {
      "id": "medical-papers",
      "name": "BDIMed 2026 / BIBM 2026 · 可审计医疗 VLM",
      "category": "research",
      "pillar": "research",
      "domain_label": "医疗 AI · 可信 Agent",
      "featured": false,
      "role": "第一作者",
      "period": "2026",
      "one_liner": "针对天疱疮临床 PDAI 评分的可信多模态链路：SAM 局部病灶证据识别（93.12%）+ RuleGuard 契约消除评分算术违规（21/31 → 0/31）。",
      "highlights": [
        "BDIMed 2026：融合皮肤病学基础模型、SAM 解剖区域约束与局部 Patch 分类头，647 张标注图像七类证据识别准确率 93.12%",
        "BIBM 2026：设计 Evidence-to-Score Agent、PDAI Score Contract 与确定性 RuleGuard，将纯 VLM 算术违规从 21/31 降至 0/31",
        "临床一致性实证：与三位皮肤科专家共识评分达到 MAE 0.68、Pearson 0.989（93 例回顾队列 ICC(A,1) = 0.921）"
      ],
      "metrics": [
        {
          "label": "证据准确率",
          "value": "93.12%"
        },
        {
          "label": "算术违规",
          "value": "21→0"
        },
        {
          "label": "Pearson",
          "value": "0.989"
        }
      ],
      "stack": [
        "PyTorch",
        "SAM",
        "Qwen3-VL",
        "Medical VLM",
        "RuleGuard Contract"
      ],
      "tags": [
        "医疗 AI",
        "可审计 Agent",
        "多模态",
        "RuleGuard"
      ],
      "links": [],
      "detail": {
        "summary": "用确定性评分契约（Score Contract + RuleGuard）约束多模态大模型临床打分，先定位空间可解释的局部病灶证据，再完成严格可审计的患者级总分推理。",
        "challenges": [
          "大模型临床算账与规则幻觉：端到端 VLM 直接输出总分常出现子项与总分不自洽（21/31 例违规），无法进入严肃临床辅助。"
        ],
        "architecture": [
          "SAM 区域约束 + 皮肤病基础模型输出七类局部病灶 Patch 证据 → Qwen3-VL 在 PDAI Score Contract 与 RuleGuard 校验护栏下输出结构化分项与总分。"
        ],
        "outcomes": [
          "算术违规降至 0/31，对三医生共识评分 MAE 仅 0.68、Pearson 达 0.989，并支撑相关诊疗系统发明专利申报。"
        ]
      }
    },
    {
      "id": "iterup",
      "name": "AAAI 2027 · IterUp 特征上采样",
      "category": "research",
      "pillar": "research",
      "domain_label": "计算机视觉 · 特征上采样",
      "featured": false,
      "role": "第一作者",
      "period": "2026",
      "one_liner": "将任意分辨率视觉特征上采样拆解为可控尺度路径并复用共享算子，无需新增分阶段参数即可精准到达非 2 的幂分辨率。",
      "highlights": [
        "目标条件化渐进执行框架：参数量恒定，天然支持任意非 2 的幂目标分辨率上采样",
        "基于冻结 DINOv3 在深度估计、表面法线、语义分割等 6 个下游任务完成完整 Hydra 可复现实验",
        "配套自动化显存、前向/反向吞吐与 FLOPs 基准测试套件"
      ],
      "metrics": [
        {
          "label": "下游任务",
          "value": "6 个"
        },
        {
          "label": "Backbone",
          "value": "DINOv3"
        }
      ],
      "stack": [
        "PyTorch",
        "DINOv3",
        "NAF",
        "AnyUp",
        "Hydra"
      ],
      "tags": [
        "计算机视觉",
        "特征上采样",
        "可复现基准"
      ],
      "links": [],
      "detail": {
        "summary": "针对基础模型（DINOv3）高维特征在任意目标尺度下保真上采样的难题，提出算子复用的尺度路径分解框架 IterUp。",
        "challenges": [
          "固定参数下控制多步迭代的误差累积与非 2 次幂分辨率对齐。"
        ],
        "architecture": [
          "在 NAF 上实例化，系统对比直接预测、朴素迭代、均衡路径与多尺度监督四种策略。"
        ],
        "outcomes": [
          "完成覆盖 6 类密集预测下游任务的完整可复现实验工程与性能基准。"
        ]
      }
    },
    {
      "id": "mi210-inference",
      "name": "AMD MI210 长上下文推理算子与 ROCm 部署",
      "category": "engineering",
      "pillar": "ecosystem",
      "domain_label": "GPU 算子 · 推理加速",
      "featured": false,
      "role": "算子与推理部署",
      "period": "2026",
      "one_liner": "面向 AMD Instinct MI210 编写 HIP 与 Triton 长上下文推测解码内核并实验性集成 SGLang，配套 ROCm 7.2 llama.cpp/MTP 部署基准。",
      "highlights": [
        "基于 HIP 与 Triton 定制长上下文推测解码（Speculative Decoding）核函数，实验性集成进 SGLang 推理引擎",
        "构建 ROCm 7.2 + llama.cpp + MTP 单卡 Qwen3.8 可复现部署脚本与 OpenAI 兼容服务",
        "两个工程仓均已完全开源，附完整硬件延迟与吞吐基准"
      ],
      "metrics": [
        {
          "label": "目标硬件",
          "value": "MI210"
        },
        {
          "label": "开源仓库",
          "value": "2 个"
        }
      ],
      "stack": [
        "HIP",
        "Triton",
        "ROCm 7.2",
        "SGLang",
        "llama.cpp",
        "MTP"
      ],
      "tags": [
        "GPU 算子",
        "推理加速",
        "SGLang",
        "开源"
      ],
      "links": [
        {
          "label": "MI210 LongCtx",
          "url": "https://github.com/weihaoyang/mi210-longctx"
        },
        {
          "label": "MI210 Qwen Deploy",
          "url": "https://github.com/weihaoyang/mi210-qwen-deploy"
        }
      ],
      "detail": {
        "summary": "围绕非 NVIDIA 算力平台（AMD Instinct MI210）大模型长上下文推理瓶颈，打通从底层 HIP/Triton Kernel 编写到 SGLang/llama.cpp 推理引擎集成的完整可复现链路。",
        "challenges": [
          "ROCm 生态长上下文显存带宽瓶颈与推测解码算子适配。"
        ],
        "architecture": [
          "mi210-longctx 聚焦 HIP/Triton 推测解码核与 SGLang 集成；mi210-qwen-deploy 沉淀单卡 ROCm + MTP 推理服务与评测基准。"
        ],
        "outcomes": [
          "两项推理工程全部开源并直接支撑内部 QuantQwen-7B 等大模型推理实验。"
        ]
      }
    },
    {
      "id": "crux-video",
      "name": "Crux 多智能体视频创作平台",
      "category": "engineering",
      "pillar": "engineering",
      "domain_label": "LangGraph · AIGC 视频",
      "featured": false,
      "role": "核心研发",
      "period": "2025-03 至 2025-12",
      "one_liner": "基于 LangGraph 的六阶段多智能体 AIGC 视频创作工作流，兼顾一键成片与分镜级精细局部重绘。",
      "highlights": [
        "以 LangGraph 有向图编排 Planning → 故事 → 分镜 → 生图 → 生视频 → 剪辑六阶段流水线",
        "构建决策 Agent 按创作约束动态拆解任务并按步骤选择调用生图/生视频 API 或 MCP 工具",
        "支持端到端一键生成与分镜粒度的单步重绘，沉淀 2 项相关发明专利申报"
      ],
      "metrics": [
        {
          "label": "编排阶段",
          "value": "6 阶段"
        },
        {
          "label": "编辑粒度",
          "value": "分镜级"
        }
      ],
      "stack": [
        "Python",
        "LangGraph",
        "MCP",
        "AIGC 视频工作流",
        "Vue"
      ],
      "tags": [
        "LangGraph",
        "多智能体",
        "AIGC",
        "视频生成"
      ],
      "links": [],
      "detail": {
        "summary": "面向内容创作团队的端到端 AIGC 视频生产编排系统，用确定性状态图收敛多模型异构调用，并允许创作者在任意分镜节点介入重绘而不破坏上下文连贯性。",
        "challenges": [
          "长视频跨分镜角色/风格一致性控制，以及单分镜局部重绘后的增量剪辑状态同步。"
        ],
        "architecture": [
          "LangGraph 状态图驱动六阶段执行流，决策 Agent 依据输入语义动态路由至视觉生成工具与 MCP 能力节点。"
        ],
        "outcomes": [
          "支撑平台完整成片工作流落地，并形成时序视频字幕编排与多智能体视频生成 2 项发明专利申请。"
        ]
      }
    },
    {
      "id": "singing-tutor",
      "name": "视唱达人 · 在线声乐评测平台",
      "category": "engineering",
      "pillar": "engineering",
      "domain_label": "高并发后端 · 模型部署",
      "featured": false,
      "role": "主导开发",
      "period": "2024-06 至 2024-10",
      "one_liner": "多端上线的实时视唱评测系统（小程序 / H5 / iOS），打通高并发 Java 业务网关与异步容器化音频模型推理。",
      "highlights": [
        "Spring + MySQL + Redis + gRPC + Nginx + Docker Compose 构建高可用前后端与多实例推理集群",
        "Python 推理服务采用异步 I/O 管线压榨 CPU 利用率，实现音高与节奏低延迟打分",
        "上线稳定运营至今，累计完成 115 万次视唱打分，服务超过 4 万名真实用户"
      ],
      "metrics": [
        {
          "label": "累计打分",
          "value": "115 万次"
        },
        {
          "label": "服务用户",
          "value": "4 万+"
        }
      ],
      "stack": [
        "Java / Spring",
        "Python AsyncIO",
        "gRPC",
        "Redis",
        "MySQL",
        "Docker / Nginx"
      ],
      "tags": [
        "高并发后端",
        "gRPC",
        "模型部署",
        "多端"
      ],
      "links": [],
      "detail": {
        "summary": "多端同步运营的在线视唱练耳实时评分系统，独立打通高并发业务网关与容器化音频深度学习模型推理链路。",
        "challenges": [
          "课堂集中练习时段的高并发音频流冲击与跨语言（Java ↔ Python）模型推理延迟控制。"
        ],
        "architecture": [
          "Java/Spring 业务网关与 Redis 会话缓存经 gRPC 负载均衡调度至 Docker Compose 多容器 Python 异步推理实例。"
        ],
        "outcomes": [
          "累计完成 115 万次视唱评测打分、服务 4 万+ 真实用户，系统持续线上稳定运营。"
        ]
      }
    },
    {
      "id": "singseq-platform",
      "name": "奇点序列云原生中台与 GitOps 底座",
      "category": "ops",
      "pillar": "ecosystem",
      "domain_label": "云原生 · GitOps / 统一账务",
      "featured": false,
      "role": "平台与运维架构",
      "period": "2026",
      "one_liner": "以单一 TypeScript SDK、Casdoor + Kill Bill 统一身份计费与 k3s + ArgoCD + Headscale 底座支撑 10+ 线上产品稳定运行。",
      "highlights": [
        "统一账户与计费边界：Next.js 前端锁定 @singseq/platform-sdk 同源代理 /api/v1，无缝对接 Casdoor 身份与 Kill Bill 账务收银台",
        "GitOps 唯一上线流水线：单节点 k3s + Argo CD app-of-apps + Traefik + ship.py，本地算力经 Headscale 内网安全桥接",
        "多产品故障域隔离：梳理 33 个项目谱系并严格切分公网产品、共用 GPU 算力配额与加密异地容灾备份"
      ],
      "metrics": [
        {
          "label": "公网产品",
          "value": "10+ 个"
        },
        {
          "label": "后端提交",
          "value": "516 次"
        }
      ],
      "stack": [
        "Next.js",
        "Casdoor",
        "Kill Bill",
        "k3s",
        "Argo CD",
        "Traefik",
        "Headscale",
        "Ansible"
      ],
      "tags": [
        "云原生",
        "GitOps",
        "统一身份计费",
        "网络与容灾"
      ],
      "links": [],
      "detail": {
        "summary": "用标准化平台契约与 GitOps 单一上线入口，统一管理多条并行 AI 产品线的登录鉴权、订阅账务、流量路由与混合云算力调度。",
        "challenges": [
          "多产品共租算力节点时的内存/显存资源争抢、Tailscale/NetBird 网段冲突与跨站身份安全隔离。"
        ],
        "architecture": [
          "浏览器侧禁用跨站 Cookie 改用平台 OAuth Bearer 授权；边缘集群统一由 Argo CD + Traefik 声明式托管，拒绝将内网算力反向端口暴露至公网。"
        ],
        "outcomes": [
          "稳定托底奇点序列旗下 10 余个公网入口与多个后台服务，建立标准化产品接入契约与自动化异地加密备份。"
        ]
      }
    },
    {
      "id": "qimen-llm-chart",
      "name": "知几排盘（QMDJ）25 仓开源计算矩阵",
      "category": "engineering",
      "pillar": "ecosystem",
      "domain_label": "开源工程矩阵 · TypeScript",
      "featured": false,
      "role": "开源矩阵与上线运维",
      "period": "2026",
      "one_liner": "将传统古典排盘重构为 25 个独立 TypeScript 开源引擎与 Vitest 可复算测试基准，实现古籍异文溯源与结构化导出。",
      "highlights": [
        "高度模块化拆分：主工作台联动 22 个独立 *-core 计算包及 2 个历法/排盘修补库，全量支持 JSON 结构化导出",
        "文献级可复算审计：将古籍版本分歧显式落入 Vitest 单元测试，消除流派规则混算却无提示的黑盒缺陷"
      ],
      "metrics": [
        {
          "label": "开源矩阵",
          "value": "25 仓库"
        },
        {
          "label": "测试护栏",
          "value": "Vitest"
        }
      ],
      "stack": [
        "TypeScript",
        "Next.js",
        "Vitest",
        "PostgreSQL"
      ],
      "tags": [
        "开源矩阵",
        "规则引擎",
        "测试工程"
      ],
      "links": [
        {
          "label": "在线体验",
          "url": "https://qmdj.singseq.com/paipan"
        },
        {
          "label": "开源主仓",
          "url": "https://github.com/weihaoyang/qimen-llm-chart"
        }
      ],
      "detail": {
        "summary": "用现代类型系统与测试工程重构传统数术计算规则，完整开源 25 个高内聚 TypeScript 计算包。",
        "challenges": [
          "多古籍版本规则冲突的显式建模与高精度天文历法交节边界校验。"
        ],
        "architecture": [
          "主站 qimen-llm-chart 与底层 22 个独立 *-core 引擎解耦，对外提供可复算盘面案例与审计论文对照。"
        ],
        "outcomes": [
          "25 个仓库全面开源并上线公开工作台 qmdj.singseq.com。"
        ]
      }
    },
    {
      "id": "shengtian-banzi",
      "name": "胜天半子（STBZ）决策推演平台",
      "category": "engineering",
      "pillar": "ecosystem",
      "domain_label": "Next.js · 端到端回归",
      "featured": false,
      "role": "平台接入与部署",
      "period": "2026",
      "one_liner": "面向复杂决策的现实推演 SaaS：结构化事实/资源/风险断路器闭环，配合上帝之眼多瓦片源自动兜底与无头浏览器 E2E 回归。",
      "highlights": [
        "严格边界建模：聚焦事实盘点、约束建模、行动拆解与风险断路器复盘，不把 AI 输出当作现实保证",
        "多源瓦片兜底与 E2E 门禁：predev 探测瓦片可达性并在浏览器自动切源，无头浏览器回归拦截「单测全绿但页面异常」隐患"
      ],
      "metrics": [
        {
          "label": "核心模式",
          "value": "决策状态机"
        },
        {
          "label": "质量门禁",
          "value": "Headless E2E"
        }
      ],
      "stack": [
        "TypeScript",
        "Next.js",
        "SingSeq SDK",
        "Headless E2E"
      ],
      "tags": [
        "Next.js",
        "决策推演",
        "端到端测试"
      ],
      "links": [],
      "detail": {
        "summary": "结构化辅助复杂商业与战略推演的独立 SaaS 产品，直连 SingSeq Platform 统一账户与 AI 计量结算。",
        "challenges": [
          "地理态势视图外部瓦片服务波动下的自动兜底与端到端渲染可用性保障。"
        ],
        "architecture": [
          "Next.js 全栈架构，与排盘仓库物理隔离，建立独立无头浏览器回归测试流水线。"
        ],
        "outcomes": [
          "完成 Next.js 重构并稳定接入统一身份与计费中台。"
        ]
      }
    },
    {
      "id": "frontier-infra-lab",
      "name": "SDR 硬件工作台、招采 MCP 与垂类工具集",
      "category": "engineering",
      "pillar": "ecosystem",
      "domain_label": "开源工具 · 生信 · 量子基准",
      "featured": false,
      "role": "工程与工具集成",
      "period": "2026",
      "one_liner": "RF Forge 全功能本地 SDR 工作台、BidRadar 招投标 MCP Server、GATK 生信异步流水线、Codex 工程 OS 与 20-Spin 量子变分基准。",
      "highlights": [
        "RF Forge（开源）：纯本地 Electron 软件无线电工作台，覆盖频谱、星座图/EVM、SSB、APRS 与真实硬件 TX/RX 环回闭环",
        "BidRadar（开源）：SQLite + CLI + MCP Server 统一海内外招采检索、增量监控与 Webhook 推送",
        "生信与科学计算：GATK 4.5 + OptiType + Celery 个性化溶瘤病毒流水线、20-Spin 量子优势变分基准（误差 < 6e-14 Eh）及 Project Operating System"
      ],
      "metrics": [
        {
          "label": "开源工具",
          "value": "4 项"
        },
        {
          "label": "基准精度",
          "value": "6e-14 Eh"
        }
      ],
      "stack": [
        "Electron",
        "Python / MCP",
        "GNU Radio",
        "GATK / Celery",
        "PostgreSQL 16",
        "SciPy"
      ],
      "tags": [
        "开源工具",
        "MCP Server",
        "SDR 硬件闭环",
        "科学计算"
      ],
      "links": [
        {
          "label": "RF Forge SDR",
          "url": "https://github.com/weihaoyang/rf-forge"
        },
        {
          "label": "BidRadar MCP",
          "url": "https://github.com/weihaoyang/BidRadar"
        },
        {
          "label": "Project OS",
          "url": "https://github.com/weihaoyang/project-operating-system"
        },
        {
          "label": "QAT 量子基准",
          "url": "https://github.com/weihaoyang/qat-twisted-j1j2-benchmark"
        }
      ],
      "detail": {
        "summary": "围绕软件无线电硬件闭环、招投标数据 Agent、生信分析流水线、低 Token 工程工作流与量子多体数值基准沉淀的开源及研究工具集。",
        "challenges": [
          "追求真实硬件 TX/RX 闭环验证、异步生信计算容错与低耦合可插拔 MCP 接口标准。"
        ],
        "architecture": [
          "RF Forge（Electron + GNU Radio）、BidRadar（SQLite + MCP）、Project Operating System（Codex 证据驱动工作流）与 QAT 20-Spin 稀疏矩阵变分校验。"
        ],
        "outcomes": [
          "4 个独立工程与科学工具已开源，均附可复现基准与实测文档。"
        ]
      }
    }
  ],
  "publications": [
    {
      "venue": "CVPR 2027 · 在投",
      "title": "Query-Local Training for Multi-Query Visual Binding under UI Interventions",
      "note": "四条件因果干预协议 · 120 页密封测试",
      "result": "配对准确率 21.67% → 71.67%"
    },
    {
      "venue": "CVPR 2027 · 在投",
      "title": "Support Is Not Event Creation: Learned Locality for Causal Video Editing",
      "note": "VACE 编辑支撑局部性预测 · 80 对留出样本",
      "result": "旁观者误差 199.4px → 1.04px"
    },
    {
      "venue": "CVPR 2027 · 在投",
      "title": "BranchSafe-VSC: State Validity and Branch Isolation for Multimodal Prefix Reuse",
      "note": "不可变多模态 capsule · 分支 KV 复用隔离",
      "result": "80/80 精确对齐 · 省 65–71% 开销"
    },
    {
      "venue": "BDIMed 2026",
      "title": "融合皮肤病基础模型、SAM 区域约束与 Patch 分类头的局部证据识别",
      "note": "七类病灶空间证据 · 647 张医生标注图像",
      "result": "分类准确率 93.12%"
    },
    {
      "venue": "BIBM 2026",
      "title": "Evidence-to-Score Agent：可审计的 PDAI 严重程度评分",
      "note": "PDAI Score Contract · 确定性 RuleGuard 护栏",
      "result": "算术违规 21/31 → 0/31"
    }
  ],
  "experience": [
    {
      "company": "阿里云计算有限公司",
      "role": "大模型应用开发 · 阿里云政企解决方案研发部",
      "period": "2025-05 至 2025-10",
      "location": "杭州",
      "bullets": [
        "参与百炼专属版智能体平台核心能力研发：构建基于 SSE 的 MCP 鉴权模块，兼容多种企业级鉴权格式",
        "开发谷歌搜索、论文检索、视频下载等 MCP 工具并搭建 AutoAgent 视频解析工作流，GAIA 评测性能提升 10%",
        "参与 MCP 工具注册、调试、执行及 API 工具一键升级 MCP；设计短期记忆截断/总结与长期记忆清理策略"
      ]
    },
    {
      "company": "北京海洋无限网络科技有限公司",
      "role": "Agent 应用开发 · 产品研发部",
      "period": "2025-11 至 2026-02",
      "location": "北京",
      "bullets": [
        "面向广告投流全链路构建 AI Agent 工作流，将素材生产、投放监控、归因分析与日报拆解为可复用 Skill",
        "构建自动化素材数据分析管线，汇总消耗、转化、审核状态与账号数据生成结构化投放日报",
        "设计「热点采集 → 爆款拆解 → 脚本 → 分镜 → 人工复核」AIGC 生产流，并优化浏览器自动化多账号调度与 Redis 冷却队列"
      ]
    }
  ],
  "skills": [
    {
      "group": "AI-Native 与 Agent 工程",
      "items": [
        "AI-Native Engineering",
        "Agentic Workflow / MCP",
        "Tool-Use Guardrails & Eval",
        "Context Engineering",
        "LangGraph",
        "Prompt Injection Defense",
        "DeepSeek / Qwen2.5-VL"
      ]
    },
    {
      "group": "算法研究与推理加速",
      "items": [
        "PyTorch",
        "KV-Cache Prefix Reuse",
        "Causal Intervention Eval",
        "PINNs / Stateful GRU",
        "HIP / Triton / ROCm",
        "SGLang / llama.cpp"
      ]
    },
    {
      "group": "全栈与高性能系统",
      "items": [
        "Python 3.12 / DuckDB / Polars",
        "TypeScript / React 19 / Next.js",
        "Rust (Iroh QUIC / Nautilus)",
        "Electron / Capacitor 8 / 微信小程序",
        "Shared-Memory IPC",
        "Java / Spring / MySQL / Redis"
      ]
    },
    {
      "group": "云原生与高可靠交付",
      "items": [
        "Kubernetes (k3s / k3d)",
        "BuildKit Immutable Releases",
        "Argo CD / GitOps",
        "Traefik / Caddy",
        "Ed25519 / BLAKE3",
        "cgroup v2 内存保护"
      ]
    }
  ],
  "honors": [
    "已授权专利：智能巡航水体修复船 ZL 2022 2 2275230.1",
    "专利申请（3 项）：时序视频字幕编排（2025113300107.7）、多智能体协作视频生成（2025113186632）、自身免疫性疱病诊疗系统",
    "团队知识产权储备：围绕业务 Agent 记忆/仲裁/视觉采集与供应链软件体系完成多套专利交底与软著申报材料",
    "节能减排社会实践与科技竞赛 国家二等奖 · “认证杯”数学建模比赛 二等奖",
    "学业二等奖学金 · 社会公益奖学金 · 校优秀学生干部奖学金",
    "本科团支书 · 研究生党支部书记 · 校优秀学生干部"
  ]
};
window.PORTFOLIO_DIAGRAMS = {
  "assets/diagrams/grad-exam-ra.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 880 340\" role=\"img\" aria-label=\"研究生自命题试卷审核系统 RA 双通道隔离架构图\">\n  <defs>\n    <marker id=\"r-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0b5d52\"/>\n    </marker>\n  </defs>\n  <rect width=\"880\" height=\"340\" rx=\"8\" fill=\"#f5f3ee\"/>\n  <text x=\"28\" y=\"34\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#0b5d52\" letter-spacing=\"1.2\">EXAM AUDIT RA · DUAL-CHANNEL ISOLATED LOCAL WORKBENCH</text>\n  <text x=\"852\" y=\"34\" text-anchor=\"end\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#61666e\">v1.1.6 · Single PyInstaller EXE · 339 Automated Tests</text>\n  <line x1=\"28\" y1=\"46\" x2=\"852\" y2=\"46\" stroke=\"#ddd7cb\" stroke-width=\"1\"/>\n\n  <!-- Left: Document Parsing -->\n  <rect x=\"28\" y=\"72\" width=\"186\" height=\"184\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"28\" y=\"72\" width=\"186\" height=\"28\" rx=\"6\" fill=\"#17191c\"/>\n  <text x=\"121\" y=\"91\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fffdfa\">1. 试卷版面解析</text>\n  <text x=\"44\" y=\"122\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">DOCX / PDF 批量导入</text>\n  <text x=\"44\" y=\"140\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">Poppler 页面渲染切片</text>\n  <line x1=\"44\" y1=\"156\" x2=\"198\" y2=\"156\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n  <text x=\"44\" y=\"176\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">跨页续题几何绑定</text>\n  <text x=\"44\" y=\"194\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">题干锚点 · 选择题答案表</text>\n  <rect x=\"44\" y=\"210\" width=\"154\" height=\"32\" rx=\"4\" fill=\"#e6efec\"/>\n  <text x=\"121\" y=\"230\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0b5d52\">100% 内网离线运行</text>\n\n  <line x1=\"214\" y1=\"120\" x2=\"252\" y2=\"120\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#r-arr)\"/>\n  <line x1=\"214\" y1=\"210\" x2=\"252\" y2=\"210\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#r-arr)\"/>\n\n  <!-- Middle: Isolated Dual Channels -->\n  <rect x=\"258\" y=\"72\" width=\"310\" height=\"84\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#0b5d52\" stroke-width=\"1.4\"/>\n  <text x=\"274\" y=\"96\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0b5d52\">通道 A：确定性规则引擎正式审核</text>\n  <text x=\"274\" y=\"116\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#17191c\">分值加总校验 · 题号连续性 · 格式与答题卡一致性核验</text>\n  <text x=\"274\" y=\"136\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">输出精确题号、页码与原文截图证据</text>\n\n  <rect x=\"258\" y=\"172\" width=\"310\" height=\"84\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#b23a1e\" stroke-width=\"1.3\"/>\n  <text x=\"274\" y=\"196\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#b23a1e\">通道 B：独立试做通道（答案严格隔离）</text>\n  <text x=\"274\" y=\"216\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#17191c\">内网多模态大模型逐题独立试做 PDF，严禁参考答案泄漏</text>\n  <text x=\"274\" y=\"236\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">保留模型推理耗时、重试状态与调用诊断轨迹</text>\n\n  <line x1=\"568\" y1=\"114\" x2=\"606\" y2=\"144\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#r-arr)\"/>\n  <line x1=\"568\" y1=\"214\" x2=\"606\" y2=\"184\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#r-arr)\"/>\n\n  <!-- Right: Reports & Packaging -->\n  <rect x=\"612\" y=\"72\" width=\"240\" height=\"184\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"612\" y=\"72\" width=\"240\" height=\"28\" rx=\"6\" fill=\"#e6efec\"/>\n  <text x=\"732\" y=\"91\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0b5d52\">3. 可追溯交付输出</text>\n  <text x=\"628\" y=\"122\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">4 种标准化审计报告</text>\n  <text x=\"628\" y=\"140\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">HTML 交互台 · XLSX · MD · JSON</text>\n  <line x1=\"628\" y1=\"156\" x2=\"836\" y2=\"156\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n  <text x=\"628\" y=\"176\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">冻结 EXE 单文件交付</text>\n  <text x=\"628\" y=\"194\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">免环境开箱即用 + ZIP 完整性校验</text>\n  <rect x=\"626\" y=\"210\" width=\"212\" height=\"32\" rx=\"4\" fill=\"#f5f3ee\" stroke=\"#c9c2b3\"/>\n  <text x=\"732\" y=\"230\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#17191c\">339 项单测 + EXE 冒烟门禁</text>\n\n  <!-- Bottom Strip -->\n  <rect x=\"28\" y=\"276\" width=\"824\" height=\"44\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#ddd7cb\"/>\n  <text x=\"48\" y=\"302\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0b5d52\">涉密隔离原则</text>\n  <text x=\"156\" y=\"302\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#61666e\">命题教师本机工作台，无公网上传 · 每条缺陷提示均可一键定位原文证据与模型诊断日志</text>\n</svg>",
  "assets/diagrams/guanxiang.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 880 340\" role=\"img\" aria-label=\"观象发声科学与医疗声学 AI 架构图\">\n  <defs>\n    <marker id=\"g-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0b5d52\"/>\n    </marker>\n  </defs>\n  <rect width=\"880\" height=\"340\" rx=\"8\" fill=\"#f5f3ee\"/>\n  <text x=\"28\" y=\"34\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#b23a1e\" letter-spacing=\"1.2\">GUANXIANG · VOCAL SCIENCE &amp; CLINICAL ACOUSTIC MATRIX</text>\n  <text x=\"852\" y=\"34\" text-anchor=\"end\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#61666e\">40ms Causal Window · 28D VTL · 50Hz/16D Reference · Local Clinic</text>\n  <line x1=\"28\" y1=\"46\" x2=\"852\" y2=\"46\" stroke=\"#ddd7cb\" stroke-width=\"1\"/>\n\n  <!-- Input Column -->\n  <rect x=\"28\" y=\"68\" width=\"166\" height=\"190\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"28\" y=\"68\" width=\"166\" height=\"28\" rx=\"6\" fill=\"#17191c\"/>\n  <text x=\"111\" y=\"87\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fffdfa\">多模态发声输入</text>\n  <text x=\"44\" y=\"122\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">实时声学流 / 临床录音</text>\n  <text x=\"44\" y=\"140\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">麦克风 · 采集质量门控</text>\n  <line x1=\"44\" y1=\"160\" x2=\"178\" y2=\"160\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n  <text x=\"44\" y=\"182\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">文本 / 歌词 / 乐谱</text>\n  <text x=\"44\" y=\"200\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">MIDI · MusicXML · G2P</text>\n  <rect x=\"42\" y=\"216\" width=\"138\" height=\"28\" rx=\"4\" fill=\"#f6e9e4\"/>\n  <text x=\"111\" y=\"234\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#b23a1e\">Fail-Closed 门控校验</text>\n\n  <!-- Two parallel pipes -->\n  <line x1=\"194\" y1=\"120\" x2=\"232\" y2=\"120\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#g-arr)\"/>\n  <line x1=\"194\" y1=\"210\" x2=\"232\" y2=\"210\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#g-arr)\"/>\n\n  <!-- Top Pipe: StreamingInverse PINNs -->\n  <rect x=\"238\" y=\"68\" width=\"320\" height=\"88\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#0b5d52\" stroke-width=\"1.3\"/>\n  <text x=\"254\" y=\"92\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0b5d52\">实时发音逆推理 · StreamingInverse (PINNs + GRU)</text>\n  <text x=\"254\" y=\"114\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#17191c\">40 ms 因果窗 / 10 ms 步进 · observation-v2 抗噪隔离隐状态</text>\n  <text x=\"254\" y=\"134\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">输出固定 VTL 28 维参数（19 声道 + 9 声源）与误差区间</text>\n\n  <!-- Bottom Pipe: Sequence SaaS -->\n  <rect x=\"238\" y=\"170\" width=\"320\" height=\"88\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <text x=\"254\" y=\"194\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#b23a1e\">观象 Sequence SaaS · 上气道参考轨迹合成</text>\n  <text x=\"254\" y=\"216\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#17191c\">G2P/乐谱对齐 → IPA/F0 → VTL GesturalScore (5 ms)</text>\n  <text x=\"254\" y=\"236\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">输出 50 Hz / 16D 标准上气道 reference（非硬件执行命令）</text>\n\n  <line x1=\"558\" y1=\"112\" x2=\"596\" y2=\"112\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#g-arr)\"/>\n  <line x1=\"558\" y1=\"214\" x2=\"596\" y2=\"214\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#g-arr)\"/>\n\n  <!-- Right Column: Workstations & Clinical -->\n  <rect x=\"602\" y=\"68\" width=\"250\" height=\"190\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"602\" y=\"68\" width=\"250\" height=\"28\" rx=\"6\" fill=\"#e6efec\"/>\n  <text x=\"727\" y=\"87\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0b5d52\">产品工作站 &amp; 院内闭环</text>\n  <text x=\"618\" y=\"116\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">观象 6 大固定工作区</text>\n  <text x=\"618\" y=\"134\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">Lab / Coach / Clinic / Sequence / Analysis / System</text>\n  <line x1=\"618\" y1=\"148\" x2=\"836\" y2=\"148\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n  <text x=\"618\" y=\"168\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">声诊助手 · 院内筛查工作站</text>\n  <text x=\"618\" y=\"186\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">Electron + 本机 127.0.0.1:8099 · 数据不出院</text>\n  <rect x=\"616\" y=\"202\" width=\"222\" height=\"40\" rx=\"4\" fill=\"#f5f3ee\" stroke=\"#c9c2b3\"/>\n  <text x=\"727\" y=\"219\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0b5d52\">严格科学诚实边界</text>\n  <text x=\"727\" y=\"234\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#61666e\">区分固定 VTL 空间与患者解剖测量</text>\n\n  <!-- Bottom Research Strip -->\n  <rect x=\"28\" y=\"276\" width=\"824\" height=\"44\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#ddd7cb\"/>\n  <text x=\"48\" y=\"302\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0b5d52\">底层仿真与开源审计</text>\n  <text x=\"200\" y=\"302\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#61666e\">声带病理流固耦合仿真 FEM v2（CUDA/C++ 研究原型） · voice-threshold-transport-audit（三语料 LOCO 排序 vs 阈值迁移开源审计）</text>\n</svg>",
  "assets/diagrams/hbdc.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 880 340\" role=\"img\" aria-label=\"HBDC 舞会助手 TypeScript 单仓架构图\">\n  <defs>\n    <marker id=\"h-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0b5d52\"/>\n    </marker>\n  </defs>\n  <rect width=\"880\" height=\"340\" rx=\"8\" fill=\"#f5f3ee\"/>\n  <text x=\"28\" y=\"34\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#0b5d52\" letter-spacing=\"1.2\">HBDC · TYPESCRIPT MONOREPO &amp; UNIFIED CONTRACT</text>\n  <text x=\"852\" y=\"34\" text-anchor=\"end\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#61666e\">32k LOC · 58 Migrations · 36 Test Files · 168/286 Commits</text>\n  <line x1=\"28\" y1=\"46\" x2=\"852\" y2=\"46\" stroke=\"#ddd7cb\" stroke-width=\"1\"/>\n\n  <!-- Left: Shared Contracts -->\n  <rect x=\"28\" y=\"72\" width=\"194\" height=\"184\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#0b5d52\" stroke-width=\"1.4\"/>\n  <rect x=\"28\" y=\"72\" width=\"194\" height=\"28\" rx=\"6\" fill=\"#0b5d52\"/>\n  <text x=\"125\" y=\"91\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fffdfa\">packages/contracts</text>\n  <text x=\"44\" y=\"122\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">全端共享单一契约</text>\n  <text x=\"44\" y=\"142\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">DTO · 权限枚举 · 状态码</text>\n  <text x=\"44\" y=\"160\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">业务规则绝不落前端</text>\n  <rect x=\"44\" y=\"182\" width=\"162\" height=\"54\" rx=\"4\" fill=\"#e6efec\"/>\n  <text x=\"125\" y=\"203\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0b5d52\">78 篇架构 / ADR 文档</text>\n  <text x=\"125\" y=\"220\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#61666e\">架构约束自动校验脚本</text>\n\n  <line x1=\"222\" y1=\"164\" x2=\"262\" y2=\"164\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#h-arr)\"/>\n\n  <!-- Middle: Modular Backend -->\n  <rect x=\"268\" y=\"72\" width=\"290\" height=\"184\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"268\" y=\"72\" width=\"290\" height=\"28\" rx=\"6\" fill=\"#17191c\"/>\n  <text x=\"413\" y=\"91\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fffdfa\">Node.js / SQLite 核心后端状态机</text>\n  <text x=\"284\" y=\"122\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">事务化舞会运营核心</text>\n  <text x=\"284\" y=\"140\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">名额锁 · 候补自动递补 · 换班 · 现场签到 · 隐私脱敏</text>\n  <line x1=\"284\" y1=\"154\" x2=\"542\" y2=\"154\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n  <text x=\"284\" y=\"174\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">攻略内容协作 CMS</text>\n  <text x=\"284\" y=\"192\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">编辑锁 · 版本并排 Diff · 定时发布 · 全文检索 · CLI v2</text>\n  <rect x=\"284\" y=\"206\" width=\"258\" height=\"34\" rx=\"4\" fill=\"#f5f3ee\" stroke=\"#c9c2b3\"/>\n  <text x=\"413\" y=\"227\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#0b5d52\">58 个可回滚迁移 · 36 测试文件 · Docker 部署校验</text>\n\n  <line x1=\"558\" y1=\"116\" x2=\"598\" y2=\"116\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#h-arr)\"/>\n  <line x1=\"558\" y1=\"164\" x2=\"598\" y2=\"164\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#h-arr)\"/>\n  <line x1=\"558\" y1=\"212\" x2=\"598\" y2=\"212\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#h-arr)\"/>\n\n  <!-- Right: Clients & External Integration -->\n  <rect x=\"604\" y=\"72\" width=\"248\" height=\"54\" rx=\"5\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <text x=\"620\" y=\"96\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">React 协会管理后台</text>\n  <text x=\"620\" y=\"114\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">黑名单作用域修复 · 攻略审核 · 会话校验</text>\n\n  <rect x=\"604\" y=\"137\" width=\"248\" height=\"54\" rx=\"5\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <text x=\"620\" y=\"161\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">原生微信小程序（hbdcdance.cn）</text>\n  <text x=\"620\" y=\"179\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">扫码签到 · 候补推送 · 隐私合规授权入口</text>\n\n  <rect x=\"604\" y=\"202\" width=\"248\" height=\"54\" rx=\"5\" fill=\"#f6e9e4\" stroke=\"#b23a1e\" stroke-opacity=\"0.35\"/>\n  <text x=\"620\" y=\"226\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#b23a1e\">SongList 排曲系统 OpenAPI 联调</text>\n  <text x=\"620\" y=\"244\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">扫码统一身份 · 舞会快照 · 换班 Webhook</text>\n\n  <!-- Bottom Strip -->\n  <rect x=\"28\" y=\"276\" width=\"824\" height=\"44\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#ddd7cb\"/>\n  <text x=\"48\" y=\"302\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0b5d52\">生产可观测</text>\n  <text x=\"136\" y=\"302\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#61666e\">真实协会舞会活动上线运行 · 香港与国内验证环境脚本 · 端到端状态检查（production-verification）</text>\n</svg>",
  "assets/diagrams/ominiflow.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 880 340\" role=\"img\" aria-label=\"幻流 OminiFlow 受控单 Agent 交易架构图\">\n  <defs>\n    <marker id=\"arr-teal\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0b5d52\"/>\n    </marker>\n    <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#b23a1e\"/>\n    </marker>\n  </defs>\n  <rect width=\"880\" height=\"340\" rx=\"8\" fill=\"#f5f3ee\"/>\n  <text x=\"28\" y=\"34\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#0b5d52\" letter-spacing=\"1.2\">OMINIFLOW · SINGLE-SOURCE &amp; GUARDED AGENT ARCHITECTURE</text>\n  <text x=\"852\" y=\"34\" text-anchor=\"end\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#61666e\">FDE + AI-Native · 878 Tests · 27.23s Zero-Downtime</text>\n  <line x1=\"28\" y1=\"46\" x2=\"852\" y2=\"46\" stroke=\"#ddd7cb\" stroke-width=\"1\"/>\n\n  <!-- Column 1: Multimodal Intake -->\n  <rect x=\"28\" y=\"68\" width=\"176\" height=\"190\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"28\" y=\"68\" width=\"176\" height=\"28\" rx=\"6\" fill=\"#e6efec\"/>\n  <text x=\"116\" y=\"87\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0b5d52\">1. 多端与视觉输入</text>\n  <text x=\"44\" y=\"116\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">Capacitor 8 双端 + PWA</text>\n  <text x=\"44\" y=\"134\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">IndexedDB 离线 · 证据先入库</text>\n  <line x1=\"44\" y1=\"148\" x2=\"188\" y2=\"148\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n  <text x=\"44\" y=\"168\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">DeepSeek Vision 直连</text>\n  <text x=\"44\" y=\"186\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">EXIF 纠偏 + 1600px 缩图</text>\n  <rect x=\"42\" y=\"202\" width=\"148\" height=\"40\" rx=\"4\" fill=\"#f6e9e4\" stroke=\"#b23a1e\" stroke-opacity=\"0.35\"/>\n  <text x=\"116\" y=\"219\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#b23a1e\">untrusted=\"true\" 隔离</text>\n  <text x=\"116\" y=\"234\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#61666e\">别名库 + 0.92 阈值消歧</text>\n\n  <line x1=\"204\" y1=\"163\" x2=\"236\" y2=\"163\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#arr-teal)\"/>\n\n  <!-- Column 2: Single Flow Agent -->\n  <rect x=\"242\" y=\"68\" width=\"170\" height=\"190\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"242\" y=\"68\" width=\"170\" height=\"28\" rx=\"6\" fill=\"#e6efec\"/>\n  <text x=\"327\" y=\"87\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0b5d52\">2. 单一 Flow Agent</text>\n  <text x=\"258\" y=\"116\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">RBAC 动态能力投影</text>\n  <text x=\"258\" y=\"134\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">83 项登记能力 · 56 @tool</text>\n  <line x1=\"258\" y1=\"148\" x2=\"396\" y2=\"148\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n  <text x=\"258\" y=\"168\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">只读语义路由与解释</text>\n  <text x=\"258\" y=\"186\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">禁止任意 SQL / 通用 CRUD</text>\n  <rect x=\"256\" y=\"202\" width=\"142\" height=\"40\" rx=\"4\" fill=\"#f5f3ee\" stroke=\"#c9c2b3\"/>\n  <text x=\"327\" y=\"219\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#17191c\">隔离 LLM 与账务写入</text>\n  <text x=\"327\" y=\"234\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#61666e\">25 核心诊断工具收口</text>\n\n  <line x1=\"412\" y1=\"163\" x2=\"444\" y2=\"163\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#arr-teal)\"/>\n\n  <!-- Column 3: Guarded Gateway & Deterministic Kernel -->\n  <rect x=\"450\" y=\"68\" width=\"194\" height=\"190\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#0b5d52\" stroke-width=\"1.4\"/>\n  <rect x=\"450\" y=\"68\" width=\"194\" height=\"28\" rx=\"6\" fill=\"#0b5d52\"/>\n  <text x=\"547\" y=\"87\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fffdfa\">3. 受控网关与确定性内核</text>\n  <text x=\"464\" y=\"116\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">四阶段写操作状态机</text>\n  <text x=\"464\" y=\"134\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">鉴权 → validate → 指纹 → 回执</text>\n  <text x=\"464\" y=\"150\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#0b5d52\">SHA-256 + 乐观锁 + savepoint</text>\n  <line x1=\"464\" y1=\"164\" x2=\"630\" y2=\"164\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n  <text x=\"464\" y=\"184\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">Python Decimal 算账内核</text>\n  <text x=\"464\" y=\"202\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">缺失成本显式阻断 · 禁补零</text>\n  <rect x=\"464\" y=\"214\" width=\"166\" height=\"28\" rx=\"4\" fill=\"#e6efec\"/>\n  <text x=\"547\" y=\"232\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0b5d52\">多单位与三层利润零误差</text>\n\n  <line x1=\"644\" y1=\"163\" x2=\"676\" y2=\"163\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#arr-teal)\"/>\n\n  <!-- Column 4: ERPNext Single Source of Truth -->\n  <rect x=\"682\" y=\"68\" width=\"170\" height=\"190\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"682\" y=\"68\" width=\"170\" height=\"28\" rx=\"6\" fill=\"#17191c\"/>\n  <text x=\"767\" y=\"87\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fffdfa\">4. ERPNext v16 事实源</text>\n  <text x=\"698\" y=\"116\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">原生草稿 / 审批 / 总账</text>\n  <text x=\"698\" y=\"134\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">MariaDB + Redis 幂等重放</text>\n  <line x1=\"698\" y1=\"148\" x2=\"836\" y2=\"148\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n  <text x=\"698\" y=\"168\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#17191c\">Batchwell + Workflow</text>\n  <text x=\"698\" y=\"186\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">FEFO 批次追溯 + 10 模块对齐</text>\n  <rect x=\"696\" y=\"202\" width=\"142\" height=\"40\" rx=\"4\" fill=\"#f5f3ee\" stroke=\"#c9c2b3\"/>\n  <text x=\"767\" y=\"219\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#17191c\">单一事实源架构收敛</text>\n  <text x=\"767\" y=\"234\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#61666e\">百万级锁单零差错入账</text>\n\n  <!-- Bottom Infra Strip -->\n  <rect x=\"28\" y=\"276\" width=\"824\" height=\"44\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#ddd7cb\"/>\n  <text x=\"48\" y=\"302\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#b23a1e\">不可变交付底座</text>\n  <text x=\"166\" y=\"302\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#61666e\">BuildKit 单层挂载（上下文 352MB → 3.17MB） · 暖缓存构建 13.8s · @sha256 RollingUpdate 27.23s · cgroup v2 memory.min=12G</text>\n</svg>",
  "assets/diagrams/quantstudio.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 880 340\" role=\"img\" aria-label=\"天枢量化 QuantStudio v3.0 三层解耦架构图\">\n  <defs>\n    <marker id=\"q-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0b5d52\"/>\n    </marker>\n  </defs>\n  <rect width=\"880\" height=\"340\" rx=\"8\" fill=\"#f5f3ee\"/>\n  <text x=\"28\" y=\"34\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#0b5d52\" letter-spacing=\"1.2\">QUANTSTUDIO v3.0 · LOCAL-FIRST THREE-TIER ARCHITECTURE</text>\n  <text x=\"852\" y=\"34\" text-anchor=\"end\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#61666e\">6,400 Zero-Lookahead Factors · 49+ MCP Tools · Ed25519 Verify</text>\n  <line x1=\"28\" y1=\"46\" x2=\"852\" y2=\"46\" stroke=\"#ddd7cb\" stroke-width=\"1\"/>\n\n  <!-- Left Zone: Local Workspace (100% Sovereignty) -->\n  <rect x=\"28\" y=\"64\" width=\"356\" height=\"256\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#0b5d52\" stroke-width=\"1.5\"/>\n  <rect x=\"28\" y=\"64\" width=\"356\" height=\"30\" rx=\"6\" fill=\"#0b5d52\"/>\n  <text x=\"206\" y=\"84\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fffdfa\">本机研究主权区（源码 / 因子 / 券商凭据不出本机）</text>\n\n  <rect x=\"44\" y=\"108\" width=\"154\" height=\"72\" rx=\"5\" fill=\"#f5f3ee\" stroke=\"#ddd7cb\"/>\n  <text x=\"56\" y=\"128\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">Electron 44 桌面</text>\n  <text x=\"56\" y=\"146\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">React 19 · 15 面板</text>\n  <text x=\"56\" y=\"162\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#0b5d52\">Ctrl+K · AI Copilot</text>\n\n  <rect x=\"214\" y=\"108\" width=\"154\" height=\"72\" rx=\"5\" fill=\"#f5f3ee\" stroke=\"#ddd7cb\"/>\n  <text x=\"226\" y=\"128\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">Python + Rust 引擎</text>\n  <text x=\"226\" y=\"146\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">DuckDB + Polars + HiGHS</text>\n  <text x=\"226\" y=\"162\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#0b5d52\">Qlib + Nautilus 双回放</text>\n\n  <rect x=\"44\" y=\"194\" width=\"324\" height=\"54\" rx=\"5\" fill=\"#e6efec\"/>\n  <text x=\"56\" y=\"215\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0b5d52\">Alpha Research · 6,400 零前视因子 &amp; Barra CNE6</text>\n  <text x=\"56\" y=\"233\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#17191c\">3 截断 max_diff==0.0 · DSR 0.9802 / PBO 0.0000 · N_SR 1.4050</text>\n\n  <rect x=\"44\" y=\"260\" width=\"324\" height=\"46\" rx=\"5\" fill=\"#f6e9e4\" stroke=\"#b23a1e\" stroke-opacity=\"0.35\"/>\n  <text x=\"56\" y=\"280\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#b23a1e\">风控 &amp; iQuant 直连：8 门预检 · BLAKE3 审计链</text>\n  <text x=\"56\" y=\"296\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#61666e\">up_queue_xtquant 共享内存逆向 · 查询热路径 0.07 ms (p50)</text>\n\n  <!-- Center Zone: Distribution & Agent Bridge -->\n  <line x1=\"384\" y1=\"150\" x2=\"424\" y2=\"150\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#q-arr)\"/>\n  <line x1=\"424\" y1=\"230\" x2=\"384\" y2=\"230\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#q-arr)\"/>\n\n  <rect x=\"430\" y=\"64\" width=\"186\" height=\"256\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"430\" y=\"64\" width=\"186\" height=\"30\" rx=\"6\" fill=\"#e6efec\"/>\n  <text x=\"523\" y=\"84\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0b5d52\">P2P 分发与 MCP 桥</text>\n\n  <text x=\"444\" y=\"118\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">Rust Iroh QUIC + AEAD</text>\n  <text x=\"444\" y=\"136\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">加密分片 + 短效 DEK</text>\n  <text x=\"444\" y=\"152\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">ts_available ≤ ts_event</text>\n  <line x1=\"444\" y1=\"168\" x2=\"602\" y2=\"168\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n\n  <text x=\"444\" y=\"188\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">49+ Stdio/HTTP MCP</text>\n  <text x=\"444\" y=\"206\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">盘后 DAG · 赛马 · 远端 GPU</text>\n  <line x1=\"444\" y1=\"222\" x2=\"602\" y2=\"222\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n\n  <text x=\"444\" y=\"244\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">.qspkg 安全封包</text>\n  <text x=\"444\" y=\"262\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">AST 安全扫描 + 路径剥离</text>\n  <text x=\"444\" y=\"278\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#0b5d52\">Ed25519 签名回执 (22+)</text>\n\n  <!-- Right Zone: Cloud Portal & Verification -->\n  <line x1=\"616\" y1=\"192\" x2=\"646\" y2=\"192\" stroke=\"#0b5d52\" stroke-width=\"1.6\" marker-end=\"url(#q-arr)\"/>\n\n  <rect x=\"652\" y=\"64\" width=\"200\" height=\"256\" rx=\"6\" fill=\"#fffdfa\" stroke=\"#c9c2b3\"/>\n  <rect x=\"652\" y=\"64\" width=\"200\" height=\"30\" rx=\"6\" fill=\"#17191c\"/>\n  <text x=\"752\" y=\"84\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fffdfa\">云端协作与零上传验真</text>\n\n  <text x=\"668\" y=\"120\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">quant.singseq.com</text>\n  <text x=\"668\" y=\"138\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">标准化数据湖与脱敏特征流</text>\n  <line x1=\"668\" y1=\"154\" x2=\"836\" y2=\"154\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n\n  <text x=\"668\" y=\"176\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#17191c\">独立四门过拟合复核</text>\n  <text x=\"668\" y=\"194\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#61666e\">30 日前瞻信号市场与天梯</text>\n  <line x1=\"668\" y1=\"210\" x2=\"836\" y2=\"210\" stroke=\"#ddd7cb\" stroke-dasharray=\"3 3\"/>\n\n  <rect x=\"666\" y=\"226\" width=\"172\" height=\"76\" rx=\"5\" fill=\"#e6efec\"/>\n  <text x=\"752\" y=\"248\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0b5d52\">/verify 本地零上传验签</text>\n  <text x=\"752\" y=\"266\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#17191c\">浏览器端直接校验 Ed25519</text>\n  <text x=\"752\" y=\"282\" text-anchor=\"middle\" font-family=\"PingFang SC, Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#61666e\">含开源研究套件 v0.4.0</text>\n</svg>"
};
