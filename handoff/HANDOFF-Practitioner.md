# HANDOFF — Practitioner (Creator Studio)

Prototypes: **`app/Practitioner web and app/`** (each HTML is a `design-canvas`
holding desktop + mobile + states). Build in `src/components/creator-studio/**`
and `src/components/practitioner/**`, reusing the wired GraphQL/Redux below.

> Every prototype shows **both** desktop (rounded-card sidebar shell) and mobile
> (glass tab bar) — that's why the folder is "web and app". Build both surfaces.

---

## Shell / chrome (build once, wraps everything)
Prototype: `prac-shell.jsx` (`PracShell` mobile / `PracShellWeb` desktop), `Practitioner Mode.html`.
- **Mode switch** — only for `isPractitioner && isAccepted`. Client→practitioner is
  a deliberate threshold (`PMThreshold`). Mobile: bottom "Enter practitioner mode"
  banner (primary) + side pop-out (secondary). Web: account-menu switch. Leaving
  returns to where they were in the client app. (Today accepted practitioners are
  hard-redirected to `/studio` — replace that with the switch.)
- **Nav IA:** desktop sidebar (Practice: Dashboard·Calendar·Offerings·Content·
  Clients·Messages / Grow: Reviews·Earnings / You: Profile·Settings); mobile tabs
  **Dashboard · Offerings · Create(+) · Messages · More**.
- **Topbar** carries the **bell** (notification center) + **search** + Create +
  switch. See Connective tissue below.

---

## Surface map (prototype → real components / queries / mutations)

| Prototype (`app/Practitioner web and app/…`) | Production home | Key queries / mutations / data (reuse) |
|---|---|---|
| `Practitioner Calendar.html` | `creator-studio` calendar | `GET_CREATOR_CALENDAR_EVENTS` (week), `todaySchedule` (today); availability rules (tz-aware), block-time; booking → `/meeting/{id}` (BBB, `MeetingSessionModal`) |
| `Practitioner Messages.html` | client Messages, shared | Reuse the **client** Messages components/threads; practitioner = client + support contexts |
| `Practitioner Earnings.html` | `EarningsPage` | overview `{gross, fees, net, available_balance, pending_balance, payouts_total, lifetime_revenue, currency}`, `revenueByType`, `timeseries`, ledger; `REQUEST_PAYOUT`; `GET_MY_CONNECT_ACCOUNT_STATUS {hasAccount, onboardingComplete, charges/payouts enabled}`; `formatCurrency` (GBP); 85/15 split is real in `gross/fees/net` |
| `Practitioner Libraries.html` | Services + Content pages | offering/content `type`, `status`, `by_type` counts, `view_count`; two homes split by revenue model (Offerings: session/course/workshop/circle/journey · Content: audio/video/blog) |
| `Manage Audio/Video/Blog.html` | per-content management | `view_count`/plays real; **completion/saves/geography/age/retention = needs backend** |
| `Manage Session.html` | session management + bookings | Booking lifecycle `pending→confirmed→completed/cancelled/no_show/refunded`; `cancelBooking`, `rescheduleBooking`, `markComplete` (+confirm); booking carries client, datetime, status, paid/amount, intake responses, consent; global refund policy (Settings) |
| `Manage Course.html` | course management | enrolled learners + per-lesson progress (**progress thin → needs backend**); certificates issue on completion (→ Certificates) |
| `Manage Workshop.html` | workshop management | dated event, roster/capacity/waitlist; join-room→**roll-call** flow (here-count, tap-to-check-in, mark-all, close & save) |
| `Manage Circle.html` | circle management | ongoing membership; **recurring-subscription** earnings logic; recording-as-consent; tiers/capacity; gathering lifecycle + roll-call reuse |
| `Manage Journey.html` | journey management | 4 container models (cohort/small-group/1:1/hybrid); typed week elements; the **Close** (message-led); payment one-time-per-arc **+ installments (confirm)** |
| `Practitioner Clients.html` | Clients/CRM | unified cross-offering timeline (sessions + bazaar), tenure, private notes; relationship model, **not** a sales CRM |
| `Practitioner Reviews.html` | `ReviewsPage` (`/studio/reviews`) | `creator.review {rating, title, body, aspect sub-ratings: knowledge/empathy/punctuality, session_name, session_type, is_flagged, flagged_reason, is_hidden, hidden_reason}`; `replyToReview(reviewId, content)` (one reply); `ReviewAggregates`. Pairs with client review flow (`Leave a Review.html`) |
| `Practitioner Certificates.html` | Certificates | template design + issued list; blockchain QR verify; revoke. Distinct from **own** credentials (`CredentialsPage`) |
| `Practitioner Forms.html` | Intake & Consent | form builder (10 question types), consent rich-text; **versioning + immutable signatures** (never mutate a signed version — new version) |
| `Practitioner Settings.html` | `SettingsPage` (restructured) | 5 groups: Account (email/password/`slug`/timezone IANA/language, `DeleteAccountCard`) · Payouts & tax (Connect embedded onboarding `loadConnectAndInitialize`/`ConnectAccountOnboarding`/`ConnectNotificationBanner`, `resetMyConnectAccount`) · Practice (global policy `cancelUntil`, booking rules, Venues `{name,address,town,country,note}`) · Forms/Credentials/Templates (links) · Notifications prefs `{booking,cancel,review,message,follower,digest}` |
| `Practitioner Profile.html` / `…Live.html` | `ProfilePage` | `creator.tile {type (9), order, title, description, cover_url, aspect, ref_model}`; layout styles `masonry/featured/carousel/featured_hero`; tile color themes; header+story; `ProfileImageCropper`, `MiniGridPreview`, `BentoReadOnly`, `profileGridSizing`. **Mobile = add/reorder/edit/post; desktop = full react-grid-layout drag+resize composer.** Whole-profile preview = real client `Practitioner Profile` |
| `Practitioner Onboarding.html` | `ProfileOnboarding` + becoming-a-practitioner | Reflects back the **vetted application** (`state.user`: `userData`, `modalitiesData`, `insurancesData`); pre-fills tagline/starter tiles; add new modality → `ADD_PRACTITIONER_MODALITY`/`REQUEST_TO_ADD_NEW_MODALITY` (lands `PENDING`/"awaiting review"). SumSub identity + Stripe payouts sequenced trust-first, when-relevant |
| `Practitioner Connective Tissue.html` | cross-cutting | See below |

### Create flow (no single prototype file — it's the Edit entry in each manage view)
`TypeSelectionModal` → per-type authoring canvas → autosave → dignified publish →
lands in the library. `creatorFormMapper.js` maps form→backend. **Levels**
(`LEVELS`: Beginner/Intermediate/Advanced/Practitioner) is now an authoring field
("Who it's for · Experience level"), shown as an offering chip — **not a setting**.
**Groups: cut** (community = Circles, segmentation = Clients) — do not build a
standalone Group entity (ignore `CREATE_NEW_GROUP`/my-group). Content **Templates**
= authoring-adjacent; Settings carries only a link.

### Connective tissue (`Practitioner Connective Tissue.html`)
- **Account states** — `profile.status` active/suspended, `onboarding_complete`.
  `StudioShell` banner: `isReadOnly` (+ `suspensionReason`), `blockingActions[].{message, cta_url}`.
  Build calm **amber** banners (drop the red left-border): read-only · verification-
  in-review (SumSub) · payouts-not-set-up-with-earnings (link Connect) · brand-new welcome.
- **Notification center** (the bell, distinct from Settings prefs):
  `GET_PRACTITIONER_NOTIFICATIONS`, `MARK_PRACTITIONER_NOTIFICATION_AS_READ`,
  `MARK_ALL_PRACTITIONER_NOTIFICATIONS_AS_READ`; `notificationSlice`
  (`setNotifications`, `markOneRead`, `markAllRead`, `unreadCount`);
  `useNotificationSocket`, `useMessageSocket`. Types: `new_booking`,
  `booking_cancelled`, `payment_received`, `payout_status`, `new_review`,
  `new_message` (+ account/interview/insurance/modality from application era).
  **Quiet unread dot — never a red count.**
- **Global search** — "Search Studio" across the practitioner's **own** offerings/
  content/clients (not the public catalog).
- **Cross-surface consistency** — one canonical record per event; Calendar/Clients/
  Messages/Earnings/management all **read the same status**. A mutation in any
  surface updates the record → all surfaces reflect. Don't cache divergent copies.

---

## The action layers (the parts with real consequences — get these right)

- **Bookings (session):** confirm/decline (pending) · join room (BBB, when due) ·
  reschedule (`rescheduleBooking`, propose time) · cancel (`cancelBooking` — show
  the **global** refund policy + the refund that applies, money-clarity) · mark
  complete / no-show (`markComplete`) · message / view client / review intake.
- **Workshop/Circle roll-call:** join room → here-count meter → tap-to-check-in /
  mark-all → close & save. Circle gatherings reuse this; **recording is consent-gated**.
- **Course/Journey:** enrollment management (refund per global policy); issue
  certificate on completion; journey **Close** is a deliberate warm ending, not "100%".
- **Reviews:** reply once; flag/hide **only for genuinely inappropriate content**
  (the UX must discourage hiding honest criticism). Sub-ratings shown gently.
- **Payouts:** weekly (Friday) cadence; `REQUEST_PAYOUT`; Connect status banner if
  action needed. Tax handled in Connect onboarding; add a year-to-date **earnings
  statement export** (small gap).

---

## Gaps — `Sample · needs backend` (build the UI, wire later)
Everywhere a prototype shows the **"Sample · needs backend"** flag, the analytic is
*designed but unwired*. Surface the real metric where it exists, show "—"/"coming"
otherwise — **never fabricate a number.**
- Per-offering analytics beyond counts: **completion rate, saves** (audio/video),
  **read-depth / scroll-completion** (blog), **retention curve, viewer types**
  (video), **unique vs returning, drop-off** (audio/video/blog).
- **Geography + age** demographics (all content/offering stats).
- Per-lesson **course progress**, per-participant **journey arc position**.
- **Repeat-client rate** (session), per-individual-offering revenue.
- Practitioner-facing **invoices/receipts** per transaction/payout; **annual
  earnings statement** export (service exists server-side, not surfaced).
- **Practitioner-initiated refunds** — confirm whether allowed (vs admin-only);
  design exists, gate per backend.

## To confirm (design-side, non-blocking)
- **Journey installments** — one-time-per-arc is confirmed from code; confirm the
  "3 installments" option is real, not just a label.
- **§7 profile post → Discover** — the share/post primitive backend (reuse
  `creator.content` vs new model) needs resolving before the share card is functional.

## Per-surface checklist (states every build must cover)
All surfaces: **loading (skeletons, no pulse) · error (calm retry) · empty/first-run
· dark mode · reduced-transparency fallback (solid bar) · reduced-motion.**
Plus per surface:
- **Calendar:** day/week/month/agenda; tz mismatch shown; block-time; intake/consent on a booking; join when due.
- **Manage (all):** segmented Stats · Preview · Edit (+ Bookings/Learners/Roster/Members/Participants action segment); Preview has **App/Desktop toggle rendering the real client screen**; draft / zero / live / paused / archived.
- **Earnings:** zero / pending-vs-available / Connect not-set-up / Connect action-needed / refund in ledger / payout in-transit vs paid.
- **Reviews:** no-reviews (no solicit nudge) / unreplied queue / replied / flagged / hidden / negative-but-fair (encourage graceful reply) / mixed aspects.
- **Profile:** empty first-run / few vs rich grid / adding / dragging / editing tile / featured-ref to unpublished offering / preview / photo-crop / saving.
- **Onboarding:** new-user vs existing-client entry; reflect-back verified modalities; add unverified modality (awaiting-review); skip; finish-early; verification/payouts when-relevant.
- **Connective tissue:** read-only / verification / payouts-pending / brand-new; notif empty/unread/all-read; search prompt/results/no-results; offline.
