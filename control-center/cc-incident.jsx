/* global React, Icon, CCPracUI, CCPracFlows */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — Sessions · INCIDENT MODE
// Declare → scope → auto-assembled affected list → warm bulk notice →
// per-item resolution (bulk reschedule-offer, never bulk-cancel) →
// incident log on close. Calm, audited, amber-not-red.
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const IMODAL = CCPracFlows.Modal;

// pretend telemetry: sessions caught by a scope
const INCIDENT_POOL = [
  { id: "i1", name: "Sound bath — deep rest", prac: "Daniel Reyes", when: "Today · 19:00", people: 18, server: "bbb-eu-2", region: "Europe" },
  { id: "i2", name: "Anxiety & calm circle", prac: "Nadia Rahman", when: "Today · 19:30", people: 9, server: "bbb-eu-2", region: "Europe" },
  { id: "i3", name: "Evening wind-down", prac: "Lena Vogt", when: "Today · 19:00", people: 12, server: "bbb-eu-1", region: "Europe" },
  { id: "i4", name: "Breath for busy minds", prac: "Tomás Lind", when: "Today · 20:00", people: 1, server: "bbb-eu-2", region: "Europe" },
  { id: "i5", name: "Morning reset · 1:1", prac: "Putu Ardika", when: "Tomorrow · 06:00", people: 1, server: "bbb-ap-1", region: "APAC" },
];

function IncidentFlow({ onClose, pushToast }) {
  const [step, setStep] = useState("scope"); // scope | notify | resolve | log
  const [server, setServer] = useState("bbb-eu-2");
  const [region, setRegion] = useState("Europe");
  const [from, setFrom] = useState("18:30");
  const [to, setTo] = useState("21:00");
  const [notice, setNotice] = useState("We're so sorry — a technical issue is affecting some sessions this evening. Your practitioner knows, and we're on it. If your session can't run, you'll be offered a new time at no cost — nothing is lost.");
  const [resolutions, setResolutions] = useState({});

  const affected = INCIDENT_POOL.filter((s) => (server === "all" || s.server === server) && (region === "all" || s.region === region));
  const totalPeople = affected.reduce((a, s) => a + s.people, 0);
  const setRes = (id, r) => setResolutions((p) => ({ ...p, [id]: r }));
  const bulkReschedule = () => { const next = {}; affected.forEach((s) => { next[s.id] = "reschedule-offer"; }); setResolutions(next); pushToast(`Reschedule offer sent for ${affected.length} sessions · ${totalPeople} people · no charge`); };

  if (step === "scope") {
    return (
      <IMODAL icon="alert" title="Declare an incident" sub="Scope it, and we'll assemble every session caught in the window — so no one is missed." onClose={onClose}
        foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
          <button className="cc-btn primary" onClick={() => setStep("notify")}><Icon name="arrowRight" size={15} /> See {affected.length} affected sessions</button></>}>
        <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginBottom: 16 }}>
          <Icon name="alert" size={15} />Declaring an incident doesn't cancel anything — it gathers the affected sessions and opens the tools to care for them.</div>
        <label className="cc-field"><span className="cc-field-label">Server / cluster</span>
          <div className="cc-seg2" style={{ flexWrap: "wrap" }}>{[["bbb-eu-2", "bbb-eu-2"], ["bbb-eu-1", "bbb-eu-1"], ["bbb-ap-1", "bbb-ap-1"], ["all", "All"]].map(([v, l]) => <button key={v} type="button" className={server === v ? "on" : ""} onClick={() => setServer(v)}>{l}</button>)}</div>
        </label>
        <label className="cc-field"><span className="cc-field-label">Region</span>
          <div className="cc-seg2">{[["Europe", "Europe"], ["APAC", "APAC"], ["all", "All regions"]].map(([v, l]) => <button key={v} type="button" className={region === v ? "on" : ""} onClick={() => setRegion(v)}>{l}</button>)}</div>
        </label>
        <div className="cc-form-row">
          <label className="cc-field"><span className="cc-field-label">From</span><input className="cc-input" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
          <label className="cc-field"><span className="cc-field-label">To</span><input className="cc-input" value={to} onChange={(e) => setTo(e.target.value)} /></label>
        </div>
        <div className="cc-kv" style={{ marginTop: 4 }}><span className="cc-kv-k">Caught in this window</span><span className="cc-kv-v">{affected.length} sessions · {totalPeople} people</span></div>
      </IMODAL>
    );
  }
  if (step === "notify") {
    return (
      <IMODAL wide icon="messages" title={`Warn ${totalPeople} people, warmly`} sub={`${affected.length} sessions on ${server} · ${from}–${to}. One honest notice goes to everyone affected.`} onClose={onClose}
        foot={<><button className="cc-btn ghost" onClick={() => setStep("scope")}>Back</button>
          <button className="cc-btn primary" onClick={() => { pushToast(`Warm notice sent to ${totalPeople} people across ${affected.length} sessions`); setStep("resolve"); }}><Icon name="messages" size={15} /> Send notice · then resolve</button></>}>
        <div className="cc-affected-list">
          {affected.map((s) => (
            <div key={s.id} className="cc-listrow" style={{ padding: "9px 0" }}>
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{s.name}</span><span className="cc-listrow-s">{s.prac} · {s.when} · {s.people} {s.people === 1 ? "person" : "people"}</span></div>
              <span className="cc-pill sm" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{s.server}</span>
            </div>
          ))}
        </div>
        <label className="cc-field" style={{ marginTop: 14 }}><span className="cc-field-label">The notice everyone receives</span>
          <textarea className="cc-textarea" rows={4} value={notice} onChange={(e) => setNotice(e.target.value)} /></label>
        <div className="cc-audit-note"><Icon name="doc" size={15} />Logged to the incident record with the scope, the count, and your name. No one is charged for a session the platform couldn't run.</div>
      </IMODAL>
    );
  }
  if (step === "resolve") {
    const resolvedCount = Object.keys(resolutions).length;
    return (
      <IMODAL wide icon="sessions" title="Resolve each session" sub="Offer a new time at no cost. Bulk reschedule-offer reaches everyone at once — there's deliberately no bulk-cancel; cancelling is per-session, with care." onClose={onClose}
        foot={<><button className="cc-btn" onClick={bulkReschedule}><Icon name="sessions" size={14} /> Offer reschedule to all {affected.length}</button>
          <button className="cc-btn primary" disabled={resolvedCount === 0} style={{ opacity: resolvedCount ? 1 : .5 }} onClick={() => setStep("log")}>Close incident</button></>}>
        <div className="cc-affected-list">
          {affected.map((s) => {
            const r = resolutions[s.id];
            return (
              <div key={s.id} className="cc-listrow" style={{ padding: "11px 0", flexWrap: "wrap", gap: 8 }}>
                <div className="cc-listrow-main" style={{ minWidth: 180 }}><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{s.name}</span><span className="cc-listrow-s">{s.prac} · {s.when} · {s.people} {s.people === 1 ? "person" : "people"}</span></div>
                {r ? <span className="cc-pill sm" style={{ background: r === "ran" ? "var(--cc-accent-soft)" : "var(--cc-surface-3)", color: r === "ran" ? "var(--cc-ok)" : "var(--cc-text-2)" }}>{r === "reschedule-offer" ? "Reschedule offered" : r === "ran" ? "Ran fine" : "Cancelled with care"}</span>
                  : (
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <button className="cc-btn sm primary" onClick={() => { setRes(s.id, "reschedule-offer"); pushToast(`Reschedule offered · ${s.people} notified · no charge`); }}>Offer reschedule</button>
                    <button className="cc-btn ghost sm" onClick={() => setRes(s.id, "ran")}>Ran fine</button>
                    <button className="cc-btn ghost sm" style={{ color: "var(--cc-amber)" }} onClick={() => { setRes(s.id, "cancel"); pushToast(`${s.name} cancelled with care · ${s.people} refunded`); }}>Cancel with care</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <p className="cc-privacy-note" style={{ marginTop: 12 }}>{resolvedCount} of {affected.length} resolved. Reschedule-offers let each person pick a new time themselves — kinder than forcing one on them.</p>
      </IMODAL>
    );
  }
  // log
  const counts = Object.values(resolutions).reduce((a, r) => (a[r] = (a[r] || 0) + 1, a), {});
  return (
    <IMODAL icon="check" title="Incident closed" sub="The record is written — what happened, who it touched, how it resolved." onClose={onClose}
      foot={<button className="cc-btn primary" onClick={onClose}>Done</button>}>
      <div className="cc-card" style={{ padding: 0, marginBottom: 14 }}>
        {[["Scope", `${server} · ${region} · ${from}–${to}`], ["Sessions affected", `${affected.length}`], ["People notified", `${totalPeople}`],
          ["Reschedule offers", `${counts["reschedule-offer"] || 0}`], ["Ran fine", `${counts.ran || 0}`], ["Cancelled with care", `${counts.cancel || 0}`], ["Declared by", "Aryan · just now"]].map(([k, v]) => (
          <div key={k} className="cc-kv" style={{ padding: "10px 16px" }}><span className="cc-kv-k">{k}</span><span className="cc-kv-v">{v}</span></div>
        ))}
      </div>
      <div className="cc-audit-note"><Icon name="doc" size={15} />Saved to the incident log and the audit trail. A copy of the warm notice is attached.</div>
    </IMODAL>
  );
}

window.CCIncident = { IncidentFlow, INCIDENT_POOL };
