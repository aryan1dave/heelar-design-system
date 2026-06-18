/* global React, Icon, CCPracUI, CCCommsData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — OPERATIONS · platform health
// The observability home: services, queues & jobs, webhooks, errors,
// and the incident strip — framed for action, never a vanity wall.
// Telemetry that needs real plumbing is marked honestly.
// ════════════════════════════════════════════════════════════════
const { useState, useEffect } = React;
const { PageHead, ConfirmAudit } = CCPracUI;

const OPS_PULSE = [
  ["API p95", "182 ms", "last hour"],
  ["Error rate", "0.04%", "of requests · 24h"],
  ["Queue depth", "12", "jobs waiting"],
  ["Webhook lag", "1.2 s", "Stripe → ledger"],
  ["Uptime", "99.97%", "30 days"],
];

const OPS_SERVICES = [
  { id: "bbb", name: "BigBlueButton", metric: "6 rooms live · 2,140 min today", sub: "session delivery", ok: true },
  { id: "stripe", name: "Stripe", metric: "charges + payouts flowing", sub: "last event 40s ago", ok: true },
  { id: "wise", name: "Wise", metric: "3 recipients · FX feed fresh", sub: "rail 2", ok: true },
  { id: "email", name: "Email · SendGrid", metric: "deliverability 94.2% ↓ 3.1%", sub: "welcome flow bouncing — the open incident", ok: false, route: "settings/integrations", act: "Open integration" },
  { id: "encode", name: "Media encoding", metric: "1 failed job · 38 today", sub: "'Breath for sleep' — retryable below", ok: false, anchor: "queues" },
  { id: "cdn", name: "Storage & CDN", metric: "1.4 TB streamed · 99.99%", sub: "media + covers", ok: true },
  { id: "search", name: "Search", metric: "index fresh · 41 ms median", sub: "practitioners + library", ok: true },
  { id: "rt", name: "Realtime", metric: "318 sockets · presence healthy", sub: "messages + notifications", ok: true },
];

const OPS_QUEUES = [
  { name: "notifications", line: "12 waiting · 4,180 done today · 0 failed", ok: true },
  { name: "media-encoding", line: "1 failed · attempt 3 of 3 · 'Breath for sleep' (video)", ok: false, retry: true },
  { name: "payout-runs", line: "idle — wakes Friday 10:00 for the run", ok: true },
  { name: "email-sequences", line: "240/min · dunning + trial ladders on schedule", ok: true },
];

const OPS_HOOKS = [
  { ev: "payout.paid", src: "Stripe", when: "2m ago", ok: true },
  { ev: "invoice.payment_failed", src: "Stripe", when: "18m ago", ok: true, note: "→ dunning ladder step 2" },
  { ev: "meeting.ended", src: "BigBlueButton", when: "31m ago", ok: true, note: "→ attendance recorded" },
  { ev: "charge.dispute.created", src: "Stripe", when: "Tue", ok: true, note: "→ the F4 evidence pack" },
  { ev: "recording.ready", src: "BigBlueButton", when: "1h ago", ok: false, fail: "signature mismatch — not applied" },
];

const OPS_ERRORS = [
  { sig: "POST /api/bookings → 500", line: "3 in 24h · double-submit race on slot hold · last 2h ago", sev: "amber" },
  { sig: "Wise API → 429", line: "rate-limited twice during Friday preview · retried clean", sev: "quiet" },
  { sig: "GET /api/feed → timeout", line: "1 in 24h · cold cache after deploy · recovered", sev: "quiet" },
];

function OpsRoom({ onNavigate, pushToast }) {
  const [mode, setMode] = useState("degraded"); // degraded | healthy | incident
  const [pillOpen, setPillOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [retried, setRetried] = useState(false);
  const [redelivered, setRedelivered] = useState(false);
  const [resolveOpen, setResolveOpen] = useState(false);
  const [resolved, setResolved] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);

  const healthy = mode === "healthy";
  const incident = mode === "incident";
  const services = OPS_SERVICES.map((s) => healthy ? { ...s, ok: true, metric: s.id === "email" ? "deliverability 98.9%" : s.id === "encode" ? "0 failed · 38 today" : s.metric, sub: s.id === "email" ? "all flows clean" : s.id === "encode" ? "pipeline clear" : s.sub } : s);
  const degradedCount = services.filter((s) => !s.ok).length;

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Platform health" subtitle={healthy ? "All services operational — nothing needs you" : `${degradedCount} service${degradedCount === 1 ? "" : "s"} degraded · everything else operational`}
        crumbs={[{ label: "Operations" }, { label: "Platform health" }]} onNavigate={onNavigate} />

      {/* incident strip */}
      {!healthy && (
        <div className="cc-care" style={resolved ? { background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" } : { borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>
          <Icon name={resolved ? "check" : "alert"} size={16} />
          <span style={{ flex: 1 }}>
            {resolved ? <b>Resolved — email deliverability back above 98% · postmortem noted on the audit log.</b>
              : <><b>Open since Tue 09:40 · email deliverability degraded.</b> The welcome flow is hard-bouncing on one domain — sends to it are auto-paused (suppression rule 4); everything else delivers. {incident && "Sessions and payments are unaffected."}</>}
          </span>
          {!resolved && <span className="cc-pill sm" style={{ background: "var(--cc-surface)", color: "var(--cc-text-2)" }}>Acknowledged · Rajiv</span>}
          {!resolved && <button className="cc-btn sm" onClick={() => setResolveOpen(true)}>Resolve</button>}
        </div>
      )}

      {/* pulse */}
      <div className="cc-statband" style={{ gridTemplateColumns: "repeat(5,1fr)" }}>
        {OPS_PULSE.map(([l, v, sub]) => loading
          ? <div key={l} className="cc-stat"><div className="cc-skel" style={{ height: 11, width: 60, marginBottom: 12 }} /><div className="cc-skel" style={{ height: 22, width: 70 }} /></div>
          : <div key={l} className="cc-stat"><div className="cc-stat-label">{l}</div><div className="cc-stat-val" style={{ fontSize: 21 }}>{incident && l === "Error rate" ? "0.4%" : v}</div><div className="cc-stat-sub">{sub}</div></div>)}
      </div>

      {/* services */}
      <div className="cc-section-title">Services <span className="cc-nb" style={{ marginLeft: 8 }}>Live telemetry · needs backend</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 18 }}>
        {services.map((s) => (
          <div key={s.id} className="cc-card" style={{ padding: "13px 15px", marginBottom: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className="cc-roster-dot" style={{ background: s.ok ? "var(--cc-ok)" : "var(--cc-amber)" }} />
              <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--cc-text)", fontFamily: "'Poppins',sans-serif" }}>{s.name}</span>
            </div>
            <div style={{ fontSize: 12, color: s.ok ? "var(--cc-text-2)" : "var(--cc-amber)", fontWeight: s.ok ? 400 : 600, marginTop: 7, fontVariantNumeric: "tabular-nums" }}>{s.metric}</div>
            <div style={{ fontSize: 10.5, color: "var(--cc-text-4)", marginTop: 3 }}>{s.sub}</div>
            {!s.ok && s.route && <button className="cc-reflink" style={{ marginTop: 8, color: "var(--cc-amber)" }} onClick={() => onNavigate(s.route)}>{s.act} <Icon name="arrowRight" size={11} /></button>}
          </div>
        ))}
      </div>

      <div className="cc-card-grid-2" style={{ alignItems: "start" }}>
        {/* queues & jobs */}
        <div className="cc-card" style={{ padding: 0 }} id="ops-queues">
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="bolt" size={15} color="var(--cc-accent)" /><span className="cc-rsection-title">Queues & jobs</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>BullMQ · failures retry with backoff</span></div>
          {OPS_QUEUES.map((q) => {
            const fixed = q.retry && (retried || healthy);
            return (
              <div key={q.name} className="cc-listrow" style={{ padding: "10px 16px" }}>
                <span className="cc-roster-dot" style={{ background: q.ok || fixed ? "var(--cc-ok)" : "var(--cc-amber)" }} />
                <div className="cc-listrow-main" style={{ marginLeft: 10 }}>
                  <span className="cc-listrow-t" style={{ fontWeight: 600, fontFamily: "ui-monospace,monospace", fontSize: 12 }}>{q.name}</span>
                  <span className="cc-listrow-s">{fixed && q.retry ? "re-queued · encoding now — Maya R. is notified when it lands" : q.line}</span>
                </div>
                {q.retry && !fixed && <button className="cc-btn sm primary" onClick={() => { setRetried(true); pushToast("Re-encoding queued · usually ~10 min · Maya R. notified"); }}>Retry</button>}
                {q.retry && fixed && <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>queued ✓</span>}
              </div>
            );
          })}
          <div className="cc-rsection-head" style={{ cursor: "default", borderTop: "1px solid var(--cc-border)" }}><Icon name="clock" size={14} color="var(--cc-text-3)" /><span className="cc-rsection-title">Scheduled</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>defined in code · view in the notification engine</span></div>
          {(window.CCCommsData?.ENGINE_CRONS || []).slice(0, 5).map((c) => (
            <div key={c.name} className="cc-listrow" style={{ padding: "8px 16px" }}>
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500, fontFamily: "ui-monospace,monospace", fontSize: 11.5 }}>{c.name}</span><span className="cc-listrow-s">{c.expr} · next {c.next}</span></div>
              <span className="cc-roster-dot" style={{ background: "var(--cc-ok)" }} />
            </div>
          ))}
          <div style={{ padding: "8px 16px 14px" }}><button className="cc-reflink" onClick={() => onNavigate("settings/notifications")}>All schedules · notification engine <Icon name="arrowRight" size={11} /></button></div>
        </div>

        <div>
          {/* webhooks */}
          <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
            <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="comms" size={15} color="var(--cc-accent)" /><span className="cc-rsection-title">Webhooks · recent</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>Stripe + BBB → the ledger & sessions</span></div>
            {OPS_HOOKS.map((h) => {
              const fixed = !h.ok && (redelivered || healthy);
              return (
                <div key={h.ev + h.when} className="cc-listrow" style={{ padding: "9px 16px" }}>
                  <span className="cc-roster-dot" style={{ background: h.ok || fixed ? "var(--cc-ok)" : "var(--cc-amber)" }} />
                  <div className="cc-listrow-main" style={{ marginLeft: 10 }}>
                    <span className="cc-listrow-t" style={{ fontWeight: 500, fontFamily: "ui-monospace,monospace", fontSize: 12 }}>{h.ev} <span style={{ color: "var(--cc-text-4)", fontFamily: "'Inter',sans-serif" }}>· {h.src}</span></span>
                    <span className="cc-listrow-s">{fixed ? "redelivered · applied — recording attached to the session" : (h.note || h.fail || "applied")} · {h.when}</span>
                  </div>
                  {!h.ok && !fixed && <button className="cc-btn sm" onClick={() => { setRedelivered(true); pushToast("Redelivery requested — signature verified, event applied"); }}>Redeliver</button>}
                  {!h.ok && fixed && <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>applied ✓</span>}
                </div>
              );
            })}
          </div>

          {/* errors */}
          <div className="cc-card" style={{ padding: 0 }}>
            <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="alert" size={15} color="var(--cc-warn)" /><span className="cc-rsection-title">Errors · 24h</span><span className="cc-nb" style={{ marginLeft: "auto" }}>Tracing · needs backend</span></div>
            {(healthy ? [] : OPS_ERRORS).map((e) => (
              <div key={e.sig} className="cc-listrow" style={{ padding: "9px 16px" }}>
                <span className="cc-roster-dot" style={{ background: e.sev === "amber" ? "var(--cc-amber)" : "var(--cc-text-4)" }} />
                <div className="cc-listrow-main" style={{ marginLeft: 10 }}>
                  <span className="cc-listrow-t" style={{ fontWeight: 600, fontFamily: "ui-monospace,monospace", fontSize: 12 }}>{e.sig}</span>
                  <span className="cc-listrow-s">{e.line}</span>
                </div>
              </div>
            ))}
            {healthy && <div style={{ padding: "18px 16px", fontSize: 12.5, color: "var(--cc-text-3)" }}>Nothing above the noise floor — 0.04% of requests, all retried clean.</div>}
            <div style={{ padding: "4px 16px 14px", fontSize: 11.5, color: "var(--cc-text-4)", lineHeight: 1.5 }}>Errors that touch money or sessions also raise worklist rows — this list is the engineering view, the worklist is the operator view.</div>
          </div>
        </div>
      </div>

      {resolveOpen && (
        <ConfirmAudit icon="check" title="Resolve the deliverability incident?" body="Marks it resolved on the health page and the audit log. The suppression rule on the bouncing domain stays until two clean sends."
          reasonLabel="What fixed it? (required — becomes the postmortem note)" reasonMin={10} confirmLabel="Resolve incident"
          onConfirm={() => { setResolveOpen(false); setResolved(true); pushToast("Incident resolved · postmortem noted · audited"); }} onClose={() => setResolveOpen(false)} />
      )}

      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && [["degraded", "Degraded (default)"], ["healthy", "All healthy"], ["incident", "Incident"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setResolved(false); setPillOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

window.CCOps = { OpsRoom };
