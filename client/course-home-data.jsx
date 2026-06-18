/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Course home · data
// course → modules → lessons. 4 modules, 18 lessons. Lesson type
// (video/audio/text/practice/live), duration, free, state.
// state: done · next · ahead · live  ·  course completion → credential.
// ════════════════════════════════════════════════════════════
const CH_COURSE = {
  title: 'Breath & Body',
  tagline: 'A somatic re-acquaintance with the breath you forgot you were holding.',
  about: 'Over four modules, Marc guides you from noticing how you hold your breath to a daily practice that steadies the nervous system. Equal parts physiology and felt sense — short video teachings, audio practices, a little reading, and two live circles where the cohort breathes together. Self-paced, but built to be walked in order.',
  who: 'Marc Hoyer', whoMod: 'Breath teacher · Berlin', portrait: 'https://i.pravatar.cc/200?img=15',
  cover: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&h=700&fit=crop',
  done: 7, total: 18, pct: 38, hours: '~6 hours', level: 'All levels',
  credential: 'Foundations of Breath & Body',
};

const CH_MODULES = [
  { id:'m1', n:1, title:'Arriving in the body', state:'done', lessons:[
    { id:'1.1', title:'Why we hold the breath', type:'video', dur:'8 min', state:'done', free:true },
    { id:'1.2', title:'A first long exhale', type:'audio', dur:'10 min', state:'done', free:true },
    { id:'1.3', title:'The physiology, gently', type:'text', dur:'6 min read', state:'done' },
    { id:'1.4', title:'Noticing your baseline', type:'practice', dur:'9 min', state:'done' },
  ]},
  { id:'m2', n:2, title:'The breath body', state:'current', lessons:[
    { id:'2.1', title:'Diaphragm & ribs', type:'video', dur:'11 min', state:'done' },
    { id:'2.2', title:'Box breathing', type:'practice', dur:'10 min', state:'done' },
    { id:'2.3', title:'Reading the nervous system', type:'text', dur:'7 min read', state:'done' },
    { id:'2.35', title:'Sound for the exhale', type:'audio', dur:'9 min', state:'gone', note:'Temporarily unavailable — Eira has been asked to re-weave this piece. Your progress is safe.' },
    { id:'2.4', title:'A morning practice', type:'practice', dur:'12 min', state:'next' },
    { id:'2.5', title:'Live circle · breathing together', type:'live', dur:'Sat 31 May · 7pm', state:'live' },
  ]},
  { id:'m3', n:3, title:'Working with edges', state:'ahead', drip:'Thursday', lessons:[
    { id:'3.1', title:'When breath catches', type:'video', dur:'9 min', state:'ahead' },
    { id:'3.2', title:'Sighing as release', type:'audio', dur:'8 min', state:'ahead' },
    { id:'3.3', title:'A practice for anxious days', type:'practice', dur:'14 min', state:'ahead' },
    { id:'3.4', title:'The body keeps the count', type:'text', dur:'5 min read', state:'ahead' },
  ]},
  { id:'m4', n:4, title:'Carrying it forward', state:'ahead', lessons:[
    { id:'4.1', title:'Building a daily rhythm', type:'video', dur:'10 min', state:'ahead' },
    { id:'4.2', title:'Breath for sleep', type:'audio', dur:'18 min', state:'ahead' },
    { id:'4.3', title:'Live circle · closing the arc', type:'live', dur:'Sat 14 Jun · 7pm', state:'ahead' },
    { id:'4.4', title:'A letter to your future self', type:'practice', dur:'12 min', state:'ahead' },
    { id:'4.5', title:'Where you go from here', type:'text', dur:'4 min read', state:'ahead' },
  ]},
];

// next lesson pointer — type-aware so the hero adapts (audio/text/practice/live)
const CH_NEXT = { mod: 2, n: '2.4', title: 'A morning practice', type: 'practice', dur: '12 min' };

Object.assign(window, { CH_COURSE, CH_NEXT, CH_MODULES });
