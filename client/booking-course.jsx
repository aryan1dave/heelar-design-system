/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Booking · Course flow (Flow A, content)
// Self-paced: no time-slot. Steps: overview → billing → pay →
// start learning. Billing toggle: one-off vs 3× payment plan.
// Shares .bk-host chrome (booking.css) + booking-course.css.
// ════════════════════════════════════════════════════════════

const { useState: useCoS } = React;

const CIco = {
  close:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  check:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  lock:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  infinity:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 8a4 4 0 1 0 0 8c2 0 3-1.5 5-4s3-4 5-4a4 4 0 1 1 0 8c-2 0-3-1.5-5-4S9 8 7 8z"/></svg>,
  play:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  home:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  play2:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z" fill="currentColor"/></svg>,
};

function CoHead({ onClose }) {
  const c = window.BK_COURSE;
  return (
    <div className="bk-sheet-head">
      <div className="bsh-img"><img src={c.cover} alt="" /></div>
      <div className="bsh-info">
        <div className="bsh-title">{c.title}</div>
        <div className="bsh-meta"><img src={c.practitioner.portrait} alt="" />{c.practitioner.name} · {c.currency}{c.price}</div>
      </div>
      <button className="bsh-close" onClick={onClose}><CIco.close /></button>
    </div>
  );
}

function CoBackdrop() {
  const c = window.BK_COURSE;
  return (
    <div className="bk-backdrop">
      <div className="bk-backdrop-inner">
        <div className="bk-bd-img"><img src={c.cover} alt="" /></div>
        <div className="bk-bd-body">
          <div className="bk-bd-kind">{c.kind} · {c.weeks} weeks</div>
          <div className="bk-bd-title">{c.title}</div>
          <div className="bk-bd-prac"><img src={c.practitioner.portrait} alt="" /><span>with {c.practitioner.name}</span></div>
          <div className="bk-bd-price">{c.currency}{c.price}</div>
        </div>
      </div>
    </div>
  );
}

const CO_STEPS = [ { id: 'overview', label: 'Overview' }, { id: 'billing', label: 'Plan' }, { id: 'pay', label: 'Payment' }, { id: 'done', label: 'Start' } ];
function CoStepBar({ current }) {
  const idx = CO_STEPS.findIndex(s => s.id === current);
  return (
    <div className="bk-steps">
      {CO_STEPS.map((s, i) => (
        <React.Fragment key={s.id}>
          <div className={"bk-step" + (i === idx ? ' on' : i < idx ? ' done' : '')}>
            <span className="bk-step-dot">{i < idx ? <CIco.check /> : i + 1}</span>
            <span className="bk-step-label">{s.label}</span>
          </div>
          {i < CO_STEPS.length - 1 && <span className="bk-step-line" />}
        </React.Fragment>
      ))}
    </div>
  );
}

// ─── STEP · overview ───
function CoOverview() {
  const c = window.BK_COURSE;
  return (
    <>
      <div className="bk-step-title">What you'll <em>receive</em></div>
      <div className="co-meta">
        <div className="co-meta-cell"><div className="co-meta-n">{c.weeks}</div><div className="co-meta-l">weeks</div></div>
        <div className="co-meta-cell"><div className="co-meta-n">{c.lessons}</div><div className="co-meta-l">lessons</div></div>
        <div className="co-meta-cell"><div className="co-meta-n">{c.hours.replace('~','')}</div><div className="co-meta-l">of practice</div></div>
      </div>
      <div className="co-access"><CIco.infinity />{c.access}</div>
      <div className="co-curric-head">The path, week by week</div>
      <div className="co-curric">
        {c.curriculum.map((w, i) => (
          <div key={i} className="co-week">
            <span className="co-week-n">{i + 1}</span>
            <div className="co-week-info">
              <div className="co-week-title">{w.title}</div>
              <div className="co-week-meta">{w.lessons} lessons</div>
            </div>
            <span className="co-week-lock"><CIco.lock /></span>
          </div>
        ))}
      </div>
      <div className="co-more">+ {c.weeks - c.curriculum.length} more weeks</div>
    </>
  );
}

// ─── STEP · billing ───
function CoBilling({ plan, setPlan }) {
  const c = window.BK_COURSE;
  return (
    <>
      <div className="bk-step-title">Choose how to <em>pay</em></div>
      <div className="bk-step-sub">Same course, same lifetime access — whichever suits you.</div>
      <div className="co-billing">
        <div className={"co-bill" + (plan === 'once' ? ' on' : '')} onClick={() => setPlan('once')}>
          <span className="co-bill-radio" />
          <div className="co-bill-info">
            <div className="co-bill-title">Pay once<span className="co-bill-save">Best value</span></div>
            <div className="co-bill-sub">One payment, today</div>
          </div>
          <div className="co-bill-amt">{c.currency}{c.price}</div>
        </div>
        <div className={"co-bill" + (plan === 'plan' ? ' on' : '')} onClick={() => setPlan('plan')}>
          <span className="co-bill-radio" />
          <div className="co-bill-info">
            <div className="co-bill-title">Spread it out</div>
            <div className="co-bill-sub">{c.plan.count} monthly payments · cancel anytime before the next</div>
          </div>
          <div className="co-bill-amt">{c.currency}{c.plan.each}<span style={{ fontSize: 12, color: 'var(--sand-500)', fontWeight: 400 }}>/mo</span></div>
        </div>
      </div>
    </>
  );
}

// ─── STEP · pay (reuses booking.css classes) ───
function CoPay({ plan }) {
  const c = window.BK_COURSE;
  const today = plan === 'plan' ? c.plan.each : c.price;
  return (
    <>
      <div className="bk-step-title">Confirm &amp; <em>pay</em></div>
      <div className="bk-charge">
        <div className="bk-charge-label">{c.title}<div className="bcl-sub">{plan === 'plan' ? `${c.plan.count} × ${c.currency}${c.plan.each}/mo` : 'One-off'} · <span style={{color:'var(--royale-green)'}}>no booking fees</span></div></div>
        <div className="bk-charge-amt">{c.currency}{today}{plan === 'plan' && <span style={{ fontSize: 13, color: 'var(--sand-500)', fontWeight: 400 }}> today</span>}</div>
      </div>
      <div className="bk-policy">
        <div className="bk-policy-row"><CIco.infinity /><span><strong>Lifetime access</strong> · learn at your own pace</span></div>
        <div className="bk-policy-row"><CIco.check /><span>14-day refund if it isn't right for you</span></div>
      </div>
      <div className="bk-promo">
        <button className="bk-promo-toggle"><CIco.check />Add a gift card or discount code</button>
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
      <div className="bk-secure"><CIco.lock />Encrypted · you confirm payment yourself.</div>
    </>
  );
}

// ─── STEP · start learning ───
function CoDone() {
  const c = window.BK_COURSE;
  return (
    <div className="bk-confirm">
      <div className="bk-confirm-mark"><CIco.check /></div>
      <h3>It's <em>yours</em></h3>
      <div className="bk-confirm-sub">Begin whenever you're ready — there's no clock.</div>
      <div className="bk-recap">
        <div className="bk-recap-row"><span className="bk-recap-ico"><img src={c.practitioner.portrait} alt="" /></span><div><div className="bk-recap-label">Guided by</div><div className="bk-recap-val">{c.practitioner.name}</div></div></div>
        <div className="bk-recap-row"><span className="bk-recap-ico"><CIco.infinity /></span><div><div className="bk-recap-label">Access</div><div className="bk-recap-val">{c.access}</div></div></div>
      </div>
      <button className="bk-btn bk-btn-full" style={{ marginBottom: 14 }}><CIco.play />Start Week 1, Lesson 1</button>
      <div className="bk-lands">
        <div className="bk-lands-head">Where this now lives</div>
        <div className="bk-land"><CIco.play2 /><span>In <strong>Practice</strong> — your courses &amp; progress</span></div>
        <div className="bk-land"><CIco.home /><span>In <strong>Today</strong> — a gentle nudge to continue</span></div>
      </div>
    </div>
  );
}

function CourseBooking({ viewport = 'desktop', step = 'overview', initPlan = 'once' }) {
  const isMobile = viewport === 'mobile';
  const [cur, setCur] = useCoS(step);
  const [plan, setPlan] = useCoS(initPlan);

  const next = () => setCur(c => c === 'overview' ? 'billing' : c === 'billing' ? 'pay' : 'done');
  const back = () => setCur(c => c === 'done' ? 'pay' : c === 'pay' ? 'billing' : 'overview');
  const c = window.BK_COURSE;

  const footer = (() => {
    if (cur === 'done') return <div className="bk-foot"><button className="bk-btn bk-btn-full"><CIco.play />Start learning</button></div>;
    if (cur === 'overview') return (
      <div className="bk-foot"><div className="bk-foot-row">
        <div className="bk-foot-summary"><div className="bfs-line">From</div><div className="bfs-strong">{c.currency}{c.price} · or {c.currency}{c.plan.each}/mo</div></div>
        <button className="bk-btn" onClick={next}>Enrol<CIco.arrR /></button>
      </div></div>
    );
    if (cur === 'billing') return (
      <div className="bk-foot"><div className="bk-foot-row">
        <div className="bk-foot-summary"><div className="bfs-line">{plan === 'plan' ? `${c.plan.count} × ${c.currency}${c.plan.each}/mo` : 'One payment'}</div><div className="bfs-strong">{c.currency}{plan === 'plan' ? c.plan.each : c.price}{plan === 'plan' ? ' today' : ''}</div></div>
        <button className="bk-btn" onClick={next}>Continue<CIco.arrR /></button>
      </div></div>
    );
    return <div className="bk-foot"><button className="bk-btn bk-btn-full" onClick={next}><CIco.lock />Pay {c.currency}{plan === 'plan' ? c.plan.each : c.price} &amp; begin</button></div>;
  })();

  return (
    <div className={"bk-host" + (isMobile ? ' is-mobile' : '')}>
      <CoBackdrop />
      <div className="bk-scrim" />
      <div className="bk-commit">
        <div className="bk-sheet">
          <CoHead onClose={() => {}} />
          {cur !== 'done' && <CoStepBar current={cur} />}
          <div className="bk-body">
            {cur !== 'overview' && cur !== 'done' && <button className="bk-back" onClick={back}><CIco.back />Back</button>}
            {cur === 'overview' && <CoOverview />}
            {cur === 'billing' && <CoBilling plan={plan} setPlan={setPlan} />}
            {cur === 'pay' && <CoPay plan={plan} />}
            {cur === 'done' && <CoDone />}
          </div>
          {footer}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CourseBooking });
