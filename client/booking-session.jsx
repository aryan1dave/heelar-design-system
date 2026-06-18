/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Booking engine · Session flow (Flow A)
// Commit container opens over the (dimmed) detail page. Steps:
// time → intake & consent → payment → confirmation. Plus lobby
// and launch states (thin availability, fully booked/waitlist).
// ════════════════════════════════════════════════════════════

const { useState: useBkS } = React;

const KIco = {
  close:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  check:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  globe:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>,
  clock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  cal:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  card:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  lock:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  user:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.7-6 8-6s7.5 2 8 6"/></svg>,
  home:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  bag:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  plus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  bell:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
  mic:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>,
  cam:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
};

// ─── detail-page backdrop (dimmed) ───
function Backdrop() {
  const p = window.BK_PRACTITIONER, s = window.BK_SESSION;
  return (
    <div className="bk-backdrop">
      <div className="bk-backdrop-inner">
        <div className="bk-bd-img"><img src={s.cover} alt="" /></div>
        <div className="bk-bd-body">
          <div className="bk-bd-kind">{s.kind} · {s.duration}</div>
          <div className="bk-bd-title">{s.title}</div>
          <div className="bk-bd-prac"><img src={p.portrait} alt="" /><span>with {p.name} · {p.place}</span></div>
          <div className="bk-bd-price">{s.currency}{s.price}</div>
        </div>
      </div>
    </div>
  );
}

function SheetHead({ onClose }) {
  const p = window.BK_PRACTITIONER, s = window.BK_SESSION;
  return (
    <div className="bk-sheet-head">
      <div className="bsh-img"><img src={s.cover} alt="" /></div>
      <div className="bsh-info">
        <div className="bsh-title">{s.title}</div>
        <div className="bsh-meta"><img src={p.portrait} alt="" />{p.name} · {s.currency}{s.price}</div>
      </div>
      <button className="bsh-close" onClick={onClose}><KIco.close /></button>
    </div>
  );
}

const STEPS = [ { id: 'time', label: 'Time' }, { id: 'intake', label: 'Details' }, { id: 'pay', label: 'Payment' }, { id: 'done', label: 'Done' } ];
function StepBar({ current }) {
  const idx = STEPS.findIndex(s => s.id === current);
  return (
    <div className="bk-steps">
      {STEPS.map((s, i) => (
        <React.Fragment key={s.id}>
          <div className={"bk-step" + (i === idx ? ' on' : i < idx ? ' done' : '')}>
            <span className="bk-step-dot">{i < idx ? <KIco.check /> : i + 1}</span>
            <span className="bk-step-label">{s.label}</span>
          </div>
          {i < STEPS.length - 1 && <span className="bk-step-line" />}
        </React.Fragment>
      ))}
    </div>
  );
}

// ─── STEP 1 · time ───
function TimeStep({ thin, sel, setSel, dayId, setDayId }) {
  const p = window.BK_PRACTITIONER, s = window.BK_SESSION;
  const days = thin ? window.BK_DAYS_THIN : window.BK_DAYS;
  const day = days.find(d => d.id === dayId) || days[0];
  return (
    <>
      <div className="bk-step-title">When works <em>for you</em>?</div>
      <div className="bk-tz"><KIco.globe /><span>Times in <strong>{s.userTz}</strong> · Luna is in {p.place} ({p.tz})</span></div>
      <div className="bk-days">
        {days.map(d => (
          <button key={d.id} className={"bk-day" + (d.id === day.id ? ' on' : '') + (d.slots.length === 0 ? ' empty' : '')} onClick={() => setDayId(d.id)}>
            <span className="bk-day-dow">{d.dow}</span>
            <span className="bk-day-date">{d.date.split(' ')[0]}</span>
            <span className="bk-day-dot" />
          </button>
        ))}
      </div>
      {day.slots.length > 0 ? (
        <div className="bk-slots">
          {day.slots.map(t => (
            <button key={t.id} className={"bk-slot" + (sel === t.id ? ' on' : '')} onClick={() => setSel(t.id)}>
              <span className="bk-slot-user">{t.user}</span>
              <span className="bk-slot-prac">{t.prac} for Luna</span>
              <span className="bk-slot-seat">1 seat · 1:1</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="bk-empty-day">
          <div className="bed-text">No open times this day. Luna keeps her calendar small and intentional.</div>
          <button className="bk-request"><KIco.bell />Request another time</button>
        </div>
      )}
      {thin && day.slots.length > 0 && (
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <button className="bk-request"><KIco.bell />None of these work? Request a time</button>
        </div>
      )}
    </>
  );
}

// ─── STEP 2 · intake & consent ───
function IntakeStep({ focus, setFocus, consents, toggleConsent }) {
  const k = window.BK_INTAKE;
  return (
    <>
      <div className="bk-step-title">A little <em>before we meet</em></div>
      <div className="bk-step-sub">Luna reads this before your session — it helps her hold the right space.</div>
      <div className="bk-field">
        <div className="bk-field-label">{k.prompt}</div>
        <textarea className="bk-textarea" placeholder={k.placeholder} />
      </div>
      <div className="bk-field">
        <div className="bk-field-label">{k.focusLabel}</div>
        <div className="bk-chips">
          {k.focusChips.map(c => (
            <button key={c} className={"bk-chip" + (focus === c ? ' on' : '')} onClick={() => setFocus(focus === c ? null : c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="bk-consent">
        <div className="bk-consent-head">Before you book</div>
        {window.BK_CONSENT.map(c => (
          <div key={c.id} className={"bk-check" + (consents[c.id] ? ' on' : '')} onClick={() => toggleConsent(c.id)}>
            <span className="bk-check-box"><KIco.check /></span>
            <span className="bk-check-text">{c.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── STEP 3 · payment ───
function PayStep({ variant = 'default' }) {
  const s = window.BK_SESSION;
  const saved = variant === 'saved';
  const declined = variant === 'declined';
  const promo = variant === 'promo';
  const discount = promo ? 15 : 0;
  return (
    <>
      <div className="bk-step-title">Confirm &amp; <em>pay</em></div>
      <div className="bk-charge">
        <div className="bk-charge-label">{s.title} · {s.duration}<div className="bcl-sub">One-off · <span style={{color:'var(--royale-green)'}}>no booking fees</span></div></div>
        <div className="bk-charge-amt">{s.currency}{s.price}</div>
      </div>
      <div className="bk-policy">
        <div className="bk-policy-row"><KIco.cal /><span>Free to <strong>reschedule or cancel up to 24h</strong> before</span></div>
        <div className="bk-policy-row"><KIco.lock /><span>Never recorded · held only between you and Luna</span></div>
      </div>

      {/* gift / promo code */}
      <div className="bk-promo">
        {promo ? (
          <div className="bk-promo-applied"><KIco.check /><span>Gift credit <strong>WELCOME15</strong> applied</span><button className="bpa-remove">Remove</button></div>
        ) : (
          <>
            <button className="bk-promo-toggle"><KIco.plus />Add a gift card or discount code</button>
            <div className="bk-promo-open">
              <input className="bk-input" placeholder="CODE" />
              <button className="bk-promo-apply">Apply</button>
            </div>
          </>
        )}
      </div>

      {declined && (
        <div className="bk-declined"><KIco.lock /><div className="bk-declined-body"><div className="bdb-title">Your card was declined</div><div className="bdb-text">No charge was made. Check the details or try another card or Apple Pay.</div></div></div>
      )}

      {saved ? (
        <>
          <div className="bk-savedcard">
            <span className="bsc-brand">VISA</span>
            <div><div className="bsc-num">•••• •••• •••• 4242</div><div className="bsc-exp">Expires 08 / 27</div></div>
            <span className="bsc-check"><KIco.check /></span>
          </div>
          <button className="bk-addcard"><KIco.plus />Use a different card</button>
        </>
      ) : (
        <>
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
            <div className="bk-input-icon"><input className={"bk-input" + (declined ? ' is-error' : '')} placeholder="1234 5678 9012 3456" /><KIco.card /></div>
          </div>
          <div className="bk-pay-row">
            <div className="bk-pay-field" style={{ marginBottom: 0 }}><div className="bk-pay-label">Expiry</div><input className="bk-input" placeholder="MM / YY" /></div>
            <div className="bk-pay-field" style={{ marginBottom: 0 }}><div className="bk-pay-label">CVC</div><input className={"bk-input" + (declined ? ' is-error' : '')} placeholder="123" /></div>
          </div>
        </>
      )}

      {promo && (
        <div className="bk-breakdown">
          <div className="bk-bd-line"><span>Session</span><span>{s.currency}{s.price}.00</span></div>
          <div className="bk-bd-line discount"><span>Gift credit · WELCOME15</span><span>−{s.currency}{discount}.00</span></div>
          <div className="bk-bd-line total"><span>Total today</span><span>{s.currency}{s.price - discount}.00</span></div>
        </div>
      )}
      <div className="bk-secure"><KIco.lock />Encrypted · you enter and confirm payment yourself. Nothing is stored or pre-filled.</div>
    </>
  );
}

// ─── STEP 4 · confirmation ───
function ConfirmStep({ slot }) {
  const p = window.BK_PRACTITIONER, s = window.BK_SESSION;
  return (
    <div className="bk-confirm">
      <div className="bk-confirm-mark"><KIco.check /></div>
      <h3>You're <em>booked</em></h3>
      <div className="bk-confirm-sub">Luna's looking forward to meeting you.</div>
      <div className="bk-recap">
        <div className="bk-recap-row"><span className="bk-recap-ico"><img src={p.portrait} alt="" /></span><div><div className="bk-recap-label">With</div><div className="bk-recap-val">{p.name} · {p.modality}</div></div></div>
        <div className="bk-recap-row"><span className="bk-recap-ico"><KIco.cal /></span><div><div className="bk-recap-label">When</div><div className="bk-recap-val">Wed 4 Jun · {slot} {s.userTz.split('·')[1] || ''}</div></div></div>
        <div className="bk-recap-row"><span className="bk-recap-ico"><KIco.clock /></span><div><div className="bk-recap-label">What</div><div className="bk-recap-val">{s.title} · {s.duration} · online</div></div></div>
      </div>
      <button className="bk-addcal"><KIco.cal />Add to calendar</button>
      <div className="bk-lands">
        <div className="bk-lands-head">Where this now lives</div>
        <div className="bk-land"><KIco.home /><span>In <strong>Today</strong> — under "what's next"</span></div>
        <div className="bk-land"><KIco.bag /><span>In <strong>You · Bookings</strong> — to reschedule or manage</span></div>
      </div>
      <div className="bk-join-note">You'll be able to join shortly before it starts — Luna will admit you from the lobby.</div>
    </div>
  );
}

// ─── waitlist ───
function Waitlist() {
  return (
    <div className="bk-waitlist">
      <div className="bk-waitlist-ico"><KIco.bell /></div>
      <h3>Fully booked this season</h3>
      <p>Luna's 1:1 calendar is full right now. Join the waitlist and you'll be the first to know when a seat opens.</p>
      <button className="bk-btn bk-btn-full">Join the waitlist</button>
    </div>
  );
}

// ─── the flow ───
function SessionBooking({ viewport = 'desktop', step = 'time', thin = false, waitlist = false, payVariant = 'default' }) {
  const isMobile = viewport === 'mobile';
  const [cur, setCur] = useBkS(step);
  const [sel, setSel] = useBkS(step === 'time' ? null : 't4');
  const [dayId, setDayId] = useBkS('d2');
  const [focus, setFocus] = useBkS(step === 'time' ? null : 'Reconnecting with the body');
  const [consents, setConsents] = useBkS(step === 'pay' || step === 'done' ? { care: true, record: true } : {});
  const toggleConsent = (id) => setConsents(c => ({ ...c, [id]: !c[id] }));

  const days = thin ? window.BK_DAYS_THIN : window.BK_DAYS;
  const slotObj = (() => { for (const d of days) { const f = d.slots.find(t => t.id === sel); if (f) return f; } return null; })();
  const consentOk = window.BK_CONSENT.every(c => consents[c.id]);

  const next = () => setCur(c => c === 'time' ? 'intake' : c === 'intake' ? 'pay' : 'done');
  const back = () => setCur(c => c === 'done' ? 'pay' : c === 'pay' ? 'intake' : 'time');

  const footer = (() => {
    if (cur === 'done') return (
      <div className="bk-foot"><button className="bk-btn bk-btn-full">Back to {window.BK_SESSION.title} <KIco.arrR /></button></div>
    );
    if (cur === 'time') return (
      <div className="bk-foot"><div className="bk-foot-row">
        <div className="bk-foot-summary">{slotObj ? <><div className="bfs-line">Selected</div><div className="bfs-strong">{slotObj.user} · {window.BK_SESSION.userTz.split('·')[1]}</div></> : <div className="bfs-line">Pick a time to continue</div>}</div>
        <button className="bk-btn" disabled={!slotObj} onClick={next}>Continue<KIco.arrR /></button>
      </div></div>
    );
    if (cur === 'intake') return (
      <div className="bk-foot"><div className="bk-foot-row">
        <div className="bk-foot-summary"><div className="bfs-line">{consentOk ? 'Ready' : 'Please acknowledge both'}</div></div>
        <button className="bk-btn" disabled={!consentOk} onClick={next}>Continue<KIco.arrR /></button>
      </div></div>
    );
    return (
      <div className="bk-foot"><button className="bk-btn bk-btn-full" onClick={next}><KIco.lock />Pay {window.BK_SESSION.currency}{window.BK_SESSION.price} &amp; confirm</button></div>
    );
  })();

  return (
    <div className={"bk-host" + (isMobile ? ' is-mobile' : '')}>
      <Backdrop />
      <div className="bk-scrim" />
      <div className="bk-commit">
        <div className="bk-sheet">
          <SheetHead onClose={() => {}} />
          {!waitlist && cur !== 'done' && <StepBar current={cur} />}
          <div className="bk-body">
            {waitlist ? <Waitlist /> : (
              <>
                {cur !== 'time' && cur !== 'done' && <button className="bk-back" onClick={back}><KIco.back />Back</button>}
                {cur === 'time' && <TimeStep thin={thin} sel={sel} setSel={setSel} dayId={dayId} setDayId={setDayId} />}
                {cur === 'intake' && <IntakeStep focus={focus} setFocus={setFocus} consents={consents} toggleConsent={toggleConsent} />}
                {cur === 'pay' && <PayStep variant={payVariant} />}
                {cur === 'done' && <ConfirmStep slot={slotObj ? slotObj.user : '12:00'} />}
              </>
            )}
          </div>
          {!waitlist && footer}
        </div>
      </div>
    </div>
  );
}

// ─── lobby (live room waiting) ───
function SessionLobby({ viewport = 'desktop', variant = 'waiting' }) {
  const isMobile = viewport === 'mobile';
  const p = window.BK_PRACTITIONER, s = window.BK_SESSION;
  if (variant === 'noshow') {
    return (
      <div className={"bk-host" + (isMobile ? ' is-mobile' : '')}>
        <div className="bk-lobby is-noshow">
          <div className="bk-lobby-eyebrow amber"><span className="ble-dot" />Still waiting</div>
          <div className="bk-lobby-orb dim"><img src={p.portrait} alt="" /></div>
          <h2>Luna hasn’t arrived <em>yet</em></h2>
          <div className="bk-lobby-status">You’re in the right place at the right time — sometimes a practitioner is held up. We’ve let Luna know you’re here. You don’t have to keep waiting alone.</div>
          <div className="bk-noshow-actions">
            <button className="bk-noshow-btn"><KIco.clock />Wait a few more minutes</button>
            <button className="bk-noshow-btn"><KIco.arrR />Rebook for another time</button>
            <button className="bk-noshow-btn ghost">Request a full refund</button>
          </div>
          <div className="bk-noshow-refund"><KIco.bag /><span>If Luna can’t make it, you’ll get a <strong>full refund</strong> — £85.00 to your card, no need to ask twice. Nothing is charged for a session that didn’t happen.</span></div>
          <div className="bk-lobby-foot">However long you waited, that was generous of you. This wasn’t yours to fix.</div>
        </div>
      </div>
    );
  }
  return (
    <div className={"bk-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="bk-lobby">
        <div className="bk-lobby-eyebrow"><span className="ble-dot" />Waiting room</div>
        <div className="bk-lobby-orb"><img src={p.portrait} alt="" /></div>
        <h2>Your session with <em>Luna</em></h2>
        <div className="bk-lobby-status">Luna will admit you in a moment — settle in and take a breath.</div>
        <div className="bk-lobby-meta">
          <span className="blm-item"><KIco.clock />Starts 12:00 · in 4 min</span>
          <span className="blm-item"><KIco.cam />{s.duration}</span>
        </div>
        <div className="bk-lobby-controls">
          <button className="bk-lobby-ctl"><KIco.mic /></button>
          <button className="bk-lobby-ctl off"><KIco.cam /></button>
          <button className="bk-lobby-join">Join when ready<KIco.arrR /></button>
        </div>
        <div className="bk-lobby-foot">Your camera and mic are off until you join. This session is never recorded.</div>
      </div>
    </div>
  );
}

Object.assign(window, { SessionBooking, SessionLobby });
