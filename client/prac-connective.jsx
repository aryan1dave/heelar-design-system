/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner CONNECTIVE TISSUE
//  A · account/lifecycle banners  ·  B · cross-surface consistency map
//  C · notification center (the bell feed)  ·  D · global search
// Grounded in StudioShell read-only banner + the notification model
// (new_booking/booking_cancelled/payment_received/payout_status/
//  new_review/new_message). Calm, amber-not-red, stillness.
// ════════════════════════════════════════════════════════════
const CTI = {
  lock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7a4 4 0 018 0v3.5"/></svg>,
  shield:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  wallet:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M16 12h2M3 9.5h18"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  users:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M16 11.5a3 3 0 000-6M21 20c0-2.5-1.3-4.3-3.5-5"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1121 11.5z"/></svg>,
  coin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3.2l2.7 5.9 6.4.6-4.8 4.3 1.4 6.3L12 17.3 6.3 20.6l1.4-6.3-4.8-4.3 6.4-.6z"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  checkall:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 13l4 4 8-9M12 15l1 1 8-9"/></svg>,
  search:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>,
  arrow:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  layers:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2.5l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/></svg>,
  play:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M10 9l5 3-5 3z"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  receipt:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 3v18l2-1.4 2 1.4 2-1.4 2 1.4 2-1.4 2 1.4V3l-2 1.4L14 3l-2 1.4L10 3 8 4.4z"/><path d="M9 8h6M9 12h6"/></svg>,
  award:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="M9 14.5L8 22l4-2.2L16 22l-1-7.5"/></svg>,
};
const ctImg = (id,s)=>`https://images.unsplash.com/photo-${id}?w=${s||120}&h=${s||120}&fit=crop`;

// ── notification feed (the model's real types) ──
const CT_NOTIFS = {
  today:[
    { id:1, type:'new_booking', ic:'cal', tone:'session', unread:true, tx:[['b','Maya Lindqvist'],' booked a ',['b','Sound bath · 1:1'],' for Sat 14 Jun'], when:'18 minutes ago' },
    { id:2, type:'new_message', ic:'msg', tone:'neutral', unread:true, tx:[['b','Theo Almeida'],' sent you a message'], when:'1 hour ago' },
    { id:3, type:'payment_received', ic:'coin', tone:'session', unread:true, tx:['Payment received — ',['b','£68'],' for ',['b','Breathwork session']], when:'2 hours ago' },
    { id:4, type:'booking_cancelled', ic:'x', tone:'amber', unread:false, tx:[['b','Jonas Wile'],' cancelled ',['b','Tue 10 Jun'],' — a refund applied per your policy'], when:'4 hours ago' },
  ],
  earlier:[
    { id:5, type:'new_review', ic:'star', tone:'session', unread:false, tx:[['b','Amelia Stone'],' left a reflection on ',['b','Deep rest course']], when:'Yesterday' },
    { id:6, type:'payout_status', ic:'wallet', tone:'session', unread:false, tx:['Your weekly payout of ',['b','£420'],' is on its way — arrives Fri'], when:'Yesterday' },
    { id:7, type:'new_booking', ic:'cal', tone:'session', unread:false, tx:[['b','Priya N.'],' enrolled in ',['b','Morning breath · 8-week journey']], when:'2 days ago' },
  ],
};

// ── global search corpus (the practitioner's own things) ──
const CT_SEARCH = {
  offerings:[
    { t:'Sound bath · 1:1', s:'Session · live · 12 booked', ic:'star', cover:ctImg('1591291621164-2c6367723315') },
    { t:'Deep rest · 8-week course', s:'Course · live · 28 enrolled', ic:'layers', cover:ctImg('1545389336-cf090694435e') },
    { t:'Full-moon sound circle', s:'Circle · live · 42 members', ic:'star', cover:ctImg('1518609878373-06d740f60d8b') },
  ],
  content:[
    { t:'Settling breath · 12 min', s:'Audio · 1,240 plays', ic:'play', cover:ctImg('1470770841072-f978cf4d019e') },
    { t:'What is sound healing?', s:'Blog · 2,110 reads', ic:'play', cover:ctImg('1499209974431-9dddcece7f88') },
  ],
  clients:[
    { t:'Maya Lindqvist', s:'Client · 6 sessions · last seen 3d ago', ic:'users', cover:ctImg('1573497019940-1c28c88b4f3e') },
    { t:'Theo Almeida', s:'Client · 2 sessions · new', ic:'users', cover:ctImg('1500648767791-00dcc994a43e') },
  ],
};

// ═══════════════ PART A · account-state banner ═══════════════
function PracBanner({ kind, dark=false }){
  if(kind==='readonly') return (
    <div className="ctb">
      <span className="ctb-ic"><CTI.lock /></span>
      <div className="ctb-mid">
        <div className="ctb-eye"><span className="dot" />Read-only mode</div>
        <div className="ctb-t">Your studio is paused for now — everything’s safe</div>
        <div className="ctb-s">You can view all your work and message clients. Taking new bookings and publishing are on hold while we sort something out together.</div>
      </div>
      <div className="ctb-act"><a className="ctb-link">Contact support</a></div>
    </div>
  );
  if(kind==='verification') return (
    <div className="ctb">
      <span className="ctb-ic"><CTI.shield /></span>
      <div className="ctb-mid">
        <div className="ctb-eye"><span className="dot" />Verification in review</div>
        <div className="ctb-t">We’re confirming your identity — usually within 2 days</div>
        <div className="ctb-s">You can build and draft freely now. Taking real bookings and receiving payouts unlock once you’re verified. This protects you and the people you’ll hold.</div>
      </div>
      <div className="ctb-act"><a className="ctb-link">What’s this?</a></div>
    </div>
  );
  if(kind==='payouts') return (
    <div className="ctb">
      <span className="ctb-ic"><CTI.wallet /></span>
      <div className="ctb-mid">
        <div className="ctb-eye"><span className="dot" />Payouts not set up</div>
        <div className="ctb-t">You have <span className="ctb-amt">£420</span> waiting, held safely</div>
        <div className="ctb-s">Connect your payout details to receive what you’ve earned. Your money is kept secure until you’re set up — there’s no rush, and nothing’s lost.</div>
      </div>
      <div className="ctb-act"><button className="ctb-btn">Set up payouts</button></div>
    </div>
  );
  // coherent brand-new welcome strip (calm, not amber)
  return (
    <div className="ctb calm">
      <span className="ctb-ic"><window.NorthStar outer="var(--royale-green)" style={{width:17,height:17}} /></span>
      <div className="ctb-mid">
        <div className="ctb-eye"><span className="dot" />Your studio is new</div>
        <div className="ctb-t">Welcome in — there’s no wrong place to start</div>
        <div className="ctb-s">Create an offering, share a practice, or tend your profile. Each space below will fill as you go. Only when you’re ready.</div>
      </div>
    </div>
  );
}

// blocked-action prompt — calm, when a disabled action is attempted in read-only
function PracBlockedPrompt(){
  return (
    <div className="ct-blocked">
      <div className="ct-blocked-ic"><CTI.lock /></div>
      <div className="ct-blocked-t">This is paused for now</div>
      <div className="ct-blocked-p">Publishing a new offering is on hold while your studio is in read-only mode. Everything you’ve already created stays live and bookable — nothing’s lost.</div>
      <div className="ct-blocked-row">
        <button className="ct-blocked-ghost">Not now</button>
        <button className="ctb-btn">Contact support</button>
      </div>
    </div>
  );
}

// ═══════════════ PART B · cross-surface consistency ═══════════════
function PracConsistency({ dark=false }){
  const spokes = [
    { ic:'cal', nm:'Calendar', role:'The event, on the day' },
    { ic:'users', nm:'Clients', role:'On Maya’s timeline' },
    { ic:'msg', nm:'Messages', role:'The thread with her' },
    { ic:'layers', nm:'Offerings', role:'Under the session’s bookings' },
    { ic:'wallet', nm:'Earnings', role:'Revenue, once held' },
  ];
  return (
    <div className="ct-consist">
      <div className="ct-consist-head">
        <div className="ct-consist-eye"><span className="dot" />One source of truth</div>
        <div className="ct-consist-h">One booking, the same everywhere</div>
        <p className="ct-consist-sub">A single event is read by every surface — never a separate copy. Change its status in one place and it reconciles across all of them. No surface ever shows stale or contradictory state.</p>
      </div>
      <div className="ct-hub">
        <div className="ct-source">
          <span className="ct-source-ic"><CTI.cal /></span>
          <div className="ct-source-mid">
            <div className="ct-source-eye">The event · canonical record</div>
            <div className="ct-source-t">Maya Lindqvist · Sound bath · 1:1</div>
            <div className="ct-source-s">Sat 14 Jun, 4:00pm · £68 paid</div>
          </div>
          <span className="ct-truth confirmed"><span className="dot" />Confirmed</span>
        </div>
        <div className="ct-spokes-l">↑ every surface below reads that one status — change it once, it changes everywhere</div>
        <div className="ct-spokes">
          {spokes.map(s=>(
            <div className="ct-spoke" key={s.nm}>
              <span className="ct-spoke-ic">{CTI[s.ic]()}</span>
              <div className="ct-spoke-nm">{s.nm}</div>
              <div className="ct-spoke-role">{s.role}</div>
              <div className="ct-spoke-status">Confirmed</div>
            </div>
          ))}
        </div>
      </div>
      <div className="ct-events">
        <div className="ct-event"><div className="ct-event-t"><CTI.receipt />A refund</div><div className="ct-event-flow">Posts to <b>Earnings</b> (ledger), updates the <b>booking</b> status, and notes on the <b>client record</b> — same amount, your global policy applied.</div></div>
        <div className="ct-event"><div className="ct-event-t"><CTI.star />A review</div><div className="ct-event-flow">Appears on <b>Reviews</b>, that <b>offering’s stats</b>, and the <b>profile aggregate</b> — one review, one reply, consistent everywhere.</div></div>
        <div className="ct-event"><div className="ct-event-t"><CTI.award />A certificate</div><div className="ct-event-flow">Lands in <b>Certificates</b>, the learner’s <b>client record</b>, and the <b>course completion</b> — issued once, read by all three.</div></div>
      </div>
    </div>
  );
}

// ═══════════════ PART C · notification center ═══════════════
const ctRich = (parts)=> parts.map((p,i)=> Array.isArray(p) ? <b key={i}>{p[1]}</b> : <React.Fragment key={i}>{p}</React.Fragment>);
function PracNotifications({ viewport='web', state='feed', dark=false, onClose }){
  const full = viewport==='mobile';
  const [items,setItems] = React.useState(CT_NOTIFS);
  const allRead = state==='allread';
  const empty = state==='empty';
  const mark = (id)=> setItems(s=>({today:s.today.map(n=>n.id===id?{...n,unread:false}:n), earlier:s.earlier.map(n=>n.id===id?{...n,unread:false}:n)}));
  const markAll = ()=> setItems(s=>({today:s.today.map(n=>({...n,unread:false})), earlier:s.earlier.map(n=>({...n,unread:false}))}));
  const view = empty ? {today:[],earlier:[]} : allRead ? {today:CT_NOTIFS.today.map(n=>({...n,unread:false})), earlier:CT_NOTIFS.earlier.map(n=>({...n,unread:false}))} : items;
  const anyUnread = [...view.today,...view.earlier].some(n=>n.unread);
  const Row = (n)=>(
    <div className={"ct-notif-row"+(n.unread?' unread':'')} key={n.id} onClick={()=>mark(n.id)}>
      <span className={"ct-notif-ic "+n.tone}>{CTI[n.ic]()}</span>
      <div className="ct-notif-mid"><div className="ct-notif-tx">{ctRich(n.tx)}</div><div className="ct-notif-when">{n.when}</div></div>
      {n.unread && <span className="ct-notif-dot" />}
    </div>
  );
  const body = (
    <>
      <div className="ct-notif-head">
        <div className="ct-notif-title">Notifications</div>
        {!full && <button className="ct-notif-mark" onClick={markAll} disabled={!anyUnread}><CTI.checkall />Mark all read</button>}
      </div>
      <div className="ct-notif-scroll">
        {empty ? (
          <div className="ct-notif-empty">
            <div className="ct-notif-empty-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" style={{width:'100%',height:'100%'}} /></div>
            <div className="ct-notif-empty-h">Nothing new</div>
            <div className="ct-notif-empty-p">When a booking comes in, a payment lands, or someone reflects on your work, it’ll appear here.</div>
          </div>
        ) : (<>
          {view.today.length>0 && <><div className="ct-notif-group">Today</div>{view.today.map(Row)}</>}
          {view.earlier.length>0 && <><div className="ct-notif-group">Earlier</div>{view.earlier.map(Row)}</>}
        </>)}
      </div>
    </>
  );
  if(full) return (
    <div className="ct-phone-screen">
      <div className="ct-phone-head"><div className="ct-phone-head-t">Notifications</div><button className="ct-phone-head-x" onClick={onClose}><CTI.x /></button></div>
      <div className="ct-notif full" style={{boxShadow:'none'}}>
        <div className="ct-notif-head" style={{borderTop:'1px solid var(--border-soft)'}}><div className="ct-notif-title" style={{fontSize:13,color:'var(--fg-4)',fontWeight:600}}>{anyUnread?'3 new':'All caught up'}</div><button className="ct-notif-mark" onClick={markAll} disabled={!anyUnread}><CTI.checkall />Mark all read</button></div>
        <div className="ct-notif-scroll">
          {empty ? (
            <div className="ct-notif-empty"><div className="ct-notif-empty-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-ground)" style={{width:'100%',height:'100%'}} /></div><div className="ct-notif-empty-h">Nothing new</div><div className="ct-notif-empty-p">When a booking comes in or someone reflects on your work, it’ll appear here.</div></div>
          ) : (<>
            {view.today.length>0 && <><div className="ct-notif-group">Today</div>{view.today.map(Row)}</>}
            {view.earlier.length>0 && <><div className="ct-notif-group">Earlier</div>{view.earlier.map(Row)}</>}
          </>)}
        </div>
      </div>
    </div>
  );
  return <div className="ct-notif">{body}</div>;
}

// ═══════════════ PART D · global search ═══════════════
function PracSearch({ viewport='web', state='results', dark=false, onClose }){
  const full = viewport==='mobile';
  const q = state==='prompt' ? '' : state==='noresults' ? 'zzz reiki retreat' : 'sound';
  const hl = (t)=>{ if(!q||state!=='results') return t; const i=t.toLowerCase().indexOf(q.toLowerCase()); if(i<0) return t; return <>{t.slice(0,i)}<mark>{t.slice(i,i+q.length)}</mark>{t.slice(i+q.length)}</>; };
  const groups = [['Offerings',CT_SEARCH.offerings],['Content',CT_SEARCH.content],['Clients',CT_SEARCH.clients]];
  const inner = (
    <>
      <div className="ct-search-bar">
        <CTI.search />
        <input className="ct-search-input" defaultValue={q} placeholder="Search your studio — offerings, content, clients" />
        {!full && <span className="ct-search-kbd">esc</span>}
        {full && <button className="ct-phone-head-x" onClick={onClose} style={{width:30,height:30}}><CTI.x /></button>}
      </div>
      <div className="ct-search-scroll">
        {state==='prompt' && (<>
          <div className="ct-search-group">Recent</div>
          <div className="ct-search-recent"><CTI.clock />Maya Lindqvist</div>
          <div className="ct-search-recent"><CTI.clock />Deep rest course</div>
          <div className="ct-search-group">Jump to</div>
          {[['layers','Offerings','Everything you hold'],['play','Content','Audio, video, writing'],['users','Clients','The people you work with']].map(([ic,t,s])=>(
            <div className="ct-search-row" key={t}><span className="ct-search-ic" style={{background:'var(--bg-subtle)',color:'var(--royale-green)'}}>{CTI[ic]()}</span><div className="ct-search-mid"><div className="ct-search-t">{t}</div><div className="ct-search-s">{s}</div></div><span className="ct-search-go"><CTI.arrow /></span></div>
          ))}
        </>)}
        {state==='noresults' && (
          <div className="ct-search-empty"><div className="ct-search-empty-star"><window.NorthStar outer="var(--royale-green)" cut={full?'var(--bg-ground)':'var(--bg-surface)'} style={{width:'100%',height:'100%'}} /></div><div className="ct-search-empty-h">Nothing matches “{q}”</div><div className="ct-search-empty-p">Try another word, or browse your offerings, content, and clients.</div></div>
        )}
        {state==='results' && groups.map(([label,rows],gi)=>(
          <React.Fragment key={label}>
            <div className="ct-search-group">{label}<span style={{color:'var(--fg-5)',fontWeight:500}}>{rows.length}</span></div>
            {rows.map((r,i)=>(
              <div className={"ct-search-row"+(gi===0&&i===0?' on':'')} key={r.t}>
                <span className="ct-search-ic">{r.cover?<img src={r.cover} alt="" />:CTI[r.ic]()}</span>
                <div className="ct-search-mid"><div className="ct-search-t">{hl(r.t)}</div><div className="ct-search-s">{r.s}</div></div>
                <span className="ct-search-go"><CTI.arrow /></span>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </>
  );
  if(full) return <div className="ct-phone-screen"><div className="ct-search full">{inner}</div></div>;
  return <div className="ct-search">{inner}</div>;
}

Object.assign(window, { PracBanner, PracBlockedPrompt, PracConsistency, PracNotifications, PracSearch });
