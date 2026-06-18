/* global React, Icon, CCPracData, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — practitioner DETAIL screens
// 04 Application Review cockpit · 05 Interviews & Availability · 09 Profile 360°
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const PD = CCPracData;
const PD2 = CCPracData2;
const FL = CCPracFlows;
const FL2 = CCPracFlows2;
const { PageHead, Avatar, StatusPill, SessChip, KpiRow, Tabs, DataTable, ConfirmAudit, DocPreview } = CCPracUI;

const money = (n) => "£" + (n || 0).toLocaleString();

// ─────────────────────────────────────────────────────────────
// 04 · APPLICATION REVIEW COCKPIT  (inline, not modal-maze)
// ─────────────────────────────────────────────────────────────
const STAGES = ["Applied", "In review", "Interview", "Decision"];
const STAGE_OF = { NEW: 0, IN_REVIEW: 1, INTERVIEW: 2, PENDING: 3, ACCEPTED: 4, REJECTED: 4 };

// one credential row that expands to inline review (doc + note + verify/reject)
function CredRow({ cred, kind, onResolve, pushToast, onUpload, onBalens }) {
  const det = PD2.CRED_DETAIL[cred.name] || {};
  const [open, setOpen] = useState(cred.status === "PENDING");
  const [note, setNote] = useState(cred.note || "");
  const [state, setState] = useState(cred.status);
  const [vBy, setVBy] = useState(det.verifiedBy);
  const [vAt, setVAt] = useState(det.verifiedAt);
  const pillStatus = state === "VERIFIED" ? "VERIFIED" : state === "REJECTED" ? "REJECTED" : "PENDING_CRED";
  const exempt = det.countriesExempt || [];
  const needsBalens = kind === "ins" && state === "EXPIRED";
  return (
    <div className="cc-cred">
      <div className="cc-cred-top">
        <div className="cc-cred-info">
          <div className="cc-cred-name">{cred.name}</div>
          <div className="cc-cred-meta">{kind === "ins" ? `${cred.provider} · ${cred.policyNo} · expires ${cred.expiry}` : cred.level}{det.files ? ` · ${det.files} file${det.files > 1 ? "s" : ""}` : ""}</div>
          {exempt.length > 0 && <div style={{ marginTop: 6 }}><span className="cc-exempt"><Icon name="shield" size={11} /> Exempt: {exempt.join(", ")}</span></div>}
          {(state === "VERIFIED") && vBy && <div className="cc-attrib"><Icon name="check" size={13} /> Verified by <b style={{ color: "var(--cc-text-2)", fontWeight: 600 }}>{vBy}</b> · {vAt}{det.notes ? ` · “${det.notes}”` : ""}</div>}
        </div>
        <StatusPill status={state === "EXPIRED" ? "EXPIRED" : pillStatus} size="sm" />
        <button className="cc-rowmenu-btn" onClick={() => setOpen((o) => !o)} title="Review document"><Icon name="chevronDown" size={16} style={{ transform: open ? "rotate(180deg)" : "none" }} /></button>
      </div>
      {open && (
        <div className="cc-cred-review">
          <div>
            <div className="cc-2fa-label" style={{ marginTop: 0 }}>Reviewer note {state === "REJECTED" && <span style={{ color: "var(--cc-amber)" }}>· required to reject</span>}</div>
            <textarea className="cc-textarea" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What did you check? Visible in the review log." />
            <div className="cc-cred-actions" style={{ marginTop: 10, flexWrap: "wrap" }}>
              <button className="cc-btn sm primary" onClick={() => { setState("VERIFIED"); setVBy("Aryan"); setVAt("just now"); onResolve(cred.name, "verified"); pushToast(`${cred.name} verified — email sent`); }}><Icon name="check" size={14} /> Verify</button>
              <button className="cc-btn sm danger" onClick={() => { setState("REJECTED"); onResolve(cred.name, "rejected"); pushToast(`${cred.name} rejected — practitioner notified`); }}><Icon name="close" size={14} /> Reject</button>
              <button className="cc-btn sm" onClick={() => onUpload(cred, kind)}><Icon name="doc" size={14} /> Upload on behalf</button>
              {needsBalens && <button className="cc-btn sm" onClick={() => onBalens(cred)}><Icon name="insurance" size={14} /> Open Balens referral</button>}
            </div>
          </div>
          <DocPreview label={kind === "ins" ? "Certificate of insurance" : "Modality certificate"} />
        </div>
      )}
    </div>
  );
}

function ApplicationReview({ id, onNavigate, pushToast }) {
  const rec = PD.APPLICANT_RECORD[id] || PD.APPLICANT_RECORD["a-lucia"];
  const [status, setStatus] = useState(rec.status);
  const [decision, setDecision] = useState(null); // 'approve' | 'reject' | 'interview'
  const [secondConvo, setSecondConvo] = useState(false);
  const [resolved, setResolved] = useState({});
  const [upload, setUpload] = useState(null);
  const [balens, setBalens] = useState(null);
  const [schedule, setSchedule] = useState(false);
  const [message, setMessage] = useState(false);
  const history = PD2.ACTION_HISTORY[id] || PD2.ACTION_HISTORY["a-lucia"];
  const step = STAGE_OF[status] ?? 1;

  const onResolve = (name, r) => setResolved((p) => ({ ...p, [name]: r }));

  return (
    <div className="cc-page cc-rise">
      <PageHead crumbs={[{ label: "Practitioners", route: "practitioners/management" }, { label: "Onboarding & applications", route: "practitioners/onboarding" }, { label: rec.name }]} onNavigate={onNavigate} title={rec.name} subtitle="Application review" />

      {rec.alsoViewing && (
        <div className="cc-softlock"><span className="cc-presence-dot cc-breathe" /><b>{rec.alsoViewing}</b> is also viewing this application — coordinate before you decide, to avoid double-actioning.</div>
      )}

      {/* stage bar */}
      <div className="cc-stagebar">
        {STAGES.map((s, i) => (
          <React.Fragment key={s}>
            <div className="cc-stage">
              <span className={"cc-stage-dot" + (step > i ? " done" : step === i ? " active" : "")}>{step > i ? <Icon name="check" size={12} /> : i + 1}</span>
              <span className={"cc-stage-label" + (step > i ? " done" : step === i ? " active" : "")}>{s}</span>
            </div>
            {i < STAGES.length - 1 && <span className={"cc-stage-line" + (step > i ? " done" : "")} />}
          </React.Fragment>
        ))}
      </div>

      <div className="cc-cockpit">
        {/* LEFT */}
        <div className="cc-side-col">
          <div className="cc-idcard">
            <Avatar name={rec.name} colour={rec.colour} size={72} />
            <h2>{rec.name}</h2>
            <div className="cc-idcard-email">{rec.email}</div>
            <StatusPill status={status} />
            <div className="cc-idcard-divider" />
            {[["Phone", rec.phone], ["Country", rec.country], ["Timezone", rec.timezone], ["Applied", rec.applied], ["Source", rec.selfRegistered ? "Self-registered" : "Admin created"]].map(([k, v]) => (
              <div key={k} className="cc-idrow"><span className="k">{k}</span><span className="v">{v}</span></div>
            ))}
          </div>

          {/* contextual actions */}
          <div className="cc-actcard">
            <div className="cc-actcard-label">Decision</div>
            {status === "IN_REVIEW" && (
              <button className="cc-btn primary block" style={{ marginBottom: 8 }} onClick={() => setSchedule(true)}>
                <Icon name="sessions" size={15} /> Schedule interview
              </button>
            )}
            {status === "INTERVIEW" && (
              <button className="cc-btn primary block" style={{ marginBottom: 8 }} onClick={() => onNavigate("practitioners/interviews")}>
                <Icon name="sessions" size={15} /> View interview
              </button>
            )}
            {status === "PENDING" && (
              <div style={{ marginBottom: 8 }}>
                {secondConvo && (
                  <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8, padding: "7px 11px", borderRadius: 8, background: "var(--cc-accent-soft)", color: "var(--cc-accent)", fontSize: 12, fontWeight: 600 }}>
                    <Icon name="messages" size={13} /> Second conversation · scheduled Thu
                  </div>
                )}
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="cc-btn primary" style={{ flex: 1, justifyContent: "center" }} onClick={() => setDecision("approve")}><Icon name="check" size={14} /> Approve</button>
                  <button className="cc-btn danger" style={{ flex: 1, justifyContent: "center" }} onClick={() => setDecision("reject")}><Icon name="close" size={14} /> Decline</button>
                </div>
                <button className="cc-btn block ghost" style={{ marginTop: 8 }} onClick={() => setDecision("interview")}><Icon name="messages" size={14} /> Invite to a second conversation</button>
              </div>
            )}
            <button className="cc-btn block ghost" style={{ marginBottom: 6 }} onClick={() => setMessage(true)}><Icon name="messages" size={15} /> Send message</button>
            <button className="cc-btn block ghost" style={{ color: "var(--cc-amber)" }} onClick={() => setDecision("reject")}><Icon name="lock" size={15} /> Reject application</button>
          </div>

          {/* timeline */}
          <div className="cc-actcard">
            <div className="cc-actcard-label">Application timeline</div>
            <div className="cc-tl">
              {rec.timeline.map((t) => (
                <div key={t.label} className="cc-tl-item">
                  <span className={"cc-tl-dot" + (t.status === "done" ? " done" : t.status === "active" ? " active" : "")}>{t.status === "done" && <Icon name="check" size={9} />}</span>
                  <div><div className={"cc-tl-label" + (t.status === "waiting" ? " waiting" : "")}>{t.label}</div><div className="cc-tl-date">{t.date}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <div className="cc-rsection">
            <div className="cc-rsection-head"><Icon name="user" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Personal details</span></div>
            <div className="cc-rsection-body">
              <div className="cc-infogrid">
                {[["First name", rec.name.split(" ")[0]], ["Last name", rec.name.split(" ").slice(1).join(" ")], ["Email", rec.email], ["Phone", rec.phone], ["Country", rec.country], ["Timezone", rec.timezone], ["Source", rec.selfRegistered ? "Self-registered" : "Admin created"], ["Account steps", `${rec.accountSteps} of 7 complete`]].map(([k, v]) => (
                  <div key={k} className="cc-infocell"><div className="k">{k}</div><div className="v">{v}</div></div>
                ))}
              </div>
            </div>
          </div>

          <div className="cc-rsection">
            <div className="cc-rsection-head"><Icon name="practitioners" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Modalities</span><span className="cc-rsection-count">{rec.modalities.length}</span></div>
            <div className="cc-rsection-body">
              {rec.modalities.map((m) => <CredRow key={m.name} cred={m} kind="mod" onResolve={onResolve} pushToast={pushToast} onUpload={(c, k) => setUpload({ cred: c, kind: k })} onBalens={(c) => setBalens(c)} />)}
            </div>
          </div>

          <div className="cc-rsection">
            <div className="cc-rsection-head"><Icon name="insurance" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Insurance</span><span className="cc-rsection-count">{rec.insurances.length}</span></div>
            <div className="cc-rsection-body">
              {rec.insurances.map((m) => <CredRow key={m.name} cred={m} kind="ins" onResolve={onResolve} pushToast={pushToast} onUpload={(c, k) => setUpload({ cred: c, kind: k })} onBalens={(c) => setBalens(c)} />)}
            </div>
          </div>

          <div className="cc-rsection">
            <div className="cc-rsection-head"><Icon name="doc" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Review log</span><span className="cc-rsection-count">{rec.log.length + Object.keys(resolved).length}</span></div>
            <div className="cc-rsection-body" style={{ padding: "14px 18px" }}>
              <div className="cc-tl">
                {Object.entries(resolved).map(([name, r]) => (
                  <div key={name} className="cc-tl-item"><span className="cc-tl-dot done"><Icon name="check" size={9} /></span><div><div className="cc-tl-label">{name} {r}</div><div className="cc-tl-date">just now · you</div></div></div>
                ))}
                {rec.log.map((l, i) => (
                  <div key={i} className="cc-tl-item"><span className="cc-tl-dot done"><Icon name="check" size={9} /></span><div><div className="cc-tl-label"><b style={{ fontWeight: 600 }}>{l.who}</b> {l.action}</div><div className="cc-tl-date">{l.date}</div></div></div>
                ))}
              </div>
            </div>
          </div>

          <div className="cc-rsection">
            <div className="cc-rsection-head"><Icon name="clock" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Action history</span><span className="cc-rsection-count">{history.length}</span></div>
            <div className="cc-rsection-body" style={{ padding: "14px 18px" }}>
              <div className="cc-tl">
                {history.map((h, i) => (
                  <div key={i} className="cc-tl-item"><span className="cc-tl-dot done"><Icon name="check" size={9} /></span>
                    <div style={{ flex: 1 }}>
                      <div className="cc-tl-label" style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap" }}>{h.action}
                        <span style={{ fontSize: 10, fontWeight: 700, color: "var(--cc-text-3)", background: "var(--cc-surface-3)", padding: "1px 7px", borderRadius: 5 }}>{h.from} → {h.to}</span></div>
                      {h.note && <div className="cc-tl-date" style={{ color: "var(--cc-text-3)" }}>{h.note}</div>}
                      <div className="cc-tl-date">by {h.by} · {h.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {upload && <FL.CertUploadModal credName={upload.cred.name} kind={upload.kind} onClose={() => setUpload(null)} onDone={(r) => { pushToast(`Certificate saved for ${upload.cred.name} · ${r.files} file(s)`); setUpload(null); }} />}
      {balens && <FL.BalensReferralModal practitioner={rec.name} onClose={() => setBalens(null)} onDone={() => { pushToast(`Balens referral opened for ${rec.name} — quote emailed`); setBalens(null); }} />}
      {schedule && <FL2.ScheduleInterviewModal applicant={rec.name} onClose={() => setSchedule(false)} onDone={(slot) => { setStatus("INTERVIEW"); pushToast(`${rec.name} booked · ${slot.day} ${slot.date} ${slot.time} — invite emailed`); setSchedule(false); }} />}
      {message && <FL2.MessageComposerModal to={rec.name} onClose={() => setMessage(false)} onDone={() => { pushToast(`Message sent to ${rec.name}`); setMessage(false); }} />}

      {decision && decision !== "interview" && (
        <ConfirmAudit icon={decision === "approve" ? "check" : "lock"} danger={decision === "reject"}
          title={decision === "approve" ? `Approve ${rec.name}?` : `Reject ${rec.name}?`}
          body={decision === "approve" ? "Status becomes ACCEPTED and a welcome email fires. They can set up Creator Studio and start publishing." : "The applicant is notified by email. This is recorded in the audit log."}
          reasonLabel={decision === "approve" ? "Notes (optional)" : "Reason for rejection"} reasonMin={decision === "approve" ? 0 : 10}
          confirmLabel={decision === "approve" ? "Confirm approval" : "Confirm rejection"}
          onConfirm={() => { setStatus(decision === "approve" ? "ACCEPTED" : "REJECTED"); pushToast(decision === "approve" ? `${rec.name} approved — welcome email sent` : `${rec.name} rejected — logged to audit`); setDecision(null); }}
          onClose={() => setDecision(null)} />
      )}
      {decision === "interview" && (
        <ConfirmAudit icon="messages"
          title={`Invite ${rec.name} to a second conversation?`}
          body="Nothing is decided yet — the application stays open. They re-enter slot booking to pick a time that suits them."
          reasonLabel="Reason for the team (internal)" reasonMin={10}
          confirmLabel="Send the invitation"
          extra={
            <div style={{ border: "1px solid var(--cc-border)", borderRadius: 12, overflow: "hidden", marginBottom: 14 }}>
              <div style={{ padding: "8px 13px", background: "var(--cc-surface-3)", fontSize: 11, fontWeight: 600, color: "var(--cc-text-3)", display: "flex", alignItems: "center", gap: 7 }}><Icon name="comms" size={13} /> The applicant sees · en-GB</div>
              <div style={{ padding: "15px 16px", background: "var(--cc-surface)" }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--cc-text-1)", marginBottom: 6 }}>One more conversation before we decide</div>
                <div style={{ fontSize: 12.5, lineHeight: 1.55, color: "var(--cc-text-2)" }}>Hi {rec.name.split(" ")[0]} — we’d love one more conversation before deciding. Pick a time that suits you and we’ll meet you there.</div>
                <div style={{ marginTop: 12, display: "inline-flex", alignItems: "center", gap: 7, padding: "8px 15px", borderRadius: 100, background: "var(--cc-accent)", color: "#fff", fontSize: 12.5, fontWeight: 600 }}>Choose your time</div>
              </div>
            </div>
          }
          onConfirm={() => { setSecondConvo(true); pushToast(`${rec.name} invited to a second conversation — email sent, slot booking reopened`); setDecision(null); }}
          onClose={() => setDecision(null)} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 05 · INTERVIEWS & AVAILABILITY
// ─────────────────────────────────────────────────────────────
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// scheduled slot status → BookedInterviewStatus
const SLOT_STATUS = { booked: "UPCOMING", today: "WAIT_FOR_HOST", open: null };
function Interviews({ onNavigate, pushToast }) {
  const AD = window.CCPracAD2;
  const [tab, setTab] = useState("scheduled");
  const [booked, setBooked] = useState(AD.BOOKED_INTERVIEWS);
  const [decide, setDecide] = useState(null);
  const [editSeries, setEditSeries] = useState(null); // null | series | "new"
  const [startFlow, setStartFlow] = useState(null);
  const [slotDetail, setSlotDetail] = useState(null);
  const [book, setBook] = useState(null);
  const [reschedule, setReschedule] = useState(null);
  const [delay, setDelay] = useState(null);
  const [cancel, setCancel] = useState(null);
  const T = PD2.TIME_SUMMARY;
  const days = ["11 Jun", "12 Jun", "13 Jun", "16 Jun", "17 Jun"];
  const slotsByDate = useMemo(() => {
    const m = {}; PD.INTERVIEW_SLOTS.forEach((s) => { (m[s.date] = m[s.date] || []).push(s); }); return m;
  }, []);

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Interviews & availability" subtitle="Publish slots, book applicants, run the founder interview, decide"
        crumbs={[{ label: "Practitioners", route: "practitioners/management" }, { label: "Interviews & availability" }]} onNavigate={onNavigate}
        actions={<button className="cc-btn sm primary" onClick={() => setEditSeries("new")}><Icon name="sessions" size={14} /> New availability</button>} />

      <KpiRow items={[
        { label: "Today", value: T.today, dot: "var(--cc-workshop)", sub: "Marcus Webb · 14:30" },
        { label: "This week", value: T.week, dot: "var(--cc-accent)", sub: `+${T.weekPct}% vs last week` },
        { label: "This month", value: T.month, dot: "var(--cc-text-4)" },
        { label: "Awaiting decision", value: PD.PENDING_DECISIONS.length, dot: "var(--cc-warn)", subWarn: true, sub: "post-interview" },
      ]} />

      <Tabs active={tab} onChange={setTab} tabs={[
        { key: "scheduled", label: "Scheduled" }, { key: "availability", label: "Availability" },
        { key: "notes", label: "Notes history", count: PD2.NOTES_HISTORY.length },
        { key: "decisions", label: "Pending decisions", count: PD.PENDING_DECISIONS.length },
      ]} />

      <div style={{ marginTop: 16 }}>
        {tab === "scheduled" && (<>
          <div className="cc-card-grid-2" style={{ alignItems: "start", marginBottom: 16 }}>
            <div>
              <div className="cc-section-title">Booked — the join moment</div>
              {booked.filter((b) => b.state === "joinable" || b.state === "upcoming").map((b) => (
                <AD.JoinCard key={b.id} b={b} onStart={() => setStartFlow({ name: b.who, slotId: b.id, modalitiesCount: 2 })} />
              ))}
              <div className="cc-section-title" style={{ marginTop: 16 }}>Didn't happen</div>
              {booked.filter((b) => b.state.includes("missed")).map((b) => (
                <AD.NoShowRow key={b.id} b={b} pushToast={pushToast} onUpdate={(nb) => setBooked((p) => p.map((x) => x.id === nb.id ? nb : x))} />
              ))}
            </div>
            <div>
              <div className="cc-section-title">This week · your timezone (BST) · chips show theirs</div>
              <AD.WeekCalendar />
              <p className="cc-privacy-note" style={{ marginTop: 10 }}>Join enables 10 minutes before each slot. An applicant no-show earns up to two fresh offers; if we miss one, they get first pick of the calendar.</p>
            </div>
          </div>
          <div className="cc-section-title">Slots</div>
          <div className="cc-cal">
            {days.map((d) => {
              const slots = slotsByDate[d] || [];
              const day = (PD.INTERVIEW_SLOTS.find((s) => s.date === d) || {}).day || "";
              return (
                <div key={d} className="cc-cal-col">
                  <div className="cc-cal-colhead"><div className="cc-cal-day">{day}</div><div className="cc-cal-date">{d.split(" ")[0]}</div></div>
                  <div className="cc-cal-slots">
                    {slots.length === 0 && <div style={{ fontSize: 11, color: "var(--cc-text-4)", textAlign: "center", padding: "16px 0" }}>—</div>}
                    {slots.map((s) => {
                      const bstatus = SLOT_STATUS[s.status];
                      const bm = bstatus ? PD2.BOOKED_STATUS_META[bstatus] : null;
                      const booked = PD2.BOOKED_BY_SLOT[s.id] || [];
                      return (
                        <div key={s.id} className={"cc-slot " + s.status} onClick={() => s.who ? setSlotDetail(s) : setBook(s)}>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <div className="cc-slot-time">{s.time}</div>
                            {bm && <span className="cc-pill sm" style={{ background: bm.soft, color: bm.tone }}>{bm.label}</span>}
                          </div>
                          {s.who ? <div className="cc-slot-who">{s.who}{booked.length > 1 ? ` +${booked.length - 1}` : ""}</div> : <div className="cc-slot-meta">{s.total} open</div>}
                          {bstatus === "WAIT_FOR_HOST" && <button className="cc-btn sm primary" style={{ marginTop: 8, width: "100%", justifyContent: "center" }} onClick={(e) => { e.stopPropagation(); setStartFlow({ name: s.who, slotId: s.id, modalitiesCount: booked[0]?.modalitiesCount || 2 }); }}><Icon name="sessions" size={13} /> Start</button>}
                          {s.who && bstatus !== "WAIT_FOR_HOST" && <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                            <button className="cc-btn ghost sm" style={{ flex: 1, justifyContent: "center", fontSize: 11 }} onClick={(e) => { e.stopPropagation(); setReschedule(s); }}>Move</button>
                            <button className="cc-btn ghost sm" style={{ flex: 1, justifyContent: "center", fontSize: 11, color: "var(--cc-amber)" }} onClick={(e) => { e.stopPropagation(); setDelay(s); }}>Delay</button>
                          </div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </>)}

        {tab === "availability" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PD2.AVAIL_SERIES.map((s) => (
              <div key={s.id} className="cc-card" style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 18px" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap" }}>
                    <span className="cc-listrow-t" style={{ fontSize: 14 }}>{s.sessionName}</span>
                    <span className="cc-sesschip" style={{ background: s.sessionType === "INTERVIEW" ? "var(--cc-accent-soft)" : "var(--cc-workshop-soft)", color: s.sessionType === "INTERVIEW" ? "var(--cc-accent)" : "var(--cc-workshop)" }}>{s.sessionType === "INTERVIEW" ? "Interview" : "Training"}</span>
                    <span className="cc-exempt"><Icon name="messages" size={11} /> {s.language}</span>
                  </div>
                  <div className="cc-listrow-s" style={{ marginTop: 5 }}>{s.repeater} · {s.days.join(", ")} · {s.time} {s.tz.split("/").pop()} · {s.duration} min · {s.slots} slot{s.slots > 1 ? "s" : ""} · {s.interviewers.join(", ")}</div>
                </div>
                <button className="cc-btn sm" onClick={() => setEditSeries(s)}><Icon name="settings" size={14} /> Edit</button>
              </div>
            ))}
            <div className="cc-care"><Icon name="clock" size={16} />Series publish recurring slots automatically. One-off dates and per-slot edits override the series — open a series to adjust days, interviewers, language or duration.</div>
          </div>
        )}

        {tab === "notes" && (
          <div className="cc-card" style={{ padding: 0 }}>
            {PD2.NOTES_HISTORY.map((n, i) => (
              <div key={i} style={{ padding: 16, borderBottom: i < PD2.NOTES_HISTORY.length - 1 ? "1px solid var(--cc-border)" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span className="cc-listrow-t">{n.applicant}</span>
                  <span className="cc-listrow-s">{n.who} · {n.date}</span>
                </div>
                <div className="cc-listrow-s" style={{ lineHeight: 1.5 }}>{n.note}</div>
              </div>
            ))}
          </div>
        )}

        {tab === "decisions" && (
          <div className="cc-card" style={{ padding: 0 }}>
            {PD.PENDING_DECISIONS.map((p) => (
              <div key={p.id} style={{ padding: 18, borderBottom: "1px solid var(--cc-border)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <Avatar name={p.name} colour="#462E8A" />
                  <div style={{ flex: 1 }}><div className="cc-cellname-name">{p.name}</div><div className="cc-cellname-sub">{p.country} · interviewed {p.interviewed} by {p.by}</div></div>
                  <span className="cc-pill sm" title="48h decision SLA — breaches surface on Home's Critical tier" style={{ background: (AD.DECISION_AGES[p.id] || 0) >= 48 ? "var(--cc-amber-soft)" : "var(--cc-surface-3)", color: (AD.DECISION_AGES[p.id] || 0) >= 48 ? "var(--cc-amber)" : "var(--cc-text-3)", fontVariantNumeric: "tabular-nums" }}>{AD.DECISION_AGES[p.id] || 0}h {(AD.DECISION_AGES[p.id] || 0) >= 48 ? "· over SLA" : ""}</span>
                  <StatusPill status="PENDING" />
                </div>
                <div className="cc-cred-note" style={{ marginBottom: 12 }}><b style={{ fontWeight: 600 }}>Interview note:</b> {p.note}</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="cc-btn primary sm" onClick={() => setDecide({ ...p, kind: "approve" })}><Icon name="check" size={14} /> Approve</button>
                  <button className="cc-btn danger sm" onClick={() => setDecide({ ...p, kind: "reject" })}><Icon name="close" size={14} /> Reject</button>
                  <button className="cc-btn ghost sm" onClick={() => onNavigate("review/" + p.id)}>Open review</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {editSeries && <FL.AvailabilityEditorModal series={editSeries === "new" ? null : editSeries} onClose={() => setEditSeries(null)} onDone={(v) => { pushToast(`Availability series “${v.sessionName}” ${editSeries === "new" ? "published" : "saved"}`); setEditSeries(null); }} />}
      {startFlow && <FL.InterviewStartFlow booking={startFlow} pushToast={pushToast} onClose={() => setStartFlow(null)} onDone={(r) => { pushToast(r.kind === "approve" ? `${startFlow.name} approved — welcome email sent` : `${startFlow.name} rejected — logged`); setStartFlow(null); }} />}
      {slotDetail && <FL2.SlotDetailModal slot={slotDetail} onClose={() => setSlotDetail(null)}
        onStart={(b) => { const sd = slotDetail; setSlotDetail(null); setStartFlow({ name: b.name, slotId: sd.id, modalitiesCount: b.modalitiesCount }); }}
        onReschedule={() => { setReschedule(slotDetail); setSlotDetail(null); }}
        onDelay={() => { setDelay(slotDetail); setSlotDetail(null); }}
        onCancel={() => { setCancel(slotDetail); setSlotDetail(null); }}
        onBook={(s) => { setBook(s); setSlotDetail(null); }} />}
      {book && <FL2.BookSlotModal slot={book} onClose={() => setBook(null)} onDone={(a) => { pushToast(`${a.name} booked · ${book.day} ${book.date} ${book.time} — invite emailed`); setBook(null); }} />}
      {reschedule && <FL2.RescheduleModal booking={reschedule} onClose={() => setReschedule(null)} onDone={(slot) => { pushToast(`${reschedule.who} moved to ${slot.day} ${slot.date} ${slot.time} — applicant emailed`); setReschedule(null); }} />}
      {delay && <FL2.DelayModal booking={delay} onClose={() => setDelay(null)} onDone={(m) => { pushToast(`${delay.who} notified · running +${m} min late`); setDelay(null); }} />}
      {cancel && <FL2.CancelInterviewModal booking={cancel} onClose={() => setCancel(null)} onDone={() => { pushToast(`Interview with ${cancel.who} cancelled — slot reopened`); setCancel(null); }} />}

      {decide && decide.kind === "reject" && (
        <window.CCPracAD2.RejectionSheet name={decide.name}
          onDone={({ cat, note }) => { pushToast(`${decide.name} rejected · ${cat} · ${cat === "safety" ? "final" : "may re-apply after 60 days"} · logged`); setDecide(null); }}
          onClose={() => setDecide(null)} />
      )}
      {decide && decide.kind === "approve" && (
        <ConfirmAudit icon="check"
          title={`Approve ${decide.name}?`}
          body="Status becomes ACCEPTED and a welcome email fires."
          reasonLabel="Interview notes (optional)" reasonMin={0}
          confirmLabel="Confirm approval"
          onConfirm={() => { pushToast(`${decide.name} approved · logged`); setDecide(null); }}
          onClose={() => setDecide(null)} />
      )}
    </div>
  );
}

window.CCPracDetail = { ApplicationReview, Interviews };
