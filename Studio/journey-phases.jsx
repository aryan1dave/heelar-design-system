/* eslint-disable */
// Journey phases — definitions for the Learning Journey creation flow.
// Phase 1 (Intent) and Phase 2 (Description) reuse Session's components.
// Phase 3 (Compose) is the marquee, novel surface.

const { PhaseIntro, Field, Bullets, Chips } = window.CreationAtoms;
const SessionPhasesJ = window.SessionPhases;
const JPIcons = window.HSIcons;

// ── Reused from Session, wrapped to show correct phase count (Journey has 6) ──
const JPhase1 = {
  Component: (props) => React.createElement(SessionPhasesJ[0].Component, { ...props, total: 6, kind: "journey" }),
  checklist: SessionPhasesJ[0].checklist,
};
const JPhase2 = {
  Component: (props) => React.createElement(SessionPhasesJ[1].Component, { ...props, total: 6, kind: "journey" }),
  checklist: SessionPhasesJ[1].checklist,
};

// ══════════════════════════════════════════════════════════════════
// ELEMENT TYPE ICONS — used in arc, week cards, drawer
// ══════════════════════════════════════════════════════════════════
const ELEMENT_ICONS = {
  session: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <circle cx="9"  cy="9" r="3" />
      <circle cx="16" cy="11" r="2.5" />
      <path d="M3 19a6 6 0 0 1 12 0M14 19a4 4 0 0 1 7 0" />
    </svg>
  ),
  course: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  workshop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M12 3v3M5 6l2 2M19 6l-2 2M3 13h3M21 13h-3" />
      <path d="M9 13a3 3 0 0 1 6 0c0 2.5-3 4-3 4s-3-1.5-3-4z" />
    </svg>
  ),
  circle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="5" r="1.2" fill="currentColor" />
      <circle cx="18" cy="10" r="1.2" fill="currentColor" />
      <circle cx="16" cy="18" r="1.2" fill="currentColor" />
      <circle cx="8" cy="18" r="1.2" fill="currentColor" />
      <circle cx="6" cy="10" r="1.2" fill="currentColor" />
    </svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="m22 8-6 4 6 4z" />
    </svg>
  ),
  audio: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M5 12h2M10 7v10M15 4v16M20 9v6" />
    </svg>
  ),
  blog: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M16 3a2.83 2.83 0 1 1 4 4L7.5 19.5 2 22l1.5-5.5z" />
    </svg>
  ),
  journal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M6 2h11a2 2 0 0 1 2 2v18l-7-3-7 3V4a2 2 0 0 1 2-2z" />
      <path d="M9 8h6M9 12h4" />
    </svg>
  ),
  live: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="m22 9-6 3 6 3z" />
      <circle cx="6" cy="9.5" r="1.1" fill="currentColor" />
    </svg>
  ),
  checkpoint: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M5 21V5a2 2 0 0 1 2-2h11l-3 5 3 5H7" />
      <path d="M5 21h0" />
    </svg>
  ),
  reading: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M2 5h8a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 5h-8a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h9z" />
    </svg>
  ),
  breath: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="7" opacity="0.5" />
      <circle cx="12" cy="12" r="10" opacity="0.25" />
    </svg>
  ),
};

const ELEMENT_LABEL = {
  session: "Session", course: "Course", workshop: "Workshop", circle: "Circle",
  video: "Video", audio: "Audio", blog: "Blog",
  journal: "Journal prompt", live: "Live group call",
  checkpoint: "Checkpoint", reading: "Reading", breath: "Breathing practice",
};

// ══════════════════════════════════════════════════════════════════
// SAMPLE LIBRARY — what the practitioner has created in Heelar already
// (In production this comes from the practitioner's actual catalogue.)
// ══════════════════════════════════════════════════════════════════
const LIBRARY = [
  { id: "lib-s1", type: "session",  title: "1:1 somatic settling",        sub: "60 min · published" },
  { id: "lib-s2", type: "session",  title: "Closing session",             sub: "75 min · published" },
  { id: "lib-s3", type: "session",  title: "Mid-arc check-in",            sub: "45 min · draft" },
  { id: "lib-c1", type: "course",   title: "The body remembering",        sub: "8 lessons · published" },
  { id: "lib-c2", type: "course",   title: "Breath as a doorway",         sub: "5 lessons · published" },
  { id: "lib-w1", type: "workshop", title: "Solstice gathering",          sub: "Dec 21 · planned" },
  { id: "lib-cir1", type: "circle", title: "Tuesday evening circle",      sub: "weekly · ongoing" },
  { id: "lib-a1", type: "audio",    title: "First settling practice",     sub: "15 min · published" },
  { id: "lib-a2", type: "audio",    title: "Body scan — releasing the held", sub: "20 min · published" },
  { id: "lib-a3", type: "audio",    title: "Evening unwind",              sub: "12 min · published" },
  { id: "lib-v1", type: "video",    title: "On softening",                sub: "8 min · published" },
  { id: "lib-v2", type: "video",    title: "How the body holds stress",   sub: "18 min · draft" },
  { id: "lib-b1", type: "blog",     title: "What healing actually asks",  sub: "5 min read" },
  { id: "lib-b2", type: "blog",     title: "Notes from the threshold",    sub: "4 min read" },
];

// Journey-only elements (don't exist as standalone assets)
const JOURNEY_ONLY = [
  { type: "journal",    title: "Journal prompt",      sub: "an open-ended question",                  defaultDur: "10 min" },
  { type: "checkpoint", title: "Reflection checkpoint", sub: "scaled or written self-assessment",       defaultDur: "20 min" },
  { type: "live",       title: "Live group call",     sub: "scheduled inside the journey",            defaultDur: "60 min" },
  { type: "reading",    title: "Reading",             sub: "a passage from a book, a poem, a letter",  defaultDur: "10 min" },
  { type: "breath",     title: "Breathing practice", sub: "a short guided breath",                    defaultDur: "5 min" },
];

// ══════════════════════════════════════════════════════════════════
// PHASE 3 — COMPOSE
// Arc (length, cadence, named phases) + the folio of weeks +
// the right rail acts as Library + Journey-only drawer.
// ══════════════════════════════════════════════════════════════════

// ─── ARC STRIP (sticky, at top of Compose) ────────────────────────
const ArcStrip = ({ weeks, phases, focusedIdx, durationWeeks, onFocus }) => {
  // phases lookup: weekIndex (0-based) → phase name
  const phaseFor = (wIdx) => {
    const w = wIdx + 1; // 1-based
    return phases.find((p) => w >= p.startWeek && w <= p.endWeek);
  };
  const phaseEdges = new Set();
  phases.forEach((p) => { phaseEdges.add(p.startWeek - 1); phaseEdges.add(p.endWeek - 1); });

  // Format duration human-readable
  const fmtDuration = (w) => {
    if (w >= 52) return `~${Math.round(w/52)}-year arc`;
    if (w >= 4 && w % 4 === 0) return `${w/4}-month arc · ${w} weeks`;
    return `${w}-week arc`;
  };

  return (
    <div className="jr-arc-strip">
      <div className="jr-arc-head">
        <div className="jr-arc-head-l">
          <div className="jr-arc-eyebrow">the arc · sticky overview</div>
          <div className="jr-arc-title">the journey at a glance</div>
        </div>
        <div className="jr-arc-meta">{fmtDuration(durationWeeks)}</div>
      </div>
      <div className="jr-arc-track">
        <div className="jr-arc-weeks">
          {weeks.map((w, i) => {
            const ph = phaseFor(i);
            const isEdge = phaseEdges.has(i);
            const isFocused = i === focusedIdx;
            return (
              <button
                key={w.id}
                type="button"
                className={"jr-arc-week"
                  + (isFocused ? " focused" : "")
                  + (isEdge ? " phase-edge" : "")}
                onClick={() => onFocus(i)}
                title={ph ? `Week ${i+1} · ${ph.name}` : `Week ${i+1}`}
              >
                <span className="jr-arc-week-dot" />
                <span className="jr-arc-week-label">{`w${i+1}`}</span>
              </button>
            );
          })}
        </div>
        <div className="jr-arc-phases">
          {phases.map((p, idx) => {
            // Position label at the midpoint of the phase
            const mid = ((p.startWeek + p.endWeek) / 2 - 0.5) / durationWeeks * 100;
            return (
              <span
                key={p.id || idx}
                className="jr-arc-phase-label"
                style={{ left: `${mid}%` }}
              >
                {p.name}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ─── ARC DEFINER (length slider + cadence + named phases) ──────────
const DURATION_PRESETS = [4, 6, 8, 12, 16, 24, 36, 52];

const ArcDefiner = ({ data, update }) => {
  const setDuration = (w) => {
    update((prev) => {
      const next = { ...prev, durationWeeks: w };
      // Resize weeks to match
      if (w > prev.weeks.length) {
        const add = w - prev.weeks.length;
        const newWeeks = Array.from({ length: add }, (_, i) => ({
          id: `w${Date.now()}_${i}`, intent: "", elements: [], close: "",
        }));
        next.weeks = [...prev.weeks, ...newWeeks];
      } else if (w < prev.weeks.length) {
        next.weeks = prev.weeks.slice(0, w);
        if (next.focusedWeekIdx >= w) next.focusedWeekIdx = w - 1;
      }
      // Re-clamp phase endWeek to new duration
      next.phases = prev.phases.map((p) => ({
        ...p,
        startWeek: Math.min(p.startWeek, w),
        endWeek: Math.min(p.endWeek, w),
      }));
      return next;
    });
  };

  const setPhase = (idx, field, value) => {
    update((prev) => {
      const phases = [...prev.phases];
      phases[idx] = { ...phases[idx], [field]: value };
      return { ...prev, phases };
    });
  };

  const removePhase = (idx) => {
    update((prev) => ({ ...prev, phases: prev.phases.filter((_, i) => i !== idx) }));
  };

  const addPhase = () => {
    update((prev) => {
      const last = prev.phases[prev.phases.length - 1];
      const start = last ? last.endWeek + 1 : 1;
      if (start > prev.durationWeeks) return prev;
      const end = Math.min(start + 1, prev.durationWeeks);
      return {
        ...prev,
        phases: [...prev.phases, { id: "p" + Date.now(), name: "a new chapter", startWeek: start, endWeek: end }],
      };
    });
  };

  return (
    <>
      <div className="jr-arc-define">
        <div className="jr-duration">
          <div className="jr-duration-label">how long does it hold</div>
          <div className="jr-duration-readout">
            {data.durationWeeks}<span>weeks</span>
          </div>
          <input
            type="range"
            className="jr-duration-slider"
            min={4} max={52} step={1}
            value={data.durationWeeks}
            onChange={(e) => setDuration(Number(e.target.value))}
          />
          <div className="jr-duration-ticks">
            {[4, 12, 24, 36, 52].map((n) => <span key={n}>{n}</span>)}
          </div>
        </div>

        <div className="jr-cadence">
          <div className="jr-duration-label">how often you meet</div>
          <div className="jr-cadence-opts">
            {[
              { id: "weekly",      name: "Weekly",      sub: "every week" },
              { id: "fortnightly", name: "Fortnightly", sub: "every two weeks" },
              { id: "monthly",     name: "Monthly",     sub: "once a month" },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                className={"jr-cadence-opt" + (data.cadence === c.id ? " active" : "")}
                onClick={() => update("cadence", c.id)}
              >
                <span className="jr-cadence-opt-name">{c.name}</span>
                <span className="jr-cadence-opt-sub">{c.sub}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="jr-phases-section">
        <div className="cr-field-label">name the chapters of the arc</div>
        <div className="jr-phases-hint">
          Most journeys read in three or four movements — an arrival, a deepening, a closing. Set the
          ranges, name them in your own voice; these labels show up on the arc strip and at the top
          of each week.
        </div>
        <div className="jr-phases-strip">
          {data.phases.map((p, idx) => (
            <div className="jr-phase-block" key={p.id || idx}>
              <button
                className="jr-phase-block-remove"
                type="button"
                onClick={() => removePhase(idx)}
                aria-label="Remove chapter"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
              </button>
              <span className="jr-phase-block-dot" />
              <input
                className="jr-phase-block-name"
                value={p.name}
                placeholder="name this chapter"
                onChange={(e) => setPhase(idx, "name", e.target.value)}
              />
              <span className="jr-phase-block-range">
                wk {p.startWeek}–{p.endWeek}
              </span>
            </div>
          ))}
          <button className="jr-phase-add" type="button" onClick={addPhase} aria-label="Add chapter">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </button>
        </div>
      </div>
    </>
  );
};

// ─── A SINGLE WEEK CARD ────────────────────────────────────────────
const WeekCard = ({
  weekIdx, week, phaseLabel, focused, totalWeeks,
  onFocus, onUpdate, onRemoveElement,
  recentlyAddedId, expandedElementId, setExpandedElementId,
}) => {
  const isEmpty = !week.intent && week.elements.length === 0 && !week.close;
  const toggleExpand = (id) => setExpandedElementId(expandedElementId === id ? null : id);
  const updateElement = (id, patch) => {
    onUpdate({
      elements: week.elements.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    });
  };

  return (
    <div
      className={"jr-week"
        + (focused ? " focused" : "")
        + (isEmpty ? " empty" : "")}
      data-week-id={week.id}
      onClick={onFocus}
    >
      {focused && (
        <div className="jr-week-focused-pill" onClick={(e) => e.stopPropagation()}>
          <span className="jr-week-focused-dot" />
          drawer adds here
        </div>
      )}

      <div className="jr-week-head">
        <div className="jr-week-num">
          <span className="jr-week-num-dot" />
          week {String(weekIdx + 1).padStart(2, "0")}
          <span>· of {String(totalWeeks).padStart(2, "0")}</span>
        </div>
        <div className="jr-week-phase">
          {phaseLabel ? <em style={{ fontStyle: "italic" }}>{phaseLabel}</em> : ""}
        </div>
        <div className="jr-week-actions">
          <button className="jr-week-action" type="button" aria-label="Duplicate week"
            onClick={(e) => { e.stopPropagation(); }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          </button>
        </div>
      </div>

      <textarea
        className="jr-week-intent"
        placeholder="the italic intention for this week — one or two lines, in your own voice"
        value={week.intent}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => onUpdate({ intent: e.target.value })}
        rows={1}
        style={{ height: "auto" }}
        onInput={(e) => { e.target.style.height = "auto"; e.target.style.height = e.target.scrollHeight + "px"; }}
      />

      <div className="jr-elements">
        {week.elements.map((el) => {
          const isExpanded = expandedElementId === el.id;
          const isFlashed  = recentlyAddedId === el.id;
          const isJourney  = el.source === "journey";
          return (
            <div
              key={el.id}
              className={"jr-element " + el.type
                + (isExpanded ? " expanded" : "")
                + (isFlashed ? " flashed" : "")}
              onClick={(e) => { e.stopPropagation(); toggleExpand(el.id); }}
            >
              <span className="jr-element-bar" />
              <span className="jr-element-icon">{ELEMENT_ICONS[el.type] || ELEMENT_ICONS.checkpoint}</span>
              <div className="jr-element-body">
                <input
                  className="jr-element-title"
                  value={el.title}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => updateElement(el.id, { title: e.target.value })}
                />
                <div className="jr-element-meta">
                  <span>{ELEMENT_LABEL[el.type] || el.type}</span>
                  {el.refTitle && <span style={{ color: "var(--sand-500)" }}>· from “{el.refTitle}”</span>}
                  {el.source === "library" && <span className="source">library</span>}
                  {el.source === "journey" && <span className="source">journey-only</span>}
                </div>
              </div>
              <span className="jr-element-duration">{el.duration}</span>
              <button
                className="jr-element-chevron"
                type="button"
                aria-label={isExpanded ? "Close editor" : "Open editor"}
                onClick={(e) => { e.stopPropagation(); toggleExpand(el.id); }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              <button
                className="jr-element-remove"
                type="button"
                onClick={(e) => { e.stopPropagation(); onRemoveElement(el.id); }}
                aria-label="Remove"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
              </button>

              {isExpanded && (
                <div className="jr-element-expanded" onClick={(e) => e.stopPropagation()}>
                  <div className="jr-element-expanded-section">
                    <label className="jr-element-expanded-label">
                      {isJourney ? "the prompt itself" : "why this lives in this week"}
                    </label>
                    <textarea
                      className="jr-element-expanded-textarea"
                      placeholder={isJourney
                        ? "Write the prompt — the question, the invitation. This is what the client reads."
                        : "A line for yourself — what does this piece serve here in the arc?"}
                      value={el.notes || ""}
                      onChange={(e) => updateElement(el.id, { notes: e.target.value })}
                      rows={2}
                    />
                  </div>
                  <div className="jr-element-expanded-row solo">
                    <div className="jr-element-expanded-field">
                      <label className="jr-element-expanded-label">duration</label>
                      <input
                        className="jr-element-expanded-input"
                        value={el.duration || ""}
                        placeholder="15 min"
                        onChange={(e) => updateElement(el.id, { duration: e.target.value })}
                      />
                    </div>
                    <div className="jr-element-expanded-meta">
                      <span className="jr-element-expanded-label">type</span>
                      <span className="jr-element-expanded-type">
                        <span className={"jr-element-expanded-type-dot " + el.type} />
                        {ELEMENT_LABEL[el.type] || el.type}
                        {el.source === "library" && <em> · from your library</em>}
                        {el.source === "journey" && <em> · journey-only</em>}
                      </span>
                    </div>
                  </div>
                  {el.source === "library" && el.refTitle && (
                    <a
                      href="#"
                      className="jr-element-expanded-link"
                      onClick={(e) => { e.preventDefault(); }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
                      open “{el.refTitle}” in your library
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
        <button
          className={"jr-element-add" + (focused ? " focused" : "")}
          type="button"
          onClick={(e) => { e.stopPropagation(); onFocus(); }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          {focused
            ? "pick from the drawer →"
            : "click this week, then pick from the drawer"}
        </button>
      </div>

      <div className="jr-week-close">
        <span className="jr-week-close-label">close of week</span>
        <textarea
          className="jr-week-close-input"
          placeholder="what to carry forward — a question, a phrase, a small thing to keep noticing"
          value={week.close}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => onUpdate({ close: e.target.value })}
          rows={1}
          onInput={(e) => { e.target.style.height = "auto"; e.target.style.height = e.target.scrollHeight + "px"; }}
        />
      </div>
    </div>
  );
};

// ─── CONTENT DRAWER (right rail in Compose phase) ──────────────────
const FILTER_OPTS = [
  { id: "all",     label: "All" },
  { id: "session", label: "Sessions" },
  { id: "course",  label: "Courses" },
  { id: "audio",   label: "Audio" },
  { id: "video",   label: "Video" },
  { id: "workshop",label: "Workshops" },
  { id: "circle",  label: "Circles" },
  { id: "blog",    label: "Blog" },
];

const ContentDrawer = ({ data, update }) => {
  const [tab, setTab] = React.useState("library");
  const [filter, setFilter] = React.useState("all");

  const focusedWeek = data.weeks[data.focusedWeekIdx];
  const focusedNum = data.focusedWeekIdx + 1;

  const addToFocused = (item) => {
    const newId = "e" + Date.now() + Math.floor(Math.random() * 999);
    const isJourneyOnly = !!item.defaultDur;
    update((prev) => {
      const weeks = prev.weeks.map((w, i) => {
        if (i !== prev.focusedWeekIdx) return w;
        const el = {
          id: newId,
          type: item.type,
          title: item.title,
          duration: item.defaultDur || (item.sub || "").split("·")[0].trim(),
          source: item.source || (isJourneyOnly ? "journey" : "library"),
          refTitle: isJourneyOnly ? null : item.title,
          notes: "",
        };
        return { ...w, elements: [...w.elements, el] };
      });
      // For "create new" items, also expand the editor so the user can
      // immediately write the prompt — no extra click required.
      return {
        ...prev,
        weeks,
        recentlyAddedId: newId,
        ...(isJourneyOnly ? { expandedElementId: newId } : {}),
      };
    });
    // Scroll the focused week into view so the user sees the new element land
    setTimeout(() => {
      const weekEl = document.querySelector(`[data-week-id="${focusedWeek.id}"]`);
      if (weekEl) {
        const container = weekEl.closest(".cs-content");
        if (container) {
          const offsetTop = weekEl.offsetTop - container.offsetTop - 24;
          container.scrollTo({ top: offsetTop, behavior: "smooth" });
        }
      }
    }, 30);
    // Clear the flash after the animation runs
    setTimeout(() => {
      update((prev) => prev.recentlyAddedId === newId
        ? { ...prev, recentlyAddedId: null }
        : prev);
    }, 1800);
  };

  const libraryItems = LIBRARY.filter((it) => filter === "all" || it.type === filter);

  // group library by type
  const grouped = {};
  libraryItems.forEach((it) => {
    (grouped[it.type] = grouped[it.type] || []).push(it);
  });
  const typeOrder = ["session", "course", "workshop", "circle", "audio", "video", "blog"];

  return (
    <aside className="cr-right" style={{ position: "static", height: "100%" }}>
      <div className="jr-drawer">
        <div className="jr-drawer-head">
          <div className="jr-drawer-eyebrow">
            <span className="jr-drawer-eyebrow-dot" />
            adding to
          </div>
          <div className="jr-drawer-title">
            week <em>{String(focusedNum).padStart(2, "0")}</em>
          </div>
          {focusedWeek && focusedWeek.intent && (
            <div className="jr-drawer-quote">“{focusedWeek.intent}”</div>
          )}
          {focusedWeek && !focusedWeek.intent && (
            <div className="jr-drawer-quote empty">— no intention written yet</div>
          )}
          <div className="jr-drawer-focus">
            Click any item below to weave it into this week. To switch weeks, click another card on the left.
          </div>
          <div className="jr-drawer-tabs">
            <button
              type="button"
              className={"jr-drawer-tab" + (tab === "library" ? " active" : "")}
              onClick={() => setTab("library")}
            >
              from your library
              <span className="jr-drawer-tab-count">{LIBRARY.length}</span>
            </button>
            <button
              type="button"
              className={"jr-drawer-tab" + (tab === "journey" ? " active" : "")}
              onClick={() => setTab("journey")}
            >
              create new
              <span className="jr-drawer-tab-count">{JOURNEY_ONLY.length}</span>
            </button>
          </div>
        </div>

        <div className="jr-drawer-body">
          {tab === "library" && (
            <>
              <div className="jr-drawer-filters">
                {FILTER_OPTS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className={"jr-drawer-filter" + (filter === o.id ? " active" : "")}
                    onClick={() => setFilter(o.id)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              {typeOrder.map((t) => {
                const items = grouped[t];
                if (!items || items.length === 0) return null;
                return (
                  <React.Fragment key={t}>
                    <div className="jr-drawer-section">{ELEMENT_LABEL[t]}s</div>
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={"jr-drawer-item " + item.type}
                        onClick={() => addToFocused({ ...item, source: "library" })}
                      >
                        <span className="jr-drawer-item-icon">{ELEMENT_ICONS[item.type]}</span>
                        <div className="jr-drawer-item-body">
                          <div className="jr-drawer-item-title">{item.title}</div>
                          <div className="jr-drawer-item-sub">{item.sub}</div>
                        </div>
                        <span className="jr-drawer-item-add">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                        </span>
                      </button>
                    ))}
                  </React.Fragment>
                );
              })}
              {libraryItems.length === 0 && (
                <div className="jr-drawer-empty">
                  Nothing of that kind in your library yet. Filter to <em>all</em> to see everything you've made.
                </div>
              )}
            </>
          )}

          {tab === "journey" && (
            <>
              <div className="jr-drawer-section">create a fresh element · born inside this journey</div>
              {JOURNEY_ONLY.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  className={"jr-drawer-item " + item.type}
                  onClick={() => addToFocused(item)}
                >
                  <span className="jr-drawer-item-icon">{ELEMENT_ICONS[item.type]}</span>
                  <div className="jr-drawer-item-body">
                    <div className="jr-drawer-item-title">{item.title}</div>
                    <div className="jr-drawer-item-sub">{item.sub}</div>
                  </div>
                  <span className="jr-drawer-item-add">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </aside>
  );
};

// ─── PHASE 3 COMPONENT (ties Arc + Weeks + Drawer) ─────────────────
const Phase3Compose = {
  Component: ({ data, update }) => {
    const expandedElementId = data.expandedElementId || null;
    const setExpandedElementId = (id) =>
      update((prev) => ({ ...prev, expandedElementId: id }));

    // On first open of Compose, jump focus to the first incomplete week
    // so the drawer always has a meaningful target.
    const autoFocusedRef = React.useRef(false);
    React.useEffect(() => {
      if (autoFocusedRef.current) return;
      autoFocusedRef.current = true;
      const firstIncomplete = data.weeks.findIndex(
        (w) => !w.intent.trim() && w.elements.length === 0
      );
      if (firstIncomplete > 0 && firstIncomplete !== data.focusedWeekIdx) {
        update((prev) => ({ ...prev, focusedWeekIdx: firstIncomplete }));
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const phaseFor = (wIdx) => {
      const w = wIdx + 1;
      return data.phases.find((p) => w >= p.startWeek && w <= p.endWeek);
    };

    const setFocused = (idx) =>
      update((prev) => ({ ...prev, focusedWeekIdx: idx }));

    const updateWeek = (idx, patch) =>
      update((prev) => ({
        ...prev,
        weeks: prev.weeks.map((w, i) => (i === idx ? { ...w, ...patch } : w)),
      }));

    const removeElement = (weekIdx, elId) =>
      update((prev) => ({
        ...prev,
        weeks: prev.weeks.map((w, i) =>
          i === weekIdx ? { ...w, elements: w.elements.filter((e) => e.id !== elId) } : w),
      }));

    const addWeek = () => {
      update((prev) => {
        const newWeek = { id: "w" + Date.now(), intent: "", elements: [], close: "" };
        return { ...prev, weeks: [...prev.weeks, newWeek], durationWeeks: prev.weeks.length + 1 };
      });
    };

    return (
      <>
        <PhaseIntro
          num="03" total={6} name="compose"
          question="Weave the <em>arc</em> together."
          lede="First — what shape, how long, how often. Then the chapters within. Then the weeks themselves: a folio you write into, weaving sessions, audios, prompts, and circles from your library or built for this journey alone."
        />

        <ArcDefiner data={data} update={update} />

        <ArcStrip
          weeks={data.weeks}
          phases={data.phases}
          focusedIdx={data.focusedWeekIdx}
          durationWeeks={data.durationWeeks}
          onFocus={setFocused}
        />

        <div className="jr-weeks">
          {data.weeks.map((w, i) => {
            const ph = phaseFor(i);
            return (
              <WeekCard
                key={w.id}
                weekIdx={i}
                week={w}
                phaseLabel={ph ? ph.name : ""}
                focused={i === data.focusedWeekIdx}
                totalWeeks={data.weeks.length}
                onFocus={() => setFocused(i)}
                onUpdate={(patch) => updateWeek(i, patch)}
                onRemoveElement={(elId) => removeElement(i, elId)}
                recentlyAddedId={data.recentlyAddedId}
                expandedElementId={expandedElementId}
                setExpandedElementId={setExpandedElementId}
              />
            );
          })}
          <button type="button" className="jr-add-week" onClick={addWeek}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            extend the arc by another week
          </button>
        </div>
      </>
    );
  },
  RightPanel: ContentDrawer,
  checklist: (d) => [
    { done: d.durationWeeks > 0,              required: true,  label: "Length of the arc" },
    { done: !!d.cadence,                      required: false, label: "Cadence" },
    { done: d.phases.length >= 2,             required: false, label: "Two or more chapters" },
    { done: d.weeks.filter(w => w.intent.trim()).length >= 3,
      required: true,                                            label: "At least three weeks named" },
    { done: d.weeks.some(w => w.elements.length > 0),
      required: false,                                           label: "Elements woven in" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// PHASE 4 — ENROLLMENT
// Cohort / small group / 1:1 / hybrid
// ══════════════════════════════════════════════════════════════════

const ENROLL_SHAPES = [
  {
    id: "cohort",
    name: "Cohort",
    desc: "Everyone starts on the same day and moves through the arc together. The container holds itself.",
    meta: "one or more start dates",
    viz: (
      <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <circle cx="14" cy="28" r="2.5" fill="currentColor" />
        <circle cx="22" cy="20" r="2.5" fill="currentColor" />
        <circle cx="22" cy="36" r="2.5" fill="currentColor" />
        <circle cx="30" cy="14" r="2.5" fill="currentColor" />
        <circle cx="30" cy="28" r="2.5" fill="currentColor" />
        <circle cx="30" cy="42" r="2.5" fill="currentColor" />
        <path d="M40 28h28" />
        <path d="M62 22l6 6-6 6" />
      </svg>
    ),
  },
  {
    id: "small",
    name: "Small group",
    desc: "Rolling. The next group begins when the small group is full — a tighter container, a faster start.",
    meta: "4–8 people",
    viz: (
      <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <circle cx="22" cy="20" r="2.5" fill="currentColor" />
        <circle cx="34" cy="14" r="2.5" fill="currentColor" />
        <circle cx="40" cy="28" r="2.5" fill="currentColor" />
        <circle cx="34" cy="42" r="2.5" fill="currentColor" />
        <circle cx="22" cy="36" r="2.5" fill="currentColor" />
        <path d="M50 28h18" />
        <path d="M62 22l6 6-6 6" />
      </svg>
    ),
  },
  {
    id: "one_on_one",
    name: "One-to-one",
    desc: "Each client gets a personalised arc starting when they book. The deepest container, only you and them.",
    meta: "tailored",
    viz: (
      <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <circle cx="20" cy="28" r="3.5" fill="currentColor" />
        <path d="M30 28h32" />
        <circle cx="64" cy="28" r="3.5" />
        <path d="M48 14v28" stroke-dasharray="2 3" />
      </svg>
    ),
  },
  {
    id: "hybrid",
    name: "Hybrid",
    desc: "A cohort for the shared rhythm, plus 1:1 sessions woven in for what the cohort can't hold alone.",
    meta: "cohort + 1:1",
    viz: (
      <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <circle cx="14" cy="20" r="2.2" fill="currentColor" />
        <circle cx="22" cy="14" r="2.2" fill="currentColor" />
        <circle cx="22" cy="26" r="2.2" fill="currentColor" />
        <circle cx="30" cy="20" r="2.2" fill="currentColor" />
        <path d="M40 20h12" />
        <path d="M48 16l4 4-4 4" />
        <circle cx="20" cy="42" r="2.6" />
        <path d="M30 42h12" />
        <circle cx="50" cy="42" r="2.6" />
      </svg>
    ),
  },
];

const CohortEditor = ({ cohorts, update }) => {
  const setCohort = (idx, field, value) =>
    update((prev) => ({
      ...prev,
      cohorts: prev.cohorts.map((c, i) => (i === idx ? { ...c, [field]: value } : c)),
    }));
  const addCohort = () =>
    update((prev) => ({
      ...prev,
      cohorts: [...prev.cohorts, { id: "c" + Date.now(), name: "New cohort", startDate: "", capacity: 12 }],
    }));
  const removeCohort = (idx) =>
    update((prev) => ({
      ...prev,
      cohorts: prev.cohorts.filter((_, i) => i !== idx),
    }));

  return (
    <div className="jr-cohort-block">
      <div className="jr-cohort-eyebrow">cohorts you'll open</div>
      <div className="jr-cohorts">
        {cohorts.map((c, idx) => (
          <div className="jr-cohort" key={c.id}>
            <input
              className="jr-cohort-name"
              value={c.name}
              placeholder="name the cohort"
              onChange={(e) => setCohort(idx, "name", e.target.value)}
            />
            <input
              type="date"
              className="jr-cohort-date"
              value={c.startDate}
              onChange={(e) => setCohort(idx, "startDate", e.target.value)}
            />
            <label className="jr-cohort-cap">
              <input
                type="number" min={2} max={50}
                value={c.capacity}
                onChange={(e) => setCohort(idx, "capacity", Number(e.target.value))}
              />
              <span>people</span>
            </label>
            <button
              className="jr-cohort-remove" type="button"
              onClick={() => removeCohort(idx)} aria-label="Remove cohort"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
            </button>
          </div>
        ))}
      </div>
      <button className="jr-cohort-add" type="button" onClick={addCohort}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        open another cohort
      </button>
    </div>
  );
};

const Phase4Enrollment = {
  Component: ({ data, update }) => (
    <>
      <PhaseIntro
        num="04" total={6} name="enrollment"
        question="How do they <em>join</em> you?"
        lede="A journey can hold many people together, a small handful, or one. Choose the container that lets you hold this work without thinning yourself."
      />

      <Field label="the enrollment shape" required>
        <div className="jr-enroll-shapes">
          {ENROLL_SHAPES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={"jr-enroll-shape" + (data.enrollShape === s.id ? " active" : "")}
              onClick={() => update("enrollShape", s.id)}
            >
              <span className="jr-enroll-shape-viz">{s.viz}</span>
              <span className="jr-enroll-shape-name">{s.name}</span>
              <span className="jr-enroll-shape-desc">{s.desc}</span>
              <span className="jr-enroll-shape-meta">{s.meta}</span>
            </button>
          ))}
        </div>
      </Field>

      {(data.enrollShape === "cohort" || data.enrollShape === "hybrid") && (
        <CohortEditor cohorts={data.cohorts} update={update} />
      )}

      {data.enrollShape === "small" && (
        <Field label="size of each small group"
          hint="The next group opens when the previous one fills. Most practitioners hold this between four and eight.">
          <input
            type="number" min={2} max={12}
            className="cr-input-line"
            style={{ maxWidth: 120 }}
            value={data.smallGroupCap}
            onChange={(e) => update("smallGroupCap", Number(e.target.value))}
          />
        </Field>
      )}

      {data.enrollShape === "one_on_one" && (
        <Field label="how custom is each arc?"
          hint="With 1:1 you can either hold the same arc with each client, or co-author every arc together at the start.">
          <button
            type="button"
            className={"cr-toggle" + (data.oneOnOneCustom ? " active" : "")}
            onClick={() => update("oneOnOneCustom", !data.oneOnOneCustom)}
          >
            <span className="cr-toggle-switch" />
            <span className="cr-toggle-body">
              <span className="cr-toggle-title">Co-author each arc at the start</span>
              <span className="cr-toggle-desc">A 90-minute mapping session at the beginning shapes the journey to this person. Off = everyone moves through the same arc.</span>
            </span>
          </button>
        </Field>
      )}

      <Field label="how people join"
        hint="A short application gives you (and them) a chance to feel the fit before the work begins. Recommended for journeys longer than four weeks.">
        <button
          type="button"
          className={"cr-toggle" + (data.applicationGated ? " active" : "")}
          onClick={() => update("applicationGated", !data.applicationGated)}
        >
          <span className="cr-toggle-switch" />
          <span className="cr-toggle-body">
            <span className="cr-toggle-title">An application sits before enrolment</span>
            <span className="cr-toggle-desc">A short form — what they're carrying, what they're hoping for. You read it before accepting them in.</span>
          </span>
        </button>
      </Field>
    </>
  ),
  checklist: (d) => [
    { done: !!d.enrollShape, required: true, label: "Enrollment shape" },
    { done: d.enrollShape === "cohort"
        ? d.cohorts.length > 0
        : d.enrollShape === "small"
          ? d.smallGroupCap > 0
          : true,
      required: false, label: d.enrollShape === "cohort" ? "Cohort dates set" : "Container sized" },
    { done: true, required: false, label: d.applicationGated ? "Application gate on" : "Application gate off" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// PHASE 5 — EXCHANGE (payment plans + scholarships)
// ══════════════════════════════════════════════════════════════════


const PAY_PLANS = [
  { id: "once",    title: "All at once",  sub: "one payment at enrollment, the simplest" },
  { id: "monthly", title: "Monthly",      sub: "split across the months the journey spans" },
  { id: "weekly",  title: "Weekly",       sub: "small amounts, week by week — gentler on the wallet" },
];

const REFUND_OPTS = [
  { value: "7d",  label: "7",  unit: "days" },
  { value: "14d", label: "14", unit: "days" },
  { value: "21d", label: "21", unit: "days" },
  { value: "30d", label: "30", unit: "days" },
];

const CURRENCY_SYM_J = { GBP: "£", USD: "$", EUR: "€", CAD: "$", AUD: "$" };

const Phase6Exchange = {
  Component: ({ data, update }) => {
    const sym = CURRENCY_SYM_J[data.currency] || "£";
    const youKeep = Math.round(data.price * 0.85);
    const months = Math.max(1, Math.round(data.durationWeeks / 4));
    const perMonth = Math.round(data.price / months);
    const perWeek  = Math.round(data.price / data.durationWeeks);

    return (
      <>
        <PhaseIntro
          num="05" total={6} name="exchange"
          question="What's the <em>exchange</em>?"
          lede="A long journey asks more — of the practitioner, of the client. The price should reflect what it actually holds, and the plan should let it stay reachable for the right people."
        />

        <Field label="full price of the journey" required>
          <div className="cr-money">
            <select
              className="cr-money-currency"
              value={data.currency}
              onChange={(e) => update("currency", e.target.value)}
            >
              <option value="GBP">GBP</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="CAD">CAD</option>
              <option value="AUD">AUD</option>
            </select>
            <span className="cr-money-symbol">{sym}</span>
            <input
              type="number" min={0} step={50}
              className="cr-money-input"
              value={data.price || ""}
              onChange={(e) => update("price", Number(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="cr-split-foot">
            you keep <strong>{sym}{youKeep}</strong> of every {sym}{data.price || 0} · Heelar takes 15% to keep the platform running
          </div>
        </Field>

        <Field label="payment plan"
          hint="A long journey shouldn't ask for all of it on day one. Most practitioners offer monthly across the arc.">
          <div className="jr-pay-plan">
            {PAY_PLANS.map((p) => {
              let math = null;
              if (p.id === "monthly")  math = `~${sym}${perMonth} × ${months} months`;
              else if (p.id === "weekly") math = `~${sym}${perWeek} × ${data.durationWeeks} weeks`;
              else if (p.id === "once") math = `one payment of ${sym}${data.price}`;
              return (
                <button
                  key={p.id}
                  type="button"
                  className={"jr-pay-plan-opt" + (data.paymentPlan === p.id ? " active" : "")}
                  onClick={() => update("paymentPlan", p.id)}
                >
                  <div className="jr-pay-plan-opt-title">{p.title}</div>
                  <div className="jr-pay-plan-opt-sub">{p.sub}</div>
                  <div className="jr-pay-plan-opt-math">{math}</div>
                </button>
              );
            })}
          </div>
        </Field>

        <Field label="scholarship slots"
          hint="Hold one or two places in every cohort for someone who can't afford the full price. They apply through a short form; you decide who gets in.">
          <div className="cr-stepper" style={{ maxWidth: 320 }}>
            <button
              className="cr-stepper-btn" type="button"
              onClick={() => update("scholarshipSlots", Math.max(0, data.scholarshipSlots - 1))}
              disabled={data.scholarshipSlots <= 0}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14" /></svg>
            </button>
            <div className="cr-stepper-value">
              <span className="cr-stepper-n">{data.scholarshipSlots}</span>
              <span className="cr-stepper-u">scholarship{data.scholarshipSlots === 1 ? "" : "s"} per cohort</span>
            </div>
            <button
              className="cr-stepper-btn" type="button"
              onClick={() => update("scholarshipSlots", Math.min(10, data.scholarshipSlots + 1))}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </button>
          </div>
        </Field>

        <Field label="when plans change"
          hint="A long journey usually has a wider refund window than a session. Three weeks gives them time to feel the arc before deciding.">
          <div className="cr-sentence">
            <span className="cr-sentence-text">Clients can withdraw, fully refunded, within</span>
            <span className="cr-sentence-pick">
              <Chips options={REFUND_OPTS} value={data.refundWindow} onChange={(v) => update("refundWindow", v)} />
            </span>
            <span className="cr-sentence-text">of the start.</span>
          </div>
        </Field>
      </>
    );
  },
  checklist: (d) => [
    { done: d.price > 0,             required: true,  label: "Set a price" },
    { done: !!d.paymentPlan,         required: false, label: "Choose a payment plan" },
    { done: d.scholarshipSlots >= 0, required: false, label: `${d.scholarshipSlots} scholarship slot${d.scholarshipSlots === 1 ? "" : "s"}` },
    { done: !!d.refundWindow,        required: false, label: "Refund window" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// PHASE 7 — THE CLOSE
// Summary cards + the editorial close (writing surface on night-indigo)
// ══════════════════════════════════════════════════════════════════

const ENROLL_LABEL = {
  cohort: "Cohort-based",
  small:  "Small group, rolling",
  one_on_one: "One-to-one",
  hybrid: "Cohort + 1:1 hybrid",
};

const ReviewCardJ = ({ num, name, onEdit, primary, secondary }) => (
  <div className="cr-review-card">
    <div className="cr-review-card-eyebrow">
      <span>{num} · {name}</span>
    </div>
    <div className="cr-review-card-body">
      <strong>{primary}</strong>
      {secondary.filter(Boolean).map((line, i) => <span key={i}>{line}</span>)}
    </div>
    <button type="button" className="cr-review-card-edit" onClick={onEdit}>
      edit this phase
      <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
    </button>
  </div>
);

const Phase7Close = {
  Component: ({ data, update, goTo }) => {
    const sym = CURRENCY_SYM_J[data.currency] || "£";
    const weeksWritten = data.weeks.filter(w => w.intent.trim() || w.elements.length > 0).length;
    const elementCount = data.weeks.reduce((acc, w) => acc + w.elements.length, 0);

    return (
      <>
        <PhaseIntro
          num="06" total={6} name="the close"
          question="One <em>last page</em>."
          lede="Read the whole arc once more, then write the line that closes it — the one your clients see on their last day in the journey. Not a thank-you. A real ending."
        />

        <div className="cr-review-grid">
          <ReviewCardJ
            num="01" name="intent" onEdit={() => goTo(0)}
            primary={data.title.trim() || <em style={{ fontStyle: "italic", color: "var(--sand-500)" }}>Untitled</em>}
            secondary={[
              data.tagline.trim() || "— no tagline yet",
              data.intent.trim() ? "with opening words" : "no opening words",
            ]}
          />
          <ReviewCardJ
            num="02" name="description" onEdit={() => goTo(1)}
            primary={data.description.trim()
              ? data.description.split("\n\n")[0].slice(0, 80) + (data.description.length > 80 ? "…" : "")
              : "— no description"}
            secondary={[
              `${data.expectations.filter(Boolean).length} things to expect`,
              [data.prep, data.bring, data.aftercare].filter(Boolean).length
                ? "things to know written" : null,
            ]}
          />
          <ReviewCardJ
            num="03" name="compose" onEdit={() => goTo(2)}
            primary={`${data.durationWeeks}-week arc · ${data.cadence}`}
            secondary={[
              `${data.phases.length} chapter${data.phases.length === 1 ? "" : "s"} · ${weeksWritten}/${data.durationWeeks} weeks written`,
              `${elementCount} element${elementCount === 1 ? "" : "s"} woven in`,
            ]}
          />
          <ReviewCardJ
            num="04" name="enrollment" onEdit={() => goTo(3)}
            primary={ENROLL_LABEL[data.enrollShape] || "—"}
            secondary={[
              data.enrollShape === "cohort"
                ? `${data.cohorts.length} cohort${data.cohorts.length === 1 ? "" : "s"} planned`
                : data.enrollShape === "small"
                  ? `Groups of ${data.smallGroupCap}`
                  : data.enrollShape === "one_on_one"
                    ? (data.oneOnOneCustom ? "Co-authored per client" : "Same arc for everyone")
                    : "Cohort with 1:1 woven in",
              data.applicationGated ? "Application gates entry" : "Open enrolment",
            ]}
          />
          <ReviewCardJ
            num="05" name="exchange" onEdit={() => goTo(4)}
            primary={data.price > 0 ? `${sym}${data.price} · ${data.paymentPlan}` : "— no price"}
            secondary={[
              data.price > 0 ? `You keep ${sym}${Math.round(data.price * 0.85)}` : null,
              `${data.scholarshipSlots} scholarship slot${data.scholarshipSlots === 1 ? "" : "s"}`,
              `Refund within ${data.refundWindow}`,
            ]}
          />
        </div>

        <div className="jr-close-card">
          <div className="jr-close-eyebrow">the last line · seen on closing day</div>
          <div className="jr-close-title">
            What do they <em>carry forward</em>?
          </div>
          <div className="jr-close-helper">
            One italic line, set large on the closing screen of the journey. Not a sign-off. A real
            ending — something you'd write on the last page of a book.
          </div>

          <textarea
            className="jr-close-input"
            placeholder="The change you came for has already started. Keep noticing."
            value={data.closeLine}
            onChange={(e) => update("closeLine", e.target.value)}
            rows={2}
          />

          <div className="jr-close-foot">
            <div className="jr-close-sig">— signed with your practitioner mark on Heelar</div>
            <button type="button" className="jr-close-publish">
              Seal it · publish the journey
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </>
    );
  },
  checklist: (d) => [
    { done: !!d.title.trim(),       required: true,  label: "Has a name" },
    { done: !!d.description.trim(), required: false, label: "Has a description" },
    { done: d.weeks.filter(w => w.intent.trim()).length >= 3, required: true, label: "Weeks composed" },
    { done: d.price > 0,            required: true,  label: "Has a price" },
    { done: !!d.closeLine.trim(),   required: false, label: "Closing line written" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// EXPORT
// ══════════════════════════════════════════════════════════════════

window.JourneyPhases = [
  JPhase1,           // 01 Intent (reused from Session)
  JPhase2,           // 02 Description (reused from Session)
  Phase3Compose,     // 03 Compose — the marquee
  Phase4Enrollment,  // 04 Enrollment
  Phase6Exchange,    // 05 Exchange
  Phase7Close,       // 06 The close
];
