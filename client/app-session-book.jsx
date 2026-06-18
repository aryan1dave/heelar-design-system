/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Session booking · NATIVE bottom SHEET (Phase 4)
// Faithful translation of client/booking-session.jsx + booking-states.jsx
// to a drag-to-dismiss bottom sheet. Steps, copy, consent, money-clarity,
// and every state are reproduced 1:1 — only the container is native.
//   open = time | intake | pay | done | waitlist | taken | processing
//        | declined | saved | promo | auth
// ════════════════════════════════════════════════════════════
const { useState: useBkS2, useRef: useBkR, useEffect: useBkE } = React;
const BIco = window.NIco;

const BK = {
  prac:{ name:'Aaron', full:'Aaron Quinn', modality:'Yoga & breathwork', place:'Ubud, Bali', tz:'WITA', portrait:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&h=240&fit=crop' },
  title:'First-light breath & ashtanga', duration:'60 min', price:75, currency:'£', userTz:'London · GMT',
  days:[
    { id:'d1', dow:'Tue', date:'3 Jun', slots:[ {id:'t1',user:'11:00',prac:'18:00'}, {id:'t2',user:'13:00',prac:'20:00'} ] },
    { id:'d2', dow:'Wed', date:'4 Jun', slots:[ {id:'t3',user:'09:00',prac:'16:00'}, {id:'t4',user:'12:00',prac:'19:00'}, {id:'t5',user:'14:30',prac:'21:30'} ] },
    { id:'d3', dow:'Thu', date:'5 Jun', slots:[ {id:'t6',user:'10:00',prac:'17:00'} ] },
    { id:'d4', dow:'Fri', date:'6 Jun', slots:[] },
    { id:'d5', dow:'Sat', date:'7 Jun', slots:[ {id:'t7',user:'08:00',prac:'15:00'}, {id:'t8',user:'11:30',prac:'18:30'} ] },
  ],
  intake:{ prompt:'What brings you to this hour?', placeholder:'A sentence is plenty — Aaron reads these before you meet.', focusLabel:'Anything you’d like to focus on?', chips:['Stress & overwhelm','Grief','Sleep','Reconnecting with the body','Not sure yet'] },
  consent:[
    { id:'care', text:'I understand this is a supportive practice, not medical or psychological treatment.' },
    { id:'record', text:'I understand this hour is never recorded — it stays between Aaron and me.' },
  ],
};

const XPay = {
  apple:(p={})=><svg viewBox="0 0 16 20" fill="currentColor" {...p}><path d="M13.3 10.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.6.6 1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3 0 0-2-.8-2-3.1zM11.4 4.8c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z"/></svg>,
  google:(p={})=><svg viewBox="0 0 20 20" {...p}><path fill="#4285F4" d="M19.6 10.2c0-.7-.1-1.4-.2-2H10v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M10 20c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H1.1v2.6A10 10 0 0 0 10 20z"/><path fill="#FBBC04" d="M4.4 11.9a6 6 0 0 1 0-3.8V5.5H1.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M10 4c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 1.1 5.5l3.3 2.6C5.2 5.7 7.4 4 10 4z"/></svg>,
};
const Bi = {
  globe:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  close:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  card:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  home:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  bag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  bloom:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}><circle cx="12" cy="12" r="10" strokeDasharray="48 16" strokeLinecap="round"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
};

const STEPS = [{id:'time',label:'Time'},{id:'intake',label:'Details'},{id:'pay',label:'Payment'},{id:'done',label:'Done'}];
function StepBar({ cur, firstFree }) {
  const steps = firstFree ? STEPS.filter(s=>s.id!=='pay') : STEPS;
  const idx = steps.findIndex(s=>s.id===cur);
  return (
    <div className="bs-steps">
      {steps.map((s,i)=>(
        <React.Fragment key={s.id}>
          <div className={"bs-step"+(i===idx?' on':i<idx?' done':'')}><span className="bs-step-dot">{i<idx?<Bi.check />:i+1}</span><span className="bs-step-lbl">{s.label}</span></div>
          {i<steps.length-1 && <span className="bs-step-line" />}
        </React.Fragment>
      ))}
    </div>
  );
}

function TimeStep({ sel, setSel, dayId, setDayId, thin }) {
  const days = thin ? BK.days.map(d=>d.id==='d2'?{...d,slots:[d.slots[1]]}:{...d,slots:[]}) : BK.days;
  const day = days.find(d=>d.id===dayId) || days[0];
  return (
    <>
      <div className="bs-title">When works <em>for you</em>?</div>
      <div className="bs-tz"><Bi.globe /><span>Times in <strong>{BK.userTz}</strong> · Aaron is in {BK.prac.place} ({BK.prac.tz})</span></div>
      <div className="bs-days">
        {days.map(d=>(
          <button key={d.id} className={"bs-day"+(d.id===day.id?' on':'')+(d.slots.length===0?' empty':'')} onClick={()=>setDayId(d.id)}><span className="bs-day-dow">{d.dow}</span><span className="bs-day-date">{d.date.split(' ')[0]}</span><span className="bs-day-dot" /></button>
        ))}
      </div>
      {day.slots.length>0 ? (
        <div className="bs-slots">
          {day.slots.map(t=>(
            <button key={t.id} className={"bs-slot"+(sel===t.id?' on':'')} onClick={()=>setSel(t.id)}><span className="bs-slot-user">{t.user}</span><span className="bs-slot-prac">{t.prac} for Aaron</span><span className="bs-slot-seat">1 seat · 1:1</span></button>
          ))}
        </div>
      ) : (
        <div className="bs-empty-day"><div className="bs-empty-text">No open times this day. Aaron keeps his calendar small and intentional.</div><button className="bs-request"><Bi.bell />Request another time</button></div>
      )}
      {thin && day.slots.length>0 && <div style={{marginTop:14,textAlign:'center'}}><button className="bs-request"><Bi.bell />None of these work? Request a time</button></div>}
    </>
  );
}

function IntakeStep({ focus, setFocus, consents, toggle, recording }) {
  const consentList = recording
    ? BK.consent.map(c => c.id==='record' ? { ...c, text:'I consent to this session being recorded — kept privately for me for 30 days, never shared.' } : c)
    : BK.consent;
  return (
    <>
      <div className="bs-title">A little <em>before we meet</em></div>
      <div className="bs-sub">Aaron reads this before your hour — it helps him hold the right space.</div>
      <div className="bs-field"><div className="bs-field-lbl">{BK.intake.prompt}</div><textarea className="bs-textarea" placeholder={BK.intake.placeholder} /></div>
      <div className="bs-field"><div className="bs-field-lbl">{BK.intake.focusLabel}</div><div className="bs-chips">{BK.intake.chips.map(c=><button key={c} className={"bs-chip"+(focus===c?' on':'')} onClick={()=>setFocus(focus===c?null:c)}>{c}</button>)}</div></div>
      {recording && <div className="bs-rec-note"><Bi.lock />This session is recorded — yours to revisit for 30 days, privately. You can ask Aaron to pause it any time.</div>}
      <div className="bs-consent">
        <div className="bs-consent-head">Before you book</div>
        {consentList.map(c=>(
          <div key={c.id} className={"bs-check"+(consents[c.id]?' on':'')} onClick={()=>toggle(c.id)}><span className="bs-check-box"><Bi.check /></span><span className="bs-check-text">{c.text}</span></div>
        ))}
      </div>
    </>
  );
}

function PayStep({ variant='default' }) {
  const saved = variant==='saved', declined = variant==='declined', promo = variant==='promo';
  const discount = promo?15:0;
  return (
    <>
      <div className="bs-title">Confirm &amp; <em>pay</em></div>
      <div className="bs-charge"><div className="bs-charge-lbl">{BK.title} · {BK.duration}<div className="bs-charge-sub">One-off · <span style={{color:'var(--royale-green)'}}>no booking fees</span></div></div><div className="bs-charge-amt">{BK.currency}{BK.price}</div></div>
      <div className="bs-policy"><div className="bs-policy-row"><Bi.cal /><span>Free to <strong>reschedule or cancel up to 24h</strong> before</span></div><div className="bs-policy-row"><Bi.lock /><span>Never recorded · held only between you and Aaron</span></div></div>

      {promo ? (
        <div className="bs-promo-applied"><Bi.check /><span>Gift credit <strong>WELCOME15</strong> applied</span><button className="bs-promo-remove">Remove</button></div>
      ) : (
        <button className="bs-promo-toggle"><Bi.plus />Add a gift card or discount code</button>
      )}

      {declined && <div className="bs-declined"><Bi.lock /><div><div className="bs-declined-t">Your card was declined</div><div className="bs-declined-s">No charge was made. Check the details or try another card or Apple Pay.</div></div></div>}

      {saved ? (
        <>
          <div className="bs-savedcard"><span className="bs-card-brand">VISA</span><div><div className="bs-card-num">•••• •••• •••• 4242</div><div className="bs-card-exp">Expires 08 / 27</div></div><span className="bs-card-check"><Bi.check /></span></div>
          <button className="bs-addcard"><Bi.plus />Use a different card</button>
        </>
      ) : (
        <>
          <div className="bs-express"><button className="bs-xpay apple"><XPay.apple style={{width:15,height:18}} />Pay</button><button className="bs-xpay google"><XPay.google style={{width:17,height:17}} />Pay</button></div>
          <div className="bs-or">or pay by card</div>
          <div className="bs-pay-field"><div className="bs-pay-lbl">Card number</div><div className="bs-input-icon"><input className={"bs-input"+(declined?' err':'')} placeholder="1234 5678 9012 3456" /><Bi.card /></div></div>
          <div className="bs-pay-row"><div className="bs-pay-field"><div className="bs-pay-lbl">Expiry</div><input className="bs-input" placeholder="MM / YY" /></div><div className="bs-pay-field"><div className="bs-pay-lbl">CVC</div><input className={"bs-input"+(declined?' err':'')} placeholder="123" /></div></div>
        </>
      )}

      {promo && <div className="bs-breakdown"><div className="bs-bd-line"><span>Session</span><span>{BK.currency}{BK.price}.00</span></div><div className="bs-bd-line disc"><span>Gift credit · WELCOME15</span><span>−{BK.currency}{discount}.00</span></div><div className="bs-bd-line tot"><span>Total today</span><span>{BK.currency}{BK.price-discount}.00</span></div></div>}
      <div className="bs-secure"><Bi.lock />Encrypted · you enter and confirm payment yourself. Nothing is stored or pre-filled.</div>
    </>
  );
}

function ConfirmStep({ slot, firstFree }) {
  const p = BK.prac;
  return (
    <div className="bs-confirm">
      <div className="bs-confirm-mark"><Bi.check /></div>
      <h3>You’re <em>booked</em></h3>
      <div className="bs-confirm-sub">{firstFree ? 'Your first hour is on Aaron — nothing charged today.' : 'Aaron’s looking forward to meeting you.'}</div>
      <div className="bs-recap">
        <div className="bs-recap-row"><span className="bs-recap-ic"><img src={p.portrait} alt="" /></span><div><div className="bs-recap-k">With</div><div className="bs-recap-v">{p.full} · {p.modality}</div></div></div>
        <div className="bs-recap-row"><span className="bs-recap-ic"><Bi.cal /></span><div><div className="bs-recap-k">When</div><div className="bs-recap-v">Wed 4 Jun · {slot} GMT</div><div className="bs-recap-sub">Your time — {p.name} is in {p.place} ({p.tz})</div></div></div>
        <div className="bs-recap-row"><span className="bs-recap-ic"><Bi.clock /></span><div><div className="bs-recap-k">What</div><div className="bs-recap-v">{BK.title} · {BK.duration} · online</div></div></div>
      </div>
      {firstFree && <div className="bs-freefirst-recap"><Bi.lock /><span><strong>No charge today.</strong> If this hour lands and you come back, future sessions are {BK.currency}{BK.price} — never a surprise.</span></div>}
      <button className="bs-addcal"><Bi.cal />Add to calendar</button>
      <div className="bs-lands"><div className="bs-lands-head">Where this now lives</div><div className="bs-land"><Bi.home /><span>In <strong>Today</strong> — under “what’s next”</span></div><div className="bs-land"><Bi.bag /><span>In <strong>You · Bookings</strong> — to reschedule or manage</span></div></div>
      <div className="bs-join-note">You’ll be able to join shortly before it starts — Aaron will admit you from the lobby.</div>
    </div>
  );
}

function Waitlist() {
  return <div className="bs-mid"><div className="bs-mid-ic"><Bi.bell /></div><h3>Fully booked this season</h3><p>Aaron’s 1:1 calendar is full right now. Join the waitlist and you’ll be the first to know when an hour opens.</p><button className="bs-btn full">Join the waitlist</button></div>;
}
function Taken({ setSel }) {
  const near = [BK.days[1].slots[2], BK.days[2].slots[0], BK.days[4].slots[0]].filter(Boolean);
  return (
    <div className="bs-taken">
      <div className="bs-taken-note"><Bi.warn /><div><div className="bs-taken-t">That time was just taken</div><div className="bs-taken-s">Someone booked 12:00 a moment ago — and you weren’t charged. Here are Aaron’s nearest openings.</div></div></div>
      <div className="bs-taken-head">Closest to what you wanted</div>
      <div className="bs-slots">{near.map((t,i)=><button key={t.id} className={"bs-slot"+(i===0?' on':'')}><span className="bs-slot-user">{t.user}</span><span className="bs-slot-prac">{t.prac} for Aaron</span><span className="bs-slot-seat">1 seat · 1:1</span></button>)}</div>
    </div>
  );
}
function Processing() {
  return <div className="bs-mid"><div className="bs-spinner"><Bi.bloom style={{color:'var(--royale-green)'}} /></div><h3>Holding your place…</h3><p>Confirming with Aaron’s calendar. This takes a moment — please don’t close this.</p><div className="bs-secure"><Bi.lock />Your payment is being confirmed securely.</div></div>;
}
function Offline() {
  return <div className="bs-mid"><div className="bs-mid-ic amber"><Bi.warn /></div><h3>You’re offline</h3><p>Your place isn’t lost, and nothing has been charged. We’ll confirm the moment you’re back online.</p><div className="bs-secure"><Bi.lock />We’re holding your selected time while we retry.</div></div>;
}
function AuthStep() {
  return (
    <div className="bs-auth">
      <div className="bs-title">First, save your <em>place</em></div>
      <div className="bs-auth-lead">So your bookings, journal, and practice stay with you. <strong>One tap</strong> — no password to invent.</div>
      <div className="bs-auth-btns"><button className="bs-auth-btn apple"><XPay.apple style={{width:15,height:18}} />Continue with Apple</button><button className="bs-auth-btn google"><XPay.google style={{width:17,height:17}} />Continue with Google</button></div>
      <div className="bs-or">or with email</div>
      <div className="bs-input-icon"><input className="bs-input" placeholder="you@email.com" /><Bi.mail /></div>
      <div className="bs-auth-hint"><strong>We’ll send a magic link</strong> — nothing to remember. Heelar never posts or shares anything.</div>
    </div>
  );
}

function SessionBookSheet({ open='time', recording=false, firstFree=false, onClose }) {
  // entry state: special states render directly; flow states advance internally
  const FLOW = firstFree ? ['time','intake','done'] : ['time','intake','pay','done'];
  const startStep = open==='thin' ? 'time' : open;
  const isFlow = FLOW.includes(startStep);
  const [cur, setCur] = useBkS2(isFlow?startStep:'time');
  const view = isFlow ? cur : startStep;        // special state overrides
  const thin = open==='thin';
  const [sel, setSel] = useBkS2(open==='time'?null:'t4');
  const [dayId, setDayId] = useBkS2('d2');
  const [focus, setFocus] = useBkS2(open==='time'?null:'Reconnecting with the body');
  const [consents, setConsents] = useBkS2(open==='pay'||open==='done'?{care:true,record:true}:{});
  const toggle = (id)=> setConsents(c=>({...c,[id]:!c[id]}));
  const payVariant = open==='declined'?'declined':open==='saved'?'saved':open==='promo'?'promo':'default';

  // drag-to-dismiss
  const sheetRef = useBkR(null);
  const drag = useBkR({ y:0, dragging:false });
  const onDown = (e)=>{ drag.current = { y:(e.touches?e.touches[0].clientY:e.clientY), dragging:true }; };
  const onMove = (e)=>{ if(!drag.current.dragging) return; const y=(e.touches?e.touches[0].clientY:e.clientY)-drag.current.y; if(y>0&&sheetRef.current){ sheetRef.current.style.transform='translateY('+y+'px)'; sheetRef.current.style.transition='none'; } };
  const onUp = (e)=>{ if(!drag.current.dragging) return; const y=(e.changedTouches?e.changedTouches[0].clientY:e.clientY)-drag.current.y; drag.current.dragging=false; if(sheetRef.current){ sheetRef.current.style.transition=''; sheetRef.current.style.transform=''; if(y>140) onClose&&onClose(); } };

  const slots = BK.days.flatMap(d=>d.slots);
  const slotObj = slots.find(t=>t.id===sel);
  const consentOk = BK.consent.every(c=>consents[c.id]);
  const next = ()=> setCur(c=>c==='time'?'intake':c==='intake'?(firstFree?'done':'pay'):'done');
  const back = ()=> setCur(c=>c==='done'?(firstFree?'intake':'pay'):c==='pay'?'intake':'time');

  const showSteps = isFlow && view!=='done';
  const showBackBtn = isFlow && (view==='intake'||view==='pay');

  let footer = null;
  if (view==='waitlist') footer = null;
  else if (view==='taken') footer = <div className="bs-foot"><button className="bs-btn full" onClick={()=> setCur('intake')}>Hold this time<Bi.arrR /></button></div>;
  else if (view==='processing') footer = null;
  else if (view==='offline') footer = <div className="bs-foot"><button className="bs-btn full" onClick={()=>setCur('pay')}>Try again<Bi.arrR /></button></div>;
  else if (view==='done') footer = <div className="bs-foot"><button className="bs-btn full" onClick={onClose}>Back to {BK.title} <Bi.arrR /></button></div>;
  else if (view==='time') footer = <div className="bs-foot"><div className="bs-foot-row"><div className="bs-foot-sum">{slotObj?<><div className="bs-fs-line">Selected</div><div className="bs-fs-strong">{slotObj.user} · GMT</div></>:<div className="bs-fs-line">Pick a time to continue</div>}</div><button className="bs-btn" disabled={!slotObj} onClick={next}>Continue<Bi.arrR /></button></div></div>;
  else if (view==='intake') footer = <div className="bs-foot"><div className="bs-foot-row"><div className="bs-foot-sum"><div className="bs-fs-line">{consentOk?(firstFree?'No charge today':'Ready'):'Please acknowledge both'}</div></div><button className="bs-btn" disabled={!consentOk} onClick={next}>{firstFree?<>Confirm — free<Bi.arrR /></>:<>Continue<Bi.arrR /></>}</button></div></div>;
  else /* pay / declined / saved / promo / auth */ footer = view==='auth'
    ? <div className="bs-foot"><button className="bs-btn full" onClick={next}>Continue<Bi.arrR /></button></div>
    : <div className="bs-foot"><button className="bs-btn full" onClick={next}><Bi.lock />Pay {BK.currency}{BK.price} &amp; confirm</button></div>;

  return (
    <div className="bs-overlay" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" ref={sheetRef} onClick={e=>e.stopPropagation()}>
        <div className="bs-grip" onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}><span /></div>
        <div className="bs-head">
          <span className="bs-head-img"><img src={window.NS && window.NS.gallery ? window.NS.gallery[0] : BK.prac.portrait} alt="" /></span>
          <div className="bs-head-info"><div className="bs-head-title">{BK.title}</div><div className="bs-head-meta"><img src={BK.prac.portrait} alt="" />{BK.prac.full} · {BK.currency}{BK.price}</div></div>
          <button className="bs-head-close" onClick={onClose}><Bi.close /></button>
        </div>
        {showSteps && <StepBar cur={view} firstFree={firstFree} />}
        <div className="bs-body">
          {showBackBtn && <button className="bs-back" onClick={back}><Bi.back />Back</button>}
          {view==='time' && <TimeStep sel={sel} setSel={setSel} dayId={dayId} setDayId={setDayId} thin={thin} />}
          {view==='intake' && <IntakeStep focus={focus} setFocus={setFocus} consents={consents} toggle={toggle} recording={recording} />}
          {(view==='pay'||view==='declined'||view==='saved'||view==='promo') && <PayStep variant={payVariant} />}
          {view==='auth' && <AuthStep />}
          {view==='taken' && <Taken setSel={setSel} />}
          {view==='processing' && <Processing />}
          {view==='offline' && <Offline />}
          {view==='waitlist' && <Waitlist />}
          {view==='done' && <ConfirmStep slot={slotObj?slotObj.user:'12:00'} firstFree={firstFree} />}
        </div>
        {footer}
      </div>
    </div>
  );
}

window.SessionBookSheet = SessionBookSheet;
