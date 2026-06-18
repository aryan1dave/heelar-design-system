/* global React, Icon, CCPracUI, CCPracFlows */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — S3 · SESSION HEALTH & PATTERNS (v2)
// Care-framed pattern surface: attendance · technical · cancellations ·
// completion, with a sticky action rail, composer + flag loops.
// All period/telemetry data is Sample (bottom-left pill switches states).
// ════════════════════════════════════════════════════════════════
const { useState, useEffect, useRef } = React;
const { PageHead, Avatar } = CCPracUI;
const HMODAL = CCPracFlows.Modal;

// period variants: scale counts
const HV = {
  "7d": { att: 86, attT: "▲ 0.9 vs prior 7d", ns: 7, nsT: "▼ 0.3", done: 312, doneT: "▲ 41", clean: 95, trouble: "16 of 312", canc: 4.6, cancT: "▲ 0.4", resch: 28, cost: "£310 returned to 9 people this period", costSub: "1 workshop cancellation affected 11 people.", railN: 4, noMena: true, extra: false },
  "30d": { att: 87, attT: "▲ 2.1 vs prior 30d", ns: 6, nsT: "▼ 0.8", done: 1284, doneT: "▲ 214", clean: 94, trouble: "74 of 1,284", canc: 4.2, cancT: "▲ 0.6", resch: 118, cost: "£1,240 returned to 31 people this period", costSub: "2 workshop cancellations affected 27 people between them.", railN: 6, noMena: false, extra: false },
  "90d": { att: 88, attT: "▲ 1.4 vs prior 90d", ns: 6, nsT: "▼ 0.5", done: 3902, doneT: "▲ 480", clean: 94, trouble: "231 of 3,902", canc: 4.4, cancT: "▲ 0.3", resch: 365, cost: "£3,980 returned to 96 people this period", costSub: "6 workshop cancellations affected 81 people between them.", railN: 7, noMena: false, extra: true },
};
const BYTYPE = [["1:1", 91, "412 attended of 463 booked"], ["Workshops", 84, "468 attended of 557 booked"], ["Circles", 88, "301 attended of 342 booked"], ["Journey calls", 93, "164 attended of 176 booked"], ["Course calls", 79, "188 attended of 238 booked"]];
const SUPPORT = [
  { id: "maya", name: "Maya R.", txt: "1:1 no-shows rose to 22% this month (was 9%). Her clients may need better reminders — or she may need support.", basis: "22% over 14 days vs 9% in prior 30", spark: [4, 5, 4, 6, 5, 7, 8, 9, 11, 14, 18, 22], tpl: "attendance" },
  { id: "aaron", name: "Aaron T.", txt: "Saturday workshop attendance slipped 3 weeks running (71% → 64% → 58%).", basis: "3 consecutive weeks vs stable prior 8", spark: [80, 78, 79, 77, 76, 75, 74, 73, 71, 71, 64, 58], tpl: "attendance" },
  { id: "leila", name: "Leila H.", txt: "First-session no-shows at 31%, repeat clients fine — booking-flow or expectation-setting issue.", basis: "9 of 29 first-sessions vs 2% on repeats", spark: [10, 12, 11, 14, 16, 15, 18, 22, 24, 27, 29, 31], tpl: "attendance" },
];
const CANCROWS = [
  { id: "noor", name: "Noor S.", txt: "Cancelled 4 of her last 9 workshops, all citing low bookings. Her workshops may need help filling, not cancelling.", basis: "4 in 21 days vs 1 in prior 60", spark: [0, 1, 0, 1, 1, 0, 1, 1, 1, 2, 1, 2], tpl: "cancellation" },
  { id: "dev", name: "Dev P.", txt: "3 same-week reschedules in 3 weeks. Availability may not reflect his real calendar.", basis: "3 in 21 days vs 0 in prior 30", spark: [0, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1], tpl: "cancellation" },
];
const HEAT = [[1, 2, 1, 1, 2, 1, 0], [2, 3, 2, 2, 1, 1, 1], [3, 9, 8, 7, 4, 2, 1], [1, 4, 3, 3, 2, 1, 0]];
const TEMPLATES = {
  attendance: (n) => `Hi ${n} — we noticed more of your 1:1 clients have been missing sessions lately. No concern from our side — we'd love to help if something's getting in the way. Would better reminders help, or is there anything else going on? — The Heelar team`,
  tech: (n) => `Hi ${n} — we've spotted recurring audio issues across your recent sessions. Very likely fixable — could we walk through your setup together this week? — The Heelar team`,
  cancellation: (n) => `Hi ${n} — we saw a few of your recent workshops didn't run. If filling them is the hard part, we'd love to help with promotion or timing — cancelling should be the last resort, not the default. — The Heelar team`,
};
const RAIL = [
  { id: "maya", t: "Maya R. — rising 1:1 no-shows", src: "Attendance", target: "row-maya" },
  { id: "aaronT", t: "Aaron T. — recurring audio issues", src: "Technical", target: "card-prac" },
  { id: "android", t: "Android — elevated drop rate", src: "Technical", target: "card-device" },
  { id: "room", t: "Room provisioning — repeat failure", src: "Technical", target: "row-room" },
  { id: "noor", t: "Noor S. — workshop cancellations", src: "Cancellations", target: "row-noor" },
  { id: "course", t: "Course calls — 79% attendance", src: "Attendance", target: "row-coursecalls" },
];

const HTile = ({ label, value, trend, good, tip }) => (
  <div className="cc-stat" title={tip || ""}>
    <div className="cc-stat-label">{label}</div>
    <div className="cc-stat-val">{value}</div>
    {trend && <div className="cc-stat-sub" style={{ color: good ? "var(--cc-ok)" : good === false ? "var(--cc-amber)" : "var(--cc-text-4)", fontWeight: 600 }}>{trend}</div>}
  </div>
);
const Spark = ({ d }) => { const m = Math.max(...d); return <span style={{ display: "inline-flex", alignItems: "flex-end", gap: 1.5, width: 40, height: 16 }}>{d.map((v, i) => <span key={i} style={{ flex: 1, height: `${(v / m) * 100}%`, background: i === d.length - 1 ? "var(--cc-amber)" : "var(--cc-amber-soft)", borderRadius: 1 }} />)}</span>; };
const SecHead = ({ t, sub, right }) => <div style={{ display: "flex", alignItems: "baseline", gap: 10, margin: "26px 0 12px" }}><span className="cc-section-title" style={{ margin: 0 }}>{t}</span><span className="cc-listrow-s">{sub}</span>{right && <span style={{ marginLeft: "auto" }}>{right}</span>}</div>;
const glow = (id) => { const el = document.getElementById(id); if (el) { el.scrollIntoView; el.classList.add("cc-glow"); el.scrollIntoView ? null : null; const y = el.getBoundingClientRect().top + document.querySelector(".cc-main").scrollTop - 90; document.querySelector(".cc-main").scrollTo({ top: y, behavior: "smooth" }); setTimeout(() => el.classList.remove("cc-glow"), 1600); } };

function HealthPatterns({ onNavigate, pushToast }) {
  const [period, setPeriod] = useState("30d");
  const [mode, setMode] = useState("populated"); // populated | healthy | sparse
  const [pillOpen, setPillOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [composer, setComposer] = useState(null); // {name, tpl, id}
  const [flag, setFlag] = useState(null); // {what, cat, id}
  const [handled, setHandled] = useState({});
  const [watching, setWatching] = useState({});
  const [resolveNote, setResolveNote] = useState(null); // {name, id}
  const [handledOpen, setHandledOpen] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 800); return () => clearTimeout(t); }, []);
  const v = HV[period];
  const healthy = mode === "healthy"; const sparse = mode === "sparse";
  const pending = RAIL.filter((r) => !handled[r.id] && !(v.noMena && r.id === "android"));
  const doneRows = RAIL.filter((r) => handled[r.id]);

  const markHandled = (id, kind) => setHandled((h) => ({ ...h, [id]: kind }));
  const openComposer = (row, tpl) => setComposer({ name: row.name, tpl, id: row.id });
  // human-pattern card: care-first, NEVER an ops-escalation path
  const supportRow = (r, idx) => {
    const done = handled[r.id];
    return (
      <div key={r.id} id={"row-" + r.id} className="cc-pattern-card human">
        <div className="cc-pattern-top">
          <Avatar name={r.name} colour="#A96127" size={32} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <span className="cc-listrow-t">{r.name} <span className="cc-pattern-kind human" title="A human pattern — the only path is a conversation">person, not a metric</span></span>
            <span className="cc-listrow-s" style={{ marginTop: 2 }}>{r.txt}</span>
            <span className="cc-pattern-basis">Basis: {r.basis}</span>
          </div>
          <Spark d={r.spark} />
        </div>
        {done === "resolved" ? <span className="cc-handled" style={{ marginTop: 10 }}><Icon name="check" size={12} /> Resolved with a note · logged</span>
        : done ? <span className="cc-handled" style={{ marginTop: 10 }}><Icon name="check" size={12} /> Reached out · just now</span>
        : (
          <div className="cc-pattern-actions">
            <button className="cc-btn sm primary" onClick={() => openComposer(r, r.tpl)}><Icon name="messages" size={13} /> Reach out</button>
            <button className="cc-btn ghost sm" onClick={() => onNavigate("sessions/all")}><Icon name="sessions" size={13} /> View sessions</button>
            <button className={"cc-btn ghost sm" + (watching[r.id] ? " on" : "")} onClick={() => { setWatching((w) => ({ ...w, [r.id]: !w[r.id] })); pushToast(watching[r.id] ? `Stopped watching ${r.name}` : `Watching ${r.name} · you'll see if it continues · logged`); }}><Icon name={watching[r.id] ? "check" : "clock"} size={13} /> {watching[r.id] ? "Watching" : "Watch"}</button>
            <button className="cc-btn ghost sm" onClick={() => setResolveNote({ name: r.name, id: r.id })}><Icon name="doc" size={13} /> Resolve with note</button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Health & patterns" subtitle={`Sessions · last ${period === "7d" ? "7" : period === "30d" ? "30" : "90"} days`}
        crumbs={[{ label: "Delivery" }, { label: "Sessions", route: "sessions/overview" }, { label: "Health & patterns" }]} onNavigate={onNavigate}
        actions={<div className="cc-period">{["7d", "30d", "90d"].map((p) => <button key={p} className={period === p ? "on" : ""} onClick={() => setPeriod(p)}>{p}</button>)}</div>} />

      {sparse ? (
        <div>
          <div className="cc-statband" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>{["Attendance rate", "No-show rate", "Sessions completed"].map((l) => <div key={l} className="cc-stat"><div className="cc-stat-label">{l}</div><div className="cc-stat-val">—</div><div className="cc-stat-sub">Not enough sessions yet</div></div>)}</div>
          <div className="cc-wl-empty" style={{ minHeight: 220 }}><div className="ico"><Icon name="trend" size={22} /></div><h3>Patterns appear once there's enough delivery to learn from</h3><p>Check back as sessions grow.</p></div>
        </div>
      ) : loading ? (
        <div><div className="cc-statband" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>{[0, 1, 2, 3].map((i) => <div key={i} className="cc-stat"><div className="cc-skel" style={{ height: 11, width: 80, marginBottom: 12 }} /><div className="cc-skel" style={{ height: 24, width: 70 }} /></div>)}</div>{[0, 1, 2].map((i) => <div key={i} className="cc-skel" style={{ height: 120, borderRadius: 13, marginBottom: 14 }} />)}</div>
      ) : (
        <div className="cc-health-grid">
          <div style={{ minWidth: 0 }}>
            {/* 1 · ATTENDANCE */}
            <SecHead t="Attendance" sub="Are people showing up?" />
            <div className="cc-statband" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
              <HTile label="Attendance rate" value={(healthy ? 93 : v.att) + "%"} trend={healthy ? "▲ 1.2" : v.attT} good tip="Attended ÷ booked, completed sessions only." />
              <HTile label="No-show rate" value={(healthy ? 2.8 : v.ns) + "%"} trend={healthy ? "▼ 1.1" : v.nsT} good tip="No-shows ÷ booked. Charged per each practitioner's policy." />
              <HTile label="Sessions completed" value={(healthy ? v.done + 80 : v.done).toLocaleString()} trend={v.doneT} good />
            </div>
            <div className="cc-card">
              <div className="cc-section-title">Attendance by type</div>
              {BYTYPE.map(([t, pct, tip]) => (
                <div key={t} id={t === "Course calls" ? "row-coursecalls" : undefined} className="cc-rbar" title={`${t}: ${tip}`}>
                  <span className="cc-rbar-k" style={{ width: 100, textAlign: "left", color: "var(--cc-text-2)" }}>{t}</span>
                  <span className="cc-rbar-track"><span className="cc-rbar-fill" style={{ width: `${pct}%`, background: healthy || pct >= 85 ? "var(--cc-ok)" : pct < 80 ? "var(--cc-amber)" : "var(--cc-text-4)" }} /></span>
                  <span className="cc-rbar-v" style={{ width: 34 }}>{healthy ? Math.min(pct + 6, 97) : pct}%</span>
                  {!healthy && t === "Course calls" && <button className="cc-reflink" style={{ marginLeft: 8, whiteSpace: "nowrap" }} onClick={() => glow("row-coursecalls")}>See pattern ↓</button>}
                </div>
              ))}
            </div>
            {healthy ? <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}><Icon name="check" size={15} />No practitioners need support right now.</div> : (
              <div style={{ marginTop: 14 }}>
                <div className="cc-2fa-label" style={{ marginTop: 0 }}>Practitioners who may need support</div>
                {SUPPORT.map(supportRow)}
                <p className="cc-privacy-note">Framed for care, not ranking. High no-shows usually mean someone needs help.</p>
              </div>
            )}
            {!healthy && (
              <div className="cc-card">
                <div className="cc-section-title">When no-shows cluster <span className="cc-listrow-s" style={{ fontWeight: 400 }}>· in each practitioner's local time</span></div>
                <div className="cc-heat">
                  {["Morning", "Afternoon", "Evening", "Night"].map((rowL, ri) => (
                    <div key={rowL} className="cc-heat-row"><span className="cc-heat-lbl">{rowL}</span>{HEAT[ri].map((n, ci) => <span key={ci} className="cc-heat-cell" title={`${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][ci]} ${rowL.toLowerCase()}s — ${n} no-shows of ${30 + n * 3} booked`} style={{ background: n === 0 ? "var(--cc-surface-3)" : `color-mix(in srgb, var(--cc-amber) ${Math.min(n * 11, 90)}%, var(--cc-surface-3))` }} />)}</div>
                  ))}
                  <div className="cc-heat-row"><span className="cc-heat-lbl" /> {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d} className="cc-heat-cell" style={{ background: "none", fontSize: 9, color: "var(--cc-text-4)", height: "auto" }}>{d[0]}</span>)}</div>
                </div>
                <p className="cc-privacy-note" style={{ marginBottom: 0 }}>Evenings Tue–Thu carry most no-shows — each session counted in the practitioner's own timezone, so the daypart is true to them. Reminder timing may matter here.</p>
              </div>
            )}

            {/* 2 · TECHNICAL */}
            <SecHead t="Technical health" sub="Delivery quality patterns" right={<span className="cc-nb" title="Live data arrives with the BBB webhook + heartbeat layer. These are illustrative samples.">Telemetry · needs backend</span>} />
            <div className="cc-statband" style={{ gridTemplateColumns: "repeat(2,1fr)" }}>
              <HTile label="Clean sessions" value={(healthy ? 99 : v.clean) + "%"} tip="No failed joins, drops, rebuffering, or recording failures." />
              <HTile label="Sessions with trouble" value={healthy ? "12 of 1,364" : v.trouble} />
            </div>
            {healthy ? <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}><Icon name="check" size={15} />No technical patterns this period.</div> : (<>
              <div className="cc-card-grid-3" style={{ gridTemplateColumns: "repeat(3,1fr)", display: "grid", gap: 12 }}>
                {[
                  { id: "card-device", t: "By device", basis: "Android 9.8% vs iOS 2.4% over 30 days", rows: [["iOS", 2.4], ["Web", 3.1], ["Android", 9.8]], out: "Android · 9.8% — drops 4× higher than iOS. Likely the app's reconnect handling.", act: "flag", what: "Android drop-rate 4× iOS", cat: "App bug", hide: false },
                  { id: "card-region", t: "By region", basis: "MENA 8.1% vs 2.9% UK & EU over 30 days", rows: [["UK & EU", 2.9], ["Americas", 3.4], ["MENA", 8.1]], out: "MENA · 8.1% — join failures cluster here. Possibly TURN-server distance.", act: "flag", what: "MENA join-failure cluster", cat: "Infrastructure", hide: v.noMena },
                  { id: "card-prac", t: "By practitioner", basis: "Aaron T. 11% vs 2.2% median over 30 days", rows: [["Median", 2.2], ["75th pct", 4.0], ["Aaron T.", 11]], out: "Aaron T. · 11% — recurring audio issues across his sessions. Probably his setup.", act: "help", hide: false },
                ].filter((c) => !c.hide).map((c) => (
                  <div key={c.id} id={c.id} className="cc-pattern-card tech">
                    <div className="cc-section-title" style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>{c.t}{c.act === "flag" && <span className="cc-pattern-esc" title="Technical pattern — can be escalated to engineering ops"><Icon name="bolt" size={10} /> ops</span>}</div>
                    {c.rows.map(([l, p]) => <div key={l} className="cc-rbar"><span className="cc-rbar-k" style={{ width: 64, textAlign: "left", color: "var(--cc-text-2)", fontSize: 11.5 }}>{l}</span><span className="cc-rbar-track"><span className="cc-rbar-fill" style={{ width: `${p * 8}%`, background: p > 7 ? "var(--cc-amber)" : "var(--cc-text-4)" }} /></span><span className="cc-rbar-v" style={{ width: 34 }}>{p}%</span></div>)}
                    <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", padding: "8px 11px", margin: "8px 0 0", fontSize: 11.5 }}>{c.out}</div>
                    <div className="cc-pattern-basis">Basis: {c.basis}</div>
                    {handled[c.id === "card-prac" ? "aaronT" : c.id === "card-device" ? "android" : "mena"] ? <span className="cc-handled" style={{ marginTop: 8 }}><Icon name="check" size={12} /> {c.act === "help" ? "Reached out" : "Flagged to ops"} · just now</span>
                      : c.act === "help"
                        ? <button className="cc-reflink" style={{ marginTop: 8 }} onClick={() => setComposer({ name: "Aaron T.", tpl: "tech", id: "aaronT" })}>Help this practitioner <Icon name="arrowRight" size={12} /></button>
                        : <button className="cc-reflink" style={{ marginTop: 8 }} onClick={() => setFlag({ what: c.what, cat: c.cat, id: c.id === "card-device" ? "android" : "mena" })}>Flag for fix · escalate to ops <Icon name="arrowRight" size={12} /></button>}
                  </div>
                ))}
              </div>
              <div className="cc-card" style={{ padding: 0, marginTop: 12 }}>
                {[
                  { id: "room", txt: "Room provisioning failed at T-1h — 3 times this month.", n: "×3", last: "last: 2d ago", what: "Room provisioning repeat failure", cat: "Infrastructure" },
                  { id: "rec", txt: "Recording failed to start on workshops with 15+ attendees.", n: "×2", last: "last: 6d ago", what: "Recording fails on 15+ attendee workshops", cat: "Infrastructure" },
                  ...(v.extra ? [{ id: "cap", txt: "Waitlist auto-promotion skipped when capacity edited mid-week.", n: "×2", last: "last: 12d ago", what: "Waitlist promotion race on capacity edit", cat: "App bug" }] : []),
                ].map((r) => (
                  <div key={r.id} id={"row-" + r.id} className="cc-listrow" style={{ padding: "11px 16px" }}>
                    <Icon name="alert" size={15} color="var(--cc-warn)" />
                    <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{r.txt}</span></div>
                    <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>{r.n}</span>
                    <span style={{ fontSize: 11, color: "var(--cc-text-4)", margin: "0 10px" }}>{r.last}</span>
                    {handled[r.id] ? <span className="cc-handled"><Icon name="check" size={12} /> Flagged · just now</span> : <button className="cc-reflink" onClick={() => setFlag({ what: r.what, cat: r.cat, id: r.id })}>Flag for fix <Icon name="arrowRight" size={12} /></button>}
                  </div>
                ))}
              </div>
            </>)}

            {/* 3 · CANCELLATIONS */}
            <SecHead t="Cancellations" sub="Who's cancelling, why, and what it cost people." />
            {!healthy && (
              <div className="cc-card" id="row-cascade" style={{ marginBottom: 14 }}>
                <div className="cc-card-head"><span className="cc-card-title">Active cascades</span><span className="cc-listrow-s">every leg = a person notified + refunded — nothing orphaned</span></div>
                {[["Forest breath walk · cancelled by Leo M.", 14, 20, 2, 0], ["Evening yin circle · gathering cancelled", 8, 9, 0, 1]].map(([name, done, of, retrying, stuck]) => (
                  <div key={name} style={{ padding: "10px 0", borderBottom: "1px solid var(--cc-border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 7 }}>
                      <span className="cc-listrow-t" style={{ fontWeight: 500 }}>{name}</span>
                      <span style={{ fontSize: 12, color: "var(--cc-text-3)", fontVariantNumeric: "tabular-nums" }}>{done} of {of} legs settled{retrying ? ` · ${retrying} retrying` : ""}{stuck ? <span style={{ color: "var(--cc-amber)", fontWeight: 600 }}> · {stuck} stuck (3+ retries) — on Home's Critical tier</span> : null}</span>
                    </div>
                    <div className="cc-segment-bar" style={{ marginBottom: 0 }}><span style={{ width: `${(done / of) * 100}%`, background: stuck ? "var(--cc-amber)" : "var(--cc-accent)" }} /></div>
                  </div>
                ))}
                <p className="cc-privacy-note" style={{ margin: "10px 0 0" }}>Legs retry on their own with backoff; a leg only needs you after its third failure.</p>
              </div>
            )}
            <div className="cc-statband" style={{ gridTemplateColumns: "repeat(2,1fr)" }}>
              <HTile label="Cancellation rate" value={(healthy ? 2.1 : v.canc) + "%"} trend={healthy ? "▼ 0.4" : v.cancT} good={healthy ? true : false} />
              <HTile label="Reschedules" value={v.resch} trend="— flat" />
            </div>
            {healthy ? <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}><Icon name="check" size={15} />Cancellations are low and client-initiated.</div> : (<>
              <div className="cc-card">
                <div className="cc-section-title">By initiator</div>
                <div style={{ display: "flex", height: 10, borderRadius: 5, overflow: "hidden", gap: 2 }}>
                  <span title="Practitioner-initiated · 21 sessions" style={{ flex: 38, background: "var(--cc-amber)" }} /><span title="Client-initiated · 34 sessions" style={{ flex: 62, background: "var(--cc-surface-3)" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 7, fontSize: 11, color: "var(--cc-text-3)" }}><span>Practitioner-initiated 38% · 21 sessions</span><span>Client-initiated 62% · 34 sessions</span></div>
                <p className="cc-privacy-note" style={{ marginBottom: 0, marginTop: 9 }}>Practitioner-initiated above ~25% is a support signal, not a discipline issue.</p>
              </div>
              <div className="cc-card-grid-2">
                <div className="cc-card"><div className="cc-section-title">Top reasons</div>{[["Illness", 14], ["Scheduling conflict", 11], ["Too few bookings (group)", 8], ["Personal emergency", 7], ["Client request", 6]].map(([r, n]) => <div key={r} className="cc-kv" style={{ padding: "7px 0" }}><span className="cc-kv-k">{r}</span><span className="cc-kv-v">{n}</span></div>)}</div>
                <div className="cc-card"><div className="cc-section-title">The cost, in care terms</div><div style={{ fontSize: 19, fontWeight: 700, color: "var(--cc-text)", fontVariantNumeric: "tabular-nums", margin: "6px 0 4px" }}>{v.cost}</div><div className="cc-listrow-s">{v.costSub}</div></div>
              </div>
              <div style={{ marginTop: 14 }}>
                <div className="cc-2fa-label" style={{ marginTop: 0 }}>Elevated cancellation patterns</div>
                {CANCROWS.map(supportRow)}
              </div>
            </>)}

            {/* 4 · COMPLETION */}
            <SecHead t="Completion & delivery quality" sub="Did what was promised actually run?" />
            <div className="cc-card">
              {[["1:1", 96, "Sessions that ran to completion."], ["Workshops", 92, "Ran and reached their scheduled end."], ["Circle gatherings", 89, "Gatherings held vs scheduled."], ["Journey weeks", 74, "Participants completing each week's elements."], ["Courses", 61, "Enrolled learners finishing all modules. 61% is strong for self-paced — industry norms are far lower."]].map(([t, p, tip]) => (
                <div key={t} className="cc-rbar" title={tip}><span className="cc-rbar-k" style={{ width: 120, textAlign: "left", color: "var(--cc-text-2)" }}>{t} <span style={{ color: "var(--cc-text-4)" }}>ⓘ</span></span><span className="cc-rbar-track"><span className="cc-rbar-fill" style={{ width: `${p}%`, background: p >= 85 ? "var(--cc-ok)" : p >= 70 ? "var(--cc-text-4)" : "var(--cc-warn)" }} /></span><span className="cc-rbar-v" style={{ width: 34 }}>{p}%</span></div>
              ))}
            </div>
            {!healthy && (
              <div className="cc-card">
                <div className="cc-section-title">Duration anomalies</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 54 }}>{[2, 5, 9, 18, 34, 41, 22, 9, 4, 2, 1].map((n, i) => <div key={i} style={{ flex: 1, height: `${(n / 41) * 100}%`, borderRadius: "3px 3px 0 0", background: i === 0 ? "var(--cc-amber)" : "var(--cc-accent-soft)" }} title={i === 0 ? "Ended far short of schedule" : "actual vs scheduled duration"} />)}</div>
                <div className="cc-listrow" style={{ marginTop: 8 }}><Icon name="alert" size={14} color="var(--cc-warn)" /><div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>A 60-minute 1:1 (Maya R. · Tue) ended at 14 minutes — worth a look.</span></div><button className="cc-reflink" onClick={() => onNavigate("sess/s-done")}>View session <Icon name="arrowRight" size={12} /></button></div>
              </div>
            )}
            <div className="cc-card" style={{ display: "flex", gap: 26, alignItems: "baseline", flexWrap: "wrap" }}>
              {[["Reflections written after sessions", 412], ["Reviews left", 188], ["Avg rating", "4.8"]].map(([l, n]) => <span key={l} style={{ fontSize: 12.5, color: "var(--cc-text-3)" }}><b style={{ color: "var(--cc-text)", fontSize: 16, fontWeight: 700, marginRight: 6, fontVariantNumeric: "tabular-nums" }}>{n}</b>{l}</span>)}
              <span className="cc-privacy-note" style={{ margin: 0, width: "100%" }}>Signals of meaning, not metrics to optimise.</span>
            </div>
          </div>

          {/* 7 · ACTION RAIL */}
          <aside className="cc-rail" style={{ position: "sticky", top: 16, width: 300 }}>
            <div className="cc-card">
              <div className="cc-card-head"><span className="cc-card-title">Patterns needing action</span>{!healthy && pending.length > 0 && <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>{pending.length}</span>}</div>
              {(healthy || pending.length === 0) ? (
                <div style={{ textAlign: "center", padding: "18px 6px" }}><div className="cc-modal-icon" style={{ margin: "0 auto 10px", background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="check" size={18} /></div><div className="cc-listrow-t">No patterns needing action. Sessions are healthy.</div><div className="cc-listrow-s" style={{ marginTop: 4 }}>We'll surface anything that changes.</div></div>
              ) : pending.map((r) => (
                <button key={r.id} className="cc-rail-item" onClick={() => glow(r.target)}>
                  <Icon name={r.src === "Technical" ? "bolt" : r.src === "Cancellations" ? "close" : "clients"} size={14} color="var(--cc-text-3)" />
                  <span style={{ flex: 1, minWidth: 0, textAlign: "left" }}><span className="cc-listrow-t" style={{ fontWeight: 500, fontSize: 12 }}>{r.t}</span><span className="cc-listrow-s">{r.src}</span></span>
                  <Icon name="chevron" size={13} color="var(--cc-text-4)" />
                </button>
              ))}
              {doneRows.length > 0 && (
                <div style={{ marginTop: 8, borderTop: "1px solid var(--cc-border)", paddingTop: 8 }}>
                  <button className="cc-healthy-toggle" style={{ padding: "6px 4px" }} onClick={() => setHandledOpen((o) => !o)}><span className="cc-roster-dot" style={{ background: "var(--cc-ok)" }} />Handled ({doneRows.length})<Icon name="chevronDown" size={13} style={{ transform: handledOpen ? "rotate(180deg)" : "none" }} /></button>
                  {handledOpen && doneRows.map((r) => <div key={r.id} className="cc-listrow" style={{ padding: "6px 4px", opacity: .6 }}><span className="cc-listrow-s" style={{ textDecoration: "line-through" }}>{r.t}</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>· just now</span></div>)}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* 5 · COMPOSER */}
      {composer && (() => {
        const [first] = composer.name.split(" ");
        return <ComposerPanel composer={composer} first={first} onClose={() => setComposer(null)}
          onSend={() => { pushToast(`Message sent to ${composer.name}`); markHandled(composer.id, "msg"); setComposer(null); }} />;
      })()}
      {/* 6 · FLAG */}
      {flag && <FlagPanel flag={flag} onClose={() => setFlag(null)} onDone={() => { pushToast("Flagged to Operations"); markHandled(flag.id, "flag"); setFlag(null); }} />}

      {/* resolve-with-note */}
      {resolveNote && <ResolveNotePanel name={resolveNote.name} onClose={() => setResolveNote(null)}
        onDone={(note) => { markHandled(resolveNote.id, "resolved"); pushToast(`${resolveNote.name} · resolved with a note · logged to the audit trail`); setResolveNote(null); }} />}

      {/* the room's posture, stated */}
      <p style={{ textAlign: "center", fontSize: 11.5, color: "var(--cc-text-4)", padding: "18px 0 6px" }}>For care and operations — never ranking.</p>

      {/* Sample pill + state popover */}
      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && ["populated", "healthy", "sparse"].map((m) => <button key={m} className={mode === m ? "on" : ""} onClick={() => { setMode(m); setPillOpen(false); }}>{m === "populated" ? "Populated" : m === "healthy" ? "All healthy" : "Early platform"}</button>)}
      </div>
    </div>
  );
}

function ComposerPanel({ composer, first, onClose, onSend }) {
  const [tpl, setTpl] = useState(composer.tpl);
  const [body, setBody] = useState(TEMPLATES[composer.tpl](first));
  const [sending, setSending] = useState(false);
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 420 }}>
        <div className="cc-drawer-head"><div><h2>Message {composer.name}</h2><p>Support conversation · logged on her record</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button></div>
        <div className="cc-drawer-body">
          <div className="cc-2fa-label" style={{ marginTop: 0 }}>To</div>
          <span className="cc-roster-chip" style={{ marginBottom: 14 }}><Avatar name={composer.name} colour="#A96127" size={18} />{composer.name}</span>
          <div className="cc-2fa-label">Template</div>
          <div className="cc-chiprow" style={{ marginBottom: 14 }}>{[["attendance", "Attendance support"], ["tech", "Tech help"], ["cancellation", "Cancellation support"]].map(([k, l]) => <button key={k} className={"cc-togchip" + (tpl === k ? " on" : "")} onClick={() => { setTpl(k); setBody(TEMPLATES[k](first)); }}>{l}</button>)}</div>
          <div className="cc-2fa-label">Message</div>
          <textarea className="cc-textarea" rows={7} value={body} onChange={(e) => setBody(e.target.value)} />
        </div>
        <div className="cc-drawer-foot"><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" disabled={sending} onClick={() => { setSending(true); setTimeout(onSend, 600); }}>{sending ? "Sending…" : "Send message"}</button></div>
      </div>
    </div>
  );
}
function ResolveNotePanel({ name, onClose, onDone }) {
  const [note, setNote] = useState("");
  const [reason, setReason] = useState("explained");
  const ok = note.trim().length >= 10;
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 420 }}>
        <div className="cc-drawer-head"><div><h2>Resolve {name}'s pattern</h2><p>Close it with a note — no message sent, just the record of why</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={18} /></button></div>
        <div className="cc-drawer-body">
          <div className="cc-2fa-label" style={{ marginTop: 0 }}>Why is this resolved?</div>
          <div className="cc-chiprow" style={{ marginBottom: 14 }}>{[["explained", "Explained — not a concern"], ["spoke", "Spoke offline"], ["seasonal", "Seasonal / one-off"], ["watching", "Will keep watching"]].map(([k, l]) => <button key={k} className={"cc-togchip" + (reason === k ? " on" : "")} style={{ cursor: "pointer" }} onClick={() => setReason(k)}>{l}</button>)}</div>
          <div className="cc-2fa-label">Note (required)</div>
          <textarea className="cc-textarea" rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What you found, and why it's fine to close — the next person to see this pattern will read it." />
          <div className="cc-char" style={{ color: ok ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{ok ? `${note.length} characters` : `${10 - note.length} more needed`}</div>
          <div className="cc-audit-note"><Icon name="doc" size={15} />Logged to the audit trail with your name — no notification reaches the practitioner.</div>
        </div>
        <div className="cc-drawer-foot"><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" disabled={!ok} style={{ opacity: ok ? 1 : .5 }} onClick={() => onDone(note)}>Resolve with note</button></div>
      </div>
    </div>
  );
}

function FlagPanel({ flag, onClose, onDone }) {  const [cat, setCat] = useState(flag.cat);
  const [note, setNote] = useState("");
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 420 }}>
        <div className="cc-drawer-head"><div><h2>Flag for fix</h2><p>Creates an item in Operations</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button></div>
        <div className="cc-drawer-body">
          <div className="cc-2fa-label" style={{ marginTop: 0 }}>What</div>
          <div className="cc-cred-note" style={{ marginBottom: 14 }}>{flag.what}</div>
          <div className="cc-2fa-label">Category</div>
          <div className="cc-chiprow" style={{ marginBottom: 14 }}>{["Infrastructure", "App bug", "Practitioner setup", "Other"].map((c) => <button key={c} className={"cc-togchip" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c}</button>)}</div>
          <div className="cc-2fa-label">Note (optional)</div>
          <textarea className="cc-textarea" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Anything engineering should know…" />
        </div>
        <div className="cc-drawer-foot"><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" onClick={onDone}>Flag it</button></div>
      </div>
    </div>
  );
}

window.CCHealth = { HealthPatterns };
