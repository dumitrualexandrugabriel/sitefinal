import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconChevron } from './Icons.jsx'

/* HeroCarousel:
   Mobile-first, dimensiune fixă stabilă (nu sare pagina când se schimbă slide-ul),
   text și prețuri centrate pe mobil, săgeți poziționate optim. */
export default function HeroCarousel({ slides = [], interval = 5500 }) {
  const n = slides.length
  const [index, setIndex] = useState(n > 1 ? 1 : 0)
  const [paused, setPaused] = useState(false)
  const timer = useRef(null)

  const go = useCallback(
    (k) => {
      if (n === 0) return
      setIndex(((k % n) + n) % n)
    },
    [n]
  )

  const next = useCallback(() => go(index + 1), [go, index])
  const prev = useCallback(() => go(index - 1), [go, index])

  useEffect(() => {
    if (n <= 1 || paused) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    timer.current = setInterval(() => setIndex((i) => (i + 1) % n), interval)
    return () => clearInterval(timer.current)
  }, [interval, n, paused])

  if (n === 0) return null

  const prevIdx = (index - 1 + n) % n
  const nextIdx = (index + 1) % n

  return (
    <section
      className="hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Produse evidențiate"
    >
      <div className="hc-stage">
        {/* Slide ANTERIOR (stânga) — doar poza pe desktop */}
        {n > 1 && (
          <div
            key={`prev-${prevIdx}`}
            className="hc-slide hc-side hc-prev"
            onClick={prev}
            role="button"
            tabIndex={0}
            aria-label="Produsul anterior"
            onKeyDown={(e) => e.key === 'Enter' && prev()}
          >
            {slides[prevIdx]}
          </div>
        )}

        {/* Slide ACTIV (centru) — poza + text + butoane */}
        <div key={`active-${index}`} className="hc-slide is-active">
          {slides[index]}
        </div>

        {/* Slide URMĂTOR (dreapta) — doar poza pe desktop */}
        {n > 1 && (
          <div
            key={`next-${nextIdx}`}
            className="hc-slide hc-side hc-next"
            onClick={next}
            role="button"
            tabIndex={0}
            aria-label="Produsul următor"
            onKeyDown={(e) => e.key === 'Enter' && next()}
          >
            {slides[nextIdx]}
          </div>
        )}
      </div>

      {n > 1 && (
        <>
          <div className="hc-dots" role="tablist">
            {slides.map((_, i) => (
              <button
                key={i}
                className={i === index ? 'is-active' : ''}
                onClick={() => go(i)}
                aria-label={`Slide ${i + 1}`}
                aria-selected={i === index}
                role="tab"
              />
            ))}
          </div>
          <button
            type="button"
            className="hc-arrow hc-arrow-prev"
            onClick={prev}
            aria-label="Produsul anterior"
          >
            <IconChevron style={{ transform: 'rotate(180deg)' }} />
          </button>
          <button
            type="button"
            className="hc-arrow hc-arrow-next"
            onClick={next}
            aria-label="Produsul următor"
          >
            <IconChevron />
          </button>
        </>
      )}
    </section>
  )
}

/* Slide de produs pentru hero: imagine mereu vizibilă + text vizibil doar când e în centru */
export function HeroProductSlide({ product, category }) {
  const cat = category || null
  return (
    <div className="hc-slide-inner">
      <div className="hc-media">
        <ProductHeroMedia product={product} />
      </div>
      <div className="hc-text">
        <div className="hc-text-inner">
          <p className="eyebrow">{cat ? cat.name : 'Produs evidențiat'}</p>
          <h1 className="hc-title">{product.name}</h1>
          <p className="lead hc-desc">
            {product.short}
          </p>
          <div className="hc-price">
            <span className="now">{product.price} RON</span>
            {product.oldPrice && <span className="old">{product.oldPrice} RON</span>}
          </div>
          <div className="hc-actions">
            <Link to={`/categorii/${product.category}/${product.slug}`} className="btn btn-primary">
              Vezi produsul
            </Link>
            <Link to={`/categorii/${product.category}`} className="btn btn-ghost">
              Toată colecția
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

/* Media pentru hero: încearcă poza reală, altfel placeholder */
function ProductHeroMedia({ product }) {
  const [failed, setFailed] = useState(false)
  const src = `${import.meta.env.BASE_URL}images/products/${product.category}/${product.slug}/${product.photos[0].file}`
  
  if (failed) {
    return (
      <div className="placeholder-img" role="img" aria-label={product.name}>
        <div className="ph-label">{product.name}</div>
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={product.photos[0].label}
      onError={() => setFailed(true)}
    />
  )
}
