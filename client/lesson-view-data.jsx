/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Lesson view · data
// Persistent rail (module→lesson) + a type-aware centre stage.
// One course's lessons flattened for the rail; the stage swaps by
// type (video/audio/text/practice/live). Reuses CH_MODULES shape.
// ════════════════════════════════════════════════════════════
const LV_COURSE = { title:'Breath & Body', who:'Marc Hoyer', portrait:'https://i.pravatar.cc/120?img=15' };

const LV_MODS = [
  { n:1, title:'Arriving in the body', lessons:[
    { id:'1.1', title:'Why we hold the breath', type:'video', dur:'8 min', state:'done' },
    { id:'1.2', title:'A first long exhale', type:'audio', dur:'10 min', state:'done' },
    { id:'1.3', title:'The physiology, gently', type:'text', dur:'6 min read', state:'done' },
    { id:'1.4', title:'Noticing your baseline', type:'practice', dur:'9 min', state:'done' },
  ]},
  { n:2, title:'The breath body', lessons:[
    { id:'2.1', title:'Diaphragm & ribs', type:'video', dur:'11 min', state:'done' },
    { id:'2.2', title:'Box breathing', type:'practice', dur:'10 min', state:'done' },
    { id:'2.3', title:'Reading the nervous system', type:'text', dur:'7 min read', state:'done' },
    { id:'2.4', title:'A morning practice', type:'practice', dur:'12 min', state:'current' },
    { id:'2.5', title:'Live circle · breathing together', type:'live', dur:'Sat 31 May · 7pm', state:'live-ahead' },
  ]},
  { n:3, title:'Working with edges', lessons:[
    { id:'3.1', title:'When breath catches', type:'video', dur:'9 min', state:'ahead' },
    { id:'3.2', title:'Sighing as release', type:'audio', dur:'8 min', state:'ahead' },
    { id:'3.3', title:'A practice for anxious days', type:'practice', dur:'14 min', state:'ahead' },
    { id:'3.4', title:'The body keeps the count', type:'text', dur:'5 min read', state:'ahead' },
  ]},
  { n:4, title:'Carrying it forward', lessons:[
    { id:'4.1', title:'Building a daily rhythm', type:'video', dur:'10 min', state:'ahead' },
    { id:'4.2', title:'Breath for sleep', type:'audio', dur:'18 min', state:'ahead' },
    { id:'4.3', title:'Live circle · closing the arc', type:'live', dur:'Sat 14 Jun · 7pm', state:'ahead' },
    { id:'4.4', title:'A letter to your future self', type:'practice', dur:'12 min', state:'ahead' },
    { id:'4.5', title:'Where you go from here', type:'text', dur:'4 min read', state:'ahead' },
  ]},
];

// stage content per type
const LV_STAGE = {
  video: { cover:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1100&h=620&fit=crop', elapsed:'3:24', total:'11:00', pct:31 },
  audio: { cover:'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=600&h=600&fit=crop', elapsed:'4:10', total:'10:00', pct:42 },
  text:  { cover:'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=900&h=420&fit=crop' },
  practice: { cover:'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=900&h=520&fit=crop', elapsed:'0:00', total:'12:00', pct:0 },
  live:  { cover:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=1100&h=620&fit=crop' },
};

// a short reading body for the text stage
const LV_TEXT = [
  'Your nervous system is always listening to your breath. A long, slow exhale tells it — more reliably than any thought — that you are safe.',
  'When we are braced, the breath climbs into the chest and shortens. We hold the in-breath without noticing, as if bracing for something that already passed. The body keeps the posture long after the moment is gone.',
  'The work of this lesson is not to breathe "correctly." It is to notice, without fixing, where your breath lives right now — high or low, held or flowing — and to let one exhale be longer than the breath before it.',
  'That is the whole practice. One longer exhale, and then another, until the system remembers it is allowed to soften.',
];

Object.assign(window, { LV_COURSE, LV_MODS, LV_STAGE, LV_TEXT });
