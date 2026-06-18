/* global React, Icon, CCPracUI, CCFinData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — F4 · TRANSACTIONS & DISPUTES (+ Risk)
// The everything-ledger · the dispute evidence-pack loop · velocity
// review. Dense, fast, boring in the best way.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const { PageHead, ConfirmAudit } = CCPracUI;
const FD4 = CCFinData;
const f4GBP = (n) => "£" + Math.abs(n).toLocaleString(undefined, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

const TX_TONE = { charge: "var(--cc-ok)", refund: "var(--cc-amber)", "no-show": "var(--cc-warn)", payout: "var(--cc-text-3)", pool: "var(--cc-accent)" };

function Transactions({ onNavigate, pushToast, initialTab }) {
  const [tab, setTab] = useState(initialTab || "all");
  const [type, setType] = useState("");
  const [rail, setRail] = useState("");
  const [q, setQ] = useState("");
  const [dStage, setDStage] = useState("queue"); // queue | case | submitted | won | lost
  const [riskAct, setRiskAct] = useState(null); // null | hold | dismissed | escalated
  const [holdConfirm, setHoldConfirm] = useState(false);
  const D = FD4.FIN_DISPUTE;

  const rows = useMemo(() => FD4.FIN_TX.filter(([t, desc, , , , r]) =>
    (!type || t === type) && (!rail || r === rail) && (!q || desc.toLowerCase().includes(q.toLowerCase()))), [type, rail, q]);

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Transactions & disputes" subtitle="Every charge, refund, no-show, payout and pool line — searchable, sourced, exportable"
        crumbs={[{ label: "Money" }, { label: "Financial" }, { label: "Transactions" }]} onNavigate={onNavigate}
        actions={<div className="cc-period">{[["all", "All transactions"], ["disputes", "Disputes"], ["risk", "Risk"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>} />

      {tab === "all" && (<>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
          <div className="cc-fsearch" style={{ minWidth: 240 }}><Icon name="search" size={14} color="var(--cc-text-3)" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search description…" /></div>
          <select className="cc-input" style={{ width: 150, height: 38 }} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All types</option>{["charge", "refund", "no-show", "payout", "pool"].map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <select className="cc-input" style={{ width: 140, height: 38 }} value={rail} onChange={(e) => setRail(e.target.value)}>
            <option value="">All rails</option>{["Connect", "Platform", "Wise", "Bazaar", "Ledger"].map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <button className="cc-btn sm" style={{ marginLeft: "auto" }} onClick={() => pushToast("CSV exported — period-scoped, tax-line fields included")}><Icon name="doc" size={14} /> Export</button>
        </div>
        <div className="cc-card" style={{ padding: 0 }}>
          {rows.length === 0 ? <div className="cc-dt-empty" style={{ padding: 30 }}>Nothing matches — clear a filter.</div> : rows.map(([t, desc, amt, status, date, r], i) => (
            <div key={i} className="cc-listrow click" style={{ padding: "9px 16px", cursor: "pointer" }} onClick={() => pushToast("Opens the source record — booking, membership or order")}>
              <span className="cc-pill sm" style={{ background: "var(--cc-surface-3)", color: TX_TONE[t], width: 78, justifyContent: "center" }}>{t}</span>
              <div className="cc-listrow-main" style={{ marginLeft: 8 }}><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{desc}</span><span className="cc-listrow-s">{date} · {r}</span></div>
              <span className="cc-pill sm" style={{ background: /pending/.test(status) ? "var(--cc-amber-soft)" : "var(--cc-surface-3)", color: /pending/.test(status) ? "var(--cc-warn)" : /reversed|failed/.test(status) ? "var(--cc-amber)" : "var(--cc-text-3)", marginRight: 8 }}>{status}</span>
              <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", color: amt < 0 ? "var(--cc-amber)" : "var(--cc-text)", width: 86, textAlign: "right" }}>{amt < 0 ? "−" : ""}{f4GBP(amt)}</span>
            </div>
          ))}
        </div>
      </>)}

      {tab === "disputes" && (<>
        {dStage === "queue" && (
          <div className="cc-card" style={{ padding: 0 }}>
            <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="alert" size={15} color="var(--cc-amber)" /><span className="cc-rsection-title">Open disputes</span><span className="cc-rsection-count">1</span><span className="cc-nb" style={{ marginLeft: "auto" }}>Webhook layer · needs backend</span></div>
            <div className="cc-listrow click" style={{ padding: "12px 16px", cursor: "pointer" }} onClick={() => setDStage("case")}>
              <div className="cc-listrow-main"><span className="cc-listrow-t">{f4GBP(D.amount)} · “{D.reason}” · {D.client}</span><span className="cc-listrow-s">{D.item}</span></div>
              <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>Evidence due in {D.due}</span>
              <Icon name="arrowRight" size={14} color="var(--cc-text-4)" style={{ marginLeft: 8 }} />
            </div>
          </div>
        )}
        {dStage === "case" && (
          <div className="cc-card-grid-2" style={{ alignItems: "start" }}>
            <div className="cc-card">
              <div className="cc-card-head"><span className="cc-card-title">The dispute</span><span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>due in {D.due}</span></div>
              {[["Amount", f4GBP(D.amount)], ["Reason", D.reason], ["Client", D.client], ["The charge", D.item]].map(([k, v]) => <div key={k} className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>{v}</span></div>)}
              <div className="cc-care" style={{ marginTop: 10, marginBottom: 0 }}><Icon name="payout" size={14} />{D.accounting}.</div>
            </div>
            <div className="cc-card">
              <div className="cc-card-head"><span className="cc-card-title">The evidence pack — auto-assembled</span></div>
              {D.pack.map(([k, v]) => (
                <div key={k} className="cc-listrow" style={{ padding: "8px 0" }}>
                  <Icon name="check" size={14} color="var(--cc-ok)" />
                  <div className="cc-listrow-main" style={{ marginLeft: 8 }}><span className="cc-listrow-t" style={{ fontWeight: 500, fontSize: 12.5 }}>{k}</span><span className="cc-listrow-s">{v}</span></div>
                </div>
              ))}
              <p className="cc-privacy-note" style={{ margin: "8px 0 12px" }}>Built from what the platform already holds — the booking, the connection log (the S2 dispute affordance lands here), and consent as fact only.</p>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="cc-btn primary sm" onClick={() => { setDStage("submitted"); pushToast("Evidence pack submitted to Stripe — outcome usually within 60 days"); }}>Submit to Stripe</button>
                <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => { setDStage("lost"); pushToast("Loss accepted · £45 reversed + £15 fee · ledger updated"); }}>Accept loss</button>
                <button className="cc-btn ghost sm" onClick={() => setDStage("queue")}>Back</button>
              </div>
            </div>
          </div>
        )}
        {dStage === "submitted" && (
          <div className="cc-card" style={{ maxWidth: 560 }}>
            <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}><Icon name="check" size={15} />Submitted · 11 Jun. Stripe usually resolves within 60 days; the row stays visible until the outcome lands.</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="cc-btn sm" onClick={() => { setDStage("won"); pushToast("Dispute won — funds stay; nothing changes on the ledger"); }}>Simulate: won</button>
              <button className="cc-btn sm" onClick={() => { setDStage("lost"); pushToast("Dispute lost — £45 reversed + £15 fee recorded"); }}>Simulate: lost</button>
            </div>
          </div>
        )}
        {dStage === "won" && <div className="cc-wl-empty"><div className="ico"><Icon name="check" size={22} /></div><h3>Won — the evidence held</h3><p>Funds stay where they were. Daniel's ledger never moved. Case closed and logged.</p></div>}
        {dStage === "lost" && (
          <div className="cc-card" style={{ maxWidth: 560 }}>
            <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}><Icon name="alert" size={15} />Lost: reversed {f4GBP(45)} from Daniel R.'s ledger + {f4GBP(15)} dispute fee to platform — both rows visible in All transactions.</div>
            <button className="cc-btn sm" onClick={() => setTab("all")}>See the ledger rows</button>
          </div>
        )}
      </>)}

      {tab === "risk" && (<>
        <div className="cc-card-grid-2" style={{ alignItems: "start" }}>
          <div className="cc-card">
            <div className="cc-card-head"><span className="cc-card-title">{FD4.FIN_RISK.case.title}</span><span className="cc-nb">Detection · needs backend</span></div>
            {FD4.FIN_RISK.case.evidence.map((e) => <div key={e} className="cc-sysline" style={{ display: "flex" }}><Icon name="alert" size={12} /> {e}</div>)}
            <div className="cc-listrow-s" style={{ margin: "8px 0 12px" }}>{FD4.FIN_RISK.case.who}</div>
            {riskAct ? (
              <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)", marginBottom: 0 }}><Icon name="check" size={14} />{riskAct === "hold" ? "Payouts held on the affected bookings · reviewed by a human, audited" : riskAct === "dismissed" ? "Dismissed with explanation — a family sharing a card; noted so it never re-flags" : "Escalated to Practitioners — the relationship decision lives there"}</div>
            ) : (
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                <button className="cc-btn sm danger" onClick={() => setHoldConfirm(true)}>Hold payouts</button>
                <button className="cc-btn sm" onClick={() => { setRiskAct("dismissed"); pushToast("Dismissed — explanation recorded"); }}>Dismiss — explained</button>
                <button className="cc-btn sm" onClick={() => { setRiskAct("escalated"); onNavigate("practitioners/management"); }}>Escalate to suspension →</button>
              </div>
            )}
            <p className="cc-privacy-note" style={{ margin: "10px 0 0" }}>Reviewed by a human before anything happens — detection suggests, people decide.</p>
          </div>
          <div className="cc-card">
            <div className="cc-card-head"><span className="cc-card-title">Policy</span><button className="cc-card-link" onClick={() => onNavigate("settings/security")}>Settings <Icon name="arrowRight" size={11} /></button></div>
            {FD4.FIN_RISK.policy.map((p) => <div key={p} className="cc-listrow" style={{ padding: "8px 0" }}><Icon name="shield" size={13} color="var(--cc-text-3)" /><span className="cc-listrow-s" style={{ marginLeft: 8, color: "var(--cc-text-2)" }}>{p}</span></div>)}
          </div>
        </div>
        {holdConfirm && <ConfirmAudit icon="lock" danger title="Hold payouts on the affected bookings?" body="£126 of earnings pause until the review concludes. The practitioner is told a review is underway — kindly, without accusation." reasonLabel="Reason (required)" reasonMin={10} confirmLabel="Hold payouts" onConfirm={() => { setHoldConfirm(false); setRiskAct("hold"); pushToast("Hold applied · audited"); }} onClose={() => setHoldConfirm(false)} />}
      </>)}
    </div>
  );
}

window.CCFin4 = { Transactions };
