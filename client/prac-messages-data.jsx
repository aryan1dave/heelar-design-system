/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner Messages · data. The SAME conversations as the
// client app, from the practitioner's seat: threads are with CLIENTS,
// with booking context; Heelar Support is the practitioner's line to the
// platform (payouts, policy). Mirrors the client messages-app-data shape.
// ════════════════════════════════════════════════════════════
const pmav = (n) => `https://i.pravatar.cc/200?img=${n}`;

// the practitioner's client threads (kind drives the context glyph)
const PM_THREADS = [
  { id:'c1', who:'Sasha M.', av:pmav(45), mod:'1:1 client', kind:'session', context:'Upcoming · Somatic unwinding · today 14:00',
    last:'Thank you for today — one question before our next session.', time:'18m', unread:2, online:true, booking:true },
  { id:'c2', who:'Devin R.', av:pmav(33), mod:'1:1 client', kind:'session', context:'Upcoming · Breath & nervous system · Tue 10:00',
    last:'Could we move to the later slot if there’s one free?', time:'1h', unread:1, online:false, booking:true },
  { id:'c3', who:'Imani O.', av:pmav(49), mod:'1:1 client', kind:'session', context:'Grounding for grief · today 16:30',
    last:'You: I’ll hold the space gently — see you at 4:30.', time:'Yesterday', unread:0, online:false, booking:true },
  { id:'c4', who:'Maya T.', av:pmav(31), mod:'Workshop', kind:'general', context:'Attended · Sound bath', former:true,
    last:'Sent you a short breath practice for the mornings.', time:'Mon', unread:0, online:false, attach:'audio' },
  { id:'c5', who:'Theo L.', av:pmav(15), mod:'New client', kind:'general', context:'First booking · awaiting intake', past:false,
    last:'Looking forward to starting — just booked.', time:'3 days', unread:0, online:false },
];

// open thread (Sasha · a client with an upcoming booking)
const PM_THREAD = {
  who:'Sasha M.', av:pmav(45), mod:'1:1 client · London', kind:'session', online:true,
  booking:{ title:'Somatic unwinding', when:'Today · 14:00–15:00', intake:'in' },
  msgs:[
    { from:'them', t:'Hi Aaron — I’ve been carrying a lot of tightness this week. A little nervous about today.', time:'Mon 9:02' },
    { from:'me', t:'That’s completely welcome here, Sasha. We’ll go at your pace — nothing to brace for.', time:'Mon 9:20', state:'read' },
    { from:'them', t:'Thank you. I filled in the intake last night too.', time:'Mon 18:40' },
    { from:'me', kind:'voice', dur:'0:36', time:'Tue 8:16', state:'read' },
    { from:'me', kind:'image', src:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=420&h=300&fit=crop', cap:'A breath to try before we meet', time:'Tue 8:18', state:'read' },
    { from:'them', kind:'file', fname:'Intake — Sasha M.pdf', meta:'PDF · 2 pages', time:'Tue 9:02' },
    { from:'them', t:'Thank you for today — one question before our next session.', time:'18m', unread:true },
    { from:'me', t:'Of course — ask away, I’m here whenever you’re ready.', time:'now', state:'sending' },
    { from:'me', t:'And a gentle reminder to drink some water before we begin.', time:'now', state:'failed' },
  ],
};

// Heelar Support — practitioner ↔ platform (the star, pinned)
const PM_SUPPORT_CONV = { id:'support', who:'Heelar Support', system:true, mod:'Studio care team', kind:'support',
  context:'Here for your practice', last:'Your June payout is on track — anything else we can help with?', time:'', unread:0 };

const PM_SUPPORT_THREAD = {
  who:'Heelar Support', mod:'Studio care team · usually replies within a day', system:true, kind:'support',
  topics:['A payout or earnings question','Help with a booking','A policy question','Report a concern','Something’s not working'],
  msgs:[
    { from:'them', t:'Hello Aaron — this is the Heelar studio team. We’re here for payouts, policy, bookings, or anything about your practice. How can we help?', time:'9:00' },
    { from:'me', t:'Just checking my June payout includes the two workshops.', time:'9:14', state:'read' },
    { from:'them', t:'It does — both are in the 9 June payout, net of fees. I’ve emailed the breakdown as well. Anything else on your mind?', time:'9:20' },
  ],
};

Object.assign(window, { pmav, PM_THREADS, PM_THREAD, PM_SUPPORT_CONV, PM_SUPPORT_THREAD });
