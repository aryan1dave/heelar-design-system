/* eslint-disable */
// Session phases — one component per phase. Each exports { Component, checklist(data) }.
// Phases 1–7 are all fully designed.
const Icons = window.HSIcons;

// ════════════════════════════════════════════════════════════════════
// SHARED FIELD ATOMS
// ════════════════════════════════════════════════════════════════════

const Field = ({ label, required, hint, children }) => (
  <div className="cr-field">
    {label && <div className={"cr-field-label" + (required ? " required" : "")}>{label}</div>}
    {children}
    {hint && <div className="cr-field-hint">{hint}</div>}
  </div>
);

const PhaseIntro = ({ num, total, name, question, lede }) => (
  <div className="cr-phase-intro">
    <div className="cr-phase-eyebrow">
      <span className="num">phase {num} of {String(total).padStart(2, '0')}</span>
      · {name}
    </div>
    <h1 className="cr-phase-q" dangerouslySetInnerHTML={{ __html: question }} />
    <p className="cr-phase-lede">{lede}</p>
  </div>
);

const Bullets = ({ items, onChange, placeholder = "A single sentence…", min = 1, max = 6 }) => {
  const update = (i, v) => {
    const next = [...items];
    next[i] = v;
    onChange(next);
  };
  const add = () => onChange([...items, ""]);
  const remove = (i) => {
    const next = items.filter((_, idx) => idx !== i);
    onChange(next.length ? next : [""]);
  };
  return (
    <div className="cr-bullets">
      {items.map((it, i) => (
        <div className="cr-bullet" key={i}>
          <span className="cr-bullet-dot" />
          <input
            value={it}
            placeholder={placeholder}
            onChange={(e) => update(i, e.target.value)}
          />
          {items.length > min && (
            <button className="cr-bullet-remove" onClick={() => remove(i)} aria-label="Remove">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
            </button>
          )}
        </div>
      ))}
      {items.length < max && (
        <button className="cr-bullet-add" onClick={add}>
          <Icons.plus size={13} stroke={1.8} />
          <span>add another</span>
        </button>
      )}
    </div>
  );
};

// ════════════════════════════════════════════════════════════════════
// PHASE 1 — INTENT
// (existing canon — name, tagline, pillar, intent prose)
// Strings are parameterized by `kind` so Course/Workshop/Circle/Journey
// don't end up saying "session" everywhere.
// ════════════════════════════════════════════════════════════════════

const PILLARS = [
  { id: "heart", label: "Heart" },
  { id: "body",  label: "Body" },
  { id: "mind",  label: "Mind" },
  { id: "soul",  label: "Soul" },
];

// Per-kind copy for the Intent + Description phases
const KIND_COPY = {
  session: {
    noun: "session",
    inside: "the session",
    titlePh: "A 1:1 somatic settling…",
    taglinePh: "A space where the body remembers it knows how to soften.",
    intentPh: "When a client lands on this session's page, what is the first thing you want them to feel? Write a few lines, as if speaking directly to one person.",
    descPh: "You arrive carrying whatever the day has left in your body — the tightness in the chest, the hum behind the eyes, the shoulders that have been doing too much. We begin here, with what's already true.\n\nThe hour moves slowly. Some breath, some stillness, a few prompts that help the body remember it knows how to soften…",
    bulletPh: "A single sentence about one moment of the session…",
  },
  course: {
    noun: "course",
    inside: "the course",
    titlePh: "The body remembering",
    taglinePh: "Eight weeks to remember what the body already knows.",
    intentPh: "When someone lands on this course's page, what is the first thing you want them to feel? Write a few lines, as if speaking directly to one person.",
    descPh: "Over these weeks, we're tracing one quiet thread — the way the body holds what the mind hasn't yet caught up with. Each module builds gently on the last.\n\nThere's a daily practice you'll come to know by heart, and two live calls per month where we meet as a cohort…",
    bulletPh: "A single sentence about one piece of the course…",
  },
  workshop: {
    noun: "workshop",
    inside: "the day itself",
    titlePh: "Solstice gathering",
    taglinePh: "An afternoon held for what asks to be heard.",
    intentPh: "When someone lands on this workshop's page, what is the first thing you want them to feel? Write a few lines, as if speaking directly to one person.",
    descPh: "We gather for an afternoon, twelve of us in a room. The work moves between breath, body, and a few prompts that ask the harder questions gently.\n\nNo prerequisites. No performance. Leave with one practice to carry into the days that follow…",
    bulletPh: "A single sentence about one moment of the workshop…",
  },
  circle: {
    noun: "circle",
    inside: "the room",
    titlePh: "Tuesday evening circle",
    taglinePh: "A small room that returns each week.",
    intentPh: "When someone lands on this circle's page, what is the first thing you want them to feel? Write a few lines, as if speaking directly to one person.",
    descPh: "We meet on Tuesdays at 19:00, every week, for ninety minutes. The same people, the same hour. Slowly, the room learns its own rhythm.\n\nBetween meetings we share what's surfacing in our private circle space — a seed prompt from me, replies from anyone moved to write…",
    bulletPh: "A single sentence about what it feels like inside the circle…",
  },
  journey: {
    noun: "journey",
    inside: "the arc",
    titlePh: "Re-arrival",
    taglinePh: "A long arc — held for the season, not the hour.",
    intentPh: "When someone lands on this journey's page, what is the first thing you want them to feel? Write a few lines, as if speaking directly to one person.",
    descPh: "Over the months of this journey, we're walking together through something that asks for time. The shape is six chapters, built across twenty-four weeks.\n\nEach week weaves a few practices, a live circle, and a journal prompt I've written for the moment of the arc you're in…",
    bulletPh: "A single sentence about one piece of the arc…",
  },
  audio: {
    noun: "audio",
    inside: "the practice",
    titlePh: "First settling — a twenty-minute body scan",
    taglinePh: "Twenty minutes for the body to remember it can soften.",
    intentPh: "When a listener taps play, what is the first thing you want them to feel? Write a few lines, as if speaking directly to one person.",
    descPh: "You'll lie down, or settle somewhere quiet. Twenty minutes of guided breath and body scan, with three soft bells marking the arc.\n\nWear headphones if you have them. End with three slow breaths before opening your eyes…",
    bulletPh: "A single sentence about one part of the practice…",
  },
  video: {
    noun: "video",
    inside: "the recording",
    titlePh: "On softening — an eight-minute talk",
    taglinePh: "A short piece on what the body asks for when we stop performing.",
    intentPh: "When a viewer presses play, what is the first thing you want them to land in? Write a few lines, as if speaking directly to one person.",
    descPh: "Eight minutes on how the body responds to softness — three ways tension holds itself in place, and a short practice you can try as you watch.\n\nBest watched at a quiet moment, not at the end of a long day…",
    bulletPh: "A single sentence about one moment of the video…",
  },
};

const Phase1Intent = {
  Component: ({ data, update, total = 7, kind = "session" }) => {
    const copy = KIND_COPY[kind] || KIND_COPY.session;
    return (
    <>
      <PhaseIntro
        num="01" total={total} name="intent"
        question="What are you <em>holding</em> here?"
        lede={`Begin with the essence. Give the ${copy.noun} a working name, a short line that tells a client what it is, and a few words about who it's for. The detail comes later — for now, just the bones.`}
      />

      <Field label={`name this ${copy.noun}`} required>
        <input
          className="cr-input-title"
          placeholder={copy.titlePh}
          value={data.title}
          onChange={(e) => update("title", e.target.value)}
        />
      </Field>

      <Field label="a short line for clients">
        <input
          className="cr-input-sub"
          placeholder={copy.taglinePh}
          value={data.tagline}
          onChange={(e) => update("tagline", e.target.value)}
        />
      </Field>

      <Field
        label="anchor it to a pillar"
        hint="Where on the body of practice does this sit? You can choose another later."
      >
        <div className="cr-pillars">
          {PILLARS.map((p) => (
            <button
              key={p.id}
              className={"cr-pillar" + (data.pillar === p.id ? " active" : "")}
              onClick={() => update("pillar", p.id)}
            >
              <span className="dot" />
              {p.label}
            </button>
          ))}
        </div>
      </Field>

      <Field
        label="first words for clients"
        hint={`This becomes the opening paragraph of the ${copy.noun}'s public page. Italic, warm, short.`}
      >
        <textarea
          className="cr-textarea"
          placeholder={copy.intentPh}
          value={data.intent}
          onChange={(e) => update("intent", e.target.value)}
        />
      </Field>
    </>
    );
  },
  checklist: (d) => [
    { done: !!d.title.trim(),   required: true,  label: "Give it a name" },
    { done: !!d.tagline.trim(), required: false, label: "Write a short tagline" },
    { done: !!d.pillar,         required: false, label: "Anchor it to a pillar" },
    { done: !!d.intent.trim(),  required: false, label: "First words for clients" },
  ],
};

// ════════════════════════════════════════════════════════════════════
// PHASE 2 — DESCRIPTION
// The writing surface. Description as long-form. Gallery as a bento.
// Expectations as a list of welcome-letter bullets. Things-to-know as
// three short pieces of practical guidance.
// ════════════════════════════════════════════════════════════════════

const Phase2Description = {
  Component: ({ data, update, total = 7, kind = "session" }) => {
    const copy = KIND_COPY[kind] || KIND_COPY.session;
    return (
    <>
      <PhaseIntro
        num="02" total={total} name="description"
        question="Say more, in <em>your own voice</em>."
        lede="Describe what happens — what clients will feel, experience, learn. Write it as a letter to one person, not as marketing copy. The page builds itself around what you write here."
      />

      {/* Long description — writing-surface treatment */}
      <Field
        label="the description"
        hint={`Three to six short paragraphs. Speak from inside ${copy.inside} — not about it. Italic shows up wherever you mark a phrase with single asterisks.`}
      >
        <textarea
          className="cr-textarea cr-textarea-long"
          style={{ minHeight: 220, fontSize: 15, lineHeight: 1.7 }}
          placeholder={copy.descPh}
          value={data.description}
          onChange={(e) => update("description", e.target.value)}
        />
      </Field>

      {/* Gallery — bento upload zone */}
      <Field
        label="gallery"
        hint="Up to six images. The first is the cover. Landscape, calm, real."
      >
        <div className="cr-gallery">
          <button className="cr-gallery-cell large">
            <Icons.eye size={20} stroke={1.3} />
            <span>cover image</span>
          </button>
          <button className="cr-gallery-cell">
            <Icons.plus size={16} stroke={1.5} />
            <span>add</span>
          </button>
          <button className="cr-gallery-cell">
            <Icons.plus size={16} stroke={1.5} />
            <span>add</span>
          </button>
          <button className="cr-gallery-cell">
            <Icons.plus size={16} stroke={1.5} />
            <span>add</span>
          </button>
          <button className="cr-gallery-cell">
            <Icons.plus size={16} stroke={1.5} />
            <span>add</span>
          </button>
        </div>
      </Field>

      {/* What to expect — bullet list */}
      <Field
        label="what to expect"
        hint="Three to five short lines. These appear as a calm welcome-letter on the public page."
      >
        <Bullets
          items={data.expectations}
          onChange={(v) => update("expectations", v)}
          placeholder={copy.bulletPh}
        />
      </Field>

      {/* Things to know — 3 col */}
      <Field
        label="things to know"
        hint="Three short pieces of practical guidance. Each can be a paragraph or a list — your call."
      >
        <div className="cr-accordion">
          <div className="cr-accordion-col">
            <div className="cr-accordion-title">prep</div>
            <textarea
              className="cr-accordion-textarea"
              placeholder="What to do or notice in the hour before. Quiet room, water nearby, a few minutes without screens…"
              value={data.prep}
              onChange={(e) => update("prep", e.target.value)}
            />
          </div>
          <div className="cr-accordion-col">
            <div className="cr-accordion-title">what to bring</div>
            <textarea
              className="cr-accordion-textarea"
              placeholder="A blanket, a journal, comfortable clothing. Nothing is required — these only if they help."
              value={data.bring}
              onChange={(e) => update("bring", e.target.value)}
            />
          </div>
          <div className="cr-accordion-col">
            <div className="cr-accordion-title">after care</div>
            <textarea
              className="cr-accordion-textarea"
              placeholder="The hours that follow. Light food, slow movement, maybe a walk. What you've moved will keep settling."
              value={data.aftercare}
              onChange={(e) => update("aftercare", e.target.value)}
            />
          </div>
        </div>
      </Field>
    </>
    );
  },
  checklist: (d) => [
    { done: d.description.trim().length > 80, required: true,  label: "Write the description" },
    { done: false,                            required: false, label: "Add a cover image" },
    { done: d.expectations.filter(Boolean).length >= 3, required: false, label: "Three things to expect" },
    { done: !!(d.prep || d.bring || d.aftercare), required: false, label: "Things to know" },
  ],
};

// ════════════════════════════════════════════════════════════════════
// PHASE 3 — SHAPE
// The container — group form, modality, duration, capacity, level.
// This phase is about choosing, not writing.

const SHAPES = [
  {
    id: "1on1",
    name: "1:1",
    desc: "Just you and one person, in their own moment.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="12" r="3.5" />
        <circle cx="22" cy="12" r="3.5" />
        <path d="M5 25c0-3 2.2-5 5-5h0c2.8 0 5 2 5 5" />
        <path d="M17 25c0-3 2.2-5 5-5h0c2.8 0 5 2 5 5" />
      </svg>
    ),
  },
  {
    id: "small",
    name: "Small group",
    desc: "Two to eight people, held as a single field.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="10" r="3" />
        <circle cx="7"  cy="13" r="2.5" />
        <circle cx="25" cy="13" r="2.5" />
        <path d="M10 25c0-3 2.7-5 6-5s6 2 6 5" />
        <path d="M3 27c0-2.5 2-4 4.5-4M29 27c0-2.5-2-4-4.5-4" />
      </svg>
    ),
  },
  {
    id: "open",
    name: "Open gathering",
    desc: "A larger circle. Eight or more, held loosely.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="11" />
        <circle cx="16" cy="9" r="1.6" fill="currentColor" />
        <circle cx="23" cy="13" r="1.6" fill="currentColor" />
        <circle cx="23" cy="19" r="1.6" fill="currentColor" />
        <circle cx="16" cy="23" r="1.6" fill="currentColor" />
        <circle cx="9" cy="19" r="1.6" fill="currentColor" />
        <circle cx="9" cy="13" r="1.6" fill="currentColor" />
      </svg>
    ),
  },
];

const MODES = [
  {
    id: "online",
    name: "Online",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3.5" width="12" height="8" rx="1.5" />
        <path d="M5.5 14h5" />
      </svg>
    ),
  },
  {
    id: "inperson",
    name: "In person",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 14s-5-4.5-5-8.5a5 5 0 0 1 10 0c0 4-5 8.5-5 8.5z" />
        <circle cx="8" cy="5.5" r="1.8" />
      </svg>
    ),
  },
  {
    id: "hybrid",
    name: "Either way",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="5.5" cy="8" r="3" />
        <circle cx="10.5" cy="8" r="3" />
      </svg>
    ),
  },
];

const DURATIONS = [45, 60, 75, 90, 120];

const DurationChips = ({ value, onChange }) => {
  const [editing, setEditing] = React.useState(false);
  const isPreset = DURATIONS.includes(value);
  return (
    <div className="cr-duration">
      {DURATIONS.map((d) => (
        <button
          key={d}
          className={"cr-duration-chip" + (value === d ? " active" : "")}
          onClick={() => { setEditing(false); onChange(d); }}
        >
          {d} <span>min</span>
        </button>
      ))}
      {editing || !isPreset ? (
        <input
          autoFocus
          type="number"
          className="cr-duration-custom-input"
          value={value || ""}
          min={5}
          max={480}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          onBlur={() => setEditing(false)}
          placeholder="min"
        />
      ) : (
        <button
          className="cr-duration-chip cr-duration-custom"
          onClick={() => setEditing(true)}
        >
          <Icons.plus size={11} stroke={1.8} />
          Custom
        </button>
      )}
    </div>
  );
};

const CapacityStepper = ({ value, onChange, min = 2, max = 30 }) => (
  <div className="cr-stepper">
    <button
      className="cr-stepper-btn"
      onClick={() => onChange(Math.max(min, value - 1))}
      disabled={value <= min}
      aria-label="Decrease"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14" /></svg>
    </button>
    <div className="cr-stepper-value">
      <span className="cr-stepper-n">{value}</span>
      <span className="cr-stepper-u">people, at most</span>
    </div>
    <button
      className="cr-stepper-btn"
      onClick={() => onChange(Math.min(max, value + 1))}
      disabled={value >= max}
      aria-label="Increase"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
    </button>
  </div>
);

const LEVELS = [
  { id: "anyone", name: "Anyone",        sub: "curiosity is enough" },
  { id: "some",   name: "Some practice", sub: "familiar with the work" },
  { id: "deeper", name: "Deepening",     sub: "existing practitioners" },
];

const Phase3Shape = {
  Component: ({ data, update }) => {
    const isGroup = data.shape !== "1on1";
    return (
      <>
        <PhaseIntro
          num="03" total={7} name="shape"
          question="What <em>shape</em> does it take?"
          lede="The container of the session — who's there, how long, where it lives. These are the dimensions that decide what a single hour of your work actually feels like."
        />

        <Field label="the shape it takes" required>
          <div className="cr-shape-grid">
            {SHAPES.map((s) => (
              <button
                key={s.id}
                className={"cr-shape" + (data.shape === s.id ? " active" : "")}
                onClick={() => update("shape", s.id)}
              >
                <span className="cr-shape-icon">{s.icon}</span>
                <span className="cr-shape-name">{s.name}</span>
                <span className="cr-shape-desc">{s.desc}</span>
              </button>
            ))}
          </div>
        </Field>

        <Field
          label="where it lives"
          required
          hint="‘Either way’ means a client can choose at the time of booking. If you choose in-person or either-way, set the venue just below."
        >
          <div className="cr-modes">
            {MODES.map((m) => (
              <button
                key={m.id}
                className={"cr-mode" + (data.modality === m.id ? " active" : "")}
                onClick={() => update("modality", m.id)}
              >
                {m.icon}
                {m.name}
              </button>
            ))}
          </div>
        </Field>

        {(data.modality === "inperson" || data.modality === "hybrid") && (
          <>
            <Field label="the venue" required>
              <input
                className="cr-input-line"
                placeholder="Studio name or the room you hold"
                value={data.venueName}
                onChange={(e) => update("venueName", e.target.value)}
              />
            </Field>
            <Field
              label="the address"
              required
              hint="Shared with clients once they book — not visible publicly."
            >
              <textarea
                className="cr-textarea cr-textarea-short"
                placeholder={"14 Hawley Crescent\nCamden, London NW1 8NP\nUnited Kingdom"}
                value={data.venueAddress}
                onChange={(e) => update("venueAddress", e.target.value)}
              />
            </Field>
            <Field
              label="arrival & access"
              hint="How to find it, where to park, which buzzer, accessibility notes. The kind of thing you'd tell a friend."
            >
              <textarea
                className="cr-textarea cr-textarea-short"
                placeholder="Use the back entrance with the green door — buzz ‘2A’. Street parking is metered until 18:00. There's a lift, but the studio itself is up two steps."
                value={data.arrivalNotes}
                onChange={(e) => update("arrivalNotes", e.target.value)}
              />
            </Field>
          </>
        )}

        <Field
          label="how long"
          hint="Most clients can hold sixty minutes well. Longer is for deeper work; shorter for tune-ups and check-ins."
        >
          <DurationChips value={data.duration} onChange={(v) => update("duration", v)} />
        </Field>

        {isGroup && (
          <Field
            label="how many, at most"
            hint="The cap, not the ideal. A small group of three is still a small group."
          >
            <CapacityStepper
              value={data.capacity}
              onChange={(v) => update("capacity", v)}
              min={2}
              max={data.shape === "open" ? 30 : 12}
            />
          </Field>
        )}

        <Field
          label="who this is for"
          hint="Heelar leans inclusive — ‘anyone’ is the right default for most sessions. Mark a higher threshold only when the work genuinely asks for it."
        >
          <div className="cr-levels">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                className={"cr-level" + (data.level === l.id ? " active" : "")}
                onClick={() => update("level", l.id)}
              >
                {l.name}
                <small>{l.sub}</small>
              </button>
            ))}
          </div>
        </Field>
      </>
    );
  },
  checklist: (d) => {
    const isLocal = d.modality === "inperson" || d.modality === "hybrid";
    const items = [
      { done: !!d.shape,    required: true,  label: "Choose a shape" },
      { done: !!d.modality, required: true,  label: "Choose where it lives" },
    ];
    if (isLocal) {
      items.push({ done: !!d.venueName.trim(),    required: true, label: "Name the venue" });
      items.push({ done: !!d.venueAddress.trim(), required: true, label: "Set the address" });
    }
    items.push({ done: !!d.duration, required: false, label: "Set a duration" });
    items.push({ done: d.shape === "1on1" || d.capacity > 0, required: false, label: "Set capacity" });
    items.push({ done: !!d.level,    required: false, label: "Say who it's for" });
    return items;
  },
};

// PHASE 4 — AVAILABILITY
// How this session interacts with the practitioner's scheduling system.
// Inheritance is the default; override is opt-in.

const DAY_NAMES = [
  { id: "mon", letter: "M" },
  { id: "tue", letter: "T" },
  { id: "wed", letter: "W" },
  { id: "thu", letter: "T" },
  { id: "fri", letter: "F" },
  { id: "sat", letter: "S" },
  { id: "sun", letter: "S" },
];

// Generic pill-chip selector (reuses .cr-duration styles — the class
// name is historical, the visual is general-purpose).
const Chips = ({ options, value, onChange }) => (
  <div className="cr-duration">
    {options.map((o) => (
      <button
        key={String(o.value)}
        className={"cr-duration-chip" + (value === o.value ? " active" : "")}
        onClick={() => onChange(o.value)}
      >
        {o.label}{o.unit && <span>{o.unit}</span>}
      </button>
    ))}
  </div>
);

const ADVANCE_OPTS = [
  { value: "1w",   label: "1",    unit: "wk" },
  { value: "2w",   label: "2",    unit: "wks" },
  { value: "4w",   label: "4",    unit: "wks" },
  { value: "8w",   label: "8",    unit: "wks" },
  { value: "12w",  label: "3",    unit: "mo" },
  { value: "open", label: "Open", unit: null },
];

const LEAD_OPTS = [
  { value: "2h",  label: "2",  unit: "h" },
  { value: "12h", label: "12", unit: "h" },
  { value: "24h", label: "24", unit: "h" },
  { value: "48h", label: "48", unit: "h" },
  { value: "1w",  label: "1",  unit: "wk" },
];

const BUFFER_OPTS = [
  { value: 0,  label: "None", unit: null },
  { value: 10, label: "10",   unit: "min" },
  { value: 15, label: "15",   unit: "min" },
  { value: 30, label: "30",   unit: "min" },
];

// Inherited (read-only) values for display.
// These come from CreatorAvailabilityRule in production.
const INHERITED_DAYS = ["mon", "tue", "wed", "thu", "fri"];
const INHERITED_START = "09:00";
const INHERITED_END   = "17:00";
const INHERITED_ZONE  = "BST · Europe/London";

const AvailabilitySource = ({ data, update }) => {
  const [override, setOverride] = React.useState(!data.useGlobalAvailability);

  const toggleOverride = () => {
    const next = !override;
    setOverride(next);
    update("useGlobalAvailability", !next);
  };

  const toggleDay = (id) => {
    const next = data.overrideDays.includes(id)
      ? data.overrideDays.filter((x) => x !== id)
      : [...data.overrideDays, id];
    update("overrideDays", next);
  };

  return (
    <div className="cr-avail-source">
      <div className="cr-avail-eyebrow">
        inherits from your weekly availability
        <em>· the same windows every session uses</em>
      </div>

      <div className="cr-avail-row">
        <div className="cr-avail-days">
          {DAY_NAMES.map((d, i) => (
            <div key={d.id + i} className={"cr-avail-day" + (INHERITED_DAYS.includes(d.id) ? " on" : "")}>
              <span className="cr-avail-day-dot" />
              {d.letter}
            </div>
          ))}
        </div>
        <div className="cr-avail-window">
          <div className="cr-avail-window-time">{INHERITED_START} <span>→</span> {INHERITED_END}</div>
          <div className="cr-avail-window-zone">{INHERITED_ZONE} — your studio time</div>
        </div>
      </div>

      {/* CD25 · the dual preview — the practitioner sees her reach without
          ever leaving her own zone. Studio time leads; a client's local is shown. */}
      <div className="cr-avail-dual">this is <strong>04:00 → 12:00</strong> for a client in New York · <strong>18:00 → 02:00</strong> in Sydney</div>

      <div className="cr-avail-actions">
        <button className="cr-avail-action" type="button">
          <Icons.arrowUpRight size={11} />
          edit weekly availability
        </button>
        <button
          className={"cr-avail-action" + (override ? " toggled" : "")}
          type="button"
          onClick={toggleOverride}
        >
          {override ? "close override" : "override for this session"}
          <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      {override && (
        <div className="cr-avail-override">
          <div className="cr-avail-override-row">
            <div className="cr-avail-override-label">on these days</div>
            <div className="cr-days">
              {DAY_NAMES.map((d, i) => (
                <button
                  key={d.id + i}
                  type="button"
                  className={"cr-day" + (data.overrideDays.includes(d.id) ? " active" : "")}
                  onClick={() => toggleDay(d.id)}
                >
                  {d.letter}
                </button>
              ))}
            </div>
          </div>
          <div className="cr-avail-override-row">
            <div className="cr-avail-override-label">between</div>
            <div className="cr-window">
              <input
                type="time"
                className="cr-window-time"
                value={data.overrideStart}
                onChange={(e) => update("overrideStart", e.target.value)}
              />
              <span className="cr-window-sep">→</span>
              <input
                type="time"
                className="cr-window-time"
                value={data.overrideEnd}
                onChange={(e) => update("overrideEnd", e.target.value)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Phase4Availability = {
  Component: ({ data, update }) => (
    <>
      <PhaseIntro
        num="04" total={7} name="availability"
        question="When can <em>it happen</em>?"
        lede="Sessions follow your weekly availability by default. The fields below are for narrowing this particular session — for windows that don't match your usual rhythm."
      />

      <Field label="when this session can be booked">
        <AvailabilitySource data={data} update={update} />
      </Field>

      <Field
        label="how far ahead clients can book"
        hint="Most practitioners hold the window at four weeks. Longer if you plan in seasons; shorter to keep things close to the present."
      >
        <Chips options={ADVANCE_OPTS} value={data.advance} onChange={(v) => update("advance", v)} />
      </Field>

      <Field
        label="lead time before a slot"
        hint="Below this much notice, the slot stops appearing as bookable. Twelve hours is a gentle default."
      >
        <Chips options={LEAD_OPTS} value={data.leadTime} onChange={(v) => update("leadTime", v)} />
      </Field>

      <Field
        label="settling time, on either side"
        hint="The system holds these minutes for you — for arriving back, for notes, for breath. The work is not the session alone."
      >
        <div className="cr-buffer">
          <div className="cr-buffer-row">
            <div className="cr-buffer-label">before</div>
            <Chips options={BUFFER_OPTS} value={data.bufferBefore} onChange={(v) => update("bufferBefore", v)} />
          </div>
          <div className="cr-buffer-row">
            <div className="cr-buffer-label">after</div>
            <Chips options={BUFFER_OPTS} value={data.bufferAfter} onChange={(v) => update("bufferAfter", v)} />
          </div>
        </div>
      </Field>
    </>
  ),
  checklist: (d) => [
    { done: d.useGlobalAvailability || d.overrideDays.length > 0, required: true,  label: "Set when it can be booked" },
    { done: !!d.advance,                                          required: false, label: "Advance booking window" },
    { done: !!d.leadTime,                                         required: false, label: "Lead time" },
    { done: d.bufferBefore != null && d.bufferAfter != null,      required: false, label: "Settling time" },
  ],
};

// PHASES 6 — 7 — STUBS

// PHASE 6 — CARE TOUCHES
// What happens before, during, and after the session.
// Each touch is optional; pick only what the work asks for.

const REPLAY_OPTS = [
  { value: "1w",      label: "1",        unit: "wk" },
  { value: "4w",      label: "4",        unit: "wks" },
  { value: "12w",     label: "3",        unit: "mo" },
  { value: "forever", label: "Forever",  unit: null },
];

// Inline SVG so we can apply the .cr-template-pick-arrow class
const PickArrow = () => (
  <svg className="cr-template-pick-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

const TemplatePick = ({ title, sub, placeholder }) => (
  <button className="cr-template-pick" type="button">
    <div className="cr-template-pick-l">
      <div className="cr-template-pick-title">{title || placeholder}</div>
      <div className="cr-template-pick-sub">{sub}</div>
    </div>
    <PickArrow />
  </button>
);

const Phase6CareTouches = {
  Component: ({ data, update }) => (
    <>
      <PhaseIntro
        num="06" total={7} name="care touches"
        question="How do you <em>tend to them</em>?"
        lede="Small touches before, during, and after the session. Each one is optional — pick only what the work asks for."
      />

      {/* BEFORE */}
      <div className="cr-section-heading">
        <span className="cr-section-heading-num">i</span>
        Before they arrive
      </div>

      <Field
        label="intake form"
        hint="A short questionnaire clients fill in at booking. Helps you arrive prepared — what they've been carrying, what's already known."
      >
        <TemplatePick
          title={data.intakeName}
          sub={data.intakeName ? "5 questions · last edited 12 days ago" : "or write a new one in Settings → Templates"}
          placeholder="Pick a template"
        />
      </Field>

      <Field
        label="consent form"
        hint="Signed once before the first session. Required if the work touches the body, surfaces emotion, or sits anywhere legally sensitive."
      >
        <TemplatePick
          title={data.consentName}
          sub={data.consentName ? "Heelar standard · signed once, archived forever" : "or write a new one in Settings → Templates"}
          placeholder="Pick a template"
        />
      </Field>

      {/* DURING */}
      <div className="cr-section-heading">
        <span className="cr-section-heading-num">ii</span>
        During the session
      </div>

      <Field
        label="recording"
        hint="With the client's consent, the Heelar room captures the session — for replay, for review, for one moment carried back later."
      >
        <button
          type="button"
          className={"cr-toggle" + (data.recording ? " active" : "")}
          onClick={() => update("recording", !data.recording)}
        >
          <span className="cr-toggle-switch" />
          <span className="cr-toggle-body">
            <span className="cr-toggle-title">Record the session</span>
            <span className="cr-toggle-desc">The client is asked to consent at the start; if they decline, the room doesn't record.</span>
          </span>
        </button>
      </Field>

      {data.recording && (
        <Field
          label="how long the replay lives"
          hint="After this window, the recording is deleted from Heelar's servers. Four weeks is long enough to revisit, short enough to feel impermanent."
        >
          <Chips
            options={REPLAY_OPTS}
            value={data.replayWindow}
            onChange={(v) => update("replayWindow", v)}
          />
        </Field>
      )}

      {/* AFTER */}
      <div className="cr-section-heading">
        <span className="cr-section-heading-num">iii</span>
        After it ends
      </div>

      <Field
        label="a note the morning after"
        hint="An email that lands the next morning — a short reflection, a practice to carry, anything you want to leave them with."
      >
        <button
          type="button"
          className={"cr-toggle" + (data.postNote ? " active" : "")}
          onClick={() => update("postNote", !data.postNote)}
        >
          <span className="cr-toggle-switch" />
          <span className="cr-toggle-body">
            <span className="cr-toggle-title">Send a morning-after note</span>
            <span className="cr-toggle-desc">A short letter you've written once, sent automatically the next morning. Personalised with their name.</span>
          </span>
        </button>
      </Field>

      {data.postNote && (
        <Field label="which note">
          <TemplatePick
            title={data.postNoteName}
            sub={data.postNoteName ? "warm, three short paragraphs" : "or write a new one in Settings → Templates"}
            placeholder="Pick a template"
          />
        </Field>
      )}
    </>
  ),
  checklist: (d) => [
    { done: !!d.intakeName,     required: false, label: "Intake form chosen" },
    { done: !!d.consentName,    required: false, label: "Consent form chosen" },
    { done: true,               required: false, label: d.recording ? "Recording on" : "Recording off" },
    { done: d.postNote ? !!d.postNoteName : true, required: false, label: d.postNote ? "Morning-after note set" : "No morning-after note" },
  ],
};

// PHASE 5 — EXCHANGE
// Money. Visible 85/15 split. Calm sentence-style policy fields.

const CURRENCY_SYMBOLS = { GBP: "£", USD: "$", EUR: "€", CAD: "$", AUD: "$" };

const CANCEL_WINDOWS = [
  { value: "12h", label: "12", unit: "h" },
  { value: "24h", label: "24", unit: "h" },
  { value: "48h", label: "48", unit: "h" },
  { value: "72h", label: "72", unit: "h" },
];

const REFUND_OPTS = [
  { value: "full", label: "Full refund", unit: null },
  { value: "half", label: "Half",         unit: null },
  { value: "none", label: "No refund",   unit: null },
];

const NO_SHOW_OPTS = [
  { id: "full", title: "Full charge",  desc: "The session price is taken in full." },
  { id: "half", title: "Half charge",  desc: "Half is taken, half is forgiven." },
  { id: "none", title: "No charge",    desc: "They keep what they paid; you write it off." },
];

const PriceField = ({ data, update }) => {
  const sym = CURRENCY_SYMBOLS[data.currency] || "£";
  const youKeep = Math.round(data.price * 0.85);
  return (
    <>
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
          className="cr-money-input"
          type="number"
          min={0}
          step={5}
          value={data.price || ""}
          onChange={(e) => update("price", Number(e.target.value) || 0)}
          placeholder="0"
        />
      </div>
      <div className="cr-split-foot">
        you keep <strong>{sym}{youKeep}</strong> of every {sym}{data.price || 0} · Heelar takes 15% to keep the platform running
      </div>
    </>
  );
};

const Packages = ({ items, onChange, price, currency }) => {
  const sym = CURRENCY_SYMBOLS[currency] || "£";
  const update = (i, field, value) => {
    const next = [...items];
    next[i] = { ...next[i], [field]: value };
    onChange(next);
  };
  const add = () => onChange([...items, { sessions: 5, discount: 10 }]);
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));

  return (
    <div className="cr-packages">
      {items.map((p, i) => {
        const full   = price * p.sessions;
        const bundle = Math.round(full * (1 - p.discount / 100));
        return (
          <div className="cr-package" key={i}>
            <input
              className="cr-package-num"
              type="number"
              min={2}
              max={50}
              value={p.sessions}
              onChange={(e) => update(i, "sessions", Number(e.target.value) || 0)}
            />
            <span className="cr-package-label">sessions for</span>
            <input
              className="cr-package-num"
              type="number"
              min={0}
              max={50}
              value={p.discount}
              onChange={(e) => update(i, "discount", Number(e.target.value) || 0)}
            />
            <span className="cr-package-label">% off</span>
            <span className="cr-package-result">
              <strong>{sym}{bundle}</strong> total
            </span>
            <button className="cr-package-remove" type="button" onClick={() => remove(i)} aria-label="Remove">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6l-12 12" />
              </svg>
            </button>
          </div>
        );
      })}
      {items.length < 3 && (
        <button className="cr-bullet-add" type="button" onClick={add}>
          <Icons.plus size={13} stroke={1.8} />
          <span>{items.length === 0 ? "offer a bundle" : "add another"}</span>
        </button>
      )}
    </div>
  );
};

const Phase5Exchange = {
  Component: ({ data, update }) => (
    <>
      <PhaseIntro
        num="05" total={7} name="exchange"
        question="What's the <em>exchange</em>?"
        lede="What does this session cost, and what happens when plans change? Set the terms the way you'd want them set if you were on the other side."
      />

      <Field
        label="price per session"
        required
        hint="You can change this later; existing bookings keep the price they were booked at."
      >
        <PriceField data={data} update={update} />
      </Field>

      <Field
        label="bundles for returning clients"
        hint="Optional. Many practitioners skip this and let clients buy sessions one at a time — add bundles only if a deeper arc benefits the work."
      >
        <Packages
          items={data.packages}
          onChange={(v) => update("packages", v)}
          price={data.price}
          currency={data.currency}
        />
      </Field>

      <Field
        label="when plans change"
        hint="Most practitioners hold the window at twenty-four hours and refund in full — the work is for the person, not the slot."
      >
        <div className="cr-sentence">
          <span className="cr-sentence-text">Clients can cancel up to</span>
          <span className="cr-sentence-pick">
            <Chips
              options={CANCEL_WINDOWS}
              value={data.cancelWindow}
              onChange={(v) => update("cancelWindow", v)}
            />
          </span>
        </div>
        <div className="cr-sentence" style={{ marginTop: 12 }}>
          <span className="cr-sentence-text">Within that window, they get</span>
          <span className="cr-sentence-pick">
            <Chips
              options={REFUND_OPTS}
              value={data.cancelRefund}
              onChange={(v) => update("cancelRefund", v)}
            />
          </span>
        </div>
      </Field>

      <Field
        label="if a client doesn’t show up"
        hint="The session is already held — the question is what the system charges. Most practitioners take the full price for repeat no-shows and forgive a first one."
      >
        <div className="cr-noshow">
          {NO_SHOW_OPTS.map((o) => (
            <button
              key={o.id}
              type="button"
              className={"cr-noshow-opt" + (data.noShow === o.id ? " active" : "")}
              onClick={() => update("noShow", o.id)}
            >
              <span className="cr-noshow-title">{o.title}</span>
              <span className="cr-noshow-desc">{o.desc}</span>
            </button>
          ))}
        </div>
      </Field>

      <Field label="a softer offering" hint="Optional. Useful for new practitioners building first relationships.">
        <button
          type="button"
          className={"cr-toggle" + (data.freeFirst ? " active" : "")}
          onClick={() => update("freeFirst", !data.freeFirst)}
        >
          <span className="cr-toggle-switch" />
          <span className="cr-toggle-body">
            <span className="cr-toggle-title">The first session is free for new clients</span>
            <span className="cr-toggle-desc">A no-cost initial meeting — to see if the work is the right fit for both of you.</span>
          </span>
        </button>
      </Field>
    </>
  ),
  checklist: (d) => [
    { done: d.price > 0,        required: true,  label: "Set a price" },
    { done: !!d.cancelWindow,   required: false, label: "Cancellation window" },
    { done: !!d.cancelRefund,   required: false, label: "Refund within window" },
    { done: !!d.noShow,         required: false, label: "No-show policy" },
    { done: d.packages.length > 0, required: false, label: "Bundles offered" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// PHASES 6 — 7 — STUBS
// ════════════════════════════════════════════════════════════════════

// PHASE 7 — REVIEW
// No new fields. A summary of every phase + the publish moment.

const SHAPE_LABEL = { "1on1": "1:1", "small": "Small group", "open": "Open gathering" };
const MODALITY_LABEL = { "online": "Online", "inperson": "In person", "hybrid": "Either way" };
const LEVEL_LABEL = {
  "anyone": "Anyone with curiosity",
  "some":   "Some practice helpful",
  "deeper": "Existing practitioners",
};
const PILLAR_LABEL = { "heart": "Heart", "body": "Body", "mind": "Mind", "soul": "Soul" };
const ADV_LABEL = {
  "1w": "1 week ahead", "2w": "2 weeks ahead", "4w": "4 weeks ahead",
  "8w": "8 weeks ahead", "12w": "3 months ahead", "open": "No horizon",
};
const LEAD_LABEL = {
  "2h": "2h lead", "12h": "12h lead", "24h": "24h lead", "48h": "48h lead", "1w": "1 week lead",
};
const REFUND_LABEL = { "full": "Full refund", "half": "Half refund", "none": "No refund" };
const NOSHOW_LABEL = { "full": "Full charge if missed", "half": "Half charge if missed", "none": "No charge if missed" };
const REPLAY_LABEL = {
  "1w": "replay for 1 week", "4w": "replay for 4 weeks",
  "12w": "replay for 3 months", "forever": "replay forever",
};

const ReviewCard = ({ num, name, onEdit, primary, secondary }) => (
  <div className="cr-review-card">
    <div className="cr-review-card-eyebrow">
      <span>{num} · {name}</span>
    </div>
    <div className="cr-review-card-body">
      <strong>{primary}</strong>
      {secondary.map((line, i) => <span key={i}>{line}</span>)}
    </div>
    <button type="button" className="cr-review-card-edit" onClick={onEdit}>
      edit this phase
      <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
    </button>
  </div>
);

const Phase7Review = {
  Component: ({ data, goTo }) => {
    const sym = CURRENCY_SYMBOLS[data.currency] || "£";
    const youKeep = Math.round(data.price * 0.85);
    const isLocal = data.modality === "inperson" || data.modality === "hybrid";

    return (
      <>
        <PhaseIntro
          num="07" total={7} name="review"
          question="Read it once <em>more</em>."
          lede="A last look at the whole thing — title, voice, shape, timing, exchange, care. Edit anything that isn't quite right, then let it out into the world."
        />

        <div className="cr-review-grid">
          <ReviewCard
            num="01" name="intent" onEdit={() => goTo(0)}
            primary={data.title.trim() || <em style={{ fontStyle: "italic", color: "var(--sand-500)" }}>Untitled</em>}
            secondary={[
              data.tagline.trim() || "— no tagline yet",
              PILLAR_LABEL[data.pillar] + (data.intent.trim() ? " · with opening words" : " · no opening words"),
            ]}
          />

          <ReviewCard
            num="02" name="description" onEdit={() => goTo(1)}
            primary={
              data.description.trim()
                ? data.description.split("\n\n")[0].slice(0, 90) + (data.description.length > 90 ? "…" : "")
                : "— no description yet"
            }
            secondary={[
              `${data.expectations.filter(Boolean).length} things to expect`,
              [data.prep, data.bring, data.aftercare].filter(Boolean).length
                ? "things to know written"
                : "no things-to-know yet",
            ]}
          />

          <ReviewCard
            num="03" name="shape" onEdit={() => goTo(2)}
            primary={`${SHAPE_LABEL[data.shape]} · ${data.duration} min · ${MODALITY_LABEL[data.modality]}`}
            secondary={[
              LEVEL_LABEL[data.level],
              isLocal
                ? (data.venueName.trim() ? `At ${data.venueName}` : "no venue named")
                : `${data.shape === "1on1" ? "one client" : `up to ${data.capacity}\u00a0people`}`,
            ]}
          />

          <ReviewCard
            num="04" name="availability" onEdit={() => goTo(3)}
            primary={
              data.useGlobalAvailability
                ? "Inherits your weekly availability"
                : `Custom: ${data.overrideDays.length} days, ${data.overrideStart}–${data.overrideEnd}`
            }
            secondary={[
              `${ADV_LABEL[data.advance]} · ${LEAD_LABEL[data.leadTime]}`,
              `${data.bufferBefore}-min buffer before · ${data.bufferAfter}-min after`,
            ]}
          />

          <ReviewCard
            num="05" name="exchange" onEdit={() => goTo(4)}
            primary={data.price > 0 ? `${sym}${data.price} per session` : "— no price set"}
            secondary={[
              data.price > 0
                ? `You keep ${sym}${youKeep} of every ${sym}${data.price}`
                : "set a price to publish",
              `Cancel ${data.cancelWindow} before · ${REFUND_LABEL[data.cancelRefund].toLowerCase()} · ${NOSHOW_LABEL[data.noShow].toLowerCase()}`,
              data.packages.length > 0
                ? `${data.packages.length} bundle${data.packages.length === 1 ? "" : "s"} offered`
                : null,
              data.freeFirst ? "First session free for new clients" : null,
            ].filter(Boolean)}
          />

          <ReviewCard
            num="06" name="care touches" onEdit={() => goTo(5)}
            primary={data.intakeName || "no intake form"}
            secondary={[
              data.consentName ? `${data.consentName} · signed once` : "no consent form",
              data.recording ? `Recording on · ${REPLAY_LABEL[data.replayWindow]}` : "no recording",
              data.postNote
                ? (data.postNoteName ? `Morning-after note: ${data.postNoteName}` : "morning-after note (pick a template)")
                : "no morning-after note",
            ]}
          />
        </div>

        <div className="cr-publish">
          <div className="cr-publish-l">
            <div className="cr-publish-eyebrow">phase 07 of 07 · the close</div>
            <div className="cr-publish-title">
              Ready to <em>let this out</em> into the world?
            </div>
            <div className="cr-publish-sub">
              Once published, clients can find this session through your profile. You'll be
              able to keep editing the fields that aren't locked by active bookings.
            </div>
          </div>
          <div className="cr-publish-actions">
            <button className="cr-publish-btn" type="button">
              Publish now
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
            <button className="cr-publish-link" type="button">
              or schedule for later →
            </button>
          </div>
        </div>
      </>
    );
  },
  checklist: (d) => [
    { done: !!d.title.trim(),       required: true,  label: "Has a name" },
    { done: !!d.description.trim(), required: false, label: "Has a description" },
    { done: !!d.shape,              required: true,  label: "Has a shape" },
    { done: d.price > 0,            required: true,  label: "Has a price" },
  ],
};

const stub = (num, name, question, lede) => ({
  Component: () => (
    <>
      <PhaseIntro num={num} total={7} name={name} question={question} lede={lede} />
      <div style={{
        background: 'var(--sand-50)',
        border: '1px dashed var(--sand-300)',
        borderRadius: 14,
        padding: '40px 32px',
        textAlign: 'center',
        marginTop: 24,
      }}>
        <div style={{
          fontFamily: 'var(--font-system)',
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: '0.12em',
          textTransform: 'lowercase',
          color: 'var(--royale-green)',
          marginBottom: 10,
        }}>
          next round
        </div>
        <div style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
          fontSize: 22,
          color: 'var(--ink-900)',
          letterSpacing: '-0.012em',
          marginBottom: 8,
        }}>
          Phase <em style={{ fontStyle: 'italic', color: 'var(--royale-green)' }}>{num}</em> gets its own design pass.
        </div>
        <div style={{
          fontFamily: 'var(--font-body)',
          fontStyle: 'italic',
          fontSize: 13.5,
          color: 'var(--sand-500)',
          maxWidth: 420,
          margin: '0 auto',
          lineHeight: 1.55,
        }}>
          Each phase has its own register — this one will be designed in its turn, not extruded from the others.
        </div>
      </div>
    </>
  ),
  checklist: () => [
    { done: false, required: false, label: "designed in a later round" },
  ],
});

const SessionPhases = [
  Phase1Intent,
  Phase2Description,
  Phase3Shape,
  Phase4Availability,
  Phase5Exchange,
  Phase6CareTouches,
  Phase7Review,
];

window.SessionPhases = SessionPhases;

// Export shared atoms for other creator flows (Course, Workshop, etc.)
window.CreationAtoms = { PhaseIntro, Field, Bullets, Chips };
