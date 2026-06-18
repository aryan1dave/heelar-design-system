/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · manage ONE video. The per-type frame:
// Header · Stats · Preview · Edit · Actions (the audio-set standard).
//   <PracManageVideo viewport tab state menu sheet dark />
// ════════════════════════════════════════════════════════════
const { useState: useMa } = React;
const MAI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  arrow:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18l6-6-6-6"/></svg>,
  edit:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  more:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>,
  play:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  eye:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
  coin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></svg>,
  copy:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>,
  pause:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 5v14M15 5v14"/></svg>,
  archive:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8M10 12h4"/></svg>,
  restore:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8M3 4v4h4"/></svg>,
  preview:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  about:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>,
  bell:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>,
  wave:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 12h2M9 7v10M14 4v16M19 9v6M21.5 11v2"/></svg>,
  tag:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0l-7.2-7.2A2 2 0 013 12V5a2 2 0 012-2h7a2 2 0 011.4.6l7.2 7.2a2 2 0 010 2.6z"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/></svg>,
  back2:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 5L4 12l7 7M4 12h16"/></svg>,
  globe2:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"/></svg>,
  people:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 6a3 3 0 010 5.6M21 20c0-2.6-1.4-4.2-3.5-4.8"/></svg>,
  fwd:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M13 5l7 7-7 7M20 12H4"/></svg>,
  film:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="13" height="14" rx="2"/><path d="M22 8l-6 4 6 4z"/></svg>,
  cc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 11a2 2 0 100 2M15 11a2 2 0 100 2"/></svg>,
};

// Heelar — Practitioner · manage ONE blog (per-type, the audio standard).
// the one blog being managed (demo)
const MA_AUDIO = {
  title:'Why we hold grief in the body', type:'blog', duration:'6 min read',
  cover:'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=600&fit=crop',
  by:'Aaron Okonkwo', plays:'2,110', published:'24 May 2026', edited:'2 weeks ago', price:'Free · Heelar+',
  tags:['Grief','Somatic','Essay','Reflection'],
  bells:[],
  series:[40,55,48,70,62,82,71,96],
};

const MA_GEO = [
  { c:'United Kingdom', p:38 }, { c:'United States', p:22 }, { c:'Australia', p:14 },
  { c:'Canada', p:9 }, { c:'Germany', p:6 }, { c:'Elsewhere', p:11 },
];
const MA_AGES = [{ r:'18–24', p:12 },{ r:'25–34', p:34 },{ r:'35–44', p:28 },{ r:'45–54', p:16 },{ r:'55+', p:10 }];
const MA_AGES_MAX = Math.max(...MA_AGES.map(a=>a.p));
// read-depth curve — % still reading through the piece (sample)
const MA_DROPOFF = [100,96,92,89,86,82,80,78,76,74,72,71,71,73,76,78];
// discovery — how readers arrived (not a funnel)
const MA_DISCOVERY = [
  { s:'Discover feed', p:42 }, { s:'Your profile', p:24 }, { s:'Search', p:16 }, { s:'A course it lives in', p:12 }, { s:'Shared link', p:6 },
];
const MA_REFLECTIONS = [
  { who:'Maya L.', av:'https://i.pravatar.cc/64?img=45', t:'I read this twice. You put words to something I couldn’t.', when:'2 days ago' },
  { who:'Devin R.', av:'https://i.pravatar.cc/64?img=33', t:'Sent this to my sister. Thank you for writing it.', when:'1 week ago' },
];
const MA_PHASES = [  { ic:'about', t:'About', s:'Title, cover' },
  { ic:'edit', t:'Write', s:'The writing · ~1,200 words' },
  { ic:'cc', t:'Template', s:'Layout template, cover, tags' },
  { ic:'coin', t:'Publish', s:'Free vs price, tags' },
];

// ── faithful client preview: the REAL ReadingView (client/app-blog.jsx) ──
function ClientAudioPreview({ a }){
  if(window.ReadingView) return <window.ReadingView template="essay" state="free" />;
  return <div style={{padding:24,color:'var(--fg-4)',fontSize:13}}>Loading client preview…</div>;
}

function ActionsList({ status, sheet }){
  const archived=status==='archived', paused=status==='paused', draft=status==='draft';
  const Btn = sheet ? 'button' : 'button';
  return (<>
    {!archived && <Btn><MAI.edit />Edit</Btn>}
    <Btn><MAI.copy />Duplicate</Btn>
    <Btn><MAI.preview />Preview as client</Btn>
    {!archived && !draft && <Btn><MAI.pause />{paused?'Unpause':'Pause'}</Btn>}
    <div className={sheet?'':'ma-menu-div'} style={sheet?{height:1,background:'var(--border-soft)',margin:'5px 22px'}:null} />
    {archived ? <Btn className="amber"><MAI.restore />Restore</Btn> : <Btn className="amber"><MAI.archive />Archive</Btn>}
  </>);
}

function PracManageBlog({ viewport='web', tab='stats', state='live', menu=false, sheet=false, dark=false }){
  const isWeb = viewport==='web';
  const a = MA_AUDIO;
  const [tb,setTb]=useMa(tab);
  const [showMenu,setShowMenu]=useMa(menu);
  const [showSheet,setShowSheet]=useMa(sheet);
  const status = state==='draft'?'draft':state==='paused'?'paused':state==='archived'?'archived':'live';
  const statusLabel = {live:'Live',draft:'Draft',paused:'Paused',archived:'Archived'}[status];

  const Stats = () => {
    if(state==='loading') return <div>{[0,1,2].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'40%'}} /><div className="pc-skel-l" style={{width:'65%',marginTop:8}} /></div></div>)}</div>;
    if(state==='error') return <div className="pc-errbar"><MAI.info />We couldn’t load this just now — it’s safe. <em>Try again shortly.</em></div>;
    if(state==='draft') return <div className="ma-statebox"><div className="ma-statebox-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div><div className="ma-statebox-h">Not published yet</div><div className="ma-statebox-p">This piece is still a draft. Finish it in the editor and publish — then reads and saves will gather here, calmly.</div><button className="ma-btn primary" style={{margin:'18px auto 0'}}><MAI.edit />Continue editing</button></div>;
    return (<>
      <div className="ma-kpis">
        <div className="ma-kpi"><div className="ma-kpi-l"><MAI.eye />Reads</div><div className="ma-kpi-v">{state==='zero'?'0':a.plays}</div><div className="ma-kpi-sub">{state==='zero'?'Newly shared — no reads yet':'from ~1,600 people'}</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><MAI.people />Returning</div><div className="ma-kpi-v">{state==='zero'?'0':'31%'}</div><div className="ma-kpi-sub">{state==='zero'?'No readers yet':'came back to re-read'}</div></div>
        <div className="ma-kpi"><div className="ma-kpi-l"><MAI.heart />Saves</div><div className="ma-kpi-v">{state==='zero'?'0':'418'}</div><div className="ma-kpi-sub">{state==='zero'?'No saves yet':'saved to read again'}</div></div>
      </div>
      {state==='zero' ? (
        <div className="ma-statebox"><div className="ma-statebox-h">No reads yet — it’s newly shared</div><div className="ma-statebox-p">Give it a little time. As clients find it in Discover and their library, reads will appear here.</div></div>
      ) : (
        <div className="ma-card">
          <div className="ma-card-head"><span className="ma-card-t">Reads over time</span><div className="ma-range">{['7d','30d','All'].map((r,i)=><button key={r} className={i===1?'on':''}>{r}</button>)}</div></div>
          <div className="ma-chart">{a.series.map((v,i)=>(<div className={"ma-chart-col"+(i===a.series.length-1?' last':'')} key={i}><div className="ma-chart-bar" style={{height:`${Math.max(6,v)}%`}} /><span className="ma-chart-lbl">{['Apr 21','Apr 28','May 5','May 12','May 19','May 26','Jun 2','Jun 9'][i]}</span></div>))}</div>
        </div>
      )}
      {state!=='zero' && (
        <div className="ma-card">
          <div className="ma-card-head"><span className="ma-card-t">How readers arrived</span><span className="ma-kpi-flag"><MAI.info />Sample · needs backend</span></div>
          <div className="ma-geo">{MA_DISCOVERY.map(g=>(<div className="ma-geo-row" key={g.s}><span className="ma-geo-c" style={{width:150}}>{g.s}</span><div className="ma-geo-track"><span style={{width:g.p+'%'}} /></div><span className="ma-geo-p">{g.p}%</span></div>))}</div>
        </div>
      )}
      {state!=='zero' && (
        <div className="ma-card">
          <div className="ma-card-head"><span className="ma-card-t">Audience</span><span className="ma-kpi-flag"><MAI.info />Sample · needs backend</span></div>
          <div className="ma-aud">
            <div className="ma-aud-col">
              <div className="ma-aud-l">Where they read</div>
              <div className="ma-geo">{MA_GEO.map(g=>(<div className="ma-geo-row" key={g.c}><span className="ma-geo-c">{g.c}</span><div className="ma-geo-track"><span style={{width:g.p+'%'}} /></div><span className="ma-geo-p">{g.p}%</span></div>))}</div>
            </div>
            <div className="ma-aud-col">
              <div className="ma-aud-l">Age range</div>
              <div className="ma-ages">{MA_AGES.map(g=>(<div className="ma-age-col" key={g.r}><div className="ma-age-bar-wrap"><div className="ma-age-bar" style={{height:`${(g.p/MA_AGES_MAX)*100}%`}} /></div><span className="ma-age-p">{g.p}%</span><span className="ma-age-r">{g.r}</span></div>))}</div>
            </div>
          </div>
        </div>
      )}
      <div className="ma-revenue"><span className="ma-revenue-ic"><MAI.coin /></span><div className="ma-revenue-tx"><div className="ma-revenue-t">This piece is free on Heelar+</div><div className="ma-revenue-v">Part of the Heelar+ pool</div></div><span className="ma-revenue-note">Set a price in Publish</span></div>
      {state!=='zero' && (
        <div className="ma-card">
          <div className="ma-card-head"><span className="ma-card-t">How far people read</span><span className="ma-card-meta"><span className="ma-kpi-flag" style={{marginRight:8}}><MAI.info />Sample</span><strong>78%</strong> reach the end</span></div>
          <div className="ma-drop">
            <svg viewBox="0 0 300 80" preserveAspectRatio="none" className="ma-drop-svg">
              <defs><linearGradient id="madrop" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--royale-green)" stopOpacity="0.18"/><stop offset="100%" stopColor="var(--royale-green)" stopOpacity="0"/></linearGradient></defs>
              <path d={"M0,"+(80-MA_DROPOFF[0]*0.72)+" "+MA_DROPOFF.map((v,i)=>"L"+(i*(300/(MA_DROPOFF.length-1)))+","+(80-v*0.72)).join(" ")+" L300,80 L0,80 Z"} fill="url(#madrop)"/>
              <path d={"M0,"+(80-MA_DROPOFF[0]*0.72)+" "+MA_DROPOFF.map((v,i)=>"L"+(i*(300/(MA_DROPOFF.length-1)))+","+(80-v*0.72)).join(" ")} fill="none" stroke="var(--royale-green)" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            <div className="ma-drop-x"><span>Start</span><span>Mid-point</span><span>End</span></div>
          </div>
          <div className="ma-drop-note"><MAI.info />Most read to the end — a small dip mid-piece, then they return for the close.</div>
        </div>
      )}
      {state!=='zero' && (
        <div className="ma-card">
          <div className="ma-card-head"><span className="ma-card-t">Reflections on this piece</span><span className="ma-card-meta">{MA_REFLECTIONS.length} shared</span></div>
          <div className="ma-refs">{MA_REFLECTIONS.map((r,i)=>(<div className="ma-ref" key={i}><img src={r.av} alt="" /><div><div className="ma-ref-t">“{r.t}”</div><div className="ma-ref-by">{r.who} · {r.when}</div></div></div>))}</div>
        </div>
      )}
    </>);
  };

  const Preview = () => {
    const [pv,setPv]=useMa('app');
    return (<>
      <div style={{display:'flex',justifyContent:'center',marginBottom:16}}>
        <div className="ma-range" style={{padding:4}}>
          <button className={pv==='app'?'on':''} onClick={()=>setPv('app')} style={{padding:'7px 16px',fontSize:12.5}}>App</button>
          <button className={pv==='desktop'?'on':''} onClick={()=>setPv('desktop')} style={{padding:'7px 16px',fontSize:12.5}}>Desktop</button>
        </div>
      </div>
      <p className="ma-preview-intro">This is exactly how a client experiences it.</p>
      {pv==='app' ? (
        <div className="ma-preview-stage"><div className="ma-phone"><div className="ma-phone-screen"><ClientAudioPreview a={a} /></div></div></div>
      ) : isWeb ? (
        <div className="ma-preview-stage"><div className="ma-webframe">{window.BlogPage ? <window.BlogPage template="essay" state="free" viewport="desktop" /> : <div style={{padding:24,color:'var(--fg-4)'}}>Loading desktop preview…</div>}</div></div>
      ) : (
        <div className="ma-preview-stage"><div className="ma-webmini"><div className="ma-webmini-scale"><div className="ma-webmini-page">{window.BlogPage ? <window.BlogPage template="essay" state="free" viewport="desktop" /> : null}</div></div></div></div>
      )}
      {!isWeb && pv==='desktop' && <p style={{textAlign:'center',fontSize:12,color:'var(--fg-5)',marginTop:12}}>The full desktop layout, shown to scale.</p>}
    </>);
  };

  const Edit = () => (
    <div className="ma-edit-entry">
      <div className="ma-edit-lead"><span className="ma-edit-lead-ic"><MAI.edit /></span><div><div className="ma-edit-lead-t">Edit this piece</div><div className="ma-edit-lead-s">Opens the authoring canvas with everything pre-filled — edit the writing, change the template, swap the cover, or adjust tags and pricing, then re-publish.</div></div></div>
      <div className="ma-phases">{MA_PHASES.map((p,i)=>{const G=MAI[p.ic];return (<div className="ma-phase" key={i}><span className="ma-phase-n">{i+1}</span><span className="ma-edit-lead-ic" style={{width:34,height:34,background:'transparent',color:'var(--royale-green)'}}>{G&&<G />}</span><div className="ma-phase-mid"><div className="ma-phase-t">{p.t}</div><div className="ma-phase-s">{p.s}</div></div><span className="ma-phase-arr"><MAI.arrow /></span></div>);})}</div>
      <button className="ma-btn primary" style={{width:'100%'}}><MAI.edit />Open the editor</button>
    </div>
  );

  return (
    <div className={"ma "+(isWeb?'web':'mobile')+(dark?' dark':'')} onClick={()=>showMenu&&setShowMenu(false)}>
      <div className="ma-wrap">
        <button className="ma-back"><MAI.back />Content</button>
        <div className="ma-head">
          <div className="ma-cover"><img src={a.cover} alt="" /><div className="ma-cover-veil" /><div className="ma-pill-type"><MAI.about style={{width:12,height:12}} />Blog</div><div className="ma-pill-status"><span className={"ma-status glass "+status}><span className="sdot" />{statusLabel}</span></div></div>
          <div className="ma-head-main">
            <div className="ma-head-chips"><span className="ma-chip"><MAI.about style={{width:12,height:12}} />Blog</span><span className={"ma-status "+status}><span className="sdot" />{statusLabel}</span></div>
            <h1 className="ma-title">{a.title}</h1>
            <div className="ma-meta-row"><span className="m"><MAI.clock />{a.duration}</span><span className="m"><MAI.coin />{a.price}</span><span className="m">Published {a.published}</span></div>
          </div>
          <div className="ma-head-actions" style={{position:'relative'}}>
            <button className="ma-btn ghost" onClick={()=>setTb('preview')}><MAI.preview />Preview as client</button>
            <button className="ma-btn primary"><MAI.edit />Edit</button>
            <button className="ma-icon-btn" onClick={(e)=>{e.stopPropagation();setShowMenu(m=>!m);}}><MAI.more /></button>
            {showMenu && <div className="ma-menu" onClick={e=>e.stopPropagation()}><ActionsList status={status} /></div>}
          </div>
        </div>

        <div className="ma-tabs">
          {[['stats','Stats'],['preview','Preview'],['edit','Edit']].map(([k,l])=>(
            <button key={k} className={"ma-tab"+(tb===k?' on':'')} onClick={()=>setTb(k)}>{l}</button>
          ))}
        </div>

        {tb==='stats' && <Stats />}
        {tb==='preview' && <Preview />}
        {tb==='edit' && <Edit />}

        {tb==='stats' && state!=='draft' && state!=='loading' && (
          <div className="ma-metastrip">
            <div className="mb"><span className="mb-l">Published</span><span className="mb-v">{a.published}</span></div>
            <div className="mb"><span className="mb-l">Last edited</span><span className="mb-v">{a.edited}</span></div>
            <div className="mb"><span className="mb-l">Access</span><span className="mb-v">{a.price}</span></div>
            <div className="mb"><span className="mb-l">Tags</span><div className="ma-tags">{a.tags.map(t=><span key={t} className="ma-tag">{t}</span>)}</div></div>
          </div>
        )}
      </div>

      {!isWeb && (
        <div className="ma-mobile-actions">
          <button className="ma-btn primary"><MAI.edit />Edit</button>
          <button className="ma-icon-btn" onClick={()=>setShowSheet(true)}><MAI.more /></button>
        </div>
      )}
      {showSheet && (
        <div className="ma-sheet-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setShowSheet(false); }}>
          <div className="ma-sheet"><div className="ma-sheet-grip"><span /></div><ActionsList status={status} sheet /></div>
        </div>
      )}
    </div>
  );
}
window.PracManageBlog = PracManageBlog;
