/* ============================================================
   SweetGavroche — Configurare site (brand + contact + legal)
   Înlocuiește valorile-placeholder cu datele tale reale.
   ============================================================ */

export const SITE = {
  brand: 'SweetGavroche',
  tagline: 'Creativitate cusută în fiecare detaliu',
  description:
    'Accesorii handmade realizate la comandă — rucsacuri, borsete personalizate și săculeți pentru grădiniță. Croitorie creativă pentru adulți și copii.',

  /* --- Contact / Comenzi (WhatsApp) --- */
  // Numărul de WhatsApp în format internațional, fără "+" și fără spații.
  // Exemplu România: 40 7XX XXX XXX  →  '407XXXXXXXX'
  whatsappNumber: '40700000000',
  email: 'contact@sweetgavroche.ro',
  phoneDisplay: '+40 700 000 000',
  city: 'București, România',
  atelierAddress: 'str. Exemplu, nr. 1, București', // opțional — adresa atelierului

  social: {
    facebook: 'https://www.facebook.com/sweetgavroche',
    instagram: 'https://www.instagram.com/sweetgavroche',
    tiktok: '',
    pinterest: '',
  },

  /* --- Date legale (necesare în România pentru magazine online) --- */
  legal: {
    firmName: 'SC SWEETGAVROCHE SRL', // numele firmei
    cui: 'RO00000000',                 // Cod unic de înregistrare
    regCom: 'J40/0000/2025',           // Nr. registrul comerțului
    legalAddress: 'str. Exemplu, nr. 1, sector 1, București',
    bankAccount: 'RO00 AAAA 0000 0000 0000 0000', // IBAN (opțional, publicabil)
    bankName: 'Nume Bancă',
    capitalSocial: '200 RON',
    // ANPC — link către Soluționarea Alternativă a Litigiilor
    salcUrl: 'https://anpc.ro/ce-este-sal/registrul-firme-care-apply-sal/',
    anpcUrl: 'https://anpc.ro/',
  },
}

/* Generează un link WhatsApp pre-completat pentru un produs */
export function whatsappLink(message) {
  const text = encodeURIComponent(
    message ||
      `Salut! Aș vrea să discut despre un produs de pe site-ul ${SITE.brand}.`
  )
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`
}

export function productWhatsappLink(product) {
  const msg =
    `Salut! Aș vrea să comand de pe ${SITE.brand}:\n` +
    `• Produs: ${product.name}\n` +
    `• Categoria: ${product.category}\n` +
    `• Preț afișat: ${product.price} RON\n` +
    `• Pagina: https://${SITE.brand.toLowerCase()}.ro/#/categorii/${product.category}/${product.slug}\n` +
    (product.customizable
      ? '\nAș vrea să discut și despre opțiuni de personalizare.'
      : '')
  return whatsappLink(msg)
}
