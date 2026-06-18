/* eslint-disable */
// Circle phases — definitions for the Circle creation flow.
// Reuses Session's Intent (01) and Description (02). Adds circle-specific
// phases 03–07.

const { PhaseIntro: CPhaseIntro, Field: CField, Bullets: CBullets, Chips: CChips } = window.CreationAtoms;
const CSessionPhases = window.SessionPhases;
const CHSIcons = window.HSIcons;

// ── Reused from Session, wrapped with total=7 ──
const CPhase1 = {
  Component: (props) => React.createElement(CSessionPhases[0].Component, { ...props, total: 7, kind: "circle" }),
  checklist: CSessionPhases[0].checklist,
};
const CPhase2 = {
  Component: (props) => React.createElement(CSessionPhases[1].Component, { ...props, total: 7, kind: "circle" }),
  checklist: CSessionPhases[1].checklist,
};

// ── Shared utilities ──
const CIR_DAYS = [
  { id: "mon", letter: "M", name: "Monday" },
  { id: "tue", letter: "T", name: "Tuesday" },
  { id: "wed", letter: "W", name: "Wednesday" },
  { id: "thu", letter: "T", name: "Thursday" },
  { id: "fri", letter: "F", name: "Friday" },
  { id: "sat", letter: "S", name: "Saturday" },
  { id: "sun", letter: "S", name: "Sunday" },
];

const CIR_DAY_INDEX = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };

const CIR_MODE_ICONS = {
  online: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3.5" width="12" height="8" rx="1.5" />
      <path d="M5.5 14h5" />
    </svg>
  ),
  inperson: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 14s-5-4.5-5-8.5a5 5 0 0 1 10 0c0 4-5 8.5-5 8.5z" />
      <circle cx="8" cy="5.5" r="1.8" />
    </svg>
  ),
  hybrid: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5.5" cy="8" r="3" />
      <circle cx="10.5" cy="8" r="3" />
    </svg>
  ),
};

const CIR_MODES = [
  { id: "online",   name: "Online",     icon: CIR_MODE_ICONS.online },
  { id: "inperson", name: "In person",  icon: CIR_MODE_ICONS.inperson },
  { id: "hybrid",   name: "Either way", icon: CIR_MODE_ICONS.hybrid },
];

const CIR_DURATIONS = [
  { value: 60,  label: "60",  unit: "min" },
  { value: 75,  label: "75",  unit: "min" },
  { value: 90,  label: "90",  unit: "min" },
  { value: 120, label: "2",   unit: "hr" },
];

const cirFmtDate = (d) =>
  d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

const cirComputeNextDates = (startISO, dayOfWeek, frequency, count = 10) => {
  if (!startISO) return [];
  const start = new Date(startISO + "T00:00:00");
  if (isNaN(start.getTime())) return [];
  const targetDow = CIR_DAY_INDEX[dayOfWeek];
  const first = new Date(start);
  while (first.getDay() !== targetDow) first.setDate(first.getDate() + 1);
  const step = frequency === "weekly" ? 7
            : frequency === "fortnightly" ? 14
            : /* monthly */ 28;
  const out = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(first);
    d.setDate(d.getDate() + i * step);
    out.push(d);
  }
  return out;
};

// ══════════════════════════════════════════════════════════════════
// PHASE 3 — RHYTHM
// Recurrence, time, duration, modality, start/end, preview of next dates
// ══════════════════════════════════════════════════════════════════

const CirInPersonBanner = () => (
  <div className="wk-review-banner">
    <div className="wk-review-banner-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    </div>
    <div className="wk-review-banner-body">
      <div className="wk-review-banner-title">In-person circles are reviewed by the Heelar team.</div>
      <div className="wk-review-banner-sub">
        Once you publish, our team checks the venue, accessibility, and safety considerations. Most are approved within two working days.
      </div>
    </div>
  </div>
);

const RhythmPreview = ({ data }) => {
  const dates = cirComputeNextDates(data.startDate, data.dayOfWeek, data.frequency, 10);
  if (!data.startDate) {
    return (
      <div className="cir-preview empty">
        <div className="cir-preview-eyebrow">the next meetings</div>
        <div className="cir-preview-empty">
          Set a start date above and the next ten meetings will appear here — so you can feel the shape of the rhythm before publishing.
        </div>
      </div>
    );
  }
  // Filter to before endDate if closed-ended
  let shown = dates;
  if (data.endMode === "closed" && data.endDate) {
    const end = new Date(data.endDate + "T23:59:59");
    shown = dates.filter((d) => d <= end);
  }
  return (
    <div className="cir-preview">
      <div className="cir-preview-head">
        <div className="cir-preview-eyebrow">the next meetings</div>
        <div className="cir-preview-meta">
          {shown.length === dates.length
            ? `showing 10 \u00b7 the rhythm continues open-ended`
            : `${shown.length} meetings \u00b7 closes ${data.endDate}`}
        </div>
      </div>
      <div className="cir-preview-list">
        {shown.length === 0 && (
          <div className="cir-preview-empty">No meetings before the end date. Move the end date or change the frequency.</div>
        )}
        {shown.map((d, i) => (
          <div className="cir-preview-row" key={i}>
            <span className="cir-preview-dot" />
            <span className="cir-preview-when">{cirFmtDate(d)}</span>
            <span className="cir-preview-time">{data.startTime}</span>
            <span className="cir-preview-dur">{data.duration} min</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Phase3Rhythm = {
  Component: ({ data, update }) => {
    const isLocal = data.modality === "inperson" || data.modality === "hybrid";
    return (
      <>
        <CPhaseIntro
          num="03" total={7} name="rhythm"
          question="How does <em>it return</em>?"
          lede="A circle is held by its rhythm — the day, the hour, the cadence. Set the pattern once; it shapes everything that follows."
        />

        <CField label="how often" required>
          <div className="jr-cadence-opts" style={{ maxWidth: 480 }}>
            {[
              { id: "weekly",      name: "Weekly",      sub: "every week" },
              { id: "fortnightly", name: "Fortnightly", sub: "every two weeks" },
              { id: "monthly",     name: "Monthly",     sub: "every four weeks" },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                className={"jr-cadence-opt" + (data.frequency === c.id ? " active" : "")}
                onClick={() => update("frequency", c.id)}
              >
                <span className="jr-cadence-opt-name">{c.name}</span>
                <span className="jr-cadence-opt-sub">{c.sub}</span>
              </button>
            ))}
          </div>
        </CField>

        <CField label="on which day" required>
          <div className="cr-days">
            {CIR_DAYS.map((d, i) => (
              <button
                key={d.id + i}
                type="button"
                className={"cr-day" + (data.dayOfWeek === d.id ? " active" : "")}
                title={d.name}
                onClick={() => update("dayOfWeek", d.id)}
              >
                {d.letter}
              </button>
            ))}
          </div>
        </CField>

        <CField label="time & duration" required>
          <div className="cir-time">
            <div className="cir-time-field">
              <span className="cir-time-label">starts</span>
              <input
                type="time"
                className="wk-when-input"
                value={data.startTime}
                onChange={(e) => update("startTime", e.target.value)}
              />
            </div>
            <div className="cir-time-field">
              <span className="cir-time-label">for</span>
              <div className="cr-duration" style={{ marginTop: 0 }}>
                {CIR_DURATIONS.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    className={"cr-duration-chip" + (data.duration === d.value ? " active" : "")}
                    onClick={() => update("duration", d.value)}
                  >
                    {d.label} <span>{d.unit}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CField>

        <CField label="where it meets" required>
          <div className="cr-modes">
            {CIR_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={"cr-mode" + (data.modality === m.id ? " active" : "")}
                onClick={() => update("modality", m.id)}
              >
                {m.icon}
                {m.name}
              </button>
            ))}
          </div>
        </CField>

        {isLocal && (
          <>
            <CirInPersonBanner />
            <CField label="the venue" required>
              <input
                className="cr-input-line"
                placeholder="Studio name or the room you hold"
                value={data.venueName}
                onChange={(e) => update("venueName", e.target.value)}
              />
            </CField>
            <CField label="the address" required
              hint="Shared with members once they're accepted — not visible publicly.">
              <textarea
                className="cr-textarea cr-textarea-short"
                placeholder={"14 Hawley Crescent\nCamden, London NW1 8NP"}
                value={data.venueAddress}
                onChange={(e) => update("venueAddress", e.target.value)}
              />
            </CField>
          </>
        )}

        <CField label="when it begins" required
          hint="The first meeting will be on the chosen day-of-week on or after this date.">
          <input
            type="date"
            className="wk-when-input"
            style={{ maxWidth: 260 }}
            value={data.startDate}
            onChange={(e) => update("startDate", e.target.value)}
          />
        </CField>

        <CField label="how long it runs"
          hint="Open-ended is the natural state of a circle. Choose a close date only if the work is intentionally finite (a year-long arc, a season).">
          <div className="cir-end-modes">
            <button
              type="button"
              className={"cir-end-mode" + (data.endMode === "open" ? " active" : "")}
              onClick={() => update("endMode", "open")}
            >
              <span className="cir-end-mode-name">Open-ended</span>
              <span className="cir-end-mode-sub">the rhythm continues until you close it</span>
            </button>
            <button
              type="button"
              className={"cir-end-mode" + (data.endMode === "closed" ? " active" : "")}
              onClick={() => update("endMode", "closed")}
            >
              <span className="cir-end-mode-name">Closes on a date</span>
              <span className="cir-end-mode-sub">the circle is intentionally finite</span>
            </button>
          </div>
          {data.endMode === "closed" && (
            <input
              type="date"
              className="wk-when-input"
              style={{ marginTop: 12, maxWidth: 260 }}
              value={data.endDate}
              onChange={(e) => update("endDate", e.target.value)}
              placeholder="end date"
            />
          )}
        </CField>

        <RhythmPreview data={data} />
      </>
    );
  },
  checklist: (d) => {
    const isLocal = d.modality === "inperson" || d.modality === "hybrid";
    const items = [
      { done: !!d.frequency,  required: true, label: "Frequency" },
      { done: !!d.dayOfWeek,  required: true, label: "Day of week" },
      { done: !!d.startTime,  required: true, label: "Start time" },
      { done: d.duration > 0, required: false, label: "Duration" },
      { done: !!d.modality,   required: true, label: "Modality" },
    ];
    if (isLocal) {
      items.push({ done: !!d.venueName.trim(),    required: true, label: "Venue named" });
      items.push({ done: !!d.venueAddress.trim(), required: true, label: "Address set" });
    }
    items.push({ done: !!d.startDate, required: true, label: "Start date" });
    if (d.endMode === "closed") {
      items.push({ done: !!d.endDate, required: true, label: "End date" });
    }
    return items;
  },
};

// ══════════════════════════════════════════════════════════════════
// PHASE 4 — MEMBERSHIP
// How they join · when they can join · capacity · curation
// ══════════════════════════════════════════════════════════════════

const CIR_JOIN_MODES = [
  {
    id: "open",
    name: "Open enrollment",
    desc: "Anyone can subscribe while seats remain. The simplest container — best when the circle's intent is broad and welcoming.",
    icon: (
      <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <rect x="14" y="14" width="52" height="28" rx="6" />
        <path d="M28 28h24" />
        <path d="M46 22l6 6-6 6" />
      </svg>
    ),
  },
  {
    id: "application",
    name: "Application",
    desc: "Each person applies first; you read and accept or decline. The right call when the work asks for fit.",
    icon: (
      <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="18" y="10" width="36" height="36" rx="3" />
        <path d="M24 20h24M24 26h24M24 32h16" />
        <path d="m62 32 4 4 6-8" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "invite",
    name: "Invite-only",
    desc: "You send invitations by email. Only those invited can join. The most curated container.",
    icon: (
      <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="14" y="16" width="52" height="24" rx="2" />
        <path d="m14 18 26 14 26-14" />
      </svg>
    ),
  },
];

const CirCohortEditor = ({ entries, update }) => {
  const setEntry = (idx, field, value) =>
    update((prev) => ({
      ...prev,
      cohortEntries: prev.cohortEntries.map((c, i) => (i === idx ? { ...c, [field]: value } : c)),
    }));
  const addEntry = () =>
    update((prev) => ({
      ...prev,
      cohortEntries: [...prev.cohortEntries, { id: "ce" + Date.now(), label: "New entry point", date: "" }],
    }));
  const removeEntry = (idx) =>
    update((prev) => ({
      ...prev,
      cohortEntries: prev.cohortEntries.filter((_, i) => i !== idx),
    }));

  return (
    <div className="jr-cohort-block">
      <div className="jr-cohort-eyebrow">entry points · the only days new members can join</div>
      <div className="jr-cohorts">
        {entries.map((c, idx) => (
          <div className="jr-cohort" key={c.id}>
            <input
              className="jr-cohort-name"
              value={c.label}
              placeholder="name this entry"
              onChange={(e) => setEntry(idx, "label", e.target.value)}
            />
            <input
              type="date"
              className="jr-cohort-date"
              value={c.date}
              onChange={(e) => setEntry(idx, "date", e.target.value)}
            />
            <span style={{ width: 80 }} />
            <button className="jr-cohort-remove" type="button"
              onClick={() => removeEntry(idx)} aria-label="Remove">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
            </button>
          </div>
        ))}
      </div>
      <button className="jr-cohort-add" type="button" onClick={addEntry}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        open another entry point
      </button>
    </div>
  );
};

const Phase4Membership = {
  Component: ({ data, update }) => (
    <>
      <CPhaseIntro
        num="04" total={7} name="membership"
        question="Who's <em>in the room</em>?"
        lede="A circle is its membership — curate that, and you curate the field. Choose how people enter, when, and how many you can hold."
      />

      <CField label="how they join" required>
        <div className="wk-enroll-modes">
          {CIR_JOIN_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={"wk-enroll-mode" + (data.joinMode === m.id ? " active" : "")}
              onClick={() => update("joinMode", m.id)}
            >
              <span className="wk-enroll-mode-viz">{m.icon}</span>
              <span className="wk-enroll-mode-name">{m.name}</span>
              <span className="wk-enroll-mode-desc">{m.desc}</span>
            </button>
          ))}
        </div>
      </CField>

      <CField label="when they can join"
        hint="Rolling lets people join any time a seat is open. Entry points keep the group cohesive — only on chosen dates can new members enter.">
        <div className="cir-end-modes">
          <button
            type="button"
            className={"cir-end-mode" + (data.joinWindow === "rolling" ? " active" : "")}
            onClick={() => update("joinWindow", "rolling")}
          >
            <span className="cir-end-mode-name">Rolling</span>
            <span className="cir-end-mode-sub">anyone can join whenever a seat opens</span>
          </button>
          <button
            type="button"
            className={"cir-end-mode" + (data.joinWindow === "cohort" ? " active" : "")}
            onClick={() => update("joinWindow", "cohort")}
          >
            <span className="cir-end-mode-name">Entry points only</span>
            <span className="cir-end-mode-sub">new members enter on chosen dates</span>
          </button>
        </div>
      </CField>

      {data.joinWindow === "cohort" && (
        <CirCohortEditor entries={data.cohortEntries} update={update} />
      )}

      <CField label="capacity"
        hint="The maximum number of members the circle can hold. Most practitioners hold between eight and twelve — small enough that everyone is known.">
        <div className="cr-stepper" style={{ maxWidth: 380 }}>
          <button className="cr-stepper-btn" type="button"
            onClick={() => update("capacity", Math.max(3, data.capacity - 1))}
            disabled={data.capacity <= 3}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14" /></svg>
          </button>
          <div className="cr-stepper-value">
            <span className="cr-stepper-n">{data.capacity}</span>
            <span className="cr-stepper-u">members, at most</span>
          </div>
          <button className="cr-stepper-btn" type="button"
            onClick={() => update("capacity", Math.min(50, data.capacity + 1))}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </button>
        </div>
      </CField>

      <CField label="returning members first"
        hint="When a seat opens, current members get a short window to invite someone they trust before the seat goes public.">
        <button
          type="button"
          className={"cr-toggle" + (data.returningFirst ? " active" : "")}
          onClick={() => update("returningFirst", !data.returningFirst)}
        >
          <span className="cr-toggle-switch" />
          <span className="cr-toggle-body">
            <span className="cr-toggle-title">Hold open seats for member referrals first</span>
            <span className="cr-toggle-desc">A 72-hour window before new spots are listed publicly. Existing members can refer one person.</span>
          </span>
        </button>
      </CField>

      {data.joinMode === "application" && (
        <CField label="curation notes"
          hint="A line for yourself — the kind of person this circle is for. Used as a private reminder when you're reviewing applications. Not shown publicly.">
          <textarea
            className="cr-textarea cr-textarea-short"
            placeholder="The kind of person who'd belong here — what they're carrying, what they're working with. Honest, in your own voice."
            value={data.curationNotes}
            onChange={(e) => update("curationNotes", e.target.value)}
          />
        </CField>
      )}
    </>
  ),
  checklist: (d) => {
    const items = [
      { done: !!d.joinMode,    required: true,  label: "How they join" },
      { done: !!d.joinWindow,  required: true,  label: "When they can join" },
      { done: d.capacity > 0,  required: false, label: "Capacity" },
    ];
    if (d.joinWindow === "cohort") {
      items.push({ done: d.cohortEntries.length > 0, required: true, label: "Entry points opened" });
    }
    return items;
  },
};

// ══════════════════════════════════════════════════════════════════
// PHASE 5 — RITUALS & CONTAINER
// Opening · closing · async space (chat scaffold) · recording
// ══════════════════════════════════════════════════════════════════

const CHAT_PREVIEW = [
  {
    who: "you",      name: "Luna Morales", role: "practitioner",
    when: "Monday \u00b7 7:42 PM",
    body: "This week's seed prompt: where did your breath drop today? Sit with it; share whenever the day allows.",
    pinned: true,
  },
  {
    who: "member",   name: "Maya",         role: null,
    when: "Tuesday \u00b7 6:14 AM",
    body: "Reading this from the bath. My shoulders just dropped a foot. \u2728",
  },
  {
    who: "member",   name: "James",        role: null,
    when: "Tuesday \u00b7 11:08 AM",
    body: "Going to try the breath practice from last week's circle tomorrow morning. Will report back.",
  },
  {
    who: "you",      name: "Luna Morales", role: "practitioner",
    when: "Tuesday \u00b7 1:22 PM",
    body: "Beautiful, both of you. See everyone at 19:00 tonight.",
  },
];

const CHAT_CADENCE_OPTS = [
  { value: "none",         label: "No prompts",   sub: "members shape the space themselves" },
  { value: "weekly",       label: "Weekly seed",  sub: "one prompt per week, on meeting day" },
  { value: "twice_weekly", label: "Twice weekly", sub: "one for the mid-week, one for the meeting day" },
];

const Phase5Rituals = {
  Component: ({ data, update }) => {
    const setNested = (key, field, value) =>
      update((prev) => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
    const toggleNested = (key) =>
      update((prev) => ({ ...prev, [key]: { ...prev[key], on: !prev[key].on } }));

    return (
      <>
        <CPhaseIntro
          num="05" total={7} name="rituals & container"
          question="What <em>holds the room</em>?"
          lede="A circle is shaped by what you do at the beginning, the middle, the end. Write the rituals you'll read — and decide whether there's an async space between meetings."
        />

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">i</span>
          What opens every meeting
        </div>
        <CField label="opening ritual"
          hint="Read aloud or held silently at the start of every meeting. Three or four lines. The text members come to know by heart.">
          <textarea
            className="cir-ritual"
            placeholder={"We begin with three minutes of held silence \u2014 eyes closed, breath unhurried. Then one round of sharing: a single word for how you arrived."}
            value={data.openingRitual}
            onChange={(e) => update("openingRitual", e.target.value)}
            rows={4}
          />
        </CField>

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">ii</span>
          What closes every meeting
        </div>
        <CField label="closing ritual"
          hint="The last thing said or done before everyone leaves. Often more intimate than the opening — the room is warmer by then.">
          <textarea
            className="cir-ritual"
            placeholder={"We close with a sentence each \u2014 what you're carrying out of the room. The last person to speak holds the silence for a beat before we leave."}
            value={data.closingRitual}
            onChange={(e) => update("closingRitual", e.target.value)}
            rows={4}
          />
        </CField>

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">iii</span>
          Between the meetings
        </div>

        <CField label="the async space"
          hint="A private chat where members and you stay connected between meetings. Recommended for ongoing circles — it's where the actual work continues to settle.">
          <button
            type="button"
            className={"cr-toggle" + (data.asyncSpace.on ? " active" : "")}
            onClick={() => toggleNested("asyncSpace")}
          >
            <span className="cr-toggle-switch" />
            <span className="cr-toggle-body">
              <span className="cr-toggle-title">Open a private chat space for this circle</span>
              <span className="cr-toggle-desc">Only members and you can read or post. Lives in the Heelar app, the web, and as notifications.</span>
            </span>
          </button>
        </CField>

        {data.asyncSpace.on && (
          <>
            <CField label="how often you seed the conversation"
              hint="Prompts you've written that land in the space at a cadence. Members can post freely too — these just give the space a heartbeat.">
              <div className="cir-cadence-grid">
                {CHAT_CADENCE_OPTS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    className={"cir-cadence-card" + (data.asyncSpace.promptCadence === o.value ? " active" : "")}
                    onClick={() => setNested("asyncSpace", "promptCadence", o.value)}
                  >
                    <span className="cir-cadence-card-name">{o.label}</span>
                    <span className="cir-cadence-card-sub">{o.sub}</span>
                  </button>
                ))}
              </div>
            </CField>

            <CField label="member-to-member"
              hint="When off, only the practitioner can DM members. When on, members can message each other privately. Off is safer for new circles; on builds peer support.">
              <button
                type="button"
                className={"cr-toggle" + (data.asyncSpace.membersDmEachOther ? " active" : "")}
                onClick={() => setNested("asyncSpace", "membersDmEachOther", !data.asyncSpace.membersDmEachOther)}
              >
                <span className="cr-toggle-switch" />
                <span className="cr-toggle-body">
                  <span className="cr-toggle-title">Members can message each other directly</span>
                  <span className="cr-toggle-desc">Each DM is opt-in; either person can decline. You're never copied on private conversations.</span>
                </span>
              </button>
            </CField>

            <CField label="how the space looks to members"
              hint="A preview of what members see when they open the circle space. Your seeded prompts land pinned; everyone else's messages flow below.">
              <div className="cir-chat">
                <div className="cir-chat-head">
                  <div className="cir-chat-head-l">
                    <span className="cir-chat-dot" />
                    <div>
                      <div className="cir-chat-name">{data.title || "Your circle"}</div>
                      <div className="cir-chat-sub">{data.capacity} members \u00b7 private to the circle</div>
                    </div>
                  </div>
                  <div className="cir-chat-head-r">
                    <span className="cir-chat-online">
                      <span className="cir-chat-online-dot" />
                      4 here now
                    </span>
                  </div>
                </div>
                <div className="cir-chat-body">
                  {CHAT_PREVIEW.map((m, i) => (
                    <div key={i} className={"cir-chat-msg " + m.who + (m.pinned ? " pinned" : "")}>
                      <div className="cir-chat-msg-head">
                        <span className="cir-chat-msg-name">{m.name}</span>
                        {m.role && <span className="cir-chat-msg-role">{m.role}</span>}
                        {m.pinned && <span className="cir-chat-msg-pin">pinned · seed prompt</span>}
                        <span className="cir-chat-msg-when">{m.when}</span>
                      </div>
                      <div className="cir-chat-msg-body">{m.body}</div>
                    </div>
                  ))}
                </div>
                <div className="cir-chat-foot">
                  <span className="cir-chat-composer">share something with the circle…</span>
                </div>
              </div>
            </CField>
          </>
        )}

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">iv</span>
          What's recorded
        </div>
        <CField label="recording"
          hint="With the room's consent, the meeting is captured. Recordings tend to dampen vulnerability — most ongoing circles leave this off.">
          <button
            type="button"
            className={"cr-toggle" + (data.recording.on ? " active" : "")}
            onClick={() => toggleNested("recording")}
          >
            <span className="cr-toggle-switch" />
            <span className="cr-toggle-body">
              <span className="cr-toggle-title">Record every meeting</span>
              <span className="cr-toggle-desc">The room is asked to consent at the start of each meeting; those who decline aren't recorded.</span>
            </span>
          </button>
        </CField>
      </>
    );
  },
  checklist: (d) => [
    { done: !!d.openingRitual.trim(), required: false, label: "Opening ritual written" },
    { done: !!d.closingRitual.trim(), required: false, label: "Closing ritual written" },
    { done: true,                     required: false, label: d.asyncSpace.on ? "Async space on" : "Async space off" },
    { done: true,                     required: false, label: d.recording.on ? "Recording on" : "Recording off" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// PHASE 6 — EXCHANGE (subscription)
// Monthly price · pause policy · cancellation · first month offer
// ══════════════════════════════════════════════════════════════════

const CIR_CURRENCY_SYM = { GBP: "£", USD: "$", EUR: "€", CAD: "$", AUD: "$" };

const CIR_PAUSE_OPTS = [
  { id: "none",         title: "No pauses",       desc: "Membership is continuous; pausing means cancelling." },
  { id: "two_per_year", title: "Two per year",    desc: "Members can pause twice a year — for travel, illness, the harder weeks." },
  { id: "unlimited",    title: "As needed",       desc: "Pause anytime, return when ready. The most generous option." },
];

const CIR_CANCEL_OPTS = [
  { id: "period_end", title: "End of period", desc: "Membership continues through the paid month, then ends." },
  { id: "immediate",  title: "Immediate",     desc: "Cancellation ends membership the same day, with a partial refund." },
];

const CIR_FIRST_OFFER = [
  { id: "none", title: "No offer",     desc: "Full price from the first month." },
  { id: "half", title: "Half off",     desc: "First month at 50% — they decide if it fits before paying full." },
  { id: "free", title: "First free",   desc: "First month at no cost — boldest welcome." },
];

const Phase6Exchange = {
  Component: ({ data, update }) => {
    const sym = CIR_CURRENCY_SYM[data.currency] || "£";
    const youKeep = Math.round(data.monthlyPrice * 0.85);
    return (
      <>
        <CPhaseIntro
          num="06" total={7} name="exchange"
          question="What's the <em>monthly exchange</em>?"
          lede="Circles run on subscription — a small amount every month, in exchange for the ongoing held space. The price reflects what the work asks of you week after week."
        />

        <CField label="monthly price" required
          hint="A round, reachable number. You can change this later; existing members keep the price they joined at.">
          <div className="cr-money">
            <select className="cr-money-currency" value={data.currency} onChange={(e) => update("currency", e.target.value)}>
              <option value="GBP">GBP</option><option value="USD">USD</option>
              <option value="EUR">EUR</option><option value="CAD">CAD</option><option value="AUD">AUD</option>
            </select>
            <span className="cr-money-symbol">{sym}</span>
            <input
              type="number" min={0} step={5}
              className="cr-money-input"
              value={data.monthlyPrice || ""}
              onChange={(e) => update("monthlyPrice", Number(e.target.value) || 0)}
              placeholder="0"
            />
            <span style={{
              fontFamily: "var(--font-body)", fontStyle: "italic", fontSize: 14,
              color: "var(--sand-500)", marginLeft: 4,
            }}>per month</span>
          </div>
          <div className="cr-split-foot">
            you keep <strong>{sym}{youKeep}</strong> of every {sym}{data.monthlyPrice || 0} \u00b7 Heelar takes 15% to keep the platform running
          </div>
        </CField>

        <CField label="pause policy"
          hint="Long-term members appreciate the ability to pause without losing their seat. Two per year is the common practice.">
          <div className="cr-noshow">
            {CIR_PAUSE_OPTS.map((o) => (
              <button
                key={o.id}
                type="button"
                className={"cr-noshow-opt" + (data.pausePolicy === o.id ? " active" : "")}
                onClick={() => update("pausePolicy", o.id)}
              >
                <span className="cr-noshow-title">{o.title}</span>
                <span className="cr-noshow-desc">{o.desc}</span>
              </button>
            ))}
          </div>
        </CField>

        <CField label="when they cancel"
          hint="End-of-period is the kinder, more common practice. Immediate gives an exit-with-refund for harder moments.">
          <div className="cir-end-modes">
            {CIR_CANCEL_OPTS.map((o) => (
              <button
                key={o.id}
                type="button"
                className={"cir-end-mode" + (data.cancelMode === o.id ? " active" : "")}
                onClick={() => update("cancelMode", o.id)}
              >
                <span className="cir-end-mode-name">{o.title}</span>
                <span className="cir-end-mode-sub">{o.desc}</span>
              </button>
            ))}
          </div>
        </CField>

        <CField label="first month offer"
          hint="Optional. A gentler entry for new members — half off or free for the first month. Common for circles still finding their footing.">
          <div className="cr-noshow">
            {CIR_FIRST_OFFER.map((o) => (
              <button
                key={o.id}
                type="button"
                className={"cr-noshow-opt" + (data.firstMonthOffer === o.id ? " active" : "")}
                onClick={() => update("firstMonthOffer", o.id)}
              >
                <span className="cr-noshow-title">{o.title}</span>
                <span className="cr-noshow-desc">{o.desc}</span>
              </button>
            ))}
          </div>
        </CField>
      </>
    );
  },
  checklist: (d) => [
    { done: d.monthlyPrice > 0, required: true,  label: "Monthly price" },
    { done: !!d.pausePolicy,    required: false, label: "Pause policy" },
    { done: !!d.cancelMode,     required: false, label: "Cancellation rule" },
    { done: !!d.firstMonthOffer,required: false, label: d.firstMonthOffer === "none" ? "No first-month offer" : "First-month offer" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// PHASE 7 — REVIEW & PUBLISH
// Summary cards + in-person review gate (if applicable)
// ══════════════════════════════════════════════════════════════════

const CIR_FREQ_LABEL = { weekly: "every week", fortnightly: "every two weeks", monthly: "every four weeks" };
const CIR_DAY_LABEL = { mon: "Mondays", tue: "Tuesdays", wed: "Wednesdays", thu: "Thursdays", fri: "Fridays", sat: "Saturdays", sun: "Sundays" };
const CIR_MODALITY_LABEL = { online: "Online", inperson: "In person", hybrid: "Either way" };
const CIR_JOIN_LABEL = { open: "Open enrollment", application: "Application gated", invite: "Invite-only" };
const CIR_WINDOW_LABEL = { rolling: "rolling entry", cohort: "entry points only" };
const CIR_PAUSE_LABEL = { none: "no pauses", two_per_year: "two pauses per year", unlimited: "pause anytime" };
const CIR_CANCEL_LABEL = { period_end: "end of period", immediate: "immediate cancel" };

const ReviewCardCir = ({ num, name, onEdit, primary, secondary }) => (
  <div className="cr-review-card">
    <div className="cr-review-card-eyebrow"><span>{num} · {name}</span></div>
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

const CirReviewGate = () => (
  <div className="wk-review-gate">
    <div className="wk-review-gate-head">
      <span className="wk-review-gate-dot" />
      <span className="wk-review-gate-eyebrow">heelar review · pending submission</span>
    </div>
    <h3 className="wk-review-gate-title">
      An in-person circle. <em>The team will check the venue first.</em>
    </h3>
    <p className="wk-review-gate-body">
      Once you publish, this enters our review queue. We check the venue, accessibility, and insurance.
      Most circles are approved within two working days. You can keep editing the rituals and the chat
      space in the meantime — only the venue and rhythm are held during review.
    </p>
    <div className="wk-review-gate-items">
      <div className="wk-review-gate-item">
        <span className="wk-review-gate-item-dot" />
        <div><strong>Venue check</strong><span>address verified, accessible by public transport, suitable for the cadence</span></div>
      </div>
      <div className="wk-review-gate-item">
        <span className="wk-review-gate-item-dot" />
        <div><strong>Accessibility</strong><span>step-free or with note; quiet room; sensory considerations</span></div>
      </div>
      <div className="wk-review-gate-item">
        <span className="wk-review-gate-item-dot" />
        <div><strong>Insurance & safety</strong><span>your practitioner insurance on file covers ongoing groups</span></div>
      </div>
      <div className="wk-review-gate-item">
        <span className="wk-review-gate-item-dot" />
        <div><strong>Capacity match</strong><span>the room comfortably holds your stated member cap</span></div>
      </div>
    </div>
  </div>
);

const Phase7Review = {
  Component: ({ data, goTo }) => {
    const sym = CIR_CURRENCY_SYM[data.currency] || "£";
    const isLocal = data.modality === "inperson" || data.modality === "hybrid";
    const youKeep = Math.round(data.monthlyPrice * 0.85);

    return (
      <>
        <CPhaseIntro
          num="07" total={7} name="review & publish"
          question="One <em>last look</em>."
          lede="Read the whole shape of the circle, edit anything that isn't quite right, then open it — to your audience, or to Heelar's review queue if it's in person."
        />

        <div className="cr-review-grid">
          <ReviewCardCir
            num="01" name="intent" onEdit={() => goTo(0)}
            primary={data.title.trim() || <em style={{ fontStyle: "italic", color: "var(--sand-500)" }}>Untitled</em>}
            secondary={[
              data.tagline.trim() || "— no tagline",
              data.intent.trim() ? "with opening words" : "no opening words",
            ]}
          />
          <ReviewCardCir
            num="02" name="description" onEdit={() => goTo(1)}
            primary={data.description.trim()
              ? data.description.split("\n\n")[0].slice(0, 80) + (data.description.length > 80 ? "…" : "")
              : "— no description"}
            secondary={[`${data.expectations.filter(Boolean).length} things to expect`]}
          />
          <ReviewCardCir
            num="03" name="rhythm" onEdit={() => goTo(2)}
            primary={`${CIR_DAY_LABEL[data.dayOfWeek] || "—"} ${data.startTime} \u00b7 ${data.duration} min`}
            secondary={[
              `${CIR_FREQ_LABEL[data.frequency] || "—"} \u00b7 ${CIR_MODALITY_LABEL[data.modality]}`,
              data.startDate
                ? (data.endMode === "open" ? `Begins ${data.startDate}, open-ended` : `${data.startDate} → ${data.endDate || "—"}`)
                : "— no start date",
              isLocal ? (data.venueName ? `At ${data.venueName}` : "no venue named") : null,
            ]}
          />
          <ReviewCardCir
            num="04" name="membership" onEdit={() => goTo(3)}
            primary={`${CIR_JOIN_LABEL[data.joinMode]} \u00b7 ${CIR_WINDOW_LABEL[data.joinWindow]}`}
            secondary={[
              `Up to ${data.capacity} members`,
              data.joinWindow === "cohort"
                ? `${data.cohortEntries.length} entry point${data.cohortEntries.length === 1 ? "" : "s"} planned`
                : null,
              data.returningFirst ? "returning members get first refusal" : null,
            ]}
          />
          <ReviewCardCir
            num="05" name="rituals & container" onEdit={() => goTo(4)}
            primary={data.openingRitual.trim() && data.closingRitual.trim() ? "Opening & closing written" : "Rituals incomplete"}
            secondary={[
              data.asyncSpace.on
                ? `Async space on \u00b7 ${data.asyncSpace.promptCadence === "none" ? "no seeded prompts" : data.asyncSpace.promptCadence + " prompts"}`
                : "no async space",
              data.recording.on ? `Recording on \u00b7 replays for ${data.recording.replayWindow}` : "no recording",
            ]}
          />
          <ReviewCardCir
            num="06" name="exchange" onEdit={() => goTo(5)}
            primary={data.monthlyPrice > 0 ? `${sym}${data.monthlyPrice} per month` : "— no price"}
            secondary={[
              data.monthlyPrice > 0 ? `You keep ${sym}${youKeep}` : null,
              CIR_PAUSE_LABEL[data.pausePolicy],
              `cancels at ${CIR_CANCEL_LABEL[data.cancelMode]}`,
              data.firstMonthOffer !== "none" ? `first month: ${data.firstMonthOffer === "free" ? "free" : "half"}` : null,
            ]}
          />
        </div>

        {isLocal && <CirReviewGate />}

        <div className="cr-publish">
          <div className="cr-publish-l">
            <div className="cr-publish-eyebrow">phase 07 of 07 · open the door</div>
            <div className="cr-publish-title">
              {isLocal ? <>Submit for <em>Heelar review</em></> : <>Open the <em>circle</em> for members</>}
            </div>
            <div className="cr-publish-sub">
              {isLocal
                ? "Your circle enters the review queue. We'll respond within two working days; the chat space and rituals stay editable while we review."
                : "Once published, members can find this circle through your profile and request to join based on the membership rules you set."}
            </div>
          </div>
          <div className="cr-publish-actions">
            <button className="cr-publish-btn" type="button">
              {isLocal ? "One last look" : "Open the circle"}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
            <button className="cr-publish-link" type="button">
              or save as draft →
            </button>
          </div>
        </div>
      </>
    );
  },
  checklist: (d) => [
    { done: !!d.title.trim(),       required: true,  label: "Has a name" },
    { done: !!d.startDate,          required: true,  label: "Has a start date" },
    { done: d.monthlyPrice > 0,     required: true,  label: "Has a monthly price" },
    { done: d.modality === "inperson" || d.modality === "hybrid"
        ? !!d.venueName.trim() && !!d.venueAddress.trim()
        : true,
      required: true,
      label: d.modality === "inperson" || d.modality === "hybrid" ? "Venue named & located" : "Online — no venue needed" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// EXPORT
// ══════════════════════════════════════════════════════════════════

window.CirclePhases = [
  CPhase1,
  CPhase2,
  Phase3Rhythm,
  Phase4Membership,
  Phase5Rituals,
  Phase6Exchange,
  Phase7Review,
];
