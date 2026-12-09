import React from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS } from '../data/catalog.js'
import { useStore } from '../data/store.jsx'
import { IconArrow, IconHeart } from '../components/Icons.jsx'
import Empty from './Empty.jsx'

export default function Favorites() {
  const { favorites } = useStore()
  const items = PRODUCTS.filter((p) => favorites.includes(p.id))

  return (
    <section className="section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Acasă</Link>
          <span className="sep">/</span>
          <span>Favorite</span>
        </nav>

        <div className="page-head" style={{ paddingBlock: 0, marginBottom: 'var(--sp-5)', textAlign: 'center' }}>
          <div style={{ fontSize: '2.2rem', color: 'var(--terracotta)', marginBottom: 'var(--sp-2)' }}>
            <IconHeart />
          </div>
          <h1 style={{ marginBottom: 'var(--sp-2)' }}>Produsele tale favorite</h1>
          {items.length > 0 && (
            <p style={{ margin: '0 auto', textAlign: 'center', maxWidth: '520px' }}>
              {items.length === 1
                ? 'Ai 1 produs salvat la favorite.'
                : `Ai ${items.length} produse salvate la favorite.`}
            </p>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-4">
            {items.map((p, i) => (
              <Reveal key={p.id} delay={i * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Empty
            title="Nu ai produse favorite încă"
            text="Răsfoiește catalogul și apasă pe inimioara din colțul fiecărui produs pentru a-l salva aici."
            icon="♡"
            cta={{ label: 'Explorează produsele', to: '/categorii/rucsacuri' }}
          />
        )}
      </div>
    </section>
  )
}
