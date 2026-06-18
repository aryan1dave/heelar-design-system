/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner libraries (Offerings + Content), web + mobile.
//   <PracLibrary kind="offerings|content" viewport tab state sheet menu modal dark />
// Reuses the wired Services/Content shape; create via TypeSelectionModal.
// ════════════════════════════════════════════════════════════
const { useState: useLib } = React;
const LI = {
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  search:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>,
  chev:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  sliders:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h7M15 18h5"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="13" cy="18" r="2"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  more:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>,
  edit:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  copy:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>,
  pause:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 5v14M15 5v14"/></svg>,
  archive:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8M10 12h4"/></svg>,
  restore:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8M3 4v4h4"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  cloud:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17.5 19a4.5 4.5 0 00.5-8.97A6 6 0 006 9.5a4.5 4.5 0 00-.5 9z"/><path d="M12 12v5M9.5 14.5L12 17l2.5-2.5"/></svg>,
};
// type glyphs (from the codebase TypeSelectionModal)
const LIB_GLYPH = {
  session:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/></svg>,
  course:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M9 7h7M9 11h5"/></svg>,
  workshop:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v3M5 6l2 2M19 6l-2 2M3 13h3M21 13h-3"/><path d="M9 13a3 3 0 016 0c0 2.5-3 4-3 4s-3-1.5-3-4z"/></svg>,
  circle:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="18" cy="9" r="1.3" fill="currentColor"/><circle cx="18" cy="15" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/><circle cx="6" cy="15" r="1.3" fill="currentColor"/><circle cx="6" cy="9" r="1.3" fill="currentColor"/></svg>,
  journey:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 18c2-6 4-9 8-9s6 3 8 9"/><circle cx="4" cy="18" r="1.4" fill="currentColor"/><circle cx="12" cy="9" r="1.4" fill="currentColor"/><circle cx="20" cy="18" r="1.4" fill="currentColor"/></svg>,
  audio:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 12h2M9 7v10M14 4v16M19 9v6M21.5 11v2"/></svg>,
  video:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="13" height="14" rx="2"/><path d="M22 8l-6 4 6 4z"/></svg>,
  blog:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M16 3a2.83 2.83 0 114 4L7.5 19.5 2 22l1.5-5.5z"/></svg>,
};
const StatusChip = ({ s, glass }) => {
  const map = { live:['live','Live'], draft:['draft','Draft'], scheduled:['scheduled','Scheduled'], paused:['paused','Paused'], archived:['archived','Archived'], restricted:['restricted','Under review'] };
  const [cls,label] = map[s] || map.draft;
  return <span className={"lb-status "+cls+(glass?' glass':'')}>{s==='scheduled' ? <LI.clock /> : <span className="sdot" />}{label}</span>;
};
const TypeChip = ({ t }) => {
  const A=window.LIB_ACCENT, S=window.LIB_ACCENT_SOFT, L=window.LIB_TYPE_LABEL, G=LIB_GLYPH[t];
  return <span className="lb-type" style={{color:A[t], background:S[t]}}>{G && <G style={{width:12,height:12}} />}{L[t]}</span>;
};

function ActionsMenu({ status, style, onClose }){
  const archived = status==='archived';
  return (
    <div className="lb-menu" style={style} onClick={e=>e.stopPropagation()}>
      {!archived && <button><LI.edit />Edit</button>}
      <button><LI.copy />Duplicate</button>
      {!archived && status!=='draft' && <button><LI.pause />{status==='paused'?'Unpause':'Pause'}</button>}
      <div className="lb-menu-div" />
      {archived ? <button><LI.restore />Restore</button> : <button className="amber"><LI.archive />Archive</button>}
    </div>
  );
}

const CIco = {
  play:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  eye:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>,
  book:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
};
// per-type micro-metric — a crafted, calm at-a-glance visual (not a vanity scoreboard)
function MetricViz({ item }){
  const v = item.viz || {}; const accent = window.LIB_ACCENT[item.type];
  if(v.kind==='draft') return <div className="lb-viz lb-viz-draft">Not published yet</div>;
  if(v.kind==='restricted') return (
    <div className="lb-viz lb-viz-restricted">
      <span className="lb-restricted-t">Temporarily restricted — under review</span>
      <button className="lb-talk" onClick={(e)=>e.stopPropagation()}>Talk to us</button>
    </div>);
  if(v.kind==='sched') return <div className="lb-viz lb-viz-sched"><CIco.clock />Goes live <strong>{v.when}</strong></div>;
  if(v.kind==='count'){ const I=CIco[v.icon]||CIco.play;
    return <div className="lb-viz lb-viz-count"><span className="n" style={{color:accent}}><I style={{width:13,height:13}} />{v.n}</span><span className="u">{v.unit}{v.saves?` · ${v.saves} saves`:''}</span></div>;
  }
  if(v.kind==='session') return (
    <div className="lb-viz lb-viz-session">
      {v.upcoming>0 ? <span className="lead" style={{color:accent}}>{v.upcoming} upcoming</span> : <span className="lead muted">None upcoming</span>}
      <span className="sep">·</span><span className="muted">{v.held} held</span>
    </div>);
  if(v.kind==='course') return (
    <div className="lb-viz lb-viz-course">
      <div className="lb-viz-line"><span style={{color:accent}}>{v.enrolled} enrolled</span><span className="muted">{v.pct}% completing</span></div>
      <div className="lb-bar"><span style={{width:v.pct+'%', background:accent}} /></div>
    </div>);
  if(v.kind==='workshop'){ const pct=Math.round(v.booked/v.cap*100);
    return (
    <div className="lb-viz lb-viz-workshop">
      <div className="lb-viz-line"><span className="when"><CIco.cal style={{width:12,height:12}} />{v.when}</span><span style={{color:accent}}>{v.booked}/{v.cap}</span></div>
      <div className="lb-bar"><span style={{width:pct+'%', background:accent}} /></div>
    </div>); }
  if(v.kind==='circle') return (
    <div className="lb-viz lb-viz-circle">
      <div className="lb-faces">{window.FACES.slice(0,4).map((f,i)=><img key={i} src={f} alt="" style={{zIndex:4-i}} />)}</div>
      <span><strong style={{color:accent}}>{v.members}</strong> members</span>
    </div>);
  if(v.kind==='journey') return (
    <div className="lb-viz lb-viz-journey">
      <div className="lb-track">{Array.from({length:v.stages}).map((_,i)=><span key={i} className={i<v.stage?'on':''} style={i<v.stage?{background:accent}:null} />)}</div>
      <span><strong style={{color:accent}}>{v.on}</strong> on the journey</span>
    </div>);
  return <div className="lb-viz">{item.metric}</div>;
}

const CoverPills = ({ item, onMenu }) => (<>
  <div className="lb-pill-type" style={{['--a']:window.LIB_ACCENT[item.type]}}>{(()=>{const G=LIB_GLYPH[item.type];return G?<G style={{width:12,height:12}} />:null;})()}{window.LIB_TYPE_LABEL[item.type]}</div>
  <div className="lb-pill-wrap"><StatusChip s={item.status} glass /></div>
  <span className="lb-more" onClick={(e)=>{e.stopPropagation();onMenu(item.id);}}><LI.more /></span>
</>);

const NoCover = ({ type }) => (
  <div className="lb-nocover" style={{['--a']:window.LIB_ACCENT[type], ['--as']:window.LIB_ACCENT_SOFT[type]}}>
    <div className="lb-nocover-star"><window.NorthStar outer="var(--a)" cut="var(--as)" /></div>
    <div className="lb-nocover-glyph">{(()=>{const G=LIB_GLYPH[type];return G?<G />:null;})()}</div>
  </div>
);

function LibCard({ item, onMenu, menuOpen, onCloseMenu, onOpen }){
  return (
    <div className={"lb-card "+item.status} role="button" tabIndex={0} onClick={()=>onOpen&&onOpen(item)} onKeyDown={(e)=>{ if(e.key==='Enter'&&onOpen) onOpen(item); }}>
      <div className="lb-cover">
        {item.cover ? <img src={item.cover} alt="" /> : <NoCover type={item.type} />}
        <div className="lb-cover-veil" />
        <CoverPills item={item} onMenu={onMenu} />
        {menuOpen && <ActionsMenu status={item.status} style={{top:46,right:11}} onClose={onCloseMenu} />}
      </div>
      <div className="lb-cbody">
        <h3 className="lb-title">{item.title}</h3>
        <MetricViz item={item} />
        <div className="lb-updated">{item.updated}</div>
      </div>
    </div>
  );
}

function LibRow({ item, onMenu, menuOpen, onCloseMenu, onOpen }){
  return (
    <div className={"lb-row "+item.status} role="button" tabIndex={0} onClick={()=>onOpen&&onOpen(item)} onKeyDown={(e)=>{ if(e.key==='Enter'&&onOpen) onOpen(item); }}>
      <div className="lb-row-thumb">{item.cover ? <img src={item.cover} alt="" /> : <NoCover type={item.type} />}</div>
      <div className="lb-row-body">
        <div className="lb-crow"><TypeChip t={item.type} /><StatusChip s={item.status} /></div>
        <h3 className="lb-row-title">{item.title}</h3>
        <MetricViz item={item} />
        <div className="lb-updated">{item.updated}</div>
      </div>
      <span className="lb-more" onClick={(e)=>{e.stopPropagation();onMenu(item.id);}}><LI.more /></span>
      {menuOpen && <ActionsMenu status={item.status} style={{top:40,right:10}} onClose={onCloseMenu} />}
    </div>
  );
}

// TypeSelectionmodal — offerings or content sets
const TS_OFFER = [
  { id:'session', name:'Session', desc:'One person, one hour, one held moment.', meta:'per booking' },
  { id:'course', name:'Course', desc:'A practice unfolded over weeks — modules that build.', meta:'cohort or self-paced' },
  { id:'workshop', name:'Workshop', desc:'A date, a small group, a single arc of work.', meta:'live, one date' },
  { id:'circle', name:'Circle', desc:'An ongoing community space — weekly, monthly.', meta:'membership' },
  { id:'journey', name:'Journey', desc:'A long-form arc — sessions, lessons, checkpoints woven together.', meta:'the longest container' },
];
const TS_CONTENT = [
  { id:'audio', name:'Audio', desc:'A soundscape, meditation, or practice — to listen.', meta:'free or Heelar+' },
  { id:'video', name:'Video', desc:'A recorded practice or talk. Watch when ready.', meta:'free or Heelar+' },
  { id:'blog', name:'Blog', desc:'Words you’ve written — reflection, teaching, a note.', meta:'free or gated' },
];
function TypeModal({ kind, surface, onClose, onPick }){
  const types = kind==='offerings' ? TS_OFFER : TS_CONTENT;
  const A=window.LIB_ACCENT, S=window.LIB_ACCENT_SOFT;
  return (
    <div className={"lb-ts-scrim"+(surface==='mobile'?' mobile':'')} onClick={(e)=>{ if(e.target===e.currentTarget) onClose&&onClose(); }}>
      <div className="lb-ts" onClick={e=>e.stopPropagation()}>
        <div className="lb-ts-head">
          <div><h2>What would you like to <em>create</em>?</h2><p>{kind==='offerings'?'Each container has its own shape and its own way of being made — pick what this calls for.':'Choose the kind of practice you’re sharing.'}</p></div>
          <button className="lb-ts-x" onClick={onClose} aria-label="Close"><LI.x /></button>
        </div>
        <div className="lb-ts-grid">
          {types.map(t=>{ const G=LIB_GLYPH[t.id]; return (
            <button className="lb-ts-card" key={t.id} style={{['--ts-accent']:A[t.id], ['--ts-soft']:S[t.id]}} onClick={()=>onPick&&onPick(t)}>
              <span className="lb-ts-ic">{G && <G />}</span>
              <div><div className="lb-ts-name">{t.name}</div><div className="lb-ts-desc">{t.desc}</div><div className="lb-ts-meta">{t.meta}</div></div>
            </button>
          ); })}
        </div>
      </div>
    </div>
  );
}

function FilterSheet({ onClose }){
  const [st,setSt]=useLib('All'); const [so,setSo]=useLib('Recent');
  return (
    <div className="lb-sheet-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onClose&&onClose(); }}>
      <div className="lb-sheet" onClick={e=>e.stopPropagation()}>
        <div className="lb-sheet-grip"><span /></div>
        <div className="lb-sheet-sec"><div className="lb-sheet-sec-t">Status</div>
          {window.LIB_STATUSES.map(s=><div key={s} className={"lb-sheet-opt"+(st===s?' on':'')} onClick={()=>setSt(s)}>{s}{st===s && <span className="ck"><LI.check /></span>}</div>)}
        </div>
        <div className="lb-sheet-sec"><div className="lb-sheet-sec-t">Sort by</div>
          {window.LIB_SORTS.map(s=><div key={s} className={"lb-sheet-opt"+(so===s?' on':'')} onClick={()=>setSo(s)}>{s}{so===s && <span className="ck"><LI.check /></span>}</div>)}
        </div>
      </div>
    </div>
  );
}

function EmptyState({ kind, onCreate }){
  const off = kind==='offerings';
  return (
    <div className="lb-statebox">
      <div className="lb-state-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div>
      <div className="lb-state-h">{off?'Your studio is ready':'Share your first practice'}</div>
      <div className="lb-state-p">{off?'Create your first offering — a session, course, workshop, circle, or journey. Whichever container fits the work you hold.':'A meditation, a soundscape, a talk, or a piece of writing — the practices you make to share, gathered here.'}</div>
      <button className="lb-create" style={{margin:'20px auto 0'}} onClick={onCreate}><LI.plus />Create {off?'an offering':'something'}</button>
    </div>
  );
}

function PracLibrary({ kind='offerings', viewport='web', tab='all', state='ready', sheet=false, menu=null, modal=false, dark=false, onManage, onCreateType }){
  const isWeb = viewport==='web';
  const off = kind==='offerings';
  const items = off ? window.LIB_OFFERINGS : window.LIB_CONTENT;
  const counts = off ? window.LIB_OFFER_COUNTS : window.LIB_CONTENT_COUNTS;
  const tabs = off ? window.LIB_OFFER_TABS : window.LIB_CONTENT_TABS;
  const [tb,setTb]=useLib(tab);
  const [openMenu,setOpenMenu]=useLib(menu);
  const [showSheet,setShowSheet]=useLib(sheet);
  const [showModal,setShowModal]=useLib(modal);
  const [q,setQ]=useLib('');
  const [seam,setSeam]=useLib(null);
  // a calm "one door to one room" stub — confirms the route this card/type opens
  const route = (msg) => { if(window.__libRoute){ window.__libRoute(msg); return; } setSeam(msg); clearTimeout(window.__libSeamT); window.__libSeamT=setTimeout(()=>setSeam(null), 2200); };
  const openItem = (it) => onManage ? onManage(it) : route('Opening “'+it.title+'” — its '+window.LIB_TYPE_LABEL[it.type].toLowerCase()+' management');
  const pickType = (t) => { setShowModal(false); if(onCreateType) onCreateType(t); else route('Starting a new '+t.name.toLowerCase()+' — the authoring flow'); };

  const qq = q.trim().toLowerCase();
  let shown = state==='archived' ? items.filter(i=>i.status==='archived')
    : state==='drafts' ? items.filter(i=>i.status==='draft')
    : items.filter(i=>i.status!=='archived');
  if(tb!=='all') shown = shown.filter(i=>i.type===tb);
  if(qq) shown = shown.filter(i=>(i.title||'').toLowerCase().includes(qq));

  const Grid = () => {
    if(state==='loading') return <div className="lb-grid">{[0,1,2,3,4,5].map(i=><div className="lb-skel" key={i}><div className="lb-skel-cover" /><div className="lb-skel-body"><div className="lb-skel-l" style={{width:'38%'}} /><div className="lb-skel-l" style={{width:'82%',height:15,marginTop:10}} /><div className="lb-skel-l" style={{width:'56%',marginTop:10}} /></div></div>)}</div>;
    if(state==='error') return (
      <div className="lb-statebox">
        <div className="lb-state-ic"><LI.cloud /></div>
        <div className="lb-state-h">We couldn’t load your {off?'offerings':'content'} just now</div>
        <div className="lb-state-p">Nothing’s lost — it’s a connection hiccup. Try again in a moment.</div>
        <button className="lb-state-retry" onClick={(e)=>e.stopPropagation()}><LI.restore />Try again</button>
      </div>);
    if(state==='empty') return <EmptyState kind={kind} onCreate={()=>setShowModal(true)} />;
    if(state==='noresults' || (qq && shown.length===0)) return (
      <div className="lb-statebox">
        <div className="lb-state-ic"><LI.search /></div>
        <div className="lb-state-h">Nothing matches “{qq||'stillness'}”</div>
        <div className="lb-state-p">Try a different word, or clear the search to see everything in your studio.</div>
        {qq && <button className="lb-state-retry" onClick={()=>setQ('')}><LI.x />Clear search</button>}
      </div>);
    if(shown.length===0) return (
      <div className="lb-statebox">
        <div className="lb-state-star"><window.NorthStar outer={window.LIB_ACCENT[tb]||'var(--royale-green)'} cut="var(--bg-surface)" /></div>
        <div className="lb-state-h">Nothing here yet</div>
        <div className="lb-state-p">No {tb!=='all'?window.LIB_TYPE_LABEL[tb].toLowerCase()+'s':'items'} in this view — create one when you’re ready.</div>
      </div>);
    if(isWeb) return <div className="lb-grid">{shown.map(it=><LibCard key={it.id} item={it} onOpen={openItem} menuOpen={openMenu===it.id} onMenu={(id)=>setOpenMenu(openMenu===id?null:id)} onCloseMenu={()=>setOpenMenu(null)} />)}</div>;
    return <div className="lb-list">{shown.map(it=><LibRow key={it.id} item={it} onOpen={openItem} menuOpen={openMenu===it.id} onMenu={(id)=>setOpenMenu(openMenu===id?null:id)} onCloseMenu={()=>setOpenMenu(null)} />)}</div>;
  };

  return (
    <div className={"lb "+(isWeb?'web':'mobile')+(dark?' dark':'')} onClick={()=>openMenu&&setOpenMenu(null)}>
      <div className="lb-wrap">
        <div className="lb-head">
          <div>
            <div className="lb-eye"><span className="dot" />Your studio</div>
            <h1 className="lb-h">{off?<>Your <em>offerings</em></>:<>Your <em>content</em></>}</h1>
            <p className="lb-sub">{off?'The sessions, courses and spaces you hold.':'The practices you’ve made to share.'}</p>
          </div>
          {isWeb && <button className="lb-create" onClick={()=>setShowModal(true)}><LI.plus />Create</button>}
        </div>

        <div className="lb-tabs">
          {tabs.map(([k,l])=>(
            <button key={k} className={"lb-tab"+(tb===k?' on':'')} onClick={()=>setTb(k)}>{l}<span className="lb-tab-n">{counts[k]||0}</span></button>
          ))}
        </div>

        <div className="lb-toolbar">
          <div className="lb-search"><LI.search /><input placeholder={off?'Search your offerings':'Search your content'} value={q} onChange={(e)=>setQ(e.target.value)} /></div>
          {isWeb ? (<>
            <div className="lb-select">Status: <span className="v">All</span><LI.chev /></div>
            <div className="lb-select">Sort: <span className="v">Recent</span><LI.chev /></div>
          </>) : (
            <div className="lb-select" onClick={()=>setShowSheet(true)}><LI.sliders />Filter</div>
          )}
        </div>

        <Grid />
      </div>

      {!isWeb && <button className="lb-create" style={{position:'absolute',right:18,bottom:90,boxShadow:'var(--shadow-float)',padding:'14px 18px',zIndex:20}} onClick={()=>setShowModal(true)}><LI.plus />Create</button>}
      {showSheet && <FilterSheet onClose={()=>setShowSheet(false)} />}
      {showModal && <TypeModal kind={kind} surface={viewport} onClose={()=>setShowModal(false)} onPick={pickType} />}
      {seam && <div className="lb-seam"><span className="lb-seam-dot" />{seam}</div>}
    </div>
  );
}
window.PracLibrary = PracLibrary;
