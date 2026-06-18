/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner ONBOARDING · mock data.
//
// THE KEY TRUTH (grounded in the codebase): a practitioner reaches this
// onboarding ALREADY VETTED through the 7-step application
// (become-practitioner-application-progress): Personal info · Modalities ·
// Qualification · Insurance · Interview · Healing session · Join. So we do
// NOT re-ask "what do you do?" — we REFLECT BACK what they already told us
// (Redux state.user: userData / modalitiesData / insurancesData) and pre-fill
// everything from it. Onboarding only adds the EXPRESSIVE layer the
// application never captured: a photo, their voice (tagline), the first
// showcase tiles.
// ════════════════════════════════════════════════════════════
const ob_img = (id,w,h)=>`https://images.unsplash.com/photo-${id}?w=${w||600}&h=${h||600}&fit=crop`;

// ── What the vetted application already holds (the pre-saved choices) ──
// userData fields: firstName, lastName, country, city, healingExperience, status…
// each modality (creator.review of the application): modality.name, subModality,
// teacherName (who/where they trained), modalityPracticingYears, country,
// certificate, verificationStatus (PENDING/VERIFIED/NOT_VERIFIED → Awaiting/Approved/Attention).
// insurance: insuranceName, policyNumber, policyExpiryDate, modalityIds (coverage).
const OB_APPLICATION = {
  firstName:'Amara', lastName:'Okonkwo', city:'Lisbon', country:'Portugal',
  healingExperience:'8', status:'APPROVED', avatar: ob_img('1573497019940-1c28c88b4f3e',160,160),
  // 1–5 verified modalities, as the application captured them
  modalities:[
    { id:'m1', name:'Sound healing', sub:'Gong & singing bowls', teacher:'The Sound Therapy Academy', years:'8', cert:'sound-therapy-diploma.pdf', status:'VERIFIED', glyph:'sound', accent:'session' },
    { id:'m2', name:'Breathwork', sub:'Conscious connected breath', teacher:'Alchemy of Breath', years:'5', cert:'breathwork-cert-2021.pdf', status:'VERIFIED', glyph:'breath', accent:'session' },
    { id:'m3', name:'Meditation', sub:'Yoga nidra & rest', teacher:'Self-taught', years:'6', cert:null, status:'VERIFIED', glyph:'mind', accent:'course' },
  ],
  insurance:{ provider:'Balens Ltd', policy:'BAL-77421-PH', expiry:'14 Mar 2027', covers:'All listed modalities' },
};
const OB_STATUS_TAG = {
  VERIFIED:{ label:'Verified', cls:'ok' },
  PENDING:{ label:'Awaiting review', cls:'pending' },
  NOT_VERIFIED:{ label:'Needs attention', cls:'attn' },
};

// the modalities, grouped by the four pillars (kept for the "add another" picker)
const OB_MODALITIES = [
  { id:'breath', pillar:'Body', name:'Breathwork', line:'Breath as a way home to the body', glyph:'breath' },
  { id:'somatic', pillar:'Body', name:'Somatic & bodywork', line:'Working with what the body holds', glyph:'body' },
  { id:'sound', pillar:'Soul', name:'Sound healing', line:'Sound baths, voice, vibration', glyph:'sound' },
  { id:'meditation', pillar:'Mind', name:'Meditation & mindfulness', line:'Stillness, attention, presence', glyph:'mind' },
  { id:'therapy', pillar:'Mind', name:'Talk therapy & counselling', line:'Held conversation, over time', glyph:'talk' },
  { id:'energy', pillar:'Soul', name:'Energy & reiki', line:'Subtle energy, restoration', glyph:'energy' },
  { id:'yoga', pillar:'Body', name:'Yoga & movement', line:'Moving meditation, embodiment', glyph:'yoga' },
  { id:'coaching', pillar:'Heart', name:'Coaching & guidance', line:'Walking alongside a change', glyph:'heart' },
];

// the tagline, pre-built from their REAL primary modality + city + years
const OB_TAGLINE = (app)=>{
  const m = app.modalities[0];
  return `${m.name} & ${app.modalities[1]?app.modalities[1].name.toLowerCase():'breathwork'} for deep rest — ${app.city}, ${app.healingExperience} years`;
};

// starter tiles derived from their ACTUAL verified modalities
const OB_STARTERS = (app)=>{
  const m0 = app.modalities[0];
  return [
    { id:'st1', kind:'session', t:`Your signature ${m0.name.toLowerCase()} session`, s:'A 1:1 — the heart of your practice', cover:ob_img('1591291621164-2c6367723315') },
    { id:'st2', kind:'audio', t:'A free guided taster', s:`A short ${m0.name.toLowerCase()} people can try`, cover:ob_img('1470770841072-f978cf4d019e') },
    { id:'st3', kind:'video', t:'A short intro — who you are', s:'Let people meet you', cover:ob_img('1499209974431-9dddcece7f88') },
    { id:'st4', kind:'photo', t:'You, in your space', s:'A photo of where you hold', cover:ob_img('1518609878373-06d740f60d8b') },
  ];
};
const OB_COVER = ob_img('1591291621164-2c6367723315');

Object.assign(window, { ob_img, OB_APPLICATION, OB_STATUS_TAG, OB_MODALITIES, OB_TAGLINE, OB_STARTERS, OB_COVER });
