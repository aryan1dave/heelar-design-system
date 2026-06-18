/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · INTAKE & CONSENT templates. MOCK DATA.
// Intake = caring understanding (10 q-types). Consent = honest agreement
// (immutable signature snapshots — editing never alters the past).
// ════════════════════════════════════════════════════════════
const IC_QTYPES = [
  { id:'short_text', label:'Short text', ic:'text' },
  { id:'long_text', label:'Long text', ic:'para' },
  { id:'single_select', label:'Single choice', ic:'radio' },
  { id:'multi_select', label:'Multiple choice', ic:'check' },
  { id:'yes_no', label:'Yes / no', ic:'toggle' },
  { id:'date', label:'Date', ic:'cal' },
  { id:'number', label:'Number', ic:'hash' },
  { id:'email', label:'Email', ic:'at' },
  { id:'phone', label:'Phone', ic:'phone' },
  { id:'section_header', label:'Section header', ic:'header' },
];
const IC_INTAKE = [
  { id:'in1', name:'First-session intake', desc:'A gentle way to meet someone before we sit together.', version:3, status:'active', usedBy:['Somatic unwinding','Grounding for grief'],
    questions:[
      { type:'section_header', label:'Before we begin' },
      { type:'long_text', label:'What brings you to this work right now?', help:'In your own words — there’s no wrong answer.', required:true },
      { type:'long_text', label:'Anything I should hold gently?', help:'A pace, a sensitivity, something tender.', required:false },
      { type:'single_select', label:'Have you done somatic work before?', options:['Never','A little','Regularly'], required:true },
      { type:'section_header', label:'Practical' },
      { type:'yes_no', label:'Are you comfortable with light touch (with consent, always)?', required:true },
      { type:'phone', label:'A number in case we’re cut off', required:false },
    ] },
  { id:'in2', name:'Workshop welcome', desc:'A few words before a group gathering.', version:1, status:'active', usedBy:['Cacao & breath evening'],
    questions:[ { type:'short_text', label:'What are you hoping to leave with?', required:false }, { type:'yes_no', label:'Any injuries I should know about?', required:true } ] },
  { id:'in3', name:'Course onboarding', desc:'', version:1, status:'draft', usedBy:[], questions:[] },
];
const IC_CONSENT = [
  { id:'co1', title:'Somatic practice — informed consent', desc:'The agreement for 1:1 somatic sessions.', version:4, isDefault:true, isActive:true, usedBy:['Somatic unwinding','Grounding for grief','Evening reset'], signatures:128,
    body:'I understand that somatic and breathwork practice is a complementary wellbeing practice and not a substitute for medical or psychological treatment. I take part of my own free will. I will share relevant health information and may pause or stop at any time. Touch, where offered, is always with my explicit consent and may be declined. What I share is held in confidence, within the limits of safeguarding and the law.' },
  { id:'co2', title:'Group workshop agreement', desc:'For in-person and online gatherings.', version:2, isDefault:false, isActive:true, usedBy:['Cacao & breath evening','Singing-bowl gathering'], signatures:46,
    body:'I understand this is a group setting. I’ll hold what others share in confidence. I take responsibility for my own wellbeing and will step out if I need to. I consent to participate of my own free will.' },
  { id:'co3', title:'Recording consent (circles)', desc:'When a gathering is recorded for members.', version:1, isDefault:false, isActive:false, usedBy:[], signatures:0,
    body:'I understand this gathering may be recorded and shared with circle members who couldn’t attend. The recording is kept for a limited time and not shared outside the circle.' },
];

// ── Heelar CORE (locked, platform-level) — a duty-of-care floor every
// paid 1:1/workshop/journey carries. Practitioners add ON TOP, never remove.
// NOTE · exact mandatory wording is a founder + legal decision (flagged).
const IC_CORE_INTAKE = [
  { type:'yes_no', label:'Are you currently under the care of a doctor or therapist for anything that feels relevant?', help:'Only what you’re comfortable sharing — it helps us hold you safely.', required:true, core:true },
  { type:'long_text', label:'Is there anything happening right now that makes this feel unsafe, or that we should know before we begin?', required:true, core:true },
];
const IC_CORE_CONSENT = 'This is a complementary wellbeing practice, not medical or psychological treatment, and not a substitute for it. I take part of my own free will and may pause or stop at any time. What I share is held in confidence, within the limits of safeguarding and the law. If I am in crisis, I understand Heelar can connect me with real support.';

Object.assign(window, { IC_QTYPES, IC_INTAKE, IC_CONSENT, IC_CORE_INTAKE, IC_CORE_CONSENT });
