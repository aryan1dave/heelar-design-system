/* global React */
const { useState: useCiS, useMemo: useCiM, useEffect: useCiE, useRef: useCiR } = React;

const CiIco = {
  arrR: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  arrRsm: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrL: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 19l-7-7 7-7"/></svg>,
  search: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  more: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>,
  share: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  bookmark: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  clock: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  group: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>,
  refresh: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.5 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
  video: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  mic: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>,
  hangup: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M21 13.5c0 .4-.2.8-.6 1l-2.2 1.1c-.6.3-1.4.1-1.8-.4l-1.7-2.4c-.3-.4-.4-1-.1-1.5l.8-1.4c-2-1.2-4.3-1.2-6.4 0l.8 1.4c.3.5.2 1.1-.1 1.5l-1.7 2.4c-.4.5-1.2.7-1.8.4L3 13.6c-.4-.2-.6-.6-.6-1 0-3 4.4-5.5 9.8-5.5s9.8 2.5 9.8 5.5z"/></svg>,
  notes: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="14" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>,
  envelope: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>,
  shield: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  recordOff: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  calendar: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  language: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>,
  close: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  pause: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  play: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  gallery: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  starN: (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner, #ffffff)"/></svg>,
  starS: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starH: (p={}) => <svg viewBox="0 0 24 24" {...p}><defs><linearGradient id="csCH"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="currentColor" stopOpacity="0.25"/></linearGradient></defs><path fill="url(#csCH)" d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starE: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.25" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
};

const CiRatingStars = ({ value }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) stars.push(<CiIco.starS key={i} />);
    else if (value >= i - 0.5) stars.push(<CiIco.starH key={i} />);
    else stars.push(<CiIco.starE key={i} />);
  }
  return <span className="rep-stars">{stars}</span>;
};

const THEO = {
  name: "Theo Imoh",
  where: "Lagos",
  timezone: "WAT · UTC+1",
  modality: "Somatic community practitioner",
  bio: "Theo holds rooms where men learn to feel without performing — over years, not weekends. He trained as a somatic experiencing facilitator in Lagos and London, and has held this circle every month for the last eleven months. The same nine to fourteen men, mostly, returning.",
  rating: 4.9,
  reviews: 96,
  followers: 1240,
  portrait: "https://i.pravatar.cc/440?img=51",
};

const CIRCLE = {
  pillar: "Heart",
  title: { lead: "A men's circle on", tail: "tenderness, and what gets in the way" },
  tagline: "A monthly evening for men learning to feel without performing. Same room of fourteen, every fourth Sunday, eleven months in.",
  intent: "Most rooms for men ask them to perform something — strength, certainty, leadership, recovery. *This is not that room.* This is a room for the slower work — the kind that's only possible when the same people show up, again and again, and trust enough to soften.",
  tags: ["Men's circle", "Somatic", "Recurring", "Community", "Applied"],
  // recurring fields
  cadenceLabel: "Monthly",
  cadenceWhen: "Last Sunday, every month",
  durationLabel: "90 min",
  durationMin: 90,
  capacity: 14,
  currentMembers: 11,
  seatsOpen: 3,
  pastMeetings: 11,
  nextDate: "Sunday, 23 March",
  nextTime: "18:00 — 19:30",
  // current cohort (anonymized)
  cohort: [
    { name: "Aman",  where: "Berlin",      av: 4, since: "since June",      circles: 9 },
    { name: "Sayid", where: "Amsterdam",   av: 12, since: "since August",    circles: 7 },
    { name: "Niko",  where: "Oakland",     av: 32, since: "since October",   circles: 5 },
    { name: "Jude",  where: "Manchester",  av: 23, since: "since June",      circles: 9 },
    { name: "Caleb", where: "Cape Town",   av: 65, since: "since November",  circles: 4 },
    { name: "Ravi",  where: "Bengaluru",   av: 33, since: "since January",   circles: 2 },
    { name: "Marko", where: "Belgrade",    av: 8,  since: "since July",      circles: 8 },
    { name: "Jorge", where: "Mexico City", av: 51, since: "since August",    circles: 7 },
    { name: "Ife",   where: "Lagos",       av: 14, since: "since June",      circles: 9 },
    { name: "Pierre",where: "Montréal",    av: 60, since: "since September", circles: 6 },
    { name: "Halil", where: "Istanbul",    av: 22, since: "since October",   circles: 5 },
  ],
  // rhythm — the past + upcoming gatherings
  meetings: [
    { iso: "2024-05-26", label: "May 26",   theme: "Naming what we don't say out loud",   state: "past" },
    { iso: "2024-06-30", label: "Jun 30",   theme: "On fathers, and being one",            state: "past" },
    { iso: "2024-07-28", label: "Jul 28",   theme: "Anger that has nowhere to go",         state: "past" },
    { iso: "2024-08-25", label: "Aug 25",   theme: "Tenderness, attempted",                state: "past" },
    { iso: "2024-09-29", label: "Sep 29",   theme: "Friendships that have thinned",        state: "past" },
    { iso: "2024-10-27", label: "Oct 27",   theme: "What the body's been holding",         state: "past" },
    { iso: "2024-11-24", label: "Nov 24",   theme: "The conversations we never had",       state: "past" },
    { iso: "2024-12-29", label: "Dec 29",   theme: "Year-end, honestly",                   state: "past" },
    { iso: "2025-01-26", label: "Jan 26",   theme: "On starting again — without performance", state: "past" },
    { iso: "2025-02-23", label: "Feb 23",   theme: "Loneliness, and the friends we have",  state: "past" },
    { iso: "2025-03-23", label: "Mar 23",   theme: "What gets in the way of softening",    state: "next" },
    { iso: "2025-04-27", label: "Apr 27",   theme: "—",                                    state: "upcoming" },
    { iso: "2025-05-25", label: "May 25",   theme: "—",                                    state: "upcoming" },
  ],
  // description / themes / expectations
  description: [
    "This circle has met for eleven Sundays so far — the same nine to fourteen men, mostly, returning. The men who come are not in crisis; they are not on a journey of personal-brand transformation; they are not building a tribe. They are men who would like to feel without performing, and who have found that this is harder, mostly, than it looks.",
    "I hold the room, I don't direct it. We open with a slow somatic settling, then a single question I have been sitting with that month. From there the conversation finds its own shape. We close on time, every time, with a single line each on what we're carrying forward.",
    "There is no advice given in this room. There is no fixing. The men who come have learned over the months that the most useful thing they can offer each other is attention — patient, embodied, ordinary attention. That is the whole practice.",
  ],
  descriptionShort: "Same room of fourteen, every fourth Sunday. *Eleven months in. Three seats open this season.*",
  expectations: [
    "We meet the last Sunday of every month — same time, same room, same nine to fourteen of us",
    "All practice is invitational — silence is honoured as readily as speech",
    "What is said in the circle stays in the circle, by Theo's word and ours",
    "Cameras on, gently — off whenever you'd rather just listen",
    "No fixing, no advising — we hold each other by paying attention",
    "If life pulls you away for a month, the seat is held for you",
  ],
  thingsToKnow: {
    prep:      { when: "The day of",   text: "Eat lightly. Find a quiet hour you won't be interrupted. Theo sends a prompt the morning of the circle — sit with it for a few minutes before we begin." },
    bring:     { when: "Have nearby",  text: "A glass of water. Pen and paper, if you keep them. A door you can close. Theo asks that you join from a private space, not a coffee shop or shared room." },
    aftercare: { when: "Afterwards",   text: "Don't schedule anything for an hour after we close. Theo sends a short note in the days that follow — a line to carry into the next month." },
  },
  // care
  preEventEmail:   { on: true,  name: "Morning prompt — what's sitting with you" },
  intakeForm:      { on: true,  name: "First-time application — a short note to Theo" },
  recording:       { on: false },
  postEventRecap:  { on: true,  name: "A short note after every circle" },
  worksheet:       { on: false },
  // enrollment
  enrollMode: "application",
  applicationQuestions: [
    { q: "What brings you to this room, right now?",                        placeholder: "A few lines, in your own words." },
    { q: "What does \"learning to feel without performing\" land as, for you?", placeholder: "Optional." },
    { q: "Have you sat in circle work before? Either is welcome.",          placeholder: "Optional." },
    { q: "Is there anything Theo should know — bereavement, separation, anything tender?", placeholder: "Held in confidence." },
    { q: "How did you hear about this circle?",                              placeholder: "Optional." },
  ],
  waitlist: true,
  // exchange — monthly subscription
  price: 18,
  currency: "GBP",
  currencySymbol: "£",
  cadenceShort: "per month",
  commitMinimum: "no minimum",      // matches user pick
  cancelWindow: "any time",
  pauseAvailable: true,
  // reviews
  reactions: [
    {
      text: "I came in cynical. I have stayed because of one thing — these men listen the way no one in my life has, including me. Theo doesn't perform facilitation. He just makes the room safe enough that men actually meet each other.",
      name: "Aman", where: "Berlin", hour: "Aman · nine circles in", when: "two months ago", rating: 5, featured: true,
    },
    { text: "First circle I've kept showing up to. It's the slowness — Theo doesn't rush anything.", name: "Marko", where: "Belgrade", hour: "Marko · eight circles in", when: "a month ago", rating: 5 },
    { text: "Eleven months in. I'm still surprised what I find here.", name: "Ife",  where: "Lagos",  hour: "Ife · nine circles in", when: "three weeks ago", rating: 5 },
    { text: "It's an evening a month and I plan around it.", name: "Jorge", where: "Mexico City", hour: "Jorge · seven circles in", when: "five weeks ago", rating: 5 },
  ],
  // gallery
  gallery: [
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1400",
    "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900",
    "https://images.unsplash.com/photo-1545389336-cf090694435e?w=900",
    "https://images.unsplash.com/photo-1480497490787-505ec076689f?w=900",
    "https://images.unsplash.com/photo-1531686264889-56fdcabd163f?w=900",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900",
  ],
  pullQuote: "A room for men learning to feel without performing.",
};

window.CIRCLE = CIRCLE;
window.THEO = THEO;
window.CiIco = CiIco;
window.CiRatingStars = CiRatingStars;
