// English texts for the packages in lib/packages.ts. Prices are NOT written here:
// they come from the registry through priceEn(), so the two languages cannot drift apart.
// Package texts are written for a reader who does not work in IT: no technology names
// (Next.js, Payload, JSON-LD) and no abbreviations (GEO, A/B, SLA) in what the client sees.

import { AI_TREAPTA_2, AI_TREAPTA_2_ID, deliveryEn, DUPA_REPARATIE, formPackages, HOSTING_AFTER_FIRST_YEAR, INTEGRARE, INTEGRARE_ID, pkg, priceEn, type PackageId } from "./packages";

/** Tier 2 of the AI offer on /en/ai-management (the price comes from AI_TREAPTA_2 in lib/packages.ts). */
export const AI_TIER_2_EN = {
  name: "AI Assistant Readiness & Automation",
  delivery: "Monthly",
  includes: [
    "Your company, products and prices written so that ChatGPT, Gemini and shopping assistants read them correctly",
    "Review replies prepared for you, published only after you approve them",
    "Reports and alerts sent on their own, at the time you set",
    "Every action recorded and reversible",
  ],
  ideal: "Companies and online stores that receive many questions and reviews and want AI assistants to describe them correctly.",
};

/** The separate document project (its price comes from INTEGRARE in lib/packages.ts). */
export const INTEGRARE_EN = {
  name: "Your documents, brought into your company's software automatically",
  description: "Quotes, invoices, catalogues and product lists. We set the exact price before we start, once we have seen your documents and your software.",
};

export type PackageEn = {
  name: string;
  shortName: string;
  tagline: string;
  /** Only for terms that are not a number of days; day ranges come from the registry. */
  delivery?: string;
  description: string;
  includes: string[];
  ideal: string;
  badge?: string;
};

/** All registry prices exclude VAT. The label sits next to a price, the note under a price list. */
export const VAT_LABEL_EN = "+ VAT"; // non-breaking space: the label stays on one line
export const VAT_NOTE_EN = "Prices exclude VAT.";

/** What comes after the repair: the same figures as dupaReparatie() in lib/packages.ts. */
export function afterRepairEn(): string {
  return `After the repair, if you want to continue: monthly maintenance, ${priceEn(DUPA_REPARATIE.intretinere)}, or a separate project, ${priceEn(DUPA_REPARATIE.proiect)}. ${VAT_NOTE_EN}`;
}

export const packagesEn: Record<PackageId, PackageEn> = {
  "audit-reparatie": {
    name: "Audit and repair",
    shortName: "Audit and repair",
    tagline: "Speed, conversion and visibility in ChatGPT and Google.",
    delivery: "3 days",
    description: "For the website you already have. Fixed price, ready in 3 days from the day we get access.",
    includes: [
      "You get a sheet with the problems we found and how to check them yourself",
      "We repair every problem found in the audit",
      "We measure before and after",
      "If a problem cannot be repaired, we tell you before you pay",
    ],
    ideal: "Companies and online stores that already have a website and want more enquiries from it.",
  },
  "social-growth": {
    name: "Social Growth AI Video",
    shortName: "Social Growth (12 videos/mo)",
    tagline: "A steady video presence on social media.",
    delivery: "Weekly delivery",
    description: "12 short videos and 12 product carousels a month, made with AI and built for TikTok, Reels and YouTube Shorts.",
    includes: [
      "12 short videos a month, 3 every week",
      "12 graphic posts and product carousels",
      "Published on TikTok, Instagram, Facebook and YouTube Shorts",
      "Sales scripts and on-screen subtitles",
      "Monthly report: how many people saw your videos",
    ],
    ideal: "Local businesses, clinics and service firms that want a regular video presence without the cost of a film crew.",
  },
  "daily-impact": {
    name: "Daily Impact 1 Video Daily",
    shortName: "Daily Impact (30 videos/mo)",
    tagline: "A new video every day, with your products.",
    delivery: "Daily delivery",
    description: "30 short videos a month, one every day, plus 30 graphic posts. We show your equipment, products and services in action, with an AI-generated voice and fast editing.",
    includes: [
      "30 short videos a month, one every day",
      "30 graphic posts adapted to each platform",
      "Products and equipment shown in action",
      "AI-generated presenter voice that sounds natural",
      "Scripts written to sell",
      "A weekly talk: what worked and what we change",
    ],
    ideal: "Online stores, distributors and brands that want faster growth through steady volume.",
    badge: "Most Requested",
  },
  "dominance-3x": {
    name: "Dominance 3X 3 Videos Daily",
    shortName: "Dominance 3X (90 videos/mo)",
    tagline: "Three videos a day, so your brand shows up everywhere.",
    delivery: "3 daily deliveries",
    description: "90 short videos a month, 3 a day, for large brands and retailers that want to be seen daily by everyone interested in their field.",
    includes: [
      "90 short videos a month, 3 every day",
      "Published on several accounts",
      "We test several versions of the message and keep what sells",
      "Voice in several languages, on request",
      "Priority support, at any hour",
    ],
    ideal: "Large retailers, national brands and companies with large product catalogues.",
  },
  "site-start": {
    name: "Website Start",
    shortName: "Website Start",
    tagline: "A fast presentation website, started from a ready-made style.",
    description: "A presentation website of up to 5 pages, built from a style in our concept gallery and adapted to your business: colours, texts, photos.",
    includes: [
      "Up to 5 pages: Home, About, Services, Gallery, Contact",
      "Design started from a style in our gallery, adapted to your brand",
      "Contact form, WhatsApp and Google map",
      "Optimized for phones and for speed",
      "Texts and photos come from you; two rounds of changes included",
      `Hosting included for the first year; then ${priceEn(HOSTING_AFTER_FIRST_YEAR)}, or you move it to your own hosting`,
      "Published on your domain (the domain is paid separately)",
      "30 days of technical support after launch (email, phone and scheduled online calls)",
    ],
    ideal: "Small firms, practices and tradespeople who need a correct online presence quickly, on a small budget.",
  },
  "start-digital": {
    name: "Start Digital Web & Video",
    shortName: "Start Digital (website + 15 videos)",
    tagline: "A fast, modern website backed by video from day one.",
    description: "A very fast presentation website of 3–5 pages, with a design made only for you, contact form, Google map and WhatsApp, plus 15 launch videos.",
    includes: [
      "A very fast website: it loads in under 1.2 seconds",
      "Exclusive design, no templates",
      "Contact form, WhatsApp and Google map",
      "Looks good on phones too",
      "Prepared to be found by Google and by AI assistants (ChatGPT, Gemini)",
      "15 short videos for the launch",
      "30 days of technical support after launch (email, phone and scheduled online calls)",
    ],
    ideal: "Service companies, practices, consultants and workshops that are serious about going online.",
  },
  "magazin-start": {
    name: "Store Start",
    shortName: "Store Start",
    tagline: "An online store ready to sell, with card payments, courier and automatic invoices.",
    description: "An online store on WooCommerce, started from a theme we prepared, with card payments, one courier with labels generated from the order and automatic invoicing. We load your first 50 products.",
    includes: [
      "Up to 50 products loaded by us",
      "Card payments, cash on delivery and bank transfer",
      "One integrated courier, with the label generated from the order",
      "Automatic invoicing through FGO or SmartBill",
      "A theme we prepared, adapted to your brand; two rounds of changes",
      "Hosting, the domain and the contracts with the payment processor, the courier and the invoicing service are yours",
      "30 days of technical support after launch (email, phone and scheduled online calls)",
    ],
    ideal: "Local producers and small shops that want to start selling online without a large investment.",
  },
  "magazin-digital-activ": {
    name: "Active Digital Store",
    shortName: "Active Digital Store (+ 30 videos)",
    tagline: "A complete online store, built to sell and to be found by Google and by AI assistants.",
    description: "A complete online store with card payments, automatic invoicing and courier labels, a panel where you manage products and orders yourself, plus 30 launch videos.",
    includes: [
      "Complete online store with card payments and couriers",
      "Admin panel for products and orders: WooCommerce or one built to order",
      "Automatic invoicing and courier labels generated on the spot",
      "Product catalogue organized to be easy to buy from",
      "Prepared to be found by Google and by AI assistants (ChatGPT, Gemini)",
      "30 product videos for the launch",
      "30 days of technical support after launch (email, phone and scheduled online calls)",
    ],
    ideal: "Retailers, distributors, local producers and growing brands that want to sell a lot online.",
    badge: "Complete System",
  },
  "asistent-magazin": {
    name: "Store assistant",
    shortName: "AI store assistant (monthly)",
    tagline: "Answers customers from your own products and calls a person when needed.",
    delivery: "Monthly",
    description: "An assistant on your store: products, order status, shipping and returns, messages and chat with a colleague.",
    includes: [
      "200 assistant conversations a month",
      "Chats with a colleague and messages are not counted",
      "Any number of colleagues can reply",
      "Updates and 30 minutes of changes a month",
    ],
    ideal: "WooCommerce stores that get the same questions every day.",
  },
  "administrare-site-ai": {
    name: "AI-Powered Website Management & Digital Infrastructure",
    shortName: "AI Website Management & Infrastructure (monthly)",
    tagline: "Your website updated, monitored and managed month by month with AI.",
    delivery: "Monthly",
    description:
      "We take over the ongoing management of your existing website: page updates keeping your design intact, researched SEO articles ready for approval, continuous performance and security monitoring, and full change tracking with quick restore.",
    includes: [
      "Up to 8 hours of changes a month: texts, prices, photos, products and new pages, keeping your existing structure and design",
      "4 SEO articles a month, at least 1,000 words each: researched, written, fact-checked and ready for your approval",
      "Continuous technical monitoring: speed, errors, updates, scheduled tasks and caching",
      "Full change management: intervention log, before-and-after checks and quick restore when needed",
      "No 12-month lock-in: continue only as long as you see results",
    ],
    ideal: "Companies and online stores that already have a website and want it kept fast, secure, updated and active every month without hiring an in-house team.",
  },
  "infrastructura-enterprise": {
    name: "Large Projects & B2B",
    shortName: "Large Projects & B2B",
    tagline: "Custom digital systems for large companies.",
    delivery: "Dedicated scope",
    description: "Portals for clients and partners, automation of repetitive work inside the company, AI assistants that work on their own, and secure hosting.",
    includes: [
      "Your own infrastructure, which grows with the company",
      "Secure portals for clients and partners",
      "A review of how the company works, and AI assistants that take over repetitive tasks",
      "Security and working rules at international standard",
      "Permanent monitoring and a response time guaranteed by contract",
    ],
    ideal: "Large companies and organizations that need digital systems they can rely on.",
  },
  "vizibil-local": {
    name: "Vizibil Local",
    shortName: "Vizibil Local (website + Google, monthly)",
    tagline: "Your website and your Google business profile, kept up to date every month.",
    delivery: "Monthly",
    description:
      "Every month we fix what we find on your website, keep your Google business profile up to date and send you a short report of what changed.",
    includes: [
      "Every month we fix what we find on your website: links to deleted pages, pages that show up wrong on Google",
      "We keep your Google business profile up to date: opening hours, photos, replies to reviews",
      "A short report every month with what changed",
      "What we need from you: access to your Google business profile, your website and its Google data",
    ],
    ideal: "Local businesses that already have a website and a Google profile: shops, workshops, clinics, hotels.",
  },
  "identitate-fizica-lansare": {
    name: "Physical Launch Identity",
    shortName: "Physical Launch Identity",
    tagline: "Office signage, storefront, team apparel and print, ready for launch.",
    description:
      "Illuminated sign, 3D letters or office plaque, storefront or vehicle wrapping, 15 custom DTG/DTF T-shirts or hoodies for your team, business cards and custom labels or boxes.",
    includes: [
      "Illuminated sign, 3D letters or office entrance plaque",
      "Storefront or vehicle wrapping matched to your brand",
      "15 custom DTG/DTF T-shirts or hoodies for your team",
      "Business cards and short-run custom labels or boxes",
      "Print-ready artwork preparation and file check before production",
    ],
    ideal: "Companies launching a new website, online store or office that want consistent online and physical branding.",
  },
  "cadouri-corporate-logo": {
    name: "Corporate Gifts & Logo Items",
    shortName: "Corporate Gifts & Logo Items (10+ pcs)",
    tagline: "Industrial logo branding, with a physical proof approved before the batch.",
    description:
      "Industrial UV printing, laser engraving or DTF on tools, boxes, notebooks, tumblers, mugs, apparel and corporate gift sets. Minimum order 10 pieces, including a physical proof on 1 piece approved by photo.",
    includes: [
      "Minimum order: 10 pieces",
      "Industrial UV printing on metal, plastic, wood, glass and boxes",
      "Laser engraving and DTF apparel branding on notebooks, tumblers, mugs, tools and shirts",
      "Corporate gift sets packaged to match your brand identity",
      "Physical proof on 1 piece, approved by photo before batch production",
    ],
    ideal: "Companies, sales teams and B2B partners giving durable branded gifts with their logo.",
    badge: "Physical Proof Included",
  },
  "standuri-expo-semnalistica": {
    name: "Expo Stands, POSM & Signage",
    shortName: "Expo Stands, POSM & Signage",
    tagline: "Trade-show stands, retail displays, illuminated signs and fleet wrapping.",
    description:
      "Roll-Up and Pop-Up stands, sampling counters, shelf displays, panels, illuminated signs, 3D volumetric letters and fleet vehicle wrapping — design, production and delivery preparation.",
    includes: [
      "Roll-Up, Pop-Up stands, sampling counters and trade-show structures",
      "Shelf displays, panels and POSM materials for retail spaces",
      "Illuminated signs and 3D volumetric letters for indoor and outdoor use",
      "Fleet vehicle wrapping and full office or warehouse signage",
      "Design, production and delivery preparation handled in one place",
    ],
    ideal: "Manufacturers, distributors and companies exhibiting at trade shows or equipping retail locations and fleets.",
  },
};

/** English price of a package, from the registry. */
export function enPrice(id: PackageId): string {
  return priceEn(pkg(id).price);
}

/** English delivery term: the hand-written one if present, otherwise the registry's day range. */
export function enDelivery(id: PackageId): string {
  return packagesEn[id].delivery ?? deliveryEn(pkg(id).delivery);
}

/** Options of the English contact form: the same values (package ids) as the Romanian one, so ?package=<id> preselects. */
export function serviceOptionsEn(chosen?: string): { value: string; label: string }[] {
  return [
    ...formPackages(chosen).map((p) => ({ value: p.id, label: `${packagesEn[p.id].shortName} — ${enPrice(p.id)}` })),
    { value: "geo-search", label: "Being found by AI assistants (ChatGPT, Gemini)" },
    { value: AI_TREAPTA_2_ID, label: `${AI_TIER_2_EN.name} — ${priceEn(AI_TREAPTA_2.price)}` },
    { value: INTEGRARE_ID, label: `${INTEGRARE_EN.name} — ${priceEn(INTEGRARE.price)}` },
    { value: "consultanta-alta", label: "Consulting / Custom project" },
  ];
}
