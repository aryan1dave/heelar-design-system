/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Session detail · NATIVE translation (Phase 4)
// Faithful translation of client/session-page-a.jsx + session-data.jsx
// to phone ergonomics: full-bleed hero, collapsing header, the Letter,
// the PACE BAR (native replacement for the desktop scroll-clock — a
// proportional, tap-to-open ribbon of the hour), reactions, the frame,
// and a persistent thumb-zone book CTA. UX/copy unchanged; container
// and interaction grammar are native. Booking is a bottom SHEET
// (window.SessionBookSheet, see app-session-book.jsx).
//   props: avail = open | soldout | paused   ·   booking = null|step|state
// ════════════════════════════════════════════════════════════
const { useState: useNSS, useRef: useNSR, useEffect: useNSE } = React;

const NIco = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  share:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  save:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  star:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.6 6.6L21 9.2l-5 4.3 1.6 6.5L12 16.9 6.4 20l1.6-6.5-5-4.3 6.4-.6z"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  person:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  language:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>,
  gallery:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  notes:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="14" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>,
  envelope:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>,
  recordOff:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  recordOn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4" fill="currentColor" stroke="none"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
  starN:(p={})=><svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/></svg>,
};
window.NIco = NIco;

const NS = {
  prac:{ name:'Aaron Quinn', modality:'Yoga & breathwork teacher', place:'Ubud, Bali', tz:'WITA · UTC+8', rating:'4.9', reviews:218, portrait:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&h=240&fit=crop' },
  pillar:'Body',
  title:'First-light breath & ashtanga',
  eyebrow:'Online session',
  tagline:'A sixty-minute private hour with Aaron — half breath, half slow ashtanga, all online. Best held before the day arrives at you.',
  tags:['Ashtanga','Pranayama','Breathwork','Slow practice','Trauma-informed'],
  duration:'60 min', price:75, currency:'£', languages:'English & Bahasa Indonesia',
  gallery:[
    'https://images.unsplash.com/photo-1545389336-cf090694435e?w=900&h=1100&fit=crop',
    'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&h=600&fit=crop',
  ],
  intent:'Most people who book this hour aren’t looking to <em>get fit</em>. They’re looking for a way back into the body they had to leave in order to get through last week. We use breath as the door, and the ashtanga as a way to walk through it slowly. <strong>There is nothing to perform here. Only to arrive.</strong>',
  themes:[
    { h:'How we begin', b:'The first few minutes are arrival. You sit, I sit, and we let the breath find its own rhythm before either of us starts talking. There is no demand to be ready when we begin — the work starts wherever the body actually is.' },
    { h:'Why slowness', b:'Most online yoga skips the pace at which the nervous system can integrate. We do half-primary at a pace that lets you feel each transition. The point is not to do the asanas correctly — it is to be present in the body while you’re doing them.' },
    { h:'What you’ll leave with', b:'Three or four breath shapes you can return to on your own. A single question to carry into the rest of the day. And — if it lands — the felt sense that the body remembered how to set things down.' },
  ],
  movements:[
    { n:'Arriving', mins:'00–05', len:5, desc:'We sit. The breath finds its own rhythm before either of us talks. You don’t have to be ready when we begin — we use the first minutes to arrive.' },
    { n:'Pranayama', mins:'05–25', len:20, desc:'Two or three breath shapes, chosen for what the day’s asking. Mostly extended-exhale work — the cheapest, most direct way to tell the body the threat is over.' },
    { n:'Slow ashtanga', mins:'25–55', len:30, desc:'Half-primary, on camera together, at a pace that lets you feel each transition. The point is not to do the asanas correctly — it’s to be present in the body while you’re doing them.' },
    { n:'Stillness', mins:'55–60', len:5, desc:'And a single question to carry into the rest of the day. You don’t have to answer it. You just have to carry it.' },
  ],
  reactions:[
    { text:'I came in tight as a wire and left as if I’d been laid in shade. Aaron pays a kind of attention that is rare. He didn’t try to fix anything — he just made it possible for the body to remember it could let go.', name:'Mira', where:'London', hour:'third hour with Aaron', when:'two weeks ago', rating:5, featured:true },
    { text:'I have never been told to breathe and actually believed I knew how to.', name:'James', where:'Sydney', hour:'first hour', rating:5 },
    { text:'The hour ended and I just sat in the chair for ten minutes. In a good way.', name:'Priya', where:'Berlin', hour:'second hour', rating:5 },
  ],
  frame:{
    near:[
      { k:'Before', t:'Sleep enough the night before, if you can. Skip food or heavy coffee in the hour before — water is good. Flag anything flared-up on the intake so Aaron can shape the hour around it.' },
      { k:'Have nearby', t:'A mat or rug, a blanket, a glass of water, and somewhere quiet you won’t be interrupted for an hour. Bare feet are best; loose clothes too.' },
      { k:'After', t:'Move slowly back into the day. No screens for ten minutes if you can. Drink water. Aaron sends a short morning-after note tomorrow.' },
    ],
    hold:[
      { ic:'notes', t:'A short intake before we begin', b:'A few questions Aaron reads ahead — so the hour can shape itself around you.' },
      { ic:'shield', t:'Heelar’s standard consent', b:'Signed once on first booking. Nothing recorded, here.' },
      { ic:'recordOff', t:'Aaron doesn’t record', b:'What happens in the room stays there.' },
      { ic:'envelope', t:'A morning-after note', b:'A short letter from Aaron the day after — a single thing to carry.' },
    ],
  },
};
window.NS = NS;

// ─── the PACE BAR — native replacement for the scroll-clock dial ───
// A proportional ribbon of the hour: segment widths = minutes. Tap a
// segment to open it. The proportions carry the "pace" the clock gave;
// no scroll-jack, no hover — pure native tap.
function PaceBar() {
  const M = NS.movements;
  const total = M.reduce((a,m)=>a+m.len,0);
  const [active, setActive] = useNSS(0);
  const a = M[active];
  // boundary ticks (cumulative minutes) → 00,05,25,55,60
  let acc = 0; const bounds = [0, ...M.map(m=>(acc+=m.len))];
  return (
    <section className="sd-pace">
      <div className="sd-sec-eye"><span className="sd-eye-line" />What we’ll do together</div>
      <h2 className="sd-h2">The hour, in <em>four movements</em></h2>
      <p className="sd-pace-lede">Half breath, half slow ashtanga. Aaron shapes the hour around whatever you bring to it — tap each part to see inside.</p>

      <div className="sd-pace-ribbon" role="tablist" aria-label="The shape of the hour">
        {M.map((m,i)=>(
          <button key={i} role="tab" aria-selected={i===active}
            className={"sd-seg"+(i===active?' on':'')}
            style={{ flexGrow:m.len }}
            onClick={()=>setActive(i)}>
            <span className="sd-seg-num">{String(i+1).padStart(2,'0')}</span>
          </button>
        ))}
      </div>
      <div className="sd-pace-scale">
        {bounds.map((b,i)=>(
          <span key={i} className="sd-tick" style={{ left:(b/total*100)+'%' }}>{String(b).padStart(2,'0')}</span>
        ))}
      </div>

      <div className="sd-pace-card" key={active}>
        <div className="sd-pace-card-eye"><span className="sd-pace-card-num">{String(active+1).padStart(2,'0')}</span><span className="sd-pace-card-of">of 04</span><span className="sd-pace-card-mins">{a.mins} · {a.len} min</span></div>
        <div className="sd-pace-card-name">{a.n}</div>
        <p className="sd-pace-card-desc">{a.desc}</p>
      </div>
    </section>
  );
}

function SessionDetail({ avail='open', booking=null, initScroll=null, recording=false, firstFree=false, onClose }) {
  const [scrolled, setScrolled] = useNSS(false);
  const [book, setBook] = useNSS(booking);
  const [openTheme, setOpenTheme] = useNSS(0);
  const [openCare, setOpenCare] = useNSS(0);
  const scRef = useNSR(null);
  useNSE(()=>{
    if(!initScroll || !scRef.current) return;
    const el = scRef.current.querySelector(initScroll);
    if(el){ scRef.current.scrollTop = el.offsetTop - 8; setScrolled(true); }
  }, [initScroll]);
  const p = NS.prac;
  const onScroll = (e)=> setScrolled(e.currentTarget.scrollTop > 220);
  const openBook = ()=> setBook(avail==='soldout'?'waitlist':avail==='paused'?null:'time');
  const stars = (n)=> Array.from({length:5},(_,i)=><NIco.star key={i} style={{width:13,height:13,color:i<n?'#F9A333':'var(--sand-300)'}} />);
  const featured = NS.reactions.find(r=>r.featured);
  const supporting = NS.reactions.filter(r=>!r.featured);
  // recording is a creator toggle (default off for a healing platform)
  const holdItems = recording
    ? NS.frame.hold.map(it =>
        it.ic==='recordOff' ? { ic:'recordOn', t:'This hour is recorded', b:'Yours to revisit for 30 days after — privately, never shared. Ask Aaron to pause the recording any time, for any part.' }
        : it.t==='Heelar’s standard consent' ? { ...it, b:'Signed once on first booking — including your consent to be recorded.' }
        : it)
    : NS.frame.hold;

  if (avail==='loading') {
    return (
      <div className="sd">
        <div className="sd-scroll">
          <div className="sd-skel-hero" />
          <div className="sd-skel-body">
            <div className="sd-skel-line w55" /><div className="sd-skel-line w90" /><div className="sd-skel-line w80" />
            <div className="sd-skel-byline"><span className="sd-skel-av" /><span className="sd-skel-line w45" style={{height:13}} /></div>
            <div className="sd-skel-facts">{[0,1,2,3].map(i=><span key={i} className="sd-skel-chip" />)}</div>
            <div className="sd-skel-block" />
            <div className="sd-skel-ribbon" />
          </div>
        </div>
        <div className="sd-bookbar"><div className="sd-skel-price" /><div className="sd-skel-btn" /></div>
      </div>
    );
  }

  return (
    <div className="sd">
      {/* collapsing mini-header */}
      <div className={"sd-mini"+(scrolled?' vis':'')}>
        <button className="sd-mini-back" onClick={onClose}><NIco.back /></button>
        <div className="sd-mini-info"><span className="sd-mini-title">{NS.title}</span><span className="sd-mini-meta">with {p.name} · {NS.currency}{NS.price}</span></div>
        <button className="sd-mini-save" aria-label="Save"><NIco.save /></button>
      </div>

      <div className="sd-scroll" ref={scRef} onScroll={onScroll}>
        {/* full-bleed hero */}
        <div className="sd-hero">
          <img className="sd-hero-img" src={NS.gallery[0]} alt="" />
          <span className="sd-hero-scrim" />
          <div className="sd-hero-top">
            <button className="sd-fab" onClick={onClose}><NIco.back /></button>
            <div className="sd-fab-row"><button className="sd-fab" aria-label="Share"><NIco.share /></button><button className="sd-fab" aria-label="Save"><NIco.save /></button>{window.ReportFab && <window.ReportFab kind="session" />}</div>
          </div>
          <button className="sd-hero-gallery"><NIco.gallery /> {NS.gallery.length}</button>
          <div className="sd-hero-foot">
            <span className="sd-hero-pillar">{NS.pillar}</span>
          </div>
        </div>

        {/* title block */}
        <div className="sd-head">
          <div className="sd-eyebrow">{NS.eyebrow}<span className="sd-eye-dot" /><em>with {p.name}</em></div>
          <h1 className="sd-title">{NS.title}</h1>
          <p className="sd-tagline">{NS.tagline}</p>
          <div className="sd-tags">{NS.tags.map((t,i)=><span key={i} className="sd-tag">{t}</span>)}</div>

          <div className="sd-byline">
            <img className="sd-byline-av" src={p.portrait} alt={p.name} />
            <div className="sd-byline-text"><span className="sd-byline-name">{p.name}</span><span className="sd-byline-mod">{p.modality}</span></div>
            <div className="sd-byline-rating"><NIco.star style={{width:13,height:13,color:'#F9A333'}} /><strong>{p.rating}</strong><em>· {p.reviews}</em></div>
          </div>

          <div className="sd-facts">
            <div className="sd-fact"><NIco.clock /><span><strong>{NS.duration}</strong></span></div>
            <div className="sd-fact"><NIco.person /><span><strong>1:1</strong> just you</span></div>
            <div className="sd-fact"><NIco.video /><span><strong>Online</strong> Heelar’s room</span></div>
            <div className="sd-fact"><NIco.language /><span>{NS.languages}</span></div>
          </div>
        </div>

        {avail==='paused' && (
          <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">Aaron is resting right now</div><div className="sd-gap-s">Not taking new bookings until he returns. Follow to hear when the door opens again — your place won’t be lost.</div></div></div>
        )}
        {avail==='soldout' && (
          <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">Fully booked this season</div><div className="sd-gap-s">Aaron keeps his 1:1 calendar small and intentional. Join the waitlist — you’ll be the first to know when an hour opens.</div></div></div>
        )}

        {/* the Letter */}
        <section className="sd-letter">
          <div className="sd-sec-eye"><span className="sd-eye-line" />What this hour is</div>
          <h2 className="sd-h2">An invitation, <em>and a shape</em></h2>
          <p className="sd-letter-intent" dangerouslySetInnerHTML={{ __html: NS.intent }} />
          <div className="sd-letter-img"><img src={NS.gallery[1]} alt="" /><div className="sd-letter-sig"><img src={p.portrait} alt="" /><div><span className="sd-letter-sig-name">Aaron</span><span className="sd-letter-sig-where">Ubud · before booking, with you</span></div></div></div>
          <ul className="sd-themes">
            {NS.themes.map((t,i)=>(
              <li key={i} className={"sd-theme"+(openTheme===i?' open':'')}>
                <button className="sd-theme-eye" onClick={()=>setOpenTheme(openTheme===i?-1:i)} aria-expanded={openTheme===i}>
                  <span className="sd-theme-num">{String(i+1).padStart(2,'0')}</span>
                  <span className="sd-theme-name">{t.h}</span>
                  <span className="sd-theme-chev" aria-hidden>+</span>
                </button>
                <div className="sd-theme-wrap"><p className="sd-theme-body">{t.b}</p></div>
              </li>
            ))}
          </ul>
        </section>

        {/* the pace bar */}
        <PaceBar />

        {/* reactions */}
        <section className="sd-rx">
          <div className="sd-sec-eye"><span className="sd-eye-line" />What landed afterwards</div>
          <h2 className="sd-h2">Notes from <em>Aaron’s hours</em></h2>
          <article className="sd-rx-feat">
            <div className="sd-rx-stars">{stars(featured.rating)}</div>
            <p className="sd-rx-quote">“{featured.text}”</p>
            <div className="sd-rx-attr"><span className="sd-rx-av">{featured.name[0]}</span><div><span className="sd-rx-name">{featured.name} · {featured.where}</span><span className="sd-rx-meta">{featured.hour} · {featured.when}</span></div></div>
          </article>
          <div className="sd-rx-row">
            {supporting.map((r,i)=>(
              <article key={i} className="sd-rx-card"><div className="sd-rx-stars sm">{stars(r.rating)}</div><p className="sd-rx-card-q">“{r.text}”</p><div className="sd-rx-attr sm"><span className="sd-rx-av">{r.name[0]}</span><div><span className="sd-rx-name">{r.name} · {r.where}</span><span className="sd-rx-meta">{r.hour}</span></div></div></article>
            ))}
          </div>
          <button className="sd-rx-all">Read all {p.reviews} reviews of Aaron’s work <NIco.arrR /></button>
        </section>

        {/* the frame */}
        <section className="sd-frame">
          <div className="sd-sec-eye centre"><span className="sd-eye-line" />The frame around the work</div>
          <h2 className="sd-h2 centre">What you’ll need, <em>and how we hold it</em></h2>
          <div className="sd-frame-group">
            <div className="sd-frame-head">Before, nearby, after</div>
            {NS.frame.near.map((r,i)=>(
              <div key={i} className={"sd-frame-acc"+(openCare===i?' open':'')}>
                <button className="sd-frame-acc-head" onClick={()=>setOpenCare(openCare===i?-1:i)} aria-expanded={openCare===i}><span className="sd-frame-k">{r.k}</span><span className="sd-frame-chev" aria-hidden>+</span></button>
                <div className="sd-frame-acc-wrap"><p className="sd-frame-t">{r.t}</p></div>
              </div>
            ))}
          </div>
          <div className="sd-frame-group">
            <div className="sd-frame-head">How we hold it</div>
            {holdItems.map((r,i)=>(
              <div key={i} className="sd-frame-hold"><span className="sd-frame-ic">{NIco[r.ic]()}</span><div><div className="sd-frame-hold-t">{r.t}</div><div className="sd-frame-hold-b">{r.b}</div></div></div>
            ))}
          </div>
        </section>

        <div className="sd-scroll-pad" />
      </div>

      {/* thumb-zone book bar */}
      {avail==='open' && firstFree && <div className="sd-freefirst"><NIco.starN style={{width:13,height:13,color:'var(--royale-green)'}} />Your first hour with Aaron is <em>on him</em> — only pay if you return</div>}
      <div className="sd-bookbar">
        <div className="sd-bookbar-price">{firstFree && avail==='open' ? <><span className="sd-price-num">Free</span><span className="sd-price-per">first hour · then {NS.currency}{NS.price}</span></> : <><span className="sd-price-num">{NS.currency}{NS.price}</span><span className="sd-price-per">per session</span></>}</div>
        <button className="sd-book" onClick={openBook}>
          {avail==='soldout' ? <>Join the waitlist<NIco.arrR /></> : avail==='paused' ? <>Notify me<NIco.bell /></> : firstFree ? <>Book your first hour<NIco.arrR /></> : <>Hold a time with Aaron<NIco.arrR /></>}
        </button>
      </div>

      {book && window.SessionBookSheet && <window.SessionBookSheet open={book} recording={recording} firstFree={firstFree} onClose={()=>setBook(null)} />}
    </div>
  );
}

window.SessionDetail = SessionDetail;
window.PaceBar = PaceBar;
