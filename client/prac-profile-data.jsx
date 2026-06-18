/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · PROFILE / the living grid. MOCK DATA.
// Tiles: 9 types · order · aspect · ref_model · theme. Layout styles.
// Desktop = full drag+resize composer; mobile = Instagram-easy daily acts.
// ════════════════════════════════════════════════════════════
const pf_img = (id,w,h)=>`https://images.unsplash.com/photo-${id}?w=${w||600}&h=${h||600}&fit=crop`;
const PF = {
  name:'Aaron Okonkwo', pronouns:'he/him', location:'London, UK', tagline:'Somatic breathwork & nervous-system care',
  avatar:'https://i.pravatar.cc/200?img=12', modalities:['Somatic','Breathwork','Grief'],
  story:'I came to this work the long way — through my own body, and the year it stopped feeling like home. Breath brought me back. Now I sit with people in that same returning: unhurried, without fixing, trusting the body knows the way. Wherever you are, you won’t do it alone.',
};
const PF_THEMES = ['cream','mist','sage','sand','charcoal','royale'];
const PF_LAYOUTS = [
  { id:'masonry', name:'Masonry', desc:'The editorial bento' },
  { id:'featured', name:'Featured', desc:'A lead tile, then the grid' },
  { id:'carousel', name:'Carousel', desc:'A horizontal scroll' },
  { id:'featured_hero', name:'Hero', desc:'One large hero up top' },
];
// the grid — type · aspect (span) · cover/title/theme · ref
const PF_TILES = [
  { id:'t1', type:'photo', aspect:'4:5', cover:pf_img('1545389336-cf090694435e'), title:'' },
  { id:'t2', type:'quote', aspect:'1:1', theme:'sage', title:'The body keeps the score — and also keeps the way home.' },
  { id:'t3', type:'session', aspect:'4:3', cover:pf_img('1506126613408-eca07ce68773'), title:'Somatic unwinding', ref:'£85 · 60 min' },
  { id:'t4', type:'photo', aspect:'1:1', cover:pf_img('1518609878373-06d740f60d8b'), title:'' },
  { id:'t5', type:'course', aspect:'4:3', cover:pf_img('1499209974431-9dddcece7f88'), title:'Nervous-system basics', ref:'£120 · 8 lessons' },
  { id:'t6', type:'video', aspect:'16:9', cover:pf_img('1518611012118-696072aa579a',600,340), title:'Releasing the jaw' },
  { id:'t7', type:'quote', aspect:'1:1', theme:'charcoal', title:'You will never do this alone.' },
  { id:'t8', type:'workshop', aspect:'4:5', cover:pf_img('1447752875215-b2761acb3c5d'), title:'Cacao & breath evening', ref:'Sat 14 Jun' },
  { id:'t9', type:'photo', aspect:'1:1', cover:pf_img('1470770841072-f978cf4d019e'), title:'' },
];
const PF_ADD = {
  share:[ { id:'photo', label:'A photo', ic:'image' }, { id:'quote', label:'A quote', ic:'quote' }, { id:'thought', label:'A thought', ic:'pen' } ],
  feature:[ { id:'session', label:'Session', ic:'heart' }, { id:'course', label:'Course', ic:'book' }, { id:'workshop', label:'Workshop', ic:'flame' }, { id:'audio', label:'Audio', ic:'wave' }, { id:'video', label:'Video', ic:'play' }, { id:'article', label:'Article', ic:'doc' }, { id:'product', label:'From Bazaar', ic:'bag' } ],
};
const PF_TYPE_ACCENT = { session:'var(--royale-green)', course:'var(--accent-course)', workshop:'var(--accent-workshop)', audio:'var(--accent-course)', video:'var(--royale-green)', article:'var(--accent-workshop)', product:'var(--accent-circle)', photo:'var(--fg-4)', quote:'var(--royale-green)' };
// what you can FEATURE — your existing offerings, pulled to pick from (per type)
const PF_FEATURABLE = {
  session:[ { id:'s1', title:'Somatic unwinding', ref:'£85 · 60 min', cover:pf_img('1506126613408-eca07ce68773') }, { id:'s2', title:'Breath & nervous system', ref:'£70 · 45 min', cover:pf_img('1544367567-0f2fcb009e0b') } ],
  course:[ { id:'c1', title:'Nervous-system basics', ref:'£120 · 8 lessons', cover:pf_img('1499209974431-9dddcece7f88') }, { id:'c2', title:'The art of stillness', ref:'draft', cover:pf_img('1474418397713-7ede21d49118') } ],
  workshop:[ { id:'w1', title:'Cacao & breath evening', ref:'Sat 14 Jun', cover:pf_img('1447752875215-b2761acb3c5d') }, { id:'w2', title:'Singing-bowl gathering', ref:'Fri 13 Jun', cover:pf_img('1591291621164-2c6367723315') } ],
  audio:[ { id:'a1', title:'A breath for the overwhelmed', ref:'1,240 plays', cover:pf_img('1483412033650-1015ddeb83d1') }, { id:'a2', title:'Evening body scan', ref:'960 plays', cover:pf_img('1470770841072-f978cf4d019e') } ],
  video:[ { id:'v1', title:'Releasing the jaw & shoulders', ref:'3,580 views', cover:pf_img('1518611012118-696072aa579a',600,340) } ],
  article:[ { id:'ar1', title:'Why we hold grief in the body', ref:'2,110 reads', cover:pf_img('1455390582262-044cdead277a') } ],
  product:[ { id:'p1', title:'Hand-poured grounding candle', ref:'£24', cover:pf_img('1603006905003-be475563bc59') }, { id:'p2', title:'Palo santo bundle', ref:'£12', cover:pf_img('1602523961358-f9f03dd557db') } ],
};
// suggested quote starters (the heart voice) — gentle scaffolds, not required
const PF_QUOTE_SEEDS = ['You will never do this alone.', 'The body knows the way home.', 'Healing is not linear — and you are not behind.', 'Rest is also the work.'];
// ── OFFERINGS tab (public): the "start here" featured pick + the curated list ──
const PF_OFFERINGS = [
  { id:'o1', kind:'session', title:'Somatic unwinding', meta:'60 min · 1:1 · video or in person', price:'£85', cover:pf_img('1506126613408-eca07ce68773'), featured:true, shown:true },
  { id:'o2', kind:'session', title:'Morning attunement', meta:'45 min · 1:1', price:'£55', cover:pf_img('1545205597-3d9d02c29597'), shown:true },
  { id:'o3', kind:'workshop', title:'Cacao & breath evening', meta:'Sat 14 Jun', price:'£40', cover:pf_img('1447752875215-b2761acb3c5d'), shown:true },
  { id:'o4', kind:'course', title:'Nervous-system basics', meta:'8 lessons', price:'£120', cover:pf_img('1499209974431-9dddcece7f88'), shown:true },
  { id:'o5', kind:'audio', title:'Body-scan for sleep', meta:'20 min', price:'Free', cover:pf_img('1470770841072-f978cf4d019e'), shown:false },
  { id:'o6', kind:'circle', title:'The Monday grounding circle', meta:'£18/mo', price:'£18', cover:pf_img('1518609878373-06d740f60d8b'), shown:true },
];
// ── ABOUT tab (public): the Letter + Training & lineage ──
const PF_ABOUT = {
  letterEye:'A note from Aaron', letterPlace:'London · June 2026',
  salute:'If you’ve found your way here, you’re probably carrying something — even if you haven’t named it yet.',
  body:'For most people who reach out, the body has held a low hum of stress so long it stops noticing. The shoulders braced, the breath shallow. Breathwork meets the body where it actually is — not where the mind says it should be.',
  pull:'You don’t have to arrive sorted. You just have to arrive.',
  close:'You lie down, we breathe, and we let the quiet do its work. There’s nothing to perform.',
  sign:'Aaron',
  lineage:[ ['2015','Somatic breathwork training · Devon'], ['2019','Polyvagal & nervous-system regulation'], ['2021','Trauma-informed facilitation · Berlin'], ['2024','Grief tending apprenticeship'] ],
};
// ── quiet facts (editable · up to 4, shown under the letter) + reflections (read-only · reply-able) ──
const PF_FACTS = ['11 years practicing', '2,800 hours held', 'Trauma-informed', 'Works in EN · DE'];
const PF_FELT = {
  avg:'4.8', count:96,
  aspects:[['Empathy',4.9],['Knowledge',4.8],['Punctuality',4.6]],
  reviews:[
    { stars:5, who:'Sofia R.', date:'May 2026', body:'Aaron noticed what I wasn’t saying. Three sessions in, my sleep came back.', reply:'Thank you, Sofia — the sleep was always yours. We just cleared the path.' },
    { stars:5, who:'Marcus W.', date:'Apr 2026', body:'No mysticism, no pressure. Just careful, patient work that actually lands.' },
  ],
};
Object.assign(window, { PF, PF_THEMES, PF_LAYOUTS, PF_TILES, PF_ADD, PF_TYPE_ACCENT, PF_FEATURABLE, PF_QUOTE_SEEDS, PF_OFFERINGS, PF_ABOUT, PF_FACTS, PF_FELT, pf_img });
