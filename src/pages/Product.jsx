import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductImage from '../components/ProductImage.jsx'
import Stars from '../components/Stars.jsx'
import ProductReviews from '../components/ProductReviews.jsx'
import { getCategory, getProduct, getRelated, collectionForProduct, getCollection } from '../data/catalog.js'
import { SITE, productWhatsappLink, whatsappLink } from '../data/site.js'
import { useStore } from '../data/store.jsx'
import {
  IconWhatsapp, IconArrow, IconHeart, IconBag, IconSparkle,
} from '../components/Icons.jsx'
import Empty from './Empty.jsx'

export default function Product() {
  const { category, product } = useParams()
  const p = getProduct(category, product)
  const [activePhoto, setActivePhoto] = useState(0)
  const { isFavorite, toggleFavorite, addToCart, getProductReviews } = useStore()

  if (!p) {
    return (
      <Empty
        title="Produs indisponibil"
        text="Produsul pe care îl cauți nu a fost găsit în catalog."
        cta={{ label: 'Vezi catalogul', to: '/categorii/rucsacuri' }}
      />
    )
  }

  const cat = getCategory(p.category)
  const colSlug = collectionForProduct(p)
  const colObj = colSlug ? getCollection(colSlug) : null
  const crumbTo = colSlug ? `/colectii/${colSlug}` : `/categorii/${p.category}`
  const crumbLabel = colObj ? colObj.name : cat?.name
  const related = getRelated(p, 4)
  const fav = isFavorite(p.id)
  const activePhotoObj = p.photos[activePhoto]
  const productReviews = getProductReviews(p.id)
  const reviewCount = productReviews.length
  const reviewAvg = reviewCount > 0 ? productReviews.reduce((s, r) => s + r.rating, 0) / reviewCount : 0

  return (
    <>
      <section className="section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Acasă</Link>
            <span className="sep">/</span>
            <Link to={crumbTo}>{crumbLabel}</Link>
            <span className="sep">/</span>
            <span>{p.name}</span>
          </nav>

          <div className="pdp-grid">
            {/* Galerie foto */}
            <Reveal className="pdp-gallery">
              <div className="pdp-main">
                <ProductImage
                  category={p.category}
                  product={p.slug}
                  file={activePhotoObj.file}
                  alt={activePhotoObj.label}
                  ratio="4 / 5"
                  rounded={false}
                />
              </div>
              <div className="pdp-thumbs">
                {p.photos.map((ph, i) => (
                  <button
                    key={i}
                    className={`pdp-thumb ${i === activePhoto ? 'is-active' : ''}`}
                    onClick={() => setActivePhoto(i)}
                    aria-label={`Vezi fotografia ${i + 1}: ${ph.label}`}
                    aria-pressed={i === activePhoto}
                  >
                    <ProductImage
                      category={p.category}
                      product={p.slug}
                      file={ph.file}
                      alt={ph.label}
                      ratio="1 / 1"
                      rounded={false}
                    />
                  </button>
                ))}
              </div>
            </Reveal>

            {/* Info */}
            <Reveal className="pdp-info" delay={100}>
              <span className="pdp-cat">{cat?.name}</span>
              <h1>{p.name}</h1>

              {cat?.isIdea && (
                <div className="pdp-idea-badge">La comandă · se realizează după discuție</div>
              )}

              <div className="pdp-rating">
                {reviewCount > 0 ? (
                  <>
                    <Stars value={reviewAvg} count={reviewCount} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                      · {reviewAvg.toFixed(1).replace('.', ',')} din 5
                    </span>
                  </>
                ) : (
                  <>
                    <Stars value={0} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                      · 0 recenzii — fii primul care evaluează
                    </span>
                  </>
                )}
              </div>

              <div className="pdp-price-row">
                <span className="now">{p.price} RON</span>
                {p.oldPrice && <span className="old">{p.oldPrice} RON</span>}
                {p.oldPrice && (
                  <span style={{
                    background: 'var(--terracotta)', color: '#fff',
                    fontSize: '0.72rem', fontWeight: 700, padding: '0.2rem 0.6rem',
                    borderRadius: 'var(--r-pill)', marginLeft: 'auto',
                  }}>
                    -{Math.round((1 - p.price / p.oldPrice) * 100)}%
                  </span>
                )}
              </div>

              <p className="pdp-desc">{p.description}</p>

              {/* Recenzii produs — fix sub descriere */}
              <ProductReviews product={p} />

              <div className="pdp-specs">
                <dl>
                  <div>
                    <dt>Materiale</dt>
                    <dd>{p.materials}</dd>
                  </div>
                  <div>
                    <dt>Dimensiuni</dt>
                    <dd>{p.dimensions}</dd>
                  </div>
                  <div>
                    <dt>Variante de culoare / material</dt>
                    <dd>
                      <div className="pdp-colors">
                        {p.colors.map((c) => (
                          <span key={c} className="pdp-color-chip">{c}</span>
                        ))}
                      </div>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Acțiuni — fără plată online, redirectionare WhatsApp */}
              <div className="pdp-actions">
                <a
                  href={productWhatsappLink(p)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-block"
                >
                  <IconWhatsapp /> Confirmă pe WhatsApp
                </a>
                <button
                  className="btn btn-ghost"
                  onClick={() => addToCart(p.id)}
                >
                  <IconBag /> Adaugă în coș
                </button>
              </div>

              <button
                onClick={() => toggleFavorite(p.id)}
                className="pdp-note"
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: fav ? 'var(--accent)' : 'var(--muted)',
                }}
                aria-pressed={fav}
              >
                <IconHeart style={{ color: fav ? 'var(--accent)' : 'currentColor' }} />
                {fav ? 'Salvat la favorite' : 'Adaugă la favorite'}
              </button>

              {cat?.isIdea ? (
                <p className="pdp-note" style={{ marginTop: 'var(--sp-3)' }}>
                  <IconSparkle style={{ color: 'var(--green)' }} />
                  Acest produs nu este pe stoc — se realizează la comandă după ce discutăm detaliile pe WhatsApp.
                </p>
              ) : (
                <p className="pdp-note" style={{ marginTop: 'var(--sp-3)' }}>
                  <IconSparkle style={{ color: 'var(--accent)' }} />
                  Fără plată online. Confirmi pe WhatsApp, apoi discutăm detaliile și termenul.
                </p>
              )}

              {p.customizable && (
                <div className="pdp-custom-box">
                  <h4>Alege materialul & personalizarea</h4>
                  <p>
                    Acest produs poate fi realizat la comandă. Spune-ne pe WhatsApp ce culoare, material sau
                    detalii (ex. broderie cu nume) îți dorești, iar noi pregătim o variantă personalizată.
                  </p>
                  <a
                    href={productWhatsappLink(p)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <IconWhatsapp /> Solicită un model personalizat
                  </a>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Produse asemănătoare */}
      <section className="section section-ivory-deep">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Ți-ar putea plăcea</p>
            <h2>Produse asemănătoare</h2>
          </Reveal>
          <div className="grid grid-4">
            {related.map((rp, i) => (
              <Reveal key={rp.id} delay={i * 70}>
                <ProductCard product={rp} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
