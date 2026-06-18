/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · INTAKE & CONSENT templates. Intake builder
// (10 q-types, sections, reorder, client-fill preview, version honesty);
// Consent editor (rich-text, default/active, immutable-signature legal note).
//   <PracForms viewport tab build state dark />
// ════════════════════════════════════════════════════════════
const { useState: useFm } = React;
const FI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  globe:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  grip:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5M8 13h8M8 17h5"/></svg>,
  lock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>,
  shield:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z"/></svg>,
  text:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><path d="M4 7h16M4 12h10"/></svg>,
  para:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><path d="M4 6h16M4 10h16M4 14h16M4 18h10"/></svg>,
  radio:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/></svg>,
  toggle:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...p}><rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="9" cy="12" r="3" fill="currentColor" stroke="none"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  hash:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><path d="M5 9h14M5 15h14M10 4l-2 16M16 4l-2 16"/></svg>,
  at:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="4"/><path d="M16 12v1.5a2.5 2.5 0 005 0V12a9 9 0 10-3.5 7.1"/></svg>,
  phone:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.5-1.1a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z"/></svg>,
  header:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><path d="M6 4v16M18 4v16M6 12h12M4 4h4M16 4h4"/></svg>,
};
const QICON = (t)=>FI[(window.IC_QTYPES.find(q=>q.id===t)||{}).ic]||FI.text;
const QLABEL = (t)=>(window.IC_QTYPES.find(q=>q.id===t)||{}).label||t;

// ── client-fill preview of an intake ──
function IntakeClientPreview({ tpl }){
  const [readIn,setReadIn]=useFm(false);
  return (
    <div className="fm-cprev">
      <h3 className="fm-cprev-title">{tpl.name}</h3>
      <button className="fm-readin" onClick={()=>setReadIn(v=>!v)}><FI.globe />{readIn?'Showing the original':'Read in your language'}</button>
      {readIn && <div className="fm-readin-note"><FI.info />Machine-rendered into your language so you can follow the questions. The practitioner wrote them in their own words — the original is what you’re answering. Your answers stay between you and them, in your own words.</div>}
      {tpl.desc && <div className="fm-cprev-desc">{tpl.desc}</div>}
      {window.IC_CORE_INTAKE.map((q,i)=>(
        <div className="fm-cq" key={'core'+i}>
          <div className="fm-cq-label">{q.label}<span className="req"> ·</span></div>
          {q.help && <div className="fm-cq-help">{q.help}</div>}
          {q.type==='yes_no' ? <div className="fm-cq-yn"><button>Yes</button><button>No</button></div> : <div className="fm-cq-input area" />}
        </div>
      ))}
      {tpl.questions.length===0 && <div className="fm-empty-p" style={{textAlign:'left'}}>No questions yet — add some to see how they’ll feel.</div>}
      {tpl.questions.map((q,i)=>{
        if(q.type==='section_header') return <div className="fm-cq section" key={i}><div className="fm-cq-section">{q.label}</div></div>;
        return (
          <div className="fm-cq" key={i}>
            <div className="fm-cq-label">{q.label}{q.required && <span className="req"> ·</span>}</div>
            {q.help && <div className="fm-cq-help">{q.help}</div>}
            {(q.type==='short_text'||q.type==='email'||q.type==='phone'||q.type==='number'||q.type==='date') && <div className="fm-cq-input">{q.type==='date'?'dd / mm / yyyy':q.type==='email'?'you@example.com':''}</div>}
            {q.type==='long_text' && <div className="fm-cq-input area" />}
            {(q.type==='single_select'||q.type==='multi_select') && <div className="fm-cq-opts">{(q.options||[]).map(o=><div className="fm-cq-opt" key={o}><span className={"box"+(q.type==='single_select'?' radio':'')} />{o}</div>)}</div>}
            {q.type==='yes_no' && <div className="fm-cq-yn"><button>Yes</button><button>No</button></div>}
          </div>
        );
      })}
    </div>
  );
}

function IntakeBuilder({ tplId, onBack, isWeb }){
  const base = tplId==='new' ? { id:'new', name:'New intake form', desc:'', version:1, status:'draft', usedBy:[], questions:[] } : window.IC_INTAKE.find(t=>t.id===tplId);
  const [tpl,setTpl]=useFm(base);
  const [palette,setPalette]=useFm(false);
  const inUse = tpl.usedBy.length>0 && tplId!=='new';
  const addQ=(type)=>{ setTpl(t=>({...t,questions:[...t.questions,{type,label:type==='section_header'?'New section':'New question',required:false,options:(type==='single_select'||type==='multi_select')?['Option one','Option two']:undefined}]})); setPalette(false); };
  const delQ=(i)=>setTpl(t=>({...t,questions:t.questions.filter((_,x)=>x!==i)}));
  const Builder = () => (
    <div>
      <input className="fm-build-name" value={tpl.name} onChange={e=>setTpl(t=>({...t,name:e.target.value}))} />
      <textarea className="fm-build-desc" value={tpl.desc} placeholder="A warm line about why you’re asking…" onChange={e=>setTpl(t=>({...t,desc:e.target.value}))} />
      {inUse && <div className="fm-verbanner"><FI.info /><span><strong>This form is in use (v{tpl.version}).</strong> Editing a question starts a new version — past responses keep the version they answered. Renaming doesn’t.</span></div>}
      <div className="fm-core">
        <div className="fm-core-head"><span className="fm-core-ic"><FI.shield /></span><span className="fm-core-t">Heelar core · always asked</span><span className="fm-core-lock"><FI.lock />Locked</span></div>
        <div className="fm-core-why">A small safeguarding floor Heelar asks of everyone, on every paid session — so no one slips through. You can’t remove these; your own questions sit below.</div>
        {window.IC_CORE_INTAKE.map((q,i)=>(
          <div className="fm-q" key={i}><span className="fm-q-grip"><FI.grip /></span><div className="fm-q-mid"><div className="fm-q-type">{(()=>{const G=QICON(q.type);return <G />;})()}{QLABEL(q.type)}</div><div className="fm-q-label">{q.label}</div>{q.help && <div className="fm-q-help">{q.help}</div>}</div><div className="fm-q-r"><span className="fm-q-req">Required</span><FI.lock style={{width:14,height:14,color:'var(--fg-5)'}} /></div></div>
        ))}
        <div className="fm-core-flag">Exact wording is set by Heelar (a care + legal decision).</div>
      </div>
      <div className="fm-prev-label" style={{margin:'0 0 10px'}}>Your questions</div>
      {tpl.questions.map((q,i)=>(
        <div className={"fm-q"+(q.type==='section_header'?' section':'')} key={i}>
          <span className="fm-q-grip"><FI.grip /></span>
          <div className="fm-q-mid">
            <div className="fm-q-type">{(()=>{const G=QICON(q.type);return <G />;})()}{QLABEL(q.type)}</div>
            <div className={"fm-q-label"+(q.type==='section_header'?' section':'')}>{q.label}</div>
            {q.help && <div className="fm-q-help">{q.help}</div>}
            {q.options && <div className="fm-q-opts">{q.options.map(o=><span className="fm-q-opt" key={o}>{o}</span>)}</div>}
          </div>
          <div className="fm-q-r">{q.required && <span className="fm-q-req">Required</span>}<button className="fm-q-del" onClick={()=>delQ(i)}><FI.x /></button></div>
        </div>
      ))}
      <div className="fm-addq">
        {palette ? (
          <div className="fm-palette">{window.IC_QTYPES.map(qt=>{const G=FI[qt.ic]||FI.text;return <button className="fm-ptype" key={qt.id} onClick={()=>addQ(qt.id)}><G />{qt.label}</button>;})}</div>
        ) : <button className="fm-addq-btn" onClick={()=>setPalette(true)}><FI.plus />Add a question</button>}
      </div>
      <div className="fm-design-actions"><button className="ma-btn ghost" onClick={onBack}>Cancel</button><button className="ma-btn primary" style={{flex:1}} onClick={onBack}>Save form</button></div>
    </div>
  );
  return (<>
    <button className="fm-back" onClick={onBack}><FI.back />Intake forms</button>
    <div className="fm-build">{isWeb ? <><Builder /><div className="fm-build-prev"><div className="fm-prev-label">How the client sees it</div><IntakeClientPreview tpl={tpl} /></div></> : <><div className="fm-prev-label">How the client sees it</div><IntakeClientPreview tpl={tpl} /><Builder /></>}</div>
  </>);
}

function ConsentEditor({ tplId, onBack, isWeb }){
  const base = tplId==='new' ? { id:'new', title:'New consent agreement', desc:'', version:1, isDefault:false, isActive:false, usedBy:[], signatures:0, body:'' } : window.IC_CONSENT.find(t=>t.id===tplId);
  const [tpl,setTpl]=useFm(base);
  const LANGS = [{id:'en',label:'English',rtl:false},{id:'ar',label:'العربية',rtl:true}];
  const [lang,setLang]=useFm('en');
  // each language body is authored + versioned independently (the AD-LOCb law)
  const [bodies]=useFm({ en: base.body||'', ar: '' });
  const [vers,setVers]=useFm({ en: base.version||1, ar: 0 });
  const [confirming,setConfirming]=useFm(false);
  const L = LANGS.find(x=>x.id===lang);
  const hasSigs = tpl.signatures>0 && tplId!=='new';
  const verChip = (id)=> vers[id]>0 ? `v${vers[id]}` : 'draft';
  const Editor = () => (
    <div>
      <input className="fm-build-name" value={tpl.title} onChange={e=>setTpl(t=>({...t,title:e.target.value}))} />
      <textarea className="fm-build-desc" value={tpl.desc} placeholder="A short description (internal)…" onChange={e=>setTpl(t=>({...t,desc:e.target.value}))} />
      <div className="fm-langtabs">
        {LANGS.map(x=>(
          <button key={x.id} type="button" className={"fm-langtab"+(lang===x.id?' on':'')} onClick={()=>{ setLang(x.id); setConfirming(false); }}>
            <span dir={x.rtl?'rtl':'ltr'}>{x.label}</span>
            <span className={"fm-langtab-ver"+(vers[x.id]>0?'':' draft')}>{verChip(x.id)}</span>
          </button>
        ))}
        <button type="button" className="fm-langtab add">+ language</button>
      </div>
      <div className="fm-ver-summary"><FI.info />Each language is versioned and published on its own — English {verChip('en')} · Arabic {verChip('ar')}.</div>
      {hasSigs && <div className="fm-verbanner legal"><FI.shield /><span><strong>{tpl.signatures} people have signed the English v{vers.en}.</strong> Their signatures are preserved exactly as signed — editing creates a <strong>new version</strong> for future clients in that language, never altering a past agreement.</span></div>}
      <div className="fm-core">
        <div className="fm-core-head"><span className="fm-core-ic"><FI.shield /></span><span className="fm-core-t">Heelar baseline · always included</span><span className="fm-core-lock"><FI.lock />Locked</span></div>
        <div className="fm-core-why">Every agreement opens with Heelar’s baseline — free-will participation, confidentiality and its limits, the crisis route. Your clauses are added below; you can’t weaken the floor.</div>
        <div className="fm-csign-body" style={{margin:0,fontSize:12.5}}>{window.IC_CORE_CONSENT}</div>
        <div className="fm-core-flag">Exact wording is set by Heelar (a care + legal decision).</div>
      </div>
      <label className="fm-prev-label" style={{display:'block',marginBlockEnd:8}}>Your clauses <span style={{color:'var(--fg-4)',fontWeight:400}}>· in {L.label}</span></label>
      <div className="fm-rt">
        <div className="fm-rt-bar"><button style={{fontWeight:700}}>B</button><button style={{fontStyle:'italic'}}>I</button><button>H</button><button>•</button><button style={{fontSize:11}}>Link</button></div>
        <div className="fm-rt-body" dir={L.rtl?'rtl':'ltr'} contentEditable suppressContentEditableWarning>{bodies[lang]}</div>
      </div>
      {lang==='ar' && !bodies.ar.trim() && <div className="fm-core-flag" style={{marginBlockStart:8}}>No Arabic body yet — write it in the Arabic register; don’t translate the English word for word.</div>}
      <div style={{marginTop:18}}>
        <div className="fm-toggle-row"><div><div className="fm-toggle-l">Default for new offerings</div><div className="fm-toggle-s">Auto-applied unless you choose another</div></div><span className={"fm-toggle"+(tpl.isDefault?' on':'')} onClick={()=>setTpl(t=>({...t,isDefault:!t.isDefault}))} /></div>
        <div className="fm-toggle-row"><div><div className="fm-toggle-l">Active</div><div className="fm-toggle-s">Available to assign to offerings</div></div><span className={"fm-toggle"+(tpl.isActive?' on':'')} onClick={()=>setTpl(t=>({...t,isActive:!t.isActive}))} /></div>
      </div>
      {confirming ? (
        <div className="fm-pub-confirm">
          <div className="fm-pub-confirm-t">Publish the {L.label} body?</div>
          <div className="fm-pub-confirm-s">Clients reading in {L.label} will sign <strong>{L.label} v{(vers[lang]||0)+1}</strong>. Other languages are unaffected — each publishes on its own.</div>
          <div className="fm-pub-confirm-foot"><button className="ma-btn ghost" onClick={()=>setConfirming(false)}>Cancel</button><button className="ma-btn primary" onClick={()=>{ setVers(v=>({...v,[lang]:(v[lang]||0)+1})); setConfirming(false); }}>Publish {L.label}</button></div>
        </div>
      ) : (
        <div className="fm-pub-row"><div className="fm-pub-row-mid"><div className="fm-pub-row-t">{L.label} body</div><div className="fm-pub-row-s">{vers[lang]>0?`Published · v${vers[lang]}`:'Not published yet'}</div></div><button className="ma-btn primary sm" disabled={lang==='ar'&&!bodies.ar.trim()} style={(lang==='ar'&&!bodies.ar.trim())?{opacity:.45,pointerEvents:'none'}:null} onClick={()=>setConfirming(true)}>Publish {L.label}</button></div>
      )}
      <div className="fm-design-actions"><button className="ma-btn ghost" onClick={onBack}>Cancel</button><button className="ma-btn primary" style={{flex:1}} onClick={onBack}>Save draft</button></div>
    </div>
  );
  const Preview = () => (
    <div className="fm-csign">
      <div className="fm-prev-label">How the client signs it</div>
      <div className="fm-csign-lang"><FI.globe />Shown in {L.label}{vers[lang]>0?` · v${vers[lang]}`:''}</div>
      <h3 className="fm-csign-title" dir={L.rtl?'rtl':'ltr'}>{tpl.title}</h3>
      <div className="fm-csign-body" style={{opacity:.85}}>{window.IC_CORE_CONSENT}</div>
      <div className="fm-csign-body" dir={L.rtl?'rtl':'ltr'}>{bodies[lang] || (lang==='ar'?'سيظهر نص الاتفاقية هنا.':'The agreement text will appear here.')}</div>
      <div className="fm-csign-check"><span className="fm-csign-box" /><span className="fm-csign-ct">I have read and agree to the above. I’m signing of my own free will.</span></div>
      <div className="fm-csign-sig"><div className="fm-csign-sig-l">Signed by typing your full name</div><div className="fm-csign-sig-name">Maya Levin</div></div>
    </div>
  );
  return (<>
    <button className="fm-back" onClick={onBack}><FI.back />Consent forms</button>
    <div className="fm-consent-ed">{isWeb ? <><Editor /><div className="fm-build-prev"><Preview /></div></> : <><Preview /><Editor /></>}</div>
  </>);
}

function PracForms({ viewport='web', tab='intake', build=null, state='ready', dark=false }){
  const isWeb = viewport==='web';
  const [tb,setTb]=useFm(tab);
  const [bld,setBld]=useFm(build);
  if(bld){ return <div className={"fm "+(isWeb?'web':'mobile')+(dark?' dark':'')}><div className="fm-wrap">{tb==='consent' ? <ConsentEditor tplId={bld} onBack={()=>setBld(null)} isWeb={isWeb} /> : <IntakeBuilder tplId={bld} onBack={()=>setBld(null)} isWeb={isWeb} />}</div></div>; }
  return (
    <div className={"fm "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="fm-wrap">
        <div className="fm-head">
          <div className="fm-eye"><span className="dot" />Your studio</div>
          <h1 className="fm-h">Intake & <em>consent</em></h1>
          <p className="fm-sub">{tb==='intake'?'The questions you ask, to meet someone before you hold space.':'The agreements you hold — honest, and signed of free will.'}</p>
        </div>
        <div className="fm-tabs">
          <button className={"fm-tab"+(tb==='intake'?' on':'')} onClick={()=>setTb('intake')}>Intake<span className="n">{window.IC_INTAKE.length}</span></button>
          <button className={"fm-tab"+(tb==='consent'?' on':'')} onClick={()=>setTb('consent')}>Consent<span className="n">{window.IC_CONSENT.length}</span></button>
        </div>
        {tb==='intake' ? (
          state==='empty' ? <div className="fm-empty"><div className="fm-empty-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div><div className="fm-empty-h">Create an intake to understand who you’re holding</div><div className="fm-empty-p">A few caring questions before a first session help you meet someone where they are.</div><button className="ma-btn primary" style={{margin:'0 auto'}} onClick={()=>setBld('new')}><FI.plus />Create an intake form</button></div>
          : (<><div className="fm-list">{window.IC_INTAKE.map(t=>(
              <div className="fm-card" key={t.id} onClick={()=>setBld(t.id)}>
                <span className="fm-card-ic"><FI.doc /></span>
                <div className="fm-card-mid"><div className="fm-card-name">{t.name}<span className={"fm-chip "+(t.status==='active'?'active':'draft')}>{t.status==='active'?'Active':'Draft'}</span></div><div className="fm-card-meta">{t.questions.length} question{t.questions.length===1?'':'s'}{t.usedBy.length?` · ${t.usedBy.join(', ')}`:' · not yet assigned'}</div></div>
                <span className="fm-card-ver">v{t.version}</span>
              </div>
            ))}</div><div className="fm-new" onClick={()=>setBld('new')}><FI.plus />Create an intake form</div></>)
        ) : (
          state==='empty' ? <div className="fm-empty"><div className="fm-empty-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div><div className="fm-empty-h">Add a consent agreement</div><div className="fm-empty-p">An honest, clear agreement clients read and sign before working with you.</div><button className="ma-btn primary" style={{margin:'0 auto'}} onClick={()=>setBld('new')}><FI.plus />Create a consent form</button></div>
          : (<><div className="fm-list">{window.IC_CONSENT.map(t=>(
              <div className="fm-card" key={t.id} onClick={()=>setBld(t.id)}>
                <span className="fm-card-ic"><FI.shield /></span>
                <div className="fm-card-mid"><div className="fm-card-name">{t.title}{t.isDefault && <span className="fm-chip default">Default</span>}<span className={"fm-chip "+(t.isActive?'active':'draft')}>{t.isActive?'Active':'Inactive'}</span></div><div className="fm-card-meta">{t.signatures} signed{t.usedBy.length?` · ${t.usedBy.join(', ')}`:' · not yet assigned'}</div></div>
                <span className="fm-card-ver">v{t.version}</span>
              </div>
            ))}</div><div className="fm-new" onClick={()=>setBld('new')}><FI.plus />Create a consent form</div></>)
        )}
      </div>
    </div>
  );
}
window.PracForms = PracForms;
