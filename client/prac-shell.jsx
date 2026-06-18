/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner mode · SHELL + MODE SWITCH (mobile + web)
// Only for accepted practitioners (isPractitioner && isAccepted).
// Crossing in is a deliberate threshold. Practitioner chrome is its
// own world (solid grounded bar / sidebar, green identity).
// ════════════════════════════════════════════════════════════
const PSI = {
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7L12 2.4z"/></svg>,
  grid:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1121 11.5z"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  more:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>,
  bell:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>,
  swap:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 4L3 8l4 4M3 8h13M17 20l4-4-4-4M21 16H8"/></svg>,
  arrow:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  wallet:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M16 12h2M3 9h18"/></svg>,
  users:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M16 11.5a3 3 0 000-6M21 20c0-2.5-1.3-4.3-3.5-5"/></svg>,
  star2:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3.2l2.7 5.9 6.4.6-4.8 4.3 1.4 6.3L12 17.3 6.3 20.6l1.4-6.3-4.8-4.3 6.4-.6L12 3.2z"/></svg>,
  layers:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2.5l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 16.5l9 5 9-5"/></svg>,
  play:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M10 9l5 3-5 3z"/></svg>,
  user:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6"/></svg>,
  cog:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>,
  search:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  star3:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3.2l2.7 5.9 6.4.6-4.8 4.3 1.4 6.3L12 17.3 6.3 20.6l1.4-6.3-4.8-4.3 6.4-.6L12 3.2z"/></svg>,
};
const MOBILE_TABS = [
  { id:'dashboard', label:'Dashboard', ico:'grid' },
  { id:'offerings', label:'Offerings', ico:'layers' },
  { id:'content', label:'Create', ico:'plus', create:true },
  { id:'messages', label:'Messages', ico:'msg' },
  { id:'more', label:'More', ico:'more' },
];
const WEB_NAV = [
  { group:'Practice', items:[
    { id:'dashboard', label:'Dashboard', ico:'grid' },
    { id:'calendar', label:'Calendar', ico:'cal' },
    { id:'offerings', label:'Offerings', ico:'layers' },
    { id:'content', label:'Content', ico:'play' },
    { id:'clients', label:'Clients', ico:'users' },
    { id:'messages', label:'Messages', ico:'msg', badge:3 },
  ]},
  { group:'Grow', items:[
    { id:'reviews', label:'Reviews', ico:'star2', badge:4 },
    { id:'earnings', label:'Earnings', ico:'wallet' },
  ]},
  { group:'You', items:[
    { id:'profile', label:'Profile', ico:'user' },
    { id:'settings', label:'Settings', ico:'cog' },
  ]},
];

// ── client-app ENTRY: mobile bottom banner (primary) ──
function PMEnterBanner({ onEnter }){
  return (
    <div className="pm-enter" onClick={onEnter}>
      <span className="pm-enter-star"><window.NorthStar outer="#fff" style={{width:18,height:18}} /></span>
      <div className="pm-enter-tx"><div className="pm-enter-t">Enter practitioner mode</div><div className="pm-enter-s">3 sessions today · 2 need you</div></div>
      <span className="pm-enter-arr"><PSI.arrow /></span>
    </div>
  );
}
// secondary entry — side pop-out from You/profile (documented alternative)
function PMEnterPopout(){
  return (
    <div className="pm-popout">
      <div className="pm-popout-row on"><span className="pm-popout-ic"><window.NorthStar outer="#fff" style={{width:16,height:16}} /></span><div><div className="pm-popout-t">Practitioner mode</div><div className="pm-popout-s">Manage + create</div></div></div>
      <div className="pm-popout-row"><span className="pm-popout-ic"><PSI.user /></span><div><div className="pm-popout-t">Client mode</div><div className="pm-popout-s">You’re here now</div></div></div>
    </div>
  );
}
// web: account-menu switch row
function PMWebSwitch(){
  return (
    <div className="pm-web-switch">
      <span className="pm-web-switch-ic"><PSI.swap /></span>
      <div><div className="pm-web-switch-t">Switch to practitioner</div><div className="pm-web-switch-s">Open your studio</div></div>
    </div>
  );
}

// ── THRESHOLD — the crossing moment ──
function PMThreshold(){
  const { PRAC } = window;
  return (
    <div className="pm-threshold">
      <div className="pm-threshold-veil" />
      <div className="pm-threshold-star"><window.NorthStar outer="#fff" cut="#0F4E29" /></div>
      <div className="pm-threshold-eye">Crossing into your studio</div>
      <p className="pm-threshold-h">Welcome back to your practice, {PRAC.first}.</p>
      <div className="pm-threshold-sub">A different kind of attention — where you hold space, and tend what you’ve built.</div>
    </div>
  );
}

// ── MOBILE shell ──
function PracShell({ tab='dashboard', empty=false, dark=false, calProps={}, onTab, onBell, onSwitch, onCreate, onMore, bannerKind, notice, overlay, unread=true }){
  const { PRAC } = window;
  const go = (id) => onTab && onTab(id);
  return (
    <div className={"ps-m"+(dark?' dark':'')}>
      <div className={"ps-m-scroll"+((bannerKind||notice)?' stacked':'')}>
        {bannerKind && <div className="ps-m-banner"><window.PracBanner kind={bannerKind} dark={dark} /></div>}
        {notice && tab==='dashboard' && <div className="ps-m-banner"><window.PnDashCard compact /></div>}
        {tab==='calendar'
          ? <window.PracCalendar viewport="mobile" dark={dark} {...calProps} />
          : tab==='messages'
          ? <window.PracMessagesApp dark={dark} {...calProps} />
          : tab==='earnings'
          ? <window.PracEarnings viewport="mobile" dark={dark} {...calProps} />
          : (tab==='offerings' || tab==='content')
          ? <window.PracLibrary kind={tab} viewport="mobile" dark={dark} {...calProps} />
          : tab==='clients'
          ? <window.PracClients viewport="mobile" dark={dark} {...calProps} />
          : tab==='reviews'
          ? <window.PracReviews viewport="mobile" dark={dark} {...calProps} />
          : tab==='certificates'
          ? <window.PracCertificates viewport="mobile" dark={dark} {...calProps} />
          : tab==='forms'
          ? <window.PracForms viewport="mobile" dark={dark} {...calProps} />
          : tab==='settings'
          ? <window.PracSettings viewport="mobile" dark={dark} {...calProps} />
          : tab==='profile'
          ? <window.PracProfile viewport="mobile" dark={dark} {...calProps} />
          : tab==='manage-audio'
          ? <window.PracManageAudio viewport="mobile" dark={dark} {...calProps} />
          : tab==='manage-video'
          ? <window.PracManageVideo viewport="mobile" dark={dark} {...calProps} />
          : tab==='manage-blog'
          ? <window.PracManageBlog viewport="mobile" dark={dark} {...calProps} />
          : tab==='manage-session'
          ? <window.PracManageSession viewport="mobile" dark={dark} {...calProps} />
          : tab==='manage-course'
          ? <window.PracManageCourse viewport="mobile" dark={dark} {...calProps} />
          : tab==='manage-workshop'
          ? <window.PracManageWorkshop viewport="mobile" dark={dark} {...calProps} />
          : tab==='manage-circle'
          ? <window.PracManageCircle viewport="mobile" dark={dark} {...calProps} />
          : tab==='manage-journey'
          ? <window.PracManageJourney viewport="mobile" dark={dark} {...calProps} />
          : <window.PracDashboard viewport="mobile" empty={empty} dark={dark} />}
      </div>
      <div className="ps-m-head">
        <div className="ps-m-brand">
          <span className="ps-m-mark"><window.NorthStar outer="#fff" style={{width:19,height:19}} /></span>
          <div className="ps-m-lock"><div className="ps-m-eye">Practitioner studio</div><div className="ps-m-name">{PRAC.name}</div></div>
        </div>
        <div className="ps-m-head-r">
          <button className="ps-m-bell" onClick={onBell} aria-label="Notifications"><PSI.bell />{unread && <span className="ps-m-bell-dot" />}</button>
          <button className="ps-m-switch" onClick={onSwitch}><img className="ps-m-switch-ava" src={PRAC.avatar} alt="" />Client<PSI.swap /></button>
        </div>
      </div>
      <div className="ps-tabbar-wrap">
        <div className="ps-tabbar">
          {MOBILE_TABS.map(t=>(
            <button key={t.id} className={"ps-tab"+(t.create?' ps-tab-create':'')+(tab===t.id?' on':'')}
              onClick={()=> t.create ? (onCreate&&onCreate()) : t.id==='more' ? (onMore&&onMore()) : go(t.id)}>
              <span className="ps-tab-ico">{PSI[t.ico]()}</span>
              <span className="ps-tab-lbl">{t.label}</span>
            </button>
          ))}
        </div>
      </div>
      {overlay}
    </div>
  );
}

// ── WEB shell (sidebar) ──
function PracShellWeb({ tab='dashboard', empty=false, dark=false, calProps={}, onNav, onBell, onSwitch, onCreate, onSearch, bannerKind, notice, overlay, unread=true }){
  const { PRAC } = window;
  const go = (id) => onNav && onNav(id);
  const title = tab==='calendar' ? 'Calendar' : tab==='messages' ? 'Messages' : tab==='earnings' ? 'Earnings' : tab==='offerings' ? 'Offerings' : tab==='content' ? 'Content' : tab==='clients' ? 'Clients' : tab==='reviews' ? 'Reviews' : tab==='certificates' ? 'Certificates' : tab==='forms' ? 'Intake & consent' : tab==='settings' ? 'Settings' : tab==='profile' ? 'Profile' : tab==='manage-audio' ? 'Content' : tab==='manage-video' ? 'Content' : tab==='manage-blog' ? 'Content' : tab==='manage-session' ? 'Offerings' : tab==='manage-course' ? 'Offerings' : tab==='manage-workshop' ? 'Offerings' : tab==='manage-circle' ? 'Offerings' : tab==='manage-journey' ? 'Offerings' : 'Dashboard';
  return (
    <div className={"ps-w"+(dark?' dark':'')}>
      <aside className="ps-side">
        <div className="ps-side-identity">
          <div className="ps-side-id-av"><window.NorthStar outer="#fff" style={{width:20,height:20}} /></div>
          <div><div className="ps-side-id-eye">Your studio</div><div className="ps-side-id-name">{PRAC.name}</div></div>
        </div>
        <div className="ps-side-div" />
        <nav className="ps-side-nav">
          {WEB_NAV.map(g=>(
            <React.Fragment key={g.group}>
              <div className="ps-side-group">{g.group}</div>
              {g.items.map(it=>(
                <button key={it.id} className={"ps-side-item"+(tab===it.id?' on':'')} onClick={()=>go(it.id)}>
                  {PSI[it.ico]()}<span>{it.label}</span>{it.badge && <span className="badge">{it.badge}</span>}
                </button>
              ))}
            </React.Fragment>
          ))}
        </nav>
        <div className="ps-side-foot">
          <div className="pm-web-switch" onClick={onSwitch} style={onSwitch?{cursor:'pointer'}:undefined}><span className="pm-web-switch-ic"><PSI.swap /></span><div><div className="pm-web-switch-t">Switch to client</div><div className="pm-web-switch-s">The sanctuary app</div></div></div>
        </div>
      </aside>
      <div className="ps-w-main">
        <div className="ps-w-topbar">
          <div className="ps-w-topbar-l">
            <div className="ps-w-title">{title}</div>
            <div className="ps-w-date"><span className="dot" />Practitioner mode · {new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</div>
          </div>
          <div className="ps-w-topbar-r">
            <button className="ps-w-search" onClick={onSearch} aria-label="Search your studio"><PSI.search />Search your studio<span className="ps-w-search-kbd">/</span></button>
            <button className="ps-w-bell" onClick={onBell} aria-label="Notifications">{PSI.bell()}{unread && <span className="dot" />}</button>
            <button className="ps-w-create" onClick={onCreate}><PSI.plus />Create</button>
          </div>
        </div>
        <div className={"ps-w-content"+((bannerKind||notice)?' stacked':'')}>
          {bannerKind && <div className="ps-w-banner"><window.PracBanner kind={bannerKind} dark={dark} /></div>}
          {notice && tab==='dashboard' && <div className="ps-w-banner"><window.PnDashCard /></div>}
          {tab==='calendar'
            ? <window.PracCalendar viewport="web" dark={dark} {...calProps} />
            : tab==='messages'
            ? <window.PracMessagesWeb dark={dark} {...calProps} />
            : tab==='earnings'
            ? <window.PracEarnings viewport="web" dark={dark} {...calProps} />
            : (tab==='offerings' || tab==='content')
            ? <window.PracLibrary kind={tab} viewport="web" dark={dark} {...calProps} />
            : tab==='clients'
            ? <window.PracClients viewport="web" dark={dark} {...calProps} />
            : tab==='reviews'
            ? <window.PracReviews viewport="web" dark={dark} {...calProps} />
            : tab==='certificates'
            ? <window.PracCertificates viewport="web" dark={dark} {...calProps} />
            : tab==='forms'
            ? <window.PracForms viewport="web" dark={dark} {...calProps} />
            : tab==='settings'
            ? <window.PracSettings viewport="web" dark={dark} {...calProps} />
            : tab==='profile'
            ? <window.PracProfile viewport="web" dark={dark} {...calProps} />
            : tab==='manage-audio'
            ? <window.PracManageAudio viewport="web" dark={dark} {...calProps} />
            : tab==='manage-video'
            ? <window.PracManageVideo viewport="web" dark={dark} {...calProps} />
            : tab==='manage-blog'
            ? <window.PracManageBlog viewport="web" dark={dark} {...calProps} />
            : tab==='manage-session'
            ? <window.PracManageSession viewport="web" dark={dark} {...calProps} />
            : tab==='manage-course'
            ? <window.PracManageCourse viewport="web" dark={dark} {...calProps} />
            : tab==='manage-workshop'
            ? <window.PracManageWorkshop viewport="web" dark={dark} {...calProps} />
            : tab==='manage-circle'
            ? <window.PracManageCircle viewport="web" dark={dark} {...calProps} />
            : tab==='manage-journey'
            ? <window.PracManageJourney viewport="web" dark={dark} {...calProps} />
            : <window.PracDashboard viewport="web" empty={empty} dark={dark} />}
        </div>
      </div>
      {overlay}
    </div>
  );
}

function PracMsgTabbar({ unread }){
  return (<div className="ps-tabbar-wrap"><div className="ps-tabbar">
    {MOBILE_TABS.map(t=>(<button key={t.id} className={"ps-tab"+(t.create?' ps-tab-create':'')+(t.id==='messages'?' on':'')}><span className="ps-tab-ico">{PSI[t.ico]()}</span><span className="ps-tab-lbl">{t.label}</span></button>))}
  </div></div>);
}
const { useState: usePsState } = React;

// off-bar surfaces for the mobile More sheet
const MORE_ITEMS = [
  { id:'calendar', label:'Calendar', ico:'cal' },
  { id:'content', label:'Content', ico:'play' },
  { id:'clients', label:'Clients', ico:'users' },
  { id:'reviews', label:'Reviews', ico:'star2' },
  { id:'earnings', label:'Earnings', ico:'wallet' },
  { id:'forms', label:'Intake & consent', ico:'cal' },
  { id:'certificates', label:'Certificates', ico:'star3' },
  { id:'profile', label:'Profile', ico:'user' },
  { id:'settings', label:'Settings', ico:'cog' },
];
const CREATE_TYPES = [
  { id:'offerings', label:'Session', s:'One person, one held hour', accent:'var(--royale-green)' },
  { id:'offerings', label:'Course', s:'A guided arc, week by week', accent:'var(--accent-course)' },
  { id:'offerings', label:'Workshop', s:'One gathering, one time', accent:'var(--accent-workshop)' },
  { id:'offerings', label:'Circle', s:'A room that returns', accent:'var(--accent-circle)' },
  { id:'offerings', label:'Journey', s:'A season-long arc', accent:'var(--royale-green)' },
  { id:'content', label:'Audio', s:'A practice for the ears', accent:'var(--accent-course)' },
  { id:'content', label:'Video', s:'A short watch', accent:'var(--royale-green)' },
  { id:'content', label:'Writing', s:'Words to arrive in', accent:'var(--accent-workshop)' },
];

// ── More overflow sheet (mobile) ──
function PracMoreSheet({ tab, onPick, onClose }){
  return (
    <div className="ps-sheet-scrim" onClick={onClose}>
      <div className="ps-sheet" onClick={e=>e.stopPropagation()}>
        <div className="ps-sheet-grip" />
        <div className="ps-sheet-h">More of your studio</div>
        <div className="ps-more-grid">
          {MORE_ITEMS.map(it=>(
            <button key={it.id} className={"ps-more-item"+(tab===it.id?' on':'')} onClick={()=>onPick(it.id)}>
              <span className="ps-more-ico">{PSI[it.ico]()}</span><span>{it.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── create type chooser (Create + → the D5/D6 entry) ──
function PracCreateModal({ viewport, onPick, onClose }){
  const mobile = viewport==='mobile';
  return (
    <div className={"ps-sheet-scrim"+(mobile?'':' center')} onClick={onClose}>
      <div className={mobile?"ps-sheet":"ps-create-modal"} onClick={e=>e.stopPropagation()}>
        {mobile && <div className="ps-sheet-grip" />}
        <div className="ps-sheet-h">What would you like to create?</div>
        <div className="ps-create-grid">
          {CREATE_TYPES.map((t,i)=>(
            <button key={i} className="ps-create-item" onClick={()=>onPick(t.id)}>
              <span className="ps-create-dot" style={{background:t.accent}} />
              <div><div className="ps-create-t">{t.label}</div><div className="ps-create-s">{t.s}</div></div>
              <PSI.arrow />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// PracStudio — the INTERACTIVE shell (D1 functionality contract).
// Wires tab-switch, Create(+)→type chooser, More→overflow, the bell
// → notification center (sheet on mobile / panel on web), global
// search, the client↔practitioner switch (threshold motion), and
// the account/lifecycle banner. Composes the existing connective
// pieces. scenario seeds a state for the showcase.
// ════════════════════════════════════════════════════════════
function PracStudio({ viewport='web', scenario=null, startTab='dashboard', dark=false }){
  const mobile = viewport==='mobile';
  const [tab, setTab] = usePsState(startTab);
  const [ov, setOv] = usePsState(null);     // null|'bell'|'search'|'more'|'create'|'threshold'|'client'
  const [unread, setUnread] = usePsState(true);
  const bannerKind = scenario==='in-review' ? 'verification' : scenario==='payouts' ? 'payouts' : scenario==='suspended' ? 'readonly' : scenario==='new' ? 'new' : null;
  const empty = scenario==='new';
  const notice = scenario==='notice';
  const offline = scenario==='offline';

  const close = () => setOv(null);
  const pickSurface = (id) => { setTab(id); close(); };
  const goSwitch = () => { setOv('threshold'); setTimeout(()=>setOv('client'), 1700); };
  // let the mounted dashboard (D2) open the create chooser via QuickCreate / Share
  React.useEffect(()=>{ window.__pdCreate = ()=>setOv('create'); return ()=>{ if(window.__pdCreate) delete window.__pdCreate; }; }, []);

  // client mode — a calm "you're in the sanctuary now" stand-in with a way back
  if (ov==='client') return (
    <div className={"ps-clientmode"+(dark?' dark':'')} onClick={()=>setOv(null)}>
      <div className="ps-clientmode-star"><window.NorthStar outer="var(--royale-green)" cut={dark?'#1a1710':'#fff'} style={{width:54,height:54}} /></div>
      <div className="ps-clientmode-eye">You’re in the sanctuary now</div>
      <div className="ps-clientmode-h">The client app — where you’re held, not holding.</div>
      <button className="ps-clientmode-back" onClick={(e)=>{e.stopPropagation();setOv(null);}}><PSI.swap />Back to your studio</button>
    </div>
  );

  const notifState = scenario==='notif-empty' ? 'empty' : scenario==='notif-allread' ? 'allread' : 'feed';
  const searchState = scenario==='search-empty' ? 'noresults' : 'results';

  const overlay = (<>
    {ov==='threshold' && <window.PMThreshold />}
    {ov==='more' && <PracMoreSheet tab={tab} onPick={pickSurface} onClose={close} />}
    {ov==='create' && <PracCreateModal viewport={viewport} onPick={(id)=>{ setUnread(unread); pickSurface(id); }} onClose={close} />}
    {ov==='bell' && (mobile
      ? <div className="ps-ov-full"><window.PracNotifications viewport="mobile" state={notifState} dark={dark} onClose={close} /></div>
      : <div className="ps-ov-scrim" onClick={close}><div className="ps-ov-panel ps-ov-bell" onClick={e=>e.stopPropagation()}><window.PracNotifications viewport="web" state={notifState} dark={dark} onClose={close} /></div></div>)}
    {ov==='search' && (mobile
      ? <div className="ps-ov-full"><window.PracSearch viewport="mobile" state={searchState} dark={dark} onClose={close} /></div>
      : <div className="ps-ov-scrim top" onClick={close}><div className="ps-ov-panel ps-ov-search" onClick={e=>e.stopPropagation()}><window.PracSearch viewport="web" state={searchState} dark={dark} onClose={close} /></div></div>)}
  </>);

  const common = { tab, dark, empty, bannerKind, notice, unread, overlay,
    onBell:()=>{ setOv('bell'); setUnread(false); }, onSwitch:goSwitch, onCreate:()=>setOv('create'), onSearch:()=>setOv('search') };

  return mobile
    ? <PracShell {...common} onTab={setTab} onMore={()=>setOv('more')} />
    : <PracShellWeb {...common} onNav={setTab} />;
}

Object.assign(window, { PracShell, PracShellWeb, PracStudio, PracMoreSheet, PracCreateModal, PMThreshold, PMEnterBanner, PMEnterPopout, PMWebSwitch, PracMsgTabbar });