export type Lang = "en" | "zh";

export const BRAND = {
  enName: "EutecticX",
  zhName: "共晶万象",
  domain: "eutecticx.com",
  email: "founder@eutecticx.com",
  year: "2026"
} as const;

export const POLYMER_FAMILIES = [
  "PA66",
  "PA6",
  "PC",
  "PEEK",
  "EPOXY",
  "PI",
  "PVDF",
  "TPU",
  "PU",
  "PLA",
  "PBAT",
  "PET",
  "PP",
  "PE",
  "PSU",
  "PDMS",
  "MULTI"
] as const;

export interface BilingualText {
  en: string;
  zh: string;
}

export const COPY = {
  nav: {
    workbench: { en: "Workbench", zh: "场景演示" },
    capabilities: { en: "Capabilities", zh: "核心能力" },
    architecture: { en: "Architecture", zh: "技术底座" },
    benchmarks: { en: "Benchmarks", zh: "实测基准" },
    horizon: { en: "Horizon", zh: "长期版图" },
    cta: { en: "Request Pilot", zh: "申请试用" }
  },
  hero: {
    eyebrow: {
      en: "EUTECTICX · VERIFIABLE VERTICAL INTELLIGENCE",
      zh: "共晶万象 · 可验证垂类智能"
    },
    titleLead: {
      en: "Lowering the Activation Barrier of ",
      zh: "以共晶相变之力，重构"
    },
    titleAccent: {
      en: "Complex Discovery.",
      zh: "硬科技垂类智能。"
    },
    subtitle: {
      en: "At a eutectic point, distinct phases fuse at the lowest energy barrier into a stronger, unified structure. EutecticX fuses first-principles domain physics, verifiable fact ledgers, and frontier AI — launching first with full-stack Materials Science Vertical Intelligence.",
      zh: "热力学中的“共晶点”，是多组分以最低能耗门槛协同结晶、诞生更强韧新组织的奇点。共晶万象将第一性领域机理、不可篡改的事实真源与前沿 AI 深度融合，首个深度验证方向聚焦材料领域全链路垂类智能。"
    },
    primaryCta: { en: "Explore Materials Suite", zh: "了解材料垂类智能" },
    secondaryCta: { en: "Partner / Pilot Inquiry", zh: "合作与试点咨询" },
    footnote: {
      en: "Flagship domain live: Materials Research Copilot · Verifiable Materials KB · Guardrailed Lab DoE · Open MCP/API",
      zh: "首个旗舰垂类已跑通：材料科研助手 · 可验证材料知识库 · 实验室配方与 DoE · 开放 MCP/API 接入"
    }
  },
  workbench: {
    statusLabel: {
      en: "LIVE ARCHITECTURE PREVIEW · MATERIALS VERTICAL",
      zh: "架构能力演示 · 材料垂类智能"
    },
    tabs: [
      { id: "copilot", tag: "Copilot", en: "Research Assistant", zh: "材料科研助手" },
      { id: "kb", tag: "Hard-Gate", en: "Materials KB", zh: "可验证知识库" },
      { id: "doe", tag: "Lab DoE", en: "Experiment Advisor", zh: "实验与配方决策" },
      { id: "mcp", tag: "MCP / API", en: "Agent Infrastructure", zh: "开放协议基座" }
    ] as const,
    copilot: {
      query: {
        en: "How do phosphorus-containing main-chain polybenzoxazines balance UL94 V-0 flame retardancy with fracture toughness?",
        zh: "主链型含磷苯并噁嗪聚合物如何兼顾 UL94 V-0 阻燃性与断裂韧性？"
      },
      badges: [
        { en: "Cross-Lingual 4-in-1 Recall", zh: "跨语种 4 合 1 召回", tone: "accent" as const },
        { en: "2-Stage Hallucination Guard", zh: "二阶段防幻觉核验", tone: "ok" as const },
        { en: "100% Grounded Citations", zh: "100% 句级原文溯源", tone: "neutral" as const }
      ],
      synthesisTitle: { en: "Verified Mechanism Synthesis", zh: "经核验的机理综合结论" },
      p1: {
        en: "Incorporating DOPO-derived phosphinate segments directly into the benzoxazine main chain suppresses gas-phase radical propagation while promoting dense, intumescent char layers at 380–450 °C, reaching UL94 V-0 without migratory halogen additives.",
        zh: "将 DOPO 衍生物含磷链段直接引入苯并噁嗪主链，可在 380–450 °C 促进致密膨胀炭层形成并抑制气相自由基链式反应，在不依赖易迁移卤系添加剂的前提下实现 UL94 V-0 阻燃。"
      },
      p2: {
        en: "Unlike rigid small-molecule flame retardants that trigger brittle phase separation, flexible siloxane or aliphatic ether spacers along the backbone dissipate crack-tip energy and preserve flexural strength alongside char yield.",
        zh: "与易引发脆性相分离的刚性小分子阻燃剂不同，主链柔性硅氧烷或脂肪醚链段可有效耗散裂纹尖端能量，在维持高残炭率的同时保持断裂韧性与弯曲强度。"
      },
      sourcesTitle: { en: "Bilingual Evidence Trail", zh: "双语原文证据链" },
      sources: [
        {
          id: "S1 · p.4",
          lang: "EN Journal",
          textEn: "Main-chain P-benzoxazine achieved LOI 34.2% and UL94 V-0 (3.2 mm) with +28% impact energy retention vs. blended DOPO control.",
          textZh: "主链含磷苯并噁嗪实现 LOI 34.2% 与 UL94 V-0（3.2 mm），相较共混 DOPO 对照组冲击能量保持率提升 28%。"
        },
        {
          id: "S2 · p.7",
          lang: "ZH Journal",
          textEn: "TGA-FTIR confirms PO· radical scavenging coupled with cross-linked P-O-C condensed-phase char barrier.",
          textZh: "TGA-FTIR 证实气相 PO· 自由基捕获与凝聚相 P-O-C 交联炭层屏障协同生效。"
        }
      ]
    },
    kb: {
      query: {
        en: "Screen PA66 grades with Tensile Strength ≥ 190 MPa AND HDT (1.8 MPa) > 240 °C — preserve exact test conditions.",
        zh: "筛选 PA66 牌号：拉伸强度 ≥ 190 MPa 且 热变形温度 HDT（1.8 MPa）> 240 °C，严格保留测试条件。"
      },
      badges: [
        { en: "SQL Hard-Gating · 0 False Admissions", zh: "SQL 硬门控 · 0 误放", tone: "ok" as const },
        { en: "Cold Query 86 ms", zh: "冷查 86 ms", tone: "accent" as const },
        { en: "Cell-Level Provenance", zh: "单元格级溯源", tone: "neutral" as const }
      ],
      headers: {
        en: ["Canonical Grade", "Property", "SI Value", "Condition Bucket", "Source Cell", "Gate Status"],
        zh: ["标准牌号", "物性指标", "SI 标准值", "测试条件桶", "原文单元格", "门控状态"]
      },
      rows: [
        {
          grade: "Zytel 70G33L",
          propEn: "Tensile Strength",
          propZh: "拉伸强度",
          val: "195 MPa",
          cond: "ISO 527-2/1A · Dry · 23 °C",
          cell: "p.1 · R1C3",
          statusEn: "Passed · Approved",
          statusZh: "达标 · 已放行",
          tone: "ok" as const
        },
        {
          grade: "Zytel 70G33L",
          propEn: "HDT (1.8 MPa)",
          propZh: "热变形温度",
          val: "252 °C",
          cond: "ISO 75-2/Af · Dry · 1.8 MPa",
          cell: "p.2 · R4C3",
          statusEn: "Passed · Approved",
          statusZh: "达标 · 已放行",
          tone: "ok" as const
        },
        {
          grade: "Zytel 70G33L",
          propEn: "Tensile Strength",
          propZh: "拉伸强度",
          val: "135 MPa",
          cond: "ISO 527-2/1A · Conditioned · 50% RH",
          cell: "p.1 · R2C3",
          statusEn: "Bucket Diff Alert",
          statusZh: "干湿态差异高亮",
          tone: "warn" as const
        },
        {
          grade: "Zytel 70G30HSL",
          propEn: "Tensile Strength",
          propZh: "拉伸强度",
          val: "180 MPa",
          cond: "ISO 527-2/1A · Dry · 23 °C",
          cell: "p.1 · R1C4",
          statusEn: "Filtered Out (< 190)",
          statusZh: "硬门控拦截 (< 190)",
          tone: "err" as const
        }
      ],
      noticeEn:
        "Deterministic safety guard: Dry vs. Conditioned buckets are never silently merged; TDS mean ± sd cells route to human review instead of polluting SQL screening.",
      noticeZh:
        "确定性安全护栏：干态与湿态条件桶绝不静默混算；TDS 中未授权的 ± 区间行自动转入复核队列，严防污染精确筛选。"
    },
    doe: {
      query: {
        en: "Project scope [project:pa66_fr_demo]: Based on 6 historical runs, propose next-round L9 DoE to reach UL94 V-0 while recovering notched impact ≥ 12 kJ/m².",
        zh: "私有课题 [project:pa66_fr_demo]：结合 6 组历史实验失败模式，生成兼顾 UL94 V-0 与缺口冲击 ≥ 12 kJ/m² 的下一轮 L9 正交方案。"
      },
      badges: [
        { en: "Scope Isolated: project:pa66_fr_demo", zh: "强作用域隔离：project:pa66_fr_demo", tone: "accent" as const },
        { en: "wt% = 100.0% Guardrail", zh: "wt% 质量守恒护栏", tone: "ok" as const },
        { en: "Barrel Temp ≤ 295 °C", zh: "加工温控红线 ≤ 295 °C", tone: "warn" as const }
      ],
      headers: {
        en: ["Trial", "PA66 Matrix", "OP1230 FR", "POE-g-MAH", "Barrel Temp", "Guardrail Check"],
        zh: ["实验号", "PA66 基体", "OP1230 阻燃剂", "POE-g-MAH 增韧剂", "机筒温度", "护栏校验"]
      },
      rows: [
        { run: "Next-01", m: "68.0 wt%", fr: "18.0 wt%", t: "14.0 wt%", temp: "285 °C", checkEn: "Sum 100% · Safe", checkZh: "守恒 100% · 合规" },
        { run: "Next-02", m: "66.0 wt%", fr: "20.0 wt%", t: "14.0 wt%", temp: "290 °C", checkEn: "Sum 100% · Safe", checkZh: "守恒 100% · 合规" },
        { run: "Next-03", m: "64.0 wt%", fr: "20.0 wt%", t: "16.0 wt%", temp: "285 °C", checkEn: "Sum 100% · Safe", checkZh: "守恒 100% · 合规" }
      ],
      noticeEn:
        "Redline learned from [Run-04]: Temperatures > 295 °C triggered OP1230 thermal degradation & silver streaking. Zero hallucinated predicted values — grounded strictly in historical runs + public literature.",
      noticeZh:
        "继承历史失败红线 [Run-04]：温度 > 295 °C 曾导致阻燃剂热分解与银丝缺陷。系统严禁虚构未测实验预测值，所有建议均锚定历史批次与公开文献。"
    },
    mcp: {
      query: {
        en: "Single-port gateway exposing OpenAPI REST, Streamable HTTP MCP, and OpenAI /v1 compatibility for institutional agents and ELN pipelines.",
        zh: "单端口统一网关，同时暴露 OpenAPI REST、Streamable HTTP MCP 与 OpenAI /v1 兼容协议，无缝嵌入科研 Agent 与企业研发流。"
      },
      badges: [
        { en: "Streamable HTTP /mcp", zh: "Streamable HTTP /mcp", tone: "accent" as const },
        { en: "4 Atomic MCP Tools", zh: "4 个原子 MCP 工具", tone: "ok" as const },
        { en: "Private Docker Ready", zh: "支持本地 Docker 私有化", tone: "neutral" as const }
      ]
    }
  },
  problems: {
    kicker: { en: "THE DOMAIN GAP", zh: "为什么需要垂类智能" },
    title: {
      en: "Why General-Purpose AI Breaks in Scientific & Industrial R&D",
      zh: "为什么通用大模型和普通 RAG 搞不定真实科研与工程研发"
    },
    desc: {
      en: "Fluent prose is easy; verifiable numbers, physical units, and experimental accountability are hard. Generic vector search fails at the exact boundaries where engineering decisions happen.",
      zh: "写出流畅文字很容易，难的是对每一个物理量纲、测试条件、实验边界负责。通用向量检索恰恰会在最关键的工程决策边界上失效。"
    },
    items: [
      {
        num: "01",
        titleEn: "Numerical & Boundary Hallucinations",
        titleZh: "数值区间与硬门槛失真",
        problemEn:
          "Vector embeddings cannot compute 'Tensile Strength ≥ 190 MPa AND HDT > 240 °C', silently leaking 180 MPa control grades into candidate lists.",
        problemZh:
          "纯向量相似度算不清“拉伸强度 ≥ 190 MPa 且 HDT > 240 °C”，经常把 180 MPa 的对照牌号混进选材清单。",
        fixEn: "Deterministic PostgreSQL hard-gating over SI-normalized intervals with zero false admissions.",
        fixZh: "基于 SI 标准区间的参数化 SQL 硬门控，实测盲测硬门控 0 误放。"
      },
      {
        num: "02",
        titleEn: "Conflated Test Conditions",
        titleZh: "测试条件张冠李戴",
        problemEn:
          "Dry vs. conditioned modulus, 1.8 MPa vs. 0.45 MPa HDT, or 0.8 mm vs. 3.2 mm UL94 ratings get blended into misleading comparisons.",
        problemZh:
          "把干态与湿态模量、1.8 MPa 与 0.45 MPa 热变形温度、0.8 mm 与 3.2 mm 阻燃等级混为一谈，导致错误横比。",
        fixEn: "8-dimensional condition modeling with automatic multi-bucket conflict highlighting.",
        fixZh: "显式建模 8 维测试条件桶，命不等价条件时自动触发差异告警。"
      },
      {
        num: "03",
        titleEn: "Shattered Tables & Language Silos",
        titleZh: "表格碎裂与跨语种割裂",
        problemEn:
          "Fixed-length chunking slices multi-page spec tables, drops critical footnotes, and leaves Chinese R&D queries blind to English journal mechanisms.",
        problemZh:
          "固定字数切块会腰斩多页物性表、丢掉脚注，中文科研问句也难以稳定召回英文顶刊里的深层机理。",
        fixEn: "Multimodal 2D table-grid parsing with bound footnotes + cross-lingual 4-in-1 hybrid recall.",
        fixZh: "多模态二维表格网格解析绑定脚注 + 中英文 4 合 1 混合检索与精排。"
      },
      {
        num: "04",
        titleEn: "Disconnected Literature & Lab Memory",
        titleZh: "文献调研与实验试错断层",
        problemEn:
          "Internal trial spreadsheets and failed formulations remain trapped in local folders, isolated from public literature and next-round DoE planning.",
        problemZh:
          "课题组与研发部门历次试错配方散落在本地表格与周报里，无法与公开文献联动指导下一轮实验设计。",
        fixEn: "Strictly scoped L5 lab ledgers + deterministic DoE with mass-balance & thermal guardrails.",
        fixZh: "强作用域隔离的 L5 私有实验台账 + 带守恒与红线护栏的确定性 DoE。"
      }
    ]
  },
  capabilities: {
    kicker: { en: "FLAGSHIP VERTICAL · MATERIALS SCIENCE", zh: "首个旗舰垂类 · 材料领域垂类智能" },
    title: {
      en: "A Full-Stack Intelligence Suite Built for Materials Scientists & Engineers",
      zh: "覆盖科研助手、知识库与实验决策的材料垂类智能套件"
    },
    desc: {
      en: "Not a single lookup tool — a cohesive platform connecting literature comprehension, verifiable property screening, lab experimentation, and programmatic agent integration.",
      zh: "不是单一查表工具，而是打通文献精读、可验证选材、实验配方优化与 Agent 协议接入的全链路材料垂类智能体系。"
    },
    pillars: [
      {
        num: "MODULE 01",
        titleEn: "Materials Research Copilot",
        titleZh: "材料科研智能助手",
        descEn:
          "Cross-lingual mechanism QA, structured literature synthesis, modification pathway comparison, and zero-hallucination refusal when evidence is absent.",
        descZh:
          "支持跨语种机理问答、多篇文献路线对比、改性因果梳理与无证据安全拒答，让科研调研真正做到句句有据可查。",
        tags: ["Bilingual Recall", "2-Stage Verifier", "Citation-First"]
      },
      {
        num: "MODULE 02",
        titleEn: "Verifiable Materials Knowledge Base",
        titleZh: "可验证材料知识库",
        descEn:
          "Ingests Technical Data Sheets (TDS), patents, and academic papers into an auditable source of truth with exact grade disambiguation, conflict queues, and cell-level provenance.",
        descZh:
          "将物性表（TDS）、专利与论文沉淀为可审计事实真源，支持牌号防串号消歧、冲突隔离审核与单元格级原文溯源。",
        tags: ["SI Normalization", "SQL Hard-Gate", "Review Queue"]
      },
      {
        num: "MODULE 03",
        titleEn: "Experiment & Formulation Intelligence",
        titleZh: "实验复盘与配方决策",
        descEn:
          "Imports lab Excel workbooks and unstructured weekly reports into lineage-tracked run ledgers, pairing Pareto analysis and statistical DoE (L4/L8/L9, RSM CCD) with physical redline guards.",
        descZh:
          "零门槛导入实验台账与非标周报，自动追踪配方血缘、帕累托权衡与失败红线，生成满足质量守恒与温控约束的统计 DoE。",
        tags: ["Pareto Analysis", "Orthogonal DoE", "Redline Guards"]
      },
      {
        num: "MODULE 04",
        titleEn: "Private Lab & Agent Infrastructure",
        titleZh: "私有化与开放协议基座",
        descEn:
          "Deploys cleanly via Docker with strict project-level scope isolation, exposing OpenAPI REST, Streamable HTTP MCP tools, and OpenAI /v1 endpoints for autonomous R&D agents.",
        descZh:
          "支持课题/企业级强作用域隔离与本地 Docker 私有化部署，单端口开放 REST、Streamable HTTP MCP 与 OpenAI /v1 接口。",
        tags: ["Streamable MCP", "OpenAI /v1", "Scope Isolation"]
      }
    ]
  },
  architecture: {
    kicker: { en: "THE EUTECTICX CORE", zh: "共晶底层架构" },
    title: {
      en: "Five-Layer Source-of-Truth Architecture (L1–L5)",
      zh: "L1–L5 事实真源五层混合底座"
    },
    desc: {
      en: "Relational integrity handles mathematics, revision lineage, and scope isolation; hybrid vector-BM25-exact indices handle sub-second semantic and code recall — synchronized transactionally via an Outbox ledger.",
      zh: "关系型底座守住数值计算、版次血缘与权限隔离底线；三路混合索引承担亚秒级语义与牌号代号召回，双库通过事务 Outbox 保持强一致。"
    },
    layers: [
      {
        code: "L1",
        nameEn: "Immutable Document & Revision Ledger",
        nameZh: "原始文档与版次链",
        detailEn:
          "SHA-256 deduplicated ingestion across TDS, papers, patents, and internal reports with version-chain superseding and strict visibility scope tags.",
        detailZh:
          "覆盖 TDS、论文、专利与内部报告的 SHA-256 幂等入库、修订版次自动切换与可见域隔离标签。"
      },
      {
        code: "L2",
        nameEn: "Multimodal Layout & 2D Table Grids",
        nameZh: "多模态版面与二维网格",
        detailEn:
          "Layout-aware parsing preserving cross-page merged tables, rowspan/colspan matrices, bound footnote references, and LaTeX scientific formulas.",
        detailZh:
          "结构感知解析完整保留跨页续表、合并单元格二维网格、绑定脚注与科学公式原始语义。"
      },
      {
        code: "L3",
        nameEn: "SI Standardization & Verification Gate",
        nameZh: "物理标准化与双防线门控",
        detailEn:
          "Deterministic unit conversion, physical bounds checks, mandatory condition validation, and automatic quarantine of conflicts or ambiguous cells.",
        detailZh:
          "确定性 SI 单位换算、物理合法边界检查、条件完整性校验，冲突或存疑数据自动转入人工复核队列。"
      },
      {
        code: "L4",
        nameEn: "Entity Graph & Triple-Channel Hybrid Index",
        nameZh: "实体图谱与三路混合索引",
        detailEn:
          "Canonical entity disambiguation paired with Dense (HNSW) + Chinese/English BM25 + Exact-Token whitespace channels via transactional Outbox sync.",
        detailZh:
          "标准牌号/样本防碰撞消歧，结合稠密向量 + 双语 BM25 + 精确代号三路混合召回与 Outbox 零漂移同步。"
      },
      {
        code: "L5",
        nameEn: "Private Experiment Lineage & Statistical DoE",
        nameZh: "私有实验血缘与统计推演",
        detailEn:
          "Structured formulation, process parameters, and failure modes driving Pareto gap analysis, orthogonal DoE generation, and bilingual literature bridging.",
        detailZh:
          "结构化沉淀配方、工艺与失败观测，驱动帕累托分析、统计正交 DoE 生成与公开文献双语桥接。"
      }
    ]
  },
  benchmarks: {
    kicker: { en: "PROVEN ENGINEERING BENCHMARK · POLYMERS", zh: "已验证工程实测 · 高分子标杆垂类" },
    title: {
      en: "Built and Stress-Tested in Real Code — Not Slideware",
      zh: "真实跑通并经受压测的工程基准，而非概念 PPT"
    },
    desc: {
      en: "Our flagship polymer materials engine validates the EutecticX core end-to-end across blind retrieval evaluations, multi-condition screening, and 19,500+ synchronized index chunks.",
      zh: "作为共晶万象首个深度落地标杆，高分子材料引擎已在盲测检索、多条件硬门控筛选与近 2 万条双库压测中跑通全链路闭环。"
    },
    metrics: [
      {
        val: "0",
        suffix: " leaks",
        labelEn: "False Admissions on Hard-Gate Blind Test",
        labelZh: "硬门控盲测误放条数（E4b）",
        subEn: "Zero out-of-range grades admitted across SQL screening",
        subZh: "跨属性数值与条件交集筛选 0 误放"
      },
      {
        val: "18.8",
        suffix: " ms",
        labelEn: "Structured Screening First-Paint",
        labelZh: "复合查询结构化首屏延迟",
        subEn: "86 ms cold Mode A SQL · 15 ms warm exact lookup",
        subZh: "Mode A 冷查 86 ms · 复查约 15 ms"
      },
      {
        val: "1,309",
        suffix: "+",
        labelEn: "Automated Verification Tests Passing",
        labelZh: "自动化测试全量通过",
        subEn: "1,242 backend pytest + 67 frontend vitest · 0 lint warnings",
        subZh: "1,242 后端 pytest + 67 前端 vitest · 0 静态告警"
      },
      {
        val: "19,558",
        suffix: "",
        labelEn: "Zero-Drift Synchronized Index Chunks",
        labelZh: "双库压测对账零偏差",
        subEn: "PostgreSQL ↔ Milvus Outbox ledger diff = 0 on stress100",
        subZh: "PostgreSQL 与 Milvus 对账 total_diff = 0"
      }
    ],
    familyLead: {
      en: "Validated across 17 polymer families & 17 SI property standards:",
      zh: "已覆盖 17 大工程高分子家族 × 17 项标准 SI 物性体系："
    }
  },
  horizon: {
    kicker: { en: "THE EUTECTICX HORIZON", zh: "共晶万象 · 长期版图" },
    title: {
      en: "Starting in Materials. Engineered for Cross-Domain Vertical Intelligence.",
      zh: "从材料垂类深水区出发，走向跨领域的共晶智能底座"
    },
    desc: {
      en: "EutecticX is intentionally built as a horizontal foundation for high-stakes vertical intelligence — wherever domain physics, private institutional memory, and frontier reasoning must converge without hallucination.",
      zh: "共晶万象从创立之初就不是单一行业工具——我们的目标是把“第一性事实真源 × 私域经验沉淀 × 前沿推理”的共晶范式，从材料科学延展到更广阔的硬科技与产业场景。"
    },
    phases: [
      {
        badgeEn: "PHASE 01 · LIVE BENCHMARK",
        badgeZh: "阶段 01 · 已深度验证",
        tone: "ok" as const,
        titleEn: "Materials Science Vertical Intelligence",
        titleZh: "材料领域全栈垂类智能",
        descEn:
          "Research copilots, verifiable TDS & literature knowledge bases, and closed-loop DoE advisors for polymer engineering, composites, and academic R&D labs.",
        descZh:
          "面向高校材料课题组与制造研发团队的材料科研助手、可验证知识库与实验 DoE 闭环，已在高分子领域完成完整工程验证。"
      },
      {
        badgeEn: "PHASE 02 · EXPANDING VERTICALS",
        badgeZh: "阶段 02 · 横向材料与化工延展",
        tone: "accent" as const,
        titleEn: "Energy Materials, Formulations & Process R&D",
        titleZh: "新能源材料、精细化工与工艺智能",
        descEn:
          "Extending verifiable property schemas, electrochemical & thermal constraints, and multi-agent literature synthesis to batteries, electrolytes, coatings, and specialty chemicals.",
        descZh:
          "将可验证物性图谱、电化学/热力学约束与多代理文献推理，扩展至电池电解液、特种涂层、先进陶瓷与精细化工研发。"
      },
      {
        badgeEn: "PHASE 03 · CROSS-DOMAIN SUBSTRATE",
        badgeZh: "阶段 03 · 跨领域共晶智能底座",
        tone: "neutral" as const,
        titleEn: "Universal Verifiable Intelligence for Hard Tech",
        titleZh: "面向硬科技与复杂产业的通用可验证底座",
        descEn:
          "Opening our L1–L5 verifiable core, hybrid retrieval fabric, and MCP tool ecosystem to power domain-specific copilots and autonomous workflows across advanced manufacturing, life sciences, and beyond.",
        descZh:
          "开放 L1–L5 事实真源内核、混合检索与 MCP 协议生态，赋能先进制造、生命科学及更多高严谨度产业构建自己的垂类智能体。"
      }
    ]
  },
  contact: {
    kicker: { en: "EARLY ACCESS & PARTNERSHIPS", zh: "试点试用与合作联系" },
    title: {
      en: "Build With Verifiable Vertical Intelligence",
      zh: "与共晶万象一起探索可验证垂类智能"
    },
    desc: {
      en: "Whether you are a university research lab, an industrial R&D team evaluating private deployment, or an ecosystem partner exploring deep-tech collaboration — reach out directly.",
      zh: "无论您是高校材料课题组、评估私有化部署的企业研发团队，还是探索技术合作的生态伙伴，欢迎直接与我们联系。"
    },
    directLabel: { en: "Direct Founder Email", zh: "创始人直连邮箱" },
    copyBtn: { en: "Copy", zh: "复制邮箱" },
    copiedBtn: { en: "Copied", zh: "已复制" },
    form: {
      name: { en: "Your Name", zh: "您的称呼" },
      email: { en: "Work Email", zh: "工作邮箱" },
      org: { en: "Organization / Lab", zh: "机构 / 课题组 / 企业" },
      interest: { en: "Primary Interest", zh: "合作方向" },
      interests: [
        { en: "Materials Research Copilot & KB Pilot", zh: "材料科研助手与知识库试用" },
        { en: "Private Lab Deployment & DoE Workflow", zh: "私有化部署与实验 DoE 接入" },
        { en: "MCP / API Ecosystem Integration", zh: "MCP / API 生态与 Agent 集成" },
        { en: "Investment / Strategic Partnership", zh: "投资交流或战略合作" }
      ],
      message: { en: "Tell us about your R&D workflow or inquiry", zh: "简述您的研发场景或合作意向" },
      submit: { en: "Compose Email Inquiry", zh: "生成邮件并发送" },
      sentNote: {
        en: "Your mail client draft has been prepared for founder@eutecticx.com. You can also copy the email address on the left directly.",
        zh: "已为您调起邮件客户端草稿（收件人 founder@eutecticx.com）；若未自动打开，可直接复制左侧邮箱发送。"
      }
    }
  },
  footer: {
    tagline: {
      en: "EutecticX (共晶万象) — Verifiable Vertical Intelligence.",
      zh: "共晶万象（EutecticX）— 面向硬科技与科学研发的可验证垂类智能。"
    },
    privacy: { en: "Privacy Policy", zh: "隐私政策" },
    terms: { en: "Terms of Service", zh: "服务条款" },
    backHome: { en: "Back to Home", zh: "返回首页" }
  }
} as const;
