---
name: reverb.ro
description: Reverb Digital, a web agency in Focșani. Sites and online shops, from launch to scale.
colors:
  night: "#070809"
  paper-white: "#ffffff"
  solid-night: "#0d0e10"
  bar-graphite: "#23262b"
  ash-300: "#d4d4d4"
  ash-400: "#a3a3a3"
  ash-500: "#8b8b8b"
  hairline-dark: "rgba(255, 255, 255, 0.10)"
  day: "#F6F7F8"
  ink: "#111215"
  day-card: "#EEF0F2"
  slate-300: "#1D2731"
  slate-400: "#344054"
  slate-500: "#475467"
  hairline-light: "rgba(29, 39, 49, 0.18)"
  signal-green: "#34d399"
  signal-green-day: "#047857"
  error-red: "#f87171"
  error-red-day: "#b91c1c"
typography:
  display:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "clamp(40px, 4.4vw, 68px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  display-narrow:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "clamp(28px, 9vw, 44px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "clamp(32px, 3.4vw, 48px)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  closing-email:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "clamp(34px, 7vw, 88px)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  body-small:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.375
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  tag: "6px"
  button-sm: "9px"
  row: "12px"
  button: "12px"
  card: "16px"
  bar: "16px"
  panel: "24px"
spacing:
  gutter-phone: "24px"
  gutter-min: "48px"
  card-pad: "32px"
  grid-gap: "24px"
  grid-gap-wide: "32px"
  band-y: "56px"
  section-y: "96px"
components:
  button-primary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.night}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "#e5e5e5"
  button-primary-day:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.paper-white}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "14px 24px"
  card:
    backgroundColor: "rgba(23, 23, 23, 0.30)"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  card-day:
    backgroundColor: "{colors.day-card}"
  solid-panel:
    backgroundColor: "{colors.solid-night}"
    rounded: "{rounded.panel}"
  solid-panel-day:
    backgroundColor: "{colors.paper-white}"
  input:
    backgroundColor: "rgba(255, 255, 255, 0.04)"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.card}"
    padding: "14px 16px"
  nav-bar:
    backgroundColor: "{colors.bar-graphite}"
    rounded: "{rounded.bar}"
---

# Design System: reverb.ro

## Overview

**Creative North Star: "The Quiet Orrery"**

A near-black (or near-white) sheet of plain Geist type sitting over a slow, real-physics solar system drawn in 1 px lines. The orrery is the only spectacle; everything on top of it is flat, monochrome and measured: a sans for what is said, a mono for labels, numbers and data, hairlines instead of boxes, and large calm headings ending with a full stop ("Lucrări.", "Prețuri clare."). Density is low; sections are separated by a single hairline and 96 px of air. Dark is the default theme; a light theme is a full mapping of the same system, not a separate design.

The page is written for business owners, not engineers: no IT terms in customer-facing copy, prices stated plainly, contact always one step away. The design must survive 24 languages, so every text container is built to wrap long words, not to fit Romanian.

*Descriere dedusă din cod, de confirmat* (personality inferred from code and page copy, to be confirmed by the owner): calm, direct, honest, technical-but-plain, slightly astronomical.

**Key Characteristics:**
- Geist sans + Geist Mono only; no serif.
- Dark by default, light via `html.light`.
- Animated solar background on every page (opacity 0.24 dark, 0.20 light).
- Practically monochrome; green only as a small live/WhatsApp dot.
- Hairlines rather than filled boxes; solid fill only where reading needs it.
- Content edge aligned with the top bar (max 1152 px).

**Scope (facelift stage 3, Dec 2026).** These rules describe the facelifted surfaces: the home page (`/`, `/en`), the price table (`components/PriceTable.tsx`) and the solid panels. The sub-pages (`/servicii`, `/pachete` header, `/administrare-ai`, `/contact`) still use the earlier sub-page template: centred hero with a pill tag, capsule buttons with uppercase mono labels, `max-w-7xl` sections, and hero text that may cross the Sun's disc. Match that template when editing a sub-page; aligning the sub-pages with these rules is a later stage, not a local fix. On the home page the small mono line above the h1 ("Agenție web din Focșani") is part of the approved boards, not a stray eyebrow.

## Colors

A monochrome system: two grounds, two inks, a grey ladder per theme, one small green signal.

### Primary
- **Paper White / Ink** (`paper-white` dark, `ink` light): headings, primary text, primary button fill (flips to ink with white text in light).

### Neutral
- **Night / Day** (`night`, `day`): the grounds on `<html>`; sections are transparent so the orrery shows through.
- **Solid Night** (`solid-night`; white in light): the `.fond-plin` fill.
- **Ash ladder** (`ash-300` descriptions, `ash-400` tertiary and grey second lines, `ash-500` mono indices; recalibrated for 4.5:1 on night) and its light mapping, the **Slate ladder** (`slate-300/400/500`).
- **Day Card** (`day-card`): translucent dark cards become this flat grey in light.
- **Bar Graphite** (`bar-graphite` at 90 % + blur; white 90 % in light): the top bar.
- **Hairlines** (`hairline-dark`, `hairline-light`): section borders, dividers, card strokes.

### Tertiary (signal only)
- **Signal Green** (`signal-green`, `signal-green-day`): the 6 px WhatsApp/live dot. Never a heading color or a large fill.
- **Error Red** (`error-red`, `error-red-day`): form validation only.

### Named Rules
**The Monochrome Rule.** Hierarchy comes from white → grey steps and weight, not from hue. A new screen adds no accent color.

**The One Class, Two Themes Rule.** Write dark-theme Tailwind classes (`text-white`, `text-neutral-300`, `border-white/10`); `globals.css` remaps them for `html.light`. Use the `light:` variant only where the global map has no entry.

## Typography

**Display Font:** Geist (fallback Arial, sans-serif)
**Body Font:** Geist
**Label/Mono Font:** Geist Mono (fallback ui-monospace)

**Character:** One neo-grotesque doing everything at two weights (400/500, plus 300 for the closing e-mail), with the mono as the voice of data: numbers, indices, prices in lei, "site live ↗".

### Hierarchy
- **Display** (500, clamp 40–68 px wide / 28–44 px narrow, 1.04, −0.04em): the home first-screen h1 only. Its second line is grey and light (300) and carries the running outline.
- **Headline** (400, clamp 32–48 px, 1.25, tight): section titles, short, ending with a full stop.
- **Closing e-mail** (300, clamp 34–88 px): the e-mail address written large at the end of the home page.
- **Title** (500, 24 px): card titles, package names, prices, pillar words.
- **Body** (17 px, relaxed) and **Body small** (15 px): descriptions, capped around 64ch.
- **Label** (Geist Mono 13 px, sentence case): indices (01–04), prices in lei, small links, secondary meta.

### Named Rules
**The Balanced Heading Rule.** h1–h3 inside `main` use `text-wrap: balance`; on translated pages long words hyphenate. Never set a heading container narrower than its longest translated word can break into.

**The Two Weights Rule.** Use 400 and 500; 300 only for the hero's grey second line and the closing e-mail. The running-outline atlas exists only for w400 and w500.

## Layout

Single column of full-width bands, each a container (`@container`) with a top hairline and vertical rhythm of 96 px (56 px for the pillars band). Horizontal edge: 24 px on phones; from 768 px, max(48 px, (100cqw − 1152 px)/2), which puts content on the same edge as the top bar (max-w-6xl = 1152 px).

Card grids pick columns from container width in rem (45rem / 59rem), so text zoom and long languages drop columns instead of squeezing.

**First screen (home).** Text never enters the Sun's disc. Sun centre = 50lvh − w·8/340, radius = w/40, where w = max(125vw, 820px). Landscape ≥ 1024 px: two columns symmetric around the disc, central gap = 2·(radius + 32 px); text on the left, a live project shot on the right. Portrait or below 1024 px: only the h1 sits above the disc (bottom-aligned, ending 16 px above it); price line and buttons start below the disc. A firm line (name, legal name, city, phone) closes the first screen.

### Named Rules
**The Shared Edge Rule.** Every band uses the same gutter formula as the top bar. Do not introduce a second content width.

## Elevation & Depth

Flat by default. Depth comes from the fixed orrery behind translucent content and from the floating, blurred top bar. Shadows appear only as response: buttons lift on hover/focus (scale 1.045 plus a soft shadow), legacy float cards on hover.

### Shadow Vocabulary
- **Lift, dark** (`0 14px 34px -12px rgba(255,255,255,0.24)`): button hover/focus, mouse only, motion allowed.
- **Lift, light** (`0 14px 28px -10px rgba(17,18,21,0.32)`): same, light theme.
- **Highlight card, light** (`0 10px 30px rgba(29,39,49,0.08)`): gradient feature cards in light theme.

### Named Rules
**The Solid Where Reading Rule.** Surfaces stay transparent over the orrery, except `.fond-plin` (solid fill, hairline, 24 px radius) under the price table and the contact form, so moving planets never cross figures or fields.

## Shapes

Gently rounded rectangles; nothing that carries text is a capsule. Classes say `rounded-full` but a global rule replaces the radius by height: tag 6 px, small button 9 px, large button 12 px, top bar 16 px. True circles remain only for dots and icon buttons. Cards and media 16 px, solid panels and feature panels 24 px. Borders are 1 px hairlines.

## Components

### Buttons
- **Shape:** softly cornered (12 px large, 9 px small), never pills.
- **Primary:** white fill, near-black text, 16 px/500, 14 × 24 px; light theme: ink fill, white text. Label "Discută proiectul tău →".
- **Line:** transparent, 1 px 20 % white stroke, white text; hover fills 10 % white.
- **Hover / Focus:** 200 ms lift (scale 1.045 + lift shadow), press settles to 0.97; magnetic pull on the cursor. Disabled under reduced motion, touch, the top bar and `data-no-lift`.

### Cards / Containers
- **Corner Style:** 16 px.
- **Background:** 30 % neutral-900 over the orrery; flat `day-card` in light.
- **Border:** 1 px hairline. **Internal Padding:** 32 px (px, so text zoom does not double it).

### Price Table (signature)
Hairline-divided rows on `.fond-plin`; each row links to the form with the package preselected. Name, tagline, delivery, price (24 px) with VAT note and a mono lei price; rows stack under 768 px. Every name, price and term comes from `lib/packages.ts` / `lib/packagesEn.ts`, never from a page.

### Inputs / Fields
- **Style:** 4 % white fill, 1 px 10 % stroke, 16 px radius, 14 × 16 px; labels in mono 13 px.
- **Focus:** stroke to 40 %, fill to 7 %. **Error:** red stroke + 13 px red message.

### Navigation
Floating bar, max 1152 px, 16 px radius, graphite 90 % + blur (white 90 % in light). Links 14–15 px/500; hover reveals mono brackets `[ ]`, active page has a 2 px underline. Below `lg` a menu button opens a 24 px-radius sheet.

### Work Tile (signature)
16:10 site screenshot, 16 px radius, hairline stroke; grayscale at rest, colour on hover/focus, always colour on touch screens; no zoom. Name (24 px) left, mono "site live ↗" right.

### Solar Background (signature)
`SolarBackground.tsx`: fixed, centred canvas of width max(125vw, 820px), real orbits in 1 px lines, slow rotation and mouse-driven turn; still frame under reduced motion; hidden in print and forced colours.

### Running Line (signature)
`RunningLine.tsx`: a short band running along the outline of large headings. Frozen component: do not modify.

## Do's and Don'ts

### Do:
- **Do** use Geist for all text and Geist Mono for labels, numbers and data.
- **Do** ship every screen in both themes; write dark classes and let the global light map translate them.
- **Do** keep the solar background on every page and, on the home page, keep first-screen text out of the Sun's disc (gate: `docs/.../treapta3/verificari/disc.py`, 7 sizes × both themes).
- **Do** align content with the top bar edge: 24 px on phones, max(48 px, (100cqw − 1152 px)/2) from 768 px.
- **Do** put `.fond-plin` under forms and price tables.
- **Do** take every price and delivery term from `lib/packages.ts`.
- **Do** size containers for 24 languages: wrap, hyphenate, choose columns by container width.
- **Do** show portfolio shots grey with colour on hover/focus (always colour on touch).

### Don't:
- **Don't** use a serif or any third family.
- **Don't** add an accent hue; green is only the live/WhatsApp dot.
- **Don't** make text-bearing elements capsules or set a custom radius on buttons.
- **Don't** add glass/blur under forms or price tables.
- **Don't** modify RunningLine, or put it on card outlines.
- **Don't** use IT terms or technology names in customer-facing text.
- **Don't** bring back tilting cards, laser scanlines, jumping badges or animated letter-spacing (removed 25 nov 2026).
