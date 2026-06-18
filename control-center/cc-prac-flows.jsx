/* global React, Icon, CCPracData, CCPracData2 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — practitioner FLOWS (real modals, no toasts)
// StatusActionModal · CertUploadModal · BalensReferralModal · AdminCreateModal ·
// ExportModal · ContactsModal · AvailabilityEditorModal · InterviewStartFlow
// ════════════════════════════════════════════════════════════════
const { useState, useEffect, useRef } = React;
const F2 = CCPracData2;

// generic modal shell
function Modal({ icon, iconTone, title, sub, children, foot, onClose, wide, danger }) {
  return (
    <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={"cc-modal" + (wide ? " wide" : "")} role="dialog" aria-modal="true">
        {title && (
          <div className="cc-modal-head">
            {icon && <div className="cc-modal-icon" style={danger ? null : { background: iconTone || "var(--cc-accent-soft)", color: iconTone ? "#fff" : "var(--cc-accent)" }}><Icon name={icon} size={20} /></div>}
            <div><h2>{title}</h2>{sub && <p>{sub}</p>}</div>
            <button className="cc-modal-x" onClick={onClose}><Icon name="close" size={16} /></button>
          </div>
        )}
        <div className="cc-modal-body">{children}</div>
        {foot && <div className="cc-modal-foot">{foot}</div>}
      </div>
    </div>
  );
}

const Field = ({ label, hint, children }) => (
  <label className="cc-field"><span className="cc-field-label">{label}{hint && <span className="cc-field-hint">{hint}</span>}</span>{children}</label>
);
const Seg = ({ value, onChange, options }) => (
  <div className="cc-seg2">{options.map((o) => <button key={o.value} type="button" className={value === o.value ? "on" : ""} onClick={() => onChange(o.value)}>{o.label}</button>)}</div>
);
const AuditNote = () => <div className="cc-audit-note"><Icon name="doc" size={15} />Written to the audit trail — who, when, and the reason.</div>;

// ─────────────────────────────────────────────────────────────
// STATUS ACTION  (suspend / lift / final / cancel × level × status)
// ─────────────────────────────────────────────────────────────
function StatusActionModal({ practitioner, onClose, onDone }) {
  const ops = F2.STATUS_OPS[practitioner.status] || F2.STATUS_OPS.active;
  const [op, setOp] = useState(ops[0]);
  const [level, setLevel] = useState("PRACTITIONER");
  const [sev, setSev] = useState("pause"); // suspension severity
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const need = op.danger ? 10 : 0;
  const ok = reason.trim().length >= need;
  const go = () => { if (!ok || busy) return; setBusy(true); setTimeout(() => onDone({ op, level, sev, reason }), 500); };

  return (
    <Modal icon="lock" danger={op.danger} title={`Status action · ${practitioner.name}`} sub="Choose the action — each is reversible or final as marked." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose} disabled={busy}>Cancel</button>
        <button className={"cc-btn " + (op.danger ? "danger" : "primary")} onClick={go} disabled={!ok || busy} style={{ opacity: ok && !busy ? 1 : .5 }}>{busy ? "Saving…" : op.label.split(" ")[0]}</button></>}>
      <div className="cc-radiogroup">
        {ops.map((o) => (
          <button key={o.id} type="button" className={"cc-radiocard" + (op.id === o.id ? " on" : "")} onClick={() => setOp(o)}>
            <span className="cc-radio" />
            <span><span className="cc-radiocard-t">{o.label}</span><span className="cc-radiocard-d">{o.desc}</span></span>
          </button>
        ))}
      </div>
      {op.id === "suspend" && (
        <Field label="How far does this reach?">
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <button type="button" className={"cc-radiocard" + (sev === "pause" ? " on" : "")} onClick={() => setSev("pause")}>
              <span className={"cc-radio" + (sev === "pause" ? " on" : "")} />
              <span><span className="cc-radiocard-t">Pause their sales</span><span className="cc-radiocard-d">Nothing new can be booked or bought — existing commitments continue untouched.</span></span>
            </button>
            <button type="button" className={"cc-radiocard" + (sev === "full" ? " on" : "")} onClick={() => setSev("full")}>
              <span className={"cc-radio" + (sev === "full" ? " on" : "")} />
              <span><span className="cc-radiocard-t" style={{ color: "var(--cc-amber)" }}>Full suspension</span><span className="cc-radiocard-d">Sales stop and commitments resolve with care.</span></span>
            </button>
          </div>
          {sev === "full" && <div className="cc-care" style={{ marginTop: 10 }}><Icon name="alert" size={15} /><span>What cascades: booked sessions cancelled + refunded · circle members notified, billing stops · course learners keep access · earned money still pays out unless a fraud hold is applied.</span></div>}
        </Field>
      )}
      {(op.type === "SUSPEND" && op.status === "ACTIVE") || op.type === "CANCEL" ? (
        <Field label="Apply at level">
          <Seg value={level} onChange={setLevel} options={F2.ACTION_LEVELS.map((l) => ({ value: l.id, label: l.label }))} />
          <span className="cc-field-hint" style={{ marginTop: 6 }}>{F2.ACTION_LEVELS.find((l) => l.id === level).desc}</span>
        </Field>
      ) : null}
      <Field label={op.danger ? "Reason (required)" : "Note (optional)"}>
        <textarea className="cc-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Recorded in the audit trail; may be shared with the practitioner." />
        {need > 0 && <div className="cc-char" style={{ color: ok ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{ok ? `${reason.length} characters` : `${need - reason.length} more needed`}</div>}
      </Field>
      <AuditNote />
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────
// CERT UPLOAD (admin uploads/replaces cert files on behalf)
// ─────────────────────────────────────────────────────────────
function CertUploadModal({ credName, kind, onClose, onDone }) {
  const [level, setLevel] = useState("");
  const [status, setStatus] = useState("VERIFIED");
  const [files, setFiles] = useState([]);
  const [note, setNote] = useState("");
  const addFile = () => setFiles((f) => [...f, `${kind === "ins" ? "insurance" : "modality"}-cert-${f.length + 1}.pdf`]);
  return (
    <Modal icon="doc" title={`Upload ${kind === "ins" ? "insurance" : "modality"} certificate`} sub={`On behalf of the practitioner · ${credName}`} onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" onClick={() => onDone({ files: files.length, status })} disabled={!files.length} style={{ opacity: files.length ? 1 : .5 }}>Save certificate</button></>}>
      <div className="cc-filedrop" onClick={addFile}>
        <Icon name="doc" size={22} color="var(--cc-text-3)" />
        <div><b>Drop files or click to upload</b><div className="cc-field-hint">PDF, JPG or PNG · added on the practitioner's record</div></div>
      </div>
      {files.map((f) => <div key={f} className="cc-fileitem"><Icon name="doc" size={14} /> {f} <button onClick={() => setFiles((x) => x.filter((y) => y !== f))} style={{ marginLeft: "auto", border: "none", background: "none", color: "var(--cc-text-3)" }}><Icon name="close" size={13} /></button></div>)}
      {kind !== "ins" && <Field label="Level"><input className="cc-input" value={level} onChange={(e) => setLevel(e.target.value)} placeholder="e.g. Advanced · 500h" /></Field>}
      <Field label="Verification status">
        <Seg value={status} onChange={setStatus} options={[{ value: "VERIFIED", label: "Verified" }, { value: "PENDING_CRED", label: "Pending" }, { value: "REJECTED", label: "Rejected" }]} />
      </Field>
      <Field label="Note"><textarea className="cc-textarea" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What was checked?" /></Field>
      <AuditNote />
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────
// BALENS REFERRAL (partner insurance referral)
// ─────────────────────────────────────────────────────────────
function BalensReferralModal({ practitioner, onClose, onDone }) {
  return (
    <Modal icon="insurance" title="Open a Balens referral" sub={`${practitioner} · partner insurance`} onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" onClick={onDone}>Open referral</button></>}>
      <p style={{ fontSize: 13, color: "var(--cc-text-2)", lineHeight: 1.55, margin: "0 0 14px" }}>Balens is Heelar's insurance partner. Opening a referral sends the practitioner a pre-filled application and a discounted quote for the cover they're missing.</p>
      <div className="cc-kv"><span className="cc-kv-k">Missing cover</span><span className="cc-kv-v amber">Professional liability</span></div>
      <div className="cc-kv"><span className="cc-kv-k">Partner</span><span className="cc-kv-v">Balens Ltd</span></div>
      <div className="cc-kv"><span className="cc-kv-k">Practitioner notified</span><span className="cc-kv-v">By email, with the quote link</span></div>
      <AuditNote />
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────
// ADMIN CREATE / INVITE practitioner
// ─────────────────────────────────────────────────────────────
function AdminCreateModal({ onClose, onDone }) {
  const [v, setV] = useState({ first: "", last: "", email: "", country: "", modality: "", invite: true });
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target ? e.target.value : e }));
  const ok = v.first && v.email.includes("@");
  return (
    <Modal icon="user" title="Add a practitioner" sub="Create the account manually, or send an invitation to onboard themselves." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" onClick={() => onDone(v)} disabled={!ok} style={{ opacity: ok ? 1 : .5 }}>{v.invite ? "Send invitation" : "Create account"}</button></>}>
      <div className="cc-form-row">
        <Field label="First name"><input className="cc-input" value={v.first} onChange={set("first")} /></Field>
        <Field label="Last name"><input className="cc-input" value={v.last} onChange={set("last")} /></Field>
      </div>
      <Field label="Email"><input className="cc-input" value={v.email} onChange={set("email")} placeholder="name@example.com" /></Field>
      <div className="cc-form-row">
        <Field label="Country"><input className="cc-input" value={v.country} onChange={set("country")} placeholder="United Kingdom" /></Field>
        <Field label="Primary modality"><input className="cc-input" value={v.modality} onChange={set("modality")} placeholder="Breathwork" /></Field>
      </div>
      <button type="button" className="cc-toggle-row" onClick={() => setV((s) => ({ ...s, invite: !s.invite }))}>
        <span className={"cc-toggle" + (v.invite ? " on" : "")}><span className="cc-toggle-knob" /></span>
        <span><b>Send an invitation</b><div className="cc-field-hint">They complete their own profile + credentials (flagged isAdminCreated).</div></span>
      </button>
      <AuditNote />
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────
// EXPORT (Excel report generation)
// ─────────────────────────────────────────────────────────────
function ExportModal({ title, onClose, scopeLabel }) {
  const [scope, setScope] = useState("view");
  const [cols, setCols] = useState({ contact: true, revenue: true, insurance: true, sessions: false });
  const [stage, setStage] = useState("config"); // config | running | ready
  const viewLabel = scopeLabel || "current view / filters";
  const run = () => { setStage("running"); setTimeout(() => setStage("ready"), 1400); };
  return (
    <Modal icon="doc" title={title || "Export report"} sub="Generates a Microsoft Excel (.xlsx) file." onClose={onClose}
      foot={stage === "ready"
        ? <button className="cc-btn primary" onClick={onClose}><Icon name="check" size={15} /> Download .xlsx</button>
        : <><button className="cc-btn ghost" onClick={onClose} disabled={stage === "running"}>Cancel</button><button className="cc-btn primary" onClick={run} disabled={stage === "running"}>{stage === "running" ? "Generating…" : "Generate"}</button></>}>
      {stage === "ready" ? (
        <><div className="cc-export-ready"><div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="check" size={20} /></div><div><b>Report ready</b><div className="cc-field-hint">{(title || "export").toLowerCase().replace(/[^a-z]+/g, "-")}-{new Date().toISOString().slice(0, 10)}.xlsx · {scope === "all" ? "all rows" : viewLabel}</div></div></div>
        <div className="cc-audit-note" style={{ marginTop: 12 }}><Icon name="doc" size={15} />Export logged · Aryan · scope: {scope === "all" ? "all rows" : viewLabel} · {new Date().toISOString().slice(0, 10)}. Personal-data exports are always recorded in the audit trail.</div></>
      ) : (<>
        <Field label="Scope"><Seg value={scope} onChange={setScope} options={[{ value: "view", label: scopeLabel ? `Current view — ${scopeLabel}` : "Current view" }, { value: "all", label: "All rows" }]} /></Field>
        <Field label="Columns">
          <div className="cc-checklist">
            {[["contact", "Contact (phone + email)"], ["revenue", "Revenue & payouts"], ["insurance", "Insurance status"], ["sessions", "Session counts"]].map(([k, l]) => (
              <button key={k} type="button" className="cc-checkitem" onClick={() => setCols((c) => ({ ...c, [k]: !c[k] }))}>
                <span className={"cc-check" + (cols[k] ? " on" : "")}>{cols[k] && <Icon name="check" size={12} />}</span>{l}
              </button>
            ))}
          </div>
        </Field>
        {stage === "running" && <div className="cc-progress"><span /></div>}
      </>)}
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────
// CONTACTS (searchable phone/email)
// ─────────────────────────────────────────────────────────────
function ContactsModal({ onClose, pushToast }) {
  const [q, setQ] = useState("");
  const rows = CCPracData.APPROVED.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <Modal icon="messages" title="Practitioner contacts" sub="Search by name to find phone + email for outreach." onClose={onClose}
      foot={<button className="cc-btn ghost" onClick={onClose}>Close</button>}>
      <div className="cc-fsearch" style={{ maxWidth: "none", marginBottom: 12 }}><Icon name="search" size={16} color="var(--cc-text-3)" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search practitioners…" /></div>
      <div className="cc-contacts">
        {rows.map((p) => (
          <div key={p.id} className="cc-contact-row">
            <span className="cc-pavatar" style={{ background: p.colour, width: 30, height: 30, fontSize: 12 }}>{p.name[0]}</span>
            <div style={{ flex: 1, minWidth: 0 }}><div className="cc-cellname-name">{p.name}</div><div className="cc-cellname-sub">{p.id.replace("p-", "")}@heelar-practitioner · +44 7700 9008{p.clients % 100}</div></div>
            <button className="cc-btn ghost sm" onClick={() => pushToast("Message " + p.name)}><Icon name="messages" size={13} /></button>
          </div>
        ))}
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────
// AVAILABILITY EDITOR (rich: sessionType, language, interviewers, duration, series)
// ─────────────────────────────────────────────────────────────
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function AvailabilityEditorModal({ series, onClose, onDone }) {
  const [v, setV] = useState(series || { sessionName: "Founder interview", sessionType: "INTERVIEW", language: "English", interviewers: ["Niki"], duration: 30, repeater: "Weekly", days: ["Mon", "Wed"], time: "10:00", tz: "Europe/London", slots: 2 });
  const set = (k, val) => setV((s) => ({ ...s, [k]: val }));
  const toggle = (k, item) => setV((s) => ({ ...s, [k]: s[k].includes(item) ? s[k].filter((x) => x !== item) : [...s[k], item] }));
  return (
    <Modal wide icon="sessions" title={series ? "Edit availability series" : "New availability series"} sub="Publish recurring or one-off interview slots." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" onClick={() => onDone(v)}>{series ? "Save series" : "Publish series"}</button></>}>
      <Field label="Name"><input className="cc-input" value={v.sessionName} onChange={(e) => set("sessionName", e.target.value)} /></Field>
      <div className="cc-form-row">
        <Field label="Type"><Seg value={v.sessionType} onChange={(x) => set("sessionType", x)} options={[{ value: "INTERVIEW", label: "Interview" }, { value: "TRAINING", label: "Training" }]} /></Field>
        <Field label="Language"><Seg value={v.language} onChange={(x) => set("language", x)} options={[{ value: "English", label: "English" }, { value: "Arabic", label: "Arabic" }]} /></Field>
      </div>
      <Field label="Interviewers" hint="Heelar staff who conduct it">
        <div className="cc-chiprow">{F2.INTERVIEWERS.map((i) => <button key={i} type="button" className={"cc-togchip" + (v.interviewers.includes(i) ? " on" : "")} onClick={() => toggle("interviewers", i)}>{i}</button>)}</div>
      </Field>
      <div className="cc-form-row">
        <Field label="Duration"><select className="cc-input" value={v.duration} onChange={(e) => set("duration", +e.target.value)}>{[15, 30, 45, 60].map((d) => <option key={d} value={d}>{d} min</option>)}</select></Field>
        <Field label="Repeats"><Seg value={v.repeater} onChange={(x) => set("repeater", x)} options={[{ value: "Daily", label: "Daily" }, { value: "Weekly", label: "Weekly" }, { value: "Monthly", label: "Monthly" }]} /></Field>
      </div>
      <Field label="Days"><div className="cc-chiprow">{DAYS.map((d) => <button key={d} type="button" className={"cc-togchip" + (v.days.includes(d) ? " on" : "")} onClick={() => toggle("days", d)}>{d}</button>)}</div></Field>
      <div className="cc-form-row">
        <Field label="Start time"><input className="cc-input" value={v.time} onChange={(e) => set("time", e.target.value)} /></Field>
        <Field label="Timezone"><input className="cc-input" value={v.tz} onChange={(e) => set("tz", e.target.value)} /></Field>
        <Field label="Slots"><input className="cc-input" type="number" value={v.slots} onChange={(e) => set("slots", +e.target.value)} /></Field>
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────
// INTERVIEW START FLOW  (prep → canStart countdown → BBB → notes → decision)
// ─────────────────────────────────────────────────────────────
function InterviewStartFlow({ booking, onClose, onDone, pushToast }) {
  const [step, setStep] = useState("prep");
  const [countdown, setCountdown] = useState(5); // demo: short; production gates on real slot time
  const [notes, setNotes] = useState("");
  const [decision, setDecision] = useState(null);
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (step !== "prep" || countdown <= 0) return;
    const t = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [step, countdown]);

  const canStart = countdown <= 0;

  if (step === "prep") {
    return (
      <Modal icon="user" title={`Interview · ${booking.name}`} sub="Review before you start — no early start until the slot opens." onClose={onClose}
        foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
          <button className="cc-btn primary" onClick={() => setStep("live")} disabled={!canStart} style={{ opacity: canStart ? 1 : .5 }}>{canStart ? <><Icon name="sessions" size={15} /> Join interview room</> : `Opens in 0:0${countdown}`}</button></>}>
        <div className="cc-prep-grid">
          <div><div className="cc-field-label">Applicant</div><div className="cc-prep-v">{booking.name}</div></div>
          <div><div className="cc-field-label">Modalities claimed</div><div className="cc-prep-v">{booking.modalitiesCount || 2}</div></div>
          <div><div className="cc-field-label">Insurance</div><div className="cc-prep-v">Uploaded · pending verify</div></div>
          <div><div className="cc-field-label">Language</div><div className="cc-prep-v">English</div></div>
        </div>
        <div className="cc-care" style={{ marginTop: 14, marginBottom: 0 }}><Icon name="clock" size={16} />{canStart ? "The slot is open — you can join now." : `The room opens at the scheduled time. Join unlocks in 0:0${countdown}.`}</div>
      </Modal>
    );
  }
  if (step === "live") {
    return (
      <Modal wide title={null} onClose={() => {}}>
        <div className="cc-bbb">
          <div className="cc-bbb-head"><span className="cc-live-dot cc-breathe" /> Live · BigBlueButton · {booking.name}<span style={{ marginLeft: "auto", fontSize: 12, color: "var(--cc-text-3)" }}>00:04:18</span></div>
          <div className="cc-bbb-stage">
            <div className="cc-bbb-tile"><span className="cc-pavatar" style={{ background: "#462E8A", width: 56, height: 56, fontSize: 22 }}>{booking.name[0]}</span><span className="cc-bbb-name">{booking.name}</span></div>
            <div className="cc-bbb-tile self"><span className="cc-pavatar" style={{ background: "#0F4E29", width: 56, height: 56, fontSize: 22 }}>N</span><span className="cc-bbb-name">You</span></div>
          </div>
          <div className="cc-bbb-bar">
            <button className="cc-bbb-ctrl"><Icon name="messages" size={18} /></button>
            <button className="cc-bbb-ctrl"><Icon name="user" size={18} /></button>
            <button className="cc-bbb-end" onClick={() => setStep("notes")}><Icon name="close" size={16} /> End interview</button>
          </div>
        </div>
      </Modal>
    );
  }
  if (step === "notes") {
    return (
      <Modal icon="doc" title="Save interview notes" sub={`${booking.name} · these inform the decision and are kept in notes history`} onClose={onClose}
        foot={<button className="cc-btn primary" onClick={() => setStep("decision")} disabled={notes.trim().length < 5} style={{ opacity: notes.trim().length >= 5 ? 1 : .5 }}>Save notes & continue</button>}>
        <Field label="Interview notes"><textarea className="cc-textarea" rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Presence, boundaries, modality grounding, safeguarding, fit…" autoFocus /></Field>
      </Modal>
    );
  }
  // decision
  return (
    <Modal icon={decision === "reject" ? "lock" : "check"} danger={decision === "reject"} title={`Decision · ${booking.name}`} sub="Approve or reject after the interview. Either way the applicant is emailed." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Later</button>
        <button className="cc-btn danger" onClick={() => { setDecision("reject"); if (reason.trim().length >= 10) onDone({ kind: "reject", notes, reason }); }} style={decision === "reject" && reason.trim().length < 10 ? { opacity: .5 } : null}>Reject</button>
        <button className="cc-btn primary" onClick={() => onDone({ kind: "approve", notes })}><Icon name="check" size={15} /> Approve</button></>}>
      <div className="cc-cred-note" style={{ marginBottom: 14 }}><b style={{ fontWeight: 600 }}>Your notes:</b> {notes}</div>
      {decision === "reject" && (
        <Field label="Reason for rejection (required)"><textarea className="cc-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Shared with the applicant by email." />
          <div className="cc-char" style={{ color: reason.length >= 10 ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{reason.length >= 10 ? `${reason.length} characters` : `${10 - reason.length} more needed`}</div></Field>
      )}
      <AuditNote />
    </Modal>
  );
}

window.CCPracFlows = { Modal, StatusActionModal, CertUploadModal, BalensReferralModal, AdminCreateModal, ExportModal, ContactsModal, AvailabilityEditorModal, InterviewStartFlow };
