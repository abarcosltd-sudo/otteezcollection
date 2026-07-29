# Otteez Collections

A working Next.js 15 storefront for Otteez Collections, in the **Organic**
visual direction (cream / terracotta / sage, Caprasimo + Figtree).

Responsive from 375px to wide desktop: a persistent site header with a shop
mega-menu and a mobile drawer, full-width editorial sections, multi-column
product grids, a filterable catalogue with a desktop sidebar, two-column
product and checkout pages, and a full site footer.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Design system

Tokens live in `tailwind.config.ts` and base styles in `app/globals.css`:

- **Colour** — every colour resolves through a CSS variable holding RGB
  channels (`rgb(var(--x) / <alpha-value>)`), so `bg-surface/60` still works
  while the whole palette swaps on the `dark` class. Full tonal ramps
  (`terracotta`, `sage`, `ink` at 50–900) plus `canvas` / `surface` / `sand`.
- **Dark mode** — class-based, three-way toggle (light / dark / system) with an
  inline boot script so there's no flash. The `ink` ramp inverts, but the
  `invert` pair (footer, announcement bar, dark panels) deliberately does not —
  a dark slab stays a dark slab instead of flipping to a light one. `scrim` is
  pinned dark in both themes so modal backdrops never invert to white, and
  `invert-accent` is fixed for accents that sit on those slabs.
- **Glass** — `.glass` / `.glass-strong` (translucent fill, backdrop blur +
  saturate, hairline border, inner highlight) behind an `@supports` guard, used
  on the header, dropdown, drawers, dialogs, toasts and floating chips.
- **Type** — a fluid display scale (`text-display`, `text-headline`,
  `text-title`) on top of a 16px body baseline.
- **Layout** — the `.shell` class is the single horizontal rhythm every
  section aligns to (max 84rem, responsive gutters).
- **Primitives** — `Button`/`ButtonLink`, `SectionHeading`, `PageHeader`,
  `Breadcrumbs`, `EmptyState`, `RatingStars`, `Accordion`.

- **Motion** — `app/template.tsx` gives every route an enter animation,
  `<Reveal>` fades sections in on scroll via IntersectionObserver, and a
  `prefers-reduced-motion` block neutralises all of it (reveals force back to
  visible so content can never be stranded invisible).

### Optimistic updates

Cart and wishlist writes paint immediately, then confirm through
`lib/persistence.ts`; if the write rejects, the store restores the pre-change
snapshot and the caller raises an error toast. The rollback path is real, not
decorative — set `NEXT_PUBLIC_SYNC_FAILURE_RATE=1` to force every write to fail
and watch the badge revert. Successful adds toast with an **Undo** action.

Both stores persist to `localStorage`, which only rehydrates on the client, so
`lib/hydration.ts` gates the cart badge, cart page, wishlist and checkout behind
a hydration flag rather than flashing empty states at returning customers.

### Product imagery

No product photography exists for this catalogue yet, so `lib/imagery.ts` +
`components/product/ProductImage.tsx` generate a deterministic art plate per
product: a tonal gradient derived from the product's own first colourway,
organic decorative shapes seeded from its slug, and a line-art motif for its
category. `EditorialImage` is the motif-free variant for blog and about
surfaces.

Plate colours are emitted twice: as SVG presentation attributes (light-theme
fallback) and, where `color-mix()` is supported, as CSS that re-mixes the
product's own `--tone` against the live theme tokens — so the art darkens with
the page instead of staying cream in dark mode.

When real photography arrives, swap `ProductImage`'s internals for `next/image`
and delete `lib/imagery.ts` — no caller changes.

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
| Images | Generated art plates per product (see Design system above) | Swap `ProductImage` internals for real photography through `next/image` with blur placeholders once assets exist |

## What's implemented

- **Navigation:** sticky site header with a shop mega-menu, inline search,
  live cart/wishlist badges, and a mobile drawer; breadcrumbs on interior
  pages; a full footer with link columns, newsletter and payment methods.
- **Home:** editorial hero built from real catalogue items, value-prop strip,
  category tiles, Featured / New Arrivals / Best Sellers grids, coupon band,
  brand story, journal preview, newsletter section.
- **Catalogue:** desktop filter sidebar and mobile filter drawer (category
  synced to the URL, price bands, collections), sort control, live result
  count, empty state.
- **Search:** live filtering with the query synced to the URL, recent and
  trending suggestions.
- **Product Detail:** two-column gallery + buy box, colour swatches, size
  selector with size-guide dialog, quantity stepper, add-to-cart / wishlist,
  detail accordions, review summary, related products.
- **Cart:** line items with thumbnails, quantity steppers, coupon validation,
  sticky summary with free-delivery progress, empty state.
- **Checkout:** 3-step (Address → Payment → Confirm) with a step indicator and
  a persistent order summary, plus a success state that clears the cart.
- **Account:** profile card with order stats, account nav, recent orders.
- **Order Tracking:** delivery timeline, address, itemised order panel.
- **Wishlist:** grid + empty state.
- **Blog:** index with a featured lead post, article pages with prose styling.
- **About / Contact / FAQ / Policies:** full content pages, a working
  (client-only) contact form, and tabbed policies.

Cart maths lives in one place (`lib/cart.ts`) and is shared by the cart page,
checkout, and the summary panel.

## Folder structure

Follows the blueprint from the architecture doc: `app/` (route groups for
shop / checkout, plus top-level marketing routes), `components/` (by
domain), `lib/` (data + formatting utilities), `store/` (Zustand), `types/`.
See the architecture document for the full folder-by-folder rationale.

## Build status

`npm run build` passes clean — 31 routes, all statically prerendered.
