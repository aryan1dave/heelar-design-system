/* global React, Icon, CCPracUI, CCContent, CCOffering2 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C2a · OFFERING DETAIL (shared frame +
// Session/Workshop bodies + oversight loops). Oversight, never
// authorship: no Edit on practitioner work; actions = typed reason +
// "the practitioner will be notified" + audit.
// ════════════════════════════════════════════════════════════════
const { useState, useEffect, useRef } = React;
const { PageHead, Avatar } = CCPracUI;
const { CourseBody, CircleBody, JourneyBody } = CCOffering2;

const OT_META = { Session: ["var(--cc-session)", "var(--cc-session-soft)"], Course: ["var(--cc-course)", "var(--cc-course-soft)"], Workshop: ["var(--cc-workshop)", "var(--cc-workshop-soft)"], Circle: ["var(--cc-circle)", "var(--cc-circle-soft)"], Journey: ["var(--cc-journey)", "var(--cc-journey-soft)"] };
const OT_STATUS = { published: ["Published", "var(--cc-ok)", "var(--cc-accent-soft)"], draft: ["Draft", "var(--cc-text-4)", "transparent", true], cancelled: ["Cancelled", "var(--cc-amber)", "var(--cc-amber-soft)"], unpublished: ["Unpublished", "var(--cc-amber)", "var(--cc-amber-soft)"], restricted: ["Restricted", "var(--cc-warn)", "var(--cc-amber-soft)"] };
const OPILLAR = { Session: ["Body", "#F9A333"], Course: ["Mind", "#0E7490"], Workshop: ["Body", "#F9A333"], Circle: ["Body", "#F9A333"], Journey: ["Heart", "#6F5CA7"] };
const KV = ({ k, v }) => <div className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ fontSize: 12.5, maxWidth: 280, textAlign: "right" }}>{v}</span></div>;

// ─── sample data (the C1 items, deepened) ───
const CLIENT_POOL = [["Ellie Marsh", "#0F4E29", "c-01"], ["Raj Patel", "#A96127", "c-02"], ["Dana Kovač", "#462E8A", "c-03"], ["Tom Bryce", "#0E7490", "c-04"], ["Sofia Marin", "#B0552F", "c-05"], ["Lena Vogt", "#007038", "c-10"], ["Yuki Tanaka", "#6F5CA7", "c-12"], ["Chloe Bernard", "#0E7490", "c-19"], ["Hassan Ali", "#0F4E29", "c-20"], ["Mia Larsen", "#A96127", "c-22"], ["Sam Whitfield", "#462E8A", "c-11"], ["Grace Okoro", "#B0552F", "c-21"]];
const OFFERINGS = {
  Session: {
    name: "Breathwork for sleep", prac: "Maya R.", pCol: "#0F4E29", updated: "3d ago", tier: "free",
    woven: [{ label: "Grief, Gently · week 3 — live call", route: "content/item/journey0" }],
    shape: { line: "1:1 · 60 minutes · £45", capacity: 1, audience: "Anyone with curiosity about breath", recording: false, firstFree: true, bundle: "3-session bundle · £120" },
    rules: [["Advance window", "Up to 4 weeks ahead"], ["Lead time", "12h minimum"], ["Cancellation", "Full refund ≥24h · half ≥6h · none after"], ["No-show", "Full charge if missed"]],
    avail: { line: "Inherits Maya's weekly availability", glance: [["Mon", "10:00–14:00"], ["Wed", "10:00–14:00"], ["Thu", "09:00–12:00"]] },
    intake: "First session intake", consent: "Somatic work consent",
    delivery: "38 bookings all-time · next: Thu 14:00",
  },
  Course: {
    name: "Foundations of Breath", prac: "Maya R.", pCol: "#0F4E29", updated: "3d ago", tier: "free", woven: [],
    modules: [
      { title: "Grounding the breath", mins: 42, lessons: [["1.1 · Why breath", 8, true], ["1.2 · Posture & seat", 9, true], ["1.3 · The first sit", 10], ["1.4 · Noticing", 7], ["1.5 · Daily anchor", 8]] },
      { title: "Foundations of rhythm", mins: 48, lessons: [["2.1 · The rhythm explained", 12], ["2.2 · Long-form practice", 18], ["2.3 · Live call", 60], ["2.4 · Daily practice", 10], ["2.5 · Notes on pacing", 6]] },
      { title: "The exhale", mins: 36, lessons: [["3.1 · Letting down", 9], ["3.2 · The long exhale", 12], ["3.3 · Practice", 10], ["3.4 · Reflection", 5]] },
      { title: "Integration", mins: 28, lessons: [["4.1 · A week of practice", 10], ["4.2 · Keeping it", 9], ["4.3 · Closing call", 9]] },
    ],
    release: "Drip · a new module every 7 days", price: "£180 once — or 3 × £64", refund: "Full refund within 14 days",
    midpoint: true, certificate: "Foundations seal", enrolled: 84, completion: 61,
    learners: CLIENT_POOL.map(([name, col, cid], i) => ({ name, col, cid, enrolled: ["4 May", "6 May", "8 May", "12 May", "14 May", "18 May", "20 May", "24 May", "26 May", "1 Jun", "3 Jun", "6 Jun"][i], pct: [92, 81, 74, 66, 58, 55, 47, 41, 33, 25, 19, 8][i], pos: ["Module 4 · Lesson 2", "Module 4 · Lesson 1", "Module 3 · Lesson 3", "Module 3 · Lesson 1", "Module 2 · Lesson 5", "Module 2 · Lesson 4", "Module 2 · Lesson 2", "Module 2 · Lesson 1", "Module 1 · Lesson 5", "Module 1 · Lesson 3", "Module 1 · Lesson 2", "Module 1 · Lesson 1"][i], last: ["today", "today", "2d ago", "yesterday", "today", "3d ago", "yesterday", "5d ago", "1w ago", "2d ago", "yesterday", "today"][i] })),
  },
  Workshop: {
    name: "Forest breath walk", prac: "Noor S.", pCol: "#B0552F", updated: "5h ago", tier: "free", woven: [],
    when: "Sat 14 Jun · 10:00 Europe/London", opTz: "10:00 London (you)", duration: "2 hours", venue: { name: "The Glasshouse", addr: "12 Canon St, Bristol", contact: "0117 ··· 412" },
    agenda: [["Gathering + intention", "15m"], ["The walk — guided breath", "70m"], ["Tea + integration", "30m"], ["Close", "5m"]],
    capacity: 12, booked: 9, waitlist: [["Maya T.", "promoted · 2d ago — seat freed", true], ["Owen P.", "waiting since 6 Jun"], ["Ines F.", "waiting since 8 Jun"]],
    pending: [{ name: "Lena Vogt", col: "#007038", cid: "c-10", applied: "8 Jun", note: "I've done breathwork before — looking for something outdoors." }, { name: "Hassan Ali", col: "#0F4E29", cid: "c-20", applied: "9 Jun", note: "New to this, gentle pace appreciated." }, { name: "Grace Okoro", col: "#B0552F", cid: "c-21", applied: "9 Jun", note: "Returning — joined the March walk." }],
    assets: [["Worksheet", "forest-walk-prep.pdf", true], ["Welcome email · day before", null, true], ["Recap", null, false]],
    regs: CLIENT_POOL.slice(0, 9).map(([name, col, cid], i) => ({ name, col, cid, pay: i === 7 ? "pending" : "paid", booked: ["2 Jun", "2 Jun", "3 Jun", "4 Jun", "4 Jun", "5 Jun", "6 Jun", "7 Jun", "8 Jun"][i] })),
    cancelled: { line: "Cancelled 2d ago · 9 refunds issued · £405 returned", by: "Noor S. (injury)" },
  },
  Circle: {
    name: "Evening Stillness — Yin circle", prac: "Aaron T.", pCol: "#A96127", updated: "2d ago", tier: "free", woven: [],
    rhythm: "Thursdays · weekly · 75 min", price: "£28 / month", started: "4 Mar", revenue: "£644 / month recurring",
    members: CLIENT_POOL.slice(0, 8).map(([name, col, cid], i) => ({ name, col, cid, paused: i === 3 || i === 6, joined: ["4 Mar", "4 Mar", "11 Mar", "18 Mar", "1 Apr", "15 Apr", "6 May", "20 May"][i], lastAtt: i === 3 ? "paused since May" : i === 6 ? "paused since Jun" : ["last Thu", "last Thu", "last Thu", "—", "last Thu", "2 wks ago", "—", "last Thu"][i], pattern: [[1, 1, 1, 1, 1, 1], [1, 1, 0, 1, 1, 1], [1, 0, 1, 1, 0, 1], [1, 1, 0, 0, 0, 0], [0, 1, 1, 1, 1, 1], [1, 1, 1, 0, 1, 0], [1, 0, 0, 0, 0, 0], [0, 0, 1, 1, 1, 1]][i] })),
    pending: [{ name: "Mia Larsen", col: "#A96127", cid: "c-22", applied: "7 Jun", note: "Evenings finally free — I'd love to join." }],
    gatherings: [["Gathering 14", "21 of 23 attended · last Thu"], ["Gathering 13", "19 of 23 attended"], ["Gathering 12", "20 of 22 attended"]],
  },
  Journey: {
    name: "Grief, Gently", prac: "Leila H.", pCol: "#462E8A", updated: "Yesterday", tier: "hplus", woven: [],
    totalWeeks: 12, currentWeek: 5, began: "5 May", price: "£320 · cohort", refund: "Full refund before week 2",
    phases: [["An arrival", 1, 3], ["A deepening", 4, 9], ["A closing", 10, 12]],
    weeks: {
      5: [["audio", "Morning ground", "7 of 9 listened", "content/item/audio0"], ["journal", "What does grief ask of you?", "6 of 9 responded", null], ["live", "Live call · Thu 18:00", "upcoming", null], ["checkpoint", "Week 5 checkpoint", "opens after the call", null]],
      4: [["reading", "On carrying — short essay", "9 of 9 read", "content/item/blog0"], ["audio", "The long exhale", "8 of 9 listened", "content/item/audio3"], ["journal", "Where does it live in the body?", "8 of 9 responded", null], ["live", "Live call · held 29 May", "9 of 9 attended", null]],
      1: [["audio", "Arriving — a welcome", "9 of 9 listened", "content/item/audio4"], ["journal", "Why now?", "9 of 9 responded", null], ["live", "Opening circle", "9 of 9 attended", null]],
    },
    participants: [["Ellie Marsh", "#0F4E29", "c-01", 5, 3, 4, "today"], ["Raj Patel", "#A96127", "c-02", 5, 3, 4, "today"], ["Sofia Marin", "#B0552F", "c-05", 5, 2, 4, "yesterday"], ["Dana Kovač", "#462E8A", "c-03", 2, 1, 4, "1w ago", true], ["Yuki Tanaka", "#6F5CA7", "c-12", 5, 4, 4, "today"], ["Chloe Bernard", "#0E7490", "c-19", 5, 3, 4, "yesterday"], ["Mia Larsen", "#A96127", "c-22", 5, 2, 4, "2d ago"], ["Tom Bryce", "#0E7490", "c-04", 5, 3, 4, "today"], ["Lena Vogt", "#007038", "c-10", 4, 4, 4, "3d ago"]].map(([name, col, cid, week, done, of, last, behind]) => ({ name, col, cid, week, done, of, last, behind })),
  },
};

// ─── oversight action panel ───
function OversightPanel({ kind, item, onClose, onDone }) {
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const labels = { flag: ["Flag", "Sends to Moderation"], restrict: ["Restrict", "Hides from discovery; existing clients keep access"], unpublish: ["Unpublish", "Removes from the platform until republished"] };
  const [verb, sub] = labels[kind];
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 420 }}>
        <div className="cc-drawer-head"><div><h2>{verb} “{item.name}”</h2><p>{sub} · audited</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button></div>
        <div className="cc-drawer-body">
          <div className="cc-2fa-label" style={{ marginTop: 0 }}>Reason</div>
          <div className="cc-radiogroup">
            {["Safety concern", "Misleading claims", "Rights / licensing", "Quality", "Other"].map((r) => (
              <button key={r} className={"cc-radiocard" + (reason === r ? " on" : "")} style={{ padding: "9px 13px" }} onClick={() => setReason(r)}><span className="cc-radio" /><span className="cc-radiocard-t" style={{ fontSize: 12.5 }}>{r}</span></button>
            ))}
          </div>
          <div className="cc-2fa-label">Note (optional)</div>
          <textarea className="cc-textarea" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          <div className="cc-care" style={{ margin: "14px 0 0" }}><Icon name="messages" size={15} />{item.prac} will be notified with this reason.</div>
          {item.woven.length > 0 && kind !== "flag" && (
            <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", margin: "10px 0 0", display: "block" }}>
              <div style={{ display: "flex", gap: 9, alignItems: "center", marginBottom: 6 }}><Icon name="alert" size={15} />Woven into {item.woven.length} container{item.woven.length > 1 ? "s" : ""} — those weeks will show it as unavailable:</div>
              {item.woven.map((w) => <button key={w.label} className="cc-reflink" style={{ display: "flex", marginLeft: 24, color: "var(--cc-amber)" }} onClick={() => { onClose(); item.nav(w.route); }}>{w.label} <Icon name="arrowRight" size={11} /></button>)}
            </div>
          )}
          <div className="cc-audit-note" style={{ marginTop: 14 }}><Icon name="doc" size={15} />Logged with your name, the reason, and a timestamp.</div>
        </div>
        <div className="cc-drawer-foot"><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className={"cc-btn " + (kind === "flag" ? "primary" : "danger")} disabled={!reason} style={{ opacity: reason ? 1 : .5 }} onClick={() => onDone(kind, reason)}>Confirm — audited</button></div>
      </div>
    </div>
  );
}

// read-only template view
function TemplateModal({ title, onClose }) {
  return (
    <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-modal">
        <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="doc" size={18} /></div><div><h2>{title}</h2><p>Read-only — the practitioner's template, never client responses.</p></div></div>
        <div className="cc-modal-body">
          <div className="cc-doc"><div className="cc-doc-toolbar"><Icon name="doc" size={14} /> {title}<span style={{ marginLeft: "auto", fontSize: 11, color: "var(--cc-text-4)" }}>read-only</span></div>
            <div className="cc-doc-body"><div className="cc-doc-line" style={{ width: "52%", height: 9 }} /><div className="cc-doc-line" style={{ width: "86%" }} /><div className="cc-doc-line" style={{ width: "78%" }} /><div className="cc-doc-line" style={{ width: "64%" }} /><div className="cc-doc-line" style={{ width: "40%" }} /></div></div>
        </div>
        <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={onClose}>Close</button></div>
      </div>
    </div>
  );
}

// ─── applicant queue (workshop + circle) ───
function ApplicantQueue({ pending, accent, onApprove, onDecline }) {
  const [confirm, setConfirm] = useState(null);
  const [decline, setDecline] = useState(null);
  const [reason, setReason] = useState("");
  if (!pending.length) return null;
  return (
    <div className="cc-card" style={{ padding: 0 }}>
      <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="user" size={16} color={accent} /><span className="cc-rsection-title">Pending applicants</span><span className="cc-rsection-count">{pending.length}</span></div>
      {pending.map((a) => (
        <div key={a.name} className="cc-listrow" style={{ padding: "11px 16px" }}>
          <Avatar name={a.name} colour={a.col} size={28} />
          <div className="cc-listrow-main"><span className="cc-listrow-t">{a.name} <span style={{ fontWeight: 400, color: "var(--cc-text-4)", fontSize: 11 }}>· applied {a.applied}</span></span><span className="cc-listrow-s" style={{ fontStyle: "italic" }}>“{a.note}”</span></div>
          <button className="cc-btn sm primary" onClick={() => setConfirm(a)}>Approve</button>
          <button className="cc-btn ghost sm" style={{ marginLeft: 6 }} onClick={() => { setDecline(a); setReason(""); }}>Decline</button>
        </div>
      ))}
      {confirm && (
        <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setConfirm(null); }}>
          <div className="cc-modal">
            <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="check" size={18} /></div><div><h2>Approve {confirm.name.split(" ")[0]}?</h2><p>Seats {confirm.name.split(" ")[0]} · notifies her with the joining details.</p></div></div>
            <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={() => setConfirm(null)}>Cancel</button><button className="cc-btn primary" onClick={() => { onApprove(confirm); setConfirm(null); }}>Approve & seat</button></div>
          </div>
        </div>
      )}
      {decline && (
        <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setDecline(null); }}>
          <div className="cc-modal">
            <div className="cc-modal-head"><div className="cc-modal-icon"><Icon name="close" size={18} /></div><div><h2>Decline {decline.name.split(" ")[0]}?</h2><p>She'll receive this, kindly worded.</p></div></div>
            <div className="cc-modal-body"><textarea className="cc-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Why isn't this the right fit right now?" autoFocus /></div>
            <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={() => setDecline(null)}>Cancel</button><button className="cc-btn danger" disabled={reason.trim().length < 5} style={{ opacity: reason.trim().length >= 5 ? 1 : .5 }} onClick={() => { onDecline(decline); setDecline(null); }}>Decline — audited</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SESSION body ───
function SessionBody({ d, onNavigate, openTemplate }) {
  const [glance, setGlance] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="cc-card-grid-2">
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Shape</span>{d.shape.firstFree && <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}>First session free</span>}</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "var(--cc-text)", marginBottom: 8 }}>{d.shape.line}</div>
          <KV k="Capacity" v={d.shape.capacity + " (one-to-one)"} />
          <KV k="Audience" v={d.shape.audience} />
          <KV k="Recording" v={d.shape.recording ? "On" : "Off (1:1 default)"} />
          <KV k="Bundles" v={d.shape.bundle} />
        </div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Booking rules</span></div>
          {d.rules.map(([k, v]) => <KV key={k} k={k} v={v} />)}
          <div style={{ position: "relative", marginTop: 10 }}>
            <button className="cc-reflink" onClick={() => setGlance((g) => !g)}>{d.avail.line} <Icon name="chevronDown" size={11} style={{ transform: glance ? "rotate(180deg)" : "none" }} /></button>
            {glance && (
              <div className="cc-rowmenu" style={{ left: 0, right: "auto", top: 24, minWidth: 220 }}>
                <div className="cc-menu-label">Read-only glance</div>
                {d.avail.glance.map(([day, t]) => <div key={day} className="cc-kv" style={{ padding: "7px 10px" }}><span className="cc-kv-k">{day}</span><span className="cc-kv-v" style={{ fontSize: 12 }}>{t}</span></div>)}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="cc-card">
        <div className="cc-card-head"><span className="cc-card-title">Intake & consent</span><span className="cc-listrow-s">templates as fact — never client responses</span></div>
        <div className="cc-kv"><span className="cc-kv-k">Intake</span><button className="cc-reflink" onClick={() => openTemplate("First session intake")}>“{d.intake}” <Icon name="arrowRight" size={11} /></button></div>
        <div className="cc-kv"><span className="cc-kv-k">Consent</span><button className="cc-reflink" onClick={() => openTemplate("Somatic work consent")}>“{d.consent}” <Icon name="arrowRight" size={11} /></button></div>
      </div>
      <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Icon name="sessions" size={17} color="var(--cc-session)" />
        <span style={{ flex: 1, fontSize: 13, color: "var(--cc-text-2)" }}><b style={{ color: "var(--cc-text)", fontWeight: 600 }}>{d.delivery}</b></span>
        <button className="cc-btn sm" onClick={() => onNavigate("sessions/all")}>View in Sessions <Icon name="arrowRight" size={13} /></button>
      </div>
    </div>
  );
}

// ─── WORKSHOP body ───
function WorkshopBody({ d, onNavigate, pushToast, cancelled }) {
  const [pending, setPending] = useState(d.pending);
  const [regs, setRegs] = useState(d.regs);
  const [wlOpen, setWlOpen] = useState(false);
  const booked = regs.length;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {cancelled && <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginBottom: 0 }}><Icon name="alert" size={16} />{d.cancelled.line} · by {d.cancelled.by}</div>}
      <div className="cc-card-grid-2">
        <div className="cc-card" style={cancelled ? { borderColor: "var(--cc-amber-line)" } : null}>
          <div className="cc-card-head"><span className="cc-card-title">Event</span><span className="cc-pill sm" style={{ background: "var(--cc-workshop-soft)", color: "var(--cc-workshop)" }}>In person</span></div>
          <KV k="When" v={d.when} />
          <KV k="Your time" v={d.opTz} />
          <KV k="Duration" v={d.duration} />
          <KV k="Venue" v={`${d.venue.name} · ${d.venue.addr}`} />
          <KV k="Contact" v={d.venue.contact} />
          <div className="cc-doc" style={{ marginTop: 10, height: 64 }}><div className="cc-doc-body" style={{ minHeight: 0, padding: 10, display: "grid", placeItems: "center", color: "var(--cc-text-4)", fontSize: 11 }}><span><Icon name="shield" size={12} /> map thumb · {d.venue.addr}</span></div></div>
        </div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Agenda</span></div>
          {d.agenda.map(([t, dur]) => <KV key={t} k={t} v={dur} />)}
        </div>
      </div>
      <div className="cc-card">
        <div className="cc-card-head"><span className="cc-card-title">Capacity</span><span className="cc-listrow-s">{booked} of {d.capacity} booked · {d.waitlist.filter((w) => !w[2]).length} waitlisted</span></div>
        <div style={{ display: "flex", height: 10, borderRadius: 5, overflow: "hidden", gap: 2, marginBottom: 10 }}>
          <span style={{ flex: booked, background: "var(--cc-workshop)" }} />
          <span style={{ flex: Math.max(d.capacity - booked, 0.0001), background: "var(--cc-surface-3)" }} />
        </div>
        <button className="cc-reflink" onClick={() => setWlOpen((o) => !o)}>Waitlist <Icon name="chevronDown" size={11} style={{ transform: wlOpen ? "rotate(180deg)" : "none" }} /></button>
        {wlOpen && d.waitlist.map(([name, note, promoted], i) => (
          promoted ? <div key={name} className="cc-sysline" style={{ display: "flex", marginTop: 6 }}><Icon name="bolt" size={12} /> {name} {note}</div>
            : <div key={name} className="cc-listrow" style={{ padding: "8px 0" }}><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{i}. {name}</span><span className="cc-listrow-s" style={{ marginLeft: 10 }}>{note}</span></div>
        ))}
      </div>
      {!cancelled && <ApplicantQueue pending={pending} accent="var(--cc-workshop)"
        onApprove={(a) => { setPending((p) => p.filter((x) => x.name !== a.name)); setRegs((r) => [{ name: a.name, col: a.col, cid: a.cid, pay: "paid", booked: "just now", fresh: true }, ...r]); pushToast(`${a.name.split(" ")[0]} seated · notified`); }}
        onDecline={(a) => { setPending((p) => p.filter((x) => x.name !== a.name)); pushToast(`${a.name.split(" ")[0]} declined, kindly · audited`); }} />}
      <div className="cc-card-grid-2">
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Assets</span><span className="cc-listrow-s">state-only</span></div>
          {d.assets.map(([k, file, on]) => <div key={k} className="cc-kv"><span className="cc-kv-k" style={{ display: "flex", gap: 8, alignItems: "center" }}><span className="cc-roster-dot" style={{ background: on ? "var(--cc-ok)" : "var(--cc-text-4)" }} />{k}</span><span className="cc-kv-v" style={{ fontSize: 12 }}>{file || (on ? "On" : "Off")}</span></div>)}
        </div>
        <div className="cc-card" style={{ padding: 0 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="clients" size={16} color="var(--cc-workshop)" /><span className="cc-rsection-title">Registrations</span><span className="cc-rsection-count">{regs.length}</span></div>
          <div style={{ maxHeight: 240, overflowY: "auto" }}>
            {regs.map((r) => (
              <div key={r.name} className={"cc-listrow" + (r.fresh ? " cc-rise" : "")} style={{ padding: "8px 16px" }}>
                <Avatar name={r.name} colour={r.col} size={24} />
                <span className="cc-listrow-t" style={{ fontWeight: 500, flex: 1 }}>{r.name}</span>
                <span className="cc-pill sm" style={{ background: r.pay === "paid" ? "var(--cc-accent-soft)" : "var(--cc-amber-soft)", color: r.pay === "paid" ? "var(--cc-ok)" : "var(--cc-amber)" }}>{r.pay === "paid" ? (cancelled ? "Refunded" : "Paid") : "Pending"}</span>
                <span className="cc-listrow-s" style={{ width: 64, textAlign: "right" }}>{r.booked}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: "10px 16px", borderTop: "1px solid var(--cc-border)" }}><button className="cc-btn sm" onClick={() => onNavigate("sess/" + (cancelled ? "w-canc" : "w-live"))}>Open delivery view <Icon name="arrowRight" size={13} /></button></div>
        </div>
      </div>
    </div>
  );
}

// ─── main ───
const TYPES = ["Session", "Course", "Workshop", "Circle", "Journey"];
function OfferingDetail({ row, onNavigate, pushToast }) {
  const init = row && TYPES.includes(row.type) ? row.type : "Session";
  const [type, setType] = useState(init);
  const [variant, setVariant] = useState(row && row.status === "cancelled" && init === "Workshop" ? "cancelled" : row && row.status === "draft" && init === "Journey" ? "draft" : "default");
  const [pillOpen, setPillOpen] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [panel, setPanel] = useState(null);
  const [audit, setAudit] = useState(null);
  const [statusOverride, setStatusOverride] = useState(null);
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { setLoading(true); const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, [type, variant]);

  const d = OFFERINGS[type];
  const cancelled = type === "Workshop" && variant === "cancelled";
  const draft = type === "Journey" && variant === "draft";
  const status = statusOverride || (cancelled ? "cancelled" : draft ? "draft" : "published");
  const [tone, soft] = OT_META[type];
  const [sl, st, ss, outline] = OT_STATUS[status];
  const [pillarName, pillarCol] = OPILLAR[type];
  const item = { name: d.name, prac: d.prac, woven: d.woven, nav: onNavigate };
  const openTemplate = (t) => setTemplate(t);
  const variantsFor = { Workshop: [["default", "Published"], ["cancelled", "Cancelled"]], Journey: [["default", "Mid-cohort"], ["draft", "Draft"]] }[type];

  const onAction = (kind, reason) => {
    setPanel(null);
    if (kind === "unpublish") setStatusOverride("unpublished");
    if (kind === "restrict") setStatusOverride("restricted");
    setAudit(`${kind === "flag" ? "Flagged" : kind === "restrict" ? "Restricted" : "Unpublished"} by Aryan · just now · reason: ${reason}`);
    pushToast(kind === "flag" ? "Sent to Moderation — practitioner notified" : `${kind === "restrict" ? "Restricted" : "Unpublished"} · ${d.prac} notified · audited`);
  };

  return (
    <div className="cc-page cc-rise">
      <PageHead crumbs={[{ label: "Content & quality" }, { label: "Library", route: "content/library" }, { label: d.name }]} onNavigate={onNavigate} title=" " />
      {/* shared header */}
      <div className="cc-card" style={{ marginTop: -8, marginBottom: 16, display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
        <span className="cc-cthumb" style={{ width: 96, height: 96, borderRadius: 12, fontSize: 34, background: soft, color: tone }}>{d.name[0]}</span>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div className="cc-prof-name" style={{ fontSize: 20 }}>{d.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", margin: "7px 0" }}>
            <button className="cc-roster-chip" style={{ cursor: "pointer" }} onClick={() => onNavigate("practitioners/management")}><Avatar name={d.prac} colour={d.pCol} size={18} />{d.prac}</button>
            <span className="cc-sesschip" style={{ background: soft, color: tone }}>{type}</span>
            <span className="cc-pill sm" style={{ background: ss, color: st, border: outline ? "1px solid var(--cc-border-2)" : "none" }}>{sl}</span>
            <span className="cc-roster-dot" style={{ background: pillarCol }} title={pillarName} />
            {d.tier === "hplus" && <span className="cc-tier hplus" style={{ height: 18, padding: "0 7px", fontSize: 10 }}>H+</span>}
            <span className="cc-listrow-s">Updated {d.updated}</span>
          </div>
          {audit && <div className="cc-sysline"><Icon name="doc" size={12} /> {audit}</div>}
        </div>
        {!cancelled && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <button className="cc-btn sm" style={featured ? { color: "var(--cc-accent)", borderColor: "var(--cc-accent)" } : null} onClick={() => { setFeatured((f) => !f); pushToast(featured ? "Removed from Discover" : "Featured on Discover"); }}><Icon name="star2" size={14} fill={featured ? "currentColor" : "none"} /> {featured ? "Featured" : "Feature"}</button>
            <button className="cc-btn sm" onClick={() => setPanel("flag")}><Icon name="flag" size={13} /> Flag</button>
            <button className="cc-btn sm" onClick={() => setPanel("restrict")}><Icon name="lock" size={14} /> Restrict</button>
            <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => setPanel("unpublish")}><Icon name="close" size={14} /> Unpublish</button>
          </div>
        )}
        {cancelled && <button className="cc-btn sm" onClick={() => setPanel("flag")}><Icon name="flag" size={13} /> Flag</button>}
      </div>

      {loading ? (
        <div>{[0, 1, 2].map((i) => <div key={i} className="cc-skel" style={{ height: 110, borderRadius: 13, marginBottom: 14 }} />)}</div>
      ) : (<>
        {type === "Session" && <SessionBody d={d} onNavigate={onNavigate} openTemplate={openTemplate} />}
        {type === "Course" && <CourseBody d={d} onNavigate={onNavigate} pushToast={pushToast} openTemplate={openTemplate} />}
        {type === "Workshop" && <WorkshopBody d={d} onNavigate={onNavigate} pushToast={pushToast} cancelled={cancelled} />}
        {type === "Circle" && <CircleBody d={d} onNavigate={onNavigate} pushToast={pushToast} queue={<ApplicantQueue pending={d.pending} accent="var(--cc-circle)" onApprove={(a) => pushToast(`${a.name.split(" ")[0]} seated · notified`)} onDecline={(a) => pushToast(`${a.name.split(" ")[0]} declined, kindly · audited`)} />} />}
        {type === "Journey" && <JourneyBody d={d} onNavigate={onNavigate} pushToast={pushToast} draft={draft} />}
      </>)}

      {panel && <OversightPanel kind={panel} item={item} onClose={() => setPanel(null)} onDone={onAction} />}
      {template && <TemplateModal title={template} onClose={() => setTemplate(null)} />}

      <div className="cc-statebar" style={{ padding: "5px 6px", flexWrap: "wrap", maxWidth: "calc(100vw - 40px)" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && TYPES.map((t) => <button key={t} className={type === t ? "on" : ""} onClick={() => { setType(t); setVariant("default"); setStatusOverride(null); setAudit(null); }}>{t}</button>)}
        {pillOpen && variantsFor && <span style={{ width: 1, height: 16, background: "var(--cc-border-2)" }} />}
        {pillOpen && variantsFor && variantsFor.map(([v, l]) => <button key={v} className={variant === v ? "on" : ""} onClick={() => { setVariant(v); setStatusOverride(null); setAudit(null); }}>{l}</button>)}
      </div>
    </div>
  );
}

// entry: offering types → detail; media/blog → C2b detail
function OfferingEntry({ id, onNavigate, pushToast }) {
  const r = (window.CCContent.ALL_ITEMS || []).find((x) => x.id === id);
  if (r && TYPES.includes(r.type)) return <OfferingDetail row={r} onNavigate={onNavigate} pushToast={pushToast} />;
  if (r && window.CCMedia) return <window.CCMedia.MediaDetail row={r} onNavigate={onNavigate} pushToast={pushToast} />;
  return <window.CCContent.ContentItemScaffold id={id} onNavigate={onNavigate} pushToast={pushToast} />;
}

window.CCOffering = { OfferingDetail, OfferingEntry, OversightPanel };
