import { Search, Bell, RefreshCw, User } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ searchQuery, setSearchQuery, activePage }) {
  const pageTitles = {
    dashboard: 'Production Dashboard',
    lifecycle: 'Order Lifecycle Visualization',
    orders: 'Order Details',
    goods: 'Confirmation & Goods Movement',
    troubleshoot: 'Troubleshooting Guide',
  };

  return (
    <header style={{
      height: 60,
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      <div style={{ flex: 1 }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>
          {pageTitles[activePage]}
        </h2>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
          SAP Production Planning Module · Plant SM01 / PU01
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        <input
          placeholder="Search orders, materials..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={{ paddingLeft: 32, width: 220 }}
        />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button style={{ background: 'transparent', border: '1px solid var(--border)', borderRadius: 8, padding: '7px 10px', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}
          title="Refresh data">
          <RefreshCw size={14} />
        </button>
        <button style={{ background: 'transparent', border: '1px solid var(--border)', borderRadius: 8, padding: '7px 10px', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', position: 'relative' }}>
          <Bell size={14} />
          <span style={{ position: 'absolute', top: 5, right: 6, width: 6, height: 6, background: '#ef4444', borderRadius: '50%' }} />
        </button>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #0ea5e9, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <User size={14} color="white" />
        </div>
      </div>
    </header>
  );
}
