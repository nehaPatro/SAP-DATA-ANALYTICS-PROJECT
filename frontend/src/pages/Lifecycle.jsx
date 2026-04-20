import { useState } from 'react';
import { CheckCircle2, ChevronRight, Info, ArrowRight } from 'lucide-react';

const steps = [
  {
    id: 1,
    tcode: "CO01",
    title: "Create Production Order",
    subtitle: "Manual Order Creation",
    color: "#6366f1",
    status: "Created",
    icon: "📋",
    description: "Transaction CO01 is used to create a new Production Order manually for a material at a specific plant.",
    details: [
      "Enter Material Code and Plant Code (e.g., SM01)",
      "System copies BOM components and Routing operations automatically",
      "Specify Order Quantity (e.g., 100 EA) and Scheduling Date",
      "Click Release button — system confirms 'Release carried out'",
      "Run Material Availability Check to verify components",
      "Save — system assigns unique Order Number (e.g., 6600000881)",
    ],
    keyFields: [
      { label: "Material", value: "FG-PUMP-100" },
      { label: "Plant", value: "SM01" },
      { label: "Order Type", value: "PP01" },
      { label: "Quantity", value: "100 EA" },
      { label: "Scheduling", value: "Current Date" },
    ],
    note: "Auto-release can be configured via Production Scheduling Profile in Material Master.",
  },
  {
    id: 2,
    tcode: "MD16",
    title: "Convert Planned Order",
    subtitle: "MRP → Production Order",
    color: "#0ea5e9",
    status: "Released",
    icon: "🔄",
    description: "Transaction MD16 converts MRP-generated Planned Orders into executable Production Orders.",
    details: [
      "MRP run (MD01/MD02) creates Planned Orders for material shortages",
      "Open MD16 and select 'MRP Controller' radio button",
      "Enter Plant Code, MRP Controller (e.g., 010 SFG(EWH)), and End Selection Date",
      "System displays list of all open Planned Orders matching the criteria",
      "Select the row(s) to convert and click 'Convert to Production Order'",
      "Original Planned Order is permanently deleted; Production Order is created",
    ],
    keyFields: [
      { label: "Plant", value: "PU01" },
      { label: "MRP Controller", value: "010 SFG(EWH)" },
      { label: "Selection Date", value: "31.10.2024" },
      { label: "Planned Order", value: "→ Deleted" },
      { label: "Output", value: "Production Order" },
    ],
    note: "Once converted, the Planned Order is permanently deleted and will not reappear in MRP.",
  },
  {
    id: 3,
    tcode: "CO02",
    title: "Change Production Order",
    subtitle: "Modify Existing Order",
    color: "#06b6d4",
    status: "Released",
    icon: "✏️",
    description: "Transaction CO02 allows modification of an existing Production Order — quantity, dates, BOM/Routing refresh, and TECO.",
    details: [
      "Open CO02 and enter the Production Order Number",
      "System navigates to Production Order Change: Header screen",
      "Update Total Quantity field (e.g., 100 → 9,000)",
      "Modify start/finish dates and component assignments as required",
      "Refresh BOM/Routing if master data was updated after order creation",
      "Save — system confirms 'Order number XXXXXXXXXX saved'",
    ],
    keyFields: [
      { label: "Order No.", value: "6600000887" },
      { label: "Old Quantity", value: "100 EA" },
      { label: "New Quantity", value: "9,000 EA" },
      { label: "BOM Refresh", value: "Optional" },
      { label: "Status After", value: "REL" },
    ],
    note: "CO02 is also used to apply TECO status via Functions → Restrict Processing → Complete Technically.",
  },
  {
    id: 4,
    tcode: "CO15",
    title: "Confirm Production Order",
    subtitle: "Post Actual Production",
    color: "#22c55e",
    status: "Confirmed",
    icon: "✅",
    description: "Transaction CO15 records actual production and triggers simultaneous Goods Issue (261) and Goods Receipt (101).",
    details: [
      "Enter Production Order Number in CO15",
      "Input Yield Quantity (actual produced — e.g., 5,000 EA)",
      "Select Confirmation Type: Partial / Final / Auto. Final",
      "Click 'Goods Movements' button to review automatic postings",
      "GR (101): finished goods added to unrestricted stock",
      "GI (261): raw material/component inventory reduced",
      "Save — system posts confirmation and goods movements simultaneously",
    ],
    keyFields: [
      { label: "Yield Qty", value: "5,000 EA" },
      { label: "Conf. Type", value: "Final" },
      { label: "GR Mvmt", value: "101 (Receipt)" },
      { label: "GI Mvmt", value: "261 (Issue)" },
      { label: "Cost Debit", value: "Activity + GI" },
    ],
    note: "Failed goods movements due to stock deficit must be reprocessed via COGI.",
  },
  {
    id: 5,
    tcode: "TECO",
    title: "Technical Completion",
    subtitle: "Order Closure",
    color: "#f59e0b",
    status: "TECO",
    icon: "🏁",
    description: "TECO is the final milestone, applied via CO02 → Functions → Restrict Processing → Complete Technically.",
    details: [
      "Open CO02 and enter the Production Order Number",
      "Navigate to Functions → Restrict Processing → Complete Technically",
      "System updates order status to: TECO MSPT MANC NTUP PCC",
      "No further goods movements can be posted against the order",
      "Order is removed from MRP and stock/requirements list",
      "All component reservations are automatically deleted",
      "Controlling can now perform variance calculations and cost settlement",
    ],
    keyFields: [
      { label: "Status", value: "TECO" },
      { label: "Goods Mvmt", value: "Blocked" },
      { label: "MRP Impact", value: "Removed" },
      { label: "Reservations", value: "Deleted" },
      { label: "CO Action", value: "Variance Calc" },
    ],
    note: "TECO can be reversed (Un-TECO) if required, restoring the order to active status.",
  },
];

export default function Lifecycle() {
  const [activeStep, setActiveStep] = useState(0);
  const step = steps[activeStep];

  return (
    <div style={{ padding: 24 }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>End-to-End Production Order Flow</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Order Lifecycle Visualization</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          Click each step to explore detailed procedures, key fields, and SAP transaction guidance.
        </div>
      </div>

      {/* Stepper */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 32, overflowX: 'auto', paddingBottom: 4 }}>
        {steps.map((s, i) => (
          <div key={s.id} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? '1' : 'none' }}>
            <button
              onClick={() => setActiveStep(i)}
              style={{
                background: i === activeStep ? s.color : (i < activeStep ? `${s.color}30` : 'var(--bg-card)'),
                border: `2px solid ${i <= activeStep ? s.color : 'var(--border)'}`,
                borderRadius: 12,
                padding: '12px 16px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                minWidth: 130,
                textAlign: 'center',
                position: 'relative',
              }}
            >
              <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
              <div style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.5px',
                color: i === activeStep ? 'white' : s.color,
                marginBottom: 2,
              }}>{s.tcode}</div>
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                color: i === activeStep ? 'white' : 'var(--text-secondary)',
                lineHeight: 1.2,
              }}>{s.title}</div>
              {i < activeStep && (
                <div style={{ position: 'absolute', top: 6, right: 6 }}>
                  <CheckCircle2 size={12} color={s.color} />
                </div>
              )}
            </button>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: 2, background: i < activeStep ? `linear-gradient(90deg, ${steps[i].color}, ${steps[i+1].color})` : 'var(--border)', margin: '0 4px', minWidth: 20 }} />
            )}
          </div>
        ))}
      </div>

      {/* Detail Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Left: Steps */}
        <div className="glass-card" style={{ padding: 24, borderLeft: `4px solid ${step.color}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 28 }}>{step.icon}</div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span className="tcode-chip">{step.tcode}</span>
                <span className={`status-badge status-${step.status.toLowerCase()}`}>{step.status}</span>
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{step.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{step.subtitle}</div>
            </div>
          </div>

          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>{step.description}</p>

          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: 12 }}>Step-by-Step Procedure</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {step.details.map((d, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: `${step.color}20`, border: `1px solid ${step.color}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: step.color, flexShrink: 0, marginTop: 1 }}>
                  {i + 1}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{d}</div>
              </div>
            ))}
          </div>

          {step.note && (
            <div style={{ marginTop: 20, background: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.2)', borderRadius: 8, padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <Info size={14} color="#0ea5e9" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}><b style={{ color: '#0ea5e9' }}>Note:</b> {step.note}</div>
            </div>
          )}
        </div>

        {/* Right: Key Fields + Navigation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: 16 }}>Key Fields & Values</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {step.keyFields.map(f => (
                <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{f.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'Space Grotesk' }}>{f.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step Navigation */}
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: 14 }}>Order Status Flow</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {['Created', 'Released', 'Confirmed', 'TECO'].map((s, i) => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span className={`status-badge status-${s.toLowerCase()}`}>{s}</span>
                  {i < 3 && <ArrowRight size={12} color="var(--text-muted)" />}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.7 }}>
              Production Orders progress through these statuses. Each transaction in the lifecycle corresponds to a status transition, ensuring controlled manufacturing execution.
            </div>
          </div>

          {/* Navigate Steps */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
              style={{ flex: 1, padding: '10px 0', background: activeStep === 0 ? 'var(--bg-secondary)' : 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, color: activeStep === 0 ? 'var(--text-muted)' : 'var(--text-primary)', cursor: activeStep === 0 ? 'not-allowed' : 'pointer', fontFamily: 'DM Sans', fontSize: 13, fontWeight: 500 }}
            >
              ← Previous Step
            </button>
            <button
              onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
              disabled={activeStep === steps.length - 1}
              style={{ flex: 1, padding: '10px 0', background: activeStep === steps.length - 1 ? 'var(--bg-secondary)' : step.color, border: `1px solid ${step.color}`, borderRadius: 8, color: 'white', cursor: activeStep === steps.length - 1 ? 'not-allowed' : 'pointer', fontFamily: 'DM Sans', fontSize: 13, fontWeight: 600, opacity: activeStep === steps.length - 1 ? 0.5 : 1 }}
            >
              Next Step →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
