/* global React, GStar */
// ════════════════════════════════════════════════════════════════════
// HEELAR — TODAY · the calm map (app re-architecture, Phase 6)
// A faithful mobile translation of Today · Home: the salutation hero →
// the embedded Heelar Talk check-in (ONE object, three depths) → a
// progressive reveal that uncovers the app as you scroll.
//
//   Depth 0 — compact entry (prompt + Speak + Write). Skip = scroll past.
//   Depth 1 — reflect once (the Talk spine: mirror, ≤45 words), shapes today.
//   Depth 2 — grows into the full Heelar Talk surface (reused as-is).
// The grow/shrink is continuous, never a hard swap. Distress → [care].
// Time-of-day re-weights salutation, prompt, the day's shape, and the close.
// ════════════════════════════════════════════════════════════════════
const { useState: useTH } = React;
const HCard = window.HCard;

window.SKY = window.SKY || {
  morning:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&h=1400&fit=crop',
  midday:'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=900&h=1400&fit=crop',
  evening:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&h=1400&fit=crop',
};

const TI = {
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19.5v2.5"/></svg>,
  pen:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>,
  send:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h13M12 5l7 7-7 7"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  book:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4z"/><path d="M4 17a3 3 0 0 1 3-3h13"/></svg>,
  off:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 3l18 18M8.5 8.5A6 6 0 0 0 5 11M12 5a9 9 0 0 1 7 3.3M2 8.8a15 15 0 0 1 3-2.3M12 20h.01"/></svg>,
  spark:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2c.5 4 1.5 6 6 6.5-4.5.5-5.5 2.5-6 6.5-.5-4-1.5-6-6-6.5 4.5-.5 5.5-2.5 6-6.5z"/></svg>,
  phone:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.4 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  star:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.9 6.3 6.8.7-5 4.6 1.4 6.7L12 17.8 5.9 20.3 7.3 13.6l-5-4.6 6.8-.7z"/></svg>,
  pin:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.6"/></svg>,
  breath:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="9.4" opacity=".45"/></svg>,
};

// ── time-of-day copy (re-weights salutation / prompt / shape / close) ──
const TOD = {
  morning: {
    dateline:'Tuesday · 7:42am',
    greet:<>Good morning, <em>Sasha</em>.</>,
    open:'One hour with Aaron this evening. Until then, the morning is yours to keep.',
    prompt:'How are you arriving today?',
    reflect:'A line for today?',
    close:'— that’s the shape of the morning. the rest is yours to keep —',
  },
  midday: {
    dateline:'Tuesday · 1:36pm',
    greet:<>Hello, <em>Sasha</em>.</>,
    open:'Aaron at five. The afternoon is yours until then.',
    prompt:'How is it sitting with you?',
    reflect:'What’s on your mind?',
    close:'— that’s today, so far. come back when you need to —',
  },
  evening: {
    dateline:'Tuesday · 9:20pm',
    greet:<>Good evening, <em>Sasha</em>.</>,
    open:'You sat with Aaron at five. Let the rest of the evening be soft.',
    prompt:'How did the day land?',
    reflect:'How did the day land?',
    close:'— let the day set. nothing more is asked of you tonight —',
  },
};

const CRISIS = [
  { name:'Samaritans', line:'Free · any time · 116 123', cta:'Call 116 123' },
  { name:'Shout', line:'Text SHOUT to 85258', cta:'Text now' },
  { name:'Heelar’s care line', line:'A trained crisis practitioner', cta:'Connect' },
];

function Sec({ eye, title, link, href, children, rail }){
  return (
    <section className="th-sec">
      <div className="th-sec-head">
        <div>
          <div className="th-eye"><span className="th-eye-dot" />{eye}</div>
          <h2 className="th-title">{title}</h2>
        </div>
        {link && (href
          ? <a className="th-link" href={href}>{link}<TI.arr /></a>
          : <button className="th-link">{link}<TI.arr /></button>)}
      </div>
      {rail ? <div className="th-rail">{children}</div> : children}
    </section>
  );
}

// ════════════════ THE DOORWAY — a quiet threshold INTO immersive Heelar Talk ════════════════
// Not an in-place widget. Its only job is to invite you to cross. Speak vs. write
// is chosen INSIDE the immersive space — so here it stays slim, discreet, beautiful.
// You either ARRIVE (tap → the app dissolves into Talk) or you don't (scroll past).
function Checkin({ time, firstOpen, onArrive }){
  const t = TOD[time];

  // recedes to one quiet line on later opens of the day
  if (!firstOpen) {
    return (
      <div className="th-checkin slim">
        <button className="thc-quiet" onClick={onArrive}>
          <span className="thc-quiet-star"><GStar cut="#fff" /></span>
          <span className="thc-quiet-text">{t.prompt}</span>
          <span className="thc-quiet-go"><TI.arr /></span>
        </button>
      </div>
    );
  }

  // first open — a single, slim, breathing invitation
  return (
    <div className="th-checkin">
      <button className="thc-door" onClick={onArrive}>
        <span className="thc-door-star"><GStar cut="#fff" /></span>
        <span className="thc-door-text">
          <span className="thc-door-prompt">{t.prompt}</span>
        </span>
        <span className="thc-door-go"><TI.arr /></span>
      </button>
    </div>
  );
}

// ════════════════════════ THE PAGE ════════════════════════
function TodayHome({ time='morning', firstOpen=true, learned=true,
  loading=false, offline=false, rmotion=false, shaped=false, onResetShape, onArrive }){
  const t = TOD[time];
  const TD = window.TD || {};
  const g = TD.gateways || {};
  const evening = time==='evening';

  if (loading) {
    return (
      <div className="th" data-time={time}>
        <div className="th-hero" style={{minHeight:230}} />
        <div className="th-checkin"><div className="th-sk" style={{height:70,borderRadius:18}} /></div>
        <div style={{padding:'30px 22px 0'}}><div className="th-sk" style={{height:16,width:'46%',borderRadius:8,marginBottom:14}} /></div>
        <div className="th-upnext"><div className="th-sk" style={{height:188}} /><div className="th-sk" style={{height:104}} /></div>
        <div style={{padding:'30px 22px 0'}}><div className="th-sk" style={{height:16,width:'40%',borderRadius:8,marginBottom:14}} /></div>
        <div className="th-rail"><div className="th-sk" style={{height:188,minWidth:230}} /><div className="th-sk" style={{height:188,minWidth:230}} /></div>
      </div>
    );
  }

  return (
    <div className={"th"+(rmotion?' rmotion':'')} data-time={time}>
      {/* 0 · salutation hero — a time-aware sky photograph; the header is clear over it */}
      <div className={"th-hero"+(firstOpen?'':' th-hero-slim')}>
        <img className="th-hero-img" src={(window.SKY&&window.SKY[time])||window.SKY.morning} alt="" />
        <span className="th-hero-scrim" />
        <div className="th-hero-body">
          <div className="th-dateline"><span className="th-dateline-dot" />{t.dateline} · tending the Mind</div>
          <h1 className="th-greet">{t.greet}</h1>
          <p className="th-open">{t.open}</p>
        </div>
      </div>

      {offline && <div className="th-offline"><TI.off /><span><b>You’re offline.</b> Showing your last Today — it’ll refresh when you’re back.</span></div>}

      {/* 1 · the doorway into immersive Heelar Talk (arrive, or scroll past) */}
      <Checkin time={time} firstOpen={firstOpen} onArrive={onArrive} />

      {/* 2 · today's gentle angle — reshaped by what you shared in Talk; correctable */}
      {shaped && (
        <div className="th-angle">
          <div className="th-angle-eye">Shaped by your check-in</div>
          <p className="th-angle-t">Since you mentioned heaviness, Today’s leaning gentler — <em>softer practices have come forward</em>, and your hour with Aaron is where the day settles. A reflection of right now, not a label.</p>
          <button className="th-angle-correct" onClick={onResetShape}>that’s not quite it — reset today</button>
        </div>
      )}

      {/* 3 · Continue + next session — highest utility; the header links into You hub */}
      <Sec eye="Up next for you" title={<>What the day <em>holds</em></>} link="Your hub" href="You Hub.html">
        <div className="th-upnext">
          {learned && (
            <div className="th-session">
              <img src={(TD.thing&&TD.thing.cover)||'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=1000&h=700&fit=crop'} alt="" />
              <span className="th-session-veil" />
              <span className="th-session-when"><span className="th-when-dot" />{evening?'earlier · 5:00pm':'in 6 hours · 5:00pm'}</span>
              <div className="th-session-body">
                <div className="th-session-eye">{evening?'Your session today':'Your one thing today'}</div>
                <h3 className="th-session-t">An hour with <em>Aaron</em></h3>
                <div className="th-session-by"><img src="https://i.pravatar.cc/120?img=12" alt="" /><span><span className="th-session-name">Aaron Quinn</span><span className="th-session-mod">Yoga & breathwork · Ubud</span></span></div>
                <div className="th-session-actions">
                  <button className="th-btn-light">{evening?'Revisit the session':'Prepare'}</button>
                  <button className="th-btn-glass">{evening?'Book next':'Reschedule'}</button>
                </div>
              </div>
            </div>
          )}
          {learned && (
            <div className="th-continue">
              <span className="th-continue-cover"><img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=300&fit=crop" alt="" /><span className="th-continue-play"><TI.play /></span></span>
              <div className="th-continue-b">
                <div className="th-continue-eye">Pick up where you left off</div>
                <div className="th-continue-t">Breath &amp; Body · week 3</div>
                <div className="th-continue-s">with Houda Amrani · the long exhale</div>
                <div className="th-continue-bar"><span style={{width:'38%'}} /></div>
              </div>
            </div>
          )}
          {!learned && (
            <div className="th-session" style={{minHeight:170}}>
              <img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1000&h=700&fit=crop" alt="" />
              <span className="th-session-veil" />
              <div className="th-session-body">
                <div className="th-session-eye">A quiet beginning</div>
                <h3 className="th-session-t">Nothing booked yet — <em>the right place to start</em></h3>
                <div className="th-session-actions"><button className="th-btn-light">Find a practitioner</button></div>
              </div>
            </div>
          )}
        </div>
      </Sec>

      {/* 3b · Journal — given real presence, right after the day's shape */}
      <Sec eye="When you’re ready" title={<>A moment to <em>reflect</em></>}>
        <div className="th-journal">
          <p className="th-journal-prompt">{t.reflect}</p>
          <div className="th-journal-field">
            <input placeholder={evening?'even one word is enough.':'one sentence is plenty.'} />
            <button className="th-journal-keep">Keep<TI.arr /></button>
          </div>
          <div className="th-journal-foot">
            <span className="th-journal-note">no streak, no pressure</span>
            <a className="th-journal-open" href="Journal App.html">Open journal<TI.arr /></a>
          </div>
        </div>
      </Sec>

      {/* 4 · One practice for right now — a single suggestion */}
      <Sec eye="For right now" title={<>One practice, <em>just one</em></>}>
        <div className="th-one">
          <span className="th-one-cover"><img src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=300&h=300&fit=crop" alt="" /><span className="th-one-dur">6 min</span></span>
          <div className="th-one-b">
            <div className="th-one-eye">{evening?'To wind the day down':'Chosen for this morning'}</div>
            <div className="th-one-t">{evening?'A soft landing for the night':'The long exhale — a 4-7-8 breath'}</div>
            <div className="th-one-by">with Aaron Quinn</div>
          </div>
          <button className="th-one-go" aria-label="Begin"><TI.play /></button>
        </div>
      </Sec>

      {/* 5 · From practitioners you're with — your PEOPLE */}
      {learned && (
        <Sec eye="People you follow" title={<>From <em>your people</em></>} link="All" href="Find App.html" rail>
          {[
            { name:'Aaron Quinn', loc:'Ubud, Bali', img:12, mod:'Yoga & breath', from:85 },
            { name:'Houda Amrani', loc:'Marrakech', img:47, mod:'Energy & breath', from:70 },
            { name:'Romi Ochiwani', loc:'São Paulo', img:33, mod:'Sound & ceremony', from:55 },
          ].map((p,i)=>(
            <a key={i} className="th-prac" href="Practitioner Profile (Client).html">
              <span className="th-prac-cov">
                <img src={`https://i.pravatar.cc/360?img=${p.img}`} alt="" />
                <span className="th-prac-scrim" />
                <span className="th-prac-name">{p.name}</span>
                <span className="th-prac-loc">{p.loc}</span>
              </span>
              <span className="th-prac-foot">
                <span className="th-prac-mod">{p.mod}</span>
                <span className="th-prac-from">from £{p.from}</span>
              </span>
            </a>
          ))}
        </Sec>
      )}

      {/* 6 · A taste of Discover → wander */}
      <Sec eye="Discover" title={<>Ideas from <em>your people</em></>} link="Open the feed" rail>
        <div className="th-disc">
          <img src={(g.discover&&g.discover.post.cover)||'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=700&fit=crop'} alt="" />
          <span className="th-disc-veil" />
          <div className="th-disc-foot">
            <div className="th-disc-by"><img src="https://i.pravatar.cc/120?img=33" alt="" /><div><div className="th-disc-name">Romi Ochiwani</div><div className="th-disc-mod">Sound &amp; ceremony</div></div></div>
            <p className="th-disc-cap">Morning light through the canopy. Where I take new clients to begin.</p>
          </div>
        </div>
        <div className="th-quote">
          <span className="th-quote-mark"><TI.spark /></span>
          <p className="th-quote-text">“Your nervous system is not broken. It learned to protect you — and it can learn safety again.”</p>
          <div className="th-quote-by"><img src="https://i.pravatar.cc/120?img=12" alt="" />Aaron Quinn</div>
        </div>
      </Sec>

      {/* 7 · Find — someone new to sit with (canonical app HCard) */}
      <Sec eye="Find" title={<>Worth <em>sitting with</em></>} link="Browse Find" href="Find App.html" rail>
        <HCard kind="session" shape="rail" cover="https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=600&h=600&fit=crop"
          title="Sunset sound bath" who={{name:'Aaron Liu', av:'https://i.pravatar.cc/120?img=12'}} meta="1:1 · 60 min" price={85} />
        <HCard kind="course" shape="rail" cover="https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=600&h=600&fit=crop"
          title="Inner Child homecoming" who={{name:'Mara Okeke', av:'https://i.pravatar.cc/120?img=44'}} weeks={6} lessons={18} price={148} />
        <HCard kind="workshop" shape="rail" cover="https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&h=600&fit=crop"
          title="Singing-bowl gathering" who={{name:'Imogen Bell', av:'https://i.pravatar.cc/120?img=49'}} when="Sat · 28 May" price={45} />
      </Sec>

      {/* 8 · A taste of Practice — felt-state entry */}
      <Sec eye="Practice" title={<>What do you <em>need</em>?</>} link="All practices">
        <div className="th-states">
          {[
            { label:'Ground', sub:'come back to here', c:'#0f4e29' },
            { label:'Wind down', sub:'soften the day', c:'#462E8A' },
            { label:'Move energy', sub:'shift what’s stuck', c:'#a96127' },
            { label:'Find focus', sub:'clear the noise', c:'#0e7490' },
          ].map((s,i)=>(
            <button key={i} className="th-state" style={{'--c':s.c}}>
              <span className="th-state-label">{s.label}</span>
              <span className="th-state-sub">{s.sub}</span>
            </button>
          ))}
        </div>
      </Sec>

      {/* 8b · Heelar Bazaar — a “shop by feeling” rail. Bazaar isn't a tab, so its
          presence is made known here, as a destination reached from within. */}
      <Sec eye="Heelar Bazaar" title={<>Shop by <em>feeling</em></>} link="Browse the Bazaar" href="Bazaar Landing.html" rail>
        {[
          { name:'Rose quartz', energy:'Gentle love', price:'18.50', rating:'4.9', reviews:88, tag:'Loved', cover:'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop' },
          { name:'Crystal bowl', energy:'Resonant stillness', price:'145', rating:'4.8', reviews:31, cover:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=400&h=400&fit=crop' },
          { name:'Soy candle', energy:'Warm intention', price:'28', rating:'4.9', reviews:54, cover:'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=400&h=400&fit=crop' },
          { name:'Palo santo · 6', energy:'Sacred cleansing', price:'14', rating:'4.7', reviews:64, tag:'New', cover:'https://images.unsplash.com/photo-1525087740718-9e0f2c58c7ef?w=400&h=400&fit=crop' },
        ].map((p,i)=>(
          <a key={i} className="th-shop" href="Bazaar Landing.html">
            <span className="th-shop-art">
              <img src={p.cover} alt="" />
              {p.tag && <span className={"th-shop-tag"+(p.tag==='New'?' is-new':'')}>{p.tag}</span>}
              <span className="th-shop-add"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>Add to cart</span>
            </span>
            <span className="th-shop-body">
              <span className="th-shop-name">{p.name}</span>
              <span className="th-shop-energy">{p.energy}</span>
              <span className="th-shop-foot">
                <span className="th-shop-price">£{p.price}</span>
                <span className="th-shop-rating"><TI.star />{p.rating}<span className="rev">({p.reviews})</span></span>
              </span>
            </span>
          </a>
        ))}
      </Sec>

      {/* 9 · Community — your enrolled circle, canonical app HCard */}
      {learned && (
        <Sec eye="Your circles" title={<>Who’s <em>gathering</em></>} link="All circles" href="Circle Home App.html">
          <div className="th-circlewrap">
            <HCard kind="circle" shape="hero"
              cover="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=900&h=600&fit=crop"
              title="The Stillness Circle"
              who={{name:'Gaurav Harchwani', av:'https://i.pravatar.cc/120?img=68'}}
              meta={evening?'gathering now · 7pm':'meets Sunday · 7pm'}
              seats="14 of 40 · you’re a member" />
          </div>
        </Sec>
      )}

      {/* 10 · the closing note — Today ends on purpose */}
      <p className="th-close">{t.close}</p>
    </div>
  );
}

Object.assign(window, { TodayHome });
