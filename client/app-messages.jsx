/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Messages · NATIVE translation of client/messages.jsx.
// Client ↔ practitioner ONLY (never client-to-client). A CALM
// correspondence, not a pinging chat app — every thread bridges to a
// real human + the work shared (journey / sessions). Heelar Support is
// pinned above practitioners (the platform, not a person).
//
// TRANSLATION not redesign. The only changes are phone conventions:
//   • STACKED nav — the LIST is the screen; tap a thread → PUSH to the
//     THREAD; edge-swipe (drag from the left) goes back.
//   • Composer pinned in the thumb zone; attach + voice native.
//   • Mic-permission PRIMER before the first voice note (spec 33).
//   • Safeguarding line is a calm persistent in-thread banner.
//   • Report/block via the overflow → a calm bottom sheet.
//   • Glass on the nav layer only (header + tab bar); skeletons; offline;
//     safe areas; reduced-motion. No emojis; sentence case; GBP.
// Data: window.MG_THREADS / MG_THREAD / MG_SUPPORT_* (messages-app-data).
// ════════════════════════════════════════════════════════════
const { useState: useMg, useRef: useMgR, useEffect: useMgE } = React;

const MgI = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  arrL:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  search:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  walk:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 21l4-8 3 3v5M9 13l-1-5 4-1 2 4 3 1"/><circle cx="13" cy="4" r="1.6"/></svg>,
  spark:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/></svg>,
  dots:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  letter:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>,
  send:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M3 11l18-8-8 18-2-7-8-3z"/></svg>,
  check2:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 13l4 4L14 7M11 16l1.5 1.5L22 8"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  image:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="m21 16-5-5L5 20"/></svg>,
  doc:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg>,
  flag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 22V4M4 4h13l-2 5 2 5H4"/></svg>,
  block:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>,
  prof:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.7-6 8-6s7.5 2 8 6"/></svg>,
  msg:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-1.2 4.3 8.6 8.6 0 0 1-7.4 4.2 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3 8.6 8.6 0 0 1 4.2-7.4A8.4 8.4 0 0 1 11.5 2a8.6 8.6 0 0 1 8.5 8.5z"/></svg>,
  offline:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M1 1l22 22M16.7 11.3A6 6 0 0 0 12 9M5 12.5a10 10 0 0 1 3-2M2 8.8A15 15 0 0 1 7 6M22 8.8a15 15 0 0 0-5.6-3M8.5 16a5 5 0 0 1 5.8-.6M12 20h.01"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  home:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 10.5 12 3l9 7.5M5 9.5V20h14V9.5"/></svg>,
  compass:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>,
  lotus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21c-4 0-7-2-7-5 0-1 .5-2 1.5-2.5C6 11 7 9 9 8c1 2 2 3 3 3s2-1 3-3c2 1 3 3 2.5 5.5C20.5 14 21 15 21 16c0 3-3 5-7 5z"/></svg>,
  wallet:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 9h18M16 13h2"/></svg>,
  life:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M5 5l4.4 4.4M14.6 14.6 19 19M19 5l-4.4 4.4M9.4 14.6 5 19"/></svg>,
  chev:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18l6-6-6-6"/></svg>,
  gear:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13a7.8 7.8 0 0 0 0-2l1.7-1.3-1.7-3-2 .8a7.6 7.6 0 0 0-1.7-1l-.3-2.2h-3.4l-.3 2.2a7.6 7.6 0 0 0-1.7 1l-2-.8-1.7 3L4.6 11a7.8 7.8 0 0 0 0 2l-1.7 1.3 1.7 3 2-.8a7.6 7.6 0 0 0 1.7 1l.3 2.2h3.4l.3-2.2a7.6 7.6 0 0 0 1.7-1l2 .8 1.7-3z"/></svg>,
};

// ── V6 trust copy + the practitioner's offerings (shared by the masking
//    moment, the nudge, and the payment intercept). One source of truth. ──
const MG_MASK_NOTE = 'Contact details stay hidden until a booking connects you — keeping you both protected.';
const MG_OFFERS = [
  { t:'Somatic unwinding', s:'1:1 · 60 min · online or in person', p:'£85' },
  { t:'After the Noise', s:'12-week journey · weekly letters & calls', p:'£148' },
];

const MgWave = ({n=24}) => <span className="mgn-voice-wave">{Array.from({length:n}).map((_,i)=><span key={i} style={{height:`${22+Math.sin(i*1.1)*58+(i%3)*8}%`}} />)}</span>;

function MgnStatus(){
  return (
    <div className="mgn-status">
      <span className="mgn-status-time">9:41</span>
      <span className="mgn-status-r">
        <svg viewBox="0 0 20 12" className="mgn-st-ico"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill="currentColor"/><rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity=".4"/></svg>
        <svg viewBox="0 0 18 13" className="mgn-st-ico"><path d="M9 11.5 1.5 4A10.5 10.5 0 0 1 9 1a10.5 10.5 0 0 1 7.5 3L9 11.5Z" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".45"/><path d="M9 11.5 4.7 7.2A6 6 0 0 1 9 5.4a6 6 0 0 1 4.3 1.8L9 11.5Z" fill="currentColor"/></svg>
        <span className="mgn-st-batt"><span className="mgn-st-batt-f" /></span>
      </span>
    </div>
  );
}

const MG_TABS = [
  { id:'today', label:'Today', icon:'home' },
  { id:'discover', label:'Discover', icon:'compass' },
  { id:'star', label:'', icon:'star' },
  { id:'practice', label:'Practice', icon:'lotus' },
  { id:'you', label:'You', icon:'prof' },
];
function MgnTabbar(){
  // Messages is reached from within (You hub / practitioner / notification) —
  // not a tab. The List keeps the shell tab bar with You active.
  return (
    <div className="mgn-tabbar">
      {MG_TABS.map(t => (
        <button key={t.id||'star'} className={"mgn-tab"+(t.id==='you'?' on':'')}>
          {t.id==='star' ? <MgI.star style={{width:23,height:23}} /> : MgI[t.icon]()}
          {t.label && <span>{t.label}</span>}
        </button>
      ))}
    </div>
  );
}

function MgConvCtx({ t }){
  const c = t.kind==='journey' ? 'journey' : t.past ? 'past' : 'general';
  return <div className={"mgn-conv-ctx "+c}>{t.kind==='journey'?<MgI.walk />:<MgI.spark />}{t.context}</div>;
}

// ── V6 · the masking moment (both sides), the nudge, the intercept ──
// Symmetric honesty: the sender sees their own line intact, the receiver
// sees the masked span — both get the same quiet why. Never punitive.
function MgMaskMoment({ view, av }){
  const sender = view==='sender';
  return (
    <div className={"mgn-row "+(sender?'me':'them')}>
      {!sender && <span className="mgn-row-av"><img src={av} alt="" /></span>}
      <div>
        <div className="mgn-bubble">
          {sender
            ? <>If it’s ever easier, my number’s 0412 339 187 — text me anytime.</>
            : <>If it’s ever easier, my number’s <span className="mgn-masked">•••• ••• •••</span> — text me anytime.</>}
        </div>
        <div className="mgn-mask-note"><MgI.shield />{MG_MASK_NOTE}</div>
        <div className="mgn-meta">9:42{sender && <span className="mgn-read"><MgI.check2 /></span>}</div>
      </div>
    </div>
  );
}
function MgNudge({ first, onSee }){
  const [gone,setGone]=useMg(false);
  if(gone) return null;
  return (
    <div className="mgn-nudge">
      <button className="mgn-nudge-x" onClick={()=>setGone(true)} aria-label="Dismiss"><MgI.x /></button>
      <div className="mgn-nudge-ico"><MgI.shield /></div>
      <div className="mgn-nudge-body">
        <p>Keeping things on Heelar protects your payments, your insurance, and your time together.</p>
        <button className="mgn-nudge-act" onClick={onSee}>See {first}’s offerings<MgI.arrR /></button>
      </div>
    </div>
  );
}
function MgIntercept({ first, av }){
  return (
    <div className="mgn-row them">
      <span className="mgn-row-av"><img src={av} alt="" /></span>
      <div style={{maxWidth:'100%'}}>
        <div className="mgn-bubble">For the next one, easiest if you just send £80 to my account — I’ll text the details.</div>
        <div className="mgn-mask-note"><MgI.wallet />An off-platform payment — outside Heelar’s protection.</div>
        <div className="mgn-intercept">
          <div className="mgn-intercept-eye"><MgI.wallet />Book it properly</div>
          <div className="mgn-intercept-t">Want to book this <em>properly</em>? It protects you both.</div>
          <p className="mgn-intercept-sub">Pay through Heelar and your money, your spot, and your cover stay looked after — for you and for {first}.</p>
          <div className="mgn-intercept-list">
            {MG_OFFERS.map((o,i)=>(
              <button key={i} className="mgn-offer">
                <span className="mgn-offer-mid"><span className="mgn-offer-t">{o.t}</span><span className="mgn-offer-s">{o.s}</span></span>
                <span className="mgn-offer-p">{o.p}</span>
                <MgI.chev className="mgn-offer-chev" />
              </button>
            ))}
          </div>
        </div>
        <div className="mgn-meta">9:44</div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
function MessagesApp({
  start='list',            // 'list' | 'thread'  (which screen is on top)
  view='practitioner',     // 'practitioner' | 'support'  (which thread is open)
  state='default',         // 'default' | 'loading' | 'empty'
  offline=false,
  menu=false,              // overflow menu open
  attach=false,            // attach popover open
  sheet=null,              // 'report' | 'block'
  primer=false,            // mic-permission primer open
  maskView=null,           // V6 · 'sender' | 'receiver' — the masking moment + nudge
  intercept=false,         // V6 · off-platform payment ask → the intercept card
  blocked=false,           // V6 · the blocked side — quiet non-attribution composer
  settings=false,          // V6 · message settings sheet (support resources live here)
}){
  const [pushed,setPushed]   = useMg(start==='thread');
  const [open,setOpen]       = useMg(view);          // 'practitioner' | 'support'
  const [menuOpen,setMenu]   = useMg(menu);
  const [attachOpen,setAtt]  = useMg(attach);
  const [sheetOpen,setSheet] = useMg(sheet);
  const [primerOpen,setPrim] = useMg(primer);
  const [settingsOpen,setSettings] = useMg(settings);
  const [primed,setPrimed]   = useMg(false);
  const [reason,setReason]   = useMg(0);
  const msgsRef = useMgR(null);

  const support = open==='support';
  const th = support ? window.MG_SUPPORT_THREAD : window.MG_THREAD;

  // open thread → bottom of the conversation (native momentum)
  useMgE(()=>{ if(pushed && msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight; }, [pushed, open]);

  function openThread(which){ setOpen(which); setPushed(true); setMenu(false); setAtt(false); }
  function back(){ setPushed(false); setMenu(false); setAtt(false); }

  // edge-swipe back (drag from the left edge) — the key phone gesture
  const drag = useMgR({ active:false, x0:0 });
  function onTouchStart(e){ const x=e.touches[0].clientX; if(x<28){ drag.current={ active:true, x0:x }; } }
  function onTouchMove(e){ if(!drag.current.active) return; const dx=e.touches[0].clientX-drag.current.x0; if(dx>70){ drag.current.active=false; back(); } }
  function onTouchEnd(){ drag.current.active=false; }

  function micTap(){ if(!primed){ setPrim(true); } }

  // ── LIST SCREEN ──
  const ListScreen = (
    <div className="mgn-screen mgn-list">
      <div className="mgn-lhead">
        <div className="mgn-lhead-row">
          <button className="mgn-back"><MgI.back />You</button>
        </div>
        <div className="mgn-ltitle">Your <em>messages</em></div>
        <div className="mgn-search"><MgI.search /><input placeholder="Search practitioners…" /></div>
      </div>
      <div className="mgn-list-scroll">
        {state==='loading' ? (
          <>
            <div className="mgn-pinned">Heelar</div>
            <div className="mgn-sk-conv"><span className="mgn-sk" style={{width:54,height:54,borderRadius:'50%',flexShrink:0}} /><div style={{flex:1}}><span className="mgn-sk" style={{width:'45%',height:13,display:'block',marginBottom:9}} /><span className="mgn-sk" style={{width:'75%',height:11,display:'block'}} /></div></div>
            <div className="mgn-pinned">Practitioners</div>
            {[0,1,2,3].map(i=>(
              <div key={i} className="mgn-sk-conv"><span className="mgn-sk" style={{width:54,height:54,borderRadius:'50%',flexShrink:0}} /><div style={{flex:1}}><span className="mgn-sk" style={{width:`${42+i*6}%`,height:13,display:'block',marginBottom:9}} /><span className="mgn-sk" style={{width:`${70-i*4}%`,height:11,display:'block'}} /></div></div>
            ))}
          </>
        ) : (
          <>
            <div className="mgn-pinned">Heelar</div>
            <button className="mgn-conv system" onClick={()=>openThread('support')}>
              <span className="mgn-conv-av"><MgI.star /></span>
              <span className="mgn-conv-mid">
                <span className="mgn-conv-row1"><span className="mgn-conv-name">Heelar Support</span></span>
                <div className="mgn-conv-ctx support"><MgI.shield />Care team · usually replies within a day</div>
                <span className="mgn-conv-row2"><span className="mgn-conv-last">{window.MG_SUPPORT_CONV.last}</span></span>
              </span>
            </button>
            <div className="mgn-pinned">Practitioners</div>
            {window.MG_THREADS.map(t=>(
              <button key={t.id} className={"mgn-conv"+(t.unread?' unread':'')} onClick={()=>openThread('practitioner')}>
                <span className="mgn-conv-av"><img src={t.av} alt="" />{t.online&&<span className="mgn-conv-online" />}</span>
                <span className="mgn-conv-mid">
                  <span className="mgn-conv-row1"><span className="mgn-conv-name lora">{t.who}</span><span className="mgn-conv-time">{t.time}</span></span>
                  <MgConvCtx t={t} />
                  <span className="mgn-conv-row2">{t.attach&&<span className="mgn-conv-attach"><MgI.mic /></span>}<span className="mgn-conv-last">{t.last}</span>{t.unread>0&&<span className="mgn-conv-badge">{t.unread}</span>}</span>
                </span>
              </button>
            ))}
          </>
        )}
      </div>
      <MgnTabbar />
    </div>
  );

  // ── THREAD SCREEN ──
  const ThreadScreen = (
    <div className="mgn-screen mgn-thread" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
      <div className="mgn-thead">
        <button className="mgn-th-back" onClick={back}><MgI.back /></button>
        <span className={"mgn-th-av"+(support?' system':'')}>
          {support ? <MgI.star /> : <><img src={th.av} alt="" />{th.online&&<span className="mgn-conv-online" />}</>}
        </span>
        <div className="mgn-th-id">
          <div className={"mgn-th-name"+(support?'':' lora')}>{th.who}</div>
          <div className={"mgn-th-ctx "+(support?'support':th.kind==='journey'?'':'general')}>{support?<MgI.shield />:th.kind==='journey'?<MgI.walk />:<MgI.spark />}{support?th.mod:th.context}</div>
        </div>
        <button className="mgn-th-menu" onClick={()=>setMenu(m=>!m)}><MgI.dots /></button>
        {menuOpen && (
          <div className="mgn-menu-pop">
            {support ? <>
              <button onClick={()=>setMenu(false)}><MgI.doc />Help centre</button>
              <button onClick={()=>setMenu(false)}><MgI.flag />Report a practitioner</button>
            </> : <>
              <button onClick={()=>setMenu(false)}><MgI.prof />View {th.who.split(' ')[0]}’s profile</button>
              <button onClick={()=>setMenu(false)}><MgI.walk />Go to the journey</button>
              <button onClick={()=>{ setMenu(false); setSettings(true); }}><MgI.gear />Message settings</button>
              <div className="sep" />
              <button className="danger" onClick={()=>{ setMenu(false); setSheet('report'); }}><MgI.flag />Report a concern</button>
              <button className="danger" onClick={()=>{ setMenu(false); setSheet('block'); }}><MgI.block />Block {th.who.split(' ')[0]}</button>
            </>}
          </div>
        )}
      </div>

      {/* the reply-time strip (support) OR the persistent, calm safeguarding banner */}
      {support
        ? <div className="mgn-support-intro"><MgI.shield />A real person from the Heelar care team — usually replies within a day</div>
        : <div className="mgn-guard"><MgI.shield />For your safety, keep contact and payment on Heelar. Never share your phone, address, or bank details — practitioners must not ask.</div>}

      {offline && <div className="mgn-offline"><MgI.offline /><span><strong>You’re offline.</strong> Showing saved messages — anything you write will send once you’re back.</span></div>}

      <div className="mgn-msgs" ref={msgsRef}>
        {support ? (
          <>
            {th.msgs.map((m,i)=>(
              <div key={i} className={"mgn-row "+m.from}>
                {m.from==='them' && <span className="mgn-row-av system"><MgI.star /></span>}
                <div>
                  <div className={"mgn-bubble"+(m.from==='them'?' system':'')}>{m.t}</div>
                  <div className="mgn-meta">{m.time}{m.state==='read'&&<span className="mgn-read"><MgI.check2 /></span>}</div>
                </div>
              </div>
            ))}
            <div className="mgn-topics">{th.topics.map(t=><button key={t} className="mgn-topic">{t}</button>)}</div>
          </>
        ) : (
          <>
            <div className="mgn-daysep">Monday</div>
            {th.msgs.map((m,i)=>(
              <div key={i} className={"mgn-row "+m.from}>
                {m.from==='them' && <span className="mgn-row-av"><img src={th.av} alt="" /></span>}
                <div>
                  {m.kind==='letter' ? (
                    <div className="mgn-letter"><span className="mgn-letter-ico"><MgI.letter /></span><div><div className="mgn-letter-t">{m.title}</div><div className="mgn-letter-s">{m.sub} · open</div></div></div>
                  ) : m.kind==='voice' ? (
                    <div className="mgn-bubble mgn-voice"><span className="mgn-voice-play"><MgI.play /></span><MgWave /><span className="mgn-voice-dur">{m.dur}</span></div>
                  ) : (
                    <div className="mgn-bubble">{m.t}</div>
                  )}
                  <div className="mgn-meta">{m.time}{m.state==='read'&&<span className="mgn-read"><MgI.check2 /></span>}</div>
                </div>
              </div>
            ))}
            {maskView && <MgMaskMoment view={maskView} av={th.av} />}
            {maskView && <MgNudge first={th.who.split(' ')[0]} onSee={()=>{}} />}
            {intercept && <MgIntercept first={th.who.split(' ')[0]} av={th.av} />}
          </>
        )}
      </div>

      {blocked ? (
        <div className="mgn-compose blocked">
          <div className="mgn-blocked-note"><MgI.block />Messaging is unavailable with this person.</div>
        </div>
      ) : (
        <div className={"mgn-compose"+(offline?' disabled':'')}>
          <button className="mgn-compose-attach" onClick={()=>setAtt(a=>!a)}><MgI.plus /></button>
          <div className="mgn-compose-field"><input placeholder={support?'Tell us what’s going on…':'Write to '+th.who.split(' ')[0]+'…'} /></div>
          <button className="mgn-compose-send" onClick={micTap}><MgI.mic /></button>
        </div>
      )}
      {attachOpen && (
        <div className="mgn-attach-pop">
          <button onClick={()=>setAtt(false)}><MgI.image />Photo</button>
          <button onClick={()=>setAtt(false)}><MgI.doc />Document</button>
          <button onClick={()=>{ setAtt(false); micTap(); }}><MgI.mic />Voice note</button>
        </div>
      )}
    </div>
  );

  return (
    <div className={"mgn"+(pushed?' pushed':'')}>
      <MgnStatus />
      {state==='empty' ? (
        <div className="mgn-screen mgn-list">
          <div className="mgn-lhead">
            <div className="mgn-lhead-row"><button className="mgn-back"><MgI.back />You</button></div>
            <div className="mgn-ltitle">Your <em>messages</em></div>
          </div>
          <div className="mgn-empty">
            <div className="mgn-empty-ico"><MgI.msg /><MgI.star className="mgn-empty-star" /></div>
            <h3>A line, when you’re <em>ready</em></h3>
            <p>When you begin a journey or message a practitioner, your conversations live here — a calm, private line to the people walking with you.</p>
            <button className="mgn-empty-cta">Find a practitioner<MgI.arrR /></button>
          </div>
          <MgnTabbar />
        </div>
      ) : (
        <>
          {ListScreen}
          {ThreadScreen}
        </>
      )}

      {/* report / block bottom sheets — calm, confidential, never punitive */}
      {sheetOpen==='report' && (
        <div className="mgn-scrim" onClick={()=>setSheet(null)}>
          <div className="mgn-sheet" onClick={e=>e.stopPropagation()}>
            <div className="mgn-grip" />
            <div className="mgn-sheet-head"><span className="mgn-sheet-eye"><MgI.flag />Confidential</span></div>
            <div className="mgn-sheet-t">Report a <em>concern</em></div>
            <div className="mgn-sheet-body">
              <p>We review every report with care. {th.who.split(' ')[0]} won’t be told who raised it, and nothing changes in your conversation unless you choose it to.</p>
              {['Asked to move off Heelar','Requested personal contact or payment','An inappropriate or unsafe message','Something else'].map((r,i)=>(
                <button key={i} className={"mgn-reason"+(reason===i?' on':'')} onClick={()=>setReason(i)}>{r}<span className="mgn-reason-tick"><MgI.check /></span></button>
              ))}
            </div>
            <div className="mgn-sheet-foot">
              <button className="mgn-btn-ghost" onClick={()=>setSheet(null)}>Cancel</button>
              <button className="mgn-btn-go" onClick={()=>setSheet(null)}>Send to the care team</button>
            </div>
          </div>
        </div>
      )}
      {sheetOpen==='block' && (
        <div className="mgn-scrim" onClick={()=>setSheet(null)}>
          <div className="mgn-sheet" onClick={e=>e.stopPropagation()}>
            <div className="mgn-grip" />
            <div className="mgn-block-ill"><span className="mgn-block-disc"><MgI.block /></span></div>
            <div className="mgn-sheet-t" style={{textAlign:'center'}}>Block {th.who.split(' ')[0]}?</div>
            <div className="mgn-sheet-body">
              <p style={{textAlign:'center'}}>Here’s what blocking does — plainly, so there are no surprises:</p>
              <ul className="mgn-conseq">
                <li><MgI.check />They won’t be able to message you.</li>
                <li><MgI.check />Existing bookings stand — manage those separately.</li>
                <li><MgI.check />You can undo this any time.</li>
              </ul>
            </div>
            <div className="mgn-sheet-foot">
              <button className="mgn-btn-ghost" onClick={()=>setSheet(null)}>Cancel</button>
              <button className="mgn-btn-go" onClick={()=>setSheet(null)}>Block</button>
            </div>
          </div>
        </div>
      )}

      {/* mic-permission primer — primed before the OS prompt ever lands (spec 33) */}
      {primerOpen && (
        <div className="mgn-primer-scrim" onClick={()=>setPrim(false)}>
          <div className="mgn-primer" onClick={e=>e.stopPropagation()}>
            <div className="mgn-primer-ico"><MgI.mic /></div>
            <div className="mgn-primer-h">Send a <em>voice note</em></div>
            <p className="mgn-primer-p">Heelar uses your microphone only while you’re recording a note. Nothing is captured otherwise, and it never leaves this conversation.</p>
            <button className="mgn-primer-allow" onClick={()=>{ setPrimed(true); setPrim(false); }}><MgI.mic />Allow the microphone</button>
            <button className="mgn-primer-write" onClick={()=>setPrim(false)}>Not now</button>
          </div>
        </div>
      )}

      {/* message settings — the support-resources link lives here: present,
          never triggered, never watching (the V6 scope guard). */}
      {settingsOpen && (
        <div className="mgn-scrim" onClick={()=>setSettings(false)}>
          <div className="mgn-sheet" onClick={e=>e.stopPropagation()}>
            <div className="mgn-grip" />
            <div className="mgn-sheet-t" style={{paddingTop:8}}>Message <em>settings</em></div>
            <div className="mgn-settings">
              <button className="mgn-set-row">
                <span className="mgn-set-ico"><MgI.shield /></span>
                <span className="mgn-set-mid"><span className="mgn-set-t">Safety &amp; privacy</span><span className="mgn-set-s">How contact and payment stay protected here</span></span>
                <MgI.chev className="mgn-set-chev" />
              </button>
              <button className="mgn-set-row">
                <span className="mgn-set-ico"><MgI.block /></span>
                <span className="mgn-set-mid"><span className="mgn-set-t">Blocked people</span><span className="mgn-set-s">No one blocked</span></span>
                <MgI.chev className="mgn-set-chev" />
              </button>
              <div className="mgn-set-div" />
              <a className="mgn-set-row quiet">
                <span className="mgn-set-ico life"><MgI.life /></span>
                <span className="mgn-set-mid"><span className="mgn-set-t">Support resources</span><span className="mgn-set-s">If things feel heavy, help is here — anytime.</span></span>
                <MgI.chev className="mgn-set-chev" />
              </a>
            </div>
            <p className="mgn-set-foot">These resources are always here, quietly. Heelar won’t reach out unless you do.</p>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { MessagesApp });
