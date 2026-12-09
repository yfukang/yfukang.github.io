window.PORTFOLIO_DATA = {
  "schema_version": 1,
  "updated_at": "2026-12-07",
  "owner": {
    "name": "杨福康",
    "school": "华中科技大学",
    "degree": "人工智能与自动化 硕士（2023.09–2027.06）",
    "target": "2027 届春招",
    "email": "M202373774@hust.edu.cn"
  },
  "projects": [
    {
      "id": "hbdc-dance-assistant",
      "name": "HBDC 舞会助手",
      "category": "engineering",
      "featured": true,
      "role": "主导开发",
      "period": "2026-07 至今",
      "one_liner": "面向国际标准舞协会的舞会运营系统：TypeScript 单仓，API、React 管理端、原生微信小程序共用一套契约。",
      "highlights": [
        "后端统一执行名额、候补递补、换班、签到、权限与隐私规则，业务规则不落在前端",
        "设计 SongList 跨系统集成：一次性登录会话、舞会快照、签到 Webhook 与统一身份绑定",
        "51 个数据库迁移、34 个测试文件、78 篇架构/ADR/交付文档，支持生产部署与回退"
      ],
      "metrics": [
        {
          "label": "TypeScript",
          "value": "26.7k 行"
        },
        {
          "label": "测试文件",
          "value": "34 个"
        },
        {
          "label": "迁移",
          "value": "51 个"
        },
        {
          "label": "我的提交",
          "value": "168 / 272"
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
      "tags": [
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
      ]
    },
    {
      "id": "cvpr2027",
      "name": "CVPR 2027 · 三篇一作在投",
      "category": "research",
      "featured": true,
      "role": "第一作者",
      "period": "2026",
      "one_liner": "GUI 多查询视觉绑定、VACE 视频编辑支撑预测、多模态前缀复用安全——三篇独立工作。",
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
        "评测协议"
      ],
      "tags": [
        "科研",
        "多模态",
        "视觉语言模型",
        "评测设计",
        "论文"
      ],
      "links": []
    },
    {
      "id": "grad-exam-ra",
      "name": "研究生自命题试卷审核系统 RA",
      "category": "engineering",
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
      "tags": [
        "AI 应用",
        "Agent",
        "本地部署",
        "教育",
        "测试工程"
      ],
      "links": []
    },
    {
      "id": "singseq-quant",
      "name": "奇点量化平台",
      "category": "engineering",
      "featured": false,
      "role": "负责人（创业团队）",
      "period": "2026",
      "one_liner": "本地优先的 A 股全栈量化研究平台：因子研究、事件驱动回测、组合风控与研究报告。",
      "highlights": [
        "Nautilus Trader 事件驱动回测 + A 股日频摩擦引擎，策略与数据全部在本地沙箱",
        "Alphalens-Reloaded 因子评价、PyPortfolioOpt 资产配置、LightGBM 时序切分训练",
        "Electron + React 桌面端，CLI/MCP 开放给 Agent 接入"
      ],
      "metrics": [
        {
          "label": "代码规模",
          "value": "2.7 GB"
        },
        {
          "label": "回测引擎",
          "value": "Nautilus"
        },
        {
          "label": "下游任务",
          "value": "6 类"
        }
      ],
      "stack": [
        "Python",
        "Rust/Nautilus",
        "Electron",
        "React",
        "LightGBM",
        "Qlib"
      ],
      "tags": [
        "量化",
        "回测",
        "全栈",
        "数据工程",
        "Agent 工具"
      ],
      "links": [
        {
          "label": "线上入口",
          "url": "https://quant.singseq.com"
        }
      ]
    },
    {
      "id": "medical-papers",
      "name": "BDIMed 2026 / BIBM 2026",
      "category": "research",
      "featured": false,
      "role": "第一作者",
      "period": "2026",
      "one_liner": "皮肤病局部证据识别与可审计 PDAI 评分：前者做识别，后者做从证据到分数的可信链路。",
      "highlights": [
        "BDIMed：融合皮肤病基础模型、SAM 区域约束和 Patch 级分类头，七类证据准确率 93.12%",
        "BIBM：Evidence-to-Score Agent + PDAI Score Contract + RuleGuard，算术违规 21/31 → 0/31",
        "BIBM：对三医生共识评分 MAE 0.68，Pearson 0.989"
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
        "Agent"
      ],
      "tags": [
        "科研",
        "医疗 AI",
        "多模态",
        "可审计",
        "论文"
      ],
      "links": [],
      "resources": [
        {
          "path": "papers/bibm2026/README.md",
          "label": "BIBM 2026 paper and source"
        },
        {
          "path": "papers/bdimed2026/README.md",
          "label": "BDIMed 2026 paper and source"
        }
      ]
    },
    {
      "id": "iterup",
      "name": "AAAI 2027 · IterUp",
      "category": "research",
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
        "科研",
        "计算机视觉",
        "特征上采样",
        "可复现实验"
      ],
      "links": []
    },
    {
      "id": "songlist-gen2",
      "name": "SongList 舞曲排曲系统",
      "category": "engineering",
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
          "value": "8 / 872"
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
      "links": []
    },
    {
      "id": "ominiflow",
      "name": "OminiFlow",
      "category": "engineering",
      "featured": true,
      "role": "联合创始人 & 技术负责人",
      "period": "2026",
      "one_liner": "面向生鲜与团餐供应链的生产级 AI Agent 交易系统：ERPNext 单事实源 + 单 Agent + 受控能力网关。",
      "highlights": [
        "主导交付 13.5 万行自研代码，83 项受控能力、366 个服务端接口、198 个边界测试",
        "SHA-256 预览指纹 + 乐观锁 + savepoint + 持久回执，并发零重复建单；Decimal 内核禁止成本补零",
        "视觉直连替代 OCR 并做 untrusted 隔离；13.8 秒构建、27.23 秒零中断发布"
      ],
      "metrics": [
        {
          "label": "自研代码",
          "value": "13.5 万行"
        },
        {
          "label": "Git 提交",
          "value": "2,610"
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
        "ERPNext/Frappe",
        "Python",
        "MariaDB",
        "Redis",
        "k3d/K8s",
        "Capacitor 8",
        "BuildKit"
      ],
      "tags": [
        "Agent",
        "企业软件",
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
      ]
    },
    {
      "id": "singseq-platform",
      "name": "奇点序列项目集与运维",
      "category": "ops",
      "featured": false,
      "role": "负责人（创业团队）",
      "period": "2026",
      "one_liner": "33 个项目的谱系梳理、线上对账与部署运维，覆盖发声科学、量化、文化计算三条业务线。",
      "highlights": [
        "把 33 个项目拆成 10 个公网产品、研究原型、桌面工具和工程组件四类",
        "梳理 VPS、GPU 机、Windows/QMT、香港入口四台机器的职责与两条网络桥",
        "区隔跨业务租户与故障域，维护多机多网部署文档"
      ],
      "metrics": [
        {
          "label": "项目",
          "value": "33 个"
        },
        {
          "label": "公网产品",
          "value": "10 个"
        }
      ],
      "stack": [
        "Traefik",
        "k3s/Tailscale",
        "Argo CD",
        "Casdoor",
        "Halo"
      ],
      "tags": [
        "运维",
        "架构",
        "技术管理",
        "文档"
      ],
      "links": []
    },
    {
      "id": "singing-tutor",
      "name": "视唱达人",
      "category": "engineering",
      "featured": false,
      "role": "主导开发",
      "period": "2024-06 至 2024-10",
      "one_liner": "多端上线的在线视唱评测系统，微信小程序、H5、iOS，学生练视唱、教师用课堂模式。",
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
        "后端",
        "高并发",
        "多端",
        "深度学习部署"
      ],
      "links": []
    }
  ],
  "heroStats": [
    {
      "label": "一作论文（含在投）",
      "value": "5",
      "unit": "篇"
    },
    {
      "label": "生产系统",
      "value": "6",
      "unit": "套"
    },
    {
      "label": "视唱打分",
      "value": "115",
      "unit": "万次"
    },
    {
      "label": "自研代码",
      "value": "13.5",
      "unit": "万行"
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
      "group": "工程",
      "items": [
        "Java / Spring",
        "并发编程",
        "MySQL",
        "Redis",
        "RabbitMQ",
        "ElasticSearch",
        "Dubbo / Nacos",
        "Docker / Nginx / K8s"
      ]
    },
    {
      "group": "AI",
      "items": [
        "PyTorch",
        "深度学习训练与部署",
        "大模型应用",
        "Agent / LangGraph",
        "MCP",
        "多模态评测"
      ]
    },
    {
      "group": "全栈",
      "items": [
        "TypeScript / Node.js",
        "React",
        "微信小程序",
        "Python",
        "PostgreSQL / SQLite"
      ]
    },
    {
      "group": "科研",
      "items": [
        "多模态大模型",
        "视觉语言模型",
        "评测协议设计",
        "论文写作",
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
