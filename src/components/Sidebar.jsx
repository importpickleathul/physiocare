import React from 'react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'ti-layout-dashboard' },
  { id: 'patients', label: 'Patients', icon: 'ti-users' },
  { id: 'appointments', label: 'Appointments', icon: 'ti-calendar' },
  { id: 'treatments', label: 'Treatments', icon: 'ti-activity' },
  { id: 'billing', label: 'Billing', icon: 'ti-receipt' },
]

export default function Sidebar({ active, onNav }) {
  return (
    <nav style={{
      width: 220, flexShrink: 0, background: '#fff',
      borderRight: '1px solid #E8EAED', height: '100vh',
      position: 'sticky', top: 0, display: 'flex', flexDirection: 'column',
      padding: '0 0 1rem'
    }}>
      <div style={{ padding: '1.25rem 1.25rem 1rem', borderBottom: '1px solid #F1F3F4', marginBottom: '.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10, background: '#0F6E56',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <i className="ti ti-activity-heartbeat" style={{ fontSize: 18, color: '#fff' }} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#0F6E56', lineHeight: 1.2 }}>PhysioCare</div>
            <div style={{ fontSize: 11, color: '#9AA0A6' }}>Clinic Management</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 .75rem', flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: '#C5C8CB', letterSpacing: '.08em', textTransform: 'uppercase', padding: '8px 10px 4px' }}>
          Main Menu
        </div>
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onNav(item.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              width: '100%', padding: '9px 12px', borderRadius: 9,
              border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500,
              fontFamily: 'DM Sans, sans-serif', textAlign: 'left',
              marginBottom: 2, transition: 'all .15s',
              background: active === item.id ? '#E1F5EE' : 'transparent',
              color: active === item.id ? '#0F6E56' : '#5F6368',
              borderLeft: active === item.id ? '3px solid #0F6E56' : '3px solid transparent'
            }}
          >
            <i className={`ti ${item.icon}`} style={{ fontSize: 17 }} />
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ padding: '1rem 1.25rem 0', borderTop: '1px solid #F1F3F4', marginTop: '.5rem' }}>
        <div style={{ fontSize: 11, color: '#9AA0A6' }}>
          <i className="ti ti-circle-check" style={{ color: '#0F6E56', marginRight: 4 }} />
          System Online
        </div>
      </div>
    </nav>
  )
}
