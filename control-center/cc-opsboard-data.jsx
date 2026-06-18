/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — OPS BOARD + DATA RIGHTS · sample data
// Everything the board renders from. States are "exact" per CD Brief 13.
// status: ok (sage) | attn (amber) | crit (deep-warning, two permitted classes)
// ════════════════════════════════════════════════════════════════

// little deterministic sparkline series (24h buckets)
const spark = (seed, n = 24) => {
  const out = [];
  let v = seed;
  for (let i = 0; i < n; i++) { v = (v * 1103515245 + 12345) % 97; out.push(8 + (v % 34)); }
  return out;
};

// ─────────────────────────────────────────────────────────────
// PANEL 1 — Jobs & schedules
// ─────────────────────────────────────────────────────────────
const JOBS = [
  { id: "occurrence-generation", name: "occurrence-generation", rhythm: "hourly", last: "38m ago · 4.2s", next: "in 22m", state: "settled" },
  { id: "cascade-legs", name: "cascade-legs", rhythm: "hourly", last: "8m ago · 6.1s", next: "in 52m", state: "failed", basis: "attempt 3 of 3 · DLQ 2", dlq: 2 },
  { id: "payout-failure-sweep", name: "payout-failure-sweep", rhythm: "nightly 02:00", last: "9h ago · 11.4s", next: "tonight 02:00", state: "settled" },
  { id: "insurance-expiry-sweep", name: "insurance-expiry-sweep", rhythm: "nightly 02:00", last: "9h ago · 2.8s", next: "tonight 02:00", state: "settled" },
  { id: "interview-reminders", name: "interview-reminders", rhythm: "hourly", last: "no report in 3h", next: "overdue", state: "silent", basis: "no report in 3h — treated as down" },
  { id: "gdpr-export-assemble", name: "gdpr-export-assemble", rhythm: "hourly", last: "12m ago · 18.0s", next: "in 48m", state: "settled" },
  { id: "dunning", name: "dunning", rhythm: "nightly 02:00", last: "9h ago · 5.5s", next: "tonight 02:00", state: "settled" },
  { id: "anchor-batch", name: "anchor-batch", rhythm: "nightly 02:00", last: "7h ago · 41.0s", next: "tonight 02:00", state: "late", basis: "finished 22m past rhythm" },
  { id: "segment-derivation", name: "segment-derivation", rhythm: "nightly 02:00", last: "9h ago · 9.2s", next: "tonight 02:00", state: "settled" },
  { id: "scheduled-publishes", name: "scheduled-publishes", rhythm: "Fridays 09:00", last: "Fri · 1.1s", next: "Fri 09:00", state: "settled" },
  { id: "classifier-queue", name: "classifier-queue", rhythm: "hourly", last: "14m ago · 7.7s", next: "in 46m", state: "settled" },
  { id: "ses-events", name: "ses-events", rhythm: "hourly", last: "3m ago · 1.9s", next: "in 57m", state: "settled" },
];

// dead-letter items for cascade-legs
const DLQ_ITEMS = [
  { id: "dl-1", payload: "session #SS-8841 · cascade leg 2 of 3 · Maya R. → 4 followers", error: "TimeoutError: occurrence-service did not respond in 8s", at: "8m ago" },
  { id: "dl-2", payload: "session #SS-8839 · cascade leg 3 of 3 · Tomás L. → 2 followers", error: "TimeoutError: occurrence-service did not respond in 8s", at: "8m ago" },
];

// ─────────────────────────────────────────────────────────────
// PANEL 2 — Webhooks & integrations
// ─────────────────────────────────────────────────────────────
const WEBHOOKS = [
  { id: "stripe", name: "Stripe", last: "2m ago", spark: spark(7), sig: 0, backlog: 0, state: "ok", basis: "charges + payouts flowing" },
  { id: "wise", name: "Wise", last: "47m ago", spark: spark(13), sig: 0, backlog: 0, state: "attn", basis: "no events 47m · usually <5m apart" },
  { id: "bbb", name: "BBB hooks", last: "31m ago", spark: spark(21), sig: 0, backlog: 0, state: "ok", basis: "meeting + recording events applied", assert: "Hook registration verified · 06:00" },
  { id: "ses", name: "SES events", last: "3m ago", spark: spark(31), sig: 0, backlog: 0, state: "ok", basis: "deliveries + bounces flowing" },
  { id: "sendcloud", name: "Sendcloud", last: "5m ago", spark: spark(41), sig: 0, backlog: 214, state: "attn", basis: "214 queued" },
];

// ─────────────────────────────────────────────────────────────
// PANEL 3 — BBB server operations
// ─────────────────────────────────────────────────────────────
const BBB = {
  state: "stopped", // stopped | running
  stoppedSince: "14 May",
  metrics: [
    { label: "Provision failures", value: "0.4%", sub: "7-day rate" },
    { label: "Recording backlog", value: "2 processing", sub: "oldest 6m" },
    { label: "Avg join time", value: "3.1s", sub: "last live day" },
  ],
  rooms: 4, roomsCap: 20,
  // sessions scheduled within a stop window → declares an incident
  scheduledTonight: 3,
};

// ─────────────────────────────────────────────────────────────
// PANEL 4 — Credentials & anchors
// ─────────────────────────────────────────────────────────────
const CREDS = {
  batch: { state: "ok", line: "Anchored · 14 credentials · tx 0x4f…a2 · 02:10" },
  wallet: { state: "ok", line: "0.84 MATIC · ~41 days at current rate", balance: "0.84 MATIC", runway: 41 },
  rpc: { state: "ok", line: "Primary healthy · fallback healthy" },
  revocations: { state: "ok", line: "1 this quarter" },
  verify: { state: "attn", traffic: spark(57), line: "Sequential serial probing detected · 312 misses from one ASN", asn: "AS204801" },
};

// ─────────────────────────────────────────────────────────────
// PANEL 5 — Classifier operations
// ─────────────────────────────────────────────────────────────
const CLASSIFIER = {
  prompt: "Prompt v0.4.1 · model pinned",
  queue: 18, dlq: 0,
  locales: [
    { id: "en-GB", precision: 0.94, floor: 0.90, recall: 0.91, vol: "2,140", trend: spark(3), rising: false },
    { id: "ar-AE", precision: 0.88, floor: 0.90, recall: 0.85, vol: "410", trend: spark(9), rising: false, below: true, note: "below floor — flags from this locale paused to human-first" },
    { id: "es-ES", precision: 0.93, floor: 0.90, recall: 0.90, vol: "880", trend: spark(15, 24).map((v, i) => Math.round(v * (1 + i * 0.04))), rising: true, basis: "dismissals 31% ↑ from 12% — miscalibration check" },
  ],
  footer: { state: "ok", line: "Last prompt change · eval passed 14/14 locales · shipped Tue" },
};

// ─────────────────────────────────────────────────────────────
// PANEL 6 — Treasury & money machinery
// ─────────────────────────────────────────────────────────────
const TREASURY = {
  solvency: { cash: "£48,210", owed: "£31,940", free: "£16,270", freePct: 51, thin: false },
  wise: { runDay: false, idleLine: "Idle · next group assembles Fri 06:00", legs: { sent: 14, total: 16, converting: 1, bounced: 1 } },
  backlog: { count: 3, oldest: "4 days", state: "attn" },
};

// the approvals drawer — dual-control items awaiting a second signature
const APPROVALS = [
  { id: "ap-1", type: "Manual payout", amount: "£1,840", requestedBy: "rajiv", at: "13:48", reason: "Stripe restricted Maya O.'s account; verified ID off-platform, paying via Wise rail.", chip: "var(--cc-session)" },
  { id: "ap-2", type: "Write-off £140", amount: "£140", requestedBy: "aryan", at: "11:20", reason: "Duplicate charge on a cancelled workshop — refund already issued, writing off the residual fee.", chip: "var(--cc-workshop)" },
  { id: "ap-3", type: "Hold release £620", amount: "£620", requestedBy: "niketa", at: "Yesterday", reason: "Dispute resolved in practitioner's favour; releasing the held balance from the reserve.", chip: "var(--cc-circle)" },
];

// ─────────────────────────────────────────────────────────────
// THE GDPR QUEUE — Data rights
// ─────────────────────────────────────────────────────────────
const GDPR_CASES = [
  {
    id: "dr-4821", name: "Elena Costa", region: "EU · Portugal", type: "Deletion",
    day: 27, due: "statutory breach Sat", state: "Verifying", assignee: "niketa",
    map: [
      { col: "bookings", action: "anonymised · retained (legal)", by: "niketa", at: "14:02", done: true },
      { col: "messages", action: "tombstoned", by: "niketa", at: "14:03", done: true },
      { col: "reviews", action: "author anonymised", by: "niketa", at: "14:05", done: true },
      { col: "credentials", action: "salt deleted — proof void", by: "rajiv", at: "—", done: false },
      { col: "SES", action: "suppression added", by: "rajiv", at: "14:09", done: true },
      { col: "Stripe", action: "customer deletion called", by: "rajiv", at: "—", done: false },
    ],
    trail: [
      { who: "Elena Costa", what: "submitted an erasure request", at: "Day 1 · 16 May" },
      { who: "System", what: "verified identity via magic link", at: "Day 1 · 16 May" },
      { who: "Niki", what: "assigned the case to herself", at: "Day 3 · 18 May" },
      { who: "Niki", what: "ran the deletion map · 4 of 6 collections resolved", at: "Day 26 · today 14:05" },
    ],
  },
  {
    id: "dr-4790", name: "Marcus Webb", region: "UK · England", type: "Export",
    day: 22, due: "due Fri", state: "Link issued", assignee: "rajiv",
    timeline: [
      { step: "Requested", at: "Day 1 · 21 May", done: true },
      { step: "Assembling", at: "Day 1 · 21 May", done: true },
      { step: "Link issued", at: "Day 19 · today 09:40", done: true },
      { step: "Downloaded", at: "—", done: false },
    ],
    link: { line: "Secure link · expires in 5d · single-notify", expires: "5d" },
    trail: [
      { who: "Marcus Webb", what: "requested a data export", at: "Day 1 · 21 May" },
      { who: "System", what: "assembled the export archive (412 MB)", at: "Day 1 · 21 May" },
      { who: "Rajiv", what: "issued the secure download link", at: "Day 19 · today 09:40" },
    ],
  },
  {
    id: "dr-4655", name: "Aisha Bello", region: "EU · Spain", type: "Rectification",
    day: 19, due: "", state: "In review", assignee: "aryan",
    trail: [
      { who: "Aisha Bello", what: "asked to correct her practitioner display name", at: "Day 1 · 24 May" },
      { who: "Aryan", what: "opened the rectification for review", at: "Day 2 · 25 May" },
    ],
  },
];

window.CCOpsData = {
  JOBS, DLQ_ITEMS, WEBHOOKS, BBB, CREDS, CLASSIFIER, TREASURY, APPROVALS, GDPR_CASES,
};
