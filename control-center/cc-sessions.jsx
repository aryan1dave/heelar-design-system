/* global React, Icon, CCPracUI, CCPracFlows, CCPracFlows2 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — S1 · SESSIONS COMMAND
// Live + upcoming operator cockpit. Attention-first: problems lead,
// healthy collapses. Readiness queue surfaces issues BEFORE they happen.
// Cancel-with-care = the full visible cascade. Telemetry marked Sample.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const { PageHead, Avatar, ConfirmAudit } = CCPracUI;

// ─── data (sample) ───
const SPULSE = { live: 3, today: 14, week: 86, attendance: 0.92,
  mix: [{ t: "1:1", n: 41, tone: "var(--cc-session)" }, { t: "Workshop", n: 18, tone: "var(--cc-workshop)" }, { t: "Circle", n: 14, tone: "var(--cc-circle)" }, { t: "Journey", n: 6, tone: "var(--cc-journey)" }, { t: "Course", n: 7, tone: "var(--cc-course)" }] };

const TYPE_META = { "1:1": ["var(--cc-session)", "var(--cc-session-soft)"], Workshop: ["var(--cc-workshop)", "var(--cc-workshop-soft)"], Circle: ["var(--cc-circle)", "var(--cc-circle-soft)"], Journey: ["var(--cc-journey)", "var(--cc-journey-soft)"], Course: ["var(--cc-course)", "var(--cc-course-soft)"] };

const SLIVE = [
  { id: "lv1", health: "trouble", type: "Circle", name: "Evening calm circle", prac: "Jon Park", pCol: "#6F5CA7", started: "18:00", elapsed: "6m",
    healthCopy: "Host hasn't joined — 4 clients waiting", system: "Nudge sent to Jon · 2m ago",
    roster: { here: 0, total: 4, states: [["waiting", 4]] } },
  { id: "lv2", health: "degraded", type: "Workshop", name: "Sound bath — deep rest", prac: "Daniel Reyes", pCol: "#A96127", started: "17:30", elapsed: "36m",
    healthCopy: "One connection unstable — Mia L. dropped twice", system: null,
    roster: { here: 14, total: 18, states: [["connected", 14], ["waiting", 2], ["dropped", 1], ["not joined", 1]] } },
];
const SHEALTHY = [
  { name: "1:1 somatic session", prac: "Maya Okonkwo" }, { name: "Breathwork for sleep", prac: "Maya Okonkwo" },
  { name: "Morning pages circle", prac: "Nadia Rahman" }, { name: "8-week breath course · wk 3", prac: "Tomás Lind" },
];

const SUPCOMING = [
  { id: "up1", when: "Today · 17:00", tz: "London", type: "1:1", name: "1:1 somatic session", prac: "Maya Okonkwo", pCol: "#0F4E29", risk: true,
    chips: [{ t: "Practitioner unconfirmed", sev: "amber" }], system: "Confirmation nudge scheduled · 15:00", refund: 80, people: 1 },
  { id: "up2", when: "Today · 19:00", tz: "London", type: "Workshop", name: "Cold exposure 101", prac: "Leo Marsh", pCol: "#B0552F", risk: true,
    fill: { n: 2, of: 12 }, chips: [{ t: "2 of 12 booked — at risk", sev: "amber" }], system: "Reminder sent · waitlist empty", refund: 60, people: 2 },
  { id: "up3", when: "Tomorrow · 09:00", tz: "London", type: "Course", name: "8-week breath course · wk 4", prac: "Tomás Lind", pCol: "#0E7490", risk: true,
    fill: { n: 11, of: 12 }, chips: [{ t: "1 payment failed", sev: "amber" }], system: "Payment retry scheduled · tonight", refund: 540, people: 11 },
  { id: "up4", when: "Tomorrow · 11:00", tz: "Dubai", type: "Journey", name: "Better sleep journey · wk 2", prac: "Aisha Bello", pCol: "#462E8A", risk: true,
    fill: { n: 8, of: 8 }, chips: [{ t: "Room provision failed", sev: "strong" }], system: "Re-provision attempted ×2 — needs an eye", refund: 320, people: 8 },
  { id: "up5", when: "Today · 20:30", tz: "London", type: "Circle", name: "Anxiety & calm circle", prac: "Nadia Rahman", pCol: "#007038",
    fill: { n: 9, of: 12 }, chips: [], system: "Reminder sent · claim offer sent to 1 · expires in 6h (paid — never auto-promoted)", refund: 135, people: 9 },
  { id: "up6", when: "Thu · 10:00", tz: "Bristol (in person)", type: "Workshop", name: "Forest breath walk", prac: "Leo Marsh", pCol: "#B0552F",
    venue: "The Glasshouse, Bristol — confirmed", fill: { n: 10, of: 14 }, chips: [], system: "Directions email scheduled · Wed", refund: 350, people: 10 },
  { id: "up7", when: "Thu · 14:00", tz: "London", type: "1:1", name: "Breathwork for anxiety", prac: "Maya Okonkwo", pCol: "#0F4E29", chips: [], system: "Reminder sent", refund: 45, people: 1 },
  { id: "up8", when: "Fri · 18:00", tz: "Berlin", type: "Workshop", name: "Evening wind-down", prac: "Lena Practitioner", pCol: "#A96127",
    fill: { n: 12, of: 12 }, chips: [], system: "Full · waitlist 3", refund: 360, people: 12 },
  { id: "up9", when: "Mon · 18:00", tz: "London", type: "Journey", name: "Grief, Gently · week 5 call", prac: "Leila H.", pCol: "#462E8A", held: "Arc suspended · resumes 24 Jun — the cohort holds its place, nothing cancels", people: 9 },
  { id: "up10", when: "Tue · 10:00", tz: "London", type: "1:1", name: "Trauma release · 1:1", prac: "Sara Vance (paused)", pCol: "#6F5CA7", res: "kept", chips: [], system: "Practitioner paused · this booking was kept by the client", refund: 70, people: 1 },
  { id: "up11", when: "Tue · 15:00", tz: "London", type: "1:1", name: "Somatic intro · 1:1", prac: "Sara Vance (paused)", pCol: "#6F5CA7", res: "rescheduled", chips: [], system: "Moved to 1 Jul at the client's choice", refund: 45, people: 1 },
  { id: "up12", when: "Wed · 09:00", tz: "London", type: "1:1", name: "Morning reset · 1:1", prac: "Sara Vance (paused)", pCol: "#6F5CA7", res: "cancelled with care", chips: [], system: "Refunded in full · caring note sent", refund: 0, people: 1 },
];

const Sample = () => <span className="cc-nb" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>Sample</span>;
const TypePill = ({ t }) => { const [tone, soft] = TYPE_META[t]; return <span className="cc-sesschip" style={{ background: soft, color: tone }}>{t}</span>; };
const HealthPill = ({ h }) => h === "trouble"
  ? <span className="cc-pill sm" style={{ background: "var(--cc-amber)", color: "#fff" }}>Trouble</span>
  : h === "degraded" ? <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>Degraded</span>
  : <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Healthy</span>;

// ─── Cancel-with-care side panel ───
function CancelWithCare({ row, onClose, pushToast }) {
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState(`Hi — we're really sorry: ${row.name} on ${row.when.toLowerCase()} can't go ahead. Your payment is being refunded in full, and we'd love to help you rebook when you're ready.`);
  const [step, setStep] = useState("form"); // form | confirm
  const ok = reason.trim().length >= 10;
  const group = row.people > 1;
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer">
        <div className="cc-drawer-head">
          <div><h2>Cancel with care</h2><p>{row.name} · {row.when}</p></div>
          <button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button>
        </div>
        <div className="cc-drawer-body">
          {step === "form" ? (<>
            <div className="cc-2fa-label" style={{ marginTop: 0 }}>1 · Why is this being cancelled? (required)</div>
            <textarea className="cc-textarea" rows={2} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Recorded, and shapes the message people receive." />
            <div className="cc-char" style={{ color: ok ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{ok ? `${reason.length} characters` : `${10 - reason.length} more needed`}</div>

            <div className="cc-2fa-label">2 · Who's affected</div>
            <div className="cc-card" style={{ padding: "4px 14px", marginBottom: 14 }}>
              {group ? (<>
                <div className="cc-listrow"><div className="cc-listrow-main"><span className="cc-listrow-t">{row.people} people booked</span><span className="cc-listrow-s">{row.fill ? `${row.fill.n} of ${row.fill.of} seats` : ""} · each is notified personally</span></div></div>
                <div style={{ display: "flex", gap: 5, padding: "4px 0 12px" }}>{Array.from({ length: Math.min(row.people, 8) }).map((_, i) => <span key={i} className="cc-pavatar" style={{ width: 24, height: 24, fontSize: 10, background: ["#0F4E29", "#A96127", "#462E8A", "#0E7490"][i % 4] }}>{String.fromCharCode(65 + i)}</span>)}{row.people > 8 && <span style={{ fontSize: 11, color: "var(--cc-text-3)", alignSelf: "center" }}>+{row.people - 8}</span>}</div>
              </>) : (
                <div className="cc-listrow"><div className="cc-listrow-main"><span className="cc-listrow-t">1 client</span><span className="cc-listrow-s">booked on this session</span></div></div>
              )}
            </div>

            <div className="cc-2fa-label">3 · Refunds (per policy)</div>
            <div className="cc-card" style={{ padding: "4px 14px", marginBottom: 14 }}>
              <div className="cc-kv"><span className="cc-kv-k">{group ? `${row.people} × full refund` : "Full refund"}</span><span className="cc-kv-v">{`£${row.refund.toLocaleString()}`}</span></div>
              <div className="cc-kv"><span className="cc-kv-k">Released</span><span className="cc-kv-v" style={{ fontSize: 12 }}>Immediately · 5–10 days to land</span></div>
            </div>

            <div className="cc-2fa-label">4 · What they'll receive</div>
            <textarea className="cc-textarea" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} />
            <div className="cc-audit-note" style={{ marginTop: 12 }}><Icon name="doc" size={15} />Cancellation, refunds and notifications are logged together — nothing orphaned.</div>
          </>) : (
            <div style={{ paddingTop: 8 }}>
              <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}><Icon name="alert" size={16} />Someone is being let down — this sends immediately and can't be unsent.</div>
              {[["Notifies", `${row.people} ${row.people > 1 ? "people" : "person"}`], ["Refunds", `£${row.refund.toLocaleString()} total`], ["Reason", reason], ["Audited", "Yes — with your name"]].map(([k, v]) => <div key={k} className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ maxWidth: 240, textAlign: "right", fontSize: 12.5 }}>{v}</span></div>)}
            </div>
          )}
        </div>
        <div className="cc-drawer-foot">
          {step === "form" ? (<>
            <button className="cc-btn ghost" onClick={onClose}>Keep the session</button>
            <button className="cc-btn danger" disabled={!ok} style={{ opacity: ok ? 1 : .5 }} onClick={() => setStep("confirm")}>Review cancellation</button>
          </>) : (<>
            <button className="cc-btn ghost" onClick={() => setStep("form")}>Back</button>
            <button className="cc-btn danger" onClick={() => { pushToast(`${row.name} cancelled · ${row.people} notified · £${row.refund.toLocaleString()} refunded · audited`); onClose(); }}>Cancel session · notify {row.people}</button>
          </>)}
        </div>
      </div>
    </div>
  );
}

// ─── live card ───
function LiveCard({ s, pushToast, onConfirm }) {
  const [open, setOpen] = useState(s.health === "trouble");
  return (
    <div className={"cc-live-card " + s.health}>
      <div className="cc-live-top" onClick={() => setOpen((o) => !o)}>
        <Avatar name={s.prac} colour={s.pCol} size={32} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span className="cc-cellname-name">{s.name}</span><TypePill t={s.type} /><Sample />
          </div>
          <div className="cc-cellname-sub">{s.prac} · started {s.started} · {s.elapsed} elapsed</div>
        </div>
        <HealthPill h={s.health} />
        <Icon name="chevronDown" size={15} color="var(--cc-text-4)" style={{ transform: open ? "rotate(180deg)" : "none" }} />
      </div>
      <div className="cc-live-health">{s.healthCopy} · {s.roster.here} of {s.roster.total} here</div>
      {s.system && <div className="cc-sysline"><Icon name="bolt" size={12} /> {s.system}</div>}
      {open && (<>
        <div className="cc-roster">
          {s.roster.states.map(([state, n]) => (
            <span key={state} className="cc-roster-chip"><span className="cc-roster-dot" style={{ background: state === "connected" ? "var(--cc-ok)" : state === "waiting" ? "var(--cc-warn)" : "var(--cc-amber)" }} />{n} {state}</span>
          ))}
        </div>
        <div className="cc-intervene">
          <button className="cc-btn ghost sm" onClick={() => pushToast("Observing room (view-only) — logged")}><Icon name="search" size={13} /> Observe</button>
          <button className="cc-btn ghost sm" onClick={() => pushToast("Message sent to " + s.prac)}><Icon name="messages" size={13} /> Message practitioner</button>
          <button className="cc-btn ghost sm" onClick={() => pushToast("Device-check + rejoin link sent")}><Icon name="bolt" size={13} /> Help participant</button>
          <button className="cc-btn ghost sm" style={{ color: "var(--cc-amber)" }} onClick={() => onConfirm({ kind: "end", s })}><Icon name="close" size={13} /> End session</button>
          <button className="cc-btn ghost sm" style={{ color: "var(--cc-amber)" }} onClick={() => onConfirm({ kind: "remove", s })}><Icon name="lock" size={13} /> Remove participant</button>
        </div>
      </>)}
    </div>
  );
}

// ─── main ───
function SessionsCommand({ onNavigate, pushToast, initialView }) {
  const [view, setView] = useState(initialView || "command");
  const [demo, setDemo] = useState("trouble"); // trouble | healthy | quiet
  const [order, setOrder] = useState("risk");
  const [healthyOpen, setHealthyOpen] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [cancelRow, setCancelRow] = useState(null);
  const [menuRow, setMenuRow] = useState(null);
  const [incidentOpen, setIncidentOpen] = useState(false);

  const live = demo === "quiet" ? [] : demo === "healthy" ? [] : SLIVE;
  const healthyCount = demo === "quiet" ? 0 : demo === "healthy" ? 6 : SHEALTHY.length;
  const upcoming = useMemo(() => {
    let rows = demo === "quiet" ? SUPCOMING.filter((r) => !r.risk).slice(0, 3) : [...SUPCOMING];
    if (demo === "healthy") rows = rows.map((r) => ({ ...r, risk: false, chips: [] }));
    return order === "risk" ? [...rows].sort((a, b) => (b.risk ? 1 : 0) - (a.risk ? 1 : 0)) : rows;
  }, [order, demo]);
  const anyRisk = upcoming.some((r) => r.chips.length);

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Sessions" subtitle={`${live.length || (demo === "quiet" ? 0 : 0) || live.length} live now · ${SPULSE.today} today`}
        crumbs={[{ label: "Delivery" }, { label: "Sessions" }]} onNavigate={onNavigate}
        actions={<>
          <div className="cc-period" title="Preview state">{[["trouble", "Trouble"], ["healthy", "All healthy"], ["quiet", "Quiet"]].map(([k, l]) => <button key={k} className={demo === k ? "on" : ""} onClick={() => setDemo(k)}>{l}</button>)}</div>
          <div className="cc-period">{[["command", "Command"], ["calendar", "Calendar"]].map(([k, l]) => <button key={k} className={view === k ? "on" : ""} onClick={() => setView(k)}>{l}</button>)}</div>
          <button className="cc-btn sm" style={{ color: "var(--cc-amber)", borderColor: "var(--cc-amber-line)" }} onClick={() => setIncidentOpen(true)}><Icon name="alert" size={14} /> Declare incident</button>
        </>} />

      {view === "calendar" ? (
        <div className="cc-card">
          <div className="cc-section-title">Week of 10 June <Sample /></div>
          <div className="cc-cal" style={{ gridTemplateColumns: "repeat(7,1fr)" }}>
            {["Mon 10", "Tue 11", "Wed 12", "Thu 13", "Fri 14", "Sat 15", "Sun 16"].map((d, i) => (
              <div key={d} className="cc-cal-col" style={{ minHeight: 140 }}>
                <div className="cc-cal-colhead"><div className="cc-cal-day">{d.split(" ")[0]}</div><div className="cc-cal-date">{d.split(" ")[1]}</div></div>
                <div className="cc-cal-slots">{SUPCOMING.filter((_, j) => j % 7 === i).slice(0, 2).map((s) => <div key={s.id} className="cc-slot booked" onClick={() => setView("command")}><div className="cc-slot-time" style={{ fontSize: 11 }}>{s.when.split("· ")[1] || s.when}</div><div className="cc-slot-meta">{s.name}</div></div>)}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (<>
        {/* ZONE C · pulse */}
        <div className="cc-statband" style={{ gridTemplateColumns: "repeat(4, 1fr) 1.5fr" }}>
          {[["Live now", live.length + healthyCount, demo !== "quiet"], ["Today", SPULSE.today], ["This week", SPULSE.week], ["Attendance", Math.round(SPULSE.attendance * 100) + "%"]].map(([l, v, dot]) => (
            <div key={l} className="cc-stat click" onClick={() => {}}><div className="cc-stat-label">{dot ? <span className="cc-live-dot cc-breathe" style={{ display: "inline-block", marginRight: 6 }} /> : null}{l}</div><div className="cc-stat-val">{v}</div></div>
          ))}
          <div className="cc-stat">
            <div className="cc-stat-label">This week by type</div>
            <div className="cc-mixbar">{SPULSE.mix.map((m) => <span key={m.t} title={`${m.t} · ${m.n}`} style={{ flex: m.n, background: m.tone }} />)}</div>
            <div className="cc-mixlegend">{SPULSE.mix.map((m) => <span key={m.t}><span className="cc-roster-dot" style={{ background: m.tone }} />{m.t}</span>)}</div>
          </div>
        </div>

        {/* capacity strip */}
        {demo !== "quiet" && (
          <div className="cc-capstrip">
            <Icon name="clock" size={15} color="var(--cc-text-3)" />
            <span className="cc-capstrip-t">Tonight 19:00–20:00</span>
            <span className="cc-capstrip-sep" />
            <span><b>14 rooms</b> expected</span>
            <span className="cc-capstrip-sep" />
            <span>capacity <b>~20</b></span>
            <div className="cc-capstrip-bar"><span style={{ width: "70%", background: "var(--cc-warn)" }} /></div>
            <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }} title="Nearing capacity — keep an eye on the 19:00 cluster">70% · nearing</span>
          </div>
        )}

        {/* ZONE A · LIVE NOW */}
        <div className="cc-section-title" style={{ display: "flex", alignItems: "center", gap: 8 }}><span className="cc-live-dot cc-breathe" /> Live now</div>
        {live.length === 0 && healthyCount === 0 ? (
          <div className="cc-wl-empty" style={{ marginBottom: 20 }}><div className="ico"><Icon name="sessions" size={22} /></div><h3>No sessions live right now</h3><p>The next one starts at 17:00. Everything's quiet.</p></div>
        ) : (<>
          {live.map((s) => <LiveCard key={s.id} s={s} pushToast={pushToast} onConfirm={setConfirm} />)}
          {healthyCount > 0 && (
            <div className="cc-healthy-collapse">
              <button className="cc-healthy-toggle" onClick={() => setHealthyOpen((o) => !o)}>
                <span className="cc-roster-dot" style={{ background: "var(--cc-ok)" }} />{`${healthyCount}${live.length ? " more" : ""} session${healthyCount > 1 ? "s" : ""} running smoothly`}
                <Icon name="chevronDown" size={14} style={{ transform: healthyOpen ? "rotate(180deg)" : "none" }} />
              </button>
              {healthyOpen && SHEALTHY.slice(0, healthyCount).map((h, i) => (
                <div key={i} className="cc-listrow" style={{ padding: "8px 14px" }}><div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{h.name}</span><span className="cc-listrow-s">{h.prac}</span></div><HealthPill h="healthy" /></div>
              ))}
            </div>
          )}
        </>)}

        {/* ZONE B · COMING UP */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "22px 0 10px" }}>
          <div className="cc-section-title" style={{ margin: 0 }}>Coming up · next 7 days</div>
          <div className="cc-period">{[["risk", "At-risk first"], ["chrono", "Chronological"]].map(([k, l]) => <button key={k} className={order === k ? "on" : ""} onClick={() => setOrder(k)}>{l}</button>)}</div>
        </div>
        {!anyRisk && <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}><Icon name="check" size={16} />Everything's ready for the next 7 days — reminders out, rooms provisioned, payments clean.</div>}
        <div className="cc-card" style={{ padding: 0 }}>
          {upcoming.map((r) => r.held ? (
            <div key={r.id} className="cc-up-row" style={{ opacity: .72 }}>
              <div className="cc-up-when"><div className="cc-up-time">{r.when}</div><div className="cc-listrow-s">{r.tz}</div></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <TypePill t={r.type} /><span className="cc-cellname-name">{r.name}</span>
                  <span className="cc-pill sm" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>Held</span>
                </div>
                <div className="cc-cellname-sub" style={{ marginTop: 3 }}>{r.prac} · {r.held}</div>
              </div>
            </div>
          ) : (
            <div key={r.id} className="cc-up-row">
              <div className="cc-up-when"><div className="cc-up-time">{r.when}</div><div className="cc-listrow-s">{r.tz}</div></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <TypePill t={r.type} /><button className="cc-cellname-name" style={{ border: "none", background: "none", padding: 0, cursor: "pointer", font: "inherit" }} onClick={() => onNavigate("sess/" + ({ "1:1": "s-done", Workshop: "w-live", Circle: "c-risk", Journey: "j-up", Course: "co-live" }[r.type]))}>{r.name}</button>
                  {r.chips.map((ch) => <span key={ch.t} className="cc-pill sm" style={ch.sev === "strong" ? { background: "var(--cc-amber)", color: "#fff" } : { background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>{ch.t}</span>)}
                  {r.res && <span className="cc-pill sm" title="How this booking resolved when the practitioner paused" style={{ background: r.res === "kept" ? "var(--cc-accent-soft)" : "var(--cc-surface-3)", color: r.res === "kept" ? "var(--cc-ok)" : "var(--cc-text-3)" }}>{r.res[0].toUpperCase() + r.res.slice(1)}</span>}
                </div>
                <div className="cc-cellname-sub" style={{ marginTop: 3 }}>{r.prac}{r.venue ? ` · ${r.venue}` : ""}</div>
                {r.fill && <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}><div className="cc-segment-bar" style={{ width: 90, marginBottom: 0 }}><span style={{ width: `${(r.fill.n / r.fill.of) * 100}%`, background: r.fill.n / r.fill.of < 0.4 ? "var(--cc-amber)" : "var(--cc-accent)" }} /></div><span style={{ fontSize: 11, color: "var(--cc-text-3)" }}>{r.fill.n} of {r.fill.of} booked</span></div>}
                {r.system && <div className="cc-sysline"><Icon name="bolt" size={12} /> {r.system}</div>}
              </div>
              <div style={{ position: "relative" }}>
                <button className="cc-rowmenu-btn" onClick={() => setMenuRow(menuRow === r.id ? null : r.id)}><Icon name="grip" size={16} style={{ transform: "rotate(90deg)" }} /></button>
                {menuRow === r.id && (
                  <div className="cc-rowmenu" onMouseLeave={() => setMenuRow(null)}>
                    <button className="cc-rowmenu-item" onClick={() => { setMenuRow(null); pushToast("Message sent to " + r.prac); }}><Icon name="messages" size={15} />Message practitioner</button>
                    <button className="cc-rowmenu-item" onClick={() => { setMenuRow(null); pushToast(`Message sent to ${r.people} client${r.people > 1 ? "s" : ""}`); }}><Icon name="messages" size={15} />Message client{r.people > 1 ? "s" : ""}</button>
                    <button className="cc-rowmenu-item" onClick={() => { setMenuRow(null); pushToast(r.type === "1:1" ? "No waitlist on a 1:1" : "Claim offer sent to the first on the waitlist — expires in 24h · paid events are never auto-promoted"); }}><Icon name="user" size={15} />Offer the open seat</button>
                    <button className="cc-rowmenu-item" onClick={() => { setMenuRow(null); pushToast("Reschedule flow would open the slot picker"); }}><Icon name="sessions" size={15} />Reschedule</button>
                    <div className="cc-menu-sep" />
                    <button className="cc-rowmenu-item" style={{ color: "var(--cc-amber)" }} onClick={() => { setMenuRow(null); setCancelRow(r); }}><Icon name="close" size={15} />Cancel with care</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </>)}

      {confirm && (
        <ConfirmAudit icon={confirm.kind === "end" ? "close" : "lock"} danger
          title={confirm.kind === "end" ? `End ${confirm.s.name} now?` : `Remove a participant from ${confirm.s.name}?`}
          body={confirm.kind === "end" ? "Ends the room for everyone immediately. Attendees are notified and refunds follow policy." : "Force-disconnects them from the live room. A safety action — use when someone is disruptive or unsafe."}
          reasonLabel="Reason (required — this is audited)" reasonMin={10}
          confirmLabel={confirm.kind === "end" ? "End session" : "Remove participant"}
          onConfirm={() => { pushToast(`${confirm.kind === "end" ? "Session ended" : "Participant removed"} · audited`); setConfirm(null); }}
          onClose={() => setConfirm(null)} />
      )}
      {cancelRow && <CancelWithCare row={cancelRow} onClose={() => setCancelRow(null)} pushToast={pushToast} />}
      {incidentOpen && <window.CCIncident.IncidentFlow onClose={() => setIncidentOpen(false)} pushToast={pushToast} />}
    </div>
  );
}

window.CCSessions = { SessionsCommand, CancelWithCare };
