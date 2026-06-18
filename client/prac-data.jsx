/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner mode · MOCK DATA
// Shapes mirror the WIRED backend (do not invent metrics):
//   useCreatorDashboardApi → { kpis, todaySchedule, alerts, recentActivity }
//   kpis: earnings_mtd · earnings_today · next_payout · sessions_completed_mtd
//         · review_count · avg_rating   (money-clarity + gentle resonance only)
//   todaySchedule: calendar events (kind:'session') → now/next/later
//   GET_CREATOR_CALENDAR_EVENTS → week buckets (per-day session counts)
//   alerts: pending requests · unread messages · intake to review
//   recentActivity: a new review · a new client booking
// NO reach / views / engagement / followers anywhere — by design.
// ════════════════════════════════════════════════════════════
const pav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const ucov = (id) => `https://images.unsplash.com/photo-${id}?w=240&h=240&fit=crop`;

const PRAC = {
  name: 'Aaron Okonkwo', first: 'Aaron',
  avatar: pav(12),
  modality: 'Somatic breathwork',
  handle: 'aaron-okonkwo',
};

// today's schedule — the leading-first spine
const TODAY = [
  { id:'t1', kind:'session', name:'Somatic unwinding', client:'Sasha M.', clientAv:pav(45),
    time:'14:00', ends:'15:00', dur:60, mode:'video', rel:'next', countdown:'in 40m',
    intake:true, type:'1:1 session' },
  { id:'t2', kind:'session', name:'Breath & nervous system', client:'Devin R.', clientAv:pav(33),
    time:'16:30', ends:'17:15', dur:45, mode:'video', rel:'later', type:'1:1 session' },
  { id:'t3', kind:'session', name:'Grounding for grief', client:'Imani O.', clientAv:pav(49),
    time:'18:00', ends:'19:00', dur:60, mode:'in_person', rel:'later', type:'1:1 session' },
];
const TODAY_NEXT = TODAY.find(s=>s.rel==='next');
const TODAY_LATER = TODAY.filter(s=>s.rel==='later');

// money + completed — money-clarity, context not vanity
const KPIS = {
  earnings_today: 170,
  earnings_mtd: 3240,
  next_payout: 920,
  next_payout_date: 'Mon 9 Jun',
  sessions_completed_mtd: 38,
  review_count: 4,            // new reviews this period (needs reply)
  avg_rating: 4.9,
  currency: '£',
  // a gentle lifetime affirmation — NOT a scoreboard
  lifetime_people: 412,
};

// the action queue — only what truly needs action
const ALERTS = {
  pendingRequests: [
    { id:'r1', client:'Noor A.', clientAv:pav(20), offering:'Cacao & breath evening', kind:'workshop', when:'Sun 12 Jul · 19:00', ago:'2h ago' },
    { id:'r2', client:'Theo L.', clientAv:pav(15), offering:'Somatic unwinding', kind:'session', when:'Thu 19 Jun · 11:00', ago:'5h ago' },
  ],
  unreadMessages: [
    { id:'m1', client:'Sasha M.', clientAv:pav(45), preview:'Thank you for today — one question before…', ago:'18m ago', unread:2 },
    { id:'m2', client:'Devin R.', clientAv:pav(33), preview:'Could we move to the later slot if…', ago:'1h ago', unread:1 },
  ],
  intakeToReview: [
    { id:'i1', client:'Sasha M.', clientAv:pav(45), session:'Somatic unwinding', when:'today · 14:00', note:'First session · carrying grief' },
  ],
};

// relational pulse — who's connecting with you
const ACTIVITY = [
  { id:'a1', type:'review', client:'Maya T.', clientAv:pav(31), rating:5,
    quote:'I arrived wound tight and left able to breathe all the way down. Aaron never rushed.', ago:'yesterday' },
  { id:'a2', type:'new-client', client:'Theo L.', clientAv:pav(15), offering:'Somatic unwinding', ago:'2 days ago' },
];

// week-ahead glance (per-day session counts, from the calendar resolver)
const WEEK = [
  { label:'Sat', dayNum:7, count:3, isToday:true },
  { label:'Sun', dayNum:8, count:1 },
  { label:'Mon', dayNum:9, count:4 },
  { label:'Tue', dayNum:10, count:2 },
  { label:'Wed', dayNum:11, count:3 },
  { label:'Thu', dayNum:12, count:5 },
  { label:'Fri', dayNum:13, count:2 },
];
const WEEK_MAX = Math.max(1, ...WEEK.map(w=>w.count));
const WEEK_TOTAL = WEEK.reduce((a,w)=>a+w.count,0);

// §7 share — the four kinds of "what's alive for you today"
const SHARE_KINDS = [
  { id:'thought', label:'A thought', ico:'pen' },
  { id:'quote',   label:'A quote',   ico:'quote' },
  { id:'photo',   label:'A photo',   ico:'image' },
  { id:'moment',  label:'A moment',  ico:'spark' },
];

Object.assign(window, { PRAC, TODAY, TODAY_NEXT, TODAY_LATER, KPIS, ALERTS, ACTIVITY, WEEK, WEEK_MAX, WEEK_TOTAL, SHARE_KINDS, pav, ucov });

// ── The real Heelar North Star (from the design system: assets/heelar-star.svg) ──
// Four-pointed star with the signature white inner cutout. Two paths: outer +
// inner (the cutout). On a coloured disc pass cut=<that colour> so the cutout
// reads; on light surfaces the canonical mark is green outer + surface cutout.
const NS_OUTER = "M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z";
const NS_INNER = "M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z";
function NorthStar({ outer='currentColor', cut=null, ...p }){
  return (
    <svg viewBox="0 0 1024 1024" fill="none" {...p}>
      <path d={NS_OUTER} fill={outer} />
      {cut!==null && <path d={NS_INNER} fill={cut} />}
    </svg>
  );
}
window.NorthStar = NorthStar;
