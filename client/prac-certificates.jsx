/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · CERTIFICATES you issue. Templates (design +
// premium live preview) · Issued (verifiable: serial · PDF · QR · revoke).
// Distinct from the practitioner's OWN credentials (Settings).
//   <PracCertificates viewport tab state designId issued dark />
// ════════════════════════════════════════════════════════════
const { useState: useCt } = React;
const TI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  upload:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>,
  more:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>,
  copy:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>,
  archive:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8M10 12h4"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  download:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v12M7 11l5 5 5-5M5 21h14"/></svg>,
  send:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg>,
  shield:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg>,
  revoke:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  edit:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
};
const CERT_ACCENTS = ['#0f4e29','#A8553F','#0e7490','#462E8A','#A96127'];

// the live certificate preview — the premium showcase
function Cert({ tpl, recipient='Maya Levin', offering='Coming home to the body', date='9 June 2026' }){
  const c = tpl.accent;
  return (
    <div className={"cert "+tpl.style+" "+tpl.font} style={{color:c, borderColor:c}}>
      <div className="cert-inner">
        <div className="cert-body">
          <span className="cert-star"><window.NorthStar outer={c} cut="#fff" style={{width:'100%',height:'100%',display:'block'}} /></span>
          <div className="cert-eye" style={{color:c}}>{tpl.org}</div>
          <div className="cert-title">{tpl.title}</div>
          <div className="cert-pre">This is presented to</div>
          <div className="cert-name">{recipient}</div>
          <div className="cert-for">for completing <em>{offering}</em></div>
        </div>
        <div className="cert-foot">
          {tpl.signature ? <div className="cert-sig"><div className="cert-sig-line">Aaron Okonkwo</div><div className="cert-sig-l">Practitioner</div></div> : <span className="cert-spacer" />}
          {tpl.date && <div className="cert-date">Issued {date}</div>}
          {tpl.qr ? <div className="cert-qr" style={{color:c}} /> : <span className="cert-spacer" />}
        </div>
      </div>
    </div>
  );
}

function TemplatesTab({ onDesign, isWeb }){
  const [menu,setMenu]=useCt(null);
  return (
    <div className="ct-grid" onClick={()=>menu&&setMenu(null)}>
      {window.CERT_TEMPLATES.map(tpl=>(
        <div className="ct-tplcard" key={tpl.id}>
          <div className="ct-tplcard-prev" onClick={()=>onDesign(tpl.id)}><Cert tpl={tpl} /></div>
          <div className="ct-tplcard-body">
            <div className="ct-tplcard-row">
              <div style={{flex:1,minWidth:0,cursor:'pointer'}} onClick={()=>onDesign(tpl.id)}>
                <div className="ct-tplcard-name">{tpl.name}<span className={"ct-status-chip "+tpl.status}>{tpl.status==='live'?'In use':'Draft'}</span></div>
                <div className="ct-tplcard-meta">{tpl.usedBy.length?`Awards on · ${tpl.usedBy.join(', ')}`:'Not yet assigned'}</div>
              </div>
              <button className="ct-tplcard-more" onClick={(e)=>{e.stopPropagation();setMenu(menu===tpl.id?null:tpl.id);}}><TI.more /></button>
              {menu===tpl.id && <div className="ct-tplmenu" onClick={e=>e.stopPropagation()}><button onClick={()=>{setMenu(null);onDesign(tpl.id);}}><TI.edit />Edit</button><button onClick={()=>setMenu(null)}><TI.copy />Duplicate</button><div className="ct-tplmenu-div" /><button className="amber" onClick={()=>setMenu(null)}><TI.archive />Archive</button></div>}
            </div>
          </div>
        </div>
      ))}
      <div className="ct-tplcard-new" onClick={()=>onDesign('new')}><TI.plus /><span>Design a certificate</span></div>
    </div>
  );
}

function DesignView({ tplId, onBack, isWeb }){
  const base = tplId==='new' ? { name:'New certificate', style:'classic', accent:'#0f4e29', font:'serif', title:'Certificate of Completion', org:'Aaron Okonkwo', qr:true, signature:true, date:true, usedBy:[], status:'draft' } : window.CERT_TEMPLATES.find(t=>t.id===tplId);
  const [tpl,setTpl]=useCt(base);
  const set=(k,v)=>setTpl(t=>({...t,[k]:v}));
  const Preview = () => (<div className="ct-design-prev"><div className="ct-prev-label">Live preview · how it will look</div><Cert tpl={tpl} /></div>);
  const Controls = () => (
    <div>
      <div className="ct-field"><label className="ct-label">Style</label>
        <div className="ct-styles">{window.CERT_STYLES.map(s=>(<button key={s.id} className={"ct-style-opt"+(tpl.style===s.id?' on':'')} onClick={()=>set('style',s.id)}><Cert tpl={{...tpl,style:s.id}} /><div className="nm">{s.name}</div><div className="ds">{s.desc}</div></button>))}</div>
      </div>
      <div className="ct-field"><label className="ct-label">Accent</label><div className="ct-swatches">{CERT_ACCENTS.map(c=><span key={c} className={"ct-sw"+(tpl.accent===c?' on':'')} style={{background:c}} onClick={()=>set('accent',c)} />)}</div></div>
      <div className="ct-field"><label className="ct-label">Title</label><input className="ct-input" value={tpl.title} onChange={e=>set('title',e.target.value)} /></div>
      <div className="ct-field"><label className="ct-label">Organisation / your name</label><input className="ct-input" value={tpl.org} onChange={e=>set('org',e.target.value)} /></div>
      <div className="ct-field"><label className="ct-label">Lettering</label><div className="ct-seg2"><button className={tpl.font==='serif'?'on':''} onClick={()=>set('font','serif')}>Serif</button><button className={tpl.font==='sans'?'on':''} onClick={()=>set('font','sans')}>Sans</button></div></div>
      <div className="ct-field"><label className="ct-label">Show on the certificate</label>
        <div className="ct-toggle-row"><div><div className="ct-toggle-l">Verification QR</div><div className="ct-toggle-s">Anyone can scan to verify it’s genuine</div></div><span className={"ct-toggle"+(tpl.qr?' on':'')} onClick={()=>set('qr',!tpl.qr)} /></div>
        <div className="ct-toggle-row"><div><div className="ct-toggle-l">Your signature</div><div className="ct-toggle-s">{tpl.sigImg?'A scanned signature':'A typeset name'}</div></div><span className={"ct-toggle"+(tpl.signature?' on':'')} onClick={()=>set('signature',!tpl.signature)} /></div>
        {tpl.signature && (tpl.sigImg ? (
          <div className="ct-sigzone has"><div className="ct-sigzone-prev" style={{fontFamily:"'Poppins',sans-serif",fontStyle:'italic'}}>Aaron Okonkwo</div><div className="ct-sigzone-mid"><div className="ct-sigzone-name">signature.png</div><div className="ct-sigzone-sub">Shown on every certificate</div></div><button className="ct-sigzone-x" onClick={()=>set('sigImg',false)}><TI.x /></button></div>
        ) : (
          <div className="ct-sigzone" onClick={()=>set('sigImg',true)}><TI.upload /><div><div className="ct-sigzone-t">Upload your signature</div><div className="ct-sigzone-sub">PNG with a transparent background reads best · or use the typeset name</div></div></div>
        ))}
        <div className="ct-toggle-row"><div><div className="ct-toggle-l">Issue date</div></div><span className={"ct-toggle"+(tpl.date?' on':'')} onClick={()=>set('date',!tpl.date)} /></div>
      </div>
      <div className="ct-field"><label className="ct-label">Awards on completion of</label><input className="ct-input" placeholder="Assign to a course or journey…" defaultValue={tpl.usedBy.join(', ')} /></div>
      <div className="ct-design-actions"><button className="ma-btn ghost" onClick={onBack}>Cancel</button><button className="ma-btn primary" style={{flex:1}} onClick={onBack}>Save template</button></div>
    </div>
  );
  return (
    <>
      <button className="ct-back" onClick={onBack}><TI.back />Templates</button>
      <div className="ct-design">
        {isWeb ? <><Controls /><Preview /></> : <><Preview /><Controls /></>}
      </div>
    </>
  );
}

function IssuedDetail({ C, onBack }){
  const tpl = window.CERT_TEMPLATES.find(t=>t.name===C.tpl) || window.CERT_TEMPLATES[0];
  const [revoking,setRevoking]=useCt(false);
  const revoked = C.status==='revoked';
  const first = C.who.split(' ')[0];
  return (
    <div className="sb-detail-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onBack(); }}>
      <div className="sb-detail" onClick={e=>e.stopPropagation()}>
        <div className="sb-d-grip"><span /></div>
        <div className="sb-d-head"><div><div className="sb-d-name">{C.who}’s certificate</div><div className="sb-d-sub">{C.offering} · {C.date}</div></div><button className="sb-d-x" onClick={onBack}><TI.x /></button></div>
        <div className="sb-d-body">
          <div className="ct-d-cert"><Cert tpl={tpl} recipient={C.who} offering={C.offering} date={C.date} /></div>
          <div className={"ct-verify"+(revoked?' revoked':'')}>
            <div className="ct-verify-qr" />
            <div><div className="ct-verify-t">{revoked?'This credential was revoked':'Blockchain-verifiable'}</div><div className="ct-verify-s">{revoked?'It still verifies — honestly, as revoked.':'Anyone can confirm it’s genuine by the serial or QR.'}</div><div className="ct-verify-serial">{C.serial}</div></div>
          </div>
          {revoked && <div className="rv2-flagbar" style={{marginBottom:0}}><TI.info /><div className="rv2-flagbar-t"><strong>Revoked</strong> · {C.revokeReason}</div></div>}
          {revoking && <div className="sb-policy" style={{margin:'4px 0 0'}}><TI.info /><div className="sb-policy-t"><strong>Revoke {first}’s certificate?</strong> This is a credential being withdrawn — it will verify as <strong>revoked</strong> from now on, honestly and permanently. {first} is notified.</div></div>}
        </div>
        <div className="sb-d-foot">
          {revoked ? <button className="ma-btn primary full" onClick={onBack}>Close</button>
            : revoking ? (<><button className="ma-btn ghost" onClick={()=>setRevoking(false)}>Keep it</button><button className="ma-btn" style={{flex:1,background:'var(--amber)',color:'#fff'}} onClick={onBack}>Revoke certificate</button></>)
            : (<><button className="ma-btn ghost" onClick={()=>setRevoking(true)}><TI.revoke />Revoke</button><button className="ma-btn ghost"><TI.send />Resend</button><button className="ma-btn primary" style={{flex:1}}><TI.download />View PDF</button></>)}
        </div>
      </div>
    </div>
  );
}

function PracCertificates({ viewport='web', tab='templates', state='ready', designId=null, issued=null, verify=null, dark=false }){
  const isWeb = viewport==='web';
  const [tb,setTb]=useCt(tab);
  const [design,setDesign]=useCt(designId);
  const [iss,setIss]=useCt(issued!=null ? window.CERT_ISSUED.find(c=>c.id===issued) : null);
  const [issFilter,setIssFilter]=useCt('all');
  const IC = window.CERT_ISSUED_COUNTS;
  let issList = window.CERT_ISSUED;
  if(issFilter==='revoked') issList = issList.filter(c=>c.status==='revoked');

  // ── the PUBLIC verify page (what anyone scanning the QR sees) ──
  if(verify){
    const Star = (p)=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>;
    const gone = verify==='holder-deleted', rev = verify==='revoked';
    return (
      <div className={"ct "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
        <div className="ctvp">
          <div className="ctvp-card">
            <div className="ctvp-brand"><span className="ctvp-star"><Star /></span>Heelar</div>
            <div className={"ctvp-state"+(gone?' gone':rev?' rev':'')}>
              {gone
                ? <><span className="ctvp-ic gone"><TI.info /></span><div className="ctvp-t">Verification is no longer available</div><div className="ctvp-s">This credential’s holder has removed their data. We can no longer confirm its details — the proof was tied to an account that no longer exists.</div></>
                : rev
                ? <><span className="ctvp-ic rev"><TI.info /></span><div className="ctvp-t">This credential was revoked</div><div className="ctvp-s">It verifies honestly, as revoked. It is no longer current.</div></>
                : <><span className="ctvp-ic ok"><TI.check /></span><div className="ctvp-t">This credential is genuine</div><div className="ctvp-s">Issued on Heelar and verified against its original record.</div></>}
            </div>
            <div className="ctvp-meta">
              <div className="ctvp-row"><span>Holder</span><strong>{gone?'—':'Maya Levin'}</strong></div>
              <div className="ctvp-row"><span>Awarded for</span><strong>Coming home to the body</strong></div>
              <div className="ctvp-row"><span>Issued</span><strong>{gone?'—':'14 March 2026'}</strong></div>
              <div className="ctvp-row"><span>Serial</span><strong className="ctvp-serial">HL-7C2A-9F31</strong></div>
            </div>
            <div className="ctvp-foot">Heelar verifies credentials against their original issue record. Learn more about how this works.</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={"ct "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="ct-wrap">
        {design ? <DesignView tplId={design} onBack={()=>setDesign(null)} isWeb={isWeb} /> : (<>
          <div className="ct-head">
            <div className="ct-eye"><span className="dot" />Your studio</div>
            <h1 className="ct-h">Certificates you <em>award</em></h1>
            <p className="ct-sub">Verifiable credentials for those who complete a course or journey with you.</p>
          </div>
          <div className="ct-distinct"><TI.info /><span>These are the certificates you <strong>award to others</strong>. Your own qualifications and modality verification live in <a>Settings · Your credentials</a>.</span></div>
          <div className="ct-tabs">
            <button className={"ct-tab"+(tb==='templates'?' on':'')} onClick={()=>setTb('templates')}>Templates<span className="n">{window.CERT_TEMPLATES.length}</span></button>
            <button className={"ct-tab"+(tb==='issued'?' on':'')} onClick={()=>setTb('issued')}>Issued<span className="n">{IC.all}</span></button>
          </div>
          {tb==='templates' ? (
            state==='empty-tpl' ? <div className="ct-empty"><div className="ct-empty-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div><div className="ct-empty-h">Design a certificate to award</div><div className="ct-empty-p">When someone completes a course or journey with you, a beautiful, verifiable certificate can be theirs. Design one to begin.</div><button className="ma-btn primary" style={{margin:'0 auto'}} onClick={()=>setDesign('new')}><TI.plus />Design a certificate</button></div>
            : <TemplatesTab onDesign={setDesign} isWeb={isWeb} />
          ) : (
            state==='empty-iss' ? <div className="ct-empty"><div className="ct-empty-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div><div className="ct-empty-h">Certificates you award will appear here</div><div className="ct-empty-p">As people complete their journey with you, the credentials you’ve issued gather here — each one verifiable.</div></div>
            : (<>
              <div className="rv2-filter" style={{marginBottom:16}}>
                <button className={issFilter==='all'?'on':''} onClick={()=>setIssFilter('all')}>All<span className="n">{IC.all}</span></button>
                <button className={issFilter==='revoked'?'on':''} onClick={()=>setIssFilter('revoked')}>Revoked{IC.revoked>0 && <span className="n">{IC.revoked}</span>}</button>
              </div>
              <div className="ct-iss-list">{issList.map(C=>(
                <div className={"ct-iss"+(C.status==='revoked'?' revoked':'')} key={C.id} onClick={()=>setIss(C)}>
                  <img className="ct-iss-av" src={C.av} alt="" />
                  <div className="ct-iss-mid"><div className="ct-iss-who">{C.who}</div><div className="ct-iss-meta">{C.offering} · {C.date}</div><div className="ct-iss-serial">{C.serial}</div></div>
                  <div className="ct-iss-r"><span className={"ct-iss-pill "+C.status}>{C.status==='generating'?'Preparing…':C.status==='revoked'?'Revoked':'Issued'}</span></div>
                </div>
              ))}</div>
            </>)
          )}
        </>)}
      </div>
      {iss && <IssuedDetail C={iss} onBack={()=>setIss(null)} />}
    </div>
  );
}
window.PracCertificates = PracCertificates;
