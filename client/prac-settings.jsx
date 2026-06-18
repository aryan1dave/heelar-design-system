/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · SETTINGS. 5 grouped sections, not 13 tabs.
// Account · Payouts & tax · Practice · Forms & credentials (links) · Notifications.
//   <PracSettings viewport section state dark />
// ════════════════════════════════════════════════════════════
const { useState: useSt } = React;
const GI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  arrow:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18l6-6-6-6"/></svg>,
  user:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>,
  bank:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 21h18"/></svg>,
  compass:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9.5"/><path d="M16.2 7.8l-2 5.4-5.4 2 2-5.4z"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5"/></svg>,
  bell:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>,
  shield:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg>,
  cert:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="M9 14.5L8 22l4-2 4 2-1-7.5"/></svg>,
  pin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  layout:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M3 9h18M9 21V9"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  lock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  people:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.4"/><path d="M3 20c.4-3.3 3-5 6-5s5.6 1.7 6 5"/><path d="M16 4.5a3.4 3.4 0 0 1 0 7M18 20c-.2-2-1-3.4-2.4-4.3"/></svg>,
  handover:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>,
  pause:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/></svg>,
  trash:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>,
  mail:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  star:(p)=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
};

// ════════════════════════════════════════════════════════════
// V7 · the practitioner exit overlay — deactivate (a rest) and delete
// (the obligations gate that opens as commitments resolve). Plus the
// email-change two-step. Centred card on web, bottom sheet on mobile.
// ════════════════════════════════════════════════════════════
function StudioExit({ view='choose', onClose }){
  const [v,setV]=useSt(view);            // choose | deactivate | delete | email
  const [done,setDone]=useSt(false);     // deactivate → resting confirmation
  const [g,setG]=useSt({});              // delete gate resolved rows
  const [phase,setPhase]=useSt('gate');  // delete: gate → bye
  const gateRows = [
    { id:'cohort', ic:'doc',  t:'Nervous-system basics · live cohort', s:'28 learners mid-way', act:'Begin arc resolution', doneS:'Arc closed · learners offered the recording' },
    { id:'circle', ic:'people', t:'The Monday grounding circle', s:'42 members', act:'Start the close flow', doneS:'Closed with care · members thanked' },
    { id:'cofac',  ic:'handover', t:'Cacao evening · co-facilitated with Lena', s:'Your leg of a shared workshop', act:'Hand over my leg', doneS:'Handed to Lena' },
  ];
  const resolvedN = gateRows.filter(r=>g[r.id]).length;
  const allDone = resolvedN===gateRows.length;

  let title, body, foot;
  if(v==='choose'){
    title='Leaving Heelar';
    body=(<div className="st-exit-choose">
      <button className="st-exit-opt" onClick={()=>setV('deactivate')}><span className="st-exit-opt-ic"><GI.pause /></span><div className="st-exit-opt-mid"><div className="st-exit-opt-t">Take a break</div><div className="st-exit-opt-s">Deactivate — your offerings rest, nothing’s lost, and you return any time.</div></div><GI.arrow className="st-exit-opt-arr" /></button>
      <button className="st-exit-opt danger" onClick={()=>setV('delete')}><span className="st-exit-opt-ic"><GI.trash /></span><div className="st-exit-opt-mid"><div className="st-exit-opt-t">Leave for good</div><div className="st-exit-opt-s">Delete permanently — we’ll walk you through resolving what’s still open first.</div></div><GI.arrow className="st-exit-opt-arr" /></button>
    </div>);
    foot=<button className="st-exit-btn ghost" onClick={onClose}>Not now</button>;
  } else if(v==='deactivate'){
    title='Take a break';
    if(done){
      body=(<div className="st-bye"><div className="st-bye-ic rest"><GI.pause /></div><h4>Your practice is resting</h4><p>Your offerings are off discovery and your profile shows a quiet “away” note. Everything waits exactly as you left it.</p><button className="st-reactivate"><GI.check />Reactivate — one tap</button></div>);
      foot=<button className="st-exit-btn ghost" onClick={onClose}>Done</button>;
    } else {
      body=(<>
        <div className="st-exit-lead">Deactivating rests your practice. You stay in good standing — and you’re one tap from back.</div>
        <div className="st-exit-cols">
          <div className="st-exit-col"><div className="st-exit-col-h stops"><GI.pause />While you’re away</div><ul><li>Nothing new sells — your offerings come off discovery</li><li>Your public profile rests, with a quiet “away” note — no broken links</li></ul></div>
          <div className="st-exit-col"><div className="st-exit-col-h cont"><GI.check />Carries on regardless</div><ul><li>Commitments you’ve made continue, per your resolution plan</li><li>Earnings settle Friday as normal — nothing is held</li></ul></div>
        </div>
        <div className="st-exit-door"><GI.info /><span>Come back any time — everything waits exactly as you left it. Reactivation is one tap.</span></div>
      </>);
      foot=(<><button className="st-exit-btn ghost" onClick={onClose}>Cancel</button><button className="st-exit-btn go" onClick={()=>setDone(true)}>Deactivate my practice</button></>);
    }
  } else if(v==='email'){
    title='Change email';
    body=(<>
      <div className="st-field"><label className="st-field-l">Current email</label><input className="st-input" defaultValue="aaron@okonkwo.studio" disabled /></div>
      <div className="st-field"><label className="st-field-l">New email</label><input className="st-input" type="email" placeholder="you@studio.com" /></div>
      <div className="st-twostep">
        <div className="st-twostep-t">Both addresses confirm — it’s how we keep your studio yours</div>
        <div className="st-twostep-row"><span className="st-twostep-n">1</span><span>We email your <strong>current</strong> address to check it’s really you.</span></div>
        <div className="st-twostep-row"><span className="st-twostep-n">2</span><span>We email the <strong>new</strong> address to verify you can reach it.</span></div>
        <div className="st-twostep-foot">The change takes effect only once both are answered. We’ll also notify the old address — so if it wasn’t you, you can stop it.</div>
      </div>
    </>);
    foot=(<><button className="st-exit-btn ghost" onClick={onClose}>Cancel</button><button className="st-exit-btn go green" onClick={onClose}>Send confirmations</button></>);
  } else { // delete
    title=phase==='bye'?'':'Leave for good';
    if(phase==='bye'){
      body=(<div className="st-bye"><div className="st-bye-star"><GI.star /></div><h4>Thank you for the work you held here</h4><p className="st-bye-lora">The people you sat with carry it on. The door stays open, should you ever wish to return.</p></div>);
      foot=<button className="st-exit-btn ghost" onClick={onClose}>Done</button>;
    } else {
      body=(<>
        <div className="st-exit-lead">Before your studio can close, a few living commitments need a clean ending. <strong>Deletion unlocks when these resolve.</strong></div>
        <div className="st-gate-bar"><span style={{width:`${resolvedN/gateRows.length*100}%`}} /></div>
        <div className="st-gate">
          {gateRows.map(r=>{ const I=GI[r.ic]; const ok=g[r.id]; return (
            <div className={"st-gate-row"+(ok?' done':'')} key={r.id}>
              <span className="st-gate-ic"><I /></span>
              <div className="st-gate-mid"><div className="st-gate-t">{r.t}</div><div className="st-gate-s">{ok?r.doneS:r.s}</div></div>
              {ok ? <span className="st-gate-done"><GI.check /></span> : <button className="st-gate-act" onClick={()=>setG(x=>({...x,[r.id]:true}))}>{r.act}</button>}
            </div>
          ); })}
        </div>
        <div className={"st-gate-status"+(allDone?' open':'')}>{allDone ? <><GI.check />The gate is open — you’re clear to close</> : `${resolvedN} of ${gateRows.length} resolved`}</div>
        {allDone && (
          <div className="st-final">
            <div className="st-final-h">Your final statement</div>
            <div className="st-final-row"><span>Settled to your bank</span><strong>£2,480.00</strong></div>
            <div className="st-final-row"><span>Clearing this Friday</span><strong>£320.00</strong></div>
            <div className="st-final-note">Paid out in full before your studio closes — nothing is left behind.</div>
          </div>
        )}
      </>);
      foot=(<><button className="st-exit-btn ghost" onClick={onClose}>Keep my studio</button><button className={"st-exit-btn go"+(allDone?'':' disabled')} onClick={()=>allDone&&setPhase('bye')}><GI.trash />Delete my studio</button></>);
    }
  }
  return (
    <div className="st-exit-scrim" onClick={onClose}>
      <div className="st-exit-sheet" onClick={e=>e.stopPropagation()}>
        <div className="st-exit-grip" />
        <div className="st-exit-head">{title && <div className="st-exit-title">{title}</div>}<button className="st-exit-x" onClick={onClose}><GI.x /></button></div>
        <div className="st-exit-body">{body}</div>
        <div className="st-exit-foot">{foot}</div>
      </div>
    </div>
  );
}

// insurance — the renewal loop, mirrored from the platform's 30/14/7 ladder
function InsuranceCard(){
  const ins = window.SET_INSURANCE;
  const [stage,setStage]=useSt(ins.daysLeft<=14?'lapsing':'ok'); // ok | lapsing | uploaded
  if(stage==='uploaded') return (
    <div className="st-payout-status ok" style={{marginBottom:14}}><span className="st-payout-ic"><GI.check /></span><div className="st-payout-mid"><div className="st-payout-t">Renewal received — being verified</div><div className="st-payout-s">Your cover continues uninterrupted while Heelar verifies the new certificate — usually within a day. Nothing pauses.</div></div></div>
  );
  if(stage==='lapsing') return (
    <div className="st-payout-status action" style={{marginBottom:14}}><span className="st-payout-ic"><GI.shield /></span><div className="st-payout-mid"><div className="st-payout-t">Your liability insurance lapses in {ins.daysLeft} days</div><div className="st-payout-s">{ins.provider} · {ins.policy} · expires {ins.expiry}. Upload the renewal and nothing pauses — if it lapses, new bookings pause until cover returns (existing clients are unaffected).</div></div><button className="st-payout-cta" style={{background:'var(--amber)'}} onClick={()=>setStage('uploaded')}>Upload renewal</button></div>
  );
  return (
    <div className="st-payout-status ok" style={{marginBottom:14}}><span className="st-payout-ic"><GI.shield /></span><div className="st-payout-mid"><div className="st-payout-t">Liability insurance · verified</div><div className="st-payout-s">{ins.provider} · covers {ins.covers.toLowerCase()} · renews {ins.expiry}. We’ll nudge you 30, 14 and 7 days before it lapses.</div></div></div>
  );
}

function Section({ id, state, isWeb, onExit, dataReq, onExport }){
  const S = window.SET_CONNECT;  const [notifs,setNotifs]=useSt(window.SET_NOTIFS);
  const [cnotifs,setCnotifs]=useSt(window.SET_CLIENT_NOTIFS.map(n=>n.on));
  const [policy,setPolicy]=useSt('48h');
  const tog=(idx,col)=>setNotifs(n=>n.map((x,i)=>i===idx?{...x,[col]:!x[col]}:x));

  if(id==='account') return (<>
    <h2 className="st-sec-title">Account & you</h2>
    <div className="st-sec-sub">Who you are on Heelar, and how you sign in.</div>
    <div className="st-card">
      <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Email</div><div className="st-row-v">aaron@okonkwo.studio</div></div><button className="st-row-edit" onClick={()=>onExit&&onExit('email')}>Change</button></div>
      <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Password</div><div className="st-row-v">Last changed 3 months ago</div></div><button className="st-row-edit">Change</button></div>
      <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Two-factor</div><div className="st-row-v">Off · add a layer of safety</div></div><button className="st-row-edit">Set up</button></div>
      <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Your handle</div><div className="st-row-v">heelar.com/aaron-okonkwo</div></div><button className="st-row-edit">Edit</button></div>
      <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Timezone</div><div className="st-row-v">Europe/London (GMT+1)</div></div><button className="st-row-edit">Change</button></div>
      <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Language</div><div className="st-row-v">English</div></div><button className="st-row-edit">Change</button></div>
    </div>
    <div className="st-danger" style={{background:'var(--bg-subtle)',borderColor:'var(--border-soft)'}}>
      <div className="st-danger-t">Your data</div>
      <div className="st-danger-s">It’s yours to take, any time. Export your profile, content, client relationships, reviews, analytics — or everything at once, as JSON, CSV, or a ZIP.</div>
      {dataReq
        ? <div className="st-export-chip"><span className="st-export-dot" />Requested · a secure link arrives by email within days</div>
        : <button className="st-danger-btn" style={{color:'var(--royale-green)',borderColor:'color-mix(in srgb,var(--royale-green) 30%,transparent)'}} onClick={()=>onExport&&onExport()}>Export your data</button>}
    </div>
    <div className="st-danger">
      <div className="st-danger-t">Leaving Heelar</div>
      <div className="st-danger-s">You can deactivate to take a break — your offerings hide, nothing’s lost, and you can return any time. Deleting is permanent: your profile, content, and records are removed. Past clients’ receipts and signed consents are retained as legally required.</div>
      <button className="st-danger-btn" onClick={()=>onExit&&onExit('choose')}>Deactivate or delete account</button>
    </div>
  </>);

  if(id==='payouts'){
    const st = state==='payout-none'?'setup':state==='payout-action'?'action':'ok';
    return (<>
      <h2 className="st-sec-title">Payouts & tax</h2>
      <div className="st-sec-sub">How you’re paid for the work you hold. Handled securely with Stripe.</div>
      {st==='setup' && <div className="st-payout-status setup"><span className="st-payout-ic"><GI.bank /></span><div className="st-payout-mid"><div className="st-payout-t">Set up payouts to get paid</div><div className="st-payout-s">Connect your bank with Stripe — about 3 minutes. You can keep building meanwhile; you just can’t receive money until this is done.</div></div><button className="st-payout-cta">Set up</button></div>}
      {st==='action' && <div className="st-payout-status action"><span className="st-payout-ic"><GI.info /></span><div className="st-payout-mid"><div className="st-payout-t">Stripe needs one more thing</div><div className="st-payout-s">Verify your identity to keep payouts flowing. It only takes a moment — your money is safe in the meantime.</div></div><button className="st-payout-cta" style={{background:'var(--amber)'}}>Verify now</button></div>}
      {st==='ok' && <div className="st-payout-status ok"><span className="st-payout-ic"><GI.check /></span><div className="st-payout-mid"><div className="st-payout-t">Payouts active</div><div className="st-payout-s">Paid weekly on Fridays to {S.bank}. Everything’s in order.</div></div></div>}
      {st==='ok' && <>
        <div className="st-statusgrid">
          <div className="st-statpill"><span className="st-statpill-dot on" /><span className="st-statpill-l">Charges enabled</span></div>
          <div className="st-statpill"><span className="st-statpill-dot on" /><span className="st-statpill-l">Payouts enabled</span></div>
        </div>
        <div className="st-card">
          <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Bank account</div><div className="st-row-v">{S.bank}</div></div><button className="st-row-edit">Manage</button></div>
          <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Tax ID</div><div className="st-row-v">{S.taxId} · {S.country}</div></div><button className="st-row-edit">Update</button></div>
          <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Currency</div><div className="st-row-v">{S.currency}</div></div></div>
          <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Payout schedule</div><div className="st-row-v">{S.schedule}</div></div></div>
        </div>
        <div className="st-secure"><GI.lock />Bank details are held by Stripe, never stored on Heelar.</div>
        <details className="st-advanced">
          <summary>Advanced</summary>
          <div className="st-advanced-body">Switching the country your account is registered in means <strong>resetting your Stripe connection</strong> and re-verifying from scratch. Only do this if you’ve actually moved.<br/><button className="st-reset-btn">Reset Stripe connection</button></div>
        </details>
      </>}
    </>);
  }

  if(id==='practice') return (<>
    <h2 className="st-sec-title">Practice</h2>
    <div className="st-sec-sub">The rules and places that hold your work — the same across every offering.</div>
    <div className="st-card-lbl">Cancellation & refund policy</div>
    <div className="st-card"><div className="st-row" style={{borderBottom:0,display:'block'}}>
      <div className="st-row-l" style={{marginBottom:4}}>Free cancellation up to</div>
      <div className="st-row-v" style={{marginBottom:10}}>One policy, applied to everything you offer — clear and the same for everyone.</div>
      <div className="st-policy-seg">{['24h','48h','1 week'].map(p=><button key={p} className={policy===p?'on':''} onClick={()=>setPolicy(p)}>{p} before</button>)}</div>
      <div className="st-row-v" style={{marginTop:12}}>Within that window: full refund. Inside {policy}: 50%. No-shows: no refund. Plain, honest, shown to clients before they book.</div>
    </div></div>
    <div className="st-card-lbl">Booking rules</div>
    <div className="st-card">
      <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Booking window</div><div className="st-row-v">Clients can book up to 2 months ahead</div></div><button className="st-row-edit">Edit</button></div>
      <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Default capacity</div><div className="st-row-v">20 · for new group offerings</div></div><button className="st-row-edit">Edit</button></div>
      <div className="st-row"><div className="st-row-mid"><div className="st-row-l">Reschedules</div><div className="st-row-v">Clients may reschedule once, up to 24h before</div></div><button className="st-row-edit">Edit</button></div>
    </div>
    <div className="st-card-lbl">In-person venues</div>
    <div className="st-card">
      {window.SET_VENUES.map(v=>(<div className="st-venue" key={v.id}><span className="st-venue-ic"><GI.pin /></span><div className="st-venue-mid"><div className="st-venue-n">{v.name}</div><div className="st-venue-a">{v.address} · {v.town} · {v.country}</div><div className="st-venue-note">{v.note}</div></div><button className="st-venue-edit">Edit</button></div>))}
      <button className="st-add-row"><GI.plus />Add a venue</button>
    </div>
  </>);

  if(id==='forms') return (<>
    <h2 className="st-sec-title">Forms & credentials</h2>
    <div className="st-sec-sub">The tools you tend elsewhere — gathered here so they’re easy to find.</div>
    <InsuranceCard />
    {window.SET_LINKS.map(l=>{ const I = l.id==='certs'?GI.cert:l.id==='credentials'?GI.shield:l.id==='ctpl'?GI.layout:GI.doc;
      return (
      <div className="st-link" key={l.id} onClick={()=>l.tab&&window.__navPrac&&window.__navPrac(l.tab)}>
        <span className="st-link-ic"><I /></span>
        <div className="st-link-mid"><div className="st-link-t">{l.label}{l.badge && <span className="st-link-badge">{l.badge}</span>}</div><div className="st-link-d">{l.desc}</div></div>
        <span className="st-link-count">{l.count}</span><span className="st-grouprow-arr"><GI.arrow /></span>
      </div>
    ); })}
    <div className="st-secure" style={{marginTop:10}}><GI.info />“Certificates you issue” are for the people you teach. “Your credentials” are your own qualifications, verified by Heelar — kept separate, on purpose.</div>
  </>);

  if(id==='notifications') return (<>
    <h2 className="st-sec-title">Notifications</h2>
    <div className="st-sec-sub">What reaches you, and what Heelar sends on your behalf. Nothing noisy.</div>
    <div className="st-card-lbl">What reaches you</div>
    <div className="st-card">
      <div className="st-notif-head"><span style={{flex:1}} /><span className="cols"><span>Email</span><span>Push</span></span></div>
      {notifs.map((n,i)=>(
        <div className="st-notif-row" key={n.id}>
          <div className="st-row-mid"><div className="st-row-l">{n.title}</div><div className="st-row-v">{n.desc}</div></div>
          <div className="st-notif-cols"><span className={"st-toggle"+(n.email?' on':'')} onClick={()=>tog(i,'email')} /><span className={"st-toggle"+(n.push?' on':'')} onClick={()=>tog(i,'push')} /></div>
        </div>
      ))}
    </div>
    <div className="st-card-lbl">What Heelar sends your clients</div>
    <div className="st-card">
      {window.SET_CLIENT_NOTIFS.map((n,i)=>(
        <div className="st-notif-row" key={n.id}>
          <div className="st-row-mid"><div className="st-row-l">{n.title}</div><div className="st-row-v">{n.desc}</div></div>
          <span className={"st-toggle"+(cnotifs[i]?' on':'')} onClick={()=>setCnotifs(c=>c.map((x,j)=>j===i?!x:x))} />
        </div>
      ))}
    </div>
    <div className="st-secure"><GI.info />Reminders quietly cut no-shows — a kindness to both of you. Turn any off if it feels like too much.</div>
  </>);
  return null;
}

function PracSettings({ viewport='web', section='account', state='ready', exit=null, dataRequested=false, dark=false }){
  const isWeb = viewport==='web';
  const [sec,setSec]=useSt(section);
  const [mobIn,setMobIn]=useSt(section!=='account' ? section : null);
  const [exitV,setExitV]=useSt(exit);
  const [dataReq,setDataReq]=useSt(dataRequested);

  if(isWeb) return (
    <div className={"st web"+(dark?' dark':'')}>
      <div className="st-wrap">
        <div className="st-head"><div className="st-eye"><span className="dot" />Your studio</div><h1 className="st-h">Settings</h1></div>
        <div className="st-pills">{window.SET_SECTIONS.map(s=>{ const I=GI[s.ico];return <button key={s.id} className={sec===s.id?'on':''} onClick={()=>setSec(s.id)}><I />{s.label}</button>; })}</div>
        <div className="st-pillbody"><Section id={sec} state={state} isWeb onExit={setExitV} dataReq={dataReq} onExport={()=>setDataReq(true)} /></div>
      </div>
      {exitV && <StudioExit view={exitV} onClose={()=>setExitV(null)} />}
    </div>
  );

  // mobile: grouped list → into a section
  return (
    <div className={"st mobile"+(dark?' dark':'')}>
      <div className="st-wrap">
        {mobIn ? (<>
          <button className="st-back" onClick={()=>setMobIn(null)}><GI.back />Settings</button>
          <Section id={mobIn} state={state} isWeb={false} onExit={setExitV} dataReq={dataReq} onExport={()=>setDataReq(true)} />
        </>) : (<>
          <div className="st-head"><div className="st-eye"><span className="dot" />Your studio</div><h1 className="st-h">Settings</h1></div>
          <div className="st-grouplist">{window.SET_SECTIONS.map(s=>{ const I=GI[s.ico];return (
            <button className="st-grouprow" key={s.id} onClick={()=>setMobIn(s.id)}><span className="st-grouprow-ic"><I /></span><div className="st-grouprow-mid"><div className="st-grouprow-t">{s.label}</div><div className="st-grouprow-d">{s.desc}</div></div><span className="st-grouprow-arr"><GI.arrow /></span></button>
          ); })}</div>
        </>)}
      </div>
      {exitV && <StudioExit view={exitV} onClose={()=>setExitV(null)} />}
    </div>
  );
}
window.PracSettings = PracSettings;
