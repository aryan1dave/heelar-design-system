/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Booking engine · data (Flow A · Session)
// The commit-and-pay flow opens OVER the detail page. Session is
// 1:1, online-first, run from Ubud — timezone matters (show the
// user's time AND the practitioner's local time). GBP, one-off.
// ════════════════════════════════════════════════════════════

const BK_PRACTITIONER = {
  name: 'Luna Vargas',
  modality: 'Somatic guide',
  place: 'Ubud, Bali',
  tz: 'WITA',
  portrait: 'https://i.pravatar.cc/240?img=44',
};

const BK_SESSION = {
  title: 'Somatic unwinding',
  kind: 'Session · 1:1',
  duration: '60 min',
  price: 85,
  currency: '£',
  format: 'Online · video',
  cover: 'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=600&h=600&fit=crop',
  userTz: 'London · GMT',
};

// availability — days with slots. Each slot: user-local time + practitioner-local time.
// "seats: 1" — one seat per slot (1:1).
const BK_DAYS = [
  { id: 'd1', dow: 'Tue', date: '3 Jun', slots: [
    { id: 't1', user: '11:00', prac: '18:00' },
    { id: 't2', user: '13:00', prac: '20:00' },
  ] },
  { id: 'd2', dow: 'Wed', date: '4 Jun', slots: [
    { id: 't3', user: '09:00', prac: '16:00' },
    { id: 't4', user: '12:00', prac: '19:00' },
    { id: 't5', user: '14:30', prac: '21:30' },
  ] },
  { id: 'd3', dow: 'Thu', date: '5 Jun', slots: [
    { id: 't6', user: '10:00', prac: '17:00' },
  ] },
  { id: 'd4', dow: 'Fri', date: '6 Jun', slots: [] },
  { id: 'd5', dow: 'Sat', date: '7 Jun', slots: [
    { id: 't7', user: '08:00', prac: '15:00' },
    { id: 't8', user: '11:30', prac: '18:30' },
  ] },
];

// thin-availability variant — only one slot all week
const BK_DAYS_THIN = [
  { id: 'd1', dow: 'Tue', date: '3 Jun', slots: [] },
  { id: 'd2', dow: 'Wed', date: '4 Jun', slots: [{ id: 't3', user: '12:00', prac: '19:00' }] },
  { id: 'd3', dow: 'Thu', date: '5 Jun', slots: [] },
  { id: 'd4', dow: 'Fri', date: '6 Jun', slots: [] },
  { id: 'd5', dow: 'Sat', date: '7 Jun', slots: [] },
];

// intake — short, human (the detail page flagged a brief intake + consent)
const BK_INTAKE = {
  prompt: 'What brings you to this session?',
  placeholder: 'A sentence is plenty — Luna reads these before you meet.',
  focusLabel: 'Anything you\u2019d like to focus on?',
  focusChips: ['Stress & overwhelm', 'Grief', 'Sleep', 'Reconnecting with the body', 'Not sure yet'],
};

const BK_CONSENT = [
  { id: 'care', text: 'I understand this is a supportive practice, not medical or psychological treatment.' },
  { id: 'record', text: 'I understand this session is never recorded — it stays between Luna and me.' },
];

// confirmation destinations
const BK_LANDS = [
  { where: 'Today', detail: 'in "what\u2019s next"' },
  { where: 'You · Bookings', detail: 'to manage or reschedule' },
];

Object.assign(window, {
  BK_PRACTITIONER, BK_SESSION, BK_DAYS, BK_DAYS_THIN, BK_INTAKE, BK_CONSENT, BK_LANDS,
});

// ════════════════════════════════════════════════════════════
// Flow A · Workshop — a GROUP event, fixed date/time, limited
// seats. Some workshops are open (instant book); some are
// APPLICATION-GATED (the practitioner approves before you pay).
// ════════════════════════════════════════════════════════════
const BK_WORKSHOP = {
  title: 'Singing-bowl gathering',
  kind: 'Workshop · group',
  practitioner: { name: 'Imogen Bell', modality: 'Ceremony', place: 'Berlin', portrait: 'https://i.pravatar.cc/240?img=49' },
  date: { dow: 'Saturday', d: '28', month: 'June', time: '7:00 – 8:30pm', tz: 'CEST' },
  duration: '90 min',
  format: 'In person · Kreuzberg studio',
  price: 45,
  currency: '£',
  cover: 'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&h=600&fit=crop',
  seatsTotal: 20,
  seatsLeft: 6,
  maxPerOrder: 4,
  // application gate (for the gated variant)
  gate: {
    note: 'Imogen keeps these circles intimate. A few words so she knows who\u2019s coming.',
    questions: [
      { id: 'experience', label: 'Have you sat in a sound circle before?', chips: ['First time', 'A few times', 'Regularly'] },
      { id: 'why', label: 'What draws you to this gathering?', placeholder: 'A sentence is plenty.' },
    ],
  },
};

Object.assign(window, { BK_WORKSHOP });

// ════════════════════════════════════════════════════════════
// Flow A · Course — a self-paced OR live-cohort curriculum.
// No time-slot (self-paced grants instant access); live cohort
// has a start date + enrolment window. Billing: one-off OR a
// payment plan (3 × monthly). No consent/intake — it's content.
// ════════════════════════════════════════════════════════════
const BK_COURSE = {
  title: 'Inner Child Homecoming',
  kind: 'Course · self-paced',
  practitioner: { name: 'Mara Okeke', modality: 'Somatic guide', place: 'Toronto', portrait: 'https://i.pravatar.cc/240?img=44' },
  cover: 'https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=600&h=600&fit=crop',
  weeks: 6,
  lessons: 18,
  hours: '~6 hours',
  price: 148,
  currency: '£',
  plan: { count: 3, each: 52 },         // 3 × £52
  access: 'Yours to keep · lifetime access',
  curriculum: [
    { wk: 'Week 1', title: 'Meeting the child within', lessons: 3 },
    { wk: 'Week 2', title: 'The stories we inherited', lessons: 3 },
    { wk: 'Week 3', title: 'Reparenting practices', lessons: 3 },
    { wk: 'Week 4', title: 'Boundaries as love', lessons: 3 },
  ],
};

Object.assign(window, { BK_COURSE });

// ════════════════════════════════════════════════════════════
// Flow A · Circle — a recurring membership (subscription).
// Distinct: monthly billing, cancel-anytime, a next-meeting date,
// member count, and an ongoing commitment rather than a one-off.
// ════════════════════════════════════════════════════════════
const BK_CIRCLE = {
  title: 'The Stillness Circle',
  kind: 'Circle · membership',
  practitioner: { name: 'Gaurav Harchwani', modality: 'Meditation', place: 'Online', portrait: 'https://i.pravatar.cc/240?img=68' },
  cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=600&fit=crop',
  price: 22,
  currency: '£',
  cadence: 'month',
  meets: 'Every Sunday · 7pm GMT',
  nextMeeting: 'this Sunday, 1 Jun',
  members: 14,
  capacity: 40,
  memberAvatars: ['https://i.pravatar.cc/60?img=5','https://i.pravatar.cc/60?img=15','https://i.pravatar.cc/60?img=25','https://i.pravatar.cc/60?img=35','https://i.pravatar.cc/60?img=45'],
  includes: [
    'Weekly live sittings, held by Gaurav',
    'A private circle space between meetings',
    'Recordings if you miss one',
    'First access to seasonal retreats',
  ],
};

Object.assign(window, { BK_CIRCLE });

// ════════════════════════════════════════════════════════════
// Flow A · Journey — a guided multi-week COHORT. The richest
// flow: an application gate (the practitioner accepts), a fixed
// cohort start + limited places, and a payment plan. Combines
// Workshop's gate with Course's billing, over a longer arc.
// ════════════════════════════════════════════════════════════
const BK_JOURNEY = {
  title: 'After the Noise',
  kind: 'Journey · 12-week cohort',
  practitioner: { name: 'Mara Okeke', modality: 'Somatic guide', place: 'Online', portrait: 'https://i.pravatar.cc/240?img=44' },
  cover: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=600&fit=crop',
  weeks: 12,
  startDate: 'Mon 17 June',
  enrolCloses: 'enrolment closes 12 June',
  placesLeft: 3,
  placesTotal: 8,
  price: 1280,
  currency: '£',
  plan: { count: 3, each: 440 },
  arc: [
    { phase: 'Weeks 1–3', title: 'Naming the noise', note: 'What pulls you out of yourself' },
    { phase: 'Weeks 4–7', title: 'The body remembers', note: 'Somatic groundwork, weekly live calls' },
    { phase: 'Weeks 8–12', title: 'A quieter return', note: 'Integration + a private hour with Mara' },
  ],
  includes: ['12 letters, one a week', '3 private hours with Mara', 'A small cohort (max 8)', 'Lifetime access to materials'],
  gate: {
    note: 'Mara takes a small cohort and reads every application herself. A few honest words.',
    questions: [
      { id: 'where', label: 'Where are you, right now?', placeholder: 'No wrong answer — just what\u2019s true.' },
      { id: 'commit', label: 'Can you commit to the weekly rhythm for 12 weeks?', chips: ['Yes, I\u2019m ready', 'I think so', 'I have questions'] },
    ],
  },
};

Object.assign(window, { BK_JOURNEY });
