import { plants, statuses } from '../data/mockData';
import { Filter } from 'lucide-react';

export default function FilterBar({ plantFilter, setPlantFilter, statusFilter, setStatusFilter }) {
  return (
    <div style={{
      padding: '10px 24px',
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 12, fontWeight: 500 }}>
        <Filter size={13} /> Filters:
      </div>
      <select value={plantFilter} onChange={e => setPlantFilter(e.target.value)} style={{ width: 130 }}>
        {plants.map(p => <option key={p}>{p}</option>)}
      </select>
      <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ width: 140 }}>
        {statuses.map(s => <option key={s}>{s}</option>)}
      </select>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} className="animate-pulse-slow" />
        <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>SAP PP · Production Planning Module</span>
      </div>
    </div>
  );
}
