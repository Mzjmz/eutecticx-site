import { useState } from "react";
import { COPY, type Lang } from "../data/content";

type TabId = "copilot" | "kb" | "doe" | "mcp";
type CodeTab = "mcp" | "rest" | "openai";

const CODE_SNIPPETS: Record<CodeTab, string> = {
  mcp: `// Connect any MCP-compatible AI Agent (Claude, Cursor, Grok Agents)
{
  "mcpServers": {
    "eutecticx-materials": {
      "transport": "streamable-http",
      "url": "https://api.eutecticx.com/mcp",
      "headers": {
        "Authorization": "Bearer eutecticx_live_***"
      }
    }
  }
}

// 4 Atomic Verified Tools:
// 1. query_materials_hard_gate   -> Deterministic SQL SI screening
// 2. search_literature_bilingual -> Cross-lingual 4-in-1 mechanism recall
// 3. advise_lab_doe              -> Scoped L5 Pareto & orthogonal DoE
// 4. fetch_cell_provenance       -> Exact PDF page, bbox & table cell`,

  rest: `curl -X POST https://api.eutecticx.com/api/v1/query \\
  -H "Authorization: Bearer eutecticx_live_***" \\
  -H "Content-Type: application/json" \\
  -d '{
    "query": "PA66 tensile_strength >= 190 MPa AND hdt > 240 C",
    "scope": "public",
    "mode": "auto",
    "require_cell_provenance": true
  }'

# Response (86 ms cold / ~15 ms warm):
# -> verified_rows: [{ grade: "Zytel 70G33L", si_value: 195, unit: "MPa", cell: "p.1 R1C3" }]
# -> false_admissions: 0, multi_condition_bucket_warning: true`,

  openai: `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.eutecticx.com/v1",
  apiKey: process.env.EUTECTICX_API_KEY
});

const stream = await client.chat.completions.create({
  model: "eutecticx-materials-v1",
  stream: true,
  messages: [
    {
      role: "user",
      content: "Filter UL94 V-0 PC grades at 1.6 mm and explain halogen-free char formation."
    }
  ]
});`
};

interface InteractiveWorkbenchProps {
  lang: Lang;
}

export function InteractiveWorkbench({ lang }: InteractiveWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<TabId>("copilot");
  const [codeTab, setCodeTab] = useState<CodeTab>("mcp");
  const [copied, setCopied] = useState(false);

  const wb = COPY.workbench;

  const badgeClass = (tone: "ok" | "warn" | "err" | "accent" | "neutral") => {
    if (tone === "ok") return "badge badge-ok";
    if (tone === "warn") return "badge badge-warn";
    if (tone === "err") return "badge badge-err";
    if (tone === "accent") return "badge badge-accent";
    return "badge";
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(CODE_SNIPPETS[codeTab]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="workbench" className="workbench-shell" role="region" aria-label="Interactive Workbench">
      <div className="workbench-topbar">
        <div className="workbench-dots">
          <span className="wb-dot active" />
          <span className="wb-dot" />
          <span className="wb-dot" />
          <span className="mono" style={{ fontSize: "11px", color: "var(--ink-3)", marginLeft: "6px" }}>
            {wb.statusLabel[lang]}
          </span>
        </div>

        <div className="workbench-tabs" role="tablist">
          {wb.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`wb-tab${activeTab === tab.id ? " active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="wb-tab-tag">{tab.tag}</span>
              <span>{tab[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="workbench-body">
        {activeTab === "copilot" && (
          <>
            <div className="wb-query-bar">
              <div className="wb-query-text">{wb.copilot.query[lang]}</div>
              <div className="wb-meta-badges">
                {wb.copilot.badges.map((b) => (
                  <span key={b.en} className={badgeClass(b.tone)}>
                    {b[lang]}
                  </span>
                ))}
              </div>
            </div>

            <div className="wb-grid-2">
              <div className="wb-panel">
                <div className="wb-panel-title">
                  <span>{wb.copilot.synthesisTitle[lang]}</span>
                  <span className="badge badge-ok">VERIFIED</span>
                </div>
                <p className="wb-answer-p">
                  {wb.copilot.p1[lang]}
                  <span className="wb-cite">[S1 · p.4]</span>
                </p>
                <p className="wb-answer-p" style={{ marginBottom: 0 }}>
                  {wb.copilot.p2[lang]}
                  <span className="wb-cite">[S2 · p.7]</span>
                </p>
              </div>

              <div className="wb-panel">
                <div className="wb-panel-title">
                  <span>{wb.copilot.sourcesTitle[lang]}</span>
                  <span className="mono">EN ↔ ZH</span>
                </div>
                <div className="wb-source-list">
                  {wb.copilot.sources.map((src) => (
                    <div key={src.id} className="wb-source-item">
                      <div className="wb-source-head">
                        <strong>{src.id}</strong>
                        <span>{src.lang}</span>
                      </div>
                      <div style={{ color: "var(--ink-2)" }}>
                        {lang === "en" ? src.textEn : src.textZh}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "kb" && (
          <>
            <div className="wb-query-bar">
              <div className="wb-query-text">{wb.kb.query[lang]}</div>
              <div className="wb-meta-badges">
                {wb.kb.badges.map((b) => (
                  <span key={b.en} className={badgeClass(b.tone)}>
                    {b[lang]}
                  </span>
                ))}
              </div>
            </div>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    {wb.kb.headers[lang].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {wb.kb.rows.map((row) => (
                    <tr key={`${row.grade}-${row.cell}`}>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {row.grade}
                      </td>
                      <td>{lang === "en" ? row.propEn : row.propZh}</td>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {row.val}
                      </td>
                      <td className="mono" style={{ fontSize: "12px", color: "var(--ink-2)" }}>
                        {row.cond}
                      </td>
                      <td className="mono" style={{ fontSize: "12px" }}>
                        {row.cell}
                      </td>
                      <td>
                        <span className={badgeClass(row.tone)}>
                          {lang === "en" ? row.statusEn : row.statusZh}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="wb-notice">
              <span>{lang === "en" ? wb.kb.noticeEn : wb.kb.noticeZh}</span>
              <span className="badge badge-ok">v_searchable_properties</span>
            </div>
          </>
        )}

        {activeTab === "doe" && (
          <>
            <div className="wb-query-bar">
              <div className="wb-query-text">{wb.doe.query[lang]}</div>
              <div className="wb-meta-badges">
                {wb.doe.badges.map((b) => (
                  <span key={b.en} className={badgeClass(b.tone)}>
                    {b[lang]}
                  </span>
                ))}
              </div>
            </div>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    {wb.doe.headers[lang].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {wb.doe.rows.map((row) => (
                    <tr key={row.run}>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {row.run}
                      </td>
                      <td className="mono">{row.m}</td>
                      <td className="mono">{row.fr}</td>
                      <td className="mono">{row.t}</td>
                      <td className="mono">{row.temp}</td>
                      <td>
                        <span className="badge badge-ok">
                          {lang === "en" ? row.checkEn : row.checkZh}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="wb-notice">
              <span>{lang === "en" ? wb.doe.noticeEn : wb.doe.noticeZh}</span>
              <span className="badge badge-warn">4 Zero-LLM Guards</span>
            </div>
          </>
        )}

        {activeTab === "mcp" && (
          <>
            <div className="wb-query-bar">
              <div className="wb-query-text">{wb.mcp.query[lang]}</div>
              <div className="wb-meta-badges">
                {wb.mcp.badges.map((b) => (
                  <span key={b.en} className={badgeClass(b.tone)}>
                    {b[lang]}
                  </span>
                ))}
              </div>
            </div>

            <div className="code-block-wrap">
              <div className="code-block-bar">
                <div className="code-tab-group">
                  <button
                    type="button"
                    className={`code-tab${codeTab === "mcp" ? " active" : ""}`}
                    onClick={() => setCodeTab("mcp")}
                  >
                    MCP HTTP
                  </button>
                  <button
                    type="button"
                    className={`code-tab${codeTab === "rest" ? " active" : ""}`}
                    onClick={() => setCodeTab("rest")}
                  >
                    REST API
                  </button>
                  <button
                    type="button"
                    className={`code-tab${codeTab === "openai" ? " active" : ""}`}
                    onClick={() => setCodeTab("openai")}
                  >
                    OpenAI /v1
                  </button>
                </div>

                <button type="button" className="code-tab active" onClick={handleCopyCode}>
                  {copied ? (lang === "en" ? "Copied" : "已复制") : lang === "en" ? "Copy" : "复制"}
                </button>
              </div>
              <pre className="code-pre">
                <code>{CODE_SNIPPETS[codeTab]}</code>
              </pre>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
