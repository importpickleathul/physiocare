import React from 'react'
import { useApp } from '../context/AppContext'
import { Card, MetricCard, SectionTitle, Avatar, Badge, EmptyState } from '../components/UI'

export default function Dashboard() {
  const { patients, appointments, treatments, invoices } = useApp()
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const revenue = invoices.reduce((s, x) => s + x.total, 0)
  const pendingCount = invoices.filter(x => x.status === 'Pending').length

  const statusColor = s => s === 'Completed' ? 'green' : s === 'Cancelled' ? 'red' : 'blue'
  const invColor = s => s === 'Paid' ? 'green' : s === 'Overdue' ? 'red' : 'amber'

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 2 }}>Dashboard</h2>
        <p style={{ fontSize: 13, color: '#9AA0A6' }}>{today}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: '1.25rem' }}>
        <MetricCard label="Total Patients" value={patients.length} color="teal" icon="ti-users" />
        <MetricCard label="Appointments" value={appointments.length} color="blue" icon="ti-calendar" />
        <MetricCard label="Revenue" value={`₹${revenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} color="amber" icon="ti-coin" />
        <MetricCard label="Pending Bills" value={pendingCount} color="coral" icon="ti-clock" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <Card>
          <SectionTitle>Recent Patients</SectionTitle>
          {patients.length === 0 ? <EmptyState message="No patients added yet" /> :
            patients.slice(-4).reverse().map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: '1px solid #F1F3F4' }}>
                <Avatar name={p.name} size={30} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: '#9AA0A6' }}>{p.condition || '—'}</div>
                </div>
                <Badge color="green">Active</Badge>
              </div>
            ))
          }
        </Card>

        <Card>
          <SectionTitle>Upcoming Appointments</SectionTitle>
          {appointments.length === 0 ? <EmptyState message="No appointments booked" /> :
            appointments.filter(a => a.status === 'Scheduled').slice(-4).reverse().map(a => (
              <div key={a.id} style={{ padding: '9px 0', borderBottom: '1px solid #F1F3F4' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{a.patientName}</div>
                  <Badge color={statusColor(a.status)}>{a.status}</Badge>
                </div>
                <div style={{ fontSize: 11, color: '#9AA0A6', marginTop: 2 }}>{a.date} · {a.time} · {a.type}</div>
              </div>
            ))
          }
        </Card>
      </div>

      <Card>
        <SectionTitle>Recent Invoices</SectionTitle>
        {invoices.length === 0 ? <EmptyState message="No invoices generated yet" /> :
          invoices.slice(-5).reverse().map(inv => (
            <div key={inv.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid #F1F3F4' }}>
              <div>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{inv.patientName}</span>
                <span style={{ fontSize: 12, color: '#9AA0A6', marginLeft: 6 }}>#{inv.id}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>₹{inv.total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                <Badge color={invColor(inv.status)}>{inv.status}</Badge>
              </div>
            </div>
          ))
        }
      </Card>
    </div>
  )
}
