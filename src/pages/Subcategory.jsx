import React from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Empty from './Empty.jsx'
import {
  getCollection,
  getSubcategory,
  getProductsByCollection,
  getSubcategoryCover,
} from '../data/catalog.js'
import { SITE, whatsappLink } from '../data/site.js'
import { IconWhatsapp, IconArrow } from '../components/Icons.jsx'
import ProductImage from '../components/ProductImage.jsx'

/* Pagina de subcategorie: afișează produsele dintr-o
   (colecție, subcategorie). Sus există un rând de carduri
   pentru celelalte subcategorii din aceeași colecție, ca să
   poți sări ușor între ele. */
export default function Subcategory() {
  const { collection, subcategory } = useParams()
  const col = getCollection(collection)
  const sub = getSubcategory(collection, subcategory)

  if (!col || !sub) {
    return (
      <Empty
        title="Categorie inexistentă"
        text="Categoria pe care o cauți nu există în această colecție."
        cta={{ label: 'Înapoi la colecții', to: '/' }}
      />
    )
  }

  const products = getProductsByCollection(col.slug, sub.slug)

  return (
    <>
      <section className="page-head section-green-soft">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Acasă</Link>
            <span className="sep">/</span>
            <Link to={`/colectii/${col.slug}`}>{col.name}</Link>
            <span className="sep">/</span>
            <span>{sub.name}</span>
          </nav>
          <h1>{sub.name}</h1>
          <p>{sub.tagline}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Rând carduri subcategorii — pentru navigare între ele */}
          <div className="subcat-switch" aria-label="Alte categorii din colecție">
            {col.subcategories.map((s) => {
              const cover = getSubcategoryCover(col.slug, s.slug)
              const active = s.slug === sub.slug
              return (
                <Link
                  key={s.slug}
                  to={`/colectii/${col.slug}/${s.slug}`}
                  className={`subcat-switch-card ${active ? 'is-active' : ''}`}
                >
                  <span className="subcat-switch-media">
                    {cover && (
                      <ProductImage
                        category={cover.category}
                        product={cover.product}
                        file={cover.file}
                        alt={cover.alt}
                        ratio="1 / 1"
                        rounded={false}
                      />
                    )}
                  </span>
                  <span className="subcat-switch-name">{s.name}</span>
                </Link>
              )
            })}
          </div>

          {/* Produsele subcategoriei selectate */}
          {products.length > 0 ? (
            <div className="grid grid-4">
              {products.map((p, i) => (
                <Reveal key={p.id} delay={i * 60}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="coll-sub-empty">
              <p>
                Lucrăm la această categorie. Între timp, putem realiza o piesă{' '}
                <strong>{sub.name.toLowerCase()}</strong> exact cum îți dorești —
                la comandă.
              </p>
              <Link to="/categorii/comenzi-speciale" className="btn btn-ghost">
                Vino cu ideea <IconArrow style={{ fontSize: '0.85em' }} />
              </Link>
            </div>
          )}

          {/* CTA final */}
          <div className="cta-band" style={{ marginTop: 'var(--sp-6)' }}>
            <h2>Vrei o variantă personalizată?</h2>
            <p>
              Discutăm pe WhatsApp despre material, dimensiuni și culori pentru{' '}
              {sub.name.toLowerCase()}.
            </p>
            <a
              href={whatsappLink(
                `Salut! Aș vrea să comand un produs personalizat din categoria ${sub.name} (${col.name}) de la ${SITE.brand}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <IconWhatsapp /> Solicită personalizare
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
