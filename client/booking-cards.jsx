/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Booking-status CARDS + Find empty-state (edge states)
// These live on You · Bookings (status cards) and Find (zero-results).
// Card anatomy echoes the existing booking-confirmation card; the
// Find state extends the search empty-state. Amber never red.
// ════════════════════════════════════════════════════════════

const CIco = {
  check: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 13l4 4L19 7"/></svg>,
  clock: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  doc:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>,
  shield:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/></svg>,
  pin:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  mail:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  bell:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  search:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>,
  arrow: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  heart: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>,
};

// status pill colours by state
const pill = (tone) => tone === 'wait' ? { bg: '#FEF3E2', fg: '#B45309' }
  : tone === 'ok' ? { bg: 'var(--green-50)', fg: 'var(--royale-green)' }
  : tone === 'soft' ? { bg: 'var(--sand-150)', fg: 'var(--ink-700)' }
  : { bg: 'var(--sand-150)', fg: 'var(--ink-700)' };

function StatusCard({ accent, cover, kind, title, who, pillText, pillTone, children, foot }) {
  const p = pill(pillTone);
  return (
    <div className="bk-bcard" style={{ '--card-accent': accent }}>
      <div className="bk-bcard-top">
        <div className="bk-bcard-img"><img src={cover} alt="" /></div>
        <div className="bk-bcard-info">
          <div className="bk-bcard-kind">{kind}</div>
          <div className="bk-bcard-title">{title}</div>
          <div className="bk-bcard-who">{who}</div>
        </div>
        <span className="bk-bcard-pill" style={{ background: p.bg, color: p.fg }}>{pillText}</span>
      </div>
      <div className="bk-bcard-body">{children}</div>
      {foot && <div className="bk-bcard-foot">{foot}</div>}
    </div>
  );
}

// ─── 4 · WORKSHOP APPLICATION PIPELINE (pay-on-approval) ───
function WorkshopApplied({ stage = 'applied' }) {
  const W = window.BK_WORKSHOP;
  if (stage === 'approved') return (
    <StatusCard accent="var(--accent-workshop)" cover={W.cover} kind="Workshop · application" title={W.title} who={`with ${W.practitioner.name} · ${W.date.dow} ${W.date.d} ${W.date.month}`}
      pillText="A place is yours" pillTone="ok"
      foot={<button className="bk-btn bk-btn-full">Complete payment · £45</button>}>
      <div className="bk-card-line ok"><CIco.check />Imogen approved your application — a seat is held.</div>
      <div className="bk-hold" style={{ marginTop: 4 }}><CIco.clock /><span>Held for you until <strong>48 hours</strong> from now — complete payment to confirm. After that the seat opens to the next applicant.</span></div>
      <div className="bk-card-note">Nothing was charged while you waited — payment only happens now, with your say-so.</div>
    </StatusCard>
  );
  if (stage === 'declined') return (
    <StatusCard accent="var(--accent-workshop)" cover={W.cover} kind="Workshop · application" title={W.title} who={`with ${W.practitioner.name}`}
      pillText="Not this time" pillTone="soft"
      foot={<button className="bk-btn bk-btn-ghost bk-btn-full">Explore similar workshops</button>}>
      <div className="bk-card-line"><span className="bk-card-quote">“This one isn’t the right fit just yet — but I’d love to sit with you another time. Keep an eye out for my beginner’s circle.”</span><span className="bk-card-quote-by">— Imogen</span></div>
      <div className="bk-card-note">No charge was ever made. These felt like gentler places to begin:</div>
    </StatusCard>
  );
  return (
    <StatusCard accent="var(--accent-workshop)" cover={W.cover} kind="Workshop · application" title={W.title} who={`with ${W.practitioner.name} · ${W.date.dow} ${W.date.d} ${W.date.month}`}
      pillText="Applied" pillTone="wait"
      foot={<button className="bk-btn bk-btn-ghost bk-btn-full">Withdraw application</button>}>
      <div className="bk-card-line"><CIco.clock />Maya reviews applications personally — you’ll hear within <strong>3 days</strong>.</div>
      <div className="bk-card-note">Nothing is charged unless she approves and you choose to confirm.</div>
    </StatusCard>
  );
}

// ─── 5 · CIRCLE REQUEST-MODE ───
function CircleRequest({ stage = 'requested' }) {
  const C = window.BK_CIRCLE;
  if (stage === 'welcomed') return (
    <StatusCard accent="var(--accent-circle)" cover={C.cover} kind="Circle · membership" title={C.title} who={`held by ${C.practitioner.name}`}
      pillText="Welcomed" pillTone="ok"
      foot={<button className="bk-btn bk-btn-full">Open the circle</button>}>
      <div className="bk-card-line ok"><CIco.heart />Nadia has welcomed you — your membership starts now.</div>
      <div className="bk-card-note">Next sitting {C.nextMeeting} · £{C.price}/month, cancel any time.</div>
    </StatusCard>
  );
  if (stage === 'declined') return (
    <StatusCard accent="var(--accent-circle)" cover={C.cover} kind="Circle · membership" title={C.title} who={`held by ${C.practitioner.name}`}
      pillText="Not this circle" pillTone="soft"
      foot={<button className="bk-btn bk-btn-ghost bk-btn-full">Other circles you might love</button>}>
      <div className="bk-card-line"><span className="bk-card-quote">“This circle’s found its rhythm together, so I’m holding it as it is for now. I’d genuinely love to welcome you when a place opens.”</span><span className="bk-card-quote-by">— Nadia</span></div>
      <div className="bk-card-note">Nothing was charged. A few circles with room right now:</div>
    </StatusCard>
  );
  return (
    <StatusCard accent="var(--accent-circle)" cover={C.cover} kind="Circle · membership" title={C.title} who={`held by ${C.practitioner.name}`}
      pillText="Requested" pillTone="wait"
      foot={<button className="bk-btn bk-btn-ghost bk-btn-full">Withdraw request</button>}>
      <div className="bk-card-line"><CIco.clock />Nadia welcomes new members herself — you’ll hear soon.</div>
      <div className="bk-card-note">Billing only begins once you’re welcomed in.</div>
    </StatusCard>
  );
}

// ─── 6 · INTAKE / CONSENT GATE (pre-session checklist) ───
function IntakeGate({ urgent = false }) {
  const S = window.BK_SESSION;
  return (
    <StatusCard accent="var(--royale-green)" cover={S.cover} kind="Session · 1:1" title={S.title} who="with Luna Vargas · Thursday 10:00"
      pillText="Confirmed" pillTone="ok">
      <div className={"bk-gate" + (urgent ? ' urgent' : '')}>
        <div className="bk-gate-head">
          <span className="bk-gate-h-t">Before your first session: 2 things</span>
          <span className="bk-gate-h-s">{urgent ? 'Your session is tomorrow — these help Luna meet you well.' : 'Complete these any time before Thursday — never a rush.'}</span>
        </div>
        <button className="bk-gate-item">
          <span className="bk-gate-ico"><CIco.doc /></span>
          <span className="bk-gate-mid"><span className="bk-gate-t">A short intake</span><span className="bk-gate-s">A sentence on what brings you — Luna reads it first.</span></span>
          <span className={"bk-gate-chip" + (urgent ? ' amber' : '')}>{urgent ? 'Soon' : 'Open'}</span>
        </button>
        <button className="bk-gate-item">
          <span className="bk-gate-ico"><CIco.shield /></span>
          <span className="bk-gate-mid"><span className="bk-gate-t">Consent to care</span><span className="bk-gate-s">Two gentle agreements about how you’ll work together.</span></span>
          <span className={"bk-gate-chip" + (urgent ? ' amber' : '')}>{urgent ? 'Soon' : 'Open'}</span>
        </button>
        <div className="bk-gate-foot">{urgent
          ? <><CIco.clock />These aren’t blocking your session — but they help. A minute is plenty.</>
          : <>You can join Thursday either way — these just make the first meeting softer.</>}</div>
      </div>
    </StatusCard>
  );
}

// ─── 7 · IN-PERSON VENUE STATES ───
function VenueCard({ stage = 'pre' }) {
  const W = window.BK_WORKSHOP;
  if (stage === 'post') return (
    <StatusCard accent="var(--accent-workshop)" cover={W.cover} kind="Workshop · in person" title={W.title} who={`with ${W.practitioner.name} · ${W.date.dow} ${W.date.d} ${W.date.month}`}
      pillText="Confirmed" pillTone="ok">
      <div className="bk-venue">
        <div className="bk-venue-map"><CIco.pin /></div>
        <div className="bk-venue-body">
          <div className="bk-venue-name">Kreuzberg studio</div>
          <div className="bk-venue-addr">Oranienstraße 12, 10999 Berlin</div>
          <div className="bk-venue-host">Knock at the green door · Imogen will meet you</div>
        </div>
      </div>
      <div className="bk-card-line"><CIco.mail />Directions arrive by email Wednesday, the day before.</div>
    </StatusCard>
  );
  return (
    <StatusCard accent="var(--accent-workshop)" cover={W.cover} kind="Workshop · in person" title={W.title} who={`with ${W.practitioner.name} · ${W.date.dow} ${W.date.d} ${W.date.month}`}
      pillText="In person" pillTone="soft">
      <div className="bk-venue pre">
        <div className="bk-venue-map soft"><CIco.pin /></div>
        <div className="bk-venue-body">
          <div className="bk-venue-name">Bristol area</div>
          <div className="bk-venue-addr">The full address is shared once your booking confirms — a small kindness to the practitioner’s space.</div>
        </div>
      </div>
    </StatusCard>
  );
}

// ─── 8 · FIND ZERO-RESULTS WITH DEMAND CAPTURE ───
function FindZeroDemand({ done = false }) {
  return (
    <div className="bk-find-empty">
      <div className="bk-find-ico"><CIco.search /></div>
      <div className="bk-find-h">Nothing for <em>‘reiki’</em> near you yet</div>
      <div className="bk-find-s">We’re still growing — the right practitioners are arriving every week. We can let you know the moment a reiki practitioner joins near Bristol.</div>
      {done ? (
        <div className="bk-find-done"><CIco.check />We’ll write the moment one joins. Thank you for your patience.</div>
      ) : (
        <button className="bk-btn bk-btn-full" style={{ maxWidth: 320 }}><CIco.bell />Tell me when reiki arrives</button>
      )}
      <div className="bk-find-alt">In the meantime, people near you are sitting with <a>breathwork</a> and <a>sound healing</a>.</div>
    </div>
  );
}

Object.assign(window, {
  BkWorkshopApplied: WorkshopApplied,
  BkCircleRequest: CircleRequest,
  BkIntakeGate: IntakeGate,
  BkVenueCard: VenueCard,
  BkFindZeroDemand: FindZeroDemand,
});
