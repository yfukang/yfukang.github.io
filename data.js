window.PORTFOLIO_DATA = {
  "schema_version": 2,
  "updated_at": "2026-12-17",
  "owner": {
    "name": "杨福康",
    "school": "华中科技大学",
    "degree": "人工智能与自动化 硕士（2023.09–2027.06）",
    "target": "2027 届春招 · 大模型 / Agent 系统 · 全栈与创业合作",
    "email": "M202373774@hust.edu.cn"
  },
  "heroStats": [
    {
      "label": "一作论文（含在投）",
      "value": "5",
      "unit": "篇"
    },
    {
      "label": "核心与生态项目",
      "value": "15",
      "unit": "项"
    },
    {
      "label": "视唱累计打分",
      "value": "115",
      "unit": "万次"
    },
    {
      "label": "OminiFlow 自研",
      "value": "13.5",
      "unit": "万行"
    }
  ],
  "projects": [
    {
      "id": "ominiflow",
      "name": "幻流 · OminiFlow",
      "category": "engineering",
      "pillar": "core-venture",
      "team_scope": "co-founder",
      "featured": true,
      "role": "联合创始人 & 技术负责人",
      "period": "2026 至今",
      "one_liner": "面向生鲜与团餐供应链的生产级 AI Agent 交易系统：ERPNext 单事实源 + 单 Agent + 受控能力网关。",
      "highlights": [
        "团队累计交付 13.5 万行自研代码，83 项受控能力、366 个服务端接口、878 项测试全通（含 841 条 Bridge 单测）",
        "SHA-256 预览指纹 + 乐观锁 + savepoint + 持久回执，并发零重单；Decimal 内核与多单位唯一事实源严防算账误差",
        "视觉直连替代 OCR 并做 untrusted 隔离；13.8 秒构建、27.23 秒零中断发布"
      ],
      "metrics": [
        {
          "label": "自研代码",
          "value": "13.5 万行"
        },
        {
          "label": "Git 提交",
          "value": "3,468"
        },
        {
          "label": "自动化测试",
          "value": "878 项"
        },
        {
          "label": "零中断发布",
          "value": "27.23s"
        }
      ],
      "diagram": "assets/diagrams/ominiflow.svg",
      "stack": [
        "ERPNext/Frappe",
        "Python",
        "MariaDB",
        "Redis",
        "k3d/K8s",
        "Capacitor 8",
        "BuildKit",
        "DeepSeek Vision"
      ],
      "tags": [
        "核心创业",
        "Agent",
        "ERP",
        "供应链",
        "云原生",
        "生产运维"
      ],
      "links": [
        {
          "label": "线上入口",
          "url": "https://www.axiomoa.com"
        }
      ],
      "detail": {
        "summary": "不卖能聊天的套壳 ERP，而是把「ERPNext v16 唯一交易事实源 + 零编码多模态单 Agent 交互 + 确定性交易网关」落到实体供应链一线，支撑万级 SKU 与单月百万级锁单稳定入账。",
        "role_note": "联合创始人 & 技术负责人（团队合作项目，与魏浩阳并行推进架构、网关、移动端与 K8s 运维）。",
        "architecture": [
          "连续三次做减法：退役 React/FastAPI 第二控制面、Dify、n8n 与 Weaviate，收敛为单一事实源 + 同站点唯一 Flow Agent + ominiflow_bridge 受控网关，自研控制台从 22 个精简至 7 个。",
          "写操作四阶段状态机：权限校验 → 内存 validate → SHA-256 预览指纹绑定 Redis → savepoint + 唯一键回执 + 乐观锁，重试直接返回 replayed 与原单链接。",
          "单一移动 Web 源码驱动 Capacitor 8 客户 App 与外勤离线 PWA（IndexedDB 排队 + 证据先于交易落库），Lighthouse 可访问性/最佳实践/SEO 均达 100。"
        ],
        "challenges": [
          "防止单据内 Prompt 注入与算账幻觉：强制将识别文本包入 <recognized_business_document untrusted=\"true\"> 隔离，金额与三层利润计算完全交由 Python Decimal 内核，缺成本禁补零。",
          "解决 OverlayFS 层溢出与热更新掉线：采用 BuildKit RUN --mount=type=bind 单层叠加与 @sha256 不可变镜像，构建上下文 352MB 压至 3.17MB，并用 cgroup v2 memory.min=12G 保护工作集。"
        ],
        "outcomes": [
          "主仓库演进至 Wave 98（3,468 次提交），完成十模块收口、657 个多单位商品唯一事实源对齐与 878 项自动化测试全通。",
          "暖缓存构建 + 推送 + 预热 13.8 秒，Web RollingUpdate 零中断发布实测 27.23 秒，线上 Error Log 归零。"
        ]
      }
    },
    {
      "id": "singseq-quant",
      "name": "天枢量化 · QuantStudio v3.0",
      "category": "engineering",
      "pillar": "core-venture",
      "team_scope": "team",
      "featured": true,
      "role": "联合创始人 / 团队核心（奇点序列）",
      "period": "2026 至今",
      "one_liner": "Local-First 三层解耦机构级量化投研与多通道实盘底座：策略源码与凭据不出本机，原生集成 49+ Agent MCP 工具。",
      "highlights": [
        "Electron 44 + React 19 15 面板工作台；Python 3.12 + DuckDB + Polars + HiGHS + Qlib + Nautilus 双引擎",
        "Rust Iroh QUIC + AEAD 分级 P2P 分发；6,400 零前视因子库 + Barra CNE6 + Clean-Room 四门审计",
        "iQuant 共享内存环形队列协议逆向（0.07ms p50）与开源科研套件 v0.4.0"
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
          "label": "Agent 工具",
          "value": "49+ MCP"
        },
        {
          "label": "协议逆向延迟",
          "value": "0.07 ms"
        }
      ],
      "stack": [
        "Python 3.12",
        "Electron 44",
        "React 19",
        "Rust/Nautilus",
        "Iroh QUIC",
        "DuckDB/Polars",
        "LightGBM",
        "Qlib",
        "Ed25519"
      ],
      "diagram": "assets/diagrams/quantstudio.svg",
      "tags": [
        "核心创业",
        "量化",
        "回测",
        "MCP",
        "风控",
        "P2P",
        "全栈"
      ],
      "links": [
        {
          "label": "线上门户",
          "url": "https://quant.singseq.com"
        },
        {
          "label": "Ed25519 验签",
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
        "summary": "从开源研究套件发展到机构级 Local-First 三层解耦量化投研与实盘平台（QuantStudio v3.0.0 + Alpha Research），确保因子表达式、模型权重与券商实盘凭据 100% 留在本机，同时提供标准数据湖、P2P 分发与密码学零上传验签。",
        "role_note": "团队协同成果（奇点序列 · 天枢量化团队）：魏浩阳主导核心量化引擎、因子研究与实盘实验，杨福康参与平台研发、产品化推进与多机部署运维。",
        "architecture": [
          "三层物理隔离：Layer 1 公开引擎（零公式泄露单测守护）→ Layer 2 插件系统 v2（券商/数据源/衍生品/GPU 算力五类 Hook）→ Layer 3 私有研究与 .qspkg 安全封包（AST 扫描 + Ed25519 验签）。",
          "数据与研究链路：Rust iroh-sync QUIC P2P + AEAD 加密分片、ts_available <= ts_event 反向 ASOF 对齐、Barra CNE6 正交归因（identity_gap = 0.0）与 Qlib + Nautilus 双引擎事件回放。",
          "实盘与智能体：qs arb SQLite WAL 幂等引擎 + 8 门放行预检 + BLAKE3 防篡改风控审计链；Stdio/HTTP MCP（49+ Tools）与飞书双向交互机器人打通盘后全链路。"
        ],
        "challenges": [
          "杜绝回测美化与前视偏差：强制执行 3 历史截断零前视校验（max_diff = 0.0）与 Clean-Room 打包版 DSR / CSCV PBO / OOS / 相关性四门审计，CSI 1000 V3 旗舰策略实测 N_SR = 1.4050、DSR = 0.9802、PBO = 0.0000。",
          "打通国内券商终端下单瓶颈：逆向国信 iQuant 共享内存环形队列 up_queue_xtquant（131,072 槽位），实现外部进程无桥接直连调用，查询热路径低至 0.07 ms（p50）。"
        ],
        "outcomes": [
          "已沉淀 QuantStudio v3.0.0、私有投研仓 Alpha Research（22 份 Ed25519 回执）、开源研究套件 v0.4.0（含 jq2quant AST 编译器）与 iQuant 协议逆向四大成果。",
          "云端门户 quant.singseq.com 与本地零上传验签页 /verify 稳定运行。"
        ]
      }
    },
    {
      "id": "guanxiang-vocal",
      "name": "观象 · 发声科学与医疗声学 AI",
      "category": "research",
      "pillar": "core-venture",
      "team_scope": "team",
      "featured": true,
      "role": "核心团队成员（奇点序列 · 观象团队）",
      "period": "2026 至今",
      "one_liner": "实时因果发声动作反推（PINNs/GRU）、上气道参考合成（Sequence SaaS）与医院内网纯本地嗓音筛查工作站。",
      "highlights": [
        "StreamingInverse：40 ms 因果声学窗口 / 10 ms 步进，实时反推 28 维 VTL 发声动作参数（19 声道 + 9 声源）",
        "Sequence SaaS：中英文/乐谱 → 确定性 G2P 与 VTL GesturalScore → 50 Hz / 16D 上气道参考轨迹",
        "声诊助手医院端（Electron + 本地推理）与声学阈值迁移 LOCO 开源审计"
      ],
      "metrics": [
        {
          "label": "因果窗口",
          "value": "40 ms"
        },
        {
          "label": "动作维度",
          "value": "28 维"
        },
        {
          "label": "参考序列",
          "value": "50Hz / 16D"
        },
        {
          "label": "核心子系统",
          "value": "6 套"
        }
      ],
      "stack": [
        "PyTorch",
        "PINNs",
        "GRU",
        "VocalTractLab (C++)",
        "CUDA",
        "Electron",
        "TypeScript",
        "Semi Design"
      ],
      "diagram": "assets/diagrams/guanxiang.svg",
      "tags": [
        "核心创业",
        "发声科学",
        "医疗 AI",
        "物理建模",
        "时序模型",
        "开源审计"
      ],
      "links": [
        {
          "label": "阈值迁移开源审计",
          "url": "https://github.com/weihaoyang/voice-threshold-transport-audit"
        }
      ],
      "detail": {
        "summary": "围绕发声物理与临床嗓音康复打造的垂直智能平台矩阵，把不可见的上气道发声运动变成实时可反推、可合成为参考轨迹、可在医院内网闭环筛查的可验证工程系统。",
        "role_note": "团队协同成果（奇点序列 · 观象团队）：由魏浩阳等联合推进底层物理建模与反推研究，杨福康参与工程谱系梳理、产品化协同与线上部署运维。",
        "architecture": [
          "观象产品工作站：固定 Lab / Coach / Clinic / Sequence / Analysis / System 六大工作区，统一反推入口仅接受 PINNs 与 Physical 且严格 fail-closed。",
          "实时逆推理与物理参考合成：StreamingInverse（40ms 窗口 / 10ms 步进，observation-v2 抗噪隔离隐状态）+ Sequence SaaS（G2P/MusicXML 对齐 → VTL 5ms 原生状态 → 50Hz/16D 参考轨迹）。",
          "院内筛查与声带仿真：声诊助手桌面端（Electron + 本机 127.0.0.1:8099 分析服务，数据不出医院）+ 声带流固耦合（FEM v2 研究原型）+ 跨语料 LOCO 阈值迁移开源审计。"
        ],
        "challenges": [
          "低延迟因果流式稳定性：拒绝噪声帧污染有状态 GRU 隐状态，并在 40ms 因果窗口下输出动作点估计与误差区间。",
          "严格学术与工程边界诚实：明确区分固定 VTL speaker 参数空间与患者个体解剖测量，明确 Sequence 仅输出 reference 而不输出硬件控制命令。"
        ],
        "outcomes": [
          "形成产品工作站、Sequence SaaS、医院筛查桌面端（含公开发布仓）、实时 PINNs 逆推理、FEM v2 研究运行时与阈值迁移开源审计 6 套协同体系。"
        ]
      }
    },
    {
      "id": "cvpr2027",
      "name": "CVPR 2027 · 三篇一作在投",
      "category": "research",
      "pillar": "research",
      "team_scope": "personal",
      "featured": true,
      "role": "第一作者",
      "period": "2026",
      "one_liner": "GUI 多查询视觉绑定、VACE 视频编辑支撑预测、多模态前缀复用安全——三篇独立一作工作。",
      "highlights": [
        "GUI：四条件干预协议，120 页密封测试，合法共指配对准确率 21.67% → 71.67%",
        "VACE：预测式编辑支撑，旁观者跟踪误差 199.4px → 1.04px，支撑外 Pres@10 0.003 → 0.984",
        "BranchSafe：80/80 精确 token 对齐，fanout=8 时 3B 省 65.2%、7B 省 70.8%"
      ],
      "metrics": [
        {
          "label": "在投论文",
          "value": "3 篇"
        },
        {
          "label": "配对准确率",
          "value": "71.67%"
        },
        {
          "label": "旁观者误差",
          "value": "1.04px"
        },
        {
          "label": "分支隔离",
          "value": "80/80"
        }
      ],
      "stack": [
        "PyTorch",
        "多模态 LLM",
        "Qwen2.5-VL",
        "视频编辑",
        "KV Cache",
        "评测协议"
      ],
      "tags": [
        "个人科研",
        "多模态",
        "视觉语言模型",
        "推理加速",
        "评测设计",
        "论文"
      ],
      "links": [],
      "detail": {
        "summary": "聚焦多模态大模型在 GUI 细粒度定位、可控视频编辑与推理侧 KV 前缀安全复用三个关键瓶颈的三篇第一作者研究工作（当前状态均为在投 / 投稿准备）。",
        "role_note": "个人第一作者工作，全部论文稿、补充材料、LaTeX 源码与实验图表已完整归档。",
        "architecture": [
          "GUI 多查询视觉绑定（Query-Local Training）：设计四条件干预评测协议，在 120 页密封测试集上验证多查询共指消歧与删除查询拒答能力。",
          "VACE 因果视频编辑（Support Is Not Event Creation）：显式建模编辑支撑范围与真实事件生成的区别，避免编辑扩散误伤旁观者区域。",
          "BranchSafe-VSC 多模态前缀复用：构建不可变多模态 capsule 机制，保证多分支并行推理时的状态合法性与严格分支隔离。"
        ],
        "challenges": [
          "干预下的伪相关性排查：GUI 删除目标查询后传统模型仍盲目输出框，经 Query-Local 训练将拒答率从 0% 提升至 43.33%，配对准确率从 21.67% 升至 71.67%。",
          "前缀复用的隐状态串扰：实现 80/80 精确 token 对齐，并在 fanout=8 场景下于 3B / 7B 模型分别节省 65.2% 与 70.8% 端到端开销。"
        ],
        "outcomes": [
          "3 篇一作稿件及补充材料已完成归档，形成可复现评测协议与基线对比数据。"
        ]
      }
    },
    {
      "id": "hbdc-dance-assistant",
      "name": "HBDC 舞会助手",
      "category": "engineering",
      "pillar": "personal-flagship",
      "team_scope": "personal",
      "featured": true,
      "role": "主导开发",
      "period": "2026-07 至今",
      "one_liner": "面向国际标准舞协会的舞会运营系统：TypeScript 单仓，API、React 管理端、原生微信小程序共用一套契约。",
      "highlights": [
        "后端统一执行名额、候补递补、换班、签到、权限与隐私规则，业务规则不落在前端",
        "攻略内容系统：协作编辑锁、版本并排对比、定时发布、全文搜索、媒体库与 CLI v2",
        "58 个数据库迁移、36 个测试文件、78 篇架构/ADR/交付文档，支持生产部署与回退"
      ],
      "metrics": [
        {
          "label": "TypeScript",
          "value": "32k 行"
        },
        {
          "label": "测试文件",
          "value": "36 个"
        },
        {
          "label": "迁移",
          "value": "58 个"
        },
        {
          "label": "我的提交",
          "value": "168 / 286"
        }
      ],
      "stack": [
        "TypeScript",
        "Node.js",
        "React",
        "微信小程序",
        "SQLite",
        "Docker"
      ],
      "diagram": "assets/diagrams/hbdc.svg",
      "tags": [
        "个人主导",
        "全栈",
        "后端",
        "小程序",
        "系统设计",
        "生产部署"
      ],
      "links": [
        {
          "label": "线上系统",
          "url": "https://hbdcdance.cn"
        }
      ],
      "detail": {
        "summary": "从零主导架构并上线生产的协会级多端运营系统，以单一 TypeScript Monorepo 共享领域契约，承载舞会报名、候补递补、换班签到、内容协作与外部排曲系统联动。",
        "role_note": "个人主导开发，286 次提交中本人提交 168 次，已部署至线上域名 hbdcdance.cn 稳定服务真实用户。",
        "architecture": [
          "packages/contracts 统一前后端与微信小程序 DTO 契约，名额校验、候补自动递补、换班与权限控制全部收口在后端状态机。",
          "内置协作攻略 CMS：编辑锁、历史版本并排 Diff 与一键回滚、定时发布、全文检索、媒体库及运维 CLI v2。",
          "开放 OpenAPI 契约与 Webhook 联调 SongList 排曲系统，打通扫码登录、舞会快照与报名签到状态。"
        ],
        "challenges": [
          "高频并发抢位与候补一致性：通过 SQLite 事务边界与 58 个可回滚迁移保障名额不超发、候补递补可审计。",
          "多端迭代不漂移：沉淀 36 个测试文件、78 篇架构/ADR 文档及生产状态校验脚本，支撑灰度和秒级回退。"
        ],
        "outcomes": [
          "累计交付 32,022 行 TypeScript，线上稳定服务真实协会舞会活动与小程序日常运营。"
        ]
      }
    },
    {
      "id": "grad-exam-ra",
      "name": "研究生自命题试卷审核系统 RA",
      "category": "engineering",
      "pillar": "personal-flagship",
      "team_scope": "personal",
      "featured": true,
      "role": "主导开发",
      "period": "2026-10 至今",
      "one_liner": "给命题教师用的本地试卷审核助手：规则引擎 + 内网多模态模型，输出可追溯报告。",
      "highlights": [
        "单一 EXE + 网页工作台，正式审核与独立试做分离，报告保留原文证据与模型调用诊断",
        "支持 DOCX/PDF 批量审核、PDF 逐题试做、跨页续题绑定、选择题答案表核验",
        "339 项本地自动化测试，冻结 EXE 冒烟与 ZIP 完整性校验通过"
      ],
      "metrics": [
        {
          "label": "自动化测试",
          "value": "339 项"
        },
        {
          "label": "当前版本",
          "value": "1.1.6"
        },
        {
          "label": "报告格式",
          "value": "4 种"
        }
      ],
      "stack": [
        "Python",
        "PyInstaller",
        "内网多模态模型",
        "规则引擎",
        "Poppler"
      ],
      "diagram": "assets/diagrams/grad-exam-ra.svg",
      "tags": [
        "个人主导",
        "AI 应用",
        "Agent",
        "本地部署",
        "教育",
        "测试工程"
      ],
      "links": [],
      "detail": {
        "summary": "满足涉密/半涉密内网环境的本地桌面端试卷审核与独立试做系统，将确定性格式规则与内网多模态大模型推理融合，杜绝答案泄露并保证每条风险提示可追溯至原文页码与题号。",
        "role_note": "个人主导开发，维护完整测试与冻结 EXE 打包验收流程，当前迭代至 v1.1.6。",
        "architecture": [
          "双通道隔离设计：正式格式/答案一致性审核通道与独立试做通道完全解耦，避免参考答案污染模型试做判断。",
          "版面结构解析：支持 DOCX/PDF 批量导入、Poppler 渲染切片、跨页续题自动绑定与选择题答题卡/答案表双向核验。",
          "单一 PyInstaller EXE + 本地浏览器工作台，零公网依赖即可输出 HTML / XLSX / Markdown / JSON 四种审计报告。"
        ],
        "challenges": [
          "跨页公式、图表与续题断裂：通过版面几何规则与题干锚点绑定解决跨页题上下文丢失问题。",
          "内网模型调用稳定性：记录每道题目的调用耗费、重试状态与原文截图证据，实现一键复核与冻结包冒烟验证。"
        ],
        "outcomes": [
          "累计通过 339 项本地自动化测试，通过冻结 EXE 冒烟与分发 ZIP 完整性校验。"
        ]
      }
    },
    {
      "id": "medical-papers",
      "name": "BDIMed 2026 / BIBM 2026",
      "category": "research",
      "pillar": "research",
      "team_scope": "personal",
      "featured": false,
      "role": "第一作者",
      "period": "2026",
      "one_liner": "皮肤病局部证据识别与可审计 PDAI 评分：前者做识别，后者做从证据到分数的可信链路。",
      "highlights": [
        "BDIMed：融合皮肤病基础模型、SAM 区域约束和 Patch 级分类头，647 张标注图像分类准确率 93.12%",
        "BIBM：Evidence-to-Score Agent + PDAI Score Contract + RuleGuard，算术违规 21/31 → 0/31",
        "BIBM：对三医生共识评分 MAE 0.68，Pearson 0.989；93 例队列 ICC(A,1) = 0.921"
      ],
      "metrics": [
        {
          "label": "证据准确率",
          "value": "93.12%"
        },
        {
          "label": "评分 MAE",
          "value": "0.68"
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
        "Agent",
        "RuleGuard"
      ],
      "tags": [
        "个人科研",
        "医疗 AI",
        "多模态",
        "可审计",
        "论文"
      ],
      "links": [],
      "detail": {
        "summary": "针对天疱疮（Pemphigus）PDAI 临床评分的系列可信医学 AI 研究：先解决皮肤病局部病灶证据的精准定位与分类，再通过确定性契约 Agent 消除大模型临床打分的算术与规则幻觉。",
        "role_note": "第一作者研究工作；论文稿、LaTeX/Word 源稿及出版级图表已归档，正式录用/发表状态以会议官方通知为准。",
        "architecture": [
          "BDIMed 2026：结合皮肤病学基础模型、SAM 解剖区域约束与局部 Patch 分类头，输出空间可解释的七类病灶证据。",
          "BIBM 2026：构建 Evidence-to-Score Agent，引入 PDAI Score Contract 与确定性 RuleGuard 校验层约束分项与总分逻辑。"
        ],
        "challenges": [
          "消除临床评分幻觉：纯 VLM 存在严重分项加总违规（21/31），通过 RuleGuard 降至 0/31，与三位皮肤科医生共识评分达到 MAE 0.68、Pearson 0.989。"
        ],
        "outcomes": [
          "两篇一作论文稿、源工程与图表完整归档，并支撑「基于深度学习的自身免疫性疱病诊疗系统」专利申报。"
        ]
      }
    },
    {
      "id": "iterup",
      "name": "AAAI 2027 · IterUp",
      "category": "research",
      "pillar": "research",
      "team_scope": "personal",
      "featured": false,
      "role": "第一作者",
      "period": "2026",
      "one_liner": "把任意分辨率特征上采样拆成可控的尺度路径，复用同一个上采样算子。",
      "highlights": [
        "目标条件化的渐进式执行框架，不增加分阶段参数，可精确到达非 2 的幂分辨率",
        "在 NAF 上实例化，比较直接预测、朴素迭代、均衡路径与多尺度监督",
        "复现实验覆盖深度、法线、分割等 6 个下游任务，backbone 固定为 DINOv3"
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
        "个人科研",
        "计算机视觉",
        "特征上采样",
        "可复现实验"
      ],
      "links": [],
      "detail": {
        "summary": "研究视觉基础模型（DINOv3）特征在任意目标分辨率下的高保真上采样问题，提出不增加额外分阶段参数的渐进式执行框架 IterUp。",
        "role_note": "第一作者工作，完整基准评测与 Hydra 复现实验工程已归档，正文处于整理阶段。",
        "architecture": [
          "将任意倍率上采样分解为尺度路径序列并复用共享上采样算子，天然支持非 2 的幂分辨率输出。",
          "配套前向/反向显存、吞吐与 FLOPs 自动化基准脚本。"
        ],
        "challenges": [
          "在保持参数量恒定的前提下对比直接预测、朴素迭代与均衡尺度路径的误差累积控制。"
        ],
        "outcomes": [
          "完成深度估计、表面法线、语义分割等 6 类下游任务的完整可复现实验代码。"
        ]
      }
    },
    {
      "id": "shengtian-banzi",
      "name": "胜天半子（STBZ）",
      "category": "engineering",
      "pillar": "ecosystem",
      "team_scope": "team",
      "featured": false,
      "role": "团队产品（奇点序列创业团队）",
      "period": "2026",
      "one_liner": "现实决策推演产品：盘清事实、资源、约束与时间窗口，把策略拆成可验证行动并在执行后复盘。",
      "highlights": [
        "严格定义产品边界：战局、事实、资源、策略、行动、风险断路器与复盘闭环",
        "预构建「上帝之眼」态势视图，自动探测多档地图瓦片源并做无头浏览器端到端回归",
        "与排盘仓库物理隔离，直连 SingSeq Platform 统一账户、订阅与 AI 结算"
      ],
      "metrics": [
        {
          "label": "产品定位",
          "value": "决策推演"
        },
        {
          "label": "端到端守护",
          "value": "E2E 回归"
        }
      ],
      "stack": [
        "TypeScript",
        "Next.js",
        "SingSeq SDK",
        "Headless E2E"
      ],
      "tags": [
        "生态产品",
        "决策推演",
        "Next.js",
        "全栈"
      ],
      "links": [],
      "detail": {
        "summary": "奇点序列面向复杂商业与战略推演的独立 SaaS 产品，聚焦事实盘点、约束建模、风险断路器与行动复盘，拒绝将 AI 输出或术数包装成现实保证。",
        "role_note": "奇点序列创业团队产品，杨福康参与产品边界梳理、统一账户体系接入与部署运维。",
        "architecture": [
          "Next.js 全栈工程与严格产品宪法（PRODUCT_BOUNDARY.md），与知几排盘保持独立仓库与独立服务。",
          "上帝之眼（/gods-eye-view）内置 predev 瓦片源可达性探测与浏览器侧自动切源兜底。"
        ],
        "challenges": [
          "防范「单测全绿但浏览器底图失效」事故，建立无头浏览器端到端回归闸门。"
        ],
        "outcomes": [
          "完成 Next.js 新版重构与 SingSeq Platform 统一身份/计量计费集成。"
        ]
      }
    },
    {
      "id": "qimen-llm-chart",
      "name": "知几排盘（QMDJ）开源引擎矩阵",
      "category": "engineering",
      "pillar": "ecosystem",
      "team_scope": "team",
      "featured": false,
      "role": "团队开源项目（奇点序列创业团队）",
      "period": "2026",
      "one_liner": "把传统排盘规则、古籍异文对照和 Vitest 可复算测试放在同一个开源工作台（qmdj.singseq.com）。",
      "highlights": [
        "覆盖奇门、八字、紫微、太乙、大六壬、七政等体系，盘面支持结构化 JSON 导出",
        "拆分为 22 个独立 TypeScript *-core 开源引擎 + 2 个底层历法/排盘修补库",
        "记录原书版本与异文分歧（如奇门六仪击刑两法、七政牛宿距星 10′ 差异）并落入单元测试"
      ],
      "metrics": [
        {
          "label": "开源引擎",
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
        "生态产品",
        "开源矩阵",
        "TypeScript",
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
        "summary": "以现代软件工程与文献校勘标准重构古典数术排盘规则，每条规则均可溯源至古籍版本、书目页码与可复算测试用例。",
        "role_note": "奇点序列团队开源项目矩阵，杨福康参与产品谱系对账与线上运维支撑。",
        "architecture": [
          "主工作台 qimen-llm-chart 与 bazi-core、qimen-core、taiyi-core、ziwei-core、daliuren-core、qizheng-core 等 22 个核心包解耦。",
          "配套 lunar-patched 与 3meta-patched 开源修补包，修正交节时刻与起局边界。"
        ],
        "challenges": [
          "将古籍版本分歧显式结构化，避免不同流派规则混算却不提示。"
        ],
        "outcomes": [
          "完整开源 25 个仓库并发布在线体验版 https://qmdj.singseq.com/paipan。"
        ]
      }
    },
    {
      "id": "singseq-platform",
      "name": "奇点序列中台与云原生运维",
      "category": "ops",
      "pillar": "ecosystem",
      "team_scope": "team",
      "featured": false,
      "role": "负责人 / 联合团队运维",
      "period": "2026",
      "one_liner": "33 个项目的谱系治理、统一身份计费中台（Casdoor + Kill Bill）与单节点 k3s/ArgoCD GitOps 底座。",
      "highlights": [
        "统一平台：Next.js + 唯一 @singseq/platform-sdk + Casdoor 身份 + Kill Bill 账务/支付宝收银台",
        "基础设施：单节点 k3s + Argo CD app-of-apps + Traefik + Headscale 内网算力桥",
        "把 33 个项目精准拆分为公网产品、研究原型、桌面工具与工程组件，隔离故障域"
      ],
      "metrics": [
        {
          "label": "统筹项目",
          "value": "33 个"
        },
        {
          "label": "平台后端提交",
          "value": "516"
        },
        {
          "label": "公网产品",
          "value": "10 个"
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
        "平台中台",
        "运维",
        "架构",
        "GitOps",
        "云原生"
      ],
      "links": [],
      "detail": {
        "summary": "支撑奇点序列多条业务线协同运转的公共底座与运维治理体系，解决多产品统一账号计费、多机异构网络路由与 GitOps 可回滚上线问题。",
        "role_note": "负责 33 个项目的产品谱系梳理、线上入口对账与部署运维文档维护。",
        "architecture": [
          "账户与计费边界分离：官网仅展示与代理登录，Platform 前端锁定 @singseq/platform-sdk 同源代理 /api/v1，后端集成 Casdoor + Kill Bill + Kaui。",
          "GitOps 唯一上线入口（ship.py + products.json）：统一管理 Argo CD Application 与工作负载清单，算力节点通过 Headscale 内网安全接入。"
        ],
        "challenges": [
          "跨业务共用算力机器与 Tailscale/NetBird 网段冲突排查，建立清晰配额与故障域边界。"
        ],
        "outcomes": [
          "保障 10 个公网入口与多个后台服务稳定运行及加密异地备份恢复能力。"
        ]
      }
    },
    {
      "id": "songlist-gen2",
      "name": "SongList 舞曲排曲系统",
      "category": "engineering",
      "pillar": "engineering",
      "team_scope": "personal",
      "featured": false,
      "role": "参与 / 分支维护",
      "period": "2026-10 至今",
      "one_liner": "交谊舞会的曲库、自动排曲、检查与现场播放系统，桌面版与服务端共用浏览器界面。",
      "highlights": [
        "自动排曲与规则检查：舞种分布、时长、分场、连跳与休息",
        "桌面版本地处理音频，服务端支持多用户、公共曲库、查重与审核",
        "与 HBDC 打通：扫码登录、舞会快照、报名签到链路"
      ],
      "metrics": [
        {
          "label": "我的提交",
          "value": "8 / 902"
        }
      ],
      "stack": [
        "Python",
        "Web UI",
        "Windows 桌面",
        "Docker",
        "QQ Bot"
      ],
      "tags": [
        "全栈",
        "桌面应用",
        "服务端",
        "跨系统集成"
      ],
      "links": [],
      "detail": {
        "summary": "交谊舞会的专业排曲与现场控台系统，本人主要负责对接分支维护及与 HBDC 舞会助手的跨系统联调。",
        "role_note": "上游 902 次提交中本人贡献 8 次，如实标注「参与 / 分支维护」。",
        "architecture": [
          "桌面端本地处理音频，服务端承载多用户曲库、查重与审核，并通过 OpenAPI 与 HBDC 扫码登录/快照互通。"
        ],
        "challenges": [
          "多端认证状态同步与舞会场次排曲快照一致性对接。"
        ],
        "outcomes": [
          "支撑服务端 v1.2.16 与 HBDC 生产舞会现场平滑联动。"
        ]
      }
    },
    {
      "id": "singing-tutor",
      "name": "视唱达人",
      "category": "engineering",
      "pillar": "engineering",
      "team_scope": "personal",
      "featured": false,
      "role": "主导开发",
      "period": "2024-06 至 2024-10",
      "one_liner": "多端上线的在线视唱评测系统（微信小程序 / H5 / iOS），学生练视唱、教师用课堂模式。",
      "highlights": [
        "Spring + MySQL + Redis + gRPC + Nginx 负载均衡 + Docker Compose 多模型实例",
        "算法端基于异步 I/O 提高 CPU 利用率，模型容器化部署",
        "累计视唱打分 115 万次，服务用户 4 万+"
      ],
      "metrics": [
        {
          "label": "打分次数",
          "value": "115 万"
        },
        {
          "label": "服务用户",
          "value": "4 万+"
        }
      ],
      "stack": [
        "Java/Spring",
        "MySQL",
        "Redis",
        "gRPC",
        "Docker",
        "Python"
      ],
      "tags": [
        "个人主导",
        "后端",
        "高并发",
        "多端",
        "深度学习部署"
      ],
      "links": [],
      "detail": {
        "summary": "早年主导开发并长期稳定运营的多端在线视唱练耳评分系统，打通 Java 业务后端与 Python 音频模型推理服务。",
        "role_note": "个人主导开发，系统已服务超过 4 万名用户并累计完成 115 万次视唱评测。",
        "architecture": [
          "Java/Spring 业务网关 + MySQL/Redis 状态存储，经 gRPC 调用容器化 Python 异步 I/O 音高与节奏评分模型。"
        ],
        "challenges": [
          "高并发课堂场景下的多模型实例负载均衡与音频预处理异步吞吐优化。"
        ],
        "outcomes": [
          "上线微信小程序、H5 与 iOS 多端，累计 115 万次打分且持续稳定运营。"
        ]
      }
    },
    {
      "id": "frontier-infra-lab",
      "name": "底层算子、SDR 与垂类工具实验室",
      "category": "engineering",
      "pillar": "ecosystem",
      "team_scope": "team",
      "featured": false,
      "role": "团队技术储备（奇点序列实验室）",
      "period": "2026",
      "one_liner": "AMD MI210 长上下文推理算子、全功能本地 SDR 工作台、招投标 MCP、生信 GATK 流水线与量子基准。",
      "highlights": [
        "MI210：HIP/Triton 长上下文推测解码算子集成 SGLang + ROCm 7.2 llama.cpp/MTP 基准",
        "RF Forge：纯本地 Electron 全功能 SDR 硬件闭环工作台；BidRadar：招投标 CLI + MCP",
        "Onco-OV v2（GATK 4.5 + OptiType + Celery）与 20-Spin 量子变分基准（误差 < 6e-14 Eh）"
      ],
      "metrics": [
        {
          "label": "开源项目",
          "value": "6 项"
        },
        {
          "label": "硬件闭环",
          "value": "MI210 / SDR"
        }
      ],
      "stack": [
        "HIP/Triton",
        "ROCm",
        "SGLang",
        "Python",
        "Electron",
        "MCP",
        "GATK/Celery",
        "SciPy"
      ],
      "tags": [
        "GPU 算子",
        "MCP",
        "SDR",
        "生信",
        "开源",
        "工程效率"
      ],
      "links": [
        {
          "label": "MI210 LongCtx",
          "url": "https://github.com/weihaoyang/mi210-longctx"
        },
        {
          "label": "RF Forge SDR",
          "url": "https://github.com/weihaoyang/rf-forge"
        },
        {
          "label": "BidRadar MCP",
          "url": "https://github.com/weihaoyang/BidRadar"
        },
        {
          "label": "QAT 量子基准",
          "url": "https://github.com/weihaoyang/qat-twisted-j1j2-benchmark"
        }
      ],
      "detail": {
        "summary": "奇点序列团队围绕 GPU 推理加速、软件无线电硬件闭环、招投标数据 Agent、个性化溶瘤病毒生信设计、量子多体基准与 Codex 工程工作流沉淀的高含金量工具集。",
        "role_note": "团队技术储备仓库（魏浩阳主导底层实现与开源发布，杨福康协同工程体系与场景应用整理），可按目标岗位方向灵活选用。",
        "architecture": [
          "算力与底层：mi210-longctx（HIP/Triton 推测解码核）+ mi210-qwen-deploy（ROCm 7.2 单卡部署）+ qat-twisted-j1j2-benchmark（20-spin 阻挫海森堡变分基准）。",
          "工具与垂类 SaaS：rf-forge（纯本地 Electron SDR 控制台）、BidRadar（SQLite + CLI + MCP 招采监控）、个性化溶瘤病毒设计 v2（GATK 4.5 Mutect2 + OptiType + Celery 异步队列）及 project-operating-system。"
        ],
        "challenges": [
          "全部追求真实硬件闭环、可复现基准与低耦合可插拔工程边界。"
        ],
        "outcomes": [
          "5 个核心底层/工具项目已全面开源，覆盖 AI 算子、无线电、招采 MCP 与科学计算基准。"
        ]
      }
    },
    {
      "id": "crux-video",
      "name": "Crux 视频创作平台",
      "category": "engineering",
      "pillar": "engineering",
      "team_scope": "personal",
      "featured": false,
      "role": "主导开发",
      "period": "2025-03 至 2025-12",
      "one_liner": "基于 LangGraph 的多智能体端到端 AIGC 视频创作平台，支持一键成片与分镜级单步编辑。",
      "highlights": [
        "LangGraph 编排 Planning、故事、分镜、生图、生视频与剪辑六阶段流水线",
        "决策 Agent 按创作意图动态拆解任务并路由选择 API / MCP 工具",
        "支持端到端一键生成与分镜粒度的精细化局部重绘"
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
        "AIGC 视频流",
        "Vue"
      ],
      "tags": [
        "个人主导",
        "Agent",
        "LangGraph",
        "AIGC",
        "视频生成"
      ],
      "links": [],
      "detail": {
        "summary": "多智能体端到端 AIGC 视频创作工作流，兼顾一键成片效率与创作者对单分镜的精细控制能力。",
        "role_note": "个人在团队/雇主项目中的主导开发经历；严守知识产权边界，仅基于本人有权披露的公开经历与框架架构描述。",
        "architecture": [
          "LangGraph 有向图编排 Planning → 故事 → 分镜 → 图片生成 → 视频生成 → 剪辑合成。",
          "决策 Agent 依据任务复杂度动态选择调用生图/生视频 API 或 MCP 工具。"
        ],
        "challenges": [
          "长视频多阶段一致性与分镜级局部重生成的状态同步。"
        ],
        "outcomes": [
          "沉淀多智能体视频生成工程实践，并支撑 2 项相关发明专利申报。"
        ]
      }
    }
  ],
  "ventures": [
    {
      "name": "苏州洛清智能科技有限公司",
      "role": "法定代表人",
      "founded": "2026-12-10",
      "location": "苏州太湖科创中心",
      "capital": "120 万元",
      "focus": "人工智能应用与基础软件开发、行业应用系统集成、数据处理与存储支持、第二类增值电信业务",
      "tag": "法定实体"
    },
    {
      "name": "苏州度规重整智能科技有限公司",
      "role": "联合创始团队",
      "founded": "2026-12-10",
      "location": "苏州太湖科创中心",
      "capital": "120 万元",
      "focus": "人工智能理论与算法软件开发、通用应用系统、集成电路芯片设计及服务、工业互联网数据服务",
      "tag": "关联实体"
    },
    {
      "name": "奇点序列（Singularity Sequence）",
      "role": "联合创始人 / 核心技术团队",
      "founded": "2026",
      "location": "武汉 · 苏州",
      "capital": "三大支柱产品线",
      "focus": "幻流 OminiFlow（供应链 Agent）· 天枢量化 QuantStudio（Local-First 投研实盘）· 观象发声科学 · 胜天半子/知几排盘生态",
      "tag": "品牌矩阵"
    }
  ],
  "timeline": [
    {
      "year": "2019–2023",
      "title": "华中科技大学 · 本科",
      "desc": "人工智能与自动化专业，获国家节能减排二等奖、实用专利授权及团支书/优秀学生干部荣誉"
    },
    {
      "year": "2023–2027",
      "title": "华中科技大学 · 硕士",
      "desc": "人工智能与自动化在读（2027 届），一作 5 篇论文（含 CVPR 2027 三篇在投、BIBM/BDIMed 2026）"
    },
    {
      "year": "2024",
      "title": "视唱达人上线运营",
      "desc": "主导 Spring + gRPC + 容器化模型多端平台，累计 115 万次打分、服务 4 万+ 用户"
    },
    {
      "year": "2025",
      "title": "阿里云百炼 & 海洋无限",
      "desc": "深耕 SSE MCP 鉴权、AutoAgent 视频解析（GAIA +10%）、记忆策略与 AIGC 投流 Agent"
    },
    {
      "year": "2026",
      "title": "三大引擎与苏州双实体落地",
      "desc": "联合推进幻流 OminiFlow、天枢 QuantStudio、观象发声科学，主导 HBDC/试卷审核 RA，并成立苏州双实体"
    }
  ],
  "publications": [
    {
      "venue": "CVPR 2027 · 在投",
      "title": "Query-Local Training for Multi-Query Visual Binding under UI Interventions",
      "note": "四条件干预协议 · 120 页密封测试",
      "result": "配对准确率 21.67% → 71.67%"
    },
    {
      "venue": "CVPR 2027 · 在投",
      "title": "Support Is Not Event Creation: Learned Locality for Causal Video Editing",
      "note": "VACE 支撑范围预测 · 80 对留出样本",
      "result": "旁观者误差 199.4px → 1.04px"
    },
    {
      "venue": "CVPR 2027 · 在投",
      "title": "BranchSafe-VSC: State Validity and Branch Isolation for Multimodal Prefix Reuse",
      "note": "不可变多模态 capsule · 分支隔离",
      "result": "80/80 精确对齐 · fanout=8 省 65–71%"
    },
    {
      "venue": "BDIMed 2026",
      "title": "融合皮肤病基础模型、SAM 区域约束与 Patch 分类头的局部证据识别",
      "note": "七类病灶证据 · 空间可视化",
      "result": "分类准确率 93.12%"
    },
    {
      "venue": "BIBM 2026",
      "title": "Evidence-to-Score Agent：可审计的 PDAI 严重程度评分",
      "note": "PDAI Score Contract · 确定性 RuleGuard",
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
        "参与百炼专属版智能体平台的 MCP 工具开发：基于 SSE 的 MCP 鉴权，支持多种鉴权格式",
        "开发谷歌搜索、论文搜索、视频下载等 MCP 工具，搭建 Autoagent-视频解析，GAIA 评测性能提升 10%",
        "参与 MCP 工具注册、调试、执行与 API 工具一键升级 MCP；开发短期记忆截断/总结与长期记忆清理策略"
      ]
    },
    {
      "company": "北京海洋无限网络科技有限公司",
      "role": "Agent 应用开发 · 产品研发部",
      "period": "2025-11 至 2026-02",
      "location": "北京",
      "bullets": [
        "面向广告投流业务设计 AI Agent 工作流，把素材生产、投放监控、数据分析与日报生成拆成可复用 Skill",
        "构建素材数据分析链路，自动汇总消耗、转化、审核状态与账号数据，生成结构化投放日报",
        "设计「热点采集 → 爆款拆解 → 脚本 → 分镜 → 人工复核」的 AIGC 生产流程",
        "优化抖音自动化发布链路：浏览器自动化、多账号调度、失败重试、Redis 冷却队列、验证码识别"
      ]
    }
  ],
  "skills": [
    {
      "group": "Agent 与大模型应用",
      "items": [
        "MCP 工具与网关架构",
        "LangGraph / 多智能体编排",
        "防幻觉确定性校验（Decimal / RuleGuard）",
        "多模态视觉直连与防注入",
        "记忆截断/压缩策略",
        "DeepSeek / Qwen2.5-VL"
      ]
    },
    {
      "group": "后端、量化与工程",
      "items": [
        "Python / DuckDB / Polars",
        "Java / Spring Boot",
        "MySQL / MariaDB / Redis",
        "RabbitMQ / ElasticSearch",
        "Qlib / Nautilus / Barra CNE6",
        "HIP / ROCm / SGLang"
      ]
    },
    {
      "group": "全栈与云原生运维",
      "items": [
        "TypeScript / Node.js",
        "React / Next.js / Electron",
        "微信小程序 / Capacitor 8",
        "Kubernetes (k3s / k3d)",
        "Argo CD / Traefik / BuildKit",
        "Casdoor / Kill Bill"
      ]
    },
    {
      "group": "科研与学术",
      "items": [
        "多模态大模型",
        "视觉语言模型与 KV 前缀复用",
        "可控视频编辑",
        "评测协议与因果干预设计",
        "PyTorch / PINNs",
        "LaTeX"
      ]
    }
  ],
  "honors": [
    "专利：智能巡航水体修复船 ZL 2022 2 2275230.1",
    "专利：基于多模态大模型的全自动时序视频字幕编排方法和装置 2025113300107.7",
    "专利：一种基于多智能体协作的视频生成方法和装置 2025113186632",
    "专利：一种基于深度学习的自身免疫性疱病诊疗系统",
    "节能减排社会实践与科技竞赛 国家二等奖",
    "“认证杯”数学建模比赛 二等奖",
    "学业二等奖学金 · 社会公益奖学金 · 校优秀学生干部奖学金",
    "本科团支书 · 研究生党支部书记 · 优秀学生干部"
  ]
};
