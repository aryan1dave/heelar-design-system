/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE course. Learners · Stats · Preview ·
// Edit. Learners = the cohort (enrolled + lesson progress), warm not
// clinical; certificates issue on completion; global refund policy.
//   <PracManageCourse viewport tab state learner lfilter menu sheet dark />
// ════════════════════════════════════════════════════════════
const { useState: useCm } = React;
const KI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  signal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 18v-3M12 18V9M19 18V5"/></svg>,
  arrow:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18l6-6-6-6"/></svg>,
  edit:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  more:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>,
  book:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
  coin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></svg>,
  people:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 6a3 3 0 010 5.6M21 20c0-2.6-1.4-4.2-3.5-4.8"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7z"/></svg>,
  cert:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="M9 14.5L8 22l4-2 4 2-1-7.5"/><path d="M9.5 9l1.7 1.7L15 7"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12 7.7L3 21l1.8-6A8.5 8.5 0 1121 11.5z"/></svg>,
  user:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
  copy:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>,
  pause:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 5v14M15 5v14"/></svg>,
  archive:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8M10 12h4"/></svg>,
  preview:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  spark:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="3"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  drip:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z"/></svg>,
  tag:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0l-7.2-7.2A2 2 0 013 12V5a2 2 0 012-2h7a2 2 0 011.4.6l7.2 7.2a2 2 0 010 2.6z"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/></svg>,
};
const PURPLE = 'var(--accent-course)';
class CPreviewBoundary extends React.Component {
  constructor(p){ super(p); this.state={err:false}; }
  static getDerivedStateFromError(){ return {err:true}; }
  render(){ if(this.state.err) return <div style={{padding:'40px 24px',textAlign:'center',color:'var(--fg-4)',fontSize:13,fontStyle:'italic',fontFamily:'var(--font-heart)'}}>The live client course preview needs its enrolment data wired — see it on the Course Home / Course Detail screens.</div>; return this.props.children; }
}
function Stars({ n }){ return <span style={{display:'inline-flex',gap:2,color:PURPLE}}>{[1,2,3,4,5].map(i=><KI.star key={i} style={{width:13,height:13,opacity:i<=n?1:.25}} />)}</span>; }

function LearnerRow({ L, onPick }){
  const total = window.CRS.lessons;
  const pct = Math.round(L.lesson/total*100);
  const label = {active:'In progress',completed:'Completed',notstarted:'Not started',stalled:'Stalled'}[L.status];
  return (
    <div className="cl-row" role="button" tabIndex={0} onClick={()=>onPick(L)}>
      <img className="cl-av" src={L.av} alt="" />
      <div className="cl-mid">
        <div className="cl-name">{L.name}</div>
        <div className="cl-prog-line">{L.status==='notstarted'?'Enrolled · not started yet':<>Lesson {L.lesson} of {total}<div className="cl-bar"><span style={{width:pct+'%'}} /></div></>}</div>
      </div>
      <div className="cl-r">
        <span className={"cl-pill "+L.status}>{label}</span>
        {L.cert==='issued' ? <span className="cl-cert"><KI.cert />Certificate issued</span> : L.cert==='eligible' ? <span className="cl-cert eligible"><KI.cert />Certificate ready</span> : <span className="cl-last">{L.last}</span>}
      </div>
    </div>
  );
}

function LearnerSheet({ L, onClose }){
  const total = window.CRS.lessons; const pct=Math.round(L.lesson/total*100);
  const first = L.name.split(' ')[0];
  const completed = L.status==='completed', stalled = L.status==='stalled', notstarted=L.status==='notstarted';
  return (
    <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onClose&&onClose(); }}>
      <div className="sb-detail" onClick={e=>e.stopPropagation()}>
        <div className="sb-d-grip"><span /></div>
        <div className="sb-d-head"><img className="sb-d-av" src={L.av} alt="" /><div><div className="sb-d-name">{L.name}</div><div className="sb-d-sub">Enrolled {L.enrolled} · since {L.since}</div></div><button className="sb-d-x" onClick={onClose}><KI.x /></button></div>
        <div className="sb-d-body">
          {/* certificate */}
          {completed && (
            <div className={"cl-certbox "+(L.cert==='issued'?'issued':'eligible')}>
              <KI.cert /><div className="cl-certbox-t">{L.cert==='issued'?'Certificate issued':'Eligible for the certificate'}<div className="cl-certbox-s">{L.cert==='issued'?'Verified on-chain · 5 Jun':`${first} completed all ${total} lessons`}</div></div>
              <button className="cl-certbox-btn">{L.cert==='issued'?'View':'Issue certificate'}</button>
            </div>
          )}
          {/* progress */}
          <div className="sb-care" style={{background:'var(--accent-course-soft)'}}>
            <KI.book style={{color:PURPLE}} /><div className="sb-care-t">{notstarted?<>{first} has enrolled but <strong>hasn’t started</strong> yet.</>:completed?<><strong>{first} finished the course.</strong> All {total} lessons, at their own pace.</>:<>{first} is on <strong>lesson {L.lesson} of {total}</strong> — {pct}% of the way through.</>}</div>
          </div>
          {!notstarted && !completed && <div className="cl-bar" style={{maxWidth:'none',height:8,marginBottom:16}}><span style={{width:pct+'%'}} /></div>}
          {stalled && <div className="sb-policy"><KI.info /><div className="sb-policy-t">{first} <strong>hasn’t progressed in a while</strong>. If it feels right, a warm note can help — never pressure.</div></div>}
          {L.note && <div className="sb-note" style={{marginBottom:14}}><div className="sb-note-when">Your note</div><div className="sb-note-t">{L.note}</div></div>}
          <div className="sb-links">
            <span className="sb-link"><KI.msg />{stalled?`Encourage ${first}`:`Message ${first}`}</span>
            <span className="sb-link"><KI.user />View client</span>
          </div>
        </div>
        <div className="sb-d-foot">
          <button className="ma-btn ghost" style={{flex:1}}>Manage enrollment</button>
          {notstarted ? <button className="ma-btn primary" style={{flex:1,background:PURPLE}}><KI.msg />Welcome {first}</button>
            : completed && L.cert==='eligible' ? <button className="ma-btn primary" style={{flex:1,background:PURPLE}}><KI.cert />Issue certificate</button>
            : <button className="ma-btn primary" style={{flex:1,background:PURPLE}}><KI.msg />Message {first}</button>}
        </div>
      </div>
    </div>
  );
}

function PracManageCourse({ viewport='web', tab='learners', state='live', learner=null, lfilter='active', menu=false, sheet=false, dark=false }){
  const isWeb = viewport==='web';
  const a = window.CRS;
  const [tb,setTb]=useCm(tab);
  const [lf,setLf]=useCm(lfilter);
  const [sel,setSel]=useCm(learner);
  const [showMenu,setShowMenu]=useCm(menu);
  const [showSheet,setShowSheet]=useCm(sheet);
  const [openNode,setOpenNode]=useCm(null);
  const status = state==='draft'?'draft':state==='paused'?'paused':'live';
  const statusLabel = {live:'Live',draft:'Draft',paused:'Paused'}[status];
  const LR = window.CRS_LEARNERS;
  const totalEnrolled = LR.active.length+LR.completed.length+LR.notstarted.length;

  const Learners = () => {
    if(state==='loading') return <div>{[0,1,2].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'45%'}} /><div className="pc-skel-l" style={{width:'70%',marginTop:8}} /></div></div>)}</div>;
    if(state==='draft') return <div className="sb-empty"><div className="ma-statebox-star" style={{width:40,height:40,margin:'0 auto 14px',opacity:.5}}><window.NorthStar outer={PURPLE} cut="var(--bg-surface)" /></div><div className="sb-empty-h">Not live yet</div><div className="sb-empty-p">This course is a draft. Publish it and people can enroll — your cohort will gather here.</div><button className="ma-btn primary" style={{margin:'18px auto 0',background:PURPLE}}><KI.edit />Continue editing</button></div>;
    if(state==='zero') return <div className="sb-empty"><div className="sb-empty-h">No one enrolled yet</div><div className="sb-empty-p">Your course is live and open. As people enroll, you’ll see where each of them is on the journey — calm and clear.</div></div>;
    const map={active:LR.active,completed:LR.completed,notstarted:LR.notstarted};
    const list=map[lf]||[];
    return (<>
      {/* the cohort JOURNEY MAP — density along the curriculum (scales to any size) */}
      {(()=>{ const all=[...LR.active,...LR.notstarted]; const total=a.lessons;
        const atNode=(i)=>all.filter(L=>L.lesson===i);
        const doneCount=LR.completed.length;
        const maxAt=Math.max(1,...window.CRS_LESSONS.map((_,i)=>atNode(i).length));
        const bub=(n)=>22+Math.round((n/maxAt)*22); // 22–44px by density
        return (
        <div className="cj">
          <div className="cj-head"><span className="cj-title">The cohort, on the journey</span><span className="cj-sub">{totalEnrolled} enrolled · where everyone is</span></div>
          <div className="cj-scroll"><div className="cj-track">
            <div className="cj-rail" /><div className="cj-rail-done" style={{right:'auto',width:`${(Math.max(...all.map(L=>L.lesson),0)/total)*92}%`}} />
            {window.CRS_LESSONS.map((ls,idx)=>{ const here=atNode(idx); const cnt=here.length; const stalled=here.some(L=>L.status==='stalled'); const reached=all.some(L=>L.lesson>=idx+1)||doneCount>0; const open=openNode===idx;
              return (
              <div className={"cj-node"+(reached?' reached':'')+(idx===4?' dip':'')} key={idx}>
                {cnt>0 && <div className="cj-avs2">
                  <div className={"cj-bubble"+(stalled?' stalled':'')} style={{width:bub(cnt),height:bub(cnt)}} onClick={(e)=>{e.stopPropagation();setOpenNode(open?null:idx);}}>{cnt}</div>
                  {open && <div className="cj-pop" onClick={e=>e.stopPropagation()}><div className="cj-pop-t">Lesson {idx+1} <em>· {cnt} {cnt===1?'learner':'learners'}{stalled?' · some stalled':''}</em></div>{here.slice(0,4).map(L=><div className="cj-pop-row" key={L.id} onClick={()=>{setOpenNode(null);setSel(L);}}><img className="cj-pop-av" src={L.av} alt="" /><span className="cj-pop-name">{L.name}</span></div>)}{cnt>4 && <div className="cj-pop-more" onClick={()=>{setOpenNode(null);setLf('active');}}>+{cnt-4} more · view all</div>}</div>}
                </div>}
                <div className="cj-node-dot" /><div className="cj-node-n">{idx+1}</div><div className="cj-node-t">{ls}</div>
              </div>
            ); })}
            <div className="cj-finish">
              {doneCount>0 && <div className="cj-avs2"><div className="cj-bubble" style={{width:bub(doneCount),height:bub(doneCount),background:'var(--royale-green)',boxShadow:'0 2px 8px -2px color-mix(in srgb, var(--royale-green) 60%, transparent)'}} onClick={(e)=>{e.stopPropagation();setLf('completed');}}>{doneCount}</div></div>}
              <div className="cj-finish-badge"><KI.cert /></div><div className="cj-finish-n">done</div><div className="cj-finish-t">certificate</div>
            </div>
          </div></div>
          <div className="cj-legend"><span className="cj-leg"><span className="d active" />In progress</span><span className="cj-leg"><span className="d stalled" />Stalled at lesson 5</span><span className="cj-leg"><span className="d done" />Completed</span><span className="ma-kpi-flag" style={{marginLeft:'auto'}}><KI.info />Sample · needs backend</span></div>
        </div>
      ); })()}
      <div className="cl-filter">
        {[['active','Active',LR.active.length],['completed','Completed',LR.completed.length],['notstarted','Not started',LR.notstarted.length]].map(([k,l,n])=>(
          <button key={k} className={lf===k?'on':''} onClick={()=>setLf(k)}>{l}<span className="n">{n}</span></button>
        ))}
      </div>
      <div className="cl-list">{list.map(L=><LearnerRow key={L.id} L={L} onPick={setSel} />)}</div>
    </>);
  };

  const Stats = () => {
    if(state==='loading') return <div>{[0,1,2].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'40%'}} /><div className="pc-skel-l" style={{width:'65%',marginTop:8}} /></div></div>)}</div>;
    return (<>
      <div className="ma-kpis">
        <div className="ma-kpi"><div className="ma-kpi-l"><KI.people />Enrolled</div><div className="ma-kpi-v">{totalEnrolled}</div><div className="ma-kpi-sub">across the cohort</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><KI.book />Completing</div><div className="ma-kpi-v" style={{color:PURPLE}}>71%</div><div className="ma-kpi-sub">finish the course</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><KI.cert />Certificates</div><div className="ma-kpi-v">{a.certs}</div><div className="ma-kpi-sub">issued on completion</div></div>
      </div>
      <div className="ma-revenue"><span className="ma-revenue-ic" style={{background:'var(--accent-course-soft)',color:PURPLE}}><KI.coin /></span><div className="ma-revenue-tx"><div className="ma-revenue-t">Earned from this course</div><div className="ma-revenue-v">£3,720 · this year</div></div><span className="ma-revenue-note">85% you keep</span></div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">Enrollments over time</span><div className="ma-range">{['7d','30d','All'].map((r,i)=><button key={r} className={i===1?'on':''}>{r}</button>)}</div></div>
        <div className="ma-chart">{window.CRS_SERIES.map((v,i)=>(<div className={"ma-chart-col"+(i===window.CRS_SERIES.length-1?' last':'')} key={i}><div className="ma-chart-bar" style={{height:`${Math.max(8,v*10)}%`,background:i===window.CRS_SERIES.length-1?PURPLE:'var(--accent-course-soft)'}} /><span className="ma-chart-lbl">{['Apr 21','Apr 28','May 5','May 12','May 19','May 26','Jun 2','Jun 9'][i]}</span></div>))}</div>
      </div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">Lesson by lesson</span><span className="ma-kpi-flag"><KI.info />Sample · needs backend</span></div>
        <div className="cl-reach" style={{height:88}}>{window.CRS_REACH.map((r,i)=>(<div className={"cl-reach-col"+(r===100?' full':'')} key={i}><div className={"cl-reach-bar"+(i===4?' dip':'')} style={{height:`${Math.max(6,r)}%`}} /><span className="cl-reach-n">{i+1}</span></div>))}</div>
        <div className="cl-reach-note"><KI.info />Most reach the end — lesson 5 is where some pause. Care for the learning, not a number to lift.</div>
      </div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">Reflections on this course</span><span className="ma-card-meta">{a.reviews} reviews · {a.rating}★</span></div>
        <div className="ma-refs">{window.CRS_REVIEWS.map((r,i)=>(<div className="ma-ref" key={i}><img src={r.av} alt="" /><div><div style={{marginBottom:4}}><Stars n={r.rating} /></div><div className="ma-ref-t">“{r.t}”</div><div className="ma-ref-by">{r.who} · {r.when}</div></div></div>))}</div>
      </div>
    </>);
  };

  const Preview = () => {
    const [persp,setPersp]=useCm('listing'); // listing | inside
    const [pv,setPv]=useCm('app');
    const [inner,setInner]=useCm('home'); // inside: home | lesson
    return (<>
      {/* perspective switch — the two client surfaces */}
      <div style={{display:'flex',justifyContent:'center',marginBottom:12}}>
        <div className="ma-range" style={{padding:4}}>
          <button className={persp==='listing'?'on':''} onClick={()=>setPersp('listing')} style={{padding:'8px 15px',fontSize:12.5}}>Listing · before joining</button>
          <button className={persp==='inside'?'on':''} onClick={()=>setPersp('inside')} style={{padding:'8px 15px',fontSize:12.5}}>Inside · enrolled</button>
        </div>
      </div>
      <div style={{display:'flex',justifyContent:'center',gap:10,marginBottom:14,flexWrap:'wrap'}}>
        <div className="ma-range" style={{padding:4}}><button className={pv==='app'?'on':''} onClick={()=>setPv('app')} style={{padding:'6px 14px',fontSize:12}}>App</button><button className={pv==='desktop'?'on':''} onClick={()=>setPv('desktop')} style={{padding:'6px 14px',fontSize:12}}>Desktop</button></div>
        {persp==='inside' && pv==='app' && <div className="ma-range" style={{padding:4}}><button className={inner==='home'?'on':''} onClick={()=>setInner('home')} style={{padding:'6px 14px',fontSize:12}}>Course home</button><button className={inner==='lesson'?'on':''} onClick={()=>setInner('lesson')} style={{padding:'6px 14px',fontSize:12}}>A lesson</button></div>}
      </div>
      <p className="ma-preview-intro">{persp==='listing'?'How someone deciding whether to join sees it.':'The learner’s space after enrolling — shown with sample progress.'}</p>
      {pv==='app' ? (
        <div className="ma-preview-stage"><div className="ma-phone"><div className="ma-phone-screen"><CPreviewBoundary>
          {persp==='listing'
            ? (window.CourseDetail ? <window.CourseDetail avail="open" /> : <div style={{padding:24,color:'var(--fg-4)'}}>Loading…</div>)
            : inner==='lesson'
            ? (window.LessonView ? <window.LessonView type="video" /> : <div style={{padding:24,color:'var(--fg-4)'}}>Loading…</div>)
            : (window.CourseHome ? <window.CourseHome mode="progress" nextType="practice" /> : <div style={{padding:24,color:'var(--fg-4)'}}>Loading…</div>)}
        </CPreviewBoundary></div></div></div>
      ) : (
        <div className="ma-preview-stage">{isWeb ? (
          <div className="ma-webframe"><CPreviewBoundary>{window.CoursePage ? <window.CoursePage state="rest" viewport="desktop" /> : <div style={{padding:24,color:'var(--fg-4)'}}>Loading…</div>}</CPreviewBoundary></div>
        ) : (
          <div className="ma-webmini"><div className="ma-webmini-scale"><div className="ma-webmini-page"><CPreviewBoundary>{window.CoursePage ? <window.CoursePage state="rest" viewport="desktop" /> : null}</CPreviewBoundary></div></div></div>
        )}</div>
      )}
      {persp==='inside' && pv==='desktop' && <p style={{textAlign:'center',fontSize:12,color:'var(--fg-5)',marginTop:12}}>The web listing shown to scale — the enrolled course home is best previewed on App.</p>}
      {!isWeb && pv==='desktop' && <p style={{textAlign:'center',fontSize:12,color:'var(--fg-5)',marginTop:12}}>The full desktop layout, shown to scale.</p>}
    </>);
  };

  const Edit = () => (
    <div className="ma-edit-entry">
      <div className="ma-edit-lead"><span className="ma-edit-lead-ic" style={{background:'var(--accent-course-soft)',color:PURPLE}}><KI.edit /></span><div><div className="ma-edit-lead-t">Edit this course</div><div className="ma-edit-lead-s">Opens the authoring canvas pre-filled — curriculum & lessons, cadence, the drip schedule, pricing, and which certificate issues on completion.</div></div></div>
      <div className="ma-phases">{[['book','Curriculum','8 lessons across 3 modules'],['signal','Who it’s for','Experience level · beginner-friendly'],['cal','Cadence','Lesson pacing'],['drip','Drip','Module unlock schedule'],['coin','Pricing','£120 · existing learners keep their terms'],['cert','Review & certificate','What issues on completion']].map(([ic,t,s],i)=>{const G=KI[ic];return (<div className="ma-phase" key={i}><span className="ma-phase-n">{i+1}</span><span className="ma-edit-lead-ic" style={{width:34,height:34,background:'transparent',color:PURPLE}}>{G&&<G />}</span><div className="ma-phase-mid"><div className="ma-phase-t">{t}</div><div className="ma-phase-s">{s}</div></div><span className="ma-phase-arr"><KI.arrow /></span></div>);})}</div>
      <button className="ma-btn primary" style={{width:'100%',background:PURPLE}}><KI.edit />Open the editor</button>
    </div>
  );

  return (
    <div className={"ma "+(isWeb?'web':'mobile')+(dark?' dark':'')} onClick={()=>showMenu&&setShowMenu(false)}>
      <div className="ma-wrap">
        <button className="ma-back"><KI.back />Offerings</button>
        <div className="ma-head">
          <div className="ma-cover"><img src={a.cover} alt="" /><div className="ma-cover-veil" /><div className="ma-pill-type" style={{}}><KI.book style={{width:12,height:12}} />Course</div><div className="ma-pill-status"><span className={"ma-status glass "+status}><span className="sdot" />{statusLabel}</span></div></div>
          <div className="ma-head-main">
            <div className="ma-head-chips"><span className="ma-chip" style={{color:PURPLE,background:'var(--accent-course-soft)'}}><KI.book style={{width:12,height:12}} />Course</span><span className={"ma-status "+status}><span className="sdot" />{statusLabel}</span></div>
            <h1 className="ma-title">{a.title}</h1>
            <div className="ma-meta-row"><span className="m"><KI.book />{a.lessons} lessons</span><span className="m"><KI.signal />Beginner-friendly</span><span className="m"><KI.coin />{a.price}</span><span className="m"><KI.star />{a.rating} · {a.reviews}</span></div>
          </div>
          <div className="ma-head-actions" style={{position:'relative'}}>
            <button className="ma-btn ghost" onClick={()=>setTb('preview')}><KI.preview />Preview as client</button>
            <button className="ma-btn primary" style={{background:PURPLE}}><KI.edit />Edit</button>
            <button className="ma-icon-btn" onClick={(e)=>{e.stopPropagation();setShowMenu(m=>!m);}}><KI.more /></button>
            {showMenu && <div className="ma-menu" onClick={e=>e.stopPropagation()}><button><KI.copy />Duplicate</button><button><KI.pause />Pause new enrollments</button><button><KI.preview />Unpublish</button><div className="ma-menu-div" /><button className="amber"><KI.archive />Archive</button></div>}
          </div>
        </div>
        <div className="ma-tabs">
          {[['learners','Learners'],['stats','Stats'],['preview','Preview'],['edit','Edit']].map(([k,l])=>(
            <button key={k} className={"ma-tab"+(tb===k?' on':'')} onClick={()=>setTb(k)}>{l}</button>
          ))}
        </div>
        {tb==='learners' && <Learners />}
        {tb==='stats' && <Stats />}
        {tb==='preview' && <Preview />}
        {tb==='edit' && <Edit />}
      </div>
      {!isWeb && <div className="ma-mobile-actions"><button className="ma-btn primary" style={{background:PURPLE}}><KI.edit />Edit</button><button className="ma-icon-btn" onClick={()=>setShowSheet(true)}><KI.more /></button></div>}
      {sel && <LearnerSheet L={sel} onClose={()=>setSel(null)} />}
      {showSheet && (
        <div className="ma-sheet-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setShowSheet(false); }}>
          <div className="ma-sheet"><div className="ma-sheet-grip"><span /></div><button><KI.copy />Duplicate</button><button><KI.pause />Pause new enrollments</button><button><KI.preview />Unpublish</button><div style={{height:1,background:'var(--border-soft)',margin:'5px 22px'}} /><button className="amber"><KI.archive />Archive</button></div>
        </div>
      )}
    </div>
  );
}
window.PracManageCourse = PracManageCourse;
