/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner Earnings (web + mobile). Money-clarity:
// calm, transparent, never celebratory. The practitioner's window
// of the one ledger — agreeing with the admin view to the penny.
// Embeds the payout edge-states: failed payout → fix → 48h protect,
// bank-change cooling, roll-forward minimum, reversal challenge,
// early-payout request, cadence choice. Styles: prac-earnings.css.
// ════════════════════════════════════════════════════════════
const { useState: usePES } = React;

const PEIco = {
  up:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 19V5M5 12l7-7 7 7"/></svg>,
  down:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M19 12l-7 7-7-7"/></svg>,
  wallet:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 15h.01"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  doc:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 13l4 4L19 7"/></svg>,
  alert:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="M12 8v5M12 16.5v.01"/><circle cx="12" cy="12" r="9"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 6l6 6-6 6"/></svg>,
};

// ── shared head ──
function PEHead({ sub }) {
  return (
    <div className="pe-head">
      <div className="pe-eye"><span className="dot"></span><span>your earnings</span></div>
      <h1 className="pe-h">Money, <em>clearly</em></h1>
      <p className="pe-sub">{sub || "What you've earned, what's on its way, and exactly how it's worked out."}</p>
    </div>
  );
}

// ── overview ──
function PEOverview({ viewport }) {
  const { EARN, EARN_BY_TYPE, EARN_BY_TYPE_MAX, EARN_SERIES, EARN_SERIES_MAX, fmtGBP, fmtGBP0 } = window;
  return (
    <React.Fragment>
      <div className="pe-balances">
        <div className="pe-bal primary">
          <div className="pe-bal-l"><PEIco.wallet style={{width:14,height:14}} />Available</div>
          <div className="pe-bal-v"><span className="cur">£</span>{EARN.available}</div>
          <div className="pe-bal-sub">pays out {EARN.nextPayout} — automatically</div>
        </div>
        <div className="pe-bal">
          <div className="pe-bal-l"><PEIco.clock style={{width:14,height:14}} />Pending</div>
          <div className="pe-bal-v"><span className="cur">£</span>{EARN.pending}</div>
          <div className="pe-bal-sub">settles 24h after each session is held</div>
        </div>
        <div className="pe-bal pe-bal-pay">
          <div className="pe-bal-l">Lifetime</div>
          <div className="pe-bal-v">{fmtGBP0(EARN.lifetime)}</div>
          <div className="pe-bal-sub">{EARN.sessions_held} sessions held this period</div>
        </div>
      </div>
      <div className="pe-next"><PEIco.clock /> Next payout <strong>&nbsp;{EARN.nextPayout}&nbsp;</strong> · weekly, every Friday · balances under £25 roll to the next run</div>

      {/* the transparent 85/15 */}
      <div className="pe-how">
        <div className="pe-how-head"><span className="pe-how-t">How your earnings work</span><span className="pe-card-meta">this period</span></div>
        <p className="pe-how-sub">No mystery maths — the split, shown whole.</p>
        <div className="pe-split"><span className="pe-split-keep" style={{width:'85%'}}></span><span className="pe-split-fee" style={{width:'15%'}}></span></div>
        <div className="pe-split-rows">
          <div className="pe-split-row"><span className="k"><span className="sw" style={{background:'var(--bg-mute)'}}></span><span>What clients paid<span className="sub">across all your offerings</span></span></span><span className="v">{fmtGBP(EARN.gross)}</span></div>
          <div className="pe-split-row"><span className="k"><span className="sw" style={{background:'var(--accent-workshop)'}}></span><span>Heelar's {EARN.feePct}%<span className="sub">the platform, vetting, support</span></span></span><span className="v">−{fmtGBP(EARN.fees)}</span></div>
          <div className="pe-split-row"><span className="k"><span className="sw" style={{background:'var(--royale-green)'}}></span><span>Card processing<span className="sub">itemised on each transaction — never silently netted</span></span></span><span className="v">shown per row</span></div>
          <div className="pe-split-row net"><span className="k"><span className="sw" style={{background:'var(--royale-green)'}}></span>You keep</span><span className="v">{fmtGBP(EARN.net)}</span></div>
        </div>
        <div className="pe-how-foot"><PEIco.shield /><span>This is the same ledger Heelar sees — one ledger, two windows, agreeing to the penny. Every reversal can be challenged; your payouts never pause for asking.</span></div>
      </div>

      <div className="pe-period">
        <div className="pe-card">
          <div className="pe-card-head"><span className="pe-card-t">Net per week</span><span className="pe-card-meta">last 8 weeks</span></div>
          <div className="pe-chart">
            {window.EARN_SERIES.map((s, i) => (
              <div key={s.label} className={"pe-chart-col"+(i===window.EARN_SERIES.length-1?' last':'')}>
                <div className="pe-chart-bar" style={{height:(s.val/EARN_SERIES_MAX*100)+'%'}}></div>
                <div className="pe-chart-lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="pe-card">
          <div className="pe-card-head"><span className="pe-card-t">By offering type</span><span className="pe-card-meta">net</span></div>
          <div className="pe-type">
            {EARN_BY_TYPE.map((t) => (
              <div key={t.type} className="pe-type-row">
                <div className="pe-type-top"><span className="pe-type-name"><span className="sw" style={{background:t.accent}}></span>{t.label}</span><span className="pe-type-v">{fmtGBP0(t.net)}</span></div>
                <div className="pe-type-track"><div className="pe-type-fill" style={{width:(t.net/EARN_BY_TYPE_MAX*100)+'%', background:t.accent}}></div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pe-statement">
        <PEIco.doc /><span className="pe-statement-tx"><span className="pe-statement-t">May statement</span><span className="pe-statement-s">every transaction, fee itemised · CSV or PDF</span></span><span className="pe-statement-arr"><PEIco.arr /></span>
      </div>
    </React.Fragment>
  );
}

// ── transactions (the ledger) ──
function PELedgerTab() {
  const { EARN_LEDGER, fmtGBP } = window;
  const [filter, setFilter] = usePES('all');
  const [challenged, setChallenged] = usePES(false);
  const [openId, setOpenId] = usePES(null);
  const rows = EARN_LEDGER.filter(r => filter==='all' || r.kind===filter);
  return (
    <React.Fragment>
      <div className="pe-ledger-filter">
        {[['all','All'],['revenue','Revenue'],['refund','Refunds'],['payout','Payouts']].map(([k,l]) => (
          <button key={k} className={filter===k?'on':''} onClick={()=>setFilter(k)}>{l}</button>
        ))}
      </div>
      <div className="pe-ledger-card">
        {rows.map((r, i) => {
          const pr = r.prorated, open = openId===r.id;
          return (
          <React.Fragment key={r.id}>
          <button className="pe-row" type="button" onClick={()=> pr && setOpenId(open?null:r.id)}>
            <span className={"pe-row-ic "+r.kind}>{r.kind==='revenue' ? <PEIco.up /> : r.kind==='payout' ? <PEIco.wallet /> : <PEIco.down />}</span>
            <span className="pe-row-mid">
              <span className="pe-row-desc">{r.desc}</span>
              <span className="pe-row-sub">
                {r.who ? r.who+' · ' : ''}{r.date}
                {r.kind==='revenue' && i===0 && ' · 85% of £85.00 · less £1.25 processing'}
                {pr && (open ? ' · how this was worked out ↓' : ' · pro-rated by lessons — tap to see how')}
                {r.kind==='refund' && !pr && (challenged
                  ? ' · challenge sent — a founder is reviewing · payouts unaffected'
                  : ' · your 85% reverses with the refund')}
                {r.kind==='refund' && !pr && !challenged && <span> · <span style={{color:'var(--amber)',fontWeight:600,cursor:'pointer'}} onClick={(e)=>{e.stopPropagation();setChallenged(true);}}>this doesn't look right?</span></span>}
              </span>
            </span>
            <span className="pe-row-r">
              <span className={"pe-row-amt "+(r.amount>0?'pos':'neg')}>{fmtGBP(r.amount)}</span>
              {r.receipt && <span className="pe-row-receipt"><PEIco.doc /> receipt</span>}
            </span>
          </button>
          {pr && open && (
            <div className="pe-promath">
              <div className="pe-promath-eye">How this was calculated</div>
              <div className="pe-promath-lead"><strong>{r.who.split(' ')[0]} completed {pr.completed} of {pr.total} lessons</strong> · £{pr.gross} of £{pr.paid} refunded.</div>
              <div className="pe-promath-rows">
                <div className="pe-promath-row"><span>Returns from your coming earnings</span><strong>{fmtGBP(pr.yours)}</strong></div>
                <div className="pe-promath-row muted"><span>The platform's share of the refund</span><span>{fmtGBP(pr.platform)}</span></div>
              </div>
              <div className="pe-promath-basis">Per {pr.policy}'s refund policy: pro-rated by lessons completed. Both shares shrink together — the same figures appear on {r.who.split(' ')[0]}'s receipt.</div>
              <button className="pe-promath-policy" type="button" onClick={(e)=>e.stopPropagation()}>View the policy version this booking carries<PEIco.arr /></button>
            </div>
          )}
          </React.Fragment>
        );})}
      </div>
      <div className="pe-how-foot" style={{marginTop:13}}><PEIco.shield /><span>Reversals are never the last word — challenge one and a person reviews it against the session record, usually within a day.</span></div>
    </React.Fragment>
  );
}

// ── B1 · first-payout seasoning banner (calm, never amber) ──
function PESeasoning({ state }) {
  if (state==='released') return null;
  const awaiting = state==='awaiting';
  return (
    <div className="pe-season">
      <span className="pe-season-ic"><PEIco.shield /></span>
      <div className="pe-season-mid">
        <div className="pe-season-t">Your first payout</div>
        <div className="pe-season-s">It releases after your first completed session, with the following Friday's run — this short settling period protects you and your clients while your account is new.</div>
        <span className={"pe-season-chip"+(awaiting?'':' muted')}><PEIco.clock />{awaiting ? "Releases with Fri 20 Jun's run · £85 so far" : 'Releases after your first completed session'}</span>
      </div>
    </div>
  );
}

// ── payouts ──
function PEPayouts({ connect, money }) {
  const { EARN, EARN_PAYOUTS, EARN_CONNECT, fmtGBP } = window;
  const [fixed, setFixed] = usePES(false);
  const [early, setEarly] = usePES('idle'); // idle | form | sent
  const [cad, setCad] = usePES('weekly');
  const [chg, setChg] = usePES('idle'); // idle | 2fa | confirm | notice
  const [code, setCode] = usePES(['0','4','8','2','','']);
  return (
    <React.Fragment>
      {/* money edge-states, embedded where payouts live */}
      {money==='failed' && (
        <div className="pe-money amber">
          <div className="pe-money-head"><span className="pe-money-ic">{fixed ? <PEIco.lock /> : <PEIco.alert />}</span>
            <span className="pe-money-t">{fixed ? 'Details updated — protection hold running' : "Your payout of £840 couldn't land"}</span></div>
          <p className="pe-money-b">{fixed ? 'A 48-hour hold applies, then your £840 retries on its own — nothing else needed from you.' : 'Your bank says the account is closed. Your money is safe on your ledger — it pays out automatically once your details are updated.'}</p>
          {!fixed && <div className="pe-money-acts"><button className="pe-money-btn" onClick={()=>setFixed(true)}>Update bank details</button><button className="pe-money-btn ghost">Talk to Heelar</button></div>}
          <div className="pe-money-sub">We'll never ask for details by email — updates happen only here, in your Studio.</div>
        </div>
      )}
      {money==='cooling' && (
        <div className="pe-money">
          <div className="pe-money-head"><span className="pe-money-ic"><PEIco.lock /></span>
            <span className="pe-money-t">New bank details saved — payouts pause 48 hours</span></div>
          <p className="pe-money-b">A protection in case this change wasn't you. Changed Tue 22:14 · payouts resume Thu 13 Jun.</p>
          <div className="pe-money-sub">Wasn't you? <span className="warnlink">Freeze my account now</span></div>
        </div>
      )}
      {!money && (connect==='incomplete' ? (
        <div className="pe-connect todo">
          <span className="pe-connect-ic"><PEIco.alert /></span>
          <span className="pe-connect-tx"><span className="pe-connect-t">Finish your payout setup</span><span className="pe-connect-s">Two short steps with Stripe — your earnings accrue safely meanwhile.</span></span>
          <span className="pe-connect-cta">Complete setup</span>
        </div>
      ) : (
        <div className="pe-connect ok">
          <span className="pe-connect-ic"><PEIco.check /></span>
          <span className="pe-connect-tx"><span className="pe-connect-t">Payouts active · {EARN_CONNECT.method}</span><span className="pe-connect-s">{EARN_CONNECT.bank} · changing details pauses payouts 48h — protection, not suspicion</span></span>
          <button className="pe-connect-cta" onClick={()=>setChg('2fa')}>Change</button>
        </div>
      ))}

      {/* B2 · the payout-method-change flow — 2FA → confirm-with-consequences → the 7-day notice */}
      {chg==='2fa' && (
        <div className="pe-chg">
          <span className="pe-chg-ic"><PEIco.shield /></span>
          <div className="pe-chg-t">Confirm it's you</div>
          <div className="pe-chg-s">Enter the 6-digit code from your authentication app. Payout changes always ask for this second step.</div>
          <div className="pe-otp">{code.map((d,i)=><input key={i} className={"pe-otp-box"+(d?' filled':'')} value={d} maxLength={1} readOnly />)}</div>
          <div className="pe-chg-acts"><button className="pe-money-btn ghost" onClick={()=>setChg('idle')}>Cancel</button><button className="pe-money-btn" onClick={()=>setChg('confirm')}>Confirm</button></div>
        </div>
      )}
      {chg==='confirm' && (
        <div className="pe-chg">
          <div className="pe-chg-t">Before we save this change</div>
          <div className="pe-chg-methods">
            <div className="pe-chg-old"><PEIco.wallet /> Monzo ···8841</div>
            <div className="pe-chg-new"><PEIco.wallet /> Starling ···2207 · new</div>
          </div>
          <ul className="pe-chg-list">
            <li><PEIco.check /> We'll confirm this change to your <strong>previous email</strong>, so you always know.</li>
            <li><PEIco.clock /> Payouts over <strong>£250 hold 48 hours</strong> after a method change — a one-time safety pause.</li>
            <li><PEIco.check /> Your next run is <strong>Fri 20 Jun</strong>, as usual.</li>
          </ul>
          <div className="pe-chg-acts"><button className="pe-money-btn ghost" onClick={()=>setChg('idle')}>Keep current</button><button className="pe-money-btn" onClick={()=>setChg('notice')}>Confirm change</button></div>
        </div>
      )}
      {chg==='notice' && (
        <div className="pe-money">
          <div className="pe-money-head"><span className="pe-money-ic"><PEIco.shield /></span><span className="pe-money-t">Method changed · Starling ···2207</span></div>
          <p className="pe-money-b"><strong>We've told your previous email</strong>, so nothing happens to your money quietly. This notice stays for 7 days.</p>
          <div className="pe-money-sub">Wasn't you? <span className="warnlink">One tap secures everything</span></div>
        </div>
      )}

      {/* next payout + early request */}
      <div className="pe-payout-banner">
        <div><div className="pe-pb-t">Next payout · {EARN.nextPayout} · {fmtGBP(EARN.available)}</div>
          <div className="pe-pb-s">{early==='sent' ? 'Early payout requested — a founder reviews today. Friday is unaffected either way.' : 'Weekly, every Friday · settled funds only · under £25 rolls forward'}</div></div>
        {early==='idle' && <button className="pe-payout-btn dark" onClick={()=>setEarly('form')}>Need it sooner?</button>}
        {early==='form' && <button className="pe-payout-btn dark" onClick={()=>setEarly('sent')}>Send request</button>}
        {early==='sent' && <button className="pe-payout-btn dark" style={{background:'var(--accent-session-soft)',color:'var(--royale-green)'}}><PEIco.check /> Requested</button>}
      </div>
      {early==='form' && (
        <div className="pe-card" style={{marginTop:-6}}>
          <div className="pe-card-t" style={{marginBottom:6}}>Request an early payout</div>
          <div className="pe-card-meta" style={{lineHeight:1.55}}>£{EARN.available} is settled and yours. A line of context helps (optional) — a founder reviews the same day, and your Friday payout is unaffected either way.</div>
        </div>
      )}

      {/* cadence */}
      <div className="pe-card">
        <div className="pe-card-head"><span className="pe-card-t">Cadence</span><span className="pe-card-meta">how often you're paid</span></div>
        <div className="pe-ledger-filter" style={{marginBottom:10}}>
          {[['weekly','Weekly · Friday'],['monthly','Monthly — fewer transfer fees']].map(([k,l]) => (
            <button key={k} className={cad===k?'on':''} onClick={()=>setCad(k)}>{l}</button>
          ))}
        </div>
        <div className="pe-card-meta">Balances under £25 roll to the next run automatically — visible above, never lost.</div>
      </div>

      <div className="pe-ledger-card">
        {EARN_PAYOUTS.map((p, idx) => (
          <React.Fragment key={p.id}>
          <div className="pe-payout-row">
            <div className="pe-payout-when">{p.date}<div className="pe-payout-method">{p.method}</div></div>
            <span className={"pe-pill "+p.status}>{p.status==='in_transit'?'in transit':p.status}</span>
            <span className="pe-payout-amt">{fmtGBP(p.amount)}</span>
          </div>
          {chg==='notice' && idx===0 && p.amount>250 && (
            <div className="pe-holdchip"><PEIco.clock /><span><strong>Holding 48h after your method change</strong> — releases Thu 14:00. A safety measure, nothing is wrong.</span></div>
          )}
          </React.Fragment>
        ))}
      </div>
    </React.Fragment>
  );
}

// ── states ──
function PEState({ mode }) {
  if (mode==='loading') return (
    <div>
      {[120, 220, 180].map((h, i) => <div key={i} className="pe-card" style={{height:h, background:'var(--bg-subtle)', boxShadow:'none', animation:'none'}}></div>)}
    </div>
  );
  if (mode==='zero') return (
    <div className="pe-card" style={{textAlign:'center', padding:'44px 24px'}}>
      <div style={{width:46,height:46,borderRadius:'50%',margin:'0 auto 14px',display:'grid',placeItems:'center',background:'var(--accent-session-soft)',color:'var(--royale-green)'}}><PEIco.wallet /></div>
      <div className="pe-card-t" style={{fontSize:16}}>Your first earning will land here</div>
      <p className="pe-card-meta" style={{maxWidth:'40ch',margin:'8px auto 0',lineHeight:1.6}}>When a client books with you, you'll see exactly what they paid, the split, and when it pays out. No surprises — that's the promise.</p>
    </div>
  );
  return (
    <div className="pe-money amber">
      <div className="pe-money-head"><span className="pe-money-ic"><PEIco.alert /></span>
        <span className="pe-money-t">We couldn't refresh your earnings just now</span></div>
      <p className="pe-money-b">Your balance is safe and unchanged — this is a display hiccup, not a money one. Try again in a moment.</p>
      <div className="pe-money-acts"><button className="pe-money-btn">Retry</button></div>
    </div>
  );
}

// ── root ──
function PracEarnings({ viewport='web', dark=false, tab='overview', mode, connect, money, season }) {
  const [t, setT] = usePES(tab);
  return (
    <div className={"pe "+viewport}>
      <div className="pe-wrap">
        <PEHead />
        {season && <PESeasoning state={season} />}
        <div className="pe-ledger-filter" style={{marginBottom:16}}>
          {[['overview','Overview'],['transactions','Transactions'],['payouts','Payouts']].map(([k,l]) => (
            <button key={k} className={t===k?'on':''} onClick={()=>setT(k)}>{l}</button>
          ))}
        </div>
        {mode ? <PEState mode={mode} />
          : t==='transactions' ? <PELedgerTab />
          : t==='payouts' ? <PEPayouts connect={connect} money={money} />
          : <PEOverview viewport={viewport} />}
      </div>
    </div>
  );
}

window.PracEarnings = PracEarnings;
