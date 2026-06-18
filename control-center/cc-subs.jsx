/* global React, Icon, CCSubsData, CCPracUI, CCPracFlows */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — 13 · CLIENTS › SUBSCRIPTIONS (Heelar+)
// Metrics + subscriber list + per-subscriber lifecycle (confirmed+audited).
// Cancellation is honest + dignified — no dark patterns, respect period-end.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const SB = CCSubsData;
const { PageHead, Avatar, FilterPills, DataTable } = CCPracUI;
const SMODAL = CCPracFlows.Modal;
const { ConfirmAudit } = CCPracUI;

const money = (n) => "£" + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const PlanPill = ({ plan }) => <span className="cc-tier" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-2)" }}>{plan === "annual" ? "Annual" : "Monthly"}</span>;
const SubStatus = ({ status }) => { const m = SB.SUB_STATUS_META[status]; return <span className="cc-pill sm" style={{ background: m.soft, color: m.tone }}>{m.label}</span>; };

const invoicesFor = (s) => SB.SUB_INVOICES[s._id] || (s.status === "trial" ? [] : [
  { id: "in_" + s._id + "1", date: s.current_period_end.replace(/^(ends |retry |ended )/, ""), amount: s.plan_type === "annual" ? 71.88 : 9.99, status: s.status === "failed" ? "Failed" : "Paid" },
  { id: "in_" + s._id + "0", date: "1 month earlier", amount: s.plan_type === "annual" ? 71.88 : 9.99, status: "Paid" },
]);

// ─── Per-subscriber panel ───
function SubscriberPanel({ sub, onClose, pushToast }) {
  const [confirm, setConfirm] = useState(null);
  const invoices = invoicesFor(sub);
  const isActive = sub.status === "active";
  const isTrial = sub.status === "trial";
  const isCancelled = sub.status === "cancelled";
  const isFailed = sub.status === "failed";

  const act = (cfg) => setConfirm(cfg);

  return (
    <SMODAL wide title={null} onClose={onClose}>
      <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 16 }}>
        <Avatar name={sub.name} colour={sub.colour} size={44} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="cc-cellname-name" style={{ fontSize: 15 }}>{sub.name} <SubStatus status={sub.status} /> <PlanPill plan={sub.plan_type} /></div>
          <div className="cc-cellname-sub">{sub.email}</div>
        </div>
        <button className="cc-btn ghost sm" onClick={() => pushToast("Opening " + sub.name + "'s 360")}>Open client 360 <Icon name="arrowRight" size={13} /></button>
      </div>

      {sub.cancel_at_period_end && (
        <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginBottom: 14 }}>
          <Icon name="clock" size={16} />Set to cancel at the end of the period. They keep Heelar+ until <b style={{ margin: "0 3px" }}>{sub.current_period_end}</b>, then it ends — no surprise charge.</div>
      )}

      <div className="cc-card" style={{ padding: 0, marginBottom: 16 }}>
        {[["Plan", sub.plan_type === "annual" ? "Heelar+ Annual" : "Heelar+ Monthly"],
          ["Price", isTrial ? "Free trial" : money(sub.price) + (sub.plan_type === "annual" ? " / year" : " / month")],
          ["Status", SB.SUB_STATUS_META[sub.status].label],
          [isTrial ? "Trial ends" : isCancelled ? "Ended" : isFailed ? "Payment retry" : "Renews", sub.current_period_end.replace(/^(ends |retry |ended )/, "")],
        ].map(([k, v]) => <div key={k} className="cc-kv" style={{ padding: "11px 16px" }}><span className="cc-kv-k">{k}</span><span className="cc-kv-v">{v}</span></div>)}
      </div>

      {/* actions — contextual + honest */}
      <div className="cc-2fa-label" style={{ marginTop: 0 }}>Manage subscription</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {isFailed && <button className="cc-btn sm primary" onClick={() => act({ kind: "retry" })}><Icon name="return" size={14} /> Retry payment</button>}
        {isActive && !sub.cancel_at_period_end && <button className="cc-btn sm" onClick={() => act({ kind: "cape" })}><Icon name="clock" size={14} /> Cancel at period end</button>}
        {isActive && sub.cancel_at_period_end && <button className="cc-btn sm primary" onClick={() => act({ kind: "keep" })}><Icon name="check" size={14} /> Keep subscription</button>}
        {(isActive || isFailed) && <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => act({ kind: "cancel" })}><Icon name="close" size={14} /> Cancel now</button>}
        {isTrial && <button className="cc-btn sm primary" onClick={() => act({ kind: "convert" })}>Convert to paid now</button>}
        {isTrial && <button className="cc-btn sm" onClick={() => act({ kind: "cancel" })}>Cancel trial</button>}
        {isCancelled && <button className="cc-btn sm primary" onClick={() => act({ kind: "reactivate" })}><Icon name="return" size={14} /> Reactivate</button>}
        {!isTrial && <button className="cc-btn sm" onClick={() => act({ kind: "refund" })}><Icon name="payout" size={14} /> Issue refund</button>}
      </div>

      {/* invoices */}
      <div className="cc-2fa-label" style={{ marginTop: 0 }}>Invoices</div>
      {invoices.length === 0 ? <div className="cc-listrow-s" style={{ padding: "4px 0 8px" }}>No invoices yet — still on trial.</div> : (
        <div className="cc-card" style={{ padding: "2px 16px" }}>
          {invoices.map((inv) => (
            <div key={inv.id} className="cc-listrow">
              <div className="cc-listrow-main"><span className="cc-listrow-t">{money(inv.amount)}</span><span className="cc-listrow-s">{inv.date} · {inv.id}</span></div>
              <span className="cc-pill sm" style={{ background: inv.status === "Paid" ? "var(--cc-accent-soft)" : "var(--cc-amber-soft)", color: inv.status === "Paid" ? "var(--cc-ok)" : "var(--cc-amber)" }}>{inv.status}</span>
              <button className="cc-btn ghost sm" style={{ marginLeft: 8 }} onClick={() => pushToast("Invoice " + inv.id + " downloaded")}><Icon name="doc" size={13} /></button>
            </div>
          ))}
        </div>
      )}

      {confirm && (() => {
        const C = {
          cape: { icon: "clock", danger: false, title: `Cancel ${sub.name}'s subscription at period end?`, body: `They keep Heelar+ until ${sub.current_period_end}, then it ends. No further charges. They can change their mind any time before then.`, label: "Schedule cancellation", reason: false },
          cancel: { icon: "close", danger: true, title: `Cancel ${sub.name} now?`, body: "Access ends immediately. If they've paid for time they won't use, consider a refund — it's the fair thing.", label: "Cancel now", reason: true },
          keep: { icon: "check", danger: false, title: "Keep this subscription?", body: "Removes the scheduled cancellation. It renews as normal.", label: "Keep subscription", reason: false },
          reactivate: { icon: "return", danger: false, title: `Reactivate ${sub.name}?`, body: "Starts a fresh billing period today. They'll be charged at the next cycle.", label: "Reactivate", reason: false },
          refund: { icon: "payout", danger: false, title: `Issue a refund to ${sub.name}?`, body: `Refunds the last payment of ${money(sub.plan_type === "annual" ? 71.88 : 9.99)} to their card. Takes 5–10 days to land.`, label: "Issue refund", reason: true },
          retry: { icon: "return", danger: false, title: "Retry the failed payment?", body: "Re-attempts the charge on the card on file now.", label: "Retry payment", reason: false },
          convert: { icon: "check", danger: false, title: "Convert trial to paid now?", body: "Ends the trial early and starts billing today. Only do this if they've asked.", label: "Convert now", reason: false },
        }[confirm.kind];
        return <ConfirmAudit icon={C.icon} danger={C.danger} title={C.title} body={C.body}
          reasonLabel={C.reason ? "Reason / note" : null} reasonMin={0} confirmLabel={C.label}
          onConfirm={() => { pushToast(`${sub.name} · ${C.label.toLowerCase()} · logged to audit`); setConfirm(null); }}
          onClose={() => setConfirm(null)} />;
      })()}
    </SMODAL>
  );
}

function Subscriptions({ onNavigate, pushToast }) {
  const [demoState, setDemoState] = useState("loaded");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [panel, setPanel] = useState(null);
  const pageSize = 12;
  const loading = demoState === "loading";
  const error = demoState === "error";
  const m = SB.SUB_METRICS;

  const rows = useMemo(() => {
    let r = SB.SUBSCRIBERS.filter((s) => status === "all" ? true : status === "active" ? (s.status === "active" || s.status === "failed") : s.status === status);
    if (demoState === "empty") r = [];
    return r;
  }, [status, demoState]);
  const total = rows.length;
  const pageRows = rows.slice((page - 1) * pageSize, page * pageSize);
  const pages = Math.max(1, Math.ceil(total / pageSize));

  const counts = {
    all: SB.SUBSCRIBERS.length,
    active: SB.SUBSCRIBERS.filter((s) => s.status === "active" || s.status === "failed").length,
    trial: SB.SUBSCRIBERS.filter((s) => s.status === "trial").length,
    cancelled: SB.SUBSCRIBERS.filter((s) => s.status === "cancelled").length,
  };

  const band = [
    { label: "Active subscribers", value: m.totalActive.toLocaleString(), sub: `${m.activeMonthly} monthly · ${m.activeAnnual} annual` },
    { label: "Trials", value: m.trialCount, sub: "7-day · converting" },
    { label: "Cancelled this month", value: m.cancelledThisMonth, sub: "churned" },
    { label: "MRR", value: money(m.grossMrr), sub: `${money(m.netMrr)} net` },
    { label: "Trial conversion", value: Math.round(m.conversion * 100) + "%", sub: "trial → paid" },
    { label: "Churn", value: (m.churn * 100).toFixed(1) + "%", sub: "monthly", tone: m.churn > 0.05 ? "var(--cc-amber)" : null },
  ];

  const columns = [
    { key: "name", label: "Subscriber", flex: 2.2, render: (s) => (
      <div className="cc-cellname"><Avatar name={s.name} colour={s.colour} size={32} />
        <div style={{ minWidth: 0 }}><div className="cc-cellname-name">{s.name}</div><div className="cc-cellname-sub">{s.email}</div></div></div>
    )},
    { key: "plan", label: "Plan", w: 110, render: (s) => <PlanPill plan={s.plan_type} /> },
    { key: "status", label: "Status", w: 130, render: (s) => <SubStatus status={s.status} /> },
    { key: "price", label: "Price", w: 110, align: "right", render: (s) => <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{s.status === "trial" ? "—" : money(s.price)}</span> },
    { key: "end", label: "Renews / ends", flex: 1.4, render: (s) => (
      <span style={{ fontSize: 12.5, color: s.cancel_at_period_end || s.status === "failed" ? "var(--cc-amber)" : "var(--cc-text-2)" }}>
        {s.cancel_at_period_end && <Icon name="clock" size={12} style={{ marginRight: 5, verticalAlign: "-2px" }} />}{s.current_period_end}{s.cancel_at_period_end ? " · cancels" : ""}
      </span>
    )},
  ];

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Heelar+ subscriptions" subtitle={`${m.totalActive.toLocaleString()} active subscribers`}
        crumbs={[{ label: "People" }, { label: "Clients", route: "clients/overview" }, { label: "Subscriptions" }]} onNavigate={onNavigate}
        actions={<div className="cc-period" title="Preview state">{[["loaded", "Loaded"], ["loading", "Loading"], ["empty", "Empty"], ["error", "Error"]].map(([k, l]) => <button key={k} className={demoState === k ? "on" : ""} onClick={() => setDemoState(k)}>{l}</button>)}</div>} />

      {error && (
        <div className="cc-error-panel"><Icon name="alert" size={18} color="var(--cc-amber)" />
          <div style={{ flex: 1 }}><div className="cc-error-title">Subscription figures couldn't refresh</div><div className="cc-error-sub">MRR and counts are from the last sync — Stripe may be a few minutes behind.</div></div>
          <button className="cc-btn sm"><Icon name="return" size={14} /> Retry</button></div>
      )}

      <div className="cc-statband" style={{ gridTemplateColumns: "repeat(6, 1fr)" }}>
        {band.map((t) => loading
          ? <div key={t.label} className="cc-stat"><div className="cc-skel" style={{ height: 11, width: 60, marginBottom: 12 }} /><div className="cc-skel" style={{ height: 22, width: 70 }} /></div>
          : <div key={t.label} className="cc-stat"><div className="cc-stat-label">{t.label}</div><div className="cc-stat-val" style={{ fontSize: 21, ...(t.tone ? { color: t.tone } : {}) }}>{t.value}</div><div className="cc-stat-sub">{t.sub}</div></div>
        )}
      </div>

      {/* needs-attention band — failed payments + trials ending soon */}
      {!loading && (() => {
        const failed = SB.SUBSCRIBERS.filter((s) => s.status === "failed");
        const endingTrials = SB.SUBSCRIBERS.filter((s) => s.status === "trial" && /1[34] Jun/.test(s.current_period_end));
        if (!failed.length && !endingTrials.length) return null;
        return (
          <div className="cc-attn">
            <div className="cc-attn-head"><Icon name="alert" size={15} color="var(--cc-amber)" /> Needs attention <span className="cc-attn-count">{failed.length + endingTrials.length}</span></div>
            {failed.map((s) => (
              <div key={s._id} className="cc-attn-row">
                <Avatar name={s.name} colour={s.colour} size={26} />
                <span className="cc-attn-text"><b>{s.name}</b> · payment failed — {s.current_period_end}</span>
                <button className="cc-btn sm" onClick={(e) => { e.stopPropagation(); setPanel(s); }}>Retry / manage</button>
              </div>
            ))}
            {endingTrials.map((s) => (
              <div key={s._id} className="cc-attn-row">
                <Avatar name={s.name} colour={s.colour} size={26} />
                <span className="cc-attn-text"><b>{s.name}</b> · trial {s.current_period_end} — converting?</span>
                <button className="cc-btn sm" onClick={(e) => { e.stopPropagation(); setPanel(s); }}>Manage</button>
              </div>
            ))}
          </div>
        );
      })()}

      <div style={{ marginBottom: 14 }}>
        <FilterPills value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={[
          { value: "all", label: "All", count: counts.all },
          { value: "active", label: "Active", dot: "var(--cc-ok)", count: counts.active },
          { value: "trial", label: "Trial", dot: "var(--cc-circle)", count: counts.trial },
          { value: "cancelled", label: "Cancelled", dot: "var(--cc-text-4)", count: counts.cancelled },
        ]} />
      </div>

      {loading ? (
        <div className="cc-dt">{[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="cc-dt-row" style={{ padding: "13px 12px", gap: 14 }}>
            <div className="cc-skel" style={{ width: 32, height: 32, borderRadius: "50%" }} />
            <div style={{ flex: 1 }}><div className="cc-skel" style={{ height: 12, width: `${40 + i * 6}%`, marginBottom: 7 }} /><div className="cc-skel" style={{ height: 10, width: "50%" }} /></div>
            <div className="cc-skel" style={{ width: 70, height: 20, borderRadius: 100 }} />
          </div>
        ))}</div>
      ) : total === 0 ? (
        <div className="cc-wl-empty"><div className="ico"><Icon name="star2" size={22} /></div><h3>No subscribers here</h3><p>{status === "all" ? "No Heelar+ subscribers yet." : `No ${status} subscribers right now.`}</p>{status !== "all" && <button className="cc-btn sm" onClick={() => setStatus("all")}>Show all</button>}</div>
      ) : (
        <>
          <DataTable columns={columns} rows={pageRows} rowKey={(s) => s._id} onRowClick={(s) => setPanel(s)} empty="No subscribers." />
          <div className="cc-pager">
            <span className="cc-pager-info">{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="cc-btn ghost sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)} style={{ opacity: page === 1 ? .4 : 1 }}><Icon name="chevron" size={14} style={{ transform: "rotate(180deg)" }} /></button>
              <span className="cc-pager-page">{page} / {pages}</span>
              <button className="cc-btn ghost sm" disabled={page === pages} onClick={() => setPage((p) => p + 1)} style={{ opacity: page === pages ? .4 : 1 }}><Icon name="chevron" size={14} /></button>
            </div>
          </div>
        </>
      )}

      {panel && <SubscriberPanel sub={panel} onClose={() => setPanel(null)} pushToast={pushToast} />}
    </div>
  );
}

window.CCSubs = { Subscriptions };
