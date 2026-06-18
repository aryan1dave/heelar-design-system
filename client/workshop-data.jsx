/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Workshop detail page (data, icons, demo content)
// Online application-based group workshop. Yara Halabi.
// ════════════════════════════════════════════════════════════

const { useState: useWPS, useMemo: useWPM, useEffect: useWPE, useRef: useWPR } = React;

const WIco = {
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  arrRsm: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrL:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 19l-7-7 7-7"/></svg>,
  search: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  more:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>,
  share:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  bookmark:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  clock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  group:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>,
  video:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  mic:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>,
  hangup: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M21 13.5c0 .4-.2.8-.6 1l-2.2 1.1c-.6.3-1.4.1-1.8-.4l-1.7-2.4c-.3-.4-.4-1-.1-1.5l.8-1.4c-2-1.2-4.3-1.2-6.4 0l.8 1.4c.3.5.2 1.1-.1 1.5l-1.7 2.4c-.4.5-1.2.7-1.8.4L3 13.6c-.4-.2-.6-.6-.6-1 0-3 4.4-5.5 9.8-5.5s9.8 2.5 9.8 5.5z"/></svg>,
  globe:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"/></svg>,
  language:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>,
  check:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 6 9 17 4 12"/></svg>,
  shield: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  notes:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="14" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>,
  envelope:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>,
  download:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  recordOff:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  heart:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  calendar:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  starN:  (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner, #ffffff)"/></svg>,
  starS:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starH:  (p={}) => <svg viewBox="0 0 24 24" {...p}><defs><linearGradient id="wsH"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="currentColor" stopOpacity="0.25"/></linearGradient></defs><path fill="url(#wsH)" d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starE:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.25" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  gallery:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  play:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  close:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  arriving:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" opacity="0.5"/><circle cx="12" cy="12" r="11" opacity="0.25"/></svg>,
  breath: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 12c3-5 7-5 10 0s7 5 10 0"/><path d="M2 16c3-3 7-3 10 0s7 3 10 0" opacity="0.55"/></svg>,
  body:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="5" r="2"/><path d="M9 11l3-3 3 3M12 8v8M8 21l4-5 4 5"/></svg>,
  stillness:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2a3 3 0 0 0-3 3v6h6V5a3 3 0 0 0-3-3zM3 18c0-2 4-2 4-2s4 0 4-3-4-3-4-3M21 18c0-2-4-2-4-2s-4 0-4-3 4-3 4-3M5 22h14"/></svg>,
};

const WRatingStars = ({ value }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) stars.push(<WIco.starS key={i} />);
    else if (value >= i - 0.5) stars.push(<WIco.starH key={i} />);
    else stars.push(<WIco.starE key={i} />);
  }
  return <span className="rep-stars">{stars}</span>;
};

// ─── practitioner ───
const YARA = {
  name: "Yara Halabi",
  where: "Cairo",
  timezone: "EET · UTC+2",
  modality: "Somatic grief practitioner",
  modalitiesLine: "Somatic experiencing · grief work · attachment-informed",
  bio: "Yara holds quiet rooms for grief that doesn't have language yet — the slow kind, the kind that arrives in waves months after the loss. She trained in Somatic Experiencing under Peter Levine's lineage, and has held this work in Cairo and online for nine years.",
  rating: 4.9,
  reviews: 184,
  followers: 1620,
  portrait: "https://i.pravatar.cc/440?img=49",
};

// ─── workshop ───
const WORKSHOP = {
  pillar: "Heart",
  title: { lead: "Returning to the body", tail: "after loss" },
  tagline: "A two-hour evening workshop for grief that doesn't have language yet. Held online, in a small room of fourteen, by application.",
  intent: "Grief lives in the body before it lives in words. This evening is for the slow grief — the kind that arrives in waves long after the world has moved on. *We don't process anything here. We just spend two hours letting the body know it's allowed to be where it is.*",
  tags: ["Somatic", "Grief work", "Group practice", "Trauma-informed", "Applied"],
  // event
  date: "Wednesday, 12 March",
  startTime: "19:00",
  endTime: "21:00",
  durationLabel: "2 hours",
  durationMin: 120,
  modality: "online",
  capacity: 14,
  seatsRemaining: 5,
  // agenda — the workshop's run-of-show, replaces session's "movements"
  agenda: [
    { mins: 15, label: "00 — 15", title: "Arriving, settling, breath", note: "Names if you want, or not. We open quietly." },
    { mins: 25, label: "15 — 40", title: "Tracking sensation, not story", note: "An introduction to noticing what's in the body without explaining it." },
    { mins: 50, label: "40 — 1h 30", title: "Held silence, breath, and small movement", note: "The longest section. We move slowly, together, with frequent rests." },
    { mins: 20, label: "1h 30 — 1h 50", title: "Pendulating — coming back gently", note: "How the body returns to safety without bypassing what came up." },
    { mins: 10, label: "1h 50 — 2h", title: "Closing words, what to carry", note: "Brief, in your own time. Yara closes with a single question." },
  ],
  expectations: [
    "Arrive ten minutes early to settle into the room",
    "All practice is invitational — nothing is required",
    "Yara holds the room; she doesn't direct it",
    "You will not be asked to share more than feels right",
    "If anything lands hard, you can step back, off-camera",
  ],
  thingsToKnow: {
    prep: { when: "Before", text: "Eat lightly an hour before. Find a place you won't be interrupted for two hours. A blanket nearby. Tissues, if you'd like — many people find they appear unexpectedly." },
    bring: { when: "Have nearby", text: "A glass of water. A journal if you keep one, though writing is optional. A blanket. Bare feet. Soft, quiet clothes." },
    aftercare: { when: "After", text: "Don't drive immediately. No social engagements that evening if you can avoid it. Yara will send a short note the morning after with one thing to carry. Reach out if you need a follow-up hour." },
  },
  // care
  preEventEmail: { on: true, name: "Workshop welcome — what to expect" },
  intakeForm: { on: true, name: "A short application — five questions" },
  recording: { on: false },
  postEventRecap: { on: true, name: "A morning-after note from Yara" },
  worksheet: { on: true, name: "A small grief-pacing worksheet, optional, to download" },
  // enrollment
  enrollMode: "application", // open | application | invite
  applicationQuestions: [
    { q: "What's drawn you to this evening?", placeholder: "A line or two." },
    { q: "Is there a loss you're holding right now? Yara will hold this in confidence — share what you'd like.", placeholder: "Optional." },
    { q: "Anything physical Yara should know about — a knee, a back, anything that affects how you sit or move?", placeholder: "Optional." },
    { q: "Have you done somatic work before?", placeholder: "Either way is welcome." },
    { q: "How did you hear about this workshop?", placeholder: "Optional." },
  ],
  waitlist: true,
  tier: "free",
  // exchange
  price: 42,
  currency: "GBP",
  currencySymbol: "£",
  cancelWindow: "48 hours",
  cancelRefund: "full",
  noShow: "Forgiven, first time",
  scholarshipSlots: 2,
  scholarshipFilled: 1,
  // reviews
  reactions: [
    {
      text: "I came in expecting to talk about loss. Instead I spent two hours noticing the way my chest had been holding something I didn't even know was there. Yara is the rarest kind of facilitator — she made the room safe enough to let it come up.",
      name: "Sara", where: "London", hour: "second workshop with Yara", when: "a month ago", rating: 5, featured: true,
    },
    { text: "I cried for fifteen minutes and Yara never made it a thing. That mattered.", name: "David", where: "Berlin", hour: "first workshop", when: "two weeks ago", rating: 5 },
    { text: "I felt held in a way I haven't online before. The fourteen of us became a small kindness for each other.", name: "Lina", where: "Beirut", hour: "third workshop", when: "five weeks ago", rating: 5 },
    { text: "Yara holds a kind of attention that is medicinal. She is rare.", name: "Amaya", where: "São Paulo", hour: "fifth workshop", when: "two months ago", rating: 5 },
  ],
  // gallery
  gallery: [
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1400", // soft candle / quiet room
    "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900", // window light
    "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=900", // sunlit space
    "https://images.unsplash.com/photo-1531686264889-56fdcabd163f?w=900", // hand near tea
    "https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?w=900", // open journal
    "https://images.unsplash.com/photo-1480497490787-505ec076689f?w=900", // dappled window
  ],
  // a single line pulled from intent, used as left-column pull-quote
  pullQuote: "Grief lives in the body before it lives in words.",
  // description prose — the workshop creator's "description" field
  description: [
    "This evening is not for processing grief into stories. It is two hours of slow attention — the kind grief actually responds to, in the experience of the people I sit with. We work in a small room of fourteen because grief is privately felt but collectively held.",
    "I guide everything; you don't have to speak unless you want to. We track sensation in the body, not story. We don't fix each other, we don't ask each other to narrate. We just sit, and breathe, and let what's already there be there for a little while.",
    "If you've never done somatic work before, this is a gentle door. If you have, you'll recognize the lineage — Peter Levine's, held with the room and slow pace I've found grief asks for.",
  ],
  // description (themed)
  themedDescription: [
    { heading: "What this evening is for", body: "This is not a grief-processing workshop. It is a slow two hours, in a small room of fourteen, for the kind of grief that lives in the body before it lives in words — the grief that arrives in waves, sometimes months after the world has moved on." },
    { heading: "How we begin", body: "We open quietly. Names if you want, or not. Yara guides a short settling — body in chair, feet on floor, breath finding its own rhythm. There is no demand to be ready. The work begins where you actually are." },
    { heading: "Why a group", body: "Grief is privately felt, but it is also collectively held — by friends, by rooms, by other people doing the same noticing alongside you. Fourteen is small enough that no one disappears, large enough that you are not alone with your own attention." },
    { heading: "What you'll leave with", body: "A felt sense that the body remembered how to be where it is. A short morning-after note from Yara with one thing to carry. And — sometimes — the willingness to come back another time." },
  ],
  descriptionShort: "A two-hour evening, slow and small, for the grief that doesn't have language yet. *Yara holds the room. You don't need to be ready.*",
  movements: [
    { mins: "00 — 15", name: "Arriving", desc: "Names if you want. Yara guides a short settling. There's no demand to be ready.", icon: "arriving" },
    { mins: "15 — 40", name: "Tracking sensation", desc: "Noticing what's in the body without explaining it. We don't process; we attend.", icon: "breath" },
    { mins: "40 — 1h 30", name: "Held silence", desc: "The longest section. Breath, small movement, frequent rests, together in quiet.", icon: "body" },
    { mins: "1h 30 — 1h 50", name: "Pendulating", desc: "Coming back gently. The body returns to safety without bypassing what came up.", icon: "arriving" },
    { mins: "1h 50 — 2h", name: "Closing", desc: "A single question from Yara. Brief. In your own time.", icon: "stillness" },
  ],
};

// flatten movements to fit timeline geometry (start/end minutes)
let cursor = 0;
WORKSHOP.movements = WORKSHOP.movements.map((m, i) => {
  const dur = WORKSHOP.agenda[i] ? WORKSHOP.agenda[i].mins : 30;
  const start = cursor;
  const end = cursor + dur;
  cursor = end;
  return { ...m, start, end };
});

window.WORKSHOP = WORKSHOP;
window.YARA = YARA;
window.WIco = WIco;
window.WRatingStars = WRatingStars;
