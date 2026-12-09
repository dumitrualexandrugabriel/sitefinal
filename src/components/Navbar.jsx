import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { NAV_LINKS } from '../data/catalog.js'
import { SITE } from '../data/site.js'
import { useStore } from '../data/store.jsx'
import {
  IconSearch, IconHeart, IconBag, IconMenu, IconClose,
} from './Icons.jsx'

/* Logo imagine: folosește /images/logo.png (pune poza ta acolo).
   Dacă fișierul lipsește, afișează un placeholder discret. */
function Logo() {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return <span className="nav-logo-ph" aria-label={SITE.brand}>Logo</span>
  }
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/logo.png`}
      alt={`${SITE.brand}`}
      onError={() => setFailed(true)}
    />
  )
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [q, setQ] = useState('')
  const { cartCount, favorites } = useStore()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const closeDrawer = () => setDrawerOpen(false)

  // Închide meniul automat la schimbarea rutei
  useEffect(() => {
    setDrawerOpen(false)
  }, [pathname])

  // Blochează scroll-ul paginii când meniul mobil este deschis și permite închiderea cu ESC
  useEffect(() => {
    if (!drawerOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [drawerOpen])

  const submitSearch = (e) => {
    e.preventDefault()
    if (!q.trim()) return
    navigate(`/cauta?q=${encodeURIComponent(q.trim())}`)
    setSearchOpen(false)
    setQ('')
  }

  return (
    <>
      <header className="nav" role="banner">
        <div className="nav-inner container">
          {/* Logo → Acasă */}
          <Link to="/" className="nav-logo" aria-label={`${SITE.brand} — acasă`}>
            <Logo />
          </Link>

          {/* Navigație desktop (fără iconițe) */}
          <nav className="nav-cats" aria-label="Navigare principală">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'is-active' : '')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Acțiuni */}
          <div className="nav-actions">
            {/* Trigger categorii pe telefon */}
            <button
              type="button"
              className="cats-trigger"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label="Deschide meniul"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              <IconMenu />
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Caută produse"
              aria-expanded={searchOpen}
            >
              <IconSearch />
            </button>

            <Link to="/favorite" className="nav-icon-btn" aria-label={`Favorite (${favorites.length})`}>
              <IconHeart />
              {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
            </Link>

            <Link to="/cos" className="nav-icon-btn" aria-label={`Coș (${cartCount})`}>
              <IconBag />
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </Link>
          </div>
        </div>

        {/* Bara de căutare */}
        {searchOpen && (
          <div className="container" style={{ paddingBottom: 'var(--sp-3)' }}>
            <form className="search-bar" onSubmit={submitSearch} role="search">
              <IconSearch style={{ alignSelf: 'center', marginLeft: '0.6rem', color: 'var(--muted)' }} />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Caută rucsac, borsetă, săculeț…"
                aria-label="Termen de căutare"
                autoFocus
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.55rem 1.1rem' }}>
                Caută
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Drawer categorii (mobil) */}
      <div
        className={`scrim ${drawerOpen ? 'is-open' : ''}`}
        onClick={closeDrawer}
        aria-hidden={!drawerOpen}
      />
      <aside
        id="mobile-nav-drawer"
        className={`cats-drawer ${drawerOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Meniu categorii"
        aria-hidden={!drawerOpen}
      >
        <div className="cats-drawer-head">
          <h3>Meniu</h3>
          <button type="button" className="nav-icon-btn" onClick={closeDrawer} aria-label="Închide">
            <IconClose />
          </button>
        </div>
        <div className="cats-drawer-body">
          <Link to="/" onClick={closeDrawer}>
            <span className="cd-dot" />
            <span>Acasă</span>
          </Link>
          {NAV_LINKS.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeDrawer}>
              <span className="cd-dot" />
              <span>{item.label}</span>
            </Link>
          ))}
          <Link to="/recenzii" onClick={closeDrawer}>
            <span className="cd-dot" />
            <span>Recenzii</span>
          </Link>
        </div>
        <div className="cats-drawer-foot">
          Comenzi & personalizări pe WhatsApp:<br />
          <a href={`https://wa.me/${SITE.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
            {SITE.phoneDisplay}
          </a>
        </div>
      </aside>
    </>
  )
}
