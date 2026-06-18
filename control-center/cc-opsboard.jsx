/* global React, Icon, CCData, CCPracUI, CCOpsData, CCOpsKit, CCIncident */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — OPERATIONS · OPS BOARD
// Exception-first observability. Six shadow-lifted panels, each
// collapses to a one-line summary when healthy. Every alert carries
// its basis (the arithmetic). Every action → reason sheet → toast →
// the row mutates. Dual-control runs through the founder switcher.
// ════════════════════════════════════════════════════════════════
const { useState, useEffect, useMemo } = React;
const { PageHead } = CCPracUI;
const { RowMenu } = CCPracUI;
const { fName, obLoad, obSave, StatusDot, StateChip, Basis, Sparkline, SidePanel, ReasonSheet } = CCOpsKit;
const { JOBS, DLQ_ITEMS, WEBHOOKS, BBB, CREDS, CLASSIFIER, TREASURY, APPROVALS } = CCOpsData;

const nowHM = () => { const d = new Date(); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };

// ── job state → chip label / status ──
const JOB_STATE = {
  settled: { label: "Settled", status: "ok" },
  late:    { label: "Ran late", status: "attn" },
  failed:  { label: "Failed", status: "attn" },
  silent:  { label: "Silent", status: "attn" },
};

// ─────────────────────────────────────────────────────────────
// Generic collapsible panel
// ─────────────────────────────────────────────────────────────
function Panel({ id, name, status, summary, meta, open, onToggle, foot, children }) {
  const onKey = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } };
  return (
    <section className={"ob-panel" + (open ? " open" : "")}>
      <div className="ob-phead" role="button" tabIndex={0} aria-expanded={open} onClick={onToggle} onKeyDown={onKey}>
        <StatusDot state={status} breathe />
        <span className="ob-phead-name">{name}</span>
        <span className="ob-phead-summary">{summary}</span>
        {meta && <span className="ob-phead-meta" onClick={(e) => e.stopPropagation()}>{meta}</span>}
        <Icon name="chevronDown" size={17} className="ob-chev" style={{ transform: open ? "rotate(180deg)" : "none" }} color="var(--cc-text-4)" />
      </div>
      {open && <div className="ob-pbody cc-rise">{children}</div>}
      {open && foot && <div className="ob-pfoot">{foot}</div>}
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// PANEL 1 — Jobs & schedules
// ─────────────────────────────────────────────────────────────
function JobsPanel({ jobs, setJobs, open, onToggle, founder, pushToast, onNavigate, onDLQ, onSheet }) {
  const attn = jobs.filter((j) => !j.muted && JOB_STATE[j.state].status !== "ok").length;
  const status = attn ? "attn" : "ok";
  const summary = attn ? `${attn} need an eye · ${jobs.length - attn} settled` : `${jobs.length} jobs · all settled`;

  const retryJob = (job) => onSheet({
    icon: "refresh", title: `Retry ${job.name}?`,
    body: "Re-queues the job immediately. The current rhythm is unaffected.",
    confirmLabel: "Retry now",
    onConfirm: () => {
      setJobs((js) => js.map((j) => j.id === job.id ? { ...j, note: `Retry queued · ${fName(founder)} · just now` } : j));
      pushToast("Retried · logged");
    },
  });
  const muteJob = (job, dur) => onSheet({
    icon: "mute", title: `Mute ${job.name} for ${dur === "1h" ? "1 hour" : "today"}?`,
    body: "The row stays visible while muted — it's never hidden — but it won't raise an alert.",
    confirmLabel: "Mute",
    onConfirm: () => {
      const until = dur === "1h" ? "in 1h" : "18:00";
      setJobs((js) => js.map((j) => j.id === job.id ? { ...j, muted: `Muted until ${until} · ${fName(founder)}` } : j));
      pushToast(`Muted · logged`);
    },
  });

  return (
    <Panel id="jobs" name="Jobs & schedules" status={status} summary={summary} open={open} onToggle={onToggle}
      foot={<button className="cc-reflink" onClick={() => onNavigate("settings/notifications")}>Open queue history <Icon name="arrowRight" size={11} /></button>}>
      <div className="ob-jobs">
        {jobs.map((j) => {
          const m = JOB_STATE[j.state];
          const st = j.muted ? "ok" : m.status;
          return (
            <div key={j.id} className="ob-job">
              <StatusDot state={j.muted ? "ok" : m.status} size={8} />
              <span className="ob-job-name">{j.name}</span>
              <span className="ob-rhythm">{j.rhythm}</span>
              <span className="ob-job-last">{j.last}</span>
              <span className="ob-job-next">{j.next}</span>
              <span className="ob-job-state">
                {j.muted ? <span className="ob-chip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}><Icon name="mute" size={11} />{j.muted}</span>
                  : <StateChip state={m.status}>{m.label}</StateChip>}
              </span>
              <span className="ob-job-act">
                {j.note && <span className="ob-tag">{j.note}</span>}
                {j.dlq ? <button className="cc-btn sm" onClick={() => onDLQ(j)}><span>Dead letters · {j.dlq}</span></button> : null}
                <RowMenu items={[
                  { icon: "refresh", label: "Retry now", onClick: () => retryJob(j) },
                  ...(j.dlq ? [{ icon: "inbox", label: "Open dead letters", onClick: () => onDLQ(j) }] : []),
                  { divider: true },
                  { icon: "mute", label: "Mute for 1h", onClick: () => muteJob(j, "1h") },
                  { icon: "mute", label: "Mute for today", onClick: () => muteJob(j, "today") },
                ]} />
              </span>
              {(m.basis || j.basis) && !j.muted && st !== "ok" && (
                <span className="ob-job-basis"><Basis>{j.basis}</Basis></span>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────
// PANEL 2 — Webhooks & integrations
// ─────────────────────────────────────────────────────────────
function WebhooksPanel({ open, onToggle, healthy, pushToast, onNavigate, onSheet }) {
  const rows = WEBHOOKS.map((w) => healthy ? { ...w, state: "ok", basis: w.id === "wise" ? "events flowing" : w.id === "sendcloud" ? "0 queued" : w.basis, backlog: 0 } : w);
  const attn = rows.filter((w) => w.state !== "ok").length;
  const status = attn ? "attn" : "ok";
  const summary = attn ? `${attn} need an eye · ${rows.length - attn} receiving` : `${rows.length} integrations · all receiving`;

  const replay = (w) => onSheet({ kind: "replay", family: w.name });

  return (
    <Panel id="hooks" name="Webhooks & integrations" status={status} summary={summary} open={open} onToggle={onToggle}
      foot={<button className="cc-reflink" onClick={() => onNavigate("settings/integrations")}>Open delivery history <Icon name="arrowRight" size={11} /></button>}>
      <div className="ob-hooks">
        {rows.map((w) => {
          const stChip = w.state === "ok" ? "Receiving" : w.id === "sendcloud" ? "Backlog" : "Quiet";
          return (
            <div key={w.id} className="ob-hook">
              <StatusDot state={w.state} size={8} />
              <div className="ob-hook-id">
                <span className="ob-hook-name">{w.name}</span>
                <span className="ob-hook-last">last event {w.last}</span>
              </div>
              <div className="ob-hook-spark"><Sparkline data={w.spark} color={w.state === "ok" ? "var(--cc-accent)" : "var(--cc-amber)"} /></div>
              <span className="ob-hook-sig">{w.sig} sig failures</span>
              <span className="ob-hook-back">{w.backlog ? `${w.backlog} queued` : "no backlog"}</span>
              <span className="ob-hook-state"><StateChip state={w.state}>{stChip}</StateChip></span>
              <button className="cc-btn sm" onClick={() => replay(w)}>Replay window</button>
              {w.assert && <div className="ob-hook-assert"><Icon name="check" size={12} color="var(--cc-ok)" />{w.assert}</div>}
              {w.state !== "ok" && <div className="ob-hook-basis"><Basis>{w.basis}</Basis></div>}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────
// PANEL 3 — BBB server operations (dual control)
// ─────────────────────────────────────────────────────────────
function BBBPanel({ open, onToggle, founder, instance, setInstance, req, setReq, pushToast, onSheet, onIncident }) {
  const running = instance === "running";
  const status = running ? "ok" : "attn";
  const summary = running ? `Running · ${BBB.rooms} of ~${BBB.roomsCap} rooms live` : "Instance stopped · EBS preserved · EIP held";
  const capPct = Math.round((BBB.rooms / BBB.roomsCap) * 100);

  const request = (action) => {
    const stoppingWithSessions = action === "stop" && BBB.scheduledTonight > 0;
    onSheet({
      icon: action === "start" ? "play" : "stop",
      title: action === "start" ? "Start the BBB instance?" : "Stop the BBB instance?",
      body: action === "start"
        ? "Brings the room server back online. Needs a second founder's signature before it executes."
        : "Holds costs while idle. EBS + EIP are preserved. Needs a second founder's signature.",
      deepWarn: stoppingWithSessions,
      confirmLabel: stoppingWithSessions ? "Open Incident Mode" : (action === "start" ? "Request start" : "Request stop"),
      confirmIcon: stoppingWithSessions ? "alert" : "signature",
      extra: stoppingWithSessions ? (
        <div className="ob-deepblock">
          <Icon name="alert" size={16} />
          <div><b>{BBB.scheduledTonight} sessions scheduled tonight — stopping declares an incident.</b>
            <span>Don't stop silently. Open Incident Mode to scope, warn everyone affected, and offer no-cost reschedules.</span></div>
        </div>
      ) : null,
      onConfirm: () => {
        if (stoppingWithSessions) { onIncident(); return; }
        setReq({ action, by: founder, at: nowHM() });
        pushToast(`Requested · awaiting a second founder · logged`);
      },
    });
  };

  const decline = (r) => onSheet({
    icon: "close", title: `Decline the ${r.action} request?`, deepWarn: true,
    body: `Declines ${fName(r.by)}'s request to ${r.action} the instance.`,
    confirmLabel: "Decline", confirmIcon: "close",
    onConfirm: () => { setReq(null); pushToast(`Declined · ${fName(r.by)} notified · logged`); },
  });
  const approve = (r) => {
    setInstance(r.action === "start" ? "running" : "stopped");
    setReq(null);
    pushToast(`Executed · two signatures · ${fName(r.by)} + ${fName(founder)} · on the ledger`);
  };

  return (
    <Panel id="bbb" name="BBB server operations" status={req ? "attn" : status} summary={summary} open={open} onToggle={onToggle}
      foot={<button className="cc-reflink" onClick={onIncident}>Open Incident Mode <Icon name="arrowRight" size={11} /></button>}>
      <div className="ob-bbb-hero">
        <div className="ob-bbb-state">
          <StatusDot state={status} size={11} />
          <div>
            <div className="ob-bbb-line">{summary}</div>
            <div className="ob-bbb-sub">{running ? `${BBB.scheduledTonight} sessions scheduled tonight` : `Stopped ${BBB.stoppedSince} to hold costs — sessions cannot run while stopped.`}</div>
          </div>
        </div>
        {running && (
          <div className="ob-cap">
            <div className="ob-cap-head"><span>Room capacity</span><span className="tnum">{BBB.rooms} / {BBB.roomsCap}</span></div>
            <div className="ob-cap-bar"><span style={{ width: capPct + "%", background: capPct >= 80 ? "var(--cc-amber)" : "var(--cc-accent)" }} /></div>
          </div>
        )}
      </div>

      <div className="ob-metrics">
        {BBB.metrics.map((m) => (
          <div key={m.label} className="ob-metric">
            <div className="ob-metric-l">{m.label}</div>
            <div className="ob-metric-v tnum">{m.value}</div>
            <div className="ob-metric-s">{m.sub}</div>
          </div>
        ))}
      </div>

      {/* dual control */}
      <div className="ob-dual">
        {req ? (
          <div className="ob-dual-await">
            <span className="ob-await-chip"><span className="ob-dot cc-breathe" style={{ background: "var(--cc-amber)", width: 7, height: 7 }} />Awaiting second founder · requested by {fName(req.by)} · {req.at}</span>
            {req.by === founder ? (
              <div className="ob-dual-actions">
                <span className="ob-self-note">Your request — needs another founder</span>
                <button className="cc-btn ghost sm" onClick={() => { setReq(null); pushToast("Request withdrawn · logged"); }}>Withdraw</button>
              </div>
            ) : (
              <div className="ob-dual-actions">
                <button className="cc-btn sm primary" onClick={() => approve(req)}><Icon name="check" size={14} /> Approve</button>
                <button className="cc-btn ghost sm" onClick={() => decline(req)}>Decline</button>
              </div>
            )}
          </div>
        ) : (
          <div className="ob-dual-actions">
            <span className="ob-dual-label"><Icon name="signature" size={14} color="var(--cc-text-3)" /> Dual control — two founders required</span>
            <button className="cc-btn sm" disabled={!running} style={{ opacity: running ? 1 : .45 }} onClick={() => request("stop")}><Icon name="stop" size={13} /> Stop server</button>
            <button className="cc-btn sm primary" disabled={running} style={{ opacity: running ? .45 : 1 }} onClick={() => request("start")}><Icon name="play" size={13} /> Start server</button>
          </div>
        )}
      </div>
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────
// PANEL 4 — Credentials & anchors
// ─────────────────────────────────────────────────────────────
function CredsPanel({ open, onToggle, healthy, pushToast, onNavigate, onSheet }) {
  const verifyState = healthy ? "ok" : CREDS.verify.state;
  const status = verifyState === "ok" ? "ok" : "attn";
  const summary = status === "ok" ? "Batch anchored · wallet healthy · RPC fresh" : "Verify page — enumeration probing detected";

  const rateLimit = () => onSheet({
    icon: "shield", title: "Rate-limit the probing source?", deepWarn: false,
    body: `Throttles ${CREDS.verify.asn} on the public verify page. Legitimate verifications are unaffected.`,
    confirmLabel: "Rate-limit source", confirmIcon: "shield",
    onConfirm: () => pushToast("Rate-limit applied · logged"),
  });

  const rows = [
    { k: "Yesterday's batch", v: CREDS.batch.line, st: "ok" },
    { k: "Issuer wallet", v: CREDS.wallet.line, st: CREDS.wallet.runway < 14 ? "attn" : "ok" },
    { k: "RPC pair", v: CREDS.rpc.line, st: "ok" },
    { k: "Revocations", v: CREDS.revocations.line, st: "ok", link: "view registry" },
  ];

  return (
    <Panel id="creds" name="Credentials & anchors" status={status} summary={summary} open={open} onToggle={onToggle}
      foot={<button className="cc-reflink" onClick={() => onNavigate("settings/audit")}>Open the anchor log <Icon name="arrowRight" size={11} /></button>}>
      <div className="ob-creds">
        {rows.map((r) => (
          <div key={r.k} className="ob-cred">
            <StatusDot state={r.st} size={8} />
            <span className="ob-cred-k">{r.k}</span>
            <span className="ob-cred-v">{r.v}{r.link && <button className="cc-reflink" style={{ marginLeft: 8 }} onClick={() => pushToast("Sample · needs backend")}>{r.link}</button>}</span>
          </div>
        ))}
        {/* verify page — the enumeration line */}
        <div className={"ob-cred ob-cred-verify" + (status === "attn" ? " attn" : "")}>
          <StatusDot state={verifyState} size={8} />
          <span className="ob-cred-k">Verify page</span>
          <div className="ob-cred-verify-body">
            <div className="ob-cred-verify-traffic"><Sparkline data={CREDS.verify.traffic} color={status === "attn" ? "var(--cc-amber)" : "var(--cc-accent)"} w={120} /><span className="ob-basis">7-day traffic</span></div>
            {status === "attn" && (
              <div className="ob-cred-enum">
                <Basis tone="var(--cc-amber)">{CREDS.verify.line}</Basis>
                <button className="cc-btn sm" onClick={rateLimit}><Icon name="shield" size={13} /> Rate-limit source</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────
// PANEL 5 — Classifier operations
// ─────────────────────────────────────────────────────────────
function ClassifierPanel({ open, onToggle, healthy, evalFailed, pushToast, onNavigate }) {
  const locales = CLASSIFIER.locales.map((l) => healthy ? { ...l, below: false, rising: false, precision: Math.max(l.precision, l.floor + 0.02) } : l);
  const attn = locales.filter((l) => l.below || l.rising).length;
  const status = evalFailed ? "crit" : attn ? "attn" : "ok";
  const summary = evalFailed ? "Eval failed · change not shipped" : attn ? `${attn} locale${attn === 1 ? "" : "s"} need an eye` : "3 locales · all above floor";

  return (
    <Panel id="classifier" name="Classifier operations" status={status} summary={summary} open={open} onToggle={onToggle}
      meta={<><span className="ob-tag mono">{CLASSIFIER.prompt}</span><span className="ob-tag">queue {CLASSIFIER.queue}</span><span className="ob-tag">DLQ {CLASSIFIER.dlq}</span></>}
      foot={<button className="cc-reflink" onClick={() => onNavigate("content/flagged")}>Open the human-first flag queue <Icon name="arrowRight" size={11} /></button>}>
      <div className="ob-loc-table">
        <div className="ob-loc-head">
          <span>Locale</span><span>Precision / floor</span><span>Recall</span><span>7d volume</span><span>Dismissal trend</span>
        </div>
        {locales.map((l) => (
          <div key={l.id} className={"ob-loc-row" + (l.below ? " below" : "")}>
            <span className="ob-loc-id mono">{l.id}</span>
            <span className="ob-loc-prec">
              <span style={{ color: l.below ? "var(--cc-amber)" : "var(--cc-text)", fontWeight: 600 }}>{l.precision.toFixed(2)}</span>
              <span className="ob-basis"> / floor {l.floor.toFixed(2)}</span>
            </span>
            <span className="tnum">{l.recall.toFixed(2)}</span>
            <span className="tnum">{l.vol}</span>
            <span className="ob-loc-trend"><Sparkline data={l.trend} rising={l.rising} w={66} /></span>
            {l.below && <span className="ob-loc-note"><Basis tone="var(--cc-amber)">{l.note}</Basis></span>}
            {l.rising && !l.below && <span className="ob-loc-note"><Basis tone="var(--cc-amber)">{l.basis}</Basis></span>}
          </div>
        ))}
      </div>
      <div className={"ob-classifier-foot" + (evalFailed ? " failed" : "")}>
        <Icon name={evalFailed ? "alert" : "check"} size={14} color={evalFailed ? "var(--ob-deep)" : "var(--cc-ok)"} />
        {evalFailed
          ? <span>Eval failed · change not shipped — the pinned prompt stays live. Nothing reached users; review the failed cases before re-running.</span>
          : <span>{CLASSIFIER.footer.line}</span>}
      </div>
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────
// PANEL 6 — Treasury & money machinery
// ─────────────────────────────────────────────────────────────
function TreasuryPanel({ open, onToggle, healthy, founder, approvals, onApprovals, pushToast, onNavigate }) {
  const t = TREASURY;
  const thin = !healthy && t.solvency.thin;
  const pending = approvals.filter((a) => a.status === "pending").length;
  const status = (t.backlog.count && !healthy) || pending ? "attn" : "ok";
  const summary = pending ? `${pending} awaiting a second signature` : (t.backlog.count && !healthy ? `${t.backlog.count} payouts to retry` : "Solvent · Wise idle · nothing waiting");

  return (
    <Panel id="treasury" name="Treasury & money machinery" status={status} summary={summary} open={open} onToggle={onToggle}
      meta={<button className="ob-approvals-btn" onClick={onApprovals}><Icon name="signature" size={14} /> Approvals{pending ? <span className="ob-approvals-count">{pending}</span> : null}</button>}
      foot={<button className="cc-reflink" onClick={() => onNavigate("financial/command")}>Open Money command <Icon name="arrowRight" size={11} /></button>}>
      {/* solvency mirror */}
      <div className="ob-solv">
        <div className="ob-solv-head"><span>Solvency mirror</span><span className="cc-nb">Read-only · mirrors Money command</span></div>
        <div className="ob-solv-row">
          <div className="ob-solv-cell"><span className="ob-solv-l">Platform cash</span><span className="ob-solv-v tnum">{t.solvency.cash}</span></div>
          <div className="ob-solv-cell"><span className="ob-solv-l">Owed to practitioners</span><span className="ob-solv-v tnum">{t.solvency.owed}</span></div>
          <div className="ob-solv-cell"><span className="ob-solv-l">Free</span><span className="ob-solv-v tnum" style={thin ? { color: "var(--cc-amber)" } : { color: "var(--cc-ok)" }}>{t.solvency.free}</span></div>
        </div>
        {thin && <div className="ob-solv-thin"><Basis tone="var(--cc-amber)">margin thinning — review before Friday's run</Basis></div>}
      </div>

      <div className="ob-money-grid">
        {/* wise batch group */}
        <div className="ob-money-card">
          <div className="ob-money-title"><Icon name="globe" size={14} color="var(--cc-circle)" /> Wise batch group</div>
          {t.wise.runDay ? (
            <div className="ob-legs">
              <div className="ob-legs-bar">
                <span style={{ width: (t.wise.legs.sent / t.wise.legs.total * 100) + "%", background: "var(--cc-accent)" }} />
              </div>
              <Basis>{t.wise.legs.sent} of {t.wise.legs.total} sent · {t.wise.legs.converting} converting · {t.wise.legs.bounced} bounced</Basis>
            </div>
          ) : <div className="ob-money-idle"><StatusDot state="ok" size={7} />{t.wise.idleLine}</div>}
        </div>
        {/* failed-payout backlog */}
        <div className="ob-money-card">
          <div className="ob-money-title"><Icon name="payout" size={14} color="var(--cc-amber)" /> Failed-payout backlog</div>
          {(t.backlog.count && !healthy) ? (
            <>
              <div className="ob-money-big tnum">{t.backlog.count}<span> failed · oldest {t.backlog.oldest}</span></div>
              <button className="cc-reflink" onClick={() => onNavigate("financial/payouts")}>Open the payout queue <Icon name="arrowRight" size={11} /></button>
            </>
          ) : <div className="ob-money-idle"><StatusDot state="ok" size={7} />Cleared · nothing waiting</div>}
        </div>
      </div>
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────
// Replay-window sheet (webhooks)
// ─────────────────────────────────────────────────────────────
function ReplaySheet({ family, onClose, onConfirm }) {
  const [from, setFrom] = useState("06:00");
  const [to, setTo] = useState("08:00");
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const count = useMemo(() => 12 + (Math.abs(from.length * 7 + to.length * 11) % 40), [from, to]);
  const ok = reason.trim().length >= 4;
  const go = () => { if (!ok || busy) return; setBusy(true); setTimeout(() => onConfirm(reason.trim()), 480); };
  return ReactDOM.createPortal(
    <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-modal" role="dialog" aria-modal="true">
        <div className="cc-modal-head">
          <div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="refresh" size={20} /></div>
          <div><h2>Replay {family} window</h2><p>Re-delivers every event in the window. Idempotent handlers de-dupe — safe to replay.</p></div>
        </div>
        <div className="cc-modal-body">
          <div className="ob-replay-times">
            <label><span>From</span><input className="cc-input" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
            <label><span>To</span><input className="cc-input" value={to} onChange={(e) => setTo(e.target.value)} /></label>
          </div>
          <div className="ob-replay-preview"><Icon name="history" size={14} color="var(--cc-text-3)" /><span>replays ~{count} events</span></div>
          <div className="cc-2fa-label">Reason <span style={{ color: "var(--cc-amber)", fontWeight: 600 }}>(required)</span></div>
          <textarea className="cc-textarea" value={reason} onChange={(e) => setReason(e.target.value)} rows={2} placeholder="Why this replay is needed…" autoFocus />
          <div className="cc-audit-note"><Icon name="doc" size={15} />Written to the audit trail — window, count, and the reason.</div>
        </div>
        <div className="cc-modal-foot">
          <button className="cc-btn ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button className="cc-btn primary" onClick={go} disabled={!ok || busy} style={{ opacity: ok && !busy ? 1 : .5 }}>{busy ? "Replaying…" : <><span>Replay {count} events</span> <Icon name="refresh" size={14} /></>}</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ─────────────────────────────────────────────────────────────
// Dead-letter drawer
// ─────────────────────────────────────────────────────────────
function DLQDrawer({ job, onClose, founder, pushToast, onSheet }) {
  const [items, setItems] = useState(DLQ_ITEMS.map((d) => ({ ...d, status: null })));
  const retry = (it) => onSheet({
    icon: "refresh", title: "Retry this dead letter?", body: it.payload, confirmLabel: "Retry item",
    onConfirm: () => { setItems((xs) => xs.map((x) => x.id === it.id ? { ...x, status: "retried" } : x)); pushToast("Retried · logged"); },
  });
  const park = (it) => onSheet({
    icon: "parkbox", title: "Park this dead letter?", body: "Parked items leave the queue and wait for a human — they stop retrying.",
    confirmLabel: "Park item",
    onConfirm: () => { setItems((xs) => xs.map((x) => x.id === it.id ? { ...x, status: "parked" } : x)); pushToast("Parked · logged"); },
  });
  const live = items.filter((i) => !i.status).length;
  return (
    <SidePanel title={`Dead letters · ${job.name}`} sub={`${live} item${live === 1 ? "" : "s"} waiting · attempt 3 of 3 exhausted`} onClose={onClose}>
      <div className="ob-dlq">
        {items.map((it) => (
          <div key={it.id} className="ob-dlq-item">
            <div className="ob-dlq-payload mono">{it.payload}</div>
            <div className="ob-dlq-error"><Icon name="alert" size={12} color="var(--cc-amber)" />{it.error}</div>
            <div className="ob-dlq-foot">
              <Basis>{it.at}</Basis>
              {it.status ? (
                <span className="ob-chip" style={{ background: it.status === "retried" ? "var(--cc-accent-soft)" : "var(--cc-surface-3)", color: it.status === "retried" ? "var(--cc-ok)" : "var(--cc-text-3)" }}>
                  <Icon name={it.status === "retried" ? "check" : "parkbox"} size={11} />{it.status === "retried" ? "Retried" : "Parked"}
                </span>
              ) : (
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="cc-btn sm" onClick={() => retry(it)}><Icon name="refresh" size={12} /> Retry</button>
                  <button className="cc-btn ghost sm" onClick={() => park(it)}><Icon name="parkbox" size={12} /> Park</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </SidePanel>
  );
}

// ─────────────────────────────────────────────────────────────
// Approvals drawer (treasury — dual control)
// ─────────────────────────────────────────────────────────────
function ApprovalsDrawer({ approvals, setApprovals, founder, onClose, pushToast, onSheet }) {
  const approve = (a) => {
    setApprovals((xs) => xs.map((x) => x.id === a.id ? { ...x, status: "executed", second: founder } : x));
    pushToast(`Executed · two signatures · ${fName(a.requestedBy)} + ${fName(founder)} · on the ledger`);
  };
  const decline = (a) => onSheet({
    icon: "close", title: `Decline ${a.type.toLowerCase()}?`, deepWarn: true,
    body: `Declines ${fName(a.requestedBy)}'s request. They'll be notified with your reason.`,
    confirmLabel: "Decline", confirmIcon: "close",
    onConfirm: () => { setApprovals((xs) => xs.map((x) => x.id === a.id ? { ...x, status: "declined" } : x)); pushToast(`Declined · ${fName(a.requestedBy)} notified · logged`); },
  });
  const pending = approvals.filter((a) => a.status === "pending").length;
  return (
    <SidePanel title="Approvals" sub={`${pending} item${pending === 1 ? "" : "s"} awaiting a second signature`} onClose={onClose}>
      <div className="ob-approvals">
        {approvals.map((a) => {
          const mine = a.requestedBy === founder;
          return (
            <div key={a.id} className={"ob-approval" + (a.status !== "pending" ? " done" : "")}>
              <div className="ob-approval-top">
                <span className="ob-chip" style={{ background: "var(--cc-surface-3)", color: a.chip }}><span className="ob-dot" style={{ background: a.chip, width: 6, height: 6 }} />{a.type}</span>
                <span className="ob-approval-amt tnum">{a.amount}</span>
              </div>
              <div className="ob-approval-meta">Requested by {fName(a.requestedBy)} · {a.at}</div>
              <div className="ob-approval-reason">“{a.reason}”</div>
              {a.status === "executed" ? (
                <div className="ob-approval-done"><Icon name="check" size={14} color="var(--cc-ok)" />Executed · two signatures · {fName(a.requestedBy)} + {fName(a.second)} · on the ledger</div>
              ) : a.status === "declined" ? (
                <div className="ob-approval-done" style={{ color: "var(--ob-deep)" }}><Icon name="close" size={14} />Declined · {fName(a.requestedBy)} notified</div>
              ) : mine ? (
                <div className="ob-approval-actions">
                  <button className="cc-btn sm" disabled style={{ opacity: .5 }}>Approve</button>
                  <span className="ob-self-note">Your request — needs another founder</span>
                </div>
              ) : (
                <div className="ob-approval-actions">
                  <button className="cc-btn sm primary" onClick={() => approve(a)}><Icon name="check" size={14} /> Approve</button>
                  <button className="cc-btn ghost sm" onClick={() => decline(a)}>Decline</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SidePanel>
  );
}

// ─────────────────────────────────────────────────────────────
// THE BOARD
// ─────────────────────────────────────────────────────────────
function OpsBoard({ onNavigate, pushToast, founder }) {
  const [sample, setSample] = useState("degraded"); // degraded | quiet | critical
  const [sampleOpen, setSampleOpen] = useState(false);
  const [showAll, setShowAll] = useState(() => obLoad("showAll", false));
  const [manual, setManual] = useState({}); // id → bool override
  const [jobs, setJobs] = useState(JOBS);
  const [instance, setInstance] = useState(BBB.state);
  const [bbbReq, setBbbReq] = useState(null);
  const [approvals, setApprovals] = useState(APPROVALS.map((a) => ({ ...a, status: "pending" })));
  const [dlqJob, setDlqJob] = useState(null);
  const [approvalsOpen, setApprovalsOpen] = useState(false);
  const [sheet, setSheet] = useState(null);     // generic reason sheet
  const [replay, setReplay] = useState(null);   // replay sheet
  const [incident, setIncident] = useState(false);

  useEffect(() => { obSave("showAll", showAll); }, [showAll]);

  const healthy = sample === "quiet";
  const evalFailed = sample === "critical";

  // reset jobs when sample flips
  useEffect(() => {
    if (healthy) setJobs(JOBS.map((j) => ({ ...j, state: "settled", basis: null, dlq: 0, note: null, muted: null })));
    else setJobs(JOBS);
    setManual({});
  }, [sample]); // eslint-disable-line

  // compute per-panel status for the summary line
  const jobsAttn = jobs.filter((j) => !j.muted && JOB_STATE[j.state].status !== "ok").length;
  const counts = useMemo(() => {
    if (healthy) return { crit: 0, attn: 0 };
    const attn = jobsAttn + /*webhooks*/ 2 + /*bbb*/ (instance === "running" ? 0 : 1) + /*creds*/ 1 + /*classifier*/ 1 + /*treasury*/ 1;
    const crit = evalFailed ? 1 : 0;
    return { crit, attn };
  }, [healthy, evalFailed, jobsAttn, instance]);

  const summaryLine = (() => {
    if (counts.crit) return `${counts.crit} critical · ${counts.attn} need an eye`;
    if (counts.attn) return counts.attn === 1 ? "1 thing needs an eye" : `${counts.attn} things need an eye`;
    return "All systems settled · last incident 12 days ago";
  })();
  const summaryState = counts.crit ? "crit" : counts.attn ? "attn" : "ok";

  // panel default-open = unhealthy; showAll overrides; manual toggles
  const panelStatus = {
    jobs: jobsAttn ? "attn" : "ok",
    hooks: healthy ? "ok" : "attn",
    bbb: bbbReq ? "attn" : (instance === "running" ? "ok" : "attn"),
    creds: healthy ? "ok" : "attn",
    classifier: evalFailed ? "crit" : healthy ? "ok" : "attn",
    treasury: approvals.some((a) => a.status === "pending") ? "attn" : (!healthy ? "attn" : "ok"),
  };
  const isOpen = (id) => showAll ? true : (manual[id] ?? panelStatus[id] !== "ok");
  const toggle = (id) => setManual((m) => ({ ...m, [id]: !isOpen(id) }));

  const openSheet = (cfg) => { if (cfg.kind === "replay") setReplay(cfg); else setSheet(cfg); };

  return (
    <div className="cc-page ob-page cc-rise">
      <PageHead title="Ops board"
        crumbs={[{ label: "Operations" }, { label: "Ops board" }]} onNavigate={onNavigate}
        actions={
          <div className="ob-head-actions">
            <div className={"ob-summary " + summaryState}>
              <StatusDot state={summaryState} breathe size={8} />{summaryLine}
            </div>
            <button className="cc-btn sm" onClick={() => { setShowAll((s) => !s); setManual({}); }}>
              {showAll ? "Collapse healthy" : "Show all"}
            </button>
          </div>
        } />

      <div className="ob-panels">
        <JobsPanel jobs={jobs} setJobs={setJobs} open={isOpen("jobs")} onToggle={() => toggle("jobs")}
          founder={founder} pushToast={pushToast} onNavigate={onNavigate} onDLQ={setDlqJob} onSheet={openSheet} />
        <WebhooksPanel open={isOpen("hooks")} onToggle={() => toggle("hooks")} healthy={healthy}
          pushToast={pushToast} onNavigate={onNavigate} onSheet={openSheet} />
        <BBBPanel open={isOpen("bbb")} onToggle={() => toggle("bbb")} founder={founder}
          instance={instance} setInstance={setInstance} req={bbbReq} setReq={setBbbReq}
          pushToast={pushToast} onSheet={openSheet} onIncident={() => setIncident(true)} />
        <CredsPanel open={isOpen("creds")} onToggle={() => toggle("creds")} healthy={healthy}
          pushToast={pushToast} onNavigate={onNavigate} onSheet={openSheet} />
        <ClassifierPanel open={isOpen("classifier")} onToggle={() => toggle("classifier")} healthy={healthy}
          evalFailed={evalFailed} pushToast={pushToast} onNavigate={onNavigate} />
        <TreasuryPanel open={isOpen("treasury")} onToggle={() => toggle("treasury")} healthy={healthy}
          founder={founder} approvals={approvals} onApprovals={() => setApprovalsOpen(true)}
          pushToast={pushToast} onNavigate={onNavigate} />
      </div>

      {dlqJob && <DLQDrawer job={dlqJob} onClose={() => setDlqJob(null)} founder={founder} pushToast={pushToast} onSheet={openSheet} />}
      {approvalsOpen && <ApprovalsDrawer approvals={approvals} setApprovals={setApprovals} founder={founder} onClose={() => setApprovalsOpen(false)} pushToast={pushToast} onSheet={openSheet} />}
      {sheet && <ReasonSheet {...sheet} onClose={() => setSheet(null)} onConfirm={(r) => { sheet.onConfirm(r); setSheet(null); }} />}
      {replay && <ReplaySheet family={replay.family} onClose={() => setReplay(null)} onConfirm={() => { setReplay(null); pushToast("Replay queued · logged"); }} />}
      {incident && ReactDOM.createPortal(<CCIncident.IncidentFlow onClose={() => setIncident(false)} pushToast={pushToast} />, document.body)}

      {/* Sample-only state switcher */}
      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={sampleOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setSampleOpen((o) => !o)}>Sample</button>
        {sampleOpen && [["degraded", "Degraded (default)"], ["quiet", "All quiet"], ["critical", "Critical present"]].map(([k, l]) =>
          <button key={k} className={sample === k ? "on" : ""} onClick={() => { setSample(k); setSampleOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

window.CCOpsBoard = { OpsBoard };
