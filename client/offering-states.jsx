/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Offering detail-page gap states.
// ONE shared "practitioner paused/unavailable" pattern (identical
// client experience for every type) + a PER-TYPE sold-out CTA
// (the part that genuinely differs). No dead ends — every state
// offers a real next step. Drops into each detail page's CTA slot.
// ════════════════════════════════════════════════════════════
const OSIco = {
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/></svg>,
  moon:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>,
};

// per-type accents + sold-out copy (the part that differs)
const OS_TYPES = {
  session:  { label:'Session · 1:1', accent:'var(--royale-green)', soft:'var(--green-50)',
    soldEye:'Fully booked just now', soldTitle:'No open times right now',
    soldBody:'Aaron’s calendar is full for the coming weeks. Join the waitlist and he’ll offer you the next opening before it goes public.',
    primary:'Join the waitlist', secondary:'See next month’s dates' },
  workshop: { label:'Workshop · group', accent:'var(--accent-workshop)', soft:'var(--orange-100)',
    soldEye:'The room is full', soldTitle:'All 14 seats are taken',
    soldBody:'This sitting has filled. Join the waitlist — Yara opens seats from it when she can, and she runs this evening monthly.',
    primary:'Join the waitlist', secondary:'See the next date' },
  circle:   { label:'Circle · group', accent:'var(--accent-circle)', soft:'var(--teal-50)',
    soldEye:'This season is held', soldTitle:'The circle is full this season',
    soldBody:'Theo keeps the circle small on purpose — every seat is taken for now. Apply for next season and you’ll be first to be invited when a place opens.',
    primary:'Apply for next season', secondary:'Notify me if a seat opens' },
  course:   { label:'Course · a library', accent:'var(--accent-course)', soft:'var(--purple-50)',
    soldEye:'Enrolment closed', soldTitle:'Enrolment is closed right now',
    soldBody:'Eira runs this course in cohorts, and this one’s underway. Tell us you’re interested and we’ll let you know the moment the next intake opens.',
    primary:'Notify me when it reopens', secondary:'Explore other courses' },
  journey:  { label:'Journey · a path', accent:'var(--accent-journey)', soft:'var(--accent-journey-soft)',
    soldEye:'Between cohorts', soldTitle:'Not open for new walkers right now',
    soldBody:'Mara walks this journey with a small group at a time, and the current group has set out. Leave your name for the next cohort — she opens them a few times a year.',
    primary:'Join the next cohort’s list', secondary:'Explore other journeys' },
};

// ── SOLD-OUT CTA (per type) ──
function OfferingSoldOut({ type='session' }) {
  const t = OS_TYPES[type] || OS_TYPES.session;
  return (
    <div className="os-card os-sold" style={{ '--ac':t.accent, '--soft':t.soft }}>
      <div className="os-type"><span className="os-type-dot" />{t.label}</div>
      <div className="os-eye">{t.soldEye}</div>
      <h3 className="os-title">{t.soldTitle}</h3>
      <p className="os-body">{t.soldBody}</p>
      <div className="os-actions">
        <button className="os-primary">{type==='session'||type==='workshop'?<OSIco.bell/>:type==='circle'?<OSIco.users/>:<OSIco.bell/>}{t.primary}</button>
        <button className="os-secondary">{t.secondary}<OSIco.arr /></button>
      </div>
    </div>
  );
}

// ── PRACTITIONER PAUSED / UNAVAILABLE (one pattern, any type) ──
function OfferingPaused({ type='session', who='Aaron', portrait='https://i.pravatar.cc/160?img=12' }) {
  const t = OS_TYPES[type] || OS_TYPES.session;
  return (
    <div className="os-card os-paused" style={{ '--ac':t.accent, '--soft':t.soft }}>
      <div className="os-paused-head">
        <span className="os-paused-av"><img src={portrait} alt="" /><span className="os-paused-moon"><OSIco.moon /></span></span>
        <div>
          <div className="os-eye">Not bookable right now</div>
          <h3 className="os-title">{who} has paused new bookings</h3>
        </div>
      </div>
      <p className="os-body">{who} is taking some time away and isn’t accepting new bookings for the moment. Nothing’s wrong — practitioners rest too. We’ll let you know the moment they’re back.</p>
      <div className="os-actions">
        <button className="os-primary"><OSIco.bell />Notify me when {who} returns</button>
        <button className="os-secondary">Explore similar practitioners<OSIco.arr /></button>
      </div>
    </div>
  );
}

Object.assign(window, { OfferingSoldOut, OfferingPaused, OS_TYPES });
