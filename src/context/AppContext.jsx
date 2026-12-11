import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [patients, setPatients] = useState([])
  const [appointments, setAppointments] = useState([])
  const [treatments, setTreatments] = useState([])
  const [invoices, setInvoices] = useState([])
  const [invoiceCounter, setInvoiceCounter] = useState(1001)

  const addPatient = (p) => setPatients(prev => [...prev, { ...p, id: Date.now(), createdAt: new Date().toLocaleDateString('en-IN') }])
  const deletePatient = (id) => setPatients(prev => prev.filter(p => p.id !== id))

  const addAppointment = (a) => setAppointments(prev => [...prev, { ...a, id: Date.now(), status: 'Scheduled' }])
  const updateAppointment = (id, status) => setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a))

  const addTreatment = (t) => setTreatments(prev => [...prev, { ...t, id: Date.now(), date: new Date().toLocaleDateString('en-IN') }])

  const addInvoice = (inv) => {
    const newInv = { ...inv, id: invoiceCounter, status: 'Pending' }
    setInvoices(prev => [...prev, newInv])
    setInvoiceCounter(c => c + 1)
    return invoiceCounter
  }
  const updateInvoice = (id, status) => setInvoices(prev => prev.map(i => i.id === id ? { ...i, status } : i))

  return (
    <AppContext.Provider value={{
      patients, addPatient, deletePatient,
      appointments, addAppointment, updateAppointment,
      treatments, addTreatment,
      invoices, addInvoice, updateInvoice
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
