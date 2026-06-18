/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — V2 MONEY EDGE STATES (client app + Studio earnings)
// Client: refund timing, pro-rated math, installments, receipts,
//   "problem with this purchase?". Studio: clawback, split-on-tap,
//   year-end statement. Refund reassurance follows the house rule —
//   hairline + royale-green check + plain text, never a tinted disc.
// Amber only frames warnings; the calm green carries reassurance.
// ════════════════════════════════════════════════════════════

const MIco = {
  check: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 13l4 4L19 7"/></svg>,
  dot:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="12" r="5"/></svg>,
  card:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  doc:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>,
  dl:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"/></svg>,
  chat:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.3-.6L3 21l1.7-5.1A8.4 8.4 0 1 1 21 11.5z"/></svg>,
  clock: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  arrow: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  warn:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  star:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2c.4 3.6 1.8 5 5.4 5.4C13.8 7.8 12.4 9.2 12 12.8c-.4-3.6-1.8-5-5.4-5.4C10.2 7 11.6 5.6 12 2z"/></svg>,
  shield:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  lock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  key:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M16 4l3 3"/></svg>,
  mail:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  bank:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 21h18M4 10h16M5 10l7-6 7 6M6 10v11M18 10v11M10 10v11M14 10v11"/></svg>,
};

// ───────────────────────────────────────────────────────────
// 1 · REFUND TIMING HONESTY (client) — issued vs arrived.
//     House rule: hairline + green check + plain text. No disc.
//     A1: when the refund is pro-rated, the math block renders
//     between the header and the timeline (AD3d — never black-box).
//     mode: 'full' (block absent) | 'prorated' | 'half' | 'zero'
// ───────────────────────────────────────────────────────────
function RefundTimeline({ mode = 'full' }) {
  const prorated = mode === 'prorated', half = mode === 'half', zero = mode === 'zero';
  const isCourse = prorated || half || zero;
  const refund = prorated ? 24 : half ? 20 : 45;      // zero → full course price below
  const amt = isCourse ? (zero ? 40 : refund) : 45;
  const full = !prorated && !half;                     // full refund (flat workshop, or zero-lessons course)
  const steps = [
    { t: 'Issued', s: 'Today · 14 Jun', done: true },
    { t: 'On its way', s: 'Heelar → your bank', done: true },
    { t: 'Reaches your card', s: 'typically by Tue 24 Jun', done: false },
  ];
  const consume = prorated ? <>You completed <strong>4 of 10 lessons</strong>.</>
    : half ? <>Within the <strong>half-refund window</strong>.</>
    : <>You hadn’t started — <strong>full refund per policy</strong>.</>;
  return (
    <div className="me-card">
      <div className="me-receipt-head">
        <div>
          <div className="me-r-kind" style={isCourse ? { color: 'var(--accent-course)' } : null}>{isCourse ? 'Course refund' : 'Refund'}</div>
          <div className="me-r-title">{isCourse ? 'Foundations of Breath' : 'Sound bath workshop'}</div>
          <div className="me-r-sub">{isCourse ? 'with Devin Rouse · cancelled' : 'with Imogen Bell · cancelled'}</div>
        </div>
        <div className="me-r-amt">£{amt}.00</div>
      </div>
      <div className="me-hair" />
      <div className="me-reassure"><span className="me-green-check"><MIco.check /></span>{full ? 'A full' : 'A partial'} refund is on its way — £{amt}.00 to your Visa ···4242.</div>
      {isCourse && (
        <div className="me-refmath">
          <div className="me-refmath-eye">How this was calculated</div>
          <div className="me-refmath-consume">{consume}</div>
          <div className="me-refmath-line"><span className="me-refmath-amt">£{amt}</span><span className="me-refmath-of">of £40 refunded</span></div>
          <div className="me-refmath-basis">Per Foundations of Breath’s refund policy: pro-rated by lessons completed.</div>
          <button className="me-refmath-policy">View the policy you purchased under<MIco.arrow /></button>
        </div>
      )}
      <div className="me-reftime">
        {steps.map((x, i) => (
          <div key={i} className={"me-reftime-step" + (x.done ? ' done' : '')}>
            <span className="me-reftime-node">{x.done ? <MIco.check /> : <MIco.dot style={{ width: 7, height: 7 }} />}</span>
            <span className="me-reftime-body"><span className="me-reftime-t">{x.t}</span><span className="me-reftime-s">{x.s}</span></span>
          </div>
        ))}
      </div>
      <div className="me-fineprint">Banks set the final timing — if it hasn't landed by 24 Jun, we'll chase it with you.{isCourse ? ' You keep access to any lessons you completed.' : ''}</div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// 2 · THE PRO-RATED MATH, SHOWN (both windows, one math)
// ───────────────────────────────────────────────────────────
function ProRatedRefund({ side = 'client' }) {
  const completed = 4, total = 10, paid = 40, kept = 16, refund = 24;
  return (
    <div className="me-card">
      <div className="me-receipt-head">
        <div><div className="me-r-kind" style={{ color: 'var(--accent-course)' }}>Course refund</div><div className="me-r-title">Inner Child Homecoming</div><div className="me-r-sub">{side === 'client' ? 'with Mara Okeke' : 'Devin R. · partial refund'}</div></div>
        <div className="me-r-amt" style={{ color: 'var(--royale-green)' }}>£{refund}.00</div>
      </div>
      <div className="me-hair" />
      <div className="me-promath">
        <div className="me-promath-bar"><span style={{ width: `${(completed / total) * 100}%` }} /></div>
        <div className="me-promath-lead">{side === 'client' ? <>You completed <strong>{completed} of {total} lessons</strong>.</> : <><strong>{completed} of {total} lessons</strong> taken before the refund.</>}</div>
        <div className="me-promath-rows">
          <div className="me-mrow"><span>Paid for the course</span><span>£{paid}.00</span></div>
          <div className="me-mrow"><span>Kept · {completed} lessons used</span><span>£{kept}.00</span></div>
          <div className="me-mrow total"><span>{side === 'client' ? 'Refunded to you' : 'Refunded to client'}</span><span>£{refund}.00</span></div>
        </div>
      </div>
      <div className="me-fineprint">{side === 'client' ? 'You keep access to the 4 lessons you completed.' : 'The same figures appear on the client’s receipt — one math, two windows.'}</div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// 3 · PER-EVENT CLAWBACK NOTICE (Studio earnings row)
// ───────────────────────────────────────────────────────────
function ClawbackNotice() {
  return (
    <div className="me-card studio">
      <div className="me-claw">
        <span className="me-claw-ico"><MIco.warn /></span>
        <div className="me-claw-body">
          <div className="me-claw-t">A refund was issued for Thursday’s session</div>
          <div className="me-claw-s"><strong>£34 returns</strong> from your coming earnings — it’s already settled in your figures below. Nothing to do.</div>
        </div>
      </div>
      <div className="me-claw-row">
        <span className="me-claw-row-l">Thursday · Somatic unwinding · Sam K.</span>
        <span className="me-claw-row-amt">−£34.00</span>
      </div>
      <div className="me-fineprint">This is a single event, not a balance problem — your next payout simply reflects it.</div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// 4 · THE SPLIT, TRANSPARENT (Studio earnings row, tap to open)
// ───────────────────────────────────────────────────────────
function SplitRow({ open: initOpen = true }) {
  const [open, setOpen] = (React.useState)(initOpen);
  return (
    <div className="me-card studio">
      <button className="me-split-row" onClick={() => setOpen(o => !o)}>
        <span className="me-split-mid"><span className="me-split-t">Somatic unwinding</span><span className="me-split-s">Sasha M. · 11 Jun</span></span>
        <span className="me-split-net">+£34.00</span>
        <span className={"me-split-chev" + (open ? ' up' : '')}><MIco.arrow style={{ transform: 'rotate(90deg)' }} /></span>
      </button>
      {open && (
        <div className="me-split-open">
          <div className="me-mrow"><span>Client paid</span><span>£40.00</span></div>
          <div className="me-mrow"><span className="me-you">You keep · 85%</span><span className="me-you">£34.00</span></div>
          <div className="me-mrow"><span>Heelar platform · 15%</span><span>£6.00</span></div>
          <div className="me-split-note">The split is the deal — card processing is absorbed inside the 15%, never taken from your share.</div>
        </div>
      )}
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// 5 · INSTALLMENT SCHEDULE (client subscription/plan card)
// ───────────────────────────────────────────────────────────
function InstallmentSchedule() {
  const items = [
    { t: '£40 · paid', s: '1 May', done: true },
    { t: '£40 · paid', s: '1 Jun', done: true },
    { t: '£40 · next', s: '1 Jul', next: true },
    { t: '£40', s: '1 Aug', done: false },
  ];
  return (
    <div className="me-card">
      <div className="me-receipt-head">
        <div><div className="me-r-kind" style={{ color: 'var(--accent-course)' }}>Payment plan</div><div className="me-r-title">Inner Child Homecoming</div><div className="me-r-sub">3 × £40 · 2 remaining</div></div>
        <span className="me-pill">On track</span>
      </div>
      <div className="me-hair" />
      <div className="me-inst-next"><MIco.clock /><span>Next: <strong>£40 on 1 Jul</strong> · to your Visa ···4242</span></div>
      <div className="me-inst-list">
        {items.map((x, i) => (
          <div key={i} className={"me-inst" + (x.next ? ' next' : '') + (x.done ? ' done' : '')}>
            <span className="me-inst-node">{x.done ? <MIco.check /> : x.next ? <MIco.dot style={{ width: 7, height: 7 }} /> : null}</span>
            <span className="me-inst-t">{x.t}</span>
            <span className="me-inst-s">{x.s}</span>
            {x.done && <button className="me-inst-receipt"><MIco.doc /></button>}
          </div>
        ))}
      </div>
      <button className="me-textlink"><MIco.card /> Change the card on file</button>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// 6 · RECEIPTS ROOM (client — every purchase, in-app)
// ───────────────────────────────────────────────────────────
function ReceiptsRoom() {
  const rows = [
    { item: 'Somatic unwinding', who: 'Luna Vargas', date: '11 Jun', amt: '£85.00', vat: null },
    { item: 'Singing-bowl gathering', who: 'Imogen Bell', date: '5 Jun', amt: '£45.00', vat: null },
    { item: 'Amethyst cluster', who: 'Heelar Bazaar', date: '2 Jun', amt: '£38.00', vat: '£6.33 VAT included' },
    { item: 'Inner Child Homecoming', who: 'Mara Okeke · plan 2/3', date: '1 Jun', amt: '£40.00', vat: null },
  ];
  return (
    <div className="me-card">
      <div className="me-room-head"><div className="me-r-title">Receipts</div><div className="me-r-sub">Every purchase, here and emailed to you</div></div>
      <div className="me-receipts">
        {rows.map((r, i) => (
          <div key={i} className="me-receipt">
            <span className="me-receipt-ico"><MIco.doc /></span>
            <span className="me-receipt-mid">
              <span className="me-receipt-t">{r.item}</span>
              <span className="me-receipt-s">{r.who} · {r.date}</span>
              {r.vat && <span className="me-receipt-vat">{r.vat}</span>}
            </span>
            <span className="me-receipt-amt">{r.amt}</span>
            <button className="me-receipt-dl"><MIco.dl /></button>
          </div>
        ))}
      </div>
      <div className="me-fineprint">Prices are the price paid — tax included. Bazaar receipts carry the VAT line.</div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// 7 · "PROBLEM WITH THIS PURCHASE?" (client — soft support path)
// ───────────────────────────────────────────────────────────
function ProblemWithPurchase({ stage = 'link' }) {
  if (stage === 'thread') return (
    <div className="me-card">
      <div className="me-room-head"><div className="me-r-title">We’re on it</div><div className="me-r-sub">A real person will reply, usually within a day</div></div>
      <div className="me-thread">
        <div className="me-ctx"><span className="me-ctx-l">About this booking</span><span className="me-ctx-t">Sound bath workshop · Imogen Bell · 5 Jun · £45.00</span></div>
        <div className="me-bubble me-bubble-sys">Hi — sorry something’s not right with your sound bath booking. Tell us what happened and we’ll make it right. Most things are sorted here, faster than anywhere else.</div>
        <div className="me-bubble me-bubble-you">The workshop was cancelled but I haven’t seen the refund yet.</div>
      </div>
      <div className="me-thread-foot"><MIco.chat />Heelar support · we’ll always try to put it right before anything else.</div>
    </div>
  );
  return (
    <div className="me-card">
      <div className="me-receipt-head">
        <div><div className="me-r-kind" style={{ color: 'var(--accent-workshop)' }}>Workshop</div><div className="me-r-title">Sound bath workshop</div><div className="me-r-sub">Imogen Bell · 5 Jun · £45.00</div></div>
        <button className="me-receipt-dl"><MIco.dl /></button>
      </div>
      <div className="me-hair" />
      <button className="me-problem"><MIco.chat />Problem with this purchase?</button>
      <div className="me-fineprint">We’ll help you sort it directly — refunds, mix-ups, anything.</div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// 8 · YEAR-END STATEMENT (Studio)
// ───────────────────────────────────────────────────────────
function YearEndStatement() {
  return (
    <div className="me-card studio">
      <div className="me-yearend">
        <span className="me-yearend-star"><MIco.star /></span>
        <div className="me-yearend-body">
          <div className="me-yearend-t">Your 2026 statement is ready</div>
          <div className="me-yearend-s">Everything you earned this year, gathered for your records and your accountant — gross, Heelar’s share, and your net, month by month.</div>
        </div>
      </div>
      <div className="me-yearend-stats">
        <div><div className="me-ye-n">£18,640</div><div className="me-ye-l">gross</div></div>
        <div><div className="me-ye-n">£15,844</div><div className="me-ye-l">your net</div></div>
        <div><div className="me-ye-n">412</div><div className="me-ye-l">sessions held</div></div>
      </div>
      <button className="me-btn"><MIco.dl />Download 2026 statement (PDF)</button>
      <div className="me-fineprint">Arrives every January. Payout currency is set with your bank rail — to change it, contact support.</div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// A2 · PRO-RATED REFUND — PRACTITIONER SIDE (Studio earnings row).
// The identical arithmetic, practitioner-framed. Both shares of
// the refund shrink together (85/15) — the practitioner never eats
// the platform's portion. state: 'pending' | 'settled' | 'paidout'
// ───────────────────────────────────────────────────────────
function RefundMathStudio({ state = 'settled' }) {
  const pending = state === 'pending', paidout = state === 'paidout';
  // £24 refund · 85/15 → £20.40 from the practitioner, £3.60 the platform's share
  return (
    <div className="me-card studio">
      <div className="me-receipt-head">
        <div>
          <div className="me-r-kind" style={{ color: 'var(--accent-course)' }}>Course refund</div>
          <div className="me-r-title">Foundations of Breath</div>
          <div className="me-r-sub">Ellie Hart · {pending ? 'refund processing' : 'partial refund'}</div>
        </div>
        <div className="me-r-amt" style={pending ? { color: 'var(--sand-400)' } : null}>−£24.00</div>
      </div>
      <div className="me-hair" />
      <div className={"me-refmath" + (pending ? ' is-pending' : '')}>
        <div className="me-refmath-eye">How this was calculated</div>
        <div className="me-refmath-consume"><strong>Ellie completed 4 of 10 lessons</strong> · £24 of £40 refunded.</div>
        {pending && <div className="me-processing"><span className="me-processing-dot" />Settling into your figures…</div>}
        <div className="me-refconseq">
          <div className="me-refconseq-row"><span>Returns from your coming earnings</span><strong>£20.40</strong></div>
          <div className="me-refconseq-row muted"><span>The platform’s share of the refund</span><span>£3.60</span></div>
          {paidout && <div className="me-refconseq-offset"><MIco.clock />Offset from your next payout — nothing is owed now.</div>}
        </div>
        <div className="me-refmath-basis">Per Foundations of Breath’s refund policy: pro-rated by lessons completed. The same figures appear on Ellie’s receipt.</div>
        <button className="me-refmath-policy">View the policy version this booking carries<MIco.arrow /></button>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// B1 · FIRST-PAYOUT SEASONING BANNER (Studio earnings room).
// Present from approval until the first payout releases; gone after.
// Calm, never amber — this is protection, framed as protection.
// state: 'pre' | 'awaiting' | 'released'
// ───────────────────────────────────────────────────────────
function SeasoningBanner({ state = 'pre' }) {
  if (state === 'released') {
    return (
      <div className="me-card studio">
        <div className="me-payrow">
          <div className="me-payrow-mid">
            <div className="me-payrow-t">Payout · Fri 20 Jun</div>
            <div className="me-payrow-s">Your first run · to Monzo ···8841</div>
            <span className="me-firstchip"><MIco.check />Your first payout</span>
          </div>
          <div className="me-payrow-amt">£85.00</div>
        </div>
        <div className="me-fineprint">The settling period only applied to your first payout — from here, runs release on the normal Friday schedule.</div>
      </div>
    );
  }
  const awaiting = state === 'awaiting';
  return (
    <div className="me-card studio">
      <div className="me-season">
        <span className="me-season-ico"><MIco.shield /></span>
        <div className="me-season-body">
          <div className="me-season-t">Your first payout</div>
          <div className="me-season-s">It releases after your first completed session, with the following Friday’s run — this short settling period protects you and your clients while your account is new.</div>
          {awaiting
            ? <span className="me-season-chip"><MIco.clock />Releases with Fri 20 Jun’s run · £85 so far</span>
            : <span className="me-season-chip muted"><MIco.clock />Releases after your first completed session</span>}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// B2 · PAYOUT-METHOD-CHANGE TRIO (Studio payout settings).
// step: '2fa' | 'enroll' | 'locked' | 'confirm' | 'notice' | 'hold'
// ───────────────────────────────────────────────────────────
function PayoutMethodChange({ step = '2fa' }) {
  if (step === '2fa' || step === 'locked') {
    const locked = step === 'locked';
    return (
      <div className="me-card studio">
        <div className="me-2fa-disc"><MIco.shield /></div>
        <div className="me-sheet-eye">Change payout method</div>
        <div className="me-sheet-h">Confirm it’s you</div>
        <div className="me-sheet-sub">Enter the 6-digit code from your authentication app. Payout changes always ask for this second step.</div>
        {locked ? (
          <div className="me-lock">
            <span className="me-lock-ico"><MIco.warn /></span>
            <div>
              <div className="me-lock-t">Too many tries</div>
              <div className="me-lock-s">Payout changes pause for an hour — a safety measure while your account settles.
                <a className="me-securelink"><MIco.shield />If this isn’t you, secure your account</a>
              </div>
            </div>
          </div>
        ) : (
          <div className="me-otp">
            {['0','4','8','2','',''].map((d, i) => <input key={i} className={"me-otp-box" + (d ? ' filled' : '')} defaultValue={d} maxLength={1} readOnly />)}
          </div>
        )}
        <button className="me-btn" disabled={locked} style={locked ? { opacity: .5 } : null}>{locked ? 'Try again in 59:41' : 'Confirm'}</button>
      </div>
    );
  }
  if (step === 'enroll') {
    return (
      <div className="me-card studio">
        <div className="me-2fa-disc"><MIco.lock /></div>
        <div className="me-sheet-eye">Change payout method</div>
        <div className="me-sheet-h">Payout changes need two-factor</div>
        <div className="me-sheet-sub">Set it up once — about 2 minutes — and your earnings stay protected every time something money-related changes.</div>
        <button className="me-btn"><MIco.shield />Set up two-factor</button>
        <button className="me-btn ghost" style={{ marginBlockStart: 10 }}>Not now</button>
      </div>
    );
  }
  if (step === 'confirm') {
    return (
      <div className="me-card studio">
        <div className="me-sheet-eye">Change payout method</div>
        <div className="me-sheet-h">Before we save this change</div>
        <div className="me-method-old"><MIco.bank />Monzo ···8841</div>
        <div className="me-method-new"><MIco.bank />Starling ···2207 · new</div>
        <div className="me-conseq-list">
          <div className="me-conseq-item"><span className="me-conseq-ic"><MIco.mail /></span><span>We’ll confirm this change to your <strong>previous email</strong>, so you always know.</span></div>
          <div className="me-conseq-item"><span className="me-conseq-ic"><MIco.clock /></span><span>Payouts over <strong>£250 hold 48 hours</strong> after a method change — a one-time safety pause.</span></div>
          <div className="me-conseq-item"><span className="me-conseq-ic"><MIco.check /></span><span>Your next run is <strong>Fri 20 Jun</strong>, as usual.</span></div>
        </div>
        <button className="me-btn">Confirm change</button>
        <button className="me-btn ghost" style={{ marginBlockStart: 10 }}>Keep current method</button>
      </div>
    );
  }
  if (step === 'notice') {
    return (
      <div className="me-card studio">
        <div className="me-room-head"><div className="me-r-title">Payout method</div><div className="me-r-sub">Starling ···2207</div></div>
        <div className="me-notice7">
          <span className="me-notice7-ico"><MIco.shield /></span>
          <div className="me-notice7-t">
            <strong>Method changed Tuesday.</strong> We’ve told your previous email, so nothing happens to your money quietly.
            <a className="me-notice7-act"><MIco.lock />Wasn’t you? One tap secures everything</a>
          </div>
        </div>
        <div className="me-fineprint">This notice stays for 7 days after a change. Securing everything pauses payouts and opens a thread with our care team — one action.</div>
      </div>
    );
  }
  // step === 'hold' — the conditional 48h hold chip on a payout row
  return (
    <div className="me-card studio">
      <div className="me-payrow" style={{ marginBlockEnd: 12 }}>
        <div className="me-payrow-mid">
          <div className="me-payrow-t">Payout · Thu 12 Jun</div>
          <div className="me-payrow-s">3 sessions · to Starling ···2207</div>
        </div>
        <div className="me-payrow-amt">£312.00</div>
      </div>
      <div className="me-holdchip"><MIco.clock /><span><strong>Holding 48h after your method change</strong> — releases Thu 14:00. A safety measure, nothing is wrong.</span></div>
      <div className="me-fineprint">Only payouts over £250 within 48 hours of a method change wait — smaller or later runs release as normal, with no mention.</div>
    </div>
  );
}

Object.assign(window, {
  MeRefundTimeline: RefundTimeline,
  MeProRatedRefund: ProRatedRefund,
  MeRefundMathStudio: RefundMathStudio,
  MeSeasoningBanner: SeasoningBanner,
  MePayoutMethodChange: PayoutMethodChange,
  MeClawbackNotice: ClawbackNotice,
  MeSplitRow: SplitRow,
  MeInstallmentSchedule: InstallmentSchedule,
  MeReceiptsRoom: ReceiptsRoom,
  MeProblemWithPurchase: ProblemWithPurchase,
  MeYearEndStatement: YearEndStatement,
});
