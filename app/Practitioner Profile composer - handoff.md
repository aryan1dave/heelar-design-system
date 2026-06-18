# Practitioner profile composer — engineering handoff

Three surfaces, one data contract (`creator.profile`), the §5 engineering
spine. Designs are complete and now wired to the prototype functionality
contract (§7). This maps each surface to its real operations and flags the
net-new seams.

> **Prototype boundary.** The HTML prototypes are faithful, fully
> interactive design — but the backend (the `creator.profile` API, the
> upload **content-scan gate**, IDOR binding, Stripe-Connect payouts) is
> real engineering that can't live in HTML. Those are **specified here**,
> simulated in the prototype with mock state + optimistic updates.

Files:
- `client/prac-onboard.jsx` / `.css` / `prac-onboard-data.jsx` — onboarding (5 moments + live preview).
- `client/prac-profile.jsx` / `.css` / `prac-profile-data.jsx` — Studio editor (Grid · Offerings · About).
- `client/app-profile.jsx` / `.css` — public profile (bento + reel + letter).
- Showcases: `app/Practitioner web and app/Practitioner Onboarding.html`,
  `…/Practitioner Profile.html`, `app/Practitioner Profile (Client).html`.

---

## 1 · The Lora→Poppins correction (done)

`--font-heart` resolves to **Poppins italic** in the live tokens. The
prototypes' showcase HTMLs were still importing the Lora webfont and one
JSX style had a broken `'Lora',serif` fallback (and a corrupt
`''Poppins',sans-serif'` string — a syntax error). All removed:
the five composer HTMLs (`Onboarding`, `Profile`, `Profile (Client)`,
`Profile Live`, `embed/profile`), `_preview/pp-profile.html`, and the
`prac-profile.jsx` quote-mark style. Heart voice = Poppins italic only.

## 2 · Surface → operation

**Onboarding** (reads the vetted application, writes the expressive layer)
| Moment | Affordance | Operation |
|---|---|---|
| 1 · Recognition | verified vs awaiting chips, aside card | ★ **application→onboarding pull-through** (net-new) |
| 1 | add modality (→ "awaiting review") | `addPractitionerModality` (status PENDING) |
| 2 | photo | §O crop/compress → `updateCreatorAvatar(file)` |
| 2 | tagline (pre-drafted) | `updateCreatorProfileHeader({tagline})` |
| 3 | starter tiles | `createProfileTile(input, files)` |
| 4 | soft landing | `onboarding_completed`; payouts deferred (Stripe Connect, later) |

**Editor**
| Tab | Affordance | Operation |
|---|---|---|
| Grid | Add → Compose → Place | `createProfileTile(input, files)` (optimistic pending-cover) |
| Grid | edit tile (caption/theme/size/swap) | `updateProfileTile(id, input, files)` |
| Grid | remove tile | `deleteProfileTile(id)` |
| Grid | drag reorder | optimistic → debounced `reorderProfileTiles(orderedIds)` (once on drop) |
| Grid | resize | `updateProfileTile(id,{aspect})` |
| Grid | layout | `setGridLayout(masonry/featured/carousel)` |
| Offerings | show/hide, reorder, start-here | visibility + `setFeaturedSession(id)` |
| About | letter, quiet facts, lineage, links | `updateCreatorAbout`, `updateHighlights`, `updateLinksSocial` |
| About | reply to a reflection | reviews reply (yours to answer, never to edit) |
| header | avatar / availability / visibility / SEO | `updateCreatorAvatar`, `updateProfileVisibility`, `updateProfileSeo` |
| all | autosave → draft; **Publish** | draft writes + `publishCreatorProfile` (double-submit-guarded) |

**Public** (`getPublicCreatorProfile(slug)`, cache-first): header + bento
grid + reel viewer + offerings list + letter-about; Follow / Book / Notify.

## 3 · ★ Net-new seams

1. **Application→onboarding pull-through (the crux).** A query/derivation
   mapping the vetted application (`updatePersonalInfo` +
   `addPractitionerModality`: verified modalities + training + certificate
   + status, experience, city/country, insurance) into the **recognition
   payload** + the **pre-drafted tagline** (`{primary modality} + {city} +
   {years}`). Prototype models this in `prac-onboard-data.jsx`
   (`OB_APPLICATION`, `OB_TAGLINE`, `OB_STARTERS`). **If the pull-through
   returns nothing, the moment degrades to a normal empty field — never a
   broken "recognition."**
2. **Upload content-scan gate (STRIDE A11) — the acceptance blocker.** A
   malware/abuse **content scan is the gate BEFORE a tile publishes or
   serves** — required, not optional. The composer is **not "done" until
   this pipeline exists.**
3. **IDOR.** Every upload bound to the caller (`x-amz-meta-uploader`); a
   practitioner can neither read nor overwrite another's media.
4. **Upload transport reconcile.** `Upload`-scalar (streams through the
   API; fine for ≤10 MB images) vs presigned/resumable (right for video
   tiles) — confirm and align §O's choice.

## 4 · The §5 spine (applied, not re-derived)

- **Images:** avatar = `image` kind (10 MB, square crop); tiles = `media`
  (image/audio/video). Compress/crop/EXIF-strip/HEIC→JPEG **before**
  upload; optimistic local preview until the URL returns; resumable/
  background upload for heavy media.
- **Cache + live preview:** normalized cache (header/about by `user_id`,
  tile by `id`); `cache-and-network` editing / `cache-first` public; the
  tile array patched on add/delete/reorder. **The live preview reads the
  same cache the mutations write** — that's the "watch it form" mechanism.
  `apollo3-cache-persist` (MMKV) so a half-built profile survives restart.
- **Draft → publish:** `has_unpublished_changes` + `last_published_at`;
  autosave debounced to the draft; `publishCreatorProfile` promotes. No
  `discardChanges` op today. (Prototype: `dirty`/`publishing` state, the
  unpublished-changes line, the guarded Publish button.)
- **Grid:** web `react-grid-layout`, mobile Reanimated; optimistic +
  debounced reorder; feature tiles **link** to offerings via
  `ref_id`/`ref_model` (one door to one room) — editing a feature tile
  routes to that offering's authoring, never a rebuilt editor.
- **Wizard:** §P parent-owned draft, step-scoped validation, commit-as-you-go.

## 5 · Prototype contract (§7) — verified on the build

Onboarding advances M0→M4, live preview updates as photo/tagline/tiles
change; Moment 1 renders verified vs awaiting + add-modality; Moment 2
photo crop affordance + tagline prefill chip. Editor: **+ → AddSheet →
ComposeSheet (live preview + size) → Place inserts a tile**; tap → EditSheet
(swap/caption/theme/size/**remove**); **drag-reorder**; **resize** cycles
aspect; Grid/Offerings/About tabs; reply-to-reflection. **An edit flips
"unpublished changes"; Publish clears it (double-submit-guarded).**
Whole-profile preview renders the draft. Public: header + bento + reel +
letter + Follow/Book; rich/sparse/paused/loading reachable.

## 6 · Acceptance / QA gate

Clears its rows in `heelar-edge-case-matrix.xlsx` → **'Practitioner
profile composer'** (every state rendered + verified, Status → Verified,
dashboard updated). **Security:** STRIDE **A11 — upload/content ingestion**
(scan pipeline is the gate — currently open/TO HARDEN) + IDOR own-media
boundary + Client↔API. **Failure testing:** every failure/offline/
upload-rejected/**pull-through-gap** state; real-device + low-end-Android
QA (photo crop + drag-reorder). **A11y/perf:** icon-only labels on tile
controls, wizard focus order, ≥44pt/48dp, compression budgets, grid
virtualization, INP on drag.

## 7 · Brand laws held

Poppins only (**heart = Poppins italic, no Lora**) · sand surfaces · Royale
Green primary, four content accents in tile badges only · shadow-lifted
cards, no borders/left-accents · dark mode · 0.1Hz stillness, no pulsing,
skeletons not spinners · first-person practitioner voice throughout
(letter, tagline, reply-in-your-own-voice) · "awaiting review" honest,
never hidden · no dark patterns.
