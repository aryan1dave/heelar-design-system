/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — SUBSCRIPTIONS data (screen 13 · Heelar+)
// getSubscriptionMetrics · listHPlusSubscribers · lifecycle actions
// Heelar+ : £9.99/mo · £5.99/mo annual · 7-day trial
// ════════════════════════════════════════════════════════════════

const SUB_METRICS = {
  activeMonthly: 388, activeAnnual: 224, trialCount: 64, cancelledThisMonth: 19,
  totalActive: 612, grossMrr: 5216, netMrr: 4894, conversion: 0.62, churn: 0.031,
};

const SAV = ["#0F4E29", "#A96127", "#462E8A", "#0E7490", "#B0552F", "#007038"];
const S = (id, name, email, plan, status, price, capEnd, end) =>
  ({ _id: id, name, email, plan_type: plan, status, price, currency: "£", cancel_at_period_end: capEnd, current_period_end: end });

const SUBSCRIBERS = [
  S("s-01", "Ellie Marsh", "ellie.marsh@gmail.com", "monthly", "active", 9.99, false, "4 Jul 2024"),
  S("s-02", "Raj Patel", "raj.patel@gmail.com", "annual", "active", 71.88, false, "12 Nov 2024"),
  S("s-03", "Sofia Marin", "sofia.marin@gmail.com", "monthly", "active", 9.99, true, "27 Jun 2024"),
  S("s-04", "Priya Khanna", "priya.khanna@gmail.com", "annual", "active", 71.88, false, "9 Jan 2025"),
  S("s-05", "Lena Vogt", "lena.vogt@gmail.com", "monthly", "trial", 0, false, "ends 14 Jun 2024"),
  S("s-06", "Yuki Tanaka", "yuki.tanaka@gmail.com", "monthly", "active", 9.99, false, "6 Jul 2024"),
  S("s-07", "Aisha Karim", "aisha.karim@gmail.com", "annual", "active", 71.88, false, "3 Dec 2024"),
  S("s-08", "Chloe Bernard", "chloe.bernard@gmail.com", "monthly", "trial", 0, false, "ends 13 Jun 2024"),
  S("s-09", "Nadia Rahman", "nadia.rahman@gmail.com", "monthly", "active", 9.99, false, "8 Jul 2024"),
  S("s-10", "Mia Larsen", "mia.larsen@gmail.com", "annual", "active", 71.88, true, "5 Feb 2025"),
  S("s-11", "Hana Park", "hana.park@gmail.com", "monthly", "failed", 9.99, false, "retry 12 Jun 2024"),
  S("s-12", "Marcus Doyle", "marcus.doyle@gmail.com", "monthly", "cancelled", 9.99, false, "ended 1 Jun 2024"),
  S("s-13", "Freja Holm", "freja.holm@gmail.com", "annual", "active", 71.88, false, "19 Dec 2024"),
  S("s-14", "Daniel Fischer", "daniel.fischer@gmail.com", "monthly", "active", 9.99, false, "10 Jul 2024"),
  S("s-15", "Klara Andersson", "klara.andersson@gmail.com", "monthly", "trial", 0, false, "ends 15 Jun 2024"),
  S("s-16", "Samir Roy", "samir.roy@gmail.com", "monthly", "active", 9.99, true, "11 Jun 2024"),
  S("s-17", "Olivia Reed", "olivia.reed@gmail.com", "annual", "active", 71.88, false, "13 Mar 2025"),
  S("s-18", "Grace Okoro", "grace.okoro@gmail.com", "monthly", "cancelled", 9.99, false, "ended 28 May 2024"),
].map((s, i) => ({ ...s, colour: SAV[i % SAV.length] }));

// invoices for a subscriber (listSubscriptionInvoices)
const SUB_INVOICES = {
  "s-01": [
    { id: "in_8841", date: "4 Jun 2024", amount: 9.99, status: "Paid" },
    { id: "in_8512", date: "4 May 2024", amount: 9.99, status: "Paid" },
    { id: "in_8203", date: "4 Apr 2024", amount: 9.99, status: "Paid" },
    { id: "in_7990", date: "4 Mar 2024", amount: 9.99, status: "Paid" },
  ],
};

const SUB_STATUS_META = {
  active: { label: "Active", tone: "var(--cc-ok)", soft: "var(--cc-accent-soft)" },
  trial: { label: "Trial", tone: "var(--cc-circle)", soft: "var(--cc-circle-soft)" },
  cancelled: { label: "Cancelled", tone: "var(--cc-text-3)", soft: "var(--cc-surface-3)" },
  failed: { label: "Payment failed", tone: "var(--cc-amber)", soft: "var(--cc-amber-soft)" },
};

window.CCSubsData = { SUB_METRICS, SUBSCRIBERS, SUB_INVOICES, SUB_STATUS_META };
