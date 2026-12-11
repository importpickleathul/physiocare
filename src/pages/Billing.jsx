import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Card, SectionTitle, Field, Input, Select, Textarea, Btn, Badge, EmptyState, Toast, useToast, Table, Tr, Td, MetricCard, ProgressBar } from '../components/UI'

const DEFAULT_ITEMS = [{ desc: 'Physiotherapy Session', qty: 1, rate: 800 }]

export default function Billing() {
  const { patients, invoices, addInvoice, updateInvoice } = useApp()
  const { toast, showToast } = useToast()
  const [tab, setTab] = useState('create')
  const today = new Date().toISOString().split('T')[0]
  const due = new Date(); due.setDate(due.getDate() + 15)
  const dueStr = due.toISOString().split('T')[0]
  const [form, setForm] = useState({ patientId: '', date: today, dueDate: dueStr, items: DEFAULT_ITEMS, discount: 0, tax: 0, notes: '' })

  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const subtotal = form.items.reduce((s, x) => s + (Number(x.qty) * Number(x.rate)), 0)
  const taxAmt = (subtotal - Number(form.discount)) * (Number(form.tax) / 100)
  const total = subtotal - Number(form.discount) + taxAmt

  const addItem = () => setF('items', [...form.items, { desc: '', qty: 1, rate: 0 }])
  const removeItem = i => setF('items', form.items.filter((_, idx) => idx !== i))
  const updateItem = (i, k, v) => setF('items', form.items.map((x, idx) => idx === i ? { ...x, [k]: v } : x))

  const handleCreate = () => {
    if (!form.patientId) { showToast('Select a patient'); return }
    const patient = patients.find(p => p.id == form.patientId)
    const id = addInvoice({ ...form, patientName: patient.name, subtotal, taxAmt, total })
    showToast(`Invoice #${id} created!`)
    setForm(f => ({ ...f, patientId: '', items: DEFAULT_ITEMS, discount: 0, tax: 0, notes: '' }))
    setTab('invoices')
  }

  const totalRevenue = invoices.reduce((s, x) => s + x.total, 0)
  const paidRevenue = invoices.filter(x => x.status === 'Paid').reduce((s, x) => s + x.total, 0)
  const pendingRevenue = invoices.filter(x => x.status === 'Pending').reduce((s, x) => s + x.total, 0)

  const invColor = s => s === 'Paid' ? 'green' : s === 'Overdue' ? 'red' : 'amber'
  const tabStyle = (t) => ({
    padding: '8px 18px', fontSize: 13, fontWeight: 500, cursor: 'pointer',
    border: 'none', background: 'transparent', fontFamily: 'DM Sans, sans-serif',
    color: tab === t ? '#0F6E56' : '#9AA0A6',
    borderBottom: tab === t ? '2px solid #0F6E56' : '2px solid transparent',
    transition: 'all .15s'
  })

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 2 }}>Billing System</h2>
        <p style={{ fontSize: 13, color: '#9AA0A6' }}>Create invoices and track payments</p>
      </div>

      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #E8EAED', marginBottom: '1.25rem' }}>
        <button style={tabStyle('create')} onClick={() => setTab('create')}><i className="ti ti-file-invoice" style={{ marginRight: 5 }} />Create Invoice</button>
        <button style={tabStyle('invoices')} onClick={() => setTab('invoices')}><i className="ti ti-list" style={{ marginRight: 5 }} />All Invoices ({invoices.length})</button>
        <button style={tabStyle('summary')} onClick={() => setTab('summary')}><i className="ti ti-chart-pie" style={{ marginRight: 5 }} />Summary</button>
      </div>

      {tab === 'create' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '1rem' }}>
          <Card>
            <SectionTitle>Invoice Details</SectionTitle>
            {patients.length === 0 && (
              <div style={{ background: '#FAEEDA', color: '#BA7517', borderRadius: 8, padding: '10px 12px', fontSize: 12, marginBottom: 12 }}>
                <i className="ti ti-alert-triangle" style={{ marginRight: 5 }} />Add patients first before creating an invoice
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              <Field label="Patient *">
                <Select value={form.patientId} onChange={e => setF('patientId', e.target.value)}>
                  <option value="">Select patient</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </Select>
              </Field>
              <Field label="Invoice Date">
                <Input type="date" value={form.date} onChange={e => setF('date', e.target.value)} />
              </Field>
              <Field label="Due Date">
                <Input type="date" value={form.dueDate} onChange={e => setF('dueDate', e.target.value)} />
              </Field>
            </div>

            <div style={{ marginTop: 8, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <SectionTitle>Line Items</SectionTitle>
                <Btn onClick={addItem} style={{ padding: '4px 10px', fontSize: 12 }}>
                  <i className="ti ti-plus" /> Add Item
                </Btn>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 100px 36px', gap: '6px', marginBottom: 6 }}>
                {['Description', 'Qty', 'Rate (₹)', ''].map(h => (
                  <div key={h} style={{ fontSize: 11, color: '#9AA0A6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.04em' }}>{h}</div>
                ))}
              </div>
              {form.items.map((item, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 80px 100px 36px', gap: 6, marginBottom: 6, alignItems: 'center' }}>
                  <Input value={item.desc} onChange={e => updateItem(i, 'desc', e.target.value)} placeholder="e.g. Physiotherapy Session" />
                  <Input type="number" value={item.qty} onChange={e => updateItem(i, 'qty', e.target.value)} min="1" />
                  <Input type="number" value={item.rate} onChange={e => updateItem(i, 'rate', e.target.value)} min="0" />
                  <Btn variant="danger" onClick={() => removeItem(i)} style={{ padding: '7px', justifyContent: 'center' }}>
                    <i className="ti ti-x" style={{ fontSize: 12 }} />
                  </Btn>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <Field label="Discount (₹)">
                <Input type="number" value={form.discount} onChange={e => setF('discount', e.target.value)} min="0" />
              </Field>
              <Field label="Tax (%)">
                <Input type="number" value={form.tax} onChange={e => setF('tax', e.target.value)} min="0" max="100" />
              </Field>
            </div>
            <Field label="Notes / Payment Terms">
              <Textarea value={form.notes} onChange={e => setF('notes', e.target.value)} placeholder="Payment instructions, bank details..." />
            </Field>
            <Btn variant="primary" onClick={handleCreate} disabled={patients.length === 0}>
              <i className="ti ti-receipt" /> Generate Invoice
            </Btn>
          </Card>

          <Card>
            <SectionTitle>Live Preview</SectionTitle>
            <div style={{ border: '1px solid #E8EAED', borderRadius: 10, padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: '#0F6E56' }}>PhysioCare Clinic</div>
                  <div style={{ fontSize: 11, color: '#9AA0A6' }}>Tax Invoice</div>
                </div>
                <div style={{ textAlign: 'right', fontSize: 11, color: '#9AA0A6' }}>
                  <div>Date: {form.date || '—'}</div>
                  <div>Due: {form.dueDate || '—'}</div>
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 10, color: '#5F6368' }}>
                Bill To: {form.patientId ? patients.find(p => p.id == form.patientId)?.name : '— Select patient —'}
              </div>
              <div style={{ borderTop: '1px solid #F1F3F4', paddingTop: 10 }}>
                {form.items.map((x, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '4px 0', borderBottom: '1px solid #F1F3F4' }}>
                    <span style={{ color: '#5F6368' }}>{x.desc || 'Item'} × {x.qty}</span>
                    <span>₹{(Number(x.qty) * Number(x.rate)).toLocaleString('en-IN')}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '6px 0', color: '#5F6368' }}>
                  <span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {Number(form.discount) > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '4px 0', color: '#993C1D' }}>
                    <span>Discount</span><span>−₹{Number(form.discount).toLocaleString('en-IN')}</span>
                  </div>
                )}
                {Number(form.tax) > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '4px 0', color: '#5F6368' }}>
                    <span>Tax ({form.tax}%)</span><span>₹{taxAmt.toFixed(2)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700, padding: '10px 0 0', color: '#0F6E56', borderTop: '2px solid #0F6E56', marginTop: 4 }}>
                  <span>Total</span>
                  <span>₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>
              {form.notes && <div style={{ fontSize: 11, color: '#9AA0A6', marginTop: 10, borderTop: '1px solid #F1F3F4', paddingTop: 8 }}>{form.notes}</div>}
            </div>
          </Card>
        </div>
      )}

      {tab === 'invoices' && (
        <Card>
          <SectionTitle>All Invoices</SectionTitle>
          {invoices.length === 0 ? <EmptyState message="No invoices generated yet" /> : (
            <Table headers={['Invoice #', 'Patient', 'Date', 'Due Date', 'Amount', 'Status', 'Actions']}>
              {[...invoices].reverse().map(inv => (
                <Tr key={inv.id}>
                  <Td><span style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, color: '#5F6368' }}>#{inv.id}</span></Td>
                  <Td><span style={{ fontWeight: 500 }}>{inv.patientName}</span></Td>
                  <Td style={{ color: '#5F6368' }}>{inv.date}</Td>
                  <Td style={{ color: '#5F6368' }}>{inv.dueDate}</Td>
                  <Td><span style={{ fontWeight: 600 }}>₹{inv.total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></Td>
                  <Td><Badge color={invColor(inv.status)}>{inv.status}</Badge></Td>
                  <Td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {inv.status !== 'Paid' && (
                        <Btn onClick={() => { updateInvoice(inv.id, 'Paid'); showToast('Invoice marked as paid') }} style={{ padding: '3px 10px', fontSize: 11, background: '#E1F5EE', color: '#0F6E56', border: 'none' }}>
                          <i className="ti ti-check" /> Paid
                        </Btn>
                      )}
                      {inv.status === 'Pending' && (
                        <Btn onClick={() => { updateInvoice(inv.id, 'Overdue'); showToast('Marked overdue') }} style={{ padding: '3px 8px', fontSize: 11, background: '#FAECE7', color: '#993C1D', border: 'none' }}>
                          <i className="ti ti-alert-circle" />
                        </Btn>
                      )}
                    </div>
                  </Td>
                </Tr>
              ))}
            </Table>
          )}
        </Card>
      )}

      {tab === 'summary' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: '1.25rem' }}>
            <MetricCard label="Total Invoiced" value={`₹${totalRevenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} color="teal" icon="ti-file-invoice" />
            <MetricCard label="Paid" value={`₹${paidRevenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} color="blue" icon="ti-circle-check" />
            <MetricCard label="Pending" value={`₹${pendingRevenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} color="coral" icon="ti-clock" />
            <MetricCard label="Total Invoices" value={invoices.length} color="amber" icon="ti-receipt" />
          </div>
          <Card>
            <SectionTitle>Payment Status Breakdown</SectionTitle>
            {invoices.length === 0 ? <EmptyState message="No invoices yet" /> : (
              <>
                {['Paid', 'Pending', 'Overdue'].map(status => {
                  const count = invoices.filter(x => x.status === status).length
                  const amt = invoices.filter(x => x.status === status).reduce((s, x) => s + x.total, 0)
                  return (
                    <div key={status} style={{ marginBottom: 16 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <Badge color={invColor(status)}>{status}</Badge>
                          <span style={{ fontSize: 13, color: '#5F6368' }}>{count} invoice{count !== 1 ? 's' : ''}</span>
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 600 }}>₹{amt.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                      </div>
                      <ProgressBar
                        value={invoices.length ? count : 0}
                        max={invoices.length}
                        color={status === 'Paid' ? '#0F6E56' : status === 'Overdue' ? '#993C1D' : '#BA7517'}
                      />
                    </div>
                  )
                })}
                <div style={{ background: '#F8F9FA', borderRadius: 10, padding: '12px 16px', marginTop: 12 }}>
                  <div style={{ fontSize: 12, color: '#9AA0A6' }}>Collection Rate</div>
                  <div style={{ fontSize: 22, fontWeight: 600, color: '#0F6E56' }}>
                    {totalRevenue > 0 ? Math.round((paidRevenue / totalRevenue) * 100) : 0}%
                  </div>
                </div>
              </>
            )}
          </Card>
        </div>
      )}

      <Toast message={toast.message} show={toast.show} />
    </div>
  )
}
