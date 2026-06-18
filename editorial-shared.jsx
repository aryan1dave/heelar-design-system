/* global React */

// ════════════════════════════════════════════════════════════════
// Editorial v2 — shared chrome (TopBar, Phases, Phone, Phase shell)
// Used by all 7 type-specific creator flows.
// Each flow passes its own `type` ("session" | "course" | "workshop"
// | "circle" | "video" | "audio" | "blog"), `phases` array (the
// per-type label list), `crumb` (Studio breadcrumb tail), and a
// `phone` config so the side preview reflects what's appropriate
// for that type at that phase.
// ════════════════════════════════════════════════════════════════

const HeelarStar = ({ size = 14, color }) => (
  <svg width={size} height={size} viewBox="140 5 16 16" aria-hidden="true">
    <path
      fill={color || "currentColor"}
      d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"
    />
  </svg>
);

// ──────────────────────────────────────────────────────────────
// TopBar — uniform across types; only the breadcrumb tail changes
// ──────────────────────────────────────────────────────────────
const TopBar = ({ saved = "Saved a moment ago", crumb = "creating an offering" }) => (
  <div className="ed-top">
    <div className="ed-logo">
      Heelar
      <HeelarStar size={14} />
    </div>
    <div className="ed-crumb">
      <span className="sep">/</span>
      <span>Studio</span>
      <span className="sep">/</span>
      <em>{crumb}</em>
    </div>
    <div className="ed-flex" />
    <div className="ed-saved">
      <span className="breath" />
      <span>{saved}</span>
    </div>
    <button className="ed-btn ghost sm">Drafts</button>
    <button className="ed-btn sm">Save & exit</button>
    <button className="ed-btn primary sm">Continue →</button>
  </div>
);

// ──────────────────────────────────────────────────────────────
// Phase rail — works for any phase count
// ──────────────────────────────────────────────────────────────
const Phases = ({ phases, active }) => (
  <div className="ed-phases">
    {phases.map((p, i) => (
      <div
        key={p}
        className={`ed-phase ${i < active ? "done" : ""} ${i === active ? "active" : ""}`}
      >
        <span className="num">
          <span>{i + 1}</span>
        </span>
        <span>{p}</span>
      </div>
    ))}
  </div>
);

// ──────────────────────────────────────────────────────────────
// Card preview — type-aware. Replaces the phone with a Compact-card
// style preview that matches the v2 listing-card system. Same data
// surface as before (eyebrow, title, meta, price, cta), but rendered
// as the card people actually see in feeds and on Heelar pages.
// ──────────────────────────────────────────────────────────────
const TYPE_LABEL = {
  session: "Session",
  course: "Course",
  workshop: "Workshop",
  circle: "Circle",
  video: "Video",
  audio: "Audio",
  blog: "Article",
};
const TYPE_COVER_BG = {
  session:  "#9c8466",
  course:   "var(--purple-800, #2c2452)",
  workshop: "#8b4f3a",
  circle:   "var(--teal-700, #155556)",
  video:    "#6c8270",
  audio:    "var(--purple-800, #2c2452)",
  blog:     "#a87156",
};

const Phone = ({ type, phase, phone }) => {
  const cfg = typeof phone === "function" ? phone(phase) : phone || {};
  const {
    title = "Your offering",
    meta = null,
    cta = "Book now",
    price = null,
    label = "How clients will see it",
  } = cfg;

  const accent = "var(--ed-accent)";
  const cover = TYPE_COVER_BG[type] || "#9c8466";
  const isVideo = type === "video";
  const isAudio = type === "audio";
  const isCircle = type === "circle";

  // Pull a fact-line from meta (skip the rating star, surface the second item)
  const fact = meta && meta.find(m => !m.star)?.t;
  const rating = meta && meta.find(m => m.star)?.t;

  return (
    <div className="ed-phone-wrap">
      <div className="ed-phone-label">
        <span>{label}</span>
        <span className="switch">Card ↔</span>
      </div>

      <div className="ed-card-preview">
        {/* Painted Heelar cover */}
        {window.HeelarCover ? (
          <window.HeelarCover type={type} seed={(phase || 0) + 7} aspect="5 / 4">
            <button className="ed-card-save" aria-label="Save">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            {(isVideo || isAudio) && (
              <div className="ed-card-glyph">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="rgba(255,255,255,0.92)">
                  {isVideo
                    ? <path d="M8 5v14l11-7z" />
                    : <path d="M12 3v9.55a4 4 0 1 0 2 3.45V7h4V3h-6z" />}
                </svg>
              </div>
            )}
          </window.HeelarCover>
        ) : (
          <div className="ed-card-cover" style={{ background: cover }} />
        )}

        {/* Body */}
        <div className="ed-card-body">
          <div className="ed-card-type">
            <HeelarStar size={9} color={accent} />
            <span>{TYPE_LABEL[type] || "Offering"}</span>
            {rating && <span className="dot">·</span>}
            {rating && <span className="rating">{rating}</span>}
          </div>

          <div className="ed-card-title">{title}</div>

          {fact && <div className="ed-card-fact">{fact}</div>}

          {price && (
            <div className="ed-card-price">
              <span className="p">{price.value}</span>
              {price.label && <span className="u"> · {price.label.toLowerCase()}</span>}
            </div>
          )}

          {cta && cta !== "—" && (
            <div className="ed-card-cta">{cta} {isCircle ? "↗" : "→"}</div>
          )}
        </div>
      </div>

      <div className="ed-card-foot">
        <em>This is the card people see on your studio page and on Heelar's marketplace.</em>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────
// Phase shell — every phase wraps content in this. Type-aware
// via the .ed.{type} class so --ed-accent flows through.
// ──────────────────────────────────────────────────────────────
const Phase = ({
  type = "session",
  phases,
  active,
  saved,
  crumb,
  eyebrow,
  title,
  lede,
  phone,
  children,
  marginNote,
  continueLabel,
  backLabel = "← Back",
}) => (
  <div className={`ed ${type}`}>
    <TopBar saved={saved} crumb={crumb} />
    <div className="ed-body">
      <Phases phases={phases} active={active} />
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            <div className="ed-eyebrow">
              <HeelarStar size={12} />
              <span>{eyebrow}</span>
            </div>
            <h1 className="ed-h1" dangerouslySetInnerHTML={{ __html: title }} />
            {lede && <p className="ed-lede" dangerouslySetInnerHTML={{ __html: lede }} />}
            {children}
            <div className="ed-foot">
              <button className="ed-btn">{backLabel}</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Save & exit</button>
              <button className="ed-btn primary">{continueLabel || "Continue →"}</button>
            </div>
          </div>
          <Phone type={type} phase={active} phone={phone} />
        </div>
        {marginNote}
      </div>
    </div>
  </div>
);

// ──────────────────────────────────────────────────────────────
// Convenience for inline ⋮⋮ drag handle, used everywhere
// ──────────────────────────────────────────────────────────────
const Grip = () => <span className="grip">⋮⋮</span>;

window.EditorialShared = { HeelarStar, TopBar, Phases, Phone, Phase, Grip };
