/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE session (1:1). MOCK DATA.
// Booking lifecycle (real backend): pending → confirmed → completed /
// cancelled / no_show / refunded. Cancellation/refund policy is GLOBAL.
// ════════════════════════════════════════════════════════════
const pcav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const SESS = {
  title:'Somatic unwinding', type:'session', duration:'60 min', price:'£85', mode:'online',
  cover:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=600&fit=crop',
  published:'2 Apr 2026', edited:'2 days ago', rating:'4.9', reviews:128,
  tags:['Somatic','Nervous system','1:1','60 min'],
};
const SESS_BOOKINGS = {
  upcoming:[
    { id:'b1', client:'Maya Levin', av:pcav(45), date:'Today', time:'2:00 pm', dur:'60 min', status:'confirmed', mode:'online', paid:'£85', intake:'submitted', live:true },
    { id:'b2', client:'Daniel Okafor', av:pcav(33), date:'Today', time:'4:30 pm', dur:'45 min', status:'confirmed', mode:'online', paid:'£70', intake:'draft' },
    { id:'b3', client:'Sofia Marenco', av:pcav(20), date:'Thu 12 Jun', time:'6:30 pm', dur:'60 min', status:'confirmed', mode:'in_person', venue:'Studio 2, Bethnal Green', paid:'£90', intake:'none', tz:'America/New_York' },
    { id:'b4', client:'Priya Anand', av:pcav(47), date:'Fri 13 Jun', time:'11:00 am', dur:'60 min', status:'reschedule', mode:'online', paid:'£85', intake:'submitted', reqNew:'Mon 16 Jun · 11:00 am' },
  ],
  pending:[
    { id:'p1', client:'Imani Cole', av:pcav(31), date:'Sat 28 Jun', time:'7:00 pm', dur:'60 min', status:'pending', mode:'online', paid:'£85', intake:'none', rel:'2h ago' },
    { id:'p2', client:'Theo Lindqvist', av:pcav(13), date:'Thu 19 Jun', time:'10:00 am', dur:'60 min', status:'pending', mode:'online', paid:'£85', intake:'draft', rel:'5h ago' },
  ],
  past:[
    { id:'x1', client:'Noor Ahmadi', av:pcav(49), date:'5 Jun', time:'3:00 pm', status:'completed', mode:'online', paid:'£85', intake:'submitted' },
    { id:'x2', client:'Marcus Chen', av:pcav(11), date:'3 Jun', time:'10:30 am', status:'completed', mode:'online', paid:'£85', intake:'submitted' },
    { id:'x3', client:'Sam Keller', av:pcav(7), date:'1 Jun', time:'4:00 pm', status:'cancelled', mode:'online', paid:'£85', refund:'£85', intake:'none' },
    { id:'x4', client:'Ava Rossi', av:pcav(16), date:'29 May', time:'9:00 am', status:'no_show', mode:'online', paid:'£85', intake:'submitted' },
  ],
};
const SESS_SERIES = [3,5,4,6,5,8,6,9];
const SESS_REVIEWS = [
  { who:'Noor A.', av:pcav(49), rating:5, t:'Aaron held the quiet so gently. I left able to breathe all the way down.', when:'3 days ago' },
  { who:'Marcus C.', av:pcav(11), rating:5, t:'The most grounded hour of my week. Every time.', when:'1 week ago' },
];
const SESS_GEO = [{ c:'United Kingdom', p:54 },{ c:'United States', p:18 },{ c:'Ireland', p:11 },{ c:'Netherlands', p:8 },{ c:'Elsewhere', p:9 }];
// global cancellation/refund policy (Settings) — referenced, not owned
const SESS_POLICY = { name:'Standard policy', full:'48 hours', half:'24 hours', text:'Free cancellation up to 48 hours before; 50% within 24 hours; no refund inside 24 hours.' };

// ── the relational / continuity layer (warm, sparse — a thread, not a file) ──
// keyed by client name. count=how many sessions held together; notes=private,
// a sentence to your future self (newest first).
const SESS_CONTINUITY = {
  'Maya Levin': { count:4, since:'Mar 2026', lastSeen:'2 weeks ago', focus:'grief, after her father',
    notes:[ { when:'28 May', t:'Shoulders softened by the second round. We named the grief out loud — first time. Stay slow; let her set the pace.' },
            { when:'14 May', t:'Came in braced. The 4-7-8 breath helped. She mentioned sleep is hard.' } ] },
  'Daniel Okafor': { count:2, since:'May 2026', lastSeen:'1 week ago', focus:'work stress, nervous system',
    notes:[ { when:'2 Jun', t:'Responds well to longer exhales. Wants tools he can use at his desk.' } ] },
  'Sofia Marenco': { count:1, since:'Jun 2026', lastSeen:'first session', focus:'new — arriving with grief',
    notes:[] },
  'Noor Ahmadi': { count:6, since:'Jan 2026', lastSeen:'3 days ago', focus:'a steady practice — maintenance',
    notes:[ { when:'5 Jun', t:'Six sessions in and it shows. She leads herself now. Offered a follow-up in two weeks.' } ] },
};

Object.assign(window, { SESS, SESS_BOOKINGS, SESS_SERIES, SESS_REVIEWS, SESS_GEO, SESS_POLICY, SESS_CONTINUITY });
