/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Booking · Workshop flow (Flow A, group + gate)
// Reuses KIco-equivalent icons inline. Two modes:
//   open  → seats → details & consent → payment → confirmation
//   gated → seats → application → request to join → pending
// Shares .bk-host chrome with the Session flow's CSS.
// ════════════════════════════════════════════════════════════

const { useState: useWkS } = React;

const WIco = {
  close:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  check:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  plus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  minus:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M5 12h14"/></svg>,
  lock:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  shield: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/></svg>,
  pin:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  cal:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  users:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
  home:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  bag:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  msg:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-1.2 4.3 8.6 8.6 0 0 1-7.4 4.2 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3 8.6 8.6 0 0 1 4.2-7.4A8.4 8.4 0 0 1 11.5 2a8.6 8.6 0 0 1 8.5 8.5z"/></svg>,
  spark:  (p={}) => <svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};

function WkBackdrop() {
  const w = window.BK_WORKSHOP;
  return (
    <div className="bk-backdrop">
      <div className="bk-backdrop-inner">
        <div className="bk-bd-img"><img src={w.cover} alt="" /></div>
        <div className="bk-bd-body">
          <div className="bk-bd-kind">{w.kind} · {w.duration}</div>
          <div className="bk-bd-title">{w.title}</div>
          <div className="bk-bd-prac"><img src={w.practitioner.portrait} alt="" /><span>with {w.practitioner.name} · {w.practitioner.place}</span></div>
          <div className="bk-bd-price">{w.currency}{w.price} <span style={{ fontSize: 14, color: 'var(--ink-700)' }}>/ seat</span></div>
        </div>
      </div>
    </div>
  );
}

function WkHead({ onClose }) {
  const w = window.BK_WORKSHOP;
  return (
    <div className="bk-sheet-head">
      <div className="bsh-img"><img src={w.cover} alt="" /></div>
      <div className="bsh-info">
        <div className="bsh-title">{w.title}</div>
        <div className="bsh-meta"><img src={w.practitioner.portrait} alt="" />{w.practitioner.name} · {w.currency}{w.price}/seat</div>
      </div>
      <button className="bsh-close" onClick={onClose}><WIco.close /></button>
    </div>
  );
}

function WkStepBar({ current, gated }) {
  const steps = gated
    ? [ { id: 'seats', label: 'Seats' }, { id: 'apply', label: 'Apply' }, { id: 'done', label: 'Sent' } ]
    : [ { id: 'seats', label: 'Seats' }, { id: 'details', label: 'Details' }, { id: 'pay', label: 'Payment' }, { id: 'done', label: 'Done' } ];
  const idx = steps.findIndex(s => s.id === current);
  return (
    <div className="bk-steps">
      {steps.map((s, i) => (
        <React.Fragment key={s.id}>
          <div className={"bk-step" + (i === idx ? ' on' : i < idx ? ' done' : '')}>
            <span className="bk-step-dot">{i < idx ? <WIco.check /> : i + 1}</span>
            <span className="bk-step-label">{s.label}</span>
          </div>
          {i < steps.length - 1 && <span className="bk-step-line" />}
        </React.Fragment>
      ))}
    </div>
  );
}

// ─── STEP · seats (date + scarcity + stepper) ───
function SeatsStep({ qty, setQty, gated }) {
  const w = window.BK_WORKSHOP;
  const pct = Math.round((w.seatsTotal - w.seatsLeft) / w.seatsTotal * 100);
  return (
    <>
      {gated && <div className="wk-gate-banner"><WIco.shield />Application required</div>}
      <div className="bk-step-title">Hold your <em>place</em></div>
      <div className="wk-datecard">
        <div className="wk-date-cal"><span className="wdc-m">{w.date.month.slice(0,3)}</span><span className="wdc-d">{w.date.d}</span></div>
        <div className="wk-date-info">
          <div className="wdi-when">{w.date.dow} · {w.date.time}</div>
          <div className="wdi-meta">{w.duration} · {w.date.tz}</div>
          <div className="wdi-format">{w.format}</div>
        </div>
      </div>
      <div className="wk-seats">
        <div className="wk-seats-row">
          <span className="wk-seats-left"><em>{w.seatsLeft} seats</em> left</span>
          <span className="wk-seats-total">of {w.seatsTotal}</span>
        </div>
        <div className="wk-meter"><div className="wk-meter-fill" style={{ width: pct + '%' }} /></div>
      </div>
      <div className="wk-qty-label">How many seats?</div>
      <div className="wk-qty">
        <div className="wk-qty-ctl">
          <button onClick={() => setQty(q => Math.max(1, q - 1))} disabled={qty <= 1}><WIco.minus /></button>
          <span>{qty}</span>
          <button onClick={() => setQty(q => Math.min(w.maxPerOrder, w.seatsLeft, q + 1))} disabled={qty >= Math.min(w.maxPerOrder, w.seatsLeft)}><WIco.plus /></button>
        </div>
        <span className="wk-qty-hint">Up to {w.maxPerOrder} per booking · bring a friend</span>
      </div>
    </>
  );
}

// ─── STEP · application (gated) ───
function ApplyStep({ exp, setExp, consents, toggleConsent }) {
  const g = window.BK_WORKSHOP.gate;
  return (
    <>
      <div className="bk-step-title">A few <em>words for Imogen</em></div>
      <div className="wk-gate-note"><WIco.msg /><span>{g.note}</span></div>
      <div className="bk-field">
        <div className="bk-field-label">{g.questions[0].label}</div>
        <div className="bk-chips">
          {g.questions[0].chips.map(c => (
            <button key={c} className={"bk-chip" + (exp === c ? ' on' : '')} onClick={() => setExp(exp === c ? null : c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="bk-field">
        <div className="bk-field-label">{g.questions[1].label}</div>
        <textarea className="bk-textarea" placeholder={g.questions[1].placeholder} />
      </div>
      <div className="bk-consent">
        <div className="bk-consent-head">Before you apply</div>
        {window.BK_CONSENT.map(c => (
          <div key={c.id} className={"bk-check" + (consents[c.id] ? ' on' : '')} onClick={() => toggleConsent(c.id)}>
            <span className="bk-check-box"><WIco.check /></span>
            <span className="bk-check-text">{c.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── STEP · details & consent (open mode) ───
function WkDetailsStep({ consents, toggleConsent }) {
  return (
    <>
      <div className="bk-step-title">A little <em>before we gather</em></div>
      <div className="bk-step-sub">Optional — but it helps Imogen welcome you by name.</div>
      <div className="bk-field">
        <div className="bk-field-label">Anything you'd like Imogen to know?</div>
        <textarea className="bk-textarea" placeholder="First sound circle, celebrating something, an injury to mind — whatever feels true." />
      </div>
      <div className="bk-consent">
        <div className="bk-consent-head">Before you book</div>
        {window.BK_CONSENT.map(c => (
          <div key={c.id} className={"bk-check" + (consents[c.id] ? ' on' : '')} onClick={() => toggleConsent(c.id)}>
            <span className="bk-check-box"><WIco.check /></span>
            <span className="bk-check-text">{c.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── STEP · payment ───
function WkPayStep({ qty }) {
  const w = window.BK_WORKSHOP;
  const total = w.price * qty;
  return (
    <>
      <div className="bk-step-title">Confirm &amp; <em>pay</em></div>
      <div className="bk-charge">
        <div className="bk-charge-label">{w.title} · {qty} {qty > 1 ? 'seats' : 'seat'}<div className="bcl-sub">{w.currency}{w.price} × {qty} · <span style={{color:'var(--royale-green)'}}>no booking fees</span></div></div>
        <div className="bk-charge-amt">{w.currency}{total}</div>
      </div>
      <div className="bk-hold"><WIco.lock /><span>Your {qty > 1 ? 'seats are' : 'seat is'} held for <strong>09:42</strong></span></div>
      <div className="bk-policy">
        <div className="bk-policy-row"><WIco.cal /><span>Free to <strong>cancel up to 48h</strong> before · seats transferable</span></div>
      </div>
      <div className="bk-express">
        <button className="bk-xpay apple"><svg viewBox="0 0 16 20" fill="currentColor"><path d="M13.3 10.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.6.6 1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3 0 0-2-.8-2-3.1zM11.4 4.8c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z"/></svg>Pay</button>
        <div className="bk-xpay-row">
          <button className="bk-xpay google"><svg viewBox="0 0 20 20"><path fill="#4285F4" d="M19.6 10.2c0-.7-.1-1.4-.2-2H10v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M10 20c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H1.1v2.6A10 10 0 0 0 10 20z"/><path fill="#FBBC04" d="M4.4 11.9a6 6 0 0 1 0-3.8V5.5H1.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M10 4c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 1.1 5.5l3.3 2.6C5.2 5.7 7.4 4 10 4z"/></svg>Pay</button>
          <button className="bk-xpay paypal"><svg viewBox="0 0 24 20" fill="currentColor"><path d="M8.3 18.5l.4-2.4h-3l2-12.6h5.6c2.4 0 4 .6 4.7 1.7.6 1 .6 2 .3 3.4v.2c-.6 3-2.6 4.6-5.9 4.6H9.8l-.6 5.1H8.3zm4-12.4l-.7 4.3h1.3c1.5 0 2.6-.7 2.9-2.3.2-1.3-.5-2-1.9-2h-1.6z"/></svg></button>
        </div>
      </div>
      <div className="bk-or">or pay by card</div>
      <div className="bk-pay-field">
        <div className="bk-pay-label">Card number</div>
        <input className="bk-input" placeholder="1234 5678 9012 3456" />
      </div>
      <div className="bk-pay-row">
        <div className="bk-pay-field" style={{ marginBottom: 0 }}><div className="bk-pay-label">Expiry</div><input className="bk-input" placeholder="MM / YY" /></div>
        <div className="bk-pay-field" style={{ marginBottom: 0 }}><div className="bk-pay-label">CVC</div><input className="bk-input" placeholder="123" /></div>
      </div>
      <div className="bk-secure"><WIco.lock />Encrypted · you confirm payment yourself.</div>
    </>
  );
}

// ─── confirmation (open) ───
function WkConfirm({ qty }) {
  const w = window.BK_WORKSHOP;
  return (
    <div className="bk-confirm">
      <div className="bk-confirm-mark"><WIco.check /></div>
      <h3>Your seat{qty > 1 ? 's are' : ' is'} <em>held</em></h3>
      <div className="bk-confirm-sub">See you on the {w.date.d}th — Imogen will send the studio details.</div>
      <div className="bk-recap">
        <div className="bk-recap-row"><span className="bk-recap-ico"><WIco.cal /></span><div><div className="bk-recap-label">When</div><div className="bk-recap-val">{w.date.dow} {w.date.d} {w.date.month} · {w.date.time}</div></div></div>
        <div className="bk-recap-row"><span className="bk-recap-ico"><WIco.users /></span><div><div className="bk-recap-label">Seats</div><div className="bk-recap-val">{qty} · {w.currency}{w.price * qty} paid</div></div></div>
        <div className="bk-recap-row"><span className="bk-recap-ico"><WIco.pin /></span><div><div className="bk-recap-label">Where</div><div className="bk-recap-val">{w.format}</div></div></div>
      </div>
      <button className="bk-addcal"><WIco.cal />Add to calendar</button>
      <div className="bk-lands">
        <div className="bk-lands-head">Where this now lives</div>
        <div className="bk-land"><WIco.home /><span>In <strong>Today</strong> — as the {w.date.dow} gathering nears</span></div>
        <div className="bk-land"><WIco.bag /><span>In <strong>You · Bookings</strong> — tickets &amp; details</span></div>
      </div>
    </div>
  );
}

// ─── pending (gated, after applying) ───
function WkPending() {
  const w = window.BK_WORKSHOP;
  return (
    <div className="wk-pending">
      <div className="wk-pending-mark"><WIco.spark /></div>
      <h3>Your request is <em>with Imogen</em></h3>
      <div className="wk-pending-sub">She personally reviews each one — you'll hear back within a day. No payment until she says yes.</div>
      <div className="wk-pending-steps">
        <div className="wk-pstep on"><span className="wk-pstep-n"><WIco.check /></span><span><strong>Request sent</strong> · just now</span></div>
        <div className="wk-pstep"><span className="wk-pstep-n">2</span><span>Imogen reviews — <strong>within 24h</strong></span></div>
        <div className="wk-pstep"><span className="wk-pstep-n">3</span><span>If yes, you'll get a link to <strong>pay &amp; confirm</strong> your seat</span></div>
      </div>
    </div>
  );
}

// ─── the flow ───
function WorkshopBooking({ viewport = 'desktop', mode = 'open', step = 'seats', soldout = false }) {
  const isMobile = viewport === 'mobile';
  const gated = mode === 'gated';
  const [cur, setCur] = useWkS(step);
  const [qty, setQty] = useWkS(2);
  const [exp, setExp] = useWkS(step === 'done' ? 'A few times' : null);
  const [consents, setConsents] = useWkS(step === 'pay' || step === 'done' ? { care: true, record: true } : {});
  const toggleConsent = (id) => setConsents(c => ({ ...c, [id]: !c[id] }));
  const w = window.BK_WORKSHOP;
  const consentOk = window.BK_CONSENT.every(c => consents[c.id]);

  const nextOpen = () => setCur(c => c === 'seats' ? 'details' : c === 'details' ? 'pay' : 'done');
  const nextGated = () => setCur(c => c === 'seats' ? 'apply' : 'done');
  const back = () => {
    if (gated) setCur(c => c === 'apply' ? 'seats' : 'apply');
    else setCur(c => c === 'pay' ? 'details' : c === 'details' ? 'seats' : 'seats');
  };

  const footer = (() => {
    if (cur === 'done') return <div className="bk-foot"><button className="bk-btn bk-btn-full">Back to {w.title}<WIco.arrR /></button></div>;
    if (cur === 'seats') return (
      <div className="bk-foot"><div className="bk-foot-row">
        <div className="bk-foot-summary"><div className="bfs-line">{qty} {qty>1?'seats':'seat'} · {gated ? 'pay if accepted' : 'total'}</div><div className="bfs-strong">{w.currency}{w.price * qty}</div></div>
        <button className="bk-btn" onClick={gated ? nextGated : nextOpen}>{gated ? 'Continue' : 'Continue'}<WIco.arrR /></button>
      </div></div>
    );
    if (cur === 'apply') return (
      <div className="bk-foot"><button className="bk-btn bk-btn-full" disabled={!consentOk} onClick={nextGated}><WIco.spark />Request to join</button></div>
    );
    if (cur === 'details') return (
      <div className="bk-foot"><div className="bk-foot-row">
        <div className="bk-foot-summary"><div className="bfs-line">{consentOk ? 'Ready' : 'Acknowledge both to continue'}</div></div>
        <button className="bk-btn" disabled={!consentOk} onClick={nextOpen}>Continue<WIco.arrR /></button>
      </div></div>
    );
    return <div className="bk-foot"><button className="bk-btn bk-btn-full" onClick={nextOpen}><WIco.lock />Pay {w.currency}{w.price * qty} &amp; confirm</button></div>;
  })();

  return (
    <div className={"bk-host" + (isMobile ? ' is-mobile' : '')}>
      <WkBackdrop />
      <div className="bk-scrim" />
      <div className="bk-commit">
        <div className="bk-sheet">
          <WkHead onClose={() => {}} />
          {!soldout && cur !== 'done' && <WkStepBar current={cur} gated={gated} />}
          <div className="bk-body">
            {soldout ? (
              <div className="bk-waitlist">
                <div className="wk-soldtag">Sold out</div>
                <div className="bk-waitlist-ico"><WIco.users /></div>
                <h3>This gathering is full</h3>
                <p>All {w.seatsTotal} seats are taken. Join the waitlist — if a place frees up, you're first in line.</p>
                <button className="bk-btn bk-btn-full">Join the waitlist</button>
              </div>
            ) : (
              <>
                {cur !== 'seats' && cur !== 'done' && <button className="bk-back" onClick={back}><WIco.back />Back</button>}
                {cur === 'seats' && <SeatsStep qty={qty} setQty={setQty} gated={gated} />}
                {cur === 'apply' && <ApplyStep exp={exp} setExp={setExp} consents={consents} toggleConsent={toggleConsent} />}
                {cur === 'details' && <WkDetailsStep consents={consents} toggleConsent={toggleConsent} />}
                {cur === 'pay' && <WkPayStep qty={qty} />}
                {cur === 'done' && (gated ? <WkPending /> : <WkConfirm qty={qty} />)}
              </>
            )}
          </div>
          {!soldout && footer}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { WorkshopBooking });
