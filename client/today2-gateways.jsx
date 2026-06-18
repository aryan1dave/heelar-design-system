/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Today · the gateways below the hero.
// A downward journey through Heelar: what's next for you, then
// seamless doorways into Practice, Discover & Find — each native
// to where it leads.
// ════════════════════════════════════════════════════════════
const TGI = {
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  head:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 1 1 0 0 1-1-1v-4zM20 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 1 1 0 0 0 1-1v-4z"/></svg>,
  spark:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2c.5 4 1.5 6 6 6.5-4.5.5-5.5 2.5-6 6.5-.5-4-1.5-6-6-6.5 4.5-.5 5.5-2.5 6-6.5z"/></svg>,
};

function TG_Head({ eyebrow, title, link }){
  return (
    <div className="tg-head">
      <div>
        <div className="tg-eye"><span className="tg-eye-dot" />{eyebrow}</div>
        <div className="tg-title">{title}</div>
      </div>
      {link && <button className="tg-link">{link}<TGI.arr /></button>}
    </div>
  );
}

// ── 1 · Up next — the anchor of the day (cinematic, photography-led) ──
function TG_UpNext(){
  const d = window.TD, t = d.thing, c = d.gateways.continue;
  return (
    <section className="tg-sec">
      <TG_Head eyebrow="Up next for you" title={<>What the day <em>holds</em></>} />
      <div className="tg-day">
        {/* the one thing — large immersive feature */}
        <article className="tg-feature">
          <img className="tg-feature-img" src={t.cover} alt="" />
          <div className="tg-feature-veil" />
          <span className="tg-feature-time"><span className="tg-dot" />in 6 hours · 5:00pm</span>
          <div className="tg-feature-body">
            <div className="tg-feature-eye">Your one thing today</div>
            <h3 className="tg-feature-title">An hour with <em>Luna</em></h3>
            <div className="tg-feature-by"><img src={t.portrait} alt="" /><span><span className="tg-by-name">{t.who}</span><span className="tg-by-mod">{t.whoMod}</span></span></div>
            <p className="tg-feature-note">Somatic unwinding, in person. Nothing to prepare but yourself.</p>
            <div className="tg-feature-actions"><button className="tg-btn light">Prepare</button><button className="tg-btn glass">Reschedule</button></div>
          </div>
        </article>
        {/* continue — immersive companion, green-tinted */}
        <article className="tg-resume">
          <img className="tg-resume-img" src={c.cover} alt="" />
          <div className="tg-resume-veil" />
          <div className="tg-resume-eye">Pick up where you left off</div>
          <div className="tg-resume-body">
            <button className="tg-resume-play"><TGI.play /></button>
            <div className="tg-resume-t">{c.title}</div>
            <div className="tg-resume-s">with {c.who} · {c.sub}</div>
            <div className="tg-resume-bar"><span style={{width:c.progress+'%'}} /></div>
            <div className="tg-resume-meta">{c.progress}% · about 12 min left</div>
          </div>
        </article>
      </div>
    </section>
  );
}

// ── 2 · Practice — enter by how you want to feel ──
function TG_Practice(){
  const p = window.TD.gateways.practice;
  return (
    <section className="tg-sec">
      <TG_Head eyebrow="Practice" title={<>What do you <em>need</em> right now?</>} link="All practices" />
      <div className="tg-states">
        {p.states.map((s,i)=>(
          <button key={i} className="tg-state" style={{'--c':s.color}}>
            <span className="tg-state-glow" />
            <span className="tg-state-label">{s.label}</span>
            <span className="tg-state-sub">{s.sub}</span>
          </button>
        ))}
      </div>
      <div className="tg-tiles">
        {p.tiles.map((m,i)=>(
          <button key={i} className="tg-tile">
            <span className="tg-tile-cover"><img src={m.cover} alt="" />
              <span className="tg-tile-kind">{m.kind==='audio'?<TGI.head/>:<TGI.play/>}</span>
              <span className="tg-tile-dur">{m.mins}</span>
            </span>
            <span className="tg-tile-t">{m.title}</span>
            <span className="tg-tile-by">{m.who}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

// ── 3 · Discover — ideas from your people ──
function TG_Discover(){
  const g = window.TD.gateways.discover;
  return (
    <section className="tg-sec">
      <TG_Head eyebrow="Discover" title={<>Ideas from <em>your people</em></>} link="Open the feed" />
      <div className="tg-disc">
        <article className="tg-post">
          <img className="tg-post-img" src={g.post.cover} alt="" />
          <div className="tg-post-veil" />
          <div className="tg-post-foot">
            <div className="tg-post-by"><img src={g.post.av} alt="" /><div><div className="tg-post-name">{g.post.by}</div><div className="tg-post-mod">{g.post.mod}</div></div></div>
            <p className="tg-post-cap">{g.post.caption}</p>
          </div>
        </article>
        <div className="tg-disc-col">
          <article className="tg-quote">
            <span className="tg-quote-mark"><TGI.spark /></span>
            <p className="tg-quote-text">“{g.quote.text}”</p>
            <div className="tg-quote-by"><img src={g.quote.av} alt="" />{g.quote.by}</div>
          </article>
          <article className="tg-read">
            <img src={g.writing.cover} alt="" />
            <div className="tg-read-b">
              <div className="tg-read-eye">{g.writing.read}</div>
              <div className="tg-read-t">{g.writing.title}</div>
              <div className="tg-read-by">{g.writing.by}</div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

// ── 4 · Find — someone new to sit with ──
function TG_Find(){
  const f = window.TD.gateways.find.practitioner;
  const sess = window.TD.gateways.find.sessions;
  return (
    <section className="tg-sec">
      <TG_Head eyebrow="Find" title={<>Someone new to <em>sit with</em></>} link="Browse practitioners" />
      <article className="tg-prac">
        <div className="tg-prac-portrait"><img src={f.portrait} alt="" /></div>
        <div className="tg-prac-body">
          <div className="tg-prac-eye">Suggested for you</div>
          <h3 className="tg-prac-name">{f.name}</h3>
          <div className="tg-prac-mod">{f.mod} · {f.followers} following</div>
          <p className="tg-prac-blurb">“{f.blurb}”</p>
          <div className="tg-prac-sessions">
            {sess.map((s,i)=>(
              <div key={i} className="tg-prac-sess">
                <div><div className="tg-sess-t">{s.title}</div><div className="tg-sess-m">{s.meta}</div></div>
                <div className="tg-sess-price">${s.price}</div>
              </div>
            ))}
          </div>
          <button className="tg-btn">View profile</button>
        </div>
      </article>
    </section>
  );
}

// ── 5 · Bazaar — an object for where you are ──
function TG_Bazaar(){
  const b = window.TD.gateways.bazaar;
  return (
    <section className="tg-sec">
      <TG_Head eyebrow="Bazaar" title={<>An object for <em>where you are</em></>} link="Browse the Bazaar" />
      <div className="tg-baz">
        <article className="tg-baz-feat">
          <div className="tg-baz-img"><img src={b.featured.cover} alt="" /></div>
          <div className="tg-baz-body">
            <div className="tg-baz-eye">Chosen for tending the mind</div>
            <h3 className="tg-baz-name">{b.featured.name}</h3>
            <div className="tg-baz-energy">{b.featured.energy}</div>
            <p className="tg-baz-blurb">{b.featured.blurb}</p>
            <div className="tg-baz-origin"><span className="tg-baz-pin" />Hand-sourced · {b.featured.origin}</div>
            <div className="tg-baz-buy"><span className="tg-baz-price">${b.featured.price.toFixed(2)}</span><button className="tg-btn">Add to your space</button></div>
          </div>
        </article>
        <div className="tg-baz-picks">
          {b.picks.map((p,i)=>(
            <button key={i} className="tg-baz-pick">
              <span className="tg-baz-pick-cover"><img src={p.cover} alt="" /></span>
              <span className="tg-baz-pick-b">
                <span className="tg-baz-pick-energy" style={{'--c':p.intent}}><span className="tg-baz-pick-dot" />{p.energy}</span>
                <span className="tg-baz-pick-name">{p.name}</span>
              </span>
              <span className="tg-baz-pick-price">${p.price}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function TodayGateways(){
  return (
    <div className="tg">
      <TG_UpNext />
      <TG_Practice />
      <TG_Discover />
      <TG_Find />
      <TG_Bazaar />
      <div className="tg-close">— that’s the shape of today. the rest is yours to keep —</div>
    </div>
  );
}

Object.assign(window, { TodayGateways, TG_UpNext, TG_Practice, TG_Discover, TG_Find, TG_Bazaar, TG_Head, TGI });
