import React from 'react';

const Sidebar = () => (
  <aside className="sidebar">
    <div className="nav-item active">Overview</div>
    <div className="nav-item">Analytics</div>
    <div className="nav-item">Reports</div>
    <div className="nav-item">Settings</div>
  </aside>
);

const MainContent = () => (
  <main className="main-zone">
    <div className="stat-card">
      <span style={{ color: 'var(--text-secondary)' }}>Total Users</span>
      <span className="value">4,289</span>
      <span style={{ color: 'var(--success-color)', fontSize: '0.85rem' }}>↗ 12% this week</span>
    </div>
    <div className="stat-card">
      <span style={{ color: 'var(--text-secondary)' }}>Active Sessions</span>
      <span className="value">1,092</span>
      <span style={{ color: 'var(--success-color)', fontSize: '0.85rem' }}>↗ 5% this week</span>
    </div>
    <div className="stat-card">
      <span style={{ color: 'var(--text-secondary)' }}>Suspended</span>
      <span className="value" style={{ color: 'var(--danger-color)' }}>24</span>
      <span style={{ color: 'var(--warning-color)', fontSize: '0.85rem' }}>↘ 2% this week</span>
    </div>
  </main>
);

const StatusFooter = () => (
  <footer className="status-footer">
    <span>Last updated: just now</span>
    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success-color)', display: 'inline-block', boxShadow: '0 0 8px var(--success-color)' }}></span>
      System Operational
    </span>
  </footer>
);

export default function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <MainContent />
      <StatusFooter />
    </div>
  );
}
