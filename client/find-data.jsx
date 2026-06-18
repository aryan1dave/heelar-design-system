/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Find · data
// The paid-offerings catalogue. Every item carries facets
// (type · pillar · modality · place · format · price) so the
// page can filter + sort + shelve without a backend.
//
// Browsing-paid psychology ≠ browsing-free. This surface is for
// commitment: faces you can trust, prices in the open, calm
// scarcity, editorial curation. Not a feed to scroll — a
// catalogue to choose from.
// ════════════════════════════════════════════════════════════

// validated cover pool (warm, real — golden hour / dappled light / sand)
const FCOV = {
  soundSunset: 'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=640&h=800&fit=crop',
  innerChild:  'https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=640&h=800&fit=crop',
  bowls:       'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=640&h=800&fit=crop',
  circle:      'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=640&h=800&fit=crop',
  nature:      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=640&h=800&fit=crop',
  breathwork:  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=640&h=800&fit=crop',
  reading:     'https://images.unsplash.com/photo-1545389336-cf090694435e?w=640&h=800&fit=crop',
  yoga:        'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=640&h=800&fit=crop',
  cacao:       'https://images.unsplash.com/photo-1525087740718-9e0f2c58c7ef?w=640&h=800&fit=crop',
  circle2:     'https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=640&h=800&fit=crop',
  night:       'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=640&h=800&fit=crop',
  soundSky:    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=640&h=800&fit=crop',
  breath2:     'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=640&h=800&fit=crop',
  forest:      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=640&h=800&fit=crop',
  candle:      'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=640&h=800&fit=crop',
  hands:       'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=640&h=800&fit=crop',
};

const av = (n) => `https://i.pravatar.cc/200?img=${n}`;

// ─── the catalogue ─── //
// facet keys: pillar (mind|body|heart|spirit) · modality · place · format (online|in-person|hybrid)
const FIND_CATALOG = [
  {
    id: 'sound-sunset', type: 'session', title: 'Sunset', titleAccent: 'sound bath',
    cover: FCOV.soundSunset,
    practitioner: { name: 'Aaron Liu', modality: 'Ubud · sound + breath', portrait: av(12) },
    facts: { lead: '1:1 · 60 min', tail: 'Next · Wed 4pm' },
    rating: '4.9', ratingCount: '48 reviews', price: 85, priceUnit: 'session',
    status: 'New this month',
    pillar: 'spirit', modality: 'Sound healing', place: 'Bali', format: 'in-person',
    soonScore: 3, popularity: 88,
  },
  {
    id: 'inner-child', type: 'course', title: 'Inner Child', titleAccent: 'homecoming',
    cover: FCOV.innerChild,
    practitioner: { name: 'Mara Okeke', modality: 'Toronto · somatic', portrait: av(44) },
    facts: { lead: '6 weeks · self-paced', tail: '18 lessons · ~6 hours' },
    rating: '4.8', ratingCount: '92 reviews', price: 148, priceUnit: 'course',
    pillar: 'heart', modality: 'Somatic', place: 'Online', format: 'online',
    soonScore: 0, popularity: 94,
  },
  {
    id: 'bowls', type: 'workshop', title: 'Singing-bowl', titleAccent: 'gathering',
    cover: FCOV.bowls,
    practitioner: { name: 'Imogen Bell', modality: 'Berlin · ceremony', portrait: av(49) },
    facts: { date: 'Sat · 28 May', meta: '7:00pm · 90 min · Berlin' },
    seats: '6 of 20 seats remain', rating: '4.9', ratingCount: '22 reviews',
    price: 45, priceUnit: 'ticket',
    pillar: 'spirit', modality: 'Sound healing', place: 'Berlin', format: 'in-person',
    soonScore: 6, popularity: 71,
  },
  {
    id: 'stillness', type: 'circle', title: 'The Stillness', titleAccent: 'Circle',
    cover: FCOV.circle,
    practitioner: { name: 'Gaurav Harchwani', modality: 'Online · ongoing', portrait: av(68) },
    facts: { lead: 'Every Sunday · 7pm GMT', tail: '14 of 40 members · open' },
    rating: '4.9', ratingCount: '14 members', price: 22, priceUnit: 'month', priceSub: true,
    status: 'Meets in 3 days',
    pillar: 'mind', modality: 'Meditation', place: 'Online', format: 'online',
    soonScore: 3, popularity: 80,
  },
  {
    id: 'after-noise', type: 'journey', title: 'After the noise', titleAccent: 'twelve weeks',
    cover: FCOV.nature,
    practitioner: { name: 'Mara Okeke', modality: 'Cohort · 12 weeks', portrait: av(44) },
    facts: { lead: '12 weeks · cohort Jun 17', tail: '12 letters · 3 private hours' },
    seats: '3 of 8 places remain', rating: '4.9', ratingCount: '6 graduates',
    price: 1280, priceUnit: 'or 3 monthly',
    pillar: 'mind', modality: 'Somatic', place: 'Online', format: 'online',
    soonScore: 5, popularity: 76,
  },
  {
    id: 'breathwork-mornings', type: 'session', title: 'Breathwork', titleAccent: 'mornings',
    cover: FCOV.breathwork,
    practitioner: { name: 'Marc Hoyer', modality: 'Berlin · breath', portrait: av(15) },
    facts: { lead: '1:1 · 45 min', tail: 'Mon · Wed · 7am' },
    rating: '4.8', ratingCount: '31 reviews', price: 65, priceUnit: 'session',
    pillar: 'body', modality: 'Breathwork', place: 'Online', format: 'online',
    soonScore: 1, popularity: 85,
  },
  {
    id: 'reading-body', type: 'course', title: 'Reading the body', titleAccent: '',
    cover: FCOV.reading,
    practitioner: { name: 'Helena Ros', modality: 'Live cohort', portrait: av(25) },
    facts: { lead: '4 weeks · live cohort', tail: '12 lessons · weekly calls' },
    rating: '4.9', ratingCount: '78 reviews', price: 220, priceUnit: 'cohort',
    status: 'Filling fast',
    pillar: 'body', modality: 'Somatic', place: 'Online', format: 'online',
    soonScore: 4, popularity: 90,
  },
  {
    id: 'therapeutic-yoga', type: 'session', title: 'Therapeutic', titleAccent: 'yoga',
    cover: FCOV.yoga,
    practitioner: { name: 'Naoko Yamada', modality: 'Kyoto · embodied', portrait: av(35) },
    facts: { lead: '1:1 · 75 min', tail: 'Tue · Fri · varies' },
    rating: '5.0', ratingCount: '12 reviews', price: 95, priceUnit: 'session',
    pillar: 'body', modality: 'Yoga', place: 'Kyoto', format: 'hybrid',
    soonScore: 2, popularity: 68,
  },
  {
    id: 'cacao-journaling', type: 'workshop', title: 'Cacao &', titleAccent: 'journaling',
    cover: FCOV.cacao,
    practitioner: { name: 'Sonia Reyes', modality: 'Mexico City · ritual', portrait: av(20) },
    facts: { date: 'Sun · 12 May', meta: '7:00pm · 2 hrs · in-person' },
    seats: '11 of 24 seats', rating: '4.7', ratingCount: '19 reviews', price: 38, priceUnit: 'ticket',
    pillar: 'heart', modality: 'Ceremony', place: 'Mexico City', format: 'in-person',
    soonScore: 5, popularity: 64,
  },
  {
    id: 'mothers-circle', type: 'circle', title: "Mothers\u2019", titleAccent: 'Circle',
    cover: FCOV.circle2,
    practitioner: { name: 'Lila Awad', modality: 'Online · bi-weekly', portrait: av(39) },
    facts: { lead: 'Bi-weekly · Tue 8pm GMT', tail: '8 of 14 members · open' },
    rating: '4.9', ratingCount: '8 members', price: 18, priceUnit: 'month', priceSub: true,
    pillar: 'heart', modality: 'Support circle', place: 'Online', format: 'online',
    soonScore: 4, popularity: 60,
  },
  {
    id: 'grief-gently', type: 'course', title: 'Grief, gently', titleAccent: '',
    cover: FCOV.night,
    practitioner: { name: 'Maya Joseph', modality: 'Self-paced · 8 wk', portrait: av(47) },
    facts: { lead: '8 weeks · self-paced', tail: '22 lessons · audio + writing' },
    rating: '4.9', ratingCount: '143 reviews', price: 180, priceUnit: 'course',
    pillar: 'heart', modality: 'Grief work', place: 'Online', format: 'online',
    soonScore: 0, popularity: 92,
  },
  {
    id: 'reiki', type: 'session', title: 'Reiki', titleAccent: 'remembering',
    cover: FCOV.hands,
    practitioner: { name: 'Aki Bell', modality: 'Lisbon · energy', portrait: av(23) },
    facts: { lead: '1:1 · 60 min', tail: 'By appointment' },
    rating: '4.8', ratingCount: '54 reviews', price: 110, priceUnit: 'session',
    pillar: 'spirit', modality: 'Energy work', place: 'Lisbon', format: 'in-person',
    soonScore: 2, popularity: 73,
  },
  {
    id: 'forest-bathing', type: 'workshop', title: 'Forest', titleAccent: 'bathing',
    cover: FCOV.forest,
    practitioner: { name: 'Elin Vasa', modality: 'Oslo · nature', portrait: av(5) },
    facts: { date: 'Sat · 4 Jun', meta: '9:00am · 3 hrs · Nordmarka' },
    seats: '9 of 16 seats', rating: '5.0', ratingCount: '8 reviews', price: 52, priceUnit: 'ticket',
    pillar: 'spirit', modality: 'Nature therapy', place: 'Oslo', format: 'in-person',
    soonScore: 6, popularity: 58,
  },
  {
    id: 'candle-meditation', type: 'session', title: 'Trataka', titleAccent: 'candle gazing',
    cover: FCOV.candle,
    practitioner: { name: 'Devan Rao', modality: 'Pune · meditation', portrait: av(60) },
    facts: { lead: '1:1 · 50 min', tail: 'Evenings · varies' },
    rating: '4.7', ratingCount: '27 reviews', price: 55, priceUnit: 'session',
    pillar: 'mind', modality: 'Meditation', place: 'Online', format: 'online',
    soonScore: 1, popularity: 62,
  },
  {
    id: 'morning-breath', type: 'circle', title: 'Tuesday Morning', titleAccent: 'Circle',
    cover: FCOV.breath2,
    practitioner: { name: 'Imogen Bell', modality: 'Online · weekly', portrait: av(49) },
    facts: { lead: 'Weekly · Tue 7am GMT', tail: '22 of 40 members · open' },
    rating: '4.9', ratingCount: '22 members', price: 16, priceUnit: 'month', priceSub: true,
    pillar: 'body', modality: 'Breathwork', place: 'Online', format: 'online',
    soonScore: 3, popularity: 79,
  },
  {
    id: 'soundscape-journey', type: 'journey', title: 'Into the', titleAccent: 'quiet',
    cover: FCOV.soundSky,
    practitioner: { name: 'Aaron Liu', modality: 'Cohort · 8 weeks', portrait: av(12) },
    facts: { lead: '8 weeks · cohort Jul 1', tail: '8 sound journeys · 2 live calls' },
    seats: '5 of 12 places', rating: '4.8', ratingCount: '4 graduates', price: 640, priceUnit: 'or 2 monthly',
    pillar: 'spirit', modality: 'Sound healing', place: 'Online', format: 'online',
    soonScore: 6, popularity: 55,
  },
];

// ─── curated shelves (default view) ─── //
// each shelf is a heading + a slice of the catalogue, chosen editorially.
const FIND_SHELVES = [
  {
    id: 'featured',
    eyebrow: 'Featured this week',
    title: <>Chosen by the <em>Heelar editors</em></>,
    note: 'A handful we keep returning to.',
    ids: ['bowls', 'sound-sunset', 'after-noise', 'reading-body', 'forest-bathing', 'stillness', 'inner-child'],
  },
  {
    id: 'mind-season',
    eyebrow: 'Continuing your Mind season',
    title: <>For where you <em>are right now</em></>,
    note: 'Picked to follow your work with Luna.',
    ids: ['stillness', 'candle-meditation', 'inner-child', 'after-noise', 'grief-gently', 'morning-breath'],
  },
  {
    id: 'most-loved',
    eyebrow: 'Loved across Heelar',
    title: <>The most-booked <em>this month</em></>,
    note: 'Where many people are choosing to begin.',
    ids: ['inner-child', 'grief-gently', 'reading-body', 'sound-sunset', 'breathwork-mornings', 'stillness'],
  },
  {
    id: 'starting-soon',
    eyebrow: 'Starting soon',
    title: <>Dates on the <em>near horizon</em></>,
    note: 'Workshops and cohorts opening this month.',
    ids: ['cacao-journaling', 'forest-bathing', 'reading-body', 'soundscape-journey', 'bowls', 'after-noise'],
  },
  {
    id: 'sound',
    eyebrow: 'Sound & vibration',
    title: <>Worked through the <em>body's ear</em></>,
    note: 'Bowls, voice, and the long resonant tone.',
    ids: ['sound-sunset', 'bowls', 'soundscape-journey'],
  },
];

// ─── filter facets ─── //
const FIND_TYPES = [
  { id: 'all',      label: 'All' },
  { id: 'session',  label: 'Sessions' },
  { id: 'course',   label: 'Courses' },
  { id: 'workshop', label: 'Workshops' },
  { id: 'circle',   label: 'Circles' },
  { id: 'journey',  label: 'Journeys' },
];

const FIND_PILLARS = [
  { id: 'all',    label: 'All pillars', color: 'var(--royale-green)' },
  { id: 'mind',   label: 'Mind',   color: 'var(--accent-circle)' },
  { id: 'body',   label: 'Body',   color: 'var(--accent-workshop)' },
  { id: 'heart',  label: 'Heart',  color: 'var(--accent-course)' },
  { id: 'spirit', label: 'Spirit', color: 'var(--royale-green)' },
];

const FIND_SORTS = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'soonest',     label: 'Starting soonest' },
  { id: 'rating',      label: 'Highest rated' },
  { id: 'price-low',   label: 'Price · low to high' },
];

// featured hero (cinematic) for the default view
const FIND_HERO = {
  type: 'workshop',
  title: 'Singing-bowl',
  titleAccent: 'gathering',
  cover: 'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=1600&h=900&fit=crop',
  practitioner: { name: 'Imogen Bell', modality: 'Berlin · ceremony', portrait: av(49) },
  facts: { lead: 'Sat 28 May · 7:00pm', tail: '90 min · in-person Berlin' },
  status: '6 of 20 seats remain',
  price: 45, priceUnit: 'ticket', cta: 'Take a seat',
};

const byId = (id) => FIND_CATALOG.find(x => x.id === id);

// ─── practitioner spotlight ─── //
// Paid browsing is trust-led: you commit to a person, not a thumbnail.
// Portrait cards (3/4) with name + modalities + a "from" price.
const FIND_PRACTITIONERS = [
  {
    id: 'mara', name: 'Mara Okeke', headline: 'Somatic & inner-child work',
    location: 'Toronto', portrait: 'https://i.pravatar.cc/520?img=44',
    mods: ['Somatic', 'Grief work'], rating: '4.9', reviews: 98,
    fromPrice: 85, status: 'Taking new clients', pillar: 'heart',
  },
  {
    id: 'aaron', name: 'Aaron Liu', headline: 'Sound & breath journeys',
    location: 'Ubud, Bali', portrait: 'https://i.pravatar.cc/520?img=12',
    mods: ['Sound healing', 'Breathwork'], rating: '4.9', reviews: 52,
    fromPrice: 65, status: 'Taking new clients', pillar: 'spirit',
  },
  {
    id: 'imogen', name: 'Imogen Bell', headline: 'Ceremony & singing-bowl',
    location: 'Berlin', portrait: 'https://i.pravatar.cc/520?img=49',
    mods: ['Sound healing', 'Ceremony'], rating: '4.9', reviews: 44,
    fromPrice: 45, status: 'Waitlist', pillar: 'spirit',
  },
  {
    id: 'marc', name: 'Marc Hoyer', headline: 'Breathwork for the nervous system',
    location: 'Berlin', portrait: 'https://i.pravatar.cc/520?img=15',
    mods: ['Breathwork'], rating: '4.8', reviews: 71,
    fromPrice: 65, status: 'Taking new clients', pillar: 'body',
  },
  {
    id: 'naoko', name: 'Naoko Yamada', headline: 'Therapeutic & embodied yoga',
    location: 'Kyoto', portrait: 'https://i.pravatar.cc/520?img=35',
    mods: ['Yoga', 'Somatic'], rating: '5.0', reviews: 12,
    fromPrice: 95, status: 'Taking new clients', pillar: 'body',
  },
  {
    id: 'aki', name: 'Aki Bell', headline: 'Energy work & Reiki',
    location: 'Lisbon', portrait: 'https://i.pravatar.cc/520?img=23',
    mods: ['Energy work'], rating: '4.8', reviews: 54,
    fromPrice: 110, status: 'Waitlist', pillar: 'spirit',
  },
];

// ─── modality sub-filter (for the catalogue grid) ─── //
const FIND_MODALITIES = [
  { id: 'all',          label: 'All modalities' },
  { id: 'Breathwork',   label: 'Breathwork' },
  { id: 'Sound healing',label: 'Sound healing' },
  { id: 'Somatic',      label: 'Somatic' },
  { id: 'Meditation',   label: 'Meditation' },
  { id: 'Energy work',  label: 'Energy work' },
  { id: 'Yoga',         label: 'Yoga' },
];

Object.assign(window, {
  FIND_CATALOG, FIND_SHELVES, FIND_TYPES, FIND_PILLARS, FIND_SORTS, FIND_HERO,
  FIND_PRACTITIONERS, FIND_MODALITIES,
  FIND_byId: byId,
});
