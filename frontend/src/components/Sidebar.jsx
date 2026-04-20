import { LayoutDashboard, GitBranch, FileText, ArrowLeftRight, AlertTriangle, Activity, Settings, ChevronRight } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'lifecycle', label: 'Order Lifecycle', icon: GitBranch },
  { id: 'orders', label: 'Order Details', icon: FileText },
  { id: 'goods', label: 'Goods Movement', icon: ArrowLeftRight },
  { id: 'troubleshoot', label: 'Troubleshooting', icon: AlertTriangle },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside style={{
      width: 240,
      minHeight: '100vh',
      background: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0, top: 0, bottom: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 18px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Activity size={18} color="white" />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, fontFamily: 'Space Grotesk', color: 'var(--text-primary)', lineHeight: 1.2 }}>SAP PP</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.5px' }}>ANALYTICS SUITE</div>
          </div>
        </div>
      </div>

      {/* Module Tag */}
      <div style={{ padding: '12px 18px 8px' }}>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 8 }}>
          Navigation
        </div>
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1, padding: '0 10px', display: 'flex', flexDirection: 'column', gap: 3 }}>
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-item ${activePage === id ? 'active' : ''}`}
            onClick={() => setActivePage(id)}
            style={{ border: activePage === id ? undefined : 'none', background: activePage === id ? undefined : 'transparent', width: '100%', textAlign: 'left' }}
          >
            <Icon size={16} />
            <span style={{ flex: 1 }}>{label}</span>
            {activePage === id && <ChevronRight size={12} />}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 18px', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
          Submitted by
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>Ayush Dwivedi</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Roll No: 23051095</div>
      </div>
    </aside>
  );
}
