/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Account & settings. Six clear groups, calm voice.
// <YouAccount mode=default|plus-none|plus-cancelling|reflections-empty|loading
//             sheet=reflections|reflections-empty />
// ════════════════════════════════════════════════════════════
const { useState: useAcS } = React;
const AIco = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  user:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.7-6 8-6s7.5 2 8 6"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
  card:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/></svg>,
  cam:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h3l1.5-2h5L16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="3.2"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  info:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  download:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>,
  mirror:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="M12 15v6M9 21h6"/></svg>,
  qr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M20 14v.01M14 20h.01M20 20v.01M17 17v.01"/></svg>,
  phone:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>,
  laptop:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 20h20"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  trash:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>,
  out:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
  globe:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>,
  ext:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  people:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.4"/><path d="M3 20c.4-3.3 3-5 6-5s5.6 1.7 6 5"/><path d="M16 4.5a3.4 3.4 0 0 1 0 7M18 20c-.2-2-1-3.4-2.4-4.3"/></svg>,
  cert:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="M9 14.5L8 22l4-2 4 2-1-7.5"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
};
function Toggle({ on:initial }) { const [on,set]=useAcS(initial); return <span className={"ac-toggle"+(on?' on':'')} onClick={()=>set(v=>!v)} role="switch" aria-checked={on} />; }

// ─── the editor sheets each row opens ───
function DetailSheet({ which, a, delStep:delStep0=0, dataRequested=false, onClose }) {
  const T = {
    profile:'Edit profile', email:'Change email', password:'Change password', '2fa':'Set up two-step', sessions:'Active sessions',
    privacy:'Privacy controls', download:'Download your data', delete:'Delete account',
    timezone:'Timezone', language:'Language & region', channel:'How we reach you', card:'Add a card', cancel:'Cancel Heelar+',
  }[which] || 'Settings';
  const [delStep,setDelStep] = useAcS(delStep0);
  const [resolved,setResolved] = useAcS({});
  const [dlState,setDlState] = useAcS(dataRequested?'requested':'idle');
  const oblsDone = resolved.session && resolved.circle;
  const body = (() => {
    switch(which) {
      case 'profile': return (<>
        <div className="ac-edit-av"><div className="ac-edit-av-img"><img src={a.avatar} alt="" /></div><button className="ac-edit-av-btn">Change photo</button></div>
        <div className="ac-field"><label className="ac-field-l">Name</label><input className="ac-input" defaultValue={a.name} /></div>
        <div className="ac-field"><label className="ac-field-l">Pronouns <span style={{color:'var(--sand-500)',fontWeight:400}}>· optional</span></label><input className="ac-input" placeholder="she/her, they/them…" /></div>
        <div className="ac-field"><label className="ac-field-l">A line about you <span style={{color:'var(--sand-500)',fontWeight:400}}>· optional</span></label><input className="ac-input" placeholder="Tending the Mind this season" /></div>
      </>);
      case 'email': return (<>
        <div className="ac-field"><label className="ac-field-l">Current email</label><input className="ac-input" defaultValue={a.email} disabled style={{color:'var(--sand-500)',background:'var(--sand-100)'}} /></div>
        <div className="ac-field"><label className="ac-field-l">New email</label><input className="ac-input" type="email" placeholder="you@email.com" /></div>
        <div className="ac-twostep">
          <div className="ac-twostep-t">Both addresses confirm — it’s how we keep your account yours</div>
          <div className="ac-twostep-row"><span className="ac-twostep-n">1</span><span>We email your <strong>current</strong> address to check the change is really you.</span></div>
          <div className="ac-twostep-row"><span className="ac-twostep-n">2</span><span>We email the <strong>new</strong> address to verify you can reach it.</span></div>
          <div className="ac-twostep-foot">The change only takes effect once both are answered.</div>
        </div>
        <div className="ac-input-hint"><AIco.shield /><span>We’ll also tell your old address an email change was requested — so if it wasn’t you, you can stop it.</span></div>
      </>);
      case 'password': return (<>
        <div className="ac-field"><label className="ac-field-l">Current password</label><input className="ac-input" type="password" placeholder="••••••••" /></div>
        <div className="ac-field"><label className="ac-field-l">New password</label><input className="ac-input" type="password" placeholder="••••••••" /><div className="ac-strength"><span className="on" /><span className="on" /><span className="on" /><span /></div><div className="ac-strength-l">Strong — a few words you’ll remember is plenty</div></div>
        <div className="ac-field"><label className="ac-field-l">Confirm new password</label><input className="ac-input" type="password" placeholder="••••••••" /></div>
        <div className="ac-input-hint"><AIco.lock /><span>You set your own password. Heelar never sees it in full or fills it for you.</span></div>
      </>);
      case '2fa': return (<>
        <div className="ac-2fa-qr"><AIco.qr /></div>
        <div className="ac-2fa-steps">
          <div className="ac-2fa-step"><span className="ac-2fa-step-n">1</span><span>Scan this with an authenticator app (Authy, Google Authenticator, 1Password).</span></div>
          <div className="ac-2fa-step"><span className="ac-2fa-step-n">2</span><span>Enter the 6-digit code it shows you.</span></div>
        </div>
        <div className="ac-code">{[0,1,2,3,4,5].map(i=><input key={i} maxLength="1" />)}</div>
      </>);
      case 'sessions': return (<>
        <div className="ac-sess"><span className="ac-sess-ico"><AIco.phone /></span><div className="ac-sess-mid"><div className="ac-sess-t">iPhone · Heelar app</div><div className="ac-sess-s">London · now</div></div><span className="ac-sess-now">This device</span></div>
        <div className="ac-sess"><span className="ac-sess-ico"><AIco.laptop /></span><div className="ac-sess-mid"><div className="ac-sess-t">MacBook · Safari</div><div className="ac-sess-s">London · 2 hours ago</div></div><button className="ac-sess-end">Sign out</button></div>
        <div className="ac-sess"><span className="ac-sess-ico"><AIco.laptop /></span><div className="ac-sess-mid"><div className="ac-sess-t">Chrome · Windows</div><div className="ac-sess-s">Manchester · 5 days ago</div></div><button className="ac-sess-end">Sign out</button></div>
      </>);
      case 'timezone': return (<>
        <input className="ac-opt-search" placeholder="Search timezones…" />
        {[['London · GMT+1 (BST)','Detected from your device',true],['Lisbon · GMT+1','',false],['Berlin · GMT+2','',false],['New York · GMT-4','',false],['Ubud · GMT+8','',false]].map(([t,s,on])=>(
          <div key={t} className={"ac-opt"+(on?' on':'')}><span className="ac-opt-radio" /><div className="ac-opt-mid"><div className="ac-opt-t">{t}</div>{s&&<div className="ac-opt-s">{s}</div>}</div></div>
        ))}
        <div className="ac-input-hint"><AIco.info /><span>This sets the time your bookings show in, and when journey letters arrive. Worth getting right.</span></div>
      </>);
      case 'language': return (<>
        {[['English (UK)',true],['English (US)',false],['Français',false],['Español',false],['Deutsch',false]].map(([t,on])=>(
          <div key={t} className={"ac-opt"+(on?' on':'')}><span className="ac-opt-radio" /><div className="ac-opt-mid"><div className="ac-opt-t">{t}</div></div></div>
        ))}
      </>);
      case 'channel': return (<>
        {[['Email','sasha@hey.com',true],['Push','On this device',false],['SMS','Add a number',false]].map(([t,s,on])=>(
          <div key={t} className={"ac-opt"+(on?' on':'')}><span className="ac-opt-radio" /><div className="ac-opt-mid"><div className="ac-opt-t">{t}</div><div className="ac-opt-s">{s}</div></div></div>
        ))}
        <div className="ac-input-hint"><AIco.info /><span>This is <em>how</em> we reach you. <em>What</em> we send is in Notifications above.</span></div>
      </>);
      case 'card': return (<>
        <div className="ac-card-form-note"><AIco.lock /><span><strong>You enter your card.</strong> Heelar passes it straight to our payment processor — we never see or store the full number.</span></div>
        <div className="ac-field"><label className="ac-field-l">Card number</label><input className="ac-input" placeholder="1234 5678 9012 3456" /></div>
        <div className="ac-field"><label className="ac-field-l">Name on card</label><input className="ac-input" placeholder="Your name" /></div>
        <div className="ac-pay-row2"><div className="ac-field"><label className="ac-field-l">Expiry</label><input className="ac-input" placeholder="MM / YY" /></div><div className="ac-field"><label className="ac-field-l">CVC</label><input className="ac-input" placeholder="123" /></div></div>
      </>);
      case 'privacy': return (<>
        <div className="ac-row" style={{padding:'13px 0'}}><div className="ac-row-mid"><div className="ac-row-t">Profile visibility</div><div className="ac-row-s">Who can see your name &amp; photo</div></div><span className="ac-row-val">Practitioners only</span></div>
        <div className="ac-row" style={{padding:'13px 0',borderTop:'1px solid var(--sand-100)'}}><div className="ac-row-mid"><div className="ac-row-t">Show in circle rooms</div><div className="ac-row-s">Fellow members see your first name</div></div><Toggle on={true} /></div>
        <div className="ac-row" style={{padding:'13px 0',borderTop:'1px solid var(--sand-100)'}}><div className="ac-row-mid"><div className="ac-row-t">Personalised recommendations</div><div className="ac-row-s">Use your activity to suggest practices</div></div><Toggle on={true} /></div>
        <div className="ac-row" style={{padding:'13px 0',borderTop:'1px solid var(--sand-100)'}}><div className="ac-row-mid"><div className="ac-row-t">Analytics &amp; improvement</div><div className="ac-row-s">Anonymous usage to improve Heelar</div></div><Toggle on={false} /></div>
      </>);
      case 'download': return (
        dlState==='requested' ? (
          <div className="ac-dl"><div className="ac-dl-ico requested"><AIco.clock /></div><h4>We’re assembling everything</h4><p>A secure download link arrives by email within days — usually sooner. You can keep using Heelar meanwhile; we’ll let you know the moment it’s ready.</p><div className="ac-dl-chip"><span className="ac-dl-chip-dot" />Requested · link on its way</div></div>
        ) : (
          <div className="ac-dl"><div className="ac-dl-ico"><AIco.download /></div><h4>A copy of everything</h4><p>We’ll gather your bookings, journal, reflections, orders, and account data into one file and email you a secure download link.</p></div>
        )
      );
      case 'delete': return (
        delStep===0 ? (<>
          <div className="ac-del-warn"><AIco.info /><div><div className="ac-del-warn-t">This closes your account</div><div className="ac-del-warn-l">No rush — you can sign out instead, or download your data first. Here’s what happens to everything, plainly.</div></div></div>
          <div className="ac-delmap">
            <div className="ac-delmap-row"><span className="ac-delmap-f gone"><AIco.x /></span><div><div className="ac-delmap-k">Journal, reflections &amp; the mirror</div><div className="ac-delmap-v">Erased — yours alone, and they leave with you.</div></div></div>
            <div className="ac-delmap-row"><span className="ac-delmap-f gone"><AIco.x /></span><div><div className="ac-delmap-k">Messages</div><div className="ac-delmap-v">Cleared from your side; practitioners keep their own copy as records require.</div></div></div>
            <div className="ac-delmap-row"><span className="ac-delmap-f stay"><AIco.check /></span><div><div className="ac-delmap-k">Reviews you wrote</div><div className="ac-delmap-v">Stay, but lose your name — they become anonymous.</div></div></div>
            <div className="ac-delmap-row"><span className="ac-delmap-f gone"><AIco.x /></span><div><div className="ac-delmap-k">Bookings &amp; memberships</div><div className="ac-delmap-v">Cancelled and refunded per each practitioner’s policy.</div></div></div>
            <div className="ac-delmap-row"><span className="ac-delmap-f warn"><AIco.cert /></span><div><div className="ac-delmap-k">Certificates you earned</div><div className="ac-delmap-v">Yours to keep — but their verification proofs go void when your data deletes.</div><button className="ac-delmap-dl"><AIco.download />Download them first</button></div></div>
          </div>
        </>) :
        delStep===1 ? (<>
          <div className="ac-del-warn"><AIco.info /><div><div className="ac-del-warn-t">A couple of things to resolve first</div><div className="ac-del-warn-l">You have a session Thursday and an active circle. Resolve them here, or they’ll cancel with refunds per policy when your account closes.</div></div></div>
          <div className="ac-obl">
            <div className={"ac-obl-row"+(resolved.session?' done':'')}><span className="ac-obl-ic"><AIco.cal /></span><div className="ac-obl-mid"><div className="ac-obl-t">Session with Mara · Thursday 3pm</div><div className="ac-obl-s">{resolved.session?'Cancelled · £85 refunded per policy':'Somatic unwinding · £85'}</div></div>{resolved.session ? <span className="ac-obl-done"><AIco.check /></span> : <button className="ac-obl-act" onClick={()=>setResolved(r=>({...r,session:true}))}>Cancel &amp; refund</button>}</div>
            <div className={"ac-obl-row"+(resolved.circle?' done':'')}><span className="ac-obl-ic"><AIco.people /></span><div className="ac-obl-mid"><div className="ac-obl-t">The Monday grounding circle</div><div className="ac-obl-s">{resolved.circle?'Membership ended · no further charge':'Active membership · £12/mo'}</div></div>{resolved.circle ? <span className="ac-obl-done"><AIco.check /></span> : <button className="ac-obl-act" onClick={()=>setResolved(r=>({...r,circle:true}))}>Leave circle</button>}</div>
          </div>
          {oblsDone && <div className="ac-input-hint"><AIco.check /><span>All clear — nothing’s left holding you here.</span></div>}
        </>) :
        delStep===2 ? (<>
          <div className="ac-reauth-ic"><AIco.lock /></div>
          <div className="ac-reauth-t">Confirm it’s you</div>
          <div className="ac-reauth-s">For your security, enter your password to finish closing your account.</div>
          <div className="ac-field"><label className="ac-field-l">Your password</label><input className="ac-input" type="password" placeholder="••••••••" /></div>
        </>) :
        delStep===3 ? (
          <div className="ac-bye"><div className="ac-bye-ic cool"><AIco.clock /></div><h4>Your account is closed</h4><p>Deletion completes in <strong>14 days</strong>. Sign back in any time before then and everything returns, exactly as you left it — no questions.</p><div className="ac-cool-meta"><AIco.mail />A confirmation is on its way to {a.email}.</div></div>
        ) : (
          <div className="ac-bye"><div className="ac-bye-star"><AIco.star /></div><h4>Take good care of yourself</h4><p className="ac-bye-lora">However you arrived, and wherever you’re going — we’re glad you spent some of the journey here.</p></div>
        )
      );
      case 'cancel': return (<>
        <div className="ac-del-warn" style={{background:'color-mix(in oklab, var(--gold,#b8893a) 9%, #fff)',borderColor:'color-mix(in oklab, var(--gold,#b8893a) 24%, transparent)'}}><AIco.star style={{color:'var(--gold,#b8893a)'}} /><div><div className="ac-del-warn-t" style={{color:'var(--ink-900)'}}>Cancel Heelar+?</div><div className="ac-del-warn-l">You’ll keep everything until <strong>{a.plus.renews}</strong>. After that you move to the free plan — your journal, bookings, and circles all stay.</div></div></div>
        <div className="ac-del-confirm-l" style={{fontStyle:'italic',fontWeight:300,color:'var(--ink-700)'}}>No charge today, nothing lost now. You can resume anytime before {a.plus.renews}.</div>
      </>);
      default: return null;
    }
  })();

  const foot = (() => {
    if (which==='download') return dlState==='requested' ? <button className="asf-ghost" style={{flex:1}} onClick={onClose}>Done</button> : <button className="asf-save" onClick={()=>setDlState('requested')}><AIco.download />Request my data</button>;
    if (which==='sessions') return <button className="asf-ghost" style={{flex:1}} onClick={onClose}>Done</button>;
    if (which==='delete') {
      if (delStep===0) return <><button className="asf-ghost" onClick={onClose}>Keep my account</button><button className="asf-delete" onClick={()=>setDelStep(1)}>Continue</button></>;
      if (delStep===1) return <><button className="asf-ghost" onClick={()=>setDelStep(0)}>Back</button><button className={"asf-delete"+(oblsDone?'':' disabled')} onClick={()=>oblsDone&&setDelStep(2)}>Continue</button></>;
      if (delStep===2) return <><button className="asf-ghost" onClick={()=>setDelStep(1)}>Back</button><button className="asf-delete" onClick={()=>setDelStep(3)}><AIco.trash />Confirm &amp; close account</button></>;
      if (delStep===3) return <><button className="asf-ghost" onClick={onClose}>I changed my mind</button><button className="asf-save" onClick={onClose}>Done</button></>;
      return <button className="asf-ghost" style={{flex:1}} onClick={onClose}>Done</button>;
    }
    if (which==='cancel') return <><button className="asf-ghost" onClick={onClose}>Keep Heelar+</button><button className="asf-delete" style={{background:'var(--gold,#b8893a)'}} onClick={onClose}>Cancel membership</button></>;
    if (which==='2fa') return <><button className="asf-ghost" onClick={onClose}>Cancel</button><button className="asf-save"><AIco.check />Turn on</button></>;
    const saveLabel = { profile:'Save changes', email:'Send confirmation', password:'Update password', card:'Add card', timezone:'Save timezone', language:'Save', channel:'Save', privacy:'Save' }[which] || 'Save';
    return <><button className="asf-ghost" onClick={onClose}>Cancel</button><button className="asf-save"><AIco.check />{saveLabel}</button></>;
  })();

  return (
    <div className="ac-scrim" onClick={onClose}>
      <div className="ac-sheet" onClick={e=>e.stopPropagation()}>
        <div className="ac-sheet-head"><span className="ash-t">{which==='delete'&&delStep>=3?'':T}</span><button className="ash-x" onClick={onClose}><AIco.x /></button></div>
        <div className="ac-sheet-body ac-sheet-scroll">{body}</div>
        <div className="ac-sheet-foot">{foot}</div>
      </div>
    </div>
  );
}

function YouAccount({ viewport='desktop', mode='default', sheet=null, delStep=0 }) {
  const isMobile = viewport==='mobile';
  const a = window.ACCOUNT;
  const [openSheet,setOpenSheet] = useAcS(sheet);
  const dataRequested = mode==='data-requested';
  const noPlus = mode==='plus-none', cancelling = mode==='plus-cancelling';
  const refEmpty = mode==='reflections-empty';
  const social = mode==='social';
  const sec = social ? { hasPassword:false, twoFactor:false, connected:['Google'], sessions:2 } : a.security;
  const Chrome = isMobile
    ? <div className="yh-mhead"><a className="yh-logo"><span className="yh-mark"><AIco.star /></span>Heelar</a><button className="yh-av-btn"><img src={a.avatar} alt="" /></button></div>
    : <div className="yh-header"><a className="yh-logo"><span className="yh-mark"><AIco.star /></span>Heelar</a><nav className="yh-nav"><a>Today</a><a>Discover</a><a>Practice</a><a>Find</a><a>Bazaar</a></nav><button className="yh-av-btn"><img src={a.avatar} alt="" /></button></div>;

  if (mode==='loading') return (
    <div className={"yh-host"+(isMobile?' is-mobile':'')}>{Chrome}
      <div className="yh-page"><button className="ac-back"><AIco.back />Your practice</button>
        <div className="ac-stack">{[88,210,150,170].map((h,i)=><div key={i} className="ac-sk" style={{height:h,borderRadius:18}} />)}</div>
      </div>
    </div>
  );

  return (
    <div className={"yh-host"+(isMobile?' is-mobile':'')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      {Chrome}
      <div className="yh-page">
        <button className="ac-back"><AIco.back />Your practice</button>
        <div className="ac-head"><div className="ac-head-eye"><span className="ace-dot" />Your practice</div><div className="ac-h1">Account &amp; <em>settings</em></div></div>

        <div className="ac-stack">
          {/* 1 · Profile */}
          <div className="ac-group">
            <div className="ac-group-l"><AIco.user />Profile</div>
            <div className="ac-profile">
              <div className="ac-profile-av"><img src={a.avatar} alt="" /><span className="ac-profile-cam"><AIco.cam /></span></div>
              <div className="ac-profile-info"><div className="ac-profile-name">{a.name}</div><div className="ac-profile-email">{a.email}</div><div className="ac-profile-since">{a.since}</div></div>
              <button className="ac-edit" onClick={()=>setOpenSheet('profile')}>Edit</button>
            </div>
          </div>

          {/* 2 · Notifications */}
          <div className="ac-group">
            <div className="ac-group-l"><AIco.bell />Notifications</div>
            {a.notifications.map(n=>(
              <div key={n.id} className="ac-row"><div className="ac-row-mid"><div className="ac-row-t">{n.label}</div><div className="ac-row-s">{n.sub}</div></div><Toggle on={n.on} /></div>
            ))}
          </div>

          {/* 3 · Payment methods */}
          <div className="ac-group">
            <div className="ac-group-l"><AIco.card />Payment methods</div>
            {noPlus || a.cards.length===0 ? (
              <div className="ac-pay-empty">No card on file yet — you’ll add one when you first book or check out. Nothing to set up now.</div>
            ) : a.cards.map(c=>(
              <div key={c.id} className="ac-card-row"><span className="ac-card-brand">{c.brand.toUpperCase()}</span><div className="ac-row-mid"><div className="ac-card-num">·· ·· ·· {c.last4}</div><div className="ac-card-exp">Expires {c.exp}</div></div>{c.primary && <span className="ac-card-primary">Primary</span>}<button className="ac-card-remove">Remove</button></div>
            ))}
            <button className="ac-row tappable" onClick={()=>setOpenSheet('card')}><span className="ac-add" style={{padding:0,border:'none'}}><AIco.plus />Add a card</span></button>
            <div className="ac-card-note"><AIco.lock /><span>You enter and manage your own card details. Heelar never stores or fills them for you.</span></div>
          </div>

          {/* 4 · Heelar+ */}
          <div className="ac-group">
            <div className="ac-group-l"><AIco.star style={{color:'var(--gold,#b8893a)'}} />Heelar+ membership</div>
            <div className="ac-plus">
              {noPlus ? (
                <div className="ac-plus-quiet"><span className="apq-star"><AIco.star /></span><div><div className="ac-plus-quiet-t">You’re on the free plan</div><div className="ac-plus-quiet-s">Heelar+ opens deeper practices &amp; content</div></div><span className="ac-plus-quiet-cta">See what’s in Heelar+</span></div>
              ) : (
                <>
                  <div className="ac-plus-card">
                    <span className="ac-plus-star"><AIco.star /></span>
                    <div className="ac-plus-info"><div className="ac-plus-tier">{a.plus.tier} · {a.plus.price}</div><div className="ac-plus-renew">{cancelling?'Active until':'Renews'} {a.plus.renews}</div></div>
                  </div>
                  {cancelling ? (
                    <>
                      <div className="ac-plus-ending"><AIco.info /><span>Your Heelar+ ends <strong>{a.plus.renews}</strong>. You’ll keep everything until then — nothing changes today.</span></div>
                      <button className="ac-plus-resume">Resume my membership</button>
                    </>
                  ) : (
                    <div className="ac-plus-actions"><button className="ac-plus-btn">Change plan</button><button className="ac-plus-btn ac-plus-cancel" onClick={()=>setOpenSheet('cancel')}>Cancel membership</button></div>
                  )}
                  <a className="ac-plus-link"><AIco.ext />What Heelar+ offers</a>
                </>
              )}
            </div>
          </div>

          {/* 2b · Login & security */}
          <div className="ac-group">
            <div className="ac-group-l"><AIco.lock />Login &amp; security</div>
            <div className="ac-row"><div className="ac-row-mid"><div className="ac-row-t">Email</div><div className="ac-row-s">{a.email}</div></div><button className="ac-edit" onClick={()=>setOpenSheet('email')}>Change</button></div>
            {sec.hasPassword ? (
              <button className="ac-row tappable" onClick={()=>setOpenSheet('password')}><span className="ac-row-mid"><span className="ac-row-t">Password</span><span className="ac-row-s">Last changed 2 months ago</span></span><span className="ac-row-arr"><AIco.arrR /></span></button>
            ) : (
              <div className="ac-row"><div className="ac-row-mid"><div className="ac-row-t">Password</div><div className="ac-row-s">You sign in with {sec.connected[0]} — no password set</div></div></div>
            )}
            <div className="ac-row"><div className="ac-row-mid"><div className="ac-row-t">Two-step sign-in</div><div className="ac-row-s">An extra code when you log in somewhere new</div></div><span onClick={()=>setOpenSheet('2fa')} style={{cursor:'pointer'}}><Toggle on={sec.twoFactor} /></span></div>
            <div className="ac-row"><div className="ac-row-mid"><div className="ac-row-t">Connected logins</div><div className="ac-row-s" style={{marginTop:6,display:'flex',gap:7}}>{sec.connected.map(c=><span key={c} className="ac-conn"><span className="acc-dot" />{c}</span>)}</div></div></div>
            <button className="ac-row tappable" onClick={()=>setOpenSheet('sessions')}><span className="ac-row-mid"><span className="ac-row-t">Active sessions</span><span className="ac-row-s">{sec.sessions} devices · sign out everywhere</span></span><span className="ac-row-arr"><AIco.arrR /></span></button>
          </div>

          {/* 5 · Privacy & data */}
          <div className="ac-group">
            <div className="ac-group-l"><AIco.shield />Privacy &amp; data</div>
            <button className="ac-row tappable" onClick={()=>setOpenSheet(refEmpty?'reflections-empty':'reflections')}>
              <span className="ac-row-mid"><span className="ac-row-t">What Heelar remembers</span><span className="ac-row-s">{refEmpty?'Your check-ins & reflections — nothing kept yet':`Your check-ins & reflections — ${a.reflections.count} kept · see or clear`}</span></span>
              <span className="ac-row-arr"><AIco.arrR /></span>
            </button>
            <button className="ac-row tappable" onClick={()=>setOpenSheet('privacy')}><span className="ac-row-mid"><span className="ac-row-t">Privacy controls</span><span className="ac-row-s">Who can see your profile &amp; activity</span></span><span className="ac-row-arr"><AIco.arrR /></span></button>
            <button className="ac-row tappable" onClick={()=>setOpenSheet('download')}><span className="ac-row-mid"><span className="ac-row-t">Download your data</span><span className="ac-row-s">{dataRequested?'Requested · a secure link is on its way':'A copy of everything Heelar holds'}</span></span>{dataRequested?<span className="ac-req-chip"><span className="ac-req-dot" />Requested</span>:<span className="ac-row-arr"><AIco.download /></span>}</button>
            <button className="ac-row tappable danger" onClick={()=>setOpenSheet('delete')}><span className="ac-row-mid"><span className="ac-row-t">Delete account</span><span className="ac-row-s">Permanently close your account &amp; data</span></span><span className="ac-row-arr"><AIco.arrR /></span></button>
          </div>

          {/* 5c · Region & preferences */}
          <div className="ac-group">
            <div className="ac-group-l"><AIco.globe />Region &amp; preferences</div>
            <button className="ac-row tappable ac-tz-row" onClick={()=>setOpenSheet('timezone')}><span className="ac-row-mid"><span className="ac-row-t">Timezone</span><span className="ac-row-s">{a.region.tz}</span>{a.region.tzDetected && <span className="ac-tz-flag"><AIco.info />Detected — bookings &amp; letters use this time</span>}</span><span className="ac-row-arr"><AIco.arrR /></span></button>
            <button className="ac-row tappable" onClick={()=>setOpenSheet('language')}><span className="ac-row-mid"><span className="ac-row-t">Language &amp; region</span><span className="ac-row-s">{a.region.language}</span></span><span className="ac-row-arr"><AIco.arrR /></span></button>
            <div className="ac-row"><div className="ac-row-mid"><div className="ac-row-t">App language</div><div className="ac-row-s">The app’s words — menus, buttons, and labels</div></div><span className="ac-applang">English<span className="ac-soon">More coming</span></span></div>
            <button className="ac-row tappable"><span className="ac-row-mid"><span className="ac-row-t">Languages you understand</span><span className="ac-row-s">Content you can follow — used to surface the right practitioners</span></span><span className="ac-row-val">English</span></button>
            <div className="ac-applang-note"><AIco.info />Two separate things: <strong>the app’s words</strong>, and <strong>the content you can follow</strong>.</div>
            {a.region.currencyLocked ? (
              <div className="ac-row"><div className="ac-row-mid"><div className="ac-row-t">Currency</div><div className="ac-row-s">Prices are shown in {a.region.currency} for now</div></div><span className="ac-row-locked"><AIco.lock />{a.region.currency}</span></div>
            ) : (
              <button className="ac-row tappable"><span className="ac-row-mid"><span className="ac-row-t">Currency</span></span><span className="ac-row-val">{a.region.currency}</span></button>
            )}
            <button className="ac-row tappable" onClick={()=>setOpenSheet('channel')}><span className="ac-row-mid"><span className="ac-row-t">How we reach you</span><span className="ac-row-s">Where notifications arrive</span></span><span className="ac-row-val">{a.region.channel}</span></button>
          </div>

          {/* 6 · Sign out */}
          <div className="ac-group"><button className="ac-signout"><AIco.out />Sign out</button></div>
        </div>
      </div>

      {openSheet && openSheet!=='reflections' && openSheet!=='reflections-empty' && (
        <DetailSheet which={openSheet} a={a} delStep={delStep} dataRequested={dataRequested} onClose={()=>setOpenSheet(null)} />
      )}
      {(openSheet==='reflections'||openSheet==='reflections-empty') && (
        <div className="ac-scrim" onClick={()=>setOpenSheet(null)}>
          <div className="ac-sheet" onClick={e=>e.stopPropagation()}>
            <div className="ac-sheet-head"><span className="ash-t">What Heelar remembers</span><button className="ash-x" onClick={()=>setOpenSheet(null)}><AIco.x /></button></div>
            <div className="ac-sheet-body">
              <div className="ac-mirror-line">Your arrival check-ins and reflections shape the <em>mirror</em> — the way Heelar reflects you back. It’s yours: see it, and clear it whenever you like.</div>
              {openSheet==='reflections-empty' ? (
                <div className="ac-mirror-empty">Nothing’s remembered yet. As you check in and reflect, it’ll gather here — and you can always clear it.</div>
              ) : (
                <>
                  <div className="ac-mirror-stat"><span className="ac-mirror-n">{a.reflections.count}</span><div><div className="ac-mirror-stat-t">reflections &amp; check-ins</div><div className="ac-mirror-stat-s">since {a.reflections.since} · e.g. “{a.reflections.sample}”</div></div></div>
                  <div className="ac-mirror-clear"><AIco.info /><span>Clearing is permanent. The mirror resets and starts fresh from your next check-in. Your journal entries are separate and stay.</span></div>
                </>
              )}
            </div>
            {openSheet==='reflections' && <div className="ac-sheet-foot"><button className="asf-ghost" onClick={()=>setOpenSheet(null)}>Keep</button><button className="asf-clear"><AIco.trash />Clear what’s remembered</button></div>}
          </div>
        </div>
      )}
    </div>
  );
}
Object.assign(window, { YouAccount });
