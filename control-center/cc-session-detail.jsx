/* global React, Icon, CCPracUI, CCSessions */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — S2 · SESSION DETAIL (type-shaped)
// One session across its three lives: upcoming → live → done.
// Five product shapes (1:1 / workshop / circle / journey / course),
// grounded in the consumer detail + Creator Studio vocabulary
// (gatherings, cadence, async space, replay window, paused members).
// References, never rebuilds: practitioner/client/financial link out.
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const { PageHead, Avatar, ConfirmAudit } = CCPracUI;

const SD_TYPE = { "1:1": ["var(--cc-session)", "var(--cc-session-soft)"], Workshop: ["var(--cc-workshop)", "var(--cc-workshop-soft)"], Circle: ["var(--cc-circle)", "var(--cc-circle-soft)"], Journey: ["var(--cc-journey)", "var(--cc-journey-soft)"], Course: ["var(--cc-course)", "var(--cc-course-soft)"] };
const SD_STATUS = { upcoming: ["Upcoming", "var(--cc-accent)", "var(--cc-accent-soft)"], live: ["Live", "var(--cc-live)", "var(--cc-accent-soft)"], completed: ["Completed", "var(--cc-text-3)", "var(--cc-surface-3)"], cancelled: ["Cancelled", "var(--cc-amber)", "var(--cc-amber-soft)"], noshow: ["No-show", "var(--cc-amber)", "var(--cc-amber-soft)"] };
const PAY = { paid: ["Paid", "var(--cc-ok)", "var(--cc-accent-soft)"], pending: ["Pending", "var(--cc-warn)", "var(--cc-amber-soft)"], failed: ["Failed", "var(--cc-amber)", "var(--cc-amber-soft)"], refunded: ["Refunded", "var(--cc-text-3)", "var(--cc-surface-3)"], partial: ["Partial refund", "var(--cc-warn)", "var(--cc-amber-soft)"], disputed: ["Disputed", "var(--cc-amber)", "var(--cc-amber-soft)"], waived: ["Waived", "var(--cc-text-3)", "var(--cc-surface-3)"], retry: ["Retry scheduled", "var(--cc-warn)", "var(--cc-amber-soft)"], settled: ["Settled", "var(--cc-ok)", "var(--cc-accent-soft)"] };
const SDPill = ({ m, k }) => { const [l, t, s] = m[k]; return <span className="cc-pill sm" style={{ background: s, color: t }}>{l}</span>; };
const SDSample = () => <span className="cc-nb" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>Sample</span>;
const Dot = ({ c }) => <span className="cc-roster-dot" style={{ background: c }} />;

// ─── the 7 lifecycle samples (5 types × all lifecycle states covered) ───
const SAMPLES = [
  { id: "j-up", tab: "Journey · ready", type: "Journey", status: "upcoming", name: "Returning to the Body · live group call", prac: "Aisha Bello", pid: "p-aisha", pCol: "#462E8A",
    when: "Thu 13 Jun · 11:00 Asia/Dubai", opTz: "08:00 London", amount: "£320 cohort · settled", context: "Week 3 of 12 · phase “a deepening” · weekly cadence · element 3 of 4 this week",
    arc: { week: 3, of: 12, phases: [["an arrival", 1, 2], ["a deepening", 3, 8], ["a closing", 9, 12]] },
    weekElements: [
      ["audio", "Body scan — releasing the held · 20 min", "7 of 9 listened", true],
      ["journal", "Journal prompt · what is the body holding?", "6 of 9 responded · entries private", true],
      ["live", "Live group call — this session · 60 min", "the gathering point of the week", false],
      ["checkpoint", "Reflection checkpoint · self-assessment", "opens after the call · answers private", false],
    ],
    cohort: [["Ellie M.", "wk 3 · 2 of 2 elements done", 100], ["Raj P.", "wk 3 · 2 of 2 done", 100], ["Dana K.", "wk 2 · catching up", 55], ["Sofia M.", "wk 3 · 1 of 2 done", 80], ["Leo C.", "wk 3 · 2 of 2 done", 100]],
    readiness: [["Practitioner confirmed", true], ["Cohort intact · 9 of 9", true], ["Payments settled", true], ["Reminders sent · yesterday 18:00", true], ["Room provisioned", true]] },
  { id: "c-risk", tab: "Circle · at-risk", type: "Circle", status: "upcoming", name: "Anxiety & calm circle · gathering 7", prac: "Nadia Rahman", pid: "p-nadia", pCol: "#007038",
    when: "Today · 20:30 Europe/London", opTz: "20:30 London", amount: "£15 / member · monthly", context: "Gathering 7 of an ongoing circle · weekly cadence · async space on",
    members: [["Ellie M.", "attended 6 of 6", "active"], ["Tom B.", "attended 5 of 6", "active"], ["Dana K.", "attended 4 of 6", "active"], ["Priya K.", "paused since May", "paused"], ["Sam W.", "attended 2 of 3 · joined recently", "active"]],
    readiness: [["Practitioner confirmed", true], ["9 of 12 members expected", true], ["1 payment retry scheduled · tonight", false], ["Reminder sent · 18:00", true], ["Room provisioned", true]] },
  { id: "w-live", tab: "Workshop · live", type: "Workshop", status: "live", name: "Sound bath — deep rest", prac: "Daniel Reyes", pid: "p-daniel", pCol: "#A96127",
    when: "Today · 17:30 Europe/Madrid", opTz: "16:30 London", amount: "18 × £30 · paid", context: null, health: "Degraded — one connection unstable (Mia L., dropped twice)",
    roster: [["Ellie M.", "connected", "paid"], ["Raj P.", "connected", "paid"], ["Mia L.", "dropped", "paid"], ["Tom B.", "waiting", "pending"], ["Dana K.", "not joined", "disputed"]],
    capacity: { booked: 18, cap: 20, wait: 2 }, agenda: ["Arrival + grounding · 10m", "Long-form bath · 45m", "Integration + close · 15m"],
    assets: ["Pre-session worksheet · sent", "Recap + recording · after · recording deletes 28 Jun · per this workshop's window"],
    coFac: "Maya Okonkwo",
    promotions: ["Claim offer sent to Maya T. (first on waitlist) · expires in 24h · paid event — never auto-promoted"] },
  { id: "co-live", tab: "Course · live", type: "Course", status: "live", name: "Foundations of Breath · live call", prac: "Tomás Lind", pid: "p-tomas", pCol: "#0E7490",
    when: "Today · 18:00 Europe/Stockholm", opTz: "17:00 London", amount: "Course · 12 enrolled · settled", context: "Lesson 2.3 · Module 2 of 4 · 'Foundations of Breath' · 17 lessons total",
    roster: [["Ellie M.", "connected", "settled"], ["Raj P.", "connected", "settled"], ["Sofia M.", "connected", "settled"], ["Leo C.", "waiting", "settled"]],
    health: "Healthy — 11 of 12 connected",
    course: {
      perf: [["Completion to date", "64%"], ["Avg watch-through", "81%"], ["Rating", "★ 4.8"], ["Preview → enrol", "22%"]],
      modules: [["Grounding the breath", 5, 96, "done"], ["Foundations of rhythm", 5, 72, "current"], ["The exhale", 4, 0, "ahead"], ["Integration", 3, 0, "ahead"]],
      lessons: [["2.1 · The rhythm explained", "video", "12 min", 12], ["2.2 · Long-form practice", "video", "18 min", 9], ["2.3 · Live call — this session", "live", "60 min", null], ["2.4 · Daily practice", "practice", "10 min", 7], ["2.5 · Notes on pacing", "text", "6 min", 6]],
      dropoff: "Biggest drop: 2.2 long-form practice — 3 of 12 stopped there · worth a nudge",
      cohort: [["Ellie M.", "module 2 · lesson 4", 58, "active today"], ["Raj P.", "module 2 · lesson 3", 52, "active today"], ["Sofia M.", "module 2 · lesson 2", 44, "2d ago"], ["Leo C.", "module 1 · lesson 5", 19, "last active 1w ago"]],
    } },
  { id: "s-done", tab: "1:1 · completed", type: "1:1", status: "completed", name: "1:1 somatic session", prac: "Maya Okonkwo", pid: "p-maya", pCol: "#0F4E29",
    when: "8 Jun · 14:00 Europe/London", opTz: "14:00 London", amount: "£80 · paid", client: { name: "Raj Patel", id: "c-02" }, intake: true, consent: "Signed · 6 Jun, 21:14",
    outcome: { attended: "Client attended", duration: "62m actual · 60m scheduled", recording: "No recording (1:1 default)", reviews: "1 review left · ★★★★★" } },
  { id: "s-noshow", tab: "1:1 · no-show", type: "1:1", status: "noshow", name: "Breathwork for anxiety", prac: "Maya Okonkwo", pid: "p-maya", pCol: "#0F4E29",
    when: "5 Jun · 09:00 Europe/London", opTz: "09:00 London", amount: "£45 · half charged", client: { name: "Dana Kovač", id: "c-03" }, intake: true, consent: "Signed · 1 Jun, 10:02",
    outcome: { attended: "Client didn't join — practitioner waited 15m", charge: "Half charge applied (£22.50) per Maya's policy", payment: "settled", evidence: "Connection log: no join event recorded" } },
  { id: "w-canc", tab: "Workshop · cancelled", type: "Workshop", status: "cancelled", name: "Forest breath walk", prac: "Leo Marsh", pid: "p-leo", pCol: "#B0552F",
    when: "Thu 13 Jun · 10:00 (in person)", opTz: "10:00 London", amount: "10 × £35 · refunded", venue: "The Glasshouse, Bristol · 12 Canon St · 0117 ··· 412",
    outcome: { initiator: "Practitioner (injury)", reason: "Leo can't lead the walk safely this week.", refunds: "10 × £35 refunded in full · £350 total", notified: "10 people notified · 11 Jun, 09:40" } },
];

// ─── state panels ───
function ReadinessPanel({ s, pushToast, onCancel }) {
  const issues = s.readiness.filter(([, ok]) => !ok);
  return (
    <div className="cc-card">
      <div className="cc-card-head"><span className="cc-card-title">Readiness</span>{issues.length ? <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>{issues.length} to settle</span> : <SDPill m={{ ok: ["Ready", "var(--cc-ok)", "var(--cc-accent-soft)"] }} k="ok" />}</div>
      {s.readiness.map(([label, ok]) => (
        <div key={label} className="cc-kv" style={{ padding: "9px 0" }}><span className="cc-kv-k" style={{ display: "flex", alignItems: "center", gap: 8 }}><Dot c={ok ? "var(--cc-ok)" : "var(--cc-warn)"} />{label}</span>{!ok && <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>open</span>}</div>
      ))}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
        <button className="cc-btn sm" onClick={() => pushToast("Message sent to " + s.prac)}><Icon name="messages" size={13} /> Message</button>
        {s.capacity && <button className="cc-btn sm" onClick={() => pushToast("Promoted 1 from waitlist")}>Promote waitlist</button>}
        <button className="cc-btn sm" onClick={() => pushToast("Reschedule opens the slot picker")}>Reschedule</button>
        <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={onCancel}><Icon name="close" size={13} /> Cancel with care</button>
      </div>
    </div>
  );
}
function LivePanel({ s, pushToast, onConfirm }) {
  return (
    <div className="cc-card">
      <div className="cc-card-head"><span className="cc-card-title">Live control</span><SDPill m={{ h: s.health.startsWith("Healthy") ? ["Healthy", "var(--cc-ok)", "var(--cc-accent-soft)"] : ["Degraded", "var(--cc-amber)", "var(--cc-amber-soft)"] }} k="h" /></div>
      <div className="cc-live-health" style={{ marginTop: 0 }}>{s.health} <SDSample /></div>
      <div style={{ marginTop: 12 }}>
        {(s.roster || []).map(([name, state]) => (
          <div key={name} className="cc-kv" style={{ padding: "8px 0" }}><span className="cc-kv-k" style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--cc-text-2)" }}><Dot c={state === "connected" ? "var(--cc-ok)" : state === "waiting" ? "var(--cc-warn)" : "var(--cc-amber)"} />{name}</span><span style={{ fontSize: 11.5, color: "var(--cc-text-3)" }}>{state}</span></div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 12, paddingTop: 11, borderTop: "1px solid var(--cc-border)" }}>
        <button className="cc-btn ghost sm" onClick={() => pushToast("Observing room (view-only) — logged")}>Observe</button>
        <button className="cc-btn ghost sm" onClick={() => pushToast("Message sent to " + s.prac)}>Message practitioner</button>
        <button className="cc-btn ghost sm" onClick={() => pushToast("Device-check + rejoin link sent")}>Help participant</button>
        <button className="cc-btn ghost sm" onClick={() => onConfirm("resched")}>Reschedule on behalf</button>
        <button className="cc-btn ghost sm" onClick={() => onConfirm("waive")}>Waive charge</button>
        <button className="cc-btn ghost sm" style={{ color: "var(--cc-amber)" }} onClick={() => onConfirm("end")}>End session</button>
        <button className="cc-btn ghost sm" style={{ color: "var(--cc-amber)" }} onClick={() => onConfirm("remove")}>Remove participant</button>
      </div>
    </div>
  );
}
function OutcomePanel({ s, pushToast }) {
  const o = s.outcome;
  return (
    <div className="cc-card">
      <div className="cc-card-head"><span className="cc-card-title">Outcome</span><SDPill m={SD_STATUS} k={s.status} /></div>
      {s.status === "completed" && [["Attendance", o.attended], ["Duration", o.duration], ["Recording", o.recording], ["Reviews", o.reviews]].map(([k, v]) => <div key={k} className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ fontSize: 12.5, maxWidth: 200, textAlign: "right" }}>{v}</span></div>)}
      {s.status === "noshow" && (<>
        {[["What happened", o.attended], ["Charge", o.charge], ["Evidence", o.evidence]].map(([k, v]) => <div key={k} className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ fontSize: 12.5, maxWidth: 200, textAlign: "right" }}>{v}</span></div>)}
        <button className="cc-btn sm" style={{ marginTop: 10 }} onClick={() => pushToast("Dispute opened — connection log attached · audited")}>Client disputes this?</button>
      </>)}
      {s.status === "cancelled" && [["Cancelled by", o.initiator], ["Reason", o.reason], ["Refunds", o.refunds], ["Notified", o.notified]].map(([k, v]) => <div key={k} className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ fontSize: 12.5, maxWidth: 210, textAlign: "right" }}>{v}</span></div>)}
    </div>
  );
}

// ─── type-shaped body ───
function TypeBody({ s, onNavigate }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {s.context && <div className="cc-care" style={{ marginBottom: 0 }}><Icon name="content" size={15} />{s.context}{(s.type === "Journey" || s.type === "Course") && <button className="cc-reflink" style={{ marginLeft: "auto" }} onClick={() => onNavigate("content/all")}>Open in Content <Icon name="arrowRight" size={12} /></button>}</div>}

      {s.type === "1:1" && (
        <div className="cc-card-grid-2">
          <div className="cc-card">
            <div className="cc-card-head"><span className="cc-card-title">Client</span><button className="cc-reflink" onClick={() => onNavigate("client/" + s.client.id)}>Client 360 <Icon name="arrowRight" size={12} /></button></div>
            <div className="cc-cellname"><Avatar name={s.client.name} colour="#0E7490" size={34} /><div><div className="cc-cellname-name">{s.client.name}</div><div className="cc-cellname-sub">8th session together · rebooks roughly every 2 weeks</div></div></div>
            <div className="cc-kv" style={{ marginTop: 10 }}><span className="cc-kv-k">Intake</span><span className="cc-kv-v" style={{ color: "var(--cc-ok)" }}>{s.intake ? "Completed" : "Missing"} · status only</span></div>
            <div className="cc-kv"><span className="cc-kv-k">Consent</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>{s.consent}</span></div>
            <p className="cc-privacy-note" style={{ marginTop: 8 }}>The fact of intake + the signature record — never the form's content.</p>
          </div>
          <div className="cc-card">
            <div className="cc-section-title">Booking</div>
            <div className="cc-kv"><span className="cc-kv-k">Amount</span><span className="cc-kv-v">{s.amount.split("·")[0]}</span></div>
            <div className="cc-kv"><span className="cc-kv-k">Payment</span><SDPill m={PAY} k={s.status === "noshow" ? "settled" : "paid"} /></div>
            <div className="cc-kv"><span className="cc-kv-k">Session notes</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>Practitioner keeps notes · private</span></div>
          </div>
        </div>
      )}

      {s.type === "Workshop" && s.roster && (<>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Roster · {s.capacity.booked} of {s.capacity.cap}</span><span className="cc-listrow-s">{s.capacity.wait} waitlisted</span></div>
          <div className="cc-segment-bar" style={{ marginBottom: 12 }}><span style={{ width: `${(s.capacity.booked / s.capacity.cap) * 100}%`, background: "var(--cc-workshop)" }} /></div>
          {s.roster.map(([name, att, pay]) => (
            <div key={name} className="cc-listrow"><Avatar name={name} colour="#A96127" size={26} /><div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{name}</span></div>{pay === "disputed" ? <button className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)", border: "none", cursor: "pointer" }} title="Opens the case in Financial › Disputes — disputes are handled there, never here" onClick={() => onNavigate("financial/transactions/disputes")}>Disputed →</button> : <SDPill m={PAY} k={pay} />}<span style={{ fontSize: 11.5, color: "var(--cc-text-3)", width: 76, textAlign: "right", display: "inline-flex", alignItems: "center", gap: 6, justifyContent: "flex-end" }}><Dot c={att === "connected" ? "var(--cc-ok)" : att === "waiting" ? "var(--cc-warn)" : "var(--cc-amber)"} />{att}</span></div>
          ))}
          {s.promotions.map((p) => <div key={p} className="cc-sysline"><Icon name="bolt" size={12} /> {p}</div>)}
        </div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Series & after</span><span className="cc-listrow-s">3rd run of a monthly series</span></div>
          <div className="cc-kv"><span className="cc-kv-k">Past runs</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>avg fill 84% · avg rating ★ 4.7</span></div>
          <div className="cc-kv"><span className="cc-kv-k">After this session</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>Recap + recording auto-publish · replay 30 days</span></div>
          <div className="cc-kv"><span className="cc-kv-k">Last run's replays</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>11 of 16 watched the replay</span></div>
        </div>
        <div className="cc-card-grid-2">
          <div className="cc-card"><div className="cc-section-title">Agenda</div>{s.agenda.map((a) => <div key={a} className="cc-kv" style={{ padding: "8px 0" }}><span className="cc-kv-k" style={{ color: "var(--cc-text-2)" }}>{a}</span></div>)}</div>
          <div className="cc-card"><div className="cc-section-title">Assets</div>{s.assets.map((a) => <div key={a} className="cc-kv" style={{ padding: "8px 0" }}><span className="cc-kv-k" style={{ color: "var(--cc-text-2)", display: "flex", gap: 8, alignItems: "center" }}><Icon name="doc" size={13} />{a}</span></div>)}</div>
        </div>
      </>)}

      {s.type === "Circle" && (
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Members · this gathering vs their pattern</span><span className="cc-listrow-s">paused members are never counted as no-shows</span></div>
          {s.members.map(([name, pattern, state]) => (
            <div key={name} className="cc-listrow" style={state === "paused" ? { opacity: .65 } : null}>
              <Avatar name={name} colour="#0E7490" size={26} />
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{name}</span><span className="cc-listrow-s">{pattern}</span></div>
              {state === "paused" ? <span className="cc-pill sm" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>Paused</span> : <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Active</span>}
            </div>
          ))}
          <div className="cc-sysline"><Icon name="messages" size={12} /> Async space on · weekly seeded prompt · replays for members</div>
        </div>
      )}
      {s.type === "Circle" && (
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Circle health · the series</span><span className="cc-listrow-s">last 7 gatherings</span></div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 44 }}>
            {[10, 11, 9, 12, 10, 8, 9].map((n, i) => <div key={i} title={`Gathering ${i + 1}: ${n} of 12`} style={{ flex: 1, height: `${(n / 12) * 100}%`, borderRadius: "3px 3px 0 0", background: i === 6 ? "var(--cc-circle)" : "var(--cc-circle-soft)" }} />)}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: "var(--cc-text-3)" }}><span>avg attendance 81% · softening slightly</span><span>tonight expected 9 of 12</span></div>
          <div className="cc-kv" style={{ marginTop: 10 }}><span className="cc-kv-k">Membership this month</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>+2 joined · 1 paused · 0 left</span></div>
          <div className="cc-kv"><span className="cc-kv-k">Async space</span><span className="cc-kv-v" style={{ fontSize: 12.5 }}>14 posts this week · content member-private</span></div>
        </div>
      )}

      {(s.type === "Journey") && (<>
        {s.arc && (
          <div className="cc-card">
            <div className="cc-card-head"><span className="cc-card-title">The arc · week {s.arc.week} of {s.arc.of}</span><span className="cc-listrow-s">{s.arc.phases.find((p) => s.arc.week >= p[1] && s.arc.week <= p[2])[0]}</span></div>
            <div style={{ display: "flex", gap: 4, alignItems: "flex-end" }}>
              {Array.from({ length: s.arc.of }).map((_, i) => {
                const w = i + 1; const cur = w === s.arc.week; const past = w < s.arc.week;
                const edge = s.arc.phases.some((p) => p[1] === w);
                return <div key={i} title={`Week ${w}`} style={{ flex: 1, height: cur ? 22 : 14, borderRadius: 4, background: cur ? "var(--cc-journey)" : past ? "var(--cc-journey-soft)" : "var(--cc-surface-3)", borderLeft: edge && i > 0 ? "2px solid var(--cc-border-2)" : "none" }} />;
              })}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 7 }}>{s.arc.phases.map(([n]) => <span key={n} style={{ fontSize: 10.5, color: "var(--cc-text-4)", fontStyle: "italic" }}>{n}</span>)}</div>
          </div>
        )}
        {s.weekElements && (
          <div className="cc-card" style={{ padding: 0 }}>
            <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="content" size={16} color="var(--cc-journey)" /><span className="cc-rsection-title">This week's elements</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>this session is one of them</span></div>
            {s.weekElements.map(([kind, title, sub, done]) => {
              const isThis = /this session/.test(title);
              return (
                <div key={title} className="cc-listrow" style={{ padding: "10px 16px", background: isThis ? "var(--cc-journey-soft)" : "transparent" }}>
                  <Dot c={done ? "var(--cc-ok)" : isThis ? "var(--cc-journey)" : "var(--cc-text-4)"} />
                  <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: isThis ? 700 : 500 }}>{title}</span><span className="cc-listrow-s">{sub}</span></div>
                  <span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{kind}</span>
                </div>
              );
            })}
            <p className="cc-privacy-note" style={{ padding: "10px 16px", margin: 0 }}>Journal + checkpoint responses are private to each participant — completion counts only.</p>
          </div>
        )}
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Cohort · where each person is</span><span className="cc-listrow-s">9 participants</span></div>
          {s.cohort.map(([name, stage, pct]) => (
            <div key={name} className="cc-listrow"><Avatar name={name} colour="#462E8A" size={26} /><div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{name}</span><span className="cc-listrow-s">{stage}</span></div><div className="cc-segment-bar" style={{ width: 70, marginBottom: 0 }}><span style={{ width: `${pct || 50}%`, background: /catching/.test(stage) ? "var(--cc-warn)" : "var(--cc-journey)" }} /></div></div>
          ))}
        </div>
      </>)}

      {s.type === "Course" && s.course && (<>
        <div className="cc-statband" style={{ gridTemplateColumns: "repeat(4,1fr)", marginBottom: 0 }}>
          {s.course.perf.map(([l, v]) => <div key={l} className="cc-stat"><div className="cc-stat-label">{l}</div><div className="cc-stat-val" style={{ fontSize: 20 }}>{v}</div></div>)}
        </div>
        <div className="cc-card" style={{ padding: 0 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="content" size={16} color="var(--cc-course)" /><span className="cc-rsection-title">Curriculum · where the cohort is</span><button className="cc-reflink" style={{ marginLeft: "auto" }} onClick={() => onNavigate("content/all")}>Course home in Content <Icon name="arrowRight" size={12} /></button></div>
          {s.course.modules.map(([title, lessons, pct, state], i) => (
            <div key={title} className="cc-listrow" style={{ padding: "10px 16px", background: state === "current" ? "var(--cc-course-soft)" : "transparent", opacity: state === "ahead" ? .6 : 1 }}>
              <Dot c={state === "done" ? "var(--cc-ok)" : state === "current" ? "var(--cc-course)" : "var(--cc-text-4)"} />
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: state === "current" ? 700 : 500 }}>Module {i + 1} · {title}</span><span className="cc-listrow-s">{lessons} lessons{state === "current" ? " · this call lives here" : ""}</span></div>
              {state !== "ahead" && <div className="cc-segment-bar" style={{ width: 70, marginBottom: 0 }}><span style={{ width: `${pct}%`, background: "var(--cc-course)" }} /></div>}
              <span style={{ fontSize: 11, color: "var(--cc-text-3)", width: 36, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{state === "ahead" ? "—" : pct + "%"}</span>
            </div>
          ))}
        </div>
        <div className="cc-card" style={{ padding: 0 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="trend" size={16} color="var(--cc-course)" /><span className="cc-rsection-title">Module 2 · lesson engagement</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>of 12 enrolled</span></div>
          {s.course.lessons.map(([title, kind, dur, done]) => {
            const isThis = /this session/.test(title);
            return (
              <div key={title} className="cc-listrow" style={{ padding: "10px 16px", background: isThis ? "var(--cc-course-soft)" : "transparent" }}>
                <Dot c={isThis ? "var(--cc-course)" : done >= 10 ? "var(--cc-ok)" : done >= 8 ? "var(--cc-warn)" : "var(--cc-amber)"} />
                <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: isThis ? 700 : 500 }}>{title}</span><span className="cc-listrow-s">{dur}</span></div>
                <span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{kind}</span>
                {done != null && <div className="cc-segment-bar" style={{ width: 60, marginBottom: 0, marginLeft: 10 }}><span style={{ width: `${(done / 12) * 100}%`, background: "var(--cc-course)" }} /></div>}
                <span style={{ fontSize: 11, color: "var(--cc-text-3)", width: 40, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{done != null ? `${done}/12` : "now"}</span>
              </div>
            );
          })}
          <div className="cc-sysline" style={{ padding: "10px 16px" }}><Icon name="alert" size={12} /> {s.course.dropoff}</div>
        </div>
        <div className="cc-card-grid-2">
          <div className="cc-card">
            <div className="cc-card-head"><span className="cc-card-title">Enrolees · course position</span></div>
            {s.course.cohort.map(([name, pos, pct, last]) => (
              <div key={name} className="cc-listrow"><Avatar name={name} colour="#0E7490" size={26} /><div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{name}</span><span className="cc-listrow-s">{pos} · {last}</span></div><div className="cc-segment-bar" style={{ width: 64, marginBottom: 0 }}><span style={{ width: `${pct}%`, background: pct < 30 ? "var(--cc-warn)" : "var(--cc-course)" }} /></div><span style={{ fontSize: 11, color: "var(--cc-text-3)", width: 34, textAlign: "right" }}>{pct}%</span></div>
            ))}
          </div>
          <div className="cc-card">
            <div className="cc-card-head"><span className="cc-card-title">On this call</span><span className="cc-listrow-s">11 of 12</span></div>
            {s.roster.map(([name, att]) => (
              <div key={name} className="cc-listrow"><Avatar name={name} colour="#0E7490" size={26} /><div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{name}</span></div><span style={{ fontSize: 11.5, color: "var(--cc-text-3)", display: "inline-flex", alignItems: "center", gap: 6 }}><Dot c={att === "connected" ? "var(--cc-ok)" : "var(--cc-warn)"} />{att}</span></div>
            ))}
          </div>
        </div>
      </>)}
    </div>
  );
}

// ─── lifecycle timeline (quiet horizontal strip) ───
const TIMELINE_BY_STATUS = {
  upcoming:  [["Booked", "6 Jun", 1], ["Confirmed", "9 Jun", 1], ["Reminded", "yesterday 18:00", 1], ["Joins", "at start", 0], ["Ends", "—", 0], ["Recording", "after", 0], ["Settled", "T+24h", 0]],
  live:      [["Booked", "4 Jun", 1], ["Confirmed", "7 Jun", 1], ["Reminded", "today 16:30", 1], ["Joined", "live now", 1], ["Ends", "in ~35m", 0], ["Recording", "after", 0], ["Settled", "T+24h", 0]],
  completed: [["Booked", "2 Jun", 1], ["Confirmed", "4 Jun", 1], ["Reminded", "8 Jun 13:00", 1], ["Joined", "14:00 both", 1], ["Ended", "15:02", 1], ["Recording", "n/a · 1:1", 1], ["Settled", "9 Jun", 1]],
  noshow:    [["Booked", "1 Jun", 1], ["Confirmed", "3 Jun", 1], ["Reminded", "5 Jun 08:00", 1], ["Host joined", "09:00", 1], ["Client no-show", "waited 15m", 2], ["Ended", "09:16", 1], ["Half charge", "settled", 1]],
  cancelled: [["Booked", "5 Jun", 1], ["Confirmed", "9 Jun", 1], ["Reminded", "—", 0], ["Cancelled", "11 Jun", 2], ["Refunded", "£350 · 10 people", 1], ["Closed", "11 Jun", 1]],
};
function SessionTimeline({ s }) {
  const steps = TIMELINE_BY_STATUS[s.status] || TIMELINE_BY_STATUS.upcoming;
  return (
    <div className="cc-card cc-tline-card">
      <div className="cc-card-head" style={{ marginBottom: 14 }}><span className="cc-card-title">Lifecycle</span><span className="cc-listrow-s">booked → confirmed → reminded → joined → ended → recording → settled</span></div>
      <div className="cc-tline">
        {steps.map(([label, when, state], i) => (
          <div key={label} className={"cc-tline-step s" + state}>
            {i > 0 && <span className={"cc-tline-bar" + (state >= 1 && steps[i - 1][2] >= 1 ? " on" : "")} />}
            <span className="cc-tline-dot">{state === 1 ? <Icon name="check" size={10} /> : state === 2 ? <Icon name="alert" size={10} /> : null}</span>
            <span className="cc-tline-label">{label}</span>
            <span className="cc-tline-when">{when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SessionDetail({ id, onNavigate, pushToast }) {  const [cur, setCur] = useState(SAMPLES.find((x) => x.id === id) ? id : "w-live");
  const [confirm, setConfirm] = useState(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const s = SAMPLES.find((x) => x.id === cur);

  return (
    <div className="cc-page cc-rise">
      <PageHead crumbs={[{ label: "Delivery" }, { label: "Sessions", route: "sessions/overview" }, { label: s.name }]} onNavigate={onNavigate}
        title={s.name} subtitle={<span style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><SDPill m={SD_TYPE} k={s.type} /><SDPill m={SD_STATUS} k={s.status} /><SDSample /></span>}
        actions={<button className="cc-btn sm" onClick={() => onNavigate("sessions/all")}><Icon name="arrowRight" size={14} style={{ transform: "rotate(180deg)" }} /> All sessions</button>} />

      {/* identity strip */}
      <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 16, padding: "13px 16px" }}>
        <button className="cc-reflink" style={{ display: "inline-flex", alignItems: "center", gap: 9, fontSize: 13 }} onClick={() => onNavigate("prac/" + s.pid)}>
          <Avatar name={s.prac} colour={s.pCol} size={30} /><b style={{ color: "var(--cc-text)", fontWeight: 600 }}>{s.prac}</b><Icon name="arrowRight" size={12} />
        </button>
        {s.coFac && <span className="cc-listrow-s" title="Co-facilitated — nudges and confirmations address the lead">with {s.coFac} · <b style={{ fontWeight: 600, color: "var(--cc-text-2)" }}>{s.prac.split(" ")[0]} leads</b></span>}
        <span className="cc-prof-meta" style={{ gap: 8 }}><Icon name="clock" size={13} /> {s.when} <span className="sep" /> {s.opTz} (you)</span>
        {s.venue && <span className="cc-prof-meta" style={{ gap: 8 }}><Icon name="shield" size={13} /> {s.venue}</span>}
        <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "var(--cc-text-2)", fontVariantNumeric: "tabular-nums" }}>{s.amount}<button className="cc-reflink" onClick={() => onNavigate("financial/revenue")}>Financial <Icon name="arrowRight" size={12} /></button></span>
      </div>

      {/* lifecycle timeline */}
      <SessionTimeline s={s} />

      <div className="cc-prof-side" style={{ gridTemplateColumns: "minmax(0,1fr) 340px" }}>
        <TypeBody s={s} onNavigate={onNavigate} />
        <div>
          {s.status === "upcoming" && <ReadinessPanel s={s} pushToast={pushToast} onCancel={() => setCancelOpen(true)} />}
          {s.status === "live" && <LivePanel s={s} pushToast={pushToast} onConfirm={(k) => setConfirm(k)} />}
          {(s.status === "completed" || s.status === "cancelled" || s.status === "noshow") && <OutcomePanel s={s} pushToast={pushToast} />}
        </div>
      </div>

      {confirm && (() => {
        const C = {
          end: { icon: "close", danger: true, title: `End ${s.name} now?`, body: "Ends the room for everyone immediately. Attendees are notified; refunds follow policy.", label: "End session" },
          remove: { icon: "lock", danger: true, title: `Remove a participant from ${s.name}?`, body: "Force-disconnects them from the live room — a safety action.", label: "Remove participant" },
          resched: { icon: "sessions", danger: false, title: `Reschedule on ${s.prac.split(" ")[0]}'s behalf?`, body: "Moves the booking to a new slot; everyone affected is notified with the reason. Use when the practitioner can't reach their calendar.", label: "Reschedule" },
          waive: { icon: "payout", danger: false, title: "Waive the charge?", body: "The client isn't charged for this occurrence; the practitioner's earning line is adjusted and both are notified.", label: "Waive charge" },
        }[confirm];
        return <ConfirmAudit icon={C.icon} danger={C.danger} title={C.title} body={C.body}
          reasonLabel="Reason (required — this is audited)" reasonMin={10} confirmLabel={C.label}
          onConfirm={() => { pushToast(`${C.label} · audited`); setConfirm(null); }}
          onClose={() => setConfirm(null)} />;
      })()}
      {cancelOpen && <CCSessions.CancelWithCare row={{ name: s.name, when: s.when, people: s.members ? 9 : s.cohort ? 9 : 1, refund: 135, fill: null }} onClose={() => setCancelOpen(false)} pushToast={pushToast} />}

      {/* prototype-only: flip between sample lifecycle records */}
      <div className="cc-statebar"><span className="cc-statebar-label">Sample</span>{SAMPLES.map((x) => <button key={x.id} className={cur === x.id ? "on" : ""} onClick={() => setCur(x.id)}>{x.tab}</button>)}</div>
    </div>
  );
}

// ─── ALL SESSIONS — the browse layer before the detail ───
const SD_MAP = { "1:1": "s-done", Workshop: "w-live", Circle: "c-risk", Journey: "j-up", Course: "co-live" };
const SD_PICK = (type, status) => type === "1:1" ? (status === "noshow" ? "s-noshow" : "s-done") : type === "Workshop" ? (status === "cancelled" ? "w-canc" : "w-live") : SD_MAP[type];
const ALL_ROWS = (() => {
  const seed = [
    ["1:1 somatic session", "1:1", "Maya Okonkwo", "#0F4E29"], ["Breathwork for sleep", "1:1", "Maya Okonkwo", "#0F4E29"],
    ["Sound bath — deep rest", "Workshop", "Daniel Reyes", "#A96127"], ["Cold exposure 101", "Workshop", "Leo Marsh", "#B0552F"],
    ["Anxiety & calm circle", "Circle", "Nadia Rahman", "#007038"], ["Morning breath circle", "Circle", "Jon Park", "#6F5CA7"],
    ["Returning to the Body · checkpoint", "Journey", "Aisha Bello", "#462E8A"], ["Foundations of Breath · live call", "Course", "Tomás Lind", "#0E7490"],
  ];
  const statuses = ["upcoming", "upcoming", "live", "completed", "completed", "cancelled", "upcoming", "completed", "noshow", "upcoming"];
  const days = ["Today 17:00", "Today 19:00", "Today 18:00", "8 Jun 14:00", "7 Jun 09:00", "13 Jun 10:00", "Tomorrow 11:00", "6 Jun 18:00", "5 Jun 09:00", "Fri 18:00"];
  return Array.from({ length: 32 }).map((_, i) => {
    const s = seed[i % seed.length];
    return { id: "r" + i, name: s[0], type: s[1], prac: s[2], pCol: s[3], status: statuses[i % statuses.length], when: days[i % days.length], people: s[1] === "1:1" ? 1 : 8 + (i % 10) };
  });
})();

function AllSessions({ onNavigate, pushToast }) {
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 12;
  const rows = ALL_ROWS.filter((r) => (!q || r.name.toLowerCase().includes(q.toLowerCase()) || r.prac.toLowerCase().includes(q.toLowerCase())) && (!type || r.type === type) && (!status || r.status === status));
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const pageRows = rows.slice((page - 1) * pageSize, page * pageSize);
  return (
    <div className="cc-page cc-rise">
      <PageHead title="All sessions" subtitle={`${ALL_ROWS.length} sessions across the platform · click any to open its detail`}
        crumbs={[{ label: "Delivery" }, { label: "Sessions", route: "sessions/overview" }, { label: "All sessions" }]} onNavigate={onNavigate}
        actions={<button className="cc-btn sm" onClick={() => onNavigate("sessions/overview")}><Icon name="bolt" size={14} /> Sessions Command</button>} />
      <CCPracUI.FilterBar search={q} onSearch={(v) => { setQ(v); setPage(1); }} placeholder="Search session or practitioner…" selects={[
        { key: "type", label: "All types", value: type, onChange: (v) => { setType(v); setPage(1); }, options: Object.keys(SD_TYPE).map((t) => ({ value: t, label: t })) },
        { key: "status", label: "All statuses", value: status, onChange: (v) => { setStatus(v); setPage(1); }, options: Object.keys(SD_STATUS).map((s) => ({ value: s, label: SD_STATUS[s][0] })) },
      ]} />
      <CCPracUI.DataTable rowKey={(r) => r.id} rows={pageRows} onRowClick={(r) => onNavigate("sess/" + SD_PICK(r.type, r.status))} empty={`No sessions match — try clearing filters.`} columns={[
        { key: "name", label: "Session", flex: 2.2, render: (r) => <span style={{ fontWeight: 600, color: "var(--cc-text)" }}>{r.name}</span> },
        { key: "type", label: "Type", w: 110, render: (r) => <SDPill m={SD_TYPE} k={r.type} /> },
        { key: "prac", label: "Practitioner", flex: 1.4, render: (r) => <span className="cc-cellname"><Avatar name={r.prac} colour={r.pCol} size={24} /><span style={{ fontSize: 12.5, color: "var(--cc-text-2)" }}>{r.prac}</span></span> },
        { key: "when", label: "When", w: 120, render: (r) => <span style={{ fontSize: 12.5, color: "var(--cc-text-3)" }}>{r.when}</span> },
        { key: "people", label: "People", w: 80, align: "right", render: (r) => <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.people}</span> },
        { key: "status", label: "Status", w: 110, render: (r) => <SDPill m={SD_STATUS} k={r.status} /> },
      ]} />
      <div className="cc-pager">
        <span className="cc-pager-info">{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, rows.length)} of {rows.length}</span>
        <div style={{ display: "flex", gap: 6 }}>
          <button className="cc-btn ghost sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)} style={{ opacity: page === 1 ? .4 : 1 }}><Icon name="chevron" size={14} style={{ transform: "rotate(180deg)" }} /></button>
          <span className="cc-pager-page">{page} / {pages}</span>
          <button className="cc-btn ghost sm" disabled={page === pages} onClick={() => setPage((p) => p + 1)} style={{ opacity: page === pages ? .4 : 1 }}><Icon name="chevron" size={14} /></button>
        </div>
      </div>
    </div>
  );
}

window.CCSessionDetail = { SessionDetail, AllSessions };
