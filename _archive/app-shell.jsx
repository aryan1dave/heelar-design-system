/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Native app SHELL (Phase 1)
// The persistent frame everything snaps into:
//   • bottom tab bar — Today · Discover · [✦ arrival] · Practice · You
//   • the centre arrival star → immersive full-screen check-in
//   • a recessive global header (brand + avatar, never hot actions)
//   • a docking mini-player that survives navigation
// Thumb-first, content-over-chrome, sheets-over-modals, motion-with-a-job.
// ════════════════════════════════════════════════════════════
const { useState: useAS, useEffect: useAE, useRef: useAR } = React;

// authentic two-path North Star (outer star + inner cutout route)
const HStar = ({ cut = 'var(--sand-100)', ...p }) => (
  <svg viewBox="0 0 1024 1024" fill="none" {...p}>
    <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/>
    <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={cut}/>
  </svg>
);

const AppI = {
  today:   (on) => <svg viewBox="0 0 24 24" fill={on?'currentColor':'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>,
  discover:(on) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5" fill={on?'currentColor':'none'}/></svg>,
  practice:(on) => <svg viewBox="0 0 24 24" fill={on?'currentColor':'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4c2 2.4 2 5.6 0 8-2-2.4-2-5.6 0-8zM4.5 9.5c3 .4 5 2.2 5.6 5.2-3-.4-5-2.2-5.6-5.2zM19.5 9.5c-3 .4-5 2.2-5.6 5.2 3-.4 5-2.2 5.6-5.2zM5 14c2.4 3.4 5 4 7 4s4.6-.6 7-4"/></svg>,
  play:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>,
  close:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6L6 18"/></svg>,
  chevDown:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  arr:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  mic:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>,
};

const TABS = [
  { id:'today',    label:'Today' },
  { id:'discover', label:'Discover' },
  { id:'practice', label:'Practice' },
  { id:'you',      label:'You' },
];

// ── recessive global header — brand + avatar, never hot actions ──
function AppHeader({ title, onYou, scrolled }) {
  return (
    <header className={"ash-header" + (scrolled ? ' is-scrolled' : '')}>
      <span className="ash-brand"><span className="ash-brand-star"><HStar cut="rgba(253,252,250,0.96)" /></span>Heelar</span>
      <button className="ash-avatar" onClick={onYou} aria-label="You"><img src="https://i.pravatar.cc/120?img=47" alt="" /></button>
    </header>
  );
}

// ── docking mini-player — floats above the tab bar, survives navigation ──
function MiniPlayer({ track, playing, onToggle, onExpand, onClose }) {
  const [drag, setDrag] = useAS(0);
  const start = useAR(null);
  if (!track) return null;
  const onDown = (e) => { start.current = (e.touches ? e.touches[0].clientY : e.clientY); };
  const onMove = (e) => { if (start.current == null) return; const y = (e.touches ? e.touches[0].clientY : e.clientY); setDrag(Math.max(0, y - start.current)); };
  const onUp = () => { if (drag > 44) onClose(); setDrag(0); start.current = null; };
  return (
    <div className="ash-mini" onClick={onExpand}
      style={drag ? { transform:`translateY(${drag}px)`, opacity: Math.max(0.3, 1 - drag/120), transition:'none' } : undefined}
      onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}
      onMouseDown={onDown} onMouseMove={(e)=>{ if(start.current!=null) onMove(e); }} onMouseUp={onUp} onMouseLeave={()=>{ if(start.current!=null) onUp(); }}>
      <span className="ash-mini-grip" />
      <span className="ash-mini-cover"><img src={track.cover} alt="" /></span>
      <span className="ash-mini-mid">
        <span className="ash-mini-title">{track.title}</span>
        <span className="ash-mini-by">{track.by}</span>
      </span>
      <button className="ash-mini-btn" onClick={(e)=>{e.stopPropagation();onToggle();}} aria-label={playing?'Pause':'Play'}>{playing ? <AppI.pause/> : <AppI.play/>}</button>
      <button className="ash-mini-x" onClick={(e)=>{e.stopPropagation();onClose();}} aria-label="Close"><AppI.close/></button>
      <span className="ash-mini-progress"><span style={{width:(track.pct||38)+'%'}} /></span>
    </div>
  );
}

// ── the bottom tab bar — thumb zone; centre is the arrival star ──
function TabBar({ active, onTab, onArrival, hasMini }) {
  return (
    <nav className={"ash-tabbar" + (hasMini ? ' has-mini' : '')}>
      {TABS.slice(0,2).map(t => (
        <button key={t.id} className={"ash-tab" + (active===t.id?' on':'')} onClick={()=>onTab(t.id)}>
          <span className="ash-tab-ico">{AppI[t.id](active===t.id)}</span><span className="ash-tab-lbl">{t.label}</span>
        </button>
      ))}
      <button className="ash-arrival" onClick={onArrival} aria-label="Arrive — check in with Heelar">
        <span className="ash-arrival-halo" />
        <span className="ash-arrival-star"><HStar cut="#0d3a24" /></span>
      </button>
      {TABS.slice(2).map(t => (
        <button key={t.id} className={"ash-tab" + (active===t.id?' on':'')} onClick={()=>onTab(t.id)}>
          <span className="ash-tab-ico">{t.id==='you' ? <img className="ash-tab-av" src="https://i.pravatar.cc/80?img=47" alt="" /> : AppI[t.id](active===t.id)}</span><span className="ash-tab-lbl">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

// ── the immersive arrival overlay — the app falls away, Heelar meets you ──
function ArrivalOverlay({ open, onClose, onReflect }) {
  const [phase, setPhase] = useAS('open'); // open | reflected
  const [draft, setDraft] = useAS('');
  useAE(()=>{ if(open){ setPhase('open'); setDraft(''); } },[open]);
  if (!open) return null;
  const meet = () => setPhase('reflected');
  return (
    <div className={"ash-arrival-overlay" + (open ? ' in' : '')}>
      <div className="ash-ar-sky" />
      <button className="ash-ar-close" onClick={onClose} aria-label="Close"><AppI.chevDown /></button>
      {phase === 'open' ? (
        <div className="ash-ar-body">
          <div className="ash-ar-eye"><span className="ash-ar-dot" />Heelar is here with you</div>
          <h1 className="ash-ar-prompt">What’s present for you <em>right now</em>?</h1>
          <button className="ash-ar-orb" onClick={meet} aria-label="Speak"><span className="ash-ar-orb-core" /><AppI.mic /></button>
          <div className="ash-ar-tap">tap to speak — I’ll reflect once, then step back</div>
          <div className="ash-ar-write">
            <input value={draft} placeholder="or write a line…" onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')meet();}} />
            <button onClick={meet} aria-label="Send"><AppI.arr /></button>
          </div>
        </div>
      ) : (
        <div className="ash-ar-body reflected">
          <span className="ash-ar-mark"><HStar cut="#0d2a1b" /></span>
          <p className="ash-ar-reflect">heard. let’s let the next hour be a little gentler than the last.</p>
          <button className="ash-ar-step" onClick={()=>{ onReflect && onReflect(); onClose(); }}>Stay in Today<AppI.arr /></button>
          <button className="ash-ar-soft" onClick={onClose}>just needed a moment</button>
        </div>
      )}
    </div>
  );
}

// ── the shell — composes header + scroll body + mini-player + tab bar ──
function AppShell({ tab:initTab='today', arrival=false, mini=null, demoOnly=false, bodyScroll=0, children }) {
  const [tab, setTab] = useAS(initTab);
  const [arrOpen, setArrOpen] = useAS(arrival);
  const [track, setTrack] = useAS(mini);
  const [playing, setPlaying] = useAS(true);
  const [scrolled, setScrolled] = useAS(bodyScroll > 10);
  const bodyRef = useAR(null);
  useAE(()=>{ setArrOpen(arrival); },[arrival]);
  useAE(()=>{ setTrack(mini); },[mini]);
  // preset scroll position (lets the canvas show a scrolled-down view)
  useAE(()=>{ if(bodyRef.current && bodyScroll) bodyRef.current.scrollTop = bodyScroll; },[bodyScroll]);

  // tab transitions: calm near-instant cross-fade, never a directional slide
  const [fadeKey, setFadeKey] = useAS(initTab);
  const switchTab = (t) => { if (t === tab) return; setTab(t); setFadeKey(t); };

  return (
    <div className="ash">
      <AppHeader onYou={()=>switchTab('you')} scrolled={scrolled} />
      <div className="ash-body" ref={bodyRef} onScroll={e=>setScrolled(e.currentTarget.scrollTop>10)}>
        <div className="ash-fade" key={fadeKey}>{children || <ShellDemo tab={tab} />}</div>
      </div>
      <div className="ash-dock">
        <MiniPlayer track={track} playing={playing} onToggle={()=>setPlaying(p=>!p)} onExpand={()=>{}} onClose={()=>setTrack(null)} />
        <TabBar active={tab} onTab={switchTab} onArrival={()=>setArrOpen(true)} hasMini={!!track} />
      </div>
      <ArrivalOverlay open={arrOpen} onClose={()=>setArrOpen(false)} onReflect={()=>setTab('today')} />
    </div>
  );
}

// a calm placeholder body so the shell has something real to sit over
function ShellDemo({ tab }) {
  const COPY = {
    today:    { eye:'Tuesday · a soft morning', h:<>Welcome back, <em>Sasha</em></>, img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900&h=1100&fit=crop' },
    discover: { eye:'Drawn from your people', h:<>Wander a while in <em>good company</em></>, img:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&h=1100&fit=crop' },
    practice: { eye:'How do you want to feel?', h:<>A practice for <em>right now</em></>, img:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900&h=1100&fit=crop' },
    you:      { eye:'Your practice', h:<>Tending the <em>mind</em></>, img:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=900&h=1100&fit=crop' },
  };
  const c = COPY[tab] || COPY.today;
  return (
    <div className="ash-demo">
      <div className="ash-demo-hero"><img src={c.img} alt="" /><span className="ash-demo-veil" />
        <div className="ash-demo-herotext"><div className="ash-demo-eye">{c.eye}</div><h1 className="ash-demo-h">{c.h}</h1></div>
      </div>
      <div className="ash-demo-note">Shell demo · the {tab} surface re-houses here in Phase 4</div>
    </div>
  );
}

Object.assign(window, { AppShell, AppHeader, TabBar, MiniPlayer, ArrivalOverlay, HStar });
