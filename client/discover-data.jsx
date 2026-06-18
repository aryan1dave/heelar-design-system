/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Discover · data
// The masonry of practitioner POSTS. Every tile is authored by
// a person — a photo, a line of writing, a clip, a teaser for
// their paid work. Woven through: Heelar's own mindful
// interstitials (breathe · community · a somatic poem) — the
// single editorial allowance, the soul of the feed.
//
// kinds: photo · quote · quoteDark · video · audio · writing
//        · offering · practitioner · breathe · community · somatic
// ════════════════════════════════════════════════════════════

// validated cover pool (warm, real)
const DCOV = {
  forest:    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=800&fit=crop',
  sound:     'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&h=600&fit=crop',
  circle:    'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=400&fit=crop',
  nature:    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=800&fit=crop',
  breath:    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=750&fit=crop',
  yoga:      'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&h=800&fit=crop',
  cacao:     'https://images.unsplash.com/photo-1525087740718-9e0f2c58c7ef?w=600&h=600&fit=crop',
  night:     'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=600&h=400&fit=crop',
  breath2:   'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=600&h=750&fit=crop',
  candle:    'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=600&h=600&fit=crop',
  reading:   'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=400&fit=crop',
  sunset:    'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=600&h=800&fit=crop',
  innerchild:'https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=600&h=600&fit=crop',
};
const dav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const dport = (n) => `https://i.pravatar.cc/520?img=${n}`;

// practitioners (authors)
const D_PEOPLE = {
  luna:   { name: 'Luna Morales',    mod: 'Sound & somatic',   av: dav(25), img: 25 },
  marcus: { name: 'Marcus Chen',     mod: 'Breathwork',        av: dav(32), img: 32 },
  aria:   { name: 'Aria Thompson',   mod: 'Yoga & embodiment', av: dav(38), img: 38 },
  james:  { name: 'Dr. James Okafor',mod: 'Nervous-system',    av: dav(44), img: 44 },
  priya:  { name: 'Priya Sharma',    mod: 'Grief & ritual',    av: dav(47), img: 47 },
  imogen: { name: 'Imogen Bell',     mod: 'Ceremony',          av: dav(49), img: 49 },
};

// ─── the feed (authored posts + woven interstitials) ─── //
// `ar` = aspect ratio for the masonry tile (w/h hint)
const D_FEED = [
  { id: 1,  kind: 'photo',    by: 'luna',   cover: DCOV.forest, ar: '3/4',
    caption: 'Morning light through the canopy. Where I take new clients to begin.' },
  { id: 2,  kind: 'offering', otype: 'session', by: 'luna', cover: DCOV.sound, ar: '1/1',
    title: 'Sunset sound bath', meta: '1:1 · 60 min', price: 85 },
  { id: 3,  kind: 'quote',    by: 'james',
    text: 'Your nervous system is not broken. It learned to protect you — and it can learn safety again.' },
  { id: 4,  kind: 'video',    by: 'marcus', cover: DCOV.breath, ar: '3/4',
    title: 'A 4-7-8 breath you can do anywhere', dur: '4:12' },
  { id: 5,  kind: 'practitioner', by: 'aria', portrait: dport(38),
    name: 'Aria Thompson', mod: 'Yoga & embodiment · Lisbon', followers: '2.4k' },
  { id: 6,  kind: 'photo',    by: 'aria',   cover: DCOV.yoga, ar: '3/4',
    caption: 'Stillness is a skill. You practise it like any other.' },
  { id: 7,  kind: 'quoteDark', tone: 'clay', by: 'priya',
    text: 'Healing is not linear. Some days you bloom, some days you only root.' },
  { id: 8,  kind: 'audio',    by: 'luna',   cover: DCOV.candle, ar: '1/1',
    title: 'Singing bowls for deep rest', dur: '22 min', free: true },
  { id: 9,  kind: 'breathe' },
  { id: 10, kind: 'writing',  by: 'james',  cover: DCOV.reading, ar: '3/2',
    title: 'Why your body remembers what your mind forgets', read: '6 min read' },
  { id: 11, kind: 'offering', otype: 'workshop', by: 'imogen', cover: DCOV.cacao, ar: '3/2',
    title: 'Cacao & journaling evening', meta: 'Sun 12 May · Berlin', price: 38 },
  { id: 12, kind: 'photo',    by: 'james',  cover: DCOV.nature, ar: '3/4',
    caption: 'Took the whole cohort offline for a day. This is what we came back to.' },
  { id: 13, kind: 'quote',    tint: 'sage', by: 'aria',
    text: 'You don\u2019t have to earn rest. It is not a reward — it is a need.' },
  { id: 14, kind: 'somatic',  by: 'luna' },
  { id: 15, kind: 'video',    by: 'luna',   cover: DCOV.sunset, ar: '3/4',
    title: 'What a somatic session actually feels like', dur: '8:30' },
  { id: 16, kind: 'offering', otype: 'circle', by: 'imogen', cover: DCOV.circle, ar: '3/2',
    title: 'The Stillness Circle', meta: 'Every Sunday · online', price: 22, sub: true },
  { id: 17, kind: 'photo',    by: 'priya',  cover: DCOV.night, ar: '3/2',
    caption: 'A grief altar from last week\u2019s circle. We make room for what we carry.' },
  { id: 18, kind: 'community' },
  { id: 19, kind: 'audio',    by: 'marcus', cover: DCOV.breath2, ar: '3/4',
    title: 'Box breathing · 10 minutes', dur: '10 min', free: true },
  { id: 20, kind: 'quoteDark', tone: 'teal', by: 'luna',
    text: 'Sound doesn\u2019t fix you. It creates the conditions for your own system to soften.' },
  { id: 21, kind: 'practitioner', by: 'priya', portrait: dport(47),
    name: 'Priya Sharma', mod: 'Grief & ritual · London', followers: '1.8k' },
  { id: 22, kind: 'offering', otype: 'course', by: 'james', cover: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&h=600&fit=crop', ar: '1/1',
    title: 'Reading the body', meta: '4 weeks · live cohort', price: 220 },
  { id: 23, kind: 'photo',    by: 'imogen',  cover: DCOV.yoga, ar: '3/4',
    caption: 'Setting the room before a ceremony. The space holds half the work.' },
  { id: 24, kind: 'writing',  by: 'priya',  cover: DCOV.reading, ar: '3/2',
    title: 'On letting grief change shape', read: '4 min read' },
  { id: 25, kind: 'quote',    tint: 'clay', by: 'marcus',
    text: 'The exhale is where the calm lives. Most of us only ever half-finish it.' },
  { id: 26, kind: 'photo',    by: 'luna',   cover: DCOV.forest, ar: '1/1',
    caption: 'Between sessions. The forest does its own kind of work.' },
];

// ─── filters ─── //
const D_FILTERS = [
  { id: 'all',          label: 'All' },
  { id: 'following',    label: 'Following' },
  { id: 'practitioner', label: 'Practitioners' },
  { id: 'offering',     label: 'Practices' },
  { id: 'writing',      label: 'Words' },
  { id: 'audio',        label: 'Sounds' },
  { id: 'video',        label: 'Watch' },
];

// map a feed item to its filter bucket
function D_bucket(item) {
  if (item.kind === 'practitioner') return 'practitioner';
  if (item.kind === 'offering') return 'offering';
  if (item.kind === 'writing') return 'writing';
  if (item.kind === 'audio') return 'audio';
  if (item.kind === 'video') return 'video';
  return 'feed';
}

Object.assign(window, {
  DCOV, D_PEOPLE, D_FEED, D_FILTERS, D_bucket,
});
