import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

/* ============================================================
   PromoBanner
   Bandă promoțională închisibilă, plasată deasupra navbar-ului.
   Starea de închidere se păstrează în sessionStorage, ca bannerul
   să nu reapară la fiecare navigare în aceeași sesiune.
   ============================================================ */
const STORAGE_KEY = 'sg-promo-banner-closed-v1'

export default function PromoBanner() {
  const [closed, setClosed] = useState(true)

  useEffect(() => {
    try {
      setClosed(sessionStorage.getItem(STORAGE_KEY) === '1')
    } catch {
      setClosed(false)
    }
  }, [])

  const close = () => {
    setClosed(true)
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
  }

  if (closed) return null

  return (
    <div className="promo-banner" role="region" aria-label="Promoție curentă">
      🎄 <strong>Crăciun fericit!</strong> Livrare gratuită la comenzi peste 300 RON.{' '}
      <Link to="/categorii/rucsacuri">Vezi produsele</Link>
      <button
        type="button"
        className="promo-banner-close"
        onClick={close}
        aria-label="Închide bannerul promoțional"
      >
        ×
      </button>
    </div>
  )
}
