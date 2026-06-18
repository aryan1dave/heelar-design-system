/* global React, Icon, CCPracData, CCPracData2, CCPracFlows */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — interview scheduling + messaging FLOWS
// ScheduleInterviewModal · BookSlotModal · RescheduleModal · DelayModal ·
// CancelInterviewModal · SlotDetailModal · MessageComposerModal
// ════════════════════════════════════════════════════════════════
const { useState: useStateF2 } = React;
const Modal2 = CCPracFlows.Modal;
const PDF = CCPracData;
const PD2F = CCPracData2;

// available slots a practitioner can be booked into
const availableSlots = () => PDF.INTERVIEW_SLOTS
  .map((s) => ({ ...s, left: s.total - s.booked }))
  .filter((s) => s.left > 0 && s.status !== "today");

const FieldF = ({ label, hint, children }) => (
  <label className="cc-field"><span className="cc-field-label">{label}{hint && <span className="cc-field-hint">{hint}</span>}</span>{children}</label>
);
const AuditNoteF = () => <div className="cc-audit-note"><Icon name="doc" size={15} />Written to the audit trail; the practitioner is notified by email.</div>;

// slot picker (used as a sub-component)
function SlotList({ value, onChange }) {
  const slots = availableSlots();
  if (!slots.length) return <div className="cc-dt-empty" style={{ padding: 24 }}>No open slots. Publish availability first.</div>;
  return (
    <div className="cc-slotpick">
      {slots.map((s) => (
        <button key={s.id} type="button" className={"cc-radiocard" + (value === s.id ? " on" : "")} onClick={() => onChange(s.id)}>
          <span className="cc-radio" />
          <span style={{ flex: 1 }}>
            <span className="cc-radiocard-t">{s.day} {s.date} · {s.time} <span style={{ fontWeight: 400, color: "var(--cc-text-3)" }}>({s.tz})</span></span>
            <span className="cc-radiocard-d">{s.session} · {s.left} of {s.total} open</span>
          </span>
          <span style={{ fontSize: 11, fontWeight: 700, color: s.left <= 1 ? "var(--cc-warn)" : "var(--cc-ok)" }}>{s.left} left</span>
        </button>
      ))}
    </div>
  );
}

// ─── SCHEDULE INTERVIEW (given an applicant, pick a slot) ───
function ScheduleInterviewModal({ applicant, onClose, onDone }) {
  const [slot, setSlot] = useStateF2(null);
  return (
    <Modal2 icon="sessions" title={`Schedule interview · ${applicant}`} sub="Pick an open slot. The applicant is emailed an invite with the join link." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className="cc-btn primary" disabled={!slot} style={{ opacity: slot ? 1 : .5 }} onClick={() => onDone(availableSlots().find((s) => s.id === slot))}>Confirm & book</button></>}>
      <FieldF label="Available slots"><SlotList value={slot} onChange={setSlot} /></FieldF>
      <AuditNoteF />
    </Modal2>
  );
}

// ─── BOOK SLOT (given an open slot, pick an applicant) ───
function BookSlotModal({ slot, onClose, onDone }) {
  const [pick, setPick] = useStateF2(null);
  const candidates = PDF.APPLICANTS.filter((a) => ["NEW", "IN_REVIEW", "INTERVIEW"].includes(a.status));
  return (
    <Modal2 icon="user" title={`Book into ${slot.day} ${slot.date} · ${slot.time}`} sub={`${slot.session} · ${slot.total - slot.booked} of ${slot.total} open`} onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className="cc-btn primary" disabled={!pick} style={{ opacity: pick ? 1 : .5 }} onClick={() => onDone(candidates.find((c) => c.id === pick))}>Book applicant</button></>}>
      <FieldF label="Applicants awaiting interview">
        <div className="cc-slotpick">
          {candidates.map((a) => (
            <button key={a.id} type="button" className={"cc-radiocard" + (pick === a.id ? " on" : "")} onClick={() => setPick(a.id)}>
              <span className="cc-radio" />
              <span className="cc-pavatar" style={{ background: a.colour, width: 30, height: 30, fontSize: 12 }}>{a.name[0]}</span>
              <span style={{ flex: 1 }}><span className="cc-radiocard-t">{a.name}</span><span className="cc-radiocard-d">{a.country} · {a.modalities.join(", ")}</span></span>
            </button>
          ))}
        </div>
      </FieldF>
      <AuditNoteF />
    </Modal2>
  );
}

// ─── RESCHEDULE (move a booked interview) ───
function RescheduleModal({ booking, onClose, onDone }) {
  const [slot, setSlot] = useStateF2(null);
  const [reason, setReason] = useStateF2("");
  return (
    <Modal2 icon="sessions" title={`Reschedule · ${booking.who}`} sub={`Currently ${booking.day} ${booking.date} · ${booking.time}. Pick a new slot.`} onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className="cc-btn primary" disabled={!slot} style={{ opacity: slot ? 1 : .5 }} onClick={() => onDone(availableSlots().find((s) => s.id === slot), reason)}>Move interview</button></>}>
      <FieldF label="New slot"><SlotList value={slot} onChange={setSlot} /></FieldF>
      <FieldF label="Reason (optional)" hint="shared with the applicant"><textarea className="cc-textarea" rows={2} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. interviewer unavailable" /></FieldF>
      <AuditNoteF />
    </Modal2>
  );
}

// ─── DELAY (running late) ───
function DelayModal({ booking, onClose, onDone }) {
  const [mins, setMins] = useStateF2(10);
  return (
    <Modal2 icon="clock" title={`Running late · ${booking.who}`} sub="Push the start time and let the applicant know you're on your way." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className="cc-btn primary" onClick={() => onDone(mins)}>Notify · +{mins} min</button></>}>
      <FieldF label="Delay by">
        <div className="cc-seg2">{[5, 10, 15, 30].map((m) => <button key={m} type="button" className={mins === m ? "on" : ""} onClick={() => setMins(m)}>{m} min</button>)}</div>
      </FieldF>
      <div className="cc-care" style={{ marginBottom: 0 }}><Icon name="messages" size={16} />{booking.who} gets an email: “Your interview will start about {mins} minutes late — thanks for your patience.”</div>
    </Modal2>
  );
}

// ─── CANCEL INTERVIEW ───
function CancelInterviewModal({ booking, onClose, onDone }) {
  const [reason, setReason] = useStateF2("");
  const ok = reason.trim().length >= 10;
  return (
    <Modal2 icon="close" danger title={`Cancel interview · ${booking.who}`} sub="The slot reopens and the applicant is notified." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Keep it</button>
        <button className="cc-btn danger" disabled={!ok} style={{ opacity: ok ? 1 : .5 }} onClick={() => onDone(reason)}>Cancel interview</button></>}>
      <FieldF label="Reason (required)"><textarea className="cc-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Why is this being cancelled?" />
        <div className="cc-char" style={{ color: ok ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{ok ? `${reason.length} characters` : `${10 - reason.length} more needed`}</div></FieldF>
      <AuditNoteF />
    </Modal2>
  );
}

// ─── SLOT DETAIL (booked practitioners for a slot + actions) ───
function SlotDetailModal({ slot, onClose, onStart, onReschedule, onDelay, onCancel, onBook }) {
  const booked = PD2F.BOOKED_BY_SLOT[slot.id] || (slot.who ? [{ name: slot.who, status: slot.status === "today" ? "WAIT_FOR_HOST" : "UPCOMING", modalitiesCount: 2 }] : []);
  const left = slot.total - slot.booked;
  return (
    <Modal2 icon="sessions" title={`${slot.day} ${slot.date} · ${slot.time}`} sub={`${slot.session} · ${slot.tz} · ${left} of ${slot.total} open`} onClose={onClose}
      foot={<>{left > 0 && <button className="cc-btn" onClick={() => onBook(slot)}><Icon name="user" size={14} /> Book another</button>}<button className="cc-btn ghost" onClick={onClose}>Close</button></>}>
      {booked.length === 0 ? <div className="cc-dt-empty" style={{ padding: 20 }}>No one booked yet.</div> : booked.map((b, i) => {
        const m = PD2F.BOOKED_STATUS_META[b.status];
        return (
          <div key={i} className="cc-booked-row">
            <span className="cc-pavatar" style={{ background: "#462E8A", width: 34, height: 34, fontSize: 13 }}>{b.name[0]}</span>
            <div style={{ flex: 1, minWidth: 0 }}><div className="cc-cellname-name">{b.name}</div><div className="cc-cellname-sub">{b.modalitiesCount} modalities claimed</div></div>
            <span className="cc-pill sm" style={{ background: m.soft, color: m.tone }}>{m.label}</span>
          </div>
        );
      })}
      {booked.length > 0 && (
        <div style={{ display: "flex", gap: 7, marginTop: 14, flexWrap: "wrap" }}>
          {booked[0].status === "WAIT_FOR_HOST" && <button className="cc-btn sm primary" onClick={() => onStart(booked[0])}><Icon name="sessions" size={14} /> Start interview</button>}
          <button className="cc-btn sm" onClick={() => onReschedule()}><Icon name="sessions" size={14} /> Reschedule</button>
          <button className="cc-btn sm" onClick={() => onDelay()}><Icon name="clock" size={14} /> Running late</button>
          <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => onCancel()}><Icon name="close" size={14} /> Cancel</button>
        </div>
      )}
    </Modal2>
  );
}

// ─── MESSAGE COMPOSER ───
function MessageComposerModal({ to, onClose, onDone }) {
  const [subject, setSubject] = useStateF2("");
  const [body, setBody] = useStateF2("");
  const templates = ["Insurance renewal reminder", "Welcome & next steps", "Interview follow-up", "Check-in"];
  const ok = body.trim().length > 0;
  return (
    <Modal2 icon="messages" title={`Message ${to}`} sub="Sends through Heelar messaging — kept on the conversation thread." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className="cc-btn primary" disabled={!ok} style={{ opacity: ok ? 1 : .5 }} onClick={onDone}><Icon name="arrowRight" size={14} /> Send</button></>}>
      <FieldF label="Template" hint="optional starting point">
        <div className="cc-chiprow">{templates.map((t) => <button key={t} type="button" className="cc-togchip" onClick={() => { setSubject(t); setBody(`Hi ${to.split(" ")[0]},\n\n`); }}>{t}</button>)}</div>
      </FieldF>
      <FieldF label="Subject"><input className="cc-input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What's this about?" /></FieldF>
      <FieldF label="Message"><textarea className="cc-textarea" rows={5} value={body} onChange={(e) => setBody(e.target.value)} placeholder={`Write to ${to}…`} /></FieldF>
    </Modal2>
  );
}

window.CCPracFlows2 = { ScheduleInterviewModal, BookSlotModal, RescheduleModal, DelayModal, CancelInterviewModal, SlotDetailModal, MessageComposerModal };
