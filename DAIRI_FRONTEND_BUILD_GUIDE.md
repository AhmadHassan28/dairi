# Dairi Frontend Build Guide

Contents: (1) common elements across the reference websites, (2) the complete frontend file
structure, (3) step-by-step prompts for a coding agent, (4) tips for working with the agent.

---

## 1. Common elements across the reference websites

Cakes & Bakes, Yay, Snap and Sugreve all run on the same ordering-site pattern. These are the
parts every one of them has, and what Dairi should do with each.

| # | Element | What the references do | What Dairi does |
|---|---|---|---|
| 1 | Location / delivery picker | Top-left of header: "Pick-Up from" or "Delivery to", address, ETA | City selector in the header. Controls whether cream and butter are orderable |
| 2 | Brand-colored header | One saturated color, logo centered or left | `pail-blue` header, logo, search, account, cart |
| 3 | Search | Icon or field in header, floating search button on Snap | Search field in header, icon on mobile |
| 4 | Account and cart icons | Cart with item-count badge | Same, cart opens a side drawer |
| 5 | Category navigation | Pill tabs (Yay), tab bar with active highlight (Snap), Categories dropdown (C&B) | Categories dropdown plus a pill row on mobile, active pill inverted |
| 6 | Contact row | Phone and email under the header (C&B) | Phone and WhatsApp |
| 7 | Hero / promo banner | Full-width rounded banner image | Rounded banner with one CTA |
| 8 | Shop by Category | Image cards with colored label, carousel with arrows | 4 large category cards (only four categories, so no carousel needed) |
| 9 | Product card | Photo, name, price, Add to Cart, heart icon | Photo, name, size chips, price, shipping badge, Add to Cart |
| 10 | Deals / featured sections | "Deals", "Live Kitchen", "Best Sellers" | "Lahore Fresh Today", "Available in 4 Cities" |
| 11 | WhatsApp custom-order banner | Cake customization banner with WhatsApp number | Bulk and gifting orders on WhatsApp |
| 12 | Floating buttons | Back-to-top, search (Snap) | Back-to-top plus WhatsApp chat button |
| 13 | Footer | Logo, phone, email, address, timings, social icons, app badges, policy links, "Powered by" | Logo, PFA license, hub contact, timings, social, policy links, storage and allergen notice |
| 14 | Rounded cards and pill buttons | 12-20px radius everywhere | Same, tokens in SKILL.md |
| 15 | Sign In / Register | Button in header | Optional. Guest checkout is the default |

Dairi-only additions the references don't have: cold-chain notice strip, batch details panel,
infant honey warning, delivery slot picker, Lahore-only badges and the mixed-cart conflict
notice.

---

## 2. Complete frontend file structure

Next.js App Router, TypeScript strict, Tailwind, Supabase. Root `SKILL.md` (the brand skill)
sits in the repo and is referenced from `AGENTS.md` (or `CLAUDE.md`).

```
dairi/
├─ AGENTS.md                      # tells the coding agent to read SKILL.md first
├─ SKILL.md                       # your brand + business rules skill
├─ .env.example                   # NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY,
│                                 # SUPABASE_SERVICE_ROLE_KEY (server only), gateway keys
├─ next.config.ts
├─ tailwind.config.ts             # design tokens from SKILL.md
├─ tsconfig.json                  # strict: true
├─ middleware.ts                  # city cookie default, auth session refresh
├─ public/
│  ├─ images/                     # hero, category, placeholder product photos
│  ├─ icons/                      # favicon, payment logos, app icons
│  └─ og/                         # social share images
├─ supabase/
│  ├─ migrations/                 # tables, RLS policies, RPC create_order
│  └─ seed.sql                    # categories, products, variants, batches, slots
└─ src/
   ├─ app/
   │  ├─ layout.tsx               # fonts, header, footer, providers
   │  ├─ globals.css
   │  ├─ page.tsx                 # home
   │  ├─ loading.tsx
   │  ├─ error.tsx
   │  ├─ not-found.tsx
   │  ├─ sitemap.ts
   │  ├─ robots.ts
   │  ├─ category/[slug]/page.tsx # cream, butter, ghee, honey listings
   │  ├─ product/[slug]/page.tsx  # product detail
   │  ├─ search/page.tsx
   │  ├─ cart/page.tsx            # full cart page (drawer is the main cart UI)
   │  ├─ checkout/
   │  │  ├─ page.tsx
   │  │  └─ success/[orderId]/page.tsx
   │  ├─ track-order/page.tsx     # order number + phone lookup
   │  ├─ account/
   │  │  ├─ page.tsx
   │  │  ├─ orders/page.tsx
   │  │  ├─ orders/[id]/page.tsx
   │  │  └─ addresses/page.tsx
   │  ├─ (auth)/login/page.tsx
   │  ├─ (content)/
   │  │  ├─ about/page.tsx
   │  │  ├─ how-we-keep-it-fresh/page.tsx   # cold-chain explainer
   │  │  ├─ faq/page.tsx
   │  │  ├─ contact/page.tsx
   │  │  └─ policies/[slug]/page.tsx        # terms, privacy, delivery, replacement
   │  ├─ api/
   │  │  ├─ webhooks/safepay/route.ts
   │  │  ├─ webhooks/payfast/route.ts
   │  │  └─ receipt-upload/route.ts
   │  └─ admin/                   # phase 2: orders, products, batches, slots
   ├─ components/
   │  ├─ layout/
   │  │  ├─ TopNotice.tsx         # Lahore perishables; four-city ghee and honey delivery
   │  │  ├─ Header.tsx
   │  │  ├─ CitySelector.tsx
   │  │  ├─ SearchBar.tsx
   │  │  ├─ CategoryNav.tsx
   │  │  ├─ MobileMenu.tsx
   │  │  ├─ Footer.tsx
   │  │  └─ FloatingActions.tsx   # back-to-top + WhatsApp
   │  ├─ home/
   │  │  ├─ Hero.tsx
   │  │  ├─ CategoryGrid.tsx
   │  │  ├─ ProductRail.tsx
   │  │  ├─ ColdChainStrip.tsx
   │  │  ├─ BatchProof.tsx
   │  │  └─ WhatsAppBanner.tsx
   │  ├─ product/
   │  │  ├─ ProductCard.tsx
   │  │  ├─ ProductGrid.tsx
   │  │  ├─ ProductGallery.tsx
   │  │  ├─ SizeSelector.tsx
   │  │  ├─ PriceTag.tsx
   │  │  ├─ ShippingBadge.tsx     # "Lahore only" / "Available in 4 cities"
   │  │  ├─ BatchInfoPanel.tsx
   │  │  ├─ InfantWarning.tsx
   │  │  └─ AddToCartButton.tsx
   │  ├─ cart/
   │  │  ├─ CartDrawer.tsx
   │  │  ├─ CartLine.tsx
   │  │  ├─ CartSummary.tsx
   │  │  └─ PerishableConflictNotice.tsx
   │  ├─ checkout/
   │  │  ├─ CheckoutForm.tsx
   │  │  ├─ AddressFields.tsx
   │  │  ├─ DeliverySlotPicker.tsx
   │  │  ├─ PaymentMethodSelector.tsx
   │  │  ├─ BankTransferDetails.tsx
   │  │  ├─ ReceiptUpload.tsx
   │  │  └─ OrderSummary.tsx
   │  └─ ui/                      # Button, Chip, Badge, Input, Select, Dialog, Sheet,
   │                              # Skeleton, Toast, Ribbon, Accordion, Spinner
   ├─ lib/
   │  ├─ supabase/{client.ts,server.ts,admin.ts}   # admin.ts is server-only
   │  ├─ queries/{products.ts,orders.ts,slots.ts}
   │  ├─ validation/{checkout.ts,address.ts}       # Zod schemas
   │  ├─ format.ts                # formatPKR, formatDate, formatPhone
   │  ├─ delivery.ts              # canShipToCity, getBlockedItems
   │  └─ cn.ts
   ├─ store/
   │  ├─ cart.ts                  # Zustand + persist
   │  └─ location.ts              # selected city (synced to cookie)
   ├─ hooks/                      # useCart, useCity, useMediaQuery
   ├─ config/
   │  ├─ site.ts                  # name, phones, WhatsApp, PFA license (from env), socials
   │  ├─ cities.ts                # LAHORE + other supported cities
   │  └─ navigation.ts            # categories, footer links
   ├─ data/mock/                  # mock products and batches used before Supabase
   └─ types/{product.ts,cart.ts,order.ts,database.ts}
```

---

## 3. Step-by-step prompts for the coding agent

How to use these: paste one prompt at a time, in order. Let the agent finish, run the app,
check it yourself, commit, then move on. Each prompt ends with "Done when" so you can verify.

### Prompt 0. Project setup

```
Create a new Next.js project (App Router, TypeScript with strict: true, Tailwind CSS, ESLint,
src/ directory). Install: zustand, zod, clsx, tailwind-merge, lucide-react,
@supabase/supabase-js, @supabase/ssr.

Create the folder structure from DAIRI_FRONTEND_BUILD_GUIDE.md section 2, with empty
placeholder files where needed. Add an AGENTS.md that says: "Before any UI, copy, or data
work, read SKILL.md in the repo root and follow it. SKILL.md wins over generic defaults."
Copy my SKILL.md to the repo root. Add .env.example with the variables listed in the guide
(never real secrets).

Done when: `npm run dev` shows a blank home page, `npm run build` passes, and the folder tree
matches the guide.
```

### Prompt 1. Design tokens, fonts, base UI components

```
Read SKILL.md sections 2, 3 and 4. Set up:
1. Tailwind theme with the exact color tokens from SKILL.md (pail-blue, honey-gold,
   ghee-amber, vanilla-cream, canvas, ink, ink-muted, meadow-green, butter-tint, danger).
2. Fonts via next/font: Fraunces (display) and Poppins (UI). Apply in layout.tsx.
3. Base components in src/components/ui: Button (primary blue, secondary outline, gold
   accent with dark text), Chip, Badge (amber outline, green), Input, Select, Sheet, Dialog,
   Skeleton, Toast, Ribbon (folded-tab category label), Accordion.
4. A temporary /styleguide page showing every component and every color token with its
   contrast ratio against white and ink.

Rules: no raw hex in components, pill buttons, 16px card radius, visible focus ring in
honey-gold, minimum 44px tap targets. Every text/background pair must pass 4.5:1.

Done when: /styleguide renders cleanly at 390px and 1440px and no pair fails contrast.
```

### Prompt 2. Types, mock data, helpers

```
Read SKILL.md sections 7 and 8. Create:
1. types in src/types: Product, ProductVariant, Batch, CartItem, Order, DeliverySlot.
   Supported cities are Lahore, Islamabad, Rawalpindi, Karachi (configured in
   src/config/cities.ts); reject all other cities. Cream and Butter are Lahore-only; ghee and
   both honeys are available in all four cities. Each product has fulfillmentZone:
   'lahore_cold_chain' | 'nationwide'. Derive isPerishable from it. Batch has
   productionOrHarvestDate, batchCode, expiresAt, storageNote.
2. src/data/mock: 4 categories and exactly 5 products: Fresh Cream (250g, 500g), Butter
   (Unsalted / Lightly Salted option, each 250g and 500g at the same prices), Pure Desi Ghee
   (500g, 1kg), Sidr Honey (250g, 500g, 1kg), Wildflower Honey (250g, 500g, 1kg). Use
   integer PKR demo prices and demo batch records; replace prices before launch.
   Use placeholder images from /public/images.
3. src/lib/format.ts: formatPKR(1250) -> "PKR 1,250", formatDate, formatPhone for +92.
4. src/lib/delivery.ts: canShipToCity(item, city) and getBlockedItems(cart, city).
5. src/config/site.ts: brand name, phone, WhatsApp, PFA license read from
   process.env.NEXT_PUBLIC_PFA_LICENSE (warn in dev if missing, never invent one).
6. Unit tests for formatPKR and getBlockedItems.

Done when: tests pass and tsc has no errors.
```

### Prompt 3. Layout shell (the shared parts of every page)

```
Read SKILL.md section 5. Build the shared layout:
- TopNotice: Fresh dairy delivery in Lahore; ghee and honey delivery in Lahore, Islamabad,
  Rawalpindi and Karachi only. Do not imply delivery outside these cities.
- Header (sticky): row 1 in pail-blue with CitySelector (left), centered logo, SearchBar,
  account and cart icon with count badge; row 2 in white with Categories dropdown, phone,
  WhatsApp link. On mobile collapse to logo, city chip, cart, hamburger.
- CitySelector: dialog/popover, default Lahore, stores choice in the location store and a
  cookie. When a non-Lahore city is chosen show "Cold-chain items unavailable here".
- CategoryNav: pill tabs, active pill inverted, horizontally scrollable on mobile with no
  clipped or wrapped last item.
- MobileMenu (Sheet).
- Footer: rounded pail-blue container with logo, PFA license, hub phone/WhatsApp, timings,
  social icons, policy links, storage and allergen notice, replacement policy summary.
- FloatingActions: back-to-top and WhatsApp buttons, bottom-right.
Wire all into app/layout.tsx.

Done when: the shell looks right at 390px, 768px, 1440px, keyboard navigation works, and the
footer shows the PFA license on every page.
```

### Prompt 4. Home page

```
Build app/page.tsx using components in src/components/home, in this order: Hero (rounded
banner, one CTA "Order Fresh Today"), CategoryGrid (4 large photo cards with Ribbon labels;
2x2 on mobile), ProductRail "Lahore Fresh Today" (cream and butter, show batch date),
ProductRail "Nationwide Favourites" (ghee and honey), ColdChainStrip on vanilla-cream
explaining 2-4 C delivery, BatchProof (harvest region, batch codes, lab report link
placeholders), WhatsAppBanner for bulk and gift orders. Use mock data. Use next/image with
proper sizes. Alternate canvas and vanilla-cream section backgrounds.

Done when: the home page matches the section order, loads with no layout shift, and all
sections are readable at 390px.
```

### Prompt 5. Product card and category pages

```
Build ProductCard and ProductGrid, then app/category/[slug]/page.tsx and app/search/page.tsx.
ProductCard: photo (consistent crop), name, SizeSelector chips, PriceTag, ShippingBadge
(amber outline "Lahore only" or green "Available in 4 cities"), AddToCartButton. When the selected
city is not Lahore, perishable cards stay visible but the button becomes disabled with the
text "Lahore only". Category page: heading, short description, sort (price, newest), grid,
skeleton loading state, empty state. generateStaticParams for the 4 categories.

Done when: switching the city in the header immediately changes the state of cream and butter
cards, and the grid is 2 columns on mobile and 4 on desktop.
```

### Prompt 6. Product detail page

```
Build app/product/[slug]/page.tsx. Include ProductGallery, SizeSelector, PriceTag,
ShippingBadge, a "Check delivery" row using the selected city, BatchInfoPanel on butter-tint
(production/harvest date, batch code, shelf life, storage), InfantWarning on all honey
products ("Do not feed honey to infants under 12 months"), a short description, an accordion
for storage and ingredients, and a sticky Add to Cart bar on mobile. Add Product JSON-LD and
generateMetadata. Do not make health claims in any copy.

Done when: every product page shows batch details, honey pages show the warning, and the
mobile sticky bar never covers the footer content.
```

### Prompt 7. Cart store, drawer, and the mixed-cart rule

```
Build store/cart.ts (Zustand with persist: add, remove, update quantity, clear) and the cart
UI: CartDrawer, CartLine, CartSummary, and app/cart/page.tsx. Implement the mixed-cart
guardrail from SKILL.md section 8: if the cart has any lahore_cold_chain item and the city
is not Lahore, grey those lines with a "Lahore only" badge, show PerishableConflictNotice with
the exact notice text from SKILL.md and two buttons ("Remove perishable items" and "Deliver
in Lahore"), and disable the Checkout button. Show subtotal in PKR. Add a free-delivery
progress bar only if I provide a threshold (leave a config value, off by default).

Done when: manually testing cream + ghee in cart, then switching city to another city, shows
the blocked state, and each button resolves it correctly.
```

### Prompt 8. Checkout UI

```
Build app/checkout/page.tsx with: contact (name, phone +92 format), AddressFields (city,
area/sector/phase, street, house number, landmark, notes), DeliverySlotPicker (shown only if
the cart has perishables; Morning 7:00-10:00 AM, Evening 5:00-8:00 PM; disable slots past
cut-off; demo cut-offs and capacity), PaymentMethodSelector (COD default, Bank Transfer/Raast
with TODO BankTransferDetails and optional stub ReceiptUpload). Do not expose card or wallet
options; gateway code remains dormant. OrderSummary shows the configured flat PKR 300 delivery
fee separately and totals subtotal + fee. Use react-hook-form-free controlled
state or plain forms with Zod schemas from src/lib/validation. Re-run the perishable/city
check before submit. Submitting for now calls a mock function that returns an order id and
redirects to /checkout/success/[orderId].

Done when: validation errors are clear and announced to screen readers, the page works at
390px, and a non-Lahore city with perishables cannot be submitted.
```

### Prompt 9. Success, tracking, and account pages

```
Build checkout/success/[orderId] (order summary with separately displayed configured PKR 300
delivery fee and total, delivery slot, payment instructions for bank
transfer, WhatsApp share/confirm button), track-order (order number + phone), and the account
pages (orders list, order detail, saved addresses). Use mock data. Guest checkout must work
without an account.

Done when: all pages render with mock data and have empty and loading states.
```

### Prompt 10. Content and policy pages

```
Create about, how-we-keep-it-fresh (cold chain explainer with a simple diagram), faq, contact
(phone, WhatsApp, hub address placeholder, form), and policies/[slug] for terms, privacy,
delivery, and replacement. Use placeholder text clearly marked TODO where I must supply
legal or factual details. Do not invent certifications, lab results, or license numbers.

Done when: footer links all resolve and every TODO is listed in a TODO.md file.
```

### Prompt 11. Connect Supabase

```
Create Supabase migrations for: categories, products, product_variants, batches, addresses,
delivery_slots, orders, order_items, payments. Enable RLS on every table with policies:
public read for catalog tables; orders readable only by owner or admin; no direct client
writes to orders. Write a Postgres RPC create_order that, in one transaction, validates the
cart server-side, recomputes prices and the configured delivery fee, rejects perishable items
outside Lahore and every unsupported city, allocates stock from batches first-expiry-first-out, inserts order and order_items
with price snapshots, and returns the order id. Replace mock data with queries in
src/lib/queries. Keep the service role key in server-only code (lib/supabase/admin.ts).

Done when: ordering the last unit twice in parallel only succeeds once, and RLS blocks reading
another user's order.
```

### Prompt 12. Payments and receipts

```
For later activation only, implement /api/webhooks/safepay and /api/webhooks/payfast with
signature verification and idempotent handling (a repeated webhook must not double-process).
Gateway options are not exposed at launch (COD and Bank Transfer/Raast only). Implement
/api/receipt-upload storing images in a private Supabase Storage bucket linked to the order.
Bank transfer and COD orders stay in the right statuses (pending_payment, confirmed). Never
trust amounts from the client.

Done when: replaying the same webhook twice changes the order only once.
```

### Prompt 13. SEO, performance, accessibility, QA

```
Add sitemap.ts, robots.ts, metadata and Open Graph images, and Product/Organization JSON-LD.
Run Lighthouse on home, category, product, and checkout at mobile size and fix anything under
90. Run an accessibility pass (keyboard flow, focus order, labels, alt text, contrast).
Verify all checklist items at the end of SKILL.md. Report anything you could not verify.

Done when: you give me a short list of what passed, what failed, and what you fixed.
```

### Optional Prompt 14. Admin and Urdu (phase 2)

```
Admin: protected /admin with orders list and status update, product and batch management,
delivery slot capacity. Urdu: add a language toggle, RTL support using logical Tailwind
classes, Noto Nastaliq Urdu for Urdu text, and translated nav, cart, and checkout strings.
```

---

## 4. Tips for working with the agent

- **Plan before code.** For each prompt, ask the agent to give a short plan first, then
  approve it.
- **One prompt, one commit.** If a step goes wrong you can roll back cleanly.
- **Mock first, database later.** Get the whole experience working on mock data (prompts 1-10)
  before Supabase. It is far easier to fix design problems before the schema exists.
- **Show it screenshots.** Paste your Cakes & Bakes screenshots into the agent for prompts
  3-5 and say "match this structure, using Dairi tokens, not these colors".
- **Review prompt after each step:**
  `Review what you just built against SKILL.md. List any rule you broke, any contrast pair
  under 4.5:1, and any hard-coded hex or price. Fix them.`
- **Never paste secrets** into the chat. Use `.env.local`.
- **Things only you can supply:** PFA license number, hub address and phone, bank/Raast
  details, real photos, real batch data, legal policy text, delivery fee and free-delivery
  threshold.
