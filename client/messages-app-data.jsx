/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Messages · data (NATIVE mirror of client/messages-data.jsx).
// Client ↔ practitioner ONLY (no client-to-client). Threads anchor to a
// real practitioner + the work shared (journey / sessions). Calm
// correspondence. Verbatim mirror — the only edit is the phone-brand
// no-emoji rule (one preview de-emojified). Heelar Support is the
// platform (star, not a person), pinned above practitioners.
// ════════════════════════════════════════════════════════════
const mgav = (n) => `https://i.pravatar.cc/200?img=${n}`;

const MG_THREADS = [
  { id:'t1', who:'Mara Okeke', av:mgav(44), mod:'Somatic guide', kind:'journey', context:'After the Noise · week 4',
    last:'The letter for this week is with you — no rush to reply.', time:'2h', unread:2, online:true },
  { id:'t2', who:'Luna Vargas', av:mgav(5), mod:'Sound & somatic', kind:'general', context:'2 sessions together',
    last:'You: Thank you — that landed deeply. See you Wednesday.', time:'Yesterday', unread:0, online:false },
  { id:'t3', who:'Marcus Chen', av:mgav(33), mod:'Breathwork', kind:'general', context:'1 session',
    last:'Sent you a short breath practice for the mornings.', time:'Mon', unread:0, online:false, attach:'audio' },
  { id:'t4', who:'Imogen Bell', av:mgav(49), mod:'Ceremony', kind:'general', context:'Workshop · Singing-bowl', past:true,
    last:'It was lovely to have you in the circle.', time:'3 weeks', unread:0, online:false },
];

// open thread (Mara · journey) — the held exchange
const MG_THREAD = {
  who:'Mara Okeke', av:mgav(44), mod:'Somatic guide · Toronto', kind:'journey', context:'After the Noise · 12-week journey', online:true,
  msgs:[
    { from:'them', t:'Welcome to week 4, Sasha. This one asks something gentle of you.', time:'Mon 9:02' },
    { from:'them', kind:'letter', title:'Week 4 · The body remembers', sub:'Your letter for this week', time:'Mon 9:02' },
    { from:'me', t:'Just read it. The part about holding the breath really caught me.', time:'Mon 18:40' },
    { from:'them', t:'That catching is the work. Sit with it this week — no need to resolve it.', time:'Tue 8:15' },
    { from:'them', kind:'voice', dur:'0:48', time:'Tue 8:16' },
    { from:'me', t:'Thank you. I’ll let it breathe.', time:'Tue 20:02', state:'read' },
    { from:'them', t:'The letter for this week is with you — no rush to reply.', time:'2h', unread:true },
  ],
};

// Heelar Support — client ↔ platform (not a practitioner). Pinned, the star.
const MG_SUPPORT_CONV = { id:'support', who:'Heelar Support', system:true, mod:'Care team', kind:'support',
  context:'Here for anything', last:'We’re here whenever you need us — usually reply within a day.', time:'', unread:0 };

const MG_SUPPORT_THREAD = {
  who:'Heelar Support', mod:'Care team · usually replies within a day', system:true, kind:'support',
  topics:['Help with a booking','A payment or refund','Report a practitioner','Something’s not working','Accessibility'],
  msgs:[
    { from:'them', t:'Hello Sasha — this is the Heelar care team. We’re here for anything: a booking, a payment, a concern about a practitioner, or just finding your way around. How can we help?', time:'9:00' },
    { from:'me', t:'My session with Luna got moved and I’m not sure the refund came through.', time:'9:14', state:'read' },
    { from:'them', t:'Thank you for flagging — I can see it. The reschedule was free, so no charge was taken; nothing’s owed. I’ve sent a confirmation to your email too. Anything else on your mind?', time:'9:20' },
  ],
};

Object.assign(window, { mgav, MG_THREADS, MG_THREAD, MG_SUPPORT_CONV, MG_SUPPORT_THREAD });
