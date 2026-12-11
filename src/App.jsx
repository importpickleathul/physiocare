import React, { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import Appointments from './pages/Appointments'
import Treatments from './pages/Treatments'
import Billing from './pages/Billing'

const pages = {
  dashboard: Dashboard,
  patients: Patients,
  appointments: Appointments,
  treatments: Treatments,
  billing: Billing,
}

function AppInner() {
  const [activePage, setActivePage] = useState('dashboard')
  const Page = pages[activePage]

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar active={activePage} onNav={setActivePage} />
      <main style={{ flex: 1, padding: '1.75rem 2rem', overflowY: 'auto' }}>
        <Page />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}
