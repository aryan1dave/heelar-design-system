/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Content detail · FREE AUDIO (native translation)
// A faithful phone translation of client/audio-page.jsx. Same content,
// same fields (every line traces to Luna), phone ergonomics: native
// momentum scroll, full-bleed cover hero, the player strip (waveform +
// bell markers + chapter ticks), the chapter TOC (tap → launch the
// immersive player at that point), the practitioner channel + bridge,
// suggested-next, and a thumb-zone Play CTA. This page SUMMARISES +
// LAUNCHES the immersive player — it never rebuilds it.
// ════════════════════════════════════════════════════════════
const { useState: useAuS, useEffect: useAuE, useRef: useAuR } = React;

const AuI = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  share:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>,
  save:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  saveFill:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8l1.1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>,
  heartFill:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8l1.1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>,
  download:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 6 9 17 4 12"/></svg>,
  star:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.6 6.6L21 9.2l-5 4.3 1.6 6.5L12 16.9 6.4 20l1.6-6.5-5-4.3 6.4-.6z"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  audio:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12h2l2-5 3 12 3-16 3 14 2-5h3"/></svg>,
  voice:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v3"/></svg>,
  trees:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l-4 5h2v4h-3l5 6 5-6h-3V8h2zM12 18v3"/></svg>,
  headphones:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 1 1 0 0 1-1-1v-4zM20 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 1 1 0 0 0 1-1v-4z"/></svg>,
  person:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  chev:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="6 9 12 15 18 9"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  retry:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
  expand:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>,
  wifiOff:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M1 1l22 22M16.7 11.7A6 6 0 0 1 19 13M5 13a10 10 0 0 1 4-2.4M8.5 16.4a4 4 0 0 1 5 0M12 20h.01"/></svg>,
};

// ─── content (Luna — sound healer, Bali) — faithful to audio-page.jsx ───
const AU_LUNA = {
  name:"Luna Morales", where:"Bali", modality:"Sound healer",
  bio:"Luna holds quiet rooms for the over-thinking nervous system — bowls, breath, and a slow voice — on her terrace in Ubud and in private sessions held online.",
  rating:4.9, reviews:247, followers:3142,
  portrait:"https://i.pravatar.cc/240?img=47", localTime:"12:24 ICT", from:55,
};
const AU = {
  title:"First settling — a twenty-minute body scan",
  tagline:"Twenty minutes of guided breath and body scan, with three soft bells. Best lain down, with eyes closed, and headphones if you have them. End with three slow breaths before opening your eyes.",
  cover:"https://picsum.photos/seed/luna-first-settling/900/800",
  pillar:"Body", durationSec:1247, plays:8210,
  chapters:[
    { at:0,    title:"Arriving, finding your shape" },
    { at:210,  title:"First settling — breath into the belly" },
    { at:540,  title:"Body scan, head to feet" },
    { at:960,  title:"Held silence" },
    { at:1140, title:"Returning to the room" },
  ],
  bells:{ open:0, intervalEvery:300, close:1247 },
};
const auFmt = (s)=>{ const m=Math.floor(s/60), x=Math.floor(s%60); return `${m}:${String(x).padStart(2,"0")}`; };
const auPlays = (n)=> n>=1000 ? `${(n/1000).toFixed(1)}k` : String(n);
const AU_WAVE = (()=>{ const sd=(n)=>{const x=Math.sin(n*1.7)*10000; return x-Math.floor(x);}; return Array.from({length:64},(_,i)=>{ const p=i/63, env=.32+.6*Math.sin(p*Math.PI), noise=sd(i)*.42-.21; return Math.max(.12,Math.min(.98,env+noise)); }); })();

function AudioDetail({ state='rest', onClose, initScroll, preview=false }) {
  const plus = state==='plus', fail = state==='fail', offline = state==='offline', loading = state==='loading';
  const launched = state==='playing' || state==='launch';
  const [scrolled, setScrolled] = useAuS(false);
  const [playing, setPlaying] = useAuS(state==='playing');
  const [showLaunch, setShowLaunch] = useAuS(state==='launch');
  const [currentSec, setCurrentSec] = useAuS(state==='playing' ? 327 : 0);
  const [saved, setSaved] = useAuS(false);
  const [appreciated, setAppreciated] = useAuS(false);
  const [tocOpen, setTocOpen] = useAuS(state==='chapters');
  const scrollRef = useAuR(null);
  const p = AU_LUNA, dur = AU.durationSec, progress = currentSec/dur;

  useAuE(()=>{ if(!playing) return; const t=setInterval(()=>setCurrentSec(c=>Math.min(dur,c+1)),1000); return ()=>clearInterval(t); },[playing]);
  // jump the native scroll to a section (for the section-by-section boards)
  useAuE(()=>{ if(!initScroll) return; const t=setTimeout(()=>{ const sc=scrollRef.current; if(!sc) return; const el=sc.querySelector(initScroll); if(!el) return; const top=Math.max(0, el.offsetTop - 8); sc.scrollTop=top; setScrolled(top>240); },80); return ()=>clearTimeout(t); },[]);

  // current chapter index
  let curCh = 0; AU.chapters.forEach((c,i)=>{ if(currentSec>=c.at) curCh=i; });
  // bell markers
  const bells = [{pct:0,kind:'open'},{pct:100,kind:'close'}];
  for(let s=AU.bells.intervalEvery; s<dur; s+=AU.bells.intervalEvery) bells.push({pct:(s/dur)*100,kind:'int'});

  const launch = (atSec)=>{ if(typeof atSec==='number') setCurrentSec(atSec); setShowLaunch(true); };

  if (loading) return <AudioSkeleton />;

  return (
    <div className="sd cd-audio">
      <div className={"sd-mini"+(scrolled?' vis':'')}>
        <button className="sd-mini-back" onClick={onClose}><AuI.back /></button>
        <div className="sd-mini-info"><span className="sd-mini-title">{AU.title}</span><span className="sd-mini-meta">{p.name} · {auFmt(dur)}</span></div>
        <button className="sd-mini-save" onClick={()=>launch()} aria-label="Play"><AuI.play /></button>
      </div>

      <div className="sd-scroll" ref={scrollRef} onScroll={e=>setScrolled(e.currentTarget.scrollTop>240)}>
        {/* ── hero — the cover ── */}
        <div className="sd-hero">
          <img className="sd-hero-img" src={AU.cover} alt="" /><span className="sd-hero-scrim" />
          <div className="sd-hero-top">
            <button className="sd-fab" onClick={onClose}><AuI.back /></button>
            <div className="sd-fab-row"><button className="sd-fab" aria-label="Share"><AuI.share /></button><button className="sd-fab" onClick={()=>setSaved(s=>!s)} aria-label="Save">{saved?<AuI.saveFill />:<AuI.save />}</button>{window.ReportFab && <window.ReportFab kind="audio" />}</div>
          </div>
          {offline && <div className="cd-offline"><AuI.download style={{width:14,height:14}} />Downloaded · plays offline</div>}
          <div className="sd-hero-foot"><span className="sd-hero-pillar">{AU.pillar}</span></div>
          <div className="cd-hero-cap"><span className="dot" />recorded in Ubud · {p.localTime}</div>
        </div>

        {/* ── title block ── */}
        <div className="sd-head">
          <div className="sd-eyebrow">
            <span className="cd-eye-type"><AuI.audio />Audio</span>
            <span className="sd-eye-dot" />{auFmt(dur)} · fully guided
            <span className="sd-eye-dot" />
            {plus ? <em className="cd-plus" style={{fontStyle:'normal',fontWeight:600}}>Heelar+</em> : <em style={{fontStyle:'normal',fontWeight:600,color:'var(--royale-green)'}}>Free</em>}
          </div>
          <h1 className="sd-title">First settling — <em>a twenty-minute body scan</em></h1>
          <p className="sd-tagline">{AU.tagline}</p>

          <div className="sd-byline">
            <img className="sd-byline-av" src={p.portrait} alt={p.name} />
            <div className="sd-byline-text"><span className="sd-byline-name">{p.name}</span><span className="sd-byline-mod">{p.modality} · {p.where}</span></div>
            <div className="sd-byline-rating"><AuI.star style={{width:13,height:13,color:'#F9A333'}} /><strong>{p.rating}</strong><em>· {p.reviews}</em></div>
          </div>

          <div className="sd-facts">
            <div className="sd-fact"><AuI.clock /><span><strong>{auFmt(dur)}</strong> · fully guided</span></div>
            <div className="sd-fact"><AuI.voice /><span>Her voice, <strong>slow</strong></span></div>
            <div className="sd-fact"><AuI.trees /><span><strong>Forest</strong>, beneath</span></div>
            <div className="sd-fact"><AuI.headphones /><span>Best with headphones</span></div>
          </div>

          {plus && <div className="sd-gap cd-plus-soft"><span className="sd-gap-dot" style={{background:'#b8893a'}} /><div><div className="sd-gap-t">A Heelar+ practice</div><div className="sd-gap-s">Press play and your first 7 days are on us — no card to start. After the trial, Heelar+ is £8/month — pause or leave any time. An invitation, never a wall.</div></div></div>}
        </div>

        {/* ── the player strip — waveform + bells + chapter ticks ── */}
        {!fail ? (
        <div className="cd-strip">
          <div className="cd-strip-card">
            <div className="cd-wave-row">
              <button className="cd-wave-play" onClick={()=>launch()} aria-label="Play"><AuI.play /></button>
              <div className="cd-wave-wrap">
                {AU.chapters.map((c,i)=><span key={'t'+i} className="cd-tick" style={{left:`${(c.at/dur)*100}%`}} />)}
                <div className="cd-waveform">
                  {AU_WAVE.map((h,i)=>{ const pct=(i+.5)/AU_WAVE.length; const cls=pct<progress?'cd-wave-bar played':Math.abs(pct-progress)<(1/AU_WAVE.length/2)?'cd-wave-bar cursor':'cd-wave-bar'; return <span key={i} className={cls} style={{height:`${Math.max(12,h*100)}%`}} />; })}
                </div>
                {bells.map((b,i)=><span key={'b'+i} className={`cd-bell ${b.kind}`} style={{left:`${b.pct}%`}} />)}
              </div>
            </div>
            <div className="cd-wave-foot">
              <span>{auFmt(currentSec)}</span>
              <span className="mid">you're in <em>{AU.chapters[curCh].title.toLowerCase()}</em></span>
              <span>−{auFmt(Math.max(0,dur-currentSec))}</span>
            </div>
            <div className="cd-legend">
              <span className="lg"><span className="lgd open" /> opening, <em>Tibetan bowl</em></span>
              <span className="lg"><span className="lgd" /> every <em>5 min</em></span>
              <span className="lg"><span className="lgd close" /> closing, <em>fades</em></span>
            </div>
          </div>
        </div>
        ) : (
          <div className="cd-strip"><div className="cd-strip-card"><div className="cd-fail">
            <span className="cd-fail-ic"><AuI.audio /></span>
            <div className="cd-fail-t">This isn't loading right now</div>
            <p className="cd-fail-s">The audio didn't come through — it's on our side, not yours. Take a breath and try again in a moment.</p>
            <button className="cd-fail-retry"><AuI.retry />Try again</button>
          </div></div></div>
        )}

        {/* ── chapter TOC — tap a chapter to launch the player at that point ── */}
        <div className={"cd-toc"+(tocOpen?' open':'')}>
          <button className="cd-toc-head" onClick={()=>setTocOpen(o=>!o)}>
            <span className="t">In this practice</span>
            <span className="n"><em>{AU.chapters.length}</em> chapters</span>
            <AuI.chev className="cd-toc-chev" />
          </button>
          <div className="cd-toc-wrap"><div className="cd-toc-list">
            {AU.chapters.map((c,i)=>(
              <button key={i} className={"cd-ch"+(i===curCh?' current':'')} onClick={()=>launch(c.at)}>
                <span className="cd-ch-time">{auFmt(c.at)}</span>
                <span className="cd-ch-title">{c.title}</span>
                <span className="cd-ch-go"><AuI.play /></span>
              </button>
            ))}
          </div></div>
        </div>

        {/* ── ambient note ── */}
        <div className="cd-ambient"><div className="cd-ambient-inner"><AuI.trees /><span>A low forest hum sits beneath the bells — <em>headphones carry detail phone speakers lose</em>.</span></div></div>

        {/* ── react row ── */}
        <div className="cd-react">
          <div className="cd-react-plays"><strong>{auPlays(AU.plays + (appreciated?1:0))}</strong> plays<span className="dot" />{p.followers.toLocaleString()} <em>listen with Luna</em></div>
          <div className="cd-react-tools">
            <button className={"cd-tool"+(appreciated?' on':'')} onClick={()=>setAppreciated(a=>!a)}>{appreciated?<AuI.heartFill />:<AuI.heart />}{appreciated?'Appreciated':'Appreciate'}</button>
            <button className={"cd-tool"+(saved?' on':'')} onClick={()=>setSaved(s=>!s)}>{saved?<AuI.saveFill />:<AuI.save />}{saved?'Saved':'Save'}</button>
            {!plus && <button className="cd-tool"><AuI.download />{offline?'Saved':'Download'}</button>}
          </div>
        </div>

        {/* ── the channel — the practitioner ── */}
        <div className="cd-channel"><div className="cd-channel-card">
          <div className="cd-channel-top">
            <img className="cd-channel-av" src={p.portrait} alt={p.name} />
            <div><div className="cd-channel-eye">Held by</div><div className="cd-channel-name">{p.name}</div></div>
          </div>
          <p className="cd-channel-bio">{p.bio}</p>
          <div className="cd-channel-rep">
            <span className="num">{p.rating}</span>
            <span className="stars">{Array.from({length:5},(_,i)=><AuI.star key={i} />)}</span>
            <span className="sep" /><span>{p.reviews} reviews across her work</span>
            <span className="sep" /><span>{p.followers.toLocaleString()} listen with her</span>
          </div>
          <a className="cd-channel-cta" href="Practitioner Profile (Client).html">Enter Luna's space <AuI.arrR /></a>
        </div></div>

        {/* ── bridge — free → paid, in Luna's voice ── */}
        <div className="cd-bridge"><div className="cd-bridge-card">
          <div className="cd-bridge-top"><img className="cd-bridge-av" src={p.portrait} alt="" /><div className="cd-bridge-from">From <em>Luna</em></div></div>
          <p className="cd-bridge-quote">"If this settled something — I also hold private hours, in the same slow voice, for what the body's been carrying. <strong>Sixty minutes, online or in Ubud.</strong>"</p>
          <button className="cd-bridge-cta">See Luna's sessions · from £{p.from} <AuI.arrR /></button>
        </div></div>

        {/* ── keep going ── */}
        <div className="cd-keep">
          <div className="cd-keep-eye">Luna suggests next</div>
          <h2 className="cd-keep-title">When you've settled, <em>go on</em></h2>
          <button className="cd-next">
            <img className="cd-next-cover" src="https://picsum.photos/seed/luna-after-settled/240/240" alt="" />
            <div><div className="cd-next-eye">Audio · 32 min <em>once you can stay with the body</em></div><div className="cd-next-t">A longer scan — <em>through the held places</em></div><div className="cd-next-m">guided + bowls · best lain down · Luna</div></div>
            <span className="cd-next-play"><AuI.play /></span>
          </button>
          <div className="cd-more">
            <button className="cd-more-card"><div className="cd-more-img"><img src="https://picsum.photos/seed/luna-evening-breath/360/240" alt="" /><span className="cd-more-kind">Audio · 9 min</span></div><div className="cd-more-body"><div className="cd-more-t">An evening <em>three-breath wind-down</em></div><div className="cd-more-m">guided · before bed · 1,820 plays</div></div></button>
            <button className="cd-more-card"><div className="cd-more-img"><img src="https://picsum.photos/seed/luna-bowls-video/360/240" alt="" /><span className="cd-more-kind">Video · 14 min</span></div><div className="cd-more-body"><div className="cd-more-t">On <em>why bowls work on the body</em></div><div className="cd-more-m">a quiet talk · 612 plays</div></div></button>
            <button className="cd-more-card"><div className="cd-more-img"><img src="https://picsum.photos/seed/luna-letter-grief/360/240" alt="" /><span className="cd-more-kind">Letter · 6 min</span></div><div className="cd-more-body"><div className="cd-more-t">A note on <em>grief that lives in the shoulders</em></div><div className="cd-more-m">essay · 318 saves</div></div></button>
          </div>
        </div>

        <div className="sd-scroll-pad" />
      </div>

      {/* ── thumb-zone: Play CTA, or the launched mini-player ── */}
      {launched ? (
        <div className="cd-playbar cd-mini">
          <span className="cd-mini-orb"><img src={AU.cover} alt="" /></span>
          <div className="cd-mini-mid">
            <span className="cd-mini-listening"><span className="cd-mini-breath" />playing in the player</span>
            <span className="cd-mini-t">{AU.title}</span>
            <span className="cd-mini-prog"><span style={{width:`${progress*100}%`}} /></span>
          </div>
          <button className="cd-mini-btn" onClick={()=>setPlaying(x=>!x)} aria-label={playing?'Pause':'Play'}>{playing?<AuI.pause />:<AuI.play />}</button>
          <button className="cd-mini-expand" onClick={()=>setShowLaunch(true)} aria-label="Open player"><AuI.expand /></button>
        </div>
      ) : (
        <div className="cd-playbar">
          <button className={"cd-play"+(plus?' plus':'')} onClick={()=>!fail && launch()} disabled={fail}>
            <span className="cd-play-glyph"><AuI.play /></span>
            {plus ? 'Press play' : 'Press play'}
            <em>{plus ? 'your first 7 days free' : auFmt(dur)}</em>
          </button>
        </div>
      )}

      {/* ── launch handoff — hands off to the immersive player ── */}
      {showLaunch && (
        <div className="cd-launch" onClick={()=>{ setShowLaunch(false); setPlaying(true); }}>
          <div className="cd-launch-orb"><img src={AU.cover} alt="" /></div>
          <span className="cd-launch-eye"><span className="b" />opening the player</span>
          <div className="cd-launch-t">Lie down somewhere you won't be disturbed. Luna takes it from here.</div>
          <div className="cd-launch-sub">starting at {auFmt(currentSec)} · tap to continue</div>
        </div>
      )}
    </div>
  );
}

function AudioSkeleton() {
  return (
    <div className="sd cd-audio">
      <div className="sd-skel-hero" />
      <div className="sd-skel-body">
        <div className="sd-skel-line w45" /><div className="sd-skel-line w90" /><div className="sd-skel-line w80" />
        <div className="sd-skel-byline"><div className="sd-skel-av" /><div style={{flex:1}}><div className="sd-skel-line w55" style={{marginBottom:8}} /><div className="sd-skel-line w45" style={{height:14}} /></div></div>
        <div className="sd-skel-facts"><div className="sd-skel-chip" /><div className="sd-skel-chip" /><div className="sd-skel-chip" /><div className="sd-skel-chip" /></div>
        <div className="sd-skel-ribbon" />
        <div className="sd-skel-block" />
      </div>
      <div className="cd-playbar"><div className="sd-skel-btn" /></div>
    </div>
  );
}
window.AudioDetail = AudioDetail;
