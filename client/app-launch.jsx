/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Launch screen + App icon (app-only). The quiet entry.
// LaunchScreen: static sand + North Star, NOTHING else (HIG).
// ColdLaunch: launch → ≤200ms fade → Today (the illusion; replayable).
// AppIcon: the North Star in light / dark / clear / tinted (iOS 26).
// HomeScreen: legibility on a busy home screen. QuickActions: Arrive ·
// A practice (our own, not the default Share).
// ════════════════════════════════════════════════════════════
const { useState: useLxS, useEffect: useLxE } = React;

// the real two-path North Star (outer + inner cutout)
const STAR_OUT = "M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z";
const STAR_IN = "M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z";
const Star = ({ cut=true }) => (
  <svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true"><path d={STAR_OUT} fill="currentColor" />{cut && <path d={STAR_IN} fill="var(--star-inner,#fff)" />}</svg>
);

const Li = {
  arrive:()=><Star />,
  discover:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  practice:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20c-4 0-8-2.5-8-6 1.6.2 3 .8 4 1.6C7.5 11 9 8.5 12 6c3 2.5 4.5 5 4 9.6 1-.8 2.4-1.4 4-1.6 0 3.5-4 6-8 6z"/></svg>,
  find:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  you:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.7-6 8-6s7.5 2 8 6"/></svg>,
  home:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  replay:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>,
  breath:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/></svg>,
  share:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 16V4M8 8l4-4 4 4M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>,
};

function LxStatus({ dark }){
  return (
    <div className={"lx-status"+(dark?' on-dark':'')}>
      <span className="lx-status-time">9:41</span>
      <span className="lx-status-r">
        <svg viewBox="0 0 20 12" className="lx-st-ico"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill="currentColor"/><rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity=".4"/></svg>
        <svg viewBox="0 0 18 13" className="lx-st-ico"><path d="M9 11.5 1.5 4A10.5 10.5 0 0 1 9 1a10.5 10.5 0 0 1 7.5 3L9 11.5Z" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5"/><path d="M9 11.5 4.7 7.2A6 6 0 0 1 9 5.4a6 6 0 0 1 4.3 1.8L9 11.5Z" fill="currentColor"/></svg>
        <span className="lx-st-batt"><span className="lx-st-batt-f" /></span>
      </span>
    </div>
  );
}

// the Today first-view the launch hands off to — matches the ground exactly
function TodayStub({ dark, loaded }){
  return (
    <div className={"lx-today"+(dark?' dark':'')+(loaded?' loaded':'')}>
      <LxStatus dark={dark} />
      <div className="lx-today-scroll">
        <div className="lx-today-eye">Tuesday morning</div>
        <div className="lx-today-h">Good morning, Sasha.</div>
        <div className="lx-today-sub">Here when you are. No rush.</div>
        {loaded ? (
          <>
            <div className="lx-card"><span className="lx-card-th"><Li.breath /></span><span className="lx-card-t"><span className="a">A breath before the day</span><span className="b">3 min · with Marcus</span></span></div>
            <div className="lx-card"><span className="lx-card-th"><Li.practice /></span><span className="lx-card-t"><span className="a">Breath &amp; Body · week 3</span><span className="b">Continue where you left off</span></span></div>
          </>
        ) : (
          <><div className="lx-sk hero" /><div className="lx-sk card" /><div className="lx-sk card" /></>
        )}
      </div>
      <div className="lx-tabbar">
        <div className="lx-tab on"><Li.home /><span>Today</span></div>
        <div className="lx-tab"><Li.discover /><span>Discover</span></div>
        <div className="lx-tab arrive"><span className="lx-tab-star"><Star /></span><span>Arrive</span></div>
        <div className="lx-tab"><Li.practice /><span>Practice</span></div>
        <div className="lx-tab"><Li.you /><span>You</span></div>
      </div>
    </div>
  );
}

// LAUNCH SCREEN — static, nothing but ground + mark
function LaunchScreen({ dark }){
  return (
    <div className="lx">
      <div className={"lx-launch"+(dark?' dark':'')} style={{opacity:1}}>
        <LxStatus dark={dark} />
        <span className="lx-launch-mark"><Star /></span>
      </div>
    </div>
  );
}

// COLD LAUNCH — launch → ≤200ms fade → Today (the illusion), replayable.
// `slow` keeps Today on skeletons (perceived performance; launch never waits).
function ColdLaunch({ dark=false, slow=false }){
  const [phase, setPhase] = useLxS('launch');   // launch → fading → today
  const [loaded, setLoaded] = useLxS(false);
  function run(){
    setPhase('launch'); setLoaded(false);
    setTimeout(()=> setPhase('fading'), 620);     // launch shows briefly (instant-feeling)
    setTimeout(()=> setPhase('today'), 820);       // ≤200ms fade completes → Today
    if(!slow) setTimeout(()=> setLoaded(true), 1500); // data arrives; skeletons → content
  }
  useLxE(()=>{ run(); }, []);
  return (
    <div className="lx">
      <TodayStub dark={dark} loaded={loaded} />
      {phase!=='today' && (
        <div className={"lx-launch"+(dark?' dark':'')} style={{opacity: phase==='fading'?0:1}}>
          <LxStatus dark={dark} />
          <span className="lx-launch-mark"><Star /></span>
        </div>
      )}
      <button className="lx-replay" onClick={run}><Li.replay />Replay cold launch</button>
      {slow && phase==='today' && <div className="lx-demo-note" style={{bottom:46}}>Slow network — Today holds on skeletons. The launch never waited.</div>}
    </div>
  );
}

// APP ICON — one mode
function AppIcon({ mode='light', size=120, cut=true }){
  return (
    <div className="lx-iconwrap">
      <div className={"lx-icon "+mode} style={{width:size, height:size}}>
        <span className="lx-icon-star"><Star cut={mode!=='clear'} /></span>
      </div>
    </div>
  );
}

// HOME SCREEN — legibility among other apps
const WALL = 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=900&h=1900&fit=crop';
function HomeScreen({ dark=false }){
  const dummy = ['#3b82f6','#ef4444','#22c55e','#a855f7','#f59e0b','#06b6d4','#ec4899','#64748b','#14b8a6','#f43f5e','#8b5cf6'];
  const names = ['Mail','Maps','Notes','Photos','Music','Clock','Calendar','Files','Health','Weather','Wallet'];
  return (
    <div className="lx">
      <div className="lx-home" style={{backgroundImage:`linear-gradient(rgba(20,16,11,${dark?0.5:0.25}),rgba(20,16,11,${dark?0.6:0.35})), url(${WALL})`}}>
        <LxStatus dark={true} />
        <div className="lx-home-grid">
          <div className="lx-home-app heelar"><span className="ic"><span className="s"><Star /></span></span><span className="nm">Heelar</span></div>
          {dummy.slice(0,7).map((c,i)=><div className="lx-home-app" key={i}><span className="ic" style={{background:c}} /><span className="nm">{names[i]}</span></div>)}
          {dummy.slice(7).map((c,i)=><div className="lx-home-app" key={'b'+i}><span className="ic" style={{background:c}} /><span className="nm">{names[i+7]}</span></div>)}
        </div>
        <div className="lx-home-dock">
          {['#3b82f6','#22c55e','#a855f7','#f59e0b'].map((c,i)=><span className="ic" key={i} style={{background:c}} />)}
        </div>
      </div>
    </div>
  );
}

// QUICK ACTIONS — long-press → our own (Arrive / A practice), not default Share
function QuickActions(){
  return (
    <div className="lx">
      <div className="lx-qa-stage" style={{backgroundImage:`url(${WALL})`}}>
        <div className="lx-qa-scrim" />
        <div className="lx-qa-icon"><span className="s"><Star /></span></div>
        <div className="lx-qa-menu">
          <button className="lx-qa-item arrive">
            <span className="t"><b>Arrive</b><span>Today’s check-in — the centre star</span></span>
            <span className="ic"><span className="s" style={{display:'block',width:'100%',height:'100%'}}><Star /></span></span>
          </button>
          <button className="lx-qa-item">
            <span className="t"><b>A practice</b><span>Drop straight into Practice</span></span>
            <span className="ic"><Li.practice /></span>
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { LaunchScreen, ColdLaunch, AppIcon, HomeScreen, QuickActions, HeelarStar: Star });
