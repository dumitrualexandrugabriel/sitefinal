import React from 'react'
import { Link } from 'react-router-dom'
import { SITE } from '../data/site.js'

function LegalLayout({ title, updated, intro, children }) {
  return (
    <section className="legal section">
      <div className="container narrow">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Acasă</Link>
          <span className="sep">/</span>
          <span>{title}</span>
        </nav>
        <h1>{title}</h1>
        {updated && (
          <div className="meta">
            <strong>Ultima actualizare:</strong> {updated}<br />
            <strong>Operator:</strong> {SITE.legal.firmName} · CUI {SITE.legal.cui} · Nr. Reg. Com. {SITE.legal.regCom}<br />
            <strong>Sediu:</strong> {SITE.legal.legalAddress}
          </div>
        )}
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </section>
  )
}

const bullet = (items) => (
  <ul className="bullets">
    {items.map((t, i) => <li key={i}>{t}</li>)}
  </ul>
)

/* ============ TERMENI ȘI CONDIȚII ============ */
export function Terms() {
  return (
    <LegalLayout
      title="Termeni și condiții"
      updated="7 decembrie 2026"
      intro={`Acești Termeni și Condiții reglementează utilizarea site-ului ${SITE.brand} și relația comercială dintre ${SITE.legal.firmName} (în continuare „atelierul” sau „vânzătorul”) și utilizatorii site-ului (în continuare „utilizatorul” sau „cumpărătorul”).`}
    >
      <h2>1. Identificarea operatorului</h2>
      <div className="meta" style={{ background: 'var(--ivory-deep)' }}>
        <strong>Denumire:</strong> {SITE.legal.firmName}<br />
        <strong>CUI:</strong> {SITE.legal.cui}<br />
        <strong>Nr. Registrul Comerțului:</strong> {SITE.legal.regCom}<br />
        <strong>Sediu:</strong> {SITE.legal.legalAddress}<br />
        <strong>Cont IBAN:</strong> {SITE.legal.bankAccount} ({SITE.legal.bankName})<br />
        <strong>Capital social:</strong> {SITE.legal.capitalSocial}<br />
        <strong>Contact:</strong> {SITE.phoneDisplay} · {SITE.email}
      </div>

      <h2>2. Obiectul site-ului</h2>
      <p>
        Site-ul {SITE.brand} prezintă accesorii handmade — rucsacuri, borsete personalizate și săculeți pentru
        grădiniță — produse de atelier în regim propriu. Site-ul NU permite plata online. După alegerea unui
        produs și confirmarea acestuia, comanda și detaliile sunt transmise prin WhatsApp către atelier, iar
        finalizarea plății și a livrării se stabilesc direct cu cumpărătorul.
      </p>

      <h2>3. Comenzi și confirmare</h2>
      {bullet([
        'Comenzile se transmit prin WhatsApp, folosind butoanele de pe site sau direct la numărul afișat.',
        'O comandă este considerată confirmată doar după acceptul exprimat de atelier pe WhatsApp.',
        'Pentru produsele „la comandă” / personalizate, atelierul confirmă fezabilitatea, prețul final și termenul de realizare înainte de acceptarea comenzii.',
        'Prețurile afișate pe site sunt în RON și includ TVA. Transportul se stabilește separat, pe WhatsApp.',
        'Atelierul își rezervă dreptul de a refuza o comandă care nu poate fi realizată tehnic sau care conține solicitări neconforme cu activitatea sa.',
      ])}

      <h2>4. Produse personalizate</h2>
      <p>
        Conform art. 16 lit. c) din Legea nr. 51/2003 pentru organizarea și exercitarea profesiei de
        comerciant, precum și conform prevederilor privind comerțul electronic, produsele realizate la
        comandă cu caracter personalizat nu beneficiază de dreptul de denunț unilateral (de „retenție”)
        în sensul dreptului consumatorului de a returna produsul în 14 zile, dacă produsul a fost deja
        executat sau individualizat conform solicitării cumpărătorului.
      </p>
      <p>
        Atelierul nu va promite opțiuni de personalizare care nu pot fi efectiv realizate. Înainte de orice
        executare, atelierul confirmă pe WhatsApp detaliile personalizării.
      </p>

      <h2>5. Prețuri și disponibilitate</h2>
      {bullet([
        'Prețurile afișate pe site sunt valabile la data afișării și pot fi modificate fără notificare prealabilă.',
        'În cazul unor erori de preț sau de afișare, atelierul informează cumpărătorul pe WhatsApp și poate anula comanda.',
        'Disponibilitatea fiecărui produs se confirmă pe WhatsApp. Unele produse pot avea termen de realizare (1–3 săptămâni pentru produse la comandă).',
      ])}

      <h2>6. Plată</h2>
      <p>
        Site-ul NU procesează plăți online. Plata se face conform înțelegerii cu atelierul, de regulă prin
        transfer bancar în avans (la comandă) sau la livrare (ramburs), după caz. Detaliile contului bancar
        se comunică pe WhatsApp la confirmarea comenzii.
      </p>

      <h2>7. Proprietate intelectuală</h2>
      <p>
        Toate elementele site-ului — text, imagini, design, logo, denumirea {SITE.brand} — sunt proprietatea
        {SITE.legal.firmName} și sunt protejate de legislația privind dreptul de autor. Reproducerea fără
        acord este interzisă.
      </p>

      <h2>8. Modificarea termenilor</h2>
      <p>
        Atelierul poate modifica acești Termeni și Condiții oricând. Versiunea aplicabilă este cea afișată
        pe site la data comenzii.
      </p>

      <h2>9. Lege aplicabilă și jurisdicție</h2>
      <p>
        Acești Termeni sunt reglementați de legislația română. Eventualele litigii se vor soluționa pe cale
        amiabilă, iar în lipsa unei înțelegeri, prin instanțele competente din România, cu posibilitatea
        sesizării Alternative Dispute Resolution (SALC) — vezi pagina ANPC.
      </p>
    </LegalLayout>
  )
}

/* ============ POLITICA DE CONFIDENȚIALITATE (GDPR) ============ */
export function Privacy() {
  return (
    <LegalLayout
      title="Politica de confidențialitate"
      updated="7 decembrie 2026"
      intro={`${SITE.legal.firmName} respectă confidențialitatea datelor tale cu caracter personal, în conformitate cu Regulamentul (UE) 679/2016 (GDPR) și Legea nr. 190/2018.`}
    >
      <h2>1. Operatorul de date</h2>
      <p>
        Operatorul datelor cu caracter personal prelucrate pe site-ul {SITE.brand} este {SITE.legal.firmName},
        cu sediul în {SITE.legal.legalAddress}, CUI {SITE.legal.cui}. Pentru orice întrebare legată de
        prelucrarea datelor, ne poți contacta la {SITE.email} sau pe WhatsApp la {SITE.phoneDisplay}.
      </p>

      <h2>2. Ce date prelucrăm</h2>
      {bullet([
        'Date pe care ni le furnizezi direct: nume, număr de telefon (la mesajul WhatsApp), detalii despre produsul dorit, detalii de personalizare și livrare.',
        'Date tehnice: tip browser, pagini vizitate (prin cookie-uri — vezi Politica de cookies), adresă IP (doar în măsura în care este necesară pentru funcționarea site-ului și securitate).',
      ])}

      <h2>3. Scopurile prelucrării</h2>
      {bullet([
        'Confirmarea și execuția comenzilor transmise prin WhatsApp.',
        'Comunicarea cu tine despre produse, personalizare, livrare și post-vânzare.',
        'Îndeplinirea obligațiilor legale (contabilitate, fiscalitate).',
      ])}

      <h2>4. Baza legală</h2>
      <p>
        Prelucrarea se face pe baza execuției unui contract (sau a măsurilor premergătoare unui contract) —
        art. 6 alin. (1) lit. b) GDPR, pe baza interesului legitim (răspuns la solicitări, securitate) —
        art. 6 alin. (1) lit. f) GDPR, și pe baza obligațiilor legale — art. 6 alin. (1) lit. c) GDPR.
      </p>

      <h2>5. Durata de stocare</h2>
      <p>
        Datele se păstrează pe durata necesară execuției comenzii și a comunicării ulterioare, iar pentru
        datele contabile, pe durata prevăzută de legislația fiscală (în general 10 ani).
      </p>

      <h2>6. Destinatari ai datelor</h2>
      <p>
        Datele nu se vând și nu se transmit unor terți în scopuri comerciale. Pot fi comunicate doar:
      </p>
      {bullet([
        'Curierilor, pentru livrarea comenzii (date minimale: nume, adresă, telefon).',
        'În cazul plății prin transfer bancar, băncii procesatoare, în măsura necesară.',
        'Autorităților publice, când legea o cere.',
      ])}

      <h2>7. Drepturile tale</h2>
      {bullet([
        'Dreptul de a fi informat cu privire la prelucrarea datelor.',
        'Dreptul de acces, rectificare, ștergere („dreptul de a fi uitat”).',
        'Dreptul la portabilitatea datelor.',
        'Dreptul de a te opune prelucrării și de a retrage consimțământul (acolo unde prelucrarea se bazează pe consimțământ).',
        'Dreptul de a depune o reclamație la ANSPDCP (autoritatea română de protecție a datelor — dataprotection.ro).',
      ])}

      <h2>8. Securitate</h2>
      <p>
        Aplicăm măsuri tehnice și organizatorice rezonabile pentru a proteja datele (stocare locală în
        browser pentru favorite/coș, comunicare WhatsApp, fără stocare a datelor de card — site-ul nu
        procesează plăți online).
      </p>

      <h2>9. Minorii</h2>
      <p>
        Site-ul nu se adresează copiilor sub 16 ani în mod direct. Comenzile se fac de către adulți.
        Dacă suspectezi că un minor a transmis date fără acord, contactează-ne pentru ștergere.
      </p>
    </LegalLayout>
  )
}

/* ============ POLITICA DE COOKIES ============ */
export function Cookies() {
  return (
    <LegalLayout
      title="Politica de cookies"
      updated="7 decembrie 2026"
      intro={`Acest site folosește cookie-uri și mecanisme de stocare locală (localStorage) pentru a funcționa corect. Această politică îți explică ce folosim și de ce.`}
    >
      <h2>1. Ce sunt cookie-urile</h2>
      <p>
        Cookie-urile sunt fișiere mici stocate în browserul tău. Site-ul {SITE.brand} folosește în principal
        stocare locală (localStorage) pentru reținerea produselor adăugate la favorite și în coș — aceste
        date rămân doar în browserul tău, pe dispozitivul tău, și nu sunt transmise la server.
      </p>

      <h2>2. Ce folosim</h2>
      {bullet([
        'Cookie-uri/stocare eseniale: pentru favorite și coș (localStorage). Fără ele, funcțiile de favorite și coș nu ar funcționa.',
        'Fonturi Google (Fraunces, Nunito Sans): încărcate de la fonts.googleapis.com — necesare pentru identitatea vizuală a site-ului.',
      ])}

      <h2>3. Ce NU folosim</h2>
      {bullet([
        'Nu folosim cookie-uri de marketing / publicitare terțe (Google Ads, Meta Pixel etc.) în această versiune.',
        'Nu folosim analitică cu cookie-uri terțe.',
      ])}

      <h2>4. Cum le poți controla</h2>
      <p>
        Poți șterge oricând datele stocate local din setările browserului („Ștergere date de navigare”).
        Dezactivarea stocării locale va opri funcțiile de favorite și coș, dar site-ul rămâne utilizabil.
      </p>

      <h2>5. Note</h2>
      <p>
        Dacă în viitor vom adăuga cookie-uri terțe (de exemplu, analitică sau pixeli de marketing), vom
        actualiza această politică și vom cere consimțământul tău înainte de activare.
      </p>
    </LegalLayout>
  )
}

/* ============ RETUR & TRANSPORT ============ */
export function Shipping() {
  return (
    <LegalLayout
      title="Retur și transport"
      updated="7 decembrie 2026"
      intro={`Politica de livrare și returnare pentru produsele comandate de pe ${SITE.brand}.`}
    >
      <h2>1. Livrare</h2>
      {bullet([
        'Livrarea se face prin curier (companii active în România), la adresa confirmată pe WhatsApp.',
        'Taxa de transport se stabilește pe WhatsApp și depinde de destinatar și greutatea coletului.',
        'Termenul de expediere este de 1–3 zile lucrătoare pentru produsele în stoc și 1–3 săptămâni pentru produsele realizate la comandă.',
        'La livrare, te rugăm să verifici coletul în prezența curierului. Eventualele dațe se notează în momentul recepției.',
      ])}

      <h2>2. Dreptul de denunț unilateral / retur</h2>
      <p>
        Conform OUG 34/2014 privind drepturile consumatorilor în contractele încheiate la distanță, ai dreptul
        de a denunța unilateral contractul în termen de 14 zile calendaristice de la primirea produsului,
        cu următoarele <strong>excepții</strong> importante pentru atelierul nostru:
      </p>
      {bullet([
        'Produsele realizate la comandă, personalizate sau individualizate conform solicitării tale (ex. broderie cu nume, materiale alese special) NU beneficiază de dreptul de denunț unilateral, conform art. 16 lit. c) din OUG 34/2014.',
        'Pentru produsele standard (nepersonalizate), în stoc, returnabile, termenul este de 14 zile.',
      ])}

      <h2>3. Condiții de returnare (produse returnabile)</h2>
      {bullet([
        'Produsul trebuie să fie neutilizat, în starea originală, cu toate etichetele și ambalajul original.',
        'Costurile de returnare sunt suportate de cumpărător, cu excepția cazului în care produsul este defect sau necorespunzător descrierii.',
        'Returnarea banilor se face în termen de 14 zile de la primirea produsului returnat, prin aceeași metodă de plată folosită inițial.',
      ])}

      <h2>4. Garanție și conformitate</h2>
      <p>
        Produsele handmade beneficiază de garanția de conformitate conform OUG 21/1992 și OUG 130/2021.
        Pentru produsele personalizate, garanția acoperă defectele de execuție (cusătură, finisaj), nu și
        uzura normală sau modificările ulterioare solicitate de cumpărător.
      </p>

      <h2>5. Reclamații</h2>
      <p>
        Reclamațiile se transmit pe WhatsApp la {SITE.phoneDisplay} sau pe email la {SITE.email}, în maxim
        48 ore de la recepție pentru probleme vizibile. Atelierul răspunde în maxim 3 zile lucrătoare.
      </p>
    </LegalLayout>
  )
}

/* ============ ANPC / SALC ============ */
export function Anpc() {
  return (
    <LegalLayout
      title="ANPC & soluționarea reclamațiilor"
      updated="7 decembrie 2026"
      intro={`Informații privind soluționarea alternativă a litigiilor (SAL), conform OUG 38/2015 transpunând Directiva 2013/11/UE.`}
    >
      <h2>1. Reclamații interne</h2>
      <p>
        Pentru orice reclamație legată de o comandă, contactează-ne pe WhatsApp la {SITE.phoneDisplay} sau
        pe email la {SITE.email}. Răspundem în maxim 3 zile lucrătoare.
      </p>

      <h2>2. Soluționarea alternativă a litigiilor (SAL / SALC)</h2>
      <p>
        Dacă reclamația nu este soluționată pe cale amiabilă, ai dreptul de a apela la procedurile de
        soluționare alternativă a litigiilor (SAL), conform OUG 38/2015.
      </p>
      {bullet([
        'Autoritatea Națională pentru Protecția Consumatorilor (ANPC): ' + SITE.legal.anpcUrl,
        'Registrul europen al SALC: ' + SITE.legal.salcUrl,
        'Platforma ODR a Comisiei Europene (pentru litigii transfrontaliere): https://ec.europa.eu/consumers/odr/',
      ])}

      <h2>3. Atelierul și SALC</h2>
      <p>
        {SITE.legal.firmName} își rezervă dreptul de a participa sau nu la procedurile SAL în fața unui
        organism alternativ. Pentru litigii nerezolvate, jurisdicția competentă este instanța română
        corespunzătoare sediului cumpărătorului sau al atelierului.
      </p>

      <h2>4. Link-uri utile</h2>
      {bullet([
        'ANPC — ' + SITE.legal.anpcUrl,
        'Ce este SAL — ' + SITE.legal.salcUrl,
      ])}
    </LegalLayout>
  )
}
