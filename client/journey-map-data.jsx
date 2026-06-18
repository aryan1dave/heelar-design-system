/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Journey progress map · data
// Mara's "After the Noise": 12 weeks · 4 chapters · weekly letters +
// short practices · 3 private 1:1 hours (wk 1/6/12) · a private thread.
// A week is a FOLIO of mixed elements, not one lesson. Time-paced.
// ════════════════════════════════════════════════════════════
const JM_COURSE = {
  title:'After the Noise', who:'Mara Okeke', whoMod:'Somatic guide · Toronto',
  portrait:'https://i.pravatar.cc/200?img=44',
  cover:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=700&fit=crop',
  weeks:12, enrolled:'Sunday 26 January', cadence:'A new letter, Sundays 8am your time',
  credential:'After the Noise · the full arc',
};

const JM_CHAPTERS = [
  { n:1, title:'Naming the noise', weeks:[1,2,3] },
  { n:2, title:'The body remembers', weeks:[4,5,6,7] },
  { n:3, title:'Turning toward', weeks:[8,9,10] },
  { n:4, title:'A quieter return', weeks:[11,12] },
];

// element kinds inside a week's folio: letter · practice · reflect · session(1:1) · live · reading · circle
const JM_WEEKS = [
  { n:1, state:'done', title:'The first letter', items:[
    { type:'letter', t:'A letter from Mara', meta:'read' },
    { type:'session', t:'Your opening hour with Mara', meta:'1:1 · 60 min' },
    { type:'reflect', t:'What brought you here', meta:'reflection' } ] },
  { n:2, state:'done', title:'Where it lives', items:[
    { type:'letter', t:'A letter · the body’s memory', meta:'read' },
    { type:'practice', t:'Body scan · settling', meta:'12 min' } ] },
  { n:3, state:'done', title:'Naming it', items:[
    { type:'letter', t:'A letter · giving it a name', meta:'read' },
    { type:'practice', t:'Breath for hard feeling', meta:'10 min' },
    { type:'reflect', t:'Checkpoint · what surfaced', meta:'reflection' } ] },
  { n:4, state:'done', title:'The breath body', items:[
    { type:'letter', t:'A letter · diaphragm & ribs', meta:'read' },
    { type:'practice', t:'A morning practice', meta:'9 min' } ] },
  // current
  { n:5, state:'current', title:'Reading the signals', items:[
    { type:'letter', t:'A letter · reading the nervous system', meta:'5 min · arrived Sunday', done:true },
    { type:'practice', t:'Down-regulation practice', meta:'14 min' },
    { type:'reflect', t:'A checkpoint with yourself', meta:'reflection' } ] },
  { n:6, state:'soon', arrives:'arrives Sun 8 Jun', title:'A private hour', oneToOne:true, items:[
    { type:'session', t:'Your mid-arc hour with Mara', meta:'1:1 · 60 min' },
    { type:'letter', t:'A letter before we meet', meta:'read' } ] },
  { n:7, state:'soon', arrives:'arrives Sun 15 Jun', title:'Turning toward', items:[
    { type:'letter', t:'A letter · turning toward' }, { type:'practice', t:'A practice for anxious days' } ] },
  { n:8, state:'future', arrives:'arrives Sun 22 Jun', chapter:3, title:'What the body asks' },
  { n:9, state:'future', arrives:'arrives Sun 29 Jun', title:'Live circle · together', live:true },
  { n:10, state:'future', arrives:'arrives Sun 6 Jul', title:'Letting it move' },
  { n:11, state:'future', arrives:'arrives Sun 13 Jul', chapter:4, title:'Toward quiet' },
  { n:12, state:'future', arrives:'arrives Sun 20 Jul', title:'The last letter', oneToOne:true },
];

const JM_THREAD = {
  with:'Mara', portrait:'https://i.pravatar.cc/200?img=44',
  last:'Take your time with week 5 — there’s no rush to the next.', when:'Tue',
};

Object.assign(window, { JM_COURSE, JM_CHAPTERS, JM_WEEKS, JM_THREAD });
