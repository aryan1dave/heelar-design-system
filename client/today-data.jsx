/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Today · data + icons
// Content shape for every state the screen can render.
// "state" key drives the hero + check-in defaults; time of day
// re-weights the salutation and prompt. Sparse state collapses
// the practice + wander rails to a calm invitation.
// ════════════════════════════════════════════════════════════

const TIco = {
  arrR:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  arrRsm:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  search:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  bell:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
  bag:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  mic:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3M8 22h8"/></svg>,
  pen:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 4l6 6L8 22H2v-6z"/><path d="M13 5l6 6"/></svg>,
  clock:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  book:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4z"/><path d="M4 17a3 3 0 0 1 3-3h13"/></svg>,
  users:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
  path:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 5h6a4 4 0 0 1 0 8h-2a4 4 0 0 0 0 8h6"/></svg>,
  play:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  prep:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 11l3 3 8-8"/><path d="M21 12v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h9"/></svg>,
  message: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-1.2 4.3 8.6 8.6 0 0 1-7.4 4.2 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3 8.6 8.6 0 0 1 4.2-7.4A8.4 8.4 0 0 1 11.5 2a8.6 8.6 0 0 1 8.5 8.5z"/></svg>,
  bookmark:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  home:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  compass: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  star:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1c0 0 .9 7.4 4 11 1.4 1.6 5 4 7 4 0 0-3.5 1.6-6 4-1.4 1.4-2.4 2.7-3 4-1.2 2.5-2 5-2 5s-.9-3.2-2.7-5.3C8 22 5 19.5 1 19c0 0 4.2-.7 6.8-3.4 1.8-1.9 2-2.4 3-4.1C12.6 8.3 12 1 12 1z"/></svg>,
  starOutline: (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--sand-100)"/></svg>,
  phone:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.4 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>,
};

// ─── people ───
const SASHA = {
  name: "Sasha",
  pillar: "Mind",
  pillarColor: "var(--accent-circle)",
  avatar: "https://i.pravatar.cc/240?img=47",
};

const LUNA = {
  name: "Luna Vargas",
  modality: "Somatic guide",
  where: "Lisbon",
  portrait: "https://i.pravatar.cc/440?img=44",
  bio: "Mind work, week 4 with her.",
};

const MARC = {
  name: "Marc Hoyer",
  modality: "Breath teacher",
  where: "Berlin",
  portrait: "https://i.pravatar.cc/240?img=12",
};

// ─── salutation + check-in prompt vary by time of day ───
function TDY_greeting(time, sparse = false) {
  const NAME = <span className="a-name">Sasha</span>;
  if (time === "morning") return {
    greet: <>Good morning, {NAME}.</>,
    season: <>This season you're tending the <span className="a-pillar">Mind</span>.</>,
  };
  if (time === "evening") return {
    greet: <>Good evening, {NAME}.</>,
    season: <>The light's turning. <span className="a-pillar">Settling time.</span></>,
  };
  return {
    greet: <>Hello, {NAME}.</>,
    season: <>This season you're tending the <span className="a-pillar">Mind</span>.</>,
  };
}

function TDY_checkinPrompt(time) {
  if (time === "morning") return "How are you arriving today?";
  if (time === "evening") return "How did the day land?";
  return "How is it sitting with you?";
}

function TDY_reflectPrompt(time) {
  if (time === "morning") return "A line for today?";
  if (time === "evening") return "How was today?";
  return "What's on your mind?";
}

// ─── practice rail (where you are) ───
const PRACTICE_FULL = [
  {
    id: "course",
    type: "course",
    tag: "Course",
    title: "Breath & Body",
    by: <>with <em>Marc Hoyer</em></>,
    thumb: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=200&h=200&fit=crop",
    step: { label: "Week 3 of 8", note: "Lesson 2 · the long exhale", pct: 32 },
  },
  {
    id: "circle",
    type: "circle",
    tag: "Circle",
    title: "Tuesday Morning Circle",
    by: <>with <em>Imogen Bell</em></>,
    thumb: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=200&h=200&fit=crop",
    next: "Meets Tuesday · in 3 days",
    members: [
      "https://i.pravatar.cc/60?img=5",
      "https://i.pravatar.cc/60?img=15",
      "https://i.pravatar.cc/60?img=25",
      "https://i.pravatar.cc/60?img=35",
    ],
    moreCount: 8,
  },
];

// ─── wander card (Mind-tinted, audio practice) ───
const WANDER = {
  kind: "Mind · Practice",
  duration: "6 min",
  title: "Five minutes with the breath",
  by: <>from <em>Marc Hoyer</em></>,
  art: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=400&h=400&fit=crop",
};

const WANDER_EVENING = {
  kind: "Mind · Wind-down",
  duration: "4 min",
  title: "A soft landing for the night",
  by: <>from <em>Imogen Bell</em></>,
  art: "https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=400&h=400&fit=crop",
};

// ─── hero matrix (one per time + state) ───
function TDY_hero(time, state) {
  // sparse: always a "start here today" practice — no booking, no course
  if (state === "sparse") {
    return {
      accent: "practice",
      eyebrow: "Start here today",
      title: <>A first <em>five minutes</em> of practice.</>,
      when: { time: "6 min", rel: "begin when you're ready", aux: "audio · Marc" },
      sub: <>The smallest entry into your <em>Mind</em> season — Marc Hoyer's invitation for first-time arrivals. <em>No pressure, no streak.</em></>,
      portrait: MARC.portrait,
      practitioner: { name: "Marc Hoyer", modality: "Berlin · breath" },
      localTime: "9:36am · Berlin",
      primary: { label: "Begin", icon: "play" },
      ghost:   { label: "Find someone to begin with" },
    };
  }

  // morning: recommended practice
  if (time === "morning") {
    return {
      accent: "practice",
      eyebrow: "A short practice to begin",
      title: <>Begin with the <em>long exhale</em>.</>,
      when: { time: "6 min", rel: "picks up where you paused", aux: "audio · week 3" },
      sub: <>You paused mid-lesson on Friday. Marc left a softer entry for re-arrival — no need to start from the top.</>,
      portrait: MARC.portrait,
      practitioner: { name: "Marc Hoyer", modality: "Continuing · Week 3" },
      localTime: "8:42am · Berlin",
      primary: { label: "Begin", icon: "play" },
      ghost:   { label: "Choose another" },
      rider: <>You left at <strong>4:12 in lesson 2</strong> — Friday morning.</>,
    };
  }

  // evening: session today already; recording waiting
  if (time === "evening") {
    return {
      accent: "session",
      eyebrow: "Your session today",
      title: <>You met with <em>Luna</em>.</>,
      when: { time: "5:00 – 6:00pm", rel: "the recording is in your library", aux: "1 hour · somatic" },
      sub: <>The hour is yours to keep. Luna left a single line for you to carry into the week.</>,
      portrait: LUNA.portrait,
      practitioner: { name: "Luna Vargas", modality: "Lisbon · somatic" },
      localTime: "9:20pm · Lisbon",
      primary: { label: "Open the recording", icon: "play" },
      ghost:   { label: "Schedule the next" },
      rider: <>From Luna: <em>"Notice where you held the inhale this week."</em></>,
    };
  }

  // midday — DEFAULT: booked session with Luna at 5pm
  return {
    accent: "session",
    eyebrow: "Your session today",
    title: <>An hour with <em>Luna</em>.</>,
    when: { time: "5:00pm", rel: "in 3h 24m", aux: "1 hour · somatic" },
    sub: <>Continuing your <em>Mind</em> work — week 4 with her. Your last session ended on the question of what you hold in your breath.</>,
    portrait: LUNA.portrait,
    practitioner: { name: "Luna Vargas", modality: "Lisbon · somatic" },
    localTime: "5:36pm · Lisbon",
    primary: { label: "Prepare", icon: "prep" },
    ghost:   { label: "Reschedule" },
    text:    "Message Luna",
    rider: <>Luna's holding a question for today: <em>"where did the inhale catch?"</em></>,
  };
}

// ─── reflect prompt by time + state ───
function TDY_reflectCard(time, state) {
  if (state === "sparse") return null; // sparse keeps reflect, but with first-time copy
  if (time === "evening") return {
    prompt: <>How did the day land?</>,
    placeholder: "Even one word.",
    streak: "Day 4 of journaling",
  };
  if (time === "morning") return {
    prompt: <>A line for today?</>,
    placeholder: "One sentence is plenty.",
    streak: "Day 4 of journaling",
  };
  return {
    prompt: <>What's on your mind?</>,
    placeholder: "A thought to leave here.",
    streak: "Day 4 of journaling",
  };
}

// ─── check-in user input + reflection (the spine) ───
// The shape: speak → reflect ONCE → route to a human. Bounded.
const CI_FLOW_DEFAULT = {
  said: "It's been a heavy week. I keep waking up exhausted.",
  mirror: <>"Sounds like a day to be <em>held</em>, not pushed."</>,
  routed: <>Today's been gently rearranged — softer practices have come forward, and <strong>Luna's session at 5pm</strong> is where she'll meet you.</>,
};

// distress route — the hard guardrail
const CI_DISTRESS = {
  said: "I don't know how I'll get through today.",
  title: <>You're not alone in this moment.</>,
  intro: <>What you're carrying is real. Heelar isn't the right room for this on its own — there are people whose job is to be present with exactly this, around the clock.</>,
  options: [
    { name: "Samaritans",       line: "Free · 24 hours · UK & ROI",         cta: "Call 116 123" },
    { name: "Crisis Text Line", line: "Free · text-based · global",         cta: "Text HOME to 741741" },
    { name: "Heelar's care line", line: "Speak with a trained crisis practitioner", cta: "Connect now" },
  ],
};

// ─── nav destinations ───
const T_NAV = [
  { id: "today",    label: "Today",    icon: "home" },
  { id: "discover", label: "Discover", icon: "compass" },
  { id: "content",  label: "Content",  icon: "play" },
  { id: "journal",  label: "Journal",  icon: "book" },
  { id: "bazaar",   label: "Bazaar",   icon: "bag" },
];
const T_NAV_MOBILE = [
  { id: "today",    label: "Today",    icon: "home" },
  { id: "discover", label: "Discover", icon: "compass" },
  { id: "content",  label: "Content",  icon: "play" },
  { id: "journal",  label: "Journal",  icon: "book" },
  { id: "you",      label: "You",      icon: "users" },
];

Object.assign(window, {
  TIco, SASHA, LUNA, MARC,
  TDY_greeting, TDY_checkinPrompt, TDY_reflectPrompt, TDY_hero, TDY_reflectCard,
  PRACTICE_FULL, WANDER, WANDER_EVENING,
  CI_FLOW_DEFAULT, CI_DISTRESS,
  T_NAV, T_NAV_MOBILE,
});
