/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — PRACTITIONERS enhanced data (capability ledger)
// Realizes every line: status-action model, verification attribution,
// Balens, countriesExempt, rich interviews, booked states, notes history,
// session typeBreakdown/no-show, top clients, flagged, financial ledger,
// funnel region/chronological/dropped, full UserAdminSide, from→to history.
// ════════════════════════════════════════════════════════════════

// ─── Status-action model: {SUSPEND|CANCEL} × {APPLICATION|PRACTITIONER} × {ACTIVE|LIFTED|FINAL} ───
const STATUS_OPS = {
  // available operations depend on current status
  active: [
    { id: "suspend", label: "Suspend (temporary)", type: "SUSPEND", status: "ACTIVE", danger: true, desc: "Pauses sessions now. Reversible — you can lift it later. Clients with bookings are refunded." },
    { id: "cancel", label: "Cancel account", type: "CANCEL", status: "FINAL", danger: true, desc: "Removes the practitioner from the platform. Permanent." },
  ],
  suspended: [
    { id: "lift", label: "Lift suspension", type: "SUSPEND", status: "LIFTED", danger: false, desc: "Reactivates the practitioner. Sessions resume and clients can book again." },
    { id: "final", label: "Make suspension final", type: "SUSPEND", status: "FINAL", danger: true, desc: "Converts the temporary suspension to permanent. Cannot be lifted afterwards." },
    { id: "cancel", label: "Cancel account", type: "CANCEL", status: "FINAL", danger: true, desc: "Removes the practitioner from the platform. Permanent." },
  ],
  cancelled: [
    { id: "note", label: "Add a note (read-only account)", type: "SUSPEND", status: "FINAL", danger: false, desc: "This account is cancelled. You can record a note for the audit trail." },
  ],
};
const ACTION_LEVELS = [
  { id: "PRACTITIONER", label: "Practitioner", desc: "Acts on the approved practitioner and all their activity." },
  { id: "APPLICATION", label: "Application only", desc: "Acts on the application stage, not the wider account." },
];

// ─── Verification attribution + Balens + exempt (per credential) ───
const CRED_DETAIL = {
  "Breathwork facilitation": { verifiedBy: "Niki", verifiedAt: "13 Mar 2024", notes: "Checked against the IBF registry — valid 500h certification.", type: "Modality", level: "Advanced · 500h", files: 2, status: "VERIFIED" },
  "Somatic experiencing": { verifiedBy: "Niki", verifiedAt: "13 Mar 2024", notes: "SE International practitioner — confirmed.", type: "Modality", level: "Practitioner", files: 1, status: "VERIFIED" },
  "Professional liability": { verifiedBy: "Aryan", verifiedAt: "13 Mar 2024", notes: "Balens cover — has since lapsed (renewal overdue).", provider: "Balens Ltd", policyNumber: "BAL-449120", expiry: "9 Jun 2026 — lapsed", countriesExempt: ["United States"], balensReferralOpenedAt: "9 Jun 2026", files: 1, status: "EXPIRED" },
  "Public liability": { verifiedBy: "Aryan", verifiedAt: "13 Mar 2024", notes: "Hiscox — current.", provider: "Hiscox", policyNumber: "HX-771204", expiry: "14 Feb 2027", countriesExempt: [], balensReferralOpenedAt: null, files: 1, status: "VERIFIED" },
  // applicant Lucia's creds (pending)
  "Clinical hypnotherapy": { verifiedBy: null, verifiedAt: null, notes: "", type: "Modality", level: "Diploma · NGH", files: 2, status: "PENDING" },
  "Mindfulness coaching": { verifiedBy: null, verifiedAt: null, notes: "", type: "Modality", level: "Certificate", files: 1, status: "PENDING" },
  "Professional indemnity": { verifiedBy: null, verifiedAt: null, notes: "", provider: "Balens Ltd", policyNumber: "BAL-882013", expiry: "30 Apr 2026", countriesExempt: [], balensReferralOpenedAt: null, files: 1, status: "PENDING" },
};

// ─── Full UserAdminSide profile (Maya) ───
const PROFILE_FULL = {
  "p-maya": {
    phone: "+44 7700 900812", email: "maya@stillwater.studio", city: "Bristol", age: 37,
    languages: ["English", "French"], website: "stillwater.studio", isVerified: true, accountSteps: 7,
    healingExperience: "9 years — trained at the Breath Centre (London), SE International, trauma-informed.",
    social: [{ platform: "Instagram", handle: "@stillwater.breath" }, { platform: "YouTube", handle: "Stillwater Studio" }],
  },
};

// ─── Session analytics depth (Maya) ───
const SESSION_ANALYTICS = {
  "p-maya": {
    total: 312, completed: 286, upcoming: 6, cancelled: 14, noShow: 6,
    completionRate: 0.94, cancellationRate: 0.04, nextSessionAt: "12 Jun · 09:00",
    typeBreakdown: [
      { type: "Healing", count: 198, revenue: 5400, tone: "var(--cc-session)" },
      { type: "Course", count: 64, revenue: 3200, tone: "var(--cc-course)" },
      { type: "Circle", count: 50, revenue: 1240, tone: "var(--cc-circle)" },
    ],
    upcomingRows: [
      { name: "Breathwork for sleep", client: "Priya K.", date: "12 Jun", time: "09:00", status: "UPCOMING" },
      { name: "1:1 somatic session", client: "Marcus D.", date: "12 Jun", time: "14:00", status: "UPCOMING" },
      { name: "Morning breath circle", client: "Group · 8", date: "13 Jun", time: "08:00", status: "UPCOMING" },
    ],
  },
};

// ─── Clients & reviews depth (Maya) ───
const CLIENTS_DEPTH = {
  "p-maya": {
    uniqueClients: 84, repeatClients: 38, flaggedCount: 1,
    topClients: [
      { name: "Ellie Marsh", sessions: 18, spent: 810, last: "8 Jun", rating: 5 },
      { name: "Raj Patel", sessions: 14, spent: 1120, last: "7 Jun", rating: 5 },
      { name: "Dana Kovač", sessions: 11, spent: 880, last: "5 Jun", rating: 4 },
      { name: "Tom Bryce", sessions: 9, spent: 405, last: "4 Jun", rating: 4 },
      { name: "Sofia Marin", sessions: 7, spent: 560, last: "1 Jun", rating: 5 },
    ],
  },
};

// ─── Financial ledger depth (Maya) ───
const FIN_DEPTH = {
  "p-maya": {
    threshold: 100,
    months: [
      { label: "Mar", gross: 1240, fees: 186, net: 1054 },
      { label: "Apr", gross: 1680, fees: 252, net: 1428 },
      { label: "May", gross: 2100, fees: 315, net: 1785 },
      { label: "Jun", gross: 980, fees: 147, net: 833 },
    ],
    transactions: [
      { id: "t1", type: "Session", amount: 80, fee: 12, net: 68, status: "Paid", description: "1:1 somatic · Raj P." },
      { id: "t2", type: "Circle", amount: 135, fee: 20, net: 115, status: "Paid", description: "Morning breath circle · 9 seats" },
      { id: "t3", type: "Session", amount: 45, fee: 7, net: 38, status: "Pending", description: "Breathwork for sleep · Ellie M." },
      { id: "t4", type: "Refund", amount: -80, fee: 0, net: -80, status: "Refunded", description: "Cancelled · Dana K." },
      { id: "t5", type: "Course", amount: 220, fee: 33, net: 187, status: "Paid", description: "8-week breath course · cohort" },
    ],
  },
};

// ─── from→to action history (ApplicationActionEntry) ───
const ACTION_HISTORY = {
  "p-maya": [
    { action: "Insurance paused sessions", note: "Professional-liability cover lapsed.", by: "Niki", from: "ACTIVE", to: "SUSPENDED", date: "9 Jun, 16:02" },
    { action: "Approved", note: "Strong portfolio, excellent interview.", by: "Aryan", from: "PENDING", to: "ACTIVE", date: "12 Mar, 09:40" },
    { action: "Interview completed", note: "Recommended approve.", by: "Niki", from: "INTERVIEW", to: "PENDING", date: "11 Mar, 15:30" },
    { action: "Interview scheduled", note: "11 Mar 14:00.", by: "Niki", from: "IN_REVIEW", to: "INTERVIEW", date: "5 Mar, 10:10" },
    { action: "Credentials verified", note: "Breathwork + somatic verified.", by: "Niki", from: "NEW", to: "IN_REVIEW", date: "2 Mar, 11:48" },
  ],
  "a-lucia": [
    { action: "Claimed for review", note: "", by: "Aryan", from: "NEW", to: "IN_REVIEW", date: "9 Jun, 14:10" },
    { action: "Application received", note: "Self-registered.", by: "System", from: "—", to: "NEW", date: "9 Jun, 09:32" },
  ],
};

// ─── Interviews: interviewers, rich availability series, booked states, notes history, time summary ───
const INTERVIEWERS = ["Aryan", "Niki", "Rajiv"];
const AVAIL_SERIES = [
  { id: "av1", sessionName: "Founder interview", sessionType: "INTERVIEW", language: "English", interviewers: ["Niki"], duration: 30, repeater: "Weekly", days: ["Mon", "Wed", "Thu"], time: "10:00", tz: "Europe/London", slots: 2, active: true },
  { id: "av2", sessionName: "Founder interview (AR)", sessionType: "INTERVIEW", language: "Arabic", interviewers: ["Aryan"], duration: 30, repeater: "Weekly", days: ["Tue"], time: "13:00", tz: "Asia/Dubai", slots: 1, active: true },
  { id: "av3", sessionName: "Onboarding training", sessionType: "TRAINING", language: "English", interviewers: ["Niki", "Rajiv"], duration: 60, repeater: "Monthly", days: ["Fri"], time: "16:00", tz: "Europe/London", slots: 8, active: true },
];
// multiple booked per slot, with live BookedInterviewStatus
const BOOKED_BY_SLOT = {
  s1: [{ name: "Priya Anand", email: "priya@…", status: "UPCOMING", modalitiesCount: 2 }],
  s2: [{ name: "Marcus Webb", email: "marcus@…", status: "WAIT_FOR_HOST", modalitiesCount: 1 }],
  s3: [{ name: "Sam Okafor", email: "sam@…", status: "UPCOMING", modalitiesCount: 1 }],
};
const NOTES_HISTORY = [
  { who: "Niki", applicant: "Elena Costa", date: "7 Jun · 15:30", note: "Strong modality grounding, warm presence. Clear boundaries. Recommend approve." },
  { who: "Niki", applicant: "Marcus Webb", date: "7 Jun · 11:00", note: "Good energy, needs to firm up safeguarding answers. Lean approve." },
  { who: "Aryan", applicant: "Noah Bremner", date: "6 Jun · 14:00", note: "Re-interview — addressed earlier concerns well." },
];
const TIME_SUMMARY = { today: 1, week: 3, month: 11, year: 86, total: 214, weekPct: 12 };
const BOOKED_STATUS_META = {
  UPCOMING: { label: "Upcoming", tone: "var(--cc-accent)", soft: "var(--cc-accent-soft)" },
  WAIT_FOR_HOST: { label: "Waiting for host", tone: "var(--cc-workshop)", soft: "var(--cc-workshop-soft)" },
  LIVE: { label: "Live", tone: "var(--cc-live)", soft: "var(--cc-accent-soft)" },
  COMPLETED: { label: "Completed", tone: "var(--cc-text-3)", soft: "var(--cc-surface-3)" },
  CANCELLED: { label: "Cancelled", tone: "var(--cc-amber)", soft: "var(--cc-amber-soft)" },
};

// ─── Funnel depth: region growth, chronological, 5-year, dropped series, period filter ───
const FUNNEL_EXTRA = {
  periods: [{ id: "GLOBALLY", label: "All time" }, { id: "THIS_MONTH", label: "This month" }, { id: "CURRENT", label: "Current quarter" }, { id: "CUSTOM", label: "Custom…" }],
  regions: [
    { region: "Europe", count: 22, pctChange: 14, status: "up", pctOfTotal: 37 },
    { region: "MENA", count: 13, pctChange: 31, status: "up", pctOfTotal: 22 },
    { region: "APAC", count: 11, pctChange: -6, status: "down", pctOfTotal: 18 },
    { region: "Americas", count: 9, pctChange: 4, status: "up", pctOfTotal: 15 },
    { region: "Africa", count: 5, pctChange: 0, status: "flat", pctOfTotal: 8 },
  ],
  chronological: [
    { month: "Jan", total: 6, accepted: 4, rejected: 1, dropped: 1 },
    { month: "Feb", total: 9, accepted: 6, rejected: 2, dropped: 1 },
    { month: "Mar", total: 11, accepted: 8, rejected: 2, dropped: 1 },
    { month: "Apr", total: 8, accepted: 5, rejected: 2, dropped: 1 },
    { month: "May", total: 14, accepted: 10, rejected: 3, dropped: 1 },
    { month: "Jun", total: 12, accepted: 8, rejected: 3, dropped: 1 },
  ],
  fiveYear: [{ year: "2021", total: 84 }, { year: "2022", total: 142 }, { year: "2023", total: 211 }, { year: "2024", total: 268 }, { year: "2025", total: 60 }],
  droppedSeries: [1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1],
};

window.CCPracData2 = {
  STATUS_OPS, ACTION_LEVELS, CRED_DETAIL, PROFILE_FULL, SESSION_ANALYTICS, CLIENTS_DEPTH,
  FIN_DEPTH, ACTION_HISTORY, INTERVIEWERS, AVAIL_SERIES, BOOKED_BY_SLOT, NOTES_HISTORY,
  TIME_SUMMARY, BOOKED_STATUS_META, FUNNEL_EXTRA,
};
