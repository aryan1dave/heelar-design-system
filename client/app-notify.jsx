/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Notifications (app-only). Trusted, not nagging.
// Lock-screen feed of transactional/expected messages only (session,
// message, circle, booking, order, reschedule) + actionable buttons &
// quick reply. PermissionPrimer (soft-ask after first booking).
// NotifySettings — 'how we reach you', granular per-category, the one
// opt-in daily 'arrive' invitation, night silence. ForbiddenStudy —
// what Heelar will never send. NightHeld + AllOff (app still works).
// Voice: warm, spare, lowercase-leaning, names the human, no emoji.
// ════════════════════════════════════════════════════════════
const { useState: useNtS } = React;

const STAR_O = "M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z";
const STAR_I = "M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z";
const NStar = ({ cut=true }) => <svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true"><path d={STAR_O} fill="currentColor" />{cut && <path d={STAR_I} fill="var(--star-inner,#fff)" />}</svg>;

const Ni = {
  battery:()=><svg viewBox="0 0 26 13" style={{height:11}}><rect x="0.5" y="0.5" width="21" height="12" rx="3" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="16" height="9" rx="1.5" fill="currentColor"/><rect x="23" y="4" width="1.6" height="5" rx="1" fill="currentColor" opacity=".5"/></svg>,
  wifi:()=><svg viewBox="0 0 18 13" style={{height:11}} fill="currentColor"><path d="M9 11.5 4.7 7.2A6 6 0 0 1 9 5.4a6 6 0 0 1 4.3 1.8L9 11.5Z"/><path d="M9 11.5 1.5 4A10.5 10.5 0 0 1 9 1a10.5 10.5 0 0 1 7.5 3L9 11.5Z" opacity=".45"/></svg>,
  cell:()=><svg viewBox="0 0 20 12" style={{height:11}} fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="5" y="4.5" width="3" height="7.5" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity=".4"/></svg>,
  flash:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>,
  camera:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/></svg>,
  send:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h13M12 5l7 7-7 7"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  bellOff:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M13.7 21a2 2 0 0 1-3.4 0M18 8a6 6 0 0 0-9.3-5M6 8c0 7-3 9-3 9h13M1 1l22 22"/></svg>,
  msg:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4L3 21l1.1-3.6A8.4 8.4 0 1 1 21 11.5z"/></svg>,
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c.4-3.3 2.9-5 6-5s5.6 1.7 6 5"/><path d="M16 5.2A3.2 3.2 0 0 1 18 11M18.5 20c-.2-2-1-3.4-2.3-4.3"/></svg>,
  truck:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  moon:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 14c1.5-1.5 3-3.3 3-5.5A4.5 4.5 0 0 0 12 5 4.5 4.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7z"/></svg>,
  sun:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>,
};

const WALL = 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&h=1900&fit=crop';
const WALL_NIGHT = 'https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=900&h=1900&fit=crop';

function LockStatus({ light=true }){
  return (
    <div className="nt-lock-status" style={{color: light?'#fff':'#1a1710'}}>
      <span className="t">9:41</span>
      <span className="r"><Ni.cell /><Ni.wifi /><Ni.battery /></span>
    </div>
  );
}

// ── one lock-screen notification (frosted card) ──
function NCard({ app='Heelar', time, title, text, attach, actions, reply, stack }){
  return (
    <div className={"nt-card"+(stack?' nt-stack':'')}>
      <div className="nt-card-main">
        <span className="nt-app-ico"><span className="s"><NStar /></span></span>
        <div className="nt-card-body">
          <div className="nt-card-top"><span className="nt-card-app">{app}</span><span className="nt-card-time">{time}</span></div>
          {title && <div className="nt-card-title">{title}</div>}
          {text && <div className="nt-card-text">{text}</div>}
        </div>
        {attach && <span className="nt-card-attach"><img src={attach} alt="" /></span>}
      </div>
      {actions && (
        <div className="nt-card-actions">
          {actions.map((a,i)=><button key={i} className={"nt-action"+(a.primary?' primary':'')+(a.muted?' muted':'')}>{a.label}</button>)}
        </div>
      )}
      {reply && (
        <div className="nt-reply">
          <span className="nt-reply-field">reply to {reply}…</span>
          <span className="nt-reply-send"><Ni.send /></span>
        </div>
      )}
    </div>
  );
}

// ════ LOCK SCREEN — the trusted, transactional set ════
function LockScreen({ variant='set' }){
  const night = variant==='night';
  return (
    <div className="nt">
      <div className="nt-lock" style={{backgroundImage:`url(${night?WALL_NIGHT:WALL})`}}>
        <LockStatus />
        <div className="nt-lock-clock">
          <div className="nt-lock-date">{night ? 'Tuesday, 11 March' : 'Tuesday, 11 March'}</div>
          <div className="nt-lock-time">{night ? '11:48' : '9:41'}</div>
        </div>

        {night ? (
          <div className="nt-lock-feed" style={{justifyContent:'flex-end'}}>
            <div className="nt-held-note"><Ni.moon /><span>Quiet hours · 1 reminder held until morning. Heelar won’t wake you — your session note will be here at 8.</span></div>
          </div>
        ) : variant==='message' ? (
          <div className="nt-lock-feed">
            <NCard app="Heelar · Messages" time="now" title="Marcus replied" text={<>“that’s a really natural question — let’s slow down with it when we meet. no rush before then.”</>} reply="Marcus" />
          </div>
        ) : variant==='reschedule' ? (
          <div className="nt-lock-feed">
            <NCard time="9m ago" title="Luna needs to move your session" text={<>something came up on her side — she’s sorry. here are three nearby times that still work.</>}
              actions={[{label:'see options', primary:true},{label:'later', muted:true}]} />
          </div>
        ) : variant==='session' ? (
          <div className="nt-lock-feed">
            <NCard time="now" title="your session starts in 15 minutes" text={<>with <b>Luna</b> · somatic unwinding. your room is ready when you are.</>}
              actions={[{label:'join', primary:true},{label:'reschedule'}]} />
          </div>
        ) : (
          // the full trusted set — what a real day of Heelar looks like
          <div className="nt-lock-feed">
            <NCard time="now" title="your session starts in 15 minutes" text={<>with <b>Luna</b> · somatic unwinding. your room is ready.</>}
              actions={[{label:'join', primary:true},{label:'reschedule'}]} />
            <NCard app="Heelar · Messages" time="20m ago" title="Marcus replied" text="“that’s a natural question — let’s slow down with it when we meet.”" reply="Marcus" />
            <NCard time="2h ago" title="your circle gathers tonight at 7" text={<>“tending the tender” with <b>Aïsha</b> · 9 of you. clocks changed this week — 7pm is still right for you.</>}
              actions={[{label:'add to calendar', primary:true},{label:'view circle'}]} />
            <NCard time="this morning" title="Luna accepted your journey application" text={<>you’re in. <b>the slow return</b> begins next week — she’s left you a note.</>} />
            <NCard time="yesterday" title="your order is out for delivery" text={<>the amethyst arrives today. <b>14-day returns</b>, always.</>} attach="https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=200&h=200&fit=crop" />
          </div>
        )}

        {!night && (
          <div className="nt-lock-foot">
            <span className="fb"><Ni.flash /></span>
            <span className="nt-lock-grip" />
            <span className="fb"><Ni.camera /></span>
          </div>
        )}
      </div>
    </div>
  );
}

// ════ PERMISSION PRIMER — soft-ask after first booking ════
function PermissionPrimer({ stage='primer' }){
  return (
    <div className="nt">
      <div className="nt-panel">
        <div className="nt-panel-status"><span className="t">9:41</span><span className="r" style={{display:'flex',gap:6,alignItems:'center'}}><Ni.cell /><Ni.wifi /><Ni.battery /></span></div>
        <div className="nt-primer-ctx">
          <div className="nt-primer-confirm">
            <span className="ic"><Ni.check /></span>
            <span className="t"><b>You’re booked with Luna</b><span>Thursday, 5:00pm · somatic unwinding</span></span>
          </div>
        </div>
        <div className="nt-primer-card">
          <div className="nt-primer-inner">
            <div className="nt-primer-star"><NStar /></div>
            <div className="nt-primer-h">Want a gentle reminder <em>before your session?</em></div>
            <div className="nt-primer-p">We’ll only ever send what you’d actually want — and nothing you wouldn’t.</div>
            <div className="nt-primer-list">
              <div className="nt-primer-li"><Ni.clock /><span>A nudge an hour and 15 minutes before, so it never slips by.</span></div>
              <div className="nt-primer-li"><Ni.msg /><span>When Luna or Marcus replies to you.</span></div>
              <div className="nt-primer-li"><Ni.heart /><span><span>No streaks, no “we miss you,” no guilt. <em>Ever.</em></span></span></div>
            </div>
            <div className="nt-primer-actions">
              <button className="nt-cta">Yes, remind me<Ni.arrR /></button>
              <button className="nt-textbtn">Not now</button>
            </div>
            <div className="nt-primer-foot">You can change exactly what we send any time in You → How we reach you.</div>
          </div>
        </div>
        <div style={{height:20}} />
      </div>
      {stage==='system' && (
        <div className="nt-sysprompt">
          <div className="nt-sysprompt-box">
            <div className="nt-sysprompt-body"><b>“Heelar” Would Like to Send Notifications</b><span>Notifications may include alerts, sounds, and icon badges. These can be configured in Settings.</span></div>
            <div className="nt-sysprompt-actions"><button>Don’t Allow</button><button className="bold">Allow</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

// ════ SETTINGS — 'how we reach you' (granular) ════
function NotifySettings(){
  const [on, setOn] = useNtS({ session:true, messages:true, circle:true, bookings:true, orders:true, invite:false });
  const t = k => setOn(s=>({...s,[k]:!s[k]}));
  const Row = ({ k, icon, title, sub, tag }) => (
    <div className="nt-set-row">
      <span className="nt-set-ico">{icon}</span>
      <span className="nt-set-row-t"><b>{title}</b><span>{sub}</span>{tag && <span className="nt-set-tag">{tag}</span>}</span>
      <button className={"nt-switch"+(on[k]?' on':'')} onClick={()=>t(k)}><span className="k" /></button>
    </div>
  );
  return (
    <div className="nt">
      <div className="nt-panel">
        <div className="nt-panel-status"><span className="t">9:41</span><span className="r" style={{display:'flex',gap:6,alignItems:'center'}}><Ni.cell /><Ni.wifi /><Ni.battery /></span></div>
        <div className="nt-scroll">
          <div className="nt-set-head">
            <div className="nt-set-eye">You · How we reach you</div>
            <div className="nt-set-h">How we reach you</div>
            <div className="nt-set-intro">Choose exactly what reaches your lock screen. Each is separate — keep your session reminders and silence everything else, if you like.</div>
          </div>

          <div className="nt-set-group">
            <div className="nt-set-grouplbl">The things you’re waiting for</div>
            <div className="nt-set-rows">
              <Row k="session" icon={<Ni.clock />} title="Session reminders" sub="An hour and 15 minutes before you meet" tag={<><Ni.shield style={{width:11,height:11}} />Always useful</>} />
              <Row k="messages" icon={<Ni.msg />} title="Messages from practitioners" sub="When Luna, Marcus or others reply" />
              <Row k="circle" icon={<Ni.users />} title="Circle &amp; live gatherings" sub="When a circle you’ve joined is about to gather" />
              <Row k="bookings" icon={<Ni.cal />} title="Bookings &amp; changes" sub="Accepted applications, confirmed seats, reschedules" />
              <Row k="orders" icon={<Ni.truck />} title="Bazaar orders" sub="Shipped, out for delivery, refunded" />
            </div>
          </div>

          <div className="nt-set-group">
            <div className="nt-set-grouplbl">A gentle invitation — only if you want it</div>
            <div className="nt-invite">
              <div className="nt-invite-row">
                <span className="nt-set-ico"><Ni.sun /></span>
                <span className="nt-set-row-t"><b>A moment to arrive</b><span>One quiet invitation a day, at a time you choose. Off unless you turn it on — never a nag.</span></span>
                <button className={"nt-switch"+(on.invite?' on':'')} onClick={()=>t('invite')}><span className="k" /></button>
              </div>
              {on.invite && (
                <div className="nt-invite-sub">
                  <span className="l">Sent at</span>
                  <span className="nt-invite-time"><Ni.clock />8:00am</span>
                </div>
              )}
            </div>
            <div className="nt-set-note"><Ni.heart /><span>This is the only message we send that you didn’t ask for by booking or buying — and it’s yours to set or silence. We’ll never send streaks, win-backs, or “we miss you.”</span></div>
          </div>

          <div className="nt-set-group">
            <div className="nt-set-grouplbl">Quiet by default</div>
            <div className="nt-set-rows">
              <div className="nt-quiet-line"><Ni.moon /><span>Nothing is delivered during your sleep hours — held gently until morning.</span></div>
              <div className="nt-quiet-line" style={{borderTop:'1px solid var(--sand-200)'}}><Ni.bellOff /><span>We honour Focus and Do Not Disturb, always.</span></div>
            </div>
          </div>
          <div style={{height:26}} />
        </div>
      </div>
    </div>
  );
}

// ════ FORBIDDEN STUDY — what Heelar will never send ════
function ForbiddenStudy(){
  const fakes = [
    { t:"we miss you! come back and breathe 🌿", tag:'win-back' },
    { t:"don’t break your 7-day streak!", tag:'streak guilt' },
    { t:"you haven’t practised in 4 days…", tag:'shame nudge' },
    { t:"⚡ 2 spots left — book now!", tag:'fake urgency' },
    { t:"flash sale on crystals — today only!", tag:'promo-as-utility' },
    { t:"your daily wellness check-in is waiting", tag:'engagement bait' },
  ];
  return (
    <div className="nt">
      <div className="nt-panel">
        <div className="nt-panel-status"><span className="t">9:41</span><span className="r" style={{display:'flex',gap:6,alignItems:'center'}}><Ni.cell /><Ni.wifi /><Ni.battery /></span></div>
        <div className="nt-scroll">
          <div className="nt-never">
            <div className="nt-never-h">What Heelar will <em>never</em> send</div>
            <div className="nt-never-sub">The lock screen is the one place every wellness app abuses. It’s where our no-pressure promise is kept — so these never come from us.</div>
            <div className="nt-never-list">
              {fakes.map((f,i)=>(
                <div key={i} className="nt-never-item">
                  <span className="nt-never-x"><Ni.x /></span>
                  <span className="nt-never-fake">{f.t}</span>
                  <span className="nt-never-tag">{f.tag}</span>
                </div>
              ))}
            </div>
            <div className="nt-never-foot"><Ni.shield /><div className="t"><b>If we didn’t earn it, we don’t send it.</b><span>Almost everything we send is something you set in motion — a session, a message, an order. The lock screen is a privilege, not a growth lever.</span></div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════ ALL OFF — the app still works fully ════
function AllOff(){
  return (
    <div className="nt">
      <div className="nt-panel">
        <div className="nt-panel-status"><span className="t">9:41</span><span className="r" style={{display:'flex',gap:6,alignItems:'center'}}><Ni.cell /><Ni.wifi /><Ni.battery /></span></div>
        <div className="nt-scroll">
          <div className="nt-alloff">
            <div className="nt-alloff-mark"><Ni.bellOff /></div>
            <div className="nt-alloff-h">Notifications are off</div>
            <div className="nt-alloff-p">That’s completely fine. Heelar works exactly the same — nothing is gated behind letting us reach you.</div>
            <div className="nt-alloff-card">
              <b>What still works</b>
              <p>Your sessions, messages, circles and orders are all here whenever you open the app. We’ll show what’s coming up on Today, and your room is always ready a few minutes early. You just won’t get a lock-screen nudge — and we won’t pester you to turn them on.</p>
            </div>
            <div style={{height:14}} />
            <button className="nt-textbtn" style={{color:'var(--royale-green)'}}>Turn on only session reminders</button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { LockScreen, PermissionPrimer, NotifySettings, ForbiddenStudy, AllOff });
