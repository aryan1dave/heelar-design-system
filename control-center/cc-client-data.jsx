/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — CLIENTS data (screen 10 · Overview)
// Demand-side. Shapes mirror getClientOverviewStats / regionBreakdown /
// getAllClients → AdminClientUser. Statuses: active · suspended · cancelled.
// Tiers: free · hplus (Heelar+).
// ════════════════════════════════════════════════════════════════

const CAV = ["#0F4E29", "#A96127", "#462E8A", "#0E7490", "#B0552F", "#007038", "#6F5CA7"];

// ─── Overview stats (calm stat band) ───
const CLIENT_STATS = {
  totalClients: 4182,
  activeClients: 3182,
  hplusSubscribers: 612,
  newThisMonth: 187,
  retentionRate: 0.88,
};

// ─── Region breakdown (sortable table) ───
const CLIENT_REGIONS = [
  { region: "United Kingdom", total: 1340, active: 1041, hplus: 228 },
  { region: "Europe", total: 980, active: 742, hplus: 151 },
  { region: "UAE & MENA", total: 712, active: 548, hplus: 118 },
  { region: "North America", total: 604, active: 451, hplus: 73 },
  { region: "APAC", total: 421, active: 308, hplus: 39 },
  { region: "Rest of world", total: 125, active: 92, hplus: 3 },
];

// ─── Client list (AdminClientUser) ───
const C = (id, first, last, country, tz, tier, status, lastSeen, joined) =>
  ({ _id: id, firstName: first, lastName: last, email: `${first.toLowerCase()}.${last.toLowerCase()}@gmail.com`, country, timezone: tz, tier, status, lastSeen, joined });

const CLIENTS = [
  C("c-01", "Ellie", "Marsh", "United Kingdom", "Europe/London", "hplus", "active", "2h ago", "4 Jan 2024"),
  C("c-02", "Raj", "Patel", "United Kingdom", "Europe/London", "hplus", "active", "Today", "12 Nov 2023"),
  C("c-03", "Dana", "Kovač", "Croatia", "Europe/Zagreb", "free", "active", "Yesterday", "8 Mar 2024"),
  C("c-04", "Tom", "Bryce", "United Kingdom", "Europe/London", "free", "active", "3d ago", "19 Feb 2024"),
  C("c-05", "Sofia", "Marin", "Spain", "Europe/Madrid", "hplus", "active", "5h ago", "27 Dec 2023"),
  C("c-06", "Noah", "Bremner", "Canada", "America/Toronto", "free", "active", "Today", "2 May 2024"),
  C("c-07", "Amara", "Diop", "Senegal", "Africa/Dakar", "free", "active", "1w ago", "15 Apr 2024"),
  C("c-08", "Priya", "Khanna", "India", "Asia/Kolkata", "hplus", "active", "Yesterday", "9 Jan 2024"),
  C("c-09", "Marcus", "Doyle", "Ireland", "Europe/Dublin", "free", "suspended", "3w ago", "21 Oct 2023"),
  C("c-10", "Lena", "Vogt", "Germany", "Europe/Berlin", "hplus", "active", "4h ago", "30 Jan 2024"),
  C("c-11", "Sam", "Whitfield", "United Kingdom", "Europe/London", "free", "active", "2d ago", "11 Mar 2024"),
  C("c-12", "Yuki", "Tanaka", "Japan", "Asia/Tokyo", "hplus", "active", "Today", "6 Feb 2024"),
  C("c-13", "Carlos", "Mendez", "Mexico", "America/Mexico_City", "free", "active", "6h ago", "18 Apr 2024"),
  C("c-14", "Aisha", "Karim", "United Arab Emirates", "Asia/Dubai", "hplus", "active", "Yesterday", "3 Dec 2023"),
  C("c-15", "Freya", "Lund", "Sweden", "Europe/Stockholm", "free", "cancelled", "2mo ago", "14 Sep 2023"),
  C("c-16", "Diego", "Santos", "Brazil", "America/Sao_Paulo", "free", "active", "5d ago", "25 Apr 2024"),
  C("c-17", "Nadia", "Rahman", "United Arab Emirates", "Asia/Dubai", "hplus", "active", "Today", "8 Jan 2024"),
  C("c-18", "Oliver", "Hewitt", "Australia", "Australia/Sydney", "free", "active", "1w ago", "2 Mar 2024"),
  C("c-19", "Chloe", "Bernard", "France", "Europe/Paris", "hplus", "active", "3h ago", "19 Dec 2023"),
  C("c-20", "Hassan", "Ali", "Jordan", "Asia/Amman", "free", "active", "4d ago", "27 Apr 2024"),
  C("c-21", "Grace", "Okoro", "Nigeria", "Africa/Lagos", "free", "active", "2d ago", "13 Mar 2024"),
  C("c-22", "Mia", "Larsen", "Denmark", "Europe/Copenhagen", "hplus", "active", "Yesterday", "5 Feb 2024"),
  C("c-23", "Leo", "Conti", "Italy", "Europe/Rome", "free", "suspended", "1mo ago", "20 Nov 2023"),
  C("c-24", "Hana", "Park", "South Korea", "Asia/Seoul", "hplus", "active", "Today", "11 Jan 2024"),
].map((c, i) => ({ ...c, colour: CAV[i % CAV.length] }));

const CLIENT_REGION_OF = {
  "United Kingdom": "United Kingdom", "Ireland": "Europe", "Germany": "Europe", "France": "Europe", "Spain": "Europe",
  "Italy": "Europe", "Sweden": "Europe", "Denmark": "Europe", "Croatia": "Europe",
  "United Arab Emirates": "UAE & MENA", "Jordan": "UAE & MENA",
  "Canada": "North America", "Mexico": "North America",
  "Japan": "APAC", "South Korea": "APAC", "Australia": "APAC", "India": "APAC",
  "Senegal": "Rest of world", "Nigeria": "Rest of world", "Brazil": "Rest of world",
};

window.CCClientData = { CLIENT_STATS, CLIENT_REGIONS, CLIENTS, CLIENT_REGION_OF };
