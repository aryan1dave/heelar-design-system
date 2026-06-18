/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Saved + Credentials · data
// Saved: bookmarked offerings / content / practitioners (recent first).
// Credentials: verifiable records from completed courses + journeys.
// ════════════════════════════════════════════════════════════
const sav = (n) => `https://i.pravatar.cc/120?img=${n}`;

// kind: offering(session/workshop/course/circle/journey) · content(audio/video/blog) · practitioner
const SAVED = [
  { id:'s1', kind:'offering', otype:'workshop', title:'Singing-bowl gathering', who:'Imogen Bell', when:'2 days ago',
    cover:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=300&h=300&fit=crop', meta:'Sat 28 Jun · Berlin · £45' },
  { id:'s2', kind:'content', ctype:'audio', title:'Ocean breath for anxiety', who:'Marcus Chen', when:'4 days ago',
    cover:'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=300&h=300&fit=crop', meta:'Audio · 14 min · free' },
  { id:'s3', kind:'practitioner', title:'Mara Okeke', who:'Somatic · Toronto', when:'1 week ago',
    cover:sav(44), meta:'Somatic guide · 4.9 · 92 reviews' },
  { id:'s4', kind:'offering', otype:'course', title:'Grief, gently', who:'Maya Joseph', when:'1 week ago',
    cover:'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=300&h=300&fit=crop', meta:'8 weeks · self-paced · £180' },
  { id:'s5', kind:'content', ctype:'blog', title:'Why your body remembers what your mind forgets', who:'Dr. James Okafor', when:'2 weeks ago',
    cover:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=300&h=300&fit=crop', meta:'Reading · 6 min' },
  { id:'s6', kind:'offering', otype:'session', title:'Sunset sound bath', who:'Gaurav Harchwani', when:'3 weeks ago',
    cover:'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=300&h=300&fit=crop', meta:'No longer available', gone:true },
  { id:'s7', kind:'content', ctype:'video', title:'What a somatic session feels like', who:'Luna Vargas', when:'3 weeks ago',
    cover:'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=300&h=300&fit=crop', meta:'Video · 8 min · free' },
  { id:'s8', kind:'offering', otype:'circle', title:'The Stillness Circle', who:'Gaurav Harchwani', when:'4 weeks ago',
    cover:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&h=300&fit=crop', meta:'Bi-weekly · online · £22/mo' },
];
const SAVED_FILTERS = [ {id:'all',label:'All'}, {id:'offering',label:'Offerings'}, {id:'content',label:'Content'}, {id:'practitioner',label:'Practitioners'} ];

const CREDENTIALS = [
  { id:'cr-rev', revoked:true, kind:'course', title:'Foundations of Sound (withdrawn)', who:'A. Bell', revokeReason:'the issuing course was taken down for rework' },
  { id:'cr1', kind:'course', title:'Foundations of Breath & Body', who:'Marc Hoyer', whoMod:'Breath teacher · Berlin', portrait:sav(15),
    earned:'April 2026', hours:'~6 hours · 18 lessons', fresh:true, anchorPending:true, id_hash:'0x7f…a3e1' },
  { id:'cr2', kind:'journey', title:'Into the Quiet', who:'Aaron Liu', whoMod:'Sound · Ubud', portrait:sav(12),
    earned:'February 2026', hours:'8-week cohort', fresh:false, id_hash:'0x2c…9b04' },
];

Object.assign(window, { sav, SAVED, SAVED_FILTERS, CREDENTIALS });
