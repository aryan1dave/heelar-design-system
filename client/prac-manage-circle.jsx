/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE circle. Members · Space · Stats ·
// Preview · Edit. Ongoing membership community, recurring subscription
// (honest/calm, leaving-dignified). Gatherings reuse the workshop roll-call.
//   <PracManageCircle viewport tab state member mfilter menu sheet event dark />
// ════════════════════════════════════════════════════════════
const { useState: useCi } = React;
// CD-26 · read-in affordance for member posts in the group space (logical props)
function CsReadIn(){
  const [on,setOn]=useCi(false);
  return (<>
    <button className="cs-readin" onClick={()=>setOn(v=>!v)}><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>{on?'Showing originals':'Read in your language'}</button>
    {on && <div className="cs-readin-note"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>Machine-rendered so you can follow along. Each person wrote in their own words — the original is what stands.</div>}
  </>);
}
const NI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  signal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 18v-3M12 18V9M19 18V5"/></svg>,
  edit:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  more:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>,
  circle:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="5" r="1.2" fill="currentColor"/><circle cx="18" cy="9" r="1.2" fill="currentColor"/><circle cx="18" cy="15" r="1.2" fill="currentColor"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/><circle cx="6" cy="15" r="1.2" fill="currentColor"/><circle cx="6" cy="9" r="1.2" fill="currentColor"/></svg>,
  people:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 6a3 3 0 010 5.6M21 20c0-2.6-1.4-4.2-3.5-4.8"/></svg>,
  coin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></svg>,
  repeat:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7z"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  video:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 10l5-3v10l-5-3v-4zM3 6h12v12H3z"/></svg>,
  moon:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12 7.7L3 21l1.8-6A8.5 8.5 0 1121 11.5z"/></svg>,
  user:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>,
  copy:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>,
  pause:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 5v14M15 5v14"/></svg>,
  archive:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8M10 12h4"/></svg>,
  preview:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  send:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
};
const TEAL = 'var(--accent-circle)';
function NStars({ n }){ return <span style={{display:'inline-flex',gap:2,color:TEAL}}>{[1,2,3,4,5].map(i=><NI.star key={i} style={{width:13,height:13,opacity:i<=n?1:.25}} />)}</span>; }

function MemberRow({ M, onPick }){
  const label={active:'Member',new:'New',quiet:'Quiet',left:M.former?'Former':'Left',failed:'Payment failed'}[M.status];
  return (
    <div className={"cm-row"+(M.tenured?' tenured':'')} role="button" tabIndex={0} onClick={()=>onPick(M)}>
      {M.former ? <window.FormerMember label={false} size={44} /> : <img className="cm-av" src={M.av} alt="" />}
      <div className="cm-mid">
        <div className="cm-name">{M.former ? <span style={{fontStyle:'italic',color:'var(--fg-3)'}}>A former member</span> : M.name}{!M.former && M.tier && M.tier!=='Member' && M.tier!=='—' && <span className="cm-tier">{M.tier}</span>}</div>
        <div className="cm-sub"><NI.clock />{M.status==='left'?M.since:<>Member since {M.since} · {M.tenure}</>}{M.status!=='left' && M.status!=='new' && <span>· {M.last}</span>}</div>
      </div>
      <div className="cm-r">
        <span className={"cm-pill "+M.status}>{label}</span>
        {M.status!=='left' && M.status!=='new' && <span className="cm-tenure">{M.tenure}</span>}
      </div>
    </div>
  );
}

function MemberSheet({ M, onClose }){
  const first = M.name.split(' ')[0];
  const quiet=M.status==='quiet', failed=M.status==='failed', left=M.status==='left';
  return (
    <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onClose&&onClose(); }}>
      <div className="sb-detail" onClick={e=>e.stopPropagation()}>
        <div className="sb-d-grip"><span /></div>
        <div className="sb-d-head"><img className="sb-d-av" src={M.av} alt="" /><div><div className="sb-d-name">{M.name}</div><div className="sb-d-sub">{left?`Was with you · ${M.since}`:`Member since ${M.since} · ${M.tenure}`}</div></div><button className="sb-d-x" onClick={onClose}><NI.x /></button></div>
        <div className="sb-d-body">
          {!left && !quiet && !failed && <div className="sb-care" style={{background:'var(--accent-circle-soft)'}}><NI.heart style={{color:TEAL}} /><div className="sb-care-t"><strong>{first} has been with you {M.tenure}.</strong> A steady presence in the circle.</div></div>}
          {quiet && <div className="cm-care"><NI.info /><div className="cm-care-t"><strong>{first} hasn’t been to the last few gatherings.</strong> If it feels right, a warm note — “we’ve missed you” — never a nudge to perform.</div></div>}
          {failed && <div className="cm-care"><NI.info /><div className="cm-care-t"><strong>{first}’s monthly payment didn’t go through.</strong> You might gently let them know — a card often just expired. Their place is held meanwhile.</div></div>}
          {left && <div className="cm-care" style={{background:'var(--bg-subtle)',border:0}}><NI.heart /><div className="cm-care-t">{first} left the circle gently after {M.tenure}. The door stays open — they can return any time.</div></div>}
          <div className="sb-d-rows">
            <div className="sb-d-row"><span className="sb-d-k"><NI.repeat />Membership</span><span className="sb-d-v">{left?'Ended':`${M.tier} · ${window.CIRC.price}/mo`}</span></div>
            {!left && <div className="sb-d-row"><span className="sb-d-k"><NI.coin />Contributed</span><span className="sb-d-v">{M.tenure==='new'?'first month':`${M.tenure.split(' ')[0]} × ${window.CIRC.price}`}</span></div>}
            <div className="sb-d-row"><span className="sb-d-k"><NI.circle />Last present</span><span className="sb-d-v">{M.last}</span></div>
          </div>
          <div className="sb-links"><span className="sb-link"><NI.msg />{quiet||failed?`Reach out to ${first}`:`Message ${first}`}</span><span className="sb-link"><NI.user />View client</span></div>
        </div>
        <div className="sb-d-foot">
          {left ? <button className="ma-btn primary full" style={{background:TEAL}} onClick={onClose}>Close</button> : (<>
            <button className="ma-btn ghost">Manage membership</button>
            <button className="ma-btn primary" style={{flex:1,background:TEAL}}><NI.msg />{quiet||failed?'Reach out':'Message'} {first}</button>
          </>)}
        </div>
      </div>
    </div>
  );
}

function PracManageCircle({ viewport='web', tab='members', state='live', member=null, mfilter='active', menu=false, sheet=false, dark=false }){
  const isWeb = viewport==='web';
  const a = window.CIRC;
  const [tb,setTb]=useCi(tab);
  const [mf,setMf]=useCi(mfilter);
  const [sel,setSel]=useCi(member);
  const [showMenu,setShowMenu]=useCi(menu);
  const [showSheet,setShowSheet]=useCi(sheet);
  const [inRoom,setInRoom]=useCi(state==='gathering');
  const [here,setHere]=useCi({});
  const [schedOpen,setSchedOpen]=useCi(state==='schedule');
  const [recOn,setRecOn]=useCi(false);
  const [schedKind,setSchedKind]=useCi('recurring');
  const [gathSel,setGathSel]=useCi(null); // {g, past}
  const gatheringRecorded = true; // the demo gathering being run is a recorded one
  const status = state==='draft'?'draft':state==='paused'?'paused':'live';
  const statusLabel = {live:'Live',draft:'Draft',paused:'Paused'}[status];
  const CM = window.CIRC_MEMBERS, REV = window.CIRC_REV;
  const totalActive = CM.active.length+CM.new.length;

  const Members = () => {
    if(state==='loading') return <div>{[0,1,2].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'45%'}} /><div className="pc-skel-l" style={{width:'70%',marginTop:8}} /></div></div>)}</div>;
    if(state==='draft') return <div className="sb-empty"><div className="ma-statebox-star" style={{width:40,height:40,margin:'0 auto 14px',opacity:.5}}><window.NorthStar outer={TEAL} cut="var(--bg-surface)" /></div><div className="sb-empty-h">Not open yet</div><div className="sb-empty-p">This circle is a draft. Publish it and people can join — your members will gather here, and the rhythm begins.</div><button className="ma-btn primary" style={{margin:'18px auto 0',background:TEAL}}><NI.edit />Continue editing</button></div>;
    if(state==='zero') return (<>
      <div className="cm-rev"><span className="cm-rev-ic"><NI.repeat /></span><div className="cm-rev-mid"><div className="cm-rev-t"><em>£0</em> monthly</div><div className="cm-rev-s">Recurring income begins with your first member</div></div></div>
      <div className="sb-empty"><div className="sb-empty-h">No members yet</div><div className="sb-empty-p">Your circle is open. As people join, you’ll see them here — their tenure and presence growing over time.</div></div>
    </>);
    const map={active:CM.active,new:CM.new,quiet:CM.quiet,left:CM.left};
    const list=map[mf]||[];
    return (<>
      {/* recurring revenue — honest, calm */}
      <div className="cm-rev">
        <span className="cm-rev-ic"><NI.repeat /></span>
        <div className="cm-rev-mid"><div className="cm-rev-t"><em>£{REV.monthly}</em> monthly · recurring</div><div className="cm-rev-s">{REV.renewals} renewed · {REV.newPaid} new this month · £{REV.received} received</div></div>
        <div className="cm-rev-note">85% you keep<br/>on each charge</div>
      </div>
      {CM.failed.length>0 && <div className="cm-care"><NI.info /><div className="cm-care-t"><strong>{CM.failed.length} payment didn’t go through this month.</strong> Worth a gentle note — a card often just expired. <span style={{color:TEAL,fontWeight:600,cursor:'pointer'}} onClick={()=>{setMf('quiet');}}>See who</span></div></div>}
      {/* capacity — intimate circles hold a size */}
      <div className="cm-cap"><div className="cm-cap-mid">
        <div className="cm-cap-head"><span className="cm-cap-n">{a.members} <em>of {a.capacity} held</em></span><span className="cm-cap-open">{a.capacity-a.members} seats open</span></div>
        <div className="cm-cap-bar"><span style={{width:`${Math.round(a.members/a.capacity*100)}%`}} /></div>
      </div></div>
      {/* tiers — the membership mix */}
      <div className="cm-tiers">
        {window.CIRC_TIERS.map(t=>(<div className="cm-tier-card" key={t.name}><div className="cm-tier-badge"><span className="p">£{t.price}</span><span className="u">/MO</span></div><div className="cm-tier-mid"><div className="cm-tier-name">{t.name}<span className="cm-tier-count">{t.count} members</span></div><div className="cm-tier-perks">{t.perks}</div></div></div>))}
      </div>
      {/* cohort overview */}
      <div className="cm-over"><div className="cm-over-top">
        <div className="cm-stat"><div className="v">{totalActive}</div><div className="l">Active members</div></div>
        <div className="cm-stat"><div className="v teal">{CM.new.length}</div><div className="l">New this month</div></div>
        <div className="cm-stat"><div className="v">5.0<span style={{fontSize:13,color:'var(--fg-4)',fontWeight:400}}> mo</span></div><div className="l">Avg tenure</div></div>
        <div className="cm-stat"><div className="v">{a.rating}</div><div className="l">{a.reviews} reviews</div></div>
      </div></div>
      <div className="cm-filter">
        {[['active','Active',CM.active.length],['new','New',CM.new.length],['quiet','Quiet',CM.quiet.length+CM.failed.length],['left','Left',CM.left.length]].map(([k,l,n])=>(
          <button key={k} className={(k==='quiet'?'quiet ':'')+(mf===k?'on':'')} onClick={()=>setMf(k)}>{l}<span className="n">{n}</span></button>
        ))}
      </div>
      <div className="cm-list">{(mf==='quiet'?[...CM.quiet,...CM.failed]:list).map(M=><MemberRow key={M.id} M={M} onPick={setSel} />)}</div>
    </>);
  };

  const Space = () => {
    if(inRoom){
      const reg = CM.active.concat(CM.new);
      const hereCount = reg.filter(x=>here[x.id]).length;
      return (<>
        <div className="wk-live">
          <div className="wk-live-top"><span className="wk-live-dot" /><div><div className="wk-live-eye">The gathering is open</div><div className="wk-live-t">{window.CIRC_NEXT.title}</div></div>{gatheringRecorded ? <span className="wk-live-rec"><span className="rdot" />Recording · members told</span> : <span className="wk-live-rec off"><span className="rdot" />Not recorded</span>}</div>
          <div className="wk-rollmeter"><span className="n">{hereCount}<em> / {reg.length}</em></span><span className="l">here so far</span></div>
          <div className="wk-rollbar"><span style={{width:`${Math.round(hereCount/reg.length*100)}%`}} /></div>
        </div>
        <div className="wk-rollhead"><span className="wk-rollhead-t">Who’s arrived</span><button className="wk-rollhead-all" onClick={()=>{const all={};reg.forEach(x=>all[x.id]=true);setHere(all);}}>Mark everyone here</button></div>
        <div className="wk-roll-list">{reg.map(M=>{ const on=!!here[M.id]; return (
          <div className={"wk-roll-row"+(on?' here':'')} key={M.id}><img className="wk-roll-av" src={M.av} alt="" /><div className="wk-roll-mid"><div className="wk-roll-name">{M.name}</div><div className={"wk-roll-sub"+(on?' here-tag':'')}>{on?<><NI.check />Here</>:'Expected'}</div></div><button className={"wk-check"+(on?' on':'')} onClick={()=>setHere(h=>({...h,[M.id]:!h[M.id]}))}><NI.check /></button></div>
        ); })}</div>
        <div className="wk-roll-foot"><button className="ma-btn ghost" onClick={()=>setInRoom(false)}>Back to the space</button><button className="ma-btn primary" style={{flex:1,background:'var(--royale-green)'}}><NI.check />Close & save</button></div>
        <div className="wk-end-note">Quiet is healthy — no one’s marked absent, just present or not this week.</div>
      </>);
    }
    return (<>
      {/* next gathering anchor */}
      <div className="cs-next">
        <div className="cs-next-eye"><NI.circle />Next gathering · {window.CIRC_NEXT.until}</div>
        <div className="cs-next-t">{window.CIRC_NEXT.title}</div>
        <div className="cs-next-when">{window.CIRC_NEXT.when} · weekly</div>
        <div className="cs-next-foot">
          <div className="cs-next-going"><div className="faces">{CM.active.slice(0,4).map(m=><img key={m.id} src={m.av} alt="" />)}</div>{window.CIRC_NEXT.going} going</div>
          <button className="cs-start" onClick={()=>setInRoom(true)}><NI.video />Start the gathering</button>
        </div>
      </div>
      {/* gatherings — upcoming + past, with record state */}
      <div className="cg-head"><span className="cg-head-t">Gatherings</span><button className="cg-add" onClick={()=>setSchedOpen(true)}><NI.cal />Add a gathering</button></div>
      <div className="cg-list">
        {window.CIRC_GATHERINGS.upcoming.map((g,i)=>(
          <div className="cg-row" key={g.id} onClick={()=>setGathSel({g,past:false,first:i===0})}>
            <div className="cg-date"><div className="d">{g.kind==='oneoff'?'22':'—'}</div><div className="m">{g.kind==='oneoff'?'JUN':'weekly'}</div></div>
            <div className="cg-mid"><div className="cg-t">{g.title}{g.special && <span className="cg-special">One-off</span>}</div>
              <div className="cg-sub">{g.when}<span>· {g.going} going</span>{g.record?<span className="cg-rec on"><NI.circle style={{width:11,height:11}} />Recording</span>:<span className="cg-rec off">Not recorded</span>}</div></div>
            <span className="cg-r cg-go">{i===0?'Start':'Edit'}</span>
          </div>
        ))}
      </div>
      <div className="cg-head"><span className="cg-head-t">Past gatherings</span></div>
      <div className="cg-list">
        {window.CIRC_GATHERINGS.past.map(g=>(
          <div className="cg-row" key={g.id} onClick={()=>setGathSel({g,past:true})}>
            <div className="cg-date"><div className="d">{g.when.split(' ')[1]}</div><div className="m">{g.when.split(' ')[2]||''}</div></div>
            <div className="cg-mid"><div className="cg-t">{g.title}</div>
              <div className="cg-sub">{g.here} here{g.replay?<span className="cg-replay"><NI.video style={{width:11,height:11,verticalAlign:-1}} /> Replay {g.replay}</span>:<span className="cg-rec off">Not recorded · nothing kept</span>}</div></div>
          </div>
        ))}
      </div>
      {/* rhythm / rituals */}
      <div className="cs-sec-eye">The rhythm</div>
      <div className="cs-card">
        <div className="cs-card-head">Rituals<span className="add">+ Add</span></div>
        {window.CIRC_RITUALS.map((r,i)=>{const G=NI[r.ic]||NI.circle;return (<div className="cs-ritual" key={i}><span className="cs-ritual-ic"><G /></span><div><div className="cs-ritual-t">{r.t}</div><div className="cs-ritual-s">{r.s}</div></div></div>);})}
      </div>
      {/* post to the circle */}
      <div className="cs-sec-eye">Share with the circle</div>
      <div className="cs-compose">
        <textarea className="cs-compose-field" placeholder="A small practice, a word for the week, a note between gatherings…" />
        <div className="cs-compose-foot"><span className="cs-compose-hint">Quiet is welcome — no need to fill the space.</span><button className="cs-compose-btn"><NI.send style={{width:14,height:14,verticalAlign:-2,marginRight:5}} />Share</button></div>
      </div>
      {/* recent in the space */}
      <div className="cs-card" style={{padding:'4px 18px 10px'}}>
        <div className="cs-card-head">Recently in the space</div>
        <CsReadIn />
        {window.CIRC_POSTS.map((p,i)=>(<div className="cs-post" key={i}><img className="cs-post-av" src={p.av} alt="" /><div style={{flex:1}}><div><span className="cs-post-who">{p.who}</span><span className="cs-post-when">{p.when}</span></div><div className="cs-post-t">{p.t}</div><div className="cs-post-react"><NI.heart />{p.reactions} held this</div></div></div>))}
      </div>
    </>);
  };

  const Stats = () => {
    const maxNet = Math.max(...window.CIRC_SERIES.map(s=>s.joined));
    return (<>
      <div className="ma-kpis">
        <div className="ma-kpi"><div className="ma-kpi-l"><NI.people />Members</div><div className="ma-kpi-v">{totalActive}</div><div className="ma-kpi-sub">{CM.new.length} new this month</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><NI.repeat />Monthly</div><div className="ma-kpi-v" style={{color:TEAL}}>£{REV.monthly}</div><div className="ma-kpi-sub">recurring</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><NI.star />Rating</div><div className="ma-kpi-v">{a.rating}</div><div className="ma-kpi-sub">{a.reviews} reviews</div></div>
      </div>
      {/* recurring 85/15 — per charge */}
      <div className="ma-revenue"><span className="ma-revenue-ic" style={{background:'var(--accent-circle-soft)',color:TEAL}}><NI.repeat /></span><div className="ma-revenue-tx"><div className="ma-revenue-t">£{REV.received} received this month</div><div className="ma-revenue-v">{REV.renewals} renewals + {REV.newPaid} new · 85% you keep on each</div></div><span className="ma-revenue-note">recurring</span></div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">The circle over time</span><span className="ma-kpi-flag"><NI.info />joined &amp; left · sample</span></div>
        <div className="ma-chart" style={{height:120,alignItems:'flex-end'}}>{window.CIRC_SERIES.map((s,i,arr)=>(<div className={"ma-chart-col"+(i===arr.length-1?' last':'')} key={i}><div style={{width:'100%',maxWidth:26,margin:'0 auto',display:'flex',flexDirection:'column',justifyContent:'flex-end',height:'100%',gap:2}}><div style={{height:`${(s.joined/maxNet)*70}%`,background:i===arr.length-1?TEAL:'var(--accent-circle-soft)',borderRadius:'5px 5px 0 0',minHeight:4}} />{s.left>0 && <div style={{height:`${(s.left/maxNet)*70}%`,background:'var(--fill-muted)',borderRadius:'0 0 3px 3px',minHeight:3}} title={`${s.left} left`} />}</div><span className="ma-chart-lbl">{s.m}</span></div>))}</div>
        <div className="cl-reach-note" style={{marginTop:10}}><NI.info />Steady, gentle growth. The few who’ve left did so kindly — that’s health, not loss.</div>
      </div>
      <div className="ma-card">
        <div className="ma-card-head"><span className="ma-card-t">Reflections on the circle</span><span className="ma-card-meta">{a.reviews} reviews · {a.rating}★</span></div>
        <div className="ma-refs">{window.CIRC_REVIEWS.map((r,i)=>(<div className="ma-ref" key={i}><img src={r.av} alt="" /><div><div style={{marginBottom:4}}><NStars n={r.rating} /></div><div className="ma-ref-t">“{r.t}”</div><div className="ma-ref-by">{r.who} · {r.when}</div></div></div>))}</div>
      </div>
    </>);
  };

  const Preview = () => {
    const [persp,setPersp]=useCi('listing'); const [pv,setPv]=useCi('app');
    const src = persp==='inside' ? '../_preview/ci-home.html' : '../_preview/ci-detail.html';
    return (<>
      <div style={{display:'flex',justifyContent:'center',marginBottom:12}}><div className="ma-range" style={{padding:4}}><button className={persp==='listing'?'on':''} onClick={()=>setPersp('listing')} style={{padding:'8px 15px',fontSize:12.5}}>Listing · before joining</button><button className={persp==='inside'?'on':''} onClick={()=>setPersp('inside')} style={{padding:'8px 15px',fontSize:12.5}}>Inside the circle</button></div></div>
      <div style={{display:'flex',justifyContent:'center',marginBottom:14}}><div className="ma-range" style={{padding:4}}><button className={pv==='app'?'on':''} onClick={()=>setPv('app')} style={{padding:'6px 14px',fontSize:12}}>App</button><button className={pv==='desktop'?'on':''} onClick={()=>setPv('desktop')} style={{padding:'6px 14px',fontSize:12}}>Desktop</button></div></div>
      <p className="ma-preview-intro">{persp==='listing'?'How someone deciding whether to join sees it.':'The member’s space — the living circle, between and during gatherings.'}</p>
      {pv==='app' ? (
        <div className="ma-preview-stage"><div className="ma-phone"><div className="ma-phone-screen"><iframe className="wk-pframe" title="Circle preview" src={src} /></div></div></div>
      ) : isWeb ? (
        <div className="ma-preview-stage"><div className="ma-webframe">{persp==='listing' && window.CirclePage ? <window.CirclePage state="rest" viewport="desktop" /> : <div style={{padding:'40px 24px',textAlign:'center',color:'var(--fg-4)',fontSize:13,fontStyle:'italic',fontFamily:'var(--font-heart)'}}>The member space is phone-native — see it on the App toggle.</div>}</div></div>
      ) : (
        <div className="ma-preview-stage"><div className="ma-webmini"><div className="ma-webmini-scale"><div className="ma-webmini-page">{persp==='listing' && window.CirclePage ? <window.CirclePage state="rest" viewport="desktop" /> : null}</div></div></div></div>
      )}
    </>);
  };

  const Edit = () => (
    <div className="ma-edit-entry">
      <div className="ma-edit-lead"><span className="ma-edit-lead-ic" style={{background:'var(--accent-circle-soft)',color:TEAL}}><NI.edit /></span><div><div className="ma-edit-lead-t">Edit this circle</div><div className="ma-edit-lead-s">Opens the authoring canvas pre-filled — the rhythm and cadence, recurring rituals, membership tiers, the monthly price, and which consent applies. Existing members keep their terms.</div></div></div>
      <div className="ma-phases">{[['repeat','Rhythm','Weekly · Mondays 7pm'],['signal','Who it’s for','Experience level · all levels'],['circle','Rituals','Recurring gatherings & posts'],['people','Membership','Tiers · who can join'],['coin','Exchange','£18 / month · existing keep their price'],['preview','Review','Cover, copy, consent']].map(([ic,t,s],i)=>{const G=NI[ic];return (<div className="ma-phase" key={i}><span className="ma-phase-n">{i+1}</span><span className="ma-edit-lead-ic" style={{width:34,height:34,background:'transparent',color:TEAL}}>{G&&<G />}</span><div className="ma-phase-mid"><div className="ma-phase-t">{t}</div><div className="ma-phase-s">{s}</div></div><span className="ma-phase-arr"><NI.back style={{transform:'rotate(180deg)'}} /></span></div>);})}</div>
      <button className="ma-btn primary" style={{width:'100%',background:TEAL}}><NI.edit />Open the editor</button>
    </div>
  );

  return (
    <div className={"ma "+(isWeb?'web':'mobile')+(dark?' dark':'')} onClick={()=>showMenu&&setShowMenu(false)}>
      <div className="ma-wrap">
        <button className="ma-back"><NI.back />Offerings</button>
        <div className="ma-head">
          <div className="ma-cover"><img src={a.cover} alt="" /><div className="ma-cover-veil" /><div className="ma-pill-type"><NI.circle style={{width:12,height:12}} />Circle</div><div className="ma-pill-status"><span className={"ma-status glass "+status}><span className="sdot" />{statusLabel}</span></div></div>
          <div className="ma-head-main">
            <div className="ma-head-chips"><span className="ma-chip" style={{color:TEAL,background:'var(--accent-circle-soft)'}}><NI.circle style={{width:12,height:12}} />Circle</span><span className={"ma-status "+status}><span className="sdot" />{statusLabel}</span></div>
            <h1 className="ma-title">{a.title}</h1>
            <div className="ma-meta-row"><span className="m"><NI.people />{a.members} members</span><span className="m"><NI.repeat />{a.price}/mo</span><span className="m"><NI.signal />All levels</span><span className="m"><NI.clock />{a.rhythm}</span><span className="m"><NI.star />{a.rating}</span></div>
          </div>
          <div className="ma-head-actions" style={{position:'relative'}}>
            <button className="ma-btn ghost" onClick={()=>setTb('preview')}><NI.preview />Preview as client</button>
            <button className="ma-btn primary" style={{background:TEAL}}><NI.edit />Edit</button>
            <button className="ma-icon-btn" onClick={(e)=>{e.stopPropagation();setShowMenu(m=>!m);}}><NI.more /></button>
            {showMenu && <div className="ma-menu" onClick={e=>e.stopPropagation()}><button><NI.copy />Duplicate</button><button><NI.pause />Pause new memberships</button><button><NI.preview />Unpublish</button><div className="ma-menu-div" /><button className="amber"><NI.archive />Archive</button></div>}
          </div>
        </div>
        <div className="ma-tabs">
          {[['members','Members'],['space','Space'],['stats','Stats'],['preview','Preview'],['edit','Edit']].map(([k,l])=>(
            <button key={k} className={"ma-tab"+(tb===k?' on':'')} onClick={()=>setTb(k)}>{l}</button>
          ))}
        </div>
        {tb==='members' && <Members />}
        {tb==='space' && <Space />}
        {tb==='stats' && <Stats />}
        {tb==='preview' && <Preview />}
        {tb==='edit' && <Edit />}
      </div>
      {!isWeb && <div className="ma-mobile-actions"><button className="ma-btn primary" style={{background:TEAL}}><NI.edit />Edit</button><button className="ma-icon-btn" onClick={()=>setShowSheet(true)}><NI.more /></button></div>}
      {sel && <MemberSheet M={sel} onClose={()=>setSel(null)} />}
      {gathSel && (()=>{ const { g, past, first } = gathSel; const first2 = ''; return (
        <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setGathSel(null); }}>
          <div className="sb-detail" onClick={e=>e.stopPropagation()}>
            <div className="sb-d-grip"><span /></div>
            <div className="sb-d-head"><div><div className="sb-d-name">{g.title}{g.special?' · one-off':''}</div><div className="sb-d-sub">{g.when}</div></div><button className="sb-d-x" onClick={()=>setGathSel(null)}><NI.x /></button></div>
            <div className="sb-d-body">
              {past ? (<>
                <div className="sb-care" style={{background:'var(--accent-circle-soft)'}}><NI.people style={{color:TEAL}} /><div className="sb-care-t"><strong>{g.here} were here.</strong> A full circle held.</div></div>
                <div className="sb-d-rows">
                  <div className="sb-d-row"><span className="sb-d-k"><NI.circle />Recording</span><span className="sb-d-v">{g.record?'Recorded':'Not recorded'}</span></div>
                  {g.record && <div className="sb-d-row"><span className="sb-d-k"><NI.video />Replay</span><span className="sb-d-v">{g.replay}</span></div>}
                </div>
                {g.record ? (
                  <div className="cg-record on" style={{marginTop:4}}>
                    <div className="cg-record-top" style={{cursor:'default'}}><span className="cg-record-ic"><NI.video /></span><div className="cg-record-mid"><div className="cg-record-t">Replay is live for members</div><div className="cg-record-s">{g.replay}</div></div></div>
                    <div className="cg-record-detail"><div className="row"><NI.check />Members who couldn’t attend can watch it back.</div><div className="row"><NI.info style={{color:'var(--fg-4)'}} />It deletes itself when the window ends — or remove it now.</div></div>
                  </div>
                ) : <div className="cg-record-off-note" style={{border:'1px solid var(--border-soft)',borderRadius:'var(--radius-xl)'}}>This gathering wasn’t recorded — it lives only in those who were there. Nothing was kept.</div>}
                <div className="sb-links" style={{marginTop:14}}><span className="sb-link"><NI.msg />Message who came</span><span className="sb-link"><NI.heart />Leave a note for the circle</span></div>
              </>) : (<>
                <div className="sb-d-rows">
                  <div className="sb-d-row"><span className="sb-d-k"><NI.cal />When</span><span className="sb-d-v">{g.when}{g.kind==='recurring'?' · weekly':''}</span></div>
                  <div className="sb-d-row"><span className="sb-d-k"><NI.people />Going</span><span className="sb-d-v">{g.going} of {a.members}</span></div>
                  <div className="sb-d-row"><span className="sb-d-k"><NI.circle />Recording</span><span className="sb-d-v" style={{color:g.record?'var(--accent-workshop)':'var(--fg-4)'}}>{g.record?'Will be recorded · members told':'Not recorded'}</span></div>
                </div>
                <div className="sb-links"><span className="sb-link"><NI.edit />Edit details</span><span className="sb-link"><NI.video />{g.record?'Turn off recording':'Record this one'}</span>{g.kind!=='recurring' && <span className="sb-link" style={{color:'var(--amber)'}}><NI.x />Cancel gathering</span>}</div>
              </>)}
            </div>
            <div className="sb-d-foot">
              {past ? (g.record
                ? <><button className="ma-btn ghost">Remove replay early</button><button className="ma-btn primary" style={{flex:1,background:TEAL}} onClick={()=>setGathSel(null)}>Done</button></>
                : <button className="ma-btn primary full" style={{background:TEAL}} onClick={()=>setGathSel(null)}>Close</button>)
              : (first
                ? <><button className="ma-btn ghost" onClick={()=>setGathSel(null)}>Close</button><button className="ma-btn primary" style={{flex:1,background:'var(--royale-green)'}} onClick={()=>{setGathSel(null);setInRoom(true);}}><NI.video />Start the gathering</button></>
                : <><button className="ma-btn ghost" onClick={()=>setGathSel(null)}>Close</button><button className="ma-btn primary" style={{flex:1,background:TEAL}}><NI.edit />Edit</button></>)}
            </div>
          </div>
        </div>
      ); })()}
      {schedOpen && (
        <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setSchedOpen(false); }}>
          <div className="sb-detail" onClick={e=>e.stopPropagation()}>
            <div className="sb-d-grip"><span /></div>
            <div className="sb-d-head"><div><div className="sb-d-name">Add a gathering</div><div className="sb-d-sub">A new moment for {a.title}</div></div><button className="sb-d-x" onClick={()=>setSchedOpen(false)}><NI.x /></button></div>
            <div className="sb-d-body">
              <div className="cg-field"><label className="cg-label">What kind</label>
                <div className="cg-seg">
                  <button className={schedKind==='recurring'?'on':''} onClick={()=>setSchedKind('recurring')}>Part of the rhythm<span className="s">Repeats weekly</span></button>
                  <button className={schedKind==='oneoff'?'on':''} onClick={()=>setSchedKind('oneoff')}>A one-off<span className="s">A single special gathering</span></button>
                </div>
              </div>
              <div className="cg-field"><label className="cg-label">Title</label><input className="cg-input" defaultValue={schedKind==='recurring'?'Monday grounding':'New-moon sit'} /></div>
              <div className="cg-field"><label className="cg-label">{schedKind==='recurring'?'Day & time':'Date & time'}</label><input className="cg-input" defaultValue={schedKind==='recurring'?'Mondays · 7:00pm':'Sun 22 Jun · 8:00pm'} /></div>
              <label className="cg-label">Recording</label>
              <div className={"cg-record"+(recOn?' on':'')}>
                <div className="cg-record-top" onClick={()=>setRecOn(r=>!r)}>
                  <span className="cg-record-ic"><NI.video /></span>
                  <div className="cg-record-mid"><div className="cg-record-t">Record this gathering</div><div className="cg-record-s">{recOn?'Members will be told before they arrive':'Nothing is captured — fully present, fully private'}</div></div>
                  <span className="cg-toggle" />
                </div>
                {recOn ? (
                  <div className="cg-record-detail">
                    <div className="row"><NI.check />So anyone who couldn’t be here can still receive it — members only, never shared outside the circle.</div>
                    <div className="row"><NI.check />Members see “this will be recorded” on the gathering, and again as they enter the room.</div>
                    <div className="row"><NI.check />The replay is kept for 14 days, then gently deleted. Anyone can ask to be left out.</div>
                  </div>
                ) : (
                  <div className="cg-record-off-note">Some gatherings are meant to be lived once. Nothing is kept — no replay, no trace. The default, and often the kindest.</div>
                )}
              </div>
            </div>
            <div className="sb-d-foot"><button className="ma-btn ghost" onClick={()=>setSchedOpen(false)}>Cancel</button><button className="ma-btn primary" style={{flex:1,background:TEAL}} onClick={()=>setSchedOpen(false)}><NI.cal />Add to the circle</button></div>
          </div>
        </div>
      )}
      {showSheet && (
        <div className="ma-sheet-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setShowSheet(false); }}>
          <div className="ma-sheet"><div className="ma-sheet-grip"><span /></div><button><NI.copy />Duplicate</button><button><NI.pause />Pause new memberships</button><button><NI.preview />Unpublish</button><div style={{height:1,background:'var(--border-soft)',margin:'5px 22px'}} /><button className="amber"><NI.archive />Archive</button></div>
        </div>
      )}
    </div>
  );
}
window.PracManageCircle = PracManageCircle;
