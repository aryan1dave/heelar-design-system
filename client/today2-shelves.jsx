/* global React */
// ════════════════════════════════════════════════════════════
// Today · the shelved home. Below the hero + the "one thing"
// anchor: a tight preview ROW for each surface — Practice (free),
// Discover (a glimpse of the feed), Find (people), Bazaar (objects)
// — each leading to its full page. Horizontal rails, like the
// shelved homes the brief referenced.
// ════════════════════════════════════════════════════════════
const SHead = window.TG_Head, SI = window.TGI;
const sdport = (n) => `https://i.pravatar.cc/520?img=${n}`;
const sdav   = (n) => `https://i.pravatar.cc/120?img=${n}`;
const SCOV = window.DCOV || {};

// ── data ──
const S_PRACTICE = (window.TD.gateways.practice.tiles || []).concat([
  { title:'Box breathing · 10 minutes', who:'Marcus Chen', mins:'10 min', kind:'audio', tier:'free',
    cover:'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=500&h=500&fit=crop' },
  { title:'A body scan for the evening', who:'Aria Thompson', mins:'14 min', kind:'audio', tier:'free',
    cover:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=500&h=500&fit=crop' },
]);
// Discover glimpse — sized tiles (tall ≈ 2× short) for a balanced column mosaic
const S_DISCOVER = [
  { size:'tall',  kind:'photo', by:'luna', cover:SCOV.forest, cap:'Morning light through the canopy. Where I take new clients to begin.' },
  { size:'tall',  kind:'quoteDark', tone:'green', by:'james', text:'Your nervous system is not broken. It learned to protect you — and it can learn safety again.' },
  { size:'tall',  kind:'practitioner', portrait:sdport(38), name:'Aria Thompson', mod:'Yoga & embodiment' },
  { size:'short', kind:'breathe' },
  { size:'tall',  kind:'photo', by:'priya', cover:SCOV.night, cap:'A grief altar from last week’s circle. We make room for what we carry.' },
  { size:'short', kind:'quote', tint:'sage', by:'aria', text:'You don’t have to earn rest. It is a need.' },
  { size:'tall',  kind:'video', by:'luna', cover:SCOV.sunset, title:'What a somatic hour feels like', dur:'8:30' },
  { size:'short', kind:'photo', by:'imogen', cover:SCOV.cacao, sq:true, cap:'Setting the room before ceremony.' },
  { size:'tall',  kind:'photo', by:'james', cover:SCOV.nature, cap:'Took the cohort offline for a day. This is what we came back to.' },
  { size:'short', kind:'quote', tint:'clay', by:'marcus', text:'The exhale is where the calm lives.' },
  { size:'tall',  kind:'writing', by:'james', cover:SCOV.reading, title:'Why your body remembers what your mind forgets', read:'6 min read' },
  { size:'short', kind:'quoteDark', tone:'teal', by:'luna', text:'Sound creates the conditions for your own system to soften.' },
  { size:'tall',  kind:'practitioner', portrait:sdport(47), name:'Priya Sharma', mod:'Grief & ritual' },
  { size:'short', kind:'photo', by:'luna', cover:SCOV.sound, sq:true, cap:'Between sessions.' },
  { size:'short', kind:'quote', tint:'sage', by:'priya', text:'Some days you bloom, some days you only root.' },
  { size:'short', kind:'breathe' },
];
const S_FEATURE = { name:'Aria Thompson', mod:'Yoga & embodiment · Lisbon', followers:'2.4k', portrait:sdport(38),
  blurb:'Slow, breath-led embodiment for people who live in their heads.' };
const S_SESSIONS = [
  { type:'Session', title:'Embodiment 1:1', who:'Aria Thompson', meta:'60 min · online', price:75, accent:'var(--royale-green)',
    cover:'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=300&h=300&fit=crop' },
  { type:'Circle', title:'The Stillness Circle', who:'Imogen Bell', meta:'Sundays · online', price:22, sub:true, accent:'var(--teal-600)',
    cover:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&h=300&fit=crop' },
  { type:'Session', title:'Breathwork reset', who:'Marcus Chen', meta:'45 min · online', price:60, accent:'var(--royale-green)',
    cover:'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=300&h=300&fit=crop' },
];
const S_PEOPLE = [
  { name:'Aria Thompson', mod:'Yoga & embodiment · Lisbon', tag:'1:1 · from $75', portrait:sdport(38) },
  { name:'Theo Imoh',     mod:'Men’s circle · Accra',       tag:'Circle · monthly', portrait:sdport(12) },
  { name:'Priya Sharma',  mod:'Grief & ritual · London',    tag:'1:1 · from $90', portrait:sdport(47) },
  { name:'Marcus Chen',   mod:'Breathwork · Singapore',     tag:'1:1 · from $60', portrait:sdport(32) },
  { name:'Luna Morales',  mod:'Sound & somatic · Lisbon',   tag:'1:1 · from $85', portrait:sdport(25) },
];
const S_OBJECTS = [
  { name:'Amethyst',     energy:'Calm clarity',    intent:'#6F5CA7', price:24, cover:'https://images.unsplash.com/photo-1626470408813-f0059745d58b?w=400&h=400&fit=crop' },
  { name:'Clear Quartz', energy:'Amplified focus', intent:'#1C92AD', price:21, cover:'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=400&h=400&fit=crop' },
  { name:'Heart candle', energy:'Warm intention',  intent:'#C13B57', price:28, cover:'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=400&h=400&fit=crop' },
  { name:'Sage bundle',  energy:'Clean slate',     intent:'#1F7A4D', price:12, cover:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop' },
  { name:'Palo santo',   energy:'Clearing',        intent:'#a96127', price:14, cover:'https://images.unsplash.com/photo-1602910344008-22f323cc1817?w=400&h=400&fit=crop' },
];
// the bazaar's signature: shop by feeling + the shopkeeper's pick (with its sourcing story)
const S_INTENTS = [
  { label:'Calm', color:'#0E8CA8' }, { label:'Protection', color:'#4A2E9E' },
  { label:'Love', color:'#C13B57' }, { label:'Grounding', color:'#1F7A4D' },
  { label:'Clarity', color:'#1C92AD' }, { label:'Abundance', color:'#C6892A' },
];
const S_PICK = {
  name:'Amethyst geode', energy:'Calm clarity', rating:'4.9', reviews:42, price:88, priceTo:240,
  origin:'Artigas, Uruguay', cover:'https://images.unsplash.com/photo-1626470408813-f0059745d58b?w=800&h=800&fit=crop',
  blurb:'A cathedral of crown-chakra calm — ethically hand-sourced from a single family mine.',
};
const SPin = (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>;

function Shelf({ eyebrow, title, cta, children }){
  return (
    <section className="tg-sec ts-shelf">
      <SHead eyebrow={eyebrow} title={title} link={cta} />
      <div className="ts-track">{children}</div>
    </section>
  );
}

function YDRing({ pct, cover }){
  const r=27, c=2*Math.PI*r, off=c*(1-pct/100);
  return (
    <span className="yd-ring">
      <svg viewBox="0 0 62 62"><circle className="yd-ring-track" cx="31" cy="31" r={r} fill="none" strokeWidth="3"/><circle className="yd-ring-fill" cx="31" cy="31" r={r} fill="none" strokeWidth="3" strokeDasharray={c} strokeDashoffset={off}/></svg>
      <span className="yd-ring-cover"><img src={cover} alt="" /></span>
    </span>
  );
}
function YourDay(){
  const t = window.TD.thing, c = window.TD.gateways.continue;
  return (
    <section className="tg-sec yd">
      <div className="yd-card">
        <div className="yd-top">
          <span className="yd-eye"><span className="yd-dot" />Your practice · today</span>
          <button className="yd-hub">Open your hub<SI.arr /></button>
        </div>
        <div className="yd-row">
          <div className="yd-cell">
            <span className="yd-cell-eye"><span className="yd-cal" />Up next · 5:00pm, today</span>
            <div className="yd-next">
              <img className="yd-portrait" src={t.portrait} alt="" />
              <span className="yd-next-b">
                <span className="yd-next-t">An hour with <em>Luna</em></span>
                <span className="yd-next-s">Somatic unwinding · with {t.who}</span>
              </span>
              <span className="yd-prep">Prepare</span>
            </div>
          </div>
          <div className="yd-div" />
          <div className="yd-cell">
            <span className="yd-cell-eye"><span className="yd-cal course" />Pick up where you left off</span>
            <div className="yd-cont">
              <YDRing pct={c.progress} cover={c.cover} />
              <span className="yd-cont-b">
                <span className="yd-cont-t">{c.title}</span>
                <span className="yd-cont-s">with {c.who} · {c.sub}</span>
                <span className="yd-cont-pct">{c.progress}% · about 12 min left</span>
              </span>
              <span className="yd-resume"><SI.play /></span>
            </div>
          </div>
        </div>
        <div className="yd-ledger">
          <span className="yd-led"><b>3</b> sessions held</span>
          <span className="yd-led"><b>1</b> course</span>
          <span className="yd-led"><b>1</b> circle</span>
          <span className="yd-led"><b>6</b> saved</span>
          <span className="yd-led"><b>1</b> credential</span>
        </div>
      </div>
    </section>
  );
}

function TodayShelves(){
  return (
    <div className="tg ts">
      <YourDay />

      <Shelf eyebrow="Practice · free to begin" title={<>What do you <em>need</em> right now?</>} cta="All practices">
        {S_PRACTICE.map((m,i)=>(
          <button key={i} className="ts-card ts-media">
            <span className="ts-media-cover"><img src={m.cover} alt="" />
              <span className="ts-kind">{m.kind==='audio'?<SI.head/>:<SI.play/>}</span>
              {m.tier==='free' && <span className="ts-free">Free</span>}
              <span className="ts-dur">{m.mins}</span>
            </span>
            <span className="ts-media-t">{m.title}</span>
            <span className="ts-media-by">{m.who}</span>
          </button>
        ))}
      </Shelf>

      <section className="tg-sec th-disc">
        <SHead eyebrow="Discover" title={<>Ideas from <em>your people</em></>} link="Open the feed" />
        <div className="th-mosaic">
          {(()=>{
            // balanced distribution: tall=2u, short=1u; greedy into the lightest column → flush bottom
            const u = it => it.size==='tall' ? 2 : 1;
            const cols = [[],[],[],[]]; const load = [0,0,0,0];
            [...S_DISCOVER].map((it,idx)=>({it,idx})).sort((a,b)=>u(b.it)-u(a.it)).forEach(({it})=>{
              let m=0; for(let i=1;i<4;i++) if(load[i]<load[m]) m=i;
              cols[m].push(it); load[m]+=u(it);
            });
            // vary vertical rhythm: reverse alternate columns so talls don't all stack on top
            cols.forEach((c,i)=>{ if(i%2===1) c.reverse(); });
            return cols.map((col,ci)=>(
              <div className="th-col" key={ci}>
                {col.map((d,i)=>{
                  const cls = "th-m th-"+d.size;
                  if(d.kind==='photo' || d.kind==='video') return (
                    <button key={i} className={cls+" th-m-photo"+(d.kind==='video'?' th-m-video':'')}>
                      <img src={d.cover} alt="" /><span className="th-m-veil" />
                      {d.kind==='video' && <span className="th-m-play"><SI.play /></span>}
                      {d.dur && <span className="th-m-dur">{d.dur}</span>}
                      {d.by && <span className="th-m-by"><img src={sdav(window.D_PEOPLE[d.by]?.img||25)} alt="" />{window.D_PEOPLE[d.by]?.name}</span>}
                      {d.cap && <span className="th-m-cap">{d.cap}</span>}
                    </button>
                  );
                  if(d.kind==='practitioner') return (
                    <button key={i} className={cls+" th-m-prac"}>
                      <img src={d.portrait} alt="" /><span className="th-m-veil" />
                      <span className="th-m-prac-eye">Practitioner</span>
                      <span className="th-m-prac-name">{d.name}</span>
                      <span className="th-m-prac-mod">{d.mod}</span>
                    </button>
                  );
                  if(d.kind==='writing') return (
                    <button key={i} className={cls+" th-m-write"}>
                      <img src={d.cover} alt="" />
                      <span className="th-m-write-b">
                        <span className="th-m-write-eye">{d.read}</span>
                        <span className="th-m-write-t">{d.title}</span>
                        <span className="th-m-write-by">{window.D_PEOPLE[d.by]?.name}</span>
                      </span>
                    </button>
                  );
                  if(d.kind==='breathe') return (
                    <div key={i} className={cls+" th-m-breathe"}>
                      <span className="th-m-ring" />
                      <span className="th-m-breathe-t">Take a moment</span>
                    </div>
                  );
                  const dark = d.kind==='quoteDark';
                  return (
                    <button key={i} className={cls+" th-m-quote"+(dark?' dark tone-'+(d.tone||'green'):' tint-'+(d.tint||'sage'))}>
                      <span className="th-m-q-mark">&ldquo;</span>
                      <span className="th-m-q-text">{d.text}</span>
                      <span className="th-m-q-by"><img src={sdav(window.D_PEOPLE[d.by]?.img||44)} alt="" />{window.D_PEOPLE[d.by]?.name}</span>
                    </button>
                  );
                })}
              </div>
            ));
          })()}
        </div>
      </section>

      <section className="tg-sec th-find">
        <SHead eyebrow="Find" title={<>Someone to <em>sit with</em></>} link="Browse practitioners" />
        <div className="th-find-grid">
          <button className="th-feature">
            <img src={S_FEATURE.portrait} alt="" /><span className="th-feature-veil" />
            <span className="th-feature-eye">Suggested for you</span>
            <span className="th-feature-name">{S_FEATURE.name}</span>
            <span className="th-feature-mod">{S_FEATURE.mod}</span>
            <span className="th-feature-blurb">“{S_FEATURE.blurb}”</span>
            <span className="th-feature-follow">Follow<span className="th-feature-foll">{S_FEATURE.followers}</span></span>
          </button>
          <div className="th-sessions">
            <div className="th-sessions-eye">Open this week</div>
            {S_SESSIONS.map((s,i)=>(
              <button key={i} className="th-sess">
                <span className="th-sess-cover"><img src={s.cover} alt="" /></span>
                <span className="th-sess-mid">
                  <span className="th-sess-type" style={{color:s.accent}}>{s.type}</span>
                  <span className="th-sess-t">{s.title}</span>
                  <span className="th-sess-m">{s.who} · {s.meta}</span>
                </span>
                <span className="th-sess-price">${s.price}{s.sub?<em>/mo</em>:''}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="tg-sec th-baz">
        <SHead eyebrow="Bazaar" title={<>Wander the <em>stalls</em></>} link="Enter the Bazaar" />
        <div className="bz-window">
          <img className="bz-window-img" src="https://images.unsplash.com/photo-1531452561397-2d94cd08987f?w=1500&h=900&fit=crop" alt="" />
          <span className="bz-window-scrim" />
          <div className="bz-window-body">
            <div className="bz-window-eye"><SI.spark />Heelar Bazaar · ethically sourced</div>
            <h3 className="bz-window-title">What does your spirit <em>need</em> today?</h3>
            <p className="bz-window-sub">Crystals, sound, candles &amp; sage — gathered by feeling, sourced with care.</p>
            <div className="bz-window-feel">
              {S_INTENTS.slice(0,5).map((p,i)=>(
                <span key={i} className="bz-feel" style={{'--c':p.color}}><span className="bz-feel-dot" />{p.label}</span>
              ))}
            </div>
            <span className="bz-window-cta">Enter the Bazaar<SI.arr /></span>
          </div>
        </div>
      </section>

      <div className="ts-close">— that’s today. the rest is yours to wander —</div>
    </div>
  );
}

window.__todayLower = TodayShelves;
Object.assign(window, { TodayShelves });
