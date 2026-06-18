/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · CLIENTS (the people you hold). MOCK DATA.
// A RELATIONSHIP record, not a sales CRM. Mirrors creator.client +
// getClientHistory (unified timeline across ALL offerings).
// ════════════════════════════════════════════════════════════
const ccv = (n) => `https://i.pravatar.cc/120?img=${n}`;
const CLIENTS = [
  { id:'c1', name:'Maya Levin', av:ccv(45), tier:'vip', since:'Mar 2026', tenure:'4 months', sessions:4, completed:4, cancelled:0,
    last:'2 weeks ago', next:'Today · 2:00pm', tags:['Grief','Somatic'], value:340, bazaar:48, intake:'submitted', consent:'signed', blocked:false,
    summary:'You’ve held 4 sessions with Maya. Last met 2 weeks ago — she arrived with grief and is finding her breath.',
    notes:[ { t:'Shoulders softened by the second session. We named the grief out loud — first time. Stay slow.', when:'28 May', pinned:true },
            { t:'Came in braced. The 4-7-8 breath helped. Sleep is hard for her.', when:'14 May' } ],
    timeline:[
      { what:'Somatic unwinding', type:'session', date:'Today', status:'upcoming' },
      { what:'Somatic unwinding', type:'session', date:'28 May', status:'completed' },
      { what:'Coming home to the body', type:'journey', date:'Enrolled 20 May', status:'on the path · week 3' },
      { what:'Singing-bowl gathering', type:'workshop', date:'13 May', status:'attended' },
      { what:'A breath for the overwhelmed', type:'audio', date:'Saved 10 May', status:'in library' },
      { what:'Bazaar · Palo santo bundle', type:'bazaar', date:'2 May', status:'£24 · delivered' },
    ] },
  { id:'c2', name:'Daniel Okafor', av:ccv(33), tier:'active', since:'May 2026', tenure:'1 month', sessions:2, completed:2, cancelled:0,
    last:'yesterday', next:'Thu 12 Jun · 4:30pm', tags:['Work stress'], value:140, bazaar:0, intake:'draft', consent:'awaiting', blocked:false,
    summary:'2 sessions with Daniel — working with work stress and his nervous system. Steady, curious.',
    notes:[ { t:'Responds well to longer exhales. Wants tools he can use at his desk.', when:'2 Jun' } ],
    timeline:[ { what:'Breath & nervous system', type:'session', date:'Thu 12 Jun', status:'upcoming' }, { what:'Breath & nervous system', type:'session', date:'2 Jun', status:'completed' }, { what:'The Monday grounding circle', type:'circle', date:'Joined 18 May', status:'member' } ] },
  { id:'c3', name:'Noor Ahmadi', av:ccv(49), tier:'vip', since:'Jan 2026', tenure:'6 months', sessions:8, completed:8, cancelled:0,
    last:'3 days ago', next:null, tags:['Steady practice','Reiki'], value:680, bazaar:120, intake:'submitted', consent:'signed', blocked:false,
    summary:'8 sessions with Noor over 6 months — a steady, deepening practice. She leads herself now.',
    notes:[ { t:'Six sessions in and it shows. Offered a follow-up in two weeks.', when:'5 Jun', pinned:true } ],
    timeline:[ { what:'Reiki remembering', type:'session', date:'5 Jun', status:'completed' }, { what:'Nervous-system basics', type:'course', date:'Completed 2 Jun', status:'certificate issued' }, { what:'New moon circle', type:'circle', date:'Member since Jan', status:'inner circle' } ] },
  { id:'c4', name:'Imani Cole', av:ccv(31), tier:'new', since:'this week', tenure:'new', sessions:0, completed:0, cancelled:0,
    last:'just joined', next:'Sat 28 Jun · 7:00pm', tags:[], value:0, bazaar:0, intake:'none', consent:'none', blocked:false,
    summary:'Newly with you — Imani booked her first gathering. Nothing held yet.',
    notes:[], timeline:[ { what:'Singing-bowl gathering', type:'workshop', date:'Sat 28 Jun', status:'pending' } ] },
  { id:'c5', name:'Sam Keller', av:ccv(7), tier:'churned', since:'Dec 2025 – May 2026', tenure:'5 months', sessions:6, completed:5, cancelled:1,
    last:'6 weeks ago', next:null, tags:['Breathwork'], value:420, bazaar:0, intake:'submitted', consent:'signed', blocked:false,
    summary:'Held 5 sessions with Sam over the winter. Hasn’t been by in a while — life moves.',
    notes:[ { t:'Made real progress with sleep. Mentioned a house move coming up.', when:'Apr' } ],
    timeline:[ { what:'Breath session', type:'session', date:'1 Jun', status:'cancelled · refunded' }, { what:'Breathwork for sleep', type:'session', date:'24 Apr', status:'completed' } ] },
  { id:'c6', name:'Priya Anand', av:ccv(47), tier:'active', since:'Feb 2026', tenure:'4 months', sessions:3, completed:3, cancelled:0,
    last:'2 weeks ago', next:'Fri 13 Jun · 11:00am', tags:['Anxiety'], value:255, bazaar:18, intake:'submitted', consent:'signed', blocked:false,
    summary:'3 sessions with Priya — gentle work with anxiety. She’s asked to reschedule Thursday.',
    notes:[], timeline:[ { what:'Evening unwinding', type:'session', date:'Fri 13 Jun', status:'reschedule requested' }, { what:'Coming home to the body', type:'journey', date:'Enrolled 20 May', status:'drifting · week 1' } ] },
];
const TIER = { new:{l:'New',c:'var(--royale-green)',s:'var(--accent-session-soft)'}, active:{l:'Active',c:'var(--accent-circle)',s:'var(--accent-circle-soft)'}, vip:{l:'Held close',c:'var(--accent-workshop)',s:'var(--accent-workshop-soft)'}, churned:{l:'Quiet',c:'var(--fg-4)',s:'var(--bg-mute)'} };
const TL_ACCENT = { session:'var(--royale-green)', course:'var(--accent-course)', workshop:'var(--accent-workshop)', circle:'var(--accent-circle)', journey:'#A8553F', audio:'var(--accent-course)', bazaar:'var(--fg-3)' };
const CLIENT_COUNTS = (()=>{ const c={all:CLIENTS.length,new:0,active:0,vip:0,churned:0}; CLIENTS.forEach(x=>c[x.tier]++); return c; })();

Object.assign(window, { CLIENTS, TIER, TL_ACCENT, CLIENT_COUNTS, cclientsAv:ccv });
