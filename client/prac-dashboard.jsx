/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner Dashboard. Leading-first, evidenced, calm.
// Order: today (now/next + join) · needs you · share today (§7) ·
// this week (money) · reflections + new client · quick create.
// props: viewport=mobile|web · empty (no sessions today) · dark
// ════════════════════════════════════════════════════════════
const PDI = {
  video:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 10l5-3v10l-5-3v-4zM3 6h12v12H3z"/></svg>,
  inperson:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  arrow:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7L12 2.4z"/></svg>,
  starMotif:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7L12 2.4z"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1121 11.5z"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>,
  pen:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
  quote:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 7h4v6c0 2-1.5 3.5-4 4v-2c1-.4 1.6-1 1.7-2H7V7zm8 0h4v6c0 2-1.5 3.5-4 4v-2c1-.4 1.6-1 1.7-2H15V7z"/></svg>,
  image:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5L5 20"/></svg>,
  spark:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/></svg>,
  reply:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 17l-5-5 5-5M4 12h11a5 5 0 015 5v1"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2l-1.8 1.7-1.8-1.7a5 5 0 00-7 7.2l8.8 8.4 8.8-8.4a5 5 0 000-7z"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  sprout:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21v-7M12 14c0-3 2-5 5-5 0 3-2 5-5 5zM12 14c0-3-2-5-5-5 0 3 2 5 5 5z"/></svg>,
};
const ShareIco = ({n,...p}) => ({pen:PDI.pen,quote:PDI.quote,image:PDI.image,spark:PDI.spark}[n]||PDI.pen)(p);
const { useState: usePd, useEffect: usePdFx, useRef: usePdRef } = React;

// live countdown from a "HH:MM" today-time → calm relative string + join window
function useCountdown(hhmm){
  const target = usePdRef(null);
  if(target.current===null && hhmm){ const [h,m]=hhmm.split(':').map(Number); const d=new Date(); d.setHours(h,m,0,0); target.current=d; }
  const calc = () => {
    if(!target.current) return { label:'', mins:Infinity };
    const mins = Math.round((target.current - new Date())/60000);
    if(mins<=0 && mins>-60) return { label:'starting now', mins:0 };
    if(mins<=-60) return { label:'in session', mins:-999 };
    const h=Math.floor(mins/60), mm=mins%60;
    return { label:'in '+(h?h+'h ':'')+(mm||!h?mm+'m':''), mins };
  };
  const [v,setV] = usePd(calc);
  usePdFx(()=>{ const id=setInterval(()=>setV(calc()), 20000); return ()=>clearInterval(id); }, []);
  return v;
}

// a calm per-block error/retry (partial-failure posture)
function PdBlockError({ label, onRetry }){
  return (
    <div className="pd-block-err">
      <span>Couldn’t load {label} just now.</span>
      <button onClick={onRetry}>Retry</button>
    </div>
  );
}

function PracDashboard({ viewport='mobile', empty=false, dark=false, brandNew=false, loading=false, failBlock=null }){
  const { PRAC, TODAY_NEXT, TODAY_LATER, KPIS, ALERTS, ACTIVITY, WEEK, WEEK_MAX, WEEK_TOTAL, SHARE_KINDS } = window;
  const isWeb = viewport==='web';
  const noSessions = empty || brandNew;
  const totalToday = noSessions ? 0 : (1 + TODAY_LATER.length);
  const cur = KPIS.currency;
  const cd = useCountdown(noSessions ? null : TODAY_NEXT.time);
  const joinOpen = cd.mins <= 10;
  const [shareGone, setShareGone] = usePd(false);
  const [moneyFailed, setMoneyFailed] = usePd(failBlock==='money');
  usePdFx(()=>{ setMoneyFailed(failBlock==='money'); }, [failBlock]);
  const alerts = brandNew ? { pendingRequests:[], unreadMessages:[], intakeToReview:[] } : ALERTS;
  const activity = brandNew ? [] : ACTIVITY;
  const money = brandNew ? { ...KPIS, earnings_today:0, earnings_mtd:0, sessions_completed_mtd:0, next_payout:0, next_payout_date:null } : KPIS;
  const week = brandNew ? WEEK.map(d=>({...d,count:0})) : WEEK;
  const weekMax = brandNew ? 1 : WEEK_MAX;
  const weekTotal = brandNew ? 0 : WEEK_TOTAL;
  const openCreate = () => { if(window.__pdCreate) window.__pdCreate(); };

  const NowCard = () => noSessions ? (
    <div className="pd-empty">
      <div className="pd-empty-star"><window.NorthStar outer="var(--accent-session)" cut="var(--bg-surface)" /></div>
      <div className="pd-empty-h">No sessions today</div>
      <p className="pd-empty-p">A clear day. A good moment to create something, or tend your profile — only if you’d like to.</p>
    </div>
  ) : (
    <div className="pd-now">
      <div className="pd-now-star"><window.NorthStar outer="var(--accent-session)" /></div>
      <div className="pd-now-body">
        <div className="pd-now-top">
          <span className="pd-now-flag"><span className="lblink" />Up next</span>
          <span className="pd-now-count"><PDI.clock style={{width:13,height:13,verticalAlign:-2,marginRight:5}} />{cd.label}</span>
        </div>
        <div className="pd-now-row">
          <img className="pd-now-av" src={TODAY_NEXT.clientAv} alt="" />
          <div className="pd-now-info">
            <div className="pd-now-name">{TODAY_NEXT.name}</div>
            <div className="pd-now-meta">
              <span className="pd-now-time">{TODAY_NEXT.time}–{TODAY_NEXT.ends}</span>
              <span>· with {TODAY_NEXT.client}</span>
              <span>· {TODAY_NEXT.mode==='video'?<><PDI.video />Online</>:<><PDI.inperson />In person</>}</span>
            </div>
          </div>
        </div>
        {TODAY_NEXT.intake && (
          <div className="pd-now-intake"><PDI.doc /><span>First session — <a>review {TODAY_NEXT.client.split(' ')[0]}’s intake</a> before you begin.</span></div>
        )}
        <div className="pd-now-acts">
          {joinOpen
            ? <button className="pd-now-join"><PDI.video />Join session room</button>
            : <button className="pd-now-join is-wait" disabled><PDI.clock />Opens shortly before</button>}
          <button className="pd-now-ghost">Details<PDI.arrow /></button>
        </div>
      </div>
    </div>
  );

  const Later = () => (!noSessions && TODAY_LATER.length>0) && (
    <div className="pd-later">
      {TODAY_LATER.map(s=>(
        <div className="pd-later-card" key={s.id}>
          <img className="pd-later-av" src={s.clientAv} alt="" />
          <div className="pd-later-tx">
            <div className="pd-later-time">{s.time}</div>
            <div className="pd-later-name">{s.client}</div>
          </div>
          <span className="pd-later-mode">{s.mode==='video'?<PDI.video />:<PDI.inperson />}</span>
        </div>
      ))}
    </div>
  );

  const NeedsYou = () => {
    const count = alerts.pendingRequests.length + alerts.unreadMessages.length + alerts.intakeToReview.length;
    return (
      <div className="pd-sec">
        <div className="pd-sec-head"><div className="pd-sec-t">Needs you {count>0 && <span className="n">{count}</span>}</div></div>
        {count===0 ? (
          <div className="pd-needs-calm"><PDI.heart /><span>Nothing needs you right now — enjoy the space.</span></div>
        ) : (
        <div className="pd-actions">
          {alerts.pendingRequests.map(r=>(
            <button className="pd-act" key={r.id}>
              <span className="pd-act-ic req"><PDI.cal /></span>
              <div className="pd-act-mid"><div className="pd-act-t">Booking request · <em>{r.client}</em></div><div className="pd-act-s">{r.offering} · {r.when}</div></div>
              <div className="pd-act-meta"><span className="pd-act-ago">{r.ago}</span><span className="pd-act-cta">Review</span></div>
            </button>
          ))}
          {alerts.unreadMessages.map(m=>(
            <button className="pd-act" key={m.id}>
              <img className="pd-act-av" src={m.clientAv} alt="" />
              <div className="pd-act-mid"><div className="pd-act-t">{m.client}</div><div className="pd-act-s">{m.preview}</div></div>
              <div className="pd-act-meta"><span className="pd-act-ago">{m.ago}</span><span className="pd-act-badge">{m.unread}</span></div>
            </button>
          ))}
          {alerts.intakeToReview.map(i=>(
            <button className="pd-act" key={i.id}>
              <span className="pd-act-ic intake"><PDI.doc /></span>
              <div className="pd-act-mid"><div className="pd-act-t">Intake to review · <em>{i.client}</em></div><div className="pd-act-s">{i.session} · {i.when} — {i.note}</div></div>
              <div className="pd-act-meta"><span className="pd-act-cta">Open</span></div>
            </button>
          ))}
        </div>
        )}
      </div>
    );
  };

  const Share = () => shareGone ? null : (
    <div className="pd-sec">
      <div className="pd-share">
        <button className="pd-share-dismiss" aria-label="Not today" onClick={()=>setShareGone(true)}><PDI.x /></button>
        <div className="pd-share-eye">Share something today</div>
        <p className="pd-share-q">What’s alive for you today?</p>
        <div className="pd-share-kinds">
          {SHARE_KINDS.map(k=>(
            <button className="pd-share-kind" key={k.id} onClick={openCreate}><ShareIco n={k.ico} />{k.label}</button>
          ))}
        </div>
      </div>
    </div>
  );

  const ThisWeek = () => (
    <div className="pd-sec">
      <div className="pd-sec-head"><div className="pd-sec-t">This week</div><button className="pd-sec-link">Earnings<PDI.arrow /></button></div>
      {moneyFailed ? <PdBlockError label="this week’s earnings" onRetry={()=>setMoneyFailed(false)} /> : (<>
      <div className="pd-money">
        <div className="pd-money-card"><div className="pd-money-l">Earned today</div><div className="pd-money-v"><span className="cur">{cur}</span>{money.earnings_today}</div></div>
        <div className="pd-money-card"><div className="pd-money-l">This month</div><div className="pd-money-v"><span className="cur">{cur}</span>{money.earnings_mtd.toLocaleString()}</div><div className="pd-money-sub">{money.sessions_completed_mtd} sessions held</div></div>
        <div className="pd-money-card wide">
          {money.next_payout_date
            ? <><div className="pd-payout"><span className="pd-payout-ic"><PDI.arrow /></span><div className="pd-payout-tx"><div className="pd-money-l">Next payout</div><div className="pd-payout-amt">{cur}{money.next_payout}</div></div></div><div className="pd-money-sub" style={{marginTop:0}}>arrives {money.next_payout_date}</div></>
            : <><div className="pd-money-l">Next payout</div><div className="pd-money-sub" style={{marginTop:6}}>No payout scheduled yet</div></>}
        </div>
      </div>
      <div className="pd-week">
        <div className="pd-week-top"><span className="l">Week ahead</span><span className="v"><strong>{weekTotal}</strong> sessions booked</span></div>
        <div className="pd-week-bars">
          {week.map((d,i)=>(
            <div className={"pd-week-day"+(d.isToday?' today':'')} key={i}>
              <div className="pd-week-bar" style={{height:`${Math.max(8,(d.count/weekMax)*100)}%`}} />
              <span className="pd-week-lbl">{d.label}</span>
            </div>
          ))}
        </div>
      </div>
      </>)}
    </div>
  );

  const Pulse = () => {
    const rev = activity.find(a=>a.type==='review');
    const nc = activity.find(a=>a.type==='new-client');
    return (
      <div className="pd-sec">
        <div className="pd-sec-head"><div className="pd-sec-t">Who’s connecting with you</div></div>
        <div className="pd-pulse">
          {rev && (
            <div className="pd-reflect">
              <div className="pd-reflect-top">
                <img className="pd-reflect-av" src={rev.clientAv} alt="" />
                <div><div className="pd-reflect-who">{rev.client} left a reflection</div><div className="pd-reflect-stars">{[1,2,3,4,5].map(n=><PDI.star key={n} style={n<=rev.rating?null:{opacity:.25}} />)}</div></div>
                <span className="pd-reflect-ago">{rev.ago}</span>
              </div>
              <p className="pd-reflect-quote">“{rev.quote}”</p>
              <button className="pd-reflect-reply"><PDI.reply />Reply to {rev.client.split(' ')[0]}</button>
            </div>
          )}
          {nc && (
            <div className="pd-newclient">
              <img className="pd-newclient-av" src={nc.clientAv} alt="" />
              <div className="pd-newclient-tx"><div className="pd-newclient-t"><strong>{nc.client}</strong> booked their first session</div><div className="pd-newclient-s">{nc.offering} · someone new to welcome</div></div>
              <span className="pd-newclient-ago">{nc.ago}</span>
            </div>
          )}
          {brandNew
            ? <div className="pd-affirm"><PDI.sprout /><span>Your reflections will gather here as people experience your work. The first one is always quiet — then they grow.</span></div>
            : <div className="pd-affirm"><PDI.sprout /><span>You’ve held space for <strong>{money.lifetime_people} people</strong> since you began. Quietly, that’s a lot of change.</span></div>}
        </div>
      </div>
    );
  };

  const QuickCreate = () => (
    <div className="pd-sec">
      <div className="pd-sec-head"><div className="pd-sec-t">Create</div></div>
      <div className="pd-create">
        <button className="pd-create-btn" onClick={openCreate}><span className="pd-create-ic"><PDI.plus /></span><span className="pd-create-l">New session</span></button>
        <button className="pd-create-btn" onClick={openCreate}><span className="pd-create-ic"><PDI.pen /></span><span className="pd-create-l">New content</span></button>
        <button className="pd-create-btn" onClick={openCreate}><span className="pd-create-ic"><PDI.cal /></span><span className="pd-create-l">Availability</span></button>
      </div>
    </div>
  );

  if(loading) return (
    <div className={"pd "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="pd-wrap">
        <div className="pd-hero">
          <div className="pd-sk pd-sk-eye" />
          <div className="pd-sk pd-sk-greet" />
          <div className="pd-sk pd-sk-line" />
        </div>
        <div className="pd-sk pd-sk-now" />
        <div className="pd-sk-rows">{[0,1,2].map(i=><div className="pd-sk pd-sk-row" key={i} />)}</div>
        <div className="pd-sk pd-sk-block" />
      </div>
    </div>
  );

  return (
    <div className={"pd "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="pd-wrap">
        <div className="pd-hero">
          <div className="pd-eye"><span className="dot" />Your studio · {new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</div>
          <h1 className="pd-greet">Good morning, <strong>{PRAC.first}</strong></h1>
          <p className="pd-context">{totalToday>0
            ? <>You have <strong>{totalToday} session{totalToday>1?'s':''}</strong> today. Next at <strong>{TODAY_NEXT.time}</strong>. Your clients rate you <strong className="green">{KPIS.avg_rating}</strong> on average.</>
            : <>No sessions today — a calm day to create or tend your profile. Your clients rate you <strong className="green">{money.avg_rating}</strong> on average.</>}</p>
        </div>

        {isWeb ? (
          <div className="pd-grid">
            <div><NowCard /><Later /><NeedsYou /><Pulse /></div>
            <div><Share /><ThisWeek /><QuickCreate /></div>
          </div>
        ) : (
          <><NowCard /><Later /><NeedsYou /><Share /><ThisWeek /><Pulse /><QuickCreate /></>
        )}
      </div>
    </div>
  );
}
window.PracDashboard = PracDashboard;
