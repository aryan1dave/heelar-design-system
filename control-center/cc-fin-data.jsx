/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — FINANCIAL shared data (F1–F4)
// One ledger, three windows. One coherent story across rooms:
// Maya's failed payout · Aaron's negative balance · Putu (Wise/IDR) ·
// the cancelled-workshop dispute · the same-card anomaly.
// GBP-first (schema currency-keyed) · Stripe processing PASSES THROUGH
// on the practitioner side (their 85% is net of the fee, itemised on
// their ledger — never a platform cost) · tax = fields + export only.
// ════════════════════════════════════════════════════════════════

const FIN_SOLVENCY = { cash: 18240, owed: 11930, settled: 7210, pending: 4720, free: 6310 };

const FIN_PULSE = {
  run: { date: "Friday 14 Jun", count: 23, total: 4812 },
  mrr: 3840, mrrUp: true, pool: 1920,
  disputeRate: 0.2, disputeAlert: 0.5, refundRate: 3.1,
};

const FIN_EXCEPTIONS = [
  { id: "ex-payout", group: "Failed payouts", n: 2, sev: "strong", rows: [
    { who: "Maya R.", line: "£206 · bank account closed", acts: [["Fix method", "ledger:maya"], ["Retry", "toast:Retry queued — runs against the fixed method"]] },
    { who: "Jon Park", line: "£88 · account restricted by Stripe", acts: [["Fix method", "ledger:jon"], ["Retry", "toast:Retry queued"]] },
  ]},
  { id: "ex-dunning", group: "Dunning exhausted", n: 1, sev: "amber", rows: [
    { who: "Dana K.", line: "Course installment · £64 · 3 attempts over 7 days", acts: [["Review", "dunning"]] },
  ]},
  { id: "ex-refunds", group: "Refunds awaiting action", n: 3, sev: "amber", rows: [
    { who: "Forest breath walk", line: "10 × £35 · practitioner cancellation cascade", acts: [["Open the booking", "route:sess/w-canc"]] },
    { who: "Sound bath · Mia L.", line: "£30 · client cancelled inside the window", acts: [["Open the booking", "route:sessions/overview"]] },
    { who: "1:1 somatic · refund approved", line: "£80 · awaiting execution", acts: [["Execute refund", "refund:80"]] },
  ]},
  { id: "ex-anomaly", group: "Anomalies", n: 1, sev: "amber", rows: [
    { who: "Same card · two accounts", line: "3 bookings · £126 at risk · reviewed by a human before anything happens", acts: [["Review", "risk"]] },
  ]},
  { id: "ex-blocked", group: "Rail blocked", n: 2, sev: "quiet", rows: [
    { who: "Sam Okafor", line: "Payouts not enabled — Connect onboarding incomplete", acts: [["Nudge", "toast:Nudge sent — templated, logged"]] },
    { who: "Putu Ardika", line: "Wise recipient — verification pending", acts: [["Nudge", "toast:Nudge sent — templated, logged"]] },
  ]},
  { id: "ex-negative", group: "Negative balances", n: 1, sev: "quiet", rows: [
    { who: "Aaron T.", line: "−£38 · refund of 2 Jun session · recovering from next earnings", acts: [["View ledger", "ledger:aaron"]] },
  ]},
  { id: "ex-clawback", group: "Clawback challenges", n: 1, sev: "amber", rows: [
    { who: "Aaron T.", line: "Challenges the −£38 reversal — “I delivered that session” · payouts unaffected while reviewed", acts: [["Review", "clawback"]] },
  ]},
  { id: "ex-early", group: "Early payout requests", n: 1, sev: "quiet", rows: [
    { who: "Leila H.", line: "Requests £412 ahead of Friday — moving house · Connect rail allows it", acts: [["Review", "early"]] },
  ]},
  { id: "ex-holds", group: "Holds aging", n: 1, sev: "quiet", rows: [
    { who: "Daniel Reyes", line: "Hold · “dispute window” · 34 days old — the dispute closed; review or lift", acts: [["Review hold", "holdaging"]] },
  ]},
  { id: "ex-disputes", group: "Disputes", n: 1, sev: "strong", rows: [
    { who: "Sound bath workshop", line: "£45 · 'service not received' · evidence due in 6 days", acts: [["Open the case", "dispute"]] },
  ]},
];

// F2 — streams (month)
const FIN_STREAMS = [
  { k: "Sessions", gross: 12400, trend: [8, 9, 9, 10, 11, 12] },
  { k: "Courses", gross: 6200, trend: [4, 5, 5, 6, 6, 6] },
  { k: "Workshops", gross: 4100, trend: [3, 3, 4, 4, 4, 4] },
  { k: "Circles", gross: 2580, trend: [1, 1.4, 1.8, 2, 2.3, 2.6], recurring: true },
  { k: "Journeys", gross: 3840, trend: [2, 2.5, 3, 3.2, 3.6, 3.8] },
  { k: "Content (paid)", gross: 880, trend: [0.5, 0.6, 0.7, 0.7, 0.8, 0.9] },
  { k: "Heelar+", gross: 3840, hplus: true, trend: [2.4, 2.7, 3, 3.2, 3.6, 3.8] },
  { k: "Bazaar", gross: 2140, ref: true, trend: [1.5, 1.6, 1.8, 1.9, 2, 2.1] },
];
const FIN_HONESTY = { gross: 31400, toPracs: 26690, platform: 4710 };
const FIN_PNL = {
  recognized: 29260, deferred: 2140,
  costs: [["AWS infrastructure", 1240], ["BigBlueButton hosting", 680], ["Stripe processing", 412], ["Wise fees", 38], ["Tools & services", 290]],
};
const FIN_BUDGETS = [
  ["Practitioner acquisition", 1200, 980], ["Infrastructure", 2200, 1958], ["Marketing", 800, 410], ["Support tooling", 400, 290],
];
const FIN_CLOSE = [
  { t: "Reconcile Stripe ↔ ledger ↔ bank", done: "Rajiv · 1 Jun" },
  { t: "Pool run executed", done: "Aryan · 1 Jun" },
  { t: "Statements issued", done: "system · 1 Jun" },
  { t: "Accountant export (CSV · tax-line fields)", done: null },
];

// F3 — the Friday run, grouped by rail
// (Tier-3 backend contract: run idempotency keys · resume-not-rerun ·
//  pool rounding = largest-share gets the remainder penny · FX re-quote
//  + amount lock at execution · preview staleness re-checked at process)
const FIN_RUN = {
  date: "Friday 14 Jun", total: 4812, count: 23,
  holidayNote: "14 Jun is a normal banking day — bank-holiday Fridays run the next business day, and the card says so.",
  twoPerson: "Under the £10,000 two-person threshold — your confirm alone executes. Larger runs require a second founder.",
  rails: [
    { rail: "Stripe Connect", n: 19, total: 4102, rows: [
      ["Maya R.", 206, "hold-method", "Connect · GBP"], ["Leila H.", 412, null, "Connect · GBP"], ["Aaron T.", 0, "negative", "Connect · GBP · −£38 netted"],
      ["Nadia Rahman", 388, null, "Connect · GBP"], ["Tomás Lind", 521, null, "Connect · GBP"], ["Daniel Reyes", 344, null, "Connect · GBP"],
    ], more: 13 },
    { rail: "Wise", n: 3, total: 618, fx: "→ IDR, AUD — FX locked at execution", rows: [
      ["Putu Ardika", 206, "fx:Rp 4.21M at 20,430", "Wise · IDR · verified"], ["Wayan Sari", 188, "fx:Rp 3.84M at 20,430", "Wise · IDR · verified"], ["Ella Brooks", 224, "fx:A$ 428 at 1.91", "Wise · AUD · verified"],
    ]},
    { rail: "Manual", n: 1, total: 92, rows: [["Amara Diop", 92, "manual", "Manual · bank transfer · XOF"]] },
  ],
  lagGroup: { label: "Paying next Friday — first-month lag", n: 4, total: 402 },
  quietGroups: [
    { icon: "lock", label: "Held 48h — bank details changed", rows: [["Grace Liu", 184, "changed Tue 22:14 · notified at her verified email · releases Thu — takeover protection"]] },
    { icon: "clock", label: "Below the £25 minimum — rolling to next Friday", rows: [["Noor S.", 14.5, "rolls forward · visible on her ledger, never silent"], ["Sam Okafor", 6.8, "rolls forward · monthly cadence would suit — suggest it"]] },
    { icon: "user", label: "Suspended — still owed", rows: [["Marcus D. (suspended)", 56, "earned before suspension — their money flows unless a fraud hold is applied"]] },
  ],
  history: [
    ["Fri 7 Jun", "22 practitioners · £4,415 · 1 failed (retried ✓)"],
    ["Fri 31 May", "21 practitioners · £4,102 · clean"],
    ["Fri 24 May", "20 practitioners · £3,890 · clean"],
  ],
};

// per-practitioner ledgers (the one-ledger law)
const FIN_LEDGERS = {
  maya: {
    id: "maya", name: "Maya R.", col: "#0F4E29", rail: "Stripe Connect · GBP", railState: "method-failed",
    railLine: "Bank account closed — payout of £206 failed Fri 7 Jun", balance: 206,
    rows: [
      ["earning", "1:1 somatic session · Raj P. · 85% less £1.46 processing", 66.54, "settled", "8 Jun", "sess/s-done"],
      ["earning", "Breathwork for sleep · Ellie M.", 38.25, "pending · settles 13 Jun", "12 Jun", "sessions/overview"],
      ["pool", "Heelar+ pool · May share 18%", 346.0, "settled", "1 Jun", null],
      ["payout", "Payout · Fri 7 Jun — FAILED · bank account closed", -206.0, "failed", "7 Jun", null],
      ["earning", "Foundations of Breath · installment 2/3 · Sofia M.", 54.4, "settled", "4 Jun", null],
      ["no-show", "No-show charge · half · Dana K.", 19.13, "settled", "5 Jun", "sess/s-noshow"],
    ],
  },
  aaron: {
    id: "aaron", name: "Aaron T.", col: "#A96127", rail: "Stripe Connect · GBP", railState: "ok", balance: -38,
    negative: "−£38 · refund of 2 Jun session · recovering from next earnings — never an invoice",
    challenge: "Aaron challenges this reversal — “I delivered that session; the client cancelled after it ran.” Connection log shows 58 minutes in room.",
    rows: [
      ["refund", "Refund reversal · sound bath 2 Jun · clawback of 85%", -38.0, "reversed", "9 Jun", null],
      ["earning", "Evening Stillness · 14 plays (paid tier)", 11.9, "pending · settles 14 Jun", "11 Jun", null],
      ["payout", "Payout · Fri 7 Jun", -188.0, "paid", "7 Jun", null],
      ["earning", "Yin circle · monthly renewal × 8", 190.4, "settled", "5 Jun", null],
    ],
  },
  putu: {
    id: "putu", name: "Putu Ardika", col: "#0E7490", rail: "Wise · IDR · verified", railState: "ok", balance: 206,
    rows: [
      ["earning", "Balinese sound ceremony · workshop × 6", 153.0, "settled", "9 Jun", null],
      ["earning", "Morning breath · 1:1 · 2 sessions", 76.5, "settled", "8 Jun", null],
      ["payout", "Payout · Fri 7 Jun · £182 → Rp 3.72M at 20,415", -182.0, "paid", "7 Jun", null],
      ["pool", "Heelar+ pool · May share 2%", 38.4, "settled", "1 Jun", null],
    ],
  },
  jon: {
    id: "jon", name: "Jon Park", col: "#6F5CA7", rail: "Stripe Connect · GBP", railState: "restricted",
    railLine: "Account restricted by Stripe — identity re-verification requested", balance: 88,
    rows: [
      ["earning", "Evening calm circle · renewal × 4", 95.2, "settled", "6 Jun", null],
      ["payout", "Payout · Fri 7 Jun — FAILED · account restricted", -88.0, "failed", "7 Jun", null],
    ],
  },
};

// the pool run (monthly, from C5 engagement shares)
const FIN_POOL = {
  month: "May", pot: 1920,
  rows: [["Maya R.", 18, 346], ["Leila H.", 14, 269], ["Nadia Rahman", 11, 211], ["Aaron T.", 9, 173], ["Tomás Lind", 8, 154], ["Putu Ardika", 2, 38], ["31 others", 38, 729]],
  statement: { name: "Maya R.", share: 18, amount: 346, line: "Your practices were 18% of member engagement in May → £346. Calculated from completion-weighted plays across all Heelar+ members — the same numbers you see in your Studio." },
};

const FIN_YEAREND = { year: 2026, eligible: 41, missing: [["Leila H.", "UK · UTR missing"], ["Ella Brooks", "AU — out of scope, verify"], ["Daniel Reyes", "ES · NIF missing"]] };
const FIN_DORMANT = [["Freya Lund (off-platform)", 24, "180d · second outreach sent"], ["Marcus D. (suspended)", 56, "90d · first outreach sent"]];

// F4 — transactions
const FIN_TX = [
  ["charge", "1:1 somatic session · Raj P. → Maya R.", 80.0, "settled", "8 Jun", "Connect"],
  ["payout", "Friday run · Leila H.", -412.0, "paid", "7 Jun", "Connect"],
  ["refund", "Sound bath · Mia L. · full tier", -30.0, "reversed", "9 Jun", "Connect"],
  ["charge", "Heelar+ monthly · Ellie M.", 9.99, "settled", "4 Jun", "Platform"],
  ["no-show", "Half charge · Dana K. → Maya R.", 22.5, "settled", "5 Jun", "Connect"],
  ["charge", "Course installment 2/3 · Sofia M.", 64.0, "settled", "4 Jun", "Platform"],
  ["payout", "Friday run · Putu Ardika · £182 → Rp 3.72M", -182.0, "paid", "7 Jun", "Wise"],
  ["pool", "May pool · Maya R.", 346.0, "settled", "1 Jun", "Ledger"],
  ["charge", "Circle renewal · Tom B.", 28.0, "pending · settles 13 Jun", "11 Jun", "Platform"],
  ["refund", "Forest breath walk cascade · 10 × £35", -350.0, "reversed", "11 Jun", "Connect"],
  ["charge", "Bazaar order #2241 (referenced)", 64.0, "settled", "10 Jun", "Bazaar"],
  ["charge", "Workshop · Cold exposure 101 · Noah B.", 60.0, "settled", "9 Jun", "Connect"],
];

const FIN_DISPUTE = {
  amount: 45, reason: "Service not received", due: "6 days", client: "T. Bryce", item: "Sound bath — deep rest · 18 May",
  pack: [
    ["Booking record", "Booked 12 May · paid £45 · policy shown at purchase: full refund ≥24h", true],
    ["Attendance", "Connection log: joined 17:32 · left 18:46 · 74 min in room", true],
    ["Intake & consent", "Consent signed 14 May, 21:14 (fact only)", true],
    ["Cancellation policy", "No cancellation requested before the session", true],
  ],
  accounting: "If lost: £45 reversed from Daniel R.'s ledger + £15 dispute fee to platform",
};
const FIN_RISK = {
  case: { title: "Same card · two accounts", evidence: ["3 bookings in 41 minutes · same card fingerprint", "Accounts created 2 days apart · same device family", "£126 of bookings with Maya R. · all 'first session free' eligible"], who: "accounts: ellie.m+1@…, e.marsh.new@…" },
  policy: ["Velocity: >3 bookings/hour on one card → review", "New account + new card + high value → hold payouts", "Radar: standard rules · 0 blocked this month"],
};

// ─── F2 DEEP — offering-level revenue + per-stream economics ───
const FIN_DEEP = {
  Sessions: {
    units: "bookings", count: 187, avg: 66.3, refundRate: 2.4,
    econ: [["Direct cost", "2,140 BBB room-minutes · £0.16/min → £342"], ["Processing (passed through)", "1.8% · £223 — deducted on the practitioner side, itemised on their ledgers"], ["Contribution", "£1,860 platform share − £342 direct → £1,518 · 82% margin"]],
    rows: [
      ["1:1 somatic session", "Maya R.", 42, 3360, 80, [2.6, 2.8, 3.0, 3.1, 3.2, 3.4]],
      ["Breathwork for sleep", "Maya R.", 51, 2295, 45, [1.8, 1.9, 2.0, 2.2, 2.2, 2.3]],
      ["Breath for busy minds", "Tomás Lind", 28, 1960, 0, [1.4, 1.5, 1.6, 1.7, 1.9, 2.0]],
      ["Somatic release", "Leila H.", 19, 1520, 80, [1.6, 1.5, 1.5, 1.5, 1.5, 1.5]],
      ["Grounding hour", "Nadia Rahman", 23, 1265, 55, [0.9, 1.0, 1.1, 1.2, 1.2, 1.3]],
      ["Morning breath · 1:1", "Putu Ardika", 24, 1080, 45, [0.5, 0.7, 0.8, 0.9, 1.0, 1.1]],
      ["Breathwork for anxiety", "Maya R.", 14, 630, 45, [0.7, 0.7, 0.6, 0.6, 0.6, 0.6]],
      ["Stillness 1:1", "Jon Park", 9, 290, 0, [0.5, 0.4, 0.4, 0.3, 0.3, 0.3]],
    ]},
  Courses: {
    units: "enrolments", count: 41, avg: 151.2, refundRate: 1.8, deferred: 1240,
    econ: [["Recognition", "installments recognise as modules release — £1,240 still deferred"], ["Direct cost", "video delivery · £84 storage + egress"], ["Contribution", "£930 platform share − £146 direct → £784 · 84% margin"]],
    rows: [
      ["Foundations of Breath", "Maya R.", 16, 2880, 180, [1.9, 2.1, 2.3, 2.5, 2.7, 2.9]],
      ["The Listening Body", "Leila H.", 8, 1440, 180, [1.2, 1.2, 1.3, 1.4, 1.4, 1.4]],
      ["Sleep, Restored", "Daniel Reyes", 9, 1080, 120, [0.6, 0.7, 0.8, 0.9, 1.0, 1.1]],
      ["Roots & Rhythm", "Aaron T.", 8, 800, 100, [0.9, 0.8, 0.8, 0.8, 0.8, 0.8]],
    ]},
  Workshops: {
    units: "seats", count: 96, avg: 42.7, refundRate: 8.5, refundNote: "elevated — the Forest breath walk cancellation cascade (£350) sits in this month",
    econ: [["Direct cost", "BBB rooms · £68 + venue fees pass through to practitioners"], ["Contribution", "£615 platform share − £94 direct → £521 · 85% margin"]],
    rows: [
      ["Sound bath — deep rest", "Daniel Reyes", 36, 1080, 30, [0.8, 0.9, 0.9, 1.0, 1.1, 1.1]],
      ["Cold exposure 101", "Leo Marsh", 22, 1320, 60, [1.0, 1.1, 1.2, 1.2, 1.3, 1.3]],
      ["Writing the wound", "Leila H.", 18, 810, 45, [0.6, 0.7, 0.7, 0.8, 0.8, 0.8]],
      ["Forest breath walk", "Leo Marsh", 10, 350, 35, [0.4, 0.4, 0.4, 0.4, 0.4, 0.35]],
      ["Evening wind-down live", "Lena Vogt", 10, 540, 54, [0.3, 0.4, 0.4, 0.5, 0.5, 0.54]],
    ]},
  Circles: {
    units: "members", count: 120, avg: 21.5, refundRate: 0.6, mrr: 2580, churn: 2.1, arpu: 21.5, netAdds: 7,
    econ: [["Recurring", "£2,580 MRR · +7 net members · churn 2.1%/mo → ~£1,020 avg member LTV"], ["Direct cost", "weekly BBB rooms · £112"], ["Contribution", "£387 platform share − £112 direct → £275 · 71% margin — the compounding stream"]],
    rows: [
      ["Anxiety & calm circle", "Nadia Rahman", 12, 336, 28, [0.25, 0.27, 0.28, 0.3, 0.32, 0.34], "+2 · 0 left"],
      ["Evening calm circle", "Jon Park", 9, 252, 28, [0.22, 0.23, 0.24, 0.25, 0.25, 0.25], "+1 · 1 left"],
      ["Yin circle — Sunday", "Aaron T.", 23, 644, 28, [0.5, 0.55, 0.58, 0.6, 0.62, 0.64], "+3 · 1 paused"],
      ["Grief circle", "Nadia Rahman", 11, 308, 28, [0.28, 0.29, 0.3, 0.3, 0.31, 0.31], "steady"],
      ["Morning pages circle", "Leila H.", 14, 392, 28, [0.3, 0.32, 0.35, 0.37, 0.38, 0.39], "+2"],
      ["Sunday stillness", "Jon Park", 8, 224, 28, [0.3, 0.28, 0.26, 0.25, 0.23, 0.22], "−2 · in notice"],
      ["Breath circle — Ubud", "Putu Ardika", 15, 424, 28, [0.2, 0.25, 0.3, 0.35, 0.4, 0.42], "+4 · growing"],
    ]},
  Journeys: {
    units: "participants", count: 26, avg: 147.7, refundRate: 1.2, deferred: 900,
    econ: [["Recognition", "cohort weeks recognise as they deliver — £900 deferred"], ["Direct cost", "calls + woven content · £71"], ["Contribution", "£576 platform share − £71 direct → £505 · 88% margin"]],
    rows: [
      ["Grief, Gently", "Leila H.", 9, 2880, 320, [2.2, 2.4, 2.5, 2.6, 2.8, 2.9]],
      ["Returning to the Body", "Aisha Bello", 9, 960, 320, [0.8, 0.85, 0.9, 0.92, 0.95, 0.96]],
    ]},
  "Content (paid)": {
    units: "unlocks", count: 104, avg: 8.5, refundRate: 0.4,
    econ: [["Direct cost", "audio streaming · £22"], ["Contribution", "£132 platform share − £22 direct → £110 · 83% margin"]],
    rows: [
      ["Evening Stillness — a body scan", "Aaron T.", 38, 323, 8.5, [0.2, 0.22, 0.25, 0.28, 0.3, 0.32]],
      ["Sleep stories vol. 2", "Daniel Reyes", 31, 264, 8.5, [0.2, 0.21, 0.23, 0.24, 0.25, 0.26]],
      ["Rain on leaves · long form", "Nadia Rahman", 35, 293, 8.5, [0.18, 0.2, 0.24, 0.26, 0.28, 0.29]],
    ]},
  "Heelar+": {
    units: "subscribers", count: 612, avg: 6.3, refundRate: 0.3, mrr: 3840, churn: 3.1, arpu: 6.27,
    econ: [["Split", "50% retained (£1,920) · 50% to the practitioner pool by engagement share"], ["Mix", "388 monthly · 224 annual (deferred) · 64 trials · 62% convert"], ["Contribution", "£1,920 retained − £86 delivery → £1,834 — funds the free tier"]],
    rows: [
      ["Monthly · £9.99", "388 subscribers", 388, 3876 * 0.79, 9.99, [2.8, 2.9, 3.0, 3.0, 3.05, 3.1]],
      ["Annual · £5.99/mo", "224 subscribers", 224, 1342 * 0.55, 71.88, [0.5, 0.55, 0.6, 0.65, 0.7, 0.73]],
    ]},
};

// ─── F2 DEEP — the P&L statement (June open vs May closed) ───
const FIN_PNL2 = {
  revenue: [
    ["Platform share · sessions (15%)", 1860, 1740], ["Platform share · courses", 930, 870], ["Platform share · workshops", 615, 690],
    ["Platform share · circles", 387, 352], ["Platform share · journeys", 576, 540], ["Platform share · content", 132, 118],
    ["Heelar+ retained (after pool)", 1920, 1840], ["No-show & other", 180, 145],
  ],
  deferredMove: ["+£310 into deferred this month", 2140],
  direct: [["BBB session hosting", 680, 640], ["Stripe processing · platform charges only", 96, 88], ["Wise payout fees", 38, 31], ["Media storage & egress", 106, 98]],
  opex: [["AWS infrastructure", 1240, 1212], ["Tools & services", 290, 290], ["Support & ops", 180, 160]],
};

// ─── F2 DEEP — costs with unit economics + budgets with pace ───
const FIN_COSTS2 = [
  { group: "Delivery (scales with healing)", lines: [
    ["BBB session hosting", 680, "2,140 room-minutes · £0.32/min · £0.21 per booking", [0.52, 0.55, 0.58, 0.61, 0.64, 0.68], 6],
    ["Stripe processing · platform charges", 96, "Heelar+ & rail 2–4 charges only — practitioner-side fees pass through to their ledgers", [0.08, 0.082, 0.085, 0.088, 0.09, 0.096], 6],
    ["Wise payout fees", 38, "3 payouts · £0.42 + 0.4% FX — cheaper than losing Bali", [0.01, 0.015, 0.02, 0.025, 0.03, 0.038], 23],
    ["Media storage & egress", 106, "1.4 TB streamed · £0.07/GB", [0.07, 0.08, 0.09, 0.09, 0.1, 0.106], 8],
  ]},
  { group: "Infrastructure (mostly fixed)", lines: [
    ["AWS", 1240, "compute + DB + queues · £0.30 per active client/mo", [1.1, 1.12, 1.15, 1.18, 1.21, 1.24], 2],
    ["Tools & services", 290, "email, monitoring, design · 13 seats", [0.29, 0.29, 0.29, 0.29, 0.29, 0.29], 0],
  ]},
  { group: "People-adjacent", lines: [
    ["Support & ops", 180, "contracted hours · scales with exceptions, not volume", [0.12, 0.13, 0.14, 0.15, 0.16, 0.18], 12],
  ]},
];
const FIN_BUDGETS2 = [
  ["Delivery costs", 1400, 1236, "on pace · ~£1,310 by close", "ok"],
  ["Infrastructure", 1600, 1530, "watch — AWS creeping +2%/mo", "watch"],
  ["Practitioner acquisition", 1200, 980, "on pace · ~£1,040", "ok"],
  ["Marketing", 800, 410, "under — launch push lands next month", "ok"],
  ["Support tooling", 400, 415, "over by £15 — annual renewal hit this month", "over"],
];

window.CCFinData = { FIN_SOLVENCY, FIN_PULSE, FIN_EXCEPTIONS, FIN_STREAMS, FIN_HONESTY, FIN_PNL, FIN_BUDGETS, FIN_CLOSE, FIN_RUN, FIN_LEDGERS, FIN_POOL, FIN_YEAREND, FIN_DORMANT, FIN_TX, FIN_DISPUTE, FIN_RISK, FIN_DEEP, FIN_PNL2, FIN_COSTS2, FIN_BUDGETS2 };
