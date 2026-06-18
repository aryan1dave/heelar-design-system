/* global React */

// ══════════════════════════════════════════════════════════════
// Heelar Creator — Wireframe atoms
// Mid-fi pieces used across all type-specific journeys.
// ══════════════════════════════════════════════════════════════

const TYPE_META = {
  session:  { color: "var(--royale-green)", soft: "var(--green-50)",   label: "Healing Session", glyph: "♡" },
  course:   { color: "var(--purple-900)",   soft: "var(--purple-50)",  label: "Course",          glyph: "▤" },
  workshop: { color: "var(--orange-600)",   soft: "var(--orange-100)", label: "Workshop",        glyph: "✦" },
  circle:   { color: "var(--teal-600)",     soft: "var(--teal-50)",    label: "Circle",          glyph: "◉" },
  video:    { color: "var(--royale-green)", soft: "var(--green-50)",   label: "Video",           glyph: "▶" },
  audio:    { color: "var(--purple-900)",   soft: "var(--purple-50)",  label: "Audio",           glyph: "♪" },
  blog:     { color: "var(--orange-500)",   soft: "var(--orange-100)", label: "Article",         glyph: "✎" },
};

const STAR = (
  <span className="heelar-star" style={{ color: "currentColor" }} />
);

// Topbar — used at the top of every editor artboard
const Topbar = ({ type = "session", step = "Core details", saved = "Saved 12s ago", showBack = true }) => {
  const meta = TYPE_META[type];
  return (
    <div className="wf-top">
      {showBack && (
        <button className="wf-back" aria-label="Back">←</button>
      )}
      <div className="wf-crumb">
        <span>Studio</span>
        <span>/</span>
        <span>Create</span>
        <span>/</span>
        <strong>{step}</strong>
      </div>
      <span className="wf-typepill">
        <span className="dot" style={{ background: meta.color }} />
        {meta.label}
      </span>
      <div className="wf-flex" />
      <span className="wf-savestate">
        <span className="dot" />
        {saved}
      </span>
      <button className="wf-btn">Drafts</button>
      <button className="wf-btn">Preview</button>
      <button className="wf-btn primary">Continue →</button>
    </div>
  );
};

// Left rail — phase navigation
const STEPS = [
  "Type & intent",
  "Core details",
  "Structure",
  "Schedule",
  "Logistics",
  "Pricing & access",
  "Polish",
  "Review & publish",
];

const Rail = ({ active = 1, type = "session" }) => (
  <div className="wf-rail">
    <div className="wf-rail-header">Creating · {TYPE_META[type].label}</div>
    {STEPS.map((s, i) => {
      const cls = i < active ? "wf-step done" : i === active ? "wf-step active" : "wf-step";
      return (
        <div key={s} className={cls}>
          <span className="num"><span>{i + 1}</span></span>
          <span>{s}</span>
        </div>
      );
    })}
    <div style={{ marginTop: 28, padding: "12px 8px", borderTop: "1px solid var(--sand-200)" }}>
      <div style={{ fontSize: 11, color: "var(--fg-4)", lineHeight: 1.5, marginBottom: 8 }}>
        <strong style={{ color: "var(--fg-2)", fontWeight: 500 }}>Autosaved.</strong> Pick up here from Drafts anytime.
      </div>
    </div>
  </div>
);

// Right ambient preview — uses the v2 Compact card so what the practitioner
// sees while editing is byte-identical to what members see in the For You feed
// when this offering ships. Replaces the chunky phone-frame mockup.
const PhonePreview = ({ type = "session", title = "Your offering", body = "60-min sound bath" }) => {
  const meta = TYPE_META[type];
  // Type → cover hue (solid, no gradients)
  const COVER = {
    session: "#9c8466",
    course: "var(--purple-800, #2c2452)",
    workshop: "#8b4f3a",
    circle: "var(--teal-700, #155556)",
    video: "#9c8466",
    audio: "#3d3a52",
    blog: "#8b4f3a",
  }[type] || "#9c8466";

  // Type → fact line shown below the title
  const FACT = {
    session: "Sat 17:00 · 60 min",
    course: "6 weeks · self-paced",
    workshop: "Apr 28 · in person",
    circle: "Monthly · Sundays",
    video: "12 min · members",
    audio: "Audio · 24 min",
    blog: "5 min read",
  }[type] || body;

  // Type → price unit
  const UNIT = {
    session: "session",
    course: "course",
    workshop: "ticket",
    circle: "monthly",
    video: "free",
    audio: "free",
    blog: "free",
  }[type] || "session";

  // Try to lift the title into a two-part display + accent (simple split on em-dash, en-dash, or "—")
  const m = title.match(/^(.+?)\s*[—–-]\s*(.+)$/);
  const head = m ? m[1] : title;
  const tail = m ? m[2] : null;

  return (
    <div className="wf-preview">
      <div className="wf-preview-h">
        <span>Live preview</span>
        <span style={{ fontWeight: 400, color: "var(--fg-4)" }}>For You feed</span>
      </div>

      {/* The actual v2 Compact card — same component shape as in the feed grid */}
      <div style={{
        width: "100%",
        fontFamily: "var(--font-text)", color: "var(--fg-1)",
        display: "flex", flexDirection: "column", gap: 10,
      }}>
        {/* Cover */}
        <div style={{
          position: "relative", aspectRatio: "1 / 1", borderRadius: 14, overflow: "hidden",
          background: COVER,
        }}>
          {/* Save heart — single chrome on cover */}
          <span aria-hidden="true" style={{
            position: "absolute", top: 10, right: 10, color: "rgba(255,255,255,0.9)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </span>
        </div>

        {/* Body — extremely tight */}
        <div>
          <div style={{
            fontSize: 11, color: "var(--fg-4)", fontWeight: 500,
            display: "flex", alignItems: "center", gap: 5, marginBottom: 4,
          }}>
            <svg width="9" height="9" viewBox="140 5 16 16" aria-hidden="true" style={{ flexShrink: 0 }}>
              <path fill={meta.color} d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z" />
            </svg>
            {meta.label}
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 400,
            lineHeight: 1.25, letterSpacing: "-0.01em", color: "var(--fg-1)",
          }}>
            {head}{tail && <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}> {tail}</em>}
          </div>
          <div style={{ fontSize: 12.5, color: "var(--fg-4)", marginTop: 2 }}>
            {FACT}
          </div>
          <div style={{ fontSize: 13, color: "var(--fg-1)", marginTop: 6, fontWeight: 500 }}>
            $—<span style={{ color: "var(--fg-4)", fontWeight: 400 }}> · {UNIT}</span>
          </div>
        </div>
      </div>

      {/* Status footer — sits below the card, fills bottom */}
      <div style={{ marginTop: "auto", paddingTop: 18, borderTop: "1px solid var(--sand-200)", display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontSize: 11, color: "var(--fg-3)", lineHeight: 1.55 }}>
          Appears in the For You feed, Discover, and on your profile.
        </div>
        <div style={{ fontSize: 10.5, color: "var(--fg-5)", marginTop: 4, fontStyle: "italic", fontFamily: "var(--font-heart)" }}>
          Updates as you edit.
        </div>
      </div>
    </div>
  );
};

// Page footer with continue/back
const StepFooter = ({ next = "Continue → Structure", back = "← Back" }) => (
  <div className="wf-actions">
    <button className="wf-btn">{back}</button>
    <span className="wf-flex" />
    <button className="wf-btn ghost">Save & exit</button>
    <button className="wf-btn primary">{next}</button>
  </div>
);

// Generic artboard wrapper with the studio chrome
const Editor = ({ type, step, active, children, saved, showRail = true, showPreview = true }) => (
  <div className="wf">
    <div className={`wf-accentbar ${type}`} />
    <Topbar type={type} step={step} saved={saved} />
    <div className={`wf-stage ${!showPreview ? "no-rail" : ""}`}>
      {showRail && <Rail active={active} type={type} />}
      <div className="wf-canvas">
        <div className="wf-canvas-narrow">{children}</div>
      </div>
      {showPreview && <PhonePreview type={type} title="Sound healing — Reset & rest" body="A 60-min sound bath for nervous-system release" />}
    </div>
  </div>
);

window.HeelarCreator = { TYPE_META, STAR, Topbar, Rail, PhonePreview, StepFooter, Editor, STEPS };
