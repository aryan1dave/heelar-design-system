# HANDOFF — Client app (consumer mobile)

Prototypes: **`app/`** (the native-feeling mobile screens — everything except the
`Practitioner …` / `Manage …` files, which moved to `app/Practitioner web and app/`).
Build in `src/components/client/**`; map data to the existing consumer GraphQL in
`src/graphql/queries|mutations`. Modules live in `client/*.jsx` (`app-*`, screen
files) — mock data in `client/*-data.jsx`.

> **Honesty note:** the practitioner backend was explored in depth; the consumer
> query/mutation names below are described by *concept*. Before building, confirm
> the exact `src/graphql` names — don't assume. Where I name a concrete thing it's
> because it appeared in the codebase; where I say "(confirm)" it needs checking.

---

## Shell / chrome
Prototype: `Shell - Liquid Glass.html` (the live shell — **5 equal tabs, Find
central, no centre star**; `Heelar App.html` is the superseded star shell, archived).
- Glass header (brand mark left + avatar→You right) + floating glass tab bar
  (**Today · Discover · Find · Practice · You**), content scrolls under with
  scroll-edge blur. Reduced-transparency → solid sand/ink bar.
- Search is **summoned full-screen** (dismissible), not a tab.

## Surface map (prototype → consumer surface)

| Prototype (`app/…`) | Surface | Notes / data concepts (confirm names in `src/graphql`) |
|---|---|---|
| `Today - Home (app).html` | Today / home | cold-start state, recommendations, continue, today's practice; single hero gradient allowed here |
| `Discover App.html` / `Discover Reel.html` | Discover | curated practitioner posts (platform content, never user-empty); masonry must degrade calm when sparse; reel = immersive |
| `Find App.html` | Find (central tab) | the marketplace browse; search field at top is content; **Find IS a tab now** (purge "summoned/not a tab" copy) |
| `Search App.html` / `Search Results.html` | Search | summoned full-screen overlay, dismissible; keeps its own chrome (no 5-tab bar) |
| `Practice App.html` / `Practice Player.html` | Practice | Browse (felt-state chooser + curated) vs Library (saved/downloaded/in-progress); **first-run Library** = warm pointer to Browse; player is immersive (dark, own chrome) |
| `Journal App.html` / `Reading View.html` | Journal | bookshelf · reader · editor; the **Release ritual** (write→burn, warm amber, a ceremony not delete); auto-kept Session Notes |
| `Messages.html` | Messages | shared with practitioner Messages components; threads |
| `Heelar Talk.html` | Talk | voice/text companion; small **"Heelar uses trained AI"** disclaimer above speak/write. Talk orb motion is functional (voice-reactive), not ambient pulse |
| `Felt Layer.html` | felt-state chooser | "how do you want to feel" entry into Practice/Find |
| `Content Detail.html` | content detail | audio/video/blog consumption entry → Practice Player / Reading View |
| `Session/Workshop/Course/Circle/Journey Detail.html` (+ `…Live.html`) | offering detail | hero-topped pushed surface; collapsing mini-header; thumb-zone Book CTA; **no tab bar, no brand+avatar header** (pushed, not top-level). Glass material on the mini-header matches the shared `--glass-blur` |
| `Course Home.html` / `Circle Home App.html` / `Journey Map.html` | enrolled experiences | the post-booking rooms — progress, curriculum, the arc |
| `Lesson View.html` | lesson player | within Course Home |
| `Live Gathering.html` | live room | the client side of workshop/circle/journey live (BBB) |
| `Leave a Review.html` | review flow | client leaves review on paid offerings (free content → reactions, not reviews); pairs with practitioner Reviews |
| `You Hub.html` (+`…Live.html`) | You landing | tab-level surface (glass tab bar); pushes into sub-pages |
| `You Account & Settings.html` | You · account | six calm groups; user-driven security (app never fills passwords) |
| `You Learning & Memberships.html` | You · learning | enrolled courses, circle memberships |
| `You Saved & Credentials.html` | You · saved | saved items + the user's earned certificates |
| `You Bazaar Orders.html` | You · orders | bazaar order history |
| `Bazaar Landing/Collection/PDP/Checkout.html` (+ full-scroll/flow) | Heelar Bazaar | ethically-sourced tools commerce; clear totals, fee breakdown, explicit money-clarity, no hidden charges |
| `Launch & App Icon.html` | launch | calm splash; brand moment = the North Star app icon / calm launch (**not** a tab-bar star); dark splash variant to avoid flash |
| `Onboarding.html` | client onboarding | the consumer first-run (distinct from practitioner onboarding) |
| `Permission Primers.html` | permissions | pre-permission primers (notifications, mic, etc.) |
| `Sign In.html` | auth | sign in / up |
| `Notifications.html` | client notifications | consumer notification feed |

### Pushed vs tab-level (chrome rule)
Tab-level surfaces (Today/Discover/Find/Practice/You hub) wear the glass tab bar.
**Pushed** surfaces (detail pages, reader, editor, live, sub-pages) keep a back-
header and **do not** show the tab bar. The avatar in the glass header opens You.

---

## Invariants specific to the client app
- All the **shared invariants** in `HANDOFF.md` apply (tokens, amber-not-red,
  no-mint, stillness, semantic dark mode, sentence case, North Star, Poppins/Lora).
- **Photography-led**, warm. Hero = full-bleed photo + a 30% royale-tinted scrim
  from the bottom for type protection (protection gradients > capsules).
- **Glass = nav layer only** (header, tab bar, detail mini-header, mini-player).
  Never glass on content cards — content stays warm-sand + white cards + soft shadow.
- Immersive surfaces (player, reel, Talk, live, launch) are **already dark** — don't
  double-dark them in dark mode; confirm they read correctly.
- Heelar+ is the subscription pool that funds free content (relevant to "free on
  Heelar+" labels).

## Gaps / confirm
- Confirm the consumer GraphQL query/mutation names in `src/graphql` for each
  surface (Today feed, Discover, Find catalog, Practice library, booking, journal,
  bazaar cart/checkout) — the prototypes use mock data.
- **§7 share / post → Discover** primitive (shared with practitioner profile posts).
- Booking/availability + meeting room (BBB) — the client side of the same
  `/meeting/{id}` the practitioner joins.

## Per-surface checklist (states)
Every surface: loading (skeleton, no pulse) · error (calm) · **empty/first-run** ·
dark mode · reduced-transparency · reduced-motion · offline.
- **Today:** cold-start (brand-new) vs returning.
- **Find/Search:** empty · cold-start · query · no-results.
- **Practice:** Browse (never empty) · Library first-run (points to Browse) · no-search-match.
- **Journal:** empty · entries · the Release ritual.
- **Discover:** sparse content still reads calm/whole.
- **Detail pages:** the offering states (open/bookable, waitlist, sold-out, live-now).
- **Bazaar:** cart, totals/fees, checkout, order states, refund-clarity.
- **You hub:** brand-new welcome vs populated.
