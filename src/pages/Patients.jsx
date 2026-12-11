import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Card, SectionTitle, Field, Input, Select, Textarea, Btn, Badge, Avatar, EmptyState, Toast, useToast, Table, Tr, Td } from '../components/UI'

export default function Patients() {
  const { patients, addPatient, deletePatient } = useApp()
  const { toast, showToast } = useToast()
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ name: '', age: '', gender: 'Male', phone: '', condition: '', notes: '' })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleAdd = () => {
    if (!form.name.trim()) { showToast('Patient name is required'); return }
    addPatient(form)
    setForm({ name: '', age: '', gender: 'Male', phone: '', condition: '', notes: '' })
    showToast('Patient added successfully')
  }

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.condition || '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 2 }}>Patient Management</h2>
        <p style={{ fontSize: 13, color: '#9AA0A6' }}>Add, search, and manage patient records</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '1rem' }}>
        <Card>
          <SectionTitle>Add New Patient</SectionTitle>
          <Field label="Full Name *">
            <Input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Arjun Mehta" />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <Field label="Age">
              <Input type="number" value={form.age} onChange={e => set('age', e.target.value)} placeholder="30" />
            </Field>
            <Field label="Gender">
              <Select value={form.gender} onChange={e => set('gender', e.target.value)}>
                <option>Male</option><option>Female</option><option>Other</option>
              </Select>
            </Field>
          </div>
          <Field label="Phone">
            <Input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98765 43210" />
          </Field>
          <Field label="Condition / Diagnosis">
            <Input value={form.condition} onChange={e => set('condition', e.target.value)} placeholder="e.g. Lower back pain" />
          </Field>
          <Field label="Notes">
            <Textarea value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Additional info, medical history..." />
          </Field>
          <Btn variant="primary" onClick={handleAdd}>
            <i className="ti ti-user-plus" /> Add Patient
          </Btn>
        </Card>

        <Card style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <SectionTitle style={{ margin: 0 }}>Patient Records ({filtered.length})</SectionTitle>
            <Input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name or condition..."
              style={{ width: 240 }}
            />
          </div>
          {filtered.length === 0 ? <EmptyState message="No patients found" /> : (
            <Table headers={['Patient', 'Age', 'Phone', 'Condition', 'Added', 'Status', '']}>
              {filtered.map(p => (
                <Tr key={p.id}>
                  <Td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Avatar name={p.name} size={28} />
                      <div>
                        <div style={{ fontWeight: 500 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: '#9AA0A6' }}>{p.gender}</div>
                      </div>
                    </div>
                  </Td>
                  <Td>{p.age || '—'}</Td>
                  <Td style={{ color: '#5F6368' }}>{p.phone || '—'}</Td>
                  <Td>{p.condition || '—'}</Td>
                  <Td style={{ color: '#9AA0A6', fontSize: 12 }}>{p.createdAt}</Td>
                  <Td><Badge color="green">Active</Badge></Td>
                  <Td>
                    <Btn variant="danger" onClick={() => { deletePatient(p.id); showToast('Patient removed') }} style={{ padding: '4px 8px', fontSize: 11 }}>
                      <i className="ti ti-trash" />
                    </Btn>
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
