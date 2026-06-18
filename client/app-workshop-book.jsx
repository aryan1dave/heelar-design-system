/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Workshop booking · NATIVE bottom SHEET (Phase 4)
// Faithful translation of booking-workshop.jsx — TWO variants:
//   open  → seats → details & consent → pay × seats → confirmed
//   gated → seats → application → request to join (NO charge) → pending
// + shared states (waitlist, processing, declined, saved, auth, offline).
// Reuses the session sheet's .bs classes (app-session.css); orange accent
// via .bs-overlay.wk. Data: window.WK.
// ════════════════════════════════════════════════════════════
const { useState: useWbS, useRef: useWbR } = React;

const WB = {
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  close:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  minus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M5 12h14"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>,
  pin:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  home:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  bag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  msg:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-8.6 8.5 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3A8.6 8.6 0 0 1 11.5 2a8.6 8.6 0 0 1 9.5 9.5z"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  bloom:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><circle cx="12" cy="12" r="10" strokeDasharray="48 16" strokeLinecap="round"/></svg>,
  card:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};
const WXPay = {
  apple:(p={})=><svg viewBox="0 0 16 20" fill="currentColor" {...p}><path d="M13.3 10.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.6.6 1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3 0 0-2-.8-2-3.1zM11.4 4.8c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z"/></svg>,
  google:(p={})=><svg viewBox="0 0 20 20" {...p}><path fill="#4285F4" d="M19.6 10.2c0-.7-.1-1.4-.2-2H10v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M10 20c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H1.1v2.6A10 10 0 0 0 10 20z"/><path fill="#FBBC04" d="M4.4 11.9a6 6 0 0 1 0-3.8V5.5H1.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M10 4c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 1.1 5.5l3.3 2.6C5.2 5.7 7.4 4 10 4z"/></svg>,
};

function WkStepBar({ cur, gated }) {
  const steps = gated ? [{id:'seats',label:'Seats'},{id:'apply',label:'Apply'},{id:'done',label:'Sent'}] : [{id:'seats',label:'Seats'},{id:'details',label:'Details'},{id:'pay',label:'Payment'},{id:'done',label:'Done'}];
  const idx = steps.findIndex(s=>s.id===cur);
  return <div className="bs-steps">{steps.map((s,i)=><React.Fragment key={s.id}><div className={"bs-step"+(i===idx?' on':i<idx?' done':'')}><span className="bs-step-dot">{i<idx?<WB.check />:i+1}</span><span className="bs-step-lbl">{s.label}</span></div>{i<steps.length-1&&<span className="bs-step-line" />}</React.Fragment>)}</div>;
}

function SeatsStep({ qty, setQty, gated }) {
  const w = window.WK; const pct = Math.round((w.capacity-w.seatsLeft)/w.capacity*100); const maxPer = Math.min(4, w.seatsLeft);
  return (
    <>
      {gated && <div className="wk-gate-banner"><WB.shield />Application required — no charge until accepted</div>}
      <div className="bs-title">Hold your <em>place</em></div>
      <div className="wk-datecard"><div className="wk-dc-cal"><span className="wk-dc-m">{w.date.month.slice(0,3)}</span><span className="wk-dc-d">{w.date.d}</span></div><div className="wk-dc-info"><div className="wk-dc-when">{w.date.dow} · {w.date.time}</div><div className="wk-dc-meta">{w.durationLabel} · online · {w.date.tz}</div></div></div>
      <div className="wk-seats"><div className="wk-seats-row"><span className="wk-seats-left"><em>{w.seatsLeft} seats</em> left</span><span className="wk-seats-total">of {w.capacity}</span></div><div className="wk-meter"><div className="wk-meter-fill" style={{width:pct+'%'}} /></div></div>
      <div className="wk-qty-label">How many seats?</div>
      <div className="wk-qty"><div className="wk-qty-ctl"><button onClick={()=>setQty(q=>Math.max(1,q-1))} disabled={qty<=1}><WB.minus /></button><span>{qty}</span><button onClick={()=>setQty(q=>Math.min(maxPer,q+1))} disabled={qty>=maxPer}><WB.plus /></button></div><span className="wk-qty-hint">Up to 4 per booking · bring a friend</span></div>
    </>
  );
}

function ApplyStep({ exp, setExp, consents, toggle }) {
  return (
    <>
      <div className="bs-title">A few <em>words for Yara</em></div>
      <div className="wk-gate-note"><WB.msg /><span>Yara keeps these rooms intimate and reads each application herself. A few honest words.</span></div>
      <div className="bs-field"><div className="bs-field-lbl">Have you done somatic work before?</div><div className="bs-chips">{['First time','A few times','Regularly'].map(c=><button key={c} className={"bs-chip"+(exp===c?' on':'')} onClick={()=>setExp(exp===c?null:c)}>{c}</button>)}</div></div>
      <div className="bs-field"><div className="bs-field-lbl">What’s drawn you to this evening?</div><textarea className="bs-textarea" placeholder="A line or two is plenty — share what you’d like." /></div>
      <div className="bs-consent"><div className="bs-consent-head">Before you apply</div>{window.BK_CONSENT_WK.map(c=><div key={c.id} className={"bs-check"+(consents[c.id]?' on':'')} onClick={()=>toggle(c.id)}><span className="bs-check-box"><WB.check /></span><span className="bs-check-text">{c.text}</span></div>)}</div>
    </>
  );
}

function DetailsStep({ consents, toggle }) {
  return (
    <>
      <div className="bs-title">A little <em>before we gather</em></div>
      <div className="bs-sub">Optional — but it helps Yara welcome you by name.</div>
      <div className="bs-field"><div className="bs-field-lbl">Anything you’d like Yara to know?</div><textarea className="bs-textarea" placeholder="First workshop, a loss you’re holding, an injury to mind — whatever feels true." /></div>
      <div className="bs-consent"><div className="bs-consent-head">Before you book</div>{window.BK_CONSENT_WK.map(c=><div key={c.id} className={"bs-check"+(consents[c.id]?' on':'')} onClick={()=>toggle(c.id)}><span className="bs-check-box"><WB.check /></span><span className="bs-check-text">{c.text}</span></div>)}</div>
    </>
  );
}

function PayStep({ qty, variant='default' }) {
  const w = window.WK; const total = w.price*qty; const saved = variant==='saved', declined = variant==='declined';
  return (
    <>
      <div className="bs-title">Confirm &amp; <em>pay</em></div>
      <div className="bs-charge"><div className="bs-charge-lbl">{w.title} · {qty} {qty>1?'seats':'seat'}<div className="bs-charge-sub">{w.currency}{w.price} × {qty} · <span style={{color:'var(--royale-green)'}}>no booking fees</span></div></div><div className="bs-charge-amt">{w.currency}{total}</div></div>
      <div className="wk-hold"><WB.lock /><span>Your {qty>1?'seats are':'seat is'} held for <strong>09:42</strong></span></div>
      <div className="bs-policy"><div className="bs-policy-row"><WB.cal /><span>Free to <strong>cancel up to 48h</strong> before · seats transferable</span></div></div>
      {declined && <div className="bs-declined"><WB.lock /><div><div className="bs-declined-t">Your card was declined</div><div className="bs-declined-s">No charge was made. Check the details or try another card or Apple Pay.</div></div></div>}
      {saved ? (<><div className="bs-savedcard"><span className="bs-card-brand">VISA</span><div><div className="bs-card-num">•••• •••• •••• 4242</div><div className="bs-card-exp">Expires 08 / 27</div></div><span className="bs-card-check"><WB.check /></span></div><button className="bs-addcard"><WB.plus />Use a different card</button></>) : (
        <><div className="bs-express"><button className="bs-xpay apple"><WXPay.apple style={{width:15,height:18}} />Pay</button><button className="bs-xpay google"><WXPay.google style={{width:17,height:17}} />Pay</button></div><div className="bs-or">or pay by card</div><div className="bs-pay-field"><div className="bs-pay-lbl">Card number</div><div className="bs-input-icon"><input className={"bs-input"+(declined?' err':'')} placeholder="1234 5678 9012 3456" /><WB.card /></div></div><div className="bs-pay-row"><div className="bs-pay-field"><div className="bs-pay-lbl">Expiry</div><input className="bs-input" placeholder="MM / YY" /></div><div className="bs-pay-field"><div className="bs-pay-lbl">CVC</div><input className={"bs-input"+(declined?' err':'')} placeholder="123" /></div></div></>
      )}
      <div className="bs-secure"><WB.lock />Encrypted · you enter and confirm payment yourself. Nothing is stored or pre-filled.</div>
    </>
  );
}

function Confirm({ qty }) {
  const w = window.WK;
  return (
    <div className="bs-confirm">
      <div className="bs-confirm-mark"><WB.check /></div>
      <h3>Your seat{qty>1?'s are':' is'} <em>held</em></h3>
      <div className="bs-confirm-sub">See you on the {w.date.d}th — Yara will send the room link before.</div>
      <div className="bs-recap">
        <div className="bs-recap-row"><span className="bs-recap-ic"><WB.cal /></span><div><div className="bs-recap-k">When</div><div className="bs-recap-v">{w.date.dow} {w.date.d} {w.date.month} · {w.date.time} {w.date.tz}</div><div className="bs-recap-sub">Your time — {w.prac.name.split(' ')[0]} is in {w.prac.place} ({w.prac.tz})</div></div></div>
        <div className="bs-recap-row"><span className="bs-recap-ic"><WB.users /></span><div><div className="bs-recap-k">Seats</div><div className="bs-recap-v">{qty} · {w.currency}{w.price*qty} paid</div></div></div>
        <div className="bs-recap-row"><span className="bs-recap-ic"><WB.pin /></span><div><div className="bs-recap-k">Where</div><div className="bs-recap-v">Online · Heelar’s room</div></div></div>
      </div>
      <button className="bs-addcal"><WB.cal />Add to calendar</button>
      <div className="bs-lands"><div className="bs-lands-head">Where this now lives</div><div className="bs-land"><WB.home /><span>In <strong>Today</strong> — as the {w.date.dow} gathering nears</span></div><div className="bs-land"><WB.bag /><span>In <strong>You · Bookings</strong> — tickets &amp; details</span></div></div>
    </div>
  );
}

function Pending() {
  return (
    <div className="wk-pending">
      <div className="wk-pending-mark"><WB.star /></div>
      <h3>Your request is <em>with Yara</em></h3>
      <div className="wk-pending-sub">She personally reviews each one — you’ll hear back within a day. No payment until she says yes.</div>
      <div className="wk-psteps">
        <div className="wk-pstep on"><span className="wk-pstep-n"><WB.check /></span><span><strong>Request sent</strong> · just now</span></div>
        <div className="wk-pstep"><span className="wk-pstep-n">2</span><span>Yara reviews — <strong>within 24h</strong></span></div>
        <div className="wk-pstep"><span className="wk-pstep-n">3</span><span>If yes, you’ll get a link to <strong>pay &amp; confirm</strong> your seat</span></div>
      </div>
    </div>
  );
}
function Waitlist(){ const w=window.WK; return <div className="bs-mid"><div className="bs-mid-ic"><WB.users /></div><h3>This gathering is full</h3><p>All {w.capacity} seats are taken. Join the waitlist — if a place frees up, you’re first in line.</p><button className="bs-btn full">Join the waitlist</button></div>; }
function Processing(){ return <div className="bs-mid"><div className="bs-spinner"><WB.bloom style={{color:'var(--accent-workshop,#A96127)'}} /></div><h3>Holding your seats…</h3><p>Confirming with Yara’s room. This takes a moment — please don’t close this.</p><div className="bs-secure"><WB.lock />Your payment is being confirmed securely.</div></div>; }
function Offline(){ return <div className="bs-mid"><div className="bs-mid-ic amber"><WB.warn /></div><h3>You’re offline</h3><p>Your seats aren’t lost, and nothing has been charged. We’ll confirm the moment you’re back online.</p><div className="bs-secure"><WB.lock />We’re holding your seats while we retry.</div></div>; }
function AuthStep(){ return <div className="bs-auth"><div className="bs-title">First, save your <em>place</em></div><div className="bs-auth-lead">So your bookings, journal, and practice stay with you. <strong>One tap</strong> — no password to invent.</div><div className="bs-auth-btns"><button className="bs-auth-btn apple"><WXPay.apple style={{width:15,height:18}} />Continue with Apple</button><button className="bs-auth-btn google"><WXPay.google style={{width:17,height:17}} />Continue with Google</button></div><div className="bs-or">or with email</div><div className="bs-input-icon"><input className="bs-input" placeholder="you@email.com" /><WB.mail /></div><div className="bs-auth-hint"><strong>We’ll send a magic link</strong> — nothing to remember. Heelar never posts or shares anything.</div></div>; }

window.BK_CONSENT_WK = [
  { id:'care', text:'I understand this is a supportive group practice, not medical or psychological treatment.' },
  { id:'record', text:'I understand this workshop is never recorded — what happens in the room stays in the room.' },
];

function WorkshopBookSheet({ open='seats', mode='gated', onClose }) {
  const w = window.WK;
  const gated = mode==='gated';
  const FLOW = gated ? ['seats','apply','done'] : ['seats','details','pay','done'];
  const isFlow = FLOW.includes(open);
  const [cur, setCur] = useWbS(isFlow?open:'seats');
  const view = isFlow ? cur : open;
  const [qty, setQty] = useWbS(2);
  const [exp, setExp] = useWbS(open==='done'?'A few times':null);
  const [consents, setConsents] = useWbS((open==='pay'||open==='done')?{care:true,record:true}:{});
  const toggle = (id)=> setConsents(c=>({...c,[id]:!c[id]}));
  const consentOk = window.BK_CONSENT_WK.every(c=>consents[c.id]);
  const payVariant = open==='declined'?'declined':open==='saved'?'saved':'default';

  const sheetRef = useWbR(null); const drag = useWbR({y:0,d:false});
  const onDown=(e)=>{drag.current={y:(e.touches?e.touches[0].clientY:e.clientY),d:true};};
  const onMove=(e)=>{if(!drag.current.d)return;const y=(e.touches?e.touches[0].clientY:e.clientY)-drag.current.y;if(y>0&&sheetRef.current){sheetRef.current.style.transform='translateY('+y+'px)';sheetRef.current.style.transition='none';}};
  const onUp=(e)=>{if(!drag.current.d)return;const y=(e.changedTouches?e.changedTouches[0].clientY:e.clientY)-drag.current.y;drag.current.d=false;if(sheetRef.current){sheetRef.current.style.transition='';sheetRef.current.style.transform='';if(y>140)onClose&&onClose();}};

  const nextOpen = ()=> setCur(c=>c==='seats'?'details':c==='details'?'pay':'done');
  const nextGated = ()=> setCur(c=>c==='seats'?'apply':'done');
  const back = ()=> gated ? setCur('seats') : setCur(c=>c==='pay'?'details':'seats');

  const showSteps = isFlow && view!=='done';
  const showBack = isFlow && (view==='apply'||view==='details'||view==='pay');
  const total = w.price*qty;

  let footer;
  if (view==='waitlist'||view==='processing') footer=null;
  else if (view==='offline') footer=<div className="bs-foot"><button className="bs-btn full" onClick={()=>setCur('pay')}>Try again<WB.arrR /></button></div>;
  else if (view==='done') footer=<div className="bs-foot"><button className="bs-btn full" onClick={onClose}>Back to {w.title}<WB.arrR /></button></div>;
  else if (view==='seats') footer=<div className="bs-foot"><div className="bs-foot-row"><div className="bs-foot-sum"><div className="bs-fs-line">{qty} {qty>1?'seats':'seat'} · {gated?'pay if accepted':'total'}</div><div className="bs-fs-strong">{w.currency}{total}</div></div><button className="bs-btn" onClick={gated?nextGated:nextOpen}>Continue<WB.arrR /></button></div></div>;
  else if (view==='apply') footer=<div className="bs-foot"><button className="bs-btn full" disabled={!consentOk} onClick={nextGated}><WB.star style={{width:15,height:15}} />Request to join</button></div>;
  else if (view==='details') footer=<div className="bs-foot"><div className="bs-foot-row"><div className="bs-foot-sum"><div className="bs-fs-line">{consentOk?'Ready':'Acknowledge both to continue'}</div></div><button className="bs-btn" disabled={!consentOk} onClick={nextOpen}>Continue<WB.arrR /></button></div></div>;
  else if (view==='auth') footer=<div className="bs-foot"><button className="bs-btn full" onClick={()=>setCur('pay')}>Continue<WB.arrR /></button></div>;
  else footer=<div className="bs-foot"><button className="bs-btn full" onClick={nextOpen}><WB.lock />Pay {w.currency}{total} &amp; confirm</button></div>;

  return (
    <div className="bs-overlay wk" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" ref={sheetRef} onClick={e=>e.stopPropagation()}>
        <div className="bs-grip" onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}><span /></div>
        <div className="bs-head"><span className="bs-head-img"><img src={w.gallery[0]} alt="" /></span><div className="bs-head-info"><div className="bs-head-title">{w.title}</div><div className="bs-head-meta"><img src={w.prac.portrait} alt="" />{w.prac.name} · {w.currency}{w.price}/seat</div></div><button className="bs-head-close" onClick={onClose}><WB.close /></button></div>
        {showSteps && <WkStepBar cur={view} gated={gated} />}
        <div className="bs-body">
          {showBack && <button className="bs-back" onClick={back}><WB.back />Back</button>}
          {view==='seats' && <SeatsStep qty={qty} setQty={setQty} gated={gated} />}
          {view==='apply' && <ApplyStep exp={exp} setExp={setExp} consents={consents} toggle={toggle} />}
          {view==='details' && <DetailsStep consents={consents} toggle={toggle} />}
          {(view==='pay'||view==='declined'||view==='saved') && <PayStep qty={qty} variant={payVariant} />}
          {view==='auth' && <AuthStep />}
          {view==='processing' && <Processing />}
          {view==='offline' && <Offline />}
          {view==='waitlist' && <Waitlist />}
          {view==='done' && (gated ? <Pending /> : <Confirm qty={qty} />)}
        </div>
        {footer}
      </div>
    </div>
  );
}

window.WorkshopBookSheet = WorkshopBookSheet;
