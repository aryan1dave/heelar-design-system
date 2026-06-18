/* eslint-disable */
// Workshop Editor — wraps the canonical editor shell in the orange
// accent wrapper class and loads workshop-specific phases.
const { useState: useWS, useMemo: useWM } = React;
const WIcons = window.HSIcons;

const WORKSHOP_PHASES_META = [
  { num: "01", label: "Intent" },
  { num: "02", label: "Description" },
  { num: "03", label: "The event" },
  { num: "04", label: "Care & materials" },
  { num: "05", label: "Enrollment" },
  { num: "06", label: "Exchange" },
  { num: "07", label: "Review & publish" },
];

const WORKSHOP_INITIAL_DATA = {
  // Phase 1 (reused)
  title: "", tagline: "", pillar: "body", intent: "",
  // Phase 2 (reused)
  description: "",
  expectations: [
    "Begins on time — please arrive ten minutes early to settle.",
    "All practices are invitational; nothing is required.",
    "Leave with one practice you can return to in the days that follow.",
    "",
  ],
  prep: "", bring: "", aftercare: "",
  // Phase 3 — The event
  date: "",
  startTime: "18:00",
  duration: 90,           // minutes
  modality: "online",     // online | inperson | hybrid
  venueName: "",
  venueAddress: "",
  arrivalNotes: "",
  capacity: 18,
  agenda: [
    { id: "a1", minutes: 10, title: "Arrival, settling, brief intros",   notes: "" },
    { id: "a2", minutes: 20, title: "Opening practice — breath + body",   notes: "" },
    { id: "a3", minutes: 45, title: "The main work",                       notes: "" },
    { id: "a4", minutes: 15, title: "Closing reflection",                  notes: "" },
  ],
  // Phase 4 — Care & materials
  preEventEmail:   { on: true,  template: "Workshop welcome — what to expect" },
  intakeForm:      { on: false, template: "" },
  recording:       { on: false, replayWindow: "4w" },
  postEventRecap:  { on: true,  template: "Recap + one practice to carry" },
  worksheet:       { on: false, template: "" },
  // Phase 5 — Enrollment & access
  enrollMode: "open",     // open | application | invite
  waitlist: true,
  tier: "free",           // free | plus
  // Phase 6 — Exchange
  price: 45,
  currency: "GBP",
  cancelWindow: "48h",
  cancelRefund: "full",
  noShow: "none",
  scholarshipSlots: 1,
  // Phase 7 — Review & publish
  // (review state lives server-side; this UI just shows the gate)
};

// ── CREATOR TOPBAR (workshop flavor) ──
const WorkshopTopbar = ({ title, readiness, onBack }) => (
  <div className="cr-topbar">
    <div className="cr-topbar-left">
      <button className="cr-back" onClick={onBack} aria-label="Back">
        <WIcons.back />
      </button>
      <div className="cr-doc-meta">
        <div className="cr-doc-title">
          {title || <span className="cr-doc-title-italic">Untitled workshop</span>}
        </div>
        <div className="cr-doc-type">
          <span className="dot" />Workshop · draft
        </div>
      </div>
    </div>
    <div className="cr-topbar-right">
      <div className="cr-save saved">
        <span className="cr-save-dot" />
        <span className="cr-save-label">Saved</span>
        <span className="cr-save-when">a moment ago</span>
      </div>
      <div className="cr-readiness">
        <span className="cr-readiness-pct">{readiness}%</span>
        <span className="cr-readiness-track">
          <span className="cr-readiness-fill" style={{ width: `${readiness}%` }} />
        </span>
      </div>
      <button className="cr-action ghost"><WIcons.eye size={13} />Preview</button>
      <button className="cr-action primary">Publish when ready</button>
    </div>
  </div>
);

const WorkshopPhaseRail = ({ current, onJump }) => (
  <div className="cr-rail" role="navigation" aria-label="Phases">
    {WORKSHOP_PHASES_META.map((p, i) => {
      const cls = i < current ? "done" : i === current ? "current" : "";
      return (
        <button key={p.num} type="button" className={"cr-rail-step " + cls} onClick={() => onJump(i)}>
          <div className="cr-rail-tick" />
          <div className="cr-rail-num">{p.num}</div>
          <div className="cr-rail-label">{p.label}</div>
        </button>
      );
    })}
  </div>
);

const WorkshopRightPanel = ({ phase, checklist }) => {
  const [tier, setTier] = useWS("free");
  const [vis, setVis] = useWS("private");
  const phaseMeta = WORKSHOP_PHASES_META[phase];
  return (
    <aside className="cr-right">
      <div className="cr-rpanel">
        <div className="cr-rpanel-eyebrow">phase {phaseMeta.num} · in this step</div>
        <div className="cr-rpanel-title">What's <em>still to settle</em></div>
        {checklist.map((c, i) => (
          <div key={i} className={"cr-check" + (c.done ? " done" : "") + (c.required ? " required" : "")}>
            <span className="cr-check-box" />
            <span className="cr-check-label">{c.label}</span>
          </div>
        ))}
      </div>
      <div className="cr-rpanel">
        <div className="cr-rpanel-eyebrow">access</div>
        <div className="cr-rpanel-title">Who can find this</div>
        <div className="cr-tier">
          <button className={"cr-tier-opt" + (tier === "free" ? " active" : "")} onClick={() => setTier("free")}>Open · Free</button>
          <button className={"cr-tier-opt plus" + (tier === "plus" ? " active" : "")} onClick={() => setTier("plus")}>Heelar+ only</button>
        </div>
        <div style={{ height: 18 }} />
        <div className="cr-vis">
          {[
            { id: "public",   label: "Public",   sub: "discoverable" },
            { id: "unlisted", label: "Unlisted", sub: "by link only" },
            { id: "private",  label: "Private",  sub: "draft" },
          ].map((o) => (
            <button key={o.id} className={"cr-vis-opt" + (vis === o.id ? " active" : "")} onClick={() => setVis(o.id)}>
              <span className="cr-vis-dot" />
              {o.label}
              <span className="cr-vis-sub">{o.sub}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

const WorkshopPhaseNav = ({ phase, onPrev, onNext }) => {
  const prevP = WORKSHOP_PHASES_META[phase - 1];
  const nextP = WORKSHOP_PHASES_META[phase + 1];
  return (
    <div className="cr-phase-nav">
      {prevP ? (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <WIcons.back size={14} />
          <em>phase {prevP.num} ·</em> back to {prevP.label.toLowerCase()}
        </button>
      ) : (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <WIcons.back size={14} />
          <em>phase 00 ·</em> back to type
        </button>
      )}
      {nextP && (
        <button className="cr-phase-nav-btn next" onClick={onNext}>
          save · continue to <em>{nextP.label.toLowerCase()}</em>
          <WIcons.arrowRight size={14} />
        </button>
      )}
      {!nextP && (
        <button className="cr-phase-nav-btn next">
          <em>submit for</em> review
          <WIcons.arrowRight size={14} />
        </button>
      )}
    </div>
  );
};

const WorkshopEditorPage = () => {
  const [phase, setPhase] = useWS(0);
  const [data, setData]   = useWS(WORKSHOP_INITIAL_DATA);
  const update = (field, value) =>
    setData((prev) => (typeof field === "function" ? field(prev) : { ...prev, [field]: value }));

  const readiness = useWM(() => {
    let pts = 0;
    if (data.title.trim())       pts += 12;
    if (data.tagline.trim())     pts += 5;
    if (data.intent.trim())      pts += 8;
    if (data.description.trim()) pts += 12;
    if (data.expectations.filter(Boolean).length >= 3) pts += 6;
    if (data.date)               pts += 12;
    if (data.startTime)          pts += 4;
    if (data.duration > 0)       pts += 4;
    if (data.modality)           pts += 4;
    const isLocal = data.modality === "inperson" || data.modality === "hybrid";
    if (isLocal && data.venueName.trim())    pts += 3;
    if (isLocal && data.venueAddress.trim()) pts += 3;
    if (data.agenda.length > 0)  pts += 4;
    if (data.capacity > 0)       pts += 4;
    if (data.preEventEmail.on)   pts += 2;
    if (data.recording.on != null) pts += 2;
    if (data.postEventRecap.on)  pts += 2;
    if (data.enrollMode)         pts += 4;
    if (data.price > 0)          pts += 8;
    if (data.cancelWindow)       pts += 2;
    if (data.noShow)             pts += 2;
    return Math.min(100, pts);
  }, [data]);

  const Phase = window.WorkshopPhases[phase];

  return (
    <div className="cr-orange">
      <WorkshopTopbar title={data.title} readiness={readiness} />
      <WorkshopPhaseRail current={phase} onJump={setPhase} />
      <div className="cr-split">
        <div>
          <Phase.Component data={data} update={update} goTo={setPhase} />
          <WorkshopPhaseNav
            phase={phase}
            onPrev={() => setPhase(Math.max(0, phase - 1))}
            onNext={() => setPhase(Math.min(WORKSHOP_PHASES_META.length - 1, phase + 1))}
          />
        </div>
        <WorkshopRightPanel phase={phase} checklist={Phase.checklist(data)} />
      </div>
    </div>
  );
};

window.WorkshopEditorPage = WorkshopEditorPage;
