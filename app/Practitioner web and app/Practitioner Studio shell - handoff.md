# Practitioner Studio shell + connective (D1) — engineering handoff

The frame every Studio surface (D2–D14) renders inside, plus the cohesion
layer. Designs were complete; this pass made the shell **interactive** to
the §6 prototype contract and documents the wiring seams. Anchors to
FRONTEND-MASTER (the practitioner analogue of the client A2/A3 shells).

> **Prototype boundary.** The HTML is faithful, fully interactive design.
> The real `heelar-api` operations, the live-notification transport, the
> `practitionerAuthGuard` authz boundary, and Atlas scoped search are
> backend — specified here, simulated in the prototype.

Files:
- `client/prac-shell.jsx` / `.css` — `PracShell` (mobile) · `PracShellWeb`
  (web) · **`PracStudio`** (the new interactive wrapper: state + handlers +
  overlays) · `PracMoreSheet` · `PracCreateModal` · `PMThreshold`.
- `client/prac-connective.jsx` — `PracBanner` (A) · `PracConsistency` (B) ·
  `PracNotifications` (C) · `PracSearch` (D).
- `client/prac-notices.jsx` — `PnDashCard` / `PnThread` / … (the notices).
- Live click-through: `app/Practitioner web and app/Practitioner Studio shell (live).html`
  (viewport · theme · scenario picker). State-matrices stay in
  `Practitioner Connective Tissue.html` + `Notices.html`.

---

## 1 · What this pass changed (designed → wired)

The shell was static (fixed `tab` prop; bell/switch/search/create inert;
no mobile bell). Now `PracStudio` holds `{tab, overlay, mode, unread}` and
wires the **§6 contract**, composing the existing connective pieces:

1. Mobile 5 tabs switch the mounted surface; **Create(+)** → `PracCreateModal`; active tab `on`.
2. **More** → `PracMoreSheet` (9 off-bar surfaces) → selecting mounts it.
3. Web sidebar nav switches surfaces; groups + badges; active `on`.
4. **Client↔practitioner switch** → `PMThreshold` motion → client-mode stand-in → back. (Header on mobile, sidebar-foot on web.)
5. **Bell** → notification center (full sheet on mobile / panel on web).
6. Notifications: Today/Earlier, row marks read (dot clears), **Mark all read**, empty — all reachable.
7. **Global search** → palette (web) / full screen (mobile); grouped results + no-results.
8. **Account/lifecycle banner** per scenario (IN_REVIEW / payouts / suspended / new) — calm, remedy-first.
9. **Notice** card on the dashboard (`scenario='notice'`).
10. Dark + offline + new-practitioner empty on both surfaces.

Net-new fix surfaced in build: the mobile shell was **missing its bell** and had **no `messages` route** — both added.

## 2 · Surface → operation (`heelar-api`, confirmed 17 Jun)

| Area | Operation |
|---|---|
| Notifications feed | `getPractitionerNotifications(filter)` → `NotificationsResponse` |
| Mark read / all / delete | `markPractitionerNotificationAsRead(id)` · `markAllPractitionerNotificationsAsRead` · `deletePractitionerNotification(id)` |
| Notification prefs (→ D14) | `getCreatorNotificationPrefs` / `updateCreatorNotificationPrefs` |
| Banner state | `practitionerStatus` (NEW…ACCEPTED/SUSPENDED) + `onboardingComplete` + payout/Stripe-onboarding status |
| Nav badges | Messages `unreadCount` · reviews-needing-reply · notifications unread — **composed** per badge |
| Global search | client-side filter over guarded `getPractitionerAll*` reads (offerings/groups/modalities…); optional Atlas scoped op later |
| Role switch | **no op** — client-side mode change on one identity; eligibility gated by lifecycle |

## 3 · The spine (anchored to FRONTEND-MASTER)

- **Shell = the practitioner A2/A3.** Glass is the **nav layer only** (tab
  bar / sidebar / topbar), never on content cards. Thin routes
  (`expo-router` native / web router); the active surface mounts in the
  content slot. Mobile tab haptics on the native build.
- **Role-switch = an authz boundary.** One account, role-aware
  (register-to-become-practitioner from the avatar dropdown → vetted
  application → on ACCEPTED the dropdown gains "switch to practitioner").
  Web infra exists (`RoleRedirect`, `ProtectedStudioRoute`); the app
  mirrors it. **Server-enforced** (`practitionerAuthGuard`): a client-only
  account never sees the switch and can't reach practitioner data — **no
  `switchActiveRole` op needed.** The crossing is a deliberate threshold
  (`PMThreshold`), never a silent toggle.
- **Notification center.** Apollo `cache-and-network`; **optimistic
  mark-read** + unread badge from the count; **confirm transport** for live
  arrival (poll vs subscription). Route per notification type.
- **Global search.** Debounced; scoped to the practitioner's own corpus
  (IDOR: never another practitioner's docs); FlashList results; prefetch on
  intent.
- **Banners.** Derived read-only from status/onboarding/payout; calm;
  remedy CTA where relevant; **never alarmist** (no-KYC-wall: payouts is a
  gentle nudge, not a door-blocker).
- **Consistency (Part B).** One `@heelar/ui` tokens source shared with the
  client app; shared chrome/empty/skeleton conventions — the conformance
  spine (X5) every later Studio surface (D2–D14) is held to.
- **Dark mode + a11y + offline** baked in: icon-only nav + bell labelled;
  focus order; ≥44pt/48dp; works offline from cache with a calm banner.

## 4 · Net-new in the wiring (not the visuals)

- **Badge count composition** (messages / reviews-needing-reply /
  notifications-unread) from their lightweight count sources.
- **Banner binding** to `practitionerStatus` / `onboardingComplete` / payout.
- **Live-notification transport** — poll vs subscription (confirm).
- Seams already resolved: account model (one account, role-aware); search
  composes over `getPractitionerAll*`; switch needs no backend op.

## 5 · Acceptance / QA gate

Sheet **`Practitioner shell + connective`**: every state rendered + verified
on the build → Status → Verified → dashboard updated.
- **Security (STRIDE):** Auth/session/token — the role-switch is an
  authorization boundary (a client must not reach practitioner data) +
  Client↔API edge — notifications and search scoped to the practitioner
  (**IDOR**). Update abuse-case Status in `Use-case master`.
- **Failure testing:** every failure/offline/switch-fail/feed-fail/
  search-fail state; test pyramid; **real-device + low-end-Android** QA
  (tab bar, sheets, switch).
- **A11y + perf:** `Global baseline` + icon-only nav/bell labelled + focus
  order + ≥44pt/48dp; the shell is the hot path — fast mount, list
  virtualization in feed/search, INP on tab switch.
- **Consistency (Part B):** this surface sets the conformance spine (X5).

## 6 · Brand laws held

Poppins only — **Heart = Poppins italic (`--font-heart`); no Lora** · glass
nav-layer only, shadow-lifted cards (no borders) · editorial hierarchy ·
tokens · dark mode · 0.1Hz stillness, **no pulsing** · skeletons not
spinners · sentence-case eyebrows · **no manufactured urgency** — banners
calm not alarmist, notices a careful colleague (remedy-first, "returns the
moment it's remedied"), the empty notification state warm.
