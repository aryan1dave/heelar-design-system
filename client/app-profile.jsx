/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner profile (Phase 4) · the human surface.
// "Instagram for healing": a practitioner curating their own space.
// Native translation of the Studio-direction profile, rebuilt in the
// current language — breathing-halo header, curated BENTO grid as the
// hero, sticky Grid/Offerings/About tabs, story highlights, the Letter,
// a thumb-zone book bar. Trust through presence + curation, never a
// ratings wall. Reuses window.HStar + window.HCard.
//   state: rich | sparse | paused | loading   ·   tab: grid|offerings|about
//   collapsed: boolean (sticky mini-header)  ·  filter: grid filter
// ════════════════════════════════════════════════════════════
const { useState: usePPS, useRef: usePPR, useEffect: usePPE } = React;
// CD-26 · read-in affordance for reflections + their replies (the reception)
function PPReadIn(){
  const [on,setOn]=usePPS(false);
  return (<>
    <button className="pp-readin" onClick={()=>setOn(v=>!v)}><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>{on?'Showing originals':'Read in your language'}</button>
    {on && <div className="pp-readin-note"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>Machine-rendered so you can follow along. Each reflection — and any reply — was written in their own words; the original is what stands.</div>}
  </>);
}
// self-contained North Star (two-path) so the profile never depends on the shell
const PStar = ({ cut = 'var(--sand-150,#f4f0e9)', ...p }) => (
  <svg viewBox="0 0 1024 1024" fill="none" {...p}>
    <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/>
    <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={cut}/>
  </svg>
);
const PCard = window.HCard;

const PIco = {
  pin:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>,
  star:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.6 6.6L21 9.2l-5 4.3 1.6 6.5L12 16.9 6.4 20l1.6-6.5-5-4.3 6.4-.6z"/></svg>,
  send:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  head:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 1 1 0 0 1-1-1v-4zM20 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 1 1 0 0 0 1-1v-4z"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  book:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
};

const PRAC = {
  name:'Gaurav', surname:'Harchwani', pronouns:'he/him',
  modalities:'Sound healing · nervous-system work', location:'Ubud, Bali',
  rating:'4.9', reviews:127, followers:842, sessions:3,
  tagline:'I help the body remember how to rest.',
  portrait:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=320&fit=crop',
  cover:'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&h=600&fit=crop',
};

const FILTERS = ['All','Sessions','Photos','Quotes','Audio'];

// the practitioner's wall — calm cards (image, caption below on sand), with
// the occasional full-width piece and cream quote card for rhythm.
const BENTO = [
  { id:1, span:'wide', kind:'photo', offering:'session', acc:'session', tag:'Session · £85', img:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=700&h=440&fit=crop', t:'Sunset sound bath', m:'45 min · 1:1 session', cap:'Last Sunday’s sunset bath on the deck. Fourteen people, seven bowls, one long exhale.' },
  { id:2, span:'sq', kind:'photo', img:'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600&h=600&fit=crop', t:'Republic of breath', m:'photo essay', cap:'The breath is the one thing you carry everywhere. We forget how to use it.' },
  { id:3, span:'sq', kind:'quote', text:'Stillness is not the absence of sound — it’s the presence of yourself.', attr:'a session note' },
  { id:4, span:'sq', kind:'audio', img:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=600&fit=crop', t:'Morning attunement', m:'audio · 12 min', dur:'12 min' },
  { id:5, span:'sq', kind:'video', img:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=600&fit=crop', t:'What a sound hour feels like', m:'video · 8:30', dur:'8:30' },
  { id:6, span:'sq', kind:'photo', img:'https://images.unsplash.com/photo-1540206395-68808572332f?w=600&h=600&fit=crop', t:'The studio', m:'photo', cap:'Where it all happens. Morning light, before anyone arrives.' },
  { id:7, span:'sq', kind:'article', img:'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&h=600&fit=crop', t:'Notes on coherence', m:'article · 8 min', read:'8 min' },
  { id:8, span:'sq', kind:'photo', offering:'workshop', acc:'workshop', tag:'Workshop', img:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=600&fit=crop', t:'Sunday circle', m:'workshop · Apr 28', cap:'The Sunday men’s circle. We open with settling, close on a single line each.' },
  { id:9, span:'sq', kind:'audio', img:'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=600&fit=crop', t:'Bowls for sleep', m:'audio · 22 min', dur:'22 min' },
  { id:10, span:'wide', kind:'photo', img:'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=700&h=440&fit=crop', t:'Bali, between sessions', m:'photo', cap:'The rice terraces at first light. This is where I come back to myself.' },
  { id:11, span:'sq', kind:'quote', text:'Your body kept the score so your mind could keep going. We can put the pen down now.', attr:'from a recent retreat' },
  { id:12, span:'sq', kind:'photo', img:'https://images.unsplash.com/photo-1528319725582-ddc096101511?w=600&h=600&fit=crop', t:'Bowls at rest', m:'photo', cap:'Seven Himalayan bowls, between breaths.' },
];

// ─── the reel · the universal tap-in (reuses the Discover reels idiom),
//     scoped to this practitioner. Photo / video / audio / article / quote,
//     each handing off to its full player where there is one. ───
function ReelCard({ it, d }) {
  const [saved, setSaved] = usePPS(false);
  if (it.kind === 'quote') {
    return (
      <div className="pr-card quote">
        <div className="pr-q-mark"><PStar cut="var(--royale-green)" /></div>
        <div className="pr-q-text">“{it.text}”</div>
        <div className="pr-q-attr">— {it.attr}</div>
        <div className="pr-actions"><button className={"pr-ico"+(saved?' on':'')} onClick={()=>setSaved(s=>!s)}><PIco.book /></button><button className="pr-ico"><PIco.send /></button></div>
      </div>
    );
  }
  const media = it.kind==='video' || it.kind==='audio';
  return (
    <div className="pr-card">
      <div className="pr-img"><img src={it.img} alt="" />
        {it.kind==='video' && <span className="pr-play"><PIco.play /></span>}
        {it.kind==='audio' && <span className="pr-wave">{[...Array(13)].map((_,i)=><span key={i} style={{height:(20+30*Math.abs(Math.sin(i*1.3)))+'%'}} />)}</span>}
      </div>
      <div className="pr-body">
        <div className="pr-author"><img src={d.portrait} alt="" /><div><div className="pr-author-n">{d.name} {d.surname}</div><div className="pr-author-m">{d.modalities}</div></div></div>
        {it.cap && <div className="pr-cap">{it.cap}</div>}
        {(media || it.kind==='article') && <div className="pr-title">{it.t}</div>}
        <div className="pr-actions">
          {it.kind==='video' && <button className="pr-cta">Watch · {it.dur}<PIco.arr /></button>}
          {it.kind==='audio' && <button className="pr-cta">Listen · {it.dur}<PIco.arr /></button>}
          {it.kind==='article' && <button className="pr-cta">Read · {it.read}<PIco.arr /></button>}
          <button className={"pr-ico"+(saved?' on':'')} onClick={()=>setSaved(s=>!s)}><PIco.book /></button>
          <button className="pr-ico"><PIco.send /></button>
        </div>
      </div>
    </div>
  );
}

function Reel({ items, start, label, d, onClose }) {
  const feedRef = usePPR(null);
  const [active, setActive] = usePPS(start || 0);
  usePPE(()=>{ const el=feedRef.current; if(!el) return; requestAnimationFrame(()=>{ const c=el.children[start]; if(c) el.scrollTop=c.offsetTop; setActive(start||0); }); },[start]);
  const onScroll = (e)=>{ const el=e.currentTarget; const i=Math.round(el.scrollTop/el.clientHeight); if(i!==active) setActive(i); };
  return (
    <div className="pr-overlay" onClick={onClose}>
      <button className="pr-close" onClick={onClose}><PIco.x /></button>
      {label && <div className="pr-label">{label}</div>}
      <div className="pr-prog">{items.map((_,i)=><span key={i} className={"pr-ps"+(i<active?' done':i===active?' active':'')}><span className="pr-pf" /></span>)}</div>
      <div className="pr-feed" ref={feedRef} onScroll={onScroll} onClick={(e)=>e.stopPropagation()}>
        {items.map((it,i)=><ReelCard key={it.id||i} it={it} d={d} />)}
      </div>
    </div>
  );
}

// ─── about · the editorial page: facts + what clients feel ───
const PP_FACTS = ['9 years with the bowls', '3,200 hours held', 'Trauma-informed', 'Works in EN · ID'];
const PP_FELT = {
  avg: '4.9', count: 127,
  aspects: [['Empathy', 4.9], ['Knowledge', 4.8], ['Punctuality', 4.7]],
  reviews: [
    { stars: 5, who: 'Mira S.', date: 'May 2026', body: 'I cried for the first time in years — and it felt completely safe to. Gaurav holds the room like he has all the time in the world.', reply: 'Thank you, Mira. The tears were yours; I just kept the room quiet enough for them.' },
    { stars: 5, who: 'Tom H.', date: 'Apr 2026', body: 'Came for the bowls, stayed for how seen I felt. No performance, no script — just careful attention.' },
    { stars: 4, who: 'Anouk V.', date: 'Apr 2026', body: 'Deeply restful. The hour goes quickly — I only wish the evening slots came up more often.' },
  ],
};

function Header({ d, sparse, web, paused, onBook }) {
  return (
    <div className="pp-header">
      <div className="pp-portrait">
        <img src={d.portrait} alt={d.name} />
        <span className="pp-avail" title="Available" />
      </div>
      <div className="pp-crest"><span className="pp-crest-star"><PStar cut="var(--sand-50,#fdfcfa)" /></span>Practitioner<span className="pp-crest-dot" /><PIco.pin />{d.location}</div>
      <h1 className="pp-name">{d.name} {d.surname}</h1>
      <p className="pp-tagline">“{d.tagline}”</p>
      <div className="pp-mods">{d.modalities.split(' · ').map(m=><span key={m} className="pp-mod">{m}</span>)}</div>
      <div className="pp-meta pp-meta-stats">
        <span className="pp-meta-i"><PIco.star style={{color:'#F9A333',width:13,height:13}} />{d.rating}{!sparse && <span className="pp-meta-d">· {d.reviews}</span>}</span>
        <span className="pp-meta-sep" />
        <span className="pp-meta-i">{sparse?'New here':d.followers+' following'}</span>
        <span className="pp-meta-sep" />
        <span className="pp-meta-i">{d.sessions} offerings</span>
      </div>
      {web && (
        <div className="pp-webactions">
          <button className="pp-follow">Follow</button>
          <button className="pp-book" onClick={onBook}>{paused ? 'Notify me' : 'Book a session'}</button>
          <button className="pp-msg" aria-label="Message"><PIco.send /></button>
        </div>
      )}
    </div>
  );
}

// ─── the book sheet · 'Book a session' → choose the 1:1; the session page
//     carries time · intake · payment (the built booking flow) ───
const PP_BOOKABLE = [
  { id:'b1', t:'Sunset sound bath', m:'75 min · 1:1 · video or in person', p:'£85', img:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=240&h=240&fit=crop' },
  { id:'b2', t:'Morning attunement', m:'45 min · 1:1 · video', p:'£55', img:'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=240&h=240&fit=crop' },
];
function BookSheet({ d, away, single, onClose }) {
  const list = single ? PP_BOOKABLE.slice(0,1) : PP_BOOKABLE;
  const [pick, setPick] = usePPS(single ? list[0] : null);
  return (
    <div className="pp-sheet-scrim" onClick={onClose}>
      <div className="pp-sheet" onClick={(e)=>e.stopPropagation()}>
        <div className="pp-sheet-grab" />
        {!pick ? (<>
          <div className="pp-sheet-t">Book a session with {d.name}</div>
          <div className="pp-sheet-s">{away ? 'Fully booked just now — next openings in July. You’ll pick a date ahead.' : 'Choose where to begin — you’ll pick a time on the next step.'}</div>
          <div className="pp-sheet-rows">
            {PP_BOOKABLE.map((b)=>(
              <button key={b.id} className="pp-sheet-row" onClick={()=>setPick(b)}>
                <img className="pp-sheet-img" src={b.img} alt="" />
                <span className="pp-sheet-mid"><span className="pp-sheet-rt">{b.t}</span><span className="pp-sheet-rm" style={{display:'block'}}>{b.m}</span></span>
                <span className="pp-sheet-price">{b.p}</span>
                <PIco.arr className="chev" />
              </button>
            ))}
          </div>
          <div className="pp-sheet-cap"><PStar cut="var(--bg-page)" /><span>Times, intake &amp; payment happen on the session’s own page — nothing is charged from here.</span></div>
        </>) : (<>
          <div className="pp-sheet-t">{pick.t}</div>
          <div className="pp-sheet-s">{pick.m} · {pick.p}{away ? ' · next openings in July' : ''}</div>
          <div className="pp-sheet-go-card">
            <img src={d.portrait} alt="" />
            <span><span className="pp-sheet-go-t" style={{display:'block'}}>Continues on the session page</span><span className="pp-sheet-go-s" style={{display:'block'}}>Pick a time in your timezone, a short intake, then payment — and {d.name}’s note lands in your hub.</span></span>
          </div>
          <button className="pp-sheet-open" onClick={onClose}>Open {pick.t}</button>
          {!single && <button className="pp-sheet-back" onClick={()=>setPick(null)}>Back to choices</button>}
        </>)}
      </div>
    </div>
  );
}

function PractitionerProfile({ state='rich', tab:initTab='grid', collapsed=false, filter:initFilter='All', reel:initReel=null, web=false, initScroll=0, bookSheet=false, singleSession=false, onClose }) {
  const [tab, setTab] = usePPS(initTab);
  const [filter, setFilter] = usePPS(initFilter);
  // reel: null | { items, start, label } — content only (offerings route to detail, never the reel)
  const REEL_CONTENT = BENTO.filter(b=>!b.offering);
  const initReelObj = initReel ? {
    items: REEL_CONTENT,
    start: initReel==='audio' ? REEL_CONTENT.findIndex(b=>b.kind==='audio')
         : initReel==='video' ? REEL_CONTENT.findIndex(b=>b.kind==='video')
         : initReel==='quote' ? REEL_CONTENT.findIndex(b=>b.kind==='quote')
         : 0,
    label: null
  } : null;
  const [reel, setReel] = usePPS(initReelObj);
  const [book, setBook] = usePPS(bookSheet);
  const [scrolled, setScrolled] = usePPS(false);
  const scRef = usePPR(null);
  const onScroll = (e)=>{ const t = e.currentTarget.scrollTop; setScrolled(t > 150); };
  usePPE(()=>{ if (!initScroll) return; let tries = 0; const go = ()=>{ const sc = scRef.current; if (!sc) return; if (sc.scrollHeight > sc.clientHeight + 80) { sc.scrollTop = Math.min(initScroll, sc.scrollHeight - sc.clientHeight); } else if (++tries < 30) setTimeout(go, 300); }; requestAnimationFrame(go); }, [initScroll]);
  const d = PRAC;
  const sparse = state === 'sparse';
  const paused = state === 'paused';
  const away = state === 'away';
  const openTile = (t)=> {
    // offerings (session / workshop / course) → their detail page, not the reel
    if (t.offering) {
      setTab('offerings');
      const sc = scRef.current; const tabsEl = sc && sc.querySelector('.pp-tabs');
      if (sc && tabsEl) sc.scrollTo({ top: tabsEl.offsetTop, behavior:'smooth' });
      return;
    }
    // content glimpses (photo / quote / video / audio / article) → the reel
    const content = BENTO.filter(b=>!b.offering);
    setReel({ items:content, start:Math.max(0, content.findIndex(b=>b.id===t.id)), label:null });
  };

  if (state === 'error') {
    return (
      <div className={"pp"+(web?' pp-web':'')}>
        <button className="pp-back" onClick={onClose}><PIco.back />Back</button>
        <div className="pp-error">
          <span className="pp-error-star"><PStar /></span>
          <div className="pp-error-t">This profile couldn’t load just now</div>
          <p className="pp-error-s">Your connection, not {PRAC.name} — nothing here is lost. Try again in a moment.</p>
          <button className="pp-error-retry">Try again</button>
        </div>
      </div>
    );
  }

  if (state === 'loading') {
    return (
      <div className={"pp"+(web?' pp-web':'')}>
        <div className="pp-skel">
          <div className="pp-skel-portrait" />
          <div className="pp-skel-line" style={{width:'46%',margin:'18px auto 0'}} />
          <div className="pp-skel-line" style={{width:'66%',margin:'12px auto 0'}} />
          <div className="pp-skel-tabs" />
        </div>
        <div className="pp-skel-bento">{[0,1,2,3,4,5].map(i=><span key={i} className="pp-skel-tile" />)}</div>
      </div>
    );
  }

  return (
    <div className={"pp"+(web?' pp-web':'')}>
      {/* sticky mini-header (collapsed on scroll) */}
      <div className={"pp-mini" + ((collapsed||scrolled)?' vis':'')}>
        <div className="pp-mini-in">
          <button className="pp-mini-back" onClick={onClose}><PIco.back /></button>
          <img className="pp-mini-av" src={d.portrait} alt="" />
          <div className="pp-mini-info"><span className="pp-mini-name">{d.name} {d.surname}</span><span className="pp-mini-meta"><PIco.star style={{color:'#F9A333',width:11,height:11}} /> {d.rating} · {d.location}</span></div>
        </div>
      </div>

      <div className="pp-scroll" ref={scRef} onScroll={onScroll}>
        <button className="pp-back" onClick={onClose}><PIco.back />Back</button>
        <Header d={d} sparse={sparse} web={web} paused={paused} onBook={()=>!paused && setBook(true)} />

        {paused && (
          <div className="pp-paused"><span className="pp-paused-dot" /><div><div className="pp-paused-t">Gaurav is resting right now</div><div className="pp-paused-s">Not taking new bookings until July. Follow to hear when the door opens again.</div></div></div>
        )}
        {away && (
          <div className="pp-away"><span className="pp-away-dot" /><div><div className="pp-away-t">Fully booked just now</div><div className="pp-away-s">Next openings in July — you can book ahead, and Gaurav’s note still arrives the day you do.</div></div></div>
        )}

        {/* sticky tabs */}
        <div className="pp-tabs">
          {['grid','offerings','about'].map(t=>(
            <button key={t} className={"pp-tab"+(tab===t?' on':'')} onClick={()=>setTab(t)}>{t[0].toUpperCase()+t.slice(1)}</button>
          ))}
        </div>

        {/* ─── GRID (the bento — the hero) ─── */}
        {tab==='grid' && (
          <div className="pp-gridtab">
            {!sparse && (
              <div className="pp-filters">{FILTERS.map(f=><button key={f} className={"pp-fpill"+(filter===f?' on':'')} onClick={()=>setFilter(f)}>{f}</button>)}</div>
            )}
            {sparse ? (
              <div className="pp-bento sparse">
                <button className="pp-tile span-wide" onClick={()=>openTile(BENTO[0])}><span className="pp-tile-img"><img src={BENTO[0].img} alt="" /><span className="pp-tile-tag session">{BENTO[0].tag}</span></span><span className="pp-tile-cap"><span className="pp-tile-t">Sunset sound bath</span><span className="pp-tile-m">45 min · 1:1 session</span></span></button>
                <button className="pp-tile span-sq quote" onClick={()=>openTile(BENTO[2])}><span className="pp-tile-qmark"><PStar cut="var(--green-50)" /></span><div className="pp-tile-q">“{BENTO[2].text}”</div><div className="pp-tile-attr">— {BENTO[2].attr}</div></button>
                <button className="pp-tile span-sq" onClick={()=>openTile(BENTO[1])}><span className="pp-tile-img"><img src={BENTO[1].img} alt="" /></span><span className="pp-tile-cap"><span className="pp-tile-t">Republic of breath</span></span></button>
                <div className="pp-sparse-note"><PStar cut="var(--sand-50,#fdfcfa)" /><span>Gaurav is just getting started — their space will fill as they share.</span></div>
              </div>
            ) : (
              <div className="pp-bento">
                {BENTO.map(t=>(
                  t.kind==='quote' ? (
                    <button key={t.id} className={"pp-tile span-"+t.span+" quote"} onClick={()=>openTile(t)}><span className="pp-tile-qmark"><PStar cut="var(--green-50)" /></span><div className="pp-tile-q">“{t.text}”</div><div className="pp-tile-attr">— {t.attr}</div></button>
                  ) : (
                    <button key={t.id} className={"pp-tile span-"+t.span} data-k={t.kind} onClick={()=>openTile(t)}>
                      <span className="pp-tile-img">
                        <img src={t.img} alt="" />
                        {t.offering && <span className={"pp-tile-tag "+t.acc}>{t.tag}</span>}
                        {t.kind==='video' && <span className="pp-tile-play"><PIco.play /></span>}
                        {t.kind==='audio' && <span className="pp-tile-badge"><PIco.head /></span>}
                      </span>
                      <span className="pp-tile-cap"><span className="pp-tile-t">{t.t}</span><span className="pp-tile-m">{t.m}</span></span>
                    </button>
                  )
                ))}
              </div>
            )}
          </div>
        )}

        {/* ─── OFFERINGS (canonical cards) ─── */}
        {tab==='offerings' && (
          <div className="pp-offtab">
            <div className="pp-off-feat">
              <div className="pp-off-feat-eye"><PStar cut="#fff" />Gaurav recommends starting here</div>
              <PCard kind="session" shape="hero" cover="https://images.unsplash.com/photo-1591291621164-2c6367723315?w=700&h=420&fit=crop" title="Sunset sound bath" meta="75 min · 1:1 · video or in person" price={85} status={paused?'Not bookable now':null} who={{name:'Gaurav Harchwani', av:d.portrait}} />
            </div>
            <div className="pp-off-h">Everything Gaurav offers</div>
            <div className="pp-off-grid">
              <PCard kind="session" cover="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500&h=375&fit=crop" title="Morning attunement" meta="45 min · 1:1" price={55} status={paused?'Paused':null} who={{name:'Gaurav', av:d.portrait}} />
              <PCard kind="workshop" cover="https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=500&h=330&fit=crop" title="Singing-bowl gathering" when="Apr 28" price={35} who={{name:'Gaurav', av:d.portrait}} />
              <PCard kind="course" cover="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&h=330&fit=crop" title="First steps" weeks={4} lessons={6} price={145} who={{name:'Gaurav', av:d.portrait}} />
              <PCard kind="audio" cover="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop" title="Body-scan for sleep" mins="20 min" free who={{name:'Gaurav', av:d.portrait}} />
            </div>
          </div>
        )}

        {/* ─── ABOUT · the editorial page: letter → facts → felt → lineage ─── */}
        {tab==='about' && (
          <div className="pp-abouttab">
            <div className="pp-about-main">
              <div className="pp-letter paper">
                <span className="pp-letter-wm"><PStar /></span>
                <div className="pp-letter-eye"><PStar cut="var(--bg-surface,#fff)" />A note from Gaurav</div>
                <div className="pp-letter-date">Ubud · April 2026</div>
                <p className="pp-letter-salute">If you’ve found your way here, you’re probably looking for something — even if you haven’t named it yet.</p>
                <p>For most people who reach out, the body has carried a low hum of stress for so long it stops noticing. The shoulders held, the breath shallow. Sound work meets the body where it actually is — not where the mind says it should be.</p>
                <div className="pp-pull"><span className="pp-pull-mark"><PStar cut="var(--green-50)" /></span><blockquote>Stillness is not the absence of sound — it’s the presence of yourself, finally arriving.</blockquote></div>
                <p>You arrive, we talk for ten minutes, then you lie down. I work with seven Himalayan bowls. There’s nothing to do, nothing to perform. We close with five minutes of silence.</p>
                <div className="pp-sig">With care,<span className="pp-sig-name">Gaurav</span></div>
              </div>

              <div className="pp-facts">{PP_FACTS.map((f)=><span key={f} className="pp-fact"><span className="pp-fact-star"><PStar /></span>{f}</span>)}</div>

              {sparse ? (
                <div className="pp-felt pp-felt-newly">
                  <span className="pp-felt-newly-star"><PStar /></span>
                  <div className="pp-felt-newly-t">Newly joined — be among the first to sit with {d.name}</div>
                  <p className="pp-felt-newly-s">Every practitioner is individually vetted before their door opens. Reflections gather here as the work begins.</p>
                </div>
              ) : (
              <div className="pp-felt">
                <div className="pp-felt-head">
                  <div className="pp-felt-agg"><span className="pp-felt-big">{PP_FELT.avg}</span><span className="pp-felt-sub">from {PP_FELT.count} reflections</span></div>
                  <div className="pp-felt-bars">
                    <div className="pp-felt-eye">What clients feel</div>
                    {PP_FELT.aspects.map(([l,v])=>(
                      <div key={l} className="pp-aspect"><span className="pp-aspect-l">{l}</span><span className="pp-aspect-track"><span style={{width:(v/5*100)+'%'}} /></span><span className="pp-aspect-v">{v.toFixed(1)}</span></div>
                    ))}
                  </div>
                </div>
                <PPReadIn />
                {PP_FELT.reviews.map((r)=>(
                  <div key={r.who} className="pp-review">
                    <div className="pp-review-top"><span className="pp-review-stars">{[1,2,3,4,5].map((i)=><PIco.star key={i} style={{width:12,height:12,opacity:i<=r.stars?1:.22}} />)}</span><span className="pp-review-who">{r.who}</span><span className="pp-review-date">{r.date}</span></div>
                    <p className="pp-review-body">{r.body}</p>
                    {r.reply && <div className="pp-reply"><div className="pp-reply-eye"><img src={d.portrait} alt="" />Gaurav replied</div><p>{r.reply}</p></div>}
                  </div>
                ))}
                <button className="pp-felt-all">Read all {PP_FELT.count} reflections <PIco.arr style={{width:13,height:13}} /></button>
              </div>
              )}
            </div>

            <div className="pp-lineage">
              <div className="pp-lineage-h">Training &amp; lineage</div>
              <div className="pp-lin-rail">
                {[['2016','Sound healing apprenticeship · Rishikesh'],['2020','Polyvagal & nervous-system regulation'],['2022','Tibetan singing-bowl transmission · Kathmandu'],['2024','Teaching practitioner trainings · Ubud']].map((r,i)=>(
                  <div key={i} className="pp-lin-row"><span className="pp-lin-dot" /><span className="pp-lin-year">{r[0]}</span><span className="pp-lin-what">{r[1]}</span></div>
                ))}
              </div>
            </div>
          </div>
        )}
        <div className="pp-scroll-pad" />
      </div>

      {/* thumb-zone book bar — the path to the human, always reachable */}
      <div className="pp-bookbar">
        <div className="pp-bookbar-in">
          <button className={"pp-follow"+(false?' on':'')}>Follow</button>
          <button className="pp-book" onClick={()=>!paused && setBook(true)}>{paused ? 'Notify me' : 'Book a session'}</button>
          <button className="pp-msg" aria-label="Message"><PIco.send /></button>
        </div>
      </div>
      {reel && <Reel items={reel.items} start={reel.start} label={reel.label} d={d} onClose={()=>setReel(null)} />}
      {book && !paused && <BookSheet d={d} away={away} single={singleSession} onClose={()=>setBook(false)} />}
    </div>
  );
}

Object.assign(window, { PractitionerProfile });
