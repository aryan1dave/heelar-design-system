/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Today (Phase 3) · the learned home, app-native.
// You are met, then shown a small confident guess — never a wall
// to filter. Search is the quiet escape hatch one tap away.
// Renders inside the shell body. Reuses window.HStar.
// state: cold | rich | session | thin | loading | offline | evening
// ════════════════════════════════════════════════════════════
const { useState: useTS } = React;
const Star = window.HStar;

const TdI = {
  search:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  off:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 3l18 18M8.5 8.5A6 6 0 0 0 5 11M12 5a9 9 0 0 1 7 3.3M2 8.8a15 15 0 0 1 3-2.3M12 20h.01"/></svg>,
  dots:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  minus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
};

const TONE = {
  cold:    { eye:'Tuesday morning · a soft start', greet:<>Welcome, <em>Sasha</em></>, line:'A gentle place to begin. Here are a few things chosen to meet you where you are.', img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900&h=1100&fit=crop' },
  rich:    { eye:'Tuesday morning', greet:<>Welcome back, <em>Sasha</em></>, line:'Drawn from your rhythm this week — a calm guess at what today might hold.', img:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&h=1100&fit=crop' },
  session: { eye:'Tuesday morning', greet:<>Welcome back, <em>Sasha</em></>, line:'You have an hour with Luna later. The rest of today is gentle around it.', img:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&h=1100&fit=crop' },
  thin:    { eye:'Tuesday morning', greet:<>Welcome back, <em>Sasha</em></>, line:'Nothing is scheduled — which is its own kind of fine. One practice, if you’d like it.', img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900&h=1100&fit=crop' },
  offline: { eye:'Tuesday morning · offline', greet:<>Welcome back, <em>Sasha</em></>, line:'You’re offline — here’s what’s saved and already yours.', img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900&h=1100&fit=crop' },
  evening: { eye:'Tuesday evening · winding down', greet:<>Evening, <em>Sasha</em></>, line:'The day is closing. Something quiet, to put it down gently.', img:'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=900&h=1100&fit=crop' },
  steer:     { eye:'Tuesday morning', greet:<>Welcome back, <em>Sasha</em></>, line:'Drawn from your rhythm this week — and yours to steer whenever it’s wrong.', img:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&h=1100&fit=crop' },
  corrected: { eye:'Tuesday morning', greet:<>Welcome back, <em>Sasha</em></>, line:'Drawn from your rhythm this week — and yours to steer whenever it’s wrong.', img:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&h=1100&fit=crop' },
};

function RecCard({ r }) {
  return (
    <button className={"td-rec td-rec-" + (r.shape||'wide')} style={r.accent?{'--a':r.accent}:undefined}>
      <span className="td-rec-img"><img src={r.img} alt="" />{r.kind==='practice' && <span className="td-rec-play"><TdI.play/></span>}{r.steer && <span className="td-rec-steer" aria-label="Steer this"><TdI.dots/></span>}</span>
      <span className="td-rec-body">
        {r.eye && <span className="td-rec-eye">{r.eye}</span>}
        <span className="td-rec-title">{r.title}</span>
        {r.sub && <span className="td-rec-sub">{r.sub}</span>}
        {r.who && <span className="td-rec-who"><img src={r.who.av} alt=""/>{r.who.name}</span>}
      </span>
    </button>
  );
}

function Shelf({ title, to, reason, children }) {
  return (<section className="td-shelf"><div className="td-shelf-h">{title}{to && <button className="td-shelf-to">{to}<TdI.arr /></button>}</div>{reason && <div className="td-shelf-reason"><span className="td-shelf-reason-dot" />{reason}<button className="td-shelf-manage">manage</button></div>}<div className="td-shelf-rail">{children}</div></section>);
}

function TodayApp({ state='rich', checkin=false }) {
  const [search, setSearch] = useTS(false);
  if (state === 'loading') {
    return (
      <div className="td">
        <div className="td-top td-skel-top" />
        <div className="td-search td-skel-pill" />
        <div className="td-shelf"><div className="td-skel-h" /><div className="td-shelf-rail">{[0,1].map(i=><span key={i} className="td-skel-card"/>)}</div></div>
        <div className="td-shelf"><div className="td-skel-h" /><div className="td-shelf-rail">{[0,1].map(i=><span key={i} className="td-skel-card"/>)}</div></div>
      </div>
    );
  }
  const t = TONE[state] || TONE.rich;
  const evening = state === 'evening';

  // the urgent-but-gentle session, only when present
  const sessionCard = { kind:'session', shape:'hero', accent:'var(--royale-green)', eye:'In 6 hours · 5:00pm', title:'An hour with Luna', sub:'Somatic unwinding · in person',
    img:'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=800&h=600&fit=crop', who:{ name:'Luna Vargas', av:'https://i.pravatar.cc/80?img=44' } };

  return (
    <div className={"td" + (evening?' is-eve':'')}>
      {/* arrival top — content over chrome, time-of-day */}
      <div className="td-top">
        <img className="td-top-img" src={t.img} alt="" /><span className="td-top-veil" />
        <div className="td-top-body">
          <div className="td-top-eye"><span className="td-top-dot" />{t.eye}</div>
          <h1 className="td-greet">{t.greet}</h1>
          <p className="td-line">{t.line}</p>
        </div>
      </div>

      {/* recessive search — intent one tap away, never shouting */}
      <button className="td-search" onClick={()=>setSearch(true)}>
        <TdI.search /><span>Search sessions, practitioners, practices…</span>
      </button>

      {/* the learned set — calm shelves, not a feed */}
      {state === 'offline' && <div className="td-offline"><TdI.off /><span>Offline · showing what’s saved and already yours</span></div>}

      {state === 'session' && (
        <section className="td-shelf td-shelf-hero"><div className="td-shelf-h">Your one thing today<button className="td-shelf-to">In your hub<TdI.arr /></button></div><RecCard r={sessionCard} /></section>
      )}

      {state === 'steer' && (
        <section className="td-shelf td-shelf-hero">
          <div className="td-shelf-h">Because you saved Luna’s work<button className="td-shelf-to">manage<TdI.arr /></button></div>
          <div className="td-steer-wrap">
            <RecCard r={{ kind:'course', shape:'hero', accent:'var(--purple-900)', eye:'course · 8 lessons', title:'Coming home to the body', sub:'You saved this last week', img:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&h=600&fit=crop', who:{name:'Luna Morales', av:'https://i.pravatar.cc/80?img=25'}, steer:true }} />
            <div className="td-steer-menu" role="menu">
              <button role="menuitem"><TdI.plus />More like this</button>
              <button role="menuitem"><TdI.minus />Less like this</button>
              <button role="menuitem"><TdI.clock />Not now</button>
              <div className="td-steer-cap">A dialogue, not a verdict — change it any time.</div>
            </div>
          </div>
        </section>
      )}

      {state === 'corrected' && (
        <section className="td-shelf td-shelf-hero">
          <div className="td-shelf-h">Because you saved Luna’s work</div>
          <div className="td-corrected">
            <div className="td-corrected-row">
              <span className="td-corrected-check"><TdI.check /></span>
              <span className="td-corrected-t">Noted — you’ll see <b>less like this</b>. No harm done.</span>
              <button className="td-corrected-undo">Undo</button>
            </div>
          </div>
        </section>
      )}

      {(state==='cold') && (
        <>
          {checkin && (
            <section className="td-shelf td-angle">
              <div className="td-angle-eye"><span className="td-angle-dot" />Since you mentioned carrying something heavy</div>
              <div className="td-shelf-h">A few gentle places to start<button className="td-shelf-to">change<TdI.arr /></button></div>
              <div className="td-angle-note">A nudge from your check-in — a moment, not a label.</div>
              <div className="td-shelf-rail">
                <RecCard r={{ kind:'practice', shape:'wide', accent:'var(--royale-green)', eye:'9 min · breath', title:'When the weight won’t lift', sub:'Just breathe — nothing more asked', img:'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=600&h=400&fit=crop', who:{name:'Priya Anand', av:'https://i.pravatar.cc/80?img=32'} }} />
                <RecCard r={{ kind:'circle', shape:'wide', accent:'var(--teal-600)', eye:'circle · meets gently', title:'The grief we don’t say out loud', sub:'Held softly, no pressure to speak', img:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=400&fit=crop', who:{name:'Daniel Okafor', av:'https://i.pravatar.cc/80?img=15'} }} />
              </div>
            </section>
          )}
          <Shelf title="To begin with — chosen for calm" to="All in Practice">
            <RecCard r={{ kind:'practice', shape:'wide', accent:'var(--royale-green)', eye:'3 min · breath', title:'The long exhale', sub:'A first practice, for steadying', img:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop', who:{name:'Marcus Chen', av:'https://i.pravatar.cc/80?img=12'} }} />
            <RecCard r={{ kind:'practice', shape:'wide', accent:'var(--teal-600)', eye:'8 min · grounding', title:'Coming back to the body', sub:'When the mind is loud', img:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=400&fit=crop', who:{name:'Aria Thompson', av:'https://i.pravatar.cc/80?img=38'} }} />
          </Shelf>
          <Shelf title="A practitioner you might sit with" to="Find more">
            <RecCard r={{ kind:'prac', shape:'tall', accent:'var(--royale-green)', title:'Luna Morales', sub:'Sound & somatic · Lisbon', img:'https://i.pravatar.cc/400?img=25' }} />
            <RecCard r={{ kind:'prac', shape:'tall', accent:'var(--purple-900)', title:'James Okafor', sub:'Nervous-system work · online', img:'https://i.pravatar.cc/400?img=44' }} />
          </Shelf>
          <div className="td-wander"><div className="td-wander-t">Not sure yet?</div><button className="td-wander-b">Wander in Discover<TdI.arr/></button></div>
        </>
      )}

      {(state==='rich' || state==='session' || state==='offline' || state==='steer' || state==='corrected') && (
        <>
          <Shelf title={state==='offline' ? 'Saved for you' : 'Because the week’s been heavy'} to={state==='offline' ? 'In your hub' : 'All in Practice'} reason={(state==='rich'||state==='steer'||state==='corrected') ? 'From what you’ve practised — reflecting choices, never moods' : null}>
            <RecCard r={{ kind:'practice', shape:'wide', accent:'var(--royale-green)', eye:'6 min · breath', title:'The long exhale', sub:'Continue · Breath & Body, week 3', img:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop', who:{name:'Marcus Chen', av:'https://i.pravatar.cc/80?img=12'} }} />
            <RecCard r={{ kind:'practice', shape:'wide', accent:'var(--teal-600)', eye:'12 min · rest', title:'Singing bowls for deep rest', sub:'You returned to this twice', img:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&h=400&fit=crop', who:{name:'Luna Morales', av:'https://i.pravatar.cc/80?img=25'} }} />
          </Shelf>
          {state!=='offline' && <Shelf title="A path that fits where you are" to="Find more">
            <RecCard r={{ kind:'journey', shape:'tall', accent:'#A8553F', eye:'12 weeks · journey', title:'After the Noise', sub:'with Mara · begins when you’re ready', img:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=520&fit=crop' }} />
            <RecCard r={{ kind:'circle', shape:'tall', accent:'var(--teal-600)', eye:'monthly · circle', title:'The Stillness Circle', sub:'with Imogen · 3 seats open', img:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=520&fit=crop' }} />
          </Shelf>}
        </>
      )}

      {state==='thin' && (
        <section className="td-shelf td-shelf-hero"><div className="td-shelf-h">One practice, if you’d like it</div>
          <RecCard r={{ kind:'practice', shape:'hero', accent:'var(--royale-green)', eye:'5 min · breath', title:'A moment to arrive', sub:'Nothing asked of you but a breath', img:'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=800&h=600&fit=crop', who:{name:'Luna Morales', av:'https://i.pravatar.cc/80?img=25'} }} />
          <div className="td-wander"><div className="td-wander-t">Or simply look around.</div><button className="td-wander-b">Wander in Discover<TdI.arr/></button></div>
        </section>
      )}

      {evening && (
        <Shelf title="To put the day down" to="All in Practice">
          <RecCard r={{ kind:'practice', shape:'wide', accent:'var(--purple-900)', eye:'10 min · sleep', title:'A body scan for sleep', sub:'Let the day fall away', img:'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=600&h=400&fit=crop', who:{name:'Aria Thompson', av:'https://i.pravatar.cc/80?img=38'} }} />
          <RecCard r={{ kind:'practice', shape:'wide', accent:'var(--royale-green)', eye:'a line', title:'Tonight’s reflection', sub:'What are you carrying forward?', img:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=400&fit=crop' }} />
        </Shelf>
      )}

      <div className="td-foot">— that’s today. Discover when you want to wander · Search when you know —</div>

      {/* search opening → the intentful marketplace (entry transition) */}
      {search && (
        <div className="td-searchsheet" onClick={()=>setSearch(false)}>
          <div className="td-ss-card" onClick={e=>e.stopPropagation()}>
            <div className="td-ss-grip" />
            <div className="td-ss-field"><TdI.search /><input autoFocus placeholder="What are you looking for?" /></div>
            <div className="td-ss-eye">Browse by</div>
            <div className="td-ss-types">
              {[['Sessions','var(--royale-green)'],['Courses','var(--purple-900)'],['Workshops','var(--orange-600)'],['Circles','var(--teal-600)'],['Journeys','#A8553F']].map(([l,c])=>(
                <button key={l} className="td-ss-type" style={{'--a':c}}><span className="td-ss-dot"/>{l}</button>
              ))}
            </div>
            <div className="td-ss-eye">By pillar</div>
            <div className="td-ss-pills">{['Mind','Body','Heart','Spirit','Connection'].map(p=><span key={p} className="td-ss-pill">{p}</span>)}</div>
            <div className="td-ss-note">Opening Search — the full marketplace lives here.</div>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { TodayApp });
