import React, { useMemo, useState } from 'react'
import Stars from './Stars.jsx'
import { IconStar } from './Icons.jsx'
import { useStore } from '../data/store.jsx'

/* Secțiunea de recenzii, variantă compactă, plasată fix sub descrierea produsului.
   - Afișează media și numărul de recenzii (inițial 0 pentru fiecare produs).
   - Implicit mică: formularul se deschide la apăsarea butonului „Lasă o recenzie".
   - Permite selectarea stelelor (1–5) + nume + comentariu. */
export default function ProductReviews({ product }) {
  const { getProductReviews, addProductReview } = useStore()
  const reviews = getProductReviews(product.id)

  const { average, count } = useMemo(() => {
    if (!reviews.length) return { average: 0, count: 0 }
    const sum = reviews.reduce((s, r) => s + r.rating, 0)
    return { average: sum / reviews.length, count: reviews.length }
  }, [reviews])

  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [justAdded, setJustAdded] = useState(false)

  const resetForm = () => {
    setName('')
    setRating(0)
    setHover(0)
    setText('')
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (rating < 1) { setError('Selectează un număr de stele (1–5).'); return }
    if (!text.trim()) { setError('Scrie un comentariu.'); return }
    addProductReview(product.id, { name, rating, text })
    resetForm()
    setOpen(false)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 4000)
  }

  const fmtDate = (d) =>
    new Date(d).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="pdp-reviews">
      {/* Antet compact */}
      <div className="pdp-reviews-top">
        <span className="pdp-reviews-label">Recenzii</span>
        <Stars value={average} size="0.8em" />
        <span className="pdp-reviews-meta">
          {count > 0
            ? `${average.toFixed(1).replace('.', ',')} · ${count === 1 ? '1 recenzie' : count + ' recenzii'}`
            : '0 recenzii'}
        </span>
        <button
          type="button"
          className="pdp-reviews-toggle"
          onClick={() => { setOpen((o) => !o); if (open) setError('') }}
          aria-expanded={open}
        >
          {open ? 'Închide' : 'Lasă o recenzie'}
        </button>
      </div>

      {justAdded && <p className="pdp-review-success">Mulțumim! Recenzia ta a fost adăugată.</p>}

      {/* Formular compact (deschis la cerere) */}
      {open && (
        <form className="pdp-review-form" onSubmit={handleSubmit} noValidate>
          <div className="pdp-review-field">
            <span className="pdp-review-label">Nota ta</span>
            <div className="pdp-star-picker" role="radiogroup" aria-label="Nota ta (1-5 stele)">
              {[1, 2, 3, 4, 5].map((n) => {
                const active = (hover || rating) >= n
                return (
                  <button
                    key={n}
                    type="button"
                    className={`pdp-star-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setRating(n)}
                    onMouseEnter={() => setHover(n)}
                    onMouseLeave={() => setHover(0)}
                    onFocus={() => setHover(n)}
                    onBlur={() => setHover(0)}
                    aria-label={`${n} stele`}
                    aria-checked={rating === n}
                    role="radio"
                  >
                    <IconStar filled={active} />
                  </button>
                )
              })}
              {rating > 0 && <span className="pdp-star-value">{rating} / 5</span>}
            </div>
          </div>

          <div className="pdp-review-row">
            <div className="pdp-review-field">
              <label htmlFor={`rv-name-${product.id}`}>Nume (opțional)</label>
              <input
                id={`rv-name-${product.id}`}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. Andreea M."
                maxLength={60}
                autoComplete="name"
              />
            </div>
            <div className="pdp-review-field">
              <label htmlFor={`rv-text-${product.id}`}>Comentariu</label>
              <textarea
                id={`rv-text-${product.id}`}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Cum ți s-a părut produsul?"
                rows={2}
                maxLength={600}
                required
              />
            </div>
          </div>

          {error && <p className="pdp-review-error">{error}</p>}

          <div className="pdp-review-actions">
            <button type="submit" className="btn btn-primary">Publică recenzia</button>
          </div>
        </form>
      )}

      {/* Listă compactă */}
      {count > 0 ? (
        <ul className="pdp-reviews-list">
          {reviews.map((r) => (
            <li key={r.id} className="pdp-review-item">
              <div className="pdp-review-item-head">
                <span className="pdp-review-avatar">{r.name.charAt(0).toUpperCase()}</span>
                <span className="pdp-review-name">{r.name}</span>
                <Stars value={r.rating} size="0.72em" />
                <span className="pdp-review-date">{fmtDate(r.date)}</span>
              </div>
              {r.text && <p className="pdp-review-text">“{r.text}”</p>}
            </li>
          ))}
        </ul>
      ) : !open && (
        <p className="pdp-reviews-hint">Fii primul care lasă o părere despre <strong>{product.name}</strong>.</p>
      )}
    </div>
  )
}
