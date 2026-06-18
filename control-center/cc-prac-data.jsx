/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — PRACTITIONERS data (screens 02–09)
// Shapes mirror the heelar-api admin layer: statuses NEW · IN_REVIEW ·
// INTERVIEW · PENDING · ACCEPTED · REJECTED · DROPPED · SUSPENDED · CANCELLED.
// Two populations: APPLICANTS (queue) and APPROVED (directory).
// ════════════════════════════════════════════════════════════════

const AV = ["#0F4E29", "#A96127", "#462E8A", "#0E7490", "#B0552F", "#007038", "#6F5CA7", "#0e7490"];
const avatarColour = (i) => AV[i % AV.length];

// modality + session helpers
const MOD = (name, level, status, note) => ({ name, level, status, note: note || "" });
const INS = (name, provider, policyNo, expiry, status) => ({ name, provider, policyNo, expiry, status });

// ─── APPROVED practitioners (directory · screen 02) ───
const APPROVED = [
  { id: "p-maya", name: "Maya Okonkwo", country: "United Kingdom", region: "UK", modalities: ["Breathwork", "Somatic therapy"], sessions: ["healing", "course"], joined: "12 Mar 2024", clients: 84, revenue: 9840, rating: 4.9, insurance: "expired", status: "active" },
  { id: "p-daniel", name: "Daniel Reyes", country: "Spain", region: "EU", modalities: ["Sound healing"], sessions: ["healing", "workshop"], joined: "3 Jan 2024", clients: 61, revenue: 7320, rating: 4.7, insurance: "ok", status: "active" },
  { id: "p-aisha", name: "Aisha Bello", country: "United Arab Emirates", region: "UAE", modalities: ["Reiki", "Meditation"], sessions: ["healing", "circle"], joined: "28 Feb 2024", clients: 52, revenue: 6180, rating: 4.8, insurance: "warn", status: "active" },
  { id: "p-tomas", name: "Tomás Lind", country: "Sweden", region: "EU", modalities: ["Yoga therapy"], sessions: ["course", "workshop"], joined: "9 Nov 2023", clients: 119, revenue: 14200, rating: 4.9, insurance: "ok", status: "active" },
  { id: "p-grace", name: "Grace Liu", country: "Singapore", region: "APAC", modalities: ["Acupuncture", "TCM"], sessions: ["healing"], joined: "21 Dec 2023", clients: 73, revenue: 9050, rating: 4.6, insurance: "ok", status: "active" },
  { id: "p-jon", name: "Jon Park", country: "United Kingdom", region: "UK", modalities: ["Hypnotherapy"], sessions: ["healing", "course"], joined: "15 Apr 2024", clients: 33, revenue: 3960, rating: 4.5, insurance: "warn", status: "active" },
  { id: "p-sara", name: "Sara Vance", country: "United States", region: "US", modalities: ["Trauma therapy"], sessions: ["healing"], joined: "7 Feb 2024", clients: 47, revenue: 7480, rating: 4.8, insurance: "warn", status: "suspended" },
  { id: "p-leo", name: "Leo Marsh", country: "Australia", region: "APAC", modalities: ["Breathwork"], sessions: ["workshop", "circle"], joined: "30 Jan 2024", clients: 58, revenue: 5900, rating: 4.4, insurance: "ok", status: "active" },
  { id: "p-nadia", name: "Nadia Rahman", country: "United Arab Emirates", region: "UAE", modalities: ["Meditation", "Yoga therapy"], sessions: ["course", "circle"], joined: "18 Mar 2024", clients: 66, revenue: 7920, rating: 4.7, insurance: "ok", status: "active" },
  { id: "p-omar", name: "Omar Haddad", country: "Jordan", region: "MENA", modalities: ["Sound healing"], sessions: ["healing"], joined: "2 May 2024", clients: 19, revenue: 2280, rating: 4.3, insurance: "ok", status: "cancelled" },
].map((p, i) => ({ ...p, colour: avatarColour(i) }));

// ─── APPLICANTS (queue · screen 03) ───
const APPLICANTS = [
  { id: "a-priya", name: "Priya Anand", country: "India", modalities: ["Ayurveda", "Meditation"], applied: "8 Jun", status: "INTERVIEW", reviewer: "Niki", credsDone: true },
  { id: "a-marcus", name: "Marcus Webb", country: "United Kingdom", modalities: ["Breathwork"], applied: "8 Jun", status: "INTERVIEW", reviewer: "Niki", credsDone: true },
  { id: "a-elena", name: "Elena Costa", country: "Italy", modalities: ["Sound healing", "Reiki"], applied: "7 Jun", status: "PENDING", reviewer: "Niki", credsDone: true, viewing: "Niki" },
  { id: "a-sam", name: "Sam Okafor", country: "Nigeria", modalities: ["Yoga therapy"], applied: "9 Jun", status: "INTERVIEW", reviewer: "Niki", credsDone: true },
  { id: "a-lucia", name: "Lucia Moreau", country: "France", modalities: ["Hypnotherapy"], applied: "9 Jun", status: "IN_REVIEW", reviewer: null, credsDone: true },
  { id: "a-kenji", name: "Kenji Sato", country: "Japan", modalities: ["Shiatsu", "Meditation"], applied: "10 Jun", status: "NEW", reviewer: null, credsDone: false },
  { id: "a-amara", name: "Amara Diop", country: "Senegal", modalities: ["Dance therapy"], applied: "10 Jun", status: "NEW", reviewer: null, credsDone: false },
  { id: "a-noah", name: "Noah Bremner", country: "Canada", modalities: ["Somatic therapy"], applied: "6 Jun", status: "IN_REVIEW", reviewer: "Aryan", credsDone: true },
].map((p, i) => ({ ...p, colour: avatarColour(i + 2) }));

// ─── Onboarding funnel summary (screen 03 · funnel tab) ───
const FUNNEL = {
  pipeline: [
    { label: "New", value: 2, dot: "#2A6FDB" },
    { label: "In review", value: 2, dot: "var(--cc-course)" },
    { label: "Interview", value: 3, dot: "var(--cc-workshop)" },
    { label: "Pending decision", value: 1, dot: "var(--cc-warn)", urgent: true },
    { label: "Accepted", value: 41, dot: "var(--cc-ok)" },
    { label: "Rejected", value: 7, dot: "var(--cc-amber)" },
    { label: "Dropped", value: 4, dot: "var(--cc-text-4)" },
  ],
  total: 60,
  overTime: [3, 5, 4, 6, 8, 7, 9, 6, 8, 11, 9, 12],
  byCountry: [
    { country: "United Kingdom", n: 14, pct: 23 },
    { country: "India", n: 9, pct: 15 },
    { country: "United States", n: 8, pct: 13 },
    { country: "UAE", n: 7, pct: 12 },
    { country: "Italy", n: 5, pct: 8 },
    { country: "Other", n: 17, pct: 29 },
  ],
};

// ─── One fully-detailed record (profile 09 + review 04) ───
const RECORD = {
  "p-maya": {
    id: "p-maya", name: "Maya Okonkwo", email: "maya@stillwater.studio", phone: "+44 7700 900812",
    country: "United Kingdom", timezone: "Europe/London", colour: "#0F4E29",
    status: "active", joined: "12 Mar 2024", bio: "Where the body holds what words can't — breath is the way back in.",
    modalities: [
      MOD("Breathwork facilitation", "Advanced · 500h", "VERIFIED", "Cert checked against IBF registry."),
      MOD("Somatic experiencing", "Practitioner", "VERIFIED", ""),
    ],
    insurances: [
      INS("Professional liability", "Balens Ltd", "BAL-449120", "9 Jun 2026 — lapsed", "EXPIRED"),
      INS("Public liability", "Hiscox", "HX-771204", "14 Feb 2027", "VERIFIED"),
    ],
    stats: { sessions: 312, clients: 84, revenue: 9840, modalities: 2, insurances: 2 },
    overview: { upcoming: 6, rating: 4.9, repeat: 38, cancelRate: 0.04, nextSession: "12 Jun" },
    sessions: [
      { name: "Breathwork for sleep", client: "Ellie M.", date: "8 Jun", amount: 45, status: "completed" },
      { name: "1:1 somatic session", client: "Raj P.", date: "7 Jun", amount: 80, status: "completed" },
      { name: "Morning breath circle", client: "Group · 9", date: "6 Jun", amount: 135, status: "completed" },
      { name: "1:1 somatic session", client: "Dana K.", date: "5 Jun", amount: 80, status: "cancelled" },
      { name: "Breathwork for anxiety", client: "Tom B.", date: "4 Jun", amount: 45, status: "completed" },
    ],
    reviews: [
      { client: "Ellie M.", rating: 5, body: "Maya held the space so gently. I left lighter than I've felt in months." },
      { client: "Raj P.", rating: 5, body: "Genuinely life-changing work. Never felt rushed." },
      { client: "Tom B.", rating: 4, body: "Really grounding. Would have liked a longer closing." },
    ],
    ratingBreakdown: { 5: 64, 4: 14, 3: 4, 2: 1, 1: 1 },
    financial: { gross: 9840, fees: 1476, paidOut: 7800, pending: 564, courseRevenue: 3200, healingRevenue: 5400, bazaarRevenue: 1240 },
    payout: { connect: "Active", balance: 564, next: "Fri 12 Jun · £564", history: [
      { date: "30 May", amount: 980, status: "Paid" },
      { date: "16 May", amount: 1120, status: "Paid" },
      { date: "2 May", amount: 860, status: "Paid" },
    ] },
    activity: [
      { who: "Niki", action: "paused upcoming sessions — insurance lapsed", date: "9 Jun, 16:02", sev: "medium" },
      { who: "System", action: "flagged professional-liability cover as expired", date: "9 Jun, 00:01", sev: "high" },
      { who: "Maya", action: "updated her session pricing", date: "2 Jun, 11:20", sev: "low" },
      { who: "Aryan", action: "approved the application", date: "12 Mar, 09:40", sev: "low" },
    ],
  },
};

// Applicant detail for the review cockpit (screen 04)
const APPLICANT_RECORD = {
  "a-lucia": {
    id: "a-lucia", name: "Lucia Moreau", email: "lucia.moreau@gmail.com", phone: "+33 6 12 34 56 78",
    country: "France", timezone: "Europe/Paris", colour: "#462E8A",
    status: "IN_REVIEW", applied: "9 Jun 2024", selfRegistered: true, accountSteps: 6, alsoViewing: "Niki",
    modalities: [
      MOD("Clinical hypnotherapy", "Diploma · NGH", "PENDING", ""),
      MOD("Mindfulness coaching", "Certificate", "PENDING", ""),
    ],
    insurances: [
      INS("Professional indemnity", "Balens Ltd", "BAL-882013", "30 Apr 2026", "PENDING"),
    ],
    timeline: [
      { label: "Application received", date: "9 Jun", status: "done" },
      { label: "Credentials submitted", date: "9 Jun", status: "done" },
      { label: "Insurance uploaded", date: "9 Jun", status: "done" },
      { label: "Under review", date: "In progress", status: "active" },
      { label: "Interview", date: "Not scheduled", status: "waiting" },
      { label: "Decision", date: "Pending", status: "waiting" },
    ],
    log: [
      { who: "Aryan", action: "claimed this application for review", date: "9 Jun, 14:10" },
      { who: "Lucia", action: "submitted application", date: "9 Jun, 09:32" },
    ],
  },
};

// ─── Insurance list (screen 06) ───
const INSURANCE = [
  { id: "i1", name: "Maya Okonkwo", doc: "Professional liability", provider: "Balens", expiry: "Lapsed", days: -1, status: "EXPIRED" },
  { id: "i2", name: "Jon Park", doc: "Public liability", provider: "Hiscox", expiry: "in 3 days", days: 3, status: "EXPIRING" },
  { id: "i3", name: "Sara Vance", doc: "Professional indemnity", provider: "Balens", expiry: "in 4 days", days: 4, status: "EXPIRING" },
  { id: "i4", name: "Leo Marsh", doc: "Public liability", provider: "Markel", expiry: "in 5 days", days: 5, status: "EXPIRING" },
  { id: "i5", name: "Aisha Bello", doc: "Professional liability", provider: "Hiscox", expiry: "in 12 days", days: 12, status: "EXPIRING" },
  { id: "i6", name: "Nadia Rahman", doc: "Public liability", provider: "Balens", expiry: "62 days", days: 62, status: "VALID" },
  { id: "i7", name: "Tomás Lind", doc: "Professional indemnity", provider: "Markel", expiry: "88 days", days: 88, status: "VALID" },
  { id: "i8", name: "Grace Liu", doc: "Professional liability", provider: "AON", expiry: "120 days", days: 120, status: "VALID" },
];
const INSURANCE_COUNTS = { d30: 5, d15: 3, d5: 4, expired: 1 };

// ─── Interviews (screen 05) ───
const INTERVIEW_SLOTS = [
  { id: "s1", date: "11 Jun", day: "Wed", time: "10:00", tz: "London", session: "Founder interview", booked: 1, total: 2, status: "booked", who: "Priya Anand" },
  { id: "s2", date: "11 Jun", day: "Wed", time: "14:30", tz: "London", session: "Founder interview", booked: 1, total: 2, status: "today", who: "Marcus Webb" },
  { id: "s3", date: "12 Jun", day: "Thu", time: "09:00", tz: "London", session: "Founder interview", booked: 1, total: 1, status: "booked", who: "Sam Okafor" },
  { id: "s4", date: "12 Jun", day: "Thu", time: "16:00", tz: "London", session: "Founder interview", booked: 0, total: 2, status: "open", who: null },
  { id: "s5", date: "13 Jun", day: "Fri", time: "11:00", tz: "London", session: "Founder interview", booked: 0, total: 2, status: "open", who: null },
];
const PENDING_DECISIONS = [
  { id: "a-elena", name: "Elena Costa", country: "Italy", interviewed: "7 Jun", by: "Niki", note: "Strong modality grounding, warm presence. Recommend approve." },
];

// ─── Performance cohort (screen 07) ───
const PERFORMANCE = [
  { id: "p-tomas", name: "Tomás Lind", sessions: 142, completion: 0.98, retention: 0.71, satisfaction: 4.9, revenue: 14200, trend: "up", support: false },
  { id: "p-maya", name: "Maya Okonkwo", sessions: 121, completion: 0.96, retention: 0.64, satisfaction: 4.9, revenue: 9840, trend: "flat", support: false },
  { id: "p-grace", name: "Grace Liu", sessions: 98, completion: 0.94, retention: 0.58, satisfaction: 4.6, revenue: 9050, trend: "up", support: false },
  { id: "p-nadia", name: "Nadia Rahman", sessions: 86, completion: 0.92, retention: 0.55, satisfaction: 4.7, revenue: 7920, trend: "up", support: false },
  { id: "p-daniel", name: "Daniel Reyes", sessions: 74, completion: 0.9, retention: 0.49, satisfaction: 4.7, revenue: 7320, trend: "flat", support: false },
  { id: "p-jon", name: "Jon Park", sessions: 41, completion: 0.78, retention: 0.32, satisfaction: 4.5, revenue: 3960, trend: "down", support: true },
  { id: "p-leo", name: "Leo Marsh", sessions: 58, completion: 0.74, retention: 0.29, satisfaction: 4.4, revenue: 5900, trend: "down", support: true },
];

// ─── Activity log (screen 08) ───
const PRAC_ACTIVITY = [
  { who: "Niki", target: "Maya Okonkwo", action: "paused sessions — insurance lapsed", type: "status", date: "9 Jun, 16:02", sev: "medium" },
  { who: "System", target: "Maya Okonkwo", action: "flagged liability cover as expired", type: "system", date: "9 Jun, 00:01", sev: "high" },
  { who: "Aryan", target: "Noah Bremner", action: "claimed application for review", type: "review", date: "8 Jun, 14:10", sev: "low" },
  { who: "Niki", target: "Priya Anand", action: "verified Ayurveda modality certificate", type: "credential", date: "8 Jun, 11:48", sev: "low" },
  { who: "Niki", target: "Priya Anand", action: "scheduled founder interview · 11 Jun 10:00", type: "interview", date: "8 Jun, 11:50", sev: "low" },
  { who: "Niki", target: "Marcus Webb", action: "verified breathwork certificate", type: "credential", date: "7 Jun, 16:20", sev: "low" },
  { who: "Aryan", target: "Sara Vance", action: "suspended practitioner — disputed review", type: "status", date: "6 Jun, 09:15", sev: "medium" },
  { who: "Niki", target: "Elena Costa", action: "completed interview · recommended approve", type: "interview", date: "7 Jun, 15:30", sev: "low" },
  { who: "System", target: "Jon Park", action: "insurance expiring in 5 days", type: "system", date: "6 Jun, 00:01", sev: "medium" },
  { who: "Aryan", target: "Omar Haddad", action: "cancelled practitioner account on request", type: "status", date: "4 Jun, 10:40", sev: "medium" },
];

const STATUS_META = {
  NEW: { label: "New", tone: "#2A6FDB", soft: "rgba(42,111,219,.12)" },
  IN_REVIEW: { label: "In review", tone: "var(--cc-course)", soft: "var(--cc-course-soft)" },
  INTERVIEW: { label: "Interview", tone: "var(--cc-workshop)", soft: "var(--cc-workshop-soft)" },
  PENDING: { label: "Pending decision", tone: "var(--cc-warn)", soft: "var(--cc-amber-soft)" },
  ACCEPTED: { label: "Accepted", tone: "var(--cc-ok)", soft: "var(--cc-accent-soft)" },
  active: { label: "Active", tone: "var(--cc-ok)", soft: "var(--cc-accent-soft)" },
  REJECTED: { label: "Rejected", tone: "var(--cc-amber)", soft: "var(--cc-amber-soft)" },
  suspended: { label: "Suspended", tone: "var(--cc-amber)", soft: "var(--cc-amber-soft)" },
  cancelled: { label: "Cancelled", tone: "var(--cc-text-3)", soft: "var(--cc-surface-3)" },
  VERIFIED: { label: "Verified", tone: "var(--cc-ok)", soft: "var(--cc-accent-soft)" },
  PENDING_CRED: { label: "Pending", tone: "var(--cc-warn)", soft: "var(--cc-amber-soft)" },
  EXPIRED: { label: "Expired", tone: "var(--cc-amber)", soft: "var(--cc-amber-soft)" },
  EXPIRING: { label: "Expiring", tone: "var(--cc-warn)", soft: "var(--cc-amber-soft)" },
  VALID: { label: "Valid", tone: "var(--cc-ok)", soft: "var(--cc-accent-soft)" },
};

const SESS_META = {
  healing: { label: "Healing", tone: "var(--cc-session)", soft: "var(--cc-session-soft)" },
  course: { label: "Course", tone: "var(--cc-course)", soft: "var(--cc-course-soft)" },
  workshop: { label: "Workshop", tone: "var(--cc-workshop)", soft: "var(--cc-workshop-soft)" },
  circle: { label: "Circle", tone: "var(--cc-circle)", soft: "var(--cc-circle-soft)" },
};

window.CCPracData = {
  APPROVED, APPLICANTS, FUNNEL, RECORD, APPLICANT_RECORD,
  INSURANCE, INSURANCE_COUNTS, INTERVIEW_SLOTS, PENDING_DECISIONS,
  PERFORMANCE, PRAC_ACTIVITY, STATUS_META, SESS_META,
};
