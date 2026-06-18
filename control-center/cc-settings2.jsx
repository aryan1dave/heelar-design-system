/* global React, Icon, CCPracUI, CCSettings1 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — SETTINGS · tabs 5–7 + the room
// Audit · Security (incl. the full My2FA flow) · Compliance & GDPR.
// ════════════════════════════════════════════════════════════════
const { useState, useEffect } = React;
const { Avatar } = CCPracUI;
const { StField, StToggle } = CCSettings1;

// ─── TAB 5 · AUDIT ───
const ST_AUDIT_ROWS = [
  ["Aryan", "processed the Friday payout run · £4,812 to 23 practitioners", "Financial", "medium", "today 09:02", "IP: 86.21.x.x · London"],
  ["Rajiv", "changed Platform Config · notice ladder deadlines", "Settings", "medium", "today 08:40", "IP: 94.203.x.x · Dubai"],
  ["Niki", "validated a flag and issued Notice 1 · Sunday stillness", "Content", "medium", "yesterday 18:12", "IP: 86.21.x.x · London"],
  ["Aryan", "restricted an offering at non-compliance · Forest breath walk", "Content", "high", "yesterday 16:55", "IP: 86.21.x.x · London"],
  ["System", "auto-promoted 1 from waitlist · Anxiety & calm circle", "Sessions", "low", "yesterday 14:30", null],
  ["Rajiv", "approved a +5 day notice extension · Aaron T.", "Content", "low", "yesterday 11:08", "IP: 94.203.x.x · Dubai"],
  ["Aryan", "executed a manual payout · Leila H. · £412", "Financial", "high", "Mon 17:21", "IP: 86.21.x.x · London"],
  ["Niki", "approved a workshop applicant · Lena P.", "Sessions", "low", "Mon 15:02", "IP: 86.21.x.x · London"],
  ["Aryan", "updated role permissions · Editor · Content → full", "Settings", "medium", "Mon 10:44", "IP: 86.21.x.x · London"],
  ["System", "settled 41 ledger rows past their settle dates", "Financial", "low", "Mon 06:00", null],
  ["Rajiv", "logged in from a new device", "Settings", "medium", "Sun 21:18", "IP: 94.203.x.x · Dubai"],
  ["Niki", "suspended a practitioner · pattern review", "Practitioners", "high", "Sun 12:30", "IP: 86.21.x.x · London"],
  ["Aryan", "exported the accountant CSV · May close", "Financial", "low", "Sat 10:15", "IP: 86.21.x.x · London"],
  ["System", "re-encoded a failed video · Breath for sleep", "Content", "low", "Fri 23:40", null],
];
const ST_ALERTS = [
  ["New country login", "Alert when a team member logs in from a country not seen in last 90 days"],
  ["Config change outside hours", "Alert when Platform Config changes between 11 PM – 6 AM UTC"],
  ["Failed login burst", "Alert on 5+ failed login attempts for same email in 15 minutes"],
  ["Bulk moderation", "Alert when a single admin takes 10+ moderation actions in 1 hour"],
  ["Payout anomaly", "Alert when a single payout exceeds 2× the practitioner's rolling 4-week average"],
];
function AuditTab({ pushToast }) {
  const [section, setSection] = useState("All sections");
  const [sev, setSev] = useState("All severities");
  const [open, setOpen] = useState(null);
  const [alerts, setAlerts] = useState(ST_ALERTS.map(() => true));
  const rows = ST_AUDIT_ROWS.filter(([, , s, v]) => (section === "All sections" || s === section) && (sev === "All severities" || v === sev));
  const sevStyle = (v) => v === "high" ? { background: "var(--cc-amber-soft)", color: "var(--cc-amber)" } : v === "medium" ? { background: "var(--cc-amber-soft)", color: "var(--cc-warn)" } : { background: "var(--cc-surface-3)", color: "var(--cc-text-3)" };
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
        <select className="cc-input" style={{ width: 160, height: 36 }} value={section} onChange={(e) => setSection(e.target.value)}>
          {["All sections", "Practitioners", "Clients", "Sessions", "Content", "Financial", "Settings"].map((o) => <option key={o}>{o}</option>)}
        </select>
        <select className="cc-input" style={{ width: 140, height: 36 }} value={sev} onChange={(e) => setSev(e.target.value)}>
          {["All severities", "low", "medium", "high"].map((o) => <option key={o}>{o}</option>)}
        </select>
        <button className="cc-btn sm" style={{ marginLeft: "auto" }} onClick={() => pushToast("Audit CSV exported")}>Export CSV</button>
      </div>
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        {rows.length === 0 ? <div className="cc-dt-empty" style={{ padding: 28 }}>No audit log entries found for this period.</div> : rows.map((r, i) => (
          <div key={i} className="cc-listrow click" style={{ padding: "11px 18px", cursor: "pointer", flexWrap: "wrap" }} onClick={() => setOpen(open === i ? null : i)}>
            <span className="cc-gl-dot" style={{ background: r[3] === "high" ? "var(--cc-amber)" : r[3] === "medium" ? "var(--cc-warn)" : "var(--cc-text-4)" }} />
            <div className="cc-listrow-main">
              <span className="cc-listrow-t" style={{ fontWeight: 500 }}><b style={{ fontWeight: 600 }}>{r[0]}</b> {r[1]} <span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)", marginLeft: 4 }}>{r[2]}</span></span>
            </div>
            <span className="cc-pill sm" style={sevStyle(r[3])}>{r[3]}</span>
            <span style={{ fontSize: 11, color: "var(--cc-text-4)", marginLeft: 8, whiteSpace: "nowrap" }}>{r[4]}</span>
            {open === i && <div style={{ flexBasis: "100%", paddingLeft: 17, marginTop: 6, fontSize: 11.5, color: "var(--cc-text-3)" }}>{r[5] || "Automated system action — no operator session."} · immutable · retained 7 years</div>}
          </div>
        ))}
      </div>
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">Automated alerts</span></div>
        {ST_ALERTS.map(([n, d], i) => (
          <div key={n} className="cc-listrow" style={{ padding: "10px 18px" }}>
            <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{n}</span><span className="cc-listrow-s">{d} · last triggered: never</span></div>
            <StToggle on={alerts[i]} onClick={() => { setAlerts((p) => p.map((x, j) => j === i ? !x : x)); pushToast(alerts[i] ? "Alert disabled" : "Alert enabled"); }} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── My 2FA widget (verbatim flow) ───
function My2FA({ pushToast }) {
  const [enabled, setEnabled] = useState(false);
  const [stage, setStage] = useState(null); // setup | codes | regen | disable
  const [code, setCode] = useState("");
  const fail = (c) => c === "000000";
  const CODES = ["HX4K-2MQ9", "TY8B-LL31", "QP2D-88VN", "ZR6F-04CA", "MN1S-77KE", "BW3J-92TT"];
  const Dialog = ({ title, sub, foot, children }) => (
    <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) { setStage(null); setCode(""); } }}>
      <div className="cc-modal" style={{ maxWidth: 430 }}>
        <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="shield" size={18} /></div><div><h2>{title}</h2>{sub && <p>{sub}</p>}</div></div>
        <div className="cc-modal-body">{children}</div>
        <div className="cc-modal-foot">{foot}</div>
      </div>
    </div>
  );
  return (
    <div className="cc-card" style={{ marginBottom: 14 }}>
      <div className="cc-card-head"><span className="cc-card-title">My two-factor authentication</span>
        {enabled ? <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}><span className="cc-roster-dot" style={{ background: "var(--cc-ok)" }} /> Enabled</span> : <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-warn)" }}>Not set up</span>}
      </div>
      <p className="st-intro" style={{ marginBottom: 12 }}>Set up an authenticator app to add a second layer of protection on your admin account</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {!enabled && <button className="cc-btn sm primary" onClick={() => setStage("setup")}>Set up 2FA</button>}
        {!enabled && <button className="cc-btn ghost sm" onClick={() => pushToast("Could not start 2FA enrollment", "error")}>(simulate enrollment error)</button>}
        {enabled && <button className="cc-btn sm" onClick={() => { setStage("regen"); setCode(""); }}>Regenerate backup codes</button>}
        {enabled && <button className="cc-btn ghost sm" style={{ color: "var(--cc-amber)" }} onClick={() => { setStage("disable"); setCode(""); }}>Disable</button>}
      </div>

      {stage === "setup" && (
        <Dialog title="Set up two-factor authentication" sub="Scan with your authenticator app, then confirm."
          foot={<><button className="cc-btn ghost" onClick={() => setStage(null)}>Cancel</button>
            <button className="cc-btn primary" onClick={() => { if (code.length < 6) return pushToast("Enter the 6-digit code", "error"); if (fail(code)) return pushToast("Verification failed", "error"); setEnabled(true); setStage("codes"); pushToast("Two-factor authentication enabled"); }}>Confirm</button></>}>
          <div className="st-qr"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
          <div style={{ fontSize: 11.5, color: "var(--cc-text-3)", textAlign: "center", margin: "10px 0 14px", fontFamily: "'Inter',sans-serif" }}>or enter the secret: HEEL AR2F A9QX 7T4M</div>
          <div className="cc-2fa-label" style={{ marginTop: 0 }}>Enter the 6-digit code</div>
          <input className="cc-input" style={{ width: "100%", textAlign: "center", letterSpacing: 6, fontFamily: "'Inter',sans-serif" }} maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="······" />
        </Dialog>
      )}
      {stage === "codes" && (
        <Dialog title="Save your backup codes" sub="Each works once if you lose your device. Store them somewhere safe."
          foot={<><button className="cc-btn ghost" onClick={() => { setStage(null); setCode(""); }}>Done</button>
            <button className="cc-btn primary" onClick={() => pushToast("Backup codes copied")}>Copy codes</button></>}>
          <div className="st-codes">{CODES.map((c) => <span key={c}>{c}</span>)}</div>
        </Dialog>
      )}
      {stage === "regen" && (
        <Dialog title="Regenerate backup codes" sub="Enter your current 6-digit code to regenerate backup codes"
          foot={<><button className="cc-btn ghost" onClick={() => setStage(null)}>Cancel</button>
            <button className="cc-btn primary" onClick={() => { if (code.length < 6) return pushToast("Enter the 6-digit code", "error"); if (fail(code)) return pushToast("Failed to regenerate", "error"); setStage("codes"); pushToast("New backup codes generated. Save them now."); }}>Regenerate</button></>}>
          <input className="cc-input" style={{ width: "100%", textAlign: "center", letterSpacing: 6, fontFamily: "'Inter',sans-serif" }} maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="······" />
        </Dialog>
      )}
      {stage === "disable" && (
        <Dialog title="Disable two-factor authentication?" sub="Enter your current 6-digit code to confirm."
          foot={<><button className="cc-btn ghost" onClick={() => setStage(null)}>Cancel</button>
            <button className="cc-btn danger" onClick={() => { if (code.length < 6) return pushToast("Enter the 6-digit code", "error"); if (fail(code)) return pushToast("Could not disable 2FA", "error"); setEnabled(false); setStage(null); pushToast("Two-factor authentication disabled"); }}>Disable</button></>}>
          <input className="cc-input" style={{ width: "100%", textAlign: "center", letterSpacing: 6, fontFamily: "'Inter',sans-serif" }} maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="······" />
        </Dialog>
      )}
      <p className="st-foot" style={{ paddingTop: 10 }}>Tip: a code of 000000 simulates the failure states.</p>
    </div>
  );
}

// ─── TAB 6 · SECURITY ───
function SecurityTab({ pushToast }) {
  const [sessions, setSessions] = useState([
    ["Aryan", "MacBook Pro · Chrome", "86.21.x.x", "now", true],
    ["Rajiv", "iPhone · Safari", "94.203.x.x", "12m ago", false],
    ["Niki", "Windows · Edge", "86.21.x.x", "1h ago", false],
  ]);
  const [termC, setTermC] = useState(false);
  const [ipOn, setIpOn] = useState(false);
  const [ips, setIps] = useState(["86.21.0.0/16", "94.203.0.0/16"]);
  const [ipDraft, setIpDraft] = useState("");
  return (
    <div>
      <My2FA pushToast={pushToast} />
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">Authentication policies</span></div>
        <div style={{ padding: "0 20px 12px" }}>
          <StField label="Password complexity" sub="Who must have 2FA enabled is set per role below">
            <select className="cc-input" style={{ width: 320, height: 34 }} defaultValue="Upper + lower + number · min 12 characters" onChange={() => pushToast("Security settings saved")}>
              {["Upper + lower + number · min 12 characters", "Upper + lower + number + symbol · min 14", "Passphrase · min 16 characters"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </StField>
          <StField label="Auto-logout after inactivity">
            <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
              <input className="cc-input" type="number" style={{ width: 90, height: 34 }} defaultValue={240} onChange={() => pushToast("Security settings saved")} />
              <span className="st-field-sub" style={{ marginTop: 0 }}>minutes</span>
            </span>
          </StField>
          <StField label="2FA enforcement" sub="Who must have 2FA enabled to log in">
            <select className="cc-input" style={{ width: 320, height: 34 }} defaultValue="Required for all roles with write access" onChange={() => pushToast("Security settings saved")}>
              {["Not required", "Required for Owner and Admin only", "Required for all roles with write access", "Required for everyone"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </StField>
        </div>
      </div>
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">Active sessions</span><span className="cc-listrow-s" style={{ marginLeft: 8 }}>currently logged in team members</span>
          <button className="cc-btn sm" style={{ marginLeft: "auto", color: "var(--cc-amber)" }} onClick={() => setTermC(true)}>Terminate all</button></div>
        {sessions.map(([n, dev, ip, since, current]) => (
          <div key={n} className="cc-listrow" style={{ padding: "10px 18px" }}>
            <Avatar name={n} colour={n === "Aryan" ? "#0F4E29" : n === "Rajiv" ? "#462E8A" : "#A96127"} size={28} />
            <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{n}{current && <span className="cc-pill sm" style={{ marginLeft: 6, background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Current</span>}</span>
              <span className="cc-listrow-s">{dev} · {ip} · since {since}</span></div>
          </div>
        ))}
      </div>
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">Allowed IPs</span><span className="cc-listrow-s" style={{ marginLeft: 8 }}>CIDR notation supported</span>
          <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--cc-text-3)" }}>Block access from unlisted IPs <StToggle on={ipOn} onClick={() => { setIpOn(!ipOn); pushToast(ipOn ? "IP allowlist disabled" : "IP allowlist enabled"); }} /></span></div>
        <div style={{ padding: "4px 20px 14px" }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
            {ips.map((ip) => <span key={ip} className="cc-togchip on" style={{ fontFamily: "'Inter',sans-serif" }}>{ip} <button style={{ border: 0, background: 0, color: "inherit", cursor: "pointer", padding: 0 }} onClick={() => { setIps((p) => p.filter((x) => x !== ip)); pushToast("IP removed"); }}><Icon name="close" size={11} /></button></span>)}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <input className="cc-input" style={{ width: 220, height: 34, fontFamily: "'Inter',sans-serif" }} value={ipDraft} onChange={(e) => setIpDraft(e.target.value)} placeholder="e.g. 203.0.113.0/24" />
            <button className="cc-btn sm" disabled={!ipDraft.trim()} style={{ opacity: ipDraft.trim() ? 1 : .5 }} onClick={() => { setIps((p) => [...p, ipDraft]); setIpDraft(""); pushToast("IP added"); }}>Add</button>
          </div>
        </div>
      </div>
      <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span className="cc-listrow-t" style={{ fontWeight: 500 }}>Data retention policy</span>
        <select className="cc-input" style={{ width: 180, height: 34, marginLeft: "auto" }} defaultValue="7 years (default)" onChange={() => pushToast("Retention period updated · audited")}>
          {["3 years", "5 years", "7 years (default)", "10 years"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      {termC && (
        <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setTermC(false); }}>
          <div className="cc-modal" style={{ maxWidth: 400 }}>
            <div className="cc-modal-head"><div className="cc-modal-icon"><Icon name="alert" size={18} /></div><div><h2>Force logout all team members except yourself?</h2></div></div>
            <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={() => setTermC(false)}>Cancel</button><button className="cc-btn danger" onClick={() => { setSessions((p) => p.filter((s) => s[4])); setTermC(false); pushToast("All sessions terminated"); }}>Terminate all</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── TAB 7 · COMPLIANCE & GDPR ───
const ST_GDPR = [
  { id: 1, type: "Erasure", label: "Right to be Forgotten", who: "Client #4821 · J. Doe", email: "j.doe@…", status: "In progress", days: 6, scope: [["Bookings", 24], ["Check-ins", 112], ["Follows", 8], ["Journals", 1], ["Messages", 240], ["Reviews", 3]] },
  { id: 2, type: "Erasure", label: "Right to be Forgotten", who: "Client #4790 · M. Reyes", email: "m.reyes@…", status: "In progress", days: 14, scope: [["Bookings", 6], ["Check-ins", 31], ["Follows", 2], ["Journals", 1], ["Messages", 58], ["Reviews", 1]], failOnce: true },
  { id: 3, type: "Data Portability", label: "Data Portability", who: "Client #4655 · E. Costa", email: "e.costa@…", status: "In progress", days: 21, scope: [["Bookings", 41], ["Check-ins", 200], ["Follows", 12], ["Journals", 1], ["Messages", 311], ["Reviews", 6]] },
  { id: 4, type: "Erasure", label: "Right to be Forgotten", who: "Client #4402 · (completed)", email: "—", status: "Erasure completed", days: null },
];
function ComplianceTab({ pushToast, onNavigate }) {
  const [openId, setOpenId] = useState(null);
  const [failed, setFailed] = useState([]);
  const [done, setDone] = useState([]);
  const [requested, setRequested] = useState(false);
  const cur = ST_GDPR.find((r) => r.id === openId);
  const exec = (r) => {
    if (r.failOnce && !failed.includes(r.id)) { setFailed((p) => [...p, r.id]); pushToast("Erasure failed", "error"); return; }
    setDone((p) => [...p, r.id]); setOpenId(null); pushToast("Erasure completed");
  };
  return (
    <div>
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">Data subject requests</span></div>
        {ST_GDPR.map((r) => {
          const isDone = done.includes(r.id) || r.status === "Erasure completed";
          const isFailed = failed.includes(r.id) && !isDone;
          return (
            <div key={r.id} className="cc-listrow click" style={{ padding: "11px 18px", cursor: "pointer" }} onClick={() => r.days !== null && setOpenId(openId === r.id ? null : r.id)}>
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{r.label}</span><span className="cc-listrow-s">{r.who} · {r.email}</span></div>
              {r.days !== null && !isDone && <span className="cc-pill sm" style={{ background: r.days < 7 ? "var(--cc-amber-soft)" : "var(--cc-surface-3)", color: r.days < 7 ? "var(--cc-amber)" : "var(--cc-text-3)", marginRight: 8 }}>{r.days} days left</span>}
              <span className="cc-pill sm" style={isDone ? { background: "var(--cc-accent-soft)", color: "var(--cc-ok)" } : isFailed ? { background: "var(--cc-amber-soft)", color: "var(--cc-amber)" } : { background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>
                {isDone ? "Erasure completed" : isFailed ? "Erasure failed" : r.status}
              </span>
            </div>
          );
        })}
      </div>
      {cur && !done.includes(cur.id) && (
        <div className="cc-card" style={{ marginBottom: 14 }}>
          <div className="cc-card-head"><span className="cc-card-title">{cur.label} · {cur.who}</span>{failed.includes(cur.id) && <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>Execution failed — retry</span>}</div>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap", marginBottom: 14 }}>
            {cur.scope.map(([k, v]) => <span key={k} style={{ fontSize: 12.5, color: "var(--cc-text-3)" }}><b style={{ color: "var(--cc-text)", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{v}</b> {k}</span>)}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {cur.type === "Erasure"
              ? <button className="cc-btn sm danger" onClick={() => exec(cur)}>{failed.includes(cur.id) ? "Retry erasure" : "Execute erasure"}</button>
              : <button className="cc-btn sm primary" onClick={() => { setDone((p) => [...p, cur.id]); setOpenId(null); pushToast("Export queued — secure link emailed when ready"); }}>Export archive</button>}
            <button className="cc-btn ghost sm" onClick={() => setOpenId(null)}>Close</button>
          </div>
          <p className="st-foot" style={{ paddingTop: 10 }}>Financial records are retained where law requires, anonymised. Fully audited.</p>
        </div>
      )}
      <div className="cc-card-grid-2">
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Sanctions screening</span></div>
          <p className="st-intro" style={{ marginBottom: 8 }}>Phase 0 — all clients CLEAN · provider stub</p>
          <div className="cc-kv"><span className="cc-kv-k">Last run</span><span className="cc-kv-v">4 Jun · nightly</span></div>
          <p className="st-foot" style={{ padding: "8px 0 0" }}>Surfaces on Client 360 › Compliance.</p>
        </div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Platform tax reporting (DAC7/UK)</span><span className="cc-nb">Format · needs backend</span></div>
          <p className="st-intro" style={{ marginBottom: 10 }}>41 UK/EU practitioners · 3 missing tax identifiers</p>
          <div style={{ display: "flex", gap: 8 }}>
            {requested ? <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Requested · just now</span>
              : <button className="cc-btn sm" onClick={() => { setRequested(true); pushToast("Identifier requests sent — kind, with the why"); }}>Request</button>}
            <button className="cc-btn ghost sm" onClick={() => onNavigate("financial/payouts")}>Year-end run · Financial › Payouts <Icon name="arrowRight" size={12} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── TAB 0 · YOUR ACCOUNT (the personal layer — prac-settings shaped) ───
function AccountTab({ founder, pushToast, onGoSecurity, onNavigate }) {
  const F = (window.CCData?.FOUNDERS || {})[founder] || (window.CCData?.FOUNDERS || {}).aryan || { id: "aryan", name: "Aryan", colour: "#0F4E29", blurb: "The whole platform" };
  const twoFA = F.id === "niketa";
  const [signout, setSignout] = useState(false);
  const [leave, setLeave] = useState(false);
  const [theme, setTheme] = useState("system");
  const Row = ({ l, v, action, onAct, tone }) => (
    <div className="cc-listrow" style={{ padding: "11px 16px" }}>
      <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{l}</span><span className="cc-listrow-s" style={tone ? { color: tone } : null}>{v}</span></div>
      {action && <button className="cc-btn ghost sm" onClick={onAct || (() => pushToast(l + " — edit panel opens"))}>{action}</button>}
    </div>
  );
  return (
    <div style={{ maxWidth: 680 }}>
      {/* identity */}
      <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
        <CCPracUI.Avatar name={F.name} colour={F.colour} size={52} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "var(--cc-text)", fontFamily: "'Poppins',sans-serif" }}>{F.name} <span className="cc-pill sm" style={{ marginLeft: 6, background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}>Owner</span></div>
          <div style={{ fontSize: 12, color: "var(--cc-text-3)", marginTop: 3 }}>{F.blurb} · {F.id}@heelar.com</div>
        </div>
        <button className="cc-btn ghost sm" onClick={() => pushToast("Switch who you're signed in as from the topbar")}>Not you?</button>
      </div>

      {/* sign-in */}
      <div className="cc-group-label">How you sign in</div>
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        <Row l="Email" v={F.id + "@heelar.com"} action="Change" />
        <Row l="Password" v="Last changed 2 months ago" action="Change" />
        <Row l="Two-factor" v={twoFA ? "On · authenticator app" : "Off — required for owners · policy"} tone={twoFA ? "var(--cc-ok)" : "var(--cc-amber)"} action={twoFA ? "Manage" : "Set up"} onAct={onGoSecurity} />
        <Row l="Active sessions" v="3 devices · this one, MacBook · London, iPhone" action="Sign out everywhere" onAct={() => setSignout(true)} />
      </div>

      {/* preferences */}
      <div className="cc-group-label">Preferences</div>
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        <Row l="Timezone" v="Europe/London · times also shown in the practitioner's tz" action="Change" />
        <Row l="Language" v="English" action="Change" />
        <div className="cc-listrow" style={{ padding: "11px 16px" }}>
          <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>Appearance</span><span className="cc-listrow-s">follows the topbar toggle · your choice is remembered</span></div>
          <div className="cc-period">{[["light", "Light"], ["dark", "Dark"], ["system", "System"]].map(([k, l]) => <button key={k} className={theme === k ? "on" : ""} onClick={() => { setTheme(k); pushToast("Appearance · " + l); }}>{l}</button>)}</div>
        </div>
        <Row l="Start page" v="Home — the worklist" action="Change" />
      </div>

      {/* your record */}
      <div className="cc-group-label">Your record</div>
      <div className="cc-card" style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 12.5, color: "var(--cc-text-2)", lineHeight: 1.6 }}>Everything you do here is on the audit log under your name — approvals, payouts, notices, publishes. That's the deal of holding the keys.</div>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button className="cc-btn sm" onClick={() => onNavigate("settings/audit")}><Icon name="doc" size={13} /> Your audit trail</button>
          <button className="cc-btn sm" onClick={() => pushToast("Export queued — your actions, notes and messages as CSV")}>Export your actions</button>
        </div>
      </div>

      {/* danger zone — calm, prac-style */}
      <div className="cc-card" style={{ borderColor: "var(--cc-amber-line)", border: "1px solid var(--cc-amber-line)" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--cc-text)", fontFamily: "'Poppins',sans-serif" }}>Stepping back</div>
        <div style={{ fontSize: 12.5, color: "var(--cc-text-3)", lineHeight: 1.6, margin: "6px 0 12px" }}>Owners can't simply vanish — transferring or deactivating an owner account needs both other founders to confirm, and your audit history stays whole either way.</div>
        <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => setLeave(true)}>Transfer or deactivate…</button>
      </div>

      {signout && <CCPracUI.ConfirmAudit icon="lock" title="Sign out everywhere?" body="Ends all three sessions including this one. You'll sign back in with your password and second factor." reasonLabel={null} reasonMin={0} confirmLabel="Sign out everywhere" onConfirm={() => { setSignout(false); pushToast("All sessions ended · audited"); }} onClose={() => setSignout(false)} />}
      {leave && <CCPracUI.ConfirmAudit icon="lock" danger title="Transfer or deactivate your owner account?" body="This starts the two-person confirmation — both other founders are asked to approve before anything changes. Nothing is deleted; your record stays." reasonLabel="Why? (required — the other founders see this)" reasonMin={10} confirmLabel="Ask the founders" onConfirm={() => { setLeave(false); pushToast("Request sent to Rajiv and Niki · audited"); }} onClose={() => setLeave(false)} />}
    </div>
  );
}

// ─── the room ───
const ST_TABS = [["account", "Your account"], ["users", "Users & roles"], ["config", "Config"], ["notifications", "Notifications"], ["integrations", "Integrations"], ["audit", "Audit"], ["security", "Security"], ["compliance", "Compliance & GDPR"]];
function SettingsRoom({ onNavigate, pushToast, initialTab, founder }) {
  const [tab, setTab] = useState(initialTab || "users");
  const [mode, setMode] = useState("populated");
  const [pillOpen, setPillOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => { setTab(initialTab || "users"); }, [initialTab]);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);
  const toast = (msg, kind) => pushToast(kind === "error" ? "⚠ " + msg : msg);
  const early = mode === "early";
  return (
    <div className="cc-page cc-rise">
      <CCPracUI.PageHead title="Settings" subtitle="The platform's rules, people, services and record"
        crumbs={[{ label: "Platform" }, { label: "Settings" }]} onNavigate={onNavigate} />
      <div className="cc-tabs" style={{ marginBottom: 16 }}>
        {ST_TABS.map(([k, l]) => <button key={k} className={"cc-tab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>)}
      </div>
      {loading ? <div>{[0, 1, 2].map((i) => <div key={i} className="cc-skel" style={{ height: 110, borderRadius: 13, marginBottom: 12 }} />)}</div>
        : early ? <div className="cc-wl-empty"><div className="ico"><Icon name="settings" size={22} /></div><h3>Settings grow with the platform</h3><p>Three founders, the default rules, nothing to tune yet. Everything here fills in as the platform earns it.</p></div>
        : tab === "account" ? <AccountTab founder={founder} pushToast={toast} onGoSecurity={() => setTab("security")} onNavigate={onNavigate} />
        : tab === "users" ? <CCSettings1.UsersTab pushToast={toast} />
        : tab === "config" ? <CCSettings1.ConfigTab pushToast={toast} />
        : tab === "notifications" ? <CCSettings1.NotificationsTab pushToast={toast} />
        : tab === "integrations" ? <CCSettings1.IntegrationsTab pushToast={toast} />
        : tab === "audit" ? <AuditTab pushToast={toast} />
        : tab === "security" ? <SecurityTab pushToast={toast} />
        : <ComplianceTab pushToast={toast} onNavigate={onNavigate} />}
      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && [["populated", "Populated"], ["early", "Early platform"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setPillOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

window.CCSettings = { SettingsRoom };
