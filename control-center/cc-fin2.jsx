/* global React, Icon, CCPracUI, CCFinData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — F2 · REVENUE (deep)
// Streams → offering-level leaderboards + per-stream cost structure ·
// a real P&L (month-on-month, margins) · costs with unit economics ·
// budgets with pace. The 85/15 visible at every level.
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const { PageHead, Avatar } = CCPracUI;
const FD2 = CCFinData;
const f2GBP = (n) => "£" + Math.abs(n).toLocaleString(undefined, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const f2K = (n) => "£" + (n >= 1000 ? (n / 1000).toFixed(1) + "k" : Math.round(n));

const F2Spark = ({ d }) => { const m = Math.max(...d); return <span style={{ display: "inline-flex", alignItems: "flex-end", gap: 1.5, width: 44, height: 16 }}>{d.map((v, i) => <span key={i} style={{ flex: 1, height: `${(v / m) * 100}%`, borderRadius: 1, background: i === d.length - 1 ? (d[i] >= d[i - 1] ? "var(--cc-ok)" : "var(--cc-amber)") : "var(--cc-surface-3)" }} />)}</span>; };
const F2Delta = ({ now, prev }) => { const d = prev ? Math.round(((now - prev) / prev) * 100) : 0; return <span style={{ fontSize: 10.5, fontVariantNumeric: "tabular-nums", color: d > 0 ? "var(--cc-ok)" : d < 0 ? "var(--cc-amber)" : "var(--cc-text-4)" }}>{d > 0 ? "▲" : d < 0 ? "▼" : "·"} {Math.abs(d)}%</span>; };

// ─── the stream drill (offering-level) ───
function StreamDrill({ k, onBack, onNavigate }) {
  const D = FD2.FIN_DEEP[k];
  const gross = D.rows.reduce((a, r) => a + r[3], 0);
  const isHplus = k === "Heelar+";
  const stats = [
    ["Gross", f2K(gross)],
    [D.units[0].toUpperCase() + D.units.slice(1), D.count],
    [isHplus ? "ARPU" : "Avg price", f2GBP(D.avg)],
    ["Refund rate", D.refundRate + "%", D.refundRate > 5],
    ...(D.mrr ? [["MRR", f2K(D.mrr)], ["Churn", D.churn + "%/mo"], ...(D.netAdds ? [["Net adds", "+" + D.netAdds]] : [])] : []),
    ...(D.deferred ? [["Deferred", f2K(D.deferred)]] : []),
  ];
  return (
    <div>
      <button className="cc-reflink" style={{ marginBottom: 12 }} onClick={onBack}><Icon name="chevron" size={13} style={{ transform: "rotate(180deg)" }} /> All streams</button>
      <div className="cc-statband" style={{ gridTemplateColumns: `repeat(${Math.min(stats.length, 6)}, 1fr)` }}>
        {stats.map(([l, v, warn]) => <div key={l} className="cc-stat"><div className="cc-stat-label">{l}</div><div className="cc-stat-val" style={{ fontSize: 19, color: warn ? "var(--cc-amber)" : "var(--cc-text)" }}>{v}</div></div>)}
      </div>
      {D.refundNote && <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}><Icon name="alert" size={14} />Refunds {D.refundRate}% — {D.refundNote}.</div>}

      {/* offering leaderboard */}
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="trend" size={15} color="var(--cc-accent)" /><span className="cc-rsection-title">{k} by revenue · this month</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>net = practitioner 85% · platform 15%</span></div>
        <div className="cc-dt" style={{ border: "none" }}>
          <div className="cc-dt-head">
            {["#", isHplus ? "Plan" : "Offering", isHplus ? "" : "Practitioner", D.units, k === "Circles" ? "MRR" : "Gross", "Refunds", isHplus ? "Retained" : "To practitioner", isHplus ? "" : "Platform", "Trend"].filter((h, i) => h !== "" || (i !== 2 && i !== 7)).map((h, i) => (
              <span key={h + i} className="cc-dt-cell cc-dt-th" style={{ flex: i === 1 ? 1.8 : i === 2 ? 1.1 : i === 0 ? 0.3 : 0.7, justifyContent: i < 3 ? "flex-start" : "flex-end" }}>{h}</span>
            ))}
          </div>
          {D.rows.map((r, idx) => {
            const [name, prac, units, g, , trend, moves] = r;
            return (
              <div key={name} className="cc-dt-row">
                <span className="cc-dt-cell" style={{ flex: 0.3, color: "var(--cc-text-4)", fontVariantNumeric: "tabular-nums" }}>{idx + 1}</span>
                <span className="cc-dt-cell" style={{ flex: 1.8, fontWeight: 600, color: "var(--cc-text)", flexDirection: "column", alignItems: "flex-start", gap: 2 }}>
                  <span>{name}</span>
                  {moves && <span style={{ fontSize: 10.5, fontWeight: 500, color: /−|notice/.test(moves) ? "var(--cc-amber)" : "var(--cc-text-4)" }}>{moves}</span>}
                </span>
                {!isHplus && <span className="cc-dt-cell" style={{ flex: 1.1, fontSize: 12, color: "var(--cc-text-2)" }}>{prac}</span>}
                <span className="cc-dt-cell" style={{ flex: 0.7, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums" }}>{units}</span>
                <span className="cc-dt-cell" style={{ flex: 0.7, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{f2GBP(Math.round(g))}</span>
                <span className="cc-dt-cell" style={{ flex: 0.7, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", color: "var(--cc-text-4)" }}>{name === "Forest breath walk" ? "−£350" : idx === 0 && D.refundRate > 2 ? "−£" + Math.round(g * 0.02) : "—"}</span>
                <span className="cc-dt-cell" style={{ flex: 0.7, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", color: "var(--cc-text-2)" }}>{f2GBP(Math.round(g * (isHplus ? 0.5 : 0.85)))}</span>
                {!isHplus && <span className="cc-dt-cell" style={{ flex: 0.7, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", color: "var(--cc-text-3)" }}>{f2GBP(Math.round(g * 0.15))}</span>}
                <span className="cc-dt-cell" style={{ flex: 0.7, justifyContent: "flex-end" }}><F2Spark d={trend} /></span>
              </div>
            );
          })}
        </div>
      </div>

      {/* cost structure */}
      <div className="cc-card" style={{ maxWidth: 640 }}>
        <div className="cc-card-head"><span className="cc-card-title">Cost structure · {k}</span><span className="cc-listrow-s">what this stream costs the platform to deliver</span></div>
        {D.econ.map(([kk, v]) => <div key={kk} className="cc-kv" style={{ padding: "9px 0" }}><span className="cc-kv-k">{kk}</span><span className="cc-kv-v" style={{ fontSize: 12.5, maxWidth: 380, textAlign: "right" }}>{v}</span></div>)}
      </div>
    </div>
  );
}

// ─── P&L ───
function F2Pnl() {
  const P = FD2.FIN_PNL2;
  const sum = (rows, i) => rows.reduce((a, r) => a + r[i], 0);
  const revN = sum(P.revenue, 1), revP = sum(P.revenue, 2);
  const dirN = sum(P.direct, 1), dirP = sum(P.direct, 2);
  const opN = sum(P.opex, 1), opP = sum(P.opex, 2);
  const gpN = revN - dirN, gpP = revP - dirP;
  const resN = gpN - opN, resP = gpP - opP;
  const Row = ({ label, now, prev, strong, indent, tone, tip }) => (
    <div className="cc-kv" style={{ padding: strong ? "10px 0" : "7px 0", borderTop: strong ? "1px solid var(--cc-border)" : "none" }} title={tip}>
      <span className="cc-kv-k" style={{ paddingLeft: indent ? 14 : 0, fontWeight: strong ? 700 : 400, color: strong ? "var(--cc-text)" : "var(--cc-text-3)" }}>{label}{tip ? " ⓘ" : ""}</span>
      <span style={{ display: "inline-flex", gap: 18, alignItems: "baseline" }}>
        <span style={{ fontSize: 11.5, color: "var(--cc-text-4)", fontVariantNumeric: "tabular-nums", width: 70, textAlign: "right" }}>{typeof prev === "number" ? f2GBP(Math.round(prev)) : prev}</span>
        <span style={{ fontWeight: strong ? 700 : 500, fontVariantNumeric: "tabular-nums", color: tone || "var(--cc-text)", width: 78, textAlign: "right", fontSize: strong ? 14 : 12.5 }}>{typeof now === "number" ? f2GBP(Math.round(now)) : now}</span>
        <span style={{ width: 44, textAlign: "right" }}>{typeof now === "number" && typeof prev === "number" && <F2Delta now={now} prev={prev} />}</span>
      </span>
    </div>
  );
  return (
    <div className="cc-card" style={{ maxWidth: 720 }}>
      <div className="cc-card-head"><span className="cc-card-title">P&L · platform</span><span className="cc-listrow-s">May (closed) → June (open) · recognition follows delivery, not cash</span></div>
      <div className="cc-kv" style={{ padding: "4px 0" }}><span className="cc-kv-k" style={{ fontWeight: 700, color: "var(--cc-text)", fontSize: 11, letterSpacing: ".04em" }}>Recognized revenue</span><span style={{ display: "inline-flex", gap: 18 }}><span style={{ fontSize: 10.5, color: "var(--cc-text-4)", width: 70, textAlign: "right" }}>May</span><span style={{ fontSize: 10.5, color: "var(--cc-text-4)", width: 78, textAlign: "right" }}>June</span><span style={{ width: 44 }} /></span></div>
      {P.revenue.map(([l, n, p]) => <Row key={l} label={l} now={n} prev={p} indent />)}
      <Row label="Total recognized" now={revN} prev={revP} strong />
      <Row label="Deferred — annual Heelar+ & unearned installments" now={P.deferredMove[0]} prev={f2GBP(P.deferredMove[1]) + " held"} tip="Cash received, revenue not yet earned — recognized monthly as it delivers" />
      <div style={{ height: 8 }} />
      <div className="cc-kv" style={{ padding: "4px 0" }}><span className="cc-kv-k" style={{ fontWeight: 700, color: "var(--cc-text)", fontSize: 11, letterSpacing: ".04em" }}>Direct delivery costs</span><span /></div>
      {P.direct.map(([l, n, p]) => <Row key={l} label={l} now={-n} prev={-p} indent tone="var(--cc-text-2)" />)}
      <Row label={`Gross profit · ${Math.round((gpN / revN) * 100)}% margin`} now={gpN} prev={gpP} strong tone="var(--cc-ok)" />
      <div style={{ height: 8 }} />
      <div className="cc-kv" style={{ padding: "4px 0" }}><span className="cc-kv-k" style={{ fontWeight: 700, color: "var(--cc-text)", fontSize: 11, letterSpacing: ".04em" }}>Operating costs</span><span /></div>
      {P.opex.map(([l, n, p]) => <Row key={l} label={l} now={-n} prev={-p} indent tone="var(--cc-text-2)" />)}
      <Row label={`Operating result · ${Math.round((resN / revN) * 100)}% margin`} now={resN} prev={resP} strong tone="var(--cc-ok)" />
      <p className="cc-privacy-note" style={{ marginTop: 12 }}>Practitioner earnings (£26,690) never touch this statement — their money is a pass-through liability, not platform revenue.</p>
    </div>
  );
}

// ─── Costs (unit economics) + Budgets (pace) ───
function F2Costs({ closed, pushToast }) {
  const [costs, setCosts] = useState(FD2.FIN_COSTS2);
  return (
    <div style={{ maxWidth: 760 }}>
      {costs.map((g, gi) => (
        <div key={g.group} className="cc-card" style={{ padding: 0, marginBottom: 12 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="settings" size={14} color="var(--cc-accent)" /><span className="cc-rsection-title">{g.group}</span>
            <span style={{ marginLeft: "auto", fontWeight: 700, fontVariantNumeric: "tabular-nums", fontSize: 13 }}>{f2GBP(g.lines.reduce((a, l) => a + l[1], 0))}</span></div>
          {g.lines.map(([name, amt, unit, trend, delta], li) => (
            <div key={name} className="cc-listrow" style={{ padding: "10px 16px", alignItems: "center" }}>
              <div className="cc-listrow-main">
                <span className="cc-listrow-t" style={{ fontWeight: 500 }}>{name}</span>
                <span className="cc-listrow-s">{unit}</span>
              </div>
              <F2Spark d={trend} />
              <span style={{ width: 52, textAlign: "right" }}><F2Delta now={100 + delta} prev={100} /></span>
              {closed ? <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", width: 90, textAlign: "right" }}>{f2GBP(amt)}</span>
                : <input className="cc-input" style={{ width: 90, textAlign: "right", height: 32, marginLeft: 8 }} type="number" value={amt}
                  onChange={(e) => setCosts((p) => p.map((gg, gj) => gj === gi ? { ...gg, lines: gg.lines.map((ll, lj) => lj === li ? [ll[0], +e.target.value || 0, ll[2], ll[3], ll[4]] : ll) } : gg))} />}
            </div>
          ))}
        </div>
      ))}
      <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}>
        <Icon name="check" size={14} />Delivery costs scale with healing delivered (£920 ≈ 3% of gross) — practitioner-side processing passes through; the platform gets cheaper per session as it grows.
      </div>
    </div>
  );
}
function F2Budgets() {
  return (
    <div className="cc-card" style={{ maxWidth: 680 }}>
      {FD2.FIN_BUDGETS2.map(([k, budget, spent, pace, status]) => (
        <div key={k} style={{ marginBottom: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
            <span className="cc-listrow-t" style={{ fontWeight: 500 }}>{k}</span>
            <span style={{ display: "inline-flex", gap: 10, alignItems: "baseline" }}>
              <span style={{ fontSize: 12, color: "var(--cc-text-3)", fontVariantNumeric: "tabular-nums" }}>{f2GBP(spent)} of {f2GBP(budget)}</span>
              <span className="cc-pill sm" style={{ background: status === "over" ? "var(--cc-amber-soft)" : status === "watch" ? "var(--cc-amber-soft)" : "var(--cc-accent-soft)", color: status === "over" ? "var(--cc-amber)" : status === "watch" ? "var(--cc-warn)" : "var(--cc-ok)" }}>{status === "over" ? "Over" : status === "watch" ? "Watch" : "On track"}</span>
            </span>
          </div>
          <div className="cc-segment-bar" style={{ marginBottom: 5 }}><span style={{ width: Math.min(100, (spent / budget) * 100) + "%", background: status === "over" ? "var(--cc-amber)" : status === "watch" ? "var(--cc-warn)" : "var(--cc-accent)" }} /></div>
          <div className="cc-listrow-s">{pace}</div>
        </div>
      ))}
      <p className="cc-privacy-note" style={{ margin: 0 }}>Pace = spend so far projected to month-end. Budgets inform, they don't alarm — Over and Watch explain themselves.</p>
    </div>
  );
}

// ─── the room ───
function Revenue({ onNavigate, pushToast, initialTab }) {
  const [tab, setTab] = useState(initialTab || "streams");
  const [period, setPeriod] = useState("June (open)");
  const [drill, setDrill] = useState(null);
  const [hplusOpen, setHplusOpen] = useState(false);
  const [closeItems, setCloseItems] = useState(FD2.FIN_CLOSE);
  const closed = period !== "June (open)";
  const H = FD2.FIN_HONESTY;

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Revenue" subtitle={`${f2GBP(H.gross)} gross · ${f2GBP(H.toPracs)} to practitioners · ${f2GBP(H.platform)} platform`}
        crumbs={[{ label: "Money" }, { label: "Financial" }, { label: "Revenue" }]} onNavigate={onNavigate}
        actions={<>
          <div className="cc-period">{["June (open)", "May", "April"].map((p) => <button key={p} className={period === p ? "on" : ""} onClick={() => { setPeriod(p); }}>{p}</button>)}</div>
          {closed && <span className="cc-pill sm" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}><Icon name="lock" size={11} /> Closed · locked</span>}
        </>} />

      <div className="cc-tabs" style={{ marginBottom: 16 }}>
        {[["streams", "Streams"], ["pnl", "P&L"], ["costs", "Costs"], ["budgets", "Budgets"], ["close", "Close"]].map(([k, l]) => <button key={k} className={"cc-tab" + (tab === k ? " on" : "")} onClick={() => { setTab(k); setDrill(null); }}>{l}</button>)}
      </div>

      {tab === "streams" && (drill ? <StreamDrill k={drill} onBack={() => setDrill(null)} onNavigate={onNavigate} /> : (<>
        <div className="cc-card" style={{ padding: 0, marginBottom: 12 }}>
          <div className="cc-dt" style={{ border: "none" }}>
            <div className="cc-dt-head">
              {["Stream", "Gross", "Practitioner 85%", "Platform 15%", "Refund rate", ""].map((h, i) => <span key={h + i} className="cc-dt-cell cc-dt-th" style={{ flex: i === 0 ? 1.6 : i === 5 ? 0.3 : 1, justifyContent: i === 0 ? "flex-start" : "flex-end" }}>{h}</span>)}
            </div>
            {FD2.FIN_STREAMS.map((s) => {
              const D = FD2.FIN_DEEP[s.k];
              const prac = s.hplus || s.ref ? null : s.gross * 0.85;
              const plat = s.hplus ? s.gross : s.ref ? null : s.gross * 0.15;
              return (
                <React.Fragment key={s.k}>
                  <div className={"cc-dt-row" + (s.ref ? "" : " click")} style={s.ref ? { opacity: .65 } : { cursor: "pointer" }} onClick={() => !s.ref && (s.hplus ? setDrill("Heelar+") : D ? setDrill(s.k) : null)}>
                    <span className="cc-dt-cell" style={{ flex: 1.6, fontWeight: 600, color: "var(--cc-text)", flexDirection: "column", alignItems: "flex-start", gap: 2 }}>
                      <span>{s.k}{s.ref && <span className="cc-sesschip" style={{ marginLeft: 8, background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>owned by the Bazaar engine →</span>}</span>
                      {D && <span style={{ fontSize: 10.5, fontWeight: 500, color: "var(--cc-text-4)" }}>{D.count} {D.units}{D.mrr ? ` · MRR ${f2K(D.mrr)} · churn ${D.churn}%` : ""}{D.deferred ? ` · ${f2K(D.deferred)} deferred` : ""}</span>}
                    </span>
                    <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{f2GBP(s.gross)}</span>
                    <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", color: "var(--cc-text-2)" }}>{prac == null ? "—" : f2GBP(prac)}</span>
                    <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", color: "var(--cc-text-2)" }}>{plat == null ? "—" : f2GBP(plat)}</span>
                    <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", color: D && D.refundRate > 5 ? "var(--cc-amber)" : "var(--cc-text-3)" }}>{D ? D.refundRate + "%" : "—"}</span>
                    <span className="cc-dt-cell" style={{ flex: 0.3, justifyContent: "flex-end" }}>{!s.ref && <Icon name="chevron" size={13} color="var(--cc-text-4)" />}</span>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
        <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}>
          <Icon name="check" size={15} />{f2GBP(H.gross)} gross · {f2GBP(H.toPracs)} to practitioners · {f2GBP(H.platform)} platform — Stripe's processing fee passes through on the practitioner side, itemised on every ledger row, never a platform cost. Click any stream for its offerings.
        </div>
      </>))}

      {tab === "pnl" && <F2Pnl />}
      {tab === "costs" && <F2Costs closed={closed} pushToast={pushToast} />}
      {tab === "budgets" && <F2Budgets />}

      {tab === "close" && (
        <div className="cc-card" style={{ maxWidth: 620 }}>
          <div className="cc-card-head"><span className="cc-card-title">Month-end close · May</span><span className="cc-listrow-s">{closeItems.filter((c) => c.done).length} of {closeItems.length} complete</span></div>
          {closeItems.map((c, i) => (
            <div key={c.t} className="cc-listrow" style={{ padding: "10px 0" }}>
              <span className={"cc-check" + (c.done ? " on" : "")} style={{ width: 18, height: 18 }}>{c.done && <Icon name="check" size={12} />}</span>
              <div className="cc-listrow-main" style={{ marginLeft: 10 }}>
                <span className="cc-listrow-t" style={{ fontWeight: 500 }}>{c.t}</span>
                <span className="cc-listrow-s">{c.done ? `completed · ${c.done}` : "outstanding"}</span>
              </div>
              {!c.done && <button className="cc-btn sm primary" onClick={() => { setCloseItems((p) => p.map((x, j) => j === i ? { ...x, done: "Aryan · just now" } : x)); pushToast("Accountant export downloaded · CSV with tax-line fields · close item complete"); }}>Export CSV</button>}
            </div>
          ))}
          <p className="cc-privacy-note" style={{ marginTop: 8 }}>Tax handling is fields + a clean export — the engine waits on the accountant's steer, never a UI guess.</p>
        </div>
      )}
    </div>
  );
}

window.CCFin2 = { Revenue };
