# Nova iPhone Store — plan.md

## 1) Objectives
- Deliver a premium, futuristic demo e-commerce SPA for iPhone sales that feels “expensive” (Apple/Tesla/fintech).
- Provide a real backend (FastAPI + MongoDB) with scalable product data model + filtering/search endpoints.
- Implement core commerce demo flows: browse catalog → filter/search → open product → WhatsApp consult with prefilled message.
- Showcase advanced but smooth motion: R3F hero 3D iPhone + scroll/hover microinteractions (Framer Motion/GSAP/CSS 3D), mobile-first.
- Keep configuration editable (WhatsApp number, business info, socials) from a single config file.

## 2) Implementation Steps

### Phase 1 — Core flow build (no POC needed)
**Goal:** prove the core workflow works end-to-end with real backend + filters + product pages + WhatsApp deep links.
- Repo structure: `/backend` (FastAPI) + `/frontend` (React SPA).
- Backend (FastAPI + Motor):
  - Mongo connection, settings via env.
  - `Product` schema: model, slug, capacity, color, condition, batteryHealth, priceUSD/ARS, availability, warrantyMonths, images[], tags, specs.
  - Seed 12+ products (provided list) on startup/dev command.
  - Endpoints:
    - `GET /products` with query filters (model/capacity/condition/color/priceRange/availability) + `q` search + pagination.
    - `GET /products/{slug}`
    - (Optional for demo) `POST/PUT/DELETE /products` behind simple dev flag.
- Frontend foundations:
  - Tailwind + shadcn/ui + lucide-react, global theme tokens (dark, glass, electric blue/violet accents).
  - React Router routes: `/`, `/catalogo`, `/producto/:slug`, `/comparador`, `/financiacion`, `/garantia`, `/contacto`.
  - App shell: sticky header (transparent → blurred on scroll), elegant mobile menu, footer, floating WhatsApp button.
  - Config file: WhatsApp placeholder number + Instagram + hours + location.
- Core pages (functional, minimal styling pass):
  - Catalog: filters + search + grid + availability badges.
  - Product detail: gallery, specs, benefits, related products.
  - WhatsApp deep link generator with product-aware auto-message.

**User stories (Phase 1)**
1. As a visitor, I can open the catalog and see at least 12 products loaded from the backend.
2. As a visitor, I can filter by model/capacity/condition/color/price/availability and see results update correctly.
3. As a visitor, I can search by text (e.g., “Pro Max”, “256”) and get matching products.
4. As a visitor, I can open a product detail page by clicking a card.
5. As a visitor, I can tap “Consultar por WhatsApp” and it opens WhatsApp with a prefilled product message.

---

### Phase 2 — V1 premium UX (design + motion + 3D hero)
**Goal:** transform the working core into a cinematic premium demo with smooth performance on mobile.
- Design system pass:
  - Define color palette (deep blacks/graphite + white/silver + electric blue/violet), glass cards, borders, shadows.
  - Typography scale + spacing; reusable components (Section, GlassCard, Badge, CTAButton).
- Home page build (cinematic):
  - Hero: R3F iPhone floating (soft rotation, glow, reflections), headline/subtitle, CTAs, microcards.
  - Stats counters: “+500 equipos vendidos”, “4.9 satisfacción”, “Garantía incluida”.
  - Scroll experience section: layered iPhone breakdown on scroll (GSAP ScrollTrigger + CSS 3D layers as fallback).
  - Benefits grid with hover 3D + glow.
  - Video/reel placeholder block.
  - Testimonials + FAQ accordion.
  - Contact preview CTA.
- Catalog V1 polish:
  - Premium filter UI (mobile drawer), skeleton loading, empty states.
  - Product cards: real image + subtle tilt/parallax; quick WhatsApp CTA.
- Product page V1 polish:
  - Image gallery, specs table, FAQ, related products carousel.
  - Availability/reservation messaging.
- Comparator page:
  - Responsive compare table for 5 models, “recommended for” row.
- Financing + Warranty + Contact pages:
  - Clear blocks + single primary WhatsApp CTA.

**User stories (Phase 2)**
1. As a visitor, I land on a cinematic homepage with a 3D iPhone hero that doesn’t block text on mobile.
2. As a visitor, scrolling triggers smooth section transitions and the iPhone layer-explainer animation.
3. As a visitor, I can browse the catalog comfortably on mobile using a filter drawer and big tap targets.
4. As a visitor, I can compare 5 iPhone models in a responsive table without horizontal frustration.
5. As a visitor, I can reach contact info quickly and WhatsApp is accessible from any route via a floating button.

---

### Phase 3 — Hardening, performance, and demo readiness
**Goal:** ensure smoothness, consistency, and stability for video demos and live pitching.
- Performance:
  - R3F optimizations (reduced poly/lighting, DPR cap, lazy load, fallback static hero on low-end).
  - Image optimization (responsive sizes, lazy loading).
  - Reduce motion option; ensure 60fps-ish on mobile.
- Data/UX robustness:
  - Validate filter combinations; consistent sorting (featured/price).
  - Better empty/no-results UX with “clear filters”.
  - Error states for backend offline.
- Backend hardening:
  - Indexes for common filters + text search.
  - Pagination defaults and max limits.
- SEO/demo polish:
  - Nice meta tags per route (SPA), share cards (optional).
  - Final copy refinement (Spanish), consistency across pages.

**User stories (Phase 3)**
1. As a mobile visitor, the 3D hero loads fast and degrades gracefully if the device is weak.
2. As a visitor, I always understand why a product is unavailable (Disponible/Reservado/Vendido).
3. As a visitor, I never get stuck on empty results; I can clear filters and recover quickly.
4. As a visitor, page transitions feel consistent and premium across all routes.
5. As the site owner, I can tweak WhatsApp number and business info in one config file and see it update everywhere.

---

### Phase 4 — Optional expansion (after approval)
- Simple admin panel (protected) for product CRUD.
- Upload pipeline for product images (S3-like) + CDN.
- Analytics events for demo (CTA clicks, filter usage).

**User stories (Phase 4)**
1. As an admin, I can add/edit products without redeploying.
2. As an admin, I can upload product images and see them optimized.
3. As an owner, I can track CTA clicks and top products.
4. As an owner, I can mark products as Reservado/Vendido instantly.
5. As an admin, I can manage featured products shown on the homepage.

## 3) Next Actions
1. Create monorepo scaffolding (frontend+backend) + env templates.
2. Implement backend models + seed script + `GET /products` filters + `GET /products/{slug}`.
3. Build frontend routes + app shell + config + Catalog/Product core flow.
4. Run one end-to-end test pass of Phase 1 (filters/search/detail/WhatsApp links).
5. Implement premium home hero (R3F) + scroll experience + motion polish (Phase 2).

## 4) Success Criteria
- Core flow works: catalog loads from Mongo-backed API; filters/search correct; product pages render; WhatsApp deep links prefill correct message.
- Visual quality: premium dark/glass aesthetic, consistent typography, smooth animations; looks “sellable” as a high-end website.
- Mobile-first: no layout overlap in hero; filters usable; buttons large; smooth scroll.
- Performance: 3D loads within acceptable time and degrades gracefully; no jank during scroll sections.
- Maintainability: config-driven business info; modular components; backend ready for future admin panel.
