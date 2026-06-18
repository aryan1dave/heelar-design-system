/* global React */
// ════════════════════════════════════════════════════════════════════
// HEELAR — GLASS SHELL (the settled chrome)
// One header, one tab bar, one behaviour — IDENTICAL on every screen.
// Glass = the navigation layer ONLY (header + tab bar + their accessories).
// Content stays warm-sand + white cards + per-type accents. Never glass-on-content.
//
//   Tabs:  Today · Discover · Find(centre) · Practice · You(right)   — 5 equal, no raised star
//   Header: clear-over-hero → glass-on-scroll → collapsed-on-deep-scroll
//   States: standard · hero-topped · immersive · modal · reduced-transparency  (+ dark)
// ════════════════════════════════════════════════════════════════════
const { useState: uS, useEffect: uE, useRef: uR } = React;

// ── the North Star (two-path: outer star + inner cutout route) ──
const GStar = ({ cut = 'var(--sand-100)', ...p }) => (
  <svg viewBox="0 0 1024 1024" fill="none" {...p}>
    <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/>
    <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={cut}/>
  </svg>
);

// five tab glyphs (FA-light feel: thin, rounded joins) — Find central, You = avatar
const GI = {
  today:   (on) => <svg viewBox="0 0 24 24" fill={on?'currentColor':'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11.2 12 3.5l9 7.7"/><path d="M5.2 9.5V20a.9.9 0 0 0 .9.9h11.8a.9.9 0 0 0 .9-.9V9.5" fill="none"/></svg>,
  discover:(on) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="M15.6 8.4 13.6 13.6 8.4 15.6 10.4 10.4 Z" fill={on?'currentColor':'none'}/></svg>,
  find:    (on) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="6.6" fill={on?'currentColor':'none'} opacity={on?0.16:1}/><circle cx="11" cy="11" r="6.6"/><path d="m16 16 4 4"/></svg>,
  practice:(on) => <svg viewBox="0 0 24 24" fill={on?'currentColor':'none'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4c1.9 2.3 1.9 5.3 0 7.6C10.1 9.3 10.1 6.3 12 4Z"/><path d="M4.6 9.4c2.9.4 4.8 2.1 5.4 5-2.9-.4-4.8-2.1-5.4-5Z"/><path d="M19.4 9.4c-2.9.4-4.8 2.1-5.4 5 2.9-.4 4.8-2.1 5.4-5Z"/><path d="M5 14.4c2.3 3.2 4.8 3.8 7 3.8s4.7-.6 7-3.8" fill="none"/></svg>,
  play:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>,
  chevDown:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  arr:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  mic:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19.5v2.5"/></svg>,
  wifi:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 17.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM5.6 12.4a9 9 0 0 1 12.8 0l-1.7 1.7a6.6 6.6 0 0 0-9.4 0Zm-3.4-3.4a13.8 13.8 0 0 1 19.6 0l-1.7 1.7a11.4 11.4 0 0 0-16.2 0Z"/></svg>,
  batt:    (p={}) => <svg viewBox="0 0 28 24" fill="none" {...p}><rect x="1.5" y="7.5" width="20" height="11" rx="3" stroke="currentColor" strokeWidth="1.5" opacity=".5"/><rect x="3.5" y="9.5" width="14" height="7" rx="1.5" fill="currentColor"/><path d="M24 11.5v5a2.4 2.4 0 0 0 0-5Z" fill="currentColor" opacity=".5"/></svg>,
};

const GTABS = [
  { id:'today',    label:'Today' },
  { id:'discover', label:'Discover' },
  { id:'find',     label:'Find' },
  { id:'practice', label:'Practice' },
  { id:'you',      label:'You' },
];
const AVA = 'https://i.pravatar.cc/120?img=47';

// ── status bar (truthful clock row, sits above the header) ──
function GStatus(){
  return (
    <div className="gs-status">
      <span>9:41</span>
      <span className="gs-status-r"><GI.wifi /><GI.batt /></span>
    </div>
  );
}

// ── the header — brand + avatar only, never hot actions ──
function GHeader({ title, onYou }){
  return (
    <header className="gs-header">
      <span className="gs-brand"><HeelarMark /></span>
      {title ? <span className="gs-htitle">{title}</span> : null}
      <button className="gs-avatar" onClick={onYou} aria-label="You"><img src={AVA} alt="" /></button>
    </header>
  );
}

// ── the five-tab floating glass bar ──
function GTabBar({ active, onTab }){
  return (
    <nav className="gs-tabbar" aria-label="Primary">
      {GTABS.map(t => (
        <button key={t.id} className={"gs-tab" + (active===t.id?' on':'')} onClick={()=>onTab && onTab(t.id)} aria-current={active===t.id?'page':undefined}>
          <span className="gs-tab-ico">{t.id==='you'
            ? <img className="gs-tab-av" src={AVA} alt="" />
            : GI[t.id](active===t.id)}</span>
          <span className="gs-tab-lbl">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

// ── docking mini-player — its own glass accessory, floats above the bar ──
function GMini({ track, playing, onToggle }){
  if (!track) return null;
  return (
    <div className="gs-mini" role="group" aria-label="Now playing">
      <span className="gs-mini-cover"><img src={track.cover} alt="" /></span>
      <span className="gs-mini-mid">
        <span className="gs-mini-eye">Continuing</span>
        <span className="gs-mini-title">{track.title}</span>
      </span>
      <button className="gs-mini-btn" onClick={onToggle} aria-label={playing?'Pause':'Play'}>{playing ? <GI.pause/> : <GI.play/>}</button>
      <span className="gs-mini-prog"><span style={{width:(track.pct||42)+'%'}} /></span>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// THE SHELL — composes status + header + scroll body + chrome + overlays.
// Drives the content-aware header purely from scroll position, so the
// switching is fixed behaviour, never per-screen guesswork.
// ════════════════════════════════════════════════════════════════════
function GlassShell({
  tab='today', hero=false, immersive=false, sheet=null,
  dark=false, rt=false, mini=null, scroll=0, title=null,
  onTab, children,
}){
  const [active, setActive] = uS(tab);
  const [top, setTop] = uS(scroll);
  const [playing, setPlaying] = uS(true);
  const bodyRef = uR(null);
  uE(()=>{ if(bodyRef.current) bodyRef.current.scrollTop = scroll; setTop(scroll); }, [scroll]);
  uE(()=>{ setActive(tab); }, [tab]);

  const heroLine = 150, deepLine = 320;
  const onHero    = hero && top < heroLine && !immersive;
  const scrolled  = !onHero && !immersive;          // glass engaged (standard is always glass)
  const collapsed = top > deepLine && !immersive;

  const cls = ['gs'];
  if (dark) cls.push('dark');
  if (rt) cls.push('rt');
  if (immersive) cls.push('immersive');
  else {
    if (onHero) cls.push('on-hero');
    if (scrolled) cls.push('scrolled');
    if (collapsed) cls.push('collapsed');
  }
  if (sheet) cls.push('has-sheet');

  const switchTab = (t)=>{ setActive(t); onTab && onTab(t); };

  return (
    <div className={cls.join(' ')}>
      <GStatus />
      <GHeader title={collapsed ? title : null} onYou={()=>switchTab('you')} />
      <div className="gs-scroll" ref={bodyRef} onScroll={e=>setTop(e.currentTarget.scrollTop)}>
        {children}
      </div>
      <div className="gs-chrome">
        <GMini track={mini} playing={playing} onToggle={()=>setPlaying(p=>!p)} />
        <GTabBar active={active} onTab={switchTab} />
      </div>
      {sheet ? <><span className="gs-scrim" />{sheet}</> : null}
    </div>
  );
}

Object.assign(window, { GlassShell, GHeader, GTabBar, GMini, GStatus, GStar, GI, GTABS });
