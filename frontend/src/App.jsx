import { useState } from 'react'
import './index.css'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import FilterBar from './components/FilterBar'
import Dashboard from './pages/Dashboard'
import Lifecycle from './pages/Lifecycle'
import OrderDetails from './pages/OrderDetails'
import GoodsMovement from './pages/GoodsMovement'
import Troubleshoot from './pages/Troubleshoot'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [plantFilter, setPlantFilter] = useState('All Plants')
  const [statusFilter, setStatusFilter] = useState('All Status')

  const showFilters = activePage === 'dashboard' || activePage === 'orders'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div style={{ marginLeft: 240, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} activePage={activePage} />
        {showFilters && (
          <FilterBar plantFilter={plantFilter} setPlantFilter={setPlantFilter} statusFilter={statusFilter} setStatusFilter={setStatusFilter} />
        )}
        <main style={{ flex: 1, overflowY: 'auto' }}>
          {activePage === 'dashboard' && <Dashboard searchQuery={searchQuery} plantFilter={plantFilter} statusFilter={statusFilter} />}
          {activePage === 'lifecycle' && <Lifecycle />}
          {activePage === 'orders' && <OrderDetails searchQuery={searchQuery} />}
          {activePage === 'goods' && <GoodsMovement />}
          {activePage === 'troubleshoot' && <Troubleshoot />}
        </main>
      </div>
    </div>
  )
}
