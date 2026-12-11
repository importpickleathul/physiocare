import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Card, SectionTitle, Field, Input, Select, Textarea, Btn, Badge, EmptyState, Toast, useToast, Table, Tr, Td } from '../components/UI'

const TYPES = ['Initial Assessment', 'Follow-up', 'Manual Therapy', 'Exercise Session', 'Electrotherapy', 'Ultrasound', 'Traction']

export default function Appointments() {
  const { patients, appointments, addAppointment, updateAppointment } = useApp()
  const { toast, showToast } = useToast()
  const today = new Date().toISOString().split('T')[0]
  const [form, setForm] = useState({ patientId: '', date: today, time: '10:00', therapist: '', type: TYPES[0], notes: '' })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleBook = () => {
    if (!form.patientId || !form.date || !form.time) { showToast('Fill patient, date and time'); return }
    const patient = patients.find(p => p.id == form.patientId)
    addAppointment({ ...form, patientName: patient.name })
    setForm(f => ({ ...f, patientId: '', therapist: '', notes: '' }))
    showToast('Appointment booked!')
  }

  const sorted = [...appointments].sort((a, b) => a.date < b.date ? 1 : -1)
  const statusColor = s => s === 'Completed' ? 'green' : s === 'Cancelled' ? 'red' : 'blue'

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 2 }}>Appointment Booking</h2>
        <p style={{ fontSize: 13, color: '#9AA0A6' }}>Schedule and manage patient appointments</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: '1rem' }}>
        <Card>
          <SectionTitle>Book Appointment</SectionTitle>
          {patients.length === 0 && (
            <div style={{ background: '#FAEEDA', color: '#BA7517', borderRadius: 8, padding: '10px 12px', fontSize: 12, marginBottom: 12 }}>
              <i className="ti ti-alert-triangle" style={{ marginRight: 5 }} />Add patients first
            </div>
          )}
          <Field label="Patient *">
            <Select value={form.patientId} onChange={e => set('patientId', e.target.value)}>
              <option value="">Select patient</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </Select>
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <Field label="Date *">
              <Input type="date" value={form.date} onChange={e => set('date', e.target.value)} />
            </Field>
            <Field label="Time *">
              <Input type="time" value={form.time} onChange={e => set('time', e.target.value)} />
            </Field>
          </div>
          <Field label="Therapist">
            <Input value={form.therapist} onChange={e => set('therapist', e.target.value)} placeholder="Dr. / Therapist name" />
          </Field>
          <Field label="Appointment Type">
            <Select value={form.type} onChange={e => set('type', e.target.value)}>
              {TYPES.map(t => <option key={t}>{t}</option>)}
            </Select>
          </Field>
          <Field label="Notes">
            <Textarea value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Special instructions..." />
          </Field>
          <Btn variant="primary" onClick={handleBook} disabled={patients.length === 0}>
            <i className="ti ti-calendar-plus" /> Book Appointment
          </Btn>
        </Card>

        <Card>
          <SectionTitle>All Appointments ({appointments.length})</SectionTitle>
          {sorted.length === 0 ? <EmptyState message="No appointments booked yet" /> : (
            <Table headers={['Patient', 'Date', 'Time', 'Type', 'Therapist', 'Status', 'Actions']}>
              {sorted.map(a => (
                <Tr key={a.id}>
                  <Td><span style={{ fontWeight: 500 }}>{a.patientName}</span></Td>
                  <Td>{a.date}</Td>
                  <Td>{a.time}</Td>
                  <Td><Badge color="gray">{a.type}</Badge></Td>
                  <Td style={{ color: '#5F6368' }}>{a.therapist || '—'}</Td>
                  <Td><Badge color={statusColor(a.status)}>{a.status}</Badge></Td>
                  <Td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {a.status === 'Scheduled' && <>
                        <Btn onClick={() => { updateAppointment(a.id, 'Completed'); showToast('Marked completed') }} style={{ padding: '3px 8px', fontSize: 11, background: '#E1F5EE', color: '#0F6E56', border: 'none' }}>
                          <i className="ti ti-check" /> Done
                        </Btn>
                        <Btn onClick={() => { updateAppointment(a.id, 'Cancelled'); showToast('Appointment cancelled') }} style={{ padding: '3px 8px', fontSize: 11, background: '#FAECE7', color: '#993C1D', border: 'none' }}>
                          <i className="ti ti-x" />
                        </Btn>
                      </>}
                    </div>
                  </Td>
                </Tr>
              ))}
            </Table>
          )}
        </Card>
      </div>
      <Toast message={toast.message} show={toast.show} />
    </div>
  )
}
