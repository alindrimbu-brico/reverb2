// Registrul de pachete: singurul loc unde se scrie un preț sau un termen de livrare.
// Paginile (prima pagină, Pachete, Servicii, Contact, Magazine online, Portofoliu, RO și EN) citesc de aici.
// Textele în engleză stau în lib/packagesEn.ts, fără preț.
// Textele pachetelor se scriu pe înțelesul unui om care nu lucrează în IT: fără nume de tehnologii
// (Next.js, Payload, JSON-LD) și fără prescurtări (GEO, A/B, SLA) în ce vede clientul.

export type PackageId =
  | "audit-reparatie"
  | "social-growth"
  | "daily-impact"
  | "dominance-3x"
  | "site-start"
  | "start-digital"
  | "magazin-start"
  | "magazin-digital-activ"
  | "administrare-site-ai"
  | "asistent-magazin"
  | "vizibil-local"
  | "infrastructura-enterprise"
  | "identitate-fizica-lansare"
  | "cadouri-corporate-logo"
  | "standuri-expo-semnalistica";

export type Package = {
  id: PackageId;
  name: string;
  /** Nume scurt, pentru liste înguste și pentru opțiunile din formular. */
  shortName: string;
  tagline: string;
  price: string;
  priceExtra?: string;
  delivery: string;
  description: string;
  includes: string[];
  ideal: string;
  href: string;
  highlight?: boolean;
  badge?: string;
  /** „local” = abonamentul pentru firme locale (apare pe Contact și Servicii, nu pe Pachete); „productie” = Branding Fizic & Producție B2B. */
  category?: "social" | "web" | "b2b" | "local" | "productie";
  /** Scos din ofertă (Alin, 24 dec 2026): nu apare în liste, dar linkul vechi ?pachet=<id> îl alege în continuare. Cele de
   *  producție se văd doar pe /productie. Id-ul nu se șterge: `pkg()` dă eroare la construcție pentru un id lipsă. */
  hidden?: boolean;
};

/** Toate prețurile din registru sunt fără TVA. Eticheta stă lângă preț, nota sub o listă de prețuri. */
export const VAT_LABEL = "+ TVA"; // spațiu care nu se rupe: eticheta rămâne întreagă pe un rând
export const VAT_NOTE = "Prețurile nu includ TVA.";

/** Cota de TVA și cursul pentru rândul „aproximativ … lei cu TVA” de sub prețuri.
 *  Cursul e orientativ (BNR, 23 dec 2026: 1 € = 5,3493 lei); se actualizează aici, într-un singur loc. */
export const VAT_RATE = 0.21;
export const EUR_RON = 5.3493;

/** „€267” → „aproximativ 1.730 lei cu TVA”; „€330 / lună” → „… / lună”; „de la €3.315” → „de la aproximativ …”.
 *  Rotunjit la 10 lei. Pentru engleză: separator de mii cu virgulă și textul în engleză. */
export function priceLei(price: string, lang: "ro" | "en" = "ro"): string {
  // Și intervale: „€1.500–3.000” → „aproximativ 9.700–19.400 lei cu TVA”.
  const m = price.match(/€\s*([\d.]+)(?:–([\d.]+))?/);
  if (!m) return "";
  const inLei = (suma: string) => {
    const eur = Number(suma.replace(/\./g, ""));
    const lei = Math.round((eur * (1 + VAT_RATE) * EUR_RON) / 10) * 10;
    return String(lei).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : ".");
  };
  const n = m[2] ? `${inLei(m[1])}–${inLei(m[2])}` : inLei(m[1]);
  const from = /^de la/i.test(price);
  const monthly = price.includes("/ lună");
  const yearly = price.includes("/ an");
  return lang === "en"
    ? `${from ? "from " : ""}approx. ${n} lei incl. VAT${monthly ? " / month" : yearly ? " / year" : ""}`
    : `${from ? "de la " : ""}aproximativ ${n} lei cu TVA${monthly ? " / lună" : yearly ? " / an" : ""}`;
}

/** Găzduirea unui site făcut de noi, din al doilea an (primul an e inclus la Site Start). Fără TVA, ca toate prețurile.
 *  Se schimbă doar aici: o citesc rândul pachetului Site Start (RO și EN) și caseta „Cât plătești în total” de pe Pachete. */
export const HOSTING_AFTER_FIRST_YEAR = "€60 / an";

/** Oferta principală (Alin, 24 dec 2026: „Da, aplică local”). Textul aprobat e în lucrarea reverb-oferta-490-miniaudit. */
export const AUDIT_ID = "audit-reparatie" as const;

/** Ce urmează după reparație: doar o orientare de preț, nu pachete. */
export const DUPA_REPARATIE = { intretinere: "€690–990 / lună", proiect: "€1.500–2.500" };
export function dupaReparatie(): string {
  return `După reparație, dacă vrei să continuăm: întreținere lunară, ${DUPA_REPARATIE.intretinere}, sau un proiect separat, ${DUPA_REPARATIE.proiect}. ${VAT_NOTE}`;
}

/** Instalarea asistentului pentru magazin, o singură dată (propunere, 26 dec 2026; prețul îl aprobă Alin). */
export const ASISTENT_INSTALARE = "€183";

export const packages: Package[] = [
  {
    id: AUDIT_ID,
    name: "Audit și reparație",
    shortName: "Audit și reparație",
    tagline: "Viteză, conversie și vizibilitate în ChatGPT și Google.",
    price: "€490",
    delivery: "3 zile",
    category: "web",
    description:
      "Pentru site-ul pe care îl ai deja. Preț fix, gata în 3 zile de când primim accesul.",
    includes: [
      "Primești o foaie cu problemele găsite și cum le verifici singur",
      "Reparăm toate problemele găsite la audit",
      "Măsurăm înainte și după",
      "Dacă o problemă nu se poate repara, ți-o spunem înainte să plătești",
    ],
    ideal: "Firme și magazine care au deja un site și vor mai multe cereri de pe el.",
    href: "/contact?pachet=audit-reparatie",
    highlight: true,
  },
  {
    id: "social-growth",
    name: "Social Growth AI Video",
    shortName: "Social Growth (12 video/lună)",
    tagline: "Prezență video constantă pe rețelele de socializare.",
    price: "€330 / lună",
    delivery: "Livrabil săptămânal",
    category: "social",
    description:
      "12 clipuri video scurte și 12 caruseluri de produs pe lună, făcute cu AI și gândite pentru TikTok, Reels și YouTube Shorts.",
    includes: [
      "12 clipuri video scurte pe lună, câte 3 pe săptămână",
      "12 postări grafice și caruseluri de produs",
      "Publicare pe TikTok, Instagram, Facebook și YouTube Shorts",
      "Scenarii de vânzare și subtitrări pe ecran",
      "Raport lunar: câți oameni ți-au văzut clipurile",
    ],
    ideal: "Firme locale, servicii, clinici și ateliere care vor prezență video constantă fără costuri de filmare clasică.",
    href: "/contact",
  },
  {
    id: "daily-impact",
    name: "Daily Impact 1 Video Zilnic",
    shortName: "Daily Impact (30 video/lună)",
    tagline: "Un clip nou în fiecare zi, cu produsele tale.",
    price: "€588 / lună",
    delivery: "Livrare zilnică",
    category: "social",
    description:
      "30 de clipuri video pe lună, câte unul în fiecare zi, plus 30 de postări grafice. Arătăm utilajele, produsele și serviciile tale în acțiune, cu voce generată cu AI și montaj alert.",
    includes: [
      "30 de clipuri video scurte pe lună, unul în fiecare zi",
      "30 de postări grafice adaptate fiecărei platforme",
      "Produse și utilaje arătate în acțiune",
      "Voce de prezentare generată cu AI, cu sunet natural",
      "Scenarii scrise ca să vândă",
      "O discuție pe săptămână: ce a mers și ce schimbăm",
    ],
    ideal: "Magazine online, distribuitori și companii care vor creștere accelerată prin volum susținut.",
    href: "/contact",
    highlight: true,
    badge: "Cel Mai Solicitat",
  },
  {
    id: "dominance-3x",
    name: "Dominance 3X 3 Video Zilnic",
    shortName: "Dominance 3X (90 video/lună)",
    tagline: "Trei clipuri pe zi, ca marca ta să apară peste tot.",
    price: "€1.275 / lună",
    delivery: "3 livrări zilnice",
    category: "social",
    description:
      "90 de clipuri video pe lună, câte 3 pe zi, pentru mărci și magazine mari care vor să fie văzute zilnic de toți cei interesați de domeniul lor.",
    includes: [
      "90 de clipuri video scurte pe lună, 3 în fiecare zi",
      "Publicare pe mai multe conturi",
      "Testăm mai multe variante de mesaj și păstrăm ce vinde",
      "Voce în mai multe limbi, la cerere",
      "Suport cu prioritate, la orice oră",
    ],
    ideal: "Retaileri mari, mărci naționale și firme cu cataloage mari de produse.",
    href: "/contact",
  },
  {
    id: "site-start",
    hidden: true,
    name: "Site Start",
    shortName: "Site Start",
    tagline: "Site de prezentare rapid, pornit dintr-un stil gata făcut.",
    price: "€267",
    delivery: "7–10 zile",
    category: "web",
    description:
      "Site de prezentare cu până la 5 pagini, construit pornind de la un stil din galeria noastră de concepte și adaptat la firma ta: culori, texte, poze.",
    includes: [
      "Până la 5 pagini: Acasă, Despre, Servicii, Galerie, Contact",
      "Design pornit dintr-un stil din galeria noastră, adaptat mărcii tale",
      "Formular de contact, WhatsApp și hartă Google",
      "Optimizat pentru telefon și pentru viteză",
      "Textele și pozele vin de la tine; două runde de modificări incluse",
      `Găzduire inclusă în primul an; apoi ${HOSTING_AFTER_FIRST_YEAR} sau îl muți la găzduirea ta`,
      "Publicat pe domeniul tău (domeniul se plătește separat)",
      "30 de zile de sprijin tehnic după lansare (e-mail, telefon și apeluri online programate)",
    ],
    ideal: "Firme mici, cabinete și meșteri care au nevoie repede de o prezență online corectă, cu buget mic.",
    href: "/contact",
  },
  {
    id: "start-digital",
    name: "Start Digital Web și Video",
    shortName: "Start Digital (site + 15 video)",
    tagline: "Un site rapid și modern, susținut de clipuri video din prima zi.",
    price: "€1.275",
    delivery: "7–14 zile",
    category: "web",
    description:
      "Site de prezentare cu 3–5 pagini, foarte rapid, cu design făcut doar pentru tine, formular de contact, hartă Google și WhatsApp, plus 15 clipuri video pentru lansare.",
    includes: [
      "Site foarte rapid: se încarcă în sub 1,2 secunde",
      "Design exclusiv, fără șabloane",
      "Formular de contact, WhatsApp și hartă Google",
      "Arată bine și pe telefon",
      "Pregătit ca să fie găsit de Google și de asistenții AI (ChatGPT, Gemini)",
      "15 clipuri video scurte pentru lansare",
      "30 de zile de sprijin tehnic după lansare (e-mail, telefon și apeluri online programate)",
    ],
    ideal: "Firme de servicii, cabinete, consultanți și ateliere care intră serios în online.",
    href: "/contact",
  },
  {
    id: "magazin-start",
    name: "Magazin Start",
    shortName: "Magazin Start",
    tagline: "Magazin online gata de vânzare, cu plată cu cardul, curier și facturi automate.",
    price: "€690",
    delivery: "14–21 zile",
    category: "web",
    description:
      "Magazin online pe WooCommerce, o platformă de magazine foarte răspândită, pornit dintr-o temă pregătită de noi. Clientul plătește cu cardul, eticheta de curier (AWB) iese direct din comandă, iar factura se emite singură. Îți încărcăm primele 50 de produse.",
    includes: [
      "Până la 50 de produse încărcate de noi",
      "Plată cu cardul, ramburs și transfer bancar",
      "Un curier integrat: eticheta de curier (AWB) se face din comandă",
      "Facturare automată, prin FGO sau SmartBill (programe de facturare)",
      "Temă pregătită de noi, adaptată mărcii tale; două runde de modificări",
      "Găzduirea, domeniul și contractele cu procesatorul de plăți, curierul și programul de facturare sunt ale tale",
      "30 de zile de sprijin tehnic după lansare (e-mail, telefon și apeluri online programate)",
    ],
    ideal: "Producători locali și magazine mici care vor să înceapă să vândă online fără o investiție mare.",
    href: "/contact",
  },
  {
    id: "magazin-digital-activ",
    name: "Magazin Digital Activ",
    shortName: "Magazin Digital Activ (+ 30 video)",
    tagline: "Magazin online complet, făcut să vândă și să fie găsit de Google și de asistenții AI.",
    price: "€2.499",
    delivery: "14–30 zile",
    category: "web",
    description:
      "Magazin online complet, cu plată cu cardul, facturare automată și AWB la curieri, un panou din care îți administrezi singur produsele și comenzile, plus 30 de clipuri video pentru lansare.",
    includes: [
      "Magazin online complet, cu plată cu cardul și curieri",
      "Panou de administrare pentru produse și comenzi: WooCommerce sau unul construit la comandă",
      "Facturare automată FGO sau SmartBill și AWB generat pe loc",
      "Catalog de produse organizat ca să fie ușor de cumpărat",
      "Pregătit ca să fie găsit de Google și de asistenții AI (ChatGPT, Gemini)",
      "30 de clipuri video de prezentare a produselor, pentru lansare",
      "30 de zile de sprijin tehnic după lansare (e-mail, telefon și apeluri online programate)",
    ],
    ideal: "Magazine, distribuitori, producători locali și mărci în creștere care vor să vândă mult online.",
    href: "/contact",
    highlight: true,
    badge: "Sistem Complet",
  },
  {
    // Prețul respectă regula 3/6 (1+9+5 = 15 → 6); propunere Alin din Londra / aprobat Alin 4 dec 2026 (Opțiunea 1).
    id: "administrare-site-ai",
    name: "Administrare Site & Infrastructură AI",
    shortName: "Administrare Site & Infrastructură AI (lunar)",
    tagline: "Site-ul tău administrat, actualizat și supravegheat lună de lună cu ajutorul AI.",
    price: "de la €195 / lună",
    delivery: "Lunar",
    category: "web",
    description:
      "Preluăm administrarea completă a site-ului tău existent: modificări de pagini, articole SEO pregătite pentru aprobare, supraveghere tehnică permanentă și evidență clară a fiecărei intervenții, cu restaurare rapidă la nevoie.",
    includes: [
      // Cantitățile: Alin, 5 dec 2026 („alege, după o analiză și un calcul… să avem oferta cea mai bună din piață”);
      // calculul și concurenții citiți: lucrarea reverb-facelift-10k, Istoric 5 dec.
      "Până la 8 ore de modificări pe lună: texte, prețuri, poze, produse și pagini noi, păstrând structura și designul existent",
      "4 articole SEO pe lună, de cel puțin 1.000 de cuvinte: cercetate, redactate, verificate și pregătite pentru aprobarea ta",
      "Supraveghere tehnică permanentă: viteză, erori, actualizări și securitate",
      "Evidența fiecărei intervenții: comparație înainte și după și restaurare la nevoie",
      "Fără contract obligatoriu pe 12 luni: continui doar cât timp vezi rezultate",
    ],
    ideal: "Firme și magazine care au deja un site și vor să îl țină rapid, sigur, actualizat și viu lună de lună, fără să angajeze o echipă internă.",
    href: "/contact?pachet=administrare-site-ai",
  },
  {
    // PROPUNERE (26 dec 2026), neaprobată de Alin: ascuns din liste, se vede doar pe /asistent-magazin (previzualizare, noindex).
    // Cele 200 de conversații și e-mailurile de la 80 % și 100 % sunt în modul (reverb/asistent-client/genereaza_client.py).
    id: "asistent-magazin",
    hidden: true,
    name: "Asistent pentru magazin",
    shortName: "Asistent AI pentru magazin (lunar)",
    tagline: "Răspunde clienților din produsele tale și cheamă un om când e nevoie.",
    price: "€51 / lună",
    delivery: "Lunar",
    category: "web",
    description: "Un asistent pe site-ul magazinului: produse, starea comenzii, livrare și retur, mesaje și discuție cu un coleg.",
    includes: [
      "200 de conversații pe lună cu asistentul",
      "Discuțiile cu un coleg și mesajele nu se numără",
      "Oricâți colegi pot răspunde",
      "Actualizările și 30 de minute de modificări pe lună",
    ],
    ideal: "Magazine WooCommerce care primesc zilnic aceleași întrebări.",
    href: "/contact?pachet=asistent-magazin",
  },
  {
    // Prețul: Alin, 14 nov 2026 („Da, 103”), după analiza de piață din reverb\motor-seo-local\docs\cercetare\preturi_piata_2026-11-14.md.
    // Rândul „În fiecare lună…” e textul aprobat de Alin pentru e-mailul de verificare („Da, rând”).
    id: "vizibil-local",
    hidden: true,
    name: "Vizibil Local",
    shortName: "Vizibil Local (site + Google, lunar)",
    tagline: "Site-ul și fișa firmei de pe Google, ținute la zi, lună de lună.",
    price: "€103 / lună",
    delivery: "Lunar",
    category: "local",
    description:
      "În fiecare lună reparăm ce găsim pe site, ținem la zi fișa firmei pe Google și îți trimitem un raport scurt cu ce s-a schimbat.",
    includes: [
      // Doi cititori fără context (14 nov) n-au înțeles „pagini fără titlu sau fără descriere” și au citit „Primim cel
      // mult 5 firme” ca presiune: primul rând spune efectul, limita de 5 firme a ieșit.
      "În fiecare lună reparăm ce găsim pe site: linkuri care duc la pagini șterse, pagini care apar greșit în Google",
      "Ținem la zi fișa firmei pe Google: program, poze, răspunsuri la recenzii",
      "Un raport scurt, în fiecare lună, cu ce s-a schimbat",
      "Ce avem nevoie de la tine: acces la fișa firmei pe Google, la site și la datele lui din Google",
    ],
    ideal: "Firme locale care au deja site și fișă pe Google: magazine, ateliere, cabinete, hoteluri.",
    href: "/contact?pachet=vizibil-local",
  },
  {
    id: "infrastructura-enterprise",
    name: "Proiecte Mari și B2B",
    shortName: "Proiecte Mari și B2B",
    tagline: "Sisteme digitale la comandă pentru firme mari.",
    price: "de la €3.315",
    delivery: "Proiect dedicat",
    category: "b2b",
    description:
      "Portaluri pentru clienți și parteneri, automatizarea muncii repetitive din firmă, asistenți AI care lucrează singuri și găzduire securizată.",
    includes: [
      "Infrastructură proprie, care crește odată cu firma",
      "Portaluri securizate pentru clienți și parteneri",
      "Analiza proceselor din firmă și asistenți AI care preiau munca repetitivă",
      "Securitate și reguli de lucru la standard internațional",
      "Supraveghere permanentă și timp de răspuns garantat prin contract",
    ],
    ideal: "Companii mari și organizații care au nevoie de sisteme digitale pe care se pot baza.",
    href: "/contact",
  },
  {
    id: "identitate-fizica-lansare",
    hidden: true,
    name: "Identitate Fizică de Lansare",
    shortName: "Identitate Fizică de Lansare",
    tagline: "Sediu, vitrină, echipă și materiale tipărite, pregătite odată cu lansarea.",
    price: "de la €490",
    delivery: "5–10 zile",
    category: "productie",
    description:
      "Firmă luminoasă, litere 3D sau plăcuță de sediu, colantare vitrină sau auto, 15 tricouri ori hanorace personalizate DTG/DTF pentru echipă, cărți de vizită și etichete sau cutii personalizate.",
    includes: [
      "Firmă luminoasă, litere 3D sau plăcuță de sediu",
      "Colantare vitrină sau colantare auto cu identitatea firmei",
      "15 tricouri sau hanorace personalizate DTG/DTF pentru echipă",
      "Cărți de vizită și etichete sau cutii personalizate de serie mică",
      "Pregătire grafică pentru producție și verificare înainte de execuție",
    ],
    ideal: "Firme care lansează un site, un magazin online sau un sediu nou și vor imagine unitară online și fizic.",
    href: "/contact?pachet=identitate-fizica-lansare",
  },
  {
    id: "cadouri-corporate-logo",
    hidden: true,
    name: "Cadouri Corporate & Obiecte cu Logo",
    shortName: "Cadouri Corporate & Obiecte cu Logo (10+ buc.)",
    tagline: "Personalizare industrială cu logo, cu probă fizică înainte de serie.",
    price: "de la €290",
    delivery: "3–7 zile",
    category: "productie",
    description:
      "Personalizare UV industrială, gravură laser sau DTF pe scule, cutii, agende, termosuri, căni, tricouri și seturi cadou de firmă. Comandă minimă 10 bucăți, cu probă fizică pe prima piesă aprobată pe poză.",
    includes: [
      "Comandă minimă: 10 bucăți",
      "Personalizare UV industrială pe metal, plastic, lemn, sticlă și cutii",
      "Gravură laser și personalizare textilă DTF pe agende, termosuri, căni, scule și tricouri",
      "Seturi cadou corporate ambalate unitar cu identitatea firmei",
      "Probă fizică pe 1 bucată, aprobată pe poză înainte de producția de serie",
    ],
    ideal: "Companii, echipe de vânzări și parteneri B2B care oferă obiecte durabile personalizate cu logo.",
    href: "/contact?pachet=cadouri-corporate-logo",
    highlight: true,
    badge: "Probă Fizică Inclusă",
  },
  {
    id: "standuri-expo-semnalistica",
    hidden: true,
    name: "Standuri Expo, POSM & Semnalistică",
    shortName: "Standuri Expo, POSM & Semnalistică",
    tagline: "Standuri de târg, materiale la raft, firme luminoase și colantare flotă.",
    price: "de la €690",
    delivery: "7–14 zile",
    category: "productie",
    description:
      "Roll-Up, Pop-Up, mese de sampling, display-uri de raft, panouri, firme luminoase, litere volumetrice 3D și colantare flotă auto — proiectare, producție și pregătire de livrare.",
    includes: [
      "Roll-Up, Pop-Up, mese de sampling și structuri pentru târguri",
      "Display-uri de raft, panouri și materiale POSM pentru puncte de vânzare",
      "Firme luminoase și litere volumetrice 3D de interior și exterior",
      "Colantare flotă auto și semnalistică completă pentru sedii",
      "Proiectare, producție și pregătire de livrare într-un singur loc",
    ],
    ideal: "Producători, distribuitori și firme care participă la expoziții sau își echipează magazinele și flota.",
    href: "/contact?pachet=standuri-expo-semnalistica",
  },
];

/** Pachetele din ofertă: tot registrul, fără cele ascunse. Listele de pe site citesc de aici. */
export const visiblePackages: Package[] = packages.filter((p) => !p.hidden);

export function getPackage(id: string): Package | undefined {
  return packages.find((p) => p.id === id);
}

/** Pachetul, cu eroare la construcție dacă id-ul nu există (în loc de un preț gol pe pagină). */
export function pkg(id: PackageId): Package {
  const p = getPackage(id);
  if (!p) throw new Error(`Pachet inexistent în lib/packages.ts: ${id}`);
  return p;
}

/** „€1.275 / lună” → „€1,275 / month”; „de la €3.315” → „from €3,315”. */
export function priceEn(price: string): string {
  return price
    .replace(/^de la\s+/i, "from ")
    .replace(/(\d)\.(\d{3})/g, "$1,$2")
    .replace("/ lună", "/ month")
    .replace("/ an", "/ year");
}

/** „7–14 zile” → „7–14 days”. Termenele care nu sunt în zile au textul lor în lib/packagesEn.ts. */
export function deliveryEn(delivery: string): string {
  return delivery.replace(/\bzile\b/, "days");
}

/** „€330 / lună” → { amount: „€330”, period: „/ lună” }; fără perioadă, period e gol. */
export function splitPrice(price: string): { amount: string; period: string } {
  const i = price.indexOf(" / ");
  return i < 0 ? { amount: price, period: "" } : { amount: price.slice(0, i), period: price.slice(i + 1) };
}

/** Ține o expresie scurtă pe un singur rând („în 7–14 zile”), fără span nowrap (WebKit îl scoate din card). */
export function noBreak(text: string): string {
  return text.replace(/–/g, "–⁠").replace(/ /g, " ");
}

/** Valori vechi ale parametrului ?pachet= (linkuri mai vechi) → id-ul din registru. */
export const packageAliases: Record<string, PackageId> = {
  "magazin-complet": "start-digital",
  "platforma-prezentare": "magazin-digital-activ",
  "dominant-omnichannel": "dominance-3x",
  "ecosistem-enterprise": "infrastructura-enterprise",
  enterprise: "infrastructura-enterprise",
  "site-magazin": "site-start",
  "web-store": "site-start",
};

/** Verificarea gratuită a site-ului (doar în română: raportul se scrie în română). Formularul și confirmarea
 *  automată se poartă altfel pentru ea: câmpul de mesaj cere adresa site-ului, confirmarea promite e-mailul cu
 *  verificarea în cel mult 2 zile lucrătoare (textul aprobat de Alin, 14 nov 2026: „da, confirmare”). */
export const VERIFICARE_SITE = "verificare-site";

/** Treapta 2 a ofertei AI de pe /administrare-ai (Alin, 5 dec 2026: „da 588”, prețul cardului 06 „Găsit de asistenții AI”
 *  de pe /servicii, care face doar o parte din treaptă; regula 3/6: 5+8+8 = 21 → 3).
 *  Nu e pachet: nu apare pe /pachete, /servicii și în lista de prețuri de pe /contact; în formular e o opțiune (mai jos). */
export const AI_TREAPTA_2 = {
  name: "Pregătire pentru asistenți AI & automatizări",
  price: "de la €588 / lună",
  delivery: "Lunar",
  includes: [
    "Firma, produsele și prețurile scrise astfel încât ChatGPT, Gemini și asistenții de cumpărături să le citească corect",
    "Răspunsuri la recenzii pregătite pentru tine, publicate doar după ce le aprobi",
    "Rapoarte și alerte trimise singure, la ora stabilită",
    "Fiecare acțiune înregistrată și reversibilă",
  ],
  ideal: "Firme și magazine care primesc multe întrebări și recenzii și vor să fie găsite corect de asistenții AI.",
};
export const AI_TREAPTA_2_ID = "ai-treapta-2";

/** Preluarea documentelor: proiect separat, scos din abonamentul de mai sus (Alin, 24 dec 2026). Nici el nu e pachet. */
export const INTEGRARE = {
  name: "Documentele, preluate automat în programele firmei",
  price: "€1.500–3.000",
  description: "Oferte, facturi, cataloage și liste de produse. Prețul exact îl stabilim înainte de început, după ce vedem documentele și programele tale.",
};
export const INTEGRARE_ID = "integrare-documente";

/** Opțiunile care nu sunt pachete, în formularul de contact. */
export const extraServiceOptions = [
  { value: VERIFICARE_SITE, label: "Verificare gratuită a site-ului — Gratuit" },
  { value: "geo-search", label: "Să fiu găsit de asistenții AI (ChatGPT, Gemini)" },
  { value: AI_TREAPTA_2_ID, label: `${AI_TREAPTA_2.name} — ${AI_TREAPTA_2.price}` },
  { value: INTEGRARE_ID, label: `${INTEGRARE.name} — ${INTEGRARE.price}` },
  { value: "consultanta-alta", label: "Consultanță / Proiect Personalizat" },
];

/** Pachetele din formular: cele din ofertă, plus cel ascuns cerut prin link (`ales`), ca linkurile vechi să meargă. */
export function formPackages(ales?: string): Package[] {
  return packages.filter((p) => !p.hidden || p.id === ales);
}

/** Opțiunile formularului de contact, în ordinea registrului. */
export function serviceOptions(ales?: string): { value: string; label: string }[] {
  return [
    ...formPackages(ales).map((p) => ({ value: p.id, label: `${p.shortName} — ${p.price}` })),
    ...extraServiceOptions,
  ];
}

/** Traduce valoarea din ?pachet= într-o opțiune care există; orice altceva devine gol. */
export function resolveService(param: string | null | undefined): string {
  if (!param) return "";
  const v = packageAliases[param] ?? param;
  return serviceOptions(v).some((o) => o.value === v) ? v : "";
}
