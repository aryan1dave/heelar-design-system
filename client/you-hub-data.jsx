/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You hub · data  (v2 · "the almanac")
// The record, not the moment. A lifetime ledger + per-section
// glimpses. Datasets: full · brand-new · partial · urgent · loading.
// ════════════════════════════════════════════════════════════

const yav = (n) => `https://i.pravatar.cc/160?img=${n}`;

const YOU_USER = {
  name: 'Sasha',
  pillar: 'Mind',
  since: 'March 2026',
  avatar: 'https://i.pravatar.cc/240?img=47',
  plus: true,
  // the lifetime ledger — the record voice, never "right now"
  ledger: [
    { n: '14', label: 'sessions held' },
    { n: '2',  label: 'courses' },
    { n: '1',  label: 'circle' },
    { n: '1',  label: 'credential' },
  ],
};

// next bookings (feature)
const YOU_BOOKINGS = {
  count: '2 upcoming · 9 held',
  cover: 'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=900&h=900&fit=crop',
  next: { title: 'Somatic unwinding', with: 'Luna Vargas', portrait: yav(44), when: 'Wed 4 Jun', time: '12:00' },
  then: { title: 'Singing-bowl gathering', with: 'Imogen Bell', when: 'Sat 28 Jun' },
};

const YOU_LEARNING = {
  count: '2 in progress',
  title: 'Breath & Body',
  with: 'Marc Hoyer',
  pct: 38,
  next: 'Week 3 · the long exhale',
  cover: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=200&h=200&fit=crop',
};

const YOU_MEMBERS = {
  count: '1 circle',
  title: 'The Stillness Circle',
  meets: 'meets in 2 days',
  roster: [yav(5), yav(15), yav(25), yav(35)],
  more: 10,
};

const YOU_SAVED = {
  count: '7 kept',
  covers: [
    'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=160&h=160&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=160&h=160&fit=crop',
    'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=160&h=160&fit=crop',
  ],
};

const YOU_ORDERS = {
  count: '1 arriving',
  product: 'Amethyst Geode',
  cover: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=160&h=160&fit=crop',
  status: 'arriving Thursday',
  stage: 2, // 0 ordered · 1 shipped · 2 out for delivery · 3 delivered
};

const YOU_CREDS = {
  count: '1 earned',
  title: 'Foundations of Breathwork',
  date: 'Apr 2026',
};

// the gentle urgent ribbon (only when something is time-sensitive)
const YOU_URGENT = {
  kind: 'session',
  line: 'Your session with Luna begins in 40 minutes',
  cta: 'Enter the lobby',
};
const YOU_URGENT_ORDER = {
  kind: 'order',
  line: 'Your Amethyst Geode is out for delivery today',
  cta: 'Track it',
};

const YOU_PEOPLE = {
  count: '12 followed',
  faces: [yav(47), yav(12), yav(38), yav(23)],
  more: 8,
  names: 'Luna, Aaron, Aria + 9 more',
  fresh: 'New from Luna · a body-scan audio, this morning',
};
const YOU_PEOPLE_LIST = [
  { av: yav(47), name:'Luna Morales', mod:'Sound healer', loc:'Ubud, Bali', fresh:'A body-scan audio · this morning', kind:'new' },
  { av: yav(12), name:'Aaron Quinn', mod:'Yoga & breath', loc:'Ubud, Bali', fresh:'Sunday circle opens Thursday', kind:'new' },
  { av: yav(38), name:'Aria Thompson', mod:'Yoga & embodiment', loc:'Lisbon', fresh:'You sat with her · last week', kind:'quiet' },
  { av: yav(23), name:'Eira Voss', mod:'Nervous-system courses', loc:'Oslo', fresh:'Week 3 of your course · in progress', kind:'quiet' },
  { av: yav(68), name:'Marcus Adeyemi', mod:'Breathwork teacher', loc:'Cape Town', fresh:'A new video · 2 days ago', kind:'new' },
  { av: yav(32), name:'Anya Petrova', mod:'Writing & grief', loc:'Berlin', fresh:'Quiet lately — her writing is saved in your library', kind:'quiet' },
];

Object.assign(window, {
  yav, YOU_USER, YOU_BOOKINGS, YOU_LEARNING, YOU_MEMBERS, YOU_SAVED, YOU_ORDERS, YOU_CREDS, YOU_PEOPLE, YOU_PEOPLE_LIST,
  YOU_URGENT, YOU_URGENT_ORDER,
});

// recommended first session (brand-new state) — gives the empty hub a warm, human image
const YOU_REC = {
  kind: 'Session · for your Mind season',
  title: 'A first breath together',
  with: 'Luna Vargas',
  portrait: yav(44),
  meta: '60 min · £85',
  cover: 'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=600&h=520&fit=crop',
};
window.YOU_REC = YOU_REC;
