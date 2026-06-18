/* global React, Icon, CCPracUI, CCFinData, CCPracFlows2 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — F1 · MONEY COMMAND
// The solvency line (the float is sacred) · the pulse band · the
// exceptions queue. The only screen most Fridays.
// ════════════════════════════════════════════════════════════════
const { useState, useEffect } = React;
const { PageHead } = CCPracUI;
const FD1 = CCFinData;

const finGBP = (n) => "£" + Math.abs(n).toLocaleString(undefined, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

const SOLV_TIPS = {
  cash: "Everything in the platform's Stripe + bank accounts right now.",
  owed: "Practitioner earnings on the ledger not yet paid out — their money, held briefly.",
  settled: "Owed and past its settle date — payable this Friday.",
  pending: "Owed but inside its settle window (sessions settle 24h post-delivery; installments at refund-window close).",
  free: "Cash minus everything owed — the platform's actual money. Below 10% of owed = alert.",
};

function FinSolvency({ amber }) {
  const s = FD1.FIN_SOLVENCY;
  const free = amber ? 980 : s.free;
  const isAmber = amber || free < s.owed * 0.1;
  const Part = ({ k, label, v, strong }) => (
    <span className="fin-solv-part" title={SOLV_TIPS[k]}>
      <span className="fin-solv-label">{label}</span>
      <b style={strong ? { color: isAmber && k === "free" ? "var(--cc-amber)" : "var(--cc-text)" } : null}>{finGBP(v)}</b>
    </span>
  );
  return (
    <div className={"fin-solv" + (isAmber ? " amber" : "")}>
      <Icon name={isAmber ? "alert" : "shield"} size={15} color={isAmber ? "var(--cc-amber)" : "var(--cc-text-3)"} />
      <Part k="cash" label="Platform cash" v={s.cash} strong />
      <span className="fin-solv-sep">·</span>
      <Part k="owed" label="Owed to practitioners" v={s.owed} strong />
      <span className="fin-solv-sub" title={SOLV_TIPS.settled}>(settled {finGBP(s.settled)}</span>
      <span className="fin-solv-sub" title={SOLV_TIPS.pending}>· pending {finGBP(s.pending)})</span>
      <span className="fin-solv-sep">·</span>
      <Part k="free" label="Free" v={free} strong />
      {isAmber && <span className="cc-pill sm" style={{ background: "var(--cc-amber)", color: "#fff", marginLeft: "auto" }}>Free below 10% of owed — review before the run</span>}
    </div>
  );
}

function MoneyCommand({ onNavigate, pushToast }) {
  const [mode, setMode] = useState("busy"); // busy | clean | solvency
  const [pillOpen, setPillOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [handled, setHandled] = useState([]);
  const [dunning, setDunning] = useState(false);
  const [risk, setRisk] = useState(false);
  const [refund, setRefund] = useState(null);
  const [caseM, setCaseM] = useState(null); // 'clawback' | 'early' | 'holdaging'
  useEffect(() => { const t = setTimeout(() => setLoading(false), 650); return () => clearTimeout(t); }, []);
  const p = FD1.FIN_PULSE;

  const act = (a, row) => {
    if (a.startsWith("toast:")) { pushToast(a.slice(6)); setHandled((h) => [...h, row.who]); }
    else if (a.startsWith("ledger:")) onNavigate("financial/ledger/" + a.slice(7));
    else if (a.startsWith("route:")) onNavigate(a.slice(6));
    else if (a === "dunning") setDunning(true);
    else if (a === "clawback" || a === "early" || a === "holdaging") setCaseM({ kind: a, row });
    else if (a === "risk") onNavigate("financial/transactions/risk");
    else if (a === "dispute") onNavigate("financial/transactions/disputes");
    else if (a.startsWith("refund:")) setRefund(a.slice(7));
  };

  const groups = mode === "clean" ? [] : FD1.FIN_EXCEPTIONS;

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Money command" subtitle="The float, the pulse, and everything that needs a human — one screen on Fridays"
        crumbs={[{ label: "Money" }, { label: "Financial" }, { label: "Money command" }]} onNavigate={onNavigate} />

      <FinSolvency amber={mode === "solvency"} />

      {/* pulse band */}
      <div className="cc-statband" style={{ gridTemplateColumns: "1.4fr 1fr 1fr 1fr", marginTop: 14 }}>
        <div className="cc-stat click" onClick={() => onNavigate("financial/payouts")}>
          <div className="cc-stat-label">Next payout run</div>
          <div className="cc-stat-val" style={{ fontSize: 19 }}>{p.run.date}</div>
          <div className="cc-stat-sub">{p.run.count} practitioners · {finGBP(p.run.total)} · <span style={{ color: "var(--cc-accent)", fontWeight: 600 }}>Preview the run →</span></div>
        </div>
        <div className="cc-stat click" onClick={() => onNavigate("financial/revenue")}>
          <div className="cc-stat-label">MRR</div>
          <div className="cc-stat-val">{finGBP(p.mrr)} <span style={{ fontSize: 12, color: "var(--cc-ok)" }}>▲</span></div>
          <div className="cc-stat-sub">{finGBP(p.pool)} accruing to the practitioner pool</div>
        </div>
        <div className="cc-stat" title={`Alert fires at ${p.disputeAlert}%`}>
          <div className="cc-stat-label">Dispute rate</div>
          <div className="cc-stat-val">{p.disputeRate}%</div>
          <div className="cc-stat-sub">alert at {p.disputeAlert}%</div>
        </div>
        <div className="cc-stat">
          <div className="cc-stat-label">Refund rate</div>
          <div className="cc-stat-val">{p.refundRate}%</div>
          <div className="cc-stat-sub">of charges · 30 days</div>
        </div>
      </div>

      {/* exceptions */}
      <div className="cc-section-title" style={{ marginTop: 8 }}>Exceptions — each one tap to its fix</div>
      {loading ? [0, 1, 2].map((i) => <div key={i} className="cc-skel" style={{ height: 64, borderRadius: 13, marginBottom: 10 }} />)
        : groups.length === 0 ? (
          <div className="cc-wl-empty"><div className="ico"><Icon name="check" size={22} /></div><h3>Money is moving as it should</h3><p>Charges settling, payouts queued, nothing failing. See you Friday.</p></div>
        ) : groups.map((g) => (
          <div key={g.id} className="cc-card" style={{ padding: 0, marginBottom: 10 }}>
            <div className="cc-rsection-head" style={{ cursor: "default" }}>
              <span className="cc-gl-dot" style={{ background: g.sev === "strong" ? "var(--cc-amber)" : g.sev === "amber" ? "var(--cc-warn)" : "var(--cc-text-4)" }} />
              <span className="cc-rsection-title">{g.group}</span><span className="cc-rsection-count">{g.n}</span>
            </div>
            {g.rows.map((r) => (
              <div key={r.who} className="cc-listrow" style={{ padding: "10px 16px", opacity: handled.includes(r.who) ? .5 : 1 }}>
                <div className="cc-listrow-main"><span className="cc-listrow-t">{r.who}</span><span className="cc-listrow-s">{r.line}</span></div>
                {handled.includes(r.who) ? <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Handled · just now</span>
                  : r.acts.map(([label, a]) => <button key={label} className={"cc-btn sm" + (label === "Retry" || label === "Review" || label === "Execute refund" ? " primary" : "")} style={{ marginLeft: 6 }} onClick={() => act(a, r)}>{label}</button>)}
              </div>
            ))}
          </div>
        ))}

      {/* dunning case drawer */}
      {dunning && (
        <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setDunning(false); }}>
          <div className="cc-drawer" style={{ width: 430 }}>
            <div className="cc-drawer-head"><div><h2>Dunning exhausted · Dana K.</h2><p>Course installment 2/3 · £64 · Foundations of Breath</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={() => setDunning(false)}><Icon name="close" size={16} /></button></div>
            <div className="cc-drawer-body">
              <div className="cc-card" style={{ marginBottom: 12 }}>
                <div className="cc-section-title">The ladder ran</div>
                {[["Attempt 1 · card declined", "4 Jun"], ["Kind notice sent — 'your card didn't go through, no rush'", "4 Jun"], ["Attempt 2 · declined", "6 Jun"], ["Attempt 3 · declined", "9 Jun"], ["Course progression paused at module 3 (policy)", "9 Jun"]].map(([t, d]) => <div key={t} className="cc-sysline" style={{ display: "flex" }}><Icon name="clock" size={12} /> {t} · {d}</div>)}
              </div>
              <p className="cc-privacy-note">Access policy applied: progression pauses on the unpaid installment — nothing already paid is taken away.</p>
            </div>
            <div className="cc-drawer-foot">
              <button className="cc-btn ghost" onClick={() => { setDunning(false); pushToast("Written off · £64 · audited — Dana keeps modules 1–2"); setHandled((h) => [...h, "Dana K."]); }}>Write off</button>
              <button className="cc-btn primary" onClick={() => { setDunning(false); pushToast("One more attempt queued for tonight — Dana notified kindly"); setHandled((h) => [...h, "Dana K."]); }}>One more attempt</button>
            </div>
          </div>
        </div>
      )}
      {refund && (
        <CCPracUI.ConfirmAudit icon="payout" title="Execute the approved refund?" body="£80 returns to the client's card (5–10 days). Maya's 85% reverses on her ledger — she's already been notified by the cancellation flow."
          reasonLabel={null} reasonMin={0} confirmLabel="Execute refund"
          onConfirm={() => { pushToast("£80 refunded · ledger reversed · audited"); setRefund(null); setHandled((h) => [...h, "1:1 somatic · refund approved"]); }} onClose={() => setRefund(null)} />
      )}

      {caseM && (() => {
        const M = {
          clawback: { icon: "return", title: "Reversal challenged · Aaron T.", body: "“I delivered that session; the client cancelled after it ran.” The connection log shows 58 minutes in room — the evidence supports him. Payouts were never paused for a challenge.",
            acts: [["Restore the £38", "primary", "£38 restored to Aaron's ledger · the client keeps the refund as goodwill · audited"], ["Uphold the reversal", "", "Reversal upheld · Aaron receives the why, kindly · audited"]] },
          early: { icon: "payout", title: "Early payout request · Leila H.", body: "£412 settled on her ledger · Connect supports an off-cycle transfer · she's moving house. Approving executes a manual payout now, audited.",
            acts: [["Approve — pay now", "primary", "£412 paid to Leila · off-cycle · audited"], ["Decline kindly", "", "Declined with a kind note — it pays Friday as normal"]] },
          holdaging: { icon: "lock", title: "Hold review · Daniel Reyes", body: "Held 34 days for “dispute window” — that dispute closed last week. Holds never sit silently: review or lift.",
            acts: [["Lift the hold", "primary", "Hold lifted · £344 joins Friday's run · Daniel notified"], ["Keep — with a fresh reason", "", "Hold kept · fresh reason recorded · reviews again in 30 days"]] },
        }[caseM.kind];
        return (
          <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setCaseM(null); }}>
            <div className="cc-modal" style={{ maxWidth: 460 }}>
              <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}><Icon name={M.icon} size={18} /></div><div><h2>{M.title}</h2><p>{M.body}</p></div></div>
              <div className="cc-modal-foot">
                <button className="cc-btn ghost" onClick={() => setCaseM(null)}>Close</button>
                {M.acts.map(([label, kind, toast]) => (
                  <button key={label} className={"cc-btn " + kind} onClick={() => { pushToast(toast); setHandled((h) => [...h, caseM.row.who]); setCaseM(null); }}>{label}</button>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && [["busy", "Busy"], ["clean", "Clean"], ["solvency", "Solvency amber"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setPillOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

window.CCFin1 = { MoneyCommand, finGBP };
