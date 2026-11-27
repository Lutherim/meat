# K.M. Mothupi Butchery & Chisanyama — Concept Preview Website

A mobile-first, conversion-focused food-commerce and catering website built for **K.M. Mothupi Butchery & Chisanyama** (`45 Kgoro Street, Seshego-B, Polokwane, Limpopo, South Africa`).

> **Demo Safety & Unofficial Concept Preview Notice**
> - Configured with `robots: { index: false, follow: false }` (`noindex`) metadata so search engines do not index the concept preview before owner sign-off.
> - All illustrative food photographs are explicitly labelled as **Sample Concept Photography**.
> - No unverified menu prices, meat weights, catering rates, customer testimonials, or operating hours are invented.

---

## Key Features

1. **Luxury South African Butchery & Chisanyama Brand Identity**
   - Gold (`#D4AF37`), warm cream (`#F7F3EB`), burnt orange (`#D96B27`), and flame-red (`#B93829`) on matte charcoal black (`#0B0A09` / `#141210`).
   - Typography pairing `Fraunces` (editorial display serif), `Plus Jakarta Sans` (body prose), and `JetBrains Mono` (`tabular-nums` for quantities and guest calculators).
2. **Daily Meals (Editable Sample Menu)**
   - Category filtering (`All`, `Meals`, `Braai`, `Specials`).
   - Interactive **"Edit Sample Menu"** mode allowing the owner to test and update dish titles, descriptions, and placeholder prices in real time.
   - Side/preparation selector, quantity steppers, and instant WhatsApp ordering.
3. **Bulk Meat Hampers & Butcher Packs**
   - Filterable catalogue across `Family Packs`, `Braai Packs`, `Bulk Beef`, `Chicken`, and `Mixed Meat`.
   - Editable target budget / owner price reference and custom cut notes on every card.
   - Live WhatsApp Bulk Meat Enquiry Summary stating that final availability, scale weights, and pricing are confirmed by the business.
4. **Spit Braai Quote Calculator & Event Request Form**
   - Interactive guest slider (`20–300+` guests) and quick presets, event date, event location, event type, multi-select preferred meats & services, additional requirements, customer name, and phone number.
   - **Truth-in-Pricing Safeguard**: Defaults to **Official Quotation Request Mode** without inventing catering prices. Includes an optional **Owner Rate Configuration Sandbox** where the owner can supply a per-guest rate (ZAR) to preview the live preliminary estimate calculation.
5. **Culinary Gallery & Dedicated Event / B-Roll Archive**
   - Filterable photo gallery with full-screen keyboard-accessible **Lightbox**.
   - Dedicated section for **Actual Spit Braai Event Photographs & Future On-Site B-Roll Videos** clearly separated from illustrative sample imagery.
6. **Location, Directions & Map Confirmation Gate**
   - Direct Click-to-Call (`+27 79 967 1691`), WhatsApp deep-linking, and Google Maps directions to `45 Kgoro Street, Seshego-B, Polokwane`.
   - Interactive map embed is gated behind a location verification toggle until the business owner confirms the exact pin coordinates.

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on port 3000
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Environment Variables

Copy `.env.example` to `.env.local` if environment variables are needed:

```env
APP_URL="http://localhost:3000"
```

*(Note: All WhatsApp conversion links use client-side URL encoding to `https://wa.me/27799671691?text=...` and require no external API keys.)*

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework Preset: **Next.js** (detected automatically).
4. Build Command: `next build` (`npm run build`).
5. Click **Deploy**.
6. Once the business owner confirms final menu items, prices, operating hours, and official photography:
   - Update `lib/data.ts` with verified menu prices and verified event media.
   - Change `robots.index` and `robots.follow` to `true` in `app/layout.tsx`.
