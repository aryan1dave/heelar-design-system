/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Circle home · data
// Theo Imoh's men's circle: monthly, last Sunday, 14 seats (3 open),
// 11 months running, the same 9–14 men. Rhythm-led, held, bounded.
// ════════════════════════════════════════════════════════════
const cav = (n) => `https://i.pravatar.cc/160?img=${n}`;
const CR = {
  title:'The Sunday Men’s Circle', who:'Theo Imoh', whoMod:'Somatic facilitator · Lagos',
  portrait:cav(13), cover:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=1200&h=700&fit=crop',
  cadence:'Monthly · last Sunday', running:'11 months', seats:14, open:3,
  next:{ date:'Sunday 29 June', time:'7:00pm GMT', countdown:'in 3 weeks' },
  rhythm:'We open with a slow somatic settling, then a single question. We close on time, with one line each on what we’re carrying forward. No advice, no fixing.',
  rituals:{
    opening:'We arrive in silence, and settle the body before a word is spoken.',
    closing:'One line each — what you carry forward. Then we close, on time.',
  },
  note:{ when:'3 days ago', body:'Thank you for the honesty on Sunday. What stayed with me was how much we hold without naming it. Until the 29th — Theo.' },
  prompt:'What are you carrying this month?',
  members:[
    { n:'Marcus', img:cav(12) }, { n:'James', img:cav(15) }, { n:'David', img:cav(33) },
    { n:'Sol', img:cav(51) }, { n:'Amir', img:cav(60) }, { n:'Ravi', img:cav(68) },
    { n:'Noah', img:cav(64) }, { n:'Tom', img:cav(11) }, { n:'Eli', img:cav(52) },
    { n:'Kwame', img:cav(59) }, { n:'Jonah', img:cav(54) },
  ],
  lines:[
    { who:'Marcus', img:cav(12), line:'The weight of being the steady one at home. Trying to let that soften.', react:3, mine:false },
    { who:'Sol', img:cav(51), line:'Grief, still. But it moves now instead of sitting.', react:5, mine:false },
    { who:'You', img:cav(47), line:'Learning to ask for help before I’m underwater.', react:2, mine:true },
    { who:'Ravi', img:cav(68), line:'A quieter kind of hope.', react:4, mine:false },
  ],
  past:[
    { id:'p1', date:'Last Sunday · 25 May', who:'Theo', note:'Thank you for the honesty on Sunday. What stayed with me was how much we hold without naming it.', prompt:'What are you carrying this month?', lines:9, attended:11, rec:{ until:'1 June' } },
    { id:'p2', date:'Sunday · 27 Apr', who:'Theo', note:'We sat with anger this month — not to fix it, but to let it be witnessed. That takes courage.', prompt:'Where does it live in the body?', lines:8, attended:10, rec:null },
    { id:'p3', date:'Sunday · 30 Mar', who:'Theo', note:'A quieter circle, and no less full for it. Rest is also the work.', prompt:'What would rest look like?', lines:7, attended:9, rec:{ expired:true } },
  ],
};
Object.assign(window, { cav, CR });
