/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner Calendar · MOCK DATA
// Shapes mirror the WIRED backend (useCreatorCalendarApi + intake/consent):
//   events: { id, kind, title, client, clientAv, startH, durH, day(0=Mon),
//             status:'confirmed'|'pending', mode:'online'|'in_person',
//             venue, price, notes, intake:'submitted'|'draft'|'none',
//             consent:'signed'|'awaiting'|'none', clientTz? (mismatch) }
//   rules: weekly availability (per weekday, slots)
//   tz: practitioner's stored zone (display + conversion source of truth)
// Kinds → per-type accent: session=royale green · course=purple ·
//   workshop=orange · circle=teal · time_off/hold=neutral sand.
// ════════════════════════════════════════════════════════════
const cav = (n) => `https://i.pravatar.cc/120?img=${n}`;

const CAL_TZ = 'Europe/London';
const CAL_DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
// "today" is pinned to Wed (index 2) for a consistent mock grid.
const CAL_TODAY = 2;
const CAL_WEEK_LABEL = '9 – 15 Jun 2026';
const CAL_DATES = [9,10,11,12,13,14,15];

const ACCENT = {
  session:'var(--royale-green)', course:'var(--accent-course)',
  workshop:'var(--accent-workshop)', circle:'var(--accent-circle)',
  block:'var(--fill-muted)',
};
const KIND_LABEL = {
  session:'Session', course:'Course', workshop:'Workshop', circle:'Circle',
  time_off:'Time off', hold:'Hold',
};

// the week's events (positioned on an 8am–8pm grid; startH decimal hour)
const CAL_EVENTS = [
  // Mon
  { id:'booking:m1', kind:'session', title:'Somatic unwinding', client:'Sasha M.', clientAv:cav(45),
    day:0, startH:9, durH:1, status:'confirmed', mode:'online', price:85, intake:'submitted', consent:'signed' },
  { id:'booking:m2', kind:'circle', title:'Morning grounding circle', client:'6 attending', clientAv:cav(32),
    day:0, startH:11.5, durH:1.5, status:'confirmed', mode:'online', price:18 },
  // Tue
  { id:'booking:t1', kind:'session', title:'Breath & nervous system', client:'Devin R.', clientAv:cav(33),
    day:1, startH:10, durH:0.75, status:'confirmed', mode:'online', price:70, intake:'draft', consent:'awaiting' },
  { id:'booking:t2', kind:'workshop', title:'Cacao & breath evening', client:'12 booked', clientAv:cav(20),
    day:1, startH:18, durH:2, status:'pending', mode:'in_person', venue:'The Skylight Room, Hackney', price:40 },
  // Wed (today)
  { id:'booking:w1', kind:'session', title:'Somatic unwinding', client:'Sasha M.', clientAv:cav(45),
    day:2, startH:14, durH:1, status:'confirmed', mode:'online', price:85, intake:'submitted', consent:'signed',
    notes:'First session — arriving with grief, prefers a slow start.' },
  { id:'booking:w2', kind:'session', title:'Grounding for grief', client:'Imani O.', clientAv:cav(49),
    day:2, startH:16.5, durH:1, status:'confirmed', mode:'in_person', venue:'Studio 2, Bethnal Green', price:90, intake:'none', consent:'none' },
  { id:'booking:w3', kind:'session', title:'Evening reset', client:'Theo L.', clientAv:cav(15),
    day:2, startH:18.5, durH:0.75, status:'pending', mode:'online', price:65, intake:'draft', consent:'awaiting' },
  // Thu
  { id:'booking:th1', kind:'course', title:'Nervous-system basics · wk 3', client:'9 enrolled', clientAv:cav(12),
    day:3, startH:12, durH:1, status:'confirmed', mode:'online', price:0 },
  { id:'booking:th2', kind:'session', title:'Reiki remembering', client:'Noor A.', clientAv:cav(20),
    day:3, startH:15, durH:1, status:'confirmed', mode:'online', price:80, intake:'submitted', consent:'awaiting',
    clientTz:'America/New_York' },
  // a protected block
  { id:'hold:1', kind:'time_off', title:'Rest', client:'', day:3, startH:9, durH:1.5, status:'confirmed', mode:'block' },
  // Fri
  { id:'booking:f1', kind:'workshop', title:'Singing-bowl gathering', client:'14 of 20', clientAv:cav(49),
    day:4, startH:19, durH:1.5, status:'confirmed', mode:'in_person', venue:'The Quiet Hall, Dalston', price:35 },
  { id:'booking:f2', kind:'session', title:'Breathwork for sleep', client:'Marcus C.', clientAv:cav(11),
    day:4, startH:10.5, durH:0.75, status:'confirmed', mode:'online', price:70, intake:'submitted', consent:'signed' },
  // ── edge-state demo events ──
  // ended earlier today (→ "ended" + add a reflection)
  { id:'booking:done', kind:'session', title:'Morning session', client:'Jo M.', clientAv:cav(8),
    day:2, startH:9, durH:1, status:'confirmed', mode:'online', price:70, intake:'submitted', consent:'signed', attended:true },
  // starts soon (→ "Join in Xm") AND overlaps booking:w1 at 14:00 (→ side-by-side lanes)
  { id:'booking:soon', kind:'session', title:'Quick grounding', client:'Ava R.', clientAv:cav(16),
    day:2, startH:14.5, durH:0.5, status:'confirmed', mode:'online', price:50, intake:'submitted', consent:'signed' },
  // cancelled by the client
  { id:'booking:canc', kind:'session', title:'Breath session', client:'Sam K.', clientAv:cav(7),
    day:1, startH:16, durH:1, status:'cancelled', mode:'online', price:70, intake:'none', consent:'none' },
  // a synced "busy elsewhere" block (external calendar)
  { id:'busy:1', kind:'external_busy', title:'Busy · Google', client:'', day:1, startH:12.5, durH:1, status:'confirmed', mode:'block', synced:true },
  // a reschedule request awaiting your yes/no
  { id:'booking:resch', kind:'session', title:'Evening unwinding', client:'Priya N.', clientAv:cav(47),
    day:3, startH:17, durH:1, status:'reschedule', mode:'online', price:80, intake:'submitted', consent:'signed', reqNew:'Fri 13 Jun · 11:00' },
  // a workshop at capacity (→ Full · waitlist)
  { id:'booking:full', kind:'workshop', title:'Sound bath', client:'20 of 20', clientAv:cav(49),
    day:4, startH:16, durH:1.5, status:'confirmed', mode:'in_person', venue:'The Quiet Hall, Dalston', price:35, full:true, waitlist:3 },
];

// a brand-new practitioner with no hours set yet (first-run availability)
const CAL_RULES_EMPTY = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>({ day:d, active:false, slots:[] }));
// demo "now" for the today grid (14:20) — drives the now-line + join windows
const CAL_NOW_H = 14 + 20/60;

// today's events (Wed) — derived for the agenda/today views
const CAL_TODAY_EVENTS = CAL_EVENTS.filter(e=>e.day===CAL_TODAY);

// agenda: upcoming, day-grouped (today → next days)
const CAL_AGENDA = [
  { day:'Today', date:'Wed 11 Jun', today:true, events:CAL_EVENTS.filter(e=>e.day===2) },
  { day:'Thursday', date:'Thu 12 Jun', events:CAL_EVENTS.filter(e=>e.day===3) },
  { day:'Friday', date:'Fri 13 Jun', events:CAL_EVENTS.filter(e=>e.day===4) },
];

// week KPIs — calm glance, counts by type (not a scoreboard)
const CAL_KPIS = (()=>{ const b={total:0,session:0,workshop:0,course:0,circle:0};
  CAL_EVENTS.forEach(e=>{ if(e.kind==='time_off'||e.kind==='hold')return; b.total++; if(b[e.kind]!=null)b[e.kind]++; });
  return b; })();

// availability rules — weekly hours (per day, slots as "h:mm–h:mm")
const CAL_RULES = [
  { day:'Mon', active:true, slots:['9:00 – 13:00','14:00 – 18:00'] },
  { day:'Tue', active:true, slots:['9:00 – 13:00','14:00 – 18:00'] },
  { day:'Wed', active:true, slots:['9:00 – 19:00'] },
  { day:'Thu', active:true, slots:['12:00 – 18:00'] },
  { day:'Fri', active:true, slots:['9:00 – 13:00'] },
  { day:'Sat', active:false, slots:[] },
  { day:'Sun', active:false, slots:[] },
];

// timezone preview — practitioner's 2pm seen by clients elsewhere
const CAL_TZ_PREVIEW = [
  { label:'London (you)', time:'14:00', you:true },
  { label:'New York', time:'09:00' },
  { label:'Sydney', time:'23:00' },
  { label:'Dubai', time:'17:00' },
];

// hours rail for the grid
const CAL_HOURS = ['8 AM','9 AM','10 AM','11 AM','12 PM','1 PM','2 PM','3 PM','4 PM','5 PM','6 PM','7 PM','8 PM'];
const CAL_GRID_START = 8;   // 8am
const CAL_HOUR_PX = 56;

// month dots (June) — day → array of accent colors (max 3)
const CAL_MONTH_DOTS = {
  2:['session'], 3:['session','workshop'], 4:['session'], 5:['circle'],
  9:['session','circle'], 10:['session','workshop'], 11:['session','session','circle'],
  12:['course','session','time_off'], 13:['workshop','session'], 16:['session'],
  18:['course'], 19:['workshop'], 20:['session','session'], 24:['session'], 26:['circle'],
};

Object.assign(window, {
  cav, CAL_TZ, CAL_DAYS, CAL_TODAY, CAL_WEEK_LABEL, CAL_DATES, ACCENT, KIND_LABEL,
  CAL_EVENTS, CAL_TODAY_EVENTS, CAL_AGENDA, CAL_KPIS, CAL_RULES, CAL_TZ_PREVIEW,
  CAL_HOURS, CAL_GRID_START, CAL_HOUR_PX, CAL_MONTH_DOTS, CAL_RULES_EMPTY, CAL_NOW_H,
});
