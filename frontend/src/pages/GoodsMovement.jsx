import { ArrowDown, ArrowUp, Package, Warehouse, Factory, CheckCircle2, AlertCircle, Info } from 'lucide-react';

const movementTypes = [
  {
    type: "261",
    name: "Goods Issue",
    direction: "OUT",
    icon: ArrowUp,
    color: "#ef4444",
    bgColor: "rgba(239,68,68,0.08)",
    title: "Component Consumption",
    desc: "Reduces inventory of raw materials and semi-finished components when production starts.",
    trigger: "Automatically triggered during CO15 confirmation (Backflushing) or manually via MIGO",
    impact: "Reduces unrestricted stock of components in storage location",
    mvtClass: "Goods Issue",
    examples: [
      { material: "RM-STEEL-316", desc: "Stainless Steel Sheet", qty: "12 KG", plant: "SM01", sloc: "0001" },
      { material: "RM-SEAL-FKM", desc: "FKM O-Ring Seal Set", qty: "4 SET", plant: "SM01", sloc: "0001" },
      { material: "RM-BEARING-6", desc: "Ball Bearing 6205", qty: "2 EA", plant: "SM01", sloc: "0001" },
    ]
  },
  {
    type: "101",
    name: "Goods Receipt",
    direction: "IN",
    icon: ArrowDown,
    color: "#22c55e",
    bgColor: "rgba(34,197,94,0.08)",
    title: "Finished Goods Receipt",
    desc: "Increases inventory of the produced material (finished or semi-finished goods) upon production completion.",
    trigger: "Automatically triggered during CO15 confirmation when all operations are confirmed",
    impact: "Increases unrestricted stock of finished/semi-finished goods in receiving storage location",
    mvtClass: "Goods Receipt",
    examples: [
      { material: "FG-PUMP-100", desc: "Centrifugal Pump 100L", qty: "100 EA", plant: "SM01", sloc: "FG01" },
    ]
  }
];

const confirmationFlow = [
  { step: 1, icon: Factory, label: "Open CO15", desc: "Enter Production Order Number" },
  { step: 2, icon: Package, label: "Enter Yield", desc: "Actual produced quantity" },
  { step: 3, icon: ArrowUp, label: "Goods Issue (261)", desc: "Component inventory reduced" },
  { step: 4, icon: ArrowDown, label: "Goods Receipt (101)", desc: "Finished goods received" },
  { step: 5, icon: CheckCircle2, label: "Save & Post", desc: "Confirmation document created" },
];

export default function GoodsMovement() {
  return (
    <div style={{ padding: 24 }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>Transaction CO15 – Production Order Confirmation</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Confirmation & Goods Movement</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Order Confirmation in CO15 simultaneously posts three activities: a <strong>Confirmation Document</strong>,
          a <strong>Goods Issue (Movement Type 261)</strong> consuming components, and a <strong>Goods Receipt (Movement Type 101)</strong> receiving finished goods.
        </div>
      </div>

      {/* Confirmation Flow */}
      <div className="glass-card" style={{ padding: 24, marginBottom: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 20 }}>CO15 Confirmation Flow</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          {confirmationFlow.map((s, i) => (
            <div key={s.step} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: `linear-gradient(135deg, #0ea5e9, #6366f1)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 10px',
                  boxShadow: '0 4px 12px rgba(14,165,233,0.3)',
                }}>
                  <s.icon size={20} color="white" />
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>{s.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.desc}</div>
              </div>
              {i < confirmationFlow.length - 1 && (
                <div style={{ width: 30, height: 2, background: 'linear-gradient(90deg, #0ea5e9, #6366f1)', flexShrink: 0 }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Movement Type Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {movementTypes.map(mt => (
          <div key={mt.type} className="glass-card" style={{ padding: 24, borderLeft: `4px solid ${mt.color}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: mt.bgColor, border: `1px solid ${mt.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <mt.icon size={20} color={mt.color} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 20, fontWeight: 800, fontFamily: 'Space Grotesk', color: mt.color }}>MVT {mt.type}</span>
                  <span style={{ fontSize: 11, padding: '2px 8px', background: `${mt.color}20`, border: `1px solid ${mt.color}40`, borderRadius: 4, color: mt.color, fontWeight: 600 }}>{mt.direction}</span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{mt.name} — {mt.title}</div>
              </div>
            </div>

            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>{mt.desc}</p>

            <div style={{ background: 'var(--bg-secondary)', borderRadius: 8, padding: '10px 14px', marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>Trigger</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{mt.trigger}</div>
            </div>

            <div style={{ background: `${mt.color}08`, border: `1px solid ${mt.color}20`, borderRadius: 8, padding: '10px 14px', marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: mt.color, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>Stock Impact</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{mt.impact}</div>
            </div>

            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>Example Postings</div>
            <table>
              <thead>
                <tr><th>Material</th><th>Description</th><th>Qty</th><th>SLoc</th></tr>
              </thead>
              <tbody>
                {mt.examples.map(e => (
                  <tr key={e.material}>
                    <td style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontFamily: 'Space Grotesk', fontSize: 11 }}>{e.material}</td>
                    <td style={{ color: 'var(--text-primary)' }}>{e.desc}</td>
                    <td style={{ fontWeight: 600, color: mt.color }}>{e.qty}</td>
                    <td>{e.sloc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      {/* Info Box */}
      <div className="glass-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <Info size={18} color="#0ea5e9" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Automatic vs Manual Goods Movements</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#22c55e', marginBottom: 6 }}>Auto Goods Receipt (GR)</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  Activated when the control key of the <b>last operation</b> in the routing specifies auto GR. Also configurable via the Production Scheduling Profile in the Material Master work scheduling view.
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#ef4444', marginBottom: 6 }}>Auto Goods Issue (GI) – Backflushing</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  Triggered when the <b>Backflushing indicator</b> is set in the Material Master MRP1 view. Components with this indicator are automatically consumed using Movement Type 261 during confirmation.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
