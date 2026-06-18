/* eslint-disable */
// Blog Editor — 4 phases: About, Template, Write, Publish.
// Ochre accent (.cr-ochre). Blog's marquee surface is Phase 2 (Template
// picker showing live previews) and Phase 3 (the writing canvas styled
// by the chosen template).
const { useState: useBlogS, useMemo: useBlogM } = React;
const BlogIcons = window.HSIcons;

const BLOG_PHASES_META = [
  { num: "01", label: "About" },
  { num: "02", label: "Template" },
  { num: "03", label: "Write" },
  { num: "04", label: "Publish" },
];

const BLOG_INITIAL_DATA = {
  // Phase 1 — About
  title: "",
  subtitle: "",
  pillar: "soul",
  coverImage: { uploaded: false, preview: null },
  readingTime: 0,        // computed
  // Phase 2 — Template
  template: "essay",     // essay | letter | annotated | broadside | quiet
  // Phase 3 — Write
  body: "",
  // Phase 4 — Publish
  visibility: "public",  // public | unlisted | private
  tier: "free",          // free | plus | paid
  price: 0,
  currency: "GBP",
  allowComments: true,
  tags: ["softening", "the body"],
  publishMode: "now",    // now | schedule | draft
  scheduleAt: "",
};

const BlogTopbar = ({ title, readiness, onBack }) => (
  <div className="cr-topbar">
    <div className="cr-topbar-left">
      <button className="cr-back" onClick={onBack} aria-label="Back">
        <BlogIcons.back />
      </button>
      <div className="cr-doc-meta">
        <div className="cr-doc-title">
          {title || <span className="cr-doc-title-italic">Untitled blog</span>}
        </div>
        <div className="cr-doc-type">
          <span className="dot" />Blog · draft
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
      <button className="cr-action ghost"><BlogIcons.eye size={13} />Preview</button>
      <button className="cr-action primary">Publish when ready</button>
    </div>
  </div>
);

const BlogPhaseRail = ({ current, onJump }) => (
  <div className="cr-rail" role="navigation" aria-label="Phases">
    {BLOG_PHASES_META.map((p, i) => {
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

const BlogRightPanel = ({ phase, checklist }) => {
  const [tier, setTier] = useBlogS("free");
  const [vis, setVis] = useBlogS("private");
  const phaseMeta = BLOG_PHASES_META[phase];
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

const BlogPhaseNav = ({ phase, onPrev, onNext }) => {
  const prevP = BLOG_PHASES_META[phase - 1];
  const nextP = BLOG_PHASES_META[phase + 1];
  return (
    <div className="cr-phase-nav">
      {prevP ? (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <BlogIcons.back size={14} />
          <em>phase {prevP.num} ·</em> back to {prevP.label.toLowerCase()}
        </button>
      ) : (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <BlogIcons.back size={14} />
          <em>phase 00 ·</em> back to type
        </button>
      )}
      {nextP && (
        <button className="cr-phase-nav-btn next" onClick={onNext}>
          save · continue to <em>{nextP.label.toLowerCase()}</em>
          <BlogIcons.arrowRight size={14} />
        </button>
      )}
      {!nextP && (
        <button className="cr-phase-nav-btn next">
          <em>send it</em> out
          <BlogIcons.arrowRight size={14} />
        </button>
      )}
    </div>
  );
};

const BlogEditorPage = () => {
  const [phase, setPhase] = useBlogS(0);
  const [data, setData]   = useBlogS(BLOG_INITIAL_DATA);
  const update = (field, value) =>
    setData((prev) => (typeof field === "function" ? field(prev) : { ...prev, [field]: value }));

  const readiness = useBlogM(() => {
    let pts = 0;
    if (data.title.trim())      pts += 14;
    if (data.subtitle.trim())   pts += 8;
    if (data.coverImage.uploaded) pts += 10;
    if (data.template)          pts += 10;
    if (data.body.trim().length > 200) pts += 24;
    if (data.body.trim().length > 800) pts += 8;
    if (data.tier)              pts += 6;
    if (data.visibility)        pts += 6;
    if (data.publishMode)       pts += 6;
    if (data.tags.length >= 2)  pts += 4;
    return Math.min(100, pts);
  }, [data]);

  const Phase = window.BlogPhases[phase];

  // Phase 3 uses full width — drop the right rail
  const splitCls = "cr-split" + (phase === 2 ? " full" : "");

  return (
    <div className="cr-ochre">
      <BlogTopbar title={data.title} readiness={readiness} />
      <BlogPhaseRail current={phase} onJump={setPhase} />
      <div className={splitCls}>
        <div>
          <Phase.Component data={data} update={update} goTo={setPhase} />
          <BlogPhaseNav
            phase={phase}
            onPrev={() => setPhase(Math.max(0, phase - 1))}
            onNext={() => setPhase(Math.min(BLOG_PHASES_META.length - 1, phase + 1))}
          />
        </div>
        {phase !== 2 && <BlogRightPanel phase={phase} checklist={Phase.checklist(data)} />}
      </div>
    </div>
  );
};

window.BlogEditorPage = BlogEditorPage;
