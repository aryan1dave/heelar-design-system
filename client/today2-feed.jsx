/* global React */
// ════════════════════════════════════════════════════════════
// Today · the living feed. The lower page, reimagined as ONE
// woven masonry in the Discover idiom — blending practices,
// practitioner posts, people to sit with, objects for your mind,
// and Heelar's own breaths. Keyed to TODAY; refreshes each morning.
// Reuses Discover's Tile + reveal + tile CSS (.disc-host).
// ════════════════════════════════════════════════════════════
const { useState: useFS, useEffect: useFE, useRef: useFR } = React;
const FCOV = window.DCOV, FP = window.D_PEOPLE;

// felt-state moods (from Practice) double as the feed's living filter
const TF_MOODS = [
  { id: 'all',   label: 'All of today' },
  { id: 'ground',label: 'Ground' },
  { id: 'wind',  label: 'Wind down' },
  { id: 'move',  label: 'Move energy' },
  { id: 'focus', label: 'Find focus' },
  { id: 'sleep', label: 'Sleep' },
];

// the blend — every surface, woven, keyed to today. `m` = mood; interstitials have none (always shown).
const TODAY_FEED = [
  { id:'t1',  kind:'photo', by:'luna', cover:FCOV.forest, ar:'3/4', m:'ground',
    caption:'Morning light through the canopy. Where I take new clients to begin.' },
  { id:'t2',  kind:'audio', by:'marcus', cover:FCOV.breath2, ar:'1/1', m:'focus',
    title:'The long exhale · pick up where you left off', dur:'6 min', free:true },
  { id:'t3',  kind:'quoteDark', tone:'green', by:'james',
    text:'Your nervous system is not broken. It learned to protect you — and it can learn safety again.' },
  { id:'t4',  kind:'practitioner', by:'aria', portrait:'https://i.pravatar.cc/520?img=38',
    name:'Aria Thompson', mod:'Yoga & embodiment · Lisbon', followers:'2.4k', m:'move' },
  { id:'t5',  kind:'product', cover:FCOV.sound, ar:'1/1', energy:'Calm clarity', intent:'#6F5CA7',
    name:'Amethyst', price:24, m:'ground' },
  { id:'t6',  kind:'breathe' },
  { id:'t7',  kind:'video', by:'luna', cover:FCOV.sunset, ar:'3/4', m:'ground',
    title:'What a somatic hour actually feels like', dur:'8:30' },
  { id:'t8',  kind:'quote', tint:'sage', by:'aria',
    text:'You don\u2019t have to earn rest. It is not a reward — it is a need.', m:'wind' },
  { id:'t9',  kind:'photo', by:'james', cover:FCOV.nature, ar:'3/4', m:'focus',
    caption:'Took the whole cohort offline for a day. This is what we came back to.' },
  { id:'t10', kind:'audio', by:'luna', cover:FCOV.candle, ar:'1/1', m:'sleep',
    title:'Singing bowls for deep rest', dur:'22 min', free:true },
  { id:'t11', kind:'community' },
  { id:'t12', kind:'writing', by:'james', cover:FCOV.reading, ar:'3/2', m:'focus',
    title:'Why your body remembers what your mind forgets', read:'6 min read' },
  { id:'t13', kind:'product', cover:FCOV.candle, ar:'1/1', energy:'Warm intention', intent:'#C13B57',
    name:'Heart candle', price:28, m:'wind' },
  { id:'t14', kind:'photo', by:'aria', cover:FCOV.yoga, ar:'3/4', m:'move',
    caption:'Stillness is a skill. You practise it like any other.' },
  { id:'t15', kind:'quoteDark', tone:'clay', by:'priya',
    text:'Healing is not linear. Some days you bloom, some days you only root.' },
  { id:'t16', kind:'somatic', by:'luna' },
  { id:'t17', kind:'practitioner', by:'priya', portrait:'https://i.pravatar.cc/520?img=47',
    name:'Priya Sharma', mod:'Grief & ritual · London', followers:'1.8k', m:'wind' },
  { id:'t18', kind:'audio', by:'marcus', cover:FCOV.breath, ar:'3/4', m:'move',
    title:'Box breathing · to shift what\u2019s stuck', dur:'10 min', free:true },
  { id:'t19', kind:'product', cover:FCOV.forest, ar:'4/3', energy:'Clean slate', intent:'#1F7A4D',
    name:'Sage bundle', price:12, m:'ground' },
  { id:'t20', kind:'photo', by:'priya', cover:FCOV.night, ar:'3/2', m:'sleep',
    caption:'A grief altar from last week\u2019s circle. We make room for what we carry.' },
  { id:'t21', kind:'quote', tint:'clay', by:'marcus',
    text:'The exhale is where the calm lives. Most of us only ever half-finish it.', m:'focus' },
  { id:'t22', kind:'practitioner', by:'luna', portrait:'https://i.pravatar.cc/520?img=25',
    name:'Luna Morales', mod:'Sound & somatic · Lisbon', followers:'3.1k', m:'sleep' },
  { id:'t23', kind:'audio', by:'luna', cover:FCOV.sound, ar:'1/1', m:'sleep',
    title:'Crystal bowls for drifting off', dur:'18 min', free:true },
  { id:'t24', kind:'photo', by:'imogen', cover:FCOV.cacao, ar:'1/1', m:'wind',
    caption:'Setting the room before a ceremony. The space holds half the work.' },
];

function TodayFeed(){
  const [mood, setMood] = useFS('all');
  const reveal = useFR(null);
  // reveal tiles (works on the full scrolling page; fallback shows all)
  useFE(()=>{
    const root = reveal.current; if(!root) return;
    const tiles = ()=> root.querySelectorAll('.d-tile');
    const showAll = ()=> tiles().forEach(t=>t.classList.add('in'));
    const fb = setTimeout(showAll, 900);
    if(!('IntersectionObserver' in window)){ showAll(); return ()=>clearTimeout(fb); }
    const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }), { rootMargin:'200px 0px' });
    tiles().forEach((t,i)=>{ t.style.transitionDelay = Math.min(i*16,240)+'ms'; io.observe(t); });
    return ()=>{ io.disconnect(); clearTimeout(fb); };
  }, [mood]);

  const Tile = window.Tile;
  const UpNext = window.TG_UpNext;
  const visible = TODAY_FEED.filter(it => mood==='all' || !it.m || it.m===mood);

  return (
    <div className="tf-wrap">
      {UpNext && <div className="tg tf-anchor"><UpNext /></div>}
      <div className="disc-host tf">
      <div className="tf-intro">
        <div className="d-eyebrow"><span className="d-dot" />Today, woven for you</div>
        <h2 className="tf-title">Wander a while — <em>this is your day</em></h2>
        <p className="tf-sub">Drawn from the practitioners you follow, the practices you’ve begun, and a few breaths of our own. It moves with the morning.</p>
      </div>
      <div className="tf-moods">
        {TF_MOODS.map(f => (
          <button key={f.id} className={"tf-mood"+(mood===f.id?' on':'')} onClick={()=>setMood(f.id)}>{f.label}</button>
        ))}
      </div>
      <div className="d-masonry tf-masonry" ref={reveal}>
        {visible.map(it => <Tile key={it.id} item={it} onOpen={()=>{}} />)}
      </div>
      <div className="tf-end">
        <div className="tf-end-line">This is today.</div>
        <div className="tf-end-sub">Tomorrow it will have moved — and so, perhaps, will you.</div>
      </div>
      </div>
    </div>
  );
}

// becomes the Today page's lower surface when this file is loaded
window.__todayLower = TodayFeed;
Object.assign(window, { TodayFeed, TODAY_FEED });
