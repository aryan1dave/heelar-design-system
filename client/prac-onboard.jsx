/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner ONBOARDING. Welcome, not funnel — and grounded in
// the vetted application: we REFLECT BACK what they already told us
// (verified modalities, training, experience, insurance) and pre-fill from
// it, rather than re-asking. Onboarding only adds the expressive layer:
// a photo, their voice, the first showcase tiles.
//   <PracOnboard viewport step entry dark />  step: 0..4
// ════════════════════════════════════════════════════════════
const { useState: useOb } = React;
const OI = {
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7z"/></svg>,
  arrow:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  image:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5L5 20"/></svg>,
  user:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>,
  coin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></svg>,
  eye:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  shield:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>,
  pin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
};
const obGlyph = {
  breath:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3s5 5 5 9a5 5 0 01-10 0c0-4 5-9 5-9z"/></svg>,
  body:OI.user, sound:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...p}><path d="M4 12h2M9 7v10M14 4v16M19 9v6"/></svg>,
  mind:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>,
  talk:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12 7.7L3 21l1.8-6A8.5 8.5 0 1121 11.5z"/></svg>,
  energy:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg>,
  yoga:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="5" r="2"/><path d="M12 7v7M5 11l7 3 7-3M9 21l3-7 3 7"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
};

function PracOnboard({ viewport='web', step=0, entry='client', dark=false }){
  const isWeb = viewport==='web';
  const app = window.OB_APPLICATION;
  const [s,setS]=useOb(step);
  const [photo,setPhoto]=useOb(step>=4);
  const preTag = window.OB_TAGLINE(app);
  const [tag,setTag]=useOb(step>=4?preTag:'');
  const starters = window.OB_STARTERS(app);
  const [added,setAdded]=useOb({st1:true});
  const [modList,setModList]=useOb(app.modalities);
  const [adding,setAdding]=useOb(false);
  const go=(n)=>setS(Math.max(0,Math.min(4,n)));
  const fullName = app.firstName+' '+app.lastName;
  // modalities not already on the list — offered in the add panel
  const addable = window.OB_MODALITIES.filter(o=>!modList.some(m=>m.name.toLowerCase()===o.name.toLowerCase()));
  const addModality = (o,selfTaught)=>{
    setModList(l=>[...l,{ id:'new-'+o.id+'-'+l.length, name:o.name, sub:o.line, teacher:selfTaught?'Self-taught':'Awaiting your certificate', years:'', cert:null, status:'PENDING', glyph:o.glyph, selfTaught:!!selfTaught }]);
    setAdding(false);
  };

  // ── live preview of the forming profile — verified modality chips already on it ──
  const initials = (app.firstName[0]||'')+(app.lastName[0]||'');
  const NS = window.NorthStar;
  const Preview = () => (
    <div className="ob-preview">
      <div className="ob-preview-l">Your profile, forming</div>
      <div className="ob-pv-card">
        <div className="ob-pv-cover">
          {photo ? <img src={window.OB_COVER} alt="" /> : <span className="ob-pv-cover-star"><NS outer="var(--royale-green)" style={{width:'100%',height:'100%',display:'block'}} /></span>}
        </div>
        <div className="ob-pv-head">
          <div className="ob-pv-avatar">{photo ? <img src={app.avatar} alt="" /> : initials}</div>
          <div className="ob-pv-name">{fullName}</div>
          <div className={"ob-pv-tag"+(tag?'':' ph')}>{tag || 'Your tagline appears here…'}</div>
          <div className="ob-pv-mods">{app.modalities.slice(0,2).map(m=><span className="ob-pv-mod" key={m.id}><OI.check />{m.name}</span>)}</div>
        </div>
        <div className="ob-pv-grid">
          {starters.slice(0,3).map(t=> added[t.id]
            ? <div className="ob-pv-tile" key={t.id}><img src={t.cover} alt="" /></div>
            : <div className="ob-pv-tile ghost" key={t.id}><NS outer="var(--fill-subtle)" cut="var(--bg-subtle)" style={{width:24,height:24,display:'block'}} /></div>)}
        </div>
      </div>
    </div>
  );

  let inner, foot=true;

  // ── MOMENT 0 · the threshold (now: welcome an APPROVED practitioner) ──
  if(s===0){
    foot=false;
    inner = (
      <div className="ob-thresh">
        <div className="ob-thresh-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-ground)" /></div>
        <div className="ob-eye"><span className="dot" />Your application’s been approved</div>
        <h1 className="ob-h">Welcome in, {app.firstName}. Let’s make a home for your work.</h1>
        <p className="ob-sub">You’ve been through our review — we’ve seen your training and we’re glad you’re here. Nothing more to prove. The next few steps are just about making your space feel like you.</p>
        <div className="ob-founder"><img src={window.ob_img('1507003211169-0a1dd7228f2d',80,80)} alt="" /><div className="ob-founder-t"><strong>A note from the founders</strong><br/>You’re a fellow traveller here — not a service provider. Welcome.</div></div>
        <button className="ob-btn primary" onClick={()=>go(1)}>Begin<OI.arrow /></button>
      </div>
    );
  }

  // ── MOMENT 1 · recognition — reflect back the vetted application ──
  else if(s===1){
    inner = (<>
      <div className="ob-eye"><span className="dot" />What you’ve already told us</div>
      <h1 className="ob-h">Here’s what we know — does it still feel right?</h1>
      <p className="ob-sub">From your application. These carry straight onto your profile, so clients see you’re verified. Edit anything that’s changed; add more whenever you like.</p>
      <div className="ob-recog">
        <div>
          <div className="ob-cred-l">Your modalities<span className="ln" /></div>
          {modList.map(m=>{ const G=obGlyph[m.glyph]||OI.star; const tg=window.OB_STATUS_TAG[m.status]; const pend=m.status!=='VERIFIED'; return (
            <div className={"ob-cred"+(pend?' pend':'')} key={m.id}>
              <span className="ob-cred-ic"><G /></span>
              <div className="ob-cred-mid">
                <div className="ob-cred-top"><span className="ob-cred-name">{m.name}</span><span className={"ob-vtag "+tg.cls}>{m.status==='VERIFIED'&&<OI.check />}{tg.label}</span></div>
                <div className="ob-cred-sub">{m.sub}</div>
                {!pend && <div className="ob-cred-meta"><span>{m.teacher}</span><span className="sep" /><span>{m.years} yrs practising</span></div>}
                {m.cert ? <div className="ob-cred-cert"><OI.doc />{m.cert}</div>
                  : pend ? (m.selfTaught
                      ? <div className="ob-cred-cert"><OI.user />Self-taught — listed once reviewed</div>
                      : <div className="ob-cred-pendrow"><button className="ob-cred-upload"><OI.doc />Upload your certificate</button><span className="ob-cred-or">or</span><button className="ob-cred-self" onClick={()=>setModList(l=>l.map(x=>x.id===m.id?{...x,selfTaught:true,teacher:'Self-taught'}:x))}>mark self-taught</button></div>)
                    : <div className="ob-cred-cert"><OI.user />Self-taught — no certificate</div>}
              </div>
              {pend && <button className="ob-cred-rm" aria-label={"Remove "+m.name} onClick={()=>setModList(l=>l.filter(x=>x.id!==m.id))}><OI.x /></button>}
            </div>
          ); })}

          {adding ? (
            <div className="ob-addpanel">
              <div className="ob-addpanel-h"><span>Which modality?</span><button className="ob-addpanel-x" onClick={()=>setAdding(false)} aria-label="Close"><OI.x /></button></div>
              <div className="ob-addpanel-grid">
                {addable.map(o=>{ const G=obGlyph[o.glyph]||OI.star; return (
                  <button key={o.id} className="ob-addpanel-opt" onClick={()=>addModality(o,false)}>
                    <span className="ob-addpanel-ic"><G /></span><span className="ob-addpanel-nm">{o.name}</span>
                  </button>
                ); })}
              </div>
              <div className="ob-addpanel-note">It’s added as “awaiting review” — upload a certificate, or mark it self-taught. Our team reviews within 48 hours; it can be listed once approved.</div>
            </div>
          ) : (
            <button className="ob-addmore" onClick={()=>setAdding(true)}><OI.plus />Add another modality</button>
          )}
          <div className="ob-recog-note">New or unverified modalities sit as “awaiting review” until our team confirms them — your verified ones are live right away.</div>
        </div>
        <div className="ob-aside-card">
          <div className="ob-aside-row"><span className="ob-aside-ic"><OI.clock /></span><div><div className="ob-aside-k">Experience</div><div className="ob-aside-v">{app.healingExperience} years of practice</div></div></div>
          <div className="ob-aside-row"><span className="ob-aside-ic"><OI.pin /></span><div><div className="ob-aside-k">Based in</div><div className="ob-aside-v">{app.city}, {app.country}</div></div></div>
          <div className="ob-aside-row"><span className="ob-aside-ic"><OI.shield /></span><div><div className="ob-aside-k">Liability insurance</div><div className="ob-aside-v">{app.insurance.provider}</div><div className="ob-cred-cert" style={{marginTop:5}}><OI.check />Valid to {app.insurance.expiry}</div></div></div>
        </div>
      </div>
    </>);
  }

  // ── MOMENT 2 · make it yours (the new layer) — tagline pre-filled from real data ──
  else if(s===2){
    inner = (
      <div className="ob-split">
        <div>
          <div className="ob-eye"><span className="dot" />The part that’s yours alone</div>
          <h1 className="ob-h">Now, the bit only you can give.</h1>
          <p className="ob-sub">We know your craft — but not your face or your voice. A photo and a line, and your space starts to feel like you. Watch it form on the right.</p>
          <div className="ob-field">
            <label className="ob-label">A photo <span className="opt">· your face, or your practice space</span></label>
            <div className="ob-photo-drop" onClick={()=>setPhoto(true)}>
              <div className={"ob-photo-thumb"+(photo?'':' empty')}>{photo ? <img src={app.avatar} alt="" style={{width:'100%',height:'100%',borderRadius:'50%',objectFit:'cover'}} /> : <OI.image />}</div>
              <div className="ob-photo-tx"><div className="t">{photo?'Looking good — tap to change':'Add a photo'}</div><div className="s">{photo?'Cropped to a circle, like Instagram':'Drag one in, or choose from your library'}</div></div>
            </div>
          </div>
          <div className="ob-field">
            <label className="ob-label">Your tagline <span className="opt">· we’ve drafted one from your application</span></label>
            <input className="ob-input" value={tag} onChange={e=>setTag(e.target.value)} placeholder={preTag} />
            {!tag && <button className="ob-prefill" onClick={()=>setTag(preTag)}>Use “{preTag.slice(0,30)}…”</button>}
            <div className="ob-hint">Built from your modalities, {app.city}, and your {app.healingExperience} years — make it yours.</div>
          </div>
        </div>
        {isWeb && <Preview />}
      </div>
    );
  }

  // ── MOMENT 3 · first showcase tiles, derived from their actual modalities ──
  else if(s===3){
    inner = (<>
      <div className="ob-eye"><span className="dot" />Your space, starting to fill</div>
      <h1 className="ob-h">A few things to begin with.</h1>
      <p className="ob-sub">Shaped around your {app.modalities[0].name.toLowerCase()} — what tends to help people find you. Add what feels right, skip the rest. Nothing’s required.</p>
      <div className="ob-starters">
        {starters.map(t=>(
          <button key={t.id} className={"ob-starter"+(added[t.id]?' added':'')} onClick={()=>setAdded(a=>({...a,[t.id]:!a[t.id]}))}>
            <img className="ob-starter-cover" src={t.cover} alt="" />
            <div className="ob-starter-mid"><div className="ob-starter-k">{t.kind}</div><div className="ob-starter-t">{t.t}</div><div className="ob-starter-s">{t.s}</div></div>
            <span className="ob-starter-add">{added[t.id]?<OI.check />:<OI.plus />}</span>
          </button>
        ))}
      </div>
      <div className="ob-trust"><OI.shield /><div className="ob-trust-t"><strong>Your identity and insurance are already verified</strong> — handled in your application, nothing to redo. The one thing left, whenever you’re ready: connecting payouts, so you can receive what you earn.</div></div>
    </>);
  }

  // ── MOMENT 4 · welcome into the studio (no tour) ──
  else {
    foot=false;
    const count = Object.values(added).filter(Boolean).length;
    inner = (
      <div className="ob-welcome">
        <div className="ob-thresh-star" style={{width:54,height:54}}><window.NorthStar outer="var(--royale-green)" cut="var(--bg-ground)" /></div>
        <div className="ob-eye" style={{justifyContent:'center'}}><span className="dot" />Your studio is open</div>
        <h1 className="ob-h" style={{maxWidth:'18ch'}}>Welcome, {app.firstName}. Your space is taking shape.</h1>
        <p className="ob-sub" style={{margin:'0 auto 4px'}}>Your profile is live — verified modalities and all — with {count} {count===1?'thing':'things'} to begin. Tend it whenever you like; a few gentle next steps, for when you’re ready.</p>
        <div className="ob-next">
          <div className="ob-next-card"><span className="ob-next-ic"><OI.eye /></span><div className="ob-next-mid"><div className="ob-next-t">Preview your profile</div><div className="ob-next-s">See it as a client would</div></div><span className="ob-next-arrow"><OI.arrow /></span></div>
          <div className="ob-next-card"><span className="ob-next-ic"><OI.coin /></span><div className="ob-next-mid"><div className="ob-next-t">Connect payouts when you’re ready</div><div className="ob-next-s">So you can receive what you earn</div></div><button className="ob-next-dismiss"><OI.x /></button></div>
          <div className="ob-next-card"><span className="ob-next-ic"><OI.cal /></span><div className="ob-next-mid"><div className="ob-next-t">Add your availability</div><div className="ob-next-s">When clients can book you</div></div><button className="ob-next-dismiss"><OI.x /></button></div>
        </div>
        <button className="ob-btn primary" style={{marginTop:26}} onClick={()=>go(0)}>Enter your studio<OI.arrow /></button>
      </div>
    );
  }

  return (
    <div className={"ob "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="ob-prog">{[1,2,3,4].map(n=><span key={n} className={s>=n?'on':''} />)}</div>
      <div className="ob-body"><div className="ob-inner">{inner}</div></div>
      {foot && (
        <div className="ob-foot">
          <button className="ob-back" onClick={()=>go(s-1)}><OI.back />Back</button>
          <div className="ob-foot-r">
            {(s===2||s===3) && <button className="ob-skip" onClick={()=>go(s+1)}>Skip for now</button>}
            <button className="ob-btn primary" onClick={()=>go(s+1)}>{s===1?'This looks right':s===3?'Open my studio':'Continue'}<OI.arrow /></button>
          </div>
        </div>
      )}
    </div>
  );
}
window.PracOnboard = PracOnboard;
