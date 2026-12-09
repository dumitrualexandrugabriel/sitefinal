import React from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Carousel from '../components/Carousel.jsx'
import HeroCarousel, { HeroProductSlide } from '../components/HeroCarousel.jsx'
import { COLLECTIONS, PRODUCTS, REVIEWS, getCategory, getSubcategoryCover } from '../data/catalog.js'
import { SITE, whatsappLink } from '../data/site.js'
import { IconArrow, IconWhatsapp, IconSparkle, IconNeedle, IconScissors } from '../components/Icons.jsx'
import ProductImage from '../components/ProductImage.jsx'

export default function Home() {
  // Hero: produse evidențiate care se rotesc cu CTA.
  // Primul slide e un rucsac de copii, pentru ca click-ul „Toată colecția”
  // din carousel să ducă la rucsacurile pentru copii.
  const heroProducts = ['rc-04', 's-04', 's-05', 't-01']
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)

  const heroSlides = heroProducts.map((p) => (
    <HeroProductSlide key={p.id} product={p} category={getCategory(p.category)} />
  ))

  return (
    <>
      {/* ===== HERO CAROUSEL cu produse & CTA ===== */}
      <HeroCarousel slides={heroSlides} />

      {/* ===== COLECȚII & ACCESORII (copii + adulți) ===== */}
      <section className="section section-green-soft">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Colecțiile SweetGavroche</p>
            <h2>Accesorii cusute cu poveste, pentru fiecare etapă</h2>
          </Reveal>

          <div className="accessory-groups">
            {COLLECTIONS.map((col, ci) => (
              <Reveal key={col.slug} delay={ci * 80}>
                <div className="accessory-group-head">
                  <span className="ag-rule" />
                  <div className="ag-title-wrap">
                    <h3>{col.name}</h3>
                    {col.tagline && <p className="ag-subtitle">{col.tagline}</p>}
                  </div>
                  <span className="ag-rule" />
                </div>
                <div className="accessory-cards-centered">
                  {col.subcategories.map((sub, i) => {
                    const cover = getSubcategoryCover(col.slug, sub.slug)
                    return (
                    <Reveal key={sub.slug} delay={i * 60}>
                      <Link
                        to={`/colectii/${col.slug}/${sub.slug}`}
                        className="cat-card"
                      >
                        <div className="cat-ph">
                          {cover && (
                            <ProductImage
                              category={cover.category}
                              product={cover.product}
                              file={cover.file}
                              alt={cover.alt}
                              ratio="4 / 5"
                              rounded={false}
                            />
                          )}
                        </div>
                        <div className="cat-overlay">
                          <h3>{sub.name}</h3>
                          <p>{sub.tagline}</p>
                          <span className="cat-cta">
                            Vezi colecția <IconArrow style={{ fontSize: '0.95em' }} />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                    )
                  })}
                </div>
              </Reveal>
            ))}
          </div>

          {/* CTA mare și vizibil */}
          <div style={{ textAlign: 'center', marginTop: 'var(--sp-7)' }}>
            <p style={{ marginBottom: 'var(--sp-3)', color: 'var(--muted)' }}>
              Nu găsești exact ceea ce îți place?
            </p>
            <Link to="/categorii/comenzi-speciale" className="btn btn-primary btn-lg">
              Vino cu ideea și o facem împreună <IconArrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== DESPRE NOI ===== */}
      <section className="section section-ivory-deep">
        <div className="container">
          <div className="about-grid">
            <Reveal className="about-media">
              <img
                src={`${import.meta.env.BASE_URL}images/atelier.jpg`}
                alt="Atelierul SweetGavroche"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: 'inherit',
                  display: 'block',
                }}
              />
            </Reveal>

            <Reveal delay={120}>
              <p className="eyebrow">Despre noi</p>
              <h2>Croitorie creativă, cusută manual în {SITE.city.split(',')[0]}</h2>
              <p>
                {SITE.brand} este un mic atelier de accesorii handmade, în care fiecare piesă — rucsac,
                ghiozdan, borsetă sau săculeț pentru grădiniță — este croită și cusută manual. Lucrăm cu
                materiale textile naturale, pentru adulți și copii, și acceptăm comenzi personalizate.
              </p>
              <p>
                Am început din dorința de a face accesorii care să reziste și să spună o poveste. Într-o
                lume a producției în masă, alegem să lucrăm încet: materialele alese manual, croit pe
                tipare proprii și cusăturile făcute cu atenție la fiecare detaliu. Fiecare piesă pleacă
                din atelier verificată și finisată.
              </p>

              <div className="value-list">
                <div className="value-item">
                  <div className="vi-icon"><IconSparkle /></div>
                  <div>
                    <h4>Materiale selectate</h4>
                    <p>Bumbac, pânză și plus alese pentru rezistență și aspect.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="vi-icon"><IconScissors /></div>
                  <div>
                    <h4>Croit manual</h4>
                    <p>Fiecare piesă este tăiată individual, pe tipare proprii.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="vi-icon"><IconNeedle /></div>
                  <div>
                    <h4>Personalizare reală</h4>
                    <p>Broderii, culori și detalii alese de tine — discutate pe WhatsApp.</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 'var(--sp-5)' }}>
                <Link to="/despre-noi" className="btn btn-primary">
                  Povestea noastră <IconArrow />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== RECENZII ===== */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Recenzii</p>
            <h2>Ce spun clienții noștri</h2>
          </Reveal>

          <Carousel ariaLabel="Recenzii clienți" interval={6000}>
            {REVIEWS.map((r) => (
              <div key={r.id} className="review-card">
                <div className="rc-head">
                  <div className="rc-avatar">{r.name.charAt(0)}</div>
                  <div>
                    <div className="rc-name">{r.name}</div>
                    <div className="rc-source">via {r.source}</div>
                  </div>
                </div>
                <p className="rc-text">“{r.text}”</p>
                <div className="rc-date">
                  {new Date(r.date).toLocaleDateString('ro-RO', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
              </div>
            ))}
          </Carousel>

          <div style={{ textAlign: 'center', marginTop: 'var(--sp-5)' }}>
            <Link to="/recenzii" className="btn btn-ghost">
              Vezi toate recenziile <IconArrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA personalizare ===== */}
      <section className="section tight section-green-soft">
        <div className="container">
          <Reveal className="cta-band">
            <h2>Ai o idee în minte?</h2>
            <p>Discutăm pe WhatsApp despre material, dimensiuni și detalii.</p>
            <a
              href={whatsappLink(`Salut! Aș vrea să discut despre un model personalizat de la ${SITE.brand}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <IconWhatsapp /> Solicită un model personalizat
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
