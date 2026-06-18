/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE journey. MOCK DATA.
// Journey = a guided COHORT ARC with a CLOSE. FOUR containers
// (cohort / small-group / 1:1 / hybrid). A week = TYPED elements.
// Payment = ONE-TIME per arc (installments possible), NOT subscription.
// ════════════════════════════════════════════════════════════
const jcav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const JRN = {
  title:'Coming home to the body', type:'journey', accent:'#A8553F', price:'£420',
  cover:'https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?w=600&h=600&fit=crop',
  container:'cohort',           // cohort | smallgroup | onetoone | hybrid
  weeks:8, week:3, cadence:'Weekly', began:'1 June', closes:'27 July', toClose:'5 weeks left',
  enrolled:15, price_plan:'or 3 × £140', published:'12 Apr 2026', edited:'4 days ago', rating:'5.0', reviews:11, certs:0,
};
// named phases on the arc strip (own voice) + each week's typed elements
const JRN_PHASES = [
  { name:'Arriving', weeks:[1,2] }, { name:'Meeting what’s here', weeks:[3,4,5] }, { name:'Softening', weeks:[6,7] }, { name:'Coming home', weeks:[8] },
];
const JRN_WEEKS = [
  { w:1, title:'The ground beneath', els:['video','breath','journal'] },
  { w:2, title:'Listening inward', els:['audio','reading','journal'] },
  { w:3, title:'What the body holds', els:['video','live','journal'], current:true },
  { w:4, title:'Meeting resistance', els:['audio','breath','checkpoint'] },
  { w:5, title:'The tender middle', els:['video','journal','live'] },
  { w:6, title:'Letting it move', els:['breath','audio','journal'] },
  { w:7, title:'Steadier ground', els:['video','reading','checkpoint'] },
  { w:8, title:'Coming home', els:['live','journal','blog'] },
];
// where the cohort is (each participant's current week) — for the arc density viz
const JRN_PARTICIPANTS = {
  onpath:[
    { id:'p1', name:'Maya Levin', av:jcav(45), week:3, last:'2 days ago', reflections:5, status:'onpath' },
    { id:'p2', name:'Daniel Okafor', av:jcav(33), week:3, last:'yesterday', reflections:4, status:'onpath' },
    { id:'p3', name:'Noor Ahmadi', av:jcav(49), week:4, last:'today', reflections:7, status:'onpath', ahead:true },
    { id:'p4', name:'Theo Lindqvist', av:jcav(13), week:3, last:'3 days ago', reflections:3, status:'onpath' },
    { id:'p5', name:'Sofia Marenco', av:jcav(20), week:3, last:'today', reflections:6, status:'onpath' },
  ],
  drifting:[
    { id:'d1', name:'Priya Anand', av:jcav(47), week:1, last:'2 weeks ago', reflections:1, status:'drifting' },
  ],
  completed:[],
};
// per-week cohort reach (how many reached each week) — arc-progress viz
const JRN_REACH = [15,15,14,9,6,4,3,2];
const JRN_REFLECTIONS = [
  { who:'Noor A.', av:jcav(49), week:3, t:'I felt my shoulders for the first time in years. I didn’t know they were mine to feel.', when:'2 days ago' },
  { who:'Maya L.', av:jcav(45), week:2, t:'The body-scan undid something. I cried and it was good.', when:'1 week ago' },
];
const JRN_REVIEWS = [
  { who:'Past participant', av:jcav(20), rating:5, t:'Eight weeks that gave me back to myself. Aaron held every step.', when:'last cohort' },
];
// the CLOSE — soft, message-led
const JRN_CLOSE = { message:'The change you came for has already started. Keep noticing — your body remembers the way now.', cert:true };
const JRN_POLICY = { name:'Standard policy', text:'A participant can step out any time, refunded per your global policy for the weeks not yet begun. The arc continues for the rest of the cohort.' };

Object.assign(window, { JRN, JRN_PHASES, JRN_WEEKS, JRN_PARTICIPANTS, JRN_REACH, JRN_REFLECTIONS, JRN_REVIEWS, JRN_CLOSE, JRN_POLICY });
