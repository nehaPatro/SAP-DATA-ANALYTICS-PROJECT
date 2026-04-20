import { AlertCircle, AlertTriangle, Info, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { troubleshootingData } from '../data/mockData';

const severityConfig = {
  error: { icon: AlertCircle, color: '#ef4444', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.25)', label: 'Error' },
  warning: { icon: AlertTriangle, color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', label: 'Warning' },
  info: { icon: Info, color: '#0ea5e9', bg: 'rgba(14,165,233,0.08)', border: 'rgba(14,165,233,0.25)', label: 'Info' },
};

function IssueCard({ item }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = severityConfig[item.severity];
  const Icon = cfg.icon;

  return (
    <div style={{
      background: cfg.bg,
      border: `1px solid ${cfg.border}`,
      borderRadius: 12,
      overflow: 'hidden',
      transition: 'all 0.2s',
    }}>
      <div
        onClick={() => setExpanded(!expanded)}
        style={{ padding: '16px 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14 }}
      >
        <div style={{ width: 36, height: 36, borderRadius: 8, background: `${cfg.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon size={18} color={cfg.color} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', background: `${cfg.color}20`, border: `1px solid ${cfg.color}40`, borderRadius: 4, color: cfg.color, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {cfg.label}
            </span>
            {item.tcode && <span className="tcode-chip">{item.tcode}</span>}
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{item.title}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{item.description}</div>
        </div>
        <div style={{ color: 'var(--text-muted)' }}>
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </div>

      {expanded && (
        <div style={{ padding: '0 20px 20px', borderTop: `1px solid ${cfg.border}` }}>
          <div style={{ paddingTop: 16, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <CheckCircle2 size={16} color="#22c55e" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#22c55e', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Resolution</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8 }}>{item.resolution}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Troubleshoot() {
  const [filter, setFilter] = useState('all');

  const filtered = troubleshootingData.filter(i => filter === 'all' || i.severity === filter);

  const counts = {
    all: troubleshootingData.length,
    error: troubleshootingData.filter(i => i.severity === 'error').length,
    warning: troubleshootingData.filter(i => i.severity === 'warning').length,
    info: troubleshootingData.filter(i => i.severity === 'info').length,
  };

  return (
    <div style={{ padding: 24 }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>SAP PP Production Order Management</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Troubleshooting Guide</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          Common issues encountered during Production Order processing with step-by-step resolutions.
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {[
          { id: 'all', label: `All Issues (${counts.all})`, color: 'var(--text-primary)' },
          { id: 'error', label: `Errors (${counts.error})`, color: '#ef4444' },
          { id: 'warning', label: `Warnings (${counts.warning})`, color: '#f59e0b' },
          { id: 'info', label: `Info (${counts.info})`, color: '#0ea5e9' },
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: `1px solid ${filter === f.id ? f.color : 'var(--border)'}`,
              background: filter === f.id ? `${f.color}15` : 'var(--bg-card)',
              color: filter === f.id ? f.color : 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 500,
              fontFamily: 'DM Sans',
              transition: 'all 0.2s',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Issue Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(item => <IssueCard key={item.id} item={item} />)}
      </div>

      {/* Quick Reference */}
      <div className="glass-card" style={{ padding: 24, marginTop: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 16 }}>Quick Reference: Key Transaction Codes</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { tcode: 'CO01', name: 'Create Production Order', desc: 'Manual order creation with BOM/Routing copy' },
            { tcode: 'CO02', name: 'Change Production Order', desc: 'Modify quantity, dates, apply TECO' },
            { tcode: 'CO03', name: 'Display Production Order', desc: 'View order without changing it' },
            { tcode: 'CO15', name: 'Confirm Production Order', desc: 'Post actual production with GI/GR' },
            { tcode: 'MD16', name: 'Convert Planned Orders', desc: 'Convert MRP planned orders to production orders' },
            { tcode: 'COGI', name: 'Reprocess Failed GI', desc: 'Handle failed goods movements from confirmation' },
            { tcode: 'CK11N', name: 'Standard Cost Estimate', desc: 'Calculate and release standard cost for material' },
            { tcode: 'MIGO', name: 'Goods Movement', desc: 'Manual goods issue/receipt posting' },
            { tcode: 'MM03', name: 'Display Material Master', desc: 'Verify accounting/costing/MRP views' },
          ].map(t => (
            <div key={t.tcode} style={{ background: 'var(--bg-secondary)', borderRadius: 8, padding: '12px 14px' }}>
              <span className="tcode-chip" style={{ marginBottom: 6, display: 'inline-block' }}>{t.tcode}</span>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>{t.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>{t.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
