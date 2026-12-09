import React, { useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { StoreProvider } from './data/store.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import { IconWhatsapp } from './components/Icons.jsx'
import { whatsappLink, SITE } from './data/site.js'
import PromoBanner from './components/PromoBanner.jsx'

import Home from './pages/Home.jsx'
import Collection from './pages/Collection.jsx'
import Subcategory from './pages/Subcategory.jsx'
import Category from './pages/Category.jsx'
import Product from './pages/Product.jsx'
import About from './pages/About.jsx'
import Reviews from './pages/Reviews.jsx'
import Search from './pages/Search.jsx'
import Favorites from './pages/Favorites.jsx'
import Cart from './pages/Cart.jsx'
import Contact from './pages/Contact.jsx'
import CustomOrder from './pages/CustomOrder.jsx'
import { Terms, Privacy, Cookies, Shipping, Anpc } from './pages/Legal.jsx'
import Empty from './pages/Empty.jsx'

/* Scroll la top la schimbarea paginii */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

/* Hero/floating WhatsApp — vizibil pe toate paginile */
function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Scrie-ne pe WhatsApp"
      title="Scrie-ne pe WhatsApp"
    >
      <IconWhatsapp />
    </a>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <ScrollToTop />
      <a href="#main" className="skip-link">Sari la conținut</a>
      <PromoBanner />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/colectii/:collection" element={<Collection />} />
          <Route path="/colectii/:collection/:subcategory" element={<Subcategory />} />
          <Route path="/categorii/:category" element={<Category />} />
          <Route path="/categorii/:category/:product" element={<Product />} />
          <Route path="/despre-noi" element={<About />} />
          <Route path="/recenzii" element={<Reviews />} />
          <Route path="/cauta" element={<Search />} />
          <Route path="/favorite" element={<Favorites />} />
          <Route path="/cos" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/comanda-personalizata" element={<CustomOrder />} />

          {/* Legale */}
          <Route path="/legal/termeni-si-conditii" element={<Terms />} />
          <Route path="/legal/confidentialitate" element={<Privacy />} />
          <Route path="/legal/cookies" element={<Cookies />} />
          <Route path="/legal/retur-si-transport" element={<Shipping />} />
          <Route path="/legal/anpc" element={<Anpc />} />

          {/* 404 */}
          <Route
            path="*"
            element={
              <Empty
                title="Pagina nu a fost găsită"
                text="Linkul pe care ai accesat nu există. Revenim la început?"
                icon="?"
                cta={{ label: 'Înapoi la acasă', to: '/' }}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </StoreProvider>
  )
}
