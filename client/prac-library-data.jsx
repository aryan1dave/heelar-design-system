/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner libraries (Offerings + Content) · MOCK DATA.
// Mirrors Services/Content backend: { type, status, by_type counts,
// view_count }. Two homes split by revenue model. Circle in OFFERINGS only.
//   status: 'live' | 'draft' | 'scheduled' | 'paused' | 'archived'
//   metric: the one calm at-a-glance line per type.
// ════════════════════════════════════════════════════════════
const ub = (id,w,h)=>`https://images.unsplash.com/photo-${id}?w=${w||600}&h=${h||400}&fit=crop`;

const LIB_ACCENT = {
  session:'var(--royale-green)', course:'var(--accent-course)', workshop:'var(--accent-workshop)',
  circle:'var(--accent-circle)', journey:'#A8553F',
  audio:'var(--accent-course)', video:'var(--royale-green)', blog:'var(--accent-workshop)',
};
const LIB_ACCENT_SOFT = {
  session:'var(--accent-session-soft)', course:'var(--accent-course-soft)', workshop:'var(--accent-workshop-soft)',
  circle:'var(--accent-circle-soft)', journey:'color-mix(in srgb, #A8553F 12%, transparent)',
  audio:'var(--accent-course-soft)', video:'var(--accent-session-soft)', blog:'var(--accent-workshop-soft)',
};
const LIB_TYPE_LABEL = { session:'Session', course:'Course', workshop:'Workshop', circle:'Circle', journey:'Journey', audio:'Audio', video:'Video', blog:'Blog' };

const FACES = [11,12,13,15,16,20,31,32,33,45,47,49].map(n=>`https://i.pravatar.cc/64?img=${n}`);
// ── OFFERINGS (book / enroll / subscribe) ──
const LIB_OFFERINGS = [
  { id:'o1', type:'session', title:'Somatic unwinding', status:'live', metric:'3 upcoming · 12 held', updated:'Updated 2 days ago', cover:ub('1545389336-cf090694435e',600,400), viz:{kind:'session', upcoming:3, held:12} },
  { id:'o2', type:'session', title:'Breath & the nervous system', status:'live', metric:'2 upcoming · 38 held', updated:'Updated 5 days ago', cover:ub('1506126613408-eca07ce68773',600,400), viz:{kind:'session', upcoming:2, held:38} },
  { id:'o3', type:'course', title:'Nervous-system basics', status:'live', metric:'28 enrolled · 64% completing', updated:'Updated 1 week ago', cover:ub('1499209974431-9dddcece7f88',600,400), viz:{kind:'course', enrolled:28, pct:64} },
  { id:'o4', type:'course', title:'The art of stillness', status:'draft', metric:'Not published yet', updated:'Edited yesterday', cover:null, viz:{kind:'draft'} },
  { id:'o5', type:'workshop', title:'Cacao & breath evening', status:'scheduled', metric:'Sat 14 Jun · 18/25 booked', updated:'Opens in 6 days', cover:ub('1447752875215-b2761acb3c5d',600,400), viz:{kind:'workshop', when:'Sat 14 Jun', booked:18, cap:25} },
  { id:'o6', type:'workshop', title:'Singing-bowl gathering', status:'live', metric:'Fri 13 Jun · 14/20 booked', updated:'Updated 3 days ago', cover:ub('1591291621164-2c6367723315',600,400), viz:{kind:'workshop', when:'Fri 13 Jun', booked:14, cap:20} },
  { id:'o7', type:'circle', title:'The Monday grounding circle', status:'live', metric:'42 members', updated:'Updated today', cover:ub('1518609878373-06d740f60d8b',600,400), viz:{kind:'circle', members:42} },
  { id:'o8', type:'circle', title:'New moon women’s circle', status:'paused', metric:'29 members · paused', updated:'Paused 2 weeks ago', cover:ub('1532635241-17e820acc59f',600,400), viz:{kind:'circle', members:29} },
  { id:'o9', type:'journey', title:'Coming home to the body', status:'live', metric:'15 on the journey', updated:'Updated 4 days ago', cover:ub('1476611338391-6f395a0ebc7b',600,400), viz:{kind:'journey', on:15, stage:3, stages:6} },
  { id:'o11', type:'workshop', title:'Late-night sound bath', status:'restricted', metric:'Temporarily restricted', updated:'Restricted 2 days ago', cover:ub('1519681393784-d120267933ba',600,400), viz:{kind:'restricted'} },
  { id:'o10', type:'session', title:'Grief tending', status:'archived', metric:'24 held', updated:'Archived 1 month ago', cover:ub('1499209974431-9dddcece7f88',600,400), viz:{kind:'session', upcoming:0, held:24} },
];

// ── CONTENT (consumed on demand) ──
const LIB_CONTENT = [
  { id:'c1', type:'audio', title:'A breath for the overwhelmed', status:'live', metric:'1,240 plays', updated:'Updated 3 days ago', cover:ub('1483412033650-1015ddeb83d1',600,400), viz:{kind:'count', n:'1,240', unit:'plays', icon:'play'} },
  { id:'c2', type:'audio', title:'Evening body scan', status:'live', metric:'960 plays · 210 saves', updated:'Updated 1 week ago', cover:ub('1470770841072-f978cf4d019e',600,400), viz:{kind:'count', n:'960', unit:'plays', icon:'play', saves:210} },
  { id:'c3', type:'video', title:'Releasing the jaw & shoulders', status:'live', metric:'3,580 views', updated:'Updated 5 days ago', cover:ub('1518611012118-696072aa579a',600,400), viz:{kind:'count', n:'3,580', unit:'views', icon:'eye'} },
  { id:'c4', type:'video', title:'A gentle morning flow', status:'scheduled', metric:'Goes live Mon 16 Jun', updated:'Scheduled', cover:ub('1599901860904-17e6ed7083a0',600,400), viz:{kind:'sched', when:'Mon 16 Jun'} },
  { id:'c5', type:'blog', title:'Why we hold grief in the body', status:'live', metric:'2,110 reads', updated:'Updated 2 weeks ago', cover:ub('1455390582262-044cdead277a',600,400), viz:{kind:'count', n:'2,110', unit:'reads', icon:'book'} },
  { id:'c6', type:'blog', title:'On beginning again', status:'draft', metric:'Not published yet', updated:'Edited 3 days ago', cover:null, viz:{kind:'draft'} },
  { id:'c7', type:'audio', title:'Soundscape for deep rest', status:'live', metric:'4,820 plays', updated:'Updated 1 month ago', cover:ub('1448375240586-882707db888b',600,400), viz:{kind:'count', n:'4,820', unit:'plays', icon:'play'} },
  { id:'c8', type:'video', title:'Understanding the vagus nerve', status:'paused', metric:'1,140 views · paused', updated:'Paused 1 week ago', cover:null, viz:{kind:'count', n:'1,140', unit:'views', icon:'eye'} },
];

const countBy = (items)=>{ const c={all:items.length}; items.forEach(i=>{c[i.type]=(c[i.type]||0)+1;}); return c; };
const LIB_OFFER_COUNTS = countBy(LIB_OFFERINGS);
const LIB_CONTENT_COUNTS = countBy(LIB_CONTENT);

const LIB_OFFER_TABS = [['all','All'],['session','Sessions'],['course','Courses'],['workshop','Workshops'],['circle','Circles'],['journey','Journeys']];
const LIB_CONTENT_TABS = [['all','All'],['audio','Audio'],['video','Video'],['blog','Blog']];
const LIB_STATUSES = ['All','Live','Draft','Scheduled','Paused','Archived'];
const LIB_SORTS = ['Recent','Most active','A–Z'];

Object.assign(window, {
  LIB_ACCENT, LIB_ACCENT_SOFT, LIB_TYPE_LABEL, LIB_OFFERINGS, LIB_CONTENT, FACES,
  LIB_OFFER_COUNTS, LIB_CONTENT_COUNTS, LIB_OFFER_TABS, LIB_CONTENT_TABS, LIB_STATUSES, LIB_SORTS,
});
