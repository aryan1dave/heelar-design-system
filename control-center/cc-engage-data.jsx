/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — ENGAGEMENT data (screen 12)
// getClientEngagement(startDate,endDate) → { dau, wau, mau, totalClients, segments }
// Framed as health-for-action, not a vanity scoreboard.
// ════════════════════════════════════════════════════════════════

const ENGAGEMENT = {
  dau: 412, wau: 1680, mau: 3182, totalClients: 4182,
  dauTrend: [340, 362, 388, 371, 402, 358, 312, 395, 418, 404, 389, 426, 401, 412],
  segments: [
    { id: "active", label: "Active", count: 3182, share: 76, tone: "var(--cc-ok)", soft: "var(--cc-accent-soft)",
      desc: "Viewed content or booked in the last 14 days.", action: null },
    { id: "atrisk", label: "At-risk", count: 640, share: 15, tone: "var(--cc-amber)", soft: "var(--cc-amber-soft)",
      desc: "Were active, but quiet for 14–30 days. A timely nudge usually keeps them.", action: "Send a re-engagement nudge", actionable: true, change: "+58 this week" },
    { id: "dormant", label: "Dormant", count: 360, share: 9, tone: "var(--cc-text-3)", soft: "var(--cc-surface-3)",
      desc: "No activity for 30+ days.", action: "Plan a win-back" },
  ],
  rangeTrend: {
    "7d": [388, 402, 358, 412, 418, 404, 426],
    "30d": [340, 362, 388, 371, 402, 358, 312, 395, 418, 404, 389, 426, 401, 412, 398, 410, 388, 372, 405, 419, 401, 388, 410, 422, 399, 415, 408, 420, 412, 426],
    "90d": [280, 310, 295, 330, 358, 342, 370, 388, 402, 412, 426],
  },
};

window.CCEngageData = { ENGAGEMENT };
