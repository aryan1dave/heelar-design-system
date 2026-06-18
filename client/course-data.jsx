/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Course detail page (data, icons, demo content)
// Self-paced 8-week somatic course. Eira Lindqvist, Stockholm.
// Accent: purple #462E8A. Pillar: Body. Level: Some practice.
// ════════════════════════════════════════════════════════════

const { useState: useCPS, useMemo: useCPM, useEffect: useCPE, useRef: useCPR } = React;

const CIco = {
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  arrRsm: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrL:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 19l-7-7 7-7"/></svg>,
  search: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  more:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>,
  share:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  bookmark:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  clock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  layers: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
  level:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 18h4M3 12h10M3 6h16"/></svg>,
  certificate:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/></svg>,
  video:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  audio:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12h2l3-6 4 12 3-9 3 6h3"/></svg>,
  text:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5h16M4 10h16M4 15h10M4 20h12"/></svg>,
  live:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3"/><path d="M5 12a7 7 0 0 1 14 0M2 12a10 10 0 0 1 20 0"/></svg>,
  practice:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2a3 3 0 0 0-3 3v6h6V5a3 3 0 0 0-3-3zM5 22h14M8 22v-7M16 22v-7M8 15h8"/></svg>,
  lock:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  play:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  check:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 6 9 17 4 12"/></svg>,
  shield: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  envelope:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>,
  chev:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="6 9 12 15 18 9"/></svg>,
  refresh:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
  close:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  gallery:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  starN:  (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner, #ffffff)"/></svg>,
  starS:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starH:  (p={}) => <svg viewBox="0 0 24 24" {...p}><defs><linearGradient id="csH"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="currentColor" stopOpacity="0.25"/></linearGradient></defs><path fill="url(#csH)" d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starE:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.25" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
};

const CRatingStars = ({ value }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) stars.push(<CIco.starS key={i} />);
    else if (value >= i - 0.5) stars.push(<CIco.starH key={i} />);
    else stars.push(<CIco.starE key={i} />);
  }
  return <span className="rep-stars">{stars}</span>;
};

const EIRA = {
  name: "Eira Lindqvist",
  where: "Stockholm",
  modality: "Somatic teacher",
  bio: "Eira teaches the body as a slow daily intelligence — what it asks for, what it refuses, what it remembers from before. She has worked one-to-one for eleven years, in studios in Stockholm and online, with people coming back to themselves after long stretches of being elsewhere.",
  rating: 4.9,
  reviews: 287,
  followers: 4120,
  portrait: "https://i.pravatar.cc/440?img=23",
};

const COURSE = {
  pillar: "Body",
  title: { lead: "The body before the breath —", tail: "eight weeks back into yourself" },
  tagline: "A self-paced course in coming home to the body — its appetites, its tirednesses, its small daily intelligences. Eighteen lessons across four modules, two free to try before you enrol.",
  intent: "We are most of us living a few inches above our own bodies. Not from a lack of care — from a lack of practice. This course is eight weeks of small, daily-doable returns. *The body remembers; you just have to give it the time of day.*",
  tags: ["Somatic", "Self-paced", "Daily practice", "Beginner-welcome"],
  // creator-level fields
  level: "Some practice",       // Anyone | Some practice | Deepening
  modules: 4,
  lessons: 18,
  durationHours: 5.5,
  // modules → lessons (creator's curriculum tree)
  curriculum: [
    {
      id: "m1",
      title: "Arriving in the body",
      summary: "The first return. Why we left, and what it costs.",
      lessons: [
        { id: "l11", num: "1.1", type: "video",    title: "Why we left, why we return",          duration: "9 min",  free: true },
        { id: "l12", num: "1.2", type: "audio",    title: "A first listening",                   duration: "14 min", free: false },
        { id: "l13", num: "1.3", type: "text",     title: "What \"in your body\" actually means",duration: "6 min read", free: false },
        { id: "l14", num: "1.4", type: "practice", title: "Where in your day you've been gone",  duration: "5 min",  free: false },
        { id: "l15", num: "1.5", type: "live",     title: "Welcome circle — meet Eira",          duration: "60 min", free: false },
      ],
    },
    {
      id: "m2",
      title: "Listening to what's there",
      summary: "Sensation before story. Slowing what's loud, hearing what's quiet.",
      lessons: [
        { id: "l21", num: "2.1", type: "video",    title: "Hunger, fatigue, and the bell of attention", duration: "12 min", free: false },
        { id: "l22", num: "2.2", type: "audio",    title: "The five-breath check-in",                    duration: "8 min",  free: false },
        { id: "l23", num: "2.3", type: "text",     title: "On not labelling sensation",                  duration: "5 min read", free: false },
        { id: "l24", num: "2.4", type: "audio",    title: "A morning practice",                          duration: "18 min", free: true },
        { id: "l25", num: "2.5", type: "practice", title: "The body's small refusals",                   duration: "5 min",  free: false },
      ],
    },
    {
      id: "m3",
      title: "Daily-doable returns",
      summary: "How to weave this into a day that won't slow down for you.",
      lessons: [
        { id: "l31", num: "3.1", type: "video",    title: "Re-arriving at meals",          duration: "11 min", free: false },
        { id: "l32", num: "3.2", type: "audio",    title: "A walking practice",            duration: "15 min", free: false },
        { id: "l33", num: "3.3", type: "text",     title: "Tiredness as information",      duration: "6 min read", free: false },
        { id: "l34", num: "3.4", type: "live",     title: "The middle-week check-in",      duration: "60 min", free: false },
      ],
    },
    {
      id: "m4",
      title: "Carrying it forward",
      summary: "What to do when you forget. How the practice keeps holding.",
      lessons: [
        { id: "l41", num: "4.1", type: "video",    title: "What to do when you forget",           duration: "8 min",  free: false },
        { id: "l42", num: "4.2", type: "audio",    title: "The longer practice",                  duration: "22 min", free: false },
        { id: "l43", num: "4.3", type: "text",     title: "A pocket reminder",                    duration: "4 min read", free: false },
        { id: "l44", num: "4.4", type: "live",     title: "Closing — what you're taking with you",duration: "60 min", free: false },
      ],
    },
  ],
  freePreviews: [
    { lessonId: "l11", moduleIdx: 0, lessonIdx: 0 },
    { lessonId: "l24", moduleIdx: 1, lessonIdx: 3 },
  ],
  expectations: [
    "By the end you'll have a daily practice you can return to — three minutes or thirty, on the days you have neither time nor permission",
    "Each module builds gently on the last — no prerequisites needed",
    "Two of the lessons are free to try before you enrol — Eira recommends starting there",
  ],
  // drip & access
  dripMode: "all", // all | sequential | time
  // pricing
  price: 240,
  currency: "GBP",
  currencySymbol: "£",
  paymentPlans: [
    { id: "once",     label: "Once",       sub: "Pay in full",          total: 240, perInstall: 240, installs: 1 },
    { id: "three",    label: "3 monthly",  sub: "Spread over 3 months", total: 246, perInstall: 82,  installs: 3 },
    { id: "six",      label: "6 monthly",  sub: "Spread over 6 months", total: 252, perInstall: 42,  installs: 6 },
  ],
  cancelWindow: "7 days",
  refund: "full",
  // credential
  credential: {
    on: true,
    name: "Heelar verified · The body before the breath",
    description: "Complete every lesson and the final reflection, and Eira sends a verifiable Heelar credential — a record of the work, not a grade.",
  },
  // welcome cadence (post-enrol emails)
  cadence: [
    { day: 0,  label: "Day 0",  text: "A welcome from Eira, your room link, and the first lesson unlocked" },
    { day: 3,  label: "Day 3",  text: "A small settling-in — what to notice in week one" },
    { day: 14, label: "Day 14", text: "A check-in note halfway through" },
    { day: 60, label: "Day 60", text: "A return note two months after the last lesson" },
  ],
  // reviews
  reactions: [
    {
      text: "I've taken three courses like this before. None of them stayed. Eira's did. Six months later I'm still doing the morning practice. The lessons are short, slow, and never feel like homework.",
      name: "Sara", where: "London", hour: "completed eight weeks ago", when: "six months ago", rating: 5, featured: true,
    },
    { text: "I expected it to feel like school. It felt like a long letter from someone who knew me.", name: "Lucas", where: "Berlin", hour: "in module three", when: "two weeks ago", rating: 5 },
    { text: "The two free lessons were already worth the price. The eighteen others have been a gift.", name: "Asha", where: "Mumbai", hour: "completed", when: "three months ago", rating: 5 },
    { text: "Eira holds attention like a slow tide. The course holds it the same way.", name: "Theo", where: "Brooklyn", hour: "in module two", when: "a month ago", rating: 5 },
  ],
  // gallery
  gallery: [
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1400",
    "https://images.unsplash.com/photo-1545389336-cf090694435e?w=900",
    "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900",
    "https://images.unsplash.com/photo-1531686264889-56fdcabd163f?w=900",
    "https://images.unsplash.com/photo-1480497490787-505ec076689f?w=900",
  ],
  // description prose
  description: [
    "This course is built for the body that has been kept waiting. Eighteen lessons, four short modules, paced so a busy week can still hold them. Most lessons sit between five and fifteen minutes; a handful of audio practices sit a little longer.",
    "Eira guides the whole arc — three live calls along the way, the rest pre-recorded so you can return to them in your own time. Nothing is graded. There is no exam. The point is the practice, and the practice is what you do when no one is watching.",
    "If you've never done somatic work before, this is a gentle door. If you have, you'll recognize the lineage — the slow, attentive kind, with daily-doable returns instead of weekend intensives.",
  ],
  descriptionShort: "An eight-week, self-paced return to the body. *Two free lessons. Three live calls. Eighteen lessons in total.*",
  pullQuote: "The body remembers; you just have to give it the time of day.",
};

window.COURSE = COURSE;
window.EIRA = EIRA;
window.CIco = CIco;
window.CRatingStars = CRatingStars;
