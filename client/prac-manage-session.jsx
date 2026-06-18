/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE session (1:1). Bookings · Stats ·
// Preview · Edit. Bookings = the action layer (confirm/cancel/reschedule/
// complete/no-show/message/view-client/review-intake), policy-aware.
//   <PracManageSession viewport tab state booking menu sheet dark />
// ════════════════════════════════════════════════════════════
const { useState: useSm } = React;
const SI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  arrow:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18l6-6-6-6"/></svg>,
  edit:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  more:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  video:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 10l5-3v10l-5-3v-4zM3 6h12v12H3z"/></svg>,
  pin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  coin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7z"/></svg>,
  people:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 6a3 3 0 010 5.6M21 20c0-2.6-1.4-4.2-3.5-4.8"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  checkc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>,
  hourglass:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12 7.7L3 21l1.8-6A8.5 8.5 0 1121 11.5z"/></svg>,
  user:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5"/></svg>,
  swap:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>,
  copy:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>,
  pause:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 5v14M15 5v14"/></svg>,
  archive:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8M10 12h4"/></svg>,
  preview:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  spark:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="3"/></svg>,
  lock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>,
  pen:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  signal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 18v-3M12 18V9M19 18V5"/></svg>,
};
const fmtMode = (b) => b.mode==='online' ? 'Online' : (b.venue ? b.venue.split(',')[0] : 'In person');

function Stars({ n }){ return <span style={{display:'inline-flex',gap:2,color:'var(--royale-green)'}}>{[1,2,3,4,5].map(i=><SI.star key={i} style={{width:13,height:13,opacity:i<=n?1:.25}} />)}</span>; }

// ── booking detail sheet (the action layer) ──
function BookingSheet({ b, onClose, onAct }){
  const [confirmCancel,setCC]=useSm(false);
  const P = window.SESS_POLICY;
  const first = b.client.split(' ')[0];
  const pending=b.status==='pending', resch=b.status==='reschedule', past=['completed','cancelled','no_show'].includes(b.status);
  const cancelled=b.status==='cancelled', noshow=b.status==='no_show';
  const act = (a) => onAct && onAct(b.id, a);
  return (
    <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onClose&&onClose(); }}>
      <div className="sb-detail" onClick={e=>e.stopPropagation()}>
        <div className="sb-d-grip"><span /></div>
        <div className="sb-d-head">
          <img className="sb-d-av" src={b.av} alt="" />
          <div><div className="sb-d-name">{b.client}</div><div className="sb-d-sub">{b.date} · {b.time}{b.dur?` · ${b.dur}`:''}</div></div>
          <button className="sb-d-x" onClick={onClose}><SI.x /></button>
        </div>
        <div className="sb-d-body">
          {!past && !confirmCancel && <div className="sb-care"><SI.heart /><div className="sb-care-t">{b.intake==='submitted'
            ? <>Ready to hold space — <strong>{first}’s intake is in</strong>. A moment to read it before you begin.</>
            : b.intake==='draft' ? <>{first} has <strong>started their intake</strong> — you’ll have what they’ve shared so far.</>
            : <>No intake attached to this booking.</>}</div></div>}

          {!past && !confirmCancel && (()=>{ const c=window.SESS_CONTINUITY[b.client]; if(!c) return null; return (
            <div className="sb-cont">
              <div className="sb-cont-top"><span className="sb-cont-ring">{Array.from({length:Math.min(6,Math.max(c.count,1))}).map((_,i)=><span key={i} className={i<c.count?'':'off'} />)}</span><span className="sb-cont-count">{c.count===1?<>First session <em>together</em></>:<>{c.count}{(['th','st','nd','rd'][c.count%10]||'th')} session <em>together</em></>}</span></div>
              <div className="sb-cont-meta"><span>Since <b>{c.since}</b></span><span>Last seen <b>{c.lastSeen}</b></span></div>
              {c.focus && <div className="sb-cont-focus">Working on: {c.focus}</div>}
            </div>
          ); })()}

          {resch && !confirmCancel && <div className="sb-policy"><SI.clock /><div className="sb-policy-t"><strong>{first} asked to reschedule.</strong> New time requested: <strong>{b.reqNew}</strong></div></div>}
          {noshow && <div className="sb-policy"><SI.info /><div className="sb-policy-t">Marked as a <strong>no-show</strong>. No refund applies.</div></div>}

          {confirmCancel ? (
            <div className="sb-policy"><SI.info /><div className="sb-policy-t"><strong>Cancel this session?</strong> Under the <span className="sb-policy-link">{P.name}</span>, {first} is more than 48 hours out — a <strong>full refund of {b.paid}</strong> applies. {first} will be notified kindly.</div></div>
          ) : (<>
            <div className="sb-d-rows">
              <div className="sb-d-row"><span className="sb-d-k"><SI.cal />When</span><span className="sb-d-v">{b.date} · {b.time}{b.tz && <span className="tzmis">{first} is in {b.tz.split('/')[1].replace('_',' ')}</span>}</span></div>
              <div className="sb-d-row"><span className="sb-d-k">{b.mode==='online'?<SI.video />:<SI.pin />}{b.mode==='online'?'Online':'In person'}</span><span className="sb-d-v">{b.mode==='online'?'Heelar session room':(b.venue||'In person')}</span></div>
              <div className="sb-d-row"><span className="sb-d-k"><SI.coin />Paid</span><span className="sb-d-v">{b.paid}</span></div>
            </div>
            {!past && (<>
              <div className="ma-card-t" style={{fontSize:11,letterSpacing:'.04em',color:'var(--fg-4)',marginBottom:9}}>Intake</div>
              {b.intake==='none' ? <div className="sb-ic-row" style={{borderStyle:'dashed',justifyContent:'center',color:'var(--fg-4)',fontSize:12}}>No intake on this booking.</div> : (
                <div className="sb-ic-row"><span className={"sb-ic-mark "+(b.intake==='submitted'?'ok':'await')}>{b.intake==='submitted'?<SI.checkc />:<SI.hourglass />}</span><div className="sb-ic-mid"><div className="sb-ic-t">First-session intake</div><div className={"sb-ic-s"+(b.intake==='submitted'?'':' await')}>{b.intake==='submitted'?'Submitted · 6 answers':'Draft — not finished'}</div></div>{b.intake==='submitted' && <button className="sb-ic-pdf">Review</button>}</div>
              )}
            </>)}
            <div className="sb-links" style={{marginTop:14}}>
              <span className="sb-link"><SI.msg />Message {first}</span>
              <span className="sb-link"><SI.user />View client</span>
            </div>
            {(()=>{ const c=window.SESS_CONTINUITY[b.client]; const notes=(c&&c.notes)||[]; return (
              <div className="sb-notes" style={{marginTop:18}}>
                <div className="sb-notes-head"><span className="sb-notes-t"><SI.pen />Your private notes</span><span className="sb-notes-private"><SI.lock />Only you</span></div>
                {notes.length===0 && <div className="sb-notes-empty">Nothing yet — a sentence to your future self helps you pick up where you left off.</div>}
                {notes.map((n,i)=>(<div className="sb-note" key={i}><div className="sb-note-when">{n.when}</div><div className="sb-note-t">{n.t}</div></div>))}
                {!past && <textarea className="sb-note-add" placeholder={`After today, a note for next time with ${first}…`} />}
              </div>
            ); })()}
          </>)}
        </div>
        <div className="sb-d-foot">
          {confirmCancel ? (<>
            <button className="ma-btn ghost" onClick={()=>setCC(false)}>Keep it</button>
            <button className="ma-btn primary" onClick={()=>act('cancel')}><SI.check />Cancel & refund {b.paid}</button>
          </>) : past ? (
            <button className="ma-btn primary full" onClick={onClose}>Close</button>
          ) : pending ? (<>
            <button className="ma-btn ghost" onClick={()=>act('decline')}>Decline</button>
            <button className="ma-btn primary" onClick={()=>act('confirm')}><SI.check />Confirm</button>
          </>) : resch ? (<>
            <button className="ma-btn ghost" onClick={()=>act('declineResch')}>Decline</button>
            <button className="ma-btn primary" onClick={()=>act('approveResch')}><SI.check />Approve new time</button>
          </>) : b.live ? (<>
            <button className="ma-btn ghost" onClick={()=>setCC(true)}>Cancel</button>
            <button className="ma-btn primary" onClick={()=>act('join')}><SI.video />Join now</button>
          </>) : (<>
            <button className="ma-btn ghost" onClick={()=>setCC(true)}>Cancel</button>
            <button className="ma-btn ghost" onClick={()=>act('reschedule')}><SI.swap />Reschedule</button>
            <button className="ma-btn ghost" onClick={()=>act('noshow')}>No-show</button>
            <button className="ma-btn primary" onClick={()=>act('complete')}><SI.check />Mark complete</button>
          </>)}
        </div>
      </div>
    </div>
  );
}

function BookingRow({ b, onPick, isWeb }){
  const past=['completed','cancelled','no_show'].includes(b.status);
  const label={pending:'Pending',confirmed:'Confirmed',reschedule:'Reschedule',completed:'Completed',cancelled:'Cancelled',no_show:'No-show'}[b.status];
  return (
    <div className="sb-row" role="button" tabIndex={0} onClick={()=>onPick(b)}>
      <img className="sb-av" src={b.av} alt="" />
      <div className="sb-mid">
        <div className="sb-name">{b.client}{b.live && <span className="sb-pill live">Live now</span>}</div>
        <div className="sb-when">{b.mode==='online'?<><SI.video />Online</>:<><SI.pin />{fmtMode(b)}</>}<span>· {b.date} · {b.time}</span>{b.tz && <span className="tzmis">· {b.client.split(' ')[0]} in {b.tz.split('/')[1].replace('_',' ')}</span>}</div>
      </div>
      <div className="sb-r">
        <span className={"sb-pill "+b.status}>{label}</span>
        <span className="sb-amt">{b.paid}</span>
        {!past && b.intake && b.intake!=='none' && <span className={"sb-intake "+(b.intake==='submitted'?'ok':'await')}><SI.doc />{b.intake==='submitted'?'Intake in':'Intake draft'}</span>}
      </div>
    </div>
  );
}

function PracManageSession({ viewport='web', tab='bookings', state='live', booking=null, bfilter='upcoming', menu=false, sheet=false, dark=false }){
  const isWeb = viewport==='web';
  const a = window.SESS;
  const [tb,setTb]=useSm(tab);
  const [bf,setBf]=useSm(bfilter);
  const [sel,setSel]=useSm(booking);
  const [showMenu,setShowMenu]=useSm(menu);
  const [showSheet,setShowSheet]=useSm(sheet);
  const status = state==='draft'?'draft':state==='paused'?'paused':'live';
  const statusLabel = {live:'Live',draft:'Draft',paused:'Paused'}[status];
  // the booking action layer — lifecycle transitions live in state (optimistic)
  const seed = window.SESS_BOOKINGS;
  const [items,setItems]=useSm(()=>[...seed.upcoming,...seed.pending,...seed.past]);
  const [toast,setToast]=useSm(null);
  const flash = (m)=>{ setToast(m); clearTimeout(window.__maToastT); window.__maToastT=setTimeout(()=>setToast(null), 2600); };
  const bucket = (s)=> s==='pending' ? 'pending' : ['completed','cancelled','no_show'].includes(s) ? 'past' : 'upcoming';
  const B = { upcoming: items.filter(i=>bucket(i.status)==='upcoming'), pending: items.filter(i=>i.status==='pending'), past: items.filter(i=>bucket(i.status)==='past') };
  const act = (id, action) => {
    if(action==='join'){ flash('Opening the session room…'); setSel(null); return; }
    if(action==='reschedule'){ flash('Proposing a new time — the client will be asked'); setSel(null); return; }
    setItems(prev => prev.map(it=>{
      if(it.id!==id) return it; const first=it.client.split(' ')[0];
      switch(action){
        case 'confirm':       flash(`Confirmed — ${first} will be notified`); return {...it,status:'confirmed'};
        case 'decline':       flash(`Declined — ${first} will be told kindly`); return {...it,status:'cancelled',live:false};
        case 'approveResch':  flash('New time approved'); { const parts=(it.reqNew||'').split(' · '); return {...it,status:'confirmed',date:parts[0]||it.date,time:parts[1]||it.time,reqNew:null,live:false}; }
        case 'declineResch':  flash('Kept the original time'); return {...it,status:'confirmed',reqNew:null};
        case 'cancel':        flash(`Cancelled · ${it.paid} refunded to ${first}`); return {...it,status:'cancelled',refund:it.paid,live:false};
        case 'complete':      flash('Marked complete'); return {...it,status:'completed',live:false};
        case 'noshow':        flash('Marked as a no-show'); return {...it,status:'no_show',live:false};
        default: return it;
      }
    }));
    setSel(null);
  };
  const openEditor = () => { if(window.__maEdit) window.__maEdit(); else flash('Opening the authoring canvas…'); };

  const Bookings = () => {
    if(state==='loading') return <div>{[0,1,2].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'45%'}} /><div className="pc-skel-l" style={{width:'70%',marginTop:8}} /></div></div>)}</div>;
    if(state==='draft') return <div className="sb-empty"><div className="ma-statebox-star" style={{width:40,height:40,margin:'0 auto 14px',opacity:.5}}><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div><div className="sb-empty-h">Not live yet</div><div className="sb-empty-p">This session is a draft. Publish it and clients can start booking — their bookings will appear here.</div><button className="ma-btn primary" style={{margin:'18px auto 0'}} onClick={()=>setTb('edit')}><SI.edit />Continue editing</button></div>;
    const list = B[bf]||[];
    const nx = bf==='upcoming' && list[0];
    return (<>
      <div className="sb-filter">
        {[['upcoming','Upcoming',B.upcoming.length],['pending','Pending',B.pending.length],['past','Past',B.past.length]].map(([k,l,n])=>(
          <button key={k} className={(k==='pending'?'pending ':'')+(bf===k?'on':'')} onClick={()=>setBf(k)}>{l}<span className="n">{n}</span></button>
        ))}
      </div>
      {nx && (()=>{ const c=window.SESS_CONTINUITY[nx.client]; return (
        <div className="sb-next" onClick={()=>setSel(nx)}>
          <div className="sb-next-l">
            <div className="sb-next-eye">{nx.live ? <><span className="live">Live now</span>Up next</> : <><SI.spark style={{width:13,height:13}} />Up next · {nx.date}</>}</div>
            <div className="sb-next-who"><img className="sb-next-av" src={nx.av} alt="" /><div><div className="sb-next-name">{nx.client}</div><div className="sb-next-meta"><span>{nx.time} · {nx.dur}</span>{nx.mode==='online'?<span><SI.video />Online</span>:<span><SI.pin />{fmtMode(nx)}</span>}{nx.intake==='submitted' && <span style={{color:'var(--royale-green)'}}><SI.doc />Intake in</span>}</div></div></div>
            {c && c.notes && c.notes[0] && <div className="sb-next-thread">{c.count>1?`${c.count} sessions in — `:''}“{c.notes[0].t.split('.')[0]}.”</div>}
          </div>
          <div className="sb-next-r">
            {nx.mode==='online' && <button className="sb-next-join" onClick={(e)=>{e.stopPropagation();flash('Opening the session room…');}}><SI.video />{nx.live?'Join now':'Join room'}</button>}
            <button className="sb-next-prep" onClick={(e)=>{e.stopPropagation();setSel(nx);}}>Prepare · review intake</button>
          </div>
        </div>
      ); })()}
      {nx && <div className="sb-section-eye">Later</div>}
      {state==='zero' || list.length===0 ? (
        <div className="sb-empty"><div className="sb-empty-h">{bf==='pending'?'Nothing awaiting confirmation':bf==='past'?'No past bookings yet':'No bookings yet'}</div><div className="sb-empty-p">{bf==='upcoming'?'Your session is live and bookable. When clients book, they’ll appear here — calm and in order.':'Nothing here right now.'}</div></div>
      ) : (
        <div className="sb-list">{list.slice(nx?1:0).map(b=><BookingRow key={b.id} b={b} onPick={setSel} isWeb={isWeb} />)}</div>
      )}
    </>);
  };

  const Stats = () => {
    if(state==='loading') return <div>{[0,1,2].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'40%'}} /><div className="pc-skel-l" style={{width:'65%',marginTop:8}} /></div></div>)}</div>;
    return (<>
      <div className="ma-kpis">
        <div className="ma-kpi"><div className="ma-kpi-l"><SI.cal />Booked</div><div className="ma-kpi-v">{B.upcoming.length}</div><div className="ma-kpi-sub">upcoming · 64 held</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><SI.people />Repeat clients</div><div className="ma-kpi-v">42%</div><div className="ma-kpi-sub">return for more</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><SI.star />Rating</div><div className="ma-kpi-v">{a.rating}</div><div className="ma-kpi-sub">{a.reviews} reviews</div></div>
      </div>
      <div className="ma-revenue"><span className="ma-revenue-ic"><SI.coin /></span><div className="ma-revenue-tx"><div className="ma-revenue-t">Earned from this session</div><div className="ma-revenue-v">£5,440 · this year</div></div><span className="ma-revenue-note">85% you keep</span></div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">Bookings over time</span><div className="ma-range">{['7d','30d','All'].map((r,i)=><button key={r} className={i===1?'on':''}>{r}</button>)}</div></div>
        <div className="ma-chart">{window.SESS_SERIES.map((v,i)=>(<div className={"ma-chart-col"+(i===window.SESS_SERIES.length-1?' last':'')} key={i}><div className="ma-chart-bar" style={{height:`${Math.max(8,v*10)}%`}} /><span className="ma-chart-lbl">{['Apr 21','Apr 28','May 5','May 12','May 19','May 26','Jun 2','Jun 9'][i]}</span></div>))}</div>
      </div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">Where clients are</span><span className="ma-kpi-flag"><SI.info />Sample · needs backend</span></div>
        <div className="ma-geo">{window.SESS_GEO.map(g=>(<div className="ma-geo-row" key={g.c}><span className="ma-geo-c">{g.c}</span><div className="ma-geo-track"><span style={{width:g.p+'%'}} /></div><span className="ma-geo-p">{g.p}%</span></div>))}</div>
      </div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">Reflections on this session</span><span className="ma-card-meta">{a.reviews} reviews · {a.rating}★</span></div>
        <div className="ma-refs">{window.SESS_REVIEWS.map((r,i)=>(<div className="ma-ref" key={i}><img src={r.av} alt="" /><div><div style={{marginBottom:4}}><Stars n={r.rating} /></div><div className="ma-ref-t">“{r.t}”</div><div className="ma-ref-by">{r.who} · {r.when}</div></div></div>))}</div>
      </div>
    </>);
  };

  const Preview = () => {
    const [pv,setPv]=useSm('app');
    return (<>
      <div style={{display:'flex',justifyContent:'center',marginBottom:16}}><div className="ma-range" style={{padding:4}}><button className={pv==='app'?'on':''} onClick={()=>setPv('app')} style={{padding:'7px 16px',fontSize:12.5}}>App</button><button className={pv==='desktop'?'on':''} onClick={()=>setPv('desktop')} style={{padding:'7px 16px',fontSize:12.5}}>Desktop</button></div></div>
      <p className="ma-preview-intro">This is exactly how a client sees & books it.</p>
      {pv==='app' ? (
        <div className="ma-preview-stage"><div className="ma-phone"><div className="ma-phone-screen">{window.SessionDetail ? <window.SessionDetail avail="open" /> : <div style={{padding:24,color:'var(--fg-4)'}}>Loading…</div>}</div></div></div>
      ) : isWeb ? (
        <div className="ma-preview-stage"><div className="ma-webframe">{window.SessionPage ? <window.SessionPage state="rest" viewport="desktop" /> : <div style={{padding:24,color:'var(--fg-4)'}}>Loading…</div>}</div></div>
      ) : (
        <div className="ma-preview-stage"><div className="ma-webmini"><div className="ma-webmini-scale"><div className="ma-webmini-page">{window.SessionPage ? <window.SessionPage state="rest" viewport="desktop" /> : null}</div></div></div></div>
      )}
      {!isWeb && pv==='desktop' && <p style={{textAlign:'center',fontSize:12,color:'var(--fg-5)',marginTop:12}}>The full desktop layout, shown to scale.</p>}
    </>);
  };

  const Edit = () => (
    <div className="ma-edit-entry">
      <div className="ma-edit-lead"><span className="ma-edit-lead-ic"><SI.edit /></span><div><div className="ma-edit-lead-t">Edit this session</div><div className="ma-edit-lead-s">Opens the authoring canvas pre-filled — title, duration, who it’s for, price, online/location, the intake + consent forms that apply, and availability.</div></div></div>
      <div className="ma-phases">{[['edit','Details','Title, description, duration'],['signal','Who it’s for','Experience level · all levels'],['coin','Price & place','£85 · online or location'],['doc','Forms','Intake + consent that apply'],['cal','Availability','When it can be booked']].map(([ic,t,s],i)=>{const G=SI[ic];return (<div className="ma-phase" key={i} role="button" tabIndex={0} onClick={openEditor} style={{cursor:'pointer'}}><span className="ma-phase-n">{i+1}</span><span className="ma-edit-lead-ic" style={{width:34,height:34,background:'transparent',color:'var(--royale-green)'}}>{G&&<G />}</span><div className="ma-phase-mid"><div className="ma-phase-t">{t}</div><div className="ma-phase-s">{s}</div></div><span className="ma-phase-arr"><SI.arrow /></span></div>);})}</div>
      <button className="ma-btn primary" style={{width:'100%'}} onClick={openEditor}><SI.edit />Open the editor</button>
    </div>
  );

  return (
    <div className={"ma "+(isWeb?'web':'mobile')+(dark?' dark':'')} onClick={()=>showMenu&&setShowMenu(false)}>
      <div className="ma-wrap">
        <button className="ma-back"><SI.back />Offerings</button>
        <div className="ma-head">
          <div className="ma-cover"><img src={a.cover} alt="" /><div className="ma-cover-veil" /><div className="ma-pill-type"><SI.heart style={{width:12,height:12}} />Session</div><div className="ma-pill-status"><span className={"ma-status glass "+status}><span className="sdot" />{statusLabel}</span></div></div>
          <div className="ma-head-main">
            <div className="ma-head-chips"><span className="ma-chip"><SI.heart style={{width:12,height:12}} />1:1 session</span><span className={"ma-status "+status}><span className="sdot" />{statusLabel}</span></div>
            <h1 className="ma-title">{a.title}</h1>
            <div className="ma-meta-row"><span className="m"><SI.clock />{a.duration}</span><span className="m"><SI.coin />{a.price}</span><span className="m"><SI.video />Online</span><span className="m"><SI.signal />All levels</span><span className="m"><SI.star />{a.rating} · {a.reviews}</span></div>
          </div>
          <div className="ma-head-actions" style={{position:'relative'}}>
            <button className="ma-btn ghost" onClick={()=>setTb('preview')}><SI.preview />Preview as client</button>
            <button className="ma-btn primary" onClick={()=>setTb('edit')}><SI.edit />Edit</button>
            <button className="ma-icon-btn" onClick={(e)=>{e.stopPropagation();setShowMenu(m=>!m);}}><SI.more /></button>
            {showMenu && <div className="ma-menu" onClick={e=>e.stopPropagation()}>
              <button><SI.copy />Duplicate</button>
              <button><SI.pause />Pause new bookings</button>
              <button><SI.preview />Unpublish</button>
              <div className="ma-menu-div" />
              <button className="amber"><SI.archive />Archive</button>
            </div>}
          </div>
        </div>

        <div className="ma-tabs">
          {[['bookings','Bookings'],['stats','Stats'],['preview','Preview'],['edit','Edit']].map(([k,l])=>(
            <button key={k} className={"ma-tab"+(tb===k?' on':'')} onClick={()=>setTb(k)}>{l}</button>
          ))}
        </div>

        {tb==='bookings' && <Bookings />}
        {tb==='stats' && <Stats />}
        {tb==='preview' && <Preview />}
        {tb==='edit' && <Edit />}
      </div>

      {!isWeb && (
        <div className="ma-mobile-actions"><button className="ma-btn primary" onClick={()=>setTb('edit')}><SI.edit />Edit</button><button className="ma-icon-btn" onClick={()=>setShowSheet(true)}><SI.more /></button></div>
      )}
      {sel && <BookingSheet b={sel} onClose={()=>setSel(null)} onAct={act} />}
      {showSheet && (
        <div className="ma-sheet-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setShowSheet(false); }}>
          <div className="ma-sheet"><div className="ma-sheet-grip"><span /></div>
            <button><SI.copy />Duplicate</button><button><SI.pause />Pause new bookings</button><button><SI.preview />Unpublish</button>
            <div style={{height:1,background:'var(--border-soft)',margin:'5px 22px'}} /><button className="amber"><SI.archive />Archive</button>
          </div>
        </div>
      )}
      {toast && <div className="ma-toast"><span className="ma-toast-dot" />{toast}</div>}
    </div>
  );
}
window.PracManageSession = PracManageSession;
