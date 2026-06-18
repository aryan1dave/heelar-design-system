/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE workshop. Roster · Stats · Preview ·
// Edit. Roster = the dated event (date/capacity/waitlist/join) + attendees,
// with event-level + per-attendee actions, global refund policy.
//   <PracManageWorkshop viewport tab state attendee wfilter menu sheet event dark />
// ════════════════════════════════════════════════════════════
const { useState: useWm } = React;
const WI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  signal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 18v-3M12 18V9M19 18V5"/></svg>,
  edit:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  more:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  pin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  video:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 10l5-3v10l-5-3v-4zM3 6h12v12H3z"/></svg>,
  coin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></svg>,
  people:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 6a3 3 0 010 5.6M21 20c0-2.6-1.4-4.2-3.5-4.8"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7z"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  checkc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>,
  hourglass:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12 7.7L3 21l1.8-6A8.5 8.5 0 1121 11.5z"/></svg>,
  bell:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>,
  user:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>,
  swap:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>,
  copy:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>,
  pause:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 5v14M15 5v14"/></svg>,
  archive:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8M10 12h4"/></svg>,
  preview:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  flame:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z"/></svg>,
  ticket:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 8a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4z"/><path d="M13 6v12"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
};
const ORANGE = 'var(--accent-workshop)';
class WPreviewBoundary extends React.Component {
  constructor(p){ super(p); this.state={err:false}; }
  static getDerivedStateFromError(){ return {err:true}; }
  render(){ if(this.state.err) return <div style={{padding:'40px 24px',textAlign:'center',color:'var(--fg-4)',fontSize:13,fontStyle:'italic',fontFamily:'var(--font-heart)',display:'flex',flexDirection:'column',justifyContent:'center',height:'100%'}}>The live client preview renders from the event’s booking data — see it in full on the Workshop Detail screen.</div>; return this.props.children; }
}
function WStars({ n }){ return <span style={{display:'inline-flex',gap:2,color:ORANGE}}>{[1,2,3,4,5].map(i=><WI.star key={i} style={{width:13,height:13,opacity:i<=n?1:.25}} />)}</span>; }

function AttendeeRow({ A, kind, onPick }){
  return (
    <div className="wk-row" role="button" tabIndex={0} onClick={()=>onPick(A)}>
      <img className="wk-av" src={A.av} alt="" />
      <div className="wk-mid">
        <div className="wk-name">{A.name}{A.returning && <span className="wk-returning">Returning</span>}</div>
        <div className="wk-sub">{kind==='waitlist'?<>Waitlisted {A.reg}</>:kind==='attended'?<>{A.status==='attended'?'Was here':'Didn’t make it'}</>:<><WI.ticket />Registered {A.reg}</>}{A.intake && A.intake!=='none' && kind==='registered' && <span className={"wk-intake "+(A.intake==='submitted'?'ok':'await')}>· {A.intake==='submitted'?'intake in':'intake draft'}</span>}</div>
      </div>
      <div className="wk-r">
        {kind==='waitlist' ? <><span className="wk-wpos">#{A.wpos} in line</span><button className="wk-invite" onClick={(e)=>{e.stopPropagation();}}>Invite</button></>
          : kind==='attended' ? <span className={"wk-pill "+A.status}>{A.status==='attended'?'Attended':'No-show'}</span>
          : <span className="wk-amt">{A.paid}</span>}
      </div>
    </div>
  );
}

function AttendeeSheet({ A, kind, onClose }){
  const first = A.name.split(' ')[0];
  return (
    <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onClose&&onClose(); }}>
      <div className="sb-detail" onClick={e=>e.stopPropagation()}>
        <div className="sb-d-grip"><span /></div>
        <div className="sb-d-head"><img className="sb-d-av" src={A.av} alt="" /><div><div className="sb-d-name">{A.name}{A.returning?' · returning':''}</div><div className="sb-d-sub">{kind==='waitlist'?`#${A.wpos} on the waitlist`:`Registered ${A.reg}`}</div></div><button className="sb-d-x" onClick={onClose}><WI.x /></button></div>
        <div className="sb-d-body">
          {A.returning && <div className="sb-care" style={{background:'var(--accent-workshop-soft)'}}><WI.heart style={{color:ORANGE}} /><div className="sb-care-t"><strong>{first} has come before.</strong> A familiar face in the circle — they keep returning.</div></div>}
          <div className="sb-d-rows">
            <div className="sb-d-row"><span className="sb-d-k"><WI.ticket />Status</span><span className="sb-d-v">{kind==='waitlist'?`Waitlist · #${A.wpos}`:kind==='attended'?(A.status==='attended'?'Attended':'No-show'):'Registered'}</span></div>
            <div className="sb-d-row"><span className="sb-d-k"><WI.coin />Paid</span><span className="sb-d-v">{A.paid}</span></div>
            {A.intake && A.intake!=='none' && <div className="sb-d-row"><span className="sb-d-k"><WI.checkc />Intake</span><span className="sb-d-v">{A.intake==='submitted'?'Submitted':'Draft'}</span></div>}
          </div>
          <div className="sb-links"><span className="sb-link"><WI.msg />Message {first}</span><span className="sb-link"><WI.user />View client</span></div>
        </div>
        <div className="sb-d-foot">
          {kind==='waitlist' ? (<>
            <button className="ma-btn ghost" onClick={onClose}>Close</button>
            <button className="ma-btn primary" style={{background:ORANGE}}><WI.check />Offer a seat</button>
          </>) : kind==='registered' ? (<>
            <button className="ma-btn ghost">Cancel registration</button>
            <button className="ma-btn primary" style={{flex:1,background:ORANGE}}><WI.msg />Message {first}</button>
          </>) : (<>
            <button className="ma-btn ghost">Mark no-show</button>
            <button className="ma-btn primary" style={{flex:1,background:'var(--royale-green)'}}><WI.check />Mark attended</button>
          </>)}
        </div>
      </div>
    </div>
  );
}

function PracManageWorkshop({ viewport='web', tab='roster', state='live', attendee=null, wfilter='registered', menu=false, sheet=false, event=null, dark=false }){
  const isWeb = viewport==='web';
  const a = window.WKS;
  const [tb,setTb]=useWm(tab);
  const [wf,setWf]=useWm(wfilter);
  const [sel,setSel]=useWm(attendee);
  const [showMenu,setShowMenu]=useWm(menu);
  const [showSheet,setShowSheet]=useWm(sheet);
  const [evAction,setEvAction]=useWm(event); // null | 'reschedule' | 'cancel' | 'messageall'
  const [inRoom,setInRoom]=useWm(state==='live');
  const [here,setHere]=useWm({});
  const toggleHere=(id)=>setHere(h=>({...h,[id]:!h[id]}));
  const markAll=()=>{ const all={}; window.WKS_ATTENDEES.registered.forEach(a=>all[a.id]=true); setHere(all); };
  const status = state==='draft'?'draft':state==='paused'?'paused':'live';
  const statusLabel = {live:'Live',draft:'Draft',paused:'Paused'}[status];
  const phase = state==='dayof'?'dayof':state==='after'?'after':state==='rescheduled'?'rescheduled':state==='cancelled'?'cancelled':'before';
  const WA = window.WKS_ATTENDEES;
  const full = a.booked>=a.capacity;
  const pct = Math.min(100,Math.round(a.booked/a.capacity*100));

  const EventHeader = () => (
    <div className="wk-event">
      <div className="wk-event-top">
        <div className="wk-event-when">
          <div className="wk-date-chip"><div className="m">JUN</div><div className="d">14</div></div>
          <div><div className="wk-event-day">{a.date}</div><div className="wk-event-time"><WI.clock />{a.time}</div><div className="wk-event-loc">{a.mode==='online'?<><WI.video />Online · session room</>:<><WI.pin />{a.venue}</>}</div></div>
        </div>
        {phase==='cancelled' ? <span className="wk-until" style={{background:'var(--bg-mute)',color:'var(--fg-4)'}}>Cancelled</span>
          : phase==='after' ? <span className="wk-until" style={{background:'var(--bg-mute)',color:'var(--fg-4)'}}>Held</span>
          : phase==='dayof' ? <span className="wk-until live">Today</span>
          : phase==='rescheduled' ? <span className="wk-until">New date</span>
          : <span className="wk-until">{a.until}</span>}
      </div>
      {phase==='rescheduled' && <div className="sb-policy" style={{marginBottom:16}}><WI.swap /><div className="sb-policy-t"><strong>Moved to Saturday 21 June.</strong> All {a.booked} registered were notified — none have dropped.</div></div>}
      {phase==='cancelled' && <div className="sb-policy" style={{marginBottom:16}}><WI.info /><div className="sb-policy-t"><strong>This event was cancelled.</strong> All {a.booked} registrations were refunded automatically per the {a.rating&&'standard'} policy.</div></div>}
      <div className="wk-cap">
        <div className="wk-cap-head"><span className="wk-cap-n">{phase==='after'?<>{WA.attended.filter(x=>x.status==='attended').length} <em>of {a.booked} came</em></>:<>{a.booked} <em>of {a.capacity} booked</em></>}</span>{full && phase!=='after' && <span className="wk-cap-wait">Full · {a.waitlist} on the waitlist</span>}{!full && phase==='before' && <span className="wk-cap-wait" style={{color:'var(--fg-4)'}}>{a.capacity-a.booked} seats left</span>}</div>
        <div className={"wk-cap-bar"+(full?' full':'')}><div className="wk-cap-fill" style={{width:pct+'%'}} /></div>
      </div>
      {phase!=='cancelled' && (
        <div className="wk-event-actions">
          {phase==='dayof' && <button className="wk-ebtn join" onClick={()=>setInRoom(true)}><WI.video />Start the live room</button>}
          {(phase==='before'||phase==='rescheduled') && <button className="wk-ebtn primary" onClick={()=>setEvAction('messageall')}><WI.bell />Message all attendees</button>}
          {(phase==='before'||phase==='rescheduled') && <button className="wk-ebtn ghost" onClick={()=>setEvAction('reschedule')}><WI.swap />Reschedule</button>}
          {phase==='before' && <button className="wk-ebtn ghost" onClick={()=>setEvAction('cancel')}><WI.x />Cancel event</button>}
          {phase==='after' && <button className="wk-ebtn primary" onClick={()=>setEvAction('messageall')}><WI.heart />Thank everyone</button>}
        </div>
      )}
    </div>
  );

  const Roster = () => {
    if(state==='loading') return <div>{[0,1,2].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'45%'}} /><div className="pc-skel-l" style={{width:'70%',marginTop:8}} /></div></div>)}</div>;
    if(state==='draft') return <div className="sb-empty"><div className="ma-statebox-star" style={{width:40,height:40,margin:'0 auto 14px',opacity:.5}}><window.NorthStar outer={ORANGE} cut="var(--bg-surface)" /></div><div className="sb-empty-h">Not live yet</div><div className="sb-empty-p">This workshop is a draft. Publish it and people can register for {a.date} — your roster will gather here.</div><button className="ma-btn primary" style={{margin:'18px auto 0',background:ORANGE}}><WI.edit />Continue editing</button></div>;
    // the live room + roll call (day-of, once you've started)
    if(inRoom){
      const reg = WA.registered;
      const hereCount = reg.filter(x=>here[x.id]).length;
      return (<>
        <div className="wk-live">
          <div className="wk-live-top"><span className="wk-live-dot" /><div><div className="wk-live-eye">The room is open</div><div className="wk-live-t">{a.title}</div></div><button className="wk-live-join"><WI.video />Open room</button></div>
          <div className="wk-rollmeter"><span className="n">{hereCount}<em> / {reg.length}</em></span><span className="l">here so far</span></div>
          <div className="wk-rollbar"><span style={{width:`${Math.round(hereCount/reg.length*100)}%`}} /></div>
        </div>
        <div className="wk-rollhead"><span className="wk-rollhead-t">Roll call</span><button className="wk-rollhead-all" onClick={markAll}>Mark everyone here</button></div>
        <div className="wk-roll-list">
          {reg.map(A=>{ const on=!!here[A.id]; return (
            <div className={"wk-roll-row"+(on?' here':'')} key={A.id}>
              <img className="wk-roll-av" src={A.av} alt="" />
              <div className="wk-roll-mid"><div className="wk-roll-name">{A.name}</div><div className={"wk-roll-sub"+(on?' here-tag':'')}>{on?<><WI.check />Here</>:A.returning?'Returning · expected':'Expected'}</div></div>
              <button className={"wk-check"+(on?' on':'')} onClick={()=>toggleHere(A.id)} aria-label={on?'Checked in':'Check in'}><WI.check /></button>
            </div>
          ); })}
        </div>
        <div className="wk-roll-foot">
          <button className="ma-btn ghost" onClick={()=>setInRoom(false)}>Back to roster</button>
          <button className="ma-btn primary" style={{flex:1,background:'var(--royale-green)'}}><WI.check />Close & save attendance</button>
        </div>
        <div className="wk-end-note">{reg.length-hereCount>0?`${reg.length-hereCount} not yet here — they’ll be marked as no-shows when you close.`:'Everyone’s here. A full room.'}</div>
      </>);
    }
    const filters = phase==='after'
      ? [['attended','Attended',WA.attended.length]]
      : [['registered','Registered',WA.registered.length],['waitlist','Waitlist',WA.waitlist.length]];
    const map={registered:WA.registered,waitlist:WA.waitlist,attended:WA.attended};
    const list=map[phase==='after'?'attended':wf]||[];
    const activeF = phase==='after'?'attended':wf;
    return (<>
      <EventHeader />
      {state==='zero' ? (
        <div className="sb-empty"><div className="sb-empty-h">No one booked yet</div><div className="sb-empty-p">The workshop is live and open for {a.date}. As people register, they’ll appear here — calm and in order.</div></div>
      ) : (<>
        <div className="wk-filter">
          {filters.map(([k,l,n])=>(<button key={k} className={activeF===k?'on':''} onClick={()=>setWf(k)}>{l}<span className="n">{n}</span></button>))}
        </div>
        <div className="wk-list">{list.map(A=><AttendeeRow key={A.id} A={A} kind={activeF} onPick={setSel} />)}</div>
      </>)}
    </>);
  };

  const Stats = () => {
    if(state==='loading') return <div>{[0,1,2].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'40%'}} /><div className="pc-skel-l" style={{width:'65%',marginTop:8}} /></div></div>)}</div>;
    const pastMax = Math.max(...window.WKS_PAST.map(p=>p.cap));
    return (<>
      <div className="ma-kpis">
        <div className="ma-kpi"><div className="ma-kpi-l"><WI.people />Registered</div><div className="ma-kpi-v">{a.booked}<span style={{fontSize:14,color:'var(--fg-4)',fontWeight:400}}> / {a.capacity}</span></div><div className="ma-kpi-sub">{pct}% full</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><WI.ticket />Waitlist</div><div className="ma-kpi-v" style={{color:ORANGE}}>{a.waitlist}</div><div className="ma-kpi-sub">waiting for a seat</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><WI.star />Rating</div><div className="ma-kpi-v">{a.rating}</div><div className="ma-kpi-sub">{a.reviews} reviews</div></div>
      </div>
      <div className="ma-revenue"><span className="ma-revenue-ic" style={{background:'var(--accent-workshop-soft)',color:ORANGE}}><WI.coin /></span><div className="ma-revenue-tx"><div className="ma-revenue-t">Expected from this event</div><div className="ma-revenue-v">£720 · {a.booked} × {a.price}</div></div><span className="ma-revenue-note">85% you keep</span></div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">How it tends to fill</span><span className="ma-kpi-flag"><WI.info />Past instances · sample</span></div>
        <div className="ma-chart" style={{height:110}}>{window.WKS_PAST.slice().reverse().map((p,i,arr)=>(<div className={"ma-chart-col"+(i===arr.length-1?' last':'')} key={i}><div className="ma-chart-bar" style={{height:`${Math.max(8,(p.filled/pastMax)*100)}%`,background:i===arr.length-1?ORANGE:'var(--accent-workshop-soft)'}} title={`${p.filled}/${p.cap}`} /><span className="ma-chart-lbl">{p.date}</span></div>))}</div>
        <div className="cl-reach-note" style={{marginTop:10}}><WI.info />Fills most times — three of the last four sold out. Demand is steady.</div>
      </div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">Reflections from past evenings</span><span className="ma-card-meta">{a.reviews} reviews · {a.rating}★</span></div>
        <div className="ma-refs">{window.WKS_REVIEWS.map((r,i)=>(<div className="ma-ref" key={i}><img src={r.av} alt="" /><div><div style={{marginBottom:4}}><WStars n={r.rating} /></div><div className="ma-ref-t">“{r.t}”</div><div className="ma-ref-by">{r.who} · {r.when}</div></div></div>))}</div>
      </div>
    </>);
  };

  const Preview = () => {
    const [persp,setPersp]=useWm('listing'); // listing | live
    const [pv,setPv]=useWm('app');
    return (<>
      <div style={{display:'flex',justifyContent:'center',marginBottom:12}}><div className="ma-range" style={{padding:4}}><button className={persp==='listing'?'on':''} onClick={()=>setPersp('listing')} style={{padding:'8px 15px',fontSize:12.5}}>Listing · before</button><button className={persp==='live'?'on':''} onClick={()=>setPersp('live')} style={{padding:'8px 15px',fontSize:12.5}}>Live · during</button></div></div>
      <div style={{display:'flex',justifyContent:'center',marginBottom:14}}><div className="ma-range" style={{padding:4}}><button className={pv==='app'?'on':''} onClick={()=>setPv('app')} style={{padding:'6px 14px',fontSize:12}}>App</button><button className={pv==='desktop'?'on':''} onClick={()=>setPv('desktop')} style={{padding:'6px 14px',fontSize:12}}>Desktop</button></div></div>
      <p className="ma-preview-intro">{persp==='listing'?'How someone deciding whether to come sees it.':'How it appears to attendees when the evening is happening.'}</p>
      {pv==='app' ? (
        <div className="ma-preview-stage"><div className="ma-phone"><div className="ma-phone-screen"><iframe className="wk-pframe" title="Workshop preview" src={"../_preview/wk-detail.html?avail="+(persp==='live'?'open':(full?'soldout':'open'))} /></div></div></div>
      ) : isWeb ? (
        <div className="ma-preview-stage"><div className="ma-webframe"><WPreviewBoundary>{window.WorkshopPage ? <window.WorkshopPage state="rest" viewport="desktop" avail={full?'soldout':'open'} /> : <div style={{padding:24,color:'var(--fg-4)'}}>Loading…</div>}</WPreviewBoundary></div></div>
      ) : (
        <div className="ma-preview-stage"><div className="ma-webmini"><div className="ma-webmini-scale"><div className="ma-webmini-page"><WPreviewBoundary>{window.WorkshopPage ? <window.WorkshopPage state="rest" viewport="desktop" avail={full?'soldout':'open'} /> : null}</WPreviewBoundary></div></div></div></div>
      )}
      {!isWeb && pv==='desktop' && <p style={{textAlign:'center',fontSize:12,color:'var(--fg-5)',marginTop:12}}>The full desktop layout, shown to scale.</p>}
    </>);
  };

  const Edit = () => (
    <div className="ma-edit-entry">
      <div className="ma-edit-lead"><span className="ma-edit-lead-ic" style={{background:'var(--accent-workshop-soft)',color:ORANGE}}><WI.edit /></span><div><div className="ma-edit-lead-t">Edit this workshop</div><div className="ma-edit-lead-s">Opens the authoring canvas pre-filled — date & time, capacity, online or location, price, the waitlist, attendee care, and which consent applies.</div></div></div>
      <div className="ma-phases">{[['cal','Event','Date, time, online or location'],['signal','Who it’s for','Experience level · all levels'],['ticket','Enrollment','Capacity · waitlist'],['heart','Care','Attendee care & intake'],['coin','Exchange','£40 per seat'],['preview','Review','Cover, copy, consent']].map(([ic,t,s],i)=>{const G=WI[ic];return (<div className="ma-phase" key={i}><span className="ma-phase-n">{i+1}</span><span className="ma-edit-lead-ic" style={{width:34,height:34,background:'transparent',color:ORANGE}}>{G&&<G />}</span><div className="ma-phase-mid"><div className="ma-phase-t">{t}</div><div className="ma-phase-s">{s}</div></div><span className="ma-phase-arr"><WI.back style={{transform:'rotate(180deg)'}} /></span></div>);})}</div>
      <button className="ma-btn primary" style={{width:'100%',background:ORANGE}}><WI.edit />Open the editor</button>
    </div>
  );

  return (
    <div className={"ma "+(isWeb?'web':'mobile')+(dark?' dark':'')} onClick={()=>showMenu&&setShowMenu(false)}>
      <div className="ma-wrap">
        <button className="ma-back"><WI.back />Offerings</button>
        <div className="ma-head">
          <div className="ma-cover"><img src={a.cover} alt="" /><div className="ma-cover-veil" /><div className="ma-pill-type"><WI.flame style={{width:12,height:12}} />Workshop</div><div className="ma-pill-status"><span className={"ma-status glass "+status}><span className="sdot" />{statusLabel}</span></div></div>
          <div className="ma-head-main">
            <div className="ma-head-chips"><span className="ma-chip" style={{color:ORANGE,background:'var(--accent-workshop-soft)'}}><WI.flame style={{width:12,height:12}} />Workshop</span><span className={"ma-status "+status}><span className="sdot" />{statusLabel}</span></div>
            <h1 className="ma-title">{a.title}</h1>
            <div className="ma-meta-row"><span className="m"><WI.cal />{a.date}</span><span className="m"><WI.people />{a.booked}/{a.capacity}</span><span className="m"><WI.signal />All levels</span><span className="m"><WI.coin />{a.price}</span><span className="m"><WI.star />{a.rating}</span></div>
          </div>
          <div className="ma-head-actions" style={{position:'relative'}}>
            <button className="ma-btn ghost" onClick={()=>setTb('preview')}><WI.preview />Preview as client</button>
            <button className="ma-btn primary" style={{background:ORANGE}}><WI.edit />Edit</button>
            <button className="ma-icon-btn" onClick={(e)=>{e.stopPropagation();setShowMenu(m=>!m);}}><WI.more /></button>
            {showMenu && <div className="ma-menu" onClick={e=>e.stopPropagation()}><button><WI.copy />Duplicate · run it again</button><button><WI.pause />Pause registrations</button><button><WI.preview />Unpublish</button><div className="ma-menu-div" /><button className="amber"><WI.archive />Archive</button></div>}
          </div>
        </div>
        <div className="ma-tabs">
          {[['roster','Roster'],['stats','Stats'],['preview','Preview'],['edit','Edit']].map(([k,l])=>(
            <button key={k} className={"ma-tab"+(tb===k?' on':'')} onClick={()=>setTb(k)}>{l}</button>
          ))}
        </div>
        {tb==='roster' && <Roster />}
        {tb==='stats' && <Stats />}
        {tb==='preview' && <Preview />}
        {tb==='edit' && <Edit />}
      </div>
      {!isWeb && <div className="ma-mobile-actions"><button className="ma-btn primary" style={{background:ORANGE}}><WI.edit />Edit</button><button className="ma-icon-btn" onClick={()=>setShowSheet(true)}><WI.more /></button></div>}
      {sel && <AttendeeSheet A={sel} kind={phase==='after'?'attended':wf} onClose={()=>setSel(null)} />}
      {evAction && (
        <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setEvAction(null); }}>
          <div className="sb-detail" onClick={e=>e.stopPropagation()}>
            <div className="sb-d-grip"><span /></div>
            <div className="sb-d-head"><div><div className="sb-d-name">{evAction==='reschedule'?'Reschedule the event':evAction==='cancel'?'Cancel this event':evAction==='messageall'?'Message all attendees':''}</div><div className="sb-d-sub">{a.date} · {a.booked} registered</div></div><button className="sb-d-x" onClick={()=>setEvAction(null)}><WI.x /></button></div>
            <div className="sb-d-body">
              {evAction==='cancel' && <div className="sb-policy"><WI.info /><div className="sb-policy-t"><strong>This refunds all {a.booked} attendees</strong> — £{a.booked*40} total — per your global policy, and notifies everyone kindly. This can’t be undone.</div></div>}
              {evAction==='reschedule' && <div className="sb-care" style={{background:'var(--accent-workshop-soft)'}}><WI.swap style={{color:ORANGE}} /><div className="sb-care-t">Propose a new date. All {a.booked} registered keep their seats and are notified — they can opt out for a refund if it no longer works.</div></div>}
              {evAction==='messageall' && <div className="sb-care" style={{background:'var(--accent-workshop-soft)'}}><WI.bell style={{color:ORANGE}} /><div className="sb-care-t">A single note to all {a.booked} attendees — “what to bring,” “see you tomorrow,” a change of plan. Warm, one-to-many.</div></div>}
              {evAction==='messageall' && <textarea className="sb-note-add" style={{minHeight:90,marginTop:12,fontStyle:'normal',fontFamily:'var(--font-body)'}} placeholder="Write to everyone coming…" />}
            </div>
            <div className="sb-d-foot">
              <button className="ma-btn ghost" onClick={()=>setEvAction(null)}>{evAction==='cancel'?'Keep the event':'Cancel'}</button>
              <button className="ma-btn primary" style={{flex:1,background:evAction==='cancel'?'var(--royale-green)':ORANGE}}>{evAction==='cancel'?<>Cancel & refund all</>:evAction==='reschedule'?'Propose new date':'Send to all'}</button>
            </div>
          </div>
        </div>
      )}
      {showSheet && (
        <div className="ma-sheet-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setShowSheet(false); }}>
          <div className="ma-sheet"><div className="ma-sheet-grip"><span /></div><button><WI.copy />Duplicate · run it again</button><button><WI.pause />Pause registrations</button><button><WI.preview />Unpublish</button><div style={{height:1,background:'var(--border-soft)',margin:'5px 22px'}} /><button className="amber"><WI.archive />Archive</button></div>
        </div>
      )}
    </div>
  );
}
window.PracManageWorkshop = PracManageWorkshop;
