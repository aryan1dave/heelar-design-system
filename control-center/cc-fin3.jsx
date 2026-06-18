/* global React, Icon, CCPracUI, CCFinData, CCFin1, CCPracFlows2 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — F3 · PAYOUTS (the operational heart)
// The mixed-rail Friday run · per-practitioner ledgers (one ledger,
// three windows) · the monthly pool run · year-end reporting · dormant.
// Settled-only pays; every pending row shows its settle date.
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const { PageHead, Avatar, ConfirmAudit } = CCPracUI;
const FD3 = CCFinData;
const fGBP = (n) => "£" + Math.abs(n).toLocaleString(undefined, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

const TYPE_TONE = { earning: ["var(--cc-ok)", "Earning"], refund: ["var(--cc-amber)", "Refund reversal"], "no-show": ["var(--cc-warn)", "No-show charge"], pool: ["var(--cc-accent)", "Pool"], payout: ["var(--cc-text-3)", "Payout"] };

// ─── 3b · per-practitioner ledger ───
function FinLedger({ id, onNavigate, pushToast }) {
  const L = FD3.FIN_LEDGERS[id] || FD3.FIN_LEDGERS.maya;
  const [mismatch, setMismatch] = useState(false);
  const [methodOpen, setMethodOpen] = useState(false);
  const [hold, setHold] = useState(false);
  const [manual, setManual] = useState(false);
  const blocked = L.railState !== "ok";

  return (
    <div className="cc-page cc-rise">
      <PageHead crumbs={[{ label: "Money" }, { label: "Payouts", route: "financial/payouts" }, { label: L.name }]} onNavigate={onNavigate}
        title={L.name} subtitle="Per-practitioner ledger — one ledger, three windows"
        actions={<div style={{ display: "flex", gap: 6 }}>
          <button className="cc-btn sm" onClick={() => setManual(true)}><Icon name="payout" size={14} /> Manual payout</button>
          <button className="cc-btn sm" onClick={() => setHold(true)}><Icon name="lock" size={14} /> Hold</button>
          <button className="cc-btn sm" onClick={() => setMethodOpen(true)}><Icon name="settings" size={14} /> Payout method</button>
        </div>} />

      {/* header strip */}
      <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 13, flexWrap: "wrap", marginBottom: 12 }}>
        <Avatar name={L.name} colour={L.col} size={40} />
        <div style={{ flex: 1, minWidth: 200 }}>
          <div className="cc-cellname-name" style={{ fontSize: 14 }}>{L.name}
            <span className="cc-pill sm" style={{ marginLeft: 8, background: blocked ? "var(--cc-amber-soft)" : "var(--cc-accent-soft)", color: blocked ? "var(--cc-amber)" : "var(--cc-ok)" }}>{L.rail}</span>
          </div>
          {blocked && <div className="cc-listrow-s" style={{ color: "var(--cc-amber)", marginTop: 3 }}>{L.railLine} · <button className="cc-reflink" style={{ color: "var(--cc-amber)" }} onClick={() => pushToast("Nudge sent — templated, logged")}>Nudge</button></div>}
          {L.negative && <div className="cc-listrow-s" style={{ marginTop: 3 }}>{L.negative}</div>}
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="cc-stat-label">Balance</div>
          <div className="cc-stat-val" style={{ fontSize: 22, color: L.balance < 0 ? "var(--cc-amber)" : "var(--cc-text)" }}>{L.balance < 0 ? "−" : ""}{fGBP(L.balance)}</div>
        </div>
      </div>

      {L.challenge && (
        <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>
          <Icon name="return" size={15} /><span style={{ flex: 1 }}><b>Reversal challenged.</b> {L.challenge} Payouts never pause for a challenge — review it in Money command.</span>
          <button className="cc-btn sm" onClick={() => onNavigate("financial/command")}>Review</button>
        </div>
      )}

      {/* reconciliation banner */}
      {mismatch ? (
        <div className="cc-care" style={{ borderColor: "var(--cc-amber)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>
          <Icon name="alert" size={16} /><span style={{ flex: 1 }}><b>Reconciliation mismatch.</b> This window shows {fGBP(L.balance)}; {L.name.split(" ")[0]}'s Earnings screen computes {fGBP(L.balance + 12)}. A discrepancy is a bug, never a rounding story — payouts for this practitioner pause until resolved.</span>
          <button className="cc-btn sm" onClick={() => setMismatch(false)}>Mark investigated</button>
        </div>
      ) : (
        <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}>
          <Icon name="check" size={15} />Matches {L.name.split(" ")[0]}'s Earnings screen and their admin profile — one ledger, three windows ✓
          <button className="cc-reflink" style={{ marginLeft: "auto", color: "var(--cc-accent)" }} onClick={() => setMismatch(true)}>Simulate mismatch</button>
        </div>
      )}

      {/* the ledger */}
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="doc" size={15} color="var(--cc-accent)" /><span className="cc-rsection-title">creator.transaction</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>pending → settled → reversed</span></div>
        {L.rows.map((r, i) => {
          const [type, desc, amt, status, date, src] = r;
          const [tone, label] = TYPE_TONE[type];
          return (
            <div key={i} className="cc-listrow" style={{ padding: "10px 16px" }}>
              <span className="cc-pill sm" style={{ background: "var(--cc-surface-3)", color: tone, width: 110, justifyContent: "center" }}>{label}</span>
              <div className="cc-listrow-main" style={{ marginLeft: 10 }}>
                <span className="cc-listrow-t" style={{ fontWeight: 500 }}>{desc}</span>
                <span className="cc-listrow-s">{date}{src && <> · <button className="cc-reflink" onClick={() => onNavigate(src)}>source <Icon name="arrowRight" size={10} /></button></>}</span>
              </div>
              <span className="cc-pill sm" style={{ background: /failed/.test(status) ? "var(--cc-amber-soft)" : /pending/.test(status) ? "var(--cc-amber-soft)" : "var(--cc-surface-3)", color: /failed/.test(status) ? "var(--cc-amber)" : /pending/.test(status) ? "var(--cc-warn)" : "var(--cc-text-3)", marginRight: 10 }}>{status}</span>
              <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", color: amt < 0 ? "var(--cc-amber)" : "var(--cc-text)", width: 90, textAlign: "right" }}>{amt < 0 ? "−" : ""}{fGBP(amt)}</span>
            </div>
          );
        })}
      </div>

      {methodOpen && (
        <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setMethodOpen(false); }}>
          <div className="cc-drawer" style={{ width: 420 }}>
            <div className="cc-drawer-head"><div><h2>Payout method · {L.name}</h2><p>The rail changes; the ledger never does.</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={() => setMethodOpen(false)}><Icon name="close" size={16} /></button></div>
            <div className="cc-drawer-body">
              {[["Stripe Connect", "supported-country default · destination charges", L.rail.includes("Connect")], ["Stripe Global Payouts", "adopt per-country as Stripe opens it · preview = pausable", false], ["Wise", "broad coverage incl. IDR · recipient verification · honest FX", L.rail.includes("Wise")], ["Manual batch", "founder-executed · always on the ledger, never off-books", false]].map(([n, d, on]) => (
                <div key={n} className={"cc-radiocard" + (on ? " on" : "")} style={{ width: "100%", marginBottom: 8 }}>
                  <span className="cc-radio" /><span style={{ flex: 1 }}><span className="cc-radiocard-t">{n}</span><span className="cc-radiocard-d">{d}</span></span>
                </div>
              ))}
              <div className="cc-2fa-label">Cadence</div>
              <div className="cc-seg2" style={{ marginBottom: 12 }}>
                <button type="button" className="on">Weekly · Friday (default)</button>
                <button type="button" onClick={() => pushToast("Monthly cadence noted — fewer Wise fees for small earners; takes effect next cycle")}>Monthly — saves rail fees</button>
              </div>
              <div className="cc-2fa-label" style={{ marginTop: 0 }}>Minimum payout</div>
              <p className="cc-listrow-s" style={{ margin: "0 0 12px" }}>Balances under £25 roll to the next run automatically — visible on the ledger, never silent.</p>
              {blocked && <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginBottom: 0 }}><Icon name="alert" size={14} />{L.railLine}. Update the bank details or re-run onboarding; the failed £206 retries automatically once fixed.</div>}
              <div className="cc-audit-note" style={{ marginTop: 12 }}><Icon name="lock" size={15} />New bank details hold payouts for 48 hours — takeover protection. {L.name.split(" ")[0]} is notified at their verified email, and the change shows on their ledger.</div>
            </div>
            <div className="cc-drawer-foot"><button className="cc-btn ghost" onClick={() => setMethodOpen(false)}>Close</button><button className="cc-btn primary" onClick={() => { setMethodOpen(false); pushToast("Method updated · 48h cooling-off before the next payout · failed payout retries after · audited"); }}>Save method</button></div>
          </div>
        </div>
      )}
      {hold && <ConfirmAudit icon="lock" danger title={`Hold ${L.name}'s payouts?`} body="Earnings keep accruing on the ledger; nothing pays out until the hold lifts. Used for vetting or dispute windows." reasonLabel="Reason (required)" reasonMin={10} confirmLabel="Apply hold" onConfirm={() => { setHold(false); pushToast("Hold applied · " + L.name + " notified · audited"); }} onClose={() => setHold(false)} />}
      {manual && <ConfirmAudit icon="payout" title={`Manual payout to ${L.name}?`} body={`Pays the settled balance (${fGBP(Math.max(L.balance, 0))}) now, outside the Friday rhythm. Audited with your name.`} reasonLabel="Reason (required)" reasonMin={10} confirmLabel="Pay now" onConfirm={() => { setManual(false); pushToast(`Manual payout executed · ${fGBP(Math.max(L.balance, 0))} · audited`); }} onClose={() => setManual(false)} />}
    </div>
  );
}

// ─── 3a · the Friday run + 3c pool + 3d year-end + 3e dormant ───
function Payouts({ onNavigate, pushToast }) {
  const [tab, setTab] = useState("run");
  const [stage, setStage] = useState("pre"); // pre | preview | confirm | processing | results
  const [poolStage, setPoolStage] = useState("preview");
  const [statement, setStatement] = useState(false);
  const [yeStage, setYeStage] = useState("missing");
  const [manualDone, setManualDone] = useState(false);
  const R = FD3.FIN_RUN;

  const process = () => { setStage("processing"); setTimeout(() => setStage("results"), 1600); };

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Payouts" subtitle="Rails, runs and ledgers — settled funds only, every Friday"
        crumbs={[{ label: "Money" }, { label: "Financial" }, { label: "Payouts" }]} onNavigate={onNavigate}
        actions={<div className="cc-period">{[["run", "The Friday run"], ["pool", "The pool run"], ["yearend", "Year-end"], ["dormant", "Dormant"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>} />

      {tab === "run" && (<>
        {stage === "pre" && (
          <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
            <Icon name="payout" size={20} color="var(--cc-accent)" />
            <div style={{ flex: 1 }}><div className="cc-card-title">{R.date} · {R.count} practitioners · {fGBP(R.total)}</div><div className="cc-listrow-s">Settled funds only — pending rows wait for their settle dates. {R.holidayNote}</div></div>
            <button className="cc-btn primary" onClick={() => setStage("preview")}>Preview the run</button>
          </div>
        )}
        {(stage === "preview" || stage === "confirm" || stage === "processing" || stage === "results") && (<>
          {R.rails.map((rail) => (
            <div key={rail.rail} className="cc-card" style={{ padding: 0, marginBottom: 10 }}>
              <div className="cc-rsection-head" style={{ cursor: "default" }}>
                <Icon name={rail.rail === "Manual" ? "doc" : "payout"} size={15} color="var(--cc-accent)" />
                <span className="cc-rsection-title">{rail.rail} · {rail.n} · {fGBP(rail.total)}</span>
                {rail.fx && <span className="cc-listrow-s" style={{ marginLeft: 8 }}>{rail.fx}</span>}
                {stage === "results" && <span className="cc-pill sm" style={{ marginLeft: "auto", background: rail.rail === "Stripe Connect" ? "var(--cc-amber-soft)" : "var(--cc-accent-soft)", color: rail.rail === "Stripe Connect" ? "var(--cc-amber)" : "var(--cc-ok)" }}>{rail.rail === "Stripe Connect" ? "17 paid · 2 failed" : rail.rail === "Manual" ? (manualDone ? "executed ✓" : "instruction ready") : "3 paid ✓"}</span>}
              </div>
              {rail.rows.map(([name, amt, flag, chip]) => {
                const failed = stage === "results" && (name === "Maya R." || name === "Jon Park");
                return (
                  <div key={name} className="cc-listrow" style={{ padding: "9px 16px" }}>
                    <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{name}</span>
                      <span className="cc-listrow-s">{chip}{flag && flag.startsWith("fx:") ? ` · ${fGBP(amt)} → ${flag.slice(3)}` : ""}{flag === "negative" ? " · netting −£38 against earnings" : ""}</span></div>
                    {stage === "results" ? (
                      failed ? <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>{name === "Maya R." ? "bank account closed" : "account restricted"}</span>
                        <button className="cc-btn sm" onClick={() => onNavigate("financial/ledger/" + (name === "Maya R." ? "maya" : "jon"))}>Fix method</button>
                        <button className="cc-btn sm primary" onClick={() => pushToast("Retry queued — runs against the fixed method")}>Retry</button></span>
                        : rail.rail === "Manual" ? (manualDone ? <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>executed · ref WB-2241</span>
                          : <button className="cc-btn sm primary" onClick={() => { setManualDone(true); pushToast("Marked executed · reference WB-2241 · on the ledger"); }}>Mark executed + reference</button>)
                          : <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>paid ✓</span>
                    ) : (
                      <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{amt === 0 ? "—" : fGBP(amt)}</span>
                    )}
                  </div>
                );
              })}
              {rail.more && <div className="cc-listrow-s" style={{ padding: "6px 16px 12px" }}>+ {rail.more} more practitioners</div>}
            </div>
          ))}
          <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10, background: "var(--cc-surface-2)", boxShadow: "none" }}>
            <Icon name="clock" size={15} color="var(--cc-text-3)" />
            <span className="cc-listrow-s" style={{ flex: 1 }}>{R.lagGroup.label} · {R.lagGroup.n} practitioners · {fGBP(R.lagGroup.total)}</span>
          </div>
          {R.quietGroups.map((qg) => (
            <div key={qg.label} className="cc-card" style={{ padding: 0, marginBottom: 10, background: "var(--cc-surface-2)", boxShadow: "none" }}>
              <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name={qg.icon} size={14} color="var(--cc-text-3)" /><span className="cc-rsection-title" style={{ fontSize: 12 }}>{qg.label}</span></div>
              {qg.rows.map(([n, amt, why]) => (
                <div key={n} className="cc-listrow" style={{ padding: "8px 16px" }}>
                  <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{n}</span><span className="cc-listrow-s">{why}</span></div>
                  <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", color: "var(--cc-text-3)" }}>{fGBP(amt)}</span>
                  {/suspended/i.test(n) && <button className="cc-btn ghost sm" style={{ marginLeft: 8, color: "var(--cc-amber)" }} onClick={() => pushToast("Fraud hold applied — the only thing that stops earned money · reason required · audited")}>Fraud hold</button>}
                </div>
              ))}
            </div>
          ))}
          {stage === "preview" && <div style={{ display: "flex", gap: 8 }}><button className="cc-btn primary" onClick={() => setStage("confirm")}>Process run</button><button className="cc-btn ghost" onClick={() => setStage("pre")}>Back</button></div>}
          {stage === "processing" && <div className="cc-card" style={{ textAlign: "center" }}><div className="cc-progress"><span style={{ animationDuration: "1.6s" }} /></div><div className="cc-listrow-s" style={{ marginTop: 10 }}>Executing Stripe + Wise batches — Manual becomes an instruction…</div></div>}
          {stage === "results" && <div className="cc-sysline" style={{ display: "flex" }}><Icon name="check" size={12} /> Run recorded · 20 paid · 2 failed (retryable) · 1 manual · audited under your name</div>}
        </>)}
        {stage === "confirm" && (
          <ConfirmAudit icon="payout" title={`Pays ${R.count} practitioners ${fGBP(R.total)}`} body={`Stripe and Wise execute now; the manual row produces its instruction. Failures return with reasons and retry paths. ${R.twoPerson} Audited.`}
            reasonLabel={null} reasonMin={0} confirmLabel="Process the run" onConfirm={process} onClose={() => setStage("preview")} />
        )}

        {/* quick ledger links + history */}
        <div className="cc-card-grid-2" style={{ marginTop: 14 }}>
          <div className="cc-card" style={{ padding: 0 }}>
            <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="user" size={15} color="var(--cc-accent)" /><span className="cc-rsection-title">Per-practitioner ledgers</span></div>
            {[["maya", "Maya R.", "#0F4E29", "method failed · £206 held"], ["aaron", "Aaron T.", "#A96127", "negative −£38 · recovering"], ["putu", "Putu Ardika", "#0E7490", "Wise · IDR · verified"], ["jon", "Jon Park", "#6F5CA7", "Connect restricted"]].map(([id, n, c, s]) => (
              <div key={id} className="cc-listrow click" style={{ padding: "9px 16px", cursor: "pointer" }} onClick={() => onNavigate("financial/ledger/" + id)}>
                <Avatar name={n} colour={c} size={26} /><div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{n}</span><span className="cc-listrow-s">{s}</span></div><Icon name="arrowRight" size={13} color="var(--cc-text-4)" />
              </div>
            ))}
          </div>
          <div className="cc-card" style={{ padding: 0 }}>
            <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="clock" size={15} color="var(--cc-accent)" /><span className="cc-rsection-title">Run history</span></div>
            {R.history.map(([d, s]) => <div key={d} className="cc-listrow" style={{ padding: "9px 16px" }}><div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{d}</span><span className="cc-listrow-s">{s}</span></div></div>)}
          </div>
        </div>
      </>)}

      {tab === "pool" && (
        <div className="cc-card" style={{ padding: 0 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="star2" size={15} color="var(--cc-accent)" /><span className="cc-rsection-title">May pool · {fGBP(FD3.FIN_POOL.pot)} · 50% of Heelar+ MRR</span>
            {poolStage === "distributed" ? <span className="cc-pill sm" style={{ marginLeft: "auto", background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Distributed · statements issued</span>
              : <button className="cc-btn sm primary" style={{ marginLeft: "auto" }} onClick={() => { setPoolStage("distributed"); pushToast("Pool distributed · 37 statements issued · audited"); }}>Distribute</button>}
          </div>
          {FD3.FIN_POOL.rows.map(([n, share, amt]) => (
            <div key={n} className="cc-listrow" style={{ padding: "9px 16px" }}>
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{n}</span><span className="cc-listrow-s">engagement share {share}% — the C5 calculation</span></div>
              <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{fGBP(amt)}</span>
            </div>
          ))}
          <div style={{ padding: "10px 16px 14px" }}>
            <button className="cc-btn sm" onClick={() => setStatement(true)}>View Maya's statement — as she sees it</button>
            <p className="cc-privacy-note" style={{ margin: "10px 0 0" }}>The pool is never a black box: every statement shows the share, the maths, and where to see it in their Studio.</p>
          </div>
        </div>
      )}

      {tab === "yearend" && (
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Generate {FD3.FIN_YEAREND.year} earnings statements</span><span className="cc-nb">Format · needs advisor confirm</span></div>
          <p className="cc-listrow-s" style={{ marginBottom: 12 }}>{FD3.FIN_YEAREND.eligible} UK/EU practitioners in scope (DAC7/UK reporting). The missing-identifier list surfaces first.</p>
          {yeStage === "missing" ? (<>
            {FD3.FIN_YEAREND.missing.map(([n, w]) => <div key={n} className="cc-listrow"><Icon name="alert" size={14} color="var(--cc-warn)" /><div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{n}</span><span className="cc-listrow-s">{w}</span></div></div>)}
            <button className="cc-btn sm primary" style={{ marginTop: 10 }} onClick={() => { setYeStage("ready"); pushToast("Identifier requests sent — kind, with the why"); }}>Request missing identifiers</button>
          </>) : yeStage === "ready" ? (
            <button className="cc-btn primary" onClick={() => { setYeStage("run"); pushToast("41 statements generated + authority export file ready"); }}>Run — generate statements + export</button>
          ) : (
            <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)", marginBottom: 0 }}><Icon name="check" size={15} />41 statements issued · authority export downloaded · logged.</div>
          )}
        </div>
      )}

      {tab === "dormant" && (
        <div className="cc-card" style={{ padding: 0 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="clock" size={15} color="var(--cc-text-3)" /><span className="cc-rsection-title">Dormant balances · aging</span></div>
          {FD3.FIN_DORMANT.map(([n, amt, s]) => (
            <div key={n} className="cc-listrow" style={{ padding: "10px 16px" }}>
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{n}</span><span className="cc-listrow-s">{s} · dormant at 12 months → held, reclaimable</span></div>
              <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{fGBP(amt)}</span>
            </div>
          ))}
        </div>
      )}

      {statement && (
        <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setStatement(false); }}>
          <div className="cc-modal" style={{ maxWidth: 460 }}>
            <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="star2" size={18} /></div><div><h2>May pool statement · Maya R.</h2><p>As she sees it in her Studio.</p></div></div>
            <div className="cc-modal-body">
              <div className="cc-card" style={{ background: "var(--cc-surface-2)", boxShadow: "none" }}>
                <p style={{ fontSize: 13, color: "var(--cc-text-2)", lineHeight: 1.65, margin: 0 }}>{FD3.FIN_POOL.statement.line}</p>
                <div className="cc-kv" style={{ marginTop: 10 }}><span className="cc-kv-k">Your share</span><span className="cc-kv-v">{FD3.FIN_POOL.statement.share}%</span></div>
                <div className="cc-kv"><span className="cc-kv-k">Paid to your ledger</span><span className="cc-kv-v">{fGBP(FD3.FIN_POOL.statement.amount)}</span></div>
              </div>
            </div>
            <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={() => setStatement(false)}>Close</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

window.CCFin3 = { Payouts, FinLedger };
