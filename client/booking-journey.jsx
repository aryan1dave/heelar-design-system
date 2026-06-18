/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Booking · Journey flow (Flow A · cohort)
// The richest flow: overview (arc) → application → request sent
// (pending) → [accepted] payment w/ plan → confirmed. Modes:
//   apply    — pre-acceptance (overview → apply → pending)
//   accepted — post-acceptance (pay w/ plan → confirmed)
// Shares .bk-host chrome (booking.css) + booking-journey.css.
// ════════════════════════════════════════════════════════════

const { useState: useJoS } = React;

const JIco = {
  close:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  check:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  lock:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  cal:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  users:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
  spark:  (p={}) => <svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  home:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
};

function JoHead({ onClose }) {
  const j = window.BK_JOURNEY;
  return (
    <div className="bk-sheet-head">
      <div className="bsh-img"><img src={j.cover} alt="" /></div>
      <div className="bsh-info">
        <div className="bsh-title">{j.title}</div>
        <div className="bsh-meta"><img src={j.practitioner.portrait} alt="" />{j.practitioner.name} · {j.weeks} weeks</div>
      </div>
      <button className="bsh-close" onClick={onClose}><JIco.close /></button>
    </div>
  );
}

function JoBackdrop() {
  const j = window.BK_JOURNEY;
  return (
    <div className="bk-backdrop">
      <div className="bk-backdrop-inner">
        <div className="bk-bd-img"><img src={j.cover} alt="" /></div>
        <div className="bk-bd-body">
          <div className="bk-bd-kind">{j.kind}</div>
          <div className="bk-bd-title">{j.title}</div>
          <div className="bk-bd-prac"><img src={j.practitioner.portrait} alt="" /><span>guided by {j.practitioner.name}</span></div>
          <div className="bk-bd-price">{j.currency}{j.price}<span style={{ fontSize: 14, color: 'var(--ink-700)' }}> · or {j.currency}{j.plan.each}/mo</span></div>
        </div>
      </div>
    </div>
  );
}

function JoStepBar({ current, accepted }) {
  const steps = accepted
    ? [ { id: 'pay', label: 'Payment' }, { id: 'done', label: 'Enrolled' } ]
    : [ { id: 'overview', label: 'The arc' }, { id: 'apply', label: 'Apply' }, { id: 'sent', label: 'Sent' } ];
  const idx = steps.findIndex(s => s.id === current);
  return (
    <div className="bk-steps">
      {steps.map((s, i) => (
        <React.Fragment key={s.id}>
          <div className={"bk-step" + (i === idx ? ' on' : i < idx ? ' done' : '')}>
            <span className="bk-step-dot">{i < idx ? <JIco.check /> : i + 1}</span>
            <span className="bk-step-label">{s.label}</span>
          </div>
          {i < steps.length - 1 && <span className="bk-step-line" />}
        </React.Fragment>
      ))}
    </div>
  );
}

function JoOverview() {
  const j = window.BK_JOURNEY;
  return (
    <>
      <div className="bk-step-title">A twelve-week <em>arc</em></div>
      <div className="jo-cohort">
        <div className="jo-cohort-cal"><span className="jcc-m">Jun</span><span className="jcc-d">17</span></div>
        <div>
          <div className="jo-cohort-when">Cohort begins {j.startDate}</div>
          <div className="jo-cohort-meta">{j.enrolCloses}</div>
          <div className="jo-places"><JIco.users /><span>Only <strong>{j.placesLeft} places</strong> left of {j.placesTotal}</span></div>
        </div>
      </div>
      <div className="jo-arc-head">How the journey unfolds</div>
      <div className="jo-arc">
        {j.arc.map((p, i) => (
          <div key={i} className="jo-phase">
            <span className="jo-phase-dot"><span /></span>
            <div>
              <div className="jo-phase-when">{p.phase}</div>
              <div className="jo-phase-title">{p.title}</div>
              <div className="jo-phase-note">{p.note}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="jo-arc-head" style={{ marginTop: 22 }}>What you'll receive</div>
      <div className="jo-includes">
        {j.includes.map((t, i) => <div key={i} className="jo-inc"><span className="jo-inc-tick"><JIco.check /></span><span>{t}</span></div>)}
      </div>
    </>
  );
}

function JoApply({ commit, setCommit, consents, toggleConsent }) {
  const g = window.BK_JOURNEY.gate;
  return (
    <>
      <div className="bk-step-title">Apply to <em>join</em></div>
      <div className="wk-gate-note"><JIco.spark /><span>{g.note}</span></div>
      <div className="bk-field">
        <div className="bk-field-label">{g.questions[0].label}</div>
        <textarea className="bk-textarea" placeholder={g.questions[0].placeholder} />
      </div>
      <div className="bk-field">
        <div className="bk-field-label">{g.questions[1].label}</div>
        <div className="bk-chips">
          {g.questions[1].chips.map(c => (
            <button key={c} className={"bk-chip" + (commit === c ? ' on' : '')} onClick={() => setCommit(commit === c ? null : c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="bk-consent">
        <div className="bk-consent-head">Before you apply</div>
        {window.BK_CONSENT.map(c => (
          <div key={c.id} className={"bk-check" + (consents[c.id] ? ' on' : '')} onClick={() => toggleConsent(c.id)}>
            <span className="bk-check-box"><JIco.check /></span>
            <span className="bk-check-text">{c.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function JoSent() {
  return (
    <div className="wk-pending">
      <div className="wk-pending-mark"><JIco.spark /></div>
      <h3>Your application is <em>with Mara</em></h3>
      <div className="wk-pending-sub">She reads each one herself and replies within two days. Places are held while she reviews — no payment yet.</div>
      <div className="wk-pending-steps">
        <div className="wk-pstep on"><span className="wk-pstep-n"><JIco.check /></span><span><strong>Application sent</strong> · just now</span></div>
        <div className="wk-pstep"><span className="wk-pstep-n">2</span><span>Mara reviews — <strong>within 2 days</strong></span></div>
        <div className="wk-pstep"><span className="wk-pstep-n">3</span><span>If it's a fit, you'll <strong>choose a plan &amp; pay</strong> to confirm your place</span></div>
      </div>
    </div>
  );
}

// accepted: pay with plan
function JoPay({ plan, setPlan }) {
  const j = window.BK_JOURNEY;
  return (
    <>
      <div className="bk-step-title">You're <em>in</em> — confirm your place</div>
      <div className="jo-accepted">
        <img src={j.practitioner.portrait} alt="" />
        <div>
          <div className="ja-title">Mara accepted your application</div>
          <div className="ja-text"><em>"I'd love to have you in this cohort. Choose what works and we'll begin on the 17th."</em></div>
        </div>
      </div>
      <div className="co-billing" style={{ marginBottom: 18 }}>
        <div className={"co-bill" + (plan === 'once' ? ' on' : '')} onClick={() => setPlan('once')}>
          <span className="co-bill-radio" />
          <div className="co-bill-info"><div className="co-bill-title">Pay in full<span className="co-bill-save">Best value</span></div><div className="co-bill-sub">One payment, today</div></div>
          <div className="co-bill-amt">{j.currency}{j.price}</div>
        </div>
        <div className={"co-bill" + (plan === 'plan' ? ' on' : '')} onClick={() => setPlan('plan')}>
          <span className="co-bill-radio" />
          <div className="co-bill-info"><div className="co-bill-title">Spread it out</div><div className="co-bill-sub">{j.plan.count} monthly payments</div></div>
          <div className="co-bill-amt">{j.currency}{j.plan.each}<span style={{ fontSize: 12, color: 'var(--sand-500)', fontWeight: 400 }}>/mo</span></div>
        </div>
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
      <div className="bk-secure"><JIco.lock />Encrypted · a place is held for you while you confirm.</div>
    </>
  );
}

function JoDone() {
  const j = window.BK_JOURNEY;
  return (
    <div className="bk-confirm">
      <div className="bk-confirm-mark"><JIco.check /></div>
      <h3>Your place is <em>held</em></h3>
      <div className="bk-confirm-sub">The cohort begins {j.startDate}. Mara will write before then.</div>
      <div className="ci-welcome-meet" style={{ background: 'color-mix(in oklab, var(--accent-journey) 9%, #fff)', borderColor: 'color-mix(in oklab, var(--accent-journey) 22%, transparent)' }}>
        <JIco.cal style={{ color: 'var(--accent-journey)' }} />
        <div><div className="cwm-label" style={{ color: 'var(--accent-journey)' }}>Begins</div><div className="cwm-val">{j.startDate} · 12 weeks</div></div>
      </div>
      <button className="bk-addcal" style={{ marginBottom: 18 }}><JIco.cal />Add the start date to calendar</button>
      <div className="bk-lands">
        <div className="bk-lands-head">Where this now lives</div>
        <div className="bk-land"><JIco.spark /><span>In <strong>Practice</strong> — your journey opens week one</span></div>
        <div className="bk-land"><JIco.home /><span>In <strong>Today</strong> — as the 17th approaches</span></div>
      </div>
    </div>
  );
}

function JourneyBooking({ viewport = 'desktop', mode = 'apply', step, initPlan = 'once' }) {
  const isMobile = viewport === 'mobile';
  const accepted = mode === 'accepted';
  const [cur, setCur] = useJoS(step || (accepted ? 'pay' : 'overview'));
  const [commit, setCommit] = useJoS(step === 'sent' ? 'Yes, I\u2019m ready' : null);
  const [plan, setPlan] = useJoS(initPlan);
  const [consents, setConsents] = useJoS(step === 'sent' ? { care: true, record: true } : {});
  const toggleConsent = (id) => setConsents(c => ({ ...c, [id]: !c[id] }));
  const j = window.BK_JOURNEY;
  const consentOk = window.BK_CONSENT.every(c => consents[c.id]);

  const nextApply = () => setCur(c => c === 'overview' ? 'apply' : 'sent');
  const nextAccepted = () => setCur('done');
  const back = () => setCur(c => c === 'apply' ? 'overview' : 'apply');

  const footer = (() => {
    if (cur === 'sent' || cur === 'done') return <div className="bk-foot"><button className="bk-btn bk-btn-full">Back to {j.title}<JIco.arrR /></button></div>;
    if (cur === 'overview') return (
      <div className="bk-foot"><div className="bk-foot-row">
        <div className="bk-foot-summary"><div className="bfs-line">{j.placesLeft} places · apply to join</div><div className="bfs-strong">{j.currency}{j.price} · or {j.currency}{j.plan.each}/mo</div></div>
        <button className="bk-btn" onClick={nextApply}>Apply<JIco.arrR /></button>
      </div></div>
    );
    if (cur === 'apply') return (
      <div className="bk-foot"><button className="bk-btn bk-btn-full" disabled={!consentOk} onClick={nextApply}><JIco.spark />Send application</button></div>
    );
    // accepted → pay
    return <div className="bk-foot"><button className="bk-btn bk-btn-full" onClick={nextAccepted}><JIco.lock />Pay {j.currency}{plan === 'plan' ? j.plan.each : j.price} &amp; confirm place</button></div>;
  })();

  return (
    <div className={"bk-host" + (isMobile ? ' is-mobile' : '')}>
      <JoBackdrop />
      <div className="bk-scrim" />
      <div className="bk-commit">
        <div className="bk-sheet">
          <JoHead onClose={() => {}} />
          {cur !== 'sent' && cur !== 'done' && <JoStepBar current={cur} accepted={accepted} />}
          <div className="bk-body">
            {cur === 'apply' && <button className="bk-back" onClick={back}><JIco.back />Back</button>}
            {cur === 'overview' && <JoOverview />}
            {cur === 'apply' && <JoApply commit={commit} setCommit={setCommit} consents={consents} toggleConsent={toggleConsent} />}
            {cur === 'sent' && <JoSent />}
            {cur === 'pay' && <JoPay plan={plan} setPlan={setPlan} />}
            {cur === 'done' && <JoDone />}
          </div>
          {footer}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { JourneyBooking });
