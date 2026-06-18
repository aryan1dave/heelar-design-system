/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Circle join · NATIVE bottom SHEET (Phase 4)
// Faithful translation of booking-circle.jsx: about → terms (recurring +
// cancel-anytime, dignified) → pay → welcome to the circle. The only
// SUBSCRIPTION flow. Lands in circle home. Reuses .bs classes; teal accent
// via .bs-overlay.ci. Data: window.RC.
//   open = overview|terms|pay|done · states: full|declined|saved|processing|auth|offline
// ════════════════════════════════════════════════════════════
const { useState: useRbS, useRef: useRbR } = React;
const Ri = {
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  close:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  repeat:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>,
  home:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 21s-7-4.5-9.5-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>,
  card:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  bloom:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><circle cx="12" cy="12" r="10" strokeDasharray="48 16" strokeLinecap="round"/></svg>,
  spaces:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-8.6 8.5 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3A8.6 8.6 0 0 1 11.5 2a8.6 8.6 0 0 1 9.5 9.5z"/></svg>,
};
const RXPay = {
  apple:(p={})=><svg viewBox="0 0 16 20" fill="currentColor" {...p}><path d="M13.3 10.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.6.6 1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3 0 0-2-.8-2-3.1zM11.4 4.8c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z"/></svg>,
  google:(p={})=><svg viewBox="0 0 20 20" {...p}><path fill="#4285F4" d="M19.6 10.2c0-.7-.1-1.4-.2-2H10v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M10 20c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H1.1v2.6A10 10 0 0 0 10 20z"/><path fill="#FBBC04" d="M4.4 11.9a6 6 0 0 1 0-3.8V5.5H1.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M10 4c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 1.1 5.5l3.3 2.6C5.2 5.7 7.4 4 10 4z"/></svg>,
};
const RC_STEPS = [{id:'overview',label:'About'},{id:'terms',label:'Membership'},{id:'pay',label:'Payment'},{id:'done',label:'Welcome'}];
function RcStepBar({ cur, gated }) {
  const steps = gated ? [{id:'overview',label:'About'},{id:'apply',label:'Apply'},{id:'done',label:'Sent'}] : RC_STEPS;
  const idx = steps.findIndex(s=>s.id===cur);
  return <div className="bs-steps">{steps.map((s,i)=><React.Fragment key={s.id}><div className={"bs-step"+(i===idx?' on':i<idx?' done':'')}><span className="bs-step-dot">{i<idx?<Ri.check />:i+1}</span><span className="bs-step-lbl">{s.label}</span></div>{i<steps.length-1&&<span className="bs-step-line" />}</React.Fragment>)}</div>;
}

const FACES2 = ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop','https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop','https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop','https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&h=80&fit=crop','https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop'];

function Overview({ gated, commit }) {
  const c = window.RC;
  return (
    <>
      <div className="bs-title">A monthly <em>practice together</em></div>
      <div className="ci-meets"><span className="ci-meets-ico"><Ri.repeat /></span><div><div className="ci-meets-when">{c.cadenceLabel}</div><div className="ci-meets-next">Next sitting · {c.nextDate} · {c.nextTime}</div></div></div>
      <div className="ci-members"><span className="ci-avs">{FACES2.map((a,i)=><img key={i} src={a} alt="" />)}</span><span className="ci-members-text"><strong>{c.members} men</strong> · {c.open} seats open</span></div>
      {gated && <div className="ci-gate-inline"><Ri.users /><span>This circle is by application — Theo reads each request before offering a seat. No charge to apply.</span></div>}
      {commit && !gated && <div className="ci-gate-inline"><Ri.heart /><span>A {commit} rhythm — the circle asks for {commit} together, then it’s monthly and cancel any time.</span></div>}
      <div className="ci-inc-head">Your membership includes</div>
      <div className="ci-inc-list">{c.includes.map((r,i)=><div key={i} className="ci-inc"><span className="ci-inc-tick"><Ri.check /></span><span>{r.t} — {r.b}</span></div>)}</div>
    </>
  );
}

function Terms({ consents, toggle, commit }) {
  const c = window.RC;
  return (
    <>
      <div className="bs-title">How <em>membership</em> works</div>
      <div className="ci-bill"><div className="ci-bill-label">Monthly membership<div className="ci-bill-sub">{commit ? commit+' together, then monthly' : 'Renews each month'} · first payment today</div></div><div className="ci-bill-amt">{c.currency}{c.price}<span className="ci-bill-cad">/mo</span></div></div>
      {commit
        ? <div className="ci-cancel"><Ri.heart /><span><strong>A {commit} rhythm</strong> — the circle asks for {commit} together so the room can settle. After that, cancel any time; you always keep the month you’ve paid for.</span></div>
        : <div className="ci-cancel"><Ri.heart /><span><strong>Cancel any time</strong> — you keep your seat through the month you’ve paid for. No notice, no friction, no being talked out of it.</span></div>}
      <div className="ci-pause-note"><Ri.repeat /><span><strong>Need to step away?</strong> Pause your seat from You · Bookings and it’s held for you — rejoin when you’re ready, no reapplying.</span></div>
      <div className="bs-consent"><div className="bs-consent-head">Before you join</div>{window.BK_CONSENT_CI.map(cc=><div key={cc.id} className={"bs-check"+(consents[cc.id]?' on':'')} onClick={()=>toggle(cc.id)}><span className="bs-check-box"><Ri.check /></span><span className="bs-check-text">{cc.text}</span></div>)}</div>
    </>
  );
}

// application-gated join — Theo reads each request, no charge until accepted
function ApplyStep({ exp, setExp, consents, toggle }) {
  const a = window.RC.apply;
  return (
    <>
      <div className="ci-gate-banner"><Ri.heart />No charge to apply — Theo reads each request himself</div>
      <div className="bs-title">A few <em>words for Theo</em></div>
      <div className="ci-gate-note"><Ri.users /><span>This circle is held small and intentional. Theo reads every request personally before a seat is offered.</span></div>
      <div className="bs-field"><div className="bs-field-lbl">{a.expLabel}</div><div className="bs-chips">{a.chips.map(ch=><button key={ch} className={"bs-chip"+(exp===ch?' on':'')} onClick={()=>setExp(exp===ch?null:ch)}>{ch}</button>)}</div></div>
      <div className="bs-field"><div className="bs-field-lbl">{a.promptLabel}</div><textarea className="bs-textarea" placeholder={a.placeholder} /></div>
      <div className="bs-consent"><div className="bs-consent-head">Before you apply</div>{window.BK_CONSENT_CI.map(cc=><div key={cc.id} className={"bs-check"+(consents[cc.id]?' on':'')} onClick={()=>toggle(cc.id)}><span className="bs-check-box"><Ri.check /></span><span className="bs-check-text">{cc.text}</span></div>)}</div>
    </>
  );
}

function Pending() {
  return (
    <div className="ci-pending">
      <div className="ci-pending-mark"><Ri.heart /></div>
      <h3>Your request is <em>with Theo</em></h3>
      <div className="ci-pending-sub">He reads each one himself — you’ll hear back within a few days. No payment until he offers you a seat.</div>
      <div className="ci-psteps">
        <div className="ci-pstep on"><span className="ci-pstep-n"><Ri.check /></span><span><strong>Request sent</strong> · just now</span></div>
        <div className="ci-pstep"><span className="ci-pstep-n">2</span><span>Theo reads it — <strong>within a few days</strong></span></div>
        <div className="ci-pstep"><span className="ci-pstep-n">3</span><span>If a seat’s right for you, you’ll get a link to <strong>join &amp; begin</strong></span></div>
      </div>
    </div>
  );
}

function Pay({ variant='default' }) {
  const c = window.RC; const declined = variant==='declined', saved = variant==='saved';
  return (
    <>
      <div className="bs-title">Confirm &amp; <em>join</em></div>
      <div className="bs-charge"><div className="bs-charge-lbl">{c.title}<div className="bs-charge-sub">{c.currency}{c.price}/mo · renews · <span style={{color:'var(--royale-green)'}}>cancel anytime</span></div></div><div className="bs-charge-amt">{c.currency}{c.price}</div></div>
      <div className="bs-policy"><div className="bs-policy-row"><Ri.repeat /><span>Renews <strong>{c.currency}{c.price}/mo</strong> · we’ll remind you before each renewal</span></div><div className="bs-policy-row"><Ri.lock /><span>Cancel in one tap from You · Bookings</span></div></div>
      {declined && <div className="bs-declined"><Ri.lock /><div><div className="bs-declined-t">Your card was declined</div><div className="bs-declined-s">No charge was made. Check the details or try another card or Apple Pay.</div></div></div>}
      {saved ? (<><div className="bs-savedcard"><span className="bs-card-brand">VISA</span><div><div className="bs-card-num">•••• •••• •••• 4242</div><div className="bs-card-exp">Expires 08 / 27</div></div><span className="bs-card-check"><Ri.check /></span></div><button className="bs-addcard"><Ri.card />Use a different card</button></>) : (
        <><div className="bs-express"><button className="bs-xpay apple"><RXPay.apple style={{width:15,height:18}} />Pay</button><button className="bs-xpay google"><RXPay.google style={{width:17,height:17}} />Pay</button></div><div className="bs-or">or pay by card</div><div className="bs-pay-field"><div className="bs-pay-lbl">Card number</div><div className="bs-input-icon"><input className={"bs-input"+(declined?' err':'')} placeholder="1234 5678 9012 3456" /><Ri.card /></div></div><div className="bs-pay-row"><div className="bs-pay-field"><div className="bs-pay-lbl">Expiry</div><input className="bs-input" placeholder="MM / YY" /></div><div className="bs-pay-field"><div className="bs-pay-lbl">CVC</div><input className={"bs-input"+(declined?' err':'')} placeholder="123" /></div></div></>
      )}
      <div className="bs-secure"><Ri.lock />Encrypted · cancel your membership anytime, no questions. You enter and confirm payment yourself.</div>
    </>
  );
}

function Welcome() {
  const c = window.RC;
  return (
    <div className="bs-confirm">
      <div className="bs-confirm-mark"><Ri.check /></div>
      <h3>Welcome to <em>the circle</em></h3>
      <div className="bs-confirm-sub">You’re one of {c.members+1} now. Theo will greet you on Sunday.</div>
      <div className="bs-recap">
        <div className="bs-recap-row"><span className="bs-recap-ic"><Ri.cal /></span><div><div className="bs-recap-k">Your first sitting</div><div className="bs-recap-v">{c.nextDate} · {c.nextTime}</div><div className="bs-recap-sub">Your time — Theo holds it from Lagos</div></div></div>
        <div className="bs-recap-row"><span className="bs-recap-ic"><Ri.repeat /></span><div><div className="bs-recap-k">Membership</div><div className="bs-recap-v">{c.currency}{c.price}/mo · cancel anytime</div></div></div>
      </div>
      <button className="bs-addcal"><Ri.cal />Add the monthly sitting to calendar</button>
      <div className="bs-lands"><div className="bs-lands-head">Where this now lives</div><div className="bs-land"><Ri.spaces /><span>In <strong>your circle space</strong> — open between meetings</span></div><div className="bs-land"><Ri.home /><span>In <strong>Today</strong> — as Sunday nears</span></div></div>
    </div>
  );
}

function Full() {
  const c = window.RC;
  return <div className="bs-mid"><div className="bs-mid-ic"><Ri.users /></div><h3>The circle is full this season</h3><p>All {c.capacity} seats are held by men who keep returning. Theo opens a few each season — add your name and he’ll be in touch when a seat frees.</p><button className="bs-btn full"><Ri.heart style={{width:15,height:15}} />Apply for next season</button></div>;
}
function Processing(){ return <div className="bs-mid"><div className="bs-spinner"><Ri.bloom style={{color:'var(--accent-circle,#0E7490)'}} /></div><h3>Welcoming you in…</h3><p>Setting up your membership and your seat in the room. This takes a moment — please don’t close this.</p><div className="bs-secure"><Ri.lock />Your payment is being confirmed securely.</div></div>; }
function Offline(){ return <div className="bs-mid"><div className="bs-mid-ic amber"><Ri.warn /></div><h3>You’re offline</h3><p>Nothing has been charged, and your seat isn’t lost. We’ll complete your membership the moment you’re back online.</p><div className="bs-secure"><Ri.lock />Your place is safe while we retry.</div></div>; }
function AuthStep(){ return <div className="bs-auth"><div className="bs-title">First, save your <em>place</em></div><div className="bs-auth-lead">So the circle, your space, and Theo’s notes stay with you. <strong>One tap</strong> — no password to invent.</div><div className="bs-auth-btns"><button className="bs-auth-btn apple"><RXPay.apple style={{width:15,height:18}} />Continue with Apple</button><button className="bs-auth-btn google"><RXPay.google style={{width:17,height:17}} />Continue with Google</button></div><div className="bs-or">or with email</div><div className="bs-input-icon"><input className="bs-input" placeholder="you@email.com" /><Ri.mail /></div><div className="bs-auth-hint"><strong>We’ll send a magic link</strong> — nothing to remember. Heelar never posts or shares anything.</div></div>; }

window.BK_CONSENT_CI = [
  { id:'care', text:'I understand this is a supportive peer circle, not therapy or medical treatment.' },
  { id:'confide', text:'I agree to keep what’s shared in the circle within the circle — Theo’s word and mine.' },
];

function CircleBookSheet({ open='overview', mode='open', commit=null, onClose }) {
  const c = window.RC;
  const gated = mode==='gated';
  const FLOW = gated ? ['overview','apply','done'] : ['overview','terms','pay','done'];
  const isFlow = FLOW.includes(open);
  const [cur, setCur] = useRbS(isFlow?open:'overview');
  const view = isFlow ? cur : open;
  const [exp, setExp] = useRbS(open==='done'?'Once or twice':null);
  const [consents, setConsents] = useRbS((open==='pay'||open==='done')?{care:true,confide:true}:{});
  const toggle = (id)=> setConsents(x=>({...x,[id]:!x[id]}));
  const consentOk = window.BK_CONSENT_CI.every(x=>consents[x.id]);
  const payVariant = open==='declined'?'declined':open==='saved'?'saved':'default';

  const sheetRef = useRbR(null); const drag = useRbR({y:0,d:false});
  const onDown=(e)=>{drag.current={y:(e.touches?e.touches[0].clientY:e.clientY),d:true};};
  const onMove=(e)=>{if(!drag.current.d)return;const y=(e.touches?e.touches[0].clientY:e.clientY)-drag.current.y;if(y>0&&sheetRef.current){sheetRef.current.style.transform='translateY('+y+'px)';sheetRef.current.style.transition='none';}};
  const onUp=(e)=>{if(!drag.current.d)return;const y=(e.changedTouches?e.changedTouches[0].clientY:e.clientY)-drag.current.y;drag.current.d=false;if(sheetRef.current){sheetRef.current.style.transition='';sheetRef.current.style.transform='';if(y>140)onClose&&onClose();}};

  const next = ()=> gated ? setCur(s=>s==='overview'?'apply':'done') : setCur(s=>s==='overview'?'terms':s==='terms'?'pay':'done');
  const back = ()=> gated ? setCur('overview') : setCur(s=>s==='pay'?'terms':'overview');
  const showSteps = isFlow && view!=='done';
  const showBack = isFlow && (view==='terms'||view==='pay'||view==='apply');

  let footer;
  if (view==='full'||view==='processing') footer=null;
  else if (view==='offline') footer=<div className="bs-foot"><button className="bs-btn full" onClick={()=>setCur('pay')}>Try again<Ri.arrR /></button></div>;
  else if (view==='done') footer=<div className="bs-foot"><button className="bs-btn full" onClick={onClose}>{gated ? 'Back to the circle' : 'Enter the circle'}<Ri.arrR /></button></div>;
  else if (view==='overview') footer=<div className="bs-foot"><div className="bs-foot-row"><div className="bs-foot-sum"><div className="bs-fs-line">{gated?'Apply to join':'Membership'}</div><div className="bs-fs-strong">{c.currency}{c.price}/mo{gated?' · if accepted':''}</div></div><button className="bs-btn" onClick={next}>{gated?'Apply':'Join'}<Ri.arrR /></button></div></div>;
  else if (view==='apply') footer=<div className="bs-foot"><button className="bs-btn full" disabled={!consentOk} onClick={next}><Ri.heart style={{width:15,height:15}} />Request a seat</button></div>;
  else if (view==='terms') footer=<div className="bs-foot"><div className="bs-foot-row"><div className="bs-foot-sum"><div className="bs-fs-line">{consentOk?'Ready':'Acknowledge both to continue'}</div></div><button className="bs-btn" disabled={!consentOk} onClick={next}>Continue<Ri.arrR /></button></div></div>;
  else if (view==='auth') footer=<div className="bs-foot"><button className="bs-btn full" onClick={()=>setCur('pay')}>Continue<Ri.arrR /></button></div>;
  else footer=<div className="bs-foot"><button className="bs-btn full" onClick={next}><Ri.lock />Join · {c.currency}{c.price}/mo</button></div>;

  return (
    <div className="bs-overlay ci" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" ref={sheetRef} onClick={e=>e.stopPropagation()}>
        <div className="bs-grip" onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}><span /></div>
        <div className="bs-head"><span className="bs-head-img"><img src={c.gallery[0]} alt="" /></span><div className="bs-head-info"><div className="bs-head-title">{c.title}</div><div className="bs-head-meta"><img src={c.prac.portrait} alt="" />{c.prac.name} · {c.currency}{c.price}/mo</div></div><button className="bs-head-close" onClick={onClose}><Ri.close /></button></div>
        {showSteps && <RcStepBar cur={view} gated={gated} />}
        <div className="bs-body">
          {showBack && <button className="bs-back" onClick={back}><Ri.back />Back</button>}
          {view==='overview' && <Overview gated={gated} commit={commit} />}
          {view==='apply' && <ApplyStep exp={exp} setExp={setExp} consents={consents} toggle={toggle} />}
          {view==='terms' && <Terms consents={consents} toggle={toggle} commit={commit} />}
          {(view==='pay'||view==='declined'||view==='saved') && <Pay variant={payVariant} />}
          {view==='auth' && <AuthStep />}
          {view==='processing' && <Processing />}
          {view==='offline' && <Offline />}
          {view==='full' && <Full />}
          {view==='done' && (gated ? <Pending /> : <Welcome />)}
        </div>
        {footer}
      </div>
    </div>
  );
}

window.CircleBookSheet = CircleBookSheet;
