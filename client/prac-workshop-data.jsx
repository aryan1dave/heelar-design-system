/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE workshop. MOCK DATA.
// Workshop = dated GROUP event: roster + capacity + waitlist. The DATE
// is the anchor. Lifecycle: before → day-of → after. Refund = GLOBAL.
// ════════════════════════════════════════════════════════════
const wcav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const WKS = {
  title:'Cacao & breath evening', type:'workshop', accent:'var(--accent-workshop)', price:'£40',
  cover:'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&h=600&fit=crop',
  date:'Saturday 14 June', time:'18:00 – 20:00', until:'in 6 days', mode:'in_person',
  venue:'The Skylight Room, Hackney', capacity:25, booked:18, waitlist:4,
  published:'2 May 2026', edited:'3 days ago', rating:'4.9', reviews:32,
};
const WKS_ATTENDEES = {
  registered:[
    { id:'a1', name:'Maya Levin', av:wcav(45), reg:'12 May', paid:'£40', intake:'submitted', returning:true },
    { id:'a2', name:'Daniel Okafor', av:wcav(33), reg:'13 May', paid:'£40', intake:'submitted' },
    { id:'a3', name:'Imani Cole', av:wcav(31), reg:'15 May', paid:'£40', intake:'none' },
    { id:'a4', name:'Theo Lindqvist', av:wcav(13), reg:'18 May', paid:'£40', intake:'draft', returning:true },
    { id:'a5', name:'Priya Anand', av:wcav(47), reg:'20 May', paid:'£40', intake:'submitted' },
    { id:'a6', name:'Sofia Marenco', av:wcav(20), reg:'24 May', paid:'£40', intake:'none' },
  ],
  waitlist:[
    { id:'w1', name:'Noor Ahmadi', av:wcav(49), reg:'1 Jun', paid:'—', wpos:1 },
    { id:'w2', name:'Marcus Chen', av:wcav(11), reg:'2 Jun', paid:'—', wpos:2 },
  ],
  attended:[
    { id:'p1', name:'Maya Levin', av:wcav(45), reg:'—', paid:'£40', status:'attended' },
    { id:'p2', name:'Daniel Okafor', av:wcav(33), reg:'—', paid:'£40', status:'attended' },
    { id:'p3', name:'Sam Keller', av:wcav(7), reg:'—', paid:'£40', status:'noshow' },
  ],
};
// past instances (recurring workshop — how it tends to fill)
const WKS_PAST = [
  { date:'12 Apr', filled:25, cap:25 }, { date:'10 Mar', filled:22, cap:25 }, { date:'8 Feb', filled:25, cap:25 }, { date:'11 Jan', filled:19, cap:25 },
];
const WKS_REVIEWS = [
  { who:'Aanya R.', av:wcav(45), rating:5, t:'The room held us. I left lighter than I have in months.', when:'after April’s' },
  { who:'Liam T.', av:wcav(33), rating:5, t:'Aaron reads the room beautifully — never rushed, never forced.', when:'after April’s' },
];
const WKS_POLICY = { name:'Standard policy', text:'Registration refunds follow your global policy. Cancelling the whole event refunds everyone automatically.' };

Object.assign(window, { WKS, WKS_ATTENDEES, WKS_PAST, WKS_REVIEWS, WKS_POLICY });
