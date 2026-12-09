import React from 'react'
import { Link } from 'react-router-dom'
import { IconArrow } from '../components/Icons.jsx'

export default function Empty({ title, text, icon, cta }) {
  return (
    <section className="section">
      <div className="container narrow center-text">
        <div className="empty">
          <div className="em-icon">{icon || '✶'}</div>
          <h2 style={{ marginBottom: 'var(--sp-3)' }}>{title}</h2>
          <p style={{ marginBottom: 'var(--sp-5)' }}>{text}</p>
          {cta && (
            <Link to={cta.to} className="btn btn-primary">
              {cta.label} <IconArrow />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
