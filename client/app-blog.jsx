/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Reading view · NATIVE translation of client/blog-page.jsx.
// A calm reading experience (not a feed). One surface whose body
// transforms by template — five: essay · letter · annotated ·
// broadside · quiet. Typography is the hero; chrome recedes.
// Translation, not redesign: only phone conventions change —
// status bar + safe areas, a native top bar, scroll-driven progress,
// inline marginalia (no desktop gutter), Heelar+ soft gate.
// Reuses window.POSTS / ANYA / BL_KIND.
// ════════════════════════════════════════════════════════════
const { useState: useBlS, useRef: useBlR, useEffect: useBlE } = React;

const Bi = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  share:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  more:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>,
  bookmark:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  bookmarkFill:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  heartFill:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9 9v6M15 9v6"/></svg>,
  starS:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  page:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13h6M9 17h4"/></svg>,
  retry:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
  offline:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M1 1l22 22M16.7 11.3A6 6 0 0 0 12 9M5 12.5a10 10 0 0 1 3-2M2 8.8A15 15 0 0 1 7 6M22 8.8a15 15 0 0 0-5.6-3M8.5 16a5 5 0 0 1 5.8-.6M12 20h.01"/></svg>,
  link:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>,
  message:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4L3 21l1.1-3.6A8.4 8.4 0 1 1 21 11.5z"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  type:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 7V5h16v2M9 19h6M12 5v14"/></svg>,
  flag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  minus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M5 12h14"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
};

function BlStatus(){
  return (
    <div className="bl-status">
      <span className="bl-status-time">9:41</span>
      <span className="bl-status-r">
        <svg viewBox="0 0 20 12" className="bl-st-ico"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill="currentColor"/><rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity=".4"/></svg>
        <svg viewBox="0 0 18 13" className="bl-st-ico"><path d="M9 11.5 1.5 4A10.5 10.5 0 0 1 9 1a10.5 10.5 0 0 1 7.5 3L9 11.5Z" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5"/><path d="M9 11.5 4.7 7.2A6 6 0 0 1 9 5.4a6 6 0 0 1 4.3 1.8L9 11.5Z" fill="currentColor"/></svg>
        <span className="bl-st-batt"><span className="bl-st-batt-f" /></span>
      </span>
    </div>
  );
}

const BlStars = ({ value }) => {
  const out = [];
  for(let i=1;i<=5;i++){ out.push(<Bi.starS key={i} style={{opacity: value>=i?1: value>=i-0.5?0.6:0.25}} />); }
  return <span className="stars">{out}</span>;
};

// — paragraph / pull / pause renderer —
const blPara = (p, i) => {
  if (typeof p === "string") return <p key={i}>{p}</p>;
  if (p.pull) return <blockquote className="bl-pull" key={i}><p>{p.pull}</p></blockquote>;
  if (p.pause) return <div className="bl-pause" key={i}><Bi.pause className="mark" /><span>{p.pause}</span></div>;
  return null;
};

// — masthead (eyebrow/dateline/tag · title · subtitle · byline meta · tags) —
function BlMasthead({ post, tier }){
  const A = window.ANYA, tmpl = post.template, kind = window.BL_KIND[tmpl];
  return (
    <>
      {tmpl === "letter" ? (
        <div className="bl-dateline">{post.date}</div>
      ) : tmpl === "annotated" ? (
        <div className="bl-tagpill">{post.tag}</div>
      ) : (
        <div className="bl-eyebrow">{kind}<span className="sep" /><em>{post.pillar.toLowerCase()}</em></div>
      )}
      <h1 className="bl-title">{post.title}</h1>
      {post.subtitle && <p className="bl-subtitle">{post.subtitle}</p>}
      <div className="bl-meta">
        <div className="bl-meta-av"><img src={A.portrait} alt={A.name} /></div>
        <div className="bl-meta-by"><span className="bl-meta-name">{A.name}</span><span className="bl-meta-sub">{A.modality} · {A.where}</span></div>
        <div className="bl-meta-spacer" />
        <div className="bl-meta-time"><Bi.clock /><strong>{post.readingMin}</strong> min read</div>
      </div>
      {post.tags && post.tags.length > 0 && tmpl !== "broadside" && (
        <div className="bl-tags">{post.tags.map(t => <span key={t} className="bl-tag">{t}</span>)}</div>
      )}
    </>
  );
}

// — the reading canvas (template-aware body) —
function BlCanvas({ post }){
  const tmpl = post.template;
  return (
    <div className="bl-canvas">
      <div className="bl-canvas-inner">
        <BlMasthead post={post} />
        {post.cover && tmpl !== "letter" && tmpl !== "quiet" && (
          <div className="bl-cover"><img src={post.cover} alt="" /><span className="bl-cover-pillar">{post.pillar}</span></div>
        )}
        <div className="bl-body">
          {tmpl === "annotated"
            ? post.blocks.map((blk, i) => (
                <React.Fragment key={i}>
                  <p>{blk.body}</p>
                  {blk.note && <div className="bl-anno-note"><strong>{blk.note.eyebrow}</strong>{blk.note.text}</div>}
                </React.Fragment>
              ))
            : post.paragraphs.map(blPara)}
        </div>
        {tmpl === "letter" && post.signature && (
          <div className="bl-sig"><span className="bl-sig-line" /><span className="bl-sig-name">{post.signature.name}</span><span className="bl-sig-place">{post.signature.place}</span></div>
        )}
      </div>
    </div>
  );
}

function BlSheet({ kind, onClose, saved, setSaved, textScale, setTextScale }){
  const SIZES = [0.9, 1, 1.12, 1.26];
  const stop = e => e.stopPropagation();
  return (
    <div className="bl-sheet-scrim" onClick={onClose}>
      <div className={"bl-sheet"+(kind==="share"?" share":"")} onClick={stop}>
        <div className="bl-sheet-grab" />
        {kind === "share" ? (
          <>
            <div className="bl-sheet-title">Share this piece</div>
            <div className="bl-share-row">
              {[["Copy link", Bi.link],["Message", Bi.message],["Mail", Bi.mail],["More", Bi.more]].map(([l,Ic],i)=>(
                <button key={i} className="bl-share-opt" onClick={onClose}><span className="bl-share-ic"><Ic /></span>{l}</button>
              ))}
            </div>
            <div className="bl-sheet-note">A link to Anya’s writing — never your reading, your notes, or where you are in it.</div>
          </>
        ) : (
          <>
            <div className="bl-sheet-title">Reading options</div>
            <div className="bl-opt textsize">
              <span className="bl-opt-ic"><Bi.type /></span>
              <span className="bl-opt-l">Text size</span>
              <div className="bl-size">
                <button className="bl-size-btn" disabled={textScale<=SIZES[0]} onClick={()=>setTextScale(SIZES[Math.max(0,SIZES.indexOf(textScale)-1)])}><Bi.minus /></button>
                <span className="bl-size-val" style={{fontSize: 11+SIZES.indexOf(textScale)*2+"px"}}>A</span>
                <button className="bl-size-btn" disabled={textScale>=SIZES[SIZES.length-1]} onClick={()=>setTextScale(SIZES[Math.min(SIZES.length-1,SIZES.indexOf(textScale)+1)])}><Bi.plus /></button>
              </div>
            </div>
            <button className="bl-opt" onClick={()=>{ setSaved(!saved); onClose(); }}>
              <span className="bl-opt-ic">{saved?<Bi.bookmarkFill />:<Bi.bookmark />}</span>
              <span className="bl-opt-l">{saved?"Saved to your reads":"Save to read again"}</span>
              {saved && <span className="bl-opt-check"><Bi.check /></span>}
            </button>
            <button className="bl-opt" onClick={onClose}><span className="bl-opt-ic"><Bi.flag /></span><span className="bl-opt-l">Report a problem</span></button>
          </>
        )}
        <button className="bl-sheet-close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

// — Heelar+ soft gate (taste → fade → invitation; never a hard mid-read lock) —
function BlGate(){
  return (
    <div className="bl-gate">
      <div className="bl-gate-chip"><Bi.star />Heelar+</div>
      <h3 className="bl-gate-h">The rest of this piece is part of <em>Heelar+</em></h3>
      <p className="bl-gate-sub">A small, ad-free library of longer writing from the practitioners you follow. Your first 7 days are free — read the rest of this, and everything else.</p>
      <button className="bl-gate-cta">Start reading with Heelar+<span className="bl-gate-cta-em">7 days free</span></button>
      <div className="bl-gate-foot">After the trial, Heelar+ is £8/month — pause or leave any time.</div>
    </div>
  );
}

function BlFail(){
  return (
    <div className="bl-fail">
      <span className="bl-fail-ico"><Bi.page /></span>
      <h2 className="bl-fail-h">This isn’t loading right now</h2>
      <p className="bl-fail-sub">The piece didn’t come through — it’s on our side, not yours. Take a breath and try again in a moment.</p>
      <button className="bl-fail-retry"><Bi.retry />Try again</button>
    </div>
  );
}

function BlSkeleton(){
  return (
    <div className="bl-sk">
      <div className="bl-sk-bar" style={{width:'34%', marginBottom:22}} />
      <div className="bl-sk-bar bl-sk-title" />
      <div className="bl-sk-bar bl-sk-title" style={{width:'58%'}} />
      <div className="bl-sk-bar bl-sk-sub" />
      <div className="bl-sk-bar bl-sk-cover" />
      {[...Array(6)].map((_,i)=><div key={i} className={"bl-sk-bar bl-sk-line"+(i%3===2?' s':i%3===1?' m':'')} />)}
    </div>
  );
}

// — below the read: react · channel · keep · bridge —
function BlAfter({ post, saved, setSaved, appreciated, setAppreciated }){
  const A = window.ANYA;
  const baseReads = post.template==="broadside"?12400: post.template==="essay"?3120: post.template==="letter"?1840: post.template==="annotated"?920:6720;
  const others = Object.values(window.POSTS).filter(p => p.template !== post.template).slice(0,3);
  return (
    <div className="bl-after">
      <div className="bl-react">
        <div className="bl-plays"><strong>{(baseReads+(appreciated?1:0)).toLocaleString()}</strong> reads<span className="sep" />{A.followers.toLocaleString()} <em>read with Anya</em></div>
        <div className="bl-react-tools">
          <button className={"bl-react-tool"+(appreciated?" on":"")} onClick={()=>setAppreciated(!appreciated)}>{appreciated?<Bi.heartFill />:<Bi.heart />}{appreciated?"Appreciated":"Appreciate"}</button>
          <button className={"bl-react-tool"+(saved?" on":"")} onClick={()=>setSaved(!saved)}>{saved?<Bi.bookmarkFill />:<Bi.bookmark />}{saved?"Saved":"Save"}</button>
        </div>
      </div>

      <div className="bl-channel">
        <div className="bl-channel-top">
          <div className="bl-channel-portrait"><img src={A.portrait} alt={A.name} /></div>
          <div className="bl-channel-id">
            <div className="bl-channel-eye">Written by</div>
            <div className="bl-channel-name">{A.name}</div>
          </div>
        </div>
        <p className="bl-channel-bio">{A.bio}</p>
        <div className="bl-channel-rep">
          <span className="num">{A.rating}</span><BlStars value={A.rating} /><span className="rsep" />
          <span>{A.reviews} reviews</span><span className="rsep" /><span>{A.followers.toLocaleString()} read with her</span>
        </div>
        <button className="bl-channel-cta">Enter Anya’s space <Bi.arrR /></button>
      </div>

      <div className="bl-keep">
        <div className="bl-keep-head">
          <div className="bl-keep-eye">More of Anya’s writing</div>
          <h2 className="bl-keep-title">Sit with another <em>quiet hour</em></h2>
        </div>
        <div className="bl-keep-rail">
          {others.map((p,i)=>(
            <button key={i} className="bl-more-card">
              <div className="bl-mc-img"><img src={p.cover || "https://images.unsplash.com/photo-1518602164578-cd0074062767?w=800"} alt="" /><span className="bl-mc-kind">{window.BL_KIND_SHORT[p.template]} · {p.readingMin} min</span></div>
              <div className="bl-mc-body"><div className="bl-mc-title">{p.title}</div><div className="bl-mc-meta">{p.tags && p.tags.length ? p.tags.slice(0,2).join(" · ") : "—"}</div></div>
            </button>
          ))}
        </div>
      </div>

      <div className="bl-bridge">
        <div className="bl-bridge-inner">
          <div className="bl-bridge-row">
            <div className="bl-bridge-av"><img src={A.portrait} alt={A.name} /></div>
            <div className="bl-bridge-from">From <em>Anya</em></div>
          </div>
          <p className="bl-bridge-quote">“If this resonates, I work one-to-one with people learning to soften without losing themselves. <strong>Sixty-minute sessions, online or in Berlin.</strong>”</p>
          <button className="bl-bridge-cta">See Anya’s sessions <Bi.arrR /></button>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// template: essay | letter | annotated | broadside | quiet
// state: free | plus | fail
// scenario: loading | offline
// ════════════════════════════════════════════════════════════
function ReadingView({ template="essay", state="free", scenario=null, progress:progressInit, preview=false }){
  const post = window.POSTS[template];
  const [saved, setSaved] = useBlS(scenario==="offline");
  const [appreciated, setAppreciated] = useBlS(false);
  const [progress, setProgress] = useBlS(progressInit != null ? progressInit : (state==="fail"||scenario==="loading"?0:8));
  const [sheet, setSheet] = useBlS(null);          // 'share' | 'more'
  const [textScale, setTextScale] = useBlS(1);     // reading text size (Dynamic Type)
  const scrollRef = useBlR(null);

  // scroll-driven reading progress (native momentum reading)
  useBlE(()=>{
    const el = scrollRef.current; if(!el || progressInit != null) return;
    const onScroll = ()=>{ const max = el.scrollHeight - el.clientHeight; setProgress(max>0 ? Math.min(100, Math.round(el.scrollTop/max*100)) : 0); };
    el.addEventListener('scroll', onScroll, { passive:true }); onScroll();
    return ()=> el.removeEventListener('scroll', onScroll);
  },[template, state, scenario]);

  const loading = scenario==="loading";
  const offline = scenario==="offline";
  const kindShort = window.BL_KIND_SHORT[template];

  return (
    <div className={"bl tmpl-"+template+" state-"+state}>
      <BlStatus />
      <div className="bl-top">
        <button className="bl-back"><Bi.back />Back</button>
        <div className="bl-top-mid">
          <span className="bl-top-crumb">{window.ANYA.name}</span>
          <span className="bl-top-kind">{loading ? "Loading…" : kindShort}</span>
        </div>
        <div className="bl-top-actions">
          <button className="bl-top-btn" onClick={()=>setSheet("share")}><Bi.share /></button>
          <button className={"bl-top-btn"+(saved?" on":"")} onClick={()=>setSaved(!saved)}>{saved?<Bi.bookmarkFill />:<Bi.bookmark />}</button>
          <button className="bl-top-btn" onClick={()=>setSheet("more")}><Bi.more /></button>
        </div>
        <div className="bl-progress"><span className="fill" style={{width: progress+"%"}} /></div>
      </div>

      <div className="bl-scroll" ref={scrollRef} style={{ "--bl-read-scale": textScale }}>
        {loading ? <BlSkeleton /> : state==="fail" ? <BlFail /> : (
          <>
            {offline && <div className="bl-offline"><Bi.offline /><span><strong>You’re offline.</strong> This piece is saved, so it’s yours to read — anything new will arrive when you’re back.</span></div>}
            {state==="plus" ? (
              <><div className="bl-gated"><BlCanvas post={post} /></div><BlGate /></>
            ) : <BlCanvas post={post} />}
            {state!=="plus" && <BlAfter post={post} saved={saved} setSaved={setSaved} appreciated={appreciated} setAppreciated={setAppreciated} />}
          </>
        )}
      </div>

      {sheet && <BlSheet kind={sheet} onClose={()=>setSheet(null)} saved={saved} setSaved={setSaved} textScale={textScale} setTextScale={setTextScale} />}
    </div>
  );
}

window.ReadingView = ReadingView;
