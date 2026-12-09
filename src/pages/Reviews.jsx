import React from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Carousel from '../components/Carousel.jsx'
import Stars from '../components/Stars.jsx'
import { REVIEWS } from '../data/catalog.js'
import { SITE as SITECONF, whatsappLink } from '../data/site.js'
import { IconWhatsapp } from '../components/Icons.jsx'

export default function Reviews() {
  return (
    <>
      <section className="page-head section-ivory-deep">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Acasă</Link>
            <span className="sep">/</span>
            <span>Recenzii</span>
          </nav>
          <p className="eyebrow">Recenzii clienți</p>
          <h1>Ce spun cei care poartă {SITECONF.brand}</h1>
          <p>
            Recenzii adunate de pe pagina noastră de Facebook. Mulțumim fiecărui client care a ales să poarte
            un accesoriu realizat manual în atelierul nostru.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <Carousel ariaLabel="Recenzii" interval={6000}>
            {REVIEWS.map((r) => (
              <div key={r.id} style={{ padding: '0 var(--sp-2)' }}>
                <div className="review-card">
                  <div className="rc-head">
                    <div className="rc-avatar">{r.name.charAt(0)}</div>
                    <div>
                      <div className="rc-name">{r.name}</div>
                      <div className="rc-source">via {r.source}</div>
                    </div>
                  </div>
                  <Stars value={r.rating} />
                  <p className="rc-text" style={{ marginTop: '0.6rem' }}>“{r.text}”</p>
                  <div className="rc-date">
                    {new Date(r.date).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                </div>
              </div>
            ))}
          </Carousel>

          <div style={{ textAlign: 'center', marginTop: 'var(--sp-6)' }}>
            <p style={{ marginBottom: 'var(--sp-4)', color: 'var(--brown-soft)' }}>
              Ai cumpărat de la {SITECONF.brand}? Lasă-ne o recenzie pe Facebook sau scrie-ne pe WhatsApp.
            </p>
            <a href={SITECONF.social.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ marginRight: '0.6rem' }}>
              Recenzie pe Facebook
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <IconWhatsapp /> Scrie-ne pe WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
