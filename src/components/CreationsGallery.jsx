import React from 'react'
import Reveal from './Reveal.jsx'
import { SITE } from '../data/site.js'
import { IconInstagram } from './Icons.jsx'

/* Galerie de creații (exemplu de produse realizate la comandă).
   Se afișează atât pe pagina „Despre noi”, cât și pe categoria
   „Transformă-ți ideea în realitate”. Conține un buton CTA care
   trimite utilizatorul pe Instagram pentru a vedea mai multe produse. */

export const CREATIONS = [
  {
    file: 'cosulet.jpg',
    title: 'Coșuleț',
    caption: 'Coșuleț realizat la comandă — organizare cu stil.',
  },
  {
    file: 'de-depozitat.jpg',
    title: 'Cutie de depozitat',
    caption: 'Cutie textilă pentru depozitare, croită pe măsură.',
  },
  {
    file: 'joc-x-si-0.jpg',
    title: 'Joc X și 0',
    caption: 'Joc X și 0 din pânză — o creație pentru cei mici.',
  },
  {
    file: 'raft.jpg',
    title: 'Raft',
    caption: 'Raft de organizare handmade, personalizat.',
  },
]

export default function CreationsGallery({
  eyebrow = 'Creații din atelier',
  title = 'Câteva dintre creațiile noastre',
  intro = 'Mai jos câteva exemple de produse realizate la comandă — fiecare pleacă de la o idee și se materializează în atelier. Vrei să vezi mai multe? Ne găsești pe Instagram.',
  ctaLabel = 'Vezi mai multe creații pe Instagram',
}) {
  const ig = SITE.social.instagram

  return (
    <section className="section creations-section">
      <div className="container">
        <Reveal className="creations-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p className="creations-intro">{intro}</p>
        </Reveal>

        <div className="grid grid-4 creations-grid">
          {CREATIONS.map((c, i) => (
            <Reveal key={c.file} delay={i * 70}>
              <figure className="creation-card">
                <div className="creation-media">
                  <img
                    src={`${import.meta.env.BASE_URL}images/creations/${c.file}`}
                    alt={`${c.title} — creație SweetGavroche`}
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <h4>{c.title}</h4>
                  <p>{c.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {ig && (
          <Reveal className="creations-cta" delay={120}>
            <a
              href={ig}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg creations-cta-btn"
            >
              <IconInstagram /> {ctaLabel}
            </a>
            <p className="creations-cta-sub">
              Urmărește-ne pentru inspirație și produse noi în fiecare săptămână.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
