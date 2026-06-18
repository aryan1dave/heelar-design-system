# Practitioner Studio · Dashboard (D2) — engineering handoff

The Studio home, mounted inside the D1 shell. Designed and now wired to the
§6 prototype contract: leading-first, evidenced, calm. Anchors to
FRONTEND-MASTER §6 (Studio module) + §O (Share→compose seam).

> **Prototype boundary.** The HTML is faithful interactive design. The five
> guarded ops, the IDOR `userId` binding, the live-room/BBB join, and the
> compose/availability seams are backend — specified here, simulated.

Files: `client/prac-dashboard.jsx` (`PracDashboard`) + `prac-dashboard.css`
+ `client/prac-data.jsx` (fixtures). Live: `app/.../Practitioner Dashboard (live).html`.

## 1 · What this pass added (designed → wired)

Component is backward-compatible — the D1 shell still mounts
`<PracDashboard viewport empty dark/>`. New optional props: `brandNew`,
`loading`, `failBlock`.

- **Live-ticking countdown** (`useCountdown`) from the next session's time;
  ticks client-side; **join window** — Join activates from ~10m before
  through the session, else a calm "Opens shortly before".
- **NeedsYou empty-calm** — first-class warm state when count is 0.
- **Share dismiss** — collapses for the session (client-side; returns next day).
- **QuickCreate / Share** → the D1 `TypeSelectionModal` via `window.__pdCreate`
  (registered by `PracStudio`; no-ops gracefully outside the shell).
- **Brand-new practitioner** — empty NowCard, NeedsYou-calm, all-zero money
  (plain), Pulse = affirmation floor with the gentle "reflections will
  gather here" line.
- **Per-block loading skeletons** + **per-block error/retry** — the money
  block fails in isolation while NowCard/NeedsYou/Pulse render (the
  partial-failure posture).
- The `lblink` live dot now breathes at the **0.1Hz exception**, static under
  `prefers-reduced-motion`.

## 2 · Block → op (compose from five guarded ops + D1 reads; no `getStudioDashboard`)

| Block | Op |
|---|---|
| Hero name / avg rating | `me`/`getProfile`; `getPractitionerClientsAndReviews(userId)` → `averageRating` |
| Hero today count + next | today-scoped `getCreatorCalendarEvents` |
| NowCard next session | `getCreatorCalendarEvents` → next today `CalendarEvent`; **avatar** join or `getPractitionerSessionAnalytics.upcoming` (`client_avatar`) |
| NowCard countdown | client-derived from `starts_at` |
| NowCard intake "first session" | ★ derived (client's first booking) |
| NowCard Join | 🔗 live-room/BBB (`MeetingRoute`) |
| Later | `getCreatorCalendarEvents` (today, after now) |
| NeedsYou requests | ★ notification-derived (`getPractitionerNotifications` booking-request kind) or status read |
| NeedsYou unread | `getPractitionerUnreadCount` + messages thread list |
| NeedsYou intake-to-review | ★ notification-derived / thin read |
| ThisWeek earned today | ★ derive (today-scoped transactions) — no "today" bucket on overview |
| ThisWeek MTD + sessions | `getCreatorEarningsOverview` + `getPractitionerSessionAnalytics.completedSessions` |
| ThisWeek next payout | `getCreatorPayouts` → next `CreatorPayout` |
| ThisWeek week bars | `getCreatorCalendarEvents` grouped by weekday |
| Pulse review | `getPractitionerClientsAndReviews.recentReviews[0]` |
| Pulse new-client | ★ derived first-session signal |
| Pulse affirmation | `getPractitionerClientsAndReviews.uniqueClients` |
| QuickCreate | 🔗 `TypeSelectionModal` (D1) + availability (D7) |

## 3 · Net-new / small gaps (all flagged in the brief)

1. `earnings_today` — derive from a today-scoped transactions query (no bucket on overview).
2. NeedsYou queues (pending requests, intake-to-review) — prefer composing the existing notification stream over a new op.
3. `client_avatar` on `CalendarEvent` — join or source from session-analytics rows.
4. Derived signals — the first-session intake flag + new-client card.
5. Optional `getStudioToday` fan-out (6 round-trips → 1) — an optimization, **not** required; the PD1 `getStudioDashboard` op does not exist. Design against the composed contract (better partial-failure posture).

## 4 · Acceptance / QA gate

Sheet **"Practitioner dashboard"** — every §3/§4 state verified on build:
empty day, brand-new floor, NeedsYou-empty calm, **per-block independent
loading + partial failure**.
- **Security (STRIDE):** primary = **IDOR on `userId: ID!`** — the
  `getPractitioner*(userId)` ops MUST bind `userId` to the authenticated
  practitioner server-side (`practitionerAuthGuard`); a practitioner passing
  another's id is rejected. The dashboard renders only inside the
  lifecycle-gated guarded Studio.
- **Failure:** each of ~6 ops failing independently (block retries, rest
  render); offline read from cache; stale-then-refresh; Join handoff failing
  (calm retry). Test pyramid + real-device/low-end-Android.
- **A11y/perf:** focus + SR labels for every row/CTA; the populated chart
  SR-describable; `lblink` honors reduced-motion; skeleton-first, no layout
  shift as blocks resolve (INP budget on a fan-out home).

## 5 · Brand laws held

Poppins only — **Heart = Poppins italic, no Lora** · money plain, never
celebratory (no up-arrows / "+12%" / confetti) · no manufactured urgency
(NeedsYou is a calm count; empty is a good state) · evidence not vanity
(affirmation counts *people held*) · `--accent-session` green in the North
Star + small emphases only, no hero gradient · shadows not borders · no
pulsing except the single 0.1Hz `lblink` · skeletons not spinners · the
studio settles, it does not activate.
