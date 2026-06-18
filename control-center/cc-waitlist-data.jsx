/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — WAITLIST data (screen 11)
// getWaitlistStats · getAllWaitListEntries · sendBulkEmailToWaitList
// ════════════════════════════════════════════════════════════════

const WAITLIST_STATS = {
  totalSignups: 1240,
  currentWeekSignups: 142,
  previousWeekSignups: 118,
  growthPercentage: 20.3,
  weeklyGrowthData: [
    { date: "Mar 4", count: 38 }, { date: "Mar 11", count: 52 }, { date: "Mar 18", count: 47 },
    { date: "Mar 25", count: 61 }, { date: "Apr 1", count: 73 }, { date: "Apr 8", count: 68 },
    { date: "Apr 15", count: 81 }, { date: "Apr 22", count: 94 }, { date: "Apr 29", count: 88 },
    { date: "May 6", count: 106 }, { date: "May 13", count: 118 }, { date: "May 20", count: 142 },
  ],
};

const INTERESTS = ["Breathwork", "Trauma therapy", "Meditation", "Sound healing", "Yoga therapy", "General wellbeing"];

const W = (id, email, name, interest, date) => ({ _id: id, email, name, interest, date });
const WAITLIST = [
  W("w-01", "amelia.stone@gmail.com", "Amelia Stone", "Breathwork", "20 May 2024"),
  W("w-02", "darnell.k@outlook.com", "Darnell King", "Trauma therapy", "20 May 2024"),
  W("w-03", "yuki.mori@gmail.com", "", "Meditation", "19 May 2024"),
  W("w-04", "f.alvarez@proton.me", "Felipe Álvarez", "Sound healing", "19 May 2024"),
  W("w-05", "h.nguyen@gmail.com", "Hà Nguyễn", "Yoga therapy", "18 May 2024"),
  W("w-06", "rosa.bianchi@gmail.com", "Rosa Bianchi", "General wellbeing", "18 May 2024"),
  W("w-07", "j.okafor@gmail.com", "", "Breathwork", "17 May 2024"),
  W("w-08", "sara.lindqvist@gmail.com", "Sara Lindqvist", "Meditation", "17 May 2024"),
  W("w-09", "m.alfarsi@gmail.com", "Maryam Al-Farsi", "Trauma therapy", "16 May 2024"),
  W("w-10", "tariq.hassan@gmail.com", "Tariq Hassan", "Sound healing", "16 May 2024"),
  W("w-11", "g.peterson@gmail.com", "Grace Peterson", "Breathwork", "15 May 2024"),
  W("w-12", "leon.weber@gmail.com", "", "General wellbeing", "15 May 2024"),
  W("w-13", "i.kowalski@gmail.com", "Iga Kowalski", "Yoga therapy", "14 May 2024"),
  W("w-14", "chen.wei@gmail.com", "Chen Wei", "Meditation", "14 May 2024"),
  W("w-15", "n.adeyemi@gmail.com", "Ngozi Adeyemi", "Trauma therapy", "13 May 2024"),
  W("w-16", "olivia.reed@gmail.com", "Olivia Reed", "Breathwork", "13 May 2024"),
  W("w-17", "pablo.ortiz@gmail.com", "", "Sound healing", "12 May 2024"),
  W("w-18", "freja.holm@gmail.com", "Freja Holm", "General wellbeing", "12 May 2024"),
  W("w-19", "samir.roy@gmail.com", "Samir Roy", "Meditation", "11 May 2024"),
  W("w-20", "k.andersson@gmail.com", "Klara Andersson", "Yoga therapy", "11 May 2024"),
  W("w-21", "d.fischer@gmail.com", "Daniel Fischer", "Breathwork", "10 May 2024"),
  W("w-22", "a.moreau@gmail.com", "Anaïs Moreau", "Trauma therapy", "10 May 2024"),
];

// prefilled launch template (generateWaitlistLaunchEmailTemplate)
const LAUNCH_TEMPLATE = {
  subject: "Heelar is open — your spot is ready",
  preheader: "The doors are open. Start your healing journey today.",
  heading: "You were here first.",
  body: "Thank you for waiting with us. Heelar is now live — a place to find a practitioner who truly meets you, and to start healing on your own terms. Your early-access spot is ready.",
  featureListTitle: "What's waiting inside",
  features: [
    "1:1 sessions with vetted practitioners worldwide",
    "Courses, workshops and live circles",
    "Your own private healing journal",
    "Heelar+ — everything, one membership",
  ],
  closingText: "We can't wait to walk this with you.",
  ctaText: "Step inside",
  ctaUrl: "https://heelar.com/welcome",
};

// a realistic partial-failure result for the demo
const SEND_RESULT = {
  totalEmails: 1240, successCount: 1236, failedCount: 4,
  failedEmails: ["f.alvarez@proton.me", "j.okafor@gmail.com", "old-address@yahoo.con", "bounced.user@gmail.com"],
};

window.CCWaitlistData = { WAITLIST_STATS, INTERESTS, WAITLIST, LAUNCH_TEMPLATE, SEND_RESULT };
