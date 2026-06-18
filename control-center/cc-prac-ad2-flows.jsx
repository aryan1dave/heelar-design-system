/* global React, Icon, CCPracUI, CCPracFlows, CCPracAD2 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — AD2 flows (built on the cc-prac register)
// ════════════════════════════════════════════════════════════════
const { useState, useEffect } = React;
const AD = CCPracAD2;

const ADModal = (p) => CCPracFlows.Modal(p);
const ADField = ({ label, children }) => (<label className="cc-field"><span className="cc-field-label">{label}</span>{children}</label>);

// ─── taxonomy review sheet: Approve into list · Merge · Decline ───
function TaxonomyReviewSheet({ row, onClose, onDone }) {
  const [mode, setMode] = useState(null); // approve | merge | decline
  const [pillar, setPillar] = useState(row.pillar);
  const [mergeTo, setMergeTo] = useState(row.similar || "");
  const [mergeQ, setMergeQ] = useState("");
  const [reason, setReason] = useState("");
  const matches = AD.EXISTING_MODALITIES.filter((m) => !mergeQ || m.toLowerCase().includes(mergeQ.toLowerCase()));
  const ready = mode === "approve" ? !!pillar : mode === "merge" ? !!mergeTo : reason.trim().length >= 10;
  const verb = mode === "approve" ? `Approve “${row.name}”` : mode === "merge" ? `Merge into “${mergeTo || "…"}”` : "Decline proposal";
  return (
    <ADModal icon="content" title={`Proposed modality · ${row.name}`} sub={`Suggested by ${row.applicant} · evidence: ${row.evidence}`} onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className={"cc-btn " + (mode === "decline" ? "danger" : "primary")} disabled={!mode || !ready} style={{ opacity: mode && ready ? 1 : .5 }}
          onClick={() => onDone({ mode, pillar, mergeTo, reason, row })}>{mode ? verb : "Choose an action"}</button></>}>
      {row.similar && <div className="cc-care" style={{ marginBottom: 14 }}><Icon name="search" size={15} />Similar existing modality: <b style={{ margin: "0 4px" }}>{row.similar}</b> — consider a merge before growing the list.</div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
        {[["approve", "Approve into the list", "Becomes a first-class modality, filterable everywhere."],
          ["merge", "Merge into an existing modality", "The applicant's profile shows the existing name; nothing new is added."],
          ["decline", "Decline", "The applicant keeps their application — only the proposed term is declined."]].map(([k, t, d]) => (
          <button key={k} className={"cc-radiocard" + (mode === k ? " on" : "")} onClick={() => setMode(k)}>
            <span className={"cc-radio" + (mode === k ? " on" : "")} />
            <span style={{ flex: 1 }}><span className="cc-radiocard-t">{t}</span><span className="cc-radiocard-d">{d}</span></span>
          </button>
        ))}
      </div>
      {mode === "approve" && (
        <ADField label="Pillar">
          <div className="cc-seg2" style={{ flexWrap: "wrap" }}>{AD.PILLARS.map((p) => <button key={p} type="button" className={pillar === p ? "on" : ""} onClick={() => setPillar(p)}>{p}</button>)}</div>
        </ADField>
      )}
      {mode === "merge" && (
        <ADField label="Merge into">
          <input className="cc-input" placeholder="Search existing modalities…" value={mergeQ} onChange={(e) => setMergeQ(e.target.value)} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
            {matches.map((m) => <button key={m} type="button" className={"cc-togchip" + (mergeTo === m ? " on" : "")} style={{ cursor: "pointer" }} onClick={() => setMergeTo(m)}>{m}</button>)}
          </div>
        </ADField>
      )}
      {mode === "decline" && (
        <ADField label="Reason (required — the applicant sees a kind version)">
          <textarea className="cc-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. too narrow to be findable — covered by Somatic therapy" />
        </ADField>
      )}
      <div className="cc-audit-note"><Icon name="doc" size={15} />Recorded in the taxonomy trail with your name — every approve, merge, and decline shows its actor.</div>
    </ADModal>
  );
}

// ─── join moment: enabled 10 min before, countdown when not ───
function JoinCard({ b, onStart }) {
  const joinable = b.state === "joinable";
  const hrs = Math.floor(b.mins / 60);
  const wait = b.mins > 90 ? (hrs >= 24 ? `${Math.round(hrs / 24)}d` : `${hrs}h ${b.mins % 60}m`) : `${b.mins} min`;
  return (
    <div className="cc-joincard">
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="cc-listrow-t" style={{ fontWeight: 600 }}>{b.who} <span style={{ fontWeight: 400, color: "var(--cc-text-3)" }}>· {b.date}</span></div>
        <AD.DualClock host={b.host} them={b.them} zone={b.zone} />
      </div>
      {joinable
        ? <button className="cc-btn sm primary" onClick={onStart}><Icon name="sessions" size={13} /> Join — room open</button>
        : <button className="cc-btn sm" disabled style={{ opacity: .55, cursor: "default" }} title="Join enables 10 minutes before the slot"><Icon name="clock" size={13} /> Opens in {wait}</button>}
    </div>
  );
}

// ─── no-show actions ───
function NoShowRow({ b, pushToast, onUpdate }) {
  const applicant = b.state === "applicant-missed";
  return (
    <div className="cc-noshow">
      <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>{applicant ? "Applicant missed" : "We missed it"}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="cc-listrow-t" style={{ fontWeight: 600 }}>{b.who} <span style={{ fontWeight: 400, color: "var(--cc-text-3)" }}>· {b.date}</span></div>
        <AD.DualClock host={b.host} them={b.them} zone={b.zone} />
      </div>
      {applicant ? (
        b.offers < 2
          ? <button className="cc-btn sm" onClick={() => { onUpdate({ ...b, offers: b.offers + 1 }); pushToast(`Offered ${b.who} another time · offer ${b.offers + 1} of 2 · kind email sent`); }}>Offer another time · {b.offers} of 2 used</button>
          : <span className="cc-listrow-s">Both offers used — application closes kindly if unanswered</span>
      ) : (
        <button className="cc-btn sm primary" onClick={() => pushToast(`${b.who} offered priority slots — our miss, first pick of the calendar + an apology`)}>Priority rebook — our miss</button>
      )}
    </div>
  );
}

// ─── week-view calendar (interviewer zone, dual-clocked chips) ───
function WeekCalendar() {
  const W = AD.WEEK_GRID;
  const tone = (s) => s === "joinable" ? "var(--cc-ok)" : s.includes("missed") ? "var(--cc-amber)" : "var(--cc-accent)";
  return (
    <div className="cc-weekcal">
      {W.days.map((d) => {
        const blocked = W.blocked.includes(d);
        const evs = W.events.filter((e) => e.day === d);
        return (
          <div key={d} className={"cc-weekcal-col" + (blocked ? " blocked" : "")}>
            <div className="cc-weekcal-head">{d}{blocked && <span className="cc-listrow-s" style={{ display: "block", fontSize: 9.5 }}>blocked</span>}</div>
            {evs.map((e) => (
              <div key={e.who} className="cc-weekcal-ev" style={{ borderLeftColor: tone(e.state) }} title={`${e.who} · their time ${e.them}`}>
                <div style={{ fontWeight: 600, fontSize: 11 }}>{e.time} <span style={{ fontWeight: 400, color: "var(--cc-text-4)" }}>· {e.them}</span></div>
                <div style={{ fontSize: 11, color: "var(--cc-text-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{e.who}</div>
              </div>
            ))}
            {evs.length === 0 && !blocked && <div style={{ fontSize: 10.5, color: "var(--cc-text-4)", textAlign: "center", padding: "10px 0" }}>—</div>}
          </div>
        );
      })}
    </div>
  );
}

// ─── suspension severity: pause sales vs full suspension ───
function SuspensionSeverityModal({ name, onClose, onDone }) {
  const [sev, setSev] = useState(null); // pause | full
  const [reason, setReason] = useState("");
  const ready = sev && reason.trim().length >= 10;
  return (
    <ADModal icon="lock" danger title={`Suspend ${name}?`} sub="Choose how far this reaches — most situations only need their sales paused." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className="cc-btn danger" disabled={!ready} style={{ opacity: ready ? 1 : .5 }} onClick={() => onDone({ sev, reason })}>{sev === "full" ? "Fully suspend" : "Pause their sales"}</button></>}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
        <button className={"cc-radiocard" + (sev === "pause" ? " on" : "")} onClick={() => setSev("pause")}>
          <span className={"cc-radio" + (sev === "pause" ? " on" : "")} />
          <span style={{ flex: 1 }}><span className="cc-radiocard-t">Pause their sales</span><span className="cc-radiocard-d">Nothing new can be booked or bought. Existing commitments — booked sessions, running courses, circle members — continue untouched.</span></span>
        </button>
        <button className={"cc-radiocard" + (sev === "full" ? " on" : "")} onClick={() => setSev("full")}>
          <span className={"cc-radio" + (sev === "full" ? " on" : "")} />
          <span style={{ flex: 1 }}><span className="cc-radiocard-t" style={{ color: "var(--cc-amber)" }}>Full suspension</span><span className="cc-radiocard-d">Sales stop and commitments resolve with care.</span></span>
        </button>
      </div>
      {sev === "full" && (
        <div className="cc-care" style={{ marginBottom: 14 }}><Icon name="alert" size={15} />
          <span>What cascades: <b>4 booked sessions</b> cancelled + refunded · <b>23 circle members</b> notified, billing stops · <b>2 running courses</b> — learners keep access · earned money still pays out unless a fraud hold is applied.</span></div>
      )}
      <ADField label="Reason (required)"><textarea className="cc-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="What happened — the practitioner sees a respectful version" /></ADField>
      <div className="cc-audit-note"><Icon name="doc" size={15} />Audited with your name and the severity chosen. Reversible — lifting restores exactly what was paused.</div>
    </ADModal>
  );
}

// ─── rejection sheet ───
function RejectionSheet({ name, onClose, onDone }) {
  const [cat, setCat] = useState(null); // credentials | interview | safety
  const [note, setNote] = useState("");
  const terms = cat === "safety" ? "This decision is final — no re-application." : "They may re-apply after 60 days.";
  const ready = cat && note.trim().length >= 10;
  return (
    <ADModal icon="close" danger title={`Reject ${name}'s application?`} sub="The category shapes both the email they receive and the re-application terms." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className="cc-btn danger" disabled={!ready} style={{ opacity: ready ? 1 : .5 }} onClick={() => onDone({ cat, note })}>Reject — {cat === "safety" ? "final" : "may re-apply in 60d"}</button></>}>
      <ADField label="Reason category">
        <div className="cc-seg2">{[["credentials", "Credentials"], ["interview", "Interview"], ["safety", "Safety"]].map(([k, l]) => <button key={k} type="button" className={cat === k ? "on" : ""} onClick={() => setCat(k)}>{l}</button>)}</div>
      </ADField>
      <ADField label="Note (required — internal, plus a kind external version)">
        <textarea className="cc-textarea" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What was missing, specifically" />
      </ADField>
      {cat && <div className="cc-care" style={{ background: cat === "safety" ? "var(--cc-amber-soft)" : "var(--cc-surface-2)", borderColor: cat === "safety" ? "var(--cc-amber-line)" : "var(--cc-border)", color: cat === "safety" ? "var(--cc-amber)" : "var(--cc-text-2)" }}>
        <Icon name={cat === "safety" ? "shield" : "clock"} size={15} />{terms}</div>}
      <div className="cc-audit-note"><Icon name="doc" size={15} />The confirmation email states the terms plainly — never a vague no.</div>
    </ADModal>
  );
}

Object.assign(window.CCPracAD2, { TaxonomyReviewSheet, JoinCard, NoShowRow, WeekCalendar, SuspensionSeverityModal, RejectionSheet });
