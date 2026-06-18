/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Booking · Circle flow (Flow A · membership)
// Recurring. Steps: overview → terms (recurring + cancel) →
// pay → welcome (you're in, next meeting). Shares .bk-host.
// ════════════════════════════════════════════════════════════

const { useState: useCcS } = React;

const RIco = {
  close:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  check:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  lock:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  cal:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  repeat: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>,
  home:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  users:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
  heart:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 21s-7-4.5-9.5-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>,
};

function CcHead({ onClose }) {
  const c = window.BK_CIRCLE;
  return (
    <div className="bk-sheet-head">
      <div className="bsh-img"><img src={c.cover} alt="" /></div>
      <div className="bsh-info">
        <div className="bsh-title">{c.title}</div>
        <div className="bsh-meta"><img src={c.practitioner.portrait} alt="" />{c.practitioner.name} · {c.currency}{c.price}/{c.cadence}</div>
      </div>
      <button className="bsh-close" onClick={onClose}><RIco.close /></button>
    </div>
  );
}

function CcBackdrop() {
  const c = window.BK_CIRCLE;
  return (
    <div className="bk-backdrop">
      <div className="bk-backdrop-inner">
        <div className="bk-bd-img"><img src={c.cover} alt="" /></div>
        <div className="bk-bd-body">
          <div className="bk-bd-kind">{c.kind}</div>
          <div className="bk-bd-title">{c.title}</div>
          <div className="bk-bd-prac"><img src={c.practitioner.portrait} alt="" /><span>held by {c.practitioner.name}</span></div>
          <div className="bk-bd-price">{c.currency}{c.price}<span style={{ fontSize: 14, color: 'var(--ink-700)' }}>/{c.cadence}</span></div>
        </div>
      </div>
    </div>
  );
}

const CC_STEPS = [ { id: 'overview', label: 'About' }, { id: 'terms', label: 'Membership' }, { id: 'pay', label: 'Payment' }, { id: 'done', label: 'Welcome' } ];
function CcStepBar({ current }) {
  const idx = CC_STEPS.findIndex(s => s.id === current);
  return (
    <div className="bk-steps">
      {CC_STEPS.map((s, i) => (
        <React.Fragment key={s.id}>
          <div className={"bk-step" + (i === idx ? ' on' : i < idx ? ' done' : '')}>
            <span className="bk-step-dot">{i < idx ? <RIco.check /> : i + 1}</span>
            <span className="bk-step-label">{s.label}</span>
          </div>
          {i < CC_STEPS.length - 1 && <span className="bk-step-line" />}
        </React.Fragment>
      ))}
    </div>
  );
}

function CcOverview() {
  const c = window.BK_CIRCLE;
  return (
    <>
      <div className="bk-step-title">A weekly <em>practice together</em></div>
      <div className="ci-meets">
        <span className="ci-meets-ico"><RIco.repeat /></span>
        <div>
          <div className="ci-meets-when">{c.meets}</div>
          <div className="ci-meets-next">Next sitting {c.nextMeeting}</div>
        </div>
      </div>
      <div className="ci-members">
        <span className="ci-avs">{c.memberAvatars.map((a, i) => <img key={i} src={a} alt="" />)}</span>
        <span className="ci-members-text"><strong>{c.members} members</strong> · {c.capacity - c.members} places open</span>
      </div>
      <div className="ci-includes-head">Your membership includes</div>
      <div className="ci-includes">
        {c.includes.map((t, i) => (
          <div key={i} className="ci-inc"><span className="ci-inc-tick"><RIco.check /></span><span>{t}</span></div>
        ))}
      </div>
    </>
  );
}

function CcTerms({ consents, toggleConsent }) {
  const c = window.BK_CIRCLE;
  return (
    <>
      <div className="bk-step-title">How <em>membership</em> works</div>
      <div className="ci-bill">
        <div className="ci-bill-label">Monthly membership<div className="cbl-sub">Renews each month · first payment today</div></div>
        <div className="ci-bill-amt">{c.currency}{c.price}<span className="cba-cad">/{c.cadence}</span></div>
      </div>
      <div className="ci-cancel"><RIco.heart /><span><strong>Cancel anytime</strong> — you keep access through the month you've paid for. No notice, no friction.</span></div>
      <div className="bk-consent" style={{ borderTop: '1px solid var(--sand-200)', paddingTop: 20, marginTop: 4 }}>
        <div className="bk-consent-head">Before you join</div>
        {window.BK_CONSENT.map(cc => (
          <div key={cc.id} className={"bk-check" + (consents[cc.id] ? ' on' : '')} onClick={() => toggleConsent(cc.id)}>
            <span className="bk-check-box"><RIco.check /></span>
            <span className="bk-check-text">{cc.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function CcPay() {
  const c = window.BK_CIRCLE;
  return (
    <>
      <div className="bk-step-title">Confirm &amp; <em>join</em></div>
      <div className="bk-charge">
        <div className="bk-charge-label">{c.title}<div className="bcl-sub">{c.currency}{c.price}/{c.cadence} · renews · <span style={{color:'var(--royale-green)'}}>cancel anytime</span></div></div>
        <div className="bk-charge-amt">{c.currency}{c.price}</div>
      </div>
      <div className="bk-policy">
        <div className="bk-policy-row"><RIco.repeat /><span>Renews <strong>{c.currency}{c.price}/{c.cadence}</strong> · we'll remind you before each renewal</span></div>
        <div className="bk-policy-row"><RIco.lock /><span>Cancel in one tap from You · Bookings</span></div>
      </div>
      <div className="bk-express">
        <button className="bk-xpay apple"><svg viewBox="0 0 16 20" fill="currentColor"><path d="M13.3 10.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.6.6 1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3 0 0-2-.8-2-3.1zM11.4 4.8c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z"/></svg>Pay</button>
        <div className="bk-xpay-row">
          <button className="bk-xpay google"><svg viewBox="0 0 20 20"><path fill="#4285F4" d="M19.6 10.2c0-.7-.1-1.4-.2-2H10v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M10 20c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H1.1v2.6A10 10 0 0 0 10 20z"/><path fill="#FBBC04" d="M4.4 11.9a6 6 0 0 1 0-3.8V5.5H1.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M10 4c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 1.1 5.5l3.3 2.6C5.2 5.7 7.4 4 10 4z"/></svg>Pay</button>
          <button className="bk-xpay paypal"><svg viewBox="0 0 24 20" fill="currentColor"><path d="M8.3 18.5l.4-2.4h-3l2-12.6h5.6c2.4 0 4 .6 4.7 1.7.6 1 .6 2 .3 3.4v.2c-.6 3-2.6 4.6-5.9 4.6H9.8l-.6 5.1H8.3zm4-12.4l-.7 4.3h1.3c1.5 0 2.6-.7 2.9-2.3.2-1.3-.5-2-1.9-2h-1.6z"/></svg></button>
        </div>
      </div>
      <div className="bk-or">or pay by card</div>
      <div className="bk-pay-field"><div className="bk-pay-label">Card number</div><input className="bk-input" placeholder="1234 5678 9012 3456" /></div>
      <div className="bk-pay-row">
        <div className="bk-pay-field" style={{ marginBottom: 0 }}><div className="bk-pay-label">Expiry</div><input className="bk-input" placeholder="MM / YY" /></div>
        <div className="bk-pay-field" style={{ marginBottom: 0 }}><div className="bk-pay-label">CVC</div><input className="bk-input" placeholder="123" /></div>
      </div>
      <div className="bk-secure"><RIco.lock />Encrypted · cancel your membership anytime, no questions.</div>
    </>
  );
}

function CcWelcome() {
  const c = window.BK_CIRCLE;
  return (
    <div className="bk-confirm">
      <div className="bk-confirm-mark"><RIco.check /></div>
      <h3>Welcome to <em>the circle</em></h3>
      <div className="bk-confirm-sub">You're one of {c.members + 1} now. Gaurav will greet you on Sunday.</div>
      <div className="ci-welcome-meet"><RIco.cal /><div><div className="cwm-label">Your first sitting</div><div className="cwm-val">{c.nextMeeting} · 7pm GMT</div></div></div>
      <button className="bk-addcal" style={{ marginBottom: 18 }}><RIco.cal />Add the weekly sitting to calendar</button>
      <div className="bk-lands">
        <div className="bk-lands-head">Where this now lives</div>
        <div className="bk-land"><RIco.users /><span>In <strong>your circle space</strong> — open between meetings</span></div>
        <div className="bk-land"><RIco.home /><span>In <strong>Today</strong> — as Sunday nears</span></div>
      </div>
    </div>
  );
}

function CircleBooking({ viewport = 'desktop', step = 'overview' }) {
  const isMobile = viewport === 'mobile';
  const [cur, setCur] = useCcS(step);
  const [consents, setConsents] = useCcS(step === 'pay' || step === 'done' ? { care: true, record: true } : {});
  const toggleConsent = (id) => setConsents(c => ({ ...c, [id]: !c[id] }));
  const c = window.BK_CIRCLE;
  const consentOk = window.BK_CONSENT.every(x => consents[x.id]);

  const next = () => setCur(s => s === 'overview' ? 'terms' : s === 'terms' ? 'pay' : 'done');
  const back = () => setCur(s => s === 'done' ? 'pay' : s === 'pay' ? 'terms' : 'overview');

  const footer = (() => {
    if (cur === 'done') return <div className="bk-foot"><button className="bk-btn bk-btn-full">Enter the circle<RIco.arrR /></button></div>;
    if (cur === 'overview') return (
      <div className="bk-foot"><div className="bk-foot-row">
        <div className="bk-foot-summary"><div className="bfs-line">Membership</div><div className="bfs-strong">{c.currency}{c.price}/{c.cadence}</div></div>
        <button className="bk-btn" onClick={next}>Join<RIco.arrR /></button>
      </div></div>
    );
    if (cur === 'terms') return (
      <div className="bk-foot"><div className="bk-foot-row">
        <div className="bk-foot-summary"><div className="bfs-line">{consentOk ? 'Ready' : 'Acknowledge both to continue'}</div></div>
        <button className="bk-btn" disabled={!consentOk} onClick={next}>Continue<RIco.arrR /></button>
      </div></div>
    );
    return <div className="bk-foot"><button className="bk-btn bk-btn-full" onClick={next}><RIco.lock />Join · {c.currency}{c.price}/{c.cadence}</button></div>;
  })();

  return (
    <div className={"bk-host" + (isMobile ? ' is-mobile' : '')}>
      <CcBackdrop />
      <div className="bk-scrim" />
      <div className="bk-commit">
        <div className="bk-sheet">
          <CcHead onClose={() => {}} />
          {cur !== 'done' && <CcStepBar current={cur} />}
          <div className="bk-body">
            {cur !== 'overview' && cur !== 'done' && <button className="bk-back" onClick={back}><RIco.back />Back</button>}
            {cur === 'overview' && <CcOverview />}
            {cur === 'terms' && <CcTerms consents={consents} toggleConsent={toggleConsent} />}
            {cur === 'pay' && <CcPay />}
            {cur === 'done' && <CcWelcome />}
          </div>
          {footer}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CircleBooking });
