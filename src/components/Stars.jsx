import React from 'react'
import { IconStar } from './Icons.jsx'

export default function Stars({ value = 5, count, size = '0.95em' }) {
  return (
    <span className="stars" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.15em', color: 'var(--terracotta)' }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <IconStar key={n} filled={n <= Math.round(value)} style={{ fontSize: size }} />
      ))}
      {count != null && (
        <span style={{ marginLeft: '0.4em', fontSize: '0.85em', color: 'var(--brown-muted)' }}>
          ({count})
        </span>
      )}
    </span>
  )
}
