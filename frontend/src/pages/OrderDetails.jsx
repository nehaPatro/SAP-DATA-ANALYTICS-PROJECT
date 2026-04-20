import { useState } from 'react';
import { productionOrders, bomComponents, routingSteps, costSummary } from '../data/mockData';
import { Package, Layers, Route, DollarSign, ChevronDown, TrendingUp, TrendingDown } from 'lucide-react';

const tabs = [
  { id: 'bom', label: 'BOM Components', icon: Layers },
  { id: 'routing', label: 'Routing Steps', icon: Route },
  { id: 'cost', label: 'Cost Summary', icon: DollarSign },
];

export default function OrderDetails({ searchQuery }) {
  const [selectedOrder, setSelectedOrder] = useState(productionOrders[0]);
  const [activeTab, setActiveTab] = useState('bom');

  const filtered = productionOrders.filter(o => {
    const q = searchQuery.toLowerCase();
    return !q || o.id.includes(q) || o.material.toLowerCase().includes(q) || o.materialDesc.toLowerCase().includes(q);
  });

  const statusClass = selectedOrder.status.toLowerCase();

  return (
    <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, alignItems: 'flex-start' }}>
      {/* Order List */}
      <div className="glass-card" style={{ padding: 0, maxHeight: 'calc(100vh - 120px)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Production Orders</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{filtered.length} orders found</div>
        </div>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {filtered.map(o => (
            <div
              key={o.id}
              onClick={() => setSelectedOrder(o)}
              style={{
                padding: '12px 16px',
                borderBottom: '1px solid rgba(30,45,74,0.5)',
                cursor: 'pointer',
                background: selectedOrder.id === o.id ? 'var(--bg-card-hover)' : 'transparent',
                borderLeft: selectedOrder.id === o.id ? '3px solid var(--accent-blue)' : '3px solid transparent',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span className="tcode-chip" style={{ fontSize: 11 }}>{o.id}</span>
                <span className={`status-badge status-${o.status.toLowerCase()}`}>{o.status}</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{o.material}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{o.materialDesc}</div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>{o.plant} · {o.qty.toLocaleString()} {o.uom}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail View */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Header Card */}
        <div className="glass-card" style={{ padding: 24, borderLeft: `4px solid var(--accent-blue)` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span className="tcode-chip">Order #{selectedOrder.id}</span>
                <span className={`status-badge status-${statusClass}`}>{selectedOrder.status}</span>
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>{selectedOrder.materialDesc}</div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', fontFamily: 'Space Grotesk' }}>{selectedOrder.material}</div>
            </div>
            <Package size={32} color="var(--accent-blue)" style={{ opacity: 0.5 }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { label: 'Plant', value: selectedOrder.plant },
              { label: 'Quantity', value: `${selectedOrder.qty.toLocaleString()} ${selectedOrder.uom}` },
              { label: 'Work Center', value: selectedOrder.workcenter },
              { label: 'Start Date', value: selectedOrder.startDate },
            ].map(f => (
              <div key={f.label} style={{ background: 'var(--bg-secondary)', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 4 }}>{f.label}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'Space Grotesk' }}>{f.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg-secondary)', borderRadius: 10, padding: 4 }}>
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{
                flex: 1, padding: '8px 0', borderRadius: 7,
                background: activeTab === id ? 'var(--bg-card)' : 'transparent',
                border: activeTab === id ? '1px solid var(--border)' : 'none',
                color: activeTab === id ? 'var(--text-primary)' : 'var(--text-muted)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                fontSize: 13, fontWeight: 500, fontFamily: 'DM Sans',
                transition: 'all 0.2s',
              }}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'bom' && (
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>Bill of Materials Components</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Components to be consumed (Movement Type 261 – Goods Issue)</div>
            <table>
              <thead>
                <tr><th>Component</th><th>Description</th><th>Qty</th><th>UoM</th><th>Mvmt Type</th><th>Plan Cost (€)</th></tr>
              </thead>
              <tbody>
                {bomComponents.map(c => (
                  <tr key={c.component}>
                    <td><span style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontFamily: 'Space Grotesk', fontSize: 12 }}>{c.component}</span></td>
                    <td style={{ color: 'var(--text-primary)' }}>{c.description}</td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.qty}</td>
                    <td>{c.uom}</td>
                    <td><span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 4, color: '#f87171' }}>{c.movType}</span></td>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 600 }}>€{c.cost.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'routing' && (
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>Routing Operations</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Sequence of manufacturing operations and work center assignments</div>
            <table>
              <thead>
                <tr><th>Op No.</th><th>Description</th><th>Work Center</th><th>Machine (h)</th><th>Labor (h)</th><th>Setup (h)</th></tr>
              </thead>
              <tbody>
                {routingSteps.map(r => (
                  <tr key={r.opNo}>
                    <td><span className="tcode-chip">{r.opNo}</span></td>
                    <td style={{ color: 'var(--text-primary)' }}>{r.description}</td>
                    <td style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{r.workCenter}</td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)', textAlign: 'center' }}>{r.machine}</td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)', textAlign: 'center' }}>{r.labor}</td>
                    <td style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>{r.setup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'cost' && (
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>Cost Summary</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>Planned vs Actual cost breakdown for Order #{selectedOrder.id}</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
              {[
                { label: 'Total Planned Cost', value: `€${costSummary.planned.total.toLocaleString()}`, color: '#0ea5e9' },
                { label: 'Total Actual Cost', value: selectedOrder.actualCost ? `€${selectedOrder.actualCost.toLocaleString()}` : '—', color: '#22c55e' },
              ].map(c => (
                <div key={c.label} style={{ background: 'var(--bg-secondary)', borderRadius: 10, padding: 16, borderLeft: `3px solid ${c.color}` }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>{c.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'Space Grotesk', color: c.color }}>{c.value}</div>
                </div>
              ))}
            </div>
            <table>
              <thead>
                <tr><th>Cost Element</th><th>Planned (€)</th><th>Actual (€)</th><th>Variance</th></tr>
              </thead>
              <tbody>
                {[
                  { el: 'Material Costs', p: costSummary.planned.material, a: costSummary.actual.material },
                  { el: 'Activity Costs (Machine/Labor)', p: costSummary.planned.activity, a: costSummary.actual.activity },
                  { el: 'Overhead', p: costSummary.planned.overhead, a: costSummary.actual.overhead },
                  { el: 'Total', p: costSummary.planned.total, a: costSummary.actual.total },
                ].map(r => {
                  const variance = r.a - r.p;
                  return (
                    <tr key={r.el} style={r.el === 'Total' ? { borderTop: '2px solid var(--border-light)', fontWeight: 700 } : {}}>
                      <td style={{ color: r.el === 'Total' ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{r.el}</td>
                      <td style={{ color: 'var(--text-primary)', fontWeight: r.el === 'Total' ? 700 : 500 }}>€{r.p.toLocaleString()}</td>
                      <td style={{ color: 'var(--text-primary)', fontWeight: r.el === 'Total' ? 700 : 500 }}>€{r.a.toLocaleString()}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: variance > 0 ? '#f87171' : '#4ade80', fontSize: 12, fontWeight: 600 }}>
                          {variance > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                          {variance > 0 ? '+' : ''}€{variance.toLocaleString()}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
