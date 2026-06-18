/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — data layer
// Mock data shaped to the live backend. Worklist items map to fields
// on GET_DASHBOARD_SUMMARY (pendingFlags, insuranceExpiry, failedTransfers30d,
// stripeConnectStatus, flaggedReviewCount, missing2faCount, nextPayout) plus
// the ecommerce (cobrand/returns) + communications sources. Each item is
// tagged with which founder it belongs to so the home can adapt focus.
// ════════════════════════════════════════════════════════════════

// ─── Founders (operator profiles → drive worklist focus) ───
const FOUNDERS = {
  aryan: {
    id: "aryan", name: "Aryan", first: "Aryan",
    role: "Platform — everything", email: "aryan@heelar.com",
    colour: "#0F4E29",
    blurb: "The whole platform",
    focus: ["financial", "practitioners", "content", "security", "reviews", "sessions", "clients", "bazaar", "comms", "groups", "compliance"],
    primary: ["financial", "security", "content", "compliance"],
  },
  niketa: {
    id: "niketa", name: "Niketa", first: "Niki",
    role: "Bazaar & practitioners", email: "niki@heelar.com",
    colour: "#A96127",
    blurb: "Bazaar + practitioner relations",
    focus: ["practitioners", "bazaar", "reviews", "content", "groups"],
    primary: ["practitioners", "bazaar", "reviews"],
  },
  rajiv: {
    id: "rajiv", name: "Rajiv", first: "Rajiv",
    role: "Comms, security & technical", email: "rajiv@heelar.com",
    colour: "#462E8A",
    blurb: "Communications + security/technical",
    focus: ["comms", "security", "financial", "compliance"],
    primary: ["comms", "security", "compliance"],
  },
};
const FOUNDER_ORDER = ["aryan", "niketa", "rajiv"];

// ─── Area meta (icon + label + accent token) ───
const AREAS = {
  financial:    { label: "Financial",     icon: "payout",        tone: "var(--cc-session)",  soft: "var(--cc-session-soft)" },
  practitioners:{ label: "Practitioners", icon: "practitioners", tone: "var(--cc-accent)",   soft: "var(--cc-accent-soft)" },
  content:      { label: "Content",       icon: "content",       tone: "var(--cc-course)",   soft: "var(--cc-course-soft)" },
  security:     { label: "Security",      icon: "shield",        tone: "var(--cc-amber)",    soft: "var(--cc-amber-soft)" },
  reviews:      { label: "Reviews",       icon: "reviews",       tone: "var(--cc-workshop)", soft: "var(--cc-workshop-soft)" },
  bazaar:       { label: "Bazaar",        icon: "bazaar",        tone: "var(--cc-circle)",   soft: "var(--cc-circle-soft)" },
  comms:        { label: "Comms",         icon: "comms",         tone: "var(--cc-journey)",  soft: "var(--cc-journey-soft)" },
  compliance:   { label: "Compliance",    icon: "lock",          tone: "var(--cc-circle)",   soft: "var(--cc-circle-soft)" },
  sessions:     { label: "Sessions",      icon: "sessions",      tone: "var(--cc-accent)",   soft: "var(--cc-accent-soft)" },
  clients:      { label: "Clients",       icon: "clients",       tone: "var(--cc-circle)",   soft: "var(--cc-circle-soft)" },
  groups:       { label: "Community",     icon: "groups",        tone: "var(--cc-circle)",   soft: "var(--cc-circle-soft)" },
};

// ─── The worklist (busy state) ───
// severity: critical | attention | watch
// owners: which founders this surfaces for (focus). route: stub destination.
const WORKLIST = [
  {
    id: "wl-payout-failed", area: "financial", severity: "critical",
    title: "3 practitioner payouts failed",
    detail: "Stripe transfer returned — one account restricted, two short of platform balance. Practitioners not paid.",
    count: "3", age: "2h ago", owners: ["aryan", "rajiv"],
    action: { label: "Retry payout", kind: "retry-payout" }, route: "financial/payouts",
  },
  {
    id: "wl-2fa", area: "security", severity: "critical",
    title: "2 staff accounts have no 2FA",
    detail: "Both hold elevated access. Policy requires a second factor for anyone above Editor.",
    count: "2", age: "1d ago", owners: ["aryan", "rajiv"],
    action: { label: "Enforce 2FA", kind: "route" }, route: "settings/security",
  },
  {
    id: "wl-insurance-expired", area: "practitioners", severity: "critical",
    title: "Maya Okonkwo's insurance has lapsed",
    detail: "Liability cover expired yesterday — her upcoming sessions are auto-paused until renewed.",
    count: "1", age: "16h ago", owners: ["niketa", "aryan"],
    action: { label: "Review credentials", kind: "route" }, route: "practitioners/insurance",
  },
  {
    id: "wl-fallback", area: "content", severity: "attention",
    title: "Today's hero fell back — destination restricted",
    detail: "The set hero pointed at an item the notice ladder restricted. The previous hero is showing; review when ready.",
    count: "1", age: "3h ago", owners: ["aryan", "rajiv"],
    action: { label: "Review fallback", kind: "route" }, route: "content/surfaces/today",
  },
  {
    id: "wl-flagged", area: "content", severity: "attention",
    title: "7 items flagged for review",
    detail: "User reports across 4 sessions, 2 blogs and 1 workshop. Oldest is waiting 11 hours.",
    count: "7", age: "5h ago", owners: ["aryan", "niketa"],
    action: { label: "Open queue", kind: "route" }, route: "content/flagged",
  },
  {
    id: "wl-applications", area: "practitioners", severity: "attention",
    title: "4 practitioner applications at interview stage",
    detail: "Vetting pipeline — all passed screening, awaiting your interview slot or decision. This is the moat.",
    count: "4", age: "2d ago", owners: ["niketa"],
    action: { label: "Review applications", kind: "route" }, route: "practitioners/onboarding",
  },
  {
    id: "wl-gdpr", area: "compliance", severity: "attention",
    title: "2 GDPR data requests open",
    detail: "Right-to-erasure requests — the legal clock is running. 21 days to respond before breach.",
    count: "2", age: "3d ago", owners: ["aryan", "rajiv"],
    action: { label: "Review requests", kind: "route" }, route: "settings/compliance",
  },
  {
    id: "wl-community", area: "groups", severity: "watch",
    title: "4 community posts reported",
    detail: "Members flagged posts in 2 circles' async spaces. They land in Flags & notices — nothing auto-removed.",
    count: "4", age: "1d ago", owners: ["aryan", "niketa"],
    action: { label: "Review reports", kind: "route" }, route: "content/moderation",
  },
  {
    id: "wl-cobrand", area: "bazaar", severity: "attention",
    title: "5 Bazaar cobrand requests pending",
    detail: "Practitioners want to list products under their name. Each needs a brand + margin check.",
    count: "5", age: "1d ago", owners: ["niketa"],
    action: { label: "Review requests", kind: "route" }, route: "bazaar/cobrand",
  },
  {
    id: "wl-email-failing", area: "comms", severity: "attention",
    title: "New-client welcome sequence is bouncing",
    detail: "12% bounce in the last 24h — a broken merge tag in step 2 of the SendGrid template.",
    count: "12%", age: "6h ago", owners: ["rajiv"],
    action: { label: "Inspect sequence", kind: "route" }, route: "comms/sequences",
  },
  {
    id: "wl-insurance-soon", area: "practitioners", severity: "attention",
    title: "3 insurance documents expire within 5 days",
    detail: "Reminders haven't gone out yet. Sessions stay live until the cover date passes.",
    count: "3", age: "—", owners: ["niketa", "aryan"],
    action: { label: "Send reminders", kind: "route" }, route: "practitioners/insurance",
  },
  {
    id: "wl-reviews", area: "reviews", severity: "watch",
    title: "2 reviews disputed by practitioners",
    detail: "Both claim the review breaches guidelines. Awaiting moderation — no auto-action taken.",
    count: "2", age: "1d ago", owners: ["aryan", "niketa"],
    action: { label: "Moderate", kind: "route" }, route: "reviews",
  },
  {
    id: "wl-returns", area: "bazaar", severity: "watch",
    title: "8 Bazaar returns awaiting approval",
    detail: "Within policy window. Refunds release once approved; nothing is overdue yet.",
    count: "8", age: "—", owners: ["niketa"],
    action: { label: "Process returns", kind: "route" }, route: "bazaar/returns",
  },
  {
    id: "wl-payout-run", area: "financial", severity: "watch",
    title: "Monthly payout run lands in 2 days",
    detail: "£48.2k to 36 practitioners on Friday. Worth a glance before it auto-runs.",
    count: "£48.2k", age: "—", owners: ["aryan", "niketa"],
    action: { label: "Preview run", kind: "route" }, route: "financial/payouts",
  },
  {
    id: "wl-campaign", area: "comms", severity: "watch",
    title: "'Spring reset' campaign goes out tomorrow",
    detail: "Scheduled to 8,400 subscribers at 9am. Last chance to review copy and audience.",
    count: "8.4k", age: "—", owners: ["rajiv"],
    action: { label: "Review campaign", kind: "route" }, route: "comms/campaigns",
  },
];

// ─── Adaptive vitals (calm pulse band) — per founder ───
const VITALS = {
  aryan: [
    { label: "GMV today", value: "£12.4k", sub: "+18% vs yesterday", route: "financial/revenue" },
    { label: "Live sessions", value: "6", sub: "running now", live: true, route: "sessions/overview" },
    { label: "Active clients", value: "3,182", sub: "+47 this week", route: "clients/overview" },
    { label: "Platform rating", value: "4.82", sub: "across all reviews", route: "reviews" },
  ],
  niketa: [
    { label: "Applications", value: "4", sub: "at interview stage", route: "practitioners/onboarding" },
    { label: "Active practitioners", value: "214", sub: "+3 this week", route: "practitioners/management" },
    { label: "Bazaar orders today", value: "37", sub: "£2.1k value", live: true, route: "bazaar/orders" },
    { label: "Avg practitioner rating", value: "4.79", sub: "last 30 days", route: "reviews" },
  ],
  rajiv: [
    { label: "Emails sent today", value: "18.6k", sub: "across 6 sequences", route: "comms/sequences" },
    { label: "Deliverability", value: "94.2%", sub: "↓ 3.1% — welcome flow", warn: true, route: "comms/sequences" },
    { label: "2FA coverage", value: "92%", sub: "2 staff missing", warn: true, route: "settings/security" },
    { label: "Integrations", value: "7 / 8", sub: "SendGrid degraded", warn: true, route: "settings/integrations" },
  ],
};

// ─── Section health (compact) — per founder emphasis ───
const HEALTH = [
  { area: "practitioners", name: "Practitioners", stat: "1 lapsed · 3 expiring", warn: true, route: "practitioners/management" },
  { area: "financial", name: "Financial", stat: "3 transfers failed", warn: true, route: "financial/payouts" },
  { area: "content", name: "Content", stat: "7 flagged", warn: true, route: "content/flagged" },
  { area: "bazaar", name: "Bazaar", stat: "5 cobrand · 8 returns", warn: false, route: "bazaar/cobrand" },
  { area: "comms", name: "Communications", stat: "welcome flow bouncing", warn: true, route: "comms/sequences" },
  { area: "security", name: "Security", stat: "2 without 2FA", warn: true, route: "settings/security" },
  { area: "reviews", name: "Reviews", stat: "4.82 avg · 2 disputed", warn: false, route: "reviews" },
  { area: "sessions", name: "Sessions", stat: "6 live · 41 today", warn: false, route: "sessions/overview" },
];

// ─── Stripe Connect status (operational health for the pulse) ───
const CONNECT = { active: 198, pending: 6, restricted: 3 };

// ─── Revenue / volume trend (14 pts) for the pulse sparkline, per founder ───
const TREND = {
  aryan:  { label: "GMV · last 14 days", unit: "£", data: [7.1, 6.4, 8.2, 7.9, 9.1, 8.6, 10.2, 9.4, 8.8, 11.0, 10.4, 9.9, 11.8, 12.4] },
  niketa: { label: "Bazaar GMV · 14 days", unit: "£", data: [1.2, 1.4, 1.1, 1.6, 1.8, 1.5, 2.0, 1.9, 1.7, 2.2, 2.1, 1.9, 2.4, 2.1] },
  rajiv:  { label: "Emails sent · 14 days", unit: "k", data: [12, 14, 11, 16, 18, 15, 20, 19, 13, 22, 21, 9, 24, 18.6] },
};

// ─── Quick routes (Section C launchpad) — adaptive shortcuts per founder ───
const QUICK = {
  aryan:  [
    { label: "Revenue", icon: "trend", route: "financial/revenue" },
    { label: "Payouts", icon: "payout", route: "financial/payouts" },
    { label: "Practitioners", icon: "practitioners", route: "practitioners/management" },
    { label: "Flagged", icon: "flag", route: "content/flagged" },
    { label: "Security", icon: "shield", route: "settings/security" },
    { label: "Audit log", icon: "doc", route: "settings/audit" },
  ],
  niketa: [
    { label: "Applications", icon: "practitioners", route: "practitioners/onboarding" },
    { label: "Insurance", icon: "insurance", route: "practitioners/insurance" },
    { label: "Cobrand", icon: "bazaar", route: "bazaar/cobrand" },
    { label: "Returns", icon: "return", route: "bazaar/returns" },
    { label: "Reviews", icon: "reviews", route: "reviews" },
    { label: "Community reports", icon: "groups", route: "content/moderation" },
  ],
  rajiv:  [
    { label: "Sequences", icon: "comms", route: "comms/sequences" },
    { label: "Campaigns", icon: "bolt", route: "comms/campaigns" },
    { label: "Integrations", icon: "settings", route: "settings/integrations" },
    { label: "Security", icon: "shield", route: "settings/security" },
    { label: "Compliance", icon: "lock", route: "settings/compliance" },
    { label: "Audit log", icon: "doc", route: "settings/audit" },
  ],
};

// ─── Global search index (⌘K) — people / payouts / pages ───
const SEARCH = {
  people: [
    { name: "Maya Okonkwo", sub: "Practitioner · insurance lapsed", route: "practitioners/insurance" },
    { name: "Daniel Reyes", sub: "Practitioner · payout failed", route: "financial/payouts" },
    { name: "Aisha Bello", sub: "Practitioner · cobrand pending", route: "bazaar/cobrand" },
    { name: "Priya Anand", sub: "Applicant · interview stage", route: "practitioners/onboarding" },
    { name: "Tomás Lind", sub: "Practitioner · scheduled payout", route: "financial/payouts" },
    { name: "Grace Liu", sub: "Practitioner · Bazaar seller", route: "practitioners/management" },
    { name: "Elena Costa", sub: "Client · H+ subscriber", route: "clients/subscriptions" },
    { name: "Sam Okafor", sub: "Applicant · interview stage", route: "practitioners/onboarding" },
  ],
  payouts: [
    { name: "Payout run · Friday", sub: "£48.2k to 36 practitioners", route: "financial/payouts" },
    { name: "Failed transfers", sub: "3 returned · needs retry", route: "financial/payouts" },
    { name: "Bazaar returns", sub: "8 awaiting approval", route: "bazaar/returns" },
  ],
};

// ─── Audit seed (recent activity, newest first) ───
const AUDIT_SEED = [
  { id: "a1", who: "Rajiv", action: "rotated the SendGrid API key", time: "today, 09:14", sev: "medium" },
  { id: "a2", who: "Niki", action: "approved 2 practitioner applications", time: "today, 08:51", sev: "low" },
  { id: "a3", who: "Aryan", action: "adjusted the platform commission to 18%", time: "yesterday, 17:30", sev: "high" },
  { id: "a4", who: "Niki", action: "paused Maya Okonkwo's sessions (insurance)", time: "yesterday, 16:02", sev: "medium" },
  { id: "a5", who: "System", action: "completed the weekly payout run · £43.1k", time: "Fri, 12:00", sev: "low" },
];

// ─── Sidebar nav (mirrors src/layouts/ControlCentreLayout/navItems.js) ───
// Bazaar + Communications are flagged external — managed in the existing
// system, NOT rebuilt here.
const NAV = [
  { section: "" , items: [
    { id: "dashboard", label: "Dashboard", icon: "dashboard", route: "dashboard" },
  ]},
  { section: "Manage", items: [
    { id: "practitioners", label: "Practitioners", icon: "practitioners", children: [
      { label: "Management", route: "practitioners/management" },
      { label: "Onboarding & applications", route: "practitioners/onboarding", badge: 4 },
      { label: "Interviews & availability", route: "practitioners/interviews" },
      { label: "Insurance & credentials", route: "practitioners/insurance", badge: 4, crit: true },
      { label: "Performance", route: "practitioners/performance" },
      { label: "Activity log", route: "practitioners/activity" },
    ]},
    { id: "clients", label: "Clients", icon: "clients", children: [
      { label: "Overview", route: "clients/overview" },
      { label: "Waitlist", route: "clients/waitlist" },
      { label: "Engagement", route: "clients/engagement" },
      { label: "Subscriptions", route: "clients/subscriptions" },
    ]},
    { id: "sessions", label: "Sessions", icon: "sessions", children: [
      { label: "Overview", route: "sessions/overview" },
      { label: "All sessions", route: "sessions/all" },
      { label: "Health & patterns", route: "sessions/health" },
      { label: "Calendar", route: "sessions/calendar" },
    ]},
    { id: "content", label: "Content", icon: "content", route: "content/library", badge: 7 },
    { id: "financial", label: "Financial", icon: "financial", children: [
      { label: "Money command", route: "financial/command", badge: 7, crit: true },
      { label: "Revenue", route: "financial/revenue" },
      { label: "Payouts", route: "financial/payouts" },
      { label: "Transactions", route: "financial/transactions" },
    ]},
    { id: "bazaar", label: "Bazaar", icon: "bazaar", route: "bazaar/cobrand", external: true },
    { id: "reviews", label: "Reviews & quality", icon: "reviews", route: "reviews" },
  ]},
  { section: "Operations", items: [
    { id: "operations", label: "Platform health", icon: "bolt", route: "operations", badge: 2 },
    { id: "comms", label: "Communications", icon: "comms", route: "comms/sequences", external: true },
    { id: "messages", label: "Messages", icon: "messages", route: "messages", badge: 3 },
    { id: "opsboard", label: "Ops board", icon: "pulse", route: "operations/board" },
    { id: "datarights", label: "Data rights", icon: "lock", route: "operations/rights", badge: 3 },
    { id: "settings", label: "Settings", icon: "settings", children: [
      { label: "Your account", route: "settings/account" },
      { label: "Users & roles", route: "settings/users" },
      { label: "Platform config", route: "settings/config" },
      { label: "Notifications", route: "settings/notifications" },
      { label: "Integrations", route: "settings/integrations" },
      { label: "Audit log", route: "settings/audit" },
      { label: "Security", route: "settings/security", badge: 2, crit: true },
      { label: "Compliance & GDPR", route: "settings/compliance" },
    ]},
  ]},
];

// Friendly titles for stub destinations
const ROUTE_TITLES = {
  "dashboard": "Dashboard",
  "practitioners/management": "Practitioner management",
  "practitioners/onboarding": "Onboarding & applications",
  "practitioners/interviews": "Interviews & availability",
  "practitioners/insurance": "Insurance & credentials",
  "practitioners/performance": "Practitioner performance",
  "practitioners/activity": "Practitioner activity log",
  "clients/overview": "Clients overview",
  "clients/waitlist": "Client waitlist",
  "clients/engagement": "Client engagement",
  "clients/subscriptions": "Subscriptions",
  "sessions/overview": "Sessions overview",
  "sessions/calendar": "Sessions calendar",
  "sessions/cancellations": "Cancellations",
  "content/library": "Content library",
  "content/surfaces": "App surfaces (CMS)",
  "content/surfaces/today": "App surfaces · Today",
  "content/surfaces/find": "App surfaces · Find",
  "content/pools": "App surfaces · Pools",
  "content/rhythm": "App surfaces · Rhythm",
  "content/moderation": "Flags & notices",
  "content/flagged": "Flags & notices",
  "content/performance": "Content performance",
  "content/checkin": "Check-in config",
  "content/all": "Content library",
  "content/reports": "Reports & safety",
  "content/editorial": "Editorial",
  "content/blogs": "Blogs",
  "financial/command": "Money command",
  "financial/revenue": "Revenue",
  "financial/payouts": "Payouts",
  "financial/transactions": "Transactions & disputes",
  "financial/costs": "Revenue · Costs",
  "financial/budgets": "Revenue · Budgets",
  "bazaar/cobrand": "Bazaar — cobrand requests",
  "bazaar/returns": "Bazaar — returns",
  "bazaar/orders": "Bazaar — orders",
  "groups": "Groups & community",
  "reviews": "Reviews & quality",
  "comms/sequences": "Communications — sequences",
  "comms/campaigns": "Communications — campaigns",
  "messages": "Messages",
  "operations": "Platform health",
  "operations/board": "Ops board",
  "operations/rights": "Data rights",
  "settings/account": "Your account",
  "settings/users": "Users & roles",
  "settings/config": "Platform config",
  "settings/notifications": "Notifications",
  "settings/integrations": "Integrations",
  "settings/audit": "Audit log",
  "settings/security": "Security",
  "settings/compliance": "Compliance & GDPR",
};

// Which top-level nav id owns a given route (for active state)
function navOwnerOf(route) {
  if (!route) return null;
  if (route === "operations") return "operations";
  if (route === "operations/board") return "opsboard";
  if (route === "operations/rights") return "datarights";
  const top = route.split("/")[0];
  const map = {
    practitioners: "practitioners", clients: "clients", sessions: "sessions",
    content: "content", financial: "financial", bazaar: "bazaar", groups: "groups",
    reviews: "reviews", comms: "comms", messages: "messages", settings: "settings",
    operations: "operations", dashboard: "dashboard",
  };
  return map[top] || null;
}

window.CCData = {
  FOUNDERS, FOUNDER_ORDER, AREAS, WORKLIST, VITALS, HEALTH, AUDIT_SEED,
  CONNECT, TREND, QUICK, SEARCH,
  NAV, ROUTE_TITLES, navOwnerOf,
};
