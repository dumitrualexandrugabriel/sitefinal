import React from 'react'
import { Link } from 'react-router-dom'
import { SITE } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand footer-links">
            <div className="fb-logo">
              <img
                src={`${import.meta.env.BASE_URL}images/logo.png`}
                alt={SITE.brand}
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
            </div>
            <p>{SITE.tagline}. {SITE.description}</p>
            <div className="footer-social" aria-label="Rețele sociale">
              {SITE.social.facebook && (
                <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1Z" />
                  </svg>
                </a>
              )}
              {SITE.social.instagram && (
                <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Magazin */}
          <div className="footer-links">
            <h4>Magazin</h4>
            <ul>
              <li><Link to="/colectii/pentru-copii">Pentru copii</Link></li>
              <li><Link to="/colectii/pentru-adulti">Pentru adulți</Link></li>
              <li><Link to="/categorii/comenzi-speciale">Transformă-ți ideea în realitate</Link></li>
              <li><Link to="/categorii/tote-bag-uri">Tote bag-uri</Link></li>
              <li><Link to="/favorite">Favorite</Link></li>
              <li><Link to="/cos">Coșul meu</Link></li>
            </ul>
          </div>

          {/* Atelier */}
          <div className="footer-links">
            <h4>Atelier</h4>
            <ul>
              <li><Link to="/despre-noi">Despre noi</Link></li>
              <li><Link to="/recenzii">Recenzii</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/comanda-personalizata">Comandă personalizată</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="footer-links">
            <h4>Legal & GDPR</h4>
            <ul>
              <li><Link to="/legal/termeni-si-conditii">Termeni și condiții</Link></li>
              <li><Link to="/legal/confidentialitate">Politica de confidențialitate</Link></li>
              <li><Link to="/legal/cookies">Politica de cookies</Link></li>
              <li><Link to="/legal/retur-si-transport">Retur & transport</Link></li>
              <li><Link to="/legal/anpc">ANPC & soluționare reclamații</Link></li>
            </ul>
          </div>
        </div>

        {/* Date legale firmă */}
        <div style={{ marginTop: 'var(--sp-6)', paddingTop: 'var(--sp-4)', borderTop: '1px solid rgba(247,242,234,0.25)', fontSize: '0.82rem', opacity: 0.9, lineHeight: 1.7 }}>
          <strong>{SITE.legal.firmName}</strong> · CUI: {SITE.legal.cui} · Nr. Reg. Com.: {SITE.legal.regCom}
          <br />
          Sediu: {SITE.legal.legalAddress} · Telefon: {SITE.phoneDisplay} · Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <br />
          Capital social: {SITE.legal.capitalSocial} · Banca: {SITE.legal.bankName} · IBAN: {SITE.legal.bankAccount}
        </div>

        <div className="footer-bottom">
          <div className="footer-legal-mini">
            <span>© {new Date().getFullYear()} {SITE.brand}. Toate drepturile rezervate.</span>
            <a href={SITE.legal.salcUrl} target="_blank" rel="noopener noreferrer">SALC (ANPC)</a>
            <a href={SITE.legal.anpcUrl} target="_blank" rel="noopener noreferrer">ANPC</a>
          </div>
          <span>Site realizat cu grijă · Croitorie creativă România</span>
        </div>
      </div>
    </footer>
  )
}
