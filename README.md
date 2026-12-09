# SweetGavroche — magazinul-meu

Site template React + Vite pentru **SweetGavroche**, un brand de accesorii handmade
(rucsacuri, borsete personalizate și săculeți pentru grădiniță). Concept vizual:
**Modern Handmade Boutique**, mobile-first, responsive, cu paleta cromatică 60/30/10
(Warm Ivory · Sage Green · Terracotta) și tipografia Fraunces + Nunito Sans.

> Acesta este un **template**. Pozele reale ale produselor și ale atelierului se adaugă
> ulterior (vezi secțiunea „Adăugare poze" mai jos). Până atunci, locurile pozelor
> sunt afișate ca placeholder-uri stilizate, etichetate cu numele produsului.

---

## 1. Pornire rapidă

Necesită Node.js 18+ (recomandat 20+).

```bash
cd magazinul-meu
npm install        # instalează dependențele
npm run dev        # pornește serverul de dezvoltare (http://localhost:5173)
npm run build      # build de producție în dist/
npm run preview    # previzualizează build-ul de producție
```

> Comanda echivalentă cu `npm create vite@latest magazinul-meu -- --template react`
> a fost deja rulată pentru tine; structura proiectului este cea generată de Vite,
> extinsă cu React Router și componente proprii.

---

## 2. Structura site-ului (sitemap)

```
/                                     Acasă (landing: hero, categorii, bestselleruri, proces creativ, recenzii, CTA)
/categorii/rucsacuri                  Listă produse — Rucsacuri
/categorii/borsete                    Listă produse — Borsete personalizate
/categorii/saculeti                   Listă produse — Săculeți pentru grădiniță
/categorii/:cat/:produs               Pagina de produs (galerie 3 poze, info, CTA WhatsApp, produse asemănătoare)
                                      → 4 produse × 3 categorii = 12 pagini de produs
/despre-noi                           Despre atelier (cu loc pentru poza atelierului)
/recenzii                             Recenzii (carusel, sursă Facebook)
/cauta?q=...                          Căutare în catalog
/favorite                             Produse salvate (localStorage)
/cos                                  Coș → confirmare pe WhatsApp (fără plată online)
/contact                              Contact + formular rapid → WhatsApp
/comanda-personalizata                Formular comandă personalizată → WhatsApp

/legal/termeni-si-conditii            Termeni și condiții
/legal/confidentialitate              Politica de confidențialitate (GDPR)
/legal/cookies                        Politica de cookies
/legal/retur-si-transport             Retur & transport
/legal/anpc                           ANPC & soluționare reclamații (SALC)
```

Categorii de produse (definite în `src/data/catalog.js`):

| Slug         | Nume                        | Produse |
|--------------|-----------------------------|---------|
| rucsacuri    | Rucsacuri                   | 4       |
| borsete      | Borsete personalizate       | 4       |
| saculeti     | Săculeți pentru grădiniță   | 4       |

Fiecare produs are **3 fotografii** (galerie cu miniaturi pe pagina de produs).

---

## 3. Adăugare poze (înlocuire placeholder)

Pune fișierele JPG/PNG în `public/images/products/<categoria>/<produsul>/1.jpg`,
`2.jpg`, `3.jpg`. Componenta `ProductImage` încarcă automat poza reală dacă există;
altfel afișează un placeholder.

Exemplu pentru rucsacul „Floresta":

```
public/images/products/rucsacuri/rucsac-floresta/1.jpg   (vedere frontală)
public/images/products/rucsacuri/rucsac-floresta/2.jpg   (detaliu cusătură)
public/images/products/rucsacuri/rucsac-floresta/3.jpg   (purtat de model)
```

Lista completă a produselor și a slug-urilor este în `src/data/catalog.js`
(câmpurile `category` + `slug` + `photos[].file`).

Alte locuri pentru poze:

| Loc                                  | Conținut                          |
|--------------------------------------|-----------------------------------|
| `public/images/hero.jpg`             | Fotografia hero de pe pagina principală (înlocuiește placeholder-ul din Home.jsx) |
| `public/images/atelier.jpg`          | Poza atelierului pe pagina „Despre noi" |
| `public/favicon.svg`                 | Favicon (deja creat, poți înlocui) |

Pentru a folosi `hero.jpg` și `atelier.jpg` în loc de placeholder-uri, editează
`src/pages/Home.jsx` (secțiunea `.hero-media`) și `src/pages/About.jsx`
(secțiunea `.about-media`) și înlocuiește div-ul placeholder cu un `<img>`.

Recomandări fotografii (brief de brand): fotografii mari, care pun în valoare
produsul; pentru fiecare produs, o vedere de ansamblu, un detaliu de execuție
(cusătură, material) și o poză „in use" (purtat). Raport recomandat 4:5 pentru
pozele de produs.

---

## 4. Configurare brand, contact și date legale

Toate datele editabile sunt în **`src/data/site.js`**. Înlocuiește valorile
placeholder cu datele tale reale înainte de publicare:

```js
whatsappNumber: '40700000000',   // număr WhatsApp în format internațional, fără + și fără spații
email: 'contact@sweetgavroche.ro',
phoneDisplay: '+40 700 000 000',
city: 'București, România',
atelierAddress: '...',
social: { facebook: '...', instagram: '...' },

legal: {
  firmName: 'SC SWEETGAVROCHE SRL',
  cui: 'RO00000000',
  regCom: 'J40/0000/2025',
  legalAddress: '...',
  bankAccount: 'RO...',
  bankName: '...',
  capitalSocial: '200 RON',
  salcUrl: 'https://anpc.ro/...',
  anpcUrl: 'https://anpc.ro/',
}
```

> ⚠️ **Important (legal):** textele din `src/pages/Legal.jsx` sunt un șablon
> aliniat cu cerințele minimale pentru magazinele online din România (Legea
> 365/2002 — comerț electronic, GDPR / Reg. 679/2016, Legea 51/2003, OUG 21/1992,
> OUG 34/2014 — dreptul de denunț unilateral, OUG 38/2015 — SALC). Nu constituie
> consultanță juridică. Înainte de publicare, verifică-le cu un avocat și
> completează toate datele firmei în `src/data/site.js`.

---

## 5. Catalog de produse

Editează **`src/data/catalog.js`** pentru a modifica produsele, prețurile,
descrierile, materialele, dimensiunile, culorile și recenziile. Structura
fiecărui produs este documentată în capul fișierului.

Recenziile (în `REVIEWS`) sunt un șablon — înlocuiește-le cu recenzii reale
din Facebook/Google.

---

## 6. Fluxul de comandă (fără plată online)

Site-ul NU are modul de plată. Fluxul este:

1. Utilizatorul adaugă produse în coș (sau intră direct pe o pagină de produs).
2. Apasă **„Confirmă pe WhatsApp"** (pe pagina de produs) sau **„Confirmă pe WhatsApp"**
   din coș.
3. Se deschide WhatsApp cu un mesaj pre-completat (lista de produse, cantități,
   total estimat, sau detaliile produsului + întrebare de personalizare).
4. Atelierul confirmă pe WhatsApp disponibilitatea, prețul final, termenul de
   realizare și detaliile de livrare/plată.

Pentru produse personalizate, există o pagină dedicată `/comanda-personalizata`
cu un formular care generează mesajul WhatsApp.

Butonul flotant de WhatsApp (dreapta-jos) este prezent pe toate paginile.

---

## 7. Design & branding

- **Paletă 60/30/10** (definită în `src/styles/global.css`):
  - Warm Ivory `#F7F2EA` — 60% (fundal)
  - Sage Green `#A8B5A0` — 30% (secțiuni, carduri, footer)
  - Terracotta `#D9785B` — 10% (CTA, accente)
  - Dark Brown `#493A35` — text/titluri
- **Tipografie:** Fraunces (titluri) + Nunito Sans (text), încărcate din Google Fonts.
- **Mobile-first:** layout-uri cu `clamp()`, grid-uri care colapsează la 2 coloane pe telefon.
- **Navbar sticky** care se restrânge la iconițe pe telefon (logo = Acasă, apoi
  meniu categorii / căutare / favorite / coș). Categoriile se deschid într-un
  drawer lateral (icon-only pe telefon).
- **Animații discrete:** fade-in la scroll (IntersectionObserver), hover zoom pe
  imaginile de produs, hover pe butoane (Terracotta mai închis). Respectă
  `prefers-reduced-motion`.
- **Accesibilitate:** skip-link, aria-label-uri, focus vizibil, contrast OK.

---

## 8. Structura fișierelor

```
magazinul-meu/
├─ index.html
├─ package.json
├─ vite.config.js
├─ public/
│  ├─ favicon.svg
│  └─ images/products/...   (aici pui pozele reale)
└─ src/
   ├─ main.jsx              (entry + router)
   ├─ App.jsx               (rute + layout)
   ├─ data/
   │  ├─ catalog.js         (categorii + produse + recenzii)
   │  ├─ site.js            (brand, contact, legal, helper WhatsApp)
   │  └─ store.jsx          (context favorite + coș, localStorage)
   ├─ components/
   │  ├─ Navbar.jsx         (sticky, mobile icon-only, drawer categorii)
   │  ├─ Footer.jsx         (linkuri magazin + legal + date firmă + ANPC/SALC)
   │  ├─ Carousel.jsx       (carusel generic, autoplay, respects reduced-motion)
   │  ├─ ProductCard.jsx
   │  ├─ ProductImage.jsx   (încarcă poza reală sau placeholder)
   │  ├─ Reveal.jsx         (fade-in la scroll)
   │  ├─ Stars.jsx
   │  └─ Icons.jsx          (set de pictograme SVG inline)
   ├─ pages/
   │  ├─ Home.jsx
   │  ├─ Category.jsx
   │  ├─ Product.jsx
   │  ├─ About.jsx
   │  ├─ Reviews.jsx
   │  ├─ Search.jsx
   │  ├─ Favorites.jsx
   │  ├─ Cart.jsx           (confirmare → WhatsApp)
   │  ├─ Contact.jsx
   │  ├─ CustomOrder.jsx    (formular personalizare → WhatsApp)
   │  ├─ Legal.jsx          (Termeni, GDPR, Cookies, Retur, ANPC)
   │  └─ Empty.jsx
   └─ styles/
      ├─ global.css         (paletă, tipografie, layout, utility)
      └─ components.css     (navbar, footer, carduri, galerie, legal, etc.)
```

---

## 9. Publicare (deploy)

Build-ul de producție (`npm run build`) generează un site static în `dist/`.
Poate fi găzduit pe orice hosting static: Netlify, Vercel, Cloudflare Pages,
GitHub Pages, sau un simplu server nginx.

Pentru rutare client-side (React Router) pe hosting static, configurează
redirecționarea tuturor rutelor către `index.html` (ex.: pe Netlify un fișier
`public/_redirects` cu `/*  /index.html  200`; pe Vercel `rewrites` în
`vercel.json`).

---

## 10. Lucruri de finalizat înainte de publicare

- [ ] Pune pozele reale în `public/images/products/...` (3 poze per produs).
- [ ] Pune poza hero (`public/images/hero.jpg`) și poza atelierului
      (`public/images/atelier.jpg`) și conectează-le în `Home.jsx` / `About.jsx`.
- [ ] Completează datele firmei în `src/data/site.js` (CUI, reg. com., IBAN,
      adresă, telefon WhatsApp, email, social).
- [ ] Verifică/recenzează textele legale din `src/pages/Legal.jsx` cu un avocat.
- [ ] Înlocuiește recenziile din `src/data/catalog.js` cu recenzii reale.
- [ ] Verifică prețurile, materialele și dimensiunile în `src/data/catalog.js`.
- [ ] Configurează redirecționarea rutelor pentru hosting-ul ales (vezi secțiunea 9).

---

*SweetGavroche — Creativitate cusută în fiecare detaliu.*
