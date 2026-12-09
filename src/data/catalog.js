/* ============================================================
   SweetGavroche — Catalog de produse (v6)
   Produse reconstruite pe baza fotografiilor reale ale atelierului.
   Structură pe două niveluri:
   • COLECȚII (nivel 1, în navbar): Pentru copii, Pentru adulți,
     Comenzi speciale.
   • SUBCATEGORII (nivel 2): pagina de colecție afișează mai întâi
     cardurile-poza ale subcategoriilor; la selectare se deschide
     lista de produse din acea subcategorie.
   Fiecare subcategorie are maximum 3 produse.
   ============================================================ */

/* ---------- Navigație principală (navbar + drawer) ---------- */
export const NAV_LINKS = [
  { to: '/colectii/pentru-copii', label: 'Pentru copii' },
  { to: '/colectii/pentru-adulti', label: 'Pentru adulți' },
  { to: '/categorii/comenzi-speciale', label: 'Transformă-ți ideea în realitate' },
  { to: '/despre-noi', label: 'Despre noi' },
  { to: '/contact', label: 'Contact' },
]

/* ---------- Subcategorii (listă plată, folosită de helperi) ---------- */
export const CATEGORIES = [
  {
    slug: 'saculeti',
    name: 'Săculeți pentru grădiniță',
    tagline: 'Cu aplică animal, pentru schimburi și gustări.',
    description:
      'Săculeți șnur din bumbac pentru cei mici — cu aplică animal cusută manual (pisicuță, bufniță, gărgăriță). Lavabili, rezistenți, perfect pentru grădiniță.',
    icon: 'pouch',
  },
  {
    slug: 'rucsacuri',
    name: 'Rucsacuri & ghiozdane',
    tagline: 'Pentru grădiniță, școală și oraș.',
    description:
      'Rucsacuri și ghiozdane handmade din bumbac și plus, cu aplică și broderie — ușoare, căptușite, cu bretele reglabile. Modele pentru cei mici și variante casual pentru adulți.',
    icon: 'backpack',
  },
  {
    slug: 'borsete',
    name: 'Borsete',
    tagline: 'Borsete-banană crossbody, de zi.',
    description:
      'Borsete-banană (belt bag) din bumbac, cu curea reglabilă și fermoar. Compacte, colorate, perfecte pentru telefon, chei și carduri. Pe curea sau crossbody.',
    icon: 'purse',
  },
  {
    slug: 'tote-bag-uri',
    name: 'Tote bag-uri',
    tagline: 'Din pânză, cu broderie și imprimeu.',
    description:
      'Tote bag-uri din pânză naturală, cu broderie manuală (păsări, flori, copac) sau imprimeu ilustrat. Pentru shopping, plimbări și pungi reutilizabile elegante.',
    icon: 'tote',
  },
  {
    slug: 'comenzi-speciale',
    name: 'Transformă-ți ideea în realitate',
    tagline: 'Ai o idee? O facem împreună.',
    description:
      'Aici adunăm câteva dintre creațiile realizate la comandă — coșulețe, rafturi, jocuri și organizatoare. Îți place una? Sau ai altceva în minte? Scrie-ne pe WhatsApp și discutăm material, dimensiuni și detaliile care contează pentru tine.',
    icon: 'idea',
    isIdea: true,
  },
]

/* ---------- Colecții (paginile principale de navigare) ---------- */
export const COLLECTIONS = [
  {
    slug: 'pentru-copii',
    name: 'Pentru copii',
    tagline: 'Accesorii rezistente și drăguțe pentru cei mici.',
    description:
      'Săculeți pentru grădiniță cu aplică animal, rucsacuri și ghiozdane handmade pentru cei mici — bumbac și plus, cusute manual, cu broderii vesele și bretele căptușite.',
    subcategories: [
      { slug: 'saculeti', name: 'Săculeți pentru grădiniță', tagline: 'Cu pisicuță, bufniță, gărgăriță, ursuleț, dinozaur, rațușcă și șoricel.' },
      { slug: 'rucsacuri', name: 'Rucsacuri & ghiozdane', tagline: 'Cu fluturi, ursuleț, pisicuță și ghiozdanul Explorator.' },
    ],
  },
  {
    slug: 'pentru-adulti',
    name: 'Pentru adulți',
    tagline: 'Borsete și tote bag-uri pentru fiecare zi.',
    description:
      'Borsete-banană crossbody și tote bag-uri handmade din bumbac și pânză naturală — colorate, practice, personalizabile după preferințele tale.',
    subcategories: [
      { slug: 'borsete', name: 'Borsete', tagline: 'Borsete-banană: mentă, muștar, tropical.' },
      { slug: 'tote-bag-uri', name: 'Tote bag-uri', tagline: 'Turquoise, copac și imprimeu.' },
    ],
  },
]

export const PRODUCTS = [
  /* ============ PENTRU COPII — SĂCULEȚI ============ */
  {
    id: 's-01',
    slug: 'saculet-pisicuta',
    name: 'Săculeț Pisicuță',
    category: 'saculeti',
    price: 55,
    short: 'Săculeț șnur galben, cu aplică pisicuță cusută manual.',
    description:
      'Săculețul Pisicuță e preferatul celor mici pentru grădiniță. Bumbac galben rezistent, aplică pisicuță cusută manual (urechi contrastante, bot alb), șnur cu ciucuri pentru închidere și purtare pe umăr, buzunar față pentru mărunțiș. Perfect pentru schimburi, gustări sau jucării.',
    materials: 'Bumbac 100%, șnur bumbac, aplică cusută manual',
    dimensions: '32 × 28 cm · șnur 80 cm',
    colors: ['Galben', 'Galben cu bot alb'],
    photos: [
      { label: 'Săculeț Pisicuță — vedere frontală', file: '1.jpg' },
    ],
    customizable: true,
    tags: ['bestseller', 'copii'],
  },
  {
    id: 's-02',
    slug: 'saculet-bufnita',
    name: 'Săculeț Bufniță',
    category: 'saculeti',
    price: 58,
    short: 'Săculeț șnur cu bufniță: vichy negru-alb și panou floral.',
    description:
      'Săculețul Bufniță combină vichy negru-alb (corpul) cu un panou floral albastru cu puncte albe (aripi). Bufnița are cioc galben și tălpici roșii, totul cusut manual pe bumbac natural. Șnur pentru închidere și purtare. Un companion de grădiniță simpatic și expresiv.',
    materials: 'Bumbac 100%, vichy, panou floral, aplică cusută',
    dimensions: '32 × 28 cm · șnur 80 cm',
    colors: ['Vichy negru-alb cu floral albastru'],
    photos: [
      { label: 'Săculeț Bufniță — vedere frontală', file: '1.jpg' },
      { label: 'Săculeț Bufniță — detaliu aplică', file: '2.jpg' },
    ],
    customizable: true,
    tags: ['copii', 'nou'],
  },
  {
    id: 's-03',
    slug: 'saculet-gargarita',
    name: 'Săculeț Gărgăriță',
    category: 'saculeti',
    price: 55,
    short: 'Săculeț șnur galben cu buline, aplică gărgăriță pe lalea.',
    description:
      'Săculețul Gărgăriță are bumbac galben cu buline albe și o aplică veselă: gărgărița roșie cu puncte negre pe o lalea portocalie. Șnur cu franjuri pentru închidere și purtare. Potrivit pentru grădiniță, plimbări sau organizarea jucăriilor mici.',
    materials: 'Bumbac 100% imprimeu buline, aplică cusută',
    dimensions: '32 × 28 cm · șnur 80 cm',
    colors: ['Galben cu buline', 'Gărgăriță roșie', 'Gărgăriță portocalie'],
    photos: [
      { label: 'Săculeț Gărgăriță — vedere frontală', file: '1.jpg' },
    ],
    customizable: true,
    tags: ['copii'],
  },
  {
    id: 's-04',
    slug: 'saculet-ursulet',
    name: 'Săculeț Ursuleț',
    category: 'saculeti',
    price: 55,
    short: 'Săculeț șnur cu aplică ursuleț — companion blând pentru grădiniță.',
    description:
      'Săculețul Ursuleț are un ursuleț vesel cusut manual pe bumbac natural — cu bot, urechi și lăbuțe contrastante. Șnur cu ciucuri pentru închidere și purtare pe umăr, buzunar față pentru mărunțiș. Perfect pentru schimburi, gustări sau jucării mici.',
    materials: 'Bumbac 100%, șnur bumbac, aplică cusută manual',
    dimensions: '32 × 28 cm · șnur 80 cm',
    colors: ['Natural cu ursuleț'],
    photos: [
      { label: 'Săculeț Ursuleț — vedere frontală', file: '1.jpg' },
    ],
    customizable: true,
    tags: ['copii', 'nou'],
  },
  {
    id: 's-05',
    slug: 'saculet-dinozaur',
    name: 'Săculeț Dinozaur',
    category: 'saculeti',
    price: 55,
    short: 'Săculeț șnur cu aplică dinozaur — pentru micii exploratori.',
    description:
      'Săculețul Dinozaur îi bucură pe cei pasionați de reptilele preistorice. Aplică dinozaur cusută manual pe bumbac natural, șnur cu ciucuri pentru închidere și purtare. Potrivit pentru grădiniță, plimbări sau organizarea jucăriilor mici.',
    materials: 'Bumbac 100%, șnur bumbac, aplică cusută manual',
    dimensions: '32 × 28 cm · șnur 80 cm',
    colors: ['Natural cu dinozaur'],
    photos: [
      { label: 'Săculeț Dinozaur — vedere frontală', file: '1.jpg' },
    ],
    customizable: true,
    tags: ['copii', 'nou'],
  },
  {
    id: 's-06',
    slug: 'saculet-ratusca',
    name: 'Săculeț Rațușcă',
    category: 'saculeti',
    price: 55,
    short: 'Săculeț șnur cu aplică rațușcă — veselie pentru grădiniță.',
    description:
      'Săculețul Rațușcă are o aplică drăguță cu rață cusută manual pe bumbac natural — cioc portocaliu și detalii contrastante. Șnur cu ciucuri pentru închidere și purtare pe umăr. Potrivit pentru schimburi, gustări sau jucării.',
    materials: 'Bumbac 100%, șnur bumbac, aplică cusută manual',
    dimensions: '32 × 28 cm · șnur 80 cm',
    colors: ['Natural cu rațușcă'],
    photos: [
      { label: 'Săculeț Rațușcă — vedere frontală', file: '1.jpg' },
    ],
    customizable: true,
    tags: ['copii', 'nou'],
  },
  {
    id: 's-07',
    slug: 'saculet-soricel',
    name: 'Săculeț Șoricel',
    category: 'saculeti',
    price: 55,
    short: 'Săculeț șnur cu aplică șoricel — mic, drăguț și îndrăgit.',
    description:
      'Săculețul Șoricel are o aplică cusută manual cu un șoricel simpatic pe bumbac natural — urechi rotunde și codiță detaliată. Șnur cu ciucuri pentru închidere și purtare, buzunar față pentru mărunțiș.',
    materials: 'Bumbac 100%, șnur bumbac, aplică cusută manual',
    dimensions: '32 × 28 cm · șnur 80 cm',
    colors: ['Natural cu șoricel'],
    photos: [
      { label: 'Săculeț Șoricel — vedere frontală', file: '1.jpg' },
    ],
    customizable: true,
    tags: ['copii', 'nou'],
  },

  /* ============ PENTRU COPII — RUCSACURI ============ */
  {
    id: 'rc-01',
    slug: 'rucsac-fluturi-crem',
    name: 'Rucsac Fluturi',
    category: 'rucsacuri',
    price: 145,
    short: 'Rucsac crem din bumbac, cu fluturi brodați multicolori.',
    description:
      'Rucsacul Fluturi e vesel și încăpător — bumbac canvas crem cu fluturi brodați în roz, turcoaz și mov pe față și buzunarul frontal. Fermoar rezistent, buzunar frontal, bretele late căptușite reglabile și mâner superior. Potrivit pentru grădiniță și primii ani de școală.',
    materials: 'Bumbac canvas, căptușeală, fermoar, broderie',
    dimensions: '30 × 26 × 10 cm · 3–7 ani',
    colors: ['Crem cu fluturi multicolori'],
    photos: [
      { label: 'Rucsac Fluturi — vedere frontală', file: '1.jpg' },
      { label: 'Rucsac Fluturi — deschis, buzunar frontal', file: '2.jpg' },
      { label: 'Rucsac Fluturi — detaliu broderie fluturi', file: '3.jpg' },
      { label: 'Rucsac Fluturi — vedere din spate, bretele', file: '4.jpg' },
      { label: 'Rucsac Fluturi — purtat', file: '5.jpg' },
    ],
    customizable: true,
    tags: ['bestseller', 'copii'],
  },
  {
    id: 'rc-02',
    slug: 'rucsac-ursulet-albastru',
    name: 'Rucsac Ursuleț',
    category: 'rucsacuri',
    price: 165,
    short: 'Rucsac din plus albastru, cu aplică urs cu inimă roșie.',
    description:
      'Rucsacul Ursuleț e moale și drăguț — plus albastru cu aplică urs bej care ține o inimă roșie, mâini dungate și față detaliată. Bretela late albastre reglabile, fermoar, buzunar și căptușeală. Un companion blând pentru cei mici, la grădiniță sau plimbări.',
    materials: 'Plus/polar, căptușeală, fermoar, aplică cusută',
    dimensions: '28 × 24 × 10 cm · 3–6 ani',
    colors: ['Albastru cu urs bej'],
    photos: [
      { label: 'Rucsac Ursuleț — vedere frontală', file: '1.jpg' },
      { label: 'Rucsac Ursuleț — detaliu aplică urs', file: '2.jpg' },
      { label: 'Rucsac Ursuleț — purtat din spate', file: '3.jpg' },
      { label: 'Rucsac Ursuleț — deschis, interior', file: '4.jpg' },
    ],
    customizable: true,
    tags: ['copii', 'nou'],
  },
  {
    id: 'rc-03',
    slug: 'rucsac-pisicuta-bej',
    name: 'Rucsac Pisicuță',
    category: 'rucsacuri',
    price: 150,
    short: 'Rucsac bej catifelat, cu față de pisică brodată.',
    description:
      'Rucsacul Pisicuță are material catifelat bej/maro deschis și o față de pisică brodată cu urechi și bot. Compact și ușor, cu fermoar, buzunar și bretele reglabile. Potrivit pentru cei mici care iubesc animalele — la grădiniță sau plimbări.',
    materials: 'Bumbac catifelat, căptușeală, fermoar, broderie',
    dimensions: '28 × 24 × 9 cm · 3–6 ani',
    colors: ['Bej/maro cu pisică'],
    photos: [
      { label: 'Rucsac Pisicuță — vedere frontală', file: '1.jpg' },
      { label: 'Rucsac Pisicuță — purtat în mână', file: '2.jpg' },
      { label: 'Rucsac Pisicuță — detaliu față pisică', file: '3.jpg' },
    ],
    customizable: true,
    tags: ['copii'],
  },
  {
    id: 'rc-04',
    slug: 'ghiozdan-explorator',
    name: 'Ghiozdan Explorator',
    category: 'rucsacuri',
    price: 240,
    short: 'Ghiozdan școală încăpător, cu buzunare, bretele căptușite și aplică.',
    description:
      'Ghiozdanul Explorator e gândit pentru școală și plimbări mai lungi — bumbac canvas rezistent, buzunar frontal mare cu fermoar, buzunare laterale, mâner superior și bretele late căptușite reglabile. Încăpător pentru cărți, caiete, kit-ul de scris și o sticlă de apă. Aplică și detalii cusute manual îi dau personalitate. Potrivit pentru copii de 6+ ani.',
    materials: 'Bumbac canvas, căptușeală, fermoare, bretele căptușite',
    dimensions: '40 × 30 × 14 cm · 6+ ani',
    colors: ['Canvas natural cu aplică'],
    photos: [
      { label: 'Ghiozdan Explorator — vedere frontală', file: '1.jpg' },
      { label: 'Ghiozdan Explorator — detaliu buzunar', file: '2.jpg' },
      { label: 'Ghiozdan Explorator — purtat', file: '3.jpg' },
    ],
    customizable: true,
    tags: ['copii', 'nou', 'bestseller'],
  },

  /* ============ PENTRU COPII — RUCSACURI (continuare) ============ */
  {
    id: 'ra-01',
    slug: 'rucsac-fluturi-casual',
    name: 'Rucsac Fluturi Casual',
    category: 'rucsacuri',
    price: 220,
    oldPrice: 250,
    short: 'Rucsac casual gri, cu imprimeu fluturi multicolori.',
    description:
      'Rucsacul Fluturi Casual e o piesă veselă și încăpătoare — bumbac gri cu imprimeu fluturi multicolori, buzunare laterale, buzunar frontal mare cu fermoar, mâner superior și bretele negre reglabile. Potrivit pentru grădiniță, școală, zi sau weekend — o variantă mai mare pentru copiii care vor un rucsac „ca al mariilor”.',
    materials: 'Bumbac canvas gri, bretele negre, fermoar',
    dimensions: '38 × 28 × 12 cm · aprox. 14 L · 6+ ani',
    colors: ['Gri cu fluturi multicolori'],
    photos: [
      { label: 'Rucsac Fluturi Casual — vedere frontală', file: '1.jpg' },
      { label: 'Rucsac Fluturi Casual — detaliu buzunar', file: '2.jpg' },
      { label: 'Rucsac Fluturi Casual — deschis', file: '3.jpg' },
      { label: 'Rucsac Fluturi Casual — spate, bretele', file: '4.jpg' },
      { label: 'Rucsac Fluturi Casual — detaliu spate', file: '5.jpg' },
    ],
    customizable: false,
    tags: ['bestseller', 'nou', 'copii'],
  },

  /* ============ PENTRU ADULȚI — BORSETE ============ */
  {
    id: 'b-01',
    slug: 'borseta-banana-menta',
    name: 'Borsetă Banana Mentă',
    category: 'borsete',
    price: 95,
    short: 'Borsetă-banană verde mentă, cu fermoar galben și curea reglabilă.',
    description:
      'Borsetă-banană (belt bag) din bumbac verde mentă, cu fermoar galben contrastant și interior căptușit. Curea verde oliv reglabilă cu cataramă — se poartă pe curea sau crossbody. Compactă, suficientă pentru telefon, chei, carduri și bilet. O piesă de zi veselă și practică.',
    materials: 'Bumbac, căptușeală, fermoar, curea cu cataramă',
    dimensions: '20 × 12 × 5 cm · curea 70–110 cm',
    colors: ['Verde mentă', 'Verde mentă cu fermoar galben'],
    photos: [
      { label: 'Borsetă Banana Mentă — vedere frontală', file: '1.jpg' },
    ],
    customizable: true,
    tags: ['bestseller'],
  },
  {
    id: 'b-02',
    slug: 'borseta-banana-mustar',
    name: 'Borsetă Banana Muștar',
    category: 'borsete',
    price: 95,
    short: 'Borsetă-banană galben muștar, cu panou verde mentă și curea reglabilă.',
    description:
      'Borsetă-banană din bumbac galben muștar, cu panou verde mentă și fermoar cu lantină verde. Interior căptușit, curea verde oliv reglabilă cu cataramă. Se poartă pe curea sau crossbody. Culoarea caldă o face potrivită pentru zilele de toamnă și primăvară.',
    materials: 'Bumbac, căptușeală, fermoar, curea cu cataramă',
    dimensions: '20 × 12 × 5 cm · curea 70–110 cm',
    colors: ['Galben muștar', 'Muștar cu panou mentă'],
    photos: [
      { label: 'Borsetă Banana Muștar — vedere frontală', file: '1.jpg' },
      { label: 'Borsetă Banana Muștar — detaliu panou', file: '2.jpg' },
    ],
    customizable: true,
    tags: ['nou'],
  },
  {
    id: 'b-03',
    slug: 'borseta-banana-tropical',
    name: 'Borsetă Banana Tropical',
    category: 'borsete',
    price: 105,
    short: 'Borsetă-banană albă cu imprimeu frunze verzi (monstera).',
    description:
      'Borsetă-banană din bumbac alb cu imprimeu frunze verzi tropicale (monstera), curea verde oliv reglabilă și interior galben căptușit. Se poartă pe curea sau crossbody. Un model de vară, fresh și elegant — pentru plimbări, festivaluri sau city break-uri.',
    materials: 'Bumbac imprimeu monstera, căptușeală, curea',
    dimensions: '20 × 12 × 5 cm · curea 70–110 cm',
    colors: ['Alb cu frunze verzi', 'Bej cu frunze verzi'],
    photos: [
      { label: 'Borsetă Banana Tropical — vedere frontală', file: '1.jpg' },
      { label: 'Borsetă Banana Tropical — detaliu imprimeu', file: '2.jpg' },
    ],
    customizable: true,
    tags: [],
  },

  /* ============ PENTRU ADULȚI — TOTE BAG-URI ============ */
  {
    id: 't-01',
    slug: 'tote-bag-pasari',
    name: 'Tote bag Turquoise',
    category: 'tote-bag-uri',
    price: 110,
    short: 'Tote bag turquoise, cu broderie păsări și flori.',
    description:
      'Tote bag din pânză turquoise cu broderie manuală: păsări (stâncuțe cu cioc roșu) și flori în cercuri decorative. Mânere din același bumbac, cusături întărite. Încăpător pentru shopping, cărți sau plimbări. O pungă reutilizabilă colorată și elegantă.',
    materials: 'Pânză bumbac turquoise, broderie manuală',
    dimensions: '40 × 38 cm · mânere 35 cm',
    colors: ['Turquoise', 'Turquoise cu broderie păsări'],
    photos: [
      { label: 'Tote bag Turquoise — vedere frontală', file: '1.jpg' },
      { label: 'Tote bag Turquoise — detaliu broderie păsări', file: '2.jpg' },
      { label: 'Tote bag Turquoise — detaliu broderie flori', file: '3.jpg' },
      { label: 'Tote bag Turquoise — broderie în cerc', file: '4.jpg' },
      { label: 'Tote bag Turquoise — în set', file: '5.jpg' },
    ],
    customizable: true,
    tags: ['bestseller'],
  },
  {
    id: 't-02',
    slug: 'tote-bag-copac',
    name: 'Tote bag Copac',
    category: 'tote-bag-uri',
    price: 110,
    short: 'Tote bag galben, cu broderie copac cu frunze.',
    description:
      'Tote bag din pânză galbenă cu broderie manuală: un copac cu frunze detaliate. Mânere din bumbac, cusături întărite, încăpător. Culoarea galbenă vibrantă îl face perfect pentru zilele luminoase — shopping, picnic sau plimbări.',
    materials: 'Pânză bumbac galben, broderie manuală',
    dimensions: '40 × 38 cm · mânere 35 cm',
    colors: ['Galben cu broderie copac'],
    photos: [
      { label: 'Tote bag Copac — vedere frontală', file: '1.jpg' },
      { label: 'Tote bag Copac — detaliu broderie', file: '2.jpg' },
      { label: 'Tote bag Copac — variantă detaliu', file: '3.jpg' },
      { label: 'Tote bag Copac — purtat', file: '4.jpg' },
    ],
    customizable: true,
    tags: ['nou'],
  },
  {
    id: 't-03',
    slug: 'tote-bag-imprimeu',
    name: 'Tote bag Imprimeu',
    category: 'tote-bag-uri',
    price: 120,
    short: 'Tote bag bej/natural, cu imprimeu ilustrat (fată, biciclete, copac).',
    description:
      'Tote bag din pânză naturală bej cu imprimeu ilustrat: fată cu băutură, biciclete cu flori și copac înflorit. Un model narativ, de oraș, pentru cei care vor un tote cu personalitate. Mânere din bumbac, cusături întărite, încăpător.',
    materials: 'Pânză bumbac natural, imprimeu ilustrat',
    dimensions: '40 × 38 cm · mânere 35 cm',
    colors: ['Bej/natural cu imprimeu'],
    photos: [
      { label: 'Tote bag Imprimeu — vedere frontală', file: '1.jpg' },
      { label: 'Tote bag Imprimeu — detaliu imprimeu', file: '2.jpg' },
    ],
    customizable: true,
    tags: [],
  },

  /* ============ COMENZI SPECIALE (doar concept — fără produse pe stoc) ============ */
]

/* ---------------- Helpers ---------------- */
export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug)

export const getProductsByCategory = (slug) =>
  PRODUCTS.filter((p) => p.category === slug)

export const getProduct = (categorySlug, productSlug) =>
  PRODUCTS.find((p) => p.category === categorySlug && p.slug === productSlug)

/* Mapare produs → colecție (pentru copii / pentru adulți).
   Produsele din „comenzi-speciale” nu aparțin unei colecții. */
export const PRODUCT_COLLECTION = {
  's-01': 'pentru-copii',
  's-02': 'pentru-copii',
  's-03': 'pentru-copii',
  's-04': 'pentru-copii',
  's-05': 'pentru-copii',
  's-06': 'pentru-copii',
  's-07': 'pentru-copii',
  'rc-01': 'pentru-copii',
  'rc-02': 'pentru-copii',
  'rc-03': 'pentru-copii',
  'rc-04': 'pentru-copii',
  'ra-01': 'pentru-copii',
  'b-01': 'pentru-adulti',
  'b-02': 'pentru-adulti',
  'b-03': 'pentru-adulti',
  't-01': 'pentru-adulti',
  't-02': 'pentru-adulti',
  't-03': 'pentru-adulti',
}

export const collectionForProduct = (product) =>
  product ? PRODUCT_COLLECTION[product.id] || null : null

export const getCollection = (slug) =>
  COLLECTIONS.find((c) => c.slug === slug)

/* Produsele unei colecții, opțional filtrate pe o subcategorie. */
export const getProductsByCollection = (collectionSlug, subSlug = null) =>
  PRODUCTS.filter((p) => {
    const col = collectionForProduct(p)
    if (col !== collectionSlug) return false
    if (subSlug && p.category !== subSlug) return false
    return true
  })

/* Subcategoria dintr-o colecție (după slug). */
export const getSubcategory = (collectionSlug, subSlug) => {
  const col = getCollection(collectionSlug)
  if (!col) return null
  return col.subcategories.find((s) => s.slug === subSlug) || null
}

/* Imagine de copertă pentru o subcategorie dintr-o colecție:
   prima poză a primului produs din acea (colecție, subcategorie). */
export const getSubcategoryCover = (collectionSlug, subSlug) => {
  const products = getProductsByCollection(collectionSlug, subSlug)
  if (!products.length) return null
  const p = products[0]
  return {
    category: p.category,
    product: p.slug,
    file: p.photos[0].file,
    alt: p.photos[0].label,
  }
}

/* Produse asemănătoare — aceeași colecție și aceeași subcategorie. */
export const getRelated = (product, n = 4) => {
  const col = collectionForProduct(product)
  return PRODUCTS.filter(
    (p) =>
      p.category === product.category &&
      collectionForProduct(p) === col &&
      p.id !== product.id
  ).slice(0, n)
}

export const searchProducts = (q) => {
  const raw = q.trim().toLowerCase()
  if (!raw) return []
  // Suport pentru mai mulți termeni separați prin spațiu: un produs se potrivește
  // dacă fiecare termen apare în cel puțin un câmp (nume, descriere, culori, etc.).
  // Diacriticele sunt normalizate (ă→a, î→i, ș→s, ț→t, â→a) pentru căutare.
  const norm = (s) =>
    (s || '')
      .toString()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
  const terms = norm(raw).split(/\s+/).filter(Boolean)

  return PRODUCTS.filter((p) => {
    const haystack = norm(
      [
        p.name,
        p.short,
        p.description,
        p.category,
        p.materials,
        p.dimensions,
        ...(p.colors || []),
        ...(p.tags || []),
      ].join(' ')
    )
    return terms.every((t) => haystack.includes(t))
  })
}

/* Recenzii (template — înlocuiește cu recenzii reale din Facebook/Google) */
export const REVIEWS = [
  {
    id: 'rv-1',
    name: 'Andreea M.',
    source: 'Facebook',
    rating: 5,
    text: 'Am comandat o borsetă-banană în culoarea mentă și a depășit așteptările. Cusătura impecabilă, se vede că e făcută cu grijă. Mulțumesc!',
    date: '2025-10-12',
  },
  {
    id: 'rv-2',
    name: 'Ioana P.',
    source: 'Facebook',
    rating: 5,
    text: 'Săculețul Pisicuță cu numele fetiței a fost vedeta grădiniței. Materialul rezistă spălării, broderia foarte frumos făcută. Recomand cu drag!',
    date: '2025-09-28',
  },
  {
    id: 'rv-3',
    name: 'Maria D.',
    source: 'Facebook',
    rating: 5,
    text: 'Rucsacul Fluturi Casual e exact ce căutam — încăpător, vesel, foarte bine făcut. Comunicarea pe WhatsApp rapidă și prietenoasă.',
    date: '2025-11-03',
  },
  {
    id: 'rv-4',
    name: 'Cristina V.',
    source: 'Facebook',
    rating: 5,
    text: 'Atelierul e o comoară de creativitate. Tote bag-ul cu broderie păsări e superb, culorile turcoaz sunt exact ca în poze. Recomand!',
    date: '2025-10-19',
  },
  {
    id: 'rv-5',
    name: 'Elena R.',
    source: 'Facebook',
    rating: 5,
    text: 'Am cumpărat rucsacul Ursuleț pentru fetița mea — moale, drăguț, potrivit ca dimensiune. Se vede că e făcut cu atenție la detalii.',
    date: '2025-11-15',
  },
]
