/* global React, Icon, CCClientDetailData, CCPracUI, CCPracFlows, CCPracFlows2 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — 14 · CLIENT DETAIL (360°)
// Owns identity/account/prefs/security/compliance/subscription + actions.
// References (links) sessions/financial/content. Privacy gate is absolute.
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const CDX = CCClientDetailData.CLIENT_DETAIL;
const { PageHead, Avatar, StatusPill, Tabs, DataTable, ConfirmAudit } = CCPracUI;
const DMODAL = CCPracFlows.Modal;

const gbp = (n) => (n < 0 ? "−£" : "£") + Math.abs(n).toLocaleString(undefined, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const Tier = ({ t }) => <span className="cc-tier" style={t === "hplus" ? { background: "var(--cc-accent-soft)", color: "var(--cc-accent)" } : { background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{t === "hplus" ? "Heelar+" : "Free"}</span>;
const NB = () => <span className="cc-nb" title="Not yet wired to a backend resolver">Sample · needs backend</span>;
const SectionTitle = ({ children, nb }) => <div className="cc-section-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>{children}{nb && <NB />}</div>;
const ReadToggle = ({ on, label }) => <div className="cc-rtoggle"><span className={"cc-toggle sm" + (on ? " on" : "")}><span className="cc-toggle-knob" /></span><span>{label}</span></div>;
const Ref = ({ to, onNavigate, children }) => <button className="cc-reflink" onClick={() => onNavigate(to)}>{children} <Icon name="arrowRight" size={12} /></button>;

// ─── client restriction flow (mirrors the practitioner severity model) ───
function ClientRestrictionModal({ client, onClose, pushToast }) {
  const [sev, setSev] = useState(null); // restrict | suspend
  const [evidence, setEvidence] = useState("");
  const [reason, setReason] = useState("");
  const [secondFounder, setSecondFounder] = useState(false);
  const needsTwo = sev === "suspend";
  const ready = sev && reason.trim().length >= 10 && evidence.trim().length >= 10 && (!needsTwo || secondFounder);
  return (
    <DMODAL icon="lock" danger title={`Restrict ${client.first} ${client.last}?`} sub="Choose how far this reaches — most situations only need a soft restriction." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className="cc-btn danger" disabled={!ready} style={{ opacity: ready ? 1 : .5 }} onClick={() => { pushToast(`${client.first} ${sev === "suspend" ? "suspended" : "restricted"} · ${sev === "suspend" ? "two-founder" : "single"} sign-off · logged to audit`); onClose(); }}>{sev === "suspend" ? "Suspend account" : "Apply restriction"}</button></>}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
        <button className={"cc-radiocard" + (sev === "restrict" ? " on" : "")} onClick={() => setSev("restrict")}>
          <span className={"cc-radio" + (sev === "restrict" ? " on" : "")} />
          <span style={{ flex: 1 }}><span className="cc-radiocard-t">Soft restriction</span><span className="cc-radiocard-d">Can't book or buy new things. Existing bookings and access continue. Reversible at any time.</span></span>
        </button>
        <button className={"cc-radiocard" + (sev === "suspend" ? " on" : "")} onClick={() => setSev("suspend")}>
          <span className={"cc-radio" + (sev === "suspend" ? " on" : "")} />
          <span style={{ flex: 1 }}><span className="cc-radiocard-t" style={{ color: "var(--cc-amber)" }}>Full suspension</span><span className="cc-radiocard-d">Access pauses entirely. Commitments resolve with care. Needs a second founder.</span></span>
        </button>
      </div>
      {sev === "suspend" && (
        <div className="cc-care" style={{ marginBottom: 14 }}><Icon name="alert" size={15} />
          <span>Commitments resolved: <b>2 upcoming bookings</b> cancelled + refunded · <b>1 active course</b> — access kept, billing stops · <b>Heelar+</b> paused, not charged · any practitioner messages closed kindly.</span></div>
      )}
      <label className="cc-field"><span className="cc-field-label">Evidence (required)</span><textarea className="cc-textarea" rows={2} value={evidence} onChange={(e) => setEvidence(e.target.value)} placeholder="What was seen — links to the reports, sessions, or messages that justify this" /></label>
      <label className="cc-field"><span className="cc-field-label">Reason (required — the client sees a respectful version)</span><textarea className="cc-textarea" rows={2} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
      {needsTwo && (
        <label className="cc-2fa-check" style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "11px 13px", background: "var(--cc-surface-2)", borderRadius: 10, cursor: "pointer" }}>
          <input type="checkbox" checked={secondFounder} onChange={(e) => setSecondFounder(e.target.checked)} style={{ marginTop: 2, accentColor: "var(--cc-accent)" }} />
          <span style={{ fontSize: 12.5, color: "var(--cc-text-2)" }}><b style={{ color: "var(--cc-text)", fontWeight: 600 }}>Second founder present</b> — suspending a person needs two of us. Confirm Niki or Rajiv has reviewed this with you.</span>
        </label>
      )}
      <div className="cc-audit-note"><Icon name="doc" size={15} />Logged with both names, the evidence, the reason, and the severity. Reversible — lifting restores exactly what was paused.</div>
    </DMODAL>
  );
}

// ─── GDPR modal (export / erase) ───
function GdprModal({ client, onClose, pushToast }) {
  const [mode, setMode] = useState(null); // 'export' | 'erase'
  const [reason, setReason] = useState("");
  if (mode === "erase") {
    const ok = reason.trim().length >= 10;
    return (
      <DMODAL icon="lock" danger title={`Erase ${client.first} ${client.last}'s data?`} sub="Right to erasure (GDPR Art. 17). This is permanent and can't be undone." onClose={onClose}
        foot={<><button className="cc-btn ghost" onClick={() => setMode(null)}>Back</button><button className="cc-btn danger" disabled={!ok} style={{ opacity: ok ? 1 : .5 }} onClick={() => { pushToast(`Erasure executed for ${client.first} · logged to audit`); onClose(); }}>Execute erasure</button></>}>
        <div className="cc-care" style={{ marginBottom: 14 }}><Icon name="alert" size={16} />Removes the account, journals, reflections and personal data. Financial records are retained where law requires, anonymised.</div>
        <label className="cc-field"><span className="cc-field-label">Reason / request reference (required)</span><textarea className="cc-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. erasure request #4821, verified by email" /><div className="cc-char" style={{ color: ok ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{ok ? `${reason.length} characters` : `${10 - reason.length} more needed`}</div></label>
        <div className="cc-audit-note"><Icon name="doc" size={15} />Logged with your name, the reason, and a timestamp.</div>
      </DMODAL>
    );
  }
  return (
    <DMODAL icon="shield" title={`GDPR · ${client.first} ${client.last}`} sub="Handle a data-subject request — export or erase. Both are deliberate and audited." onClose={onClose}
      foot={<button className="cc-btn ghost" onClick={onClose}>Close</button>}>
      <button className="cc-radiocard" onClick={() => { pushToast(`Data export queued · export logged · Aryan · scope: ${client.first} ${client.last} · secure link emailed when ready`); onClose(); }} style={{ width: "100%", marginBottom: 10 }}>
        <span style={{ width: 34, display: "grid", placeItems: "center" }}><Icon name="doc" size={18} color="var(--cc-accent)" /></span>
        <span style={{ flex: 1 }}><span className="cc-radiocard-t">Export their data <NB /></span><span className="cc-radiocard-d">Access / portability — compiles their record into a downloadable archive.</span></span>
      </button>
      <button className="cc-radiocard" onClick={() => setMode("erase")} style={{ width: "100%" }}>
        <span style={{ width: 34, display: "grid", placeItems: "center" }}><Icon name="lock" size={18} color="var(--cc-amber)" /></span>
        <span style={{ flex: 1 }}><span className="cc-radiocard-t" style={{ color: "var(--cc-amber)" }}>Erase their data</span><span className="cc-radiocard-d">Right to erasure — permanent. Requires a reason and is fully audited.</span></span>
      </button>
    </DMODAL>
  );
}

// ─── Wellbeing escalation (privacy-preserving) ───
function WellbeingModal({ client, signals, onClose, pushToast }) {
  const [reason, setReason] = useState("");
  const ok = reason.trim().length >= 10;
  return (
    <DMODAL icon="alert" title={`Raise a wellbeing concern · ${client.first}`} sub="A privacy-preserving escalation. We act on aggregate signals — never by reading their journal." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" disabled={!ok} style={{ opacity: ok ? 1 : .5 }} onClick={() => { pushToast(`Wellbeing concern raised for ${client.first} — routed to safeguarding · logged`); onClose(); }}>Escalate to safeguarding</button></>}>
      <div className="cc-2fa-label" style={{ marginTop: 0 }}>Aggregate signals (no content)</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>{signals.map((s) => <div key={s} className="cc-care" style={{ margin: 0, padding: "8px 12px" }}><Icon name="alert" size={14} />{s}</div>)}</div>
      <label className="cc-field"><span className="cc-field-label">What have you observed? (required)</span><textarea className="cc-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Behavioural signals only — do not paste or summarise private content." /><div className="cc-char" style={{ color: ok ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{ok ? `${reason.length} characters` : `${10 - reason.length} more needed`}</div></label>
      <div className="cc-audit-note"><Icon name="doc" size={15} />Routed to the safeguarding team and logged. Raw journal/reflection content is never attached.</div>
    </DMODAL>
  );
}

function ClientDetail({ id, onNavigate, pushToast }) {
  const c = CDX[id] || CDX["c-01"];
  const [tab, setTab] = useState("overview");
  const [action, setAction] = useState(null);
  const [subConfirm, setSubConfirm] = useState(null);
  const [bookingRefund, setBookingRefund] = useState(null);
  const [notes, setNotes] = useState([{ who: "Niki", text: "Reached out after the cancelled sound bath — happy with the refund, still keen on breathwork.", date: "19 May" }]);
  const [noteDraft, setNoteDraft] = useState("");
  const wellbeing = c.wellbeing || { concern: true, signals: ["Aggregate mood trend down over the last 2 weeks", "2 sessions cancelled this month", "Check-in streak broke after 12 days"] };
  const conversations = [{ subject: "Refund for sound bath", last: "Resolved · 19 May", by: "Niki" }, { subject: "Welcome to Heelar+", last: "Sent · 4 Jun", by: "System" }];

  const headerActions = (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      <button className="cc-btn sm primary" onClick={() => setAction("message")}><Icon name="messages" size={14} /> Message</button>
      <button className="cc-btn sm" onClick={() => setTab("subscription")}><Icon name="star2" size={14} /> Subscription</button>
      <button className="cc-btn sm" onClick={() => setAction("gdpr")}><Icon name="shield" size={14} /> GDPR</button>
      <button className="cc-btn sm" onClick={() => setAction("convert")}><Icon name="practitioners" size={14} /> Convert</button>
      <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => setAction("wellbeing")}><Icon name="alert" size={14} /> Raise concern</button>
      <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => setAction("suspend")}><Icon name="lock" size={14} /> Restrict</button>
    </div>
  );

  const sub = c.subscription;

  return (
    <div className="cc-page cc-rise">
      <PageHead crumbs={[{ label: "People" }, { label: "Clients", route: "clients/overview" }, { label: `${c.first} ${c.last}` }]} onNavigate={onNavigate} title=" " />

      {/* HEADER */}
      <div className="cc-prof-head" style={{ marginTop: -8 }}>
        <div className="cc-prof-top">
          <Avatar name={c.first} colour={c.colour} size={64} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
              <div>
                <div className="cc-prof-name">{c.first} {c.last} <StatusPill status={c.status} /> <Tier t={c.tier} /></div>
                <div className="cc-prof-meta" style={{ marginTop: 7 }}>
                  <span>{c.email}</span><span className="sep" /><span>{c.phone}</span><span className="sep" /><span>{c.country}</span><span className="sep" /><span>{c.timezone}</span><span className="sep" /><span>{c.age} · {c.language}</span>
                </div>
                <div className="cc-prof-meta" style={{ marginTop: 4 }}><span>Joined <b style={{ color: "var(--cc-text-2)" }}>{c.joined}</b></span><span className="sep" /><span>Last seen <b style={{ color: "var(--cc-text-2)" }}>{c.lastSeen}</b></span></div>
              </div>
              {headerActions}
            </div>
            <div className="cc-prof-strip">
              {[[c.overview.state, "Status"], [gbp(c.overview.lifetimeSpend), "Lifetime spend"], [c.overview.bookings, "Bookings"], [c.overview.contentEngaged, "Content"], [c.tier === "hplus" ? "Heelar+" : "Free", "Plan"]].map(([v, l]) => (
                <div key={l} className="cc-prof-stat"><div className="cc-prof-stat-v">{v}</div><div className="cc-prof-stat-l">{l}</div></div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 4 }}>
          <Tabs active={tab} onChange={setTab} tabs={[
            { key: "overview", label: "Overview" }, { key: "bookings", label: "Bookings & spend" }, { key: "content", label: "Content" },
            { key: "learning", label: "Learning" }, { key: "subscription", label: "Subscription" }, { key: "account", label: "Account & security" },
            { key: "compliance", label: "Compliance" }, { key: "social", label: "Social & reflections" },
          ]} />
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        {/* OVERVIEW */}
        {tab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {wellbeing.concern && (
              <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginBottom: 0 }}>
                <Icon name="alert" size={16} /><span style={{ flex: 1 }}><b>An open safeguarding concern is attached to this client.</b> The signals that raised it live inside the case — not here, and never their reflections.</span>
                <button className="cc-btn sm" onClick={() => setAction("wellbeing")}>Open the case</button>
              </div>
            )}
            <div className="cc-card-grid-2">
              <div className="cc-card">
                <SectionTitle>Health read</SectionTitle>
                {[["Engagement", c.overview.state + (c.overview.repeat ? " · repeat client" : "")], ["Plan", c.tier === "hplus" ? `Heelar+ ${sub.plan}` : "Free"], ["Last seen", c.lastSeen], ["Lifetime spend", gbp(c.overview.lifetimeSpend)], ["Bookings", c.overview.bookings], ["Content engaged", c.overview.contentEngaged]].map(([k, v]) => (
                  <div key={k} className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v">{v}</span></div>
                ))}
              </div>
              <div className="cc-card cc-privacy">
                <SectionTitle><Icon name="lock" size={15} color="var(--cc-text-3)" /> Private to {c.first}</SectionTitle>
                <p className="cc-privacy-note">Journals, reflections and check-ins are theirs alone. The Control Centre shows that they exist — never the content.</p>
                <div className="cc-privacy-stats">
                  <div><div className="cc-privacy-num">{c.reflections.journalEntries}</div><div className="cc-privacy-lbl">journal entries</div></div>
                  <div><div className="cc-privacy-num">{c.reflections.checkinStreak}</div><div className="cc-privacy-lbl">day check-in streak</div></div>
                  <div><div className="cc-privacy-num">{c.reflections.talkConsent ? "On" : "Off"}</div><div className="cc-privacy-lbl">Heelar Talk consent</div></div>
                </div>
              </div>
            </div>
            <div className="cc-card-grid-2">
              <div className="cc-card">
                <SectionTitle>Internal notes</SectionTitle>
                <p className="cc-privacy-note" style={{ marginBottom: 10 }}>Operator-only · never shown to the client.</p>
                {notes.map((n, i) => <div key={i} className="cc-listrow" style={{ display: "block" }}><div className="cc-listrow-t" style={{ fontWeight: 500, fontSize: 12.5, lineHeight: 1.5 }}>{n.text}</div><div className="cc-listrow-s">{n.who} · {n.date}</div></div>)}
                <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                  <input className="cc-input" value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} placeholder="Add an internal note…" />
                  <button className="cc-btn sm primary" disabled={!noteDraft.trim()} style={{ opacity: noteDraft.trim() ? 1 : .5 }} onClick={() => { setNotes((p) => [{ who: "Aryan", text: noteDraft, date: "just now" }, ...p]); setNoteDraft(""); pushToast("Note added · logged"); }}>Add</button>
                </div>
              </div>
              <div className="cc-card">
                <div className="cc-card-head"><span className="cc-card-title">Conversations</span><button className="cc-btn ghost sm" onClick={() => setAction("message")}><Icon name="messages" size={13} /> New</button></div>
                {conversations.map((cv, i) => <div key={i} className="cc-listrow" onClick={() => pushToast("Opening thread: " + cv.subject)} style={{ cursor: "pointer" }}><div className="cc-listrow-main"><span className="cc-listrow-t">{cv.subject}</span><span className="cc-listrow-s">{cv.last} · {cv.by}</span></div><Icon name="arrowRight" size={14} color="var(--cc-text-4)" /></div>)}
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS & SPEND */}
        {tab === "bookings" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {c.crossActor.map((e, i) => (
              <div key={i} className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginBottom: 0 }}>
                <Icon name="alert" size={16} /><span style={{ flex: 1 }}>{e.text}</span><Ref to={e.link} onNavigate={onNavigate}>Cancellations</Ref>
              </div>
            ))}
            <div className="cc-card" style={{ padding: 0 }}>
              <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="sessions" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Recent bookings</span><span style={{ marginLeft: "auto" }}><Ref to="sessions/overview" onNavigate={onNavigate}>All in Sessions</Ref></span></div>
              <DataTable rowKey={(r) => r.sessionName + r.date} rows={c.bookings} columns={[
                { key: "s", label: "Session", flex: 2, render: (b) => <span style={{ fontWeight: 600, color: "var(--cc-text)" }}>{b.sessionName}</span> },
                { key: "p", label: "Practitioner", flex: 1.4, render: (b) => <span className="cc-cellname"><Avatar name={b.practitioner} colour={b.pColour} size={24} /><span style={{ fontSize: 12.5, color: "var(--cc-text-2)" }}>{b.practitioner}</span></span> },
                { key: "d", label: "Date", w: 80, render: (b) => <span style={{ color: "var(--cc-text-3)" }}>{b.date}</span> },
                { key: "st", label: "Status", w: 100, render: (b) => <span style={{ fontSize: 12, fontWeight: 600, color: b.status === "Cancelled" ? "var(--cc-amber)" : "var(--cc-ok)" }}>{b.status}</span> },
                { key: "amt", label: "Amount", w: 90, align: "right", render: (b) => <span style={{ fontWeight: 600 }}>{gbp(b.amount)} <span style={{ fontWeight: 400, color: "var(--cc-text-4)", fontSize: 11 }}>{b.payment}</span></span> },
                { key: "act", label: "", w: 90, align: "right", render: (b) => b.status === "Completed" && b.payment === "Paid" ? <button className="cc-btn ghost sm" onClick={(e) => { e.stopPropagation(); setBookingRefund(b); }}>Refund</button> : null },
              ]} />
            </div>
            <div className="cc-card" style={{ padding: 0 }}>
              <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="payout" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Transactions</span><span style={{ marginLeft: "auto" }}><Ref to="financial/revenue" onNavigate={onNavigate}>Full detail in Financial</Ref></span></div>
              {c.transactions.map((t, i) => (
                <div key={i} className="cc-listrow" style={{ padding: "11px 18px" }}>
                  <div className="cc-listrow-main"><span className="cc-listrow-t">{t.desc}</span><span className="cc-listrow-s">{t.practitioner !== "—" ? t.practitioner + " · " : ""}{t.date}</span></div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: t.amount < 0 ? "var(--cc-amber)" : "var(--cc-text)", fontVariantNumeric: "tabular-nums" }}>{gbp(t.amount)}</span>
                  <span className="cc-pill sm" style={{ marginLeft: 10, background: t.payment === "Paid" ? "var(--cc-accent-soft)" : "var(--cc-amber-soft)", color: t.payment === "Paid" ? "var(--cc-ok)" : "var(--cc-amber)" }}>{t.payment}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTENT */}
        {tab === "content" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="cc-card" style={{ padding: 0 }}>
              <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="content" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Viewing history</span><span style={{ marginLeft: "auto" }}><Ref to="content/all" onNavigate={onNavigate}>Content</Ref></span></div>
              <DataTable rowKey={(r) => r.title} rows={c.content} columns={[
                { key: "t", label: "Title", flex: 2, render: (v) => <span style={{ fontWeight: 600, color: "var(--cc-text)" }}>{v.title}</span> },
                { key: "ty", label: "Type", w: 90, render: (v) => <span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-2)" }}>{v.type}</span> },
                { key: "pi", label: "Pillar", w: 100, render: (v) => <span style={{ fontSize: 12, color: "var(--cc-text-3)" }}>{v.pillar}</span> },
                { key: "pr", label: "Practitioner", flex: 1.3, render: (v) => <span style={{ fontSize: 12.5, color: "var(--cc-text-2)" }}>{v.practitioner}</span> },
                { key: "c", label: "Progress", w: 110, render: (v) => v.completed ? <span style={{ fontSize: 12, color: "var(--cc-ok)", fontWeight: 600 }}>Completed</span> : <span style={{ fontSize: 12, color: "var(--cc-text-3)" }}>{v.mins}m · partial</span> },
              ]} />
            </div>
            <div className="cc-card">
              <SectionTitle>Saved</SectionTitle>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{c.saved.map((s) => <span key={s.title} className="cc-togchip">{s.title} <span style={{ color: "var(--cc-text-4)" }}>· {s.type}</span></span>)}</div>
            </div>
          </div>
        )}

        {/* LEARNING */}
        {tab === "learning" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="cc-card">
              <SectionTitle nb>Courses & journeys</SectionTitle>
              {[...c.learning.courses, ...c.learning.journeys].map((x) => (
                <div key={x.title} className="cc-listrow" style={{ display: "block", paddingBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span className="cc-listrow-t">{x.title}</span><span className="cc-listrow-s">{x.module}</span></div>
                  <div className="cc-segment-bar" style={{ marginBottom: 0 }}><span style={{ width: `${x.progress}%`, background: x.progress === 100 ? "var(--cc-ok)" : "var(--cc-accent)" }} /></div>
                </div>
              ))}
            </div>
            <div className="cc-card-grid-2">
              <div className="cc-card"><SectionTitle nb>Circles</SectionTitle>{c.learning.circles.map((x) => <div key={x.name} className="cc-kv"><span className="cc-kv-k">{x.name}</span><span className="cc-kv-v">{x.attendance}</span></div>)}</div>
              <div className="cc-card"><SectionTitle nb>Earned credentials</SectionTitle>{c.learning.certs.map((x) => <div key={x.title} className="cc-kv"><span className="cc-kv-k">{x.title} · {x.issued}</span>{x.verifiable && <button className="cc-reflink" onClick={() => pushToast("Opening verifiable credential")}>Verify <Icon name="arrowRight" size={12} /></button>}</div>)}</div>
            </div>
          </div>
        )}

        {/* SUBSCRIPTION */}
        {tab === "subscription" && (
          <div className="cc-card-grid-2">
            <div className="cc-card">
              <div className="cc-card-head"><span className="cc-card-title">Heelar+ {sub.plan}</span><StatusPill status={sub.status} size="sm" /></div>
              {[["Price", gbp(sub.price) + " / " + (sub.plan === "annual" ? "year" : "month")], ["Status", sub.status], ["Renews", sub.renews], ["Cancel at period end", sub.cancelAtPeriodEnd ? "Yes" : "No"]].map(([k, v]) => <div key={k} className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v">{v}</span></div>)}
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 14 }}>
                <button className="cc-btn sm" onClick={() => setSubConfirm("cape")}><Icon name="clock" size={14} /> Cancel at period end</button>
                <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => setSubConfirm("cancel")}><Icon name="close" size={14} /> Cancel now</button>
                <button className="cc-btn sm" onClick={() => setSubConfirm("refund")}><Icon name="payout" size={14} /> Refund</button>
              </div>
            </div>
            <div className="cc-card"><SectionTitle>Invoices</SectionTitle>{sub.invoices.map((inv) => <div key={inv.id} className="cc-listrow"><div className="cc-listrow-main"><span className="cc-listrow-t">{gbp(inv.amount)}</span><span className="cc-listrow-s">{inv.date} · {inv.id}</span></div><span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>{inv.status}</span></div>)}</div>
          </div>
        )}

        {/* ACCOUNT & SECURITY */}
        {tab === "account" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="cc-card-grid-2">
              <div className="cc-card">
                <SectionTitle>Notification preferences</SectionTitle>
                {Object.entries(c.preferences.notif).map(([k, v]) => <ReadToggle key={k} on={v} label={k.replace(/_/g, " ").replace(/^\w/, (m) => m.toUpperCase())} />)}
              </div>
              <div className="cc-card">
                <SectionTitle>For-you inputs & consent</SectionTitle>
                <div className="cc-kv"><span className="cc-kv-k">Preferred pillars</span><span className="cc-kv-v" style={{ fontWeight: 500, fontSize: 12.5 }}>{c.preferences.pillars.join(", ")}</span></div>
                <div className="cc-kv"><span className="cc-kv-k">Modalities</span><span className="cc-kv-v" style={{ fontWeight: 500, fontSize: 12.5, maxWidth: 200, textAlign: "right" }}>{c.preferences.modalities.join(", ")}</span></div>
                <div className="cc-kv"><span className="cc-kv-k">Language</span><span className="cc-kv-v">{c.language}</span></div>
                <div className="cc-kv"><span className="cc-kv-k">AI consent (Heelar Talk)</span><span className="cc-kv-v" style={{ color: c.preferences.aiConsent.consented ? "var(--cc-ok)" : "var(--cc-text-3)" }}>{c.preferences.aiConsent.consented ? `Consented · ${c.preferences.aiConsent.when}` : "Not consented"}</span></div>
              </div>
            </div>
            <div className="cc-card-grid-2">
              <div className="cc-card">
                <SectionTitle>Account security</SectionTitle>
                <div className="cc-kv"><span className="cc-kv-k">Verified</span><span className="cc-kv-v" style={{ color: "var(--cc-ok)" }}>{c.verified ? "Yes" : "No"}</span></div>
                <div className="cc-kv"><span className="cc-kv-k">Social login</span><span className="cc-kv-v">{c.social.join(", ") || "—"}</span></div>
                <div className="cc-kv"><span className="cc-kv-k">Last login</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>{c.lastLogin}</span></div>
                <div className="cc-kv"><span className="cc-kv-k">Lockout</span><span className="cc-kv-v">{c.lockedUntil ? "Locked" : `None · ${c.failedLogins} failed`}</span></div>
                <p className="cc-privacy-note" style={{ marginTop: 8 }}>Passwords and 2FA are user-driven — never visible to admins.</p>
              </div>
              <div className="cc-card">
                <SectionTitle>Email-change requests & cards <NB /></SectionTitle>
                {c.security.emailChanges.map((e, i) => <div key={i} className="cc-listrow" style={{ display: "block" }}><div className="cc-listrow-t" style={{ fontSize: 12.5 }}>{e.from} → {e.to}</div><div className="cc-listrow-s">{e.date} · IP {e.ip}</div></div>)}
                {c.security.paymentMethods.map((p, i) => <div key={i} className="cc-kv"><span className="cc-kv-k">{p.brand} •••• {p.last4}</span><span className="cc-kv-v" style={{ color: p.default ? "var(--cc-accent)" : "var(--cc-text-3)", fontSize: 12 }}>{p.default ? "Default" : "—"}</span></div>)}
              </div>
            </div>
          </div>
        )}

        {/* COMPLIANCE */}
        {tab === "compliance" && (
          <div className="cc-card-grid-2">
            <div className="cc-card">
              <SectionTitle nb>Sanctions screening · Phase 0</SectionTitle>
              <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "6px 0 12px" }}>
                <span className="cc-pill" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>{c.compliance.sanctions.status}</span>
                <span className="cc-listrow-s">no matches</span>
              </div>
              {[["Last checked", c.compliance.sanctions.lastChecked], ["Next recheck", c.compliance.sanctions.nextRecheck], ["Provider", c.compliance.sanctions.provider]].map(([k, v]) => <div key={k} className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>{v}</span></div>)}
            </div>
            <div className="cc-card">
              <SectionTitle>Forms & consent</SectionTitle>
              <p className="cc-privacy-note" style={{ marginBottom: 12 }}>Status and versions only — never the answers. Health information stays between client and practitioner.</p>
              {[["Intake form", "v2.1", "Signed · 4 Jan 2024", true], ["Somatic-work consent", "v1.0", "Signed · 6 Jun 2024", true], ["Health questionnaire", "v3.0", "Updated v2.2 → v3.0 · re-sign requested", false]].map(([name, ver, status, ok]) => (
                <div key={name} className="cc-kv" style={{ padding: "10px 0" }}>
                  <span className="cc-kv-k">{name} <span className="cc-sesschip" style={{ marginLeft: 6, background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{ver}</span></span>
                  <span className="cc-kv-v" style={{ fontSize: 12, color: ok ? "var(--cc-ok)" : "var(--cc-amber)" }}>{ok ? <><Icon name="check" size={12} style={{ verticalAlign: "-1px", marginRight: 3 }} />{status}</> : status}</span>
                </div>
              ))}
            </div>
            <div className="cc-card">
              <SectionTitle>GDPR</SectionTitle>
              <p className="cc-privacy-note">{c.compliance.gdpr.openRequest ? "An open request is in progress." : "No open data-subject requests."}</p>
              <div style={{ display: "flex", gap: 7, marginTop: 12 }}>
                <button className="cc-btn sm" onClick={() => setAction("gdpr")}><Icon name="shield" size={14} /> Handle a request</button>
              </div>
            </div>
          </div>
        )}

        {/* SOCIAL & REFLECTIONS */}
        {tab === "social" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="cc-card-grid-2">
              <div className="cc-card">
                <div className="cc-card-head"><span className="cc-card-title">Relationships</span><span className="cc-listrow-s">{c.relationships.followingCount} following · {c.relationships.followerCount} followers</span></div>
                {c.relationships.following.map((f) => <div key={f.name} className="cc-listrow"><Avatar name={f.name} colour={f.colour} size={28} /><div className="cc-listrow-main"><span className="cc-listrow-t">{f.name}</span><span className="cc-listrow-s">{f.type}</span></div></div>)}
              </div>
              <div className="cc-card">
                <div className="cc-card-head"><span className="cc-card-title">Reviews written</span><Ref to="reviews" onNavigate={onNavigate}>Reviews</Ref></div>
                {c.reviews.map((r, i) => <div key={i} className="cc-listrow" style={{ display: "block" }}><div style={{ display: "flex", justifyContent: "space-between" }}><span className="cc-listrow-t">{r.target}</span><span className="cc-stars">{"★".repeat(r.rating)}</span></div><div className="cc-listrow-s">{r.offering} · {r.date}</div></div>)}
              </div>
            </div>
            <div className="cc-card cc-privacy">
              <SectionTitle><Icon name="lock" size={15} color="var(--cc-text-3)" /> Reflections, journal & check-ins — private to {c.first}</SectionTitle>
              <p className="cc-privacy-note">Sacred by design. We confirm they exist and show an aggregate mood trend only — never an entry, never a word. There is no “read” view, and there shouldn't be.</p>
              <div className="cc-privacy-stats" style={{ marginBottom: 14 }}>
                <div><div className="cc-privacy-num">{c.reflections.journals}</div><div className="cc-privacy-lbl">journal</div></div>
                <div><div className="cc-privacy-num">{c.reflections.journalEntries}</div><div className="cc-privacy-lbl">entries (count only)</div></div>
                <div><div className="cc-privacy-num">{c.reflections.checkinStreak}d</div><div className="cc-privacy-lbl">check-in streak</div></div>
              </div>
              <div className="cc-privacy-mood">
                <div className="cc-privacy-lbl" style={{ marginBottom: 6 }}>Mood trend</div>
                <p className="cc-privacy-note" style={{ margin: 0 }}>An individual's mood trend is never shown here — it's theirs. Aggregate mood lives at the platform level only. <button className="cc-reflink" onClick={() => onNavigate("clients/engagement")}>Platform engagement <Icon name="arrowRight" size={11} /></button></p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ACTION MODALS */}
      {action === "wellbeing" && <WellbeingModal client={c} signals={wellbeing.signals} onClose={() => setAction(null)} pushToast={pushToast} />}
      {bookingRefund && (
        <ConfirmAudit icon="payout" title={`Refund ${bookingRefund.sessionName}?`}
          body={`Refunds ${gbp(bookingRefund.amount)} for this session to ${c.first}'s card. The practitioner's earnings are adjusted. 5–10 days to land.`}
          reasonLabel="Reason / note" reasonMin={0} confirmLabel="Issue refund"
          onConfirm={() => { pushToast(`${gbp(bookingRefund.amount)} refunded to ${c.first} · logged to audit`); setBookingRefund(null); }}
          onClose={() => setBookingRefund(null)} />
      )}
      {action === "message" && <CCPracFlows2.MessageComposerModal to={`${c.first} ${c.last}`} onClose={() => setAction(null)} onDone={() => { pushToast(`Message sent to ${c.first}`); setAction(null); }} />}
      {action === "gdpr" && <GdprModal client={c} onClose={() => setAction(null)} pushToast={pushToast} />}
      {action === "convert" && (
        <ConfirmAudit icon="practitioners" title={`Invite ${c.first} to become a practitioner?`}
          body="This doesn't bypass vetting — it creates a practitioner application for them and sends an invite. They still go through screening, interview and credential checks."
          reasonLabel="Note (optional)" reasonMin={0} confirmLabel="Create application & invite"
          onConfirm={() => { pushToast(`${c.first} invited — application created in the vetting pipeline`); setAction(null); }}
          onClose={() => setAction(null)} />
      )}
      {action === "suspend" && <ClientRestrictionModal client={c} onClose={() => setAction(null)} pushToast={pushToast} />}
      {subConfirm && (() => {
        const M = {
          cape: { icon: "clock", danger: false, title: "Cancel at period end?", body: `They keep Heelar+ until ${sub.renews}, then it ends. No surprise charge.`, label: "Schedule cancellation", reason: false },
          cancel: { icon: "close", danger: true, title: `Cancel ${c.first}'s subscription now?`, body: "Access ends immediately. Consider a refund for unused time — it's the fair thing.", label: "Cancel now", reason: true },
          refund: { icon: "payout", danger: false, title: "Issue a refund?", body: `Refunds the last ${gbp(sub.price)} to their card. 5–10 days to land.`, label: "Issue refund", reason: true },
        }[subConfirm];
        return <ConfirmAudit icon={M.icon} danger={M.danger} title={M.title} body={M.body} reasonLabel={M.reason ? "Reason / note" : null} reasonMin={0} confirmLabel={M.label}
          onConfirm={() => { pushToast(`${c.first} · ${M.label.toLowerCase()} · logged`); setSubConfirm(null); }} onClose={() => setSubConfirm(null)} />;
      })()}
    </div>
  );
}

window.CCClientDetail = { ClientDetail };
