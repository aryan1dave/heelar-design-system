/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE circle. MOCK DATA.
// Circle = ongoing MEMBERSHIP community. RECURRING subscription revenue
// (Stripe subscriptions: monthly renewal, 85/15 per charge, failed
// payments, tenure = LTV). Leaving-is-dignified — NO churn dark-patterns.
// ════════════════════════════════════════════════════════════
const kcav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const CIRC = {
  title:'The Monday grounding circle', type:'circle', accent:'var(--accent-circle)', price:'£18',
  cover:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=600&fit=crop',
  members:42, capacity:50, rhythm:'Weekly · Mondays 7pm', published:'8 Jan 2026', edited:'2 days ago', rating:'4.9', reviews:54,
};
// membership tiers — different monthly, what each holds (revenue reflects the mix)
const CIRC_TIERS = [
  { name:'Member', price:18, count:34, perks:'Weekly gathering · the space · replays' },
  { name:'Inner circle', price:32, count:8, perks:'Everything, plus a monthly 1:1 check-in & the new-moon sit' },
];
const CIRC_MEMBERS = {
  active:[
    { id:'m1', name:'Maya Levin', av:kcav(45), since:'Mar 2026', tenure:'3 months', last:'at Monday’s', tier:'Member', status:'active' },
    { id:'m2', name:'Daniel Okafor', av:kcav(33), since:'Jan 2026', tenure:'5 months', last:'at Monday’s', tier:'Member', status:'active' },
    { id:'m3', name:'Noor Ahmadi', av:kcav(49), since:'Jan 2026', tenure:'6 months', last:'at Monday’s', tier:'Inner circle', status:'active', tenured:true },
    { id:'m4', name:'Theo Lindqvist', av:kcav(13), since:'Feb 2026', tenure:'4 months', last:'2 weeks ago', tier:'Member', status:'active' },
  ],
  new:[
    { id:'n1', name:'Imani Cole', av:kcav(31), since:'this week', tenure:'new', last:'just joined', tier:'Member', status:'new' },
    { id:'n2', name:'Sofia Marenco', av:kcav(20), since:'5 days ago', tenure:'new', last:'not yet', tier:'Member', status:'new' },
  ],
  quiet:[
    { id:'q1', name:'Priya Anand', av:kcav(47), since:'Feb 2026', tenure:'4 months', last:'6 weeks ago', tier:'Member', status:'quiet' },
  ],
  left:[
    { id:'l1', name:'Sam Keller', av:kcav(7), since:'Dec 2025 – May 2026', tenure:'5 months', last:'left gently', tier:'—', status:'left' },
    { id:'l2', name:'A former member', av:null, former:true, since:'Was with you · 8 months', tenure:'8 months', last:'account deleted', tier:'—', status:'left' },
  ],
  // a quietly-failed renewal (for CARE, not recovery)
  failed:[
    { id:'f1', name:'Marcus Chen', av:kcav(11), since:'Feb 2026', tenure:'4 months', last:'at Monday’s', tier:'Member', status:'failed' },
  ],
};
// recurring revenue (honest, calm — not MRR growth-hacking)
const CIRC_REV = {
  monthly:756,          // 42 active × £18
  received:738,         // actually received this month (renewals that cleared)
  renewals:38, newPaid:2, failed:1,
  keepPct:85,
};
// membership over time — growth + departures shown honestly
const CIRC_SERIES = [
  { m:'Jan', joined:8, left:0 }, { m:'Feb', joined:9, left:1 }, { m:'Mar', joined:7, left:0 },
  { m:'Apr', joined:6, left:2 }, { m:'May', joined:8, left:1 }, { m:'Jun', joined:4, left:0 },
];
// the Space — rhythm, rituals, recent posts (presence-and-prompt, quiet-is-healthy)
const CIRC_NEXT = { title:'Monday grounding', when:'Monday · 7:00pm', until:'in 3 days', going:31 };
const CIRC_RITUALS = [
  { t:'Weekly gathering', s:'Mondays · 7pm · 60 min', ic:'video' },
  { t:'Monthly new-moon sit', s:'First Sunday · 8pm', ic:'moon' },
];
const CIRC_POSTS = [
  { who:'You', av:kcav(12), t:'A small practice for the week — three slow breaths before your feet touch the floor.', when:'2 days ago', reactions:18 },
  { who:'Noor A.', av:kcav(49), t:'Thank you for Monday. I carried it all week.', when:'4 days ago', reactions:9 },
];
const CIRC_REVIEWS = [
  { who:'Maya L.', av:kcav(45), rating:5, t:'My anchor every week. The circle holds me when I can’t hold myself.', when:'last month' },
  { who:'Daniel O.', av:kcav(33), rating:5, t:'I came for the breathwork, I stayed for the people.', when:'last month' },
];
const CIRC_POLICY = { name:'Standard policy', text:'A member can leave any time, in one step. Their access continues to the end of the paid month — no proration trap, no retention friction.' };

// gatherings — upcoming + past, with the record decision (consent, not a toggle)
const CIRC_GATHERINGS = {
  upcoming:[
    { id:'g1', title:'Monday grounding', when:'Monday · 7:00pm', date:'in 3 days', kind:'recurring', record:false, going:31 },
    { id:'g2', title:'New-moon sit', when:'Sun 22 Jun · 8:00pm', date:'in 2 weeks', kind:'oneoff', record:true, going:18, special:true },
  ],
  past:[
    { id:'gp1', title:'Monday grounding', when:'Mon 2 Jun', here:34, record:true, replay:'available · 11 days left' },
    { id:'gp2', title:'Monday grounding', when:'Mon 26 May', here:31, record:false, replay:null },
    { id:'gp3', title:'May new-moon sit', when:'Sun 25 May', here:22, record:true, replay:'available · 3 days left' },
  ],
};
Object.assign(window, { CIRC, CIRC_TIERS, CIRC_MEMBERS, CIRC_REV, CIRC_SERIES, CIRC_NEXT, CIRC_RITUALS, CIRC_POSTS, CIRC_REVIEWS, CIRC_POLICY, CIRC_GATHERINGS });
