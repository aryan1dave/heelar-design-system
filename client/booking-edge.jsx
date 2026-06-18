/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Booking & discovery EDGE STATES (V1 use-case matrix)
// Extends the booking sheet + booking-card + find-empty anatomy.
// Nothing invented — every state reuses booking.css / booking-edge.css
// classes that echo the existing sheet, card, and banner patterns.
// Amber (never red) for every caution; no dead ends; no surprise fees.
// ════════════════════════════════════════════════════════════

const EIco = {
  warn:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  check: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 13l4 4L19 7"/></svg>,
  clock: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  lock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  doc:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>,
  pin:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  bell:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  search:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>,
  gift:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9M12 8S11 3 8.5 3 6 6 8.5 6 12 8 12 8zm0 0s1-5 3.5-5S18 6 15.5 6 12 8 12 8z"/></svg>,
  star:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2c.4 3.6 1.8 5 5.4 5.4C13.8 7.8 12.4 9.2 12 12.8c-.4-3.6-1.8-5-5.4-5.4C10.2 7 11.6 5.6 12 2z"/></svg>,
  arrow: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  cal:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/></svg>,
};

// ─────────────────────────────────────────────────────────────
// 1 · POLICY-CONSEQUENCE PREVIEW (cancel / reschedule)
//     The refund tier ladder rendered as a quiet timeline, the
//     active rung marked. Same honesty for reschedule.
// ─────────────────────────────────────────────────────────────
function PolicyPreview({ mode = 'cancel' }) {
  const tiers = [
    { t: 'Now → Thu 14:00', label: 'Free — full refund', refund: 'full', active: true, note: 'You’re here · 2 days before' },
    { t: 'Thu 14:00 → Fri 08:00', label: 'Half refund', refund: 'half' },
    { t: 'After Fri 08:00', label: 'No refund', refund: 'none' },
  ];
  return (
    <div className="bk-policyprev">
      <div className="bk-step-title">{mode === 'cancel' ? <>If you cancel <em>now</em></> : <>If you reschedule <em>now</em></>}</div>
      <div className="bk-step-sub">{mode === 'cancel' ? 'Exactly what this moment costs — no surprises, ever.' : 'Moving your time follows the same honest ladder — here’s where you stand.'}</div>
      <div className="bk-tierline">
        {tiers.map((x, i) => (
          <div key={i} className={"bk-tier" + (x.active ? ' on' : '')}>
            <span className={"bk-tier-rung r-" + x.refund}>{x.active && <EIco.check />}</span>
            <span className="bk-tier-body">
              <span className="bk-tier-when">{x.t}</span>
              <span className="bk-tier-label">{x.label}</span>
              {x.note && <span className="bk-tier-note">{x.note}</span>}
            </span>
            <span className="bk-tier-amt">{x.refund === 'full' ? '£85' : x.refund === 'half' ? '£42.50' : '£0'}</span>
          </div>
        ))}
      </div>
      <div className="bk-nofee" style={{ marginTop: 14 }}><EIco.lock />No surprise fees — you only ever see this before you confirm.</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 2 · SOLD-OUT DURING CHECKOUT — it filled while you paid.
// ─────────────────────────────────────────────────────────────
function SoldOutMidCheckout() {
  return (
    <div className="bk-taken">
      <div className="bk-taken-note">
        <EIco.warn />
        <div>
          <div className="btn-title">This just filled — nothing was charged</div>
          <div className="btn-text">The last seat went a moment before your payment. Your card was not touched. You can join the waitlist — you’d be next in line.</div>
        </div>
      </div>
      <div className="bk-wl-pos">
        <div className="bk-wl-pos-n">2nd</div>
        <div><div className="bk-wl-pos-l">your place on the waitlist</div><div className="bk-wl-pos-s">We’ll hold a spot and write the moment one opens — no charge until you confirm.</div></div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3 · PRICE CHANGED AT CHECKOUT — re-confirm, never silent.
// ─────────────────────────────────────────────────────────────
function PriceChanged() {
  return (
    <div className="bk-edge-body">
      <div className="bk-amber-note">
        <EIco.warn />
        <div>
          <div className="btn-title">The price has updated</div>
          <div className="btn-text">It’s now <strong>£45</strong> — it was £40 when you opened this. We’d never charge the new amount without showing you first.</div>
        </div>
      </div>
      <div className="bk-charge" style={{ marginTop: 16 }}>
        <div className="bk-charge-label">Singing-bowl gathering<div className="bcl-sub" style={{ textDecoration: 'line-through', opacity: .6 }}>£40 when you opened</div></div>
        <div className="bk-charge-amt">£45</div>
      </div>
      <div className="bk-curhint"><EIco.clock />Priced in Imogen’s currency · <strong>£45 · approx €53</strong> — a guide, not a promise.</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 9 · 3DS RETURN-FAILURE — authentication didn't complete.
// ─────────────────────────────────────────────────────────────
function AuthFailed() {
  return (
    <div className="bk-edge-body">
      <div className="bk-amber-note">
        <EIco.lock />
        <div>
          <div className="btn-title">Authentication didn’t complete</div>
          <div className="btn-text">Your bank’s check didn’t finish — and <strong>nothing was charged</strong>. This happens sometimes. Try again, or use a different card.</div>
        </div>
      </div>
      <div className="bk-guard"><EIco.check />The button locks on the first tap, so you can never be charged twice.</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 10 · OVERLAP SOFT-WARNING — book anyway, eyes open.
// ─────────────────────────────────────────────────────────────
function OverlapWarning() {
  return (
    <div className="bk-edge-body">
      <div className="bk-amber-note">
        <EIco.clock />
        <div>
          <div className="btn-title">This overlaps another booking</div>
          <div className="btn-text">You already have <strong>5:00pm with Daniel</strong> — somatic session — at the same time. You can still book this if you mean to.</div>
        </div>
      </div>
      <div className="bk-overlap-pair">
        <div className="bk-overlap-card existing"><span className="boc-tag">Already booked</span><span className="boc-t">Somatic session · Daniel</span><span className="boc-time">Thu · 5:00–6:00pm</span></div>
        <div className="bk-overlap-card new"><span className="boc-tag">Booking now</span><span className="boc-t">Singing-bowl gathering</span><span className="boc-time">Thu · 5:00–6:30pm</span></div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 11 · GRANT / SCHOLARSHIP — a place held, gifted. No fanfare.
//     Replaces the price block on the journey detail.
// ─────────────────────────────────────────────────────────────
function GrantBlock() {
  return (
    <div className="bk-grant">
      <div className="bk-grant-mark"><EIco.star /></div>
      <div className="bk-grant-head">A place is held for you</div>
      <div className="bk-grant-sub">After the Noise · a 12-week journey with Mara. Your place is gifted — there’s nothing to pay. Complete enrolment whenever you’re ready.</div>
      <div className="bk-grant-row"><EIco.check />Mara has welcomed you into the June cohort</div>
      <div className="bk-grant-row"><EIco.check />Starts Monday 17 June · 8 in the cohort</div>
      <button className="bk-btn bk-btn-full" style={{ marginTop: 16 }}>Complete enrolment</button>
      <div className="bk-grant-foot">Held with care · the same place, the same welcome as everyone.</div>
    </div>
  );
}

Object.assign(window, {
  BkPolicyPreview: PolicyPreview,
  BkSoldOutMidCheckout: SoldOutMidCheckout,
  BkPriceChanged: PriceChanged,
  BkAuthFailed: AuthFailed,
  BkOverlapWarning: OverlapWarning,
  BkGrantBlock: GrantBlock,
});
