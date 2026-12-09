import React, { useState } from 'react'

/* ============================================================
   ProductImage
   Încearcă să încarce poza reală din /public/images/products/...
   Dacă fișierul nu există încă, afișează un placeholder stilizat
   (etichetat cu numele produsului), ca să vezi layout-ul până
   adaugi pozele reale.
   ============================================================ */
export default function ProductImage({
  category,
  product,
  file = '1.jpg',
  alt = '',
  ratio = '4 / 5',
  rounded = true,
}) {
  const [failed, setFailed] = useState(false)
  const src = `${import.meta.env.BASE_URL}images/products/${category}/${product}/${file}`

  if (failed) {
    return (
      <div
        className="placeholder-img"
        style={{ aspectRatio: ratio, borderRadius: rounded ? undefined : 0 }}
        role="img"
        aria-label={alt || 'Fotografie produs (de adăugat)'}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="ph-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="9" cy="11" r="1.6" />
              <path d="m4 18 5-5 5 5 3-3 3 3" />
            </svg>
          </span>
          <span className="ph-label">{alt || 'Fotografie produs'}</span>
        </div>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ aspectRatio: ratio, objectFit: 'cover', width: '100%', borderRadius: rounded ? 'var(--r-md)' : 0 }}
    />
  )
}
