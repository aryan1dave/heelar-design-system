# Practitioner Studio · Libraries (Offerings + Content, D4) — engineering handoff

The two library homes, one component (`kind` prop), mounted in the D1 shell.
Designed and now wired to the §6 contract. Anchors to FRONTEND-MASTER §6
(Studio module + per-type management standard) + §P (create→authoring seam).

> **Prototype boundary.** Faithful interactive design. The four guarded ops,
> the lifecycle mutations, the moderation restriction field, and the
> create→authoring / card→management routes are backend/other-surfaces —
> specified here, simulated (the seam toast confirms each route).

Files: `client/prac-library.jsx` (`PracLibrary`) + `prac-library.css`
+ `client/prac-library-data.jsx` (fixtures). Live: `app/.../Practitioner Libraries (live).html`.

## 1 · What this pass added (designed → wired)

Backward-compatible — existing showcases still pass `kind/viewport/state/…`.
New optional props: `onManage(item)`, `onCreateType(type)`.

- **Card / row tap → per-type management** (the D6 seam) — via `onManage`, else
  a calm "one door to one room" seam toast naming the destination.
- **TypeSelectionModal pick → authoring** (the D5 seam) — via `onCreateType`, else
  the seam toast.
- **Live search** over name (server `search` param in prod) → calm no-results
  with the actual query.
- The already-built parts confirmed live: tabs filter + count badges, all six
  status chips, all seven MetricViz variants, the per-status `•••` menu
  (open + outside-tap close), all states (loading/error/empty/noresults/
  per-tab-empty/archived/drafts), dark + reduced-motion, FAB + FilterSheet.

## 2 · Field → op (four guarded ops; all `practitionerAuthGuard`)

**Offerings** — `getPractitionerAllSessions(session_type, status, search)` →
`[PractitionerSession]`; `session_type` is the 5-type discriminator;
`getSessionCountsByType` → tab counts.
**Content** — `getCreatorContent(type, status, …)` → `[CreatorContent]`
(`type`, `status` enum, `view_count`); `getCreatorContentStats` → counts.

| Design | Op → field |
|---|---|
| item type / title / cover | `PractitionerSession.session_type` · name · banner / `CreatorContent.type` |
| **status** (6) | ★ offerings: derive from `status:Int` + `is_live` + `is_archived` + `publish_date` (scheduled) + **moderation restriction flag** (verify); content: `CreatorContentStatus` enum maps directly |
| tab counts | `getSessionCountsByType` / `getCreatorContentStats.by_type` |
| tabs/status/search | server params (drive server-side + paginate at scale, not the in-memory filter) |
| MetricViz `viz` | per-item rollups — confirm ride-on-row vs light per-type join |
| content metric | `CreatorContent.view_count` (+ saves if tracked — verify) |

**Actions → mutations:** Edit = route (D6); Publish/unpublish = atomic
`is_live`+`status` toggle (✅); Archive/Restore = `is_archived` (✅ verify name);
**Pause/Duplicate = ⚠ verify exact names** (+ content equivalents).

## 3 · Net-new / verify (all flagged in the brief)

1. **Status derivation** (offerings) — the 6 statuses from `status:Int` +
   `is_live` + `is_archived` + `publish_date` + the **restriction flag**
   ("Under review"). Content's enum maps more directly.
2. **Mutation names** — Pause / Duplicate / Restore (+ content) — verify.
3. **MetricViz aggregates** — which `viz` numbers ride the row vs need a join.
4. **Server-side filtering + pagination** — wire tabs/status/search to the
   server params for libraries at scale (the design's in-memory filter is the
   prototype path).
5. **Seams** — Create → D5 authoring; card → D6 management; "Talk to us"
   (restricted) → support/T&S. Tracked to their owning surfaces.

## 4 · Acceptance / QA gate

Sheet **"Practitioner libraries"** — all §4 states verified: per-tab-empty,
noresults, archived/drafts, the six status renderings.
- **Security (STRIDE):** practitioner-private inventory behind
  `practitionerAuthGuard` — a practitioner sees only their own
  offerings/content. The **`restricted` status must be admin/moderation-driven,
  not practitioner-settable** (the T&S seam, Part III §W); "Talk to us" is the
  appeal path.
- **Failure:** list-load failure (error bar + retry); counts failing
  independently of the list; a lifecycle mutation failing (item state rolls
  back to truth); offline read from cache; stale-then-refresh. Test pyramid +
  real-device/low-end-Android.
- **A11y/perf:** focus + SR labels for tabs/cards/menu/modal; **MetricViz must
  be SR-describable, not icon-only**; virtualization/pagination for large
  libraries (INP); reduced-motion honored.

## 5 · Brand laws held

Poppins only — **Heart italic on the h1 emphasis + "create?" prompt; no Lora** ·
`MetricViz` is calm evidence, never a vanity scoreboard · "Under review" is
dignified, never punitive · per-type accent in chips/CTAs/create-card only
(session/video green · course/audio `--accent-course` · workshop/blog
`--accent-workshop` · circle `--accent-circle` · journey clay `#A8553F`) · no
full-bleed card gradients · shadows not borders · no emoji · no all-caps ·
skeletons not spinners · confirm-before-archive is calm.
