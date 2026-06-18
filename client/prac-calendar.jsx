/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner Calendar (web + mobile). Reuses the wired UX:
// month/week/day/agenda · availability rules · block-time · bookings ·
// event detail with intake + consent review + join. Native re-skin.
//   <PracCalendar viewport="web|mobile" tab view detail sheet mode dark />
// ════════════════════════════════════════════════════════════
const { useState: useCalS } = React;
const CI = {
  chevL:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  chevR:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18l6-6-6-6"/></svg>,
  globe:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"/></svg>,
  video:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 10l5-3v10l-5-3v-4zM3 6h12v12H3z"/></svg>,
  pin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  coin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  checkc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>,
  hourglass:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2l-1.8 1.7-1.8-1.7a5 5 0 00-7 7.2l8.8 8.4 8.8-8.4a5 5 0 000-7z"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7L12 2.4z"/></svg>,
};
const fmtH = (h) => { const hr=Math.floor(h); const m=Math.round((h-hr)*60); const ap=hr>=12?'pm':'am'; const h12=hr>12?hr-12:(hr===0?12:hr); return `${h12}:${String(m).padStart(2,'0')}${ap}`; };
const durLabel = (d) => d>=1 ? (d%1===0?`${d}h`:`${Math.floor(d)}h ${Math.round((d%1)*60)}m`) : `${Math.round(d*60)}m`;
// greedily lane overlapping events within a day so they sit side-by-side
function layoutDay(list){
  const sorted=[...list].sort((a,b)=>a.startH-b.startH || b.durH-a.durH);
  const res=[]; let cl=[]; let clEnd=-1;
  const flush=()=>{ cl.forEach((e,i)=>res.push({ev:e,col:i,cols:cl.length})); cl=[]; };
  sorted.forEach(e=>{ const end=e.startH+e.durH; if(cl.length && e.startH<clEnd-0.01){ cl.push(e); clEnd=Math.max(clEnd,end); } else { flush(); cl=[e]; clEnd=end; } });
  flush(); return res;
}
const isBlockKind = (k)=> k==='time_off'||k==='hold'||k==='external_busy';

// ── shared: event detail (panel on web / sheet on mobile) ──
function EventDetail({ ev, surface, onClose }){
  const A = window.ACCENT, KL = window.KIND_LABEL;
  const accent = A[ev.kind] || A.session;
  const kindLabel = ev.kind==='session' ? '1:1 session' : (KL[ev.kind]||'Session');
  const isBooking = (ev.id||'').startsWith('booking:');
  const now=window.CAL_NOW_H; const today=ev.day===window.CAL_TODAY;
  const start=ev.startH, end=ev.startH+ev.durH; const minsUntil=Math.round((start-now)*60);
  const live = today && start<=now && end>=now;
  const ended = today && end<now;
  const joinable = ev.mode==='online' && today && (live || (minsUntil>=0 && minsUntil<=15));
  const upcomingToday = ev.mode==='online' && today && minsUntil>15;
  const cancelled = ev.status==='cancelled'; const resch = ev.status==='reschedule';
  const first = (ev.client||'').split(' ')[0];
  return (
    <div className={(surface==='mobile'?'pcm-detail-scrim':'pcw-detail-scrim')+' pc-detail-scrim'} onClick={(e)=>{ if(e.target===e.currentTarget) onClose&&onClose(); }}>
      <div className="pc-detail" style={{['--accent']:accent}} onClick={e=>e.stopPropagation()}>
        <div className="pc-detail-grip"><span /></div>
        <div className="pc-detail-head">
          <span className="pc-detail-kind"><span className="dot" />{kindLabel}{ev.status==='pending' && <span className="pc-pill pending" style={{marginLeft:4}}>Pending</span>}{resch && <span className="pc-pill pending" style={{marginLeft:4}}>Reschedule</span>}{cancelled && <span className="pc-pill cancelled" style={{marginLeft:4}}>Cancelled</span>}{live && <span className="pc-pill live" style={{marginLeft:4}}>Live now</span>}</span>
          <button className="pc-detail-x" onClick={onClose} aria-label="Close"><CI.x /></button>
        </div>
        <div className="pc-detail-body">
          <h2 className="pc-detail-title">{ev.title}</h2>
          {ev.client && <div className="pc-detail-with">{ev.clientAv && <img src={ev.clientAv} alt="" />}with <strong>{ev.client}</strong></div>}

          {cancelled && <div className="pc-flag amber"><CI.info /><div><strong>{first} cancelled this session.</strong><div className="pc-flag-sub"><span className="pc-flag-check"><CI.check /></span><span>A full refund is on its way — £{Number(ev.price||0).toFixed(2)} back to their card. Nothing for you to do.</span></div></div></div>}
          {resch && <div className="pc-flag amber"><CI.clock /><div><strong>{first} asked to move this.</strong><div className="pc-flag-sub">New time requested: <strong style={{color:'var(--fg-1)'}}>{ev.reqNew}</strong></div></div></div>}

          {isBooking && !cancelled && ev.intake && ev.intake!=='none' && (
            <div className="pc-ready"><CI.heart /><div className="pc-ready-t">{ev.intake==='submitted'
              ? <>Ready to hold space — <strong>{first}’s intake is in</strong>. A moment to read it before you begin.</>
              : <>{first} has <strong>started their intake</strong> but not finished it. You’ll have what they’ve shared so far.</>}</div></div>
          )}

          <div className="pc-rows">
            <div className="pc-row"><span className="pc-row-k"><CI.cal />When</span><span className="pc-row-v">{ev.day===window.CAL_TODAY?'Today':window.CAL_DAYS[ev.day]} · {fmtH(ev.startH)}–{fmtH(ev.startH+ev.durH)}{ev.clientTz && <span className="tzmis">{first} is in {ev.clientTz.split('/')[1].replace('_',' ')} — {fmtH(ev.startH-5)} their time</span>}</span></div>
            <div className="pc-row"><span className="pc-row-k"><CI.clock />Duration</span><span className="pc-row-v">{durLabel(ev.durH)}</span></div>
            <div className="pc-row"><span className="pc-row-k">{ev.mode==='online'?<CI.video />:<CI.pin />}{ev.mode==='online'?'Online':'In person'}</span><span className="pc-row-v">{ev.mode==='online'?'Heelar session room':(ev.venue||'In person')}</span></div>
            {ev.full && <div className="pc-row"><span className="pc-row-k"><CI.info />Capacity</span><span className="pc-row-v">{ev.client} · <span style={{color:'var(--amber)'}}>{ev.waitlist} on waitlist</span></span></div>}
            {ev.price!=null && ev.price>0 && <div className="pc-row"><span className="pc-row-k"><CI.coin />Amount</span><span className="pc-row-v">£{Number(ev.price).toFixed(2)}</span></div>}
          </div>

          {ev.notes && <div className="pc-notes"><div className="lbl">Notes</div>{ev.notes}</div>}

          {isBooking && !cancelled && (ev.consent && ev.consent!=='none') && (<>
            <div className="pc-sec-lbl">Consent</div>
            <div className="pc-ic">
              <div className="pc-ic-row">
                <span className={"pc-ic-mark "+(ev.consent==='signed'?'ok':'await')}>{ev.consent==='signed'?<CI.checkc />:<CI.hourglass />}</span>
                <div className="pc-ic-mid"><div className="pc-ic-t">Practitioner liability consent</div><div className={"pc-ic-s"+(ev.consent==='signed'?'':' await')}>{ev.consent==='signed'?<>Signed by {first} · 24 May · v3</>:<>Awaiting {first}’s signature · v3</>}</div></div>
                {ev.consent==='signed' && <button className="pc-ic-pdf">PDF</button>}
              </div>
            </div>
          </>)}

          {isBooking && !cancelled && (<>
            <div className="pc-sec-lbl">Intake</div>
            {ev.intake==='none' ? (
              <div className="pc-ic-none">No intake form attached to this session.</div>
            ) : (
              <div className="pc-ic">
                <div className="pc-ic-row">
                  <span className={"pc-ic-mark "+(ev.intake==='submitted'?'ok':'await')}>{ev.intake==='submitted'?<CI.checkc />:<CI.hourglass />}</span>
                  <div className="pc-ic-mid"><div className="pc-ic-t">First-session intake</div><div className={"pc-ic-s"+(ev.intake==='submitted'?'':' await')}>{ev.intake==='submitted'?<>Submitted 24 May · 6 answers</>:<>Draft — {first} hasn’t finished it yet</>}</div></div>
                  {ev.intake==='submitted' && <button className="pc-ic-pdf">View</button>}
                </div>
              </div>
            )}
          </>)}
        </div>
        <div className="pc-detail-foot">
          {cancelled ? (
            <button className="pc-btn primary" onClick={onClose}>Close</button>
          ) : resch ? (<>
            <button className="pc-btn ghost" onClick={onClose}>Decline</button>
            <button className="pc-btn amber"><CI.check />Approve new time</button>
          </>) : ev.status==='pending' ? (<>
            <button className="pc-btn ghost" onClick={onClose}>Decline</button>
            <button className="pc-btn amber"><CI.check />Confirm booking</button>
          </>) : ended ? (<>
            <button className="pc-btn ghost" onClick={onClose}>Close</button>
            <button className="pc-btn primary"><CI.heart />Leave a reflection</button>
          </>) : joinable ? (<>
            <button className="pc-btn ghost" onClick={onClose}>Close</button>
            <button className="pc-btn primary"><CI.video />{live?'Join now':'Join session room'}</button>
          </>) : upcomingToday ? (<>
            <button className="pc-btn ghost" onClick={onClose}>Close</button>
            <button className="pc-btn primary" disabled>Join in {minsUntil}m</button>
          </>) : (
            <button className="pc-btn primary" onClick={onClose}>Close</button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── shared sub-renders ──
const KpiRow = () => { const k=window.CAL_KPIS; const A=window.ACCENT;
  return (<div className="pc-kpis">
    {[['total','This week',null],['session','Sessions',A.session],['workshop','Workshops',A.workshop],['course','Courses',A.course],['circle','Circles',A.circle]].map(([key,label,c])=>(
      <div className="pc-kpi" key={key}><div className="pc-kpi-val">{k[key]}</div><div className="pc-kpi-label">{c && <span className="dot" style={{background:c}} />}{label}</div></div>
    ))}
  </div>); };

function AgendaList({ onPick }){
  const A=window.ACCENT, KL=window.KIND_LABEL;
  return (
    <div className="pc-agenda">
      {window.CAL_AGENDA.map(grp=>(
        <div key={grp.date}>
          <div className="pc-agenda-day-head"><span className={"pc-agenda-day-name"+(grp.today?' today':'')}>{grp.day}</span><span className="pc-agenda-day-date">{grp.date}</span></div>
          <div className="pc-agenda-list">
            {grp.events.length===0 ? <div className="pc-empty"><div className="pc-empty-h">A clear day</div><div className="pc-empty-p">Nothing booked. A good window to create, or simply rest.</div></div>
            : grp.events.map(ev=>{ const block=isBlockKind(ev.kind); const accent=block?A.block:(A[ev.kind]||A.session);
              const cancelled=ev.status==='cancelled'; const resch=ev.status==='reschedule';
              const blockLabel=ev.kind==='external_busy'?'Busy · synced':(KL[ev.kind]||'Blocked');
              return (
              <button key={ev.id} className={"pc-acard"+(block?' block':'')+(cancelled?' cancelled':'')} style={{['--accent']:accent}} onClick={()=>!block&&onPick(ev)}>
                <div className="pc-acard-time"><div className="t">{fmtH(ev.startH)}</div><div className="dur">{durLabel(ev.durH)}</div></div>
                {!block && ev.clientAv && <img className="pc-acard-av" src={ev.clientAv} alt="" />}
                <div className="pc-acard-body">
                  <div className="pc-acard-type" style={{color:accent}}>{block?blockLabel:(ev.kind==='session'?'Session':KL[ev.kind])}{ev.full && <span> · full</span>}</div>
                  <div className="pc-acard-title">{ev.title}</div>
                  {!block && <div className="pc-acard-meta">{ev.mode==='online'?<><CI.video />Online</>:<><CI.pin />{ev.venue?ev.venue.split(',')[0]:'In person'}</>}{ev.client && <span>· {ev.client}</span>}</div>}
                </div>
                {!block && <div className="pc-acard-r">
                  {cancelled?<span className="pc-pill cancelled">Cancelled</span>:resch?<span className="pc-pill pending">Reschedule</span>:ev.status==='pending'?<span className="pc-pill pending">Pending</span>:<span className="pc-pill confirmed">Confirmed</span>}
                  {!cancelled && ev.intake==='submitted' && <span className="pc-acard-mode" title="Intake in"><CI.doc /></span>}
                </div>}
              </button>
            ); })}
          </div>
        </div>
      ))}
    </div>
  );
}

function WeekGrid({ day=false, onPick }){
  const A=window.ACCENT; const days = day ? [window.CAL_TODAY] : [0,1,2,3,4,5,6];
  const evs = window.CAL_EVENTS;
  return (
    <div className="pc-grid-card">
      <div className={"pc-grid"+(day?' day':'')}>
        <div className="pc-grid-corner" />
        {days.map(di=>(
          <div key={di} className={"pc-dayhead"+(di===window.CAL_TODAY?' today':'')}>
            <div className="pc-dayhead-name">{window.CAL_DAYS[di]}</div><div className="pc-dayhead-num">{window.CAL_DATES[di]}</div>
          </div>
        ))}
        <div className="pc-timecol">{window.CAL_HOURS.map(h=><div className="pc-time" key={h}>{h}</div>)}</div>
        {days.map(di=>(
          <div key={di} className={"pc-daycol"+(di===window.CAL_TODAY?' today':'')}>
            {window.CAL_HOURS.map((h,i)=><div className="pc-hourline" key={i} />)}
            {layoutDay(evs.filter(e=>e.day===di)).map(({ev,col,cols})=>{ const block=isBlockKind(ev.kind); const accent=block?A.block:(A[ev.kind]||A.session);
              const top=(ev.startH-window.CAL_GRID_START)*window.CAL_HOUR_PX; const h=Math.max(34,ev.durH*window.CAL_HOUR_PX-3);
              const left=`calc(${col*(100/cols)}% + 3px)`; const width=`calc(${100/cols}% - 6px)`;
              const cancelled=ev.status==='cancelled'; const resch=ev.status==='reschedule';
              return (
                <div key={ev.id} className={"pc-ev"+(ev.status==='pending'?' pending pendingtag':'')+(block?' block':'')+(cancelled?' cancelled':'')+(resch?' pendingtag':'')} style={{top,height:h,left,width,right:'auto',['--accent']:accent}} onClick={()=>!block&&onPick(ev)}>
                  <div className="pc-ev-time">{ev.mode==='online'?<CI.video />:block?null:<CI.pin />}{fmtH(ev.startH)}</div>
                  <div className="pc-ev-title">{ev.title}</div>
                  {!block && ev.client && h>46 && <div className="pc-ev-client">{ev.client}</div>}
                </div>
              ); })}
            {di===window.CAL_TODAY && <div className="pc-nowline" style={{top:(window.CAL_NOW_H-window.CAL_GRID_START)*window.CAL_HOUR_PX}}><span /></div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function MonthGrid({ onPickDay }){
  const dots=window.CAL_MONTH_DOTS, A=window.ACCENT;
  const first=0; // June 2026 starts Mon (demo) → index 0
  const daysIn=30; const cells=[];
  for(let i=0;i<first;i++) cells.push(<div key={'e'+i} className="pc-month-cell empty" />);
  for(let d=1;d<=daysIn;d++){ const today=d===11; const dd=dots[d]||[];
    cells.push(<div key={d} className={"pc-month-cell"+(today?' today':'')} onClick={()=>onPickDay&&onPickDay(d)}>
      <div className="pc-month-num">{d}</div>
      {dd.length>0 && <div className="pc-month-dots">{dd.map((k,i)=><span key={i} className="pc-month-dot" style={{background:A[k]||A.session}} />)}</div>}
    </div>);
  }
  return (<div className="pc-month"><div className="pc-month-grid">
    {window.CAL_DAYS.map(d=><div key={d} className="pc-month-dow">{d}</div>)}
    {cells}
  </div></div>);
}

function Availability({ paused, setPaused, firstRun }){
  const rules = firstRun ? window.CAL_RULES_EMPTY : window.CAL_RULES;
  return (<>
    {firstRun && <div className="pc-firstrun"><div className="pc-firstrun-star"><window.NorthStar outer="var(--accent-session)" cut="var(--bg-surface)" /></div><div className="pc-firstrun-h">Set your first hours</div><div className="pc-firstrun-p">Tell clients when you’re open to sit with them. Add a few hours below — you can change them any time.</div></div>}
    <div className="pc-avail-status">
      <div className="pc-avail-status-l"><span className={"pc-avail-dot "+(paused?'paused':'active')} />
        <div><div className="pc-avail-t">Calendar {paused?<em>paused</em>:<em>active</em>}</div><div className="pc-avail-s">{paused?'Clients can’t book new sessions right now.':'Clients can book during your available hours.'}</div></div></div>
      <button className={paused?'pc-today-btn':'pc-btn ghost'} style={{flex:'none'}} onClick={()=>setPaused(!paused)}>{paused?'Reactivate':'Pause bookings'}</button>
    </div>
    <div className="pc-card">
      <div className="pc-card-head"><span className="pc-card-title">Weekly hours</span><span className="pc-card-hint">Tap a slot to remove</span></div>
      <div className="pc-wk">
        {rules.map(r=>(
          <div className="pc-wk-row" key={r.day}>
            <span className={"pc-wk-day "+(r.active?'active':'off')}>{r.day}</span>
            <div className="pc-wk-slots">
              {r.slots.length? r.slots.map((s,i)=><span className="pc-wk-slot" key={i}>{s}</span>) : <span className="pc-wk-off">Unavailable</span>}
              <button className="pc-wk-add"><CI.plus /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="pc-card">
      <div className="pc-card-head"><span className="pc-card-title">Across time zones</span><span className="pc-card-hint">Your 2:00pm, seen by clients</span></div>
      <div className="pc-tzp">
        {window.CAL_TZ_PREVIEW.map(v=>(<div className={"pc-tzp-row"+(v.you?' you':'')} key={v.label}><span className="l">{v.label}</span><span className="t">{v.time}</span></div>))}
      </div>
    </div>
  </>);
}

function Bookings(){
  const [seg,setSeg]=useCalS('upcoming');
  const up=window.CAL_EVENTS.filter(e=>(e.id||'').startsWith('booking:')&&e.client&&!/\d/.test(e.client));
  return (<>
    <div className="pc-bk-seg">
      <button className={seg==='upcoming'?'on':''} onClick={()=>setSeg('upcoming')}>Upcoming</button>
      <button className={seg==='past'?'on':''} onClick={()=>setSeg('past')}>Past</button>
    </div>
    <div className="pc-bk-list">
      {seg==='past' ? <div className="pc-empty"><div className="pc-empty-h">No past bookings yet</div><div className="pc-empty-p">Completed sessions will gather here.</div></div>
      : up.map(b=>(
        <div className="pc-bk" key={b.id}>
          <img className="pc-bk-av" src={b.clientAv} alt="" />
          <div className="pc-bk-mid"><div className="pc-bk-name">{b.client}</div><div className="pc-bk-svc">{b.title}</div></div>
          <div className="pc-bk-when">{window.CAL_DAYS[b.day]} · {fmtH(b.startH)}</div>
          <div className="pc-bk-amt">{b.price?`£${b.price}`:'—'}</div>
        </div>
      ))}
    </div>
  </>);
}

const SkeletonList = () => (<div>{[0,1,2,3].map(i=>(<div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'60%'}} /><div className="pc-skel-l" style={{width:'40%',marginTop:8}} /></div></div>))}</div>);

function PracCalendar({ viewport='web', tab='schedule', view, detail=null, sheet=null, mode=null, availFirstRun=false, dark=false }){
  const isWeb = viewport==='web';
  const [tb,setTb]=useCalS(tab);
  const [vw,setVw]=useCalS(view || (isWeb?'week':'agenda'));
  const [sel,setSel]=useCalS(detail);
  const [paused,setPaused]=useCalS(false);
  const [blockOpen,setBlockOpen]=useCalS(sheet==='block');
  const [mMonth,setMMonth]=useCalS(false); // mobile month toggle

  const Schedule = () => {
    if(mode==='loading') return <SkeletonList />;
    if(mode==='error') return <div className="pc-errbar"><CI.info />Couldn’t load your calendar just now — your sessions are safe. <em>Try again in a moment.</em></div>;
    if(mode==='empty') return <div className="pc-empty"><div className="pc-empty-star"><window.NorthStar outer="var(--accent-session)" cut="var(--bg-surface)" /></div><div className="pc-empty-h">A clear week</div><div className="pc-empty-p">Nothing booked yet. When clients book, their sessions appear here — calm and in order.</div></div>;
    if(isWeb){
      return (<>
        <KpiRow />
        <div className="pc-toolbar">
          <div className="pc-nav">
            {vw!=='day' && <button className="pc-nav-btn"><CI.chevL /></button>}
            <span className="pc-nav-label">{vw==='month'?'June 2026':vw==='day'?'Wed 11 June':window.CAL_WEEK_LABEL}</span>
            {vw!=='day' && <button className="pc-nav-btn"><CI.chevR /></button>}
            <button className="pc-today-btn">Today</button>
          </div>
          <div className="pc-viewswitch">
            {['day','week','month','agenda'].map(v=><button key={v} className={vw===v?'on':''} onClick={()=>setVw(v)}>{v[0].toUpperCase()+v.slice(1)}</button>)}
          </div>
        </div>
        {vw==='week' && <WeekGrid onPick={setSel} />}
        {vw==='day' && <WeekGrid day onPick={setSel} />}
        {vw==='month' && <MonthGrid onPickDay={()=>setVw('day')} />}
        {vw==='agenda' && <AgendaList onPick={setSel} />}
      </>);
    }
    // mobile schedule = agenda-first, month secondary
    return (<>
      <div style={{display:'flex',justifyContent:'center',marginBottom:16}}>
        <div className="pc-mini-toggle"><button className={!mMonth?'on':''} onClick={()=>setMMonth(false)}>Agenda</button><button className={mMonth?'on':''} onClick={()=>setMMonth(true)}>Month</button></div>
      </div>
      {mMonth ? <MonthGrid onPickDay={()=>setMMonth(false)} /> : <AgendaList onPick={setSel} />}
    </>);
  };

  return (
    <div className={"pc "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="pc-wrap">
        <div className="pc-head">
          <div className="pc-eye"><span className="dot" />Your studio · {window.CAL_TZ.split('/')[1].replace('_',' ')}</div>
          <h1 className="pc-h">The <em>week</em> ahead</h1>
          <p className="pc-sub">Held sessions, circles, workshops — and the protected hours between.</p>
        </div>
        <div className="pc-tabs">
          {[['schedule','Schedule'],['availability','Availability'],['bookings','Bookings']].map(([k,l])=>(
            <button key={k} className={"pc-tab"+(tb===k?' on':'')} onClick={()=>setTb(k)}>{l}{k==='bookings' && <span className="n">7</span>}</button>
          ))}
        </div>
        {tb==='schedule' && <Schedule />}
        {tb==='availability' && <Availability paused={paused} setPaused={setPaused} firstRun={availFirstRun} />}
        {tb==='bookings' && <Bookings />}
      </div>
      {sel && <EventDetail ev={sel} surface={viewport} onClose={()=>setSel(null)} />}
      {blockOpen && <BlockSheet surface={viewport} onClose={()=>setBlockOpen(false)} />}
    </div>
  );
}

// ── block-time (sheet on mobile / modal on web) ──
function BlockSheet({ surface, onClose }){
  return (
    <div className={(surface==='mobile'?'pcm-detail-scrim':'pcw-detail-scrim')+' pc-detail-scrim'} onClick={(e)=>{ if(e.target===e.currentTarget) onClose&&onClose(); }}>
      <div className="pc-detail" style={{['--accent']:'var(--fill-muted)'}} onClick={e=>e.stopPropagation()}>
        <div className="pc-detail-grip"><span /></div>
        <div className="pc-detail-head"><span className="pc-detail-kind" style={{color:'var(--fg-3)'}}>Block time</span><button className="pc-detail-x" onClick={onClose}><CI.x /></button></div>
        <div className="pc-detail-body">
          <p style={{fontSize:13.5,color:'var(--fg-3)',margin:'0 0 16px',lineHeight:1.5}}>Hold a period so clients can’t book it — rest, holiday, or time elsewhere.</p>
          <div className="pc-rows">
            <div className="pc-row"><span className="pc-row-k">Date</span><span className="pc-row-v">Wed 11 Jun</span></div>
            <div className="pc-row"><span className="pc-row-k">From</span><span className="pc-row-v">12:00</span></div>
            <div className="pc-row"><span className="pc-row-k">Until</span><span className="pc-row-v">13:00</span></div>
            <div className="pc-row"><span className="pc-row-k">Label</span><span className="pc-row-v">Lunch</span></div>
            <div className="pc-row"><span className="pc-row-k">Reason</span><span className="pc-row-v">Time off</span></div>
          </div>
        </div>
        <div className="pc-detail-foot"><button className="pc-btn ghost" onClick={onClose}>Cancel</button><button className="pc-btn primary">Block time</button></div>
      </div>
    </div>
  );
}

Object.assign(window, { PracCalendar, CalEventDetail:EventDetail });
