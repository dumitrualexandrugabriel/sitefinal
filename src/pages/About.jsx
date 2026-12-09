import React from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import CreationsGallery from '../components/CreationsGallery.jsx'
import { SITE, whatsappLink } from '../data/site.js'
import { IconWhatsapp, IconArrow, IconNeedle, IconScissors, IconSparkle } from '../components/Icons.jsx'

export default function About() {
  return (
    <>
      <section className="page-head section-ivory-deep">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Acasă</Link>
            <span className="sep">/</span>
            <span>Despre noi</span>
          </nav>
          <p className="eyebrow">Atelierul SweetGavroche</p>
          <h1>Croitorie creativă, cusută manual în {SITE.city.split(',')[0]}</h1>
          <p>
            {SITE.brand} este un mic atelier de accesorii handmade, în care fiecare piesă — rucsac, borsetă sau
            săculeț pentru grădiniță — este croită și cusută manual. Lucrăm cu materiale textile naturale, pentru
            adulți și copii, și acceptăm comenzi personalizate.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            {/* POZA ATELIERULUI — înlocuiește placeholder-ul cu poza ta în public/images/atelier.jpg */}
            <Reveal className="about-media">
              <img
                src={`${import.meta.env.BASE_URL}images/atelier.jpg`}
                alt="Atelierul SweetGavroche"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: 'inherit',
                  display: 'block',
                }}
              />
            </Reveal>

            <Reveal delay={120}>
              <p className="eyebrow">Povestea noastră</p>
              <h2>Din pasiune pentru material și cusătură</h2>
              <p>
                Am început {SITE.brand} din dorința de a face accesorii care să reziste și să spună o poveste.
                Într-o lume a producției în masă, alegem să lucrăm încet: alegem materialele manual, croim fiecare
                piesă și cusut la mașină detaliile care fac diferența. Fiecare rucsac, borsetă sau săculeț pleacă
                din atelier verificat, finisat și gata să fie purtat.
              </p>
              <p>
                Lucrăm atât pentru adulți — genți și borsete cu linii moderne — cât și pentru cei mici, cu săculeți
                și rucsacuri vesele pentru grădiniță. Pentru noi, handmade nu înseamnă doar „făcut de mână”,
                ci o atenție la fiecare detaliu, de la tipar până la ultima cusătură.
              </p>

              <div className="value-list">
                <div className="value-item">
                  <div className="vi-icon"><IconSparkle /></div>
                  <div>
                    <h4>Materiale selectate</h4>
                    <p>Pânză cerată, bumbac și piele ecologică, alese pentru rezistență și aspect.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="vi-icon"><IconScissors /></div>
                  <div>
                    <h4>Croit manual</h4>
                    <p>Fiecare piesă este tăiată individual, pe tipare proprii, fără șabloane industriale.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="vi-icon"><IconNeedle /></div>
                  <div>
                    <h4>Personalizare reală</h4>
                    <p>Broderii, culori și detalii alese de tine — discutate pe WhatsApp înainte de realizare.</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 'var(--sp-5)' }}>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <IconWhatsapp /> Vorbește cu atelierul
                </a>
                <Link to="/categorii/rucsacuri" className="btn btn-ghost" style={{ marginLeft: '0.6rem' }}>
                  Vezi produsele <IconArrow />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CreationsGallery
        eyebrow="Creații din atelier"
        title="Câteva dintre creațiile noastre"
        intro="Fiecare comandă e o poveste în sine. Mai jos câteva exemple de produse realizate la comandă — coșulețe, rafturi, jocuri și organizatoare. Vrei să vezi mai multe? Ne găsești pe Instagram."
        ctaLabel="Vezi mai multe creații pe Instagram"
      />
    </>
  )
}
