import React, { useEffect, useState } from 'react'

export function Card({ children, style }) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #E8EAED',
      borderRadius: 14,
      padding: '1.25rem',
      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      ...style
    }}>
      {children}
    </div>
  )
}

export function SectionTitle({ children }) {
  return (
    <div style={{
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '.07em',
      textTransform: 'uppercase',
      color: '#9AA0A6',
      marginBottom: 12
    }}>
      {children}
    </div>
  )
}

export function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ fontSize: 12, color: '#5F6368', display: 'block', marginBottom: 4 }}>{label}</label>
      {children}
    </div>
  )
}

export function Input({ ...props }) {
  return (
    <input
      {...props}
      style={{
        width: '100%',
        padding: '8px 10px',
        fontSize: 13,
        border: '1px solid #E8EAED',
        borderRadius: 8,
        background: '#fff',
        color: '#202124',
        outline: 'none',
        transition: 'border-color .15s',
        ...props.style
      }}
      onFocus={e => e.target.style.borderColor = '#0F6E56'}
      onBlur={e => e.target.style.borderColor = '#E8EAED'}
    />
  )
}

export function Select({ children, ...props }) {
  return (
    <select
      {...props}
      style={{
        width: '100%',
        padding: '8px 10px',
        fontSize: 13,
        border: '1px solid #E8EAED',
        borderRadius: 8,
        background: '#fff',
        color: '#202124',
        outline: 'none',
        cursor: 'pointer',
        ...props.style
      }}
    >
      {children}
    </select>
  )
}

export function Textarea({ ...props }) {
  return (
    <textarea
      {...props}
      style={{
        width: '100%',
        padding: '8px 10px',
        fontSize: 13,
        border: '1px solid #E8EAED',
        borderRadius: 8,
        background: '#fff',
        color: '#202124',
        outline: 'none',
        resize: 'vertical',
        minHeight: 72,
        fontFamily: 'DM Sans, sans-serif',
        ...props.style
      }}
      onFocus={e => e.target.style.borderColor = '#0F6E56'}
      onBlur={e => e.target.style.borderColor = '#E8EAED'}
    />
  )
}

export function Btn({ children, variant = 'default', onClick, style, disabled }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '8px 16px', fontSize: 13, borderRadius: 8,
    cursor: disabled ? 'not-allowed' : 'pointer', border: 'none',
    fontFamily: 'DM Sans, sans-serif', fontWeight: 500,
    transition: 'all .15s', opacity: disabled ? 0.5 : 1, ...style
  }
  const variants = {
    default: { background: '#F1F3F4', color: '#202124' },
    primary: { background: '#0F6E56', color: '#fff' },
    danger: { background: '#FAECE7', color: '#993C1D' },
    ghost: { background: 'transparent', color: '#5F6368', border: '1px solid #E8EAED' }
  }
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant] }}>
      {children}
    </button>
  )
}

export function Badge({ children, color = 'green' }) {
  const colors = {
    green: { background: '#E1F5EE', color: '#0F6E56' },
    amber: { background: '#FAEEDA', color: '#BA7517' },
    red: { background: '#FAECE7', color: '#993C1D' },
    blue: { background: '#E6F1FB', color: '#185FA5' },
    gray: { background: '#F1F3F4', color: '#5F6368' }
  }
  return (
    <span style={{
      display: 'inline-block', padding: '2px 9px',
      borderRadius: 999, fontSize: 11, fontWeight: 600,
      ...colors[color]
    }}>
      {children}
    </span>
  )
}

export function Avatar({ name, size = 34 }) {
  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: '#E1F5EE', color: '#0F6E56',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.35, fontWeight: 600, flexShrink: 0
    }}>
      {initials}
    </div>
  )
}

export function MetricCard({ label, value, color = 'teal', icon }) {
  const colors = {
    teal: '#0F6E56', amber: '#BA7517', coral: '#993C1D', blue: '#185FA5'
  }
  return (
    <div style={{
      background: '#fff', border: '1px solid #E8EAED', borderRadius: 12,
      padding: '1rem 1.25rem', boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
    }}>
      <div style={{ fontSize: 11, color: '#9AA0A6', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6 }}>
        <i className={`ti ${icon}`} style={{ marginRight: 4 }} />{label}
      </div>
      <div style={{ fontSize: 26, fontWeight: 600, color: colors[color] }}>{value}</div>
    </div>
  )
}

export function EmptyState({ message }) {
  return (
    <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: '#9AA0A6', fontSize: 13 }}>
      <i className="ti ti-inbox" style={{ fontSize: 32, display: 'block', marginBottom: 8, opacity: .5 }} />
      {message}
    </div>
  )
}

export function Toast({ message, show }) {
  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 999,
      background: '#0F6E56', color: '#fff', padding: '10px 18px',
      borderRadius: 10, fontSize: 13, fontWeight: 500,
      boxShadow: '0 4px 16px rgba(15,110,86,0.3)',
      transform: show ? 'translateY(0)' : 'translateY(12px)',
      opacity: show ? 1 : 0, transition: 'all .25s'
    }}>
      <i className="ti ti-check" style={{ marginRight: 6 }} />{message}
    </div>
  )
}

export function useToast() {
  const [toast, setToast] = useState({ show: false, message: '' })
  const showToast = (msg) => {
    setToast({ show: true, message: msg })
    setTimeout(() => setToast({ show: false, message: msg }), 2500)
  }
  return { toast, showToast }
}

export function ProgressBar({ value, max, color = '#0F6E56' }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div>
      <div style={{ height: 6, background: '#F1F3F4', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 3, transition: 'width .3s' }} />
      </div>
      <div style={{ fontSize: 11, color: '#9AA0A6', marginTop: 3 }}>{pct}% complete</div>
    </div>
  )
}

export function Grid({ cols = 2, children, gap = '1rem' }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap }}>
      {children}
    </div>
  )
}

export function Table({ headers, children, empty }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            {headers.map(h => (
              <th key={h} style={{
                textAlign: 'left', padding: '8px 10px',
                fontSize: 11, fontWeight: 600, color: '#9AA0A6',
                borderBottom: '1px solid #E8EAED',
                textTransform: 'uppercase', letterSpacing: '.05em'
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
      {empty}
    </div>
  )
}

export function Tr({ children, onClick }) {
  const [hover, setHover] = React.useState(false)
  return (
    <tr
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{ background: hover ? '#F8F9FA' : 'transparent', cursor: onClick ? 'pointer' : 'default' }}
    >
      {children}
    </tr>
  )
}

export function Td({ children, style }) {
  return (
    <td style={{ padding: '10px 10px', borderBottom: '1px solid #F1F3F4', ...style }}>
      {children}
    </td>
  )
}
