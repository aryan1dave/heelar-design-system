/* eslint-disable */
// Journey Editor — wraps the canonical editor shell in a night-indigo
// accent wrapper class and loads journey-specific phases.
const { useState: useJS, useMemo: useJM } = React;
const JIcons = window.HSIcons;

const JOURNEY_PHASES_META = [
  { num: "01", label: "Intent" },
  { num: "02", label: "Description" },
  { num: "03", label: "Compose" },
  { num: "04", label: "Enrollment" },
  { num: "05", label: "Exchange" },
  { num: "06", label: "The close" },
];

// Sample data — pre-seeded so the most novel surface (Compose) opens
// with something to look at, not an empty void.
const JOURNEY_INITIAL_DATA = {
  // Phase 1 (reused from Session)
  title: "", tagline: "", pillar: "soul", intent: "",

  // Phase 2 (reused from Session)
  description: "",
  expectations: [
    "A long arc — held for the season, not the hour.",
    "Weekly rhythm: one live circle, two practices, one reflection.",
    "Cohort of twelve. We move together, we close together.",
    "",
  ],
  prep: "", bring: "", aftercare: "",

  // Phase 3 — Compose (Arc shape + Weeks)
  durationWeeks: 8,
  cadence: "weekly", // weekly | fortnightly | monthly
  phases: [
    { id: "p1", name: "Arriving",          startWeek: 1, endWeek: 2 },
    { id: "p2", name: "The body remembers", startWeek: 3, endWeek: 5 },
    { id: "p3", name: "Closing",            startWeek: 6, endWeek: 8 },
  ],
  weeks: [
    {
      id: "w1",
      intent: "Where you are when you arrive.",
      elements: [
        { id: "e1",  type: "session", title: "Welcome session", duration: "60 min",
          source: "library", refTitle: "1:1 somatic settling" },
        { id: "e2",  type: "audio",   title: "First settling practice", duration: "15 min",
          source: "library" },
        { id: "e3",  type: "journal", title: "What brought you here?", duration: "10 min",
          source: "journey" },
      ],
      close: "What softened today.",
    },
    {
      id: "w2",
      intent: "The places you've been holding.",
      elements: [
        { id: "e4", type: "circle", title: "Cohort circle — week two", duration: "75 min",
          source: "library", refTitle: "Tuesday evening circle" },
        { id: "e5", type: "audio", title: "Body scan — releasing the held",  duration: "20 min",
          source: "library" },
        { id: "e6", type: "journal", title: "Where is the body still bracing?", duration: "10 min",
          source: "journey" },
      ],
      close: "Where did your breath drop today?",
    },
    {
      id: "w3",
      intent: "",
      elements: [],
      close: "",
    },
    { id: "w4", intent: "", elements: [], close: "" },
    { id: "w5", intent: "", elements: [], close: "" },
    { id: "w6", intent: "", elements: [], close: "" },
    { id: "w7", intent: "", elements: [], close: "" },
    {
      id: "w8",
      intent: "What you carry forward.",
      elements: [
        { id: "e7", type: "session", title: "Closing 1:1", duration: "75 min",
          source: "library", refTitle: "Closing session" },
        { id: "e8", type: "checkpoint", title: "Final reflection",
          duration: "30 min", source: "journey" },
      ],
      close: "Write one sentence to your future self, six months from now.",
    },
  ],
  focusedWeekIdx: 0,

  // Phase 4 — Enrollment
  enrollShape: "cohort", // cohort | small | one_on_one | hybrid
  cohorts: [
    { id: "c1", name: "Autumn cohort 2026", startDate: "2026-09-15", capacity: 12 },
    { id: "c2", name: "Spring cohort 2027", startDate: "2027-02-09", capacity: 12 },
  ],
  applicationGated: true,
  smallGroupCap: 6,
  oneOnOneCustom: true,

  // Phase 5 — Exchange (price + payment plan)
  price: 1200,
  currency: "GBP",
  paymentPlan: "monthly", // once | monthly | weekly
  scholarshipSlots: 1,
  refundWindow: "21d",
  cancelPolicy: "full",

  // Phase 6 — The close
  closeLine: "",

  // Ephemeral UI state (kept in data for cross-component access)
  recentlyAddedId: null,
  expandedElementId: null,
};

// ─── CREATOR TOPBAR (journey flavor) ─────────────────────────
const JourneyTopbar = ({ title, readiness, onBack }) => (
  <div className="cr-topbar">
    <div className="cr-topbar-left">
      <button className="cr-back" onClick={onBack} aria-label="Back">
        <JIcons.back />
      </button>
      <div className="cr-doc-meta">
        <div className="cr-doc-title">
          {title || <span className="cr-doc-title-italic">Untitled journey</span>}
        </div>
        <div className="cr-doc-type">
          <span className="dot" />Learning Journey · draft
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
      <button className="cr-action ghost"><JIcons.eye size={13} />Preview</button>
      <button className="cr-action primary">Publish when ready</button>
    </div>
  </div>
);

const JourneyPhaseRail = ({ current, onJump }) => (
  <div className="cr-rail" role="navigation" aria-label="Phases">
    {JOURNEY_PHASES_META.map((p, i) => {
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

const JourneyRightPanel = ({ phase, checklist }) => {
  const [tier, setTier] = useJS("free");
  const [vis, setVis] = useJS("private");
  const phaseMeta = JOURNEY_PHASES_META[phase];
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

const JourneyPhaseNav = ({ phase, onPrev, onNext }) => {
  const prevP = JOURNEY_PHASES_META[phase - 1];
  const nextP = JOURNEY_PHASES_META[phase + 1];
  return (
    <div className="cr-phase-nav">
      {prevP ? (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <JIcons.back size={14} />
          <em>phase {prevP.num} ·</em> back to {prevP.label.toLowerCase()}
        </button>
      ) : (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <JIcons.back size={14} />
          <em>phase 00 ·</em> back to type
        </button>
      )}
      {nextP && (
        <button className="cr-phase-nav-btn next" onClick={onNext}>
          save · continue to <em>{nextP.label.toLowerCase()}</em>
          <JIcons.arrowRight size={14} />
        </button>
      )}
      {!nextP && (
        <button className="cr-phase-nav-btn next">
          <em>seal the</em> close
          <JIcons.arrowRight size={14} />
        </button>
      )}
    </div>
  );
};

const JourneyEditorPage = () => {
  const [phase, setPhase] = useJS(0);
  const [data, setData]   = useJS(JOURNEY_INITIAL_DATA);
  const update = (field, value) =>
    setData((prev) => (typeof field === "function" ? field(prev) : { ...prev, [field]: value }));

  const readiness = useJM(() => {
    let pts = 0;
    if (data.title.trim())       pts += 14;
    if (data.tagline.trim())     pts += 6;
    if (data.intent.trim())      pts += 8;
    if (data.description.trim()) pts += 12;
    if (data.expectations.filter(Boolean).length >= 3) pts += 6;
    if (data.durationWeeks > 0)  pts += 6;
    if (data.weeks.some(w => w.intent.trim() || w.elements.length > 0)) pts += 10;
    if (data.weeks.filter(w => w.intent.trim() || w.elements.length > 0).length >= 3) pts += 6;
    if (data.enrollShape)        pts += 6;
    if (data.enrollShape === "cohort" && data.cohorts.length > 0) pts += 4;
    if (data.price > 0)          pts += 14;
    if (data.closeLine.trim())   pts += 8;
    return Math.min(100, pts);
  }, [data]);

  const Phase = window.JourneyPhases[phase];

  // Compose phase uses a wider drawer; toggle a class on the split.
  const splitCls = "cr-split" + (phase === 2 ? " compose" : "");

  return (
    <div className="cr-night">
      <JourneyTopbar title={data.title} readiness={readiness} />
      <JourneyPhaseRail current={phase} onJump={setPhase} />
      <div className={splitCls}>
        <div>
          <Phase.Component data={data} update={update} goTo={setPhase} />
          <JourneyPhaseNav
            phase={phase}
            onPrev={() => setPhase(Math.max(0, phase - 1))}
            onNext={() => setPhase(Math.min(JOURNEY_PHASES_META.length - 1, phase + 1))}
          />
        </div>
        {/* For Compose, the right rail IS the content drawer — Phase 3's
            Component renders the drawer next to itself by reading the
            container. We still mount the rpanel for the other phases. */}
        {phase === 2
          ? <Phase.RightPanel data={data} update={update} />
          : <JourneyRightPanel phase={phase} checklist={Phase.checklist(data)} />}
      </div>
    </div>
  );
};

window.JourneyEditorPage = JourneyEditorPage;
