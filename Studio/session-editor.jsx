/* eslint-disable */
// Session Editor — shell + state. Phase components are rendered from session-phases.jsx.
const { useState: useES, useMemo: useEM } = React;
const Icons = window.HSIcons;

const PHASES = [
  { num: "01", label: "Intent" },
  { num: "02", label: "Description" },
  { num: "03", label: "Shape" },
  { num: "04", label: "Availability" },
  { num: "05", label: "Exchange" },
  { num: "06", label: "Care touches" },
  { num: "07", label: "Review" },
];

// Form data starts empty across all phases
const INITIAL_DATA = {
  // Phase 1
  title: "", tagline: "", pillar: "body", intent: "",
  // Phase 2
  description: "",
  expectations: [
    "You'll be welcomed in, settled, and given a few moments to arrive.",
    "We'll move gently between breath, body, and stillness — no expectation to perform.",
    "You'll leave with one practice to carry into the next few days.",
    "",
  ],
  prep: "", bring: "", aftercare: "",
  // Phase 3 — shape (group form), modality (location), duration, capacity, level.
  // Venue + address + arrival notes live here too, conditional on modality being in-person or hybrid.
  shape: "1on1",
  modality: "online",
  duration: 60,
  capacity: 6,
  level: "anyone",
  venueName: "",
  venueAddress: "",
  arrivalNotes: "",
  // Phase 4 — availability + booking windows + buffer
  useGlobalAvailability: true,
  overrideDays: ["mon", "tue", "wed", "thu", "fri"],
  overrideStart: "09:00",
  overrideEnd:   "17:00",
  advance: "4w",
  leadTime: "12h",
  bufferBefore: 15,
  bufferAfter: 15,
  // Phase 5 — exchange (price, packages, cancellation, no-show, free first)
  price: 60,
  currency: "GBP",
  packages: [],            // [{ sessions: 5, discount: 10 }]
  cancelWindow: "24h",
  cancelRefund: "full",
  noShow: "full",
  freeFirst: false,
  // Phase 6 — care touches (intake, consent, recording, post-note)
  intakeName: "Heelar starter intake",
  consentName: "Heelar standard consent",
  recording: false,
  replayWindow: "4w",
  postNote: false,
  postNoteName: "",
  // (phase 7 fields appear as it's designed)
};

// ─── CREATOR TOPBAR (shared) ───
const CreatorTopbar = ({ title, readiness, onBack }) => (
  <div className="cr-topbar">
    <div className="cr-topbar-left">
      <button className="cr-back" onClick={onBack} aria-label="Back">
        <Icons.back />
      </button>
      <div className="cr-doc-meta">
        <div className="cr-doc-title">
          {title || <span className="cr-doc-title-italic">Untitled session</span>}
        </div>
        <div className="cr-doc-type">
          <span className="dot" />Session · draft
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
      <button className="cr-action ghost">
        <Icons.eye size={13} />
        Preview
      </button>
      <button className="cr-action primary">
        Publish when ready
      </button>
    </div>
  </div>
);

// ─── PHASE RAIL (now clickable) ───
const PhaseRail = ({ current, onJump }) => (
  <div className="cr-rail" role="navigation" aria-label="Phases">
    {PHASES.map((p, i) => {
      const cls = i < current ? "done" : i === current ? "current" : "";
      return (
        <button
          key={p.num}
          type="button"
          className={"cr-rail-step " + cls}
          onClick={() => onJump(i)}
        >
          <div className="cr-rail-tick" />
          <div className="cr-rail-num">{p.num}</div>
          <div className="cr-rail-label">{p.label}</div>
        </button>
      );
    })}
  </div>
);

// ─── RIGHT PANEL (per-phase checklist injected, persistent settings below) ───
const RightPanel = ({ phase, data, checklist }) => {
  const [tier, setTier] = useES("free");
  const [vis, setVis] = useES("public");

  const phaseMeta = PHASES[phase];

  return (
    <aside className="cr-right">
      <div className="cr-rpanel">
        <div className="cr-rpanel-eyebrow">phase {phaseMeta.num} · in this step</div>
        <div className="cr-rpanel-title">What's <em>still to settle</em></div>
        {checklist.map((c, i) => (
          <div
            key={i}
            className={"cr-check" + (c.done ? " done" : "") + (c.required ? " required" : "")}
          >
            <span className="cr-check-box" />
            <span className="cr-check-label">{c.label}</span>
          </div>
        ))}
      </div>

      <div className="cr-rpanel">
        <div className="cr-rpanel-eyebrow">access</div>
        <div className="cr-rpanel-title">Who can find this</div>
        <div className="cr-tier">
          <button
            className={"cr-tier-opt" + (tier === "free" ? " active" : "")}
            onClick={() => setTier("free")}
          >Open · Free</button>
          <button
            className={"cr-tier-opt plus" + (tier === "plus" ? " active" : "")}
            onClick={() => setTier("plus")}
          >Heelar+ only</button>
        </div>
        {tier === "plus" && (
          <div className="cr-tier-notice">
            <span>Visible only to <em>Heelar+ members</em>. They'll see this in their feed without an additional payment.</span>
          </div>
        )}

        <div style={{ height: 18 }} />

        <div className="cr-vis">
          {[
            { id: "public",   label: "Public",   sub: "discoverable" },
            { id: "unlisted", label: "Unlisted", sub: "by link only" },
            { id: "private",  label: "Private",  sub: "draft" },
          ].map((o) => (
            <button
              key={o.id}
              className={"cr-vis-opt" + (vis === o.id ? " active" : "")}
              onClick={() => setVis(o.id)}
            >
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

// ─── PHASE NAV ───
const PhaseNav = ({ phase, onPrev, onNext }) => {
  const prevP = PHASES[phase - 1];
  const nextP = PHASES[phase + 1];
  return (
    <div className="cr-phase-nav">
      {prevP ? (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <Icons.back size={14} />
          <em>phase {prevP.num} ·</em> back to {prevP.label.toLowerCase()}
        </button>
      ) : (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <Icons.back size={14} />
          <em>phase 00 ·</em> back to type
        </button>
      )}
      {nextP && (
        <button className="cr-phase-nav-btn next" onClick={onNext}>
          save · continue to <em>{nextP.label.toLowerCase()}</em>
          <Icons.arrowRight size={14} />
        </button>
      )}
      {!nextP && (
        <button className="cr-phase-nav-btn next">
          <em>review &</em> publish
          <Icons.arrowRight size={14} />
        </button>
      )}
    </div>
  );
};

// ─── PAGE ───
const SessionEditorPage = () => {
  const [phase, setPhase] = useES(0);
  const [data, setData]   = useES(INITIAL_DATA);

  const update = (field, value) =>
    setData((prev) => ({ ...prev, [field]: value }));

  // Compute readiness across all phases (light, just enough to feel alive)
  const readiness = useEM(() => {
    let pts = 0;
    // Phase 1
    if (data.title.trim())       pts += 12;
    if (data.tagline.trim())     pts += 5;
    if (data.pillar)             pts += 5;
    if (data.intent.trim())      pts += 10;
    // Phase 2
    if (data.description.trim()) pts += 12;
    if (data.expectations.filter(Boolean).length >= 3) pts += 8;
    if (data.prep.trim())        pts += 3;
    if (data.bring.trim())       pts += 3;
    if (data.aftercare.trim())   pts += 3;
    // Phase 3
    if (data.shape)              pts += 5;
    if (data.modality)           pts += 5;
    if (data.duration)           pts += 4;
    if (data.shape === "1on1" || data.capacity > 0) pts += 3;
    if (data.level)              pts += 3;
    // Phase 3 venue (conditional on modality)
    const isLocal = data.modality === "inperson" || data.modality === "hybrid";
    if (isLocal && data.venueName.trim())    pts += 3;
    if (isLocal && data.venueAddress.trim()) pts += 3;
    // Phase 4 (defaults are sensible; touching anything contributes)
    if (data.advance)            pts += 4;
    if (data.leadTime)           pts += 3;
    if (data.bufferBefore != null) pts += 3;
    if (data.bufferAfter != null)  pts += 2;
    if (data.useGlobalAvailability || data.overrideDays.length > 0) pts += 2;
    // Phase 5 — exchange
    if (data.price > 0)        pts += 6;
    if (data.cancelWindow)     pts += 3;
    if (data.cancelRefund)     pts += 3;
    if (data.noShow)           pts += 3;
    // Phase 6 — care touches
    if (data.intakeName)       pts += 2;
    if (data.consentName)      pts += 2;
    pts += 2; // recording decision (default off counts)
    if (data.postNote ? !!data.postNoteName : true) pts += 2;
    return Math.min(100, pts);
  }, [data]);

  const Phase = window.SessionPhases[phase];

  return (
    <>
      <CreatorTopbar title={data.title} readiness={readiness} />
      <PhaseRail current={phase} onJump={setPhase} />

      <div className="cr-split">
        <div>
          <Phase.Component data={data} update={update} goTo={setPhase} />
          <PhaseNav
            phase={phase}
            onPrev={() => setPhase(Math.max(0, phase - 1))}
            onNext={() => setPhase(Math.min(PHASES.length - 1, phase + 1))}
          />
        </div>
        <RightPanel phase={phase} data={data} checklist={Phase.checklist(data)} />
      </div>
    </>
  );
};

window.SessionEditorPage = SessionEditorPage;
