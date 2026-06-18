/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Bookings · data
// Commitments to attend (sessions 1:1 + workshops group), not
// transactions. Upcoming (soonest first) + Past. Timezone-aware:
// every time carries the user's tz AND the practitioner's local.
// ════════════════════════════════════════════════════════════
const bkav = (n) => `https://i.pravatar.cc/160?img=${n}`;

// status: soon-live · soon-prejoin · upcoming · pending · waitlist
//         past-attended · past-missed
const BKS_UPCOMING = [
  { id:'u1', type:'session', status:'soon-live', title:'Somatic unwinding', who:'Luna Vargas',
    portrait:bkav(44), cover:'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=300&h=300&fit=crop',
    day:'Today', time:'12:00', userTz:'GMT', pracTime:'19:00', pracTz:'Ubud', dur:'60 min', rel:'happening now' },
  { id:'u2', type:'session', status:'soon-prejoin', title:'Breathwork for sleep', who:'Marcus Chen',
    portrait:bkav(32), cover:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=300&fit=crop',
    day:'Today', time:'18:30', userTz:'GMT', pracTime:'19:30', pracTz:'Berlin', dur:'45 min', rel:'in 6 hours' },
  { id:'u3', type:'workshop', status:'upcoming', title:'Singing-bowl gathering', who:'Imogen Bell',
    portrait:bkav(49), cover:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=300&h=300&fit=crop',
    day:'Sat 28 Jun', time:'19:00', userTz:'GMT', pracTime:'20:00', pracTz:'Berlin', dur:'90 min', rel:'in 3 weeks',
    seats:'14 of 20 · in person', inperson:true, venue:'Kreuzberg studio, Berlin', venueTz:'CEST' },
  { id:'u4', type:'workshop', status:'pending', title:'Cacao & journaling evening', who:'Sonia Reyes',
    portrait:bkav(20), cover:'https://images.unsplash.com/photo-1525087740718-9e0f2c58c7ef?w=300&h=300&fit=crop',
    day:'Sun 12 Jul', time:'19:00', userTz:'GMT', pracTime:'13:00', pracTz:'Mexico City', dur:'2 hrs', rel:'awaiting Sonia' },
  { id:'u5', type:'workshop', status:'waitlist', title:'Forest bathing immersion', who:'Elin Vasa',
    portrait:bkav(5), cover:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop',
    day:'Sat 5 Jul', time:'09:00', userTz:'GMT', pracTime:'10:00', pracTz:'Oslo', dur:'3 hrs', rel:'#3 on waitlist' },
];

const BKS_PAST = [
  { id:'p1', type:'session', status:'past-reflect', title:'Somatic unwinding', who:'Luna Vargas',
    portrait:bkav(44), cover:'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=300&h=300&fit=crop',
    day:'Wed 21 May', dur:'60 min', note:'Luna left you a line' },
  { id:'p2', type:'session', status:'past-attended', title:'Therapeutic yoga', who:'Naoko Yamada',
    portrait:bkav(35), cover:'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=300&h=300&fit=crop',
    day:'Tue 13 May', dur:'75 min' },
  { id:'p3', type:'workshop', status:'past-attended', title:'New moon circle', who:'Priya Sharma',
    portrait:bkav(47), cover:'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=300&h=300&fit=crop',
    day:'Thu 8 May', dur:'90 min' },
  { id:'p4', type:'session', status:'past-missed', title:'Reiki remembering', who:'Aki Bell',
    portrait:bkav(23), cover:'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=300&h=300&fit=crop',
    day:'Fri 2 May', dur:'60 min' },
];

// reschedule alternative slots (session)
const BKS_RESLOTS = [
  { id:'r1', day:'Thu 5 Jun', time:'11:00', prac:'18:00 Ubud' },
  { id:'r2', day:'Thu 5 Jun', time:'14:30', prac:'21:30 Ubud' },
  { id:'r3', day:'Sat 7 Jun', time:'09:00', prac:'16:00 Ubud' },
];

// a booking the PRACTITIONER cancelled — the client just has to find out, gracefully.
// full refund stated plainly; a rebook path so it's never a dead end.
const BKS_CANCELLED = {
  id:'c1', type:'session', title:'Somatic unwinding', who:'Luna Vargas',
  portrait:bkav(44), cover:'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=300&h=300&fit=crop',
  day:'Thu 26 Jun', time:'12:00', userTz:'GMT', dur:'60 min',
  note:'Something came up on my end and I had to step back from this week — I’m so sorry to move your time. I’d love to see you when I’m back. — Luna',
  refund:'£85.00', refundTo:'Visa ·· 4242', refundWhen:'3–5 business days',
};

Object.assign(window, { bkav, BKS_UPCOMING, BKS_PAST, BKS_RESLOTS, BKS_CANCELLED });
