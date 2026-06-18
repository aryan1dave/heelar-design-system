/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Journey join · NATIVE bottom SHEET (Phase 4)
// Faithful translation of booking-journey.jsx — the richest flow, TWO
// modes across the practitioner's review:
//   apply    → overview (the arc) → application (NO charge) → request sent
//   accepted → [Mara accepted] → pay w/ plan → place held → journey map
// + a dignified not-accepted state, and shared states (processing,
// declined, saved, auth, offline). Reuses .bs classes; terracotta via
// .bs-overlay.jy. Data: window.JY.
//   open = overview|apply|sent|pay|done  ·  states: notaccepted|declined|saved|processing|auth|offline
// ════════════════════════════════════════════════════════════
const { useState: useJbS, useRef: useJbR } = React;
const Jb = {
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  close:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>,
  home:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  spark:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>,
  card:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  bloom:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><circle cx="12" cy="12" r="10" strokeDasharray="48 16" strokeLinecap="round"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 21s-7-4.5-9.5-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>,
  letter:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>,
};
const JXPay = {
  apple:(p={})=><svg viewBox="0 0 16 20" fill="currentColor" {...p}><path d="M13.3 10.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.6.6 1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3 0 0-2-.8-2-3.1zM11.4 4.8c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z"/></svg>,
  google:(p={})=><svg viewBox="0 0 20 20" {...p}><path fill="#4285F4" d="M19.6 10.2c0-.7-.1-1.4-.2-2H10v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M10 20c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H1.1v2.6A10 10 0 0 0 10 20z"/><path fill="#FBBC04" d="M4.4 11.9a6 6 0 0 1 0-3.8V5.5H1.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M10 4c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 1.1 5.5l3.3 2.6C5.2 5.7 7.4 4 10 4z"/></svg>,
};

window.BK_CONSENT_JY = [
  { id:'care', text:'I understand this is a supportive guided journey, not therapy or medical treatment.' },
  { id:'ready', text:'I’m ready to give twelve weeks a gentle, regular place in my life.' },
];

function JyStepBar({ cur, accepted }) {
  const steps = accepted ? [{id:'pay',label:'Payment'},{id:'done',label:'Enrolled'}] : [{id:'overview',label:'The arc'},{id:'apply',label:'Apply'},{id:'sent',label:'Sent'}];
  const idx = steps.findIndex(s=>s.id===cur);
  return <div className="bs-steps">{steps.map((s,i)=><React.Fragment key={s.id}><div className={"bs-step"+(i===idx?' on':i<idx?' done':'')}><span className="bs-step-dot">{i<idx?<Jb.check />:i+1}</span><span className="bs-step-lbl">{s.label}</span></div>{i<steps.length-1&&<span className="bs-step-line" />}</React.Fragment>)}</div>;
}

// ── Mode 1: overview (the arc) ──
function Overview() {
  const j = window.JY; const c = j.cohort;
  return (
    <>
      <div className="bs-title">A twelve-week <em>arc</em></div>
      <div className="jy-cohort-sheet"><div className="jy-cs-cal"><span className="jy-cs-m">Jun</span><span className="jy-cs-d">17</span></div><div className="jy-cs-info"><div className="jy-cs-when">Cohort begins {c.starts}</div><div className="jy-cs-meta">{c.closes}</div><div className="jy-cs-places"><Jb.users /><span>Only <strong>{c.placesLeft} places</strong> left of {c.placesTotal}</span></div></div></div>
      <div className="jy-sheet-head">How the journey unfolds</div>
      <div className="jy-sheet-arc">
        {j.arc.map((ch,i)=>(
          <div key={i} className="jy-sa-phase"><span className="jy-sa-dot"><span /></span><div><div className="jy-sa-when">{ch.label} · weeks {ch.weeks[0].n}–{ch.weeks[ch.weeks.length-1].n}</div><div className="jy-sa-title">{ch.title}</div><div className="jy-sa-note">{ch.summary}</div></div></div>
        ))}
      </div>
      <div className="jy-sheet-head" style={{marginTop:22}}>What you’ll receive</div>
      <div className="jy-sheet-inc">
        {['Twelve weekly letters from Mara','Twelve short audio practices','Three private 30-min hours (weeks 1, 6, 12)','A private reflection thread, only you and Mara','The letters, yours to keep forever'].map((t,i)=><div key={i} className="jy-inc"><span className="jy-inc-tick"><Jb.check /></span><span>{t}</span></div>)}
      </div>
    </>
  );
}

// ── Mode 1: application (NO charge) ──
function Apply({ chip, setChip, consents, toggle }) {
  const g = window.JY.gate;
  return (
    <>
      <div className="jy-gate-banner"><Jb.spark />No charge to apply — Mara reads each application herself</div>
      <div className="bs-title">Apply to <em>join</em></div>
      <div className="jy-gate-note"><Jb.heart /><span>{g.note}</span></div>
      <div className="bs-field"><div className="bs-field-lbl">{g.promptLabel}</div><textarea className="bs-textarea" placeholder={g.placeholder} /></div>
      <div className="bs-field"><div className="bs-field-lbl">{g.chipLabel}</div><div className="bs-chips">{g.chips.map(ch2=><button key={ch2} className={"bs-chip"+(chip===ch2?' on':'')} onClick={()=>setChip(chip===ch2?null:ch2)}>{ch2}</button>)}</div></div>
      <div className="bs-consent"><div className="bs-consent-head">Before you apply</div>{window.BK_CONSENT_JY.map(cc=><div key={cc.id} className={"bs-check"+(consents[cc.id]?' on':'')} onClick={()=>toggle(cc.id)}><span className="bs-check-box"><Jb.check /></span><span className="bs-check-text">{cc.text}</span></div>)}</div>
    </>
  );
}

// ── Mode 1: request sent / pending ──
function Sent() {
  return (
    <div className="jy-pending">
      <div className="jy-pending-mark"><Jb.spark /></div>
      <h3>Your application is <em>with Mara</em></h3>
      <div className="jy-pending-sub">She reads each one herself and replies within two days. Your place is held while she reviews — no payment yet.</div>
      <div className="jy-psteps">
        <div className="jy-pstep on"><span className="jy-pstep-n"><Jb.check /></span><span><strong>Application sent</strong> · just now</span></div>
        <div className="jy-pstep"><span className="jy-pstep-n">2</span><span>Mara reviews — <strong>within 2 days</strong></span></div>
        <div className="jy-pstep"><span className="jy-pstep-n">3</span><span>If it’s a fit, you’ll <strong>choose a plan &amp; pay</strong> to confirm your place</span></div>
      </div>
    </div>
  );
}

// ── dignified not-accepted ──
function NotAccepted() {
  const j = window.JY;
  return (
    <div className="jy-pending">
      <div className="jy-pending-mark soft"><Jb.letter /></div>
      <h3>A note from <em>Mara</em></h3>
      <div className="jy-na-letter">“Thank you for writing to me — truly. This particular cohort isn’t the right fit for where you are right now, and I’d rather tell you gently than place you somewhere that won’t hold you well. I’ve some thoughts on what might serve you better — and the next cohort may be a kinder moment. Nothing was charged.” <span className="jy-na-sig">— Mara</span></div>
      <div className="jy-na-actions"><button className="bs-btn full ghost">Read Mara’s suggestions<Jb.arrR /></button></div>
    </div>
  );
}

// ── Mode 2: accepted → pay with plan ──
function Pay({ plan, setPlan, variant='default' }) {
  const j = window.JY; const p = j.prac; const declined = variant==='declined', saved = variant==='saved';
  const pl = j.plans.find(x=>x.id===plan)||j.plans[0];
  return (
    <>
      <div className="bs-title">You’re <em>in</em> — confirm your place</div>
      <div className="jy-accepted"><img src={p.portrait} alt="" /><div><div className="jy-acc-title">Mara accepted your application</div><div className="jy-acc-text"><em>“I’d love to have you in this cohort. Choose what works and we’ll begin on the 17th.”</em></div></div></div>
      <div className="jy-plans">
        {j.plans.map(opt=>(
          <button key={opt.id} className={"jy-plan"+(plan===opt.id?' on':'')} onClick={()=>setPlan(opt.id)}>
            <span className="jy-plan-radio" />
            <span className="jy-plan-info"><span className="jy-plan-t">{opt.label}{opt.best && <span className="jy-plan-best">Best value</span>}</span><span className="jy-plan-sub">{opt.sub}{opt.total && opt.id!=='once' ? ` · ${j.currency}${opt.total} total` : ''}</span></span>
            <span className="jy-plan-amt">{j.currency}{opt.amt}{opt.per && <em>{opt.per}</em>}</span>
          </button>
        ))}
      </div>
      {declined && <div className="bs-declined"><Jb.lock /><div><div className="bs-declined-t">Your card was declined</div><div className="bs-declined-s">No charge was made. Your place is still held — check the details or try another card.</div></div></div>}
      {saved ? (<><div className="bs-savedcard"><span className="bs-card-brand">VISA</span><div><div className="bs-card-num">•••• •••• •••• 4242</div><div className="bs-card-exp">Expires 08 / 27</div></div><span className="bs-card-check"><Jb.check /></span></div><button className="bs-addcard"><Jb.card />Use a different card</button></>) : (
        <><div className="bs-express"><button className="bs-xpay apple"><JXPay.apple style={{width:15,height:18}} />Pay</button><button className="bs-xpay google"><JXPay.google style={{width:17,height:17}} />Pay</button></div><div className="bs-or">or pay by card</div><div className="bs-pay-field"><div className="bs-pay-lbl">Card number</div><div className="bs-input-icon"><input className={"bs-input"+(declined?' err':'')} placeholder="1234 5678 9012 3456" /><Jb.card /></div></div><div className="bs-pay-row"><div className="bs-pay-field"><div className="bs-pay-lbl">Expiry</div><input className="bs-input" placeholder="MM / YY" /></div><div className="bs-pay-field"><div className="bs-pay-lbl">CVC</div><input className={"bs-input"+(declined?' err':'')} placeholder="123" /></div></div></>
      )}
      <div className="bs-secure"><Jb.lock />Encrypted · a place is held for you while you confirm. {j.cancelWindow} to change your mind.</div>
    </>
  );
}

// ── Mode 2: place held / confirmed ──
function Done() {
  const j = window.JY; const c = j.cohort;
  return (
    <div className="bs-confirm">
      <div className="bs-confirm-mark"><Jb.check /></div>
      <h3>Your place is <em>held</em></h3>
      <div className="bs-confirm-sub">The cohort begins {c.starts}. Mara will write before then.</div>
      <div className="jy-done-begins"><Jb.cal /><div><div className="jy-db-k">Begins</div><div className="jy-db-v">{c.starts} · 12 weeks</div></div></div>
      <button className="bs-addcal"><Jb.cal />Add the start date to calendar</button>
      <div className="bs-lands"><div className="bs-lands-head">Where this now lives</div><div className="bs-land"><Jb.spark /><span>In <strong>Practice</strong> — your journey map opens week one</span></div><div className="bs-land"><Jb.home /><span>In <strong>Today</strong> — as the 17th approaches</span></div></div>
    </div>
  );
}

function SoldOut(){ const j=window.JY; return <div className="bs-mid"><div className="bs-mid-ic"><Jb.users /></div><h3>Between cohorts right now</h3><p>Mara walks this with a small group at a time, and the current group has set out. Leave your name for the next cohort — she opens them a few times a year.</p><button className="bs-btn full">Join the next cohort’s list</button></div>; }
function Processing(){ return <div className="bs-mid"><div className="bs-spinner"><Jb.bloom style={{color:'var(--accent-journey,#A8553F)'}} /></div><h3>Holding your place…</h3><p>Confirming your enrolment with Mara’s cohort. This takes a moment — please don’t close this.</p><div className="bs-secure"><Jb.lock />Your payment is being confirmed securely.</div></div>; }
function Offline(){ return <div className="bs-mid"><div className="bs-mid-ic amber"><Jb.warn /></div><h3>You’re offline</h3><p>Your place isn’t lost, and nothing has been charged. We’ll confirm the moment you’re back online.</p><div className="bs-secure"><Jb.lock />Your place is held while we retry.</div></div>; }
function AuthStep(){ return <div className="bs-auth"><div className="bs-title">First, save your <em>place</em></div><div className="bs-auth-lead">So your journey, your thread, and Mara’s letters stay with you. <strong>One tap</strong> — no password to invent.</div><div className="bs-auth-btns"><button className="bs-auth-btn apple"><JXPay.apple style={{width:15,height:18}} />Continue with Apple</button><button className="bs-auth-btn google"><JXPay.google style={{width:17,height:17}} />Continue with Google</button></div><div className="bs-or">or with email</div><div className="bs-input-icon"><input className="bs-input" placeholder="you@email.com" /><Jb.mail /></div><div className="bs-auth-hint"><strong>We’ll send a magic link</strong> — nothing to remember. Heelar never posts or shares anything.</div></div>; }

function JourneyBookSheet({ open='overview', onClose }) {
  const j = window.JY;
  const APPLY_FLOW = ['overview','apply','sent'];
  const ACCEPT_FLOW = ['pay','done'];
  const accepted = open==='pay' || open==='done' || open==='accepted' || open==='declined' || open==='saved';
  const startStep = open==='accepted' ? 'pay' : open;
  const isFlow = APPLY_FLOW.includes(startStep) || ACCEPT_FLOW.includes(startStep);
  const [cur, setCur] = useJbS(isFlow?startStep:(accepted?'pay':'overview'));
  const view = isFlow ? cur : open;
  const [chip, setChip] = useJbS(open==='sent'?'In the thick of it':null);
  const [plan, setPlan] = useJbS('once');
  const [consents, setConsents] = useJbS(open==='sent'?{care:true,ready:true}:{});
  const toggle = (id)=> setConsents(x=>({...x,[id]:!x[id]}));
  const consentOk = window.BK_CONSENT_JY.every(x=>consents[x.id]);
  const payVariant = open==='declined'?'declined':open==='saved'?'saved':'default';
  const pl = j.plans.find(x=>x.id===plan)||j.plans[0];

  const sheetRef = useJbR(null); const drag = useJbR({y:0,d:false});
  const onDown=(e)=>{drag.current={y:(e.touches?e.touches[0].clientY:e.clientY),d:true};};
  const onMove=(e)=>{if(!drag.current.d)return;const y=(e.touches?e.touches[0].clientY:e.clientY)-drag.current.y;if(y>0&&sheetRef.current){sheetRef.current.style.transform='translateY('+y+'px)';sheetRef.current.style.transition='none';}};
  const onUp=(e)=>{if(!drag.current.d)return;const y=(e.changedTouches?e.changedTouches[0].clientY:e.clientY)-drag.current.y;drag.current.d=false;if(sheetRef.current){sheetRef.current.style.transition='';sheetRef.current.style.transform='';if(y>140)onClose&&onClose();}};

  const nextApply = ()=> setCur(c=>c==='overview'?'apply':'sent');
  const nextAccepted = ()=> setCur('done');
  const back = ()=> setCur('overview');
  const isAcceptedView = ACCEPT_FLOW.includes(view) || view==='declined' || view==='saved';
  const showSteps = (APPLY_FLOW.includes(view) && view!=='sent') || (view==='pay');
  const showBack = view==='apply';

  let footer;
  if (view==='sent'||view==='done'||view==='processing'||view==='soldout'||view==='notaccepted') footer = (view==='sent'||view==='done') ? <div className="bs-foot"><button className="bs-btn full" onClick={onClose}>Back to {j.title}<Jb.arrR /></button></div> : null;
  else if (view==='offline') footer=<div className="bs-foot"><button className="bs-btn full" onClick={()=>setCur('pay')}>Try again<Jb.arrR /></button></div>;
  else if (view==='overview') footer=<div className="bs-foot"><div className="bs-foot-row"><div className="bs-foot-sum"><div className="bs-fs-line">{j.cohort.placesLeft} places · apply to join</div><div className="bs-fs-strong">{j.currency}{j.price} · or {j.currency}{j.plans[1].amt}/mo</div></div><button className="bs-btn" onClick={nextApply}>Apply<Jb.arrR /></button></div></div>;
  else if (view==='apply') footer=<div className="bs-foot"><button className="bs-btn full" disabled={!consentOk} onClick={nextApply}><Jb.spark />Send application</button></div>;
  else if (view==='auth') footer=<div className="bs-foot"><button className="bs-btn full" onClick={()=>setCur('pay')}>Continue<Jb.arrR /></button></div>;
  else footer=<div className="bs-foot"><button className="bs-btn full" onClick={nextAccepted}><Jb.lock />Pay {j.currency}{plan==='three'?j.plans[1].amt:j.price} &amp; confirm place</button></div>;

  return (
    <div className="bs-overlay jy" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" ref={sheetRef} onClick={e=>e.stopPropagation()}>
        <div className="bs-grip" onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}><span /></div>
        <div className="bs-head"><span className="bs-head-img"><img src={j.gallery[0]} alt="" /></span><div className="bs-head-info"><div className="bs-head-title">{j.title}</div><div className="bs-head-meta"><img src={j.prac.portrait} alt="" />{j.prac.name} · {j.weeks} weeks</div></div><button className="bs-head-close" onClick={onClose}><Jb.close /></button></div>
        {showSteps && <JyStepBar cur={view} accepted={isAcceptedView} />}
        <div className="bs-body">
          {showBack && <button className="bs-back" onClick={back}><Jb.back />Back</button>}
          {view==='overview' && <Overview />}
          {view==='apply' && <Apply chip={chip} setChip={setChip} consents={consents} toggle={toggle} />}
          {view==='sent' && <Sent />}
          {view==='notaccepted' && <NotAccepted />}
          {(view==='pay'||view==='declined'||view==='saved') && <Pay plan={plan} setPlan={setPlan} variant={payVariant} />}
          {view==='auth' && <AuthStep />}
          {view==='processing' && <Processing />}
          {view==='offline' && <Offline />}
          {view==='soldout' && <SoldOut />}
          {view==='done' && <Done />}
        </div>
        {footer}
      </div>
    </div>
  );
}

window.JourneyBookSheet = JourneyBookSheet;
