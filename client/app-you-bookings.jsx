/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Bookings · NATIVE (Phase 4)
// Native list (upcoming/past) + per-booking actions in a bottom SHEET
// (reschedule / cancel, money-clarity), the practitioner-cancelled card,
// and the empty state. Faithful to you-bookings.jsx. Uses window.BKS_*
// + window.YouBookingsSheets. Reuses .yn shell + .bs sheet shell.
//   props: tab=upcoming|past · empty · cancelled · sheet · sheetVariant
// ════════════════════════════════════════════════════════════
const { useState: useYbS } = React;
const Yi = window.YI;

// When the viewer has travelled, times re-render in the zone they're in NOW
// (a +4h shift to GST here). In-person events keep VENUE time — that never
// moves with the viewer. The conversion is always personal; the anchor named.
const reZone = (t) => { const [h,m]=t.split(':').map(Number); return String((h+4)%24).padStart(2,'0')+':'+String(m).padStart(2,'0'); };

// upcoming card
function UpCard({ b, menuOpen, openMenu, onAction, travelled }) {
  const isSession=b.type==='session', live=b.status==='soon-live', prejoin=b.status==='soon-prejoin', pending=b.status==='pending', waitlist=b.status==='waitlist';
  const first=b.who.split(' ')[0];
  const vz = travelled ? 'GST' : b.userTz;
  const myTime = travelled ? reZone(b.time) : b.time;
  return (
    <div className={"ybk-card"+(menuOpen?' is-menu':'')}>
      <div className="ybk-cover"><img src={b.cover} alt="" /></div>
      <div className="ybk-body">
        <div className="ybk-typerow"><span className={"ybk-type "+b.type}><span className="ybk-tdot" />{isSession?'Session · 1:1':'Workshop · group'}</span><span className="ybk-rel">{b.rel}</span></div>
        <div className="ybk-name">{b.title}</div>
        <div className="ybk-with"><img src={b.portrait} alt="" />with {b.who}</div>
        {!pending && !waitlist && (b.inperson ? (
          <div className="ybk-when venue"><span className="ybk-when-main"><Yi.pin />{b.day} · {b.pracTime} venue time</span><span className="ybk-when-prac">{b.venue} · ≈ your {myTime} {vz}</span></div>
        ) : (
          <div className="ybk-when"><span className="ybk-when-main"><Yi.cal />{b.day} · {myTime} {vz}</span><span className="ybk-when-prac">{b.pracTime} for {first} · {b.pracTz}</span></div>
        ))}
        {b.seats && !pending && !waitlist && <div className="ybk-seats"><Yi.users />{b.seats}</div>}
        {pending && <span className="ybk-pill pending"><span className="ybk-pdot" />Application pending · not charged</span>}
        {waitlist && <span className="ybk-pill waitlist"><span className="ybk-pdot" />Waitlisted · {b.rel}</span>}
        {live && <button className="ybk-join" onClick={()=>onAction('join',b)}><Yi.video />Join now</button>}
        {prejoin && <div className="ybk-joinsoon">Join opens 10 min before · we’ll nudge you</div>}
      </div>
      <button className="ybk-menu" onClick={(e)=>{e.stopPropagation();openMenu();}}><Yi.dots /></button>
      {menuOpen && (
        <div className="ybk-pop" onClick={e=>e.stopPropagation()}>
          <button onClick={()=>onAction('view',b)}><Yi.info />View details</button>
          <button onClick={()=>onAction('message',b)}><Yi.msg />Message {first}</button>
          {!pending && !waitlist && <button onClick={()=>onAction('reschedule',b)}><Yi.resched />Reschedule</button>}
          {!pending && !waitlist && <button onClick={()=>onAction('receipt',b)}><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>Receipt &amp; invoice</button>}
          <button onClick={()=>onAction('help',b)}><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 0 1 5.6 1c0 2-3 2.5-3 4M12 17h.01"/></svg>Get help with this purchase</button>
          <div className="ybk-pop-sep" />
          <button className="danger" onClick={()=>onAction('cancel',b)}><Yi.x />{waitlist?'Leave waitlist':pending?'Withdraw application':'Cancel booking'}</button>
          <button className="danger" onClick={()=>onAction('report',b)}><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22V4M4 4h13l-2 5 2 5H4"/></svg>Report a concern</button>
        </div>
      )}
    </div>
  );
}

function PastRow({ b, onAction }) {
  const missed=b.status==='past-missed', reflect=b.status==='past-reflect';
  return (
    <button className={"ybk-past"+(missed?' missed':'')} onClick={()=>onAction('view',b)}>
      <span className="ybk-past-thumb"><img src={b.cover} alt="" /></span>
      <div className="ybk-past-info"><div className="ybk-past-name">{b.title}</div><div className="ybk-past-meta"><span className="ybk-tdot" style={{background:b.type==='session'?'var(--royale-green)':'var(--accent-workshop)'}} />{b.type==='session'?'Session':'Workshop'} · {b.who} · {b.day}</div></div>
      {reflect && <span className="ybk-reflect" onClick={(e)=>{e.stopPropagation();onAction('reflect',b);}}><Yi.pen />Reflect</span>}
      {missed && <span className="ybk-missed">Missed</span>}
      {b.status==='past-attended' && <span className="ybk-review" onClick={(e)=>{e.stopPropagation();onAction('review',b);}}><Yi.pen />Share a reflection</span>}
      <span className="ybk-past-receipt" role="button" aria-label="Receipt" onClick={(e)=>{e.stopPropagation();onAction('receipt',b);}}><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg></span>
      <span className="ybk-past-dots" role="button" aria-label="More" onClick={(e)=>{e.stopPropagation();onAction('report',b);}}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M12 12h.01M5 12h.01M19 12h.01"/></svg></span>
    </button>
  );
}

function CancelledCard({ b, onAction }) {
  const first=b.who.split(' ')[0];
  return (
    <div className="ybk-cancelled">
      <div className="ybk-canc-cover"><img src={b.cover} alt="" /><span className="ybk-canc-veil" /><span className="ybk-canc-eye"><span className="ybk-pdot amber" />{first} had to cancel</span></div>
      <div className="ybk-canc-body">
        <div className="ybk-canc-name">{b.title}</div>
        <div className="ybk-canc-was"><Yi.cal />Was {b.day} · {b.time} {b.userTz}</div>
        <div className="ybk-canc-note"><img src={b.portrait} alt="" /><p>“{b.note}”</p></div>
        <div className="ybk-canc-refund"><span className="ybk-refund-check"><Yi.check /></span><div><div className="ybk-rf-t">A full refund is on its way — {b.refund}</div><div className="ybk-rf-s">Back to {b.refundTo} · {b.refundWhen}. Nothing for you to do.</div></div></div>
        <div className="ybk-canc-actions"><button className="ybk-rebook" onClick={()=>onAction('rebook',b)}><Yi.resched />Find another time with {first}</button><button className="ybk-rebook ghost" onClick={()=>onAction('alt',b)}>Explore alternatives<Yi.arrR /></button></div>
      </div>
    </div>
  );
}

// ── action bottom sheet (reschedule / cancel · variants) ──
function ActionSheet({ kind, b, variant='default', onClose }) {
  const [sel,setSel]=useYbS('r1');
  const first=b.who.split(' ')[0];
  const done=variant==='done', late=variant==='late';
  const resched = kind==='reschedule';
  return (
    <div className="bs-overlay yn-sheet" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" onClick={e=>e.stopPropagation()}>
        <div className="bs-grip"><span /></div>
        <div className="bs-head"><span className="bs-head-img"><img src={b.cover} alt="" /></span><div className="bs-head-info"><div className="bs-head-title">{b.title}</div><div className="bs-head-meta">with {b.who} · {b.day}, {b.time}</div></div><button className="bs-head-close" onClick={onClose}><Yi.x /></button></div>
        <div className="bs-body">
          {done ? (
            <div className="bs-confirm">
              <div className={"bs-confirm-mark"+(resched?'':' amber')} style={resched?null:{background:'var(--amber)'}}><Yi.check /></div>
              <h3>{resched?<>Moved to <em>Thu 5 Jun</em></>:<>Booking <em>cancelled</em></>}</h3>
              <div className="bs-confirm-sub">{resched?`${first} has been notified. Your old time is released for someone else.`:`${first} has been let know with care. A full refund is on its way.`}</div>
              <div className="ybk-done-recap">{resched?<Yi.cal />:<Yi.info style={{color:'var(--amber)'}} />}<strong>{resched?'Thu 5 Jun · 11:00 '+b.userTz:'£85.00'}</strong>{!resched && <span> · 3–5 business days</span>}</div>
            </div>
          ) : resched ? (
            <>
              <div className="bs-title">Find a <em>new time</em></div>
              {late
                ? <div className="ybk-late"><Yi.info /><div><div className="ybk-late-t">You’re inside 24 hours</div><div className="ybk-late-x">This close in, rescheduling is at {first}’s discretion — we’ll send her your request rather than move it automatically.</div></div></div>
                : <div className="ybk-policy"><Yi.info /><span>Free to reschedule up to <strong>24 hours</strong> before. {first} will be notified.</span></div>}
              {window.BKS_RESLOTS.map(r=><button key={r.id} className={"ybk-reslot"+(sel===r.id?' on':'')} onClick={()=>setSel(r.id)}><div><div className="ybk-reslot-day">{r.day}</div><div className="ybk-reslot-time">{r.time} {b.userTz}</div></div><span className="ybk-reslot-prac">{r.prac}</span></button>)}
            </>
          ) : (
            <>
              <div className="bs-title">Cancel this <em>booking</em>?</div>
              {late ? (
                <><div className="ybk-late"><Yi.info /><div><div className="ybk-late-t">Within 24 hours of the session</div><div className="ybk-late-x">Cancelling now means the session can’t be refilled — so it isn’t refundable. You can reschedule instead at no cost.</div></div></div>
                <div className="ybk-refund none"><div className="ybk-refund-l">Refund<div className="ybk-refund-ls">Non-refundable this close in</div></div><div className="ybk-refund-amt">£0.00</div></div></>
              ) : variant==='prorated' ? (
                <><div className="bs-sub">You’ve started this course, so your refund is pro-rated by the lessons you’ve taken — never a black box. You keep the rest.</div>
                <div className="ybk-refund"><div className="ybk-refund-l">Refund to your card<div className="ybk-refund-ls">3–5 business days</div></div><div className="ybk-refund-amt" style={{color:'var(--royale-green)'}}>£24.00</div></div>
                <div style={{margin:'12px 0 0',padding:'15px 16px',borderRadius:16,background:'var(--sand-100)'}}>
                  <div style={{fontSize:10.5,fontWeight:600,letterSpacing:'.04em',color:'var(--sand-500)',marginBottom:9}}>How this was calculated</div>
                  <div style={{fontSize:13.5,color:'var(--ink-800)',marginBottom:11}}>You completed <strong style={{color:'var(--ink-900)',fontWeight:600}}>4 of 10 lessons</strong>.</div>
                  <div style={{display:'flex',alignItems:'baseline',gap:8,marginBottom:13}}><span style={{fontSize:27,fontWeight:600,color:'var(--royale-green)',letterSpacing:'-.015em'}}>£24</span><span style={{fontSize:14.5,color:'var(--ink-700)'}}>of £40 refunded</span></div>
                  <div style={{fontSize:11.5,lineHeight:1.5,color:'var(--ink-700)',paddingTop:12,borderTop:'1px solid var(--sand-200)'}}>Per <em>Foundations of Breath</em>’s refund policy: pro-rated by lessons completed.</div>
                  <button style={{display:'inline-flex',alignItems:'center',gap:6,marginTop:11,padding:0,border:0,background:'none',fontFamily:'inherit',fontSize:12.5,fontWeight:600,color:'var(--royale-green)',cursor:'pointer'}}>View the policy you purchased under <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
                </div>
                <div className="ybk-policy"><Yi.info /><span>You keep access to the <strong>4 lessons</strong> you’ve completed.</span></div></>
              ) : (
                <><div className="bs-sub">You’re more than 24 hours ahead, so this is fully refundable. {first} will be let know with care.</div>
                <div className="ybk-refund"><div className="ybk-refund-l">Refund to your card<div className="ybk-refund-ls">3–5 business days</div></div><div className="ybk-refund-amt">£85.00</div></div>
                <div className="ybk-policy"><Yi.info /><span>Prefer to keep the time? You can <strong>reschedule</strong> instead — no charge.</span></div></>
              )}
            </>
          )}
        </div>
        <div className="bs-foot">
          {done ? <button className="bs-btn full" onClick={onClose}><Yi.check />Done</button> : (
            <div className="bs-foot-row" style={{gap:10}}><button className="bs-btn ghost" onClick={onClose} style={{flex:'0 0 auto'}}>{resched?'Keep current':'Keep it'}</button><button className={"bs-btn"+(resched?'':' danger')} style={{flex:1}}>{resched?(late?'Send request':'Confirm new time'):(late?'Cancel anyway':'Cancel & refund')}</button></div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── receipt + help sheets (folded-in from the money/booking edge states) ──
function ReceiptSheet({ b, onClose }) {
  return (
    <div className="bs-overlay yn-sheet" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" onClick={e=>e.stopPropagation()}>
        <div className="bs-grip"><span /></div>
        <div className="bs-head"><span className="bs-head-img"><img src={b.cover} alt="" /></span><div className="bs-head-info"><div className="bs-head-title">{b.title}</div><div className="bs-head-meta">with {b.who} · {b.day}</div></div><button className="bs-head-close" onClick={onClose}><Yi.x /></button></div>
        <div className="bs-body">
          <div className="bs-title">Receipt</div>
          <div className="bs-sub">Sent to your email too — here whenever you need it.</div>
          <div className="ybk-receipt">
            <div className="ybk-rcpt-row head"><span>{b.title}</span><span>£85.00</span></div>
            <div className="ybk-rcpt-row sub"><span>{b.who} · {b.day}</span><span /></div>
            <div className="ybk-rcpt-row total"><span>Paid · tax included</span><span>£85.00</span></div>
          </div>
        </div>
        <div className="bs-foot"><button className="bs-btn full" onClick={onClose}><Yi.info />Download PDF</button></div>
      </div>
    </div>
  );
}
function HelpSheet({ b, onClose }) {
  const first=b.who.split(' ')[0];
  return (
    <div className="bs-overlay yn-sheet" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" onClick={e=>e.stopPropagation()}>
        <div className="bs-grip"><span /></div>
        <div className="bs-head"><span className="bs-head-img"><img src={b.cover} alt="" /></span><div className="bs-head-info"><div className="bs-head-title">{b.title}</div><div className="bs-head-meta">with {b.who} · {b.day}</div></div><button className="bs-head-close" onClick={onClose}><Yi.x /></button></div>
        <div className="bs-body">
          <div className="bs-title">We’re <em>on it</em></div>
          <div className="bs-sub">A real person will reply, usually within a day — most things are sorted right here.</div>
          <div className="ybk-help-ctx"><span className="ybk-help-l">About this booking</span><span className="ybk-help-t">{b.title} · {b.who} · {b.day}</span></div>
          <div className="ybk-help-bubble">Hi — sorry something’s not right with your booking. Tell us what happened and we’ll make it right.</div>
        </div>
        <div className="bs-foot"><div className="bs-foot-row" style={{gap:10}}><button className="bs-btn ghost" onClick={onClose} style={{flex:'0 0 auto'}}>Not now</button><button className="bs-btn" style={{flex:1}}><Yi.msg />Start the conversation</button></div></div>
      </div>
    </div>
  );
}

function YouBookings({ tab='upcoming', empty=false, cancelled=false, travelled=false, sheet=null, sheetVariant='default', openMenuId=null, onBack }) {
  const [cur,setCur]=useYbS(tab);
  const [menu,setMenu]=useYbS(openMenuId);
  const [active,setActive]=useYbS(sheet);
  const sheetBooking = window.BKS_UPCOMING[1];
  const [reportB,setReportB]=useYbS(null);
  const onAction=(action,b)=>{ setMenu(null); if(action==='reschedule') setActive('reschedule'); if(action==='cancel') setActive('cancel'); if(action==='receipt') setActive('receipt'); if(action==='help') setActive('help'); if(action==='report') setReportB(b||sheetBooking); };

  return (
    <div className="yn-host" onClick={()=>setMenu(null)}>
      <div className="yn-subhead"><button className="yn-back" onClick={onBack}><Yi.back /></button><span className="yn-subhead-t">Your practice</span></div>
      <div className="yn-scroll">
        {empty ? (
          <>
            <div className="ybk-head"><div className="ybk-head-eye"><span className="yn-fdot" />Your practice</div><h1 className="ybk-h1">Your <em>bookings</em></h1></div>
            <div className="ybk-empty">
              <div className="ybk-empty-art"><img src="https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=400&h=300&fit=crop" alt="" /><span className="ybk-empty-star"><Yi.star /></span></div>
              <h3>Nothing booked <em>yet</em></h3>
              <p>When you book a session or a workshop, it’ll live here — a quiet record of what’s ahead. The first step is finding the right person.</p>
              <button className="ybk-empty-cta">Find a practitioner<Yi.arrR /></button>
            </div>
          </>
        ) : (
          <>
            <div className="ybk-head">
              <div className="ybk-head-eye"><span className="yn-fdot" />Your practice</div>
              <h1 className="ybk-h1">Your <em>bookings</em></h1>
              <div className="ybk-sub">Everything you’re holding a place for.</div>
              <div className="ybk-tally"><div className="ybk-tally-cell up"><div className="ybk-tally-n">2</div><div className="ybk-tally-l">upcoming</div></div><div className="ybk-tally-cell"><div className="ybk-tally-n">9</div><div className="ybk-tally-l">held</div></div></div>
            </div>
            <div className="ybk-seg"><button className={cur==='upcoming'?'on':''} onClick={()=>setCur('upcoming')}>Upcoming <span className="ybk-seg-n">{window.BKS_UPCOMING.length}</span></button><button className={cur==='past'?'on':''} onClick={()=>setCur('past')}>Past <span className="ybk-seg-n">{window.BKS_PAST.length}</span></button></div>
            {travelled && <div className="ybk-travelnote"><span className="ln" /><span className="lbl"><Yi.plane /><span>times shown in your current zone — <b>GST</b></span></span><span className="ln" /></div>}

            {cur==='upcoming' ? (
              <>
                {cancelled && <><div className="ybk-group">Needs your eye</div><CancelledCard b={window.BKS_CANCELLED} onAction={onAction} /></>}
                <div className="ybk-group">Today</div>
                {window.BKS_UPCOMING.filter(b=>b.day==='Today').map(b=><UpCard key={b.id} b={b} menuOpen={menu===b.id} openMenu={()=>setMenu(menu===b.id?null:b.id)} onAction={onAction} travelled={travelled} />)}
                <div className="ybk-group">Later</div>
                {window.BKS_UPCOMING.filter(b=>b.day!=='Today').map(b=><UpCard key={b.id} b={b} menuOpen={menu===b.id} openMenu={()=>setMenu(menu===b.id?null:b.id)} onAction={onAction} travelled={travelled} />)}
              </>
            ) : (
              <><div className="ybk-group">This month</div>{window.BKS_PAST.map(b=><PastRow key={b.id} b={b} onAction={onAction} />)}</>
            )}
          </>
        )}
        <div className="yn-pad" />
      </div>
      {window.YTabbar && <window.YTabbar />}
      {active==='reschedule' && <ActionSheet kind="reschedule" b={sheetBooking} variant={sheetVariant} onClose={()=>setActive(null)} />}
      {active==='cancel' && <ActionSheet kind="cancel" b={sheetBooking} variant={sheetVariant} onClose={()=>setActive(null)} />}
      {active==='receipt' && <ReceiptSheet b={sheetBooking} onClose={()=>setActive(null)} />}
      {active==='help' && <HelpSheet b={sheetBooking} onClose={()=>setActive(null)} />}
      {reportB && window.ReportSheet && <window.ReportSheet kind={reportB.type==='workshop'?'workshop':'session'} who={reportB.who} onClose={()=>setReportB(null)} />}
    </div>
  );
}

window.YouBookings = YouBookings;
