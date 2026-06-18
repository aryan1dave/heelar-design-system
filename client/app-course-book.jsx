/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Course booking · NATIVE bottom SHEET (Phase 4)
// Faithful translation of booking-course.jsx: overview → plan → pay →
// start learning. Self-paced (no time-slot). Billing: pay once / 3× / 6×.
// Confirmation lands in course home. Reuses .bs classes; purple accent
// via .bs-overlay.co. Data: window.CO.   open = overview|billing|pay|done
//   states: closed | declined | saved | processing | auth | offline
// ════════════════════════════════════════════════════════════
const { useState: useCbS, useRef: useCbR } = React;
const Ci = {
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  close:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  inf:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 8a4 4 0 1 0 0 8c2 0 3-1.5 5-4s3-4 5-4a4 4 0 1 1 0 8c-2 0-3-1.5-5-4S9 8 7 8z"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  home:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  practice:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z" fill="currentColor" stroke="none"/></svg>,
  card:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  bloom:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><circle cx="12" cy="12" r="10" strokeDasharray="48 16" strokeLinecap="round"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
};
const CXPay = {
  apple:(p={})=><svg viewBox="0 0 16 20" fill="currentColor" {...p}><path d="M13.3 10.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.6.6 1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3 0 0-2-.8-2-3.1zM11.4 4.8c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z"/></svg>,
  google:(p={})=><svg viewBox="0 0 20 20" {...p}><path fill="#4285F4" d="M19.6 10.2c0-.7-.1-1.4-.2-2H10v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M10 20c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H1.1v2.6A10 10 0 0 0 10 20z"/><path fill="#FBBC04" d="M4.4 11.9a6 6 0 0 1 0-3.8V5.5H1.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M10 4c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 1.1 5.5l3.3 2.6C5.2 5.7 7.4 4 10 4z"/></svg>,
};

const CO_STEPS = [{id:'overview',label:'Overview'},{id:'billing',label:'Plan'},{id:'pay',label:'Payment'},{id:'done',label:'Start'}];
function CoStepBar({ cur }) {
  const idx = CO_STEPS.findIndex(s=>s.id===cur);
  return <div className="bs-steps">{CO_STEPS.map((s,i)=><React.Fragment key={s.id}><div className={"bs-step"+(i===idx?' on':i<idx?' done':'')}><span className="bs-step-dot">{i<idx?<Ci.check />:i+1}</span><span className="bs-step-lbl">{s.label}</span></div>{i<CO_STEPS.length-1&&<span className="bs-step-line" />}</React.Fragment>)}</div>;
}

function Overview() {
  const c = window.CO;
  return (
    <>
      <div className="bs-title">What you’ll <em>receive</em></div>
      <div className="co-meta"><div className="co-meta-cell"><div className="co-meta-n">{c.weeks}</div><div className="co-meta-l">weeks</div></div><div className="co-meta-cell"><div className="co-meta-n">{c.lessons}</div><div className="co-meta-l">lessons</div></div><div className="co-meta-cell"><div className="co-meta-n">{c.hours.replace(' hours','h')}</div><div className="co-meta-l">of practice</div></div></div>
      <div className="co-access"><Ci.inf />Yours to keep · lifetime access</div>
      <div className="co-ov-head">The path, module by module</div>
      <div className="co-ov-mods">
        {c.modules.map((m,i)=>{ const free=m.lessons.filter(l=>l.free).length; return (
          <div key={i} className="co-ov-mod"><span className="co-ov-n">{i+1}</span><div className="co-ov-info"><div className="co-ov-t">{m.t}</div><div className="co-ov-meta">{m.lessons.length} lessons</div></div>{free?<span className="co-ov-free">{free} free</span>:<span className="co-ov-lock"><Ci.lock /></span>}</div>
        ); })}
      </div>
    </>
  );
}

function Billing({ plan, setPlan }) {
  const c = window.CO;
  return (
    <>
      <div className="bs-title">Choose how to <em>pay</em></div>
      <div className="bs-sub">Same course, same lifetime access — whichever suits you. No pressure either way.</div>
      <div className="co-plans">
        {c.plans.map(pl=>(
          <button key={pl.id} className={"co-plan"+(plan===pl.id?' on':'')} onClick={()=>setPlan(pl.id)}>
            <span className="co-plan-radio" />
            <span className="co-plan-info"><span className="co-plan-t">{pl.label}{pl.best && <span className="co-plan-best">Best value</span>}</span><span className="co-plan-sub">{pl.sub}</span></span>
            <span className="co-plan-amt">{c.currency}{pl.amt}{pl.per && <em>{pl.per}</em>}</span>
          </button>
        ))}
      </div>
    </>
  );
}

function Pay({ plan, variant='default' }) {
  const c = window.CO; const pl = c.plans.find(x=>x.id===plan)||c.plans[0];
  const today = pl.amt; const declined = variant==='declined', saved = variant==='saved';
  return (
    <>
      <div className="bs-title">Confirm &amp; <em>pay</em></div>
      <div className="bs-charge"><div className="bs-charge-lbl">{c.title}<div className="bs-charge-sub">{pl.per?`${pl.label.toLowerCase()} · ${c.currency}${pl.amt}/mo`:'One-off'} · <span style={{color:'var(--royale-green)'}}>no booking fees</span></div></div><div className="bs-charge-amt">{c.currency}{today}{pl.per && <span style={{fontSize:13,color:'var(--sand-500)',fontWeight:400}}> today</span>}</div></div>
      <div className="bs-policy"><div className="bs-policy-row"><Ci.inf /><span><strong>Lifetime access</strong> · learn at your own pace</span></div><div className="bs-policy-row"><Ci.check /><span>7-day refund if it isn’t right for you</span></div></div>
      {declined && <div className="bs-declined"><Ci.lock /><div><div className="bs-declined-t">Your card was declined</div><div className="bs-declined-s">No charge was made. Check the details or try another card or Apple Pay.</div></div></div>}
      {saved ? (<><div className="bs-savedcard"><span className="bs-card-brand">VISA</span><div><div className="bs-card-num">•••• •••• •••• 4242</div><div className="bs-card-exp">Expires 08 / 27</div></div><span className="bs-card-check"><Ci.check /></span></div><button className="bs-addcard"><Ci.card />Use a different card</button></>) : (
        <><div className="bs-express"><button className="bs-xpay apple"><CXPay.apple style={{width:15,height:18}} />Pay</button><button className="bs-xpay google"><CXPay.google style={{width:17,height:17}} />Pay</button></div><div className="bs-or">or pay by card</div><div className="bs-pay-field"><div className="bs-pay-lbl">Card number</div><div className="bs-input-icon"><input className={"bs-input"+(declined?' err':'')} placeholder="1234 5678 9012 3456" /><Ci.card /></div></div><div className="bs-pay-row"><div className="bs-pay-field"><div className="bs-pay-lbl">Expiry</div><input className="bs-input" placeholder="MM / YY" /></div><div className="bs-pay-field"><div className="bs-pay-lbl">CVC</div><input className={"bs-input"+(declined?' err':'')} placeholder="123" /></div></div></>
      )}
      <div className="bs-secure"><Ci.lock />Encrypted · you enter and confirm payment yourself. Nothing is stored or pre-filled.</div>
    </>
  );
}

function Done() {
  const c = window.CO; const p = c.prac;
  return (
    <div className="bs-confirm">
      <div className="bs-confirm-mark"><Ci.check /></div>
      <h3>It’s <em>yours</em></h3>
      <div className="bs-confirm-sub">Begin whenever you’re ready — there’s no clock.</div>
      <div className="bs-recap">
        <div className="bs-recap-row"><span className="bs-recap-ic"><img src={p.portrait} alt="" /></span><div><div className="bs-recap-k">Guided by</div><div className="bs-recap-v">{p.name}</div></div></div>
        <div className="bs-recap-row"><span className="bs-recap-ic"><Ci.inf /></span><div><div className="bs-recap-k">Access</div><div className="bs-recap-v">Yours to keep · lifetime</div></div></div>
      </div>
      <button className="bs-btn full co-start"><Ci.play />Start Week 1, Lesson 1</button>
      <div className="bs-lands"><div className="bs-lands-head">Where this now lives</div><div className="bs-land"><Ci.practice /><span>In <strong>Practice</strong> — your courses &amp; progress</span></div><div className="bs-land"><Ci.home /><span>In <strong>Today</strong> — a gentle nudge to continue</span></div></div>
    </div>
  );
}

function Closed() {
  const c = window.CO;
  return <div className="bs-mid"><div className="bs-mid-ic"><Ci.bell /></div><h3>Enrolment is closed for now</h3><p>Eira opens this course in seasons. Add your name and you’ll be first to hear when the next intake opens — the two free lessons stay open meanwhile.</p><button className="bs-btn full"><Ci.bell />Notify me when it reopens</button></div>;
}
function Processing(){ return <div className="bs-mid"><div className="bs-spinner"><Ci.bloom style={{color:'var(--accent-course,#462E8A)'}} /></div><h3>Just a moment…</h3><p>Confirming your enrolment. This takes a moment — please don’t close this.</p><div className="bs-secure"><Ci.lock />Your payment is being confirmed securely.</div></div>; }
function Offline(){ return <div className="bs-mid"><div className="bs-mid-ic amber"><Ci.warn /></div><h3>You’re offline</h3><p>Nothing has been charged. We’ll complete your enrolment the moment you’re back online — the course will be waiting.</p><div className="bs-secure"><Ci.lock />Your place is safe while we retry.</div></div>; }
function AuthStep(){ return <div className="bs-auth"><div className="bs-title">First, save your <em>place</em></div><div className="bs-auth-lead">So your course, progress, and practice stay with you. <strong>One tap</strong> — no password to invent.</div><div className="bs-auth-btns"><button className="bs-auth-btn apple"><CXPay.apple style={{width:15,height:18}} />Continue with Apple</button><button className="bs-auth-btn google"><CXPay.google style={{width:17,height:17}} />Continue with Google</button></div><div className="bs-or">or with email</div><div className="bs-input-icon"><input className="bs-input" placeholder="you@email.com" /><Ci.mail /></div><div className="bs-auth-hint"><strong>We’ll send a magic link</strong> — nothing to remember. Heelar never posts or shares anything.</div></div>; }

function CourseBookSheet({ open='overview', onClose }) {
  const c = window.CO;
  const FLOW = ['overview','billing','pay','done'];
  const isFlow = FLOW.includes(open);
  const [cur, setCur] = useCbS(isFlow?open:'overview');
  const view = isFlow ? cur : open;
  const [plan, setPlan] = useCbS('once');
  const pl = c.plans.find(x=>x.id===plan)||c.plans[0];
  const payVariant = open==='declined'?'declined':open==='saved'?'saved':'default';

  const sheetRef = useCbR(null); const drag = useCbR({y:0,d:false});
  const onDown=(e)=>{drag.current={y:(e.touches?e.touches[0].clientY:e.clientY),d:true};};
  const onMove=(e)=>{if(!drag.current.d)return;const y=(e.touches?e.touches[0].clientY:e.clientY)-drag.current.y;if(y>0&&sheetRef.current){sheetRef.current.style.transform='translateY('+y+'px)';sheetRef.current.style.transition='none';}};
  const onUp=(e)=>{if(!drag.current.d)return;const y=(e.changedTouches?e.changedTouches[0].clientY:e.clientY)-drag.current.y;drag.current.d=false;if(sheetRef.current){sheetRef.current.style.transition='';sheetRef.current.style.transform='';if(y>140)onClose&&onClose();}};

  const next = ()=> setCur(c=>c==='overview'?'billing':c==='billing'?'pay':'done');
  const back = ()=> setCur(c=>c==='pay'?'billing':'overview');
  const showSteps = isFlow && view!=='done';
  const showBack = isFlow && (view==='billing'||view==='pay');

  let footer;
  if (view==='closed'||view==='processing') footer=null;
  else if (view==='offline') footer=<div className="bs-foot"><button className="bs-btn full" onClick={()=>setCur('pay')}>Try again<Ci.arrR /></button></div>;
  else if (view==='done') footer=<div className="bs-foot"><button className="bs-btn full co-start" onClick={onClose}><Ci.play />Start learning</button></div>;
  else if (view==='overview') footer=<div className="bs-foot"><div className="bs-foot-row"><div className="bs-foot-sum"><div className="bs-fs-line">From</div><div className="bs-fs-strong">{c.currency}{c.price} · or {c.currency}82/mo</div></div><button className="bs-btn" onClick={next}>Enrol<Ci.arrR /></button></div></div>;
  else if (view==='billing') footer=<div className="bs-foot"><div className="bs-foot-row"><div className="bs-foot-sum"><div className="bs-fs-line">{pl.per?`${pl.label}`:'One payment'}</div><div className="bs-fs-strong">{c.currency}{pl.amt}{pl.per?' today':''}</div></div><button className="bs-btn" onClick={next}>Continue<Ci.arrR /></button></div></div>;
  else if (view==='auth') footer=<div className="bs-foot"><button className="bs-btn full" onClick={()=>setCur('pay')}>Continue<Ci.arrR /></button></div>;
  else footer=<div className="bs-foot"><button className="bs-btn full" onClick={next}><Ci.lock />Pay {c.currency}{pl.amt} &amp; begin</button></div>;

  return (
    <div className="bs-overlay co" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" ref={sheetRef} onClick={e=>e.stopPropagation()}>
        <div className="bs-grip" onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}><span /></div>
        <div className="bs-head"><span className="bs-head-img"><img src={c.gallery[0]} alt="" /></span><div className="bs-head-info"><div className="bs-head-title">{c.title}</div><div className="bs-head-meta"><img src={c.prac.portrait} alt="" />{c.prac.name} · {c.currency}{c.price}</div></div><button className="bs-head-close" onClick={onClose}><Ci.close /></button></div>
        {showSteps && <CoStepBar cur={view} />}
        <div className="bs-body">
          {showBack && <button className="bs-back" onClick={back}><Ci.back />Back</button>}
          {view==='overview' && <Overview />}
          {view==='billing' && <Billing plan={plan} setPlan={setPlan} />}
          {(view==='pay'||view==='declined'||view==='saved') && <Pay plan={plan} variant={payVariant} />}
          {view==='auth' && <AuthStep />}
          {view==='processing' && <Processing />}
          {view==='offline' && <Offline />}
          {view==='closed' && <Closed />}
          {view==='done' && <Done />}
        </div>
        {footer}
      </div>
    </div>
  );
}

window.CourseBookSheet = CourseBookSheet;
