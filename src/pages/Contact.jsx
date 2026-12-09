import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { SITE, whatsappLink } from '../data/site.js'
import { IconWhatsapp } from '../components/Icons.jsx'

export default function Contact() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const text =
      `Salut! Sunt ${name || 'un vizitator'}.\n\n` +
      `${msg || 'Aș vrea să discut despre produsele voastre.'}`
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <section className="page-head section-ivory-deep">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Acasă</Link>
            <span className="sep">/</span>
            <span>Contact</span>
          </nav>
          <p className="eyebrow">Contact</p>
          <h1>Vorbim despre comanda ta</h1>
          <p>
            Comunicăm direct pe WhatsApp — este cel mai rapid mod de a confirma un produs, de a discuta
            personalizarea și de a stabili termenul de realizare.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="about-grid">
            <Reveal>
              <h2>Date de contact</h2>
              <p style={{ color: 'var(--brown-soft)' }}>
                Suntem disponibili pentru comenzi, personalizări și întrebări despre produse.
              </p>
              <ul style={{ display: 'grid', gap: 'var(--sp-3)', marginTop: 'var(--sp-4)' }}>
                <li>
                  <strong>WhatsApp / telefon:</strong><br />
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{SITE.phoneDisplay}</a>
                </li>
                <li>
                  <strong>Email:</strong><br />
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
                <li>
                  <strong>Atelier:</strong><br />
                  {SITE.atelierAddress}, {SITE.city}
                </li>
                {SITE.social.facebook && (
                  <li>
                    <strong>Facebook:</strong><br />
                    <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer">Pagina {SITE.brand}</a>
                  </li>
                )}
                {SITE.social.instagram && (
                  <li>
                    <strong>Instagram:</strong><br />
                    <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer">@{SITE.brand.toLowerCase()}</a>
                  </li>
                )}
              </ul>

              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: 'var(--sp-5)' }}>
                <IconWhatsapp /> Deschide WhatsApp
              </a>
            </Reveal>

            <Reveal delay={120}>
              <h2>Trimite un mesaj rapid</h2>
              <p style={{ color: 'var(--brown-soft)', marginBottom: 'var(--sp-4)' }}>
                Completează și mesajul se deschide pre-scris în WhatsApp.
              </p>
              <form onSubmit={submit} style={{ display: 'grid', gap: 'var(--sp-3)' }}>
                <label style={{ display: 'grid', gap: '0.3rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Numele tău</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nume"
                    style={{
                      padding: '0.7rem 0.9rem', borderRadius: 'var(--r-md)',
                      border: '1.5px solid var(--line)', background: '#fff',
                      fontFamily: 'inherit', fontSize: '0.95rem',
                    }}
                  />
                </label>
                <label style={{ display: 'grid', gap: '0.3rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Mesaj</span>
                  <textarea
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Spune-ne ce produs te interesează…"
                    rows={5}
                    style={{
                      padding: '0.7rem 0.9rem', borderRadius: 'var(--r-md)',
                      border: '1.5px solid var(--line)', background: '#fff',
                      fontFamily: 'inherit', fontSize: '0.95rem', resize: 'vertical',
                    }}
                  />
                </label>
                <button type="submit" className="btn btn-primary btn-block">
                  <IconWhatsapp /> Trimite pe WhatsApp
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
