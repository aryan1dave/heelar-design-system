/* global React, Icon, CCPracUI, CCPracFlows2 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C3 v3 · FLAGS & NOTICES (interaction-complete)
// Notice-and-remedy. Two-pane: grouped queue left, case right.
// Enforcement is disabled by the UI itself until the ladder completes.
// Never called "Moderation".
// ════════════════════════════════════════════════════════════════
const { useState, useMemo, useEffect } = React;
const { PageHead, Avatar } = CCPracUI;

const FQ_TYPE = { Workshop: ["var(--cc-workshop)", "var(--cc-workshop-soft)"], Blog: ["var(--cc-journey)", "var(--cc-journey-soft)"], Course: ["var(--cc-course)", "var(--cc-course-soft)"], Audio: ["var(--cc-circle)", "var(--cc-circle-soft)"], Circle: ["var(--cc-circle)", "var(--cc-circle-soft)"], Message: ["var(--cc-text-3)", "var(--cc-surface-3)"], Post: ["var(--cc-circle)", "var(--cc-circle-soft)"] };
const GROUPS = [["action", "Action available"], ["enforced", "Enforced — restorable"], ["disputed", "Disputed — review"], ["remedied", "Remedied — verify"], ["validate", "Awaiting validation"], ["notice", "In notice"]];
const GLABEL = Object.fromEntries(GROUPS);

const SEED = [
  { id: "f-nc", group: "action", chip: ["Non-compliant", "strong"], type: "Workshop", item: "Forest breath walk", prac: "Noor S.", col: "#B0552F", source: "Community", reason: "Misleading claims", term: "Community guideline 4.2 — claims of medical cure", note: "Description says the walk 'cures anxiety in one morning'.", received: "21 May", aging: false,
    subjectDesc: "A guided breath walk that cures anxiety in one morning — leave lighter, guaranteed.",
    ladder: [{ n: 1, issued: "22 May", deadline: "29 May", out: "passed silent" }, { n: 2, issued: "29 May", deadline: "3 Jun", out: "passed silent" }, { n: 3, issued: "3 Jun", deadline: "6 Jun", out: "passed silent" }],
    activity: [["Notice 3 delivered · Studio + email", "3 Jun"], ["No practitioner activity since", "—"]],
    standing: { prac: "Noor S.", count: 3, pattern: true } },
  { id: "f-disp", group: "disputed", chip: ["Disputed", ""], type: "Audio", item: "Ocean breath", prac: "Aaron T.", col: "#A96127", source: "Platform", reason: "Rights / licensing", term: "Original-work warranty — Terms 6.1", note: "Backing track may be a licensed recording.", received: "4 Jun", aging: false,
    subjectDesc: "A 14-minute guided breath over recorded ocean swell.",
    ladder: [{ n: 1, issued: "5 Jun", deadline: "12 Jun", out: "disputed — timer paused" }],
    activity: [["Viewed the notice", "5 Jun"], ["Responded with a dispute", "6 Jun"]],
    dispute: { text: "The swell recording is mine — taped at Whitstable last March. I've attached the original field recording and my licence note for the wind chimes.", when: "6 Jun" },
    standing: { prac: "Aaron T.", count: 1 } },
  { id: "f-rem", group: "remedied", chip: ["Remedied?", ""], type: "Course", item: "Foundations of Breath", prac: "Maya R.", col: "#0F4E29", source: "Community", reason: "Misleading claims", term: "Community guideline 4.2 — claims of medical cure", note: "Course description promises to 'fix insomnia for good'.", received: "6 Jun", aging: false,
    subjectDesc: "Four modules of breath fundamentals.",
    ladder: [{ n: 1, issued: "6 Jun", deadline: "13 Jun", out: "remedied · 9 Jun" }],
    activity: [["Viewed the notice", "6 Jun"], ["Edited the offering", "9 Jun"], ["Pressed 'I've remedied this'", "9 Jun"]],
    remedy: { before: ["Four modules of breath fundamentals — ", "guaranteed to fix your insomnia for good", "."], after: ["Four modules of breath fundamentals — ", "supports steadier sleep; most learners report easier nights", "."] },
    standing: { prac: "Maya R.", count: 0 } },
  { id: "f-val1", group: "validate", chip: ["Awaiting validation", ""], type: "Message", item: "Direct message — session follow-up", prac: "Jon Park", col: "#6F5CA7", source: "Community", reason: "Inappropriate conduct", term: "— cite a term at validation", note: "Client felt pressured to book a paid package.", received: "2d ago", aging: true,
    excerpt: [["Client", "Thanks again for today."], ["Jon", "It was a strong session — you did the work."], ["Client", "I feel lighter, honestly."], ["Jon", "That's the work taking hold. I'd lock in the 10-session package tonight — the price changes Friday and I'd hate for you to miss it.", true], ["Client", "Oh — I didn't realise it was time-limited…"], ["Jon", "Only for committed clients. Shall I reserve it?"], ["Client", "Let me think about it."]],
    standing: { prac: "Jon Park", count: 0 } },
  { id: "f-val2", group: "validate", chip: ["Awaiting validation", ""], type: "Audio", item: "Morning grounding", prac: "Nadia Rahman", col: "#007038", source: "Community", reason: "Other", term: "—", note: "I just don't like her vibe.", received: "today", aging: false, frivolous: true,
    subjectDesc: "A 9-minute morning grounding practice.",
    standing: { prac: "Nadia Rahman", count: 0 } },
  { id: "f-n1", group: "notice", chip: ["Notice 1 · 5d left", ""], type: "Blog", item: "The myth of the morning person", prac: "Maya R.", col: "#0F4E29", source: "Community", reason: "Misleading claims", term: "Community guideline 4.3 — no medical advice", note: "Suggests stopping prescribed sleep medication.", received: "8 Jun", aging: false,
    subjectDesc: "On chronotypes, and why 5am isn't a virtue.",
    ladder: [{ n: 1, issued: "9 Jun", deadline: "16 Jun", out: "active", countdown: "5d 2h left" }],
    activity: [["Viewed the notice", "today"]],
    standing: { prac: "Maya R.", count: 0 } },
  { id: "f-n2", group: "notice", chip: ["Notice 2 · 3d left", ""], type: "Blog", item: "A practitioner's winter", prac: "Leila H.", col: "#462E8A", source: "Platform", reason: "Quality", term: "Listing accuracy — Terms 5.1", note: "Embedded audio link has been dead for two weeks.", received: "1 Jun", aging: false,
    subjectDesc: "A seasonal essay with a companion audio.",
    ladder: [{ n: 1, issued: "2 Jun", deadline: "9 Jun", out: "passed silent" }, { n: 2, issued: "9 Jun", deadline: "14 Jun", out: "active", countdown: "3d 9h left" }],
    activity: [["Viewed Notice 2", "yesterday"]],
    standing: { prac: "Leila H.", count: 1 } },
  { id: "f-n3", group: "notice", chip: ["Notice 3 · 1d left", "amber"], type: "Circle", item: "Sunday stillness", prac: "Jon Park", col: "#6F5CA7", source: "Community", reason: "Misleading claims", term: "Community guideline 4.2 — claims of medical cure", note: "Circle description promises 'guaranteed calm'.", received: "26 May", aging: false,
    subjectDesc: "A weekly stillness circle — guaranteed calm by week three.",
    ladder: [{ n: 1, issued: "27 May", deadline: "3 Jun", out: "passed silent" }, { n: 2, issued: "3 Jun", deadline: "8 Jun", out: "passed silent" }, { n: 3, issued: "8 Jun", deadline: "11 Jun", out: "active", countdown: "1d 4h left" }],
    activity: [["Viewed Notice 2", "8 Jun"], ["Edited the offering — verify prompted", "9 Jun"]],
    standing: { prac: "Jon Park", count: 2 } },
];
const T4_CASE = { id: "f-t4", group: "action", chip: ["Interim restricted", "strong"], type: "Post", item: "Community post — shared address", prac: "(member) D. K.", col: "#462E8A", source: "Community", reason: "Doxxing — personal information", term: "Tier-4 list — imminent-harm class", note: "Post shares another member's home address.", received: "today 09:12", aging: false, tier4: true,
  subjectDesc: "(post withheld here — contains the personal information itself)",
  activity: [["Interim restriction applied", "09:20"], ["Subject notified · fast-track opened", "09:21"]],
  standing: { prac: "(member) D. K.", count: 0 } };
const RESOLVED = Array.from({ length: 12 }).map((_, i) => ({
  id: "f-r" + i, closed: true, type: ["Blog", "Audio", "Workshop", "Course"][i % 4],
  item: ["Writing the wound", "Soft landing — after work", "Cold exposure 101", "The Listening Body", "Grief circle", "Evening wind-down", "On grief", "Rain on leaves", "Stretch & still", "Roots & Rhythm", "Small rituals", "Walking meditation"][i],
  prac: ["Leila H.", "Maya R.", "Noor S.", "Aaron T."][i % 4], col: ["#462E8A", "#0F4E29", "#B0552F", "#A96127"][i % 4],
  chip: [i % 4 === 3 ? "Dismissed" : "Resolved", ""], source: i % 3 ? "Community" : "Platform",
  resolvedLine: i % 4 === 3 ? "Dismissed with kindness · reporter thanked · nothing on any record" : "Remedied at Notice " + (1 + i % 2) + " · verified · on the 12-month ledger",
}));

const FThumb = ({ c }) => { const [t, s] = FQ_TYPE[c.type]; return <span className="cc-cthumb" style={{ width: 34, height: 34, fontSize: 13, background: s, color: t }}>{c.item[0]}</span>; };
const Chip = ({ c }) => <span className="cc-pill sm" style={c.chip[1] === "strong" ? { background: "var(--cc-amber)", color: "#fff" } : c.chip[1] === "amber" ? { background: "var(--cc-amber-soft)", color: "var(--cc-amber)" } : { background: "var(--cc-surface-3)", color: "var(--cc-text-2)" }}>{c.chip[0]}</span>;
const FKV = ({ k, v }) => <div className="cc-kv" style={{ padding: "8px 0" }}><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ fontSize: 12.5, maxWidth: 320, textAlign: "right" }}>{v}</span></div>;

// ─── drawers ───
function FDrawer({ title, sub, foot, children, onClose, danger }) {
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 430 }}>
        <div className="cc-drawer-head"><div><h2>{title}</h2><p>{sub}</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button></div>
        <div className="cc-drawer-body">{children}</div>
        <div className="cc-drawer-foot">{foot}</div>
      </div>
    </div>
  );
}
function ComposerDrawer({ c, onClose, onSend, edit }) {
  const [remedy, setRemedy] = useState("Revise the flagged wording so it describes the experience without promising an outcome.");
  const [days, setDays] = useState(7);
  return (
    <FDrawer title={edit ? `Edit the live notice · ${c.item}` : "Validate & send Notice 1"} sub={edit ? `Amends what ${c.prac} sees — re-delivered to Studio + email, change logged` : `Auto-composed · tone locked respectful · ${c.prac} receives it in Studio + email`} onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" onClick={() => onSend(days)}>{edit ? "Update & re-deliver" : "Send notice"}</button></>}>
      <div className="cc-card" style={{ background: "var(--cc-surface-2)", boxShadow: "none", marginBottom: 14 }}>
        <FKV k="What was flagged" v={c.item} />
        <FKV k="The term" v={c.term} />
        <div className="cc-2fa-label">What would remedy this</div>
        <textarea className="cc-textarea" rows={3} value={remedy} onChange={(e) => setRemedy(e.target.value)} />
      </div>
      <div className="cc-2fa-label" style={{ marginTop: 0 }}>Deadline</div>
      <div className="cc-seg2">{[3, 5, 7, 14].map((d) => <button key={d} type="button" className={days === d ? "on" : ""} onClick={() => setDays(d)}>{d} days</button>)}</div>
      <div className="cc-audit-note" style={{ marginTop: 14 }}><Icon name="doc" size={15} />The system delivers, chases and escalates. You'll be needed again when they remedy, respond, or go silent past Notice 3.</div>
    </FDrawer>
  );
}
function DismissDrawer({ c, onClose, onDone }) {
  const [why, setWhy] = useState(null);
  return (
    <FDrawer title="Dismiss with kindness" sub="Frivolous or mistaken — close it gently." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" disabled={!why} style={{ opacity: why ? 1 : .5 }} onClick={onDone}>Dismiss kindly</button></>}>
      <div className="cc-radiogroup">
        {["Not specific enough", "Doesn't breach a term", "Mistaken", "Other"].map((r) => (
          <button key={r} className={"cc-radiocard" + (why === r ? " on" : "")} style={{ padding: "9px 13px" }} onClick={() => setWhy(r)}><span className="cc-radio" /><span className="cc-radiocard-t" style={{ fontSize: 12.5 }}>{r}</span></button>
        ))}
      </div>
      <div className="cc-care" style={{ marginBottom: 0 }}><Icon name="messages" size={15} />The reporter will be thanked; {c.prac.split(" ")[0].replace(/\(.*\)/, "")} is never contacted. Nothing lands on any record.</div>
    </FDrawer>
  );
}
function NoteModal({ title, body, cta, danger, onClose, onDone }) {
  const [note, setNote] = useState("");
  return (
    <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-modal">
        <div className="cc-modal-head"><div className="cc-modal-icon" style={danger ? null : { background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name={danger ? "alert" : "check"} size={18} /></div><div><h2>{title}</h2><p>{body}</p></div></div>
        <div className="cc-modal-body"><div className="cc-2fa-label" style={{ marginTop: 0 }}>Note</div><textarea className="cc-textarea" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="For the case record — and their notice, where relevant." /></div>
        <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className={"cc-btn " + (danger ? "danger" : "primary")} onClick={onDone}>{cta}</button></div>
      </div>
    </div>
  );
}
function EnforceDrawer({ c, kind, onClose, onDone }) {
  const [reason, setReason] = useState("");
  const ok = reason.trim().length >= 10;
  return (
    <FDrawer title={`${kind === "restrict" ? "Restrict" : "Unpublish"} “${c.item}”`} sub="The ladder is exhausted — this is the third human gate." onClose={onClose} danger
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn danger" disabled={!ok} style={{ opacity: ok ? 1 : .5 }} onClick={() => onDone(reason)}>Confirm — audited</button></>}>
      <div className="cc-care" style={{ marginBottom: 14 }}><Icon name="alert" size={15} />{kind === "restrict" ? "Restricted: hidden from feeds and search · existing participants keep access · new purchases blocked, gently." : "Unpublished: gone from discovery · woven containers show it as unavailable · purchasers keep access."}</div>
      <div className="cc-2fa-label" style={{ marginTop: 0 }}>Reason (required — shared with {c.prac})</div>
      <textarea className="cc-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
      <div className="cc-char" style={{ color: ok ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{ok ? `${reason.length} characters` : `${10 - reason.trim().length} more needed`}</div>
      <div className="cc-audit-note" style={{ marginTop: 12 }}><Icon name="doc" size={15} />Audited · {c.prac} notified · appeal stays open · remediation at any point → restore.</div>
    </FDrawer>
  );
}

// ─── case sections ───
function SubjectCtx({ c }) {
  const [t, s] = FQ_TYPE[c.type];
  if (c.excerpt) return (
    <div className="cc-card">
      <div className="cc-card-head"><span className="cc-card-title">Reported exchange</span><span className="cc-listrow-s">as the app shows it</span></div>
      {c.excerpt.map(([who, text, hot], i) => (
        <div key={i} className="cc-listrow" style={{ background: hot ? "var(--cc-amber-soft)" : "transparent", borderRadius: 8, padding: "7px 10px" }}>
          <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontSize: 12 }}>{who}</span><span className="cc-listrow-s" style={{ fontSize: 12, color: "var(--cc-text-2)" }}>{text}</span></div>
        </div>
      ))}
      <p className="cc-privacy-note" style={{ margin: "10px 0 0" }}>Context shown: 7 messages around the report — the rest stays private. Private wellbeing content never appears here.</p>
    </div>
  );
  return (
    <div className="cc-card" style={{ display: "flex", gap: 13, alignItems: "flex-start" }}>
      <span className="cc-cthumb" style={{ width: 52, height: 52, fontSize: 20, background: s, color: t }}>{c.item[0]}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="cc-listrow-t" style={{ fontSize: 13.5 }}>{c.item} <span className="cc-sesschip" style={{ background: s, color: t, marginLeft: 6 }}>{c.type}</span></div>
        <div className="cc-listrow-s" style={{ marginTop: 2 }}>{c.prac}</div>
        {c.subjectDesc && <div className="cc-cred-note" style={{ marginTop: 9, fontStyle: "italic" }}>“{c.subjectDesc}”</div>}
      </div>
    </div>
  );
}
function LadderRail({ c }) {
  if (!c.ladder) return null;
  const cur = c.ladder.find((r) => r.out === "active");
  return (
    <div className="cc-card">
      <div className="cc-card-head"><span className="cc-card-title">The ladder</span>{cur && <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>{cur.countdown}</span>}</div>
      <div className="cc-stagebar" style={{ border: "none", padding: "2px 0", marginBottom: 4 }}>
        {[1, 2, 3].map((n, i) => {
          const r = c.ladder.find((x) => x.n === n);
          const done = r && r.out !== "active"; const active = r && r.out === "active";
          return (
            <React.Fragment key={n}>
              <div className="cc-stage" style={{ opacity: r ? 1 : .4 }}>
                <span className={"cc-stage-dot" + (done ? " done" : active ? " active" : "")}>{done ? <Icon name="check" size={12} /> : n}</span>
                <span className={"cc-stage-label" + (active ? " active" : done ? " done" : "")} style={{ fontSize: 11.5 }}>{r ? `Notice ${n} — issued ${r.issued}` : `Notice ${n}`}</span>
              </div>
              {i < 2 && <span className={"cc-stage-line" + (done ? " done" : "")} />}
            </React.Fragment>
          );
        })}
      </div>
      {c.ladder.map((r) => <div key={r.n} className="cc-sysline" style={{ display: "flex" }}><Icon name="clock" size={12} /> Notice {r.n} — issued {r.issued} · deadline {r.deadline} · delivered ✓ Studio + email · {r.out}</div>)}
      {(c.activity || []).map(([t, d], i) => <div key={i} className="cc-sysline" style={{ display: "flex", color: "var(--cc-text-3)" }}><Icon name="user" size={12} /> {t} · {d}</div>)}
    </div>
  );
}
function T4Track({ c }) {
  return (
    <div className="cc-card">
      <div className="cc-card-head"><span className="cc-card-title">Fast-track · 72h</span><span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>41h remaining</span></div>
      <div className="cc-stagebar" style={{ border: "none", padding: "2px 0", marginBottom: 4 }}>
        {["Interim", "Review", "Resolve / restore"].map((s, i) => (
          <React.Fragment key={s}>
            <div className="cc-stage"><span className={"cc-stage-dot" + (i === 0 ? " done" : i === 1 ? " active" : "")}>{i === 0 ? <Icon name="check" size={12} /> : i + 1}</span><span className={"cc-stage-label" + (i === 1 ? " active" : i === 0 ? " done" : "")} style={{ fontSize: 11.5 }}>{s}</span></div>
            {i < 2 && <span className={"cc-stage-line" + (i === 0 ? " done" : "")} />}
          </React.Fragment>
        ))}
      </div>
      {(c.activity || []).map(([t, d], i) => <div key={i} className="cc-sysline" style={{ display: "flex" }}><Icon name="bolt" size={12} /> {t} · {d}</div>)}
    </div>
  );
}

// ─── main ───
function FlagsRoom({ onNavigate, pushToast, ContentTabs }) {
  const [mode, setMode] = useState("populated"); // populated | clear | tier4
  const [pillOpen, setPillOpen] = useState(false);
  const [cases, setCases] = useState(SEED);
  const [standing, setStanding] = useState(() => Object.fromEntries(SEED.concat(T4_CASE).map((c) => [c.standing.prac, c.standing])));
  const [activeId, setActiveId] = useState("f-nc");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [showClosed, setShowClosed] = useState(false);
  const [drawer, setDrawer] = useState(null); // {kind, c}
  const [notes, setNotes] = useState({ "f-nc": [{ who: "Niki", text: "Tried calling Noor — she's usually responsive. Something may be up; support first if she surfaces.", when: "2d ago" }] });
  const [draft, setDraft] = useState("");
  const [composer, setComposer] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t); }, []);
  useEffect(() => { if (mode === "tier4") setActiveId("f-t4"); if (mode === "populated") setActiveId((a) => a === "f-t4" ? "f-nc" : a); }, [mode]);

  const all = mode === "tier4" ? [T4_CASE, ...cases] : cases;
  const open = mode === "clear" ? [] : all.filter((c) => !c.closed);
  const visible = open.filter((c) => (filter === "all" || c.group === filter) && (!q || (c.item + c.prac + c.reason).toLowerCase().includes(q.toLowerCase())));
  const cs = open.find((c) => c.id === activeId) || visible[0] || null;
  const awaiting = open.filter((c) => ["validate", "disputed", "remedied"].includes(c.group)).length;
  const actionN = open.filter((c) => c.group === "action").length;

  const patch = (id, fn) => setCases((p) => p.map((c) => c.id === id ? fn(c) : c));
  const closeCase = (id, line, chip) => { patch(id, (c) => ({ ...c, closed: true, group: "closed", chip: [chip, ""], resolvedLine: line })); };

  const act = {
    validate: () => setDrawer({ kind: "compose", c: cs }),
    dismiss: () => setDrawer({ kind: "dismiss", c: cs }),
    accept: () => setDrawer({ kind: "accept", c: cs }),
    uphold: () => setDrawer({ kind: "uphold", c: cs }),
    verify: () => { closeCase(cs.id, "Remedied · verified by you · on the 12-month ledger", "Resolved"); pushToast("Verified — resolved. The notice stays on the ledger."); },
    notRemedied: () => setDrawer({ kind: "resume", c: cs }),
    restrict: () => setDrawer({ kind: "restrict", c: cs }),
    unpublish: () => setDrawer({ kind: "unpublish", c: cs }),
    restore: () => { closeCase(cs.id, "Restored after remediation · fully live again", "Resolved"); pushToast("Restored · fully live again · audited"); },
  };

  const stand = cs && standing[cs.standing.prac];

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Flags & notices" subtitle="Notice-and-remedy — the practitioner remedies their own work; enforcement unlocks only at non-compliance"
        crumbs={[{ label: "Content & quality" }, { label: "Content", route: "content/library" }, { label: "Flags & notices" }]} onNavigate={onNavigate} />
      {ContentTabs}

      <div className="cc-statband" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        {[["Open", open.length], ["Awaiting your review", awaiting, awaiting > 0], ["Median time-to-remedy", mode === "clear" ? "—" : "3.2d"], ["Action available", actionN, actionN > 0]].map(([l, v, hot]) => (
          <div key={l} className="cc-stat"><div className="cc-stat-label">{l}</div><div className="cc-stat-val" style={hot ? { color: "var(--cc-amber)" } : null}>{v}</div></div>
        ))}
      </div>

      {loading ? <div>{[0, 1, 2].map((i) => <div key={i} className="cc-skel" style={{ height: 90, borderRadius: 13, marginBottom: 12 }} />)}</div>
        : mode === "clear" ? (
          <div className="cc-wl-empty" style={{ minHeight: 240 }}><div className="ico"><Icon name="check" size={22} /></div><h3>Nothing needs review</h3><p>The community is well. New flags land here for validation.</p></div>
        ) : (
          <div className="cc-health-grid" style={{ gridTemplateColumns: "340px minmax(0,1fr)" }}>
            {/* QUEUE */}
            <div>
              <div className="cc-fsearch" style={{ marginBottom: 8, minWidth: 0 }}><Icon name="search" size={14} color="var(--cc-text-3)" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search cases…" /></div>
              <div className="cc-fpills" style={{ marginBottom: 10 }}>
                {[["all", "All"], ["validate", "Validation"], ["notice", "In notice"], ["action", "Action"]].map(([k, l]) => <button key={k} className={"cc-fpill" + (filter === k ? " on" : "")} style={{ height: 26, fontSize: 11 }} onClick={() => setFilter(k)}>{l}</button>)}
              </div>
              {GROUPS.map(([g, label]) => {
                const rows = visible.filter((c) => c.group === g);
                if (!rows.length) return null;
                return (
                  <div key={g}>
                    <div className="cc-group-label" style={g === "action" ? { color: "var(--cc-amber)" } : null}><span className="cc-gl-dot" style={{ background: g === "action" ? "var(--cc-amber)" : "var(--cc-text-4)" }} />{label}<span className="cc-gl-count">· {rows.length}</span></div>
                    {rows.map((c) => (
                      <button key={c.id} className={"cc-card cc-fqrow" + (cs && cs.id === c.id ? " sel" : "")} onClick={() => setActiveId(c.id)}>
                        <FThumb c={c} />
                        <span style={{ flex: 1, minWidth: 0, textAlign: "left" }}>
                          <span className="cc-listrow-t" style={{ fontSize: 12.5 }}>{c.item}{c.aging && <span className="cc-roster-dot" style={{ background: "var(--cc-warn)", marginLeft: 6 }} title="Untouched for over 48h" />}</span>
                          <span className="cc-listrow-s">{c.prac} · <span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)", height: 15, fontSize: 9 }}>{c.source}</span></span>
                        </span>
                        <Chip c={c} />
                      </button>
                    ))}
                  </div>
                );
              })}
              <button className="cc-healthy-toggle" onClick={() => setShowClosed((o) => !o)} style={{ borderRadius: 10, marginTop: 8 }}><span className="cc-roster-dot" style={{ background: "var(--cc-ok)" }} />Resolved & dismissed ({RESOLVED.length + cases.filter((c) => c.closed).length})<Icon name="chevronDown" size={13} style={{ transform: showClosed ? "rotate(180deg)" : "none" }} /></button>
              {showClosed && [...cases.filter((c) => c.closed), ...RESOLVED].map((c) => (
                <div key={c.id} className="cc-card cc-fqrow" style={{ opacity: .65 }}><FThumb c={c} /><span style={{ flex: 1, minWidth: 0, textAlign: "left" }}><span className="cc-listrow-t" style={{ fontSize: 12.5 }}>{c.item}</span><span className="cc-listrow-s">{c.resolvedLine}</span></span><Chip c={c} /></div>
              ))}
            </div>

            {/* CASE */}
            {cs && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {cs.tier4 && <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginBottom: 0 }}><Icon name="alert" size={16} /><span style={{ flex: 1 }}><b>Interim restricted — fast-track review · 41h remaining.</b> Confirmed by Aryan · second confirm: Rajiv.</span></div>}
                <SubjectCtx c={cs} />
                <div className="cc-card-grid-2">
                  <div className="cc-card">
                    <div className="cc-card-head"><span className="cc-card-title">The flag</span><span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{cs.source}</span></div>
                    <FKV k="Reason" v={cs.reason} /><FKV k="Term cited" v={cs.term} />
                    <div className="cc-kv" style={{ padding: "8px 0" }}><span className="cc-kv-k">Reporter</span><span className="cc-roster-chip" title="Visible to admins only"><Icon name="lock" size={11} /> {cs.source === "Platform" ? "Library flag" : "Community member"}</span></div>
                    <FKV k="Received" v={cs.received} />
                    {cs.tier4 && <FKV k="Tier" v="4 — illegal / imminent-harm" />}
                    <div className="cc-cred-note" style={{ marginTop: 8 }}>“{cs.note}”</div>
                    {cs.frivolous && <p className="cc-privacy-note" style={{ marginTop: 8, marginBottom: 0 }}>Reads as preference, not a breach — dismiss with kindness.</p>}
                  </div>
                  <div className="cc-card">
                    <div className="cc-card-head"><span className="cc-card-title">Standing</span><button className="cc-card-link" onClick={() => onNavigate("practitioners/management")}>Profile <Icon name="arrowRight" size={12} /></button></div>
                    {stand && stand.pattern ? (
                      <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginBottom: 0 }}><Icon name="user" size={15} /><span style={{ flex: 1 }}><b>{stand.prac}</b> — 3rd validated case this year. Consider a conversation.</span><button className="cc-btn sm" onClick={() => setComposer(cs.prac)}>Compose</button></div>
                    ) : (
                      <div style={{ fontSize: 12.5, color: "var(--cc-text-2)" }}><b style={{ fontWeight: 600 }}>{stand ? stand.prac : cs.prac}</b> — Good standing · {stand ? stand.count : 0} validated notice{(stand && stand.count === 1) ? "" : "s"} this 12 months</div>
                    )}
                  </div>
                </div>

                {cs.tier4 ? <T4Track c={cs} /> : <LadderRail c={cs} />}

                {(cs.group === "notice" || cs.group === "disputed" || cs.group === "remedied") && (
                  <div className="cc-card">
                    <div className="cc-card-head"><span className="cc-card-title">Their notice · the clear link</span><span className="cc-listrow-s">delivered ✓ Studio + email</span></div>
                    <div className="cc-kv" style={{ padding: "8px 0" }}><span className="cc-kv-k" style={{ fontFamily: "'Inter',sans-serif", fontSize: 12 }}>studio.heelar.com/notices/FN-{cs.id.slice(2).toUpperCase()}2031</span>
                      <span style={{ display: "inline-flex", gap: 6 }}>
                        <button className="cc-btn ghost sm" onClick={() => pushToast("Link copied — opens their notice thread directly")}><Icon name="doc" size={13} /> Copy link</button>
                        <button className="cc-btn ghost sm" onClick={() => pushToast(`Re-delivered to ${cs.prac} · Studio + email`)}><Icon name="return" size={13} /> Resend</button>
                      </span></div>
                    <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 6 }}>
                      <button className="cc-btn sm" onClick={() => setDrawer({ kind: "viewas", c: cs })}><Icon name="search" size={13} /> View as {cs.prac.split(" ")[0]}</button>
                      <button className="cc-btn sm" onClick={() => setDrawer({ kind: "editnotice", c: cs })}><Icon name="settings" size={13} /> Edit notice</button>
                    </div>
                    <p className="cc-privacy-note" style={{ margin: "10px 0 0" }}>Edits re-deliver and are logged — the practitioner always sees the current version, never a silent change.</p>
                  </div>
                )}

                {cs.dispute && (
                  <div className="cc-card" style={{ borderColor: "var(--cc-warn)" }}>
                    <div className="cc-card-head"><span className="cc-card-title">Their response</span><span className="cc-listrow-s">{cs.dispute.when} · timer paused</span></div>
                    <div className="cc-cred-note">“{cs.dispute.text}”</div>
                    <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                      <button className="cc-btn sm primary" onClick={act.accept}><Icon name="check" size={14} /> Accept dispute — resolve & strike from record</button>
                      <button className="cc-btn sm" onClick={act.uphold}>Uphold — the timer resumes</button>
                    </div>
                  </div>
                )}
                {cs.remedy && (
                  <div className="cc-card">
                    <div className="cc-card-head"><span className="cc-card-title">Remedied — verify</span><span className="cc-listrow-s">before / after · changed text shaded</span></div>
                    <div className="cc-card-grid-2">
                      <div className="cc-cred-note" style={{ borderColor: "var(--cc-amber-line)" }}><b style={{ fontWeight: 600 }}>Before:</b> {cs.remedy.before[0]}<mark className="cc-diff bad">{cs.remedy.before[1]}</mark>{cs.remedy.before[2]}</div>
                      <div className="cc-cred-note" style={{ borderColor: "var(--cc-accent)" }}><b style={{ fontWeight: 600 }}>After:</b> {cs.remedy.after[0]}<mark className="cc-diff good">{cs.remedy.after[1]}</mark>{cs.remedy.after[2]}</div>
                    </div>
                    <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                      <button className="cc-btn sm primary" onClick={act.verify}><Icon name="check" size={14} /> Verified — resolve</button>
                      <button className="cc-btn ghost sm" onClick={act.notRemedied}>Not remedied — resume with a note</button>
                    </div>
                  </div>
                )}

                {/* gate */}
                <div className="cc-card" style={{ display: "flex", gap: 7, flexWrap: "wrap", alignItems: "center" }}>
                  <span className="cc-2fa-label" style={{ margin: 0, marginRight: 6 }}>Your gate</span>
                  {cs.group === "validate" && <><button className="cc-btn sm primary" onClick={act.validate}>Validate & send Notice 1</button><button className="cc-btn sm" onClick={act.dismiss}>Dismiss with kindness</button></>}
                  {cs.group === "notice" && <span className="cc-listrow-s">The system is chasing — you'll be needed when they remedy, respond, or go silent past Notice 3.</span>}
                  {["enforced"].includes(cs.group) && <button className="cc-btn sm primary" onClick={act.restore}><Icon name="return" size={13} /> Restore</button>}
                  {cs.group === "action" && !cs.tier4 && <><button className="cc-btn sm danger" onClick={act.restrict}><Icon name="lock" size={13} /> Restrict</button><button className="cc-btn sm danger" onClick={act.unpublish}><Icon name="close" size={13} /> Unpublish</button></>}
                  {cs.tier4 && <><button className="cc-btn sm primary" onClick={() => { closeCase(cs.id, "Fast-track resolved · restored", "Resolved"); pushToast("Resolved & restored · audited"); }}>Resolve & restore</button><button className="cc-btn sm danger" onClick={act.unpublish}>Confirm removal</button></>}
                  {["disputed", "remedied", "validate", "notice"].includes(cs.group) && (
                    <span className="cc-tipwrap" title="Available after the notice ladder completes." style={{ display: "inline-flex", gap: 7 }}>
                      <button className="cc-btn sm" disabled style={{ opacity: .45, cursor: "not-allowed" }}><Icon name="lock" size={13} /> Restrict</button>
                      <button className="cc-btn sm" disabled style={{ opacity: .45, cursor: "not-allowed" }}><Icon name="close" size={13} /> Unpublish</button>
                    </span>
                  )}
                  <button className="cc-btn ghost sm" style={{ marginLeft: "auto" }} onClick={() => setComposer(cs.prac)}><Icon name="messages" size={13} /> Message practitioner</button>
                </div>

                {/* notes + system lines */}
                <div className="cc-card">
                  <div className="cc-card-head"><span className="cc-card-title">Internal notes</span><span className="cc-listrow-s">founder-to-founder</span></div>
                  {(notes[cs.id] || []).map((n, i) => <div key={i} className="cc-listrow" style={{ display: "block" }}><span className="cc-listrow-t" style={{ fontWeight: 500, fontSize: 12.5, lineHeight: 1.5 }}>{n.text}</span><span className="cc-listrow-s">{n.who} · {n.when}</span></div>)}
                  <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                    <input className="cc-input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add a note…" />
                    <button className="cc-btn sm primary" disabled={!draft.trim()} style={{ opacity: draft.trim() ? 1 : .5 }} onClick={() => { setNotes((p) => ({ ...p, [cs.id]: [{ who: "Aryan", text: draft, when: "just now" }, ...(p[cs.id] || [])] })); setDraft(""); }}>Add</button>
                  </div>
                  <div className="cc-sysline" style={{ display: "flex", marginTop: 10 }}><Icon name="check" size={12} /> Reporter acknowledged · {cs.received}</div>
                  <div className="cc-sysline" style={{ display: "flex" }}><Icon name="messages" size={12} /> Closure note goes to the reporter on resolve — never outcome detail.</div>
                </div>
              </div>
            )}
          </div>
        )}

      {/* drawers + modals */}
      {drawer && drawer.kind === "compose" && <ComposerDrawer c={drawer.c} onClose={() => setDrawer(null)} onSend={(days) => {
        patch(drawer.c.id, (c) => ({ ...c, group: "notice", chip: [`Notice 1 · ${days}d left`, ""], ladder: [{ n: 1, issued: "today", deadline: `${days} days`, out: "active", countdown: `${days}d 0h left` }], activity: [["Notice 1 delivered · Studio + email", "just now"]], fresh: true }));
        setDrawer(null); pushToast(`Notice 1 sent to ${drawer.c.prac.split(" ")[0]} — Studio + email`);
      }} />}
      {drawer && drawer.kind === "dismiss" && <DismissDrawer c={drawer.c} onClose={() => setDrawer(null)} onDone={() => { closeCase(drawer.c.id, "Dismissed with kindness · reporter thanked · nothing on any record", "Dismissed"); setDrawer(null); pushToast("Dismissed kindly · the reporter is thanked"); }} />}
      {drawer && drawer.kind === "accept" && <NoteModal title="Accept the dispute?" body={`Resolves the case and strikes the notice from ${drawer.c.prac.split(" ")[0]}'s record.`} cta="Accept — strike from record" onClose={() => setDrawer(null)} onDone={() => {
        setStanding((s) => ({ ...s, [drawer.c.standing.prac]: { ...s[drawer.c.standing.prac], count: Math.max(0, s[drawer.c.standing.prac].count - 1) } }));
        closeCase(drawer.c.id, "Dispute accepted · notice struck from the record", "Resolved"); setDrawer(null);
        pushToast(`Resolved. The notice won't count on ${drawer.c.prac.split(" ")[0]}'s record.`);
      }} />}
      {drawer && drawer.kind === "uphold" && <NoteModal danger title="Uphold the notice?" body="The dispute doesn't change the breach — the deadline timer resumes." cta="Uphold — timer resumes" onClose={() => setDrawer(null)} onDone={() => {
        patch(drawer.c.id, (c) => ({ ...c, group: "notice", chip: ["Notice 1 · 4d left", ""], dispute: null, ladder: [{ n: 1, issued: "5 Jun", deadline: "16 Jun (resumed)", out: "active", countdown: "4d 0h left" }] }));
        setDrawer(null); pushToast("Upheld · timer resumed · " + drawer.c.prac + " notified");
      }} />}
      {drawer && drawer.kind === "resume" && <NoteModal danger title="Not remedied — resume?" body="Your note goes to them with the resumed deadline." cta="Resume the notice" onClose={() => setDrawer(null)} onDone={() => {
        patch(drawer.c.id, (c) => ({ ...c, group: "notice", chip: ["Notice 1 · 3d left", ""], remedy: null }));
        setDrawer(null); pushToast("Notice resumed with your note");
      }} />}
      {drawer && (drawer.kind === "restrict" || drawer.kind === "unpublish") && <EnforceDrawer c={drawer.c} kind={drawer.kind} onClose={() => setDrawer(null)} onDone={() => {
        patch(drawer.c.id, (c) => ({ ...c, group: "enforced", chip: [drawer.kind === "restrict" ? "Restricted" : "Unpublished", "strong"], tier4: false }));
        setDrawer(null); pushToast(`${drawer.kind === "restrict" ? "Restricted" : "Unpublished"} · ${drawer.c.prac} notified · appeal open`);
      }} />}
      {drawer && drawer.kind === "editnotice" && <ComposerDrawer edit c={drawer.c} onClose={() => setDrawer(null)} onSend={() => { setDrawer(null); pushToast(`Notice updated · re-delivered to ${drawer.c.prac} · change logged`); }} />}
      {drawer && drawer.kind === "viewas" && (
        <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setDrawer(null); }}>
          <div className="cc-modal" style={{ maxWidth: 520 }}>
            <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="user" size={18} /></div><div><h2>As {drawer.c.prac.split(" ")[0]} sees it</h2><p>The Studio notice card — read-only preview.</p></div></div>
            <div className="cc-modal-body">
              <div className="cc-card" style={{ background: "var(--cc-surface-2)", boxShadow: "none" }}>
                <div className="cc-2fa-label" style={{ marginTop: 0, color: "var(--cc-amber)" }}>Needs your attention · Notice {drawer.c.ladder ? drawer.c.ladder.length : 1} of 3</div>
                <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--cc-text)", fontFamily: "'Poppins',sans-serif", margin: "4px 0 8px" }}>One of your offerings was flagged</div>
                <p style={{ fontSize: 12.5, color: "var(--cc-text-2)", lineHeight: 1.6, margin: "0 0 8px" }}><b>{drawer.c.item}</b> — {drawer.c.note} This sits against <i>{drawer.c.term}</i>. <b>What would resolve it:</b> revise the flagged wording so it describes the experience without promising an outcome. Deadline: {(drawer.c.ladder && (drawer.c.ladder.find((r) => r.out === "active") || {}).deadline) || "7 days"}.</p>
                <span style={{ fontSize: 11.5, color: "var(--cc-text-4)" }}>[I’ve remedied this] · [Respond] · [Open the offering] · [I need more time]</span>
              </div>
            </div>
            <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={() => setDrawer(null)}>Close</button></div>
          </div>
        </div>
      )}
      {composer && <CCPracFlows2.MessageComposerModal to={composer} onClose={() => setComposer(null)} onDone={() => { pushToast("Message sent to " + composer); setComposer(null); }} />}

      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && [["populated", "Populated"], ["clear", "All clear"], ["tier4", "Tier-4 present"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setPillOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

window.CCFlags = { FlagsRoom };
