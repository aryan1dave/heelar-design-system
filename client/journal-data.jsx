/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Journal · data
// Three levels: a bookshelf of journals, a reader of entries,
// the editor. Plus the Release ritual — write to let go, then
// burn. Some journals are auto-kept (Session Notes) or written
// TO you (From My Practitioners).
// ════════════════════════════════════════════════════════════

const JCOV = {
  forest: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=420&fit=crop',
  ocean:  'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=600&h=420&fit=crop',
  lav:    'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=420&fit=crop',
  gold:   'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600&h=420&fit=crop',
  canopy: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&h=420&fit=crop',
  night:  'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=600&h=420&fit=crop',
};
const jav = (n) => `https://i.pravatar.cc/120?img=${n}`;

// moods — circular faces, content-type-adjacent colors (no red)
const J_MOODS = [
  { id: 'heavy',   label: 'Heavy',   color: '#a96127' },
  { id: 'tender',  label: 'Tender',  color: '#462E8A' },
  { id: 'steady',  label: 'Steady',  color: '#0f4e29' },
  { id: 'open',    label: 'Open',    color: '#0e7490' },
  { id: 'bright',  label: 'Bright',  color: '#12B76A' },
];

// the bookshelf
const J_JOURNALS = [
  {
    id: 'reflections', title: 'My Reflections', cover: JCOV.forest, tint: 'rgba(15,78,41,0.82)',
    count: 22, meta: 'Last written today', private: true,
    preview: 'I\u2019ve been thinking about what Aria said \u2014 that the tightness in my chest isn\u2019t anxiety, it\u2019s grief\u2026',
    dots: ['#a96127', '#12B76A', '#0f4e29', '#12B76A', '#a96127'], icon: 'pen',
  },
  {
    id: 'sessions', title: 'Session Notes', cover: JCOV.ocean, tint: 'rgba(14,116,144,0.80)',
    count: 12, meta: 'Auto-kept after each session', private: true, auto: true,
    preview: 'Crystal Bowl Sound Bath with Luna. The bowls hit something deep in my chest\u2026',
    dots: ['#0f4e29', '#12B76A', '#0f4e29'], icon: 'clock',
  },
  {
    id: 'practitioners', title: 'From My Practitioners', cover: JCOV.lav, tint: 'rgba(70,46,138,0.82)',
    count: 8, meta: '3 practitioners · written to you', shared: true,
    preview: 'Luna: \u201cNotice where you hold tension this week.\u201d',
    dots: [], icon: 'message',
  },
  {
    id: 'gratitude', title: 'Gratitude', cover: JCOV.gold, tint: 'rgba(169,97,39,0.80)',
    count: 5, meta: 'A short daily practice', private: true,
    preview: 'The walk after work. The air on my face. Not checking my phone once.',
    dots: ['#12B76A', '#a96127'], icon: 'heart',
  },
  {
    id: 'body', title: 'Body & Nervous System', cover: JCOV.canopy, tint: 'rgba(15,78,41,0.82)',
    count: 3, meta: 'Somatic noticing', private: true,
    preview: 'The tingling in my hands during breathwork. Marcus said that\u2019s normal\u2026',
    dots: ['#0e7490', '#0f4e29'], icon: 'pulse',
  },
];

// entries inside "My Reflections"
const J_ENTRIES = [
  { id: 'e1', group: 'Today', mood: 'heavy', time: '8:42 AM',
    text: 'Woke up with a tight chest. Deadline pressure carrying over from work.',
    body: 'Woke up with a tight chest again. The same deadline pressure from work, carried straight into sleep and waiting for me when I opened my eyes.\n\nAria asked me last week where I feel it — and it\u2019s always here, just below the collarbone. Like something bracing.\n\nI tried the long exhale before getting up. It helped a little. Enough to write this.' },
  { id: 'e2', group: 'Yesterday', mood: 'bright', time: '4:00 PM', linked: 'Session with Luna',
    text: 'I didn\u2019t expect to cry during the session. The bowls hit something deep\u2026',
    body: 'I didn\u2019t expect to cry during the session. The bowls hit something deep \u2014 somewhere under the words.\n\nLuna didn\u2019t make it a thing. She just let it happen and kept the sound going. I felt held without being watched.' },
  { id: 'e3', group: 'Thursday 3 April', mood: 'steady', time: '7:15 PM',
    text: 'Went for a walk after work. The air felt good.',
    body: 'Went for a walk after work instead of going straight home. The air felt good \u2014 cold enough to notice my breath.' },
  { id: 'e4', group: 'Monday 31 March', mood: 'open', time: '2:00 PM', linked: 'Session with Marcus',
    text: 'Marcus guided me through connected breathing\u2026',
    body: 'Marcus guided me through connected breathing. The tingling in my hands surprised me but he said it\u2019s the body discharging, not something wrong.' },
];

// writing prompts (the nudge when stuck)
const J_PROMPTS = [
  'Where in your body do you feel most at ease right now?',
  'What did you make room for today?',
  'If the feeling could speak, what would it ask for?',
  'What are you ready to put down?',
];

// release-mode prompts (for letting go)
const J_RELEASE_PROMPTS = [
  'Write what you need to put down.',
  'Say the thing you haven\u2019t said.',
  'What are you carrying that isn\u2019t yours?',
];

// a sample release draft (for the burn demo)
const J_RELEASE_SAMPLE = 'I\u2019m so angry at how that meeting went and I haven\u2019t been able to say it to anyone. I keep replaying it. I don\u2019t want to carry this into the weekend. I\u2019m putting it here so I can leave it here.';

// the "+" block menu
const J_BLOCKS = [
  { id: 'mood',    label: 'How I feel',     icon: 'face',  hint: 'Mark a mood' },
  { id: 'body',    label: 'Body scan',      icon: 'pulse', hint: 'Where it lives' },
  { id: 'session', label: 'Link a session', icon: 'clock', hint: 'Tie to a session' },
  { id: 'quote',   label: 'A quote',        icon: 'quote', hint: 'Something said' },
  { id: 'prompt',  label: 'A prompt',       icon: 'spark', hint: 'Answer a question' },
  { id: 'breathe', label: 'A breath',       icon: 'breath',hint: 'A pause, marked' },
  { id: 'photo',   label: 'Photo',          icon: 'image', hint: 'Add an image' },
];

// concrete sample content for each block (used in the editor + "blocks in use")
const J_BLOCK_DATA = {
  mood:    { mood: 'tender' },
  body:    { spots: [
    { label: 'Chest — bracing', area: 'chest', color: '#a96127' },
    { label: 'Shoulders — held high', area: 'shoulders', color: '#462E8A' },
    { label: 'Belly — settled', area: 'belly', color: '#0f4e29' },
  ] },
  session: { kicker: 'Linked session', title: 'Sound bath with Luna', meta: 'Yesterday · 4:00 PM', av: 25 },
  quote:   { text: 'The tightness isn\u2019t anxiety. It\u2019s grief that hasn\u2019t had anywhere to go.', by: '— Aria, in our session' },
  prompt:  { q: 'If the feeling could speak, what would it ask for?' },
  breathe: { title: 'I paused here.', sub: 'Three long exhales before writing on.' },
  photo:   { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=380&fit=crop', cap: 'The walk I almost skipped.' },
};

// a fresh-entry editor draft (starts mostly empty)
const J_NEW_DRAFT = {
  title: '',
  text: '',
  mood: null,
  blocks: [],
  placeholder: 'Start with whatever\u2019s here. One line is enough.',
};

// a mid-compose draft (for the "blocks in use" demo)
const J_COMPOSE_DRAFT = {
  title: 'A heavy morning',
  mood: 'tender',
  text: 'Woke up with the same tightness. I tried to name it this time instead of pushing through.',
  blocks: ['mood', 'body', 'prompt', 'session'],
};

Object.assign(window, {
  JCOV, jav, J_MOODS, J_JOURNALS, J_ENTRIES, J_PROMPTS,
  J_RELEASE_PROMPTS, J_RELEASE_SAMPLE, J_BLOCKS,
  J_BLOCK_DATA, J_NEW_DRAFT, J_COMPOSE_DRAFT,
});
