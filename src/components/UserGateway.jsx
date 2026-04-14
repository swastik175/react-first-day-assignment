import React from 'react';

const AdminPanel = () => (
  <div className="admin-panel">
    <span style={{ fontSize: '1.2rem' }}>⚡</span>
    <div>
      <div style={{ color: 'var(--accent-glow)' }}>Admin Access Granted</div>
      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'normal', marginTop: '2px' }}>
        You have elevated permissions to modify settings.
      </div>
    </div>
  </div>
);

const ContactSupport = () => (
  <div className="support-warning">
    <span style={{ fontSize: '1.2rem' }}>⚠️</span>
    <div>
      <div style={{ color: '#fff' }}>Access Suspended</div>
      <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', fontWeight: 'normal', marginTop: '2px' }}>
        Please contact support to resolve issues with your account.
      </div>
    </div>
  </div>
);

const RegularUI = ({ name }) => (
  <div className="regular-ui">
    <span style={{ fontSize: '1.5rem' }}>👋</span> 
    Welcome back, {name}!
  </div>
);

export default function UserGateway({ user = { name: "Alex", role: "admin", status: "active" } }) {
  // Declarative UI based on role and status
  return user.status === "suspended" ? (
    <ContactSupport />
  ) : (
    <div className="gateway-view">
      <RegularUI name={user.name} />
      {user.role === "admin" && <AdminPanel />}
    </div>
  );
}
