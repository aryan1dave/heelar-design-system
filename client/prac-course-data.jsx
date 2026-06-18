/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE course. MOCK DATA.
// Course shape = enrolled LEARNERS + lesson PROGRESS (not 1:1 bookings).
// Certificates issue on completion. Refund policy is GLOBAL.
// ════════════════════════════════════════════════════════════
const ccav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const CRS = {
  title:'Nervous-system basics', type:'course', lessons:8, price:'£120', accent:'var(--accent-course)',
  cover:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=600&fit=crop',
  published:'2 Apr 2026', edited:'1 week ago', rating:'4.8', reviews:46, certs:9,
};
// modules → lessons (for the cohort progress viz)
const CRS_LESSONS = ['What the nervous system is','The window of tolerance','Breath as a lever','Co-regulation','When it gets stuck','Daily practices','Working with overwhelm','Integration'];
// how far the cohort reaches each lesson (% of enrolled) — "where learners are", not a funnel
const CRS_REACH = [100,96,88,82,64,71,68,64];
const CRS_LEARNERS = {
  active:[
    { id:'l1', name:'Maya Levin', av:ccav(45), enrolled:'12 May', lesson:6, last:'2 days ago', status:'active', since:'May 2026', note:'Flew through the early modules — the co-regulation one landed hard.' },
    { id:'l2', name:'Daniel Okafor', av:ccav(33), enrolled:'18 May', lesson:4, last:'yesterday', status:'active', since:'May 2026', note:'Steady. Asks good questions in the lesson notes.' },
    { id:'l3', name:'Priya Anand', av:ccav(47), enrolled:'20 May', lesson:2, last:'5 days ago', status:'stalled', since:'May 2026', note:'Started strong, paused at lesson 2 — maybe life got busy.' },
    { id:'l4', name:'Theo Lindqvist', av:ccav(13), enrolled:'24 May', lesson:5, last:'today', status:'active', since:'May 2026' },
  ],
  completed:[
    { id:'c1', name:'Noor Ahmadi', av:ccav(49), enrolled:'2 Apr', lesson:8, last:'1 week ago', status:'completed', cert:'issued', since:'Apr 2026', note:'Finished and asked what to take next. A natural.' },
    { id:'c2', name:'Marcus Chen', av:ccav(11), enrolled:'5 Apr', lesson:8, last:'2 weeks ago', status:'completed', cert:'eligible', since:'Apr 2026' },
  ],
  notstarted:[
    { id:'n1', name:'Imani Cole', av:ccav(31), enrolled:'6 Jun', lesson:0, last:'enrolled · not started', status:'notstarted', since:'Jun 2026' },
  ],
};
const CRS_SERIES = [2,4,3,6,5,7,6,9];
const CRS_REVIEWS = [
  { who:'Noor A.', av:ccav(49), rating:5, t:'Finally understand my own nervous system. The pacing is perfect.', when:'1 week ago' },
  { who:'Marcus C.', av:ccav(11), rating:5, t:'Lesson 4 alone was worth it. I co-regulate with my kids now.', when:'2 weeks ago' },
];
const CRS_POLICY = { name:'Standard policy', text:'Enrollment refunds follow your global policy; existing learners keep their access and price.' };

Object.assign(window, { CRS, CRS_LESSONS, CRS_REACH, CRS_LEARNERS, CRS_SERIES, CRS_REVIEWS, CRS_POLICY });
