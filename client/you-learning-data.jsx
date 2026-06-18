/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · My Learning · data
// Courses (library · % + lessons + purple) vs Journeys (path ·
// chapters/stages + terracotta). Sorted continue-next (recently
// active first). Completed items present but quiet.
// ════════════════════════════════════════════════════════════
const lav = (n) => `https://i.pravatar.cc/160?img=${n}`;

// status: fresh(0%) · active · done
const LRN_ITEMS = [
  { id:'c1', kind:'course', status:'active', title:'Breath & Body', who:'Marc Hoyer', portrait:lav(15),
    cover:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=300&fit=crop',
    pct:38, done:7, total:18, next:'Lesson 8 · The long exhale', active:'2 days ago',
    plan:{ count:3, left:2, next:'£40 on 1 Jul', card:'Visa ·· 4242' } },
  { id:'j1', kind:'journey', status:'active', title:'After the Noise', who:'Mara Okeke', portrait:lav(44),
    cover:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=300&fit=crop',
    chapter:2, chapters:5, stage:'The body remembers', next:'Week 4 · a letter from Mara', active:'5 days ago' },
  { id:'c2', kind:'course', status:'fresh', title:'Inner Child Homecoming', who:'Mara Okeke', portrait:lav(44),
    cover:'https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=300&h=300&fit=crop',
    pct:0, done:0, total:18, next:'Week 1 · Meeting the child within', active:'just enrolled' },
  { id:'c3', kind:'course', status:'done', title:'Foundations of Breathwork', who:'James Okafor', portrait:lav(32),
    cover:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=300&h=300&fit=crop',
    pct:100, done:12, total:12, credential:'Foundations of Breathwork', completed:'Apr 2026' },
  { id:'j2', kind:'journey', status:'done', title:'Into the Quiet', who:'Aaron Liu', portrait:lav(12),
    cover:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=300&h=300&fit=crop',
    chapter:8, chapters:8, stage:'A quieter return', completed:'Feb 2026' },
];

// a course/journey the PRACTITIONER withdrew or unpublished. Access ends gracefully,
// refund stated plainly, and the work already done is honoured — never a 404 or dead card.
const LRN_WITHDRAWN = {
  id:'w1', kind:'course', title:'Roots & Regulation', who:'Devon Hale', portrait:lav(52),
  cover:'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&h=300&fit=crop',
  done:5, total:14,
  note:'I’ve taken this course down to rework it properly — it wasn’t holding people the way I wanted. Thank you for trusting me with your time. — Devon',
  refund:'£48.00', refundTo:'Visa ·· 4242', refundWhen:'3–5 business days',
  access:'You can keep watching until Sun 8 Jun',
  kept:'The 5 lessons you finished — and your notes — stay yours.',
};

Object.assign(window, { lav, LRN_ITEMS, LRN_WITHDRAWN });
