/* eslint-disable */
// Type Selection Modal — the first decision in any creation flow.
// Three categories (services / content / journey) with type-specific accents.

const TYPE_TOKENS = {
  session:  { accent: "var(--royale-green)", soft: "var(--green-50)" },
  course:   { accent: "var(--purple-900)",   soft: "var(--purple-50)" },
  workshop: { accent: "var(--orange-600)",   soft: "var(--orange-100)" },
  circle:   { accent: "var(--teal-600)",     soft: "var(--teal-50)" },
  video:    { accent: "var(--ink-slate)",    soft: "var(--ink-slate-soft)" },
  audio:    { accent: "var(--ink-dusk)",     soft: "var(--ink-dusk-soft)" },
  blog:     { accent: "var(--ink-ochre)",    soft: "var(--ink-ochre-soft)" },
};

// ── Inline SVG icons, one per type ───
const TS_ICONS = {
  session: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  course: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M9 7h7M9 11h5" />
    </svg>
  ),
  workshop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v3M12 21v-3M5 6l2 2M19 6l-2 2M3 13h3M21 13h-3" />
      <path d="M9 13a3 3 0 0 1 6 0c0 2.5-3 4-3 4s-3-1.5-3-4z" />
    </svg>
  ),
  circle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="5" r="1.4" fill="currentColor" />
      <circle cx="18" cy="9" r="1.4" fill="currentColor" />
      <circle cx="18" cy="15" r="1.4" fill="currentColor" />
      <circle cx="12" cy="19" r="1.4" fill="currentColor" />
      <circle cx="6"  cy="15" r="1.4" fill="currentColor" />
      <circle cx="6"  cy="9"  r="1.4" fill="currentColor" />
    </svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="13" height="14" rx="2" />
      <path d="m22 8-6 4 6 4z" />
    </svg>
  ),
  audio: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h2M9 7v10M14 4v16M19 9v6M21.5 11v2" />
    </svg>
  ),
  blog: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3a2.83 2.83 0 1 1 4 4L7.5 19.5 2 22l1.5-5.5L16 3z" />
    </svg>
  ),
  journey: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 18c2-6 4-9 8-9s6 3 8 9" />
      <circle cx="4"  cy="18" r="1.5" fill="currentColor" />
      <circle cx="8"  cy="12" r="1.2" fill="currentColor" />
      <circle cx="12" cy="9"  r="1.5" fill="currentColor" />
      <circle cx="16" cy="12" r="1.2" fill="currentColor" />
      <circle cx="20" cy="18" r="1.5" fill="currentColor" />
    </svg>
  ),
};

const SERVICE_TYPES = [
  { id: "session",  name: "Session",  desc: "One person, one hour, one held moment of practice.",                       meta: "per booking" },
  { id: "course",   name: "Course",   desc: "A practice unfolded over weeks — modules and lessons that build.",         meta: "cohort or self-paced" },
  { id: "workshop", name: "Workshop", desc: "A specific date, a small group, a single arc of work.",                    meta: "live, one date" },
  { id: "circle",   name: "Circle",   desc: "An ongoing community space — weekly, biweekly, monthly.",                  meta: "subscription" },
];

const CONTENT_TYPES = [
  { id: "video", name: "Video", desc: "A recorded practice or talk. People watch when ready.",        meta: "free or Heelar+" },
  { id: "audio", name: "Audio", desc: "A recorded soundscape, meditation, or practice — to listen.", meta: "free or Heelar+" },
  { id: "blog",  name: "Blog",  desc: "Words you've written. Reflection, teaching, an announcement.",  meta: "free or gated" },
];

const ServiceCard = ({ t, onSelect }) => {
  const tokens = TYPE_TOKENS[t.id];
  const style = { "--ts-accent": tokens.accent, "--ts-accent-soft": tokens.soft };
  return (
    <button className="ts-card" style={style} onClick={() => onSelect(t.id)}>
      <div className="ts-card-icon">{TS_ICONS[t.id]}</div>
      <div className="ts-card-body">
        <div className="ts-card-name">{t.name}</div>
        <div className="ts-card-desc">{t.desc}</div>
        <div className="ts-card-meta">{t.meta}</div>
      </div>
    </button>
  );
};

const ContentCard = ({ t, onSelect }) => {
  const tokens = TYPE_TOKENS[t.id];
  const style = { "--ts-accent": tokens.accent, "--ts-accent-soft": tokens.soft };
  return (
    <button className="ts-card compact" style={style} onClick={() => onSelect(t.id)}>
      <div className="ts-card-icon">{TS_ICONS[t.id]}</div>
      <div className="ts-card-body">
        <div className="ts-card-name">{t.name}</div>
        <div className="ts-card-desc">{t.desc}</div>
        <div className="ts-card-meta">{t.meta}</div>
      </div>
    </button>
  );
};

const TypeSelectionModal = ({ onClose, onSelect }) => (
  <div className="ts-overlay" onClick={onClose}>
    <div className="ts-modal" onClick={(e) => e.stopPropagation()}>
      <div className="ts-head">
        <div className="ts-head-l">
          <h2>What are you <em>creating</em> today?</h2>
          <p>Each kind of work has its own shape and its own way of being made — pick the one this calls for.</p>
        </div>
        <button className="ts-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6l-12 12" />
          </svg>
        </button>
      </div>

      <div className="ts-section">
        <div className="ts-section-eyebrow">services</div>
        <div className="ts-grid">
          {SERVICE_TYPES.map((t) => (
            <ServiceCard key={t.id} t={t} onSelect={onSelect} />
          ))}
        </div>
      </div>

      <div className="ts-section">
        <div className="ts-section-eyebrow">content</div>
        <div className="ts-row">
          {CONTENT_TYPES.map((t) => (
            <ContentCard key={t.id} t={t} onSelect={onSelect} />
          ))}
        </div>
      </div>

      <div className="ts-section">
        <button className="ts-journey" onClick={() => onSelect("journey")}>
          <div className="ts-journey-top">
            <div className="ts-journey-icon">{TS_ICONS.journey}</div>
            <div className="ts-journey-body">
              <div className="ts-journey-meta">the longer arc</div>
              <div className="ts-journey-name">Learning <em>Journey</em></div>
            </div>
          </div>
          <div className="ts-journey-desc">
            A long-form container. Sessions, lessons, journal prompts, and checkpoints
            woven into a multi-week arc — the deepest, most editorial thing you can hold.
          </div>
          <div className="ts-journey-weeks">
            <div className="ts-journey-week major">
              <div className="ts-journey-week-dot" />
              <div className="ts-journey-week-label">begin</div>
            </div>
            <div className="ts-journey-week">
              <div className="ts-journey-week-dot" />
              <div className="ts-journey-week-label">wk 1</div>
            </div>
            <div className="ts-journey-week">
              <div className="ts-journey-week-dot" />
              <div className="ts-journey-week-label">wk 2</div>
            </div>
            <div className="ts-journey-week">
              <div className="ts-journey-week-dot" />
              <div className="ts-journey-week-label">wk 3</div>
            </div>
            <div className="ts-journey-week">
              <div className="ts-journey-week-dot" />
              <div className="ts-journey-week-label">wk 4</div>
            </div>
            <div className="ts-journey-week major">
              <div className="ts-journey-week-dot" />
              <div className="ts-journey-week-label">close</div>
            </div>
          </div>
          <div className="ts-journey-cta">
            <div className="ts-journey-cta-text">the most expansive container</div>
            <div className="ts-journey-cta-arrow">
              begin a journey
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </button>
      </div>

      <div className="ts-footer">
        <button className="ts-footer-link">
          or open a draft you started earlier
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  </div>
);

window.TypeSelectionModal = TypeSelectionModal;
