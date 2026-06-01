import { useState } from "react";

// ─── DESIGN TOKENS ─────────────────────────────────────────────────
const DARK = {
  bg: "#0A0E17", surface: "#111827", surfaceAlt: "#1A2332", surfaceHi: "#202B3D",
  border: "#1E293B", borderHi: "#2A3850", borderActive: "#3B82F6",
  accent: "#3B82F6", accentGlow: "rgba(59,130,246,0.15)", accentSoft: "#1E3A5F",
  purple: "#8B5CF6", purpleSoft: "#2A1F44", cyan: "#06B6D4",
  success: "#10B981", warning: "#F59E0B", danger: "#EF4444",
  text: "#F1F5F9", textMuted: "#94A3B8", textDim: "#64748B", white: "#FFFFFF",
};
const LIGHT = {
  bg: "#F5F7FB", surface: "#FFFFFF", surfaceAlt: "#F1F5F9", surfaceHi: "#E2E8F0",
  border: "#E2E8F0", borderHi: "#CBD5E1", borderActive: "#3B82F6",
  accent: "#3B82F6", accentGlow: "rgba(59,130,246,0.18)", accentSoft: "#DBEAFE",
  purple: "#8B5CF6", purpleSoft: "#EDE9FE", cyan: "#0891B2",
  success: "#059669", warning: "#D97706", danger: "#DC2626",
  text: "#0F172A", textMuted: "#475569", textDim: "#64748B", white: "#FFFFFF",
};
const prefersLight = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
const COLORS = {
  ...(prefersLight ? LIGHT : DARK),
  tag: { transaction: "#8B5CF6", identification: "#06B6D4", supporting: "#F59E0B", authority: "#EC4899", license: "#10B981" },
};

const font = "'Instrument Sans', 'SF Pro Display', -apple-system, sans-serif";
const mono = "'JetBrains Mono', 'Fira Code', monospace";

// ─── PRIMITIVES ────────────────────────────────────────────────────
function Badge({ color, children }) {
  return (
    <span style={{
      display: "inline-block", padding: "2px 10px", borderRadius: 20,
      background: color + "22", color, fontSize: 11, fontWeight: 600,
      letterSpacing: "0.03em", textTransform: "uppercase",
      border: `1px solid ${color}33`,
    }}>{children}</span>
  );
}

function StatusChip({ status }) {
  const map = { Draft: COLORS.warning, Published: COLORS.success, Testing: COLORS.accent, Archived: COLORS.textDim, Active: COLORS.success, Structured: COLORS.accent, Unstructured: COLORS.purple };
  return <Badge color={map[status] || COLORS.textDim}>{status}</Badge>;
}

function Card({ children, style, onClick, hoverable, active }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: COLORS.surface,
        border: `1px solid ${active ? COLORS.borderActive : (hov && hoverable ? COLORS.borderActive : COLORS.border)}`,
        borderRadius: 12, padding: 20, transition: "all 0.2s",
        cursor: hoverable ? "pointer" : "default",
        boxShadow: (hov && hoverable) || active ? `0 0 24px ${COLORS.accentGlow}` : "none",
        ...style,
      }}
    >{children}</div>
  );
}

function SectionTitle({ children, sub, right }) {
  return (
    <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
      <div>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: COLORS.text, letterSpacing: "-0.01em" }}>{children}</h3>
        {sub && <p style={{ margin: "4px 0 0", fontSize: 12, color: COLORS.textDim }}>{sub}</p>}
      </div>
      {right}
    </div>
  );
}

function InputField({ label, placeholder, value, type = "text", small, options }) {
  return (
    <div style={{ marginBottom: small ? 10 : 14 }}>
      {label && <label style={{ display: "block", fontSize: 11, color: COLORS.textDim, marginBottom: 5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>}
      {type === "textarea" ? (
        <textarea placeholder={placeholder} defaultValue={value} rows={3} style={{
          width: "100%", boxSizing: "border-box", background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
          borderRadius: 8, padding: "10px 12px", color: COLORS.text, fontSize: 13, fontFamily: font,
          resize: "vertical", outline: "none",
        }} />
      ) : type === "select" ? (
        <select defaultValue={value} style={{
          width: "100%", boxSizing: "border-box", background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
          borderRadius: 8, padding: "10px 12px", color: COLORS.text, fontSize: 13, fontFamily: font, outline: "none",
        }}>
          {(options || (placeholder || "").split(",")).map((o, i) => <option key={i}>{(o + "").trim()}</option>)}
        </select>
      ) : (
        <input type={type} placeholder={placeholder} defaultValue={value} style={{
          width: "100%", boxSizing: "border-box", background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
          borderRadius: 8, padding: "10px 12px", color: COLORS.text, fontSize: 13, fontFamily: font, outline: "none",
        }} />
      )}
    </div>
  );
}

function Btn({ children, primary, ghost, danger, small, onClick, style: sx, disabled }) {
  const [hov, setHov] = useState(false);
  const bg = primary
    ? (hov ? "#2563EB" : COLORS.accent)
    : danger
      ? (hov ? "#DC2626" : "transparent")
      : ghost
        ? "transparent"
        : (hov ? COLORS.surfaceHi : COLORS.surfaceAlt);
  const color = primary ? "#fff" : danger ? COLORS.danger : COLORS.text;
  return (
    <button onClick={onClick} disabled={disabled} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      padding: small ? "6px 12px" : "9px 18px", borderRadius: 8,
      border: primary ? "none" : `1px solid ${danger ? COLORS.danger + "55" : COLORS.border}`,
      background: bg, color, fontSize: small ? 12 : 13, fontWeight: 600,
      cursor: disabled ? "not-allowed" : "pointer", transition: "all 0.15s", fontFamily: font,
      opacity: disabled ? 0.4 : 1, ...sx,
    }}>{children}</button>
  );
}

function Table({ columns, rows, onRow }) {
  return (
    <div style={{ borderRadius: 10, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr>{columns.map((c, i) => (
            <th key={i} style={{
              textAlign: "left", padding: "10px 14px", background: COLORS.surfaceAlt,
              color: COLORS.textDim, fontSize: 11, fontWeight: 700, textTransform: "uppercase",
              letterSpacing: "0.05em", borderBottom: `1px solid ${COLORS.border}`,
            }}>{c}</th>
          ))}</tr>
        </thead>
        <tbody>{rows.map((r, ri) => (
          <tr key={ri}
            onClick={() => onRow && onRow(ri)}
            style={{ borderBottom: ri < rows.length - 1 ? `1px solid ${COLORS.border}` : "none", cursor: onRow ? "pointer" : "default" }}
            onMouseEnter={(e) => onRow && (e.currentTarget.style.background = COLORS.surfaceAlt)}
            onMouseLeave={(e) => onRow && (e.currentTarget.style.background = "transparent")}>
            {r.map((cell, ci) => (
              <td key={ci} style={{ padding: "12px 14px", color: COLORS.text }}>{cell}</td>
            ))}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function DocCatBadge({ cat }) {
  const m = {
    Transaction: COLORS.tag.transaction,
    Identification: COLORS.tag.identification,
    Supporting: COLORS.tag.supporting,
    Authority: COLORS.tag.authority,
    License: COLORS.tag.license,
  };
  return <Badge color={m[cat] || COLORS.textDim}>{cat}</Badge>;
}

function StepHeader({ title, sub, crumbs, right }) {
  return (
    <div style={{ marginBottom: 22 }}>
      {crumbs && (
        <div style={{ fontSize: 11, color: COLORS.textDim, marginBottom: 8, letterSpacing: "0.04em", textTransform: "uppercase" }}>
          {crumbs.map((c, i) => (
            <span key={i}>
              {i > 0 && <span style={{ margin: "0 8px", color: COLORS.borderHi }}>›</span>}
              <span style={{ color: i === crumbs.length - 1 ? COLORS.textMuted : COLORS.textDim }}>{c}</span>
            </span>
          ))}
        </div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, color: COLORS.text, fontWeight: 700, letterSpacing: "-0.01em" }}>{title}</h2>
          {sub && <p style={{ margin: "4px 0 0", color: COLORS.textDim, fontSize: 13 }}>{sub}</p>}
        </div>
        {right && <div style={{ display: "flex", gap: 10 }}>{right}</div>}
      </div>
    </div>
  );
}

function FlowStepper({ steps, current, onJump }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 0, padding: "10px 4px", marginBottom: 22,
      background: COLORS.surface, borderRadius: 12, border: `1px solid ${COLORS.border}`,
    }}>
      {steps.map((s, i) => {
        const active = i === current;
        const done = i < current;
        return (
          <div key={i} style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <div onClick={() => onJump && onJump(i)} style={{
              flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "8px 12px",
              cursor: "pointer", borderRadius: 8,
              background: active ? COLORS.accentSoft : "transparent",
            }}>
              <span style={{
                width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700,
                background: active ? COLORS.accent : done ? COLORS.success + "33" : COLORS.surfaceAlt,
                color: active ? "#fff" : done ? COLORS.success : COLORS.textDim,
                border: active ? "none" : `1px solid ${COLORS.border}`,
              }}>{done ? "✓" : i + 1}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: active ? 700 : 600, color: active ? COLORS.text : done ? COLORS.textMuted : COLORS.textDim }}>{s.label}</div>
                {s.sub && <div style={{ fontSize: 10, color: COLORS.textDim }}>{s.sub}</div>}
              </div>
            </div>
            {i < steps.length - 1 && <span style={{ width: 12, height: 1, background: COLORS.border }} />}
          </div>
        );
      })}
    </div>
  );
}

function FooterBar({ onBack, onNext, nextLabel = "Next →", backDisabled, hideBack, top }) {
  return (
    <div style={top ? {
      display: "flex", justifyContent: "space-between", alignItems: "center",
      marginBottom: 18, padding: "10px 14px", borderRadius: 10,
      background: COLORS.surface, border: `1px solid ${COLORS.border}`,
    } : {
      display: "flex", justifyContent: "space-between", alignItems: "center",
      marginTop: 24, paddingTop: 18, borderTop: `1px solid ${COLORS.border}`,
    }}>
      {hideBack ? <span /> : <Btn onClick={onBack} disabled={backDisabled}>← Back</Btn>}
      <div style={{ display: "flex", gap: 10 }}>
        <Btn>Save Draft</Btn>
        <Btn primary onClick={onNext}>{nextLabel}</Btn>
      </div>
    </div>
  );
}

// Anchor section used by the Document Editor single-page layout
function AnchorNav({ sections, active, onJump }) {
  return (
    <div style={{ position: "sticky", top: 0 }}>
      <div style={{ fontSize: 10, color: COLORS.textDim, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>On this page</div>
      {sections.map((s, i) => (
        <div key={i} onClick={() => onJump(i)} style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "8px 12px", borderRadius: 8, cursor: "pointer", marginBottom: 2,
          background: active === i ? COLORS.accentSoft : "transparent",
          borderLeft: `3px solid ${active === i ? COLORS.accent : "transparent"}`,
        }}>
          <span style={{ fontFamily: mono, fontSize: 10, color: COLORS.textDim, width: 16 }}>{String(i + 1).padStart(2, "0")}</span>
          <span style={{ fontSize: 12, fontWeight: active === i ? 700 : 500, color: active === i ? COLORS.text : COLORS.textMuted }}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── MOCK STATE ────────────────────────────────────────────────────
const MOCK_DOCS = [
  { id: "d1", name: "Vehicle Registration Application", code: "RTA-VRA-001", type: "Structured", category: "Transaction", fields: 18, templates: 3, tags: ["RTA", "Transaction Form"], status: "Active", updated: "Apr 02, 2026" },
  { id: "d2", name: "Emirates ID", code: "GOV-EID-01", type: "Structured", category: "Identification", fields: 14, templates: 2, tags: ["GOV", "Identity"], status: "Active", updated: "Mar 28, 2026" },
  { id: "d3", name: "UAE Passport", code: "GOV-PP-UAE", type: "Structured", category: "Identification", fields: 12, templates: 2, tags: ["GOV", "Identity"], status: "Active", updated: "Mar 28, 2026" },
  { id: "d4", name: "Commercial License", code: "DED-CL-001", type: "Structured", category: "License", fields: 10, templates: 1, tags: ["DED", "Business"], status: "Active", updated: "Mar 22, 2026" },
  { id: "d5", name: "Power of Attorney", code: "LEG-POA-01", type: "Unstructured", category: "Authority", fields: 8, templates: 1, tags: ["Legal"], status: "Active", updated: "Mar 18, 2026" },
  { id: "d6", name: "NOC Letter", code: "GEN-NOC-01", type: "Unstructured", category: "Supporting", fields: 5, templates: 1, tags: ["NOC"], status: "Draft", updated: "Mar 14, 2026" },
  { id: "d7", name: "Insurance Certificate", code: "INS-CRT-01", type: "Structured", category: "Supporting", fields: 9, templates: 1, tags: ["Insurance"], status: "Active", updated: "Mar 10, 2026" },
];

const MOCK_TRANSACTIONS = [
  { id: "t1", name: "Vehicle Registration Transfer", code: "RTA-VRT-001", primary: "Vehicle Registration Application", status: "Published", updated: "Apr 03, 2026" },
  { id: "t2", name: "Trade License Renewal", code: "DED-TLR-001", primary: "Commercial License", status: "Testing", updated: "Mar 30, 2026" },
  { id: "t3", name: "Property Title Deed Transfer", code: "DLD-PTD-001", primary: "—", status: "Draft", updated: "Mar 26, 2026" },
];

// ════════════════════════════════════════════════════════════════════
// DOCUMENTS WORKSPACE
// ════════════════════════════════════════════════════════════════════

// D1 — Documents Dashboard
function DocumentsDashboard({ openDoc }) {
  const [filter, setFilter] = useState("All");
  return (
    <div>
      <StepHeader
        title="Documents"
        sub="Reusable document assets — define once, reuse across transactions"
        right={<>
          <Btn small>Import</Btn>
          <Btn primary onClick={() => openDoc("new")}>＋ New Document</Btn>
        </>}
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Total Documents", value: MOCK_DOCS.length, color: COLORS.accent },
          { label: "Active", value: MOCK_DOCS.filter(d => d.status === "Active").length, color: COLORS.success },
          { label: "Drafts", value: MOCK_DOCS.filter(d => d.status === "Draft").length, color: COLORS.warning },
          { label: "Templates", value: MOCK_DOCS.reduce((a, d) => a + d.templates, 0), color: COLORS.purple },
        ].map((s, i) => (
          <Card key={i} style={{ padding: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.textDim, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color, marginTop: 4 }}>{s.value}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center" }}>
        <input placeholder="🔎  Search documents by name, tag, or code…" style={{
          flex: 1, background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
          borderRadius: 8, padding: "10px 14px", color: COLORS.text, fontSize: 13, fontFamily: font, outline: "none",
        }} />
        {["All", "Transaction", "Identification", "License", "Authority", "Supporting"].map((f) => (
          <Btn key={f} small onClick={() => setFilter(f)}
            style={f === filter ? { background: COLORS.accentSoft, color: COLORS.accent, borderColor: COLORS.accent } : {}}>{f}</Btn>
        ))}
      </div>

      <Table
        columns={["Document", "Code", "Type", "Category", "Templates", "Fields", "Status", "Actions"]}
        rows={MOCK_DOCS.filter(d => filter === "All" || d.category === filter).map((d) => [
          <span style={{ fontWeight: 600 }}>{d.name}</span>,
          <span style={{ fontFamily: mono, fontSize: 12, color: COLORS.textDim }}>{d.code}</span>,
          <StatusChip status={d.type} />,
          <DocCatBadge cat={d.category} />,
          <span style={{ fontFamily: mono, fontSize: 12 }}>{d.templates}</span>,
          <span style={{ fontFamily: mono, fontSize: 12 }}>{d.fields}</span>,
          <StatusChip status={d.status} />,
          <div style={{ display: "flex", gap: 6 }} onClick={(e) => e.stopPropagation()}>
            <Btn small onClick={() => openDoc(d.id)}>Edit</Btn>
            <Btn small>Clone</Btn>
          </div>,
        ])}
        onRow={() => openDoc("d1")}
      />
    </div>
  );
}

// D2 — Document Editor (SINGLE PAGE — all sections floating top to bottom)
const DOC_STEPS = [
  { label: "Definition", sub: "Basic + Settings" },
  { label: "Metadata", sub: "Fields" },
  { label: "Templates", sub: "Layouts / Zones" },
  { label: "Tagging", sub: "Discovery" },
];

function DocumentEditor({ onBack, openTemplate }) {
  const [step, setStep] = useState(0);
  const [selectedField, setSelectedField] = useState(0);

  const fields = [
    { name: "applicant_name_ar", display: "Applicant Name (AR)", type: "Text", identifier: false, label: false, hidden: false },
    { name: "applicant_name_en", display: "Applicant Name (EN)", type: "Text", identifier: false, label: true, hidden: false },
    { name: "trx_id", display: "Transaction ID", type: "Text", identifier: true, label: false, hidden: false },
    { name: "trx_date", display: "Transaction Date", type: "Date", identifier: false, label: false, hidden: false },
    { name: "vehicle_plate", display: "Vehicle Plate", type: "Text", identifier: false, label: false, hidden: false },
    { name: "chassis_number", display: "Chassis Number", type: "Text", identifier: false, label: false, hidden: false },
    { name: "transaction_type_code", display: "Transaction Type Code", type: "Text", identifier: true, label: false, hidden: true },
  ];

  const templates = [
    { id: "tpl1", name: "RTA Form — 2024 Layout", type: "Structured", pages: 2, zones: 18, status: "Active", updated: "Apr 02, 2026" },
    { id: "tpl2", name: "RTA Form — 2026 Bilingual", type: "Structured", pages: 2, zones: 18, status: "Active", updated: "Mar 28, 2026" },
    { id: "tpl3", name: "Legacy Scan Layout", type: "Structured", pages: 1, zones: 12, status: "Draft", updated: "Mar 10, 2026" },
  ];

  const tags = [
    { name: "RTA Form", type: "Class Match", condition: "AI Class = vehicle_application", status: "Active" },
    { name: "Transaction Form", type: "Field Match", condition: "transaction_type_code starts with VRT", status: "Active" },
    { name: "Bilingual", type: "Static", condition: "Always", status: "Active" },
  ];

  return (
    <div>
      <StepHeader
        crumbs={["Documents", "Vehicle Registration Application"]}
        title="Editing — Vehicle Registration Application"
        sub="Edit any tab freely. Click a step in the flow above to navigate."
        right={<>
          <Btn small onClick={onBack}>← Back to list</Btn>
          <Btn small>Clone Document</Btn>
        </>}
      />

      <FlowStepper steps={DOC_STEPS} current={step} onJump={setStep} />
      <FooterBar
        top
        onBack={step === 0 ? onBack : () => setStep(step - 1)}
        onNext={step === DOC_STEPS.length - 1 ? onBack : () => setStep(step + 1)}
        nextLabel={step === DOC_STEPS.length - 1 ? "Save & Close ✓" : "Next →"}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {step === 0 && <>
          {/* DEFINITION = Basic Info + Settings */}
          <Card>
            <SectionTitle sub="How the document is identified across the system">Basic Info</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <InputField label="Document Name" value="Vehicle Registration Application" small />
              <InputField label="Document Code" value="RTA-VRA-001" small />
              <InputField label="Category" type="select" options={["Transaction", "Identification", "License", "Authority", "Supporting"]} value="Transaction" small />
              <InputField label="Document Type" type="select" options={["Structured", "Unstructured"]} value="Structured" small />
              <InputField label="Owner" value="Raef Eid" small />
              <InputField label="Status" type="select" options={["Draft", "Active", "Archived"]} value="Active" small />
            </div>
            <InputField label="Description" type="textarea" value="Official RTA application form for vehicle ownership transfer. Bilingual (Arabic + English)." small />
          </Card>
          <Card>
            <SectionTitle sub="Advanced behavior, language, versioning and retention">Settings</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <InputField label="Primary Language" type="select" options={["Arabic + English", "English", "Arabic"]} small />
              <InputField label="Retention" type="select" options={["Default (7 years)", "1 year", "5 years", "10 years"]} small />
              <InputField label="Version" value="v2.4" small />
              <InputField label="Effective Date" value="2026-01-01" small />
            </div>
          </Card>
        </>}

        {step === 1 && <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 16 }}>
          {/* LEFT — Fields table */}
          <Card style={{ padding: 0 }}>
            <div style={{ padding: "18px 22px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, color: COLORS.text }}>Document Fields</div>
                <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 4 }}>Click any field to edit metadata</div>
              </div>
              <Btn small primary>＋ Add Field</Btn>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: COLORS.surfaceAlt }}>
                  {["#", "Tag", "Display Name", "OCR Type", "Identifier", "Label", "Hidden"].map((c, i) => (
                    <th key={i} style={{ textAlign: "left", padding: "10px 14px", color: COLORS.textDim, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: `1px solid ${COLORS.border}` }}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fields.map((fld, i) => {
                  const sel = selectedField === i;
                  return (
                    <tr key={i} onClick={() => setSelectedField(i)} style={{
                      borderBottom: i < fields.length - 1 ? `1px solid ${COLORS.border}` : "none",
                      background: sel ? COLORS.accentSoft : "transparent", cursor: "pointer",
                    }}>
                      <td style={{ padding: "12px 14px", fontFamily: mono, fontSize: 11, color: COLORS.textDim }}>{String(i + 1).padStart(2, "0")}</td>
                      <td style={{ padding: "12px 14px", fontFamily: mono, fontSize: 12, color: COLORS.accent }}>{fld.name}</td>
                      <td style={{ padding: "12px 14px", fontWeight: 600 }}>{fld.display}</td>
                      <td style={{ padding: "12px 14px" }}><Badge color={COLORS.textMuted}>{fld.type}</Badge></td>
                      <td style={{ padding: "12px 14px", color: COLORS.success }}>{fld.identifier ? "✓" : ""}</td>
                      <td style={{ padding: "12px 14px", color: COLORS.success }}>{fld.label ? "✓" : ""}</td>
                      <td style={{ padding: "12px 14px", color: COLORS.textDim }}>{fld.hidden ? "✓" : ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>

          {/* RIGHT — Field Detail */}
          <Card>
            <div style={{ fontWeight: 800, fontSize: 17, color: COLORS.text }}>Field Detail</div>
            <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 4, marginBottom: 16 }}>Editing: <span style={{ color: COLORS.accent, fontFamily: mono }}>{fields[selectedField].name}</span></div>
            <InputField label="Display Name" value={fields[selectedField].display} small />
            <InputField label="Field Tag (Machine Name)" value={fields[selectedField].name} small />
            <InputField label="OCR Type" type="select" options={["Text", "Date", "Number", "Barcode"]} value={fields[selectedField].type} small />
            <InputField label="Order" value={String(selectedField + 1)} small />
            <InputField label="Notes (Optional)" type="textarea" placeholder="Hints for downstream interpretation…" small />

            <div style={{ marginTop: 14, padding: 14, background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10 }}>
              <div style={{ fontSize: 10, color: COLORS.textDim, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", textAlign: "center", marginBottom: 12 }}>Field Flags</div>
              {[
                { k: "identifier", t: "Identifier", s: "Used to identify the document", v: fields[selectedField].identifier },
                { k: "label", t: "Label", s: "Human-friendly description field", v: fields[selectedField].label },
                { k: "hidden", t: "Hidden", s: "Not shown in downstream UIs", v: fields[selectedField].hidden },
              ].map((flag, i) => (
                <div key={flag.k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderTop: i ? `1px solid ${COLORS.border}` : "none" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>{flag.t}</div>
                    <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>{flag.s}</div>
                  </div>
                  <div style={{
                    width: 34, height: 18, borderRadius: 10, background: flag.v ? COLORS.accent : COLORS.surfaceHi,
                    position: "relative", cursor: "pointer", border: `1px solid ${COLORS.border}`,
                  }}>
                    <div style={{ position: "absolute", top: 1, left: flag.v ? 17 : 1, width: 14, height: 14, borderRadius: "50%", background: "#fff", transition: "left 0.15s" }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14, padding: 14, background: COLORS.purpleSoft, border: `1px solid ${COLORS.purple}44`, borderRadius: 10 }}>
              <div style={{ fontSize: 10, color: COLORS.purple, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>ℹ Transaction roles live in the transaction flow</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted, lineHeight: 1.55 }}>Party 1, Party 2, and Transaction-ID mapping are configured per transaction so this document can be reused anywhere.</div>
            </div>
          </Card>
        </div>}

        {step === 2 && <>
          {/* TEMPLATES */}
          <Card style={{ padding: 0 }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
              <SectionTitle
                sub="A single document can have multiple templates (layouts / variants). Each template defines its own zones or prompt."
                right={<Btn small primary>＋ New Template</Btn>}>
                Templates
              </SectionTitle>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, padding: 20 }}>
              {templates.map((t) => (
                <Card key={t.id} hoverable style={{ padding: 14 }} onClick={() => openTemplate(t.id)}>
                  <div style={{
                    aspectRatio: "1 / 1.2", background: "linear-gradient(180deg, #F8FAFC, #CBD5E1)",
                    borderRadius: 6, marginBottom: 10, padding: 12, position: "relative",
                  }}>
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div key={i} style={{ height: 4, background: "#64748B55", width: `${40 + (i * 9) % 55}%`, borderRadius: 1, marginBottom: 6 }} />
                    ))}
                    <div style={{ position: "absolute", inset: "38% 14% 34% 14%", border: `2px dashed ${COLORS.accent}`, borderRadius: 3, background: COLORS.accent + "22" }} />
                    <div style={{ position: "absolute", top: 8, right: 8 }}>
                      <StatusChip status={t.status} />
                    </div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 4, display: "flex", gap: 8 }}>
                    <span>{t.pages} pages</span><span>·</span><span>{t.zones} zones</span>
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                    <Btn small primary style={{ flex: 1 }}>Open</Btn>
                    <Btn small>Clone</Btn>
                  </div>
                </Card>
              ))}
              <Card hoverable style={{
                padding: 14, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                border: `2px dashed ${COLORS.border}`, background: "transparent", minHeight: 200,
              }}>
                <div style={{ fontSize: 32, color: COLORS.accent }}>＋</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text, marginTop: 6 }}>New Template</div>
                <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 3 }}>Structured or Unstructured</div>
              </Card>
            </div>
          </Card>
        </>}

        {step === 3 && <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 16 }}>
          {/* LEFT — Tags list + Composer */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Card>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <div style={{ fontWeight: 800, fontSize: 17, color: COLORS.text }}>Tags</div>
                <Btn small primary>＋ Add Tag</Btn>
              </div>
              <div style={{ fontSize: 12, color: COLORS.textDim, marginBottom: 14 }}>Each tag can be static or driven by a single readable condition</div>
              {tags.map((t, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "14px 0", borderTop: i ? `1px solid ${COLORS.border}` : "none",
                }}>
                  <div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ fontWeight: 700, fontSize: 14, color: COLORS.text }}>{t.name}</span>
                      <Badge color={COLORS.purple}>{t.type.toUpperCase()}</Badge>
                    </div>
                    <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 6, fontFamily: mono }}>{t.condition}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <StatusChip status={t.status} />
                    <Btn small>Edit</Btn>
                  </div>
                </div>
              ))}
            </Card>

            <Card>
              <div style={{ fontWeight: 800, fontSize: 17, color: COLORS.text, textAlign: "center" }}>Tag Composer</div>
              <div style={{ fontSize: 12, color: COLORS.textDim, textAlign: "center", marginTop: 4, marginBottom: 16 }}>Add a new tag with a single readable condition</div>
              <InputField label="Tag Name" placeholder="e.g. RTA Form" small />
              <InputField label="Condition Source" type="select" options={["AI Class Type", "Field Match", "Static"]} small />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                <InputField label="Field" type="select" options={["transaction_type_code", "applicant_name_en", "trx_id"]} small />
                <InputField label="Operator" type="select" options={["equals", "starts with", "contains", "regex"]} small />
                <InputField label="Value" placeholder="VRT" small />
              </div>
              <div style={{ display: "flex", justifyContent: "center", marginTop: 12 }}>
                <Btn small primary>Save Tag</Btn>
              </div>
            </Card>
          </div>

          {/* RIGHT — Tag Preview */}
          <Card>
            <div style={{ fontWeight: 800, fontSize: 17, color: COLORS.text }}>Tag Preview</div>
            <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 4, marginBottom: 14 }}>Live preview based on a sample</div>
            <div style={{
              background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10,
              padding: 18, textAlign: "center",
            }}>
              <div style={{ fontSize: 11, color: COLORS.textDim, fontFamily: mono, marginBottom: 14 }}>SAMPLE: vehicle_app_001.pdf</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                <Badge color={COLORS.purple}>TRANSACTION</Badge>
                <Badge color={COLORS.accent}>RTA FORM</Badge>
                <Badge color={COLORS.success}>BILINGUAL</Badge>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>
              <Btn small>Run Tag Preview on Sample</Btn>
            </div>
          </Card>
        </div>}
      </div>

    </div>
  );
}

// D3 — Template Editor (Structured = OCR Zones; Unstructured = LLM Prompt)
function TemplateEditor({ onBack, templateMode = "Structured" }) {
  const [mode, setMode] = useState(templateMode);
  const [zones] = useState([
    { id: 1, name: "applicant_name_ar", x: 12, y: 18, w: 38, h: 6, color: COLORS.accent },
    { id: 2, name: "applicant_name_en", x: 52, y: 18, w: 38, h: 6, color: COLORS.accent },
    { id: 3, name: "trx_id", x: 12, y: 30, w: 30, h: 5, color: COLORS.purple },
    { id: 4, name: "trx_date", x: 50, y: 30, w: 25, h: 5, color: COLORS.cyan },
    { id: 5, name: "vehicle_plate", x: 12, y: 48, w: 36, h: 7, color: COLORS.warning },
    { id: 6, name: "chassis_number", x: 52, y: 48, w: 38, h: 7, color: COLORS.warning },
    { id: 7, name: "transaction_type_code", x: 12, y: 64, w: 25, h: 5, color: COLORS.success },
  ]);
  const [selected, setSelected] = useState(1);

  return (
    <div>
      <StepHeader
        crumbs={["Documents", "Vehicle Registration Application", "Templates", "RTA Form — 2026 Bilingual"]}
        title="Template Editor"
        sub={mode === "Structured"
          ? "Draw OCR zones and map them to the document fields"
          : "Write the LLM extraction prompt and pick which fields to extract"}
        right={<>
          <Btn small onClick={onBack}>← Back</Btn>
          <Btn small>Preview Extraction</Btn>
          <Btn primary>Save Template</Btn>
        </>}
      />

      {/* Mode switcher */}
      <div style={{
        display: "flex", gap: 4, padding: 4, borderRadius: 10, marginBottom: 18,
        background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, width: "fit-content",
      }}>
        {[
          { k: "Structured", l: "Structured · OCR Zones", icon: "▭" },
          { k: "Unstructured", l: "Unstructured · LLM Prompt", icon: "✦" },
        ].map((m) => {
          const active = mode === m.k;
          return (
            <button key={m.k} onClick={() => setMode(m.k)} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "8px 16px",
              borderRadius: 7, border: "none", cursor: "pointer",
              background: active ? COLORS.accent : "transparent",
              color: active ? "#fff" : COLORS.textMuted,
              fontSize: 12, fontWeight: 700, fontFamily: font,
            }}>
              <span>{m.icon}</span><span>{m.l}</span>
            </button>
          );
        })}
      </div>

      {mode === "Structured" ? (
        <div style={{ display: "grid", gridTemplateColumns: "60px 1fr 320px", gap: 14 }}>
          {/* Tools rail */}
          <Card style={{ padding: 8, display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
            {[
              { icon: "▭", t: "Draw zone", active: true },
              { icon: "✋", t: "Pan" },
              { icon: "⤢", t: "Zoom" },
              { icon: "⌖", t: "Auto-detect" },
              { icon: "⊞", t: "Snap grid" },
              { icon: "⟲", t: "Reset" },
            ].map((tool, i) => (
              <div key={i} title={tool.t} style={{
                width: 40, height: 40, borderRadius: 8,
                background: tool.active ? COLORS.accentSoft : "transparent",
                border: `1px solid ${tool.active ? COLORS.accent : COLORS.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: tool.active ? COLORS.accent : COLORS.textMuted, cursor: "pointer", fontSize: 16,
              }}>{tool.icon}</div>
            ))}
          </Card>

          {/* Canvas */}
          <Card style={{ padding: 0, overflow: "hidden" }}>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "10px 14px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.surfaceAlt,
            }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 12, color: COLORS.textMuted }}>
                <span style={{ fontWeight: 700, color: COLORS.text }}>Page 1 of 2</span>
                <span>•</span><span>Zoom 100%</span><span>•</span>
                <span style={{ color: COLORS.success }}>● {zones.length} zones</span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Btn small>＋ Page</Btn>
                <Btn small>Auto-detect zones</Btn>
              </div>
            </div>
            <div style={{
              position: "relative", aspectRatio: "1 / 1.4", margin: 18,
              background: "linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)",
              borderRadius: 6, overflow: "hidden",
              boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            }}>
              <div style={{ position: "absolute", inset: 0, padding: 24 }}>
                <div style={{ height: 14, background: "#1E293B", width: "40%", borderRadius: 3, marginBottom: 18 }} />
                {Array.from({ length: 14 }).map((_, i) => (
                  <div key={i} style={{ height: 6, background: "#94A3B833", width: `${50 + (i * 7) % 45}%`, borderRadius: 2, marginBottom: 9 }} />
                ))}
              </div>
              {zones.map((z) => (
                <div key={z.id}
                  onClick={() => setSelected(z.id)}
                  style={{
                    position: "absolute", left: `${z.x}%`, top: `${z.y}%`,
                    width: `${z.w}%`, height: `${z.h}%`,
                    border: `2px solid ${z.color}`, background: z.color + "22",
                    borderRadius: 3, cursor: "pointer",
                    boxShadow: selected === z.id ? `0 0 0 3px ${z.color}55` : "none",
                  }}>
                  <div style={{
                    position: "absolute", top: -18, left: 0,
                    fontSize: 10, fontFamily: mono, color: z.color,
                    background: COLORS.bg, padding: "1px 6px", borderRadius: 3, whiteSpace: "nowrap",
                    border: `1px solid ${z.color}66`,
                  }}>{z.name}</div>
                  {selected === z.id && [
                    { top: -3, left: -3 }, { top: -3, right: -3 },
                    { bottom: -3, left: -3 }, { bottom: -3, right: -3 },
                  ].map((p, i) => (
                    <div key={i} style={{
                      position: "absolute", width: 6, height: 6, background: z.color,
                      borderRadius: 1, ...p,
                    }} />
                  ))}
                </div>
              ))}
            </div>
          </Card>

          {/* Zone-to-field mapping panel */}
          <Card style={{ padding: 0 }}>
            <div style={{ padding: "12px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
              <SectionTitle sub="Each zone maps to a document field">Zones → Fields</SectionTitle>
            </div>
            <div style={{ maxHeight: 360, overflowY: "auto" }}>
              {zones.map((z, i) => (
                <div key={z.id}
                  onClick={() => setSelected(z.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 14px", cursor: "pointer",
                    background: selected === z.id ? COLORS.accentSoft : "transparent",
                    borderLeft: `3px solid ${selected === z.id ? z.color : "transparent"}`,
                    borderBottom: `1px solid ${COLORS.border}`,
                  }}>
                  <span style={{ fontFamily: mono, fontSize: 10, color: COLORS.textDim, minWidth: 18 }}>{String(i + 1).padStart(2, "0")}</span>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: z.color }} />
                  <span style={{ fontFamily: mono, fontSize: 12, color: COLORS.text, flex: 1 }}>{z.name}</span>
                  <span style={{ fontSize: 10, color: COLORS.textDim }}>mapped</span>
                </div>
              ))}
            </div>
            <div style={{ padding: 12, borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 6 }}>
              <Btn small primary>＋ Add Zone</Btn>
              <Btn small>Duplicate</Btn>
              <Btn small danger>Delete</Btn>
            </div>
          </Card>
        </div>
      ) : (
        // UNSTRUCTURED — LLM PROMPT
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 14 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Card>
              <SectionTitle sub="Describe what the LLM should extract — in business language">Extraction Prompt</SectionTitle>
              <InputField label="System Prompt" type="textarea"
                value="You are an expert at reading Arabic and English legal documents. Extract each field below. Return exact text. If a field is missing, return null." small />
              <InputField label="User Prompt Template" type="textarea"
                value="From the attached Power of Attorney document, extract:\n- Principal full name\n- Agent full name\n- POA scope\n- Expiry date\n- Notary stamp text" />
              <div style={{ display: "flex", gap: 8 }}>
                <Btn small>Insert Field Reference</Btn>
                <Btn small>Insert Example</Btn>
                <Btn small>Test Prompt</Btn>
              </div>
            </Card>

            <Card>
              <SectionTitle sub="Which fields this prompt is expected to return">Prompt Output Fields</SectionTitle>
              {[
                { f: "principal_name", type: "Text", required: true },
                { f: "agent_name", type: "Text", required: true },
                { f: "poa_scope", type: "Text", required: true },
                { f: "expiry_date", type: "Date", required: true },
                { f: "notary_stamp", type: "Text", required: false },
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 4 ? `1px solid ${COLORS.border}` : "none" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontFamily: mono, fontSize: 12, color: COLORS.accent }}>{r.f}</span>
                    <Badge color={COLORS.textMuted}>{r.type}</Badge>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Badge color={r.required ? COLORS.warning : COLORS.textDim}>{r.required ? "Required" : "Optional"}</Badge>
                    <Btn small ghost>Edit</Btn>
                  </div>
                </div>
              ))}
              <Btn small primary style={{ marginTop: 10 }}>＋ Add Output Field</Btn>
            </Card>
          </div>

          <Card style={{ background: COLORS.surfaceAlt }}>
            <SectionTitle sub="Live preview against a sample">Prompt Preview</SectionTitle>
            <div style={{
              padding: 14, background: COLORS.bg, borderRadius: 8, border: `1px solid ${COLORS.border}`,
              fontFamily: mono, fontSize: 11, color: COLORS.success, lineHeight: 1.8, marginBottom: 12,
            }}>
              {'{\n'}
              {'  "principal_name": "محمد أحمد الشامسي",\n'}
              {'  "agent_name": "Ali R. Hassan",\n'}
              {'  "poa_scope": "Vehicle transactions",\n'}
              {'  "expiry_date": "2027-06-30",\n'}
              {'  "notary_stamp": "Dubai Notary #4412"\n'}
              {'}'}
            </div>
            <Btn small primary>Run on Sample</Btn>
          </Card>
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// TRANSACTIONS WORKSPACE  (flow approved in v3 — preserved)
// ════════════════════════════════════════════════════════════════════

function TransactionsDashboard({ openTrx, newTrx }) {
  return (
    <div>
      <StepHeader
        title="Transactions"
        sub="Define business transactions by linking reusable documents and applying rules"
        right={<>
          <Btn small>Import</Btn>
          <Btn primary onClick={newTrx}>＋ New Transaction</Btn>
        </>}
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { l: "Total", v: MOCK_TRANSACTIONS.length, c: COLORS.accent },
          { l: "Published", v: 1, c: COLORS.success },
          { l: "Testing", v: 1, c: COLORS.cyan },
          { l: "Drafts", v: 1, c: COLORS.warning },
        ].map((s, i) => (
          <Card key={i} style={{ padding: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.textDim, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.l}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.c, marginTop: 4 }}>{s.v}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center" }}>
        <input placeholder="🔎  Search transactions…" style={{
          flex: 1, background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
          borderRadius: 8, padding: "10px 14px", color: COLORS.text, fontSize: 13, fontFamily: font, outline: "none",
        }} />
        {["All", "Draft", "Testing", "Published"].map((f, i) => (
          <Btn key={i} small style={i === 0 ? { background: COLORS.accentSoft, color: COLORS.accent, borderColor: COLORS.accent } : {}}>{f}</Btn>
        ))}
      </div>

      <Table
        columns={["Transaction", "Code", "Primary Document", "Status", "Updated", "Actions"]}
        rows={MOCK_TRANSACTIONS.map(t => [
          <span style={{ fontWeight: 600 }}>{t.name}</span>,
          <span style={{ fontFamily: mono, fontSize: 12, color: COLORS.textDim }}>{t.code}</span>,
          t.primary,
          <StatusChip status={t.status} />,
          <span style={{ fontSize: 12, color: COLORS.textDim }}>{t.updated}</span>,
          <div style={{ display: "flex", gap: 6 }} onClick={(e) => e.stopPropagation()}>
            <Btn small onClick={() => openTrx(t.name)}>Open</Btn>
            <Btn small>Clone</Btn>
            <Btn small>Test</Btn>
          </div>,
        ])}
        onRow={(i) => openTrx(MOCK_TRANSACTIONS[i].name)}
      />
    </div>
  );
}

const TRX_STEPS = [
  { label: "Create", sub: "Basics" },
  { label: "Definition", sub: "Form & ID" },
  { label: "Parties", sub: "Roles" },
  { label: "Documents", sub: "Linked" },
  { label: "Rules", sub: "Validation" },
  { label: "Test", sub: "Validate" },
];

function CreateTransaction({ onBack, onNext, onJump, editingName }) {
  const editing = !!editingName;
  return (
    <div>
      <StepHeader
        crumbs={["Transactions", editing ? editingName : "New Transaction", "Basics"]}
        title={editing ? `Editing — ${editingName}` : "Create Transaction"}
        sub={editing ? "Edit any tab freely. Click a step in the flow above to navigate." : "Capture the basic record before defining structure"}
      />
      <FlowStepper current={0} steps={TRX_STEPS} onJump={onJump} />
      <FooterBar top onBack={onBack} onNext={onNext} nextLabel={editing ? "Next →" : "Create & Continue →"} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 18 }}>
        <Card>
          <SectionTitle sub="Core metadata">Basic Information</SectionTitle>
          <InputField label="Transaction Name" placeholder="e.g. Vehicle Registration Transfer" />
          <InputField label="Transaction Code" placeholder="RTA-VRT-001" />
          <InputField label="Description" type="textarea" placeholder="Describe the business use case…" />
          <InputField label="Status" type="select" options={["Draft", "Testing", "Published"]} />
          <InputField label="Owner" value="Raef Eid" />
        </Card>
        <Card style={{ background: COLORS.surfaceAlt }}>
          <SectionTitle sub="The next steps in the transaction flow">What's next</SectionTitle>
          <div style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.8 }}>
            {[
              "Link the primary transaction document",
              "Choose how this transaction is identified",
              "Map field roles for parties & ID",
              "Define Party 1 & Party 2",
              "Attach related reusable documents",
              "Apply rules",
              "Run a test packet",
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 6 }}>
                <span style={{ fontFamily: mono, color: COLORS.accent, fontSize: 12 }}>{String(i + 1).padStart(2, "0")}</span>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function TransactionDefinition({ onBack, onNext, onJump, editingName }) {
  const [method, setMethod] = useState("Field = Value");
  const [showJSON, setShowJSON] = useState(false);
  const conditions = [
    { field: "transaction_type_code", op: "equals", value: "VRT", join: null },
    { field: "document_class", op: "equals", value: "rta_application", join: "AND" },
  ];
  return (
    <div>
      <StepHeader
        crumbs={["Transactions", editingName || "Vehicle Registration Transfer", "Definition"]}
        title={editingName ? `Editing — ${editingName}` : "Definition & Transaction Form"}
        sub="Link the primary document, define how the transaction is recognized, and map field roles"
      />
      <FlowStepper current={1} steps={TRX_STEPS} onJump={onJump} />
      <FooterBar top onBack={onBack} onNext={onNext} nextLabel="Next: Parties →" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <SectionTitle sub="Pick a reusable document from the Documents workspace">Primary Transaction Document</SectionTitle>
          <div style={{
            display: "flex", gap: 14, alignItems: "center", padding: 14,
            background: COLORS.surfaceAlt, borderRadius: 10, border: `1px solid ${COLORS.borderActive}`,
          }}>
            <div style={{
              width: 52, height: 64, borderRadius: 6,
              background: "linear-gradient(180deg, #F8FAFC, #E2E8F0)",
              display: "flex", alignItems: "center", justifyContent: "center", color: "#475569", fontSize: 22,
            }}>📄</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.text }}>Vehicle Registration Application</div>
              <div style={{ fontSize: 12, color: COLORS.textDim, fontFamily: mono }}>RTA-VRA-001 · 18 fields</div>
              <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                <DocCatBadge cat="Transaction" />
                <Badge color={COLORS.textMuted}>RTA</Badge>
              </div>
            </div>
            <Btn small>Change</Btn>
          </div>
        </Card>

        <Card>
          <SectionTitle sub="Choose how the engine recognizes this transaction">Identification Method</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[
              { k: "Field = Value", icon: "≡", desc: "Match a specific field value" },
              { k: "AI Class Type", icon: "✦", desc: "Use the AI class label" },
              { k: "LLM Result", icon: "◈", desc: "Use a structured LLM output" },
            ].map((m) => {
              const active = method === m.k;
              return (
                <div key={m.k} onClick={() => setMethod(m.k)} style={{
                  padding: 12, borderRadius: 10, cursor: "pointer", textAlign: "center",
                  background: active ? COLORS.accentSoft : COLORS.surfaceAlt,
                  border: `1px solid ${active ? COLORS.accent : COLORS.border}`,
                  boxShadow: active ? `0 0 16px ${COLORS.accentGlow}` : "none",
                }}>
                  <div style={{ fontSize: 22, color: active ? COLORS.accent : COLORS.textMuted }}>{m.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 12, marginTop: 4, color: active ? COLORS.text : COLORS.textMuted }}>{m.k}</div>
                  <div style={{ fontSize: 10, color: COLORS.textDim, marginTop: 2 }}>{m.desc}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle
          sub="Build readable conditions. Use AND / OR groups for richer logic."
          right={
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 11, color: COLORS.textDim }}>Advanced JSON</span>
              <div onClick={() => setShowJSON(!showJSON)} style={{
                width: 32, height: 18, borderRadius: 12, padding: 2,
                background: showJSON ? COLORS.accent : COLORS.border, cursor: "pointer", transition: "all 0.2s",
              }}>
                <div style={{
                  width: 14, height: 14, borderRadius: "50%", background: "#fff",
                  transform: showJSON ? "translateX(14px)" : "translateX(0)", transition: "all 0.2s",
                }} />
              </div>
            </div>
          }>Recognition Conditions</SectionTitle>

        {!showJSON ? (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {conditions.map((c, i) => (
                <div key={i}>
                  {c.join && (
                    <div style={{ display: "flex", justifyContent: "center", margin: "4px 0" }}>
                      <span style={{
                        fontSize: 10, fontFamily: mono, fontWeight: 700, padding: "3px 12px",
                        borderRadius: 12, background: COLORS.purpleSoft, color: COLORS.purple,
                        border: `1px solid ${COLORS.purple}55`,
                      }}>{c.join}</span>
                    </div>
                  )}
                  <div style={{
                    display: "grid", gridTemplateColumns: "auto 1fr 1fr 1fr auto",
                    gap: 8, alignItems: "center", padding: 12,
                    background: COLORS.surfaceAlt, borderRadius: 10, border: `1px solid ${COLORS.border}`,
                  }}>
                    <div style={{ width: 26, height: 26, borderRadius: 6, background: COLORS.accentSoft, color: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontSize: 11, fontWeight: 700 }}>{i + 1}</div>
                    <select defaultValue={c.field} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.accent, fontSize: 12, fontFamily: mono, outline: "none" }}>
                      <option>{c.field}</option>
                      <option>document_class</option>
                      <option>trx_id</option>
                    </select>
                    <select defaultValue={c.op} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 12, outline: "none" }}>
                      {["equals", "not equals", "contains", "starts with", "matches", "exists"].map(o => <option key={o}>{o}</option>)}
                    </select>
                    <input defaultValue={c.value} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 12, outline: "none" }} />
                    <button style={{ background: "transparent", border: "none", color: COLORS.textDim, cursor: "pointer", fontSize: 16 }}>✕</button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <Btn small primary>＋ Add Condition</Btn>
              <Btn small>＋ Add OR</Btn>
              <Btn small>＋ Add Group</Btn>
            </div>
            <div style={{ marginTop: 14, padding: 12, background: COLORS.bg, borderRadius: 8, borderLeft: `3px solid ${COLORS.success}` }}>
              <div style={{ fontSize: 11, color: COLORS.textDim, marginBottom: 4 }}>READABLE PREVIEW</div>
              <div style={{ fontSize: 13, color: COLORS.text, lineHeight: 1.6 }}>
                Recognize as <strong style={{ color: COLORS.accent }}>Vehicle Registration Transfer</strong> when{" "}
                <code style={{ fontFamily: mono, color: COLORS.purple }}>transaction_type_code</code> equals{" "}
                <code style={{ fontFamily: mono, color: COLORS.warning }}>"VRT"</code>{" "}
                <strong style={{ color: COLORS.purple }}> AND </strong>{" "}
                <code style={{ fontFamily: mono, color: COLORS.purple }}>document_class</code> equals{" "}
                <code style={{ fontFamily: mono, color: COLORS.warning }}>"rta_application"</code>.
              </div>
            </div>
          </>
        ) : (
          <pre style={{ background: COLORS.bg, borderRadius: 8, padding: 14, color: COLORS.success, fontFamily: mono, fontSize: 12, margin: 0, overflow: "auto", border: `1px solid ${COLORS.border}` }}>{`{
  "method": "field_value",
  "operator": "AND",
  "conditions": [
    { "field": "transaction_type_code", "op": "eq", "value": "VRT" },
    { "field": "document_class", "op": "eq", "value": "rta_application" }
  ]
}`}</pre>
        )}
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle sub="Assign transaction-context roles to fields from the linked document. The same document can play different roles in different transactions.">Field-Role Mapping</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { role: "Party 1 source field", color: COLORS.accent, value: "applicant_name_en", icon: "👤" },
            { role: "Party 2 source field", color: COLORS.purple, value: "seller_name_en", icon: "👤" },
            { role: "Transaction label field", color: COLORS.cyan, value: "transaction_type_code", icon: "🏷" },
            { role: "Transaction Reference / ID", color: COLORS.success, value: "trx_id", icon: "#" },
          ].map((r, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: 14, background: COLORS.surfaceAlt, borderRadius: 10, border: `1px solid ${COLORS.border}`,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8, background: r.color + "22",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: r.color, fontSize: 16, fontWeight: 700,
              }}>{r.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: COLORS.textDim, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>{r.role}</div>
                <select defaultValue={r.value} style={{
                  width: "100%", marginTop: 4, background: COLORS.bg, border: `1px solid ${COLORS.border}`,
                  borderRadius: 6, padding: "6px 10px", color: r.color, fontSize: 12, fontFamily: mono, outline: "none",
                }}>
                  <option>{r.value}</option>
                  <option>applicant_name_ar</option>
                  <option>trx_id</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </Card>

    </div>
  );
}

function TransactionParties({ onBack, onNext, onJump, editingName }) {
  const parties = [
    { role: "Party 1", label: "Buyer", required: true, type: "Individual", source: "applicant_name_en" },
    { role: "Party 2", label: "Seller", required: true, type: "Individual or Company", source: "seller_name_en" },
  ];
  return (
    <div>
      <StepHeader
        crumbs={["Transactions", editingName || "Vehicle Registration Transfer", "Parties"]}
        title={editingName ? `Editing — ${editingName}` : "Parties"}
        sub="Define the actors and connect them to fields from the linked transaction form"
      />
      <FlowStepper current={2} steps={TRX_STEPS} onJump={onJump} />
      <FooterBar top onBack={onBack} onNext={onNext} nextLabel="Next: Related Documents →" />

      <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        <Btn primary>＋ Add Party</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {parties.map((p, i) => (
          <Card key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%", background: COLORS.accentSoft,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: COLORS.accent, fontWeight: 700, fontSize: 16,
                }}>{p.label[0]}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.text }}>{p.label}</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 3 }}>
                    <Badge color={COLORS.purple}>{p.role}</Badge>
                    <Badge color={p.required ? COLORS.success : COLORS.textDim}>{p.required ? "Required" : "Optional"}</Badge>
                  </div>
                </div>
              </div>
              <Btn small>Edit</Btn>
            </div>
            <InputField label="Display Label" value={p.label} small />
            <InputField label="Party Type" type="select" options={["Individual", "Company", "Individual or Company", "Government"]} value={p.type} small />
            <InputField label="Source Field (from transaction form)" value={p.source} small />
            <InputField label="Order" value={String(i + 1)} small />
          </Card>
        ))}
      </div>

    </div>
  );
}

function DocumentEditModal({ doc, onClose }) {
  const [zoomSection, setZoomSection] = useState(null); // "fields" | "templates" | null
  const [mode, setMode] = useState("compact"); // "compact" | "full"
  const sample = {
    fields: [
      { name: "applicant_name_en", display: "Applicant Name (EN)", type: "Text", identifier: false, label: true, hidden: false },
      { name: "applicant_name_ar", display: "Applicant Name (AR)", type: "Text", identifier: false, label: false, hidden: false },
      { name: "trx_id", display: "Transaction ID", type: "Text", identifier: true, label: false, hidden: false },
      { name: "trx_date", display: "Transaction Date", type: "Date", identifier: false, label: false, hidden: false },
      { name: "vehicle_plate", display: "Vehicle Plate", type: "Text", identifier: false, label: false, hidden: false },
      { name: "chassis_number", display: "Chassis Number", type: "Text", identifier: false, label: false, hidden: false },
      { name: "engine_number", display: "Engine Number", type: "Text", identifier: false, label: false, hidden: false },
      { name: "issue_date", display: "Issue Date", type: "Date", identifier: false, label: false, hidden: false },
      { name: "expiry_date", display: "Expiry Date", type: "Date", identifier: false, label: false, hidden: false },
      { name: "transaction_type_code", display: "Transaction Type Code", type: "Text", identifier: true, label: false, hidden: true },
    ],
    templates: [
      { id: "t1", name: "RTA Form — 2026 Bilingual", pages: 2, zones: 18, status: "Active" },
      { id: "t2", name: "RTA Form — 2024 Layout", pages: 2, zones: 18, status: "Active" },
      { id: "t3", name: "Legacy Scan Layout", pages: 1, zones: 12, status: "Draft" },
    ],
    tags: [
      { name: "RTA Form", type: "Class Match" },
      { name: "Bilingual", type: "Static" },
      { name: "Transaction Form", type: "Field Match" },
    ],
  };

  const isFull = mode === "full";

  const ModeToggle = () => (
    <div style={{ display: "flex", gap: 0, padding: 3, borderRadius: 8, background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}` }}>
      {[{ k: "compact", l: "Compact" }, { k: "full", l: "Full" }].map(m => {
        const active = mode === m.k;
        return (
          <div key={m.k} onClick={() => { setMode(m.k); setZoomSection(null); }} style={{
            padding: "5px 14px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontWeight: 700,
            background: active ? COLORS.accent : "transparent", color: active ? "#fff" : COLORS.textMuted,
          }}>{m.l}</div>
        );
      })}
    </div>
  );

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(5,8,16,0.72)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, backdropFilter: "blur(5px)",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 16,
        width: isFull ? "min(1200px, 96vw)" : zoomSection ? "min(1100px, 94vw)" : "min(760px, 94vw)",
        maxHeight: "92vh", display: "flex", flexDirection: "column", overflow: "hidden",
        transition: "width 0.2s ease",
      }}>
        {/* Header */}
        <div style={{ padding: "18px 22px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, color: COLORS.textDim, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Edit Document {zoomSection && `· ${zoomSection === "fields" ? "Fields" : "Templates"}`}
            </div>
            <h3 style={{ margin: "4px 0 0", fontSize: 17, color: COLORS.text }}>{doc.name}</h3>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {zoomSection && !isFull && <Btn small onClick={() => setZoomSection(null)}>← Back to overview</Btn>}
            <ModeToggle />
            <button onClick={onClose} style={{ background: "none", border: "none", color: COLORS.textDim, cursor: "pointer", fontSize: 24, lineHeight: 1 }}>×</button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: 22, display: "flex", flexDirection: "column", gap: 14 }}>
          {isFull && <>
            <Card style={{ padding: 18 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.text, marginBottom: 12 }}>Basic Info</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                <InputField label="Document Name" value={doc.name} small />
                <InputField label="Document Code" value="DOC-001" small />
                <InputField label="Category" type="select" options={["Identification", "License", "Authority", "Supporting"]} value={doc.category} small />
                <InputField label="Document Type" type="select" options={["Structured", "Unstructured"]} value="Structured" small />
                <InputField label="Status" type="select" options={["Draft", "Active", "Archived"]} value="Active" small />
                <InputField label="Owner" value="Raef Eid" small />
              </div>
              <InputField label="Description" type="textarea" value="Reusable document definition shared across transactions." small />
            </Card>

            <Card style={{ padding: 18 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.text, marginBottom: 12 }}>Settings</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <InputField label="Primary Language" type="select" options={["Arabic + English", "English", "Arabic"]} small />
                <InputField label="Retention" type="select" options={["Default (7 years)", "1 year", "5 years", "10 years"]} small />
                <InputField label="Version" value="v2.4" small />
                <InputField label="Effective Date" value="2026-01-01" small />
              </div>
            </Card>

            <Card style={{ padding: 0 }}>
              <div style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.text }}>Fields (Metadata) — {sample.fields.length}</div>
                <Btn small primary>＋ Add Field</Btn>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: COLORS.surfaceAlt }}>
                    {["#", "Tag", "Display Name", "Type", "Identifier", "Label", "Hidden", ""].map((c, i) => (
                      <th key={i} style={{ textAlign: "left", padding: "10px 14px", color: COLORS.textDim, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: `1px solid ${COLORS.border}` }}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sample.fields.map((f, i) => (
                    <tr key={i} style={{ borderBottom: i < sample.fields.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
                      <td style={{ padding: "10px 14px", fontFamily: mono, fontSize: 11, color: COLORS.textDim }}>{String(i + 1).padStart(2, "0")}</td>
                      <td style={{ padding: "10px 14px", fontFamily: mono, fontSize: 12, color: COLORS.accent }}>{f.name}</td>
                      <td style={{ padding: "10px 14px" }}><input defaultValue={f.display} style={{ background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "5px 8px", color: COLORS.text, fontSize: 12, outline: "none", width: "100%" }} /></td>
                      <td style={{ padding: "10px 14px" }}><Badge color={COLORS.textMuted}>{f.type}</Badge></td>
                      <td style={{ padding: "10px 14px", color: COLORS.success }}>{f.identifier ? "✓" : ""}</td>
                      <td style={{ padding: "10px 14px", color: COLORS.success }}>{f.label ? "✓" : ""}</td>
                      <td style={{ padding: "10px 14px", color: COLORS.textDim }}>{f.hidden ? "✓" : ""}</td>
                      <td style={{ padding: "10px 14px", textAlign: "right" }}><Btn small ghost>Edit</Btn></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <Card style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.text }}>Templates — {sample.templates.length}</div>
                <Btn small primary>＋ New Template</Btn>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                {sample.templates.map(t => (
                  <Card key={t.id} style={{ padding: 12 }}>
                    <div style={{
                      aspectRatio: "1 / 1.2", background: "linear-gradient(180deg, #F8FAFC, #CBD5E1)",
                      borderRadius: 6, marginBottom: 10, padding: 10, position: "relative",
                    }}>
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} style={{ height: 3, background: "#64748B55", width: `${40 + (i * 9) % 55}%`, borderRadius: 1, marginBottom: 5 }} />
                      ))}
                      <div style={{ position: "absolute", inset: "38% 14% 34% 14%", border: `2px dashed ${COLORS.accent}`, borderRadius: 3, background: COLORS.accent + "22" }} />
                      <div style={{ position: "absolute", top: 6, right: 6 }}><StatusChip status={t.status} /></div>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.text }}>{t.name}</div>
                    <div style={{ fontSize: 10, color: COLORS.textDim, marginTop: 3 }}>{t.pages} pages · {t.zones} zones</div>
                    <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                      <Btn small primary style={{ flex: 1 }}>Open</Btn>
                      <Btn small>Clone</Btn>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>

            <Card style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.text }}>Tagging</div>
                <Btn small primary>＋ Add Tag</Btn>
              </div>
              {sample.tags.map((t, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderTop: i ? `1px solid ${COLORS.border}` : "none" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontWeight: 700, fontSize: 13, color: COLORS.text }}>{t.name}</span>
                    <Badge color={COLORS.purple}>{t.type.toUpperCase()}</Badge>
                  </div>
                  <Btn small>Edit</Btn>
                </div>
              ))}
            </Card>
          </>}

          {!isFull && !zoomSection && <>
            {/* Basic Info */}
            <Card style={{ padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text, marginBottom: 10 }}>Basic Info</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <InputField label="Document Name" value={doc.name} small />
                <InputField label="Category" type="select" options={["Identification", "License", "Authority", "Supporting"]} value={doc.category} small />
                <InputField label="Status" type="select" options={["Draft", "Active", "Archived"]} value="Active" small />
                <InputField label="Owner" value="Raef Eid" small />
              </div>
            </Card>

            {/* Settings */}
            <Card style={{ padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text, marginBottom: 10 }}>Settings</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <InputField label="Primary Language" type="select" options={["Arabic + English", "English", "Arabic"]} small />
                <InputField label="Retention" type="select" options={["Default (7 years)", "1 year", "5 years"]} small />
              </div>
            </Card>

            {/* Fields — compact scrollable preview */}
            <Card style={{ padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>Fields (Metadata)</div>
                  <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>{sample.fields.length} fields · scroll to view all</div>
                </div>
                <Btn small onClick={() => setZoomSection("fields")}>Open editor ⤢</Btn>
              </div>
              <div style={{ maxHeight: 160, overflowY: "auto", border: `1px solid ${COLORS.border}`, borderRadius: 8 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <tbody>
                    {sample.fields.map((f, i) => (
                      <tr key={i} style={{ borderBottom: i < sample.fields.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
                        <td style={{ padding: "8px 12px", fontFamily: mono, fontSize: 10, color: COLORS.textDim, width: 28 }}>{String(i + 1).padStart(2, "0")}</td>
                        <td style={{ padding: "8px 12px", fontFamily: mono, fontSize: 11, color: COLORS.accent }}>{f.name}</td>
                        <td style={{ padding: "8px 12px", color: COLORS.text }}>{f.display}</td>
                        <td style={{ padding: "8px 12px", textAlign: "right" }}>
                          <span style={{ fontSize: 10, color: COLORS.textDim }}>{f.type}</span>
                          {f.identifier && <span style={{ marginLeft: 8, fontSize: 10, color: COLORS.success }}>ID</span>}
                          {f.hidden && <span style={{ marginLeft: 8, fontSize: 10, color: COLORS.textDim }}>HIDDEN</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Templates — compact card grid */}
            <Card style={{ padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>Templates</div>
                  <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>{sample.templates.length} templates available</div>
                </div>
                <Btn small onClick={() => setZoomSection("templates")}>Open editor ⤢</Btn>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                {sample.templates.map(t => (
                  <div key={t.id} style={{
                    border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 10, background: COLORS.surfaceAlt,
                  }}>
                    <div style={{
                      aspectRatio: "1 / 1.1", background: "linear-gradient(180deg, #F8FAFC, #CBD5E1)",
                      borderRadius: 5, marginBottom: 8, position: "relative", padding: 6,
                    }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} style={{ height: 2, background: "#64748B55", width: `${40 + (i * 9) % 55}%`, borderRadius: 1, marginBottom: 4 }} />
                      ))}
                      <div style={{ position: "absolute", inset: "38% 14% 34% 14%", border: `1.5px dashed ${COLORS.accent}`, borderRadius: 2, background: COLORS.accent + "22" }} />
                      <div style={{ position: "absolute", top: 4, right: 4 }}><StatusChip status={t.status} /></div>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.text, lineHeight: 1.3 }}>{t.name}</div>
                    <div style={{ fontSize: 9, color: COLORS.textDim, marginTop: 3 }}>{t.pages}p · {t.zones} zones</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Tagging — inline (lightweight) */}
            <Card style={{ padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text, marginBottom: 10 }}>Tagging</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {sample.tags.map((t, i) => (
                  <span key={i} style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    padding: "5px 10px", borderRadius: 14, background: COLORS.purpleSoft,
                    border: `1px solid ${COLORS.purple}55`, fontSize: 12, color: COLORS.text,
                  }}>{t.name} <span style={{ fontSize: 10, color: COLORS.textDim }}>· {t.type}</span></span>
                ))}
                <Btn small>＋ Add Tag</Btn>
              </div>
            </Card>
          </>}

          {!isFull && zoomSection === "fields" && (
            <Card style={{ padding: 0 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: COLORS.surfaceAlt }}>
                    {["#", "Tag", "Display Name", "Type", ""].map((c, i) => (
                      <th key={i} style={{ textAlign: "left", padding: "10px 14px", color: COLORS.textDim, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: `1px solid ${COLORS.border}` }}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sample.fields.map((f, i) => (
                    <tr key={i} style={{ borderBottom: i < sample.fields.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
                      <td style={{ padding: "12px 14px", fontFamily: mono, fontSize: 11, color: COLORS.textDim }}>{String(i + 1).padStart(2, "0")}</td>
                      <td style={{ padding: "12px 14px", fontFamily: mono, fontSize: 12, color: COLORS.accent }}>{f.name}</td>
                      <td style={{ padding: "12px 14px", fontWeight: 600 }}><input defaultValue={f.display} style={{ background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "6px 10px", color: COLORS.text, fontSize: 12, outline: "none", width: "100%" }} /></td>
                      <td style={{ padding: "12px 14px" }}><Badge color={COLORS.textMuted}>{f.type}</Badge></td>
                      <td style={{ padding: "12px 14px", textAlign: "right" }}><Btn small ghost>Edit</Btn></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}

          {!isFull && zoomSection === "templates" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
              {sample.templates.map(t => (
                <Card key={t.id} style={{ padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.text }}>{t.name}</div>
                      <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 4 }}>{t.pages} pages · {t.zones} zones</div>
                    </div>
                    <StatusChip status={t.status} />
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
                    <Btn small primary style={{ flex: 1 }}>Open Template</Btn>
                    <Btn small>Clone</Btn>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: "14px 22px", borderTop: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: COLORS.textDim }}>Changes affect every transaction that uses this document.</span>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn onClick={onClose}>Cancel</Btn>
            <Btn primary onClick={onClose}>Save Changes</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function RelatedDocuments({ onBack, onNext, onJump, editingName }) {
  const [showModal, setShowModal] = useState(false);
  const [editDoc, setEditDoc] = useState(null);
  const [linked] = useState([
    { id: "d2", name: "Emirates ID", category: "Identification", required: true, appliesTo: "Both" },
    { id: "d3", name: "UAE Passport", category: "Identification", required: false, appliesTo: "Both" },
    { id: "d6", name: "NOC Letter", category: "Supporting", required: true, appliesTo: "Party 1" },
    { id: "d7", name: "Insurance Certificate", category: "Supporting", required: true, appliesTo: "Party 1" },
  ]);
  return (
    <div>
      <StepHeader
        crumbs={["Transactions", editingName || "Vehicle Registration Transfer", "Related Documents"]}
        title={editingName ? `Editing — ${editingName}` : "Related Documents"}
        sub="Attach reusable documents and configure their transaction-specific link settings"
      />
      <FlowStepper current={3} steps={TRX_STEPS} onJump={onJump} />
      <FooterBar top onBack={onBack} onNext={onNext} nextLabel="Next: Rules →" />

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ fontSize: 13, color: COLORS.textMuted }}>
          <strong style={{ color: COLORS.text }}>{linked.length}</strong> documents linked
        </div>
        <Btn primary onClick={() => setShowModal(true)}>＋ Add Documents</Btn>
      </div>

      <Table
        columns={["Document", "Category", "Required", "Applies To", "Actions"]}
        rows={linked.map((d) => [
          <span style={{ fontWeight: 600 }}>{d.name}</span>,
          <DocCatBadge cat={d.category} />,
          <select defaultValue={d.required ? "Required" : "Optional"} style={{ background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "5px 8px", color: COLORS.text, fontSize: 12, outline: "none" }}>
            <option>Required</option><option>Optional</option>
          </select>,
          <select defaultValue={d.appliesTo} style={{ background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "5px 8px", color: COLORS.text, fontSize: 12, outline: "none" }}>
            <option>Party 1</option><option>Party 2</option><option>Both</option>
          </select>,
          <div style={{ display: "flex", gap: 6 }}>
            <Btn small onClick={() => setEditDoc(d)}>Edit</Btn>
            <Btn small danger>Remove</Btn>
          </div>,
        ])}
      />

      {editDoc && <DocumentEditModal doc={editDoc} onClose={() => setEditDoc(null)} />}

      {showModal && (
        <div onClick={() => setShowModal(false)} style={{
          position: "fixed", inset: 0, background: "rgba(5,8,16,0.7)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, backdropFilter: "blur(4px)",
        }}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 16,
            width: 720, maxHeight: "82vh", display: "flex", flexDirection: "column", overflow: "hidden",
          }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 16, color: COLORS.text }}>Add Documents</h3>
                <p style={{ margin: "4px 0 0", fontSize: 12, color: COLORS.textDim }}>Search and multi-select documents to link</p>
              </div>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", color: COLORS.textDim, cursor: "pointer", fontSize: 22 }}>×</button>
            </div>
            <div style={{ padding: "12px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
              <input placeholder="🔎  Search by name, code, or tag…" style={{
                width: "100%", boxSizing: "border-box", background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
                borderRadius: 8, padding: "10px 14px", color: COLORS.text, fontSize: 13, outline: "none",
              }} />
              <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                {["All", "Identification", "License", "Authority", "Supporting"].map((f, i) => (
                  <Btn key={i} small style={i === 0 ? { background: COLORS.accentSoft, color: COLORS.accent, borderColor: COLORS.accent } : {}}>{f}</Btn>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
              {MOCK_DOCS.filter(d => d.category !== "Transaction").map((d) => {
                const isLinked = linked.find(l => l.id === d.id);
                return (
                  <div key={d.id} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "10px 20px", borderBottom: `1px solid ${COLORS.border}`,
                    cursor: "pointer",
                  }}>
                    <input type="checkbox" defaultChecked={!!isLinked} style={{ width: 16, height: 16, accentColor: COLORS.accent }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, color: COLORS.text }}>{d.name}</div>
                      <div style={{ fontSize: 11, color: COLORS.textDim, fontFamily: mono }}>{d.code}</div>
                    </div>
                    <DocCatBadge cat={d.category} />
                  </div>
                );
              })}
            </div>
            <div style={{ padding: "12px 20px", borderTop: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: COLORS.textDim }}>4 selected</span>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn onClick={() => setShowModal(false)}>Cancel</Btn>
                <Btn primary onClick={() => setShowModal(false)}>Add Selected</Btn>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

function RuleBuilder({ onBack, onNext, crumbs, title = "Rule Builder", sub = "Build validation logic visually. Three steps: Scope → Conditions → Action.", onJump, editingName }) {
  const [selectedRule, setSelectedRule] = useState(0);
  const [stage, setStage] = useState(0);

  const rules = [
    { name: "Buyer name match Emirates ID", type: "Validation", status: "Active" },
    { name: "Transaction date within 30 days", type: "Validation", status: "Active" },
    { name: "NOC required when high value", type: "Conditional", status: "Draft" },
    { name: "POA when seller is corporate", type: "Conditional", status: "Draft" },
  ];

  return (
    <div>
      <StepHeader crumbs={crumbs} title={editingName ? `Editing — ${editingName}` : title} sub={sub} />
      {onNext && <FlowStepper current={4} steps={TRX_STEPS} onJump={onJump} />}
      {onNext && <FooterBar top onBack={onBack} onNext={onNext} nextLabel="Next: Test →" />}

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr 320px", gap: 14, height: 620 }}>
        <Card style={{ padding: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
            <SectionTitle sub={`${rules.length} rules`}>Rules</SectionTitle>
            <input placeholder="Search rules…" style={{
              width: "100%", boxSizing: "border-box", marginTop: 6,
              background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
              borderRadius: 8, padding: "8px 12px", color: COLORS.text, fontSize: 12, outline: "none",
            }} />
          </div>
          <div style={{ flex: 1, overflowY: "auto" }}>
            {rules.map((r, i) => (
              <div key={i} onClick={() => setSelectedRule(i)} style={{
                padding: "12px 14px", cursor: "pointer",
                background: selectedRule === i ? COLORS.accentSoft : "transparent",
                borderLeft: `3px solid ${selectedRule === i ? COLORS.accent : "transparent"}`,
                borderBottom: `1px solid ${COLORS.border}`,
              }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: COLORS.text }}>{r.name}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 5 }}>
                  <Badge color={COLORS.purple}>{r.type}</Badge>
                  <StatusChip status={r.status} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: 12, borderTop: `1px solid ${COLORS.border}` }}>
            <Btn small primary style={{ width: "100%" }}>＋ New Rule</Btn>
          </div>
        </Card>

        <Card style={{ padding: 0, display: "flex", flexDirection: "column", background: COLORS.surface, backgroundImage: `radial-gradient(${COLORS.borderHi} 1px, transparent 1px)`, backgroundSize: "16px 16px" }}>
          <div style={{ padding: "12px 18px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.surface, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{rules[selectedRule].name}</div>
              <div style={{ fontSize: 11, color: COLORS.textDim }}>Visual rule canvas</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {["Scope", "Conditions", "Action"].map((s, i) => (
                <Btn key={i} small onClick={() => setStage(i)}
                  style={i === stage ? { background: COLORS.accentSoft, color: COLORS.accent, borderColor: COLORS.accent } : {}}>
                  {i + 1}. {s}
                </Btn>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, padding: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", overflowY: "auto" }}>
            <div style={{
              padding: "10px 22px", borderRadius: 24,
              background: COLORS.success + "22", border: `2px solid ${COLORS.success}`,
              color: COLORS.success, fontWeight: 700, fontSize: 12, marginBottom: 14, fontFamily: mono,
            }}>● START</div>
            <div style={{ width: 2, height: 22, background: COLORS.borderHi }} />
            <NodeCard active={stage === 0} icon="◎" kind="SCOPE" kindColor={COLORS.accent} title="Define Scope"
              body={<>
                <div style={{ fontSize: 12, color: COLORS.textMuted, lineHeight: 1.6 }}>
                  Validate <strong style={{ color: COLORS.text }}>Vehicle Registration Transfer</strong> for <strong style={{ color: COLORS.text }}>all parties</strong>.
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 8 }}>
                  <Badge color={COLORS.cyan}>Application Form</Badge>
                  <Badge color={COLORS.cyan}>Emirates ID</Badge>
                  <Badge color={COLORS.cyan}>Passport</Badge>
                </div>
              </>}
            />
            <div style={{ width: 2, height: 22, background: COLORS.borderHi }} />
            <NodeCard active={stage === 1} icon="≡" kind="CONDITIONS" kindColor={COLORS.purple} title="Nested Logic Group"
              body={
                <div style={{ background: COLORS.bg, borderRadius: 8, padding: 10, border: `1px solid ${COLORS.border}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ fontSize: 10, color: COLORS.textDim, fontWeight: 700 }}>GROUP · ALL OF (AND)</span>
                    <Btn small ghost>✕</Btn>
                  </div>
                  <div style={{ fontSize: 12, fontFamily: mono, color: COLORS.text, lineHeight: 1.7 }}>
                    <div><span style={{ color: COLORS.purple }}>Form.applicant_name</span> <span style={{ color: COLORS.warning }}>matches</span> <span style={{ color: COLORS.purple }}>EmiratesID.full_name</span></div>
                    <div style={{ color: COLORS.purple, fontSize: 10, margin: "3px 0" }}>AND</div>
                    <div><span style={{ color: COLORS.purple }}>EmiratesID.expiry</span> <span style={{ color: COLORS.warning }}>{">"}</span> <span style={{ color: COLORS.cyan }}>today</span></div>
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                    <Btn small>＋ Condition</Btn>
                    <Btn small>＋ Group</Btn>
                  </div>
                </div>
              }
            />
            <div style={{ width: 2, height: 22, background: COLORS.borderHi }} />
            <NodeCard active={stage === 2} icon="▶" kind="ACTION" kindColor={COLORS.warning} title="When satisfied"
              body={
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 8, background: COLORS.success + "22",
                    border: `1px solid ${COLORS.success}55`, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.success, fontSize: 18,
                  }}>✓</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: COLORS.text }}>Mark Buyer as Verified</div>
                    <div style={{ fontSize: 11, color: COLORS.textDim }}>severity: pass · tag: identity_verified</div>
                  </div>
                </div>
              }
            />
            <div style={{ width: 2, height: 22, background: COLORS.borderHi }} />
            <div style={{
              padding: "10px 22px", borderRadius: 24,
              background: COLORS.danger + "22", border: `2px solid ${COLORS.danger}`,
              color: COLORS.danger, fontWeight: 700, fontSize: 12, fontFamily: mono,
            }}>■ END</div>
          </div>
        </Card>

        <Card style={{ padding: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
            <SectionTitle sub={["Scope properties", "Condition group editor", "Action configuration"][stage]}>Properties</SectionTitle>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
            {stage === 0 && (
              <>
                <InputField label="Rule Name" value={rules[selectedRule].name} small />
                <InputField label="Description" type="textarea" value="Verify buyer identity against Emirates ID." small />
                <InputField label="Validation Type" type="select" options={["Validation", "Conditional", "Cross-Document"]} small />
                <InputField label="Transaction" type="select" options={["Vehicle Registration Transfer"]} small />
                <InputField label="Party Role" type="select" options={["Any", "Party 1 (Buyer)", "Party 2 (Seller)"]} small />
                <div style={{ marginBottom: 10 }}>
                  <label style={{ display: "block", fontSize: 11, color: COLORS.textDim, marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Input Documents</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {["Application Form", "Emirates ID", "Passport"].map((d, i) => (
                      <span key={i} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 14, background: COLORS.cyan + "22", color: COLORS.cyan, border: `1px solid ${COLORS.cyan}55` }}>
                        {d} ×
                      </span>
                    ))}
                    <span style={{ fontSize: 11, padding: "4px 10px", borderRadius: 14, border: `1px dashed ${COLORS.border}`, color: COLORS.accent, cursor: "pointer" }}>＋ Add</span>
                  </div>
                </div>
              </>
            )}
            {stage === 1 && (
              <>
                <InputField label="Group Operator" type="select" options={["ALL OF (AND)", "ANY OF (OR)", "NONE OF (NOT)"]} small />
                <div style={{ height: 1, background: COLORS.border, margin: "12px 0" }} />
                <div style={{ fontSize: 11, color: COLORS.textDim, fontWeight: 700, marginBottom: 8, textTransform: "uppercase" }}>Condition</div>
                <InputField label="Operand 1" type="select" options={["Form.applicant_name", "EmiratesID.full_name"]} small />
                <InputField label="Operator" type="select" options={["=", "!=", ">", "<", ">=", "<=", "contains", "exists", "subset"]} small />
                <InputField label="Operand 2 / Value" type="select" options={["EmiratesID.full_name", "Static value…"]} small />
                <Btn small primary style={{ marginTop: 6 }}>＋ Add Condition</Btn>
              </>
            )}
            {stage === 2 && (
              <>
                <InputField label="Action Type" type="select" options={["Mark as Verified", "Mark Missing", "Mark Not Required", "Identify Party Type", "Assign Tag", "Manual Review"]} small />
                <InputField label="Target" type="select" options={["Buyer", "Seller", "Application Form", "Emirates ID"]} small />
                <InputField label="Result Tag" placeholder="e.g. identity_verified" small />
                <InputField label="Severity" type="select" options={["Pass", "Warning", "Error"]} small />
                <InputField label="Notes" type="textarea" placeholder="Notes for reviewers…" small />
              </>
            )}
          </div>
          <div style={{ padding: 12, borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 6 }}>
            <Btn small>Close</Btn>
            <Btn small primary style={{ flex: 1 }}>Save Rule</Btn>
          </div>
        </Card>
      </div>

    </div>
  );
}

function NodeCard({ icon, kind, kindColor, title, body, active }) {
  return (
    <div style={{
      width: "min(560px, 96%)", padding: 16, borderRadius: 12,
      background: COLORS.surface,
      border: `2px solid ${active ? kindColor : COLORS.border}`,
      boxShadow: active ? `0 0 30px ${kindColor}33` : "none",
      transition: "all 0.2s",
    }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: kindColor + "22", border: `1px solid ${kindColor}66`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: kindColor, fontSize: 18,
        }}>{icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: kindColor, fontWeight: 700, letterSpacing: "0.08em" }}>{kind}</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{title}</div>
        </div>
      </div>
      {body}
    </div>
  );
}

function TestTransaction({ onBack, onPublish, onJump, editingName }) {
  return (
    <div>
      <StepHeader
        crumbs={["Transactions", editingName || "Vehicle Registration Transfer", "Test"]}
        title={editingName ? `Editing — ${editingName}` : "Test Transaction"}
        sub="Validate the entire setup against a sample document packet"
      />
      <FlowStepper current={5} steps={TRX_STEPS} onJump={onJump} />
      <FooterBar top onBack={onBack} onNext={onPublish} nextLabel="Publish ✓" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <Card style={{ marginBottom: 14, textAlign: "center", padding: 36, border: `2px dashed ${COLORS.border}` }}>
            <div style={{ fontSize: 36 }}>📂</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.text, marginTop: 8 }}>Drop a sample packet</div>
            <div style={{ fontSize: 12, color: COLORS.textDim, marginBottom: 14 }}>or pick from saved test fixtures</div>
            <Btn primary>Upload Packet</Btn>
          </Card>

          <Card>
            <SectionTitle sub="Documents detected in this packet">Detected Documents</SectionTitle>
            {[
              { doc: "Vehicle Registration Application", tag: "Transaction", status: "✓ Matched", color: COLORS.success },
              { doc: "Emirates ID — Buyer", tag: "Identification", status: "✓ Linked", color: COLORS.success },
              { doc: "UAE Passport — Seller", tag: "Identification", status: "✓ Linked", color: COLORS.success },
              { doc: "NOC Letter", tag: "Supporting", status: "✓ Present", color: COLORS.success },
              { doc: "Insurance Certificate", tag: "Supporting", status: "⚠ Missing", color: COLORS.warning },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 4 ? `1px solid ${COLORS.border}` : "none" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <DocCatBadge cat={r.tag} />
                  <span style={{ fontSize: 13, color: COLORS.text }}>{r.doc}</span>
                </div>
                <span style={{ fontSize: 12, color: r.color }}>{r.status}</span>
              </div>
            ))}
          </Card>
        </div>

        <div>
          <Card style={{ marginBottom: 14 }}>
            <SectionTitle sub="Per-rule pass/fail">Rule Results</SectionTitle>
            {[
              { r: "Buyer name match Emirates ID", v: "Pass", c: COLORS.success },
              { r: "Transaction date within 30 days", v: "Pass", c: COLORS.success },
              { r: "NOC required when high value", v: "Pass", c: COLORS.success },
              { r: "POA when seller is corporate", v: "N/A", c: COLORS.textDim },
              { r: "Insurance present", v: "Missing", c: COLORS.warning },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 4 ? `1px solid ${COLORS.border}` : "none" }}>
                <span style={{ fontSize: 13, color: COLORS.text }}>{r.r}</span>
                <Badge color={r.c}>{r.v}</Badge>
              </div>
            ))}
          </Card>
          <Card style={{ background: COLORS.surfaceAlt }}>
            <SectionTitle sub="Final transaction validation outcome">Result</SectionTitle>
            <div style={{ padding: 14, background: COLORS.warning + "11", borderRadius: 10, border: `1px solid ${COLORS.warning}55` }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.warning }}>⚠ Validation incomplete</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>Insurance Certificate is required and missing for the Buyer.</div>
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
              <Btn small>Re-run</Btn>
              <Btn small>Diagnostics</Btn>
              <Btn small primary onClick={onPublish}>Publish →</Btn>
            </div>
          </Card>
        </div>
      </div>

    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// RULES & TAGGING  (combined independent menu)
// ════════════════════════════════════════════════════════════════════
function RulesAndTagging() {
  const [tab, setTab] = useState("rules"); // rules | tags

  const rules = [
    { name: "Buyer name match Emirates ID", scope: "Vehicle Registration Transfer", type: "Validation", status: "Active", updated: "Apr 03, 2026" },
    { name: "NOC required when high value", scope: "Trade License Renewal", type: "Conditional", status: "Draft", updated: "Apr 01, 2026" },
    { name: "POA when seller is corporate", scope: "Vehicle Registration Transfer", type: "Conditional", status: "Draft", updated: "Mar 28, 2026" },
    { name: "Transaction date within 30 days", scope: "All Transactions", type: "Validation", status: "Active", updated: "Mar 26, 2026" },
  ];

  const tags = [
    { name: "RTA Form", document: "Vehicle Registration Application", type: "Class Match", condition: "AI Class = vehicle_application", status: "Active" },
    { name: "Transaction Form", document: "Vehicle Registration Application", type: "Field Match", condition: "transaction_type_code starts with VRT", status: "Active" },
    { name: "Identity Doc", document: "Emirates ID", type: "Static", condition: "Always", status: "Active" },
    { name: "Bilingual", document: "Vehicle Registration Application", type: "Static", condition: "Always", status: "Active" },
  ];

  const [openBuilder, setOpenBuilder] = useState(false);

  if (openBuilder) {
    return <RuleBuilder crumbs={["Rules & Tagging", "Buyer name match Emirates ID"]} title="Rule Builder" onBack={() => setOpenBuilder(false)} />;
  }

  return (
    <div>
      <StepHeader
        title="Rules & Tagging"
        sub="Central library for business rules and document tagging — reusable across transactions and documents"
        right={<>
          <Btn small>Import</Btn>
          <Btn primary>{tab === "rules" ? "＋ New Rule" : "＋ New Tag"}</Btn>
        </>}
      />

      <div style={{
        display: "flex", gap: 4, padding: 4, borderRadius: 10, marginBottom: 18,
        background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, width: "fit-content",
      }}>
        {[
          { k: "rules", l: `Rules (${rules.length})`, icon: "⚙" },
          { k: "tags", l: `Document Tags (${tags.length})`, icon: "🏷" },
        ].map((t) => {
          const active = tab === t.k;
          return (
            <button key={t.k} onClick={() => setTab(t.k)} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "8px 18px",
              borderRadius: 7, border: "none", cursor: "pointer",
              background: active ? COLORS.accent : "transparent",
              color: active ? "#fff" : COLORS.textMuted,
              fontSize: 13, fontWeight: 700, fontFamily: font,
            }}>
              <span>{t.icon}</span><span>{t.l}</span>
            </button>
          );
        })}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
        {tab === "rules" ? [
          { l: "Total Rules", v: rules.length, c: COLORS.accent },
          { l: "Active", v: rules.filter(r => r.status === "Active").length, c: COLORS.success },
          { l: "Draft", v: rules.filter(r => r.status === "Draft").length, c: COLORS.warning },
          { l: "Conditional", v: rules.filter(r => r.type === "Conditional").length, c: COLORS.purple },
        ].map((s, i) => (
          <Card key={i} style={{ padding: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.textDim, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.l}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.c, marginTop: 4 }}>{s.v}</div>
          </Card>
        )) : [
          { l: "Total Tags", v: tags.length, c: COLORS.accent },
          { l: "Active", v: tags.filter(t => t.status === "Active").length, c: COLORS.success },
          { l: "Documents", v: new Set(tags.map(t => t.document)).size, c: COLORS.purple },
          { l: "Types", v: new Set(tags.map(t => t.type)).size, c: COLORS.cyan },
        ].map((s, i) => (
          <Card key={i} style={{ padding: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.textDim, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.l}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.c, marginTop: 4 }}>{s.v}</div>
          </Card>
        ))}
      </div>

      {tab === "rules" ? (
        <Table
          columns={["Rule", "Scope (Transaction)", "Type", "Status", "Updated", "Actions"]}
          rows={rules.map(r => [
            <span style={{ fontWeight: 600 }}>{r.name}</span>,
            r.scope,
            <Badge color={COLORS.purple}>{r.type}</Badge>,
            <StatusChip status={r.status} />,
            <span style={{ fontSize: 12, color: COLORS.textDim }}>{r.updated}</span>,
            <div style={{ display: "flex", gap: 6 }} onClick={(e) => e.stopPropagation()}>
              <Btn small onClick={() => setOpenBuilder(true)}>Open</Btn>
              <Btn small>Clone</Btn>
            </div>,
          ])}
          onRow={() => setOpenBuilder(true)}
        />
      ) : (
        <Table
          columns={["Tag", "Document", "Type", "Condition", "Status", "Actions"]}
          rows={tags.map(t => [
            <Badge color={COLORS.purple}>{t.name}</Badge>,
            <span style={{ fontWeight: 600 }}>{t.document}</span>,
            <Badge color={COLORS.textMuted}>{t.type}</Badge>,
            <span style={{ fontFamily: mono, fontSize: 11, color: COLORS.textMuted }}>{t.condition}</span>,
            <StatusChip status={t.status} />,
            <div style={{ display: "flex", gap: 6 }}>
              <Btn small>Edit</Btn>
              <Btn small>Clone</Btn>
            </div>,
          ])}
        />
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// DATA LOOKUPS  (vlookup tables — reusable allowed-value lists)
// ════════════════════════════════════════════════════════════════════

const PRODUCT_META = {
  fg: { label: "FG", color: "#06B6D4", full: "FotoGather" },
  ft: { label: "FT", color: "#3B82F6", full: "FotoTransact" },
  fc: { label: "FC", color: "#F59E0B", full: "FotoCapture" },
  fv: { label: "FV", color: "#10B981", full: "FotoVerify" },
};

function ProductChips({ ids }) {
  return (
    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
      {ids.map((p) => {
        const m = PRODUCT_META[p] || { label: p.toUpperCase(), color: COLORS.textDim };
        return (
          <span key={p} title={m.full} style={{
            fontFamily: mono, fontSize: 10, fontWeight: 700, padding: "2px 6px",
            borderRadius: 4, background: m.color + "22", color: m.color,
            border: `1px solid ${m.color}44`,
          }}>{m.label}</span>
        );
      })}
    </div>
  );
}

const MOCK_LOOKUPS = [
  { id: "lk1", name: "Country List", code: "GEO-CTRY", products: ["fg", "ft", "fc", "fv"], items: 195, hierarchical: false, parent: null, status: "Active", updated: "Apr 04, 2026", description: "ISO-3166 country list. Used as the geography root across all products." },
  { id: "lk2", name: "UAE Emirates", code: "GEO-AE-EM", products: ["ft", "fg"], items: 7, hierarchical: true, parent: "Country List", status: "Active", updated: "Apr 03, 2026", description: "Emirates of the UAE — children of country UAE in the geography hierarchy." },
  { id: "lk3", name: "Gender", code: "DEM-GEN", products: ["fg", "ft", "fc", "fv"], items: 3, hierarchical: false, parent: null, status: "Active", updated: "Mar 30, 2026", description: "Gender standardization for identity documents and personal data fields." },
  { id: "lk4", name: "Document Status", code: "SYS-DOC-ST", products: ["ft"], items: 5, hierarchical: false, parent: null, status: "Active", updated: "Mar 27, 2026", description: "Lifecycle states for documents in a transaction." },
  { id: "lk5", name: "Vehicle Type", code: "RTA-VEH-TY", products: ["ft"], items: 12, hierarchical: false, parent: null, status: "Active", updated: "Mar 22, 2026", description: "Vehicle categories as defined by the RTA." },
  { id: "lk6", name: "Visa Type", code: "GOV-VISA", products: ["fg"], items: 8, hierarchical: false, parent: null, status: "Draft", updated: "Mar 18, 2026", description: "Resident visa categories used during onboarding." },
  { id: "lk7", name: "Marital Status", code: "DEM-MAR", products: ["fg", "fc"], items: 5, hierarchical: false, parent: null, status: "Active", updated: "Mar 14, 2026", description: "Civil status options across personal documents." },
  { id: "lk8", name: "Currency Code", code: "FIN-CCY", products: ["ft", "fv"], items: 178, hierarchical: false, parent: null, status: "Active", updated: "Mar 10, 2026", description: "ISO-4217 currency codes for financial transactions." },
];

const MOCK_LOOKUP_ITEMS = {
  lk3: [
    { id: "i1", code: "M", names: { en: "Male", ar: "ذكر", fr: "Homme" }, tags: ["common"], sort: 10 },
    { id: "i2", code: "F", names: { en: "Female", ar: "أنثى", fr: "Femme" }, tags: ["common"], sort: 20 },
    { id: "i3", code: "U", names: { en: "Unspecified", ar: "غير محدد", fr: "Non spécifié" }, tags: ["fallback"], sort: 90 },
  ],
  lk2: [
    { id: "i1", code: "AUH", names: { en: "Abu Dhabi", ar: "أبو ظبي" }, tags: ["capital"], sort: 10, parent: "UAE" },
    { id: "i2", code: "DXB", names: { en: "Dubai", ar: "دبي" }, tags: [], sort: 20, parent: "UAE" },
    { id: "i3", code: "SHJ", names: { en: "Sharjah", ar: "الشارقة" }, tags: [], sort: 30, parent: "UAE" },
    { id: "i4", code: "AJM", names: { en: "Ajman", ar: "عجمان" }, tags: [], sort: 40, parent: "UAE" },
    { id: "i5", code: "UAQ", names: { en: "Umm Al Quwain", ar: "أم القيوين" }, tags: [], sort: 50, parent: "UAE" },
    { id: "i6", code: "RAK", names: { en: "Ras Al Khaimah", ar: "رأس الخيمة" }, tags: [], sort: 60, parent: "UAE" },
    { id: "i7", code: "FUJ", names: { en: "Fujairah", ar: "الفجيرة" }, tags: [], sort: 70, parent: "UAE" },
  ],
  lk4: [
    { id: "i1", code: "PENDING", names: { en: "Pending", ar: "قيد الانتظار" }, tags: ["initial"], sort: 10 },
    { id: "i2", code: "RECEIVED", names: { en: "Received", ar: "تم الاستلام" }, tags: [], sort: 20 },
    { id: "i3", code: "VERIFIED", names: { en: "Verified", ar: "تم التحقق" }, tags: ["positive"], sort: 30 },
    { id: "i4", code: "REJECTED", names: { en: "Rejected", ar: "مرفوض" }, tags: ["negative"], sort: 40 },
    { id: "i5", code: "EXPIRED", names: { en: "Expired", ar: "منتهي الصلاحية" }, tags: ["negative"], sort: 50 },
  ],
};

// Sensible fallback for lookups that don't have hand-authored sample items
const FALLBACK_ITEMS = [
  { id: "i1", code: "SAMPLE_01", names: { en: "Sample Value 1", ar: "قيمة عينة ١" }, tags: [], sort: 10 },
  { id: "i2", code: "SAMPLE_02", names: { en: "Sample Value 2", ar: "قيمة عينة ٢" }, tags: [], sort: 20 },
  { id: "i3", code: "SAMPLE_03", names: { en: "Sample Value 3", ar: "قيمة عينة ٣" }, tags: [], sort: 30 },
];

function DataLookupsDashboard({ openLookup }) {
  const [filter, setFilter] = useState("All");
  const filtered = MOCK_LOOKUPS.filter((l) => {
    if (filter === "All") return true;
    if (filter === "Hierarchical") return l.hierarchical;
    return l.products.includes(filter.toLowerCase());
  });

  return (
    <div>
      <StepHeader
        title="Data Lookups"
        sub="Reusable allowed-value lists (countries, gender, statuses…) — define once, reuse across products"
        right={<>
          <Btn small>Import</Btn>
          <Btn primary onClick={() => openLookup("new")}>＋ New Lookup</Btn>
        </>}
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Total Lookups", value: MOCK_LOOKUPS.length, color: COLORS.accent },
          { label: "Active", value: MOCK_LOOKUPS.filter((l) => l.status === "Active").length, color: COLORS.success },
          { label: "Hierarchical", value: MOCK_LOOKUPS.filter((l) => l.hierarchical).length, color: COLORS.purple },
          { label: "Total Items", value: MOCK_LOOKUPS.reduce((a, l) => a + l.items, 0), color: COLORS.cyan },
        ].map((s, i) => (
          <Card key={i} style={{ padding: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.textDim, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color, marginTop: 4 }}>{s.value}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center" }}>
        <input placeholder="🔎  Search lookups by name, code, or tag…" style={{
          flex: 1, background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
          borderRadius: 8, padding: "10px 14px", color: COLORS.text, fontSize: 13, fontFamily: font, outline: "none",
        }} />
        {["All", "FG", "FT", "FC", "FV", "Hierarchical"].map((f) => (
          <Btn key={f} small onClick={() => setFilter(f)}
            style={f === filter ? { background: COLORS.accentSoft, color: COLORS.accent, borderColor: COLORS.accent } : {}}>{f}</Btn>
        ))}
      </div>

      <Table
        columns={["Lookup Name", "Code", "Products", "Items", "Hierarchy", "Status", "Updated", "Actions"]}
        rows={filtered.map((l) => [
          <div>
            <div style={{ fontWeight: 600 }}>{l.name}</div>
            <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>{l.description}</div>
          </div>,
          <span style={{ fontFamily: mono, fontSize: 12, color: COLORS.textDim }}>{l.code}</span>,
          <ProductChips ids={l.products} />,
          <span style={{ fontFamily: mono, fontSize: 12 }}>{l.items}</span>,
          l.hierarchical
            ? <Badge color={COLORS.purple}>{l.parent ? `↳ ${l.parent}` : "Hierarchical"}</Badge>
            : <span style={{ fontSize: 12, color: COLORS.textDim }}>Flat</span>,
          <StatusChip status={l.status} />,
          <span style={{ fontSize: 12, color: COLORS.textDim }}>{l.updated}</span>,
          <div style={{ display: "flex", gap: 6 }} onClick={(e) => e.stopPropagation()}>
            <Btn small onClick={() => openLookup(l.id)}>Edit</Btn>
            <Btn small>Clone</Btn>
          </div>,
        ])}
        onRow={(ri) => openLookup(filtered[ri].id)}
      />
    </div>
  );
}

const LOOKUP_STEPS = [
  { label: "Definition", sub: "Basic + Products" },
  { label: "Items", sub: "Allowed values" },
];

function LookupEditor({ onBack, lookupId }) {
  const lookup = MOCK_LOOKUPS.find((l) => l.id === lookupId) || MOCK_LOOKUPS[2]; // default to Gender for "new"
  const isNew = lookupId === "new";
  const [step, setStep] = useState(0);
  const items = MOCK_LOOKUP_ITEMS[lookup.id] || FALLBACK_ITEMS;
  const [selectedItem, setSelectedItem] = useState(0);
  const [hierarchical, setHierarchical] = useState(lookup.hierarchical);
  const item = items[selectedItem] || items[0];
  const langs = Object.keys(item.names || { en: "" });

  return (
    <div>
      <StepHeader
        crumbs={["Data Lookups", isNew ? "New Lookup" : lookup.name]}
        title={isNew ? "New Lookup" : `Editing — ${lookup.name}`}
        sub="A lookup defines an allowed set of values. Items are the rows; codes are stable, names are translated."
        right={<>
          <Btn small onClick={onBack}>← Back to list</Btn>
          {!isNew && <Btn small>Clone Lookup</Btn>}
        </>}
      />

      <FlowStepper steps={LOOKUP_STEPS} current={step} onJump={setStep} />
      <FooterBar
        top
        onBack={step === 0 ? onBack : () => setStep(step - 1)}
        onNext={step === LOOKUP_STEPS.length - 1 ? onBack : () => setStep(step + 1)}
        nextLabel={step === LOOKUP_STEPS.length - 1 ? "Save & Close ✓" : "Next →"}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {step === 0 && <>
          <Card>
            <SectionTitle sub="How this lookup is identified across products">Basic Info</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <InputField label="Lookup Name" value={isNew ? "" : lookup.name} placeholder="e.g. Country List" small />
              <InputField label="Lookup Code" value={isNew ? "" : lookup.code} placeholder="e.g. GEO-CTRY" small />
              <InputField label="Owner" value="Raef Eid" small />
              <InputField label="Status" type="select" options={["Draft", "Active", "Archived"]} value={isNew ? "Draft" : lookup.status} small />
            </div>
            <InputField label="Description" type="textarea" value={isNew ? "" : lookup.description} placeholder="What this lookup is for and where it's used…" small />
          </Card>

          <Card>
            <SectionTitle sub="Which products can use this lookup. A lookup can be shared across many products.">Products</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {Object.entries(PRODUCT_META).map(([k, m]) => {
                const on = isNew ? false : lookup.products.includes(k);
                return (
                  <div key={k} style={{
                    padding: "12px 14px", borderRadius: 10, cursor: "pointer",
                    border: `1px solid ${on ? m.color : COLORS.border}`,
                    background: on ? m.color + "18" : COLORS.surfaceAlt,
                    display: "flex", alignItems: "center", gap: 10,
                  }}>
                    <span style={{
                      fontFamily: mono, fontSize: 11, fontWeight: 800, padding: "2px 7px",
                      borderRadius: 4, background: m.color + "33", color: m.color,
                      border: `1px solid ${m.color}55`,
                    }}>{m.label}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>{m.full}</div>
                      <div style={{ fontSize: 10, color: COLORS.textDim, marginTop: 2 }}>{on ? "Available" : "Not enabled"}</div>
                    </div>
                    <div style={{
                      width: 34, height: 18, borderRadius: 10, background: on ? m.color : COLORS.surfaceHi,
                      position: "relative", border: `1px solid ${COLORS.border}`,
                    }}>
                      <div style={{ position: "absolute", top: 1, left: on ? 17 : 1, width: 14, height: 14, borderRadius: "50%", background: "#fff", transition: "left 0.15s" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <SectionTitle sub="Hierarchical lookups are scoped under a parent lookup item (e.g. Emirates within Country UAE)">Hierarchy</SectionTitle>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "12px 14px", background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10,
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>Hierarchical lookup</div>
                <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>Each item references a parent item from another lookup</div>
              </div>
              <div onClick={() => setHierarchical(!hierarchical)} style={{
                width: 34, height: 18, borderRadius: 10, background: hierarchical ? COLORS.accent : COLORS.surfaceHi,
                position: "relative", cursor: "pointer", border: `1px solid ${COLORS.border}`,
              }}>
                <div style={{ position: "absolute", top: 1, left: hierarchical ? 17 : 1, width: 14, height: 14, borderRadius: "50%", background: "#fff", transition: "left 0.15s" }} />
              </div>
            </div>
            {hierarchical && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
                <InputField label="Parent Lookup" type="select" options={MOCK_LOOKUPS.filter((l) => l.id !== lookup.id).map((l) => l.name)} value={lookup.parent || ""} small />
                <div style={{
                  padding: "10px 12px", borderRadius: 8, background: COLORS.purpleSoft,
                  border: `1px solid ${COLORS.purple}44`, fontSize: 11, color: COLORS.textMuted, lineHeight: 1.5,
                }}>
                  Each item below will be linked to one specific item of the parent lookup.
                </div>
              </div>
            )}
          </Card>
        </>}

        {step === 1 && <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 16 }}>
          {/* LEFT — Items table */}
          <Card style={{ padding: 0 }}>
            <div style={{ padding: "18px 22px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, color: COLORS.text }}>Lookup Items</div>
                <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 4 }}>Click any row to edit its translations and tags</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Btn small>Import CSV</Btn>
                <Btn small primary>＋ Add Item</Btn>
              </div>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: COLORS.surfaceAlt }}>
                  {["#", "Code", "Name (EN)", "Name (AR)", hierarchical ? "Parent" : "Tags", "Sort"].map((c, i) => (
                    <th key={i} style={{ textAlign: "left", padding: "10px 14px", color: COLORS.textDim, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: `1px solid ${COLORS.border}` }}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((it, i) => {
                  const sel = selectedItem === i;
                  return (
                    <tr key={it.id} onClick={() => setSelectedItem(i)} style={{
                      borderBottom: i < items.length - 1 ? `1px solid ${COLORS.border}` : "none",
                      background: sel ? COLORS.accentSoft : "transparent", cursor: "pointer",
                    }}>
                      <td style={{ padding: "12px 14px", fontFamily: mono, fontSize: 11, color: COLORS.textDim }}>{String(i + 1).padStart(2, "0")}</td>
                      <td style={{ padding: "12px 14px", fontFamily: mono, fontSize: 12, color: COLORS.accent }}>{it.code}</td>
                      <td style={{ padding: "12px 14px", fontWeight: 600 }}>{it.names.en}</td>
                      <td style={{ padding: "12px 14px", color: COLORS.textMuted, direction: "rtl", textAlign: "right" }}>{it.names.ar || "—"}</td>
                      <td style={{ padding: "12px 14px" }}>
                        {hierarchical
                          ? <Badge color={COLORS.purple}>{it.parent || "—"}</Badge>
                          : (it.tags && it.tags.length
                              ? <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{it.tags.map((t) => <Badge key={t} color={COLORS.textMuted}>{t}</Badge>)}</div>
                              : <span style={{ fontSize: 12, color: COLORS.textDim }}>—</span>)}
                      </td>
                      <td style={{ padding: "12px 14px", fontFamily: mono, fontSize: 12, color: COLORS.textDim }}>{it.sort}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>

          {/* RIGHT — Item Detail */}
          <Card>
            <div style={{ fontWeight: 800, fontSize: 17, color: COLORS.text }}>Item Detail</div>
            <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 4, marginBottom: 16 }}>Editing: <span style={{ color: COLORS.accent, fontFamily: mono }}>{item.code}</span></div>

            <InputField label="Item Code" value={item.code} small />
            <InputField label="Sort Order" type="number" value={String(item.sort)} small />

            {hierarchical && (
              <InputField label="Parent Item" type="select" options={["UAE", "KSA", "QAT", "OMN", "KWT", "BHR"]} value={item.parent || "UAE"} small />
            )}

            <div style={{ marginTop: 14, padding: 14, background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 10 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ fontSize: 10, color: COLORS.textDim, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>Translated Names</div>
                <Btn small>＋ Language</Btn>
              </div>
              {langs.map((lng, i) => (
                <div key={lng} style={{ display: "grid", gridTemplateColumns: "60px 1fr", gap: 10, alignItems: "center", marginTop: i ? 10 : 0 }}>
                  <span style={{
                    fontFamily: mono, fontSize: 11, fontWeight: 700, padding: "4px 8px",
                    borderRadius: 4, background: COLORS.accentSoft, color: COLORS.accent,
                    textAlign: "center", textTransform: "uppercase",
                  }}>{lng}</span>
                  <input defaultValue={item.names[lng]} dir={lng === "ar" ? "rtl" : "ltr"} style={{
                    width: "100%", boxSizing: "border-box", background: COLORS.surface, border: `1px solid ${COLORS.border}`,
                    borderRadius: 6, padding: "8px 10px", color: COLORS.text, fontSize: 13, fontFamily: font, outline: "none",
                  }} />
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14 }}>
              <label style={{ display: "block", fontSize: 11, color: COLORS.textDim, marginBottom: 5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Tags</label>
              <div style={{
                display: "flex", flexWrap: "wrap", gap: 6, padding: "8px 10px",
                background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 8, minHeight: 38,
              }}>
                {(item.tags || []).map((t) => (
                  <span key={t} style={{
                    display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px",
                    borderRadius: 14, background: COLORS.surface, border: `1px solid ${COLORS.border}`,
                    fontSize: 11, color: COLORS.text, fontWeight: 600,
                  }}>{t}<span style={{ color: COLORS.textDim, cursor: "pointer" }}>×</span></span>
                ))}
                <input placeholder="Add tag…" style={{
                  flex: 1, minWidth: 100, background: "transparent", border: "none",
                  color: COLORS.text, fontSize: 12, fontFamily: font, outline: "none",
                }} />
              </div>
            </div>

            <div style={{ marginTop: 14, padding: 14, background: COLORS.purpleSoft, border: `1px solid ${COLORS.purple}44`, borderRadius: 10 }}>
              <div style={{ fontSize: 10, color: COLORS.purple, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>ℹ Codes are stable, names are localized</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted, lineHeight: 1.55 }}>Use <span style={{ fontFamily: mono, color: COLORS.text }}>Item Code</span> for integrations and rules. Translated names are for human-facing UI only.</div>
            </div>
          </Card>
        </div>}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// PLACEHOLDER for non-active menu items
// ════════════════════════════════════════════════════════════════════
function Placeholder({ title, icon }) {
  return (
    <div>
      <StepHeader title={title} sub="This module is planned for a future iteration" />
      <Card style={{ padding: 80, textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 14 }}>{icon}</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 6 }}>{title}</div>
        <div style={{ fontSize: 13, color: COLORS.textDim, maxWidth: 420, margin: "0 auto" }}>
          We're focusing V4 on Transactions, Documents, and Rules &amp; Tagging. This area will be designed in a later iteration.
        </div>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// MAIN APP — LEFT SIDEBAR NAVIGATION
// ════════════════════════════════════════════════════════════════════

const NAV = [
  { k: "dashboard", l: "Dashboard", icon: "◫", active: false },
  { k: "ai", l: "AI Configurator", icon: "✦", active: false },
  { k: "transactions", l: "Transactions", icon: "⬡", active: true },
  { k: "documents", l: "Documents", icon: "◉", active: true },
  { k: "rules", l: "Rules & Tagging", icon: "⚙", active: true },
  { k: "batches", l: "Batches & Jobs", icon: "⧗", active: false },
  { k: "users", l: "Users & Groups", icon: "◈", active: false },
  { k: "lookups", l: "Data Lookups", icon: "⌘", active: true },
  { k: "integration", l: "Integration", icon: "⇆", active: false },
  { k: "sysadmin", l: "System Admin", icon: "⚒", active: false },
  { k: "settings", l: "Settings", icon: "⚙", active: false },
];

export default function FotoVerifaiWizard() {
  const [nav, setNav] = useState("documents");
  const [collapsed, setCollapsed] = useState(false);

  // Documents internal state
  const [docStep, setDocStep] = useState(0); // 0=list, 1=editor, 2=template
  // Transactions internal state
  const [trxStep, setTrxStep] = useState(0); // 0=list, 1..6 wizard
  const [editingTrxName, setEditingTrxName] = useState(null);
  // Data Lookups internal state
  const [lookupStep, setLookupStep] = useState(0); // 0=list, 1=editor
  const [editingLookupId, setEditingLookupId] = useState(null);

  const renderDocuments = () => {
    switch (docStep) {
      case 0: return <DocumentsDashboard openDoc={() => setDocStep(1)} />;
      case 1: return <DocumentEditor onBack={() => setDocStep(0)} openTemplate={() => setDocStep(2)} />;
      case 2: return <TemplateEditor onBack={() => setDocStep(1)} templateMode="Structured" />;
      default: return null;
    }
  };

  const openExistingTrx = (name) => { setEditingTrxName(name); setTrxStep(1); };
  const newTrx = () => { setEditingTrxName(null); setTrxStep(1); };
  const jump = (n) => setTrxStep(n + 1); // FlowStepper indices map to wizard steps 1..6
  const renderTransactions = () => {
    const editing = !!editingTrxName;
    const common = { onJump: editing ? jump : undefined, editingName: editingTrxName };
    switch (trxStep) {
      case 0: return <TransactionsDashboard openTrx={openExistingTrx} newTrx={newTrx} />;
      case 1: return <CreateTransaction onBack={() => setTrxStep(0)} onNext={() => setTrxStep(2)} {...common} />;
      case 2: return <TransactionDefinition onBack={() => setTrxStep(1)} onNext={() => setTrxStep(3)} {...common} />;
      case 3: return <TransactionParties onBack={() => setTrxStep(2)} onNext={() => setTrxStep(4)} {...common} />;
      case 4: return <RelatedDocuments onBack={() => setTrxStep(3)} onNext={() => setTrxStep(5)} {...common} />;
      case 5: return <RuleBuilder crumbs={["Transactions", editingTrxName || "Vehicle Registration Transfer", "Rules"]} onBack={() => setTrxStep(4)} onNext={() => setTrxStep(6)} {...common} />;
      case 6: return <TestTransaction onBack={() => setTrxStep(5)} onPublish={() => setTrxStep(0)} {...common} />;
      default: return null;
    }
  };

  const openLookup = (id) => { setEditingLookupId(id); setLookupStep(1); };
  const renderLookups = () => {
    switch (lookupStep) {
      case 0: return <DataLookupsDashboard openLookup={openLookup} />;
      case 1: return <LookupEditor onBack={() => setLookupStep(0)} lookupId={editingLookupId} />;
      default: return null;
    }
  };

  const renderContent = () => {
    switch (nav) {
      case "documents": return renderDocuments();
      case "transactions": return renderTransactions();
      case "rules": return <RulesAndTagging />;
      case "lookups": return renderLookups();
      case "dashboard": return <Placeholder title="Dashboard" icon="◫" />;
      case "ai": return <Placeholder title="AI Configurator" icon="✦" />;
      case "batches": return <Placeholder title="Batches & Jobs" icon="⧗" />;
      case "users": return <Placeholder title="Users & Groups" icon="◈" />;
      case "integration": return <Placeholder title="Integration" icon="⇆" />;
      case "sysadmin": return <Placeholder title="System Admin" icon="⚒" />;
      case "settings": return <Placeholder title="Settings" icon="⚙" />;
      default: return null;
    }
  };

  return (
    <div style={{
      fontFamily: font, background: COLORS.bg, color: COLORS.text,
      minHeight: "100vh", display: "flex",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        :root { color-scheme: ${prefersLight ? "light" : "dark"}; }
        html, body { background: ${COLORS.bg}; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: ${COLORS.borderHi}; }
        input:focus, select:focus, textarea:focus { border-color: ${COLORS.accent} !important; box-shadow: 0 0 0 2px ${COLORS.accentGlow}; }
        button { font-family: ${font}; }
      `}</style>

      {/* LEFT SIDEBAR */}
      <aside style={{
        width: collapsed ? 64 : 272, flexShrink: 0, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`,
        display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh",
        transition: "width 0.2s ease",
      }}>
        {/* Logo */}
        <div style={{ padding: collapsed ? "16px 12px" : "20px 22px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 12, position: "relative" }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.purple})`,
            display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 15, flexShrink: 0,
          }}>FV</div>
          {!collapsed && <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: COLORS.text, letterSpacing: "-0.01em" }}>FotoVerifai</div>
            <div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: mono }}>Studio · v4</div>
          </div>}
          <div onClick={() => setCollapsed(!collapsed)} title={collapsed ? "Expand sidebar" : "Collapse sidebar"} style={{
            position: "absolute", top: "50%", right: -12, transform: "translateY(-50%)",
            width: 24, height: 24, borderRadius: "50%", background: COLORS.surfaceAlt,
            border: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: COLORS.textMuted, fontSize: 12, zIndex: 5,
          }}>{collapsed ? "›" : "‹"}</div>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, overflowY: "auto", padding: "14px 10px" }}>
          {NAV.map((n) => {
            const selected = nav === n.k;
            const disabled = !n.active;
            return (
              <div
                key={n.k}
                onClick={() => {
                  if (disabled) { setNav(n.k); return; }
                  setNav(n.k);
                  if (n.k === "documents") setDocStep(0);
                  if (n.k === "transactions") { setTrxStep(0); setEditingTrxName(null); }
                  if (n.k === "lookups") { setLookupStep(0); setEditingLookupId(null); }
                }}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "10px 12px", borderRadius: 9, cursor: "pointer",
                  marginBottom: 2, position: "relative",
                  background: selected ? COLORS.accentSoft : "transparent",
                  color: selected ? COLORS.text : disabled ? COLORS.textDim : COLORS.textMuted,
                  borderLeft: `3px solid ${selected ? COLORS.accent : "transparent"}`,
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { if (!selected) e.currentTarget.style.background = COLORS.surfaceAlt; }}
                onMouseLeave={(e) => { if (!selected) e.currentTarget.style.background = "transparent"; }}
              >
                <span title={collapsed ? n.l : undefined} style={{
                  width: 22, textAlign: "center", fontSize: 14,
                  color: selected ? COLORS.accent : disabled ? COLORS.textDim : COLORS.textMuted,
                }}>{n.icon}</span>
                {!collapsed && <span style={{ fontSize: 13, fontWeight: selected ? 700 : 600, flex: 1 }}>{n.l}</span>}
                {!collapsed && disabled && <span style={{ fontSize: 9, color: COLORS.textDim, fontFamily: mono }}>soon</span>}
              </div>
            );
          })}
        </nav>

        {/* User footer */}
        <div style={{ padding: collapsed ? "14px 12px" : "14px 18px", borderTop: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 12, justifyContent: collapsed ? "center" : "flex-start" }}>
          <div style={{
            width: 32, height: 32, borderRadius: "50%", background: COLORS.accentSoft,
            display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.accent, fontWeight: 700, fontSize: 12, flexShrink: 0,
          }}>RE</div>
          {!collapsed && <>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.text }}>Raef Eid</div>
              <div style={{ fontSize: 10, color: COLORS.textDim }}>Admin · Acme</div>
            </div>
            <span style={{ color: COLORS.textDim, cursor: "pointer" }}>⋮</span>
          </>}
        </div>
      </aside>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Top bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: collapsed ? "6px 20px" : "12px 28px", borderBottom: `1px solid ${COLORS.border}`,
          background: COLORS.surface,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <input placeholder="🔎  Quick search…" style={{
              width: collapsed ? 240 : 320, background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`,
              borderRadius: 8, padding: collapsed ? "5px 12px" : "8px 14px", color: COLORS.text, fontSize: 12, fontFamily: font, outline: "none",
            }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {!collapsed && <Btn small ghost>What's new</Btn>}
            <Btn small ghost>Help</Btn>
            <span style={{
              width: 8, height: 8, borderRadius: "50%", background: COLORS.success, marginLeft: 6,
            }} />
            {!collapsed && <span style={{ fontSize: 11, color: COLORS.textDim }}>All systems healthy</span>}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: collapsed ? "20px 32px" : "28px 40px", overflowY: "auto" }}>
          <div style={{ maxWidth: "100%", margin: 0 }}>
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
