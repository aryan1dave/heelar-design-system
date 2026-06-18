/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Bookings section
// Reuses .yh-host chrome + HIco. Upcoming (priority) / Past tabs,
// mixed sessions + workshops, all states + reschedule/cancel sheets.
// ════════════════════════════════════════════════════════════
const { useState: useBkbS } = React;

const BBIco = {
  back:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  cal:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  users: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/></svg>,
  video: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
  dots:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>,
  arrR:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  pen:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 4l6 6L8 22H2v-6z"/><path d="M13 5l6 6"/></svg>,
  resched:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
  x:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  msg:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-1.2 4.3 8.6 8.6 0 0 1-7.4 4.2 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3 8.6 8.6 0 0 1 4.2-7.4A8.4 8.4 0 0 1 11.5 2a8.6 8.6 0 0 1 8.5 8.5z"/></svg>,
  info:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  check: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  doc:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>,
  help:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 0 1 5.6 1c0 2-3 2.5-3 4M12 17h.01"/></svg>,
  star:  (p={}) => <svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};
const BB_RESCHEDULABLE = { resched:true };

// ─── practitioner-cancelled card (a commitment changed by the other side) ───
function CancelledCard({ b, onAction }) {
  const first = b.who.split(' ')[0];
  return (
    <div className="bkb-cancelled">
      <div className="bkb-cancelled-cover"><img src={b.cover} alt="" /><span className="bkb-cancelled-veil" /></div>
      <div className="bkb-cancelled-body">
        <div className="bkb-cancelled-eye"><span className="bce-dot" />{first} had to cancel</div>
        <div className="bkb-cancelled-name">{b.title}</div>
        <div className="bkb-cancelled-was"><BBIco.cal />Was {b.day} · {b.time} {b.userTz}</div>
        <div className="bkb-cancelled-note"><img src={b.portrait} alt="" /><p>“{b.note}”</p></div>
        <div className="bkb-cancelled-refund">
          <span className="bcr-mark"><BBIco.check /></span>
          <div><div className="bcr-t">A full refund is on its way — {b.refund}</div><div className="bcr-s">Back to {b.refundTo} · {b.refundWhen}. Nothing for you to do.</div></div>
        </div>
        <div className="bkb-cancelled-actions">
          <button className="bkb-rebook" onClick={() => onAction('rebook', b)}><BBIco.resched />Find another time with {first}</button>
          <button className="bkb-rebook ghost" onClick={() => onAction('alternatives', b)}>Explore alternatives<BBIco.arrR /></button>
        </div>
      </div>
    </div>
  );
}

// ─── upcoming card ───
function UpcomingCard({ b, openMenu, menuOpen, onAction }) {
  const isSession = b.type === 'session';
  const live = b.status === 'soon-live';
  const prejoin = b.status === 'soon-prejoin';
  const pending = b.status === 'pending';
  const waitlist = b.status === 'waitlist';
  return (
    <div className={"bkb-card" + (menuOpen === b.id ? ' is-menu' : '')}>
      <div className="bkb-cover"><img src={b.cover} alt="" /></div>
      <div className="bkb-body">
        <div className="bkb-typerow">
          <span className={"bkb-type " + b.type}><span className="bkt-dot" />{isSession ? 'Session · 1:1' : 'Workshop · group'}</span>
          <span className="bkb-rel">{b.rel}</span>
        </div>
        <div className="bkb-name">{b.title}</div>
        <div className="bkb-with"><img src={b.portrait} alt="" />with {b.who}</div>
        {!pending && !waitlist && (
          <div className="bkb-when">
            <span className="bkb-when-main"><BBIco.cal />{b.day} · {b.time}</span>
            <span className="bkb-when-tz">{b.userTz}</span>
            <span className="bkb-when-prac">{b.pracTime} for {b.who.split(' ')[0]} · {b.pracTz}</span>
          </div>
        )}
        {b.seats && !pending && !waitlist && <div className="bkb-seats"><BBIco.users />{b.seats}</div>}
        {pending && <span className="bkb-pill pending"><span className="bkp-dot" />Application pending · not charged</span>}
        {waitlist && <span className="bkb-pill waitlist"><span className="bkp-dot" />Waitlisted · {b.rel}</span>}
      </div>
      <div className="bkb-actions">
        {live && <>
          <span className="bkb-live-dot"><span className="bld" />Live now</span>
          <button className="bkb-join is-live" onClick={() => onAction('join', b)}><BBIco.video />Join</button>
        </>}
        {prejoin && <>
          <button className="bkb-menu" onClick={() => openMenu(b.id)}><BBIco.dots /></button>
          <div className="bkb-join-soon">Join opens 10 min before</div>
        </>}
        {!live && !prejoin && <button className="bkb-menu" onClick={() => openMenu(b.id)}><BBIco.dots /></button>}
      </div>
      {menuOpen === b.id && (
        <div className="bkb-pop">
          <button onClick={() => onAction('view', b)}><BBIco.info />View details</button>
          <button onClick={() => onAction('message', b)}><BBIco.msg />Message {b.who.split(' ')[0]}</button>
          {!pending && !waitlist && <button onClick={() => onAction('reschedule', b)}><BBIco.resched />Reschedule</button>}
          {!pending && !waitlist && <button onClick={() => onAction('receipt', b)}><BBIco.doc />Receipt &amp; invoice</button>}
          <button onClick={() => onAction('help', b)}><BBIco.help />Get help with this purchase</button>
          <div className="bkb-pop-sep" />
          <button className="danger" onClick={() => onAction('cancel', b)}><BBIco.x />{waitlist ? 'Leave waitlist' : pending ? 'Withdraw application' : 'Cancel booking'}</button>
        </div>
      )}
    </div>
  );
}

// ─── past row ───
function PastRow({ b, onAction }) {
  const missed = b.status === 'past-missed';
  const reflect = b.status === 'past-reflect';
  return (
    <button className={"bkb-past" + (missed ? ' missed' : '')} onClick={() => onAction('view', b)}>
      <span className="bkb-past-thumb"><img src={b.cover} alt="" /></span>
      <div className="bkb-past-info">
        <div className="bkb-past-name">{b.title}</div>
        <div className="bkb-past-meta">
          <span className="bkb-past-type"><span className="bkt-dot" style={{ background: b.type === 'session' ? 'var(--royale-green)' : 'var(--accent-workshop)' }} />{b.type === 'session' ? 'Session' : 'Workshop'}</span>
          · {b.who} · {b.day}
        </div>
      </div>
      {reflect && <span className="bkb-past-reflect" onClick={(e) => { e.stopPropagation(); onAction('reflect', b); }}><BBIco.pen />Reflect</span>}
      {missed && <span className="bkb-past-missed">Missed</span>}
      {b.status === 'past-attended' && <span className="bkb-past-review" onClick={(e) => { e.stopPropagation(); onAction('review', b); }}><BBIco.pen />Share a reflection</span>}
      <span className="bkb-past-receipt" onClick={(e) => { e.stopPropagation(); onAction('receipt', b); }} title="Receipt &amp; invoice"><BBIco.doc /></span>
    </button>
  );
}

// ─── reschedule sheet (variants: default · late · done) ───
function RescheduleSheet({ b, variant = 'default', onClose }) {
  const [sel, setSel] = useBkbS('r1');
  const done = variant === 'done', late = variant === 'late';
  return (
    <div className="bkb-sheet-scrim" onClick={onClose}>
      <div className="bkb-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="bkb-sheet-head">
          <span className="bsh-thumb"><img src={b.cover} alt="" /></span>
          <div><div className="bsh-t">{b.title}</div><div className="bsh-m">with {b.who} · {b.day}, {b.time}</div></div>
          <button className="bsh-x" onClick={onClose}><BBIco.x /></button>
        </div>
        {done ? (
          <div className="bkb-sheet-body"><div className="bkb-done">
            <div className="bkb-done-mark"><BBIco.check /></div>
            <h3>Moved to <em>Thu 5 Jun</em></h3>
            <p>{b.who.split(' ')[0]} has been notified. Your old time is released for someone else.</p>
            <div className="bkb-done-recap"><BBIco.cal /><strong>Thu 5 Jun · 11:00</strong> {b.userTz}</div>
          </div></div>
        ) : (
          <div className="bkb-sheet-body">
            <div className="bkb-sheet-title">Find a <em>new time</em></div>
            {late ? (
              <div className="bkb-late"><BBIco.info /><div><div className="bkb-late-t">You're inside 24 hours</div><div className="bkb-late-x">This close in, rescheduling is at {b.who.split(' ')[0]}'s discretion — we'll send her your request rather than move it automatically.</div></div></div>
            ) : (
              <div className="bkb-policy"><BBIco.info /><span>Free to reschedule up to <strong>24 hours</strong> before. {b.who.split(' ')[0]} will be notified.</span></div>
            )}
            {window.BKS_RESLOTS.map(r => (
              <button key={r.id} className={"bkb-reslot" + (sel === r.id ? ' on' : '')} onClick={() => setSel(r.id)}>
                <div><div className="bkb-reslot-day">{r.day}</div><div className="bkb-reslot-time">{r.time} {b.userTz}</div></div>
                <span className="bkb-reslot-prac">{r.prac}</span>
              </button>
            ))}
          </div>
        )}
        <div className="bkb-sheet-foot">
          {done ? <button className="bsf-go" onClick={onClose}><BBIco.check />Done</button> : <>
            <button className="bsf-ghost" onClick={onClose}>Keep current</button>
            <button className="bsf-go"><BBIco.check />{late ? 'Send request' : 'Confirm new time'}</button>
          </>}
        </div>
      </div>
    </div>
  );
}

// ─── cancel sheet (variants: default refundable · late · done) ───
function CancelSheet({ b, variant = 'default', onClose }) {
  const done = variant === 'done', late = variant === 'late';
  return (
    <div className="bkb-sheet-scrim" onClick={onClose}>
      <div className="bkb-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="bkb-sheet-head">
          <span className="bsh-thumb"><img src={b.cover} alt="" /></span>
          <div><div className="bsh-t">{b.title}</div><div className="bsh-m">with {b.who} · {b.day}, {b.time}</div></div>
          <button className="bsh-x" onClick={onClose}><BBIco.x /></button>
        </div>
        {done ? (
          <div className="bkb-sheet-body"><div className="bkb-done">
            <div className="bkb-done-mark amber"><BBIco.check /></div>
            <h3>Booking <em>cancelled</em></h3>
            <p>{b.who.split(' ')[0]} has been let know with care. A full refund is on its way.</p>
            <div className="bkb-done-recap"><BBIco.info style={{ color:'var(--amber)' }} /><strong>£85.00</strong> · 3–5 business days</div>
          </div></div>
        ) : (
          <div className="bkb-sheet-body">
            <div className="bkb-sheet-title">Cancel this <em>booking</em>?</div>
            {late ? (
              <>
                <div className="bkb-late"><BBIco.info /><div><div className="bkb-late-t">Within 24 hours of the session</div><div className="bkb-late-x">Cancelling now means the session can't be refilled — so it isn't refundable. You can reschedule instead at no cost.</div></div></div>
                <div className="bkb-refund none"><div className="bkb-refund-l">Refund<div className="brl-s">Non-refundable this close in</div></div><div className="bkb-refund-amt">£0.00</div></div>
              </>
            ) : (
              <>
                <div className="bkb-sheet-sub">You're more than 24 hours ahead, so this is fully refundable. {b.who.split(' ')[0]} will be let know with care.</div>
                <div className="bkb-refund"><div className="bkb-refund-l">Refund to your card<div className="brl-s">3–5 business days</div></div><div className="bkb-refund-amt">£85.00</div></div>
                <div className="bkb-policy"><BBIco.info /><span>Prefer to keep the time? You can <strong>reschedule</strong> instead — no charge.</span></div>
              </>
            )}
          </div>
        )}
        <div className="bkb-sheet-foot">
          {done ? <button className="bsf-go amber" style={{ background:'var(--amber)' }} onClick={onClose}><BBIco.check />Done</button> : <>
            <button className="bsf-ghost" onClick={onClose}>Keep it</button>
            <button className="bsf-go danger"><BBIco.x />{late ? 'Cancel anyway' : 'Cancel & refund'}</button>
          </>}
        </div>
      </div>
    </div>
  );
}

// ─── receipt sheet (in-app receipt; emailed copy referenced) ───
function ReceiptSheet({ b, onClose }) {
  return (
    <div className="bkb-sheet-scrim" onClick={onClose}>
      <div className="bkb-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="bkb-sheet-head">
          <span className="bsh-thumb"><img src={b.cover} alt="" /></span>
          <div><div className="bsh-t">{b.title}</div><div className="bsh-m">with {b.who} · {b.day}</div></div>
          <button className="bsh-x" onClick={onClose}><BBIco.x /></button>
        </div>
        <div className="bkb-sheet-body">
          <div className="bkb-sheet-title">Receipt</div>
          <div className="bkb-sheet-sub">Sent to your email too — here whenever you need it.</div>
          <div className="bkb-receipt">
            <div className="bkb-rcpt-row"><span>{b.title}</span><span>£85.00</span></div>
            <div className="bkb-rcpt-row sub"><span>{b.who} · {b.day}</span><span /></div>
            <div className="bkb-rcpt-row total"><span>Paid · tax included</span><span>£85.00</span></div>
          </div>
        </div>
        <div className="bkb-sheet-foot">
          <button className="bsf-go" onClick={onClose}><BBIco.doc />Download PDF</button>
        </div>
      </div>
    </div>
  );
}

// ─── help / "problem with this purchase?" → a support thread, context attached ───
function HelpSheet({ b, onClose }) {
  return (
    <div className="bkb-sheet-scrim" onClick={onClose}>
      <div className="bkb-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="bkb-sheet-head">
          <span className="bsh-thumb"><img src={b.cover} alt="" /></span>
          <div><div className="bsh-t">{b.title}</div><div className="bsh-m">with {b.who} · {b.day}</div></div>
          <button className="bsh-x" onClick={onClose}><BBIco.x /></button>
        </div>
        <div className="bkb-sheet-body">
          <div className="bkb-sheet-title">We're <em>on it</em></div>
          <div className="bkb-sheet-sub">A real person will reply, usually within a day — most things are sorted right here.</div>
          <div className="bkb-help-ctx"><span className="bhc-l">About this booking</span><span className="bhc-t">{b.title} · {b.who} · {b.day}</span></div>
          <div className="bkb-help-bubble">Hi — sorry something's not right with your booking. Tell us what happened and we'll make it right.</div>
        </div>
        <div className="bkb-sheet-foot">
          <button className="bsf-ghost" onClick={onClose}>Not now</button>
          <button className="bsf-go" onClick={onClose}><BBIco.msg />Start the conversation</button>
        </div>
      </div>
    </div>
  );
}

// ─── the section ───
function YouBookings({ viewport = 'desktop', tab = 'upcoming', empty = false, sheet = null, sheetVariant = 'default', openMenuId = null, cancelled = false }) {  const isMobile = viewport === 'mobile';
  const [cur, setCur] = useBkbS(tab);
  const [menu, setMenu] = useBkbS(openMenuId);
  const [activeSheet, setActiveSheet] = useBkbS(sheet);
  const sheetBooking = window.BKS_UPCOMING[1];

  const onAction = (action, b) => {
    setMenu(null);
    if (action === 'reschedule') setActiveSheet('reschedule');
    if (action === 'cancel') setActiveSheet('cancel');
    if (action === 'receipt') setActiveSheet('receipt');
    if (action === 'help') setActiveSheet('help');
  };

  const u = window.YOU_USER;
  const upList = activeSheet ? window.BKS_UPCOMING.slice(0, 2) : window.BKS_UPCOMING;
  return (
    <div className={"yh-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      {isMobile
        ? <div className="yh-mhead"><a className="yh-logo"><span className="yh-mark"><BBIco.star /></span>Heelar</a><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>
        : <div className="yh-header"><a className="yh-logo"><span className="yh-mark"><BBIco.star /></span>Heelar</a><nav className="yh-nav"><a>Today</a><a>Discover</a><a>Practice</a><a>Find</a><a>Bazaar</a></nav><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>}

      <div className="yh-page" onClick={() => setMenu(null)}>
        <button className="bkb-back"><BBIco.back />Your practice</button>

        {empty ? (
          <>
            <div className="bkb-head"><div><div className="bkb-head-eye"><span className="bhe-dot" />Your practice</div><div className="bkb-title">Your <em>bookings</em></div></div></div>
            <div className="bkb-empty">
              <div className="bkb-empty-art"><img src="https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=400&h=300&fit=crop" alt="" /><span className="bea-star"><BBIco.star /></span></div>
              <h3>Nothing booked <em>yet</em></h3>
              <p>When you book a session or a workshop, it'll live here — a quiet record of what's ahead. The first step is finding the right person.</p>
              <button className="bkb-empty-cta">Find a practitioner<BBIco.arrR /></button>
            </div>
          </>
        ) : (
          <>
            <div className="bkb-head">
              <div>
                <div className="bkb-head-eye"><span className="bhe-dot" />Your practice</div>
                <div className="bkb-title">Your <em>bookings</em></div>
                <div className="bkb-sub">Everything you're holding a place for.</div>
              </div>
              <div className="bkb-tally">
                <div className="bkb-tally-cell up"><div className="bkb-tally-n">2</div><div className="bkb-tally-l">upcoming</div></div>
                <div className="bkb-tally-cell held"><div className="bkb-tally-n">9</div><div className="bkb-tally-l">held</div></div>
              </div>
            </div>
            <div className="bkb-seg">
              <button className={cur === 'upcoming' ? 'on' : ''} onClick={() => setCur('upcoming')}>Upcoming <span className="bkb-seg-n">{window.BKS_UPCOMING.length}</span></button>
              <button className={cur === 'past' ? 'on' : ''} onClick={() => setCur('past')}>Past <span className="bkb-seg-n">{window.BKS_PAST.length}</span></button>
            </div>

            {cur === 'upcoming' ? (
              <>
                {cancelled && (
                  <>
                    <div className="bkb-group">Needs your eye</div>
                    <div className="bkb-list"><CancelledCard b={window.BKS_CANCELLED} onAction={onAction} /></div>
                  </>
                )}
                <div className="bkb-group">Today</div>
                <div className="bkb-list">
                  {upList.filter(b => b.day === 'Today').map(b => (
                    <UpcomingCard key={b.id} b={b} openMenu={(id) => setMenu(menu === id ? null : id)} menuOpen={menu} onAction={onAction} />
                  ))}
                </div>
                {upList.some(b => b.day !== 'Today') && <>
                  <div className="bkb-group">Later</div>
                  <div className="bkb-list">
                    {upList.filter(b => b.day !== 'Today').map(b => (
                      <UpcomingCard key={b.id} b={b} openMenu={(id) => setMenu(menu === id ? null : id)} menuOpen={menu} onAction={onAction} />
                    ))}
                  </div>
                </>}
              </>
            ) : (
              <>
                <div className="bkb-group">This month</div>
                <div className="bkb-list">
                  {window.BKS_PAST.map(b => <PastRow key={b.id} b={b} onAction={onAction} />)}
                </div>
              </>
            )}
          </>
        )}
      </div>

      {activeSheet === 'reschedule' && <RescheduleSheet b={sheetBooking} variant={sheetVariant} onClose={() => setActiveSheet(null)} />}
      {activeSheet === 'cancel' && <CancelSheet b={sheetBooking} variant={sheetVariant} onClose={() => setActiveSheet(null)} />}
      {activeSheet === 'receipt' && <ReceiptSheet b={sheetBooking} onClose={() => setActiveSheet(null)} />}
      {activeSheet === 'help' && <HelpSheet b={sheetBooking} onClose={() => setActiveSheet(null)} />}
    </div>
  );
}

Object.assign(window, { YouBookings });
