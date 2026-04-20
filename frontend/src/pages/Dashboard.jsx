import { kpiData, ordersByStatus, productionTrend, productionOrders } from '../data/mockData';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Package, Clock, CheckCircle2, AlertCircle, TrendingUp, ArrowUpRight } from 'lucide-react';

const StatusBadge = ({ status }) => (
  <span className={`status-badge status-${status.toLowerCase()}`}>{status}</span>
);

const MetricCard = ({ icon: Icon, label, value, sub, color, delay }) => (
  <div className="metric-card animate-fade-up" style={{ animationDelay: delay, borderLeft: `3px solid ${color}` }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
      <div style={{ padding: 8, borderRadius: 8, background: `${color}20` }}>
        <Icon size={18} color={color} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#4ade80' }}>
        <ArrowUpRight size={11} /> {sub}
      </div>
    </div>
    <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'Space Grotesk', color: 'var(--text-primary)', lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, fontWeight: 500 }}>{label}</div>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px' }}>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ fontSize: 12, color: p.color, marginBottom: 2 }}>{p.name}: <b>{p.value}</b></div>
      ))}
    </div>
  );
};

const PieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px' }}>
      <div style={{ fontSize: 12, color: payload[0].payload.color, fontWeight: 600 }}>{payload[0].name}: {payload[0].value}</div>
    </div>
  );
};

export default function Dashboard({ searchQuery, plantFilter, statusFilter }) {
  const filtered = productionOrders.filter(o => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || o.id.includes(q) || o.material.toLowerCase().includes(q) || o.materialDesc.toLowerCase().includes(q);
    const matchPlant = plantFilter === 'All Plants' || o.plant === plantFilter;
    const matchStatus = statusFilter === 'All Status' || o.status === statusFilter;
    return matchSearch && matchPlant && matchStatus;
  });

  return (
    <div style={{ padding: 24 }}>
      {/* KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <MetricCard icon={Package} label="Total Production Orders" value={kpiData.total} sub="+12% vs last month" color="#6366f1" delay="0ms" />
        <MetricCard icon={Clock} label="Orders In Progress" value={kpiData.inProgress} sub="+5% vs last week" color="#0ea5e9" delay="80ms" />
        <MetricCard icon={CheckCircle2} label="Completed (TECO)" value={kpiData.completed} sub="+18% vs last month" color="#22c55e" delay="160ms" />
        <MetricCard icon={AlertCircle} label="Delayed Orders" value={kpiData.delayed} sub="−3 vs last week" color="#ef4444" delay="240ms" />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr', gap: 16, marginBottom: 24 }}>
        {/* Pie */}
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>Orders by Status</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Current distribution across all plants</div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={ordersByStatus} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                {ordersByStatus.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            {ordersByStatus.map(s => (
              <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.name} ({s.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Line Chart */}
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>Production Trend</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Order activity over the last 6 months</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={productionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-muted)' }} />
              <Line type="monotone" dataKey="created" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 3 }} name="Created" />
              <Line type="monotone" dataKey="confirmed" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', r: 3 }} name="Confirmed" />
              <Line type="monotone" dataKey="teco" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} name="TECO" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="glass-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>Production Orders</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Showing {filtered.length} of {productionOrders.length} orders</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--accent-blue)' }}>
            <TrendingUp size={12} /> Live data
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Order #</th><th>Material</th><th>Description</th><th>Plant</th><th>Qty</th><th>Work Center</th><th>Start Date</th><th>Status</th><th>Plan Cost (€)</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id}>
                  <td><span className="tcode-chip">{o.id}</span></td>
                  <td style={{ color: 'var(--accent-cyan)', fontWeight: 500 }}>{o.material}</td>
                  <td style={{ color: 'var(--text-primary)', maxWidth: 200 }}>{o.materialDesc}</td>
                  <td><span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 4, color: '#818cf8' }}>{o.plant}</span></td>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{o.qty.toLocaleString()} {o.uom}</td>
                  <td>{o.workcenter}</td>
                  <td>{o.startDate}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>€{o.cost.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
