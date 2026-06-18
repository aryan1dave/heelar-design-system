/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · CLIENTS. A RELATIONSHIP record, not a CRM.
// List (tabs/search/sort) → client record (header · summary · quiet
// stats · UNIFIED TIMELINE across all offerings · private notes · intake).
//   <PracClients viewport client tab state dark />
// ════════════════════════════════════════════════════════════
const { useState: useCx } = React;
const XI = {
  search:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>,
  chev:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12 7.7L3 21l1.8-6A8.5 8.5 0 1121 11.5z"/></svg>,
  block:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>,
  pen:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  lock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>,
  pin:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M14 4l-1 1 3 3-4 4-3-3-1 1 2 2-5 5 1 1 5-5 2 2 1-1-3-3 4-4 3 3 1-1z"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5"/></svg>,
  checkc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>,
  hourglass:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  send:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg>,
};
const TYPE_LABEL = { session:'Session', course:'Course', workshop:'Workshop', circle:'Circle', journey:'Journey', audio:'Audio', bazaar:'Bazaar' };
const INTAKE_ANSWERS = [
  { q:'What brings you to this work right now?', a:'Grief, mostly. My father passed in spring and I haven’t felt my body since. I want to come home to it slowly.' },
  { q:'Anything I should hold gently?', a:'I get overwhelmed by fast instruction. Slow is good. I may cry — that’s okay, I just need space for it.' },
  { q:'Have you done somatic work before?', a:'A little, years ago. Enough to know it helps, not enough to do it alone.' },
];
window.INTAKE_ANSWERS = INTAKE_ANSWERS;

function ClientRow({ C, onPick }){
  const t = window.TIER[C.tier];
  return (
    <div className="cx-row" role="button" tabIndex={0} onClick={()=>onPick(C)}>
      <img className="cx-av" src={C.av} alt="" />
      <div className="cx-mid">
        <div className="cx-name">{C.name}<span className="cx-tier" style={{color:t.c,background:t.s}}>{t.l}</span>{C.blocked && <span className="cx-blocked">Blocked</span>}</div>
        <div className="cx-ctx">{C.sessions>0?`${C.sessions} ${C.sessions===1?'session':'sessions'} · last seen ${C.last}`:`With you since ${C.since}`}</div>
        {C.tags.length>0 && <div className="cx-tags">{C.tags.map(tg=><span className="cx-tag" key={tg}>{tg}</span>)}</div>}
      </div>
      {C.next && <div className="cx-r"><div className="cx-next">{C.next.split(' · ')[0]}</div><div className="cx-next-l">{C.next.split(' · ')[1]||'next'}</div></div>}
    </div>
  );
}

function ClientRecord({ C, onBack, isWeb }){
  const t = window.TIER[C.tier]; const A = window.TL_ACCENT;
  const first = C.name.split(' ')[0];
  const churned = C.tier==='churned';
  // ── functional state: notes, tags, block, intake sheet ──
  const [notes,setNotes]=useCx(C.notes);
  const [draft,setDraft]=useCx('');
  const [tags,setTags]=useCx(C.tags);
  const [tagInput,setTagInput]=useCx(null);
  const [blocked,setBlocked]=useCx(!!C.blocked);
  const [blockConfirm,setBlockConfirm]=useCx(false);
  const [intakeOpen,setIntakeOpen]=useCx(false);
  const sortedNotes = [...notes].sort((x,y)=>(y.pinned?1:0)-(x.pinned?1:0));
  const addNote=()=>{ const v=draft.trim(); if(!v)return; setNotes(n=>[{when:'Just now',t:v,pinned:false},...n]); setDraft(''); };
  const togglePin=(idx)=>setNotes(n=>n.map((x,i)=>i===idx?{...x,pinned:!x.pinned}:x));
  const delNote=(idx)=>setNotes(n=>n.filter((_,i)=>i!==idx));
  const addTag=(v)=>{ const tg=(v||'').trim(); if(tg && !tags.includes(tg)) setTags(t=>[...t,tg]); setTagInput(null); };
  const removeTag=(tg)=>setTags(t=>t.filter(x=>x!==tg));
  const Timeline = () => (
    <div className="cr-card"><div className="cr-tl">
      {C.timeline.map((it,i)=>(
        <div className="cr-tl-item" key={i}>
          <div className="cr-tl-rail"><span className="cr-tl-dot" style={{background:A[it.type]||'var(--fg-4)'}} />{i<C.timeline.length-1 && <span className="cr-tl-line" />}</div>
          <div className="cr-tl-mid"><div className="cr-tl-type" style={{color:A[it.type]||'var(--fg-4)'}}>{TYPE_LABEL[it.type]||it.type}</div><div className="cr-tl-what">{it.what}</div><div className="cr-tl-status">{it.status}</div></div>
          <div className="cr-tl-date">{it.date}</div>
        </div>
      ))}
    </div></div>
  );
  const Notes = () => (
    <div className="cr-card"><div className="cr-notes">
      <div className="cr-notes-head"><span className="cr-notes-t"><XI.pen />Your private notes</span><span className="cr-notes-lock"><XI.lock />Only you</span></div>
      {sortedNotes.length===0 && <div className="cr-notes-empty">Nothing yet — a sentence to your future self about {first} helps you pick up where you left off.</div>}
      {sortedNotes.map((n,i)=>{ const realIdx=notes.indexOf(n); return (
        <div className={"cr-note"+(n.pinned?' pinned':'')} key={i}>
          <div className="cr-note-when">{n.pinned && <span className="cr-note-pin"><XI.pin /></span>}{n.when}
            <span className="cr-note-acts"><button onClick={()=>togglePin(realIdx)} title={n.pinned?'Unpin':'Pin'}><XI.pin /></button><button onClick={()=>delNote(realIdx)} title="Remove"><XI.x /></button></span>
          </div>
          <div className="cr-note-t">{n.t}</div>
        </div>
      ); })}
      <div className="cr-note-compose">
        <textarea className="cr-note-add" value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{ if((e.metaKey||e.ctrlKey)&&e.key==='Enter') addNote(); }} placeholder={`A note for next time with ${first}…`} />
        {draft.trim() && <button className="cr-note-save" onClick={addNote}><XI.send />Save note</button>}
      </div>
    </div></div>
  );
  const Intake = () => (
    <>
      <div className="cr-sec-eye">What {first} shared</div>
      <div className="cr-ic">
        {C.intake!=='none' ? <div className="cr-ic-chip" onClick={()=>C.intake==='submitted'&&setIntakeOpen(true)} style={C.intake==='submitted'?{cursor:'pointer'}:null}><span className={C.intake==='submitted'?'ok':'await'}>{C.intake==='submitted'?<XI.checkc />:<XI.hourglass />}</span>Intake · {C.intake==='submitted'?'submitted':'draft'}{C.intake==='submitted' && <XI.doc style={{marginLeft:4,color:'var(--fg-4)'}} />}</div> : <div className="cr-ic-chip" style={{borderStyle:'dashed',color:'var(--fg-5)'}}>No intake yet</div>}
        {C.consent!=='none' && <div className="cr-ic-chip"><span className={C.consent==='signed'?'ok':'await'}>{C.consent==='signed'?<XI.checkc />:<XI.hourglass />}</span>Consent · {C.consent==='signed'?'signed':'awaiting'}</div>}
      </div>
    </>
  );
  return (
    <>
      <button className="cr-back" onClick={onBack}><XI.back />The people you hold</button>
      <div className="cr-head">
        <div className="cr-head-row">
          <img className="cr-av" src={C.av} alt="" />
          <div className="cr-head-mid">
            <div className="cr-name">{C.name}<span className="cx-tier" style={{color:t.c,background:t.s,fontSize:11}}>{t.l}</span></div>
            <div className="cr-meta">{C.tenure==='new'?'Newly with you':`With you since ${C.since} · ${C.tenure}`}</div>
            <div className="cr-tags">{tags.map(tg=><span className="cr-tag" key={tg}>{tg}<button className="cr-tag-x" onClick={()=>removeTag(tg)}><XI.x /></button></span>)}{tagInput!=null ? <input className="cr-tag-input" autoFocus value={tagInput} onChange={e=>setTagInput(e.target.value)} onBlur={()=>addTag(tagInput)} onKeyDown={e=>{ if(e.key==='Enter') addTag(tagInput); if(e.key==='Escape') setTagInput(null); }} placeholder="tag…" /> : <span className="cr-tag-add" onClick={()=>setTagInput('')}>+ tag</span>}</div>
          </div>
        </div>
        <div className="cr-head-actions"><button className="cr-abtn ghost" onClick={()=>setBlockConfirm(true)}><XI.block />{blocked?'Blocked':'Block'}</button><button className="cr-abtn primary"><XI.msg />Message</button></div>
      </div>
      {churned && <div className="cr-care"><XI.info /><div className="cr-care-t"><strong>{first} hasn’t been by in a while.</strong> No need to chase — if it feels right, a warm “thinking of you” is enough. The door stays open.</div></div>}
      <div className="cr-summary">{C.summary}</div>
      <div className="cr-stats">
        <div className="cr-stat"><div className="cr-stat-v">{C.completed}</div><div className="cr-stat-l">Sessions held</div></div>
        <div className="cr-stat"><div className="cr-stat-v">{C.next?C.next.split(' · ')[0]:'—'}</div><div className="cr-stat-l">Next together</div></div>
        <div className="cr-stat support"><div className="cr-stat-v">£{C.value+C.bazaar}</div><div className="cr-stat-l">Their support{C.bazaar>0?' · incl. Bazaar':''}</div></div>
        <div className="cr-stat"><div className="cr-stat-v">{C.cancelled}</div><div className="cr-stat-l">Cancelled</div></div>
      </div>
      {isWeb ? (
        <div className="cr-grid">
          <div><div className="cr-sec-eye">Your history with {first}</div><Timeline /></div>
          <div><div className="cr-sec-eye">Private notes</div><Notes /><Intake /></div>
        </div>
      ) : (<>
        <div className="cr-sec-eye">Your history with {first}</div><Timeline />
        <div className="cr-sec-eye">Private notes</div><Notes />
        <Intake />
      </>)}
      {blockConfirm && (
        <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setBlockConfirm(false); }}>
          <div className="sb-detail" onClick={e=>e.stopPropagation()}>
            <div className="sb-d-grip"><span /></div>
            <div className="sb-d-head"><div><div className="sb-d-name">{blocked?`Unblock ${first}?`:`Block ${first}?`}</div></div><button className="sb-d-x" onClick={()=>setBlockConfirm(false)}><XI.x /></button></div>
            <div className="sb-d-body">
              <div className="cr-care" style={{background:'var(--error-soft)',marginBottom:0}}><XI.info style={{color:'var(--amber)'}} /><div className="cr-care-t">{blocked
                ? <><strong>{first} will be able to book with you again.</strong> Your past notes and history stay as they were.</>
                : <><strong>{first} won’t be able to book new sessions or message you.</strong> Nothing is deleted — your history stays — and you can unblock any time. They aren’t told.</>}</div></div>
            </div>
            <div className="sb-d-foot"><button className="ma-btn ghost" onClick={()=>setBlockConfirm(false)}>Keep as is</button><button className="ma-btn primary" style={{flex:1,background:'var(--royale-green)'}} onClick={()=>{setBlocked(b=>!b);setBlockConfirm(false);}}>{blocked?'Unblock':'Block'} {first}</button></div>
          </div>
        </div>
      )}
      {intakeOpen && (
        <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) setIntakeOpen(false); }}>
          <div className="sb-detail" onClick={e=>e.stopPropagation()}>
            <div className="sb-d-grip"><span /></div>
            <div className="sb-d-head"><div><div className="sb-d-name">What {first} shared</div><div className="sb-d-sub">First-session intake · submitted</div></div><button className="sb-d-x" onClick={()=>setIntakeOpen(false)}><XI.x /></button></div>
            <div className="sb-d-body">
              <div className="cr-care" style={{background:'var(--accent-session-soft)',marginBottom:16}}><XI.heart style={{color:'var(--royale-green)'}} /><div className="cr-care-t">Read gently. {first} trusted you with this before you’d met.</div></div>
              {(window.INTAKE_ANSWERS||[]).map((q,i)=>(<div className="cr-intake-q" key={i}><div className="cr-intake-ql">{q.q}</div><div className="cr-intake-qa">{q.a}</div></div>))}
            </div>
            <div className="sb-d-foot"><button className="ma-btn ghost" style={{flex:1}}><XI.doc />Export PDF</button><button className="ma-btn primary" style={{flex:1,background:'var(--royale-green)'}} onClick={()=>setIntakeOpen(false)}>Close</button></div>
          </div>
        </div>
      )}
    </>
  );
}

function PracClients({ viewport='web', client=null, tab='all', state='ready', dark=false }){
  const isWeb = viewport==='web';
  const [tb,setTb]=useCx(tab);
  const [sel,setSel]=useCx(client!=null ? (typeof client==='string' ? window.CLIENTS.find(c=>c.id===client) : client) : null);
  const CC = window.CLIENT_COUNTS;
  const list = tb==='all' ? window.CLIENTS : window.CLIENTS.filter(c=>c.tier===tb);

  return (
    <div className={"cx "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="cx-wrap">
        {sel ? <ClientRecord C={sel} onBack={()=>setSel(null)} isWeb={isWeb} /> : (<>
          <div className="cx-head">
            <div className="cx-eye"><span className="dot" />Your studio</div>
            <h1 className="cx-h">The people you <em>hold</em></h1>
            <p className="cx-sub">Everyone you’ve sat with — sessions, circles, journeys, and the rest.</p>
          </div>
          <div className="cx-tabs">
            {[['all','All',CC.all],['new','New',CC.new],['active','Active',CC.active],['vip','Held close',CC.vip],['churned','Quiet',CC.churned]].map(([k,l,n])=>(
              <button key={k} className={"cx-tab"+(tb===k?' on':'')} onClick={()=>setTb(k)}>{l}<span className="cx-tab-n">{n}</span></button>
            ))}
          </div>
          <div className="cx-toolbar">
            <div className="cx-search"><XI.search /><input placeholder="Search the people you hold" /></div>
            <div className="cx-sort">Recent<XI.chev /></div>
          </div>
          {state==='empty' ? (
            <div className="cx-empty"><div className="cx-empty-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div><div className="cx-empty-h">The people you hold will appear here</div><div className="cx-empty-p">As clients book sessions, join circles, or begin a journey, they gather here — a record of who you’re walking with.</div></div>
          ) : state==='loading' ? (
            <div className="cx-list">{[0,1,2,3].map(i=><div className="pc-skel" key={i}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'40%'}} /><div className="pc-skel-l" style={{width:'65%',marginTop:8}} /></div></div>)}</div>
          ) : state==='noresults' ? (
            <div className="cx-empty"><div className="cx-empty-h">No one matches “maya k”</div><div className="cx-empty-p">Try a different name, or clear the search.</div></div>
          ) : list.length===0 ? (
            <div className="cx-empty"><div className="cx-empty-h">No one here yet</div><div className="cx-empty-p">No clients in this view.</div></div>
          ) : (
            <div className="cx-list">{list.map(C=><ClientRow key={C.id} C={C} onPick={setSel} />)}</div>
          )}
        </>)}
      </div>
    </div>
  );
}
window.PracClients = PracClients;
