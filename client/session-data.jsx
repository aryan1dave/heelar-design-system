/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Session detail page (data, icons, demo content)
// All sessions are ONLINE. Aaron Quinn, Ubud.
// ════════════════════════════════════════════════════════════

const { useState: useSS, useMemo: useSM, useEffect: useSE, useRef: useSR } = React;

const SIco = {
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  arrRsm: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrL:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 19l-7-7 7-7"/></svg>,
  search: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  more:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>,
  share:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  bookmark:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  clock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  person: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  video:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  mic:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>,
  hangup: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M21 13.5c0 .4-.2.8-.6 1l-2.2 1.1c-.6.3-1.4.1-1.8-.4l-1.7-2.4c-.3-.4-.4-1-.1-1.5l.8-1.4c-2-1.2-4.3-1.2-6.4 0l.8 1.4c.3.5.2 1.1-.1 1.5l-1.7 2.4c-.4.5-1.2.7-1.8.4L3 13.6c-.4-.2-.6-.6-.6-1 0-3 4.4-5.5 9.8-5.5s9.8 2.5 9.8 5.5z"/></svg>,
  globe:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"/></svg>,
  language:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>,
  check:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 6 9 17 4 12"/></svg>,
  shield: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  notes:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="14" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>,
  envelope:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>,
  recordOff:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  starN:  (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner, #ffffff)"/></svg>,
  starS:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starH:  (p={}) => <svg viewBox="0 0 24 24" {...p}><defs><linearGradient id="ssH"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="currentColor" stopOpacity="0.25"/></linearGradient></defs><path fill="url(#ssH)" d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starE:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.25" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  gallery:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  play:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  calendar:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  heart:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  arriving:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" opacity="0.5"/><circle cx="12" cy="12" r="11" opacity="0.25"/></svg>,
  breath: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 12c3-5 7-5 10 0s7 5 10 0"/><path d="M2 16c3-3 7-3 10 0s7 3 10 0" opacity="0.55"/></svg>,
  ashtanga:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="5" r="2"/><path d="M9 11l3-3 3 3M12 8v8M8 21l4-5 4 5"/></svg>,
  stillness:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2a3 3 0 0 0-3 3v6h6V5a3 3 0 0 0-3-3zM3 18c0-2 4-2 4-2s4 0 4-3-4-3-4-3M21 18c0-2-4-2-4-2s-4 0-4-3 4-3 4-3M5 22h14"/></svg>,
  close:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
};

const SRatingStars = ({ value }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) stars.push(<SIco.starS key={i} />);
    else if (value >= i - 0.5) stars.push(<SIco.starH key={i} />);
    else stars.push(<SIco.starE key={i} />);
  }
  return <span className="rep-stars">{stars}</span>;
};

// ─── practitioner ───
const AARON = {
  name: "Aaron Quinn",
  where: "Ubud, Bali",
  timezone: "WITA · UTC+8",
  modality: "Yoga & breathwork teacher",
  modalitiesLine: "Ashtanga · pranayama · trauma-informed breath",
  bio: "Aaron teaches ashtanga and breath as a single conversation with the nervous system — the way a slow exhale tells the body it can stop bracing. He's taught for fifteen years; the last six from his shala in Ubud. He works online with people across most time zones.",
  rating: 4.9,
  reviews: 218,
  followers: 2840,
  portrait: "https://i.pravatar.cc/440?img=12",
};

// ─── session ───
const SESSION = {
  pillar: "Body",
  title: { lead: "First-light breath &", tail: "ashtanga, one to one" },
  tagline: "A sixty-minute private session with Aaron — half breath, half slow ashtanga, all online. Best held before the day arrives at you.",
  intent: "Most people who book this hour aren't looking to *get fit*. They're looking for a way back into the body they had to leave in order to get through last week. We use breath as the door, and the ashtanga as a way to walk through it slowly. **There is nothing to perform here. Only to arrive.**",
  description: [
    "We begin with a few minutes of arrival. You'll sit, I'll sit, and we'll let the breath find its own rhythm before either of us starts talking. This isn't filler — it's the work. Most of what gets called *yoga* online skips this step, and the rest of the practice is poorer for it.",
    "From there we move into about twenty minutes of pranayama. I'll teach you two or three breath shapes depending on what your nervous system is asking for that day — sometimes box breath, sometimes nadi shodhana, sometimes a long slow extended exhale that is, mechanically, the cheapest and most effective way to tell a body the threat is over.",
    "The middle thirty minutes is a slowed-down ashtanga sequence — half-primary, modified for whatever your body is offering. We do this together, on camera, at a pace that lets you actually feel each transition. The point is not to *do the asanas correctly*. The point is to be present in the body while you're doing them.",
    "We close with three to five minutes of stillness, and a single question I'll leave you with for the rest of the day. *You don't have to answer it. You just have to carry it.*",
  ],
  expectations: [
    "We'll spend the first few minutes simply arriving — no demand to be ready",
    "I'll teach two or three breath shapes, chosen for what the day's asking",
    "Half-primary ashtanga, modified for whatever your body is offering",
    "We close with stillness, and a single question to carry into the day",
    "If anything lands hard, we stop. The work is for you, not the schedule.",
  ],
  thingsToKnow: {
    prep: {
      when: "Before",
      text: "Sleep enough the night before, if you can. Skip food or heavy coffee in the hour before — water is good. If you're working with anything in the body that's flared up, send me a line on the intake form so I can shape the hour around it.",
    },
    bring: {
      when: "Have nearby",
      text: "A mat or rug, a blanket, a glass of water, and somewhere quiet you won't be interrupted for an hour. Headphones help if your room echoes. Bare feet are best; loose clothes too.",
    },
    aftercare: {
      when: "After",
      text: "Move slowly back into the day. No screens for ten minutes if you can. Most people are tired in a good way for an hour or two afterwards — let it settle. Drink water. I'll send a short morning-after note tomorrow.",
    },
  },
  duration: 60,
  shape: "1:1",
  modality: "online",
  level: "Anyone",
  languages: "English & Bahasa Indonesia",
  // Care touches
  intakeForm: { name: "Aaron's intake — a few short questions", on: true },
  consentForm: { name: "Heelar standard consent (signed once)", on: true },
  recording: { on: false },
  postNote: { on: true, name: "A morning-after note from Aaron" },
  // Exchange
  price: 75,
  currency: "GBP",
  currencySymbol: "£",
  freeFirst: true,
  cancelWindow: "24 hours",
  cancelRefund: "full",
  noShow: "50%",
  // Reviews
  reviewQuote: "I came in tight as a wire and left as if I'd been laid in shade. Aaron pays a kind of attention that is rare. He didn't try to fix anything — he just made it possible for the body to remember it could let go.",
  reviewAttr: "Mira, after her third hour",
  // Gallery — 6 images (creator provides up to 6)
  gallery: [
    "https://images.unsplash.com/photo-1545389336-cf090694435e?w=1200", // Aaron leading on mat
    "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=900",   // Sunlit mat
    "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=900",   // Hands in mudra
    "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=900",   // Ubud green
    "https://images.unsplash.com/photo-1554188248-986adbb73be4?w=900",     // Quiet space
    "https://images.unsplash.com/photo-1591291621164-2c6367723315?w=900",     // Breath / chest
  ],
};

SESSION.reactions = [
  {
    text: "I came in tight as a wire and left as if I'd been laid in shade. Aaron pays a kind of attention that is rare. He didn't try to fix anything — he just made it possible for the body to remember it could let go.",
    name: "Mira",
    where: "London",
    hour: "third hour with Aaron",
    when: "two weeks ago",
    rating: 5,
    featured: true,
  },
  {
    text: "I have never been told to breathe and actually believed I knew how to.",
    name: "James",
    where: "Sydney",
    hour: "first hour",
    when: "a month ago",
    rating: 5,
  },
  {
    text: "The hour ended and I just sat in the chair for ten minutes. In a good way.",
    name: "Priya",
    where: "Berlin",
    hour: "second hour",
    when: "three weeks ago",
    rating: 5,
  },
  {
    text: "Aaron is the rarest kind of teacher. Pays a quiet kind of attention without ever making it about himself.",
    name: "Søren",
    where: "Copenhagen",
    hour: "sixth hour",
    when: "five weeks ago",
    rating: 5,
  },
];

SESSION.movements = [
  { start: 0,  end: 5,  mins: "00 — 05", name: "Arriving",      desc: "We sit. The breath finds its own rhythm before either of us talks. You don't have to be ready when we begin — we use the first minutes to arrive.", icon: "arriving" },
  { start: 5,  end: 25, mins: "05 — 25", name: "Pranayama",     desc: "Two or three breath shapes, chosen for what the day's asking. Mostly extended exhale work — the cheapest, most direct way to tell the body the threat is over.", icon: "breath" },
  { start: 25, end: 55, mins: "25 — 55", name: "Slow ashtanga", desc: "Half-primary, on camera together, at a pace that lets you feel each transition. The point is not to do the asanas correctly — the point is to be present in the body while you're doing them.", icon: "ashtanga" },
  { start: 55, end: 60, mins: "55 — 60", name: "Stillness",     desc: "And a single question to carry into the rest of the day. You don't have to answer it. You just have to carry it.", icon: "stillness" },
];

SESSION.tags = ["Ashtanga", "Pranayama", "Breathwork", "Slow practice", "Trauma-informed"];

SESSION.descriptionShort = "Half breath, half slow ashtanga, all online. There is nothing to perform — only to arrive. *Aaron will shape the hour around whatever you bring to it.*";

SESSION.themedDescription = [
  {
    heading: "What this hour is for",
    body: "Most people who book this hour aren't looking to get fit. They're looking for a way back into the body they had to leave in order to get through last week. We use breath as the door, and ashtanga as a way to walk through it slowly.",
  },
  {
    heading: "How we begin",
    body: "The first few minutes are arrival. You sit, I sit, and we let the breath find its own rhythm before either of us starts talking. There is no demand to be ready when we begin — the work starts wherever the body actually is.",
  },
  {
    heading: "Why slowness",
    body: "Most online yoga skips the pace at which the nervous system can integrate. We do half-primary at a pace that lets you feel each transition. The point is not to do the asanas correctly — it is to be present in the body while you're doing them.",
  },
  {
    heading: "What you'll leave with",
    body: "Three or four breath shapes you can return to on your own. A single question to carry into the rest of the day. And — if it lands — the felt sense that the body remembered how to set things down.",
  },
];

SESSION.descriptionLead = SESSION.intent;

// — voice sample data —
SESSION.voiceSample = {
  durationSec: 23,
  // pseudo-random stable waveform, 48 bars
  waveform: Array.from({ length: 48 }, (_, i) => {
    const seeded = (n) => { const x = Math.sin(n * 1.7) * 10000; return x - Math.floor(x); };
    const pos = i / 47;
    const env = 0.35 + 0.50 * Math.sin(pos * Math.PI);
    const noise = seeded(i + 11) * 0.40 - 0.20;
    return Math.max(0.18, Math.min(0.96, env + noise));
  }),
  caption: "A breath cue Aaron uses in the first five minutes of every hour — to give the body permission to set down whatever it walked in carrying.",
  tag: "Aaron's voice",
};

// — is this for me (three card honesty) —
SESSION.fitness = {
  yes: {
    tag: "Most people who come",
    title: "Want a way back into <em>the body they had to leave</em>",
    items: [
      "Sleeping badly, bracing through the days",
      "Tried yoga before, found the volume too high",
      "Returning to practice after a long stretch away",
    ],
  },
  no: {
    tag: "Maybe not yet",
    title: "Aaron is a teacher with care, <em>not a trauma therapist</em>",
    items: [
      "If you're in acute crisis — see a clinician first",
      "If you want a hard workout, this isn't that hour",
      "If you need prescription-style fixes, try Aaron's longer arc",
    ],
  },
  ready: {
    tag: "What helps it land",
    title: "Bring <em>curiosity</em>, not goals",
    items: [
      "A quiet hour, undisturbed, with bare feet",
      "The willingness to feel a little before feeling better",
      "Aaron will shape the practice to whatever you bring",
    ],
  },
};

// — what arrives in your inbox —
SESSION.arrives = {
  cal: {
    day: "Tue",
    date: "28",
    title: "First-light breath & ashtanga, with Aaron",
    rows: [
      { ic: "clock", text: "8:30 — 9:30", em: "your local time" },
      { ic: "video", text: "Heelar's room", em: "private link" },
    ],
    desc: "A real calendar invite, with the room link inside. <em>Lands within a minute of booking.</em>",
  },
  form: {
    questions: [
      { eyebrow: "Q1", text: "What's been most present for you this week — in the body or in life?" },
      { eyebrow: "Q2", text: "Anything that's flared up physically? (Aaron will modify around it.)" },
      { eyebrow: "Q3", text: "If you wanted to take just one thing away, what would it be?" },
    ],
    desc: "Five short questions, optional. <em>Aaron reads ahead so the hour can shape itself around you.</em>",
  },
  note: {
    from: "Aaron",
    subject: "A small thing from this morning",
    preview: "Most of you, when you finally let the shoulders come down, will find a thought waiting underneath. Let it be there for a moment without trying to solve it. That's the practice.",
    desc: "A short letter the day after. <em>A single thing to carry. It's never long.</em>",
  },
};

// — FAQ —
SESSION.faq = [
  {
    q: "I've never done ashtanga — am I going to be lost?",
    a: "No. The hour is built for one person at a time — yours. <em>If you've never set foot on a mat, we start there.</em> Aaron will name and modify every transition. Years of practice don't help you here as much as the willingness to slow down does.",
  },
  {
    q: "What if I cry mid-practice?",
    a: "It happens, fairly often actually. <em>The body holds things that don't always have words.</em> Aaron will pause if you want, or carry on quietly if you'd rather not stop. Either is fine. Neither is anything to feel strange about.",
  },
  {
    q: "I'm working with a tight hip / knee / shoulder — can he modify?",
    a: "Always. Send a line on the intake form so Aaron knows ahead. <em>The hour adapts to your body, never the other way around.</em>",
  },
  {
    q: "What if my internet drops?",
    a: "We try once to reconnect, and if it doesn't hold, Aaron rebooks you within the week — <em>no charge.</em> It's happened maybe four times in two years; we plan for it.",
  },
  {
    q: "Will I have to talk about my life?",
    a: "Only what helps the practice. <em>This isn't talk therapy.</em> A few minutes at the top to see what the body's bringing, then we move. You'll talk as much or as little as feels right.",
  },
];

// — exchange (pricing breakdown) —
SESSION.exchange = {
  rows: [
    { icon: "clock", label: "The hour with Aaron", em: null, val: SESSION.currencySymbol + SESSION.price + ".00" },
    { icon: "notes", label: "Short intake", em: "Aaron reads ahead", val: "included" },
    { icon: "video", label: "Heelar's room", em: "no extra app", val: "included" },
    { icon: "envelope", label: "Morning-after note", em: "in Aaron's voice", val: "included" },
    { icon: "shield", label: "Standard care + consent", em: null, val: "included" },
    { icon: "recordOff", label: "No recording", em: "by Aaron's choice", val: "included" },
  ],
  total: SESSION.currencySymbol + SESSION.price,
  promises: [
    { icon: "heart", title: "If it doesn't land", text: "<em>We'll refund or rebook with another practitioner</em> — whichever you'd rather. The first hour with Aaron is on him; if it isn't the right fit, you owe nothing." },
    { icon: "calendar", title: "Cancel up to 24 hours before", text: "Full refund. Inside that window, the hour is already held for you. <em>First-time forgiveness</em> — Aaron knows the morning runs away from you sometimes." },
    { icon: "shield", title: "Aaron has practiced for fifteen years", text: "Six of them on Heelar — <em>218 hours held, no complaints</em>. Verified by us, trained in the Mysore tradition." },
  ],
};

window.SESSION = SESSION;
window.AARON = AARON;
window.SIco = SIco;
window.SRatingStars = SRatingStars;
