import React from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ProductCard from '../components/ProductCard.jsx'
import CreationsGallery from '../components/CreationsGallery.jsx'
import { CATEGORIES, getCategory, getProductsByCategory } from '../data/catalog.js'
import { SITE, whatsappLink } from '../data/site.js'
import { IconWhatsapp, IconArrow, IconSparkle } from '../components/Icons.jsx'
import Empty from './Empty.jsx'

export default function Category() {
  const { category } = useParams()
  const cat = getCategory(category)

  if (!cat) {
    return (
      <Empty
        title="Categorie inexistentă"
        text="Categoria pe care o cauți nu există."
        cta={{ label: 'Vezi toate categoriile', to: '/' }}
      />
    )
  }

  const products = getProductsByCategory(cat.slug)

  return (
    <>
      <section className="page-head section-green-soft">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Acasă</Link>
            <span className="sep">/</span>
            <span>{cat.name}</span>
          </nav>
          <h1>{cat.name}</h1>
          <p>{cat.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Switcher categorii — fără iconițe */}
          <div className="cat-switch" aria-label="Alte categorii">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to={`/categorii/${c.slug}`}
                className={[
                  c.slug === cat.slug ? 'is-active' : '',
                  c.isIdea ? 'is-idea' : '',
                ].join(' ').trim()}
              >
                {c.name}
              </Link>
            ))}
          </div>

          {cat.isIdea ? (
            /* Comenzi speciale: doar concept, fără produse pe stoc.
               Banner mare „Ai o idee? O transformăm în realitate” + CTA WhatsApp. */
            <Reveal>
              <div className="special-order-hero">
                <div className="soh-icon" aria-hidden="true">
                  <IconSparkle />
                </div>
                <h2>Ai o idee? Noi o putem transforma în realitate.</h2>
                <p>
                  De la jucării de pluș și animăluțe cusute, la borsete, ghiozdane, tote bag-uri,
                  seturi coordonate mamă &amp; copil, săculeți cu nume brodat, genți de voiaj sau
                  organizatoare — orice piesă textile handmade pe care o ai în minte, o discutăm
                  împreună. Alegem materialul, culoarea, dimensiunile și detaliile, iar apoi o croim
                  și o cusut manual în atelier.
                </p>
                <p>
                  Produsele de aici nu sunt pe stoc — sunt porniri. Îți place o idee sau ai altceva
                  în minte? Scrie-ne pe WhatsApp și o facem împreună.
                </p>

                <div className="soh-ideas">
                  <span className="soh-chip">Jucării de pluș</span>
                  <span className="soh-chip">Animăluțe cusute</span>
                  <span className="soh-chip">Borsete &amp; genți</span>
                  <span className="soh-chip">Ghiozdane &amp; rucsacuri</span>
                  <span className="soh-chip">Tote bag-uri</span>
                  <span className="soh-chip">Seturi mamă &amp; copil</span>
                  <span className="soh-chip">Săculeți cu nume</span>
                  <span className="soh-chip">Genți de voiaj</span>
                  <span className="soh-chip">Organizatoare</span>
                  <span className="soh-chip">Și alte idei textile…</span>
                </div>

                <a
                  href={whatsappLink(`Salut! Aș vrea să discut o idee de produs personalizat de la ${SITE.brand}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  <IconWhatsapp /> Transformă ideea mea în realitate
                </a>
              </div>
            </Reveal>
          ) : (
            <>
              <div className="grid grid-4">
                {products.map((p, i) => (
                  <Reveal key={p.id} delay={i * 60}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>

              <div className="cta-band">
                <h2>Vrei o variantă personalizată?</h2>
                <p>Discutăm pe WhatsApp despre material, dimensiuni și culori.</p>
                <a
                  href={whatsappLink(`Salut! Aș vrea să comand un produs personalizat din categoria ${cat.name} de la ${SITE.brand}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <IconWhatsapp /> Solicită personalizare
                </a>
              </div>
            </>
          )}
        </div>
      </section>

      {cat.isIdea && (
        <CreationsGallery
          eyebrow="Creații din atelier"
          title="Câteva dintre creațiile noastre"
          intro="Mai jos câteva exemple de produse realizate la comandă — coșulețe, rafturi, jocuri și organizatoare. Fiecare a plecat de la o idee a clienților noștri. Vrei să vezi mai multe? Ne găsești pe Instagram."
          ctaLabel="Vezi mai multe idei de inspirație pe Instagram"
        />
      )}
    </>
  )
}
