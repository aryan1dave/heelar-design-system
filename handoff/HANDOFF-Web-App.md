# HANDOFF — Web app (consumer web / desktop)

Prototypes: **`web/`**. These are the desktop/web surfaces — marketing + the web
versions of consumer screens + the Bazaar storefront + the creator wireframe
reference. Modules: `detail/*.jsx` (detail pages), root `screens-*.jsx`,
`pre-launch.*`, `web/` self-contained pages. Build in the web React app, reusing
the same backend as the mobile client (one API, two presentations).

> Same honesty note as the client doc: confirm exact `src/graphql` names before
> building; the prototypes are mock-data presentations.

---

## What's here (three buckets)

### 1 · Marketing / pre-launch
| Prototype (`web/…`) | Surface |
|---|---|
| `About.html` | About / story page |
| `Pre-launch.html`, `Pre-launch v1.html` | the pre-launch landing (modalities, vetting/credential review, the five pillars, waitlist) |
| `Today · Heelar.html`, `Today Reimagined.html`, `Today v1.html`, `Today · Hero Decision.html`, `Today · Home.html`, `Today · Lower Explore.html`, `Today.html`, `Today - Wireframes.html` | iterations of the web Today/home — **pick the canonical one with the team before building** (these are explorations, not all ship) |

### 2 · Web consumer surfaces (desktop twins of the mobile client)
| Prototype (`web/…`) | Surface | Notes |
|---|---|---|
| `Discover.html` | Discover (web) | desktop masonry |
| `Find.html` | Find (web) | marketplace browse, max-width 1200px centred |
| `Practice.html` | Practice (web) | |
| `Journal.html` | Journal (web) | |
| `Messages.html` | Messages (web) | |
| `Content Detail.html` | content detail (web) | |
| `Lesson View.html` | lesson (web) | |
| `Circle Home.html` | circle home (web) | |
| `Offerings.html`, `Offering Cards.html`, `Offering Gap States.html` | offering listing + card system + empty/gap states | the web card system reference |
| `Session/Course/Workshop/Circle/Journey Booking.html` | booking flows (web) | the desktop booking funnel per type |
| `Booking Flow States.html` | booking states | pending/confirmed/error/etc. |
| `Card System.html` | card system | the web card vocabulary (lift on hover, 2px top accent, no left border) |
| `You Account/Bookings/Learning/Memberships/Saved Credentials.html` | You (web) | the web account area |
| `Detail Pages.html` (`detail/`) | detail page system | session/course/workshop/blog detail modules (`detail/{session,course,workshop,blog}.jsx`) |
| `Forest Walk.html` / `Forest Walk v1.html` | a featured editorial/experience page | |

### 3 · Bazaar (web storefront)
`Bazaar Landing.html`, `Bazaar Collection.html`, `Bazaar PDP.html`, `Bazaar
Checkout.html` — the desktop e-commerce subset. Knowledgeable/curated tone;
explicit money-clarity (totals, fees, no hidden charges); mini-cart ~380px.

### 4 · Creator (web) reference — NOTE
`Heelar Creator - Wireframes.html`, `Practitioner Onboarding Modals.html`,
`Practitioner Profile Header.html` are **earlier creator-web wireframes**. The
*current* practitioner system is the hi-fi build in `app/Practitioner web and app/`
(see `HANDOFF-Practitioner.md`) — treat these web wireframes as historical
reference, not the spec, unless the team says otherwise.

---

## Invariants specific to web
- All **shared invariants** in `HANDOFF.md` apply.
- **Layout:** max content width **1200px**, centred. Breakpoints 480/768/1024/1280/1440,
  mobile-first. Sticky nav top (`rgba(253,252,250,.92)` + blur 12px); audio player
  right-rail on desktop (bottom on mobile).
- Desktop **hover** states matter here (mobile is press): card lift `-2px` + warm
  shadow expand + border softens to sand-300; buttons darken one step (never lighten);
  text links underline-fade. Press `scale(0.96)`, slower release.
- Same **one backend** as mobile — the web app is a second presentation, not a
  second data model. Reuse the consumer GraphQL.
- **Today has many explorations** in `web/` — the single biggest "decide before
  build" item. Don't build all variants.

## Gaps / confirm
- **Canonical web Today** — choose one of the `Today …` explorations.
- Confirm consumer GraphQL names (shared with mobile).
- Web ↔ mobile parity: define which surfaces are true desktop twins vs web-only
  (marketing) vs mobile-only.
- Bazaar commerce backend (cart, checkout, orders, fulfilment) query/mutation names.

## Per-surface checklist (states)
Every surface: loading · error · empty/gap · dark mode · responsive (down to 480) ·
hover + focus (desktop) · reduced-motion.
- **Offerings/cards:** live/draft/sold-out/waitlist gap states (`Offering Gap States.html`).
- **Booking flows:** each type's funnel + `Booking Flow States.html` (pending/confirmed/payment/error).
- **Bazaar:** PDP variants, cart, checkout, order confirmation, refund clarity.
- **Marketing:** the pre-launch + About at each breakpoint.
