/* eslint-disable */
// Course Editor — wraps the canonical editor shell in a purple-accent
// wrapper class and loads course-specific phases.
const { useState: useCS, useMemo: useCM } = React;
const Icons = window.HSIcons;

const COURSE_PHASES_META = [
  { num: "01", label: "Intent" },
  { num: "02", label: "Description" },
  { num: "03", label: "Curriculum" },
  { num: "04", label: "Drip schedule" },
  { num: "05", label: "Pricing" },
  { num: "06", label: "Welcome cadence" },
  { num: "07", label: "Review" },
];

const COURSE_INITIAL_DATA = {
  // Reused from Session (so SessionPhase1/2 components work directly)
  title: "", tagline: "", pillar: "mind", intent: "",
  description: "",
  expectations: [
    "By the end you'll have a daily practice you can return to.",
    "Each module builds gently on the last — no prerequisites needed.",
    "Two live calls per month with the cohort, recorded for replay.",
    "",
  ],
  prep: "", bring: "", aftercare: "",
  // Phase 3 — Curriculum (modules → lessons tree). Pre-seeded with a sample.
  modules: [
    {
      id: "m1",
      title: "Arriving",
      expanded: true,
      lessons: [
        { id: "l1", title: "Welcome — what we're holding here", type: "video", duration: "8 min",  free: true,
          uploaded: true,
          description: "A brief welcome to the course. What we'll explore together, and how to move through it gently.",
          chapters: [
            { time: "0:00", title: "Hello" },
            { time: "2:15", title: "What this course holds" },
            { time: "5:40", title: "How to move through it" },
          ],
        },
        { id: "l2", title: "Setting your space at home", type: "text", duration: "5 min", free: true,
          body: "Find a corner of your home where you can sit without interruption. A blanket, a candle, a window if you have one. The space doesn't need to be elaborate — it needs to be yours.",
        },
        { id: "l3", title: "First settling practice", type: "audio", duration: "15 min", free: false,
          uploaded: true,
          description: "A guided body scan to bring you into the present moment.",
          chapters: [
            { time: "0:00",  title: "Arriving" },
            { time: "3:30",  title: "Body scan begins" },
            { time: "11:00", title: "The close" },
          ],
        },
      ],
    },
    {
      id: "m2",
      title: "The body remembering",
      expanded: false,
      lessons: [
        { id: "l4", title: "How the body holds stress", type: "video", duration: "18 min", free: false, uploaded: false },
        { id: "l5", title: "Daily ten-minute practice", type: "audio", duration: "12 min", free: false, uploaded: true,
          description: "A short daily practice you can return to.",
          chapters: [{ time: "0:00", title: "Arriving" }, { time: "8:00", title: "Closing" }],
        },
        { id: "l6", title: "Live circle — week one questions", type: "live", duration: "60 min", free: false,
          scheduledDate: "2026-06-12", scheduledTime: "18:00",
          prepNotes: "Have a journal nearby. We'll start with a quiet five minutes before any speaking begins.",
        },
        { id: "l7", title: "Journal prompt — what's softening", type: "practice", duration: "10 min", free: false,
          prompt: "Notice one place in your body that has softened this week. Write to it directly. What does it need you to know?",
          responseType: "text",
        },
      ],
    },
  ],
  // Phase 4 — Drip schedule (self-paced)
  dripMode: "all",     // all | sequential | time
  dripDays: 7,         // days between module releases when time-based
  // Phase 5 — Pricing
  price: 240,
  currency: "GBP",
  paymentPlan: "once",
  cancelWindow: "7d",
  refund: "full",
  // Phase 7 — Welcome cadence
  cadence: {
    welcome:    { on: true,  template: "Heelar welcome letter" },
    settling:   { on: true,  template: "Settling in" },
    checkin:    { on: false, template: "" },
    midpoint:   { on: false, template: "" },
    completion: { on: true,  template: "A close" },
  },
  // (Course-specific fields appear as later phases are designed)
};

// ── CREATOR TOPBAR (course flavor — "Course · draft" pill) ──
const CourseTopbar = ({ title, readiness, onBack }) => (
  <div className="cr-topbar">
    <div className="cr-topbar-left">
      <button className="cr-back" onClick={onBack} aria-label="Back">
        <Icons.back />
      </button>
      <div className="cr-doc-meta">
        <div className="cr-doc-title">
          {title || <span className="cr-doc-title-italic">Untitled course</span>}
        </div>
        <div className="cr-doc-type">
          <span className="dot" />Course · draft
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
      <button className="cr-action ghost"><Icons.eye size={13} />Preview</button>
      <button className="cr-action primary">Publish when ready</button>
    </div>
  </div>
);

const CoursePhaseRail = ({ current, onJump }) => (
  <div className="cr-rail" role="navigation" aria-label="Phases">
    {COURSE_PHASES_META.map((p, i) => {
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

const CourseRightPanel = ({ phase, checklist }) => {
  const [tier, setTier] = useCS("free");
  const [vis, setVis] = useCS("public");
  const phaseMeta = COURSE_PHASES_META[phase];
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

const CoursePhaseNav = ({ phase, onPrev, onNext }) => {
  const prevP = COURSE_PHASES_META[phase - 1];
  const nextP = COURSE_PHASES_META[phase + 1];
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

const CourseEditorPage = () => {
  const [phase, setPhase] = useCS(0);
  const [data, setData]   = useCS(COURSE_INITIAL_DATA);
  const update = (field, value) => setData((prev) => ({ ...prev, [field]: value }));

  const readiness = useCM(() => {
    let pts = 0;
    if (data.title.trim())       pts += 18;
    if (data.tagline.trim())     pts += 8;
    if (data.pillar)             pts += 6;
    if (data.intent.trim())      pts += 14;
    if (data.description.trim()) pts += 18;
    if (data.expectations.filter(Boolean).length >= 3) pts += 10;
    if (data.prep.trim() || data.bring.trim() || data.aftercare.trim()) pts += 6;
    return Math.min(100, pts);
  }, [data]);

  const Phase = window.CoursePhases[phase];

  return (
    <div className="cr-purple">
      <CourseTopbar title={data.title} readiness={readiness} />
      <CoursePhaseRail current={phase} onJump={setPhase} />
      <div className="cr-split">
        <div>
          <Phase.Component data={data} update={update} goTo={setPhase} />
          <CoursePhaseNav
            phase={phase}
            onPrev={() => setPhase(Math.max(0, phase - 1))}
            onNext={() => setPhase(Math.min(COURSE_PHASES_META.length - 1, phase + 1))}
          />
        </div>
        <CourseRightPanel phase={phase} checklist={Phase.checklist(data)} />
      </div>
    </div>
  );
};

window.CourseEditorPage = CourseEditorPage;
