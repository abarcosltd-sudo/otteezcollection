# Otteez Collections

A working Next.js 15 build of the Otteez Collections app, implementing all 14
screens from the design in the **Organic** visual direction (cream / terracotta
/ sage, Caprasimo + Figtree).

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Best viewed narrow (it's a mobile-first
layout, centered as a column on wider screens — resize your browser down or
open dev tools' device toolbar for the full effect).

## What's real vs. stubbed, relative to the architecture blueprint

This is a **functional MVP built against local mock data**, structured so the
full blueprint (Firestore, React Query, Firebase Auth, Framer Motion) can be
layered in without restructuring anything:

| Layer | This build | Blueprint / next step |
|---|---|---|
| Data | `lib/data.ts` — sync mock products/orders/blog/content, shaped exactly like the future Firestore reads (`getFeaturedProducts()`, `getProductBySlug()`, etc.) | Swap each function's body for a `repositories/*.repository.ts` Firestore query. Calling code doesn't change. |
| Cart / Wishlist | Zustand, persisted to `localStorage` | Add a Firestore mirror write behind the same store actions once Firebase Auth is wired in |
| Auth | None — Account page shows a fixed demo profile | Add `(auth)/login`, `(auth)/register`, Firebase Auth, and `middleware.ts` gating `/checkout` and `/account` |
| Server data fetching | Plain server components reading `lib/data.ts` directly | Swap for React Query + the caching/pagination/optimistic-update strategy from the blueprint's Task 7 once reads are async |
| Order Tracking | Static mock order, re-rendered on load | Blueprint flags this as the one screen needing a realtime `onSnapshot` listener — wire that in once orders live in Firestore |
| Animation | CSS transitions + a couple of small React state transitions (add-to-cart flash, accordion, tab active-state) | Layer in Framer Motion for the shared-element product-image transition and page-level choreography from Task 9 |
| Images | Solid gradient placeholder blocks (no real product photography was in the design) | Swap for real photography through `next/image` with blur placeholders once assets exist |

## What's implemented

- **Navigation:** persistent bottom tab bar (Home / Shop / Wishlist / Cart /
  Account) with live badge counts, back-bar for everything else.
- **Home:** hero, category chips, Featured / New Arrivals / Best Sellers
  rails, promo/coupon banner, newsletter signup.
- **Catalogue:** category filter (synced to the URL), a cycling sort control,
  empty state.
- **Search:** debounce-free live filtering, recent/trending chips.
- **Product Detail:** color swatches, size selector + size guide bottom
  sheet, add-to-cart / wishlist toggle, reviews with photos, related products.
- **Cart:** quantity steppers, remove, coupon code, subtotal/discount/total,
  empty state.
- **Checkout:** 3-step (Address → Payment → Confirm) with a step indicator,
  and a success state that clears the cart.
- **Account:** profile header, recent orders (tap through to tracking),
  settings links.
- **Order Tracking:** vertical stepper reflecting order status.
- **Wishlist:** grid + empty state.
- **Blog:** index with featured post + list, individual post pages.
- **About / Contact / FAQ / Policies:** static content pages matching the
  design, including a working (client-only) contact form and tabbed policies.

## Folder structure

Follows the blueprint from the architecture doc: `app/` (route groups for
shop / checkout, plus top-level marketing routes), `components/` (by
domain), `lib/` (data + formatting utilities), `store/` (Zustand), `types/`.
See the architecture document for the full folder-by-folder rationale.

## Note on this environment

This project was written without network access, so dependencies have
**not been installed or build-verified** here — `npm install` will pull
real packages the first time you run it locally. The code was written and
manually reviewed for Next.js 15 conventions (e.g. async route `params`),
but give it a `npm run build` once installed to catch anything a linter
would.
