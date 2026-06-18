/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — CLIENT DETAIL 360° data (screen 14)
// Privacy gate: journal/reflection/check-in = existence + aggregate ONLY.
// Ownership: own identity/account/prefs/security/compliance/subscription;
// reference (link) sessions/financial/content. "needs backend" flagged honestly.
// ════════════════════════════════════════════════════════════════

const CLIENT_DETAIL = {
  "c-01": {
    id: "c-01", first: "Ellie", last: "Marsh", email: "ellie.marsh@gmail.com", phone: "+44 7700 900118",
    country: "United Kingdom", timezone: "Europe/London", age: 34, language: "English",
    joined: "4 Jan 2024", lastSeen: "2h ago", status: "active", tier: "hplus", colour: "#0F4E29",
    verified: true, lastLogin: "Today · 08:42 · London", social: ["Google"], lockedUntil: null, failedLogins: 0,

    overview: { state: "Active", lifetimeSpend: 1840, bookings: 24, contentEngaged: 41, repeat: true },

    bookings: [
      { sessionName: "Breathwork for sleep", type: "healing", practitioner: "Maya Okonkwo", pColour: "#0F4E29", date: "8 Jun", status: "Completed", payment: "Paid", amount: 45 },
      { sessionName: "1:1 somatic session", type: "healing", practitioner: "Maya Okonkwo", pColour: "#0F4E29", date: "1 Jun", status: "Completed", payment: "Paid", amount: 80 },
      { sessionName: "Morning breath circle", type: "circle", practitioner: "Leo Marsh", pColour: "#B0552F", date: "25 May", status: "Completed", payment: "Paid", amount: 15 },
      { sessionName: "Sound bath", type: "workshop", practitioner: "Daniel Reyes", pColour: "#A96127", date: "18 May", status: "Cancelled", payment: "Refunded", amount: 30 },
    ],
    transactions: [
      { desc: "Breathwork for sleep", practitioner: "Maya Okonkwo", amount: 45, payment: "Paid", date: "8 Jun" },
      { desc: "Heelar+ monthly", practitioner: "—", amount: 9.99, payment: "Paid", date: "4 Jun" },
      { desc: "1:1 somatic session", practitioner: "Maya Okonkwo", amount: 80, payment: "Paid", date: "1 Jun" },
      { desc: "Sound bath (refund)", practitioner: "Daniel Reyes", amount: -30, payment: "Refunded", date: "18 May" },
    ],
    crossActor: [
      { text: "Daniel Reyes cancelled the Sound bath workshop — full refund issued to this client.", date: "18 May", link: "sessions/all" },
    ],

    content: [
      { title: "Breathwork basics", type: "Course", pillar: "Physical", practitioner: "Maya Okonkwo", completed: true, mins: 48, last: "6 Jun" },
      { title: "On grief", type: "Blog", pillar: "Emotional", practitioner: "Sara Vance", completed: true, mins: 7, last: "3 Jun" },
      { title: "Sleep stories vol. 2", type: "Audio", pillar: "Mental", practitioner: "Daniel Reyes", completed: false, mins: 22, last: "1 Jun" },
      { title: "Cold exposure 101", type: "Workshop", pillar: "Physical", practitioner: "Leo Marsh", completed: false, mins: 35, last: "28 May" },
    ],
    saved: [
      { title: "Nervous-system reset", type: "Course" },
      { title: "Evening wind-down", type: "Audio" },
    ],

    // needs backend
    learning: {
      courses: [
        { title: "Breathwork basics", progress: 100, module: "Completed" },
        { title: "8-week nervous-system reset", progress: 38, module: "Module 3 · Vagal tone" },
      ],
      journeys: [{ title: "Better sleep journey", progress: 64, module: "Week 4 of 6" }],
      circles: [{ name: "Anxiety & calm", attendance: "11 of 14 sessions" }],
      certs: [{ title: "Breathwork foundations", issued: "6 Jun 2024", verifiable: true }],
    },

    subscription: { plan: "monthly", status: "active", price: 9.99, renews: "4 Jul 2024", cancelAtPeriodEnd: false,
      invoices: [{ id: "in_8841", date: "4 Jun 2024", amount: 9.99, status: "Paid" }, { id: "in_8512", date: "4 May 2024", amount: 9.99, status: "Paid" }] },

    preferences: {
      notif: { back_in_stock: true, price_drop: false, new_collections: true, practitioner_recommendations: true, order_updates: true },
      pillars: ["Physical", "Emotional", "Mental"], modalities: ["Breathwork", "Somatic therapy", "Sound healing"],
      aiConsent: { consented: true, when: "4 Jan 2024" },
    },

    security: {
      emailChanges: [{ from: "e.marsh@yahoo.com", to: "ellie.marsh@gmail.com", ip: "82.14.x.x · London", date: "12 Feb 2024" }],
      paymentMethods: [{ brand: "Visa", last4: "4242", default: true }, { brand: "Mastercard", last4: "8210", default: false }], // needs backend
    },

    compliance: {
      sanctions: { status: "CLEAN", lastChecked: "4 Jan 2024", nextRecheck: "4 Jan 2025", provider: "ComplyAdvantage · ref CA-44120" }, // Phase 0 stub
      gdpr: { openRequest: null },
    },

    relationships: { followingCount: 12, followerCount: 3,
      following: [{ name: "Maya Okonkwo", type: "Practitioner", colour: "#0F4E29" }, { name: "Tomás Lind", type: "Practitioner", colour: "#0E7490" }, { name: "Grace Liu", type: "Practitioner", colour: "#462E8A" }] },

    // PRIVACY-GATED — existence + aggregate only
    reflections: { journals: 1, journalEntries: 38, checkinStreak: 12, moodTrend: [3, 3, 4, 2, 3, 4, 4, 3, 5, 4, 4, 5], talkConsent: true },

    reviews: [
      { rating: 5, target: "Maya Okonkwo", offering: "Breathwork for sleep", date: "9 Jun" },
      { rating: 4, target: "Leo Marsh", offering: "Morning breath circle", date: "26 May" },
    ],
  },
};

window.CCClientDetailData = { CLIENT_DETAIL };
