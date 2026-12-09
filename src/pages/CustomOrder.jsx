import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { CATEGORIES } from '../data/catalog.js'
import { SITE, whatsappLink } from '../data/site.js'
import { IconWhatsapp, IconSparkle } from '../components/Icons.jsx'

export default function CustomOrder() {
  const [form, setForm] = useState({
    type: '',
    material: '',
    color: '',
    details: '',
    name: '',
  })

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const msg =
      `Salut! Aș vrea să solicit un model personalizat de la ${SITE.brand}.\n\n` +
      `• Tip produs: ${form.type || '—'}\n` +
      `• Material preferat: ${form.material || '—'}\n` +
      `• Culoare: ${form.color || '—'}\n` +
      `• Detalii personalizare: ${form.details || '—'}\n` +
      `• Nume: ${form.name || '—'}\n`
    window.open(whatsappLink(msg), '_blank', 'noopener,noreferrer')
  }

  const inputStyle = {
    padding: '0.7rem 0.9rem', borderRadius: 'var(--r-md)',
    border: '1.5px solid var(--line)', background: '#fff',
    fontFamily: 'inherit', fontSize: '0.95rem', width: '100%',
  }
  const labelStyle = { display: 'grid', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600 }

  return (
    <>
      <section className="page-head section-ivory-deep">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Acasă</Link>
            <span className="sep">/</span>
            <span>Comandă personalizată</span>
          </nav>
          <p className="eyebrow">Comenzi personalizate</p>
          <h1>Alege materialul, culoarea și detaliile</h1>
          <p>
            Produsele noastre pot fi realizate la comandă. Spune-ne ce îți dorești, iar noi pregătim o variantă
            personalizată — material, culoare, dimensiuni și detalii precum broderie cu nume.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <Reveal>
            <div className="pdp-custom-box" style={{ background: 'var(--ivory-deep)' }}>
              <h4 style={{ display: 'flex', gap: '0.4em', alignItems: 'center' }}>
                <IconSparkle style={{ color: 'var(--terracotta)' }} /> Cum funcționează
              </h4>
              <ol style={{ paddingLeft: '1.2rem', color: 'var(--brown-soft)', display: 'grid', gap: '0.4rem' }}>
                <li>Completează formularul de mai jos cu preferințele tale.</li>
                <li>Mesajul se deschide pre-scris în WhatsApp.</li>
                <li>Discutăm fezabilitatea, prețul și termenul de realizare.</li>
                <li>Confirmăm comanda, iar piesa pleacă la croit și cusut.</li>
              </ol>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <form onSubmit={submit} style={{ display: 'grid', gap: 'var(--sp-4)', marginTop: 'var(--sp-5)' }}>
              <label style={labelStyle}>
                <span>Tip produs *</span>
                <select value={form.type} onChange={update('type')} style={inputStyle} required>
                  <option value="">Alege…</option>
                  {CATEGORIES.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
                  <option value="Alt model">Alt model (descrie mai jos)</option>
                </select>
              </label>

              <label style={labelStyle}>
                <span>Material preferat</span>
                <input type="text" value={form.material} onChange={update('material')}
                  placeholder="ex: pânză cerată, piele ecologică, bumbac" style={inputStyle} />
              </label>

              <label style={labelStyle}>
                <span>Culoare</span>
                <input type="text" value={form.color} onChange={update('color')}
                  placeholder="ex: Sage Green, Terracotta, cu imprimeu floral" style={inputStyle} />
              </label>

              <label style={labelStyle}>
                <span>Detalii personalizare</span>
                <textarea value={form.details} onChange={update('details')} rows={4}
                  placeholder="ex: broderie cu numele copilului, dimensiuni, detalii speciale"
                  style={{ ...inputStyle, resize: 'vertical' }} />
              </label>

              <label style={labelStyle}>
                <span>Numele tău</span>
                <input type="text" value={form.name} onChange={update('name')}
                  placeholder="Nume" style={inputStyle} />
              </label>

              <button type="submit" className="btn btn-primary btn-block">
                <IconWhatsapp /> Solicită un model personalizat
              </button>
              <p style={{ fontSize: '0.78rem', color: 'var(--brown-muted)', textAlign: 'center' }}>
                * Atelierul confirmă opțiunile fezabile. Nu promitem opțiuni care nu pot fi realizate.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}
