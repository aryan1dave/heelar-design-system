/* global React */
const { useState: useJPS, useEffect: useJPE, useRef: useJPR, useMemo: useJPM } = React;

const JIco = {
  arrR: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  arrRsm: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrL: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 19l-7-7 7-7"/></svg>,
  search: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  more: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>,
  share: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  bookmark: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  clock: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  calendar: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  envelope: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>,
  audio: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12h2l3-6 4 12 3-9 3 6h3"/></svg>,
  pen: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18"/><line x1="2" y1="2" x2="7.5" y2="7.5"/></svg>,
  video: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  mic: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>,
  check: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 6 9 17 4 12"/></svg>,
  shield: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  recordOff: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  notes: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="14" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>,
  play: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  hangup: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M21 13.5c0 .4-.2.8-.6 1l-2.2 1.1c-.6.3-1.4.1-1.8-.4l-1.7-2.4c-.3-.4-.4-1-.1-1.5l.8-1.4c-2-1.2-4.3-1.2-6.4 0l.8 1.4c.3.5.2 1.1-.1 1.5l-1.7 2.4c-.4.5-1.2.7-1.8.4L3 13.6c-.4-.2-.6-.6-.6-1 0-3 4.4-5.5 9.8-5.5s9.8 2.5 9.8 5.5z"/></svg>,
  close: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  gallery: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  starN: (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner, #ffffff)"/></svg>,
  starS: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starH: (p={}) => <svg viewBox="0 0 24 24" {...p}><defs><linearGradient id="csJH"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="currentColor" stopOpacity="0.25"/></linearGradient></defs><path fill="url(#csJH)" d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starE: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.25" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
};

const JRatingStars = ({ value }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) stars.push(<JIco.starS key={i} />);
    else if (value >= i - 0.5) stars.push(<JIco.starH key={i} />);
    else stars.push(<JIco.starE key={i} />);
  }
  return <span className="rep-stars">{stars}</span>;
};

const MARA = {
  name: "Mara Okeke",
  where: "Toronto",
  timezone: "EST · UTC-5",
  modality: "Midlife & perimenopause guide",
  bio: "Mara works with women in their forties and fifties who are quietly leaving the noise of early life — the bodies that no longer answer the same way, the identities that haven't caught up with the changes. Her practice draws from somatic experiencing, hormone literacy, and twelve years of holding women through this exact passage. She trained at the Pacific School of Somatic Therapy and consults at three Toronto clinics.",
  rating: 4.9,
  reviews: 142,
  followers: 2380,
  portrait: "https://i.pravatar.cc/440?img=44",
};

const JOURNEY = {
  pillar: "Heart",
  title: { lead: "After the noise —", tail: "twelve weeks into the second half" },
  tagline: "A twelve-week guided journey for women navigating the body and identity shifts of midlife. Twelve letters, twelve practices, three private hours with Mara, and a quiet thread of your own.",
  intent: "Most of us arrive at midlife having lived for years on someone else's schedule — the children's, the work's, the partner's, the parents'. The body keeps asking, quieter and quieter, when its turn might be. *This is a twelve-week answer.*",
  tags: ["Midlife", "Somatic", "Hormone-literate", "Self-paced + held", "Three 1:1s"],
  // scope
  weeks: 12,
  chapters: 4,
  oneToOneCalls: 3,
  // chapters / weeks structure
  arc: [
    {
      id: "ch1",
      label: "Chapter one",
      title: "Slowing the noise",
      summary: "Naming what we've been carrying. Letting the body have a say.",
      weeks: [
        { n: 1, title: "What's been waiting", note: "First 1:1 with Mara · 30 min" },
        { n: 2, title: "Tracking sensation, not story" },
        { n: 3, title: "On the body's small refusals" },
      ],
    },
    {
      id: "ch2",
      label: "Chapter two",
      title: "Hormones, plainly",
      summary: "What's actually happening, and how to talk to your body about it.",
      weeks: [
        { n: 4, title: "Sleep, hunger, the tides" },
        { n: 5, title: "Heat, mood, and what the breath can do" },
        { n: 6, title: "A letter to your doctor", note: "Second 1:1 with Mara · 30 min" },
      ],
    },
    {
      id: "ch3",
      label: "Chapter three",
      title: "Quiet pleasure",
      summary: "Returning to appetite — for food, rest, touch, the world.",
      weeks: [
        { n: 7, title: "The pleasure of slowness" },
        { n: 8, title: "On strength, gently" },
        { n: 9, title: "Friendships, thinned and thickened" },
      ],
    },
    {
      id: "ch4",
      label: "Chapter four",
      title: "What's next, in your time",
      summary: "Composing the second half with the woman you are now.",
      weeks: [
        { n: 10, title: "What you're not going back to" },
        { n: 11, title: "A practice you can keep" },
        { n: 12, title: "Closing — what you're carrying forward", note: "Third 1:1 with Mara · 30 min" },
      ],
    },
  ],
  // a typical week
  typicalWeek: [
    { day: "Sunday",   icon: "envelope", title: "A letter from Mara arrives",       text: "10 — 12 min read. Sets what we're sitting with this week." },
    { day: "Wednesday", icon: "audio",    title: "A short audio practice",            text: "8 — 15 min. Guided, in Mara's voice. Best lain down." },
    { day: "Thursday", icon: "pen",       title: "A reflection prompt",                text: "One question, your own time. Three lines or three pages — yours." },
  ],
  // description / themes
  description: [
    "This journey is for women in their forties and fifties — the ones already half-quietly leaving the first half. Not in crisis, not in mourning. Just ready, finally, to ask what their own life might want.",
    "I designed it across twelve weeks because the body doesn't reorganize itself in a weekend. Each week is a letter, a short practice, and a reflection. Three of the weeks include a private thirty-minute hour with me — so the arc isn't just self-paced, it's held.",
    "There is hormone literacy in here, and somatic work, and quiet thinking. There is no diet plan, no protocol, no five-step recovery framework. This is not a course; it's twelve weeks of returning, slowly, to a life that's yours.",
  ],
  descriptionShort: "Twelve weeks. Four chapters. Twelve letters. Twelve short practices. Three private hours with Mara. *And a thread of your own, only you and Mara see.*",
  pullQuote: "The body doesn't reorganize itself in a weekend.",
  // tenets
  expectations: [
    "Each week arrives Sunday at 8am, your local time — a letter, an audio practice, a single reflection prompt",
    "Mara reads every reflection — most replies arrive within three days",
    "The thread is private — only you and Mara see what you write",
    "Three private hours with Mara at week 1, week 6, and week 12 — scheduled together once you enrol",
    "Nothing is graded, nothing is timed, nothing is required — the arc bends to your week",
  ],
  // care
  recording: { on: false },
  postNote: { on: true },
  thingsToKnow: {
    prep:      { when: "Before you begin", text: "Find a journal or a notes app that's only for this. Block thirty minutes a week somewhere quiet. The first letter arrives Sunday at 8am your time — start with that one in hand and the rest of the day soft." },
    bring:     { when: "Have nearby",     text: "Whatever you keep for slow rituals — a candle, a cup of tea, a blanket. Headphones for the audio. A door you can close." },
    aftercare: { when: "After it closes", text: "The letters remain yours forever — return to any of them, any time. Mara sends a note two months after the last week, asking what's stayed." },
  },
  // reactions
  reactions: [
    {
      text: "I came to it expecting a course. I left with something closer to a witness. Mara read every reflection I sent — not always quickly, but always with care. Twelve weeks later I'm sleeping again, talking to my doctor without apologising, and quietly happier than I have been in a decade.",
      name: "Helen", where: "Edinburgh", hour: "Helen · finished six weeks ago", when: "two months ago", rating: 5, featured: true,
    },
    { text: "The letters were short enough to read on a Sunday morning, deep enough to sit with all week.", name: "Priya",  where: "Singapore",  hour: "Priya · finished",        when: "three weeks ago", rating: 5 },
    { text: "Two months in and I'm still doing the breath practice from week five.",                       name: "Saskia", where: "Amsterdam",  hour: "Saskia · in chapter three", when: "a month ago",    rating: 5 },
    { text: "Mara writes the way Anne Lamott would write to a friend who needed it.",                       name: "Téa",    where: "Lagos",      hour: "Téa · finished",            when: "two months ago", rating: 5 },
  ],
  // pricing
  price: 480,
  currency: "GBP",
  currencySymbol: "£",
  paymentPlans: [
    { id: "once",  label: "Once",      sub: "Paid in full",        total: 480, perInstall: 480, installs: 1 },
    { id: "three", label: "3 monthly", sub: "Spread across three months", total: 510, perInstall: 170, installs: 3 },
  ],
  cancelWindow: "30 days",
  // gallery
  gallery: [
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1400",
    "https://images.unsplash.com/photo-1531686264889-56fdcabd163f?w=900",
    "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900",
    "https://images.unsplash.com/photo-1480497490787-505ec076689f?w=900",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900",
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900",
  ],
};

// ─── POST-ENROL MEMBER STATE (private surface) ───
const JOURNEY_MEMBER = {
  enrolledOn: "Sunday, 26 January",
  currentWeek: 5,
  currentChapter: 2,
  // some reflections already written
  thread: [
    { week: 1, day: "Mon 27 Jan",   prompt: "What's been waiting?", text: "A quietness, I think. Or maybe an unraveling — I can't tell yet whether they're the same thing or two different ones I have to choose between." },
    { week: 2, day: "Thu 6 Feb",    prompt: "What did the body refuse this week?",          text: "Three meetings I should have taken. The headache started before the second one and never quite left. Saturday I cancelled brunch and read." },
    { week: 3, day: "Thu 13 Feb",   prompt: "Where did you notice yourself softening?",     text: "On the walk home. I'd been holding my shoulders the way I always do, and then I just — set them down. For about a minute. It came back, but I noticed." },
    { week: 4, day: "Thu 20 Feb",   prompt: "What's the body's tide, this week?",           text: "Up Sunday, low by Wednesday, exhausted Friday. The cycle's gone faster than it used to be. I'm noticing that I'm noticing." },
  ],
  // next 1:1
  nextOneToOne: { week: 6, date: "Saturday, 8 March", time: "10:00", duration: "30 min" },
  // next letter
  thisWeekLetter: {
    title: "Heat, mood, and what the breath can do",
    preview: "Most of what gets called \"mood\" in midlife is actually mechanical — a body adjusting in real time to a hormonal system that has been steady for thirty years and is now learning to be a different kind of steady. This week we're going to look, gently, at the mechanism. And then we're going to use the breath to remind it, twice a day, that it is safe.",
    readMin: 11,
  },
  thisWeekPractice: {
    title: "The cooling breath — six minutes",
    duration: "6 min",
    type: "audio",
    description: "A short pranayama practice for the rising heat — best lain down, ideally before sleep.",
  },
  thisWeekPrompt: "What does heat feel like in your body, beyond the literal? Where else does it live in your day?",
  // mara's notes back
  notes: [
    { week: 2, date: "Sat 8 Feb", text: "Thank you for sending that, Helen. The headache before the second meeting is worth sitting with — the body talks first when we won't. Try the long-exhale practice from week one when you feel it starting." },
    { week: 4, date: "Sat 22 Feb", text: "What you're describing — the noticing-the-noticing — is the work. Don't try to fix the tide. We'll work with it in chapter two." },
  ],
};

window.JOURNEY = JOURNEY;
window.JOURNEY_MEMBER = JOURNEY_MEMBER;
window.MARA = MARA;
window.JIco = JIco;
window.JRatingStars = JRatingStars;
