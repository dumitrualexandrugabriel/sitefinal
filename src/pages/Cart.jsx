import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../data/store.jsx'
import { SITE, whatsappLink } from '../data/site.js'
import { getCategory } from '../data/catalog.js'
import { IconWhatsapp, IconArrow } from '../components/Icons.jsx'
import Empty from './Empty.jsx'

export default function Cart() {
  const { cartItems, cartTotal, setQty, removeFromCart, clearCart } = useStore()
  const [sent, setSent] = useState(false)

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Acasă</Link>
            <span className="sep">/</span>
            <span>Coș</span>
          </nav>
          <Empty
            title="Coșul este gol"
            text="Adaugă produse în coș, apoi confirmă comanda pe WhatsApp. Nu există plată online."
            icon="🛍"
            cta={{ label: 'Explorează produsele', to: '/categorii/rucsacuri' }}
          />
        </div>
      </section>
    )
  }

  // Compunem mesajul WhatsApp cu lista de produse
  const lines = cartItems.map(
    (c) =>
      `• ${c.product.name} (${getCategory(c.product.category)?.name}) — ${c.qty} buc. × ${c.product.price} RON = ${c.qty * c.product.price} RON`
  )
  const message =
    `Salut! Aș vrea să confirm o comandă de la ${SITE.brand}:\n\n` +
    lines.join('\n') +
    `\n\nTotal estimat: ${cartTotal} RON\n` +
    `Vă rog să îmi confirmați disponibilitatea, termenul de realizare și detaliile de livrare.\n` +
    (cartItems.some((c) => c.product.customizable) ? '\nAș vrea să discut și despre opțiuni de personalizare.' : '')

  const handleConfirm = () => {
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <section className="section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Acasă</Link>
          <span className="sep">/</span>
          <span>Coș</span>
        </nav>

        <h1 style={{ marginBottom: 'var(--sp-5)' }}>Coșul tău</h1>

        <div style={{ display: 'grid', gap: 'var(--sp-5)' }}>
          <div className="cart-list">
            {cartItems.map((c) => (
              <div className="cart-row" key={c.id}>
                <Link to={`/categorii/${c.product.category}/${c.product.slug}`} className="cr-thumb">
                  <img
                    src={`${import.meta.env.BASE_URL}images/products/${c.product.category}/${c.product.slug}/${c.product.photos[0].file}`}
                    alt={c.product.photos[0].label}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <span style={{ fontSize: '0.7rem', color: 'var(--brown-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                    {c.product.name}
                  </span>
                </Link>
                <div>
                  <div className="cr-name">{c.product.name}</div>
                  <div className="cr-cat">{getCategory(c.product.category)?.name}</div>
                  <div className="cr-price">{c.product.price} RON</div>
                  <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <div className="qty">
                      <button onClick={() => setQty(c.id, c.qty - 1)} aria-label="Scade cantitatea">−</button>
                      <span>{c.qty}</span>
                      <button onClick={() => setQty(c.id, c.qty + 1)} aria-label="Crește cantitatea">+</button>
                    </div>
                    <button
                      onClick={() => removeFromCart(c.id)}
                      style={{ fontSize: '0.8rem', color: 'var(--brown-muted)', textDecoration: 'underline' }}
                    >
                      elimină
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontWeight: 700, color: 'var(--terracotta-deep)', fontFamily: 'var(--font-title)' }}>
                  {c.qty * c.product.price} RON
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gap: 'var(--sp-5)' }}>
            <div className="cart-summary">
              <h3>Rezumat comandă</h3>
              <div className="row"><span>Produse</span><span>{cartItems.reduce((s, c) => s + c.qty, 0)} buc.</span></div>
              <div className="row"><span>Subtotal</span><span>{cartTotal} RON</span></div>
              <div className="row"><span>Transport</span><span style={{ color: 'var(--brown-muted)' }}>se stabilește pe WhatsApp</span></div>
              <div className="row total"><span>Total estimat</span><span className="val">{cartTotal} RON</span></div>

              <button onClick={handleConfirm} className="btn btn-primary btn-block" style={{ marginTop: 'var(--sp-4)' }}>
                <IconWhatsapp /> Confirmă pe WhatsApp
              </button>
              <p style={{ fontSize: '0.78rem', color: 'var(--brown-muted)', marginTop: 'var(--sp-3)', textAlign: 'center' }}>
                Fără plată online. După confirmare, discutăm termenul de realizare și detaliile de livrare.
              </p>
              {sent && (
                <p style={{ fontSize: '0.85rem', color: 'var(--sage-deep)', marginTop: 'var(--sp-2)', textAlign: 'center', fontWeight: 600 }}>
                  ✓ S-a deschis WhatsApp. Dacă nu s-a deschis, apasă din nou.
                </p>
              )}
              <button
                onClick={clearCart}
                style={{ marginTop: 'var(--sp-3)', width: '100%', fontSize: '0.82rem', color: 'var(--brown-muted)', textDecoration: 'underline' }}
              >
                Golește coșul
              </button>
            </div>

            <div className="cta-band">
              <h2>Vrei o variantă personalizată?</h2>
              <p>Dacă îți dorești alt material, altă culoare sau o broderie cu nume, discutăm pe WhatsApp.</p>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ivory">
                <IconWhatsapp /> Solicită personalizare
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
