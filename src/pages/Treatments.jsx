import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Card, SectionTitle, Field, Input, Select, Textarea, Btn, Badge, EmptyState, Toast, useToast, ProgressBar } from '../components/UI'

const TYPES = ['Manual Therapy', 'Exercise Therapy', 'Electrotherapy', 'Ultrasound', 'Hot/Cold Therapy', 'Traction', 'Dry Needling', 'TENS', 'Hydrotherapy']

export default function Treatments() {
  const { patients, treatments, addTreatment } = useApp()
  const { toast, showToast } = useToast()
  const [pain, setPain] = useState(5)
  const [form, setForm] = useState({ patientId: '', type: TYPES[0], duration: 45, session: 1, totalSessions: 10, notes: '' })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleAdd = () => {
    if (!form.patientId) { showToast('Select a patient'); return }
    const patient = patients.find(p => p.id == form.patientId)
    addTreatment({ ...form, pain, patientName: patient.name })
    setForm(f => ({ ...f, patientId: '', notes: '' }))
    showToast('Treatment logged!')
  }

  const painColor = p => p <= 3 ? '#0F6E56' : p <= 6 ? '#BA7517' : '#993C1D'

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 2 }}>Treatment Tracking</h2>
        <p style={{ fontSize: 13, color: '#9AA0A6' }}>Log sessions and monitor patient progress</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: '1rem' }}>
        <Card>
          <SectionTitle>Log Treatment Session</SectionTitle>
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
          <Field label="Treatment Type">
            <Select value={form.type} onChange={e => set('type', e.target.value)}>
              {TYPES.map(t => <option key={t}>{t}</option>)}
            </Select>
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            <Field label="Duration (min)">
              <Input type="number" value={form.duration} onChange={e => set('duration', e.target.value)} min="1" />
            </Field>
            <Field label="Session #">
              <Input type="number" value={form.session} onChange={e => set('session', e.target.value)} min="1" />
            </Field>
            <Field label="Total Sessions">
              <Input type="number" value={form.totalSessions} onChange={e => set('totalSessions', e.target.value)} min="1" />
            </Field>
          </div>
          <Field label={`Pain Level: ${pain}/10`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input
                type="range" min="0" max="10" step="1" value={pain}
                onChange={e => setPain(Number(e.target.value))}
                style={{ flex: 1, accentColor: painColor(pain) }}
              />
              <span style={{
                fontSize: 13, fontWeight: 600, color: painColor(pain),
                minWidth: 28, textAlign: 'center'
              }}>{pain}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#9AA0A6', marginTop: 2 }}>
              <span>None</span><span>Moderate</span><span>Severe</span>
            </div>
          </Field>
          <Field label="Therapist Notes">
            <Textarea value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Patient response, observations, next steps..." />
          </Field>
          <Btn variant="primary" onClick={handleAdd} disabled={patients.length === 0}>
            <i className="ti ti-clipboard-plus" /> Log Treatment
          </Btn>
        </Card>

        <div>
          <Card style={{ marginBottom: '1rem' }}>
            <SectionTitle>Treatment History ({treatments.length} sessions)</SectionTitle>
            {treatments.length === 0 ? <EmptyState message="No treatments logged yet" /> :
              [...treatments].reverse().map(t => (
                <div key={t.id} style={{ padding: '12px 0', borderBottom: '1px solid #F1F3F4' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                    <div>
                      <span style={{ fontWeight: 500, fontSize: 13 }}>{t.patientName}</span>
                      <span style={{ fontSize: 11, color: '#9AA0A6', marginLeft: 6 }}>{t.date}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Badge color="amber">{t.type}</Badge>
                      <Badge color={t.pain <= 3 ? 'green' : t.pain <= 6 ? 'amber' : 'red'}>Pain {t.pain}/10</Badge>
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: '#5F6368', marginBottom: 6 }}>
                    Session {t.session}/{t.totalSessions} · {t.duration} min · {t.therapist || ''}
                  </div>
                  <ProgressBar value={Number(t.session)} max={Number(t.totalSessions)} color={t.pain <= 3 ? '#0F6E56' : t.pain <= 6 ? '#BA7517' : '#993C1D'} />
                  {t.notes && <div style={{ fontSize: 12, color: '#5F6368', marginTop: 6, fontStyle: 'italic', borderLeft: '2px solid #E8EAED', paddingLeft: 8 }}>{t.notes}</div>}
                </div>
              ))
            }
          </Card>
        </div>
      </div>
      <Toast message={toast.message} show={toast.show} />
    </div>
  )
}
