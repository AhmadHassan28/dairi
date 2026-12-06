---
name: dairi-storefront
description: >
  Use this skill whenever designing, writing copy for, or building anything for Dairi, a
  Pakistani D2C brand selling fresh cream, artisan butter, pure desi ghee and raw honey:
  storefront pages, components, checkout, admin, emails, WhatsApp messages, banners, or
  Supabase schema. Covers brand tokens, layout patterns, tone of voice, Lahore cold-chain
  vs four-city shipping rules, and the Next.js + Supabase engineering standards.
---

# Dairi Storefront Skill

Read this fully before producing any UI, copy, or data model for Dairi. When a rule here
conflicts with a generic default, this file wins.

## 1. Brand identity

- **Brand:** Dairi
- **Tagline:** Pure Dairy & Raw Honey. Farm-Fresh to Your Doorstep.
- **Personality:** warm, honest, clean, a little playful. A trusted farm-to-door brand, not a
  luxury boutique and not a generic supermarket.
- **Core design idea:** one confident brand color carries the "chrome" (header, footer, primary
  buttons, category labels) while the content area stays warm and neutral so the food
  photography supplies the rest of the color. This is the pattern used by the Cakes & Bakes
  storefront we are referencing: deep blue chrome, golden-orange highlights, vanilla-cream
  warmth, photo-first cards.
- **Naming style:** color tokens are named after Dairi products (Pail Blue, Honey Gold,
  Vanilla Cream), the same way the reference brand names its swatches after bakery items.

## 2. Color system (use tokens, never raw hex in components)

| Token | Hex | Role |
|---|---|---|
| `pail-blue` | `#1B2AA8` | Primary brand: header, footer, primary buttons, category ribbons |
| `pail-blue-deep` | `#121C80` | Hover/pressed for blue, footer bottom strip |
| `honey-gold` | `#F59E0B` | Accent: highlights, badges, price emphasis on blue, active tab |
| `ghee-amber` | `#B45309` | Amber on light backgrounds (text links, amber buttons with white text) |
| `vanilla-cream` | `#FFF3DC` | Warm bands, promo sections, selected states |
| `canvas` | `#FBF8F3` | Page background |
| `surface` | `#FFFFFF` | Cards, inputs |
| `ink` | `#1F2433` | Body text, dark text on gold |
| `ink-muted` | `#5B6070` | Secondary text |
| `meadow-green` | `#15803D` | Cold-chain, fresh, PFA-verified badges only |
| `butter-tint` | `#FEF3C7` | Soft highlight surface, batch callouts |
| `danger` | `#B91C1C` | Errors, blocked-cart notices |

**Proportions:** about 60% canvas/surface, 25% ink and neutral, 15% pail-blue and honey-gold
combined. Blue appears in structure, gold in moments of emphasis. Do not fill whole sections
with gold.

**Contrast rules (WCAG AA, 4.5:1 for normal text):**
- White text on `pail-blue`: passes. `honey-gold` text on `pail-blue`: passes (about 5:1).
- Text on `honey-gold` backgrounds must be `ink`. Never white on `#F59E0B`.
- White text on amber must use `ghee-amber` `#B45309` or darker. Never white on `#D97706`
  (about 3.2:1, fails for normal-size text).
- `meadow-green` is used for badges and small labels on white or cream. White text on it passes.
- Never place pale yellow or light gray text on cream, gold, or white.
- Check any new color pair before shipping.

```ts
// tailwind.config.ts (colors excerpt)
colors: {
  'pail-blue': { DEFAULT: '#1B2AA8', deep: '#121C80' },
  'honey-gold': '#F59E0B',
  'ghee-amber': '#B45309',
  'vanilla-cream': '#FFF3DC',
  canvas: '#FBF8F3',
  ink: { DEFAULT: '#1F2433', muted: '#5B6070' },
  'meadow-green': '#15803D',
  'butter-tint': '#FEF3C7',
  danger: '#B91C1C',
}
```

## 3. Typography

- **Display (headings, hero, price emphasis):** Fraunces, a soft warm serif. Weights 600-700.
- **UI and body:** Poppins (clean geometric sans, matches the reference storefront feel).
  Weights 400, 500, 600.
- **Urdu (when enabled):** Noto Nastaliq Urdu for body, with extra line-height (1.9).
- Load with `next/font`. No external font CSS links.
- Scale: body 16px minimum (never smaller than 14px for anything functional), H1 36-48px,
  H2 28-32px, card titles 16-18px semibold.
- Prices: `PKR 1,250` in semibold, never decimals unless the amount has paisas.

## 4. Shape, spacing, imagery

- **Radius:** cards 16px, buttons and chips fully rounded (pill), inputs 12px, banners 20px.
- **Shadows:** very soft (`0 2px 12px rgba(31,36,51,.06)`). Borders `1px` in `#EDE7DC`.
- **Spacing:** 8px base grid. Section gaps 48-64px desktop, 32-40px mobile.
- **Photography first:** every product card and banner leads with a real, bright, close-up
  photo (jar of ghee, honey drizzle, cream swirl, butter block). Consistent crop (4:5 or 1:1
  per grid), warm natural light, neutral cream or soft-blue backdrops. No stock photos of
  cows on generic farms unless they are real Dairi sources.
- **Illustration (optional accent):** simple hand-drawn doodles (honey drip, wheat, churn,
  milk drop) in `honey-gold` or `pail-blue` line work, used sparingly around banners and empty
  states. Never replace product photography.
- **Product-shaped detail:** category labels can use a ribbon/folded-tab shape as in the
  reference layout. Use one distinctive shape motif consistently, not several.

## 5. Layout patterns (adapted from the reference storefronts)

**Header (two tiers, sticky on scroll):**
1. Row 1, `pail-blue`: delivery city selector on the left (shows "Delivering to: Lahore" with
   an indicator for cold-chain availability), logo centered, search, account, cart with count
   badge on the right.
2. Row 2, white: Categories dropdown, phone number, WhatsApp link.
3. Thin notice strip above or below: *"Fresh dairy delivery in Lahore | Ghee and honey delivery
   in Lahore, Islamabad, Rawalpindi and Karachi"*.
4. Mobile: collapse to logo, city chip, cart, hamburger. Category pills become a horizontally
   scrollable row. Make sure the last pill never wraps or clips (a flaw seen on one reference
   site).

**Home page order:**
1. Hero banner (full-width, rounded, one clear CTA "Order Fresh Today")
2. Shop by Category: only four categories, so use a 4-up grid (2x2 on mobile) of large photo
   cards with ribbon labels, not a carousel
3. Lahore Fresh Today (cream and butter, with batch date shown)
4. Nationwide Favourites (ghee and honey)
5. "How we keep it fresh" cold-chain explainer strip on `vanilla-cream`
6. Batch and purity proof (lab report links, harvest region, process)
7. WhatsApp ordering banner (bulk or gifting orders, like the custom-cake banner pattern)
8. Footer

**Product card:** photo, name, pack-size chips (250g / 500g / 1kg), price, shipping badge
(`Lahore only` in amber outline or `Available in 4 cities` in `meadow-green`), Add to Cart button
(`pail-blue`, white text). Heart/wishlist icon top-right of the photo is optional.

**Product page:** gallery, size selector, delivery check by city, a "Batch details" panel on
`butter-tint` (production or harvest date, batch code, shelf life, storage), and the honey infant
warning where applicable. Sticky Add to Cart bar on mobile.

**Floating helpers:** back-to-top and a WhatsApp chat button, bottom-right, 48px minimum,
never overlapping the sticky cart bar.

**Footer (rounded container in `pail-blue`, white text):** logo, PFA license number, Lahore
dispatch hub phone and WhatsApp, timings, social icons, policy links (Terms, Privacy, Delivery
Policy, Return and Replacement Policy, FAQs), allergen and storage notice. Every page.

**Mobile first:** most traffic will be phones. Design at 390px first, tap targets 44px
minimum, thumb-reachable primary actions, no hover-only information.

## 6. Tone of voice

- Simple, warm, specific. Say what it is, where it comes from, when it was made.
- Prefer concrete facts over adjectives: "Churned on 4 Dec, best within 5 days" beats
  "ultra-fresh premium butter".
- Short sentences. One idea per line. Light Roman Urdu or Urdu touches are welcome in
  greetings and WhatsApp messages ("Shukriya", "Aap ka order tayyar hai").
- Never make medical or health-cure claims about ghee or honey. Do not use "pure", "raw",
  "organic", "bilona", or "unheated" unless the product genuinely meets and can document that
  claim (lab report, process record).
- Honey must carry: *"Do not feed honey to infants under 12 months."*

## 7. Product catalog and shipping rules

- **Currency:** `PKR X,XXX` (e.g. `PKR 1,250`). Store amounts as integer rupees in the database.
- **Model the rule, not the name.** Each product has `fulfillment_zone`:
  `lahore_cold_chain` or `nationwide`. Derive `is_perishable` from it, not the other way round.

| Category | Sizes | Zone | Required metadata |
|---|---|---|---|
| Fresh Cream | 250g, 500g | `lahore_cold_chain` (2-4 C) | Production/milking date, batch code, consume-within days |
| Artisan Butter (unsalted / lightly salted) | 250g, 500g | `lahore_cold_chain` (2-4 C) | Churn batch date, storage temp, shelf life |
| Pure Desi Ghee | 500g, 1kg glass jar | Lahore, Islamabad, Rawalpindi, Karachi only | Origin and process notes, batch code, storage guidance |
| Sidr Honey | 250g, 500g, 1kg glass jar | Lahore, Islamabad, Rawalpindi, Karachi only | Harvest region, harvest batch date, documented claims, infant warning |
| Wildflower Honey | 250g, 500g, 1kg glass jar | Lahore, Islamabad, Rawalpindi, Karachi only | Harvest region, harvest batch date, documented claims, infant warning |

The supported-city allowlist lives in `src/config/cities.ts`; reject all other destinations.
Glass jars delivered outside Lahore need protective packaging. Mention it on the product page.
The five-product mock catalogue uses integer demo prices. Replace with real prices before launch.

## 8. Checkout and delivery logic

- **City first.** Ask for the delivery city in the header (stored in a cookie) so product cards
  and cart already know what can ship. Do not wait until the last checkout step.
- **Mixed-cart guardrail.** If the cart has any `lahore_cold_chain` item and the city is not
  Lahore:
  - show perishable lines greyed with a `Lahore only` badge in the cart
  - disable Place Order until they are removed or the city is changed to Lahore
  - show this notice with two buttons (`Remove perishable items`, `Deliver in Lahore`):
    *"Fresh Cream and Butter require cold-chain delivery and are currently available only in
    Lahore. Remove perishable items to ship Desi Ghee and Honey nationwide, or select Lahore as
    your delivery city."*
  - re-validate on the server at order creation. UI checks are not enough.
- **Lahore delivery slots** (required when the cart has perishables):
  - Morning: 7:00 AM - 10:00 AM
  - Evening: 5:00 PM - 8:00 PM
  - Each slot has an order cut-off time and a capacity limit, stored in `delivery_slots`.
- **Lahore address form:** area/sector/phase, street, house number, landmark, phone in
  `+92 3XX XXXXXXX` format. Do not depend on postal codes.
- **Payments:**
  1. Cash on Delivery (default)
  2. Bank transfer / Raast, with TODO bank details and optional receipt upload
  - Card and mobile-wallet options are not exposed at launch; gateway code remains dormant.
  - Bank transfer orders stay `pending_payment` until verified by an admin.
  - Charge a flat PKR 300 delivery fee on every order, in all supported cities. Store the integer
    in `src/config/site.ts`; recompute it with the subtotal on the server, never from client input.
- **WhatsApp:** every order confirmation also goes to WhatsApp. Provide a "Order on WhatsApp"
  button for bulk and gift orders.
- **Replacement policy:** perishables damaged or warm on arrival get a replacement. Spell the
  claim window (for example, report within a stated number of hours with a photo) in the
  footer and on the order confirmation.

## 9. Technical standards

- **Stack:** Next.js (App Router), TypeScript `strict: true`, Tailwind CSS, Supabase
  (Postgres, Auth, Storage), Vercel.
- **Security:**
  - `SUPABASE_SECRET_KEY` only in server-only code. Never in client code or any
    `NEXT_PUBLIC_` variable. Do not use the legacy `SUPABASE_SERVICE_ROLE_KEY` name.
  - RLS enabled on every table, including `products`, `product_variants`, `batches`, `orders`,
    `order_items`, `addresses`, `delivery_slots`, `payments`. Public read only where needed
    (catalog). Orders readable only by their owner or admins.
  - Never trust prices, totals, or shipping fees from the client. Recompute on the server
    from the database.
  - Validate all inputs with Zod on the server. Rate-limit checkout and add bot protection.
  - Payment webhooks: verify signatures and make handlers idempotent.
- **Atomic ordering:** create the order, order items, and stock decrements in one Postgres RPC
  function so limited batches never oversell. `order_items` snapshot name, size, and unit
  price at purchase time.
- **Batch-aware stock:** stock lives on `batches` (with production/harvest date and expiry).
  Allocate first-expiry-first-out. Never sell a perishable batch past its consume-by date.
- **Guest checkout** is allowed (COD customers often do not want accounts). Account creation
  is optional after the order.
- **Performance and SEO:** `next/image` for all photos, ISR with tag revalidation when stock
  or price changes, `Product` JSON-LD on product pages, mobile Lighthouse target 90+.
- **Accessibility:** semantic HTML, visible focus rings (`honey-gold` 2px outline with offset),
  alt text on all images, form errors announced to screen readers. Use logical CSS properties
  (`ms-`, `me-`, `ps-`, `pe-`) so Urdu/RTL can be added later without a rewrite.

## 10. Compliance and footer (non-negotiable)

Every page footer shows: Dairi's **Punjab Food Authority (PFA) license number** (read from
config, never hard-coded or invented), Lahore dispatch hub phone/WhatsApp, allergen and storage
notices, and the perishable replacement policy. If the license number is not yet set, render a
visible build-time warning in development rather than shipping an empty footer.

## 11. Quick checklist before finishing any task

- [ ] Colors come from tokens and every text/background pair passes 4.5:1
- [ ] Prices formatted `PKR X,XXX`
- [ ] Perishables flagged Lahore-only everywhere they appear, and enforced on the server
- [ ] Batch date, shelf life, and storage shown for each product
- [ ] Honey infant warning present
- [ ] Mobile layout checked at 390px
- [ ] Footer has PFA license, hub contact, notices, policies
- [ ] No service-role key in client code; RLS on every table
