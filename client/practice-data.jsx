/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practice · data
// The free (+ Heelar+) media library. Things you CONSUME:
// guided practices, audio, video, course lessons.
//
// The signature idea: you don't enter by genre, you enter by
// FELT STATE ("what do you need right now?") and by TIME you
// have. Content re-weights to the state + minutes you pick.
// ════════════════════════════════════════════════════════════

const PCOV = {
  forest:  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=640&h=640&fit=crop',
  bowls:   'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=640&h=640&fit=crop',
  circle:  'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=640&h=640&fit=crop',
  nature:  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=640&h=640&fit=crop',
  breath:  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=640&h=640&fit=crop',
  yoga:    'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=640&h=640&fit=crop',
  night:   'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=640&h=640&fit=crop',
  breath2: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=640&h=640&fit=crop',
  candle:  'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=640&h=640&fit=crop',
  reading: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=640&h=640&fit=crop',
  sunset:  'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=640&h=640&fit=crop',
  lav:     'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=640&h=640&fit=crop',
  gold:    'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=640&h=640&fit=crop',
  canopy:  'https://images.unsplash.com/photo-1448375240586-882707db888b?w=640&h=640&fit=crop',
  ocean:   'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=640&h=640&fit=crop',
  sky:     'https://images.unsplash.com/photo-1547104442-aab4f2e09f1a?w=640&h=640&fit=crop',
  innerchild:'https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=640&h=640&fit=crop',
};
const pav = (n) => `https://i.pravatar.cc/120?img=${n}`;

// people (creators)
const PR_PEOPLE = {
  luna:   { name: 'Luna Morales',     mod: 'Sound healing',  av: pav(25) },
  marcus: { name: 'Marcus Chen',      mod: 'Breathwork',     av: pav(32) },
  aria:   { name: 'Aria Thompson',    mod: 'Embodiment',     av: pav(38) },
  james:  { name: 'Dr. James Okafor', mod: 'Nervous system', av: pav(44) },
  priya:  { name: 'Priya Sharma',     mod: 'Grief & ritual', av: pav(47) },
  naoko:  { name: 'Naoko Yamada',     mod: 'Yoga nidra',     av: pav(35) },
};

// ─── felt states — the entry point ─── //
// you choose how you want to feel; the library re-weights.
const PR_STATES = [
  { id: 'wind',   label: 'Wind down',     sub: 'soften the day',        color: '#462E8A', glyph: 'moon' },
  { id: 'ground', label: 'Ground',        sub: 'come back to here',     color: '#0f4e29', glyph: 'mountain' },
  { id: 'move',   label: 'Move energy',   sub: 'shift what\u2019s stuck', color: '#a96127', glyph: 'wind' },
  { id: 'focus',  label: 'Find focus',    sub: 'clear the noise',       color: '#0e7490', glyph: 'target' },
  { id: 'sit',    label: 'Sit with it',   sub: 'meet a hard feeling',   color: '#A8553F', glyph: 'heart' },
  { id: 'sleep',  label: 'Sleep',         sub: 'drift off',             color: '#1e3a5f', glyph: 'star' },
];

// ─── the media catalogue ─── //
// kind: practice | audio | video | course
// tier: free | plus   ·   progress: 0..100 (in-progress)   ·   mins: number
const PR_MEDIA = [
  { id: 'm1',  kind: 'audio',    title: 'Morning grounding with crystal bowls', by: 'luna',  cover: PCOV.bowls,  mins: 12, tier: 'free', pillar: 'spirit', states: ['ground','wind'], plays: '8.2k', progress: 64 },
  { id: 'm2',  kind: 'video',    title: 'Holotropic breathwork journey',         by: 'james', cover: PCOV.breath, mins: 20, tier: 'plus', pillar: 'body',   states: ['move','focus'], plays: '18.2k' },
  { id: 'm3',  kind: 'audio',    title: 'Yoga nidra for deep rest',              by: 'naoko', cover: PCOV.night,  mins: 28, tier: 'free', pillar: 'body',   states: ['sleep','wind'], plays: '12.4k', progress: 30 },
  { id: 'm4',  kind: 'practice', title: 'The long exhale — a 4-7-8 breath',      by: 'marcus',cover: PCOV.breath2,mins: 6,  tier: 'free', pillar: 'mind',   states: ['focus','ground'], plays: '24.1k' },
  { id: 'm5',  kind: 'audio',    title: 'Sleep sound bath',                      by: 'luna',  cover: PCOV.lav,    mins: 45, tier: 'plus', pillar: 'spirit', states: ['sleep'], plays: '9.1k' },
  { id: 'm6',  kind: 'practice', title: 'Five minutes to come back to your body',by: 'aria',  cover: PCOV.yoga,   mins: 5,  tier: 'free', pillar: 'body',   states: ['ground','move'], plays: '31.0k' },
  { id: 'm7',  kind: 'video',    title: 'What is sound healing?',                by: 'luna',  cover: PCOV.bowls,  mins: 9,  tier: 'free', pillar: 'spirit', states: ['focus'], plays: '6.4k' },
  { id: 'm8',  kind: 'audio',    title: 'Vagus nerve reset',                     by: 'james', cover: PCOV.forest, mins: 11, tier: 'free', pillar: 'body',   states: ['ground','wind'], plays: '14.8k', progress: 88 },
  { id: 'm9',  kind: 'practice', title: 'Sitting with grief — a guided hour',    by: 'priya', cover: PCOV.candle, mins: 32, tier: 'plus', pillar: 'heart',  states: ['sit','wind'], plays: '3.2k' },
  { id: 'm10', kind: 'audio',    title: 'Trataka — candle gazing',               by: 'naoko', cover: PCOV.candle, mins: 15, tier: 'free', pillar: 'mind',   states: ['focus','ground'], plays: '5.1k' },
  { id: 'm11', kind: 'course',   title: 'Introduction to sound healing',         by: 'luna',  cover: PCOV.sunset, mins: 360,tier: 'plus', pillar: 'spirit', states: ['focus'], lessons: 8, plays: '142 enrolled' },
  { id: 'm12', kind: 'audio',    title: 'A soft landing for the night',          by: 'priya', cover: PCOV.night,  mins: 4,  tier: 'free', pillar: 'heart',  states: ['sleep','wind'], plays: '7.7k' },
  { id: 'm13', kind: 'video',    title: 'Somatic shaking to release tension',    by: 'aria',  cover: PCOV.nature, mins: 8,  tier: 'free', pillar: 'body',   states: ['move'], plays: '10.2k' },
  { id: 'm14', kind: 'practice', title: 'Box breathing · 10 minutes',           by: 'marcus',cover: PCOV.breath, mins: 10, tier: 'free', pillar: 'mind',   states: ['focus','ground'], plays: '19.5k' },
  { id: 'm15', kind: 'audio',    title: 'Ocean breath for anxiety',              by: 'marcus',cover: PCOV.ocean,  mins: 14, tier: 'free', pillar: 'mind',   states: ['wind','sit'], plays: '8.9k' },
  { id: 'm16', kind: 'audio',    title: 'Forest immersion soundscape',           by: 'luna',  cover: PCOV.canopy, mins: 60, tier: 'plus', pillar: 'spirit', states: ['sleep','focus'], plays: '4.4k' },
  { id: 'm17', kind: 'practice', title: 'Morning light — a standing practice',   by: 'naoko', cover: PCOV.gold,   mins: 7,  tier: 'free', pillar: 'body',   states: ['ground','move'], plays: '11.1k' },
  { id: 'm18', kind: 'video',    title: 'The science of breathwork',             by: 'james', cover: PCOV.reading,mins: 16, tier: 'plus', pillar: 'mind',   states: ['focus'], plays: '6.0k' },
];

const PR_byId = (id) => PR_MEDIA.find(m => m.id === id);

// ─── continue (in-progress) ─── //
const PR_CONTINUE = ['m1', 'm8', 'm3'];

// ─── time budgets ─── //
const PR_DURATIONS = [
  { id: 'any', label: 'Any length', max: 9999 },
  { id: '5',   label: '5 min',  max: 6 },
  { id: '15',  label: '15 min', max: 16 },
  { id: '30',  label: '30 min', max: 31 },
  { id: '45',  label: '45+ min', max: 9999, min: 32 },
];

// ─── editorial shelves (browse) ─── //
const PR_SHELVES = [
  { id: 'short',  eyebrow: 'When you only have a moment', title: <>Five minutes is <em>enough</em></>, ids: ['m6','m4','m12','m17','m14'] },
  { id: 'sound',  eyebrow: 'Sound & vibration',           title: <>Worked through the <em>body's ear</em></>, ids: ['m1','m7','m5','m16'] },
  { id: 'sleep',  eyebrow: 'For the end of the day',       title: <>Sleep & <em>deep rest</em></>, ids: ['m3','m12','m5','m16'] },
  { id: 'follow', eyebrow: 'From practitioners you follow', title: <>New from <em>your people</em></>, ids: ['m9','m13','m2','m10'] },
];

// ─── library ─── //
const PR_PLAYLISTS = [
  { id: 'pl1', title: 'My morning routine', meta: 'Playlist · 5 practices', cover: PCOV.gold,  kind: 'playlist' },
  { id: 'pl2', title: 'Sleep', meta: 'Playlist · 8 sounds', cover: PCOV.night, kind: 'playlist' },
  { id: 'pl3', title: 'Liked', meta: 'Auto · 24 items', cover: PCOV.bowls, kind: 'liked' },
  { id: 'pl4', title: 'Downloaded', meta: 'Offline · 6 items', cover: PCOV.forest, kind: 'offline' },
];
const PR_LIBRARY_ITEMS = ['m1','m8','m3','m2','m6','m14','m10','m13','m5','m9'];
const PR_DOWNLOADED = ['m6','m14','m5'];

// ─── now playing (for the player) ─── //
const PR_NOW = { id: 'm1', elapsed: '7:41', total: '12:00', progress: 64 };

Object.assign(window, {
  PCOV, pav, PR_PEOPLE, PR_STATES, PR_MEDIA, PR_byId, PR_CONTINUE,
  PR_DURATIONS, PR_SHELVES, PR_PLAYLISTS, PR_LIBRARY_ITEMS, PR_DOWNLOADED, PR_NOW,
});
