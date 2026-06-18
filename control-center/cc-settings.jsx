/* global React, Icon, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — SETTINGS · tabs 1–4 (matched to src/cc/settings)
// Users & roles · Config · Notifications · Integrations.
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const { Avatar } = CCPracUI;

const StField = ({ label, sub, warn, audit, children }) => (
  <div className="st-field">
    <div className="st-field-l"><div className="st-field-label">{label}</div>{sub && <div className="st-field-sub">{sub}</div>}</div>
    <div style={{ flex: 1, minWidth: 0 }}>
      {children}
      {warn && <div className="st-warn">{warn}</div>}
      {audit && <div className="st-audit">Changed by Aryan · just now</div>}
    </div>
  </div>
);
const StToggle = ({ on, onClick }) => (
  <button type="button" className={"cc-toggle" + (on ? " on" : "")} onClick={onClick} style={{ width: 40, height: 22 }}><span className="cc-toggle-knob" style={{ width: 16, height: 16 }} /></button>
);
const StSection = ({ title, live, children }) => (
  <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
    <div className="cc-rsection-head" style={{ cursor: "default" }}>
      <span className="cc-rsection-title">{title}</span>
      {live && <span className="cc-pill sm" style={{ marginLeft: "auto", background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}><span className="cc-roster-dot" style={{ background: "var(--cc-ok)" }} /> Live</span>}
    </div>
    <div style={{ padding: "6px 20px 14px" }}>{children}</div>
  </div>
);
const stInput = { width: 90 };

// ─── TAB 1 · USERS & ROLES ───
const ST_ROLES = ["Owner", "Admin", "Editor", "Finance", "Support"];
const ST_SECTIONS = ["Dashboard", "Clients", "Practitioners", "Sessions", "Content", "Financial", "Messages", "Settings"];
const ST_LEVELS = ["—", "R", "W", "✓"];
const ST_MATRIX_SEED = {
  Owner: [3, 3, 3, 3, 3, 3, 3, 3], Admin: [3, 3, 3, 3, 3, 2, 3, 1],
  Editor: [1, 1, 1, 2, 3, 0, 2, 0], Finance: [1, 1, 1, 1, 0, 3, 0, 0], Support: [1, 2, 1, 2, 1, 0, 3, 0],
};
function UsersTab({ pushToast }) {
  const [team, setTeam] = useState([
    { name: "Aryan", email: "aryan@heelar.com", role: "Owner", col: "#0F4E29", enabled: true, status: "Active" },
    { name: "Rajiv", email: "rajiv@heelar.com", role: "Admin", col: "#462E8A", enabled: true, status: "Active" },
    { name: "Liam Carter", email: "liam@heelar.com", role: "Finance", col: "#0E7490", enabled: false, status: "Invite pending" },
  ]);
  const [matrix, setMatrix] = useState(ST_MATRIX_SEED);
  const cycle = (role, i) => {
    if (role === "Owner") return;
    // the Finance × Settings cell simulates a server failure (build both toasts)
    if (role === "Finance" && ST_SECTIONS[i] === "Settings") { pushToast("Failed to update permission", "error"); return; }
    setMatrix((p) => ({ ...p, [role]: p[role].map((v, j) => (j === i ? (v + 1) % 4 : v)) }));
    pushToast("Updated");
  };
  return (
    <div>
      <p className="st-intro">Each role has a fixed set of permissions across platform sections.</p>
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        {team.map((m, i) => (
          <div key={m.email} className="cc-listrow" style={{ padding: "12px 18px", gap: 13 }}>
            <Avatar name={m.name} colour={m.col} size={32} />
            <div className="cc-listrow-main"><span className="cc-listrow-t">{m.name}</span><span className="cc-listrow-s">{m.email}</span></div>
            <select className="cc-input" style={{ width: 120, height: 34 }} value={m.role} disabled={m.role === "Owner"}
              onChange={(e) => { setTeam((p) => p.map((x, j) => j === i ? { ...x, role: e.target.value } : x)); pushToast("Role updated"); }}>
              {ST_ROLES.filter((r) => r !== "Owner" || m.role === "Owner").map((r) => <option key={r}>{r}</option>)}
            </select>
            <span className="cc-pill sm" style={{ background: m.status === "Active" ? "var(--cc-accent-soft)" : "var(--cc-amber-soft)", color: m.status === "Active" ? "var(--cc-ok)" : "var(--cc-warn)" }}>{m.status}</span>
            <StToggle on={m.enabled} onClick={() => { setTeam((p) => p.map((x, j) => j === i ? { ...x, enabled: !x.enabled } : x)); pushToast(m.enabled ? "Member suspended" : "Member reactivated"); }} />
            <button className="cc-btn ghost sm" onClick={() => pushToast(m.status === "Invite pending" ? "Invitation revoked" : "Opening member detail")}>{m.status === "Invite pending" ? "Revoke" : "Manage"}</button>
          </div>
        ))}
      </div>
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">Role permissions</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>click a cell to cycle — none → read → write → full</span></div>
        <div style={{ overflowX: "auto", padding: "0 12px 8px" }}>
          <table className="st-matrix">
            <thead><tr><th></th>{ST_ROLES.map((r) => <th key={r}>{r}</th>)}</tr></thead>
            <tbody>
              {ST_SECTIONS.map((s, i) => (
                <tr key={s}>
                  <td className="st-matrix-sec">{s}</td>
                  {ST_ROLES.map((r) => {
                    const v = matrix[r][i];
                    return <td key={r}><button className={"st-cell l" + v + (r === "Owner" ? " lock" : "")} onClick={() => cycle(r, i)}>{ST_LEVELS[v]}</button></td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="st-foot">Publish rights for App surfaces follow the Content permission — an editor-without-publish role is RBAC-ready for later.</p>
      </div>
    </div>
  );
}

// ─── TAB 2 · CONFIG ───
function ConfigTab({ pushToast }) {
  const [touched, setTouched] = useState({});
  const touch = (k) => { setTouched((p) => ({ ...p, [k]: true })); pushToast("Saved · audited"); };
  const Sel = ({ k, opts, def, w }) => <select className="cc-input" style={{ width: w || 260, height: 34 }} defaultValue={def} onChange={() => touch(k)}>{opts.map((o) => <option key={o}>{o}</option>)}</select>;
  const Num = ({ k, def, unit, pre }) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {pre && <span className="st-field-sub" style={{ marginTop: 0 }}>{pre}</span>}
      <input className="cc-input" type="number" step="0.01" style={{ ...stInput, height: 34 }} defaultValue={def} onChange={() => touch(k)} />
      {unit && <span className="st-field-sub" style={{ marginTop: 0 }}>{unit}</span>}
    </span>
  );
  const [auto, setAuto] = useState(true);
  return (
    <div>
      <p className="st-intro">Business rules, pricing, payout schedules, and platform-wide settings.</p>
      <StSection title="Platform basics" live>
        <StField label="Admin display currency" audit={touched.cur}><Sel k="cur" def="GBP (normalized)" opts={["GBP (normalized)", "Local currency per region"]} /></StField>
        <StField label="Admin timezone" audit={touched.tz}><Sel k="tz" def="Asia/Dubai (GST)" opts={["UTC", "Europe/London (GMT/BST)", "Asia/Dubai (GST)", "Asia/Makassar (WITA)"]} /></StField>
      </StSection>
      <StSection title="Pricing" live>
        <StField label="Heelar+ monthly" audit={touched.hm}><Num k="hm" def="9.99" pre="£" /></StField>
        <StField label="Annual price (per month)" audit={touched.ha}><Num k="ha" def="5.99" pre="£" unit="/mo · billed £71.88/year" /></StField>
        <StField label="Free trial length" audit={touched.ht}><Num k="ht" def="7" unit="days" /></StField>
      </StSection>
      <StSection title="Bazaar commerce settings">
        <StField label="Bazaar margin" sub="How Bazaar product prices are set" audit={touched.bm}><Num k="bm" def="38" unit="% markup on cost" /></StField>
        <p className="st-foot" style={{ padding: "8px 0 0" }}>Commerce operations live in the Bazaar engine.</p>
      </StSection>
      <StSection title="Bookings">
        <StField label="Booking buffer" audit={touched.bb}><Num k="bb" def="30" unit="minutes between sessions" /></StField>
        <StField label="Cancellation window" sub="Client can cancel for full refund within this window" audit={touched.cw}><Sel k="cw" def="24 hours before" opts={["12 hours before", "24 hours before", "48 hours before"]} /></StField>
      </StSection>
      <StSection title="Payouts" live>
        <StField label="Auto-payout" sub="Automatically transfer on schedule without manual approval" audit={touched.ap}>
          <StToggle on={auto} onClick={() => { setAuto(!auto); touch("ap"); }} />
        </StField>
        <StField label="Payout day" audit={touched.pd}><Sel k="pd" def="Weekly (Fridays)" opts={["Daily (Stripe default)", "Weekly (Fridays)", "Biweekly", "Monthly"]} /></StField>
      </StSection>
      <StSection title="Moderation">
        <StField label="Auto-flagging sensitivity" audit={touched.fs}><Sel k="fs" def="Medium — balanced" opts={["Low — obvious violations only", "Medium — balanced", "High — aggressive, more false positives"]} /></StField>
      </StSection>
      <StSection title="Notice ladder">
        <StField label="Notice 1 deadline" sub="The flags-&-notices remedy windows" audit={touched.n1}><Num k="n1" def="7" unit="days" /></StField>
        <StField label="Notice 2" audit={touched.n2}><Num k="n2" def="5" unit="days" /></StField>
        <StField label="Notice 3" audit={touched.n3}><Num k="n3" def="3" unit="days" /></StField>
      </StSection>
      <StSection title="Settlement rules">
        <StField label="Session" sub="When earnings become payable. The Friday run pays settled only." audit={touched.s1}><Sel k="s1" def="24h post-delivery" opts={["Immediate", "24h post-delivery", "48h post-delivery"]} /></StField>
        <StField label="Workshop" audit={touched.s2}><Sel k="s2" def="24h post-event" opts={["Immediate", "24h post-event", "48h post-event"]} /></StField>
        <StField label="Course installment" audit={touched.s3}><Sel k="s3" def="At refund-window close" opts={["Immediate", "At refund-window close"]} /></StField>
        <StField label="Circle renewal" audit={touched.s4}><Sel k="s4" def="48h" opts={["24h", "48h", "72h"]} /></StField>
      </StSection>
      <StSection title="Protection & readiness">
        <StField label="New-practitioner payout lag" audit={touched.p1}><Num k="p1" def="7" unit="days · first 30" /></StField>
        <StField label="Group fill thresholds" audit={touched.p2}>
          <span style={{ display: "inline-flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span className="st-field-sub" style={{ marginTop: 0 }}>nudge &lt;</span><Num k="p2" def="50" unit="% at T-48h" />
            <span className="st-field-sub" style={{ marginTop: 0 }}>· operator &lt;</span><Num k="p2" def="25" unit="% at T-24h" />
          </span>
        </StField>
        <StField label="Price bands per type" sub="min/max, per offering type" audit={touched.p3}>
          <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><Num k="p3" def="15" pre="1:1 £" /><span className="st-field-sub" style={{ marginTop: 0 }}>to</span><Num k="p3" def="180" pre="£" /></span>
        </StField>
        <StField label="Attribution window" audit={touched.p4}><Num k="p4" def="30" unit="days" /></StField>
        <StField label="Rule-shelf minimum" audit={touched.p5}><Num k="p5" def="3" unit="live matches before a shelf rests" /></StField>
      </StSection>
    </div>
  );
}

// ─── TAB 3 · NOTIFICATIONS ───
const ST_NOTIFS = [
  ["Booking confirmation", ["email", "push", "in-app"], "On successful payment", true],
  ["Booking reminder", ["email", "push"], "24h and 1h before start", true],
  ["Intake reminder", ["email"], "48h before first session if intake incomplete", true],
  ["Session recap", ["email", "in-app"], "2h after a session completes", true],
  ["Waitlist promotion", ["email", "push"], "When a seat frees and the next in line is promoted", true],
  ["Payment failed (dunning)", ["email"], "On failed charge · 3-step sequence over 7 days", true],
  ["Heelar+ trial ending", ["email", "push"], "2 days before trial converts", true],
  ["Payout sent", ["email"], "When a Friday run pays a practitioner", true],
  ["Notice issued", ["email", "in-app"], "When Flags & notices delivers a notice", true],
  ["Review received", ["push", "in-app"], "When a client leaves a review", true],
  ["Re-engagement nudge", ["email"], "14 days quiet · gentle", false],
  ["New device login", ["email"], "On login from an unrecognised device", true],
];
function NotificationsTab({ pushToast }) {
  const [rows, setRows] = useState(ST_NOTIFS.map((n) => ({ name: n[0], ch: n[1], trigger: n[2], active: n[3] })));
  const [rules, setRules] = useState([{ name: "Night silence", desc: "No push between 22:00–07:00 in the client's timezone — queued for morning", by: "Rajiv" }]);
  return (
    <div>
      <p className="st-intro">Every email, push notification, and in-app message the platform sends.</p>
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">Notification engine</span><span className="cc-rsection-count">{rows.filter((r) => r.active).length} active</span></div>
        {rows.map((r, i) => (
          <div key={r.name} className="cc-listrow" style={{ padding: "11px 18px", gap: 12 }}>
            <div className="cc-listrow-main">
              <span className="cc-listrow-t" style={{ fontWeight: 500 }}>{r.name}
                <span style={{ display: "inline-flex", gap: 4, marginLeft: 8 }}>{r.ch.map((c) => <span key={c} className={"st-ch " + c.replace("-", "")}>{c}</span>)}</span>
              </span>
              <span className="cc-listrow-s">{r.trigger}</span>
            </div>
            <span className="cc-pill sm" style={{ background: r.active ? "var(--cc-accent-soft)" : "var(--cc-surface-3)", color: r.active ? "var(--cc-ok)" : "var(--cc-text-3)" }}>{r.active ? "Active" : "Paused"}</span>
            <StToggle on={r.active} onClick={() => { setRows((p) => p.map((x, j) => j === i ? { ...x, active: !x.active } : x)); pushToast(r.active ? "Notification disabled" : "Notification enabled"); }} />
          </div>
        ))}
      </div>
      <div className="cc-card-grid-2">
        <div className="cc-card" style={{ padding: 0 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">Active scheduled jobs</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>defined in code — not editable from the UI</span></div>
          {[["Reminder sweep", "Every 15 min", "today 14:45", "today 15:00"], ["Dunning ladder", "Hourly", "today 14:00", "today 15:00"], ["Weekly digest", "Mondays 08:00", "9 Jun 08:00", "16 Jun 08:00"]].map(([n, cad, last, next]) => (
            <div key={n} className="cc-listrow" style={{ padding: "10px 18px" }}>
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{n}</span><span className="cc-listrow-s">{cad} · last run {last} · next {next}</span></div>
            </div>
          ))}
        </div>
        <div className="cc-card" style={{ padding: 0 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">Global suppression rules</span>
            <button className="cc-btn sm" style={{ marginLeft: "auto" }} onClick={() => { setRules((p) => [...p, { name: "Hard bounce", desc: "Suppress all email to addresses that hard-bounced", by: "Aryan" }]); pushToast("Suppression rule added"); }}>Add rule</button></div>
          {rules.map((r) => (
            <div key={r.name} className="cc-listrow" style={{ padding: "10px 18px" }}>
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{r.name}</span><span className="cc-listrow-s">{r.desc} · added by {r.by}</span></div>
            </div>
          ))}
          <p className="st-foot">Rules that override individual notification settings.</p>
        </div>
      </div>
    </div>
  );
}

// ─── TAB 4 · INTEGRATIONS ───
const ST_INTS = [
  ["S", "#635BFF", "Stripe", "Payments, Connect payouts, disputes.", "Connected", "Live", false],
  ["W", "#9FE870", "Wise", "Payout rail — practitioners beyond Stripe's map.", "Connected", "Live", false],
  ["AWS", "#FF9900", "Amazon Web Services", "S3 (content storage), CloudFront (CDN), EC2/ECS (compute).", "Connected", "eu-west-2", false],
  ["BBB", "#28336e", "BigBlueButton", "Live session rooms.", "Stopped · volumes preserved", "Staging", "quiet"],
  ["G", "#4285F4", "Firebase", "Authentication, Cloud Messaging (push notifications), Firestore.", "Partial", "Live", "partial"],
  ["SES", "#FF9900", "Amazon SES", "Transactional email.", "Connected", "Live", false],
  ["GA", "#E37400", "Google Analytics", "Traffic & conversion.", "Connected", "Live", false],
  ["IC", "#1F8DED", "Client support chat", "Intercom — client and practitioner support.", "Connected", "Live", false],
  ["API", "#8a8273", "Custom API", "Connect any REST API.", "Not connected", "—", "muted"],
];
function IntegrationsTab({ pushToast }) {
  const [dlOpen, setDlOpen] = useState(false);
  const [retried, setRetried] = useState([]);
  const DL = [["payout.paid", "ops.heelar.com/hooks/payouts", "today 09:12"], ["charge.refunded", "ops.heelar.com/hooks/ledger", "yesterday 22:40"]];
  return (
    <div>
      <p className="st-intro">Connected services, API health, and webhook management.</p>
      {ST_INTS.map(([ic, bg, name, desc, status, env, tone]) => (
        <div key={name} className="cc-card" style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10, padding: "16px 18px" }}>
          <span className="st-intlogo" style={{ background: bg }}>{ic}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="cc-listrow-t">{name}</div>
            <div className="cc-listrow-s">{desc}</div>
          </div>
          <span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{env}</span>
          <span className="cc-pill sm" style={tone === "partial" ? { background: "var(--cc-amber-soft)", color: "var(--cc-warn)" } : tone ? { background: "var(--cc-surface-3)", color: "var(--cc-text-3)" } : { background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>
            {!tone && <span className="cc-roster-dot" style={{ background: "var(--cc-ok)" }} />} {status}
          </span>
          <button className="cc-btn sm" onClick={() => pushToast("Opening " + name + " management…")}>Manage</button>
        </div>
      ))}
      <button className="cc-btn" style={{ width: "100%", justifyContent: "center", marginBottom: 14 }} onClick={() => pushToast("Connect a new service — opening the catalogue")}>+ Connect a new service</button>
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}>
          <span className="cc-rsection-title">Webhooks</span>
          <span className="cc-listrow-s" style={{ marginLeft: 8 }}>Dead-letter queue — <b style={{ color: DL.length - retried.length > 0 ? "var(--cc-amber)" : "var(--cc-text)" }}>{DL.length - retried.length} failed deliveries</b></span>
          <button className="cc-btn sm" style={{ marginLeft: "auto" }} onClick={() => setDlOpen((o) => !o)}>{dlOpen ? "Hide" : "View"}</button>
        </div>
        {dlOpen && DL.map(([ev, dest, at]) => (
          <div key={ev} className="cc-listrow" style={{ padding: "10px 18px" }}>
            <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500, fontFamily: "'Inter',sans-serif", fontSize: 12.5 }}>{ev}</span><span className="cc-listrow-s">{dest} · failed {at}</span></div>
            {retried.includes(ev) ? <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Redelivered ✓</span>
              : <button className="cc-btn sm primary" onClick={() => { setRetried((p) => [...p, ev]); pushToast("Webhook redelivered"); }}>Retry</button>}
          </div>
        ))}
      </div>
    </div>
  );
}

window.CCSettings1 = { UsersTab, ConfigTab, NotificationsTab, IntegrationsTab, StField, StToggle, StSection };
