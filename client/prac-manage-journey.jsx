/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE journey. Participants · Close ·
// Stats · Preview · Edit. A guided COHORT ARC with a CLOSE. Adapts to
// the container (cohort / small-group / 1:1 / hybrid). One-time per arc.
//   <PracManageJourney viewport tab state participant pfilter menu sheet dark />
// ════════════════════════════════════════════════════════════
const { useState: useJo } = React;
const JI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  signal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 18v-3M12 18V9M19 18V5"/></svg>,
  edit:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  more:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>,
  path:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 18c2-6 4-9 8-9s6 3 8 9"/><circle cx="4" cy="18" r="1.4" fill="currentColor"/><circle cx="12" cy="9" r="1.4" fill="currentColor"/><circle cx="20" cy="18" r="1.4" fill="currentColor"/></svg>,
  people:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 6a3 3 0 010 5.6M21 20c0-2.6-1.4-4.2-3.5-4.8"/></svg>,
  coin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7z"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  cert:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="M9 14.5L8 22l4-2 4 2-1-7.5"/><path d="M9.5 9l1.7 1.7L15 7"/></svg>,
  pen:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  video:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 10l5-3v10l-5-3v-4zM3 6h12v12H3z"/></svg>,
  wave:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 12h2M9 7v10M14 4v16M19 9v6M21.5 11v2"/></svg>,
  book:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
  breath:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3"/><path d="M12 5V3M12 21v-2M5 12H3M21 12h-2"/></svg>,
  flag:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 22V4M4 4h13l-2 4 2 4H4"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12 7.7L3 21l1.8-6A8.5 8.5 0 1121 11.5z"/></svg>,
  bell:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>,
  user:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
  copy:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>,
  pause:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 5v14M15 5v14"/></svg>,
  archive:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8M10 12h4"/></svg>,
  preview:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
};
const TERRA = '#A8553F';
const EL_ICON = { video:'video', audio:'wave', blog:'pen', journal:'pen', live:'video', checkpoint:'flag', reading:'book', breath:'breath' };
const EL_LABEL = { video:'Video', audio:'Audio', blog:'Blog', journal:'Journal', live:'Live call', checkpoint:'Checkpoint', reading:'Reading', breath:'Breath' };
const CONTAINER_LABEL = { cohort:'Cohort', smallgroup:'Small group', onetoone:'1:1', hybrid:'Hybrid' };
function JStars({ n }){ return <span style={{display:'inline-flex',gap:2,color:TERRA}}>{[1,2,3,4,5].map(i=><JI.star key={i} style={{width:13,height:13,opacity:i<=n?1:.25}} />)}</span>; }

function ElChip({ t }){ const I=JI[EL_ICON[t]]||JI.path; return <span className={"jr-el "+t}>{I&&<I />}{EL_LABEL[t]||t}</span>; }

function PartRow({ P, onPick, weeks }){
  const label={onpath:'On the path',drifting:'Drifting',completed:'Completed'}[P.status];
  const pct=Math.round(P.week/weeks*100);
  return (
    <div className="jp-row" role="button" tabIndex={0} onClick={()=>onPick(P)}>
      <img className="jp-av" src={P.av} alt="" />
      <div className="jp-mid">
        <div className="jp-name">{P.name}{P.ahead && <span className="jp-ahead">a little ahead</span>}</div>
        <div className="jp-pos">Week {P.week} of {weeks}<div className="jp-track"><span style={{width:pct+'%'}} /></div></div>
      </div>
      <div className="jp-r"><span className={"jp-pill "+P.status}>{label}</span>{P.reflections>0 && <span className="jp-refl"><JI.pen />{P.reflections} reflections</span>}</div>
    </div>
  );
}

function PartSheet({ P, onClose, weeks }){
  const first=P.name.split(' ')[0]; const drifting=P.status==='drifting';
  return (
    <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onClose&&onClose(); }}>
      <div className="sb-detail" onClick={e=>e.stopPropagation()}>
        <div className="sb-d-grip"><span /></div>
        <div className="sb-d-head"><img className="sb-d-av" src={P.av} alt="" /><div><div className="sb-d-name">{P.name}</div><div className="sb-d-sub">Week {P.week} of {weeks} · {P.reflections} reflections</div></div><button className="sb-d-x" onClick={onClose}><JI.x /></button></div>
        <div className="sb-d-body">
          {!drifting && <div className="sb-care" style={{background:'color-mix(in srgb, #A8553F 12%, transparent)'}}><JI.heart style={{color:TERRA}} /><div className="sb-care-t"><strong>{first} is on Week {P.week} of their journey with you.</strong> {P.ahead?'Moving a little ahead — soaking it in.':'Walking the arc steadily.'}</div></div>}
          {drifting && <div className="cm-care"><JI.info /><div className="cm-care-t"><strong>{first} has fallen behind the cohort</strong> — still on Week {P.week}. A gentle “the path waits for you” can help — never a nudge to catch up.</div></div>}
          <div className="sb-d-rows">
            <div className="sb-d-row"><span className="sb-d-k"><JI.path />Position</span><span className="sb-d-v">Week {P.week} of {weeks}</span></div>
            <div className="sb-d-row"><span className="sb-d-k"><JI.clock />Last here</span><span className="sb-d-v">{P.last}</span></div>
            <div className="sb-d-row"><span className="sb-d-k"><JI.pen />Reflections</span><span className="sb-d-v">{P.reflections} shared</span></div>
          </div>
          <div className="sb-links"><span className="sb-link"><JI.pen />View their reflections</span><span className="sb-link"><JI.msg />{drifting?`Reach out to ${first}`:`Message ${first}`}</span><span className="sb-link"><JI.user />View client</span></div>
        </div>
        <div className="sb-d-foot"><button className="ma-btn ghost">Manage enrollment</button><button className="ma-btn primary" style={{flex:1,background:TERRA}}><JI.msg />{drifting?'Reach out':'Message'} {first}</button></div>
      </div>
    </div>
  );
}

function PracManageJourney({ viewport='web', tab='participants', state='live', participant=null, pfilter='onpath', menu=false, sheet=false, container=null, dark=false }){
  const isWeb = viewport==='web';
  const a0 = window.JRN;
  const a = container ? {...a0, container} : a0;
  const ctr = a.container; // cohort | smallgroup | onetoone | hybrid
  const isCohortPaced = ctr==='cohort' || ctr==='hybrid';
  const [tb,setTb]=useJo(tab);
  const [pf,setPf]=useJo(pfilter);
  const [sel,setSel]=useJo(participant);
  const [showMenu,setShowMenu]=useJo(menu);
  const [showSheet,setShowSheet]=useJo(sheet);
  const [openNode,setOpenNode]=useJo(null);
  const status = state==='draft'?'draft':state==='paused'?'paused':state==='closed'?'closed':'live';
  const statusLabel = {live:'Live',draft:'Draft',paused:'Paused',closed:'Completed'}[status];
  const JP = window.JRN_PARTICIPANTS;
  const all = [...JP.onpath, ...JP.drifting];

  const CohortHeader = () => {
    if(ctr==='onetoone') return (
      <div className="jc-cohort">
        <div className="jc-cohort-top"><span className="jc-cohort-w">{a.enrolled} <em>individual arcs</em></span></div>
        <div className="jc-cohort-sub"><span className="jc-container-tag"><JI.people />1:1</span> · each person walks their own {a.weeks}-week arc, starting when they book · {a.cadence.toLowerCase()}</div>
      </div>
    );
    if(ctr==='smallgroup') return (
      <div className="jc-cohort">
        <div className="jc-cohort-top"><span className="jc-cohort-w">Week {a.week} <em>of {a.weeks}</em></span><span className="jc-cohort-close">next group forms when full</span></div>
        <div className="jc-cohort-sub"><span className="jc-container-tag"><JI.people />Small group</span> · a tighter circle of {a.enrolled} · rolling — the next begins when this one’s full</div>
        <div className="jc-arc">
          <div className="jc-arc-phases">{window.JRN_PHASES.map((ph,i)=>(<div key={i} className={"jc-arc-phase"+(ph.weeks.includes(a.week)?' cur':'')} style={{flex:ph.weeks.length}}>{ph.name}</div>))}</div>
          <div className="jc-arc-weeks">{Array.from({length:a.weeks}).map((_,i)=>{const w=i+1;return <div key={i} className={"jc-arc-wk"+(w<a.week?' done':'')+(w===a.week?' cur':'')} />;})}</div>
        </div>
      </div>
    );
    return (
    <div className="jc-cohort">
      <div className="jc-cohort-top"><span className="jc-cohort-w">Week {a.week} <em>of {a.weeks}</em></span>{state!=='closed' && <span className="jc-cohort-close">{a.toClose}</span>}</div>
      <div className="jc-cohort-sub"><span className="jc-container-tag"><JI.people />{CONTAINER_LABEL[a.container]}</span>{ctr==='hybrid'?' · the shared arc + a 1:1 thread woven through':' · Began '+a.began} · {a.cadence.toLowerCase()} · {a.enrolled} on the path</div>
      <div className="jc-arc">
        <div className="jc-arc-phases">{window.JRN_PHASES.map((ph,i)=>(<div key={i} className={"jc-arc-phase"+(ph.weeks.includes(a.week)?' cur':'')} style={{flex:ph.weeks.length}}>{ph.name}</div>))}</div>
        <div className="jc-arc-weeks">{Array.from({length:a.weeks}).map((_,i)=>{const w=i+1;return <div key={i} className={"jc-arc-wk"+(w<a.week?' done':'')+(w===a.week?' cur':'')} />;})}</div>
        <div className="jc-arc-labels"><span>Wk 1</span><span style={{flex:a.weeks-2}} /><span>Wk {a.weeks}</span></div>
      </div>
      {ctr==='hybrid' && <div className="jx-status" style={{margin:'14px 0 0',boxShadow:'none',background:'color-mix(in srgb, #A8553F 8%, transparent)'}}><span className="jx-status-ic"><JI.heart /></span><div><div className="jx-status-t">Plus a 1:1 thread each</div><div className="jx-status-s">Everyone also has private sessions woven in — tap a participant to see theirs</div></div></div>}
    </div>
    );
  };

  const Participants = () => {
    if(state==='loading') return <div>{[0,1,2].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'45%'}} /><div className="pc-skel-l" style={{width:'70%',marginTop:8}} /></div></div>)}</div>;
    if(state==='draft') return <div className="sb-empty"><div className="ma-statebox-star" style={{width:40,height:40,margin:'0 auto 14px',opacity:.5}}><window.NorthStar outer={TERRA} cut="var(--bg-surface)" /></div><div className="sb-empty-h">Not open yet</div><div className="sb-empty-p">This journey is a draft. Publish it and people can enroll for the next cohort — the arc begins when they do.</div><button className="ma-btn primary" style={{margin:'18px auto 0',background:TERRA}}><JI.edit />Continue editing</button></div>;
    if(state==='notstarted') return (<>
      <div className="jx-status"><span className="jx-status-ic"><JI.cal /></span><div><div className="jx-status-t">Begins {a.began}</div><div className="jx-status-s">0 enrolled so far · open for this cohort</div></div></div>
      <div className="sb-empty"><div className="sb-empty-h">No one enrolled yet</div><div className="sb-empty-p">The cohort opens {a.began}. As people join, you’ll see the group gather here, ready to begin the arc together.</div></div>
    </>);
    const map={onpath:JP.onpath,drifting:JP.drifting,completed:JP.completed};
    const list=map[pf]||[];
    const maxAt=Math.max(1,...Array.from({length:a.weeks},(_,i)=>all.filter(p=>p.week===i+1).length));
    return (<>
      <CohortHeader />
      {/* the arc timeline — cohort density (paced) OR individual positions (1:1) */}
      <div className="jc-timeline">
        <div className="jc-tl-head"><span className="jc-tl-t">{ctr==='onetoone'?'Where each person is':'Where the cohort is'}</span><span className="jc-tl-sub">{a.enrolled} on the arc</span></div>
        <div className="jc-tl-scroll"><div className="jc-tl-track">
          <div className="jc-tl-rail" /><div className="jc-tl-rail-done" style={{width:`${((a.week-1)/(a.weeks-1))*100}%`}} />
          {window.JRN_WEEKS.map((wk,idx)=>{ const at=all.filter(p=>p.week===wk.w); const cnt=at.length; const drift=at.some(p=>p.status==='drifting'); const done=wk.w<a.week; const cur=wk.w===a.week; const open=openNode===idx;
            const sz=22+Math.round((cnt/maxAt)*20);
            return (
            <div className={"jc-tl-node"+(done?' done':'')+(cur?' cur':'')} key={idx}>
              {cnt>0 && <><div className={"jc-tl-bubble"+(drift?' drift':'')} style={{width:sz,height:sz}} onClick={(e)=>{e.stopPropagation();setOpenNode(open?null:idx);}}>{cnt}</div>
                {open && <div className="cj-pop" onClick={e=>e.stopPropagation()}><div className="cj-pop-t">Week {wk.w} <em>· {wk.title}</em></div>{at.slice(0,4).map(p=><div className="cj-pop-row" key={p.id} onClick={()=>{setOpenNode(null);setSel(p);}}><img className="cj-pop-av" src={p.av} alt="" /><span className="cj-pop-name">{p.name}</span></div>)}</div>}</>}
              <div className="jc-tl-dot" /><div className="jc-tl-w">{wk.w}</div><div className="jc-tl-ttl">{wk.title}</div>
            </div>
          ); })}
        </div></div>
        <div className="jc-tl-legend"><span className="jc-tl-leg"><span className="d on" />On the path</span><span className="jc-tl-leg"><span className="d drift" />Drifting (week 1)</span><span className="ma-kpi-flag" style={{marginLeft:'auto'}}><JI.info />Sample · needs backend</span></div>
      </div>
      {/* V4: the release queue — checkpoints awaiting your response (pairs with the client's held checkpoint) */}
      {pf==='onpath' && (
        <div className="ma-card" style={{marginBottom:16}}>
          <div className="ma-card-head"><span className="ma-card-t"><JI.flag style={{width:14,height:14,verticalAlign:'-2px',marginRight:6,color:TERRA}} />2 awaiting your response</span><span className="ma-card-meta">respond &amp; release</span></div>
          {[['Noor Ahmadi','https://i.pravatar.cc/80?img=49','Week 4 checkpoint','5 days ago',true],['Maya Levin','https://i.pravatar.cc/80?img=45','Week 3 checkpoint','yesterday',false]].map(([nm,av,wk,ago,late],i)=>(
            <div key={i} className="jrel-row">
              <img className="jrel-av" src={av} alt="" />
              <div className="jrel-mid"><div className="jrel-name">{nm}</div><div className="jrel-meta">{wk} · submitted {ago}{late && <span className="jrel-late">held {ago} · their week is waiting</span>}</div></div>
              <button className="jrel-btn" style={{background:TERRA}}>Respond &amp; release</button>
            </div>
          ))}
          <div className="jrel-note"><JI.heart style={{width:13,height:13,color:TERRA}} />Responding opens their next week instantly — they’re waiting on you, gently.</div>
        </div>
      )}
      {/* message all — 'the cohort' only when paced together */}
      {isCohortPaced && <button className="ma-btn primary" style={{width:'100%',background:TERRA,marginBottom:16}}><JI.bell />Message the whole {ctr==='smallgroup'?'group':'cohort'}</button>}
      <div className="jp-filter">
        {[['onpath','On the path',JP.onpath.length],['drifting','Drifting',JP.drifting.length],['completed','Completed',JP.completed.length]].map(([k,l,n])=>(
          <button key={k} className={(k==='drifting'?'drift ':'')+(pf===k?'on':'')} onClick={()=>setPf(k)}>{l}<span className="n">{n}</span></button>
        ))}
      </div>
      {list.length===0 ? <div className="sb-empty"><div className="sb-empty-h">{pf==='completed'?'No one’s reached the close yet':'No one here'}</div><div className="sb-empty-p">{pf==='completed'?'When the cohort completes the arc, they’ll gather here — with their reflections and certificates.':'Nothing in this view.'}</div></div>
        : <div className="jp-list">{list.map(P=><PartRow key={P.id} P={P} onPick={setSel} weeks={a.weeks} />)}</div>}
    </>);
  };

  const Close = () => {
    const closed = state==='closed';
    return (<>
      {closed ? (
        <div className="jx-status"><span className="jx-status-ic"><JI.check /></span><div><div className="jx-status-t">This cohort has completed</div><div className="jx-status-s">Closed 27 July · {a.enrolled} walked the arc · reflections archived</div></div></div>
      ) : (
        <div className="jx-status"><span className="jx-status-ic"><JI.path /></span><div><div className="jx-status-t">Approaching the close</div><div className="jx-status-s">Week {a.week} of {a.weeks} · the arc ends {a.closes}</div></div></div>
      )}
      <div className="jx-close">
        <div className="jx-close-star"><window.NorthStar outer={TERRA} cut="var(--bg-surface)" /></div>
        <div className="jx-close-eye">{closed?'The close · shared':'The close · ready when you are'}</div>
        <p className="jx-close-msg">“{window.JRN_CLOSE.message}”</p>
        <p className="jx-close-sub">{closed?'Your closing words went to everyone who walked the arc. A tended ending.':'A warm, message-led ending — not a ceremony. When the cohort reaches the end, send your closing words and a final invitation to keep noticing.'}</p>
        <div className="jx-close-acts">
          {closed ? (<>
            <button className="jx-close-btn ghost"><JI.heart />View the cohort’s reflections</button>
            <button className="jx-close-btn primary"><JI.cert />Certificates issued</button>
          </>) : (<>
            <button className="jx-close-btn ghost"><JI.edit />Edit the closing message</button>
            <button className="jx-close-btn primary"><JI.heart />Run the close</button>
          </>)}
        </div>
      </div>
      {window.JRN_CLOSE.cert && <div className="jx-status"><span className="jx-status-ic"><JI.cert /></span><div><div className="jx-status-t">Certificate on completion</div><div className="jx-status-s">{closed?`Issued to ${a.enrolled} participants · verified on-chain`:'Issues automatically as each participant reaches the close'}</div></div></div>}
    </>);
  };

  const Stats = () => (<>
    <div className="ma-kpis">
      <div className="ma-kpi"><div className="ma-kpi-l"><JI.people />On the path</div><div className="ma-kpi-v">{a.enrolled}</div><div className="ma-kpi-sub">this cohort</div></div>
      <div className="ma-kpi"><div className="ma-kpi-l"><JI.path />Current</div><div className="ma-kpi-v" style={{color:TERRA}}>Wk {a.week}</div><div className="ma-kpi-sub">of {a.weeks}</div></div>
      <div className="ma-kpi"><div className="ma-kpi-l"><JI.star />Rating</div><div className="ma-kpi-v">{a.rating}</div><div className="ma-kpi-sub">{a.reviews} reviews</div></div>
    </div>
    <div className="ma-revenue"><span className="ma-revenue-ic" style={{background:'color-mix(in srgb, #A8553F 12%, transparent)',color:TERRA}}><JI.coin /></span><div className="ma-revenue-tx"><div className="ma-revenue-t">£6,300 from this cohort</div><div className="ma-revenue-v">{a.enrolled} × {a.price} · one-time per arc · 85% you keep</div></div><span className="ma-revenue-note">+ installments</span></div>
    <div className="ma-card">
      <div className="ma-card-head"><span className="ma-card-t">Where the cohort moves</span><span className="ma-kpi-flag"><JI.info />Sample · needs backend</span></div>
      <div className="ma-chart" style={{height:110}}>{window.JRN_REACH.map((r,i,arr)=>{const mx=Math.max(...arr);return (<div className={"ma-chart-col"+(i+1===a.week?' last':'')} key={i}><div className="ma-chart-bar" style={{height:`${Math.max(8,(r/mx)*100)}%`,background:i+1===a.week?TERRA:'color-mix(in srgb, #A8553F 18%, var(--bg-mute))'}} /><span className="ma-chart-lbl">W{i+1}</span></div>);})}</div>
      <div className="cl-reach-note" style={{marginTop:10}}><JI.info />Week 4 is where some pause — “meeting resistance.” Worth tending; it’s the hardest part of the arc.</div>
    </div>
    <div className="ma-card">
      <div className="ma-card-head"><span className="ma-card-t">Reflections along the arc</span><span className="ma-card-meta">held with care</span></div>
      <div className="ma-refs">{window.JRN_REFLECTIONS.map((r,i)=>(<div className="ma-ref" key={i}><img src={r.av} alt="" /><div><div style={{fontSize:10.5,letterSpacing:'.04em',color:'var(--fg-5)',fontWeight:600,marginBottom:4}}>WEEK {r.week}</div><div className="ma-ref-t">“{r.t}”</div><div className="ma-ref-by">{r.who} · {r.when}</div></div></div>))}</div>
    </div>
  </>);

  const Preview = () => {
    const [persp,setPersp]=useJo('listing'); const [pv,setPv]=useJo('app');
    const src = persp==='inside' ? '../_preview/jr-map.html' : '../_preview/jr-detail.html';
    return (<>
      <div style={{display:'flex',justifyContent:'center',marginBottom:12}}><div className="ma-range" style={{padding:4}}><button className={persp==='listing'?'on':''} onClick={()=>setPersp('listing')} style={{padding:'8px 15px',fontSize:12.5}}>Listing · before joining</button><button className={persp==='inside'?'on':''} onClick={()=>setPersp('inside')} style={{padding:'8px 15px',fontSize:12.5}}>Inside the journey</button></div></div>
      <div style={{display:'flex',justifyContent:'center',marginBottom:14}}><div className="ma-range" style={{padding:4}}><button className={pv==='app'?'on':''} onClick={()=>setPv('app')} style={{padding:'6px 14px',fontSize:12}}>App</button><button className={pv==='desktop'?'on':''} onClick={()=>setPv('desktop')} style={{padding:'6px 14px',fontSize:12}}>Desktop</button></div></div>
      <p className="ma-preview-intro">{persp==='listing'?'How someone deciding whether to begin sees it.':'The participant’s arc — the Journey Map, mid-path.'}</p>
      {pv==='app' ? (
        <div className="ma-preview-stage"><div className="ma-phone"><div className="ma-phone-screen"><div style={{padding:'40px 24px',textAlign:'center',color:'var(--fg-4)',fontSize:13,lineHeight:1.7,fontStyle:'italic',fontFamily:'var(--font-heart)',display:'flex',flexDirection:'column',justifyContent:'center',height:'100%',gap:12}}><window.NorthStar outer={TERRA} cut="var(--bg-surface)" style={{width:34,height:34,margin:'0 auto',opacity:.6}} /><div>{persp==='inside'?<>The participant’s arc — the real <strong>Journey Map</strong> (the weeks, the current folio, the held thread).</>:<>The pre-join <strong>Journey Detail</strong> — hero, the arc overview, what each week holds, the join CTA.</>}</div><div style={{fontStyle:'normal',fontFamily:'var(--font-body)',fontSize:12,color:'var(--fg-5)'}}>Open it full-screen, or switch to <strong>Desktop</strong> for the public page.</div></div></div></div></div>
      ) : isWeb ? (
        <div className="ma-preview-stage"><div className="ma-webframe">{persp==='listing' && window.JourneyPage ? <window.JourneyPage state="rest" viewport="desktop" /> : <div style={{padding:'40px 24px',textAlign:'center',color:'var(--fg-4)',fontSize:13,fontStyle:'italic',fontFamily:'var(--font-heart)'}}>The Journey Map is phone-native — see it on the App toggle.</div>}</div></div>
      ) : (
        <div className="ma-preview-stage"><div className="ma-webmini"><div className="ma-webmini-scale"><div className="ma-webmini-page">{persp==='listing' && window.JourneyPage ? <window.JourneyPage state="rest" viewport="desktop" /> : null}</div></div></div></div>
      )}
    </>);
  };

  const Edit = () => (
    <div className="ma-edit-entry">
      <div className="ma-edit-lead"><span className="ma-edit-lead-ic" style={{background:'color-mix(in srgb, #A8553F 12%, transparent)',color:TERRA}}><JI.edit /></span><div><div className="ma-edit-lead-t">Edit this journey</div><div className="ma-edit-lead-s">Opens the authoring canvas pre-filled — the arc (duration, cadence, named phases, each week’s elements), the container & start dates, price & installments, and the closing message.</div></div></div>
      {/* the arc composition — typed elements per week */}
      <div className="cs-sec-eye" style={{marginTop:4}}>The arc · {a.weeks} weeks · {CONTAINER_LABEL[a.container].toLowerCase()}</div>
      <div className="ma-card" style={{padding:'4px 16px 8px',marginBottom:14}}>
        {window.JRN_WEEKS.map((wk)=>(<div key={wk.w} style={{display:'flex',gap:12,alignItems:'center',padding:'11px 0',borderBottom:'1px solid var(--border-soft)'}}>
          <span style={{width:30,flex:'0 0 auto',fontSize:12,fontWeight:600,color:wk.current?TERRA:'var(--fg-4)'}}>W{wk.w}</span>
          <div style={{flex:1,minWidth:0}}><div style={{fontSize:13,fontWeight:600,color:'var(--fg-1)',marginBottom:5}}>{wk.title}</div><div className="jr-els">{wk.els.map((e,i)=><ElChip key={i} t={e} />)}</div></div>
        </div>))}
      </div>
      <div className="ma-phases">{[['cal','Enrollment','Container · start dates · capacity'],['signal','Who it’s for','Experience level · open to all'],['coin','Exchange','£420 · one-time or 3 installments'],['heart','Close','The closing message + certificate']].map(([ic,t,s],i)=>{const G=JI[ic];return (<div className="ma-phase" key={i}><span className="ma-phase-n">{i+1}</span><span className="ma-edit-lead-ic" style={{width:34,height:34,background:'transparent',color:TERRA}}>{G&&<G />}</span><div className="ma-phase-mid"><div className="ma-phase-t">{t}</div><div className="ma-phase-s">{s}</div></div><span className="ma-phase-arr"><JI.back style={{transform:'rotate(180deg)'}} /></span></div>);})}</div>
      <button className="ma-btn primary" style={{width:'100%',background:TERRA}}><JI.edit />Open the editor</button>
    </div>
  );

  const tabs = state==='closed' || a.week>=a.weeks-1
    ? [['participants','Participants'],['close','The close'],['stats','Stats'],['preview','Preview'],['edit','Edit']]
    : [['participants','Participants'],['close','The close'],['stats','Stats'],['preview','Preview'],['edit','Edit']];

  return (
    <div className={"ma "+(isWeb?'web':'mobile')+(dark?' dark':'')} onClick={()=>{showMenu&&setShowMenu(false);openNode!==null&&setOpenNode(null);}}>
      <div className="ma-wrap">
        <button className="ma-back"><JI.back />Offerings</button>
        <div className="ma-head">
          <div className="ma-cover"><img src={a.cover} alt="" /><div className="ma-cover-veil" /><div className="ma-pill-type"><JI.path style={{width:12,height:12}} />Journey</div><div className="ma-pill-status"><span className={"ma-status glass "+status}><span className="sdot" />{statusLabel}</span></div></div>
          <div className="ma-head-main">
            <div className="ma-head-chips"><span className="ma-chip" style={{color:TERRA,background:'color-mix(in srgb, #A8553F 12%, transparent)'}}><JI.path style={{width:12,height:12}} />Journey</span><span className={"ma-status "+status}><span className="sdot" />{statusLabel}</span></div>
            <h1 className="ma-title">{a.title}</h1>
            <div className="ma-meta-row"><span className="m"><JI.path />{state==='closed'?'Completed':`Week ${a.week} of ${a.weeks}`}</span><span className="m"><JI.people />{CONTAINER_LABEL[a.container]}</span><span className="m"><JI.signal />Open to all</span><span className="m"><JI.coin />{a.price}</span><span className="m"><JI.star />{a.rating}</span></div>
          </div>
          <div className="ma-head-actions" style={{position:'relative'}}>
            <button className="ma-btn ghost" onClick={()=>setTb('preview')}><JI.preview />Preview as client</button>
            <button className="ma-btn primary" style={{background:TERRA}}><JI.edit />Edit</button>
            <button className="ma-icon-btn" onClick={(e)=>{e.stopPropagation();setShowMenu(m=>!m);}}><JI.more /></button>
            {showMenu && <div className="ma-menu" onClick={e=>e.stopPropagation()}><button><JI.copy />Duplicate · run a new cohort</button><button><JI.pause />Pause new enrollments</button><button><JI.preview />Unpublish</button><div className="ma-menu-div" /><button className="amber"><JI.archive />Archive</button></div>}
          </div>
        </div>
        <div className="ma-tabs">
          {tabs.map(([k,l])=>(<button key={k} className={"ma-tab"+(tb===k?' on':'')} onClick={()=>setTb(k)}>{l}</button>))}
        </div>
        {tb==='participants' && <Participants />}
        {tb==='close' && <Close />}
        {tb==='stats' && <Stats />}
        {tb==='preview' && <Preview />}
        {tb==='edit' && <Edit />}
      </div>
      {!isWeb && <div className="ma-mobile-actions"><button className="ma-btn primary" style={{background:TERRA}}><JI.edit />Edit</button><button className="ma-icon-btn" onClick={()=>setShowSheet(true)}><JI.more /></button></div>}
      {sel && <PartSheet P={sel} onClose={()=>setSel(null)} weeks={a.weeks} />}
      {showSheet && (
        <div className="ma-sheet-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setShowSheet(false); }}>
          <div className="ma-sheet"><div className="ma-sheet-grip"><span /></div><button><JI.copy />Duplicate · run a new cohort</button><button><JI.pause />Pause new enrollments</button><button><JI.preview />Unpublish</button><div style={{height:1,background:'var(--border-soft)',margin:'5px 22px'}} /><button className="amber"><JI.archive />Archive</button></div>
        </div>
      )}
    </div>
  );
}
window.PracManageJourney = PracManageJourney;
