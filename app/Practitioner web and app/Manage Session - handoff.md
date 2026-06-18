# Practitioner Studio · manage a Session (D6, the per-type template) — handoff

The per-type management view for one session — **Bookings · Stats · Preview ·
Edit** — the **template** the other seven types follow. Designed, now wired to
the §6 contract incl. the live booking action layer. Anchors to
FRONTEND-MASTER §6 (per-type management standard) + §Y (scheduling) + §P (forms).

> **Prototype boundary.** Faithful interactive design. The **booking action
> layer is net-new backend** (see §3) — here it runs in component state
> (optimistic transitions + calm confirmation toast). The authoring canvas
> (Edit→D5), live-room (Join), intake (Review→D12) are seams.

Files: `client/prac-manage-session.jsx` + `prac-manage-session.css` (adds to the
shared `.ma-*` base in `prac-manage-audio.css`) + `prac-session-data.jsx`.
Live: `app/.../Manage Session (live).html`. The Preview tab renders the **real
client components** (`app-session.jsx` → `SessionDetail`, `session-page-*.jsx` →
`SessionPage`).

## 1 · What this pass added (designed → wired)

The 4 tabs, filters, sheet, preview-toggle, menu were already interactive. Added:
- **The booking lifecycle, live.** Bookings lifted into component state; the
  BookingSheet's **status-aware footer** now transitions the booking
  (optimistic) + a calm confirmation toast, and the Upcoming/Pending/Past
  filters + counts re-derive:
  - **pending** → Confirm (→ confirmed, moves to Upcoming) / Decline (→ cancelled)
  - **reschedule** → Approve new time (→ confirmed @ requested time) / Decline (keep original)
  - **confirmed** → Cancel (→ policy-refund confirm sub-state → cancelled + refund) / Reschedule / **Mark complete** / **No-show**
  - **live** → Join (room seam) / Cancel · **past** → Close
- **Edit entry wired** — head Edit, mobile Edit, the 5 phase rows, and "Open the
  editor" all open the authoring canvas (D5 seam; stub toast here).
- **Draft** "Continue editing" → Edit tab; next-up **Join** → room seam.

## 2 · Field → op (most backed; the action layer is net-new)

| Block | Op | Status |
|---|---|---|
| Head (`getPractitionerPerticularSession`) | `practitionerAuthGuard` | ✅ |
| Head status (live/draft/paused) | derive `status`/`is_live`/`is_archived` | ✅ derive |
| **Bookings list** | ★ **net-new** `getPractitionerSessionBookings(session_id, status)` | ❌ |
| **Booking actions** | ★ **net-new** confirm/decline · approve/declineReschedule · practitionerCancel(+refund) · markComplete · markNoShow | ❌ |
| Continuity (count/since/focus) | `getClientHistory` | ✅ |
| Private notes | `getClientNotes` + `add/update/deleteClientNote` | ✅ |
| Stats KPIs / revenue | `getPractitionerSessionAnalytics` + financial summary, **scoped to the session** | ✅ scope |
| Stats geo | — **"Sample · needs backend"** (keep the marker) | ⚠ unwired by design |
| Stats reviews | session-scoped `recentReviews` (clients leave via `submitSessionReview`) | ✅ scope |
| Preview | real client components, public read — no new backend | ✅ |
| Edit canvas | session CRUD/config + `createSessionLevel/…Venu/…Tag/…Availability` + calendar | ✅ (= D5) |

## 3 · ★ The big finding — the practitioner booking-management module (net-new, cross-cutting)

The booking domain is **entirely `clientAuthGuard`** today — a client books/
reschedules/cancels their own; **there are no practitioner booking ops.** Every
booking-bearing management view (Session **and** Workshop, partly Circle/Journey
1:1 hours) needs:
- a **bookings-by-status read scoped to the offering**, and
- the **lifecycle mutations**: confirm/decline, approve/decline reschedule,
  **practitioner cancel with the policy-refund engine**, mark complete, mark no-show.

**Build it once as a shared practitioner-booking module** — new resolvers/guards
over the existing `BookedSession` model + the existing cancellation/refund policy
engine (enforced today on client `cancelBooking`; see
`booking.cancel.policy.test.js`). Not a new data model. Flag as the cross-type
dependency.

**Also verify:** the per-session time-series for the Stats chart; the
practitioner-facing read of the global cancel/refund policy; the lifecycle
mutation names from D4 (Pause/Duplicate/Restore).

## 4 · Acceptance / QA gate

Sheet **"Practitioner manage — session"** — all §4 states: the six booking
statuses (row + sheet), the cancel-confirm/policy-refund sub-state, draft, the
unwired-geo marker, tz-mismatch, loading, empties.
- **Security (STRIDE) — three boundaries:** (1) the net-new practitioner
  mutations MUST verify the practitioner **owns** the session/booking
  (Elevation/IDOR); (2) **client-note IDOR (HEE-119)** — `add/updateClientNote`
  bind to the practitioner's own client relationship, never arbitrary ids;
  (3) the **cancel-refund money path** is policy-driven, idempotent, and
  **server-authoritative** — the refund amount computed server-side, never
  trusted from the client.
- **Failure:** each mutation failing → booking state rolls back, reflects truth,
  calm retry; **stale booking** (client cancelled/rescheduled while the sheet
  was open) → reconcile, don't act on stale; refund failing → not silently
  lost; per-session stats failing independently of bookings.
- **A11y/perf:** focus + SR labels for tabs/rows/sheet/footer; Stats visuals
  SR-describable; the BookingSheet is a focus-trapped dialog; INP on the action
  transitions.

## 5 · Seams (tracked to owners)

Edit → **authoring canvas (D5)** — the paired next build (web `SessionCreator.jsx`
is the logic reference); Join → live-room (X4); intake Review → Forms (D12);
Message / View client → Messages / Clients (D8); reviews ← clients'
`submitSessionReview`.

## 6 · Brand laws held

Poppins only — **Heart-voice care lines italic, no Lora** · money plain ("85%
you keep" stated calmly) · **continuity over CRM** (the client is a person,
shown with warmth) · **private notes are private** ("Only you") · cancel/no-show
dignified, never punitive · Stats is evidence not a scoreboard; the unwired geo
keeps its honest "Sample" marker · session accent green in chips/CTAs only ·
shadows not borders · skeletons not spinners.

## 7 · The template

Once this spine is right — 4-tab management + the shared booking action layer +
the real-component Preview + the Edit-entry — the other seven types reuse it with
their own action layer (Circle = Members/Space, Course = enrolments, etc.).
