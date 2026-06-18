/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Booking · shared flow states
// Drop-in steps the engine can show in any flow:
//   auth       — gentle sign-in folded mid-flow (before pay)
//   taken      — the 1:1 slot got booked while you decided
//   processing — the beat between Pay and Confirmed
// Render inside .bk-sheet / .bk-body. Share booking.css.
// ════════════════════════════════════════════════════════════

const SIco = {
  warn:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  apple: (p={}) => <svg viewBox="0 0 16 20" fill="currentColor" {...p}><path d="M13.3 10.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.6.6 1.7-1 2.3-2c.7-1.1 1-2.2 1-2.3 0 0-2-.8-2-3.1zM11.4 4.8c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z"/></svg>,
  google:(p={}) => <svg viewBox="0 0 20 20" {...p}><path fill="#4285F4" d="M19.6 10.2c0-.7-.1-1.4-.2-2H10v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M10 20c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H1.1v2.6A10 10 0 0 0 10 20z"/><path fill="#FBBC04" d="M4.4 11.9a6 6 0 0 1 0-3.8V5.5H1.1a10 10 0 0 0 0 9z"/><path fill="#EA4335" d="M10 4c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 1.1 5.5l3.3 2.6C5.2 5.7 7.4 4 10 4z"/></svg>,
  mail:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  lock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  bloom: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}><circle cx="12" cy="12" r="10" strokeDasharray="48 16" strokeLinecap="round"/></svg>,
};

// ─── auth (gentle, before pay) ───
function AuthStep() {
  return (
    <div className="bk-auth">
      <div className="bk-step-title">First, save your <em>place</em></div>
      <div className="bk-auth-lead">So your bookings, journal, and practice stay with you. <strong>One tap</strong> — no password to invent.</div>
      <div className="bk-auth-btns">
        <button className="bk-auth-btn apple"><SIco.apple />Continue with Apple</button>
        <button className="bk-auth-btn google"><SIco.google />Continue with Google</button>
      </div>
      <div className="bk-or">or with email</div>
      <div className="bk-auth-field">
        <div className="bk-input-icon"><input className="bk-input" placeholder="you@email.com" /><SIco.mail /></div>
      </div>
      <div className="bk-auth-hint"><strong>We'll send a magic link</strong> — nothing to remember. Heelar never posts or shares anything.</div>
    </div>
  );
}

// ─── slot taken (1:1 recovery) ───
function TakenStep() {
  const days = window.BK_DAYS;
  const near = [ days[1].slots[1], days[2].slots[0], days[4].slots[0] ].filter(Boolean);
  return (
    <div className="bk-taken">
      <div className="bk-taken-note">
        <SIco.warn />
        <div>
          <div className="btn-title">That time was just taken</div>
          <div className="btn-text">Someone booked 12:00 a moment ago — and you weren't charged. Here are Luna's nearest openings.</div>
        </div>
      </div>
      <div className="bk-taken-head">Closest to what you wanted</div>
      <div className="bk-slots">
        {near.map((t, i) => (
          <button key={t.id} className={"bk-slot" + (i === 0 ? ' on' : '')}>
            <span className="bk-slot-user">{t.user}</span>
            <span className="bk-slot-prac">{t.prac} for Luna</span>
            <span className="bk-slot-seat">1 seat · 1:1</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── processing ───
function ProcessingStep() {
  return (
    <div className="bk-processing">
      <div className="bk-spinner"><SIco.bloom style={{ color: 'var(--royale-green)' }} /></div>
      <h3>Holding your place…</h3>
      <p>Confirming with Luna's calendar. This takes a moment — please don't close this.</p>
      <div className="bk-secure"><SIco.lock />Your payment is being confirmed securely.</div>
    </div>
  );
}

Object.assign(window, { BkAuthStep: AuthStep, BkTakenStep: TakenStep, BkProcessingStep: ProcessingStep });
