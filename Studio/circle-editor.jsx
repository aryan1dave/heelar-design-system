/* eslint-disable */
// Circle Editor — wraps the canonical editor shell in the teal accent
// wrapper class and loads circle-specific phases.
const { useState: useCirS, useMemo: useCirM } = React;
const CirIcons = window.HSIcons;

const CIRCLE_PHASES_META = [
  { num: "01", label: "Intent" },
  { num: "02", label: "Description" },
  { num: "03", label: "Rhythm" },
  { num: "04", label: "Membership" },
  { num: "05", label: "Rituals & container" },
  { num: "06", label: "Exchange" },
  { num: "07", label: "Review & publish" },
];

const CIRCLE_INITIAL_DATA = {
  // Phase 1 (reused)
  title: "", tagline: "", pillar: "heart", intent: "",
  // Phase 2 (reused)
  description: "",
  expectations: [
    "A small held group — eight to twelve people, no more.",
    "We meet on Tuesdays at 19:00 UK time, every week, for ninety minutes.",
    "Between meetings we share what's surfacing in our private circle space.",
    "",
  ],
  prep: "", bring: "", aftercare: "",
  // Phase 3 — Rhythm
  frequency: "weekly",     // weekly | fortnightly | monthly
  dayOfWeek: "tue",        // mon..sun
  startTime: "19:00",
  duration: 90,
  modality: "online",
  venueName: "",
  venueAddress: "",
  startDate: "",
  endMode: "open",         // open | closed
  endDate: "",
  // Phase 4 — Membership
  joinMode: "application", // open | application | invite
  joinWindow: "rolling",   // rolling | cohort
  cohortEntries: [
    { id: "ce1", label: "September entry",  date: "2026-09-01" },
    { id: "ce2", label: "January entry",    date: "2027-01-12" },
  ],
  capacity: 12,
  returningFirst: true,
  curationNotes: "",
  // Phase 5 — Rituals & container
  openingRitual: "We begin with three minutes of held silence — eyes closed, breath unhurried. Then one round of sharing: a single word for how you arrived.",
  closingRitual: "We close with a sentence each — what you're carrying out of the room. The last person to speak holds the silence for a beat before we leave.",
  asyncSpace: {
    on: true,
    promptCadence: "weekly",   // none | weekly | twice_weekly
    membersDmEachOther: true,
  },
  recording: { on: false, replayWindow: "1w" },
  // Phase 6 — Exchange
  monthlyPrice: 60,
  currency: "GBP",
  pausePolicy: "two_per_year",  // none | two_per_year | unlimited
  cancelMode: "period_end",     // period_end | immediate
  firstMonthOffer: "none",      // none | free | half
};

const CircleTopbar = ({ title, readiness, onBack }) => (
  <div className="cr-topbar">
    <div className="cr-topbar-left">
      <button className="cr-back" onClick={onBack} aria-label="Back">
        <CirIcons.back />
      </button>
      <div className="cr-doc-meta">
        <div className="cr-doc-title">
          {title || <span className="cr-doc-title-italic">Untitled circle</span>}
        </div>
        <div className="cr-doc-type">
          <span className="dot" />Circle · draft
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
      <button className="cr-action ghost"><CirIcons.eye size={13} />Preview</button>
      <button className="cr-action primary">Publish when ready</button>
    </div>
  </div>
);

const CirclePhaseRail = ({ current, onJump }) => (
  <div className="cr-rail" role="navigation" aria-label="Phases">
    {CIRCLE_PHASES_META.map((p, i) => {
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

const CircleRightPanel = ({ phase, checklist }) => {
  const [tier, setTier] = useCirS("free");
  const [vis, setVis] = useCirS("private");
  const phaseMeta = CIRCLE_PHASES_META[phase];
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

const CirclePhaseNav = ({ phase, onPrev, onNext }) => {
  const prevP = CIRCLE_PHASES_META[phase - 1];
  const nextP = CIRCLE_PHASES_META[phase + 1];
  return (
    <div className="cr-phase-nav">
      {prevP ? (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <CirIcons.back size={14} />
          <em>phase {prevP.num} ·</em> back to {prevP.label.toLowerCase()}
        </button>
      ) : (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <CirIcons.back size={14} />
          <em>phase 00 ·</em> back to type
        </button>
      )}
      {nextP && (
        <button className="cr-phase-nav-btn next" onClick={onNext}>
          save · continue to <em>{nextP.label.toLowerCase()}</em>
          <CirIcons.arrowRight size={14} />
        </button>
      )}
      {!nextP && (
        <button className="cr-phase-nav-btn next">
          <em>open the</em> circle
          <CirIcons.arrowRight size={14} />
        </button>
      )}
    </div>
  );
};

const CircleEditorPage = () => {
  const [phase, setPhase] = useCirS(0);
  const [data, setData]   = useCirS(CIRCLE_INITIAL_DATA);
  const update = (field, value) =>
    setData((prev) => (typeof field === "function" ? field(prev) : { ...prev, [field]: value }));

  const readiness = useCirM(() => {
    let pts = 0;
    if (data.title.trim())       pts += 10;
    if (data.tagline.trim())     pts += 4;
    if (data.intent.trim())      pts += 6;
    if (data.description.trim()) pts += 10;
    if (data.expectations.filter(Boolean).length >= 3) pts += 5;
    if (data.frequency)          pts += 5;
    if (data.dayOfWeek)          pts += 3;
    if (data.startTime)          pts += 3;
    if (data.startDate)          pts += 6;
    if (data.modality)           pts += 4;
    const isLocal = data.modality === "inperson" || data.modality === "hybrid";
    if (isLocal && data.venueName.trim())    pts += 3;
    if (isLocal && data.venueAddress.trim()) pts += 3;
    if (data.joinMode)           pts += 5;
    if (data.capacity > 0)       pts += 4;
    if (data.openingRitual.trim()) pts += 5;
    if (data.closingRitual.trim()) pts += 5;
    if (data.monthlyPrice > 0)   pts += 10;
    if (data.cancelMode)         pts += 4;
    if (data.pausePolicy)        pts += 2;
    return Math.min(100, pts);
  }, [data]);

  const Phase = window.CirclePhases[phase];

  return (
    <div className="cr-teal">
      <CircleTopbar title={data.title} readiness={readiness} />
      <CirclePhaseRail current={phase} onJump={setPhase} />
      <div className="cr-split">
        <div>
          <Phase.Component data={data} update={update} goTo={setPhase} />
          <CirclePhaseNav
            phase={phase}
            onPrev={() => setPhase(Math.max(0, phase - 1))}
            onNext={() => setPhase(Math.min(CIRCLE_PHASES_META.length - 1, phase + 1))}
          />
        </div>
        <CircleRightPanel phase={phase} checklist={Phase.checklist(data)} />
      </div>
    </div>
  );
};

window.CircleEditorPage = CircleEditorPage;
