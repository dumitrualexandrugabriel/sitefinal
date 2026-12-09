import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { searchProducts, CATEGORIES } from '../data/catalog.js'
import { IconSearch, IconArrow } from '../components/Icons.jsx'
import Empty from './Empty.jsx'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const [input, setInput] = useState(q)

  const results = q ? searchProducts(q) : []

  const submit = (e) => {
    e.preventDefault()
    setParams(input.trim() ? { q: input.trim() } : {})
  }

  return (
    <section className="section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Acasă</Link>
          <span className="sep">/</span>
          <span>Căutare</span>
        </nav>

        <form className="search-bar" onSubmit={submit} role="search" style={{ marginBottom: 'var(--sp-5)' }}>
          <IconSearch style={{ alignSelf: 'center', marginLeft: '0.6rem', color: 'var(--brown-muted)' }} />
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Caută rucsac, borsetă, săculeț…"
            aria-label="Termen de căutare"
            autoFocus
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem' }}>Caută</button>
        </form>

        {q && (
          <p style={{ marginBottom: 'var(--sp-5)', color: 'var(--brown-soft)' }}>
            {results.length > 0
              ? `${results.length} rezultate pentru „${q}”`
              : `Nu am găsit rezultate pentru „${q}”.`}
          </p>
        )}

        {results.length > 0 ? (
          <div className="grid grid-4">
            {results.map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        ) : q ? (
          <Empty
            title="Niciun rezultat"
            text="Încearcă un alt termen sau explorează categoriile de mai jos."
            icon="🔍"
          />
        ) : (
          <div className="center-text" style={{ marginTop: 'var(--sp-5)' }}>
            <p style={{ color: 'var(--brown-soft)', marginBottom: 'var(--sp-4)' }}>
              Sau explorează direct categoriile:
            </p>
            <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}>
              {CATEGORIES.map((c) => (
                <Link key={c.slug} to={`/categorii/${c.slug}`} className="btn btn-ghost">
                  {c.name} <IconArrow />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
