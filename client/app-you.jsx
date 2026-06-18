/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You hub + Bookings · NATIVE translation (Phase 4)
// Faithful translation of you-hub.jsx + you-bookings.jsx to phone
// ergonomics: a calm single-column scroll of summary blocks (the
// archive, not a dashboard) → tap a block to push into its section;
// Bookings = native list (upcoming/past) with actions in a bottom
// sheet. Loads the existing window.YOU_* / window.BKS_* data 1:1.
// Calmest, not busiest — subtraction wins.
//   YouHub: state = full | new | partial | urgent | loading
//   YouBookings: tab, empty, sheet, cancelled
// ════════════════════════════════════════════════════════════
const { useState: useYNS, useRef: useYNR, useEffect: useYNE } = React;
const SP = "M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z";
const YI = {
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d={SP}/></svg>,
  starLine:(p={})=><svg viewBox="0 0 1024 1024" fill="none" stroke="currentColor" strokeWidth="22" {...p}><path d={SP}/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  gear:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8 2 2 0 1 1-2.8 2.8 1.6 1.6 0 0 0-2.7 1.1 2 2 0 0 1-4 0 1.6 1.6 0 0 0-2.7-1.1 2 2 0 1 1-2.8-2.8A1.6 1.6 0 0 0 2.6 15a2 2 0 0 1 0-4 1.6 1.6 0 0 0 1.1-2.7 2 2 0 1 1 2.8-2.8A1.6 1.6 0 0 0 9 6.6a2 2 0 0 1 4 0 1.6 1.6 0 0 0 2.7 1.1 2 2 0 1 1 2.8 2.8A1.6 1.6 0 0 0 21.4 11a2 2 0 0 1 0 4z"/></svg>,
  prep:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 11l3 3 8-8"/><path d="M21 12v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h9"/></svg>,
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
  dots:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>,
  resched:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  msg:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-1.2 4.3 8.6 8.6 0 0 1-7.4 4.2 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3 8.6 8.6 0 0 1 4.2-7.4A8.4 8.4 0 0 1 11.5 2a8.6 8.6 0 0 1 8.5 8.5z"/></svg>,
  info:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  pen:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 4l6 6L8 22H2v-6z"/><path d="M13 5l6 6"/></svg>,
  home:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  compass:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  lotus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20c-4 0-8-2.5-8-6 1.6.2 3 .8 4 1.6C7.5 11 9 8.5 12 6c3 2.5 4.5 5 4 9.6 1-.8 2.4-1.4 4-1.6 0 3.5-4 6-8 6z"/></svg>,
  find:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  book:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4z"/><path d="M4 17a3 3 0 0 1 3-3h13"/></svg>,
  bag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  globe:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.6 2.6 4 5.8 4 9.2s-1.4 6.6-4 9.2c-2.6-2.6-4-5.8-4-9.2s1.4-6.6 4-9.2z"/></svg>,
  pin:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.6"/></svg>,
  plane:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 14.5 3 21l4-7L3 7l18 6.5a.5.5 0 0 1 0 1z"/></svg>,
  swap:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 4 3 8l4 4"/><path d="M3 8h13a4 4 0 0 1 4 4"/><path d="m17 20 4-4-4-4"/><path d="M21 16H8a4 4 0 0 1-4-4"/></svg>,
  lotusSm:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20c-4 0-8-2.5-8-6 1.6.2 3 .8 4 1.6C7.5 11 9 8.5 12 6c3 2.5 4.5 5 4 9.6 1-.8 2.4-1.4 4-1.6 0 3.5-4 6-8 6z"/></svg>,
};

// ── CD-28-R · mode switch — the dual-role person moving between their seat as a
//    member and their seat as a guide. Calm, reversible, never a hard boundary. ──
function YModeSheet({ prac, onClose }) {
  return (
    <div className="yn-msheet-scrim" onClick={onClose}>
      <div className="yn-msheet" onClick={e=>e.stopPropagation()}>
        <div className="yn-msheet-grab" />
        <div className="yn-msheet-eye">You hold two seats here</div>
        <h3 className="yn-msheet-t">Where would you like to be?</h3>
        <button className="yn-mcard on">
          <span className="yn-mcard-ic client"><YI.lotusSm /></span>
          <span className="yn-mcard-mid"><span className="yn-mcard-name">Your own practice</span><span className="yn-mcard-sub">Where you book, learn, and sit in circle</span></span>
          <span className="yn-mcard-here">Here now</span>
        </button>
        <button className="yn-mcard" onClick={onClose}>
          <span className="yn-mcard-ic prac"><YI.swap /></span>
          <span className="yn-mcard-mid"><span className="yn-mcard-name">{prac.name}</span><span className="yn-mcard-sub">{prac.note}</span></span>
          <YI.arrR />
        </button>
        <div className="yn-msheet-foot">Switching changes only what you see — your clients never know which seat you're in.</div>
      </div>
    </div>
  );
}
function YModeBar({ prac, onSwitch }) {
  return (
    <button className="yn-modebar" onClick={onSwitch}>
      <span className="yn-modebar-ic"><YI.swap /></span>
      <span className="yn-modebar-mid"><span className="yn-modebar-t">You also guide on Heelar</span><span className="yn-modebar-s">{prac.note}</span></span>
      <span className="yn-modebar-cta">Switch to your practice<YI.arrR /></span>
    </button>
  );
}

// ── shell: header + bottom tab bar ──
function YHeader({ u, onAvatar, dualRole, onSwitch }) {
  return <div className="yn-head"><span className="yn-logo"><span className="yn-mark"><YI.star /></span>Heelar</span><span className="yn-head-r">{dualRole && <button className="yn-modechip" onClick={onSwitch}><YI.swap />Your practice</button>}<button className="yn-av" onClick={onAvatar}><img src={u.avatar} alt="" /></button></span></div>;
}
const YTABS = [ {id:'today',label:'Today',icon:'home'},{id:'discover',label:'Discover',icon:'compass'},{id:'star',label:'',icon:'star'},{id:'practice',label:'Practice',icon:'lotus'},{id:'you',label:'You',icon:'star'} ];
function YTabbar() {
  return <div className="yn-tabbar">{YTABS.map((t,i)=> i===2
    ? <button key="star" className="yn-tab yn-tab-star"><span className="yn-tab-starwrap"><YI.star /></span></button>
    : <button key={t.id} className={"yn-tab"+(t.id==='you'?' on':'')}>{YI[t.icon]()}<span>{t.label}</span></button>)}</div>;
}

// ════ THE HUB LANDING ════
function HubBlock({ children, feature, onClick, className='' }) {
  return <button className={"yn-block"+(feature?' feature':'')+' '+className} onClick={onClick}>{children}</button>;
}
function BlockHead({ title, count }) {
  return <div className="yn-bhead"><span className="yn-btitle">{title}{count && <span className="yn-bcount">{count}</span>}</span><span className="yn-barrow"><YI.arrR /></span></div>;
}
function Ring({ pct, cover }) {
  const r=24, c=2*Math.PI*r, off=c*(1-pct/100);
  return <div className="yn-ring"><svg viewBox="0 0 56 56"><circle className="yn-ring-tk" cx="28" cy="28" r={r} fill="none" strokeWidth="3"/><circle className="yn-ring-fl" cx="28" cy="28" r={r} fill="none" strokeWidth="3" strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"/></svg><span className="yn-ring-cv"><img src={cover} alt="" /></span></div>;
}

function YouHub({ state='full', dualRole=false, openMode=false, onOpenBookings, onOpenPeople, onOpenLearning, inShell=false, initScroll=0 }) {
  const ynRef = useYNR(null);
  const [modeOpen, setModeOpen] = useYNS(openMode);
  const PRAC = { name:'Your Creator Studio', note:'2 clients today · a circle gathers Thursday' };
  useYNE(()=>{ if(!initScroll) return; let tries=0; const go=()=>{ const el=ynRef.current; if(!el) return; const sc=el.closest('.gs-scroll')||el; if(sc.scrollHeight>sc.clientHeight+80){ sc.scrollTop=Math.min(initScroll, sc.scrollHeight-sc.clientHeight); } else if(++tries<20) setTimeout(go,250); }; requestAnimationFrame(go); },[initScroll]);
  const u = window.YOU_USER;
  const isNew = state==='new', isPartial = state==='partial', isLoading = state==='loading', isUrgent = state==='urgent';
  const ledger = isPartial ? [{n:'1',label:'session held'},{n:'1',label:'course'},{n:'0',label:'circles'},{n:'0',label:'credentials'}] : u.ledger;

  if (isLoading) {
    return (
      <div className={"yn-host"+(inShell?' yn-inshell':'')}>
        {!inShell && <YHeader u={u} />}
        <div className="yn-scroll">
          <div className="yn-front"><span className="yn-sk yn-sk-av" /><div style={{flex:1}}><span className="yn-sk yn-sk-l" style={{width:'40%'}} /><span className="yn-sk yn-sk-l" style={{width:'62%'}} /></div></div>
          <div className="yn-ledger">{[0,1,2,3].map(i=><div key={i} className="yn-led"><span className="yn-sk yn-sk-l" style={{width:26,height:22,margin:'0 auto 7px'}} /><span className="yn-sk yn-sk-l" style={{width:46,height:8,margin:'0 auto'}} /></div>)}</div>
          <div className="yn-sk yn-sk-block" style={{height:188}} /><div className="yn-sk yn-sk-block" style={{height:120}} /><div className="yn-sk yn-sk-block" style={{height:120}} />
          {inShell && <div className="yn-pad" />}
        </div>
        {!inShell && YTabbar && <YTabbar />}
      </div>
    );
  }

  return (
    <div className={"yn-host"+(inShell?' yn-inshell':'')}>
      {!inShell && <YHeader u={u} dualRole={dualRole} onSwitch={()=>setModeOpen(true)} />}
      <div className="yn-scroll" ref={ynRef}>
        {/* frontispiece */}
        <div className="yn-front">
          <span className="yn-front-av"><img src={u.avatar} alt="" /></span>
          <div className="yn-front-txt">
            <div className="yn-front-eye"><span className="yn-fdot" />Your practice</div>
            <div className="yn-front-name">{isNew ? <>Welcome, <em>{u.name}</em></> : u.name}</div>
            <div className="yn-front-season">{isNew ? 'Joined today' : <>Tending the <em>{u.pillar}</em> · with you since {u.since}</>}</div>
          </div>
          <button className="yn-gear"><YI.gear /></button>
        </div>

        {!isNew && <div className="yn-ledger">{ledger.map((l,i)=><div key={i} className="yn-led"><div className="yn-led-n">{l.n}</div><div className="yn-led-l">{l.label}</div></div>)}</div>}

        {dualRole && !isNew && <YModeBar prac={PRAC} onSwitch={()=>setModeOpen(true)} />}

        {/* brand-new warm welcome */}
        {isNew && (
          <div className="yn-welcome">
            <span className="yn-welcome-star"><YI.star /></span>
            <div className="yn-welcome-eye">Your practice begins</div>
            <h2>This is <em>yours</em> to fill</h2>
            <p>Everything you book, begin, join, save, or earn gathers here — your whole practice, in one calm place. A gentle first step:</p>
            <button className="yn-rec">
              <span className="yn-rec-img"><img src={window.YOU_REC.cover} alt="" /><span className="yn-rec-badge">A place to start</span></span>
              <span className="yn-rec-body"><span className="yn-rec-kind">{window.YOU_REC.kind}</span><span className="yn-rec-title">{window.YOU_REC.title}</span><span className="yn-rec-prac"><img src={window.YOU_REC.portrait} alt="" />with {window.YOU_REC.with}</span><span className="yn-rec-cta">{window.YOU_REC.meta}<YI.arrR /></span></span>
            </button>
          </div>
        )}

        {/* urgent ribbon */}
        {isUrgent && (
          <div className="yn-ribbon"><span className="yn-ribbon-dot" /><span className="yn-ribbon-line">{window.YOU_URGENT.line}</span><span className="yn-ribbon-cta">{window.YOU_URGENT.cta}<YI.arrR /></span></div>
        )}

        {/* ── blocks ── */}
        {!isNew ? (
          <>
            {/* BOOKINGS feature */}
            {(()=>{ const d=window.YOU_BOOKINGS; const dd = isPartial ? {...d, count:'1 upcoming · 1 held', then:{title:'nothing else yet',when:'find your next'}} : d;
              return (
                <HubBlock feature onClick={onOpenBookings}>
                  <span className="yn-feat-bg"><img src={dd.cover} alt="" /><span className="yn-feat-veil" /></span>
                  <span className="yn-feat-top"><span className="yn-feat-eye"><span className="yn-fdot light" />Bookings</span><span className="yn-feat-count">{dd.count}</span></span>
                  <span className="yn-feat-body">
                    <span className="yn-feat-when"><YI.cal style={{width:12,height:12}} />Next · {dd.next.when}, {dd.next.time}</span>
                    <span className="yn-feat-title">{dd.next.title}</span>
                    <span className="yn-feat-prac"><img src={dd.next.portrait} alt="" />with {dd.next.with}</span>
                    <span className="yn-feat-then"><span className="yn-fdot light" />Then <strong>{dd.then.title}</strong> · {dd.then.when}</span>
                  </span>
                  <span className="yn-feat-cta"><YI.prep /></span>
                </HubBlock>
              );
            })()}

            {/* LEARNING */}
            <HubBlock onClick={onOpenLearning}>
              <BlockHead title="My Learning" count={isPartial?'1 in progress':window.YOU_LEARNING.count} />
              <div className="yn-row"><Ring pct={isPartial?12:window.YOU_LEARNING.pct} cover={window.YOU_LEARNING.cover} /><div className="yn-rowtxt"><div className="yn-lrn-t">{window.YOU_LEARNING.title}</div><div className="yn-lrn-n">{isPartial?'Week 1 · just begun':window.YOU_LEARNING.next}</div><div className="yn-lrn-p">{isPartial?12:window.YOU_LEARNING.pct}% · keep going</div></div></div>
            </HubBlock>

            {isPartial ? (
              <>
                <EmptyBlock k="memberships" /><EmptyBlock k="people" /><EmptyBlock k="saved" /><EmptyBlock k="orders" /><EmptyBlock k="creds" />
              </>
            ) : (
              <>
                {/* MEMBERSHIPS */}
                <HubBlock onClick={()=>{}}>
                  <BlockHead title="Memberships" count={window.YOU_MEMBERS.count} />
                  <div className="yn-mem-t">{window.YOU_MEMBERS.title}</div>
                  <div className="yn-mem-meet"><span className="yn-fdot" />{window.YOU_MEMBERS.meets}</div>
                  <div className="yn-roster">{window.YOU_MEMBERS.roster.map((m,i)=><img key={i} src={m} alt="" />)}<span className="yn-roster-more">+{window.YOU_MEMBERS.more}</span></div>
                </HubBlock>

                {/* YOUR PEOPLE — practitioners you follow */}
                <HubBlock onClick={onOpenPeople}>
                  <BlockHead title="Your people" count={window.YOU_PEOPLE.count} />
                  <div className="yn-roster">{window.YOU_PEOPLE.faces.map((m,i)=><img key={i} src={m} alt="" />)}<span className="yn-roster-more">+{window.YOU_PEOPLE.more}</span></div>
                  <div className="yn-ppl-names">{window.YOU_PEOPLE.names}</div>
                  <div className="yn-mem-meet"><span className="yn-fdot" />{window.YOU_PEOPLE.fresh}</div>
                </HubBlock>

                {/* SAVED */}
                <HubBlock onClick={()=>{}}>
                  <BlockHead title="Saved" count={window.YOU_SAVED.count} />
                  <div className="yn-saved">{window.YOU_SAVED.covers.map((c,i)=><img key={i} src={c} alt="" />)}<span className="yn-saved-more">+4</span></div>
                </HubBlock>

                {/* ORDERS */}
                <HubBlock onClick={()=>{}}>
                  <BlockHead title="Bazaar orders" count={window.YOU_ORDERS.count} />
                  <div className="yn-order"><span className="yn-order-thumb"><img src={window.YOU_ORDERS.cover} alt="" /></span><div><div className="yn-order-name">{window.YOU_ORDERS.product}</div><div className="yn-order-status">{window.YOU_ORDERS.status}</div></div></div>
                  <div className="yn-thread"><span className="yn-tnode done" /><span className="yn-tseg done" /><span className="yn-tnode done" /><span className="yn-tseg done" /><span className="yn-tnode now" /><span className="yn-tseg" /><span className="yn-tnode" /></div>
                </HubBlock>

                {/* CREDENTIALS */}
                <HubBlock onClick={()=>{}}>
                  <BlockHead title="Credentials" count={window.YOU_CREDS.count} />
                  <div className="yn-cred"><span className="yn-cred-seal"><YI.starLine /></span><div><div className="yn-cred-t">{window.YOU_CREDS.title}</div><div className="yn-cred-m">{window.YOU_CREDS.date} · <span className="yn-cred-v">verifiable</span></div></div></div>
                </HubBlock>
              </>
            )}

            {/* ACCOUNT */}
            <HubBlock className="yn-acct" onClick={()=>{}}>
              <span className="yn-acct-ttl"><span className="yn-acct-ico"><YI.gear /></span>Account &amp; settings</span>
              <div className="yn-acct-chips">{['Profile','Notifications','Payment','Heelar+','Privacy'].map(c=><span key={c} className="yn-acct-chip">{c}</span>)}</div>
            </HubBlock>
            {dualRole && <button className="yn-acctswitch" onClick={()=>setModeOpen(true)}><span className="yn-acctswitch-ic"><YI.swap /></span><span className="yn-acctswitch-mid"><span className="yn-acctswitch-t">Switch to your practice</span><span className="yn-acctswitch-s">Move to your Creator Studio seat</span></span><YI.arrR /></button>}
          </>
        ) : (
          <>
            <EmptyBlock k="learning" /><EmptyBlock k="memberships" /><EmptyBlock k="people" /><EmptyBlock k="saved" /><EmptyBlock k="orders" /><EmptyBlock k="creds" />
            <HubBlock className="yn-acct" onClick={()=>{}}>
              <span className="yn-acct-ttl"><span className="yn-acct-ico"><YI.gear /></span>Account &amp; settings</span>
              <div className="yn-acct-chips">{['Profile','Notifications','Payment','Privacy'].map(c=><span key={c} className="yn-acct-chip">{c}</span>)}</div>
            </HubBlock>
          </>
        )}
        <div className="yn-pad" />
      </div>
      {modeOpen && <YModeSheet prac={PRAC} onClose={()=>setModeOpen(false)} />}
      {!inShell && YTabbar && <YTabbar />}
    </div>
  );
}

const EMPTY = {
  learning:{ icon:'book', title:'My Learning', line:'Courses and journeys you begin will live here.', cta:'Browse courses' },
  memberships:{ icon:'users', title:'Memberships', line:'Circles you join will keep their rhythm here.', cta:'See circles' },
  people:{ icon:'users', title:'Your people', line:'Practitioners you follow gather here — their new work reaches your Today.', cta:'Find someone to sit with' },
  saved:{ icon:'heart', title:'Saved', line:'Tap the heart anywhere to keep something.', cta:null },
  orders:{ icon:'bag', title:'Bazaar orders', line:'Tools you order will be tracked here.', cta:'Visit the Bazaar' },
  creds:{ icon:'starLine', title:'Credentials', line:'Finish a course to earn your first.', cta:null },
};
function EmptyBlock({ k }) {
  const e = EMPTY[k];
  return <button className="yn-block is-empty"><span className="yn-empty-ico">{YI[e.icon]()}</span><span className="yn-btitle">{e.title}</span><div className="yn-empty-line">{e.line}</div>{e.cta && <span className="yn-empty-cta">{e.cta}<YI.arrR /></span>}</button>;
}

// ════ YOUR PEOPLE — the pushed list (who you follow) ════
function YouPeople({ onBack }) {
  const [unfollowed, setUnfollowed] = useYNS([]);
  const list = window.YOU_PEOPLE_LIST;
  const toggle = (name) => setUnfollowed((p)=> p.includes(name) ? p.filter((n)=>n!==name) : [...p, name]);
  return (
    <div className="yn-host">
      <div className="yn-subhead"><button className="yn-back" onClick={onBack}><YI.back /></button><span className="yn-subhead-t">Your people</span></div>
      <div className="yn-scroll">
        <div className="yn-ppl-intro">{list.length + 6} practitioners you follow. Their new work reaches your Today and Practice — quietly, never as noise.</div>
        <div className="yn-ppl-list">
          {list.map((p)=>{
            const off = unfollowed.includes(p.name);
            return (
              <div key={p.name} className={"yn-ppl-row"+(off?' off':'')}>
                <img className="yn-ppl-av" src={p.av} alt="" />
                <div className="yn-ppl-mid">
                  <div className="yn-ppl-name">{p.name}</div>
                  <div className="yn-ppl-mod">{p.mod} · {p.loc}</div>
                  <div className={"yn-ppl-fresh"+(p.kind==='new'?' is-new':'')}>{p.kind==='new' && <span className="yn-fdot" />}{off ? 'Unfollowed — their new work stops reaching you' : p.fresh}</div>
                </div>
                <button className={"yn-ppl-btn"+(off?'':' on')} onClick={()=>toggle(p.name)}>{off?'Follow':'Following'}</button>
              </div>
            );
          })}
        </div>
        <button className="yn-ppl-find"><YI.compass />Find someone new to sit with<YI.arrR /></button>
        <div className="yn-ppl-foot">Following is quiet — practitioners see a count, never a list of names.</div>
      </div>
    </div>
  );
}

window.YouHub = YouHub;
window.YouPeople = YouPeople;
// YTabbar is the retired star tab bar. The native app now consumes the shared
// GlassShell (its floating tab bar). Left undefined on window so the pushed You
// sub-pages — which render {window.YTabbar && <window.YTabbar/>} — drop it and
// stand as clean back-bar surfaces (matching Journal reader/editor).
window.YTabbar = null;
window.YI = YI;
