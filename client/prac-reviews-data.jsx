/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · REVIEWS. MOCK DATA. Reviews are authentic
// reflections (no seeding/incentives). One reply each. Aspect sub-ratings:
// knowledge · empathy · punctuality. Span all offering types.
// ════════════════════════════════════════════════════════════
const rvcav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const RV_ACCENT = { session:'var(--royale-green)', course:'var(--accent-course)', workshop:'var(--accent-workshop)', circle:'var(--accent-circle)', journey:'#A8553F' };
const RV_TLABEL = { session:'Session', course:'Course', workshop:'Workshop', circle:'Circle', journey:'Journey' };

const RV_AGG = {
  overall:4.9, total:128,
  aspects:[ { k:'Knowledge', v:4.9 }, { k:'Empathy', v:5.0 }, { k:'Punctuality', v:4.7 } ],
  dist:[ {s:5,n:112}, {s:4,n:12}, {s:3,n:3}, {s:2,n:1}, {s:1,n:0} ],
};

const RV_REVIEWS = [
  { id:'r1', who:'Maya Levin', av:rvcav(45), rating:5, type:'session', about:'Somatic unwinding', when:'2 days ago',
    title:'I left able to breathe all the way down', body:'Aaron held the quiet so gently. He noticed the moment my shoulders dropped and just let it be. The most grounded hour of my month.',
    aspects:{ Knowledge:5, Empathy:5, Punctuality:5 }, reply:null },
  { id:'r2', who:'Daniel Okafor', av:rvcav(33), rating:5, type:'course', about:'Nervous-system basics', when:'5 days ago',
    title:'Finally understand my own body', body:'The pacing is perfect — never rushed. Lesson 4 alone changed how I am with my kids. I co-regulate now instead of bracing.',
    aspects:{ Knowledge:5, Empathy:5, Punctuality:4 }, reply:{ when:'4 days ago', t:'This means so much, Daniel — co-regulating with your children is exactly the work. Thank you for trusting it.' } },
  { id:'r3', who:'Imani Cole', av:rvcav(31), rating:4, type:'workshop', about:'Cacao & breath evening', when:'1 week ago',
    title:'Beautiful, though it started a little late', body:'The breathwork was deep and the room felt safe. We began about ten minutes behind which ate into the closing — but what we did was lovely.',
    aspects:{ Knowledge:5, Empathy:5, Punctuality:3 }, reply:null },
  // a fair, critical review — the brand-test card (reply gracefully, never hide)
  { id:'r4', who:'Sam Keller', av:rvcav(7), rating:2, type:'session', about:'Evening reset', when:'1 week ago',
    title:'Not quite what I needed', body:'I think I came in expecting something more structured and this was very open-ended. Aaron was kind, it just wasn’t the right fit for where I am. Sharing honestly in case it helps someone choose.',
    aspects:{ Knowledge:4, Empathy:4, Punctuality:5 }, reply:null, fairCritical:true },
  { id:'r5', who:'Noor Ahmadi', av:rvcav(49), rating:5, type:'journey', about:'Coming home to the body', when:'2 weeks ago',
    title:'Twelve weeks that changed the shape of my days', body:'I arrived braced and I’m leaving softer. The weekly rhythm held me. I’d do it again in a heartbeat.',
    aspects:{ Knowledge:5, Empathy:5, Punctuality:5 }, reply:{ when:'2 weeks ago', t:'Noor — watching you soften across the twelve weeks was its own gift. The door’s always open.' } },
  // a flagged one (privacy breach — genuinely inappropriate)
  { id:'r6', who:'Anonymous', av:rvcav(60), rating:1, type:'session', about:'Somatic unwinding', when:'3 weeks ago',
    title:'(contains another client’s full name + details)', body:'Flagged for review — names a third person and shares private details from the session.',
    aspects:{ Knowledge:3, Empathy:3, Punctuality:3 }, reply:null, flagged:'Privacy — names another person', status:'flagged' },
  // a hidden one
  { id:'r7', who:'Removed account', av:rvcav(12), rating:1, type:'workshop', about:'Singing-bowl gathering', when:'1 month ago',
    title:'(abusive language)', body:'Hidden — repeated abuse, not feedback about the work.',
    aspects:{}, reply:null, hidden:'Abuse — not about the work', status:'hidden' },
];

const RV_COUNTS = {
  all: RV_REVIEWS.filter(r=>!r.status).length,
  needsreply: RV_REVIEWS.filter(r=>!r.reply && !r.status).length,
  flagged: RV_REVIEWS.filter(r=>r.status==='flagged').length,
  hidden: RV_REVIEWS.filter(r=>r.status==='hidden').length,
};

Object.assign(window, { RV_ACCENT, RV_TLABEL, RV_AGG, RV_REVIEWS, RV_COUNTS });
