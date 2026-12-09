import React from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ProductImage from '../components/ProductImage.jsx'
import Empty from './Empty.jsx'
import {
  getCollection,
  getSubcategoryCover,
} from '../data/catalog.js'
import { IconArrow } from '../components/Icons.jsx'

/* Pagină de colecție: Pentru copii / Pentru adulți.
   Afișează MAI ÎNTÂI cardurile-poza ale subcategoriilor.
   La click pe un card se deschide lista de produse din acea
   subcategorie (/colectii/:collection/:subcategory). */
export default function Collection() {
  const { collection } = useParams()
  const col = getCollection(collection)

  if (!col) {
    return (
      <Empty
        title="Colecție inexistentă"
        text="Colecția pe care o cauți nu există."
        cta={{ label: 'Înapoi la acasă', to: '/' }}
      />
    )
  }

  return (
    <>
      <section className="page-head section-green-soft">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Acasă</Link>
            <span className="sep">/</span>
            <span>{col.name}</span>
          </nav>
          <h1>{col.name}</h1>
          <p>{col.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Selector subcategorii — carduri-poza */}
          <Reveal className="coll-subcats-head">
            <h2>Alege o categorie</h2>
            <span className="coll-sub-tag">
              {col.subcategories.length}{' '}
              {col.subcategories.length === 1 ? 'categorie' : 'categorii'} în {col.name.toLowerCase()}
            </span>
          </Reveal>

          <div className="grid grid-3 subcat-grid">
            {col.subcategories.map((sub, i) => {
              const cover = getSubcategoryCover(col.slug, sub.slug)
              return (
                <Reveal key={sub.slug} delay={i * 80}>
                  <Link
                    to={`/colectii/${col.slug}/${sub.slug}`}
                    className="subcat-card"
                  >
                    <div className="subcat-media">
                      {cover ? (
                        <ProductImage
                          category={cover.category}
                          product={cover.product}
                          file={cover.file}
                          alt={cover.alt}
                          ratio="4 / 5"
                          rounded={false}
                        />
                      ) : (
                        <div className="placeholder-img" style={{ aspectRatio: '4 / 5' }}>
                          <span className="ph-label">{sub.name}</span>
                        </div>
                      )}
                    </div>
                    <div className="subcat-body">
                      <h3>{sub.name}</h3>
                      <span className="subcat-tagline">{sub.tagline}</span>
                      <span className="subcat-cta">
                        Vezi produsele <IconArrow style={{ fontSize: '0.85em' }} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>

          {/* CTA final */}
          <div className="cta-band" style={{ marginTop: 'var(--sp-6)' }}>
            <h2>Vrei o variantă personalizată?</h2>
            <p>Discutăm pe WhatsApp despre material, dimensiuni și culori.</p>
            <Link to="/categorii/comenzi-speciale" className="btn btn-primary">
              Vezi ideile de comenzi speciale <IconArrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
