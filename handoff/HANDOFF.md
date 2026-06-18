# Heelar — Design → Engineering handoff

This folder turns the Heelar design prototypes into something an engineer (or
Claude Code working **inside the real `src/` repo**) can build against without
guessing.

## How to use this handoff (read first)

**The prototypes are the visual + interaction source of truth. They are NOT
production source.** They use mock data, `window.*` globals, in-browser Babel,
and a `design-canvas` wrapper. Do **not** port the prototype code. Build in the
real `src/` React/Apollo/Redux app, **reusing the GraphQL queries, mutations,
Redux slices, and components that already exist**, and match the prototype
pixel-for-pixel + interaction-for-interaction.

Recommended workflow for Claude Code:
1. Open the relevant prototype (e.g. `app/Practitioner web and app/Manage Session.html`)
   as the visual reference.
2. Read the matching row in the surface map below → it names the real files /
   queries / mutations to drive.
3. Build the production component in `src/…`, honoring the **design invariants**
   and the prototype's states/edge-cases.
4. Anything marked **`Sample · needs backend`** in the prototype is a *gap* —
   see each doc's Gaps section; build the UI, flag the contract.

Each per-app doc is a **map + invariants + gaps + per-surface checklist**, not a
re-description of the layouts (the prototype shows those better than prose can).

## The three apps

| Doc | Scope | Prototypes |
|---|---|---|
| `HANDOFF-Practitioner.md` | Creator Studio — manage/create, both desktop + mobile | `app/Practitioner web and app/` |
| `HANDOFF-Client-App.md` | Consumer mobile app — discovery, sessions, practice, journal, you | `app/` (Today, Discover, Find, Practice, …) |
| `HANDOFF-Web-App.md` | Consumer web/desktop — marketing + web surfaces, Bazaar | `web/` |

---

## Shared design invariants (apply to ALL three apps)

These are the non-negotiables. They already live in the token + component CSS;
this is the short version so they survive the rebuild.

### Tokens — never hand-pick
- **Colour:** only `var(--*)` from `client/heelar-tokens.css` (mirror of the
  production `neurodesign/tokens.css`). Anchor **Royale Green `#0F4E29`**; four
  content accents — session green, **course `#462E8A`**, **workshop `#A96127`**,
  **circle `#0E7490`**, journey terracotta. Warm **Sand** neutrals, never cool grey.
- **No red, anywhere user-facing.** Errors / destructive / caution use **amber
  `#B45309`** on a warm tint. (The codebase's old read-only banner used a red-ish
  left border — the redesign drops that; keep amber.)
- **No "AI mint" green.** The sickly light-mint (`--accent-session-soft` used as a
  loud fill) is banned as a surface; royale green is the anchor.

### Theming — semantic layer
- Screens reference **semantic tokens** (`--bg-ground/-page/-surface/-subtle/-mute`,
  `--fg-1…5`, `--border-soft/medium/strong`, `--fill-subtle/-muted`), never raw
  `--sand-*`. Dark mode is one remap of those tokens (`.dark` + `prefers-color-scheme`).
  Light mode must stay pixel-identical when the semantic layer is used.

### Motion — calm, breathing
- Use motion tokens: `--dur-fast/base/slow/xslow`, `--press-scale` (1.03 on press),
  `--ease`. Hover lifts, press scale; **no bounce/spring, no fast spinners.**
- **Stillness, not pulsing.** Ambient pulsing/breathing animations were
  deliberately removed — decorative dots/orbs/rings sit static. Loading uses
  skeletons (shimmer ok), not pulse. Reduced-motion → instant.

### Type
- **Poppins** (body/UI/headings, light + semibold), **Lora italic** (heart-voice:
  taglines, names, quotes, prompts), **Inter** (dense data/admin only).
- **Sentence case everywhere** user-facing — never ALL CAPS, never
  `text-transform: uppercase`. Eyebrows are sentence case with ~.04–.05em tracking
  + a small green dot. Title case only for proper nouns (Heelar Bazaar, Creator
  Studio, the Five Pillars).

### Shape & surface
- Min 8px radius; cards = white `--bg-surface`, `--shadow-card`, **no border**,
  content-type cards use a 2px top accent bar (**never a left-border accent**).
  Warm-ink shadows (`rgba(26,23,16,…)`), never grey-blue.
- **No left borders, no top borders** as accents (project rule) — use the top
  accent bar or a hairline divider instead.

### Iconography & brand
- **Font Awesome 6 Pro Light** in production (prototypes use inline SVGs / Lucide-
  equivalent — swap to FA on build, matched stroke weight).
- The **North Star** is the brand mark (`window.NorthStar` in prototypes →
  `assets/heelar-star.svg`). Four-pointed with the inner cutout — never a generic
  5-point star. Roles: logo lockup · decorative motif (5–12% opacity) · breathing
  dot (static now) · outline (certificates).

### Voice
- Healing is a verb. "We"/"you", never "users". **"Practitioners"** never
  "providers/healers". The four content types are **sessions · courses ·
  workshops · circles** (+ journeys). No emoji in product copy (only in
  user-generated content). No exclamation points. Money shown with clarity, never
  urgency or vanity-celebration.

### Accessibility floors
- AA contrast on every text pair; focus rings 3px royale-green @12% (not a hard
  outline); tap targets ≥44px; reduced-motion honored.

---

## A note on the prototype tech (so you don't mis-port)
- `client/*.jsx` are Babel-in-browser React components sharing scope via
  `window.*` (e.g. `window.PracManageSession`, `window.NorthStar`). Production
  should be normal ES modules / the existing component tree.
- `client/*-data.jsx` are **mock data** — every value is representative, not real.
  Replace with the live GraphQL/Redux data named in the per-app maps.
- The `design-canvas` wrapper (`DesignCanvas/DCSection/DCArtboard`) only exists to
  lay multiple states side-by-side for review. It has no production analog — each
  artboard is one screen/state.
- Phone/desktop framing in the canvases is presentation chrome, not part of the UI.
