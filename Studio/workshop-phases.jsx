/* eslint-disable */
// Workshop phases — definitions for the Workshop creation flow.
// Reuses Session's Intent (01) and Description (02). Adds workshop-specific
// phases 03–07.

const { PhaseIntro: WPhaseIntro, Field: WField, Bullets: WBullets, Chips: WChips } = window.CreationAtoms;
const WSessionPhases = window.SessionPhases;
const WHSIcons = window.HSIcons;

// ── Reused from Session, wrapped to show correct phase count (7) ──
const WPhase1 = {
  Component: (props) => React.createElement(WSessionPhases[0].Component, { ...props, total: 7, kind: "workshop" }),
  checklist: WSessionPhases[0].checklist,
};
const WPhase2 = {
  Component: (props) => React.createElement(WSessionPhases[1].Component, { ...props, total: 7, kind: "workshop" }),
  checklist: WSessionPhases[1].checklist,
};

// ── Shared icons used in workshop phases ──
const W_MODE_ICONS = {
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

const W_MODES = [
  { id: "online",   name: "Online",      icon: W_MODE_ICONS.online },
  { id: "inperson", name: "In person",   icon: W_MODE_ICONS.inperson },
  { id: "hybrid",   name: "Either way",  icon: W_MODE_ICONS.hybrid },
];

const W_DURATIONS = [
  { value: 60,  label: "60",  unit: "min" },
  { value: 90,  label: "90",  unit: "min" },
  { value: 120, label: "2",   unit: "hr" },
  { value: 180, label: "3",   unit: "hr" },
  { value: 240, label: "4",   unit: "hr" },
];

// ══════════════════════════════════════════════════════════════════
// PHASE 3 — THE EVENT
// Date, time, duration, modality, venue, capacity, agenda
// ══════════════════════════════════════════════════════════════════

// ─── Inline in-person review banner ───
const InPersonBanner = () => (
  <div className="wk-review-banner">
    <div className="wk-review-banner-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    </div>
    <div className="wk-review-banner-body">
      <div className="wk-review-banner-title">In-person workshops are reviewed by the Heelar team.</div>
      <div className="wk-review-banner-sub">
        Once you publish, our team checks the venue, accessibility, and safety considerations.
        Most are approved within two working days. You can keep editing in the meantime.
      </div>
    </div>
  </div>
);

// ─── Agenda editor ───
const fmtRelativeTime = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `+${m}m`;
  if (m === 0) return `+${h}h`;
  return `+${h}h ${m}m`;
};
const fmtClockTime = (startTime, offsetMins) => {
  if (!startTime) return "--:--";
  const [sh, sm] = startTime.split(":").map(Number);
  const total = sh * 60 + sm + offsetMins;
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

const AgendaEditor = ({ agenda, startTime, totalDuration, onChange }) => {
  const total = agenda.reduce((acc, a) => acc + (a.minutes || 0), 0);
  const overflow = total - totalDuration;

  const update = (idx, field, value) => {
    const next = [...agenda];
    next[idx] = { ...next[idx], [field]: value };
    onChange(next);
  };
  const remove = (idx) => onChange(agenda.filter((_, i) => i !== idx));
  const add = () =>
    onChange([...agenda, { id: "a" + Date.now(), minutes: 15, title: "", notes: "" }]);

  let cumulative = 0;

  return (
    <div className="wk-agenda">
      {agenda.map((row, idx) => {
        const offset = cumulative;
        cumulative += row.minutes || 0;
        return (
          <div className="wk-agenda-row" key={row.id || idx}>
            <div className="wk-agenda-time">
              <span className="wk-agenda-time-clock">{fmtClockTime(startTime, offset)}</span>
              <span className="wk-agenda-time-rel">{fmtRelativeTime(offset)}</span>
            </div>
            <div className="wk-agenda-body">
              <input
                className="wk-agenda-title"
                value={row.title}
                placeholder={idx === 0 ? "arrival, settling, brief intros" : "what happens in this section"}
                onChange={(e) => update(idx, "title", e.target.value)}
              />
              <input
                className="wk-agenda-notes"
                value={row.notes || ""}
                placeholder="optional note for the practitioner — what to hold here"
                onChange={(e) => update(idx, "notes", e.target.value)}
              />
            </div>
            <div className="wk-agenda-duration">
              <input
                type="number"
                min={5} max={240} step={5}
                value={row.minutes}
                onChange={(e) => update(idx, "minutes", Number(e.target.value) || 0)}
              />
              <span>min</span>
            </div>
            <button
              type="button" className="wk-agenda-remove"
              onClick={() => remove(idx)} aria-label="Remove"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
            </button>
          </div>
        );
      })}
      <button type="button" className="wk-agenda-add" onClick={add}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        add another section
      </button>
      <div className={"wk-agenda-foot" + (overflow > 0 ? " over" : overflow < 0 ? " under" : "")}>
        <span className="wk-agenda-foot-label">total agenda time</span>
        <span className="wk-agenda-foot-value">
          {Math.floor(total / 60)}h {total % 60}m
          {overflow === 0 && <em> · exactly the workshop length</em>}
          {overflow > 0 && <em> · {overflow} min over the workshop length</em>}
          {overflow < 0 && <em> · {Math.abs(overflow)} min under (room to breathe)</em>}
        </span>
      </div>
    </div>
  );
};

const Phase3TheEvent = {
  Component: ({ data, update }) => {
    const isLocal = data.modality === "inperson" || data.modality === "hybrid";
    return (
      <>
        <WPhaseIntro
          num="03" total={7} name="the event"
          question="When and where <em>does it happen</em>?"
          lede="A workshop is one held moment. Set the date, the time, the room. Then map out the arc of the day itself — what arrives first, what holds the middle, what closes."
        />

        <WField label="when it happens" required>
          <div className="wk-when">
            <div className="wk-when-field">
              <span className="wk-when-label">date</span>
              <input
                type="date"
                className="wk-when-input"
                value={data.date}
                onChange={(e) => update("date", e.target.value)}
              />
            </div>
            <div className="wk-when-field">
              <span className="wk-when-label">starts</span>
              <input
                type="time"
                className="wk-when-input"
                value={data.startTime}
                onChange={(e) => update("startTime", e.target.value)}
              />
            </div>
            <div className="wk-when-field">
              <span className="wk-when-label">duration</span>
              <div className="cr-duration" style={{ marginTop: 0 }}>
                {W_DURATIONS.map((d) => (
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
        </WField>

        <WField label="where it happens" required>
          <div className="cr-modes">
            {W_MODES.map((m) => (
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
        </WField>

        {isLocal && (
          <>
            <InPersonBanner />
            <WField label="the venue" required>
              <input
                className="cr-input-line"
                placeholder="Studio name or the room you hold"
                value={data.venueName}
                onChange={(e) => update("venueName", e.target.value)}
              />
            </WField>
            <WField label="the address" required
              hint="Shared with ticket-holders once they book — not visible publicly.">
              <textarea
                className="cr-textarea cr-textarea-short"
                placeholder={"14 Hawley Crescent\nCamden, London NW1 8NP\nUnited Kingdom"}
                value={data.venueAddress}
                onChange={(e) => update("venueAddress", e.target.value)}
              />
            </WField>
            <WField label="arrival & access"
              hint="How to find it, where to park, which buzzer, accessibility notes.">
              <textarea
                className="cr-textarea cr-textarea-short"
                placeholder="Use the back entrance with the green door — buzz '2A'. There's a lift, but the studio itself is up two steps."
                value={data.arrivalNotes}
                onChange={(e) => update("arrivalNotes", e.target.value)}
              />
            </WField>
          </>
        )}

        <WField label="capacity"
          hint="The cap, not the ideal. A workshop of eight is still a workshop.">
          <div className="cr-stepper" style={{ maxWidth: 380 }}>
            <button
              className="cr-stepper-btn" type="button"
              onClick={() => update("capacity", Math.max(2, data.capacity - 1))}
              disabled={data.capacity <= 2}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14" /></svg>
            </button>
            <div className="cr-stepper-value">
              <span className="cr-stepper-n">{data.capacity}</span>
              <span className="cr-stepper-u">people, at most</span>
            </div>
            <button
              className="cr-stepper-btn" type="button"
              onClick={() => update("capacity", Math.min(120, data.capacity + 1))}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </button>
          </div>
        </WField>

        <WField
          label="the agenda"
          hint="Optional. A timed map of the workshop itself — what opens, what holds the middle, what closes. Helps you stay in your own rhythm on the day; clients see a simplified version on the public page."
        >
          <AgendaEditor
            agenda={data.agenda}
            startTime={data.startTime}
            totalDuration={data.duration}
            onChange={(v) => update("agenda", v)}
          />
        </WField>
      </>
    );
  },
  checklist: (d) => {
    const isLocal = d.modality === "inperson" || d.modality === "hybrid";
    const items = [
      { done: !!d.date,      required: true,  label: "Set the date" },
      { done: !!d.startTime, required: true,  label: "Set the start time" },
      { done: d.duration > 0, required: false, label: "Duration" },
      { done: !!d.modality,  required: true,  label: "Choose where it happens" },
    ];
    if (isLocal) {
      items.push({ done: !!d.venueName.trim(),    required: true, label: "Name the venue" });
      items.push({ done: !!d.venueAddress.trim(), required: true, label: "Set the address" });
    }
    items.push({ done: d.capacity > 0, required: false, label: "Capacity" });
    items.push({ done: d.agenda.length >= 2, required: false, label: "Agenda outlined" });
    return items;
  },
};

// ══════════════════════════════════════════════════════════════════
// PHASE 4 — CARE & MATERIALS
// Pre-event templates, recording, post-event recap
// ══════════════════════════════════════════════════════════════════

const W_REPLAY_OPTS = [
  { value: "1w", label: "1", unit: "wk" },
  { value: "4w", label: "4", unit: "wks" },
  { value: "12w", label: "3", unit: "mo" },
  { value: "forever", label: "Forever", unit: null },
];

const WTemplateToggle = ({ on, template, onToggle, onPick, title, desc, configHint }) => (
  <>
    <button
      type="button"
      className={"cr-toggle" + (on ? " active" : "")}
      onClick={onToggle}
    >
      <span className="cr-toggle-switch" />
      <span className="cr-toggle-body">
        <span className="cr-toggle-title">{title}</span>
        <span className="cr-toggle-desc">{desc}</span>
      </span>
    </button>
    {on && (
      <div className="wk-template-config">
        <button className="cr-template-pick" type="button">
          <div className="cr-template-pick-l">
            <div className="cr-template-pick-title">{template || "Pick a template"}</div>
            <div className="cr-template-pick-sub">{configHint}</div>
          </div>
          <svg className="cr-template-pick-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    )}
  </>
);

const Phase4CareAndMaterials = {
  Component: ({ data, update }) => {
    const setNested = (key, field, value) =>
      update((prev) => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
    const toggleNested = (key) =>
      update((prev) => ({ ...prev, [key]: { ...prev[key], on: !prev[key].on } }));

    return (
      <>
        <WPhaseIntro
          num="04" total={7} name="care & materials"
          question="How do you <em>hold</em> the day on either side?"
          lede="A workshop lives in one moment, but the care reaches further — a note before to settle them in, a recap after to carry the work into the days that follow. Each touch is optional."
        />

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">i</span>
          Before they arrive
        </div>

        <WField label="welcome email" hint="Lands in their inbox 24 hours before the workshop. What to expect, what to bring, how to settle in.">
          <WTemplateToggle
            on={data.preEventEmail.on}
            template={data.preEventEmail.template}
            onToggle={() => toggleNested("preEventEmail")}
            title="Send a welcome email the day before"
            desc="A short, warm letter — a few paragraphs, signed in your voice."
            configHint="lands 24 hours before · personalised with their name"
          />
        </WField>

        <WField label="intake form" hint="A short questionnaire at ticket purchase — what they're carrying, any access notes.">
          <WTemplateToggle
            on={data.intakeForm.on}
            template={data.intakeForm.template}
            onToggle={() => toggleNested("intakeForm")}
            title="Ask a short intake at booking"
            desc="3–5 questions you'll read before the day."
            configHint="answered at the time of purchase"
          />
        </WField>

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">ii</span>
          During the workshop
        </div>

        <WField label="recording" hint="With the room's consent, capture the workshop for those who can't attend live or want to revisit the work.">
          <button
            type="button"
            className={"cr-toggle" + (data.recording.on ? " active" : "")}
            onClick={() => toggleNested("recording")}
          >
            <span className="cr-toggle-switch" />
            <span className="cr-toggle-body">
              <span className="cr-toggle-title">Record the workshop</span>
              <span className="cr-toggle-desc">The room is asked to consent at the start; those who decline aren't recorded.</span>
            </span>
          </button>
        </WField>

        {data.recording.on && (
          <WField label="how long the replay lives"
            hint="After this window, the recording is deleted from Heelar's servers.">
            <WChips
              options={W_REPLAY_OPTS}
              value={data.recording.replayWindow}
              onChange={(v) => setNested("recording", "replayWindow", v)}
            />
          </WField>
        )}

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">iii</span>
          After it ends
        </div>

        <WField label="post-event recap" hint="An email that lands the morning after — a reflection, a practice to carry, the replay link if you recorded.">
          <WTemplateToggle
            on={data.postEventRecap.on}
            template={data.postEventRecap.template}
            onToggle={() => toggleNested("postEventRecap")}
            title="Send a morning-after recap"
            desc="One short letter sent automatically the next morning."
            configHint="includes the recording link if recording is on"
          />
        </WField>

        <WField label="worksheet or handout" hint="Optional. A document attendees can download — exercises, a practice to keep, a reading list.">
          <WTemplateToggle
            on={data.worksheet.on}
            template={data.worksheet.template}
            onToggle={() => toggleNested("worksheet")}
            title="Attach a worksheet for download"
            desc="Available from the recap email and on their dashboard."
            configHint="PDF or a Heelar-native page"
          />
        </WField>
      </>
    );
  },
  checklist: (d) => [
    { done: d.preEventEmail.on,  required: false, label: d.preEventEmail.on ? "Welcome email on" : "No welcome email" },
    { done: d.intakeForm.on,     required: false, label: d.intakeForm.on ? "Intake on" : "No intake" },
    { done: true,                required: false, label: d.recording.on ? "Recording on" : "Recording off" },
    { done: d.postEventRecap.on, required: false, label: d.postEventRecap.on ? "Recap on" : "No recap" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// PHASE 5 — ENROLLMENT & ACCESS
// Open / Application / Invite-only · waitlist · tier
// ══════════════════════════════════════════════════════════════════

const ENROLL_MODES = [
  {
    id: "open",
    name: "Open registration",
    desc: "Anyone can buy a ticket while seats remain. The simplest container.",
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
    desc: "Each person applies first; you accept or decline. For workshops where fit matters.",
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
    desc: "You send invitations by email. Only those invited can book. The most curated.",
    icon: (
      <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="14" y="16" width="52" height="24" rx="2" />
        <path d="m14 18 26 14 26-14" />
      </svg>
    ),
  },
];

const Phase5Enrollment = {
  Component: ({ data, update }) => (
    <>
      <WPhaseIntro
        num="05" total={7} name="enrollment"
        question="How do <em>they get in</em>?"
        lede="Choose how attendees join — and how curated the room is. Open is the warmest welcome; invite-only is the tightest container."
      />

      <WField label="how they enroll" required>
        <div className="wk-enroll-modes">
          {ENROLL_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={"wk-enroll-mode" + (data.enrollMode === m.id ? " active" : "")}
              onClick={() => update("enrollMode", m.id)}
            >
              <span className="wk-enroll-mode-viz">{m.icon}</span>
              <span className="wk-enroll-mode-name">{m.name}</span>
              <span className="wk-enroll-mode-desc">{m.desc}</span>
            </button>
          ))}
        </div>
      </WField>

      <WField label="waitlist" hint="If the workshop fills, additional people can join a waitlist. You can offer them spots if any open up.">
        <button
          type="button"
          className={"cr-toggle" + (data.waitlist ? " active" : "")}
          onClick={() => update("waitlist", !data.waitlist)}
        >
          <span className="cr-toggle-switch" />
          <span className="cr-toggle-body">
            <span className="cr-toggle-title">Open a waitlist when sold out</span>
            <span className="cr-toggle-desc">No payment up-front. You're notified of new waitlisters; they're notified when a seat opens.</span>
          </span>
        </button>
      </WField>
    </>
  ),
  checklist: (d) => [
    { done: !!d.enrollMode, required: true, label: "Enrollment mode" },
    { done: true,           required: false, label: d.waitlist ? "Waitlist on" : "Waitlist off" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// PHASE 6 — EXCHANGE
// Per-ticket price, refund, no-show, scholarships
// ══════════════════════════════════════════════════════════════════

const W_CURRENCY_SYM = { GBP: "£", USD: "$", EUR: "€", CAD: "$", AUD: "$" };

const W_CANCEL_WINDOWS = [
  { value: "12h", label: "12", unit: "h" },
  { value: "24h", label: "24", unit: "h" },
  { value: "48h", label: "48", unit: "h" },
  { value: "72h", label: "72", unit: "h" },
  { value: "1w",  label: "1",  unit: "wk" },
];

const W_REFUND_OPTS = [
  { value: "full", label: "Full refund", unit: null },
  { value: "half", label: "Half refund", unit: null },
  { value: "none", label: "No refund",   unit: null },
];

const W_NO_SHOW = [
  { id: "full", title: "Full charge", desc: "The ticket price is taken in full." },
  { id: "half", title: "Half charge", desc: "Half is taken, half is forgiven." },
  { id: "none", title: "No charge",   desc: "They keep what they paid; you write it off." },
];

const Phase6Exchange = {
  Component: ({ data, update }) => {
    const sym = W_CURRENCY_SYM[data.currency] || "£";
    const youKeep = Math.round(data.price * 0.85);
    return (
      <>
        <WPhaseIntro
          num="06" total={7} name="exchange"
          question="What's the <em>exchange</em>?"
          lede="The price per seat, what happens when plans change, and how many places you hold back as scholarships."
        />

        <WField label="price per ticket" required
          hint="You can change this later; existing tickets keep the price they were booked at.">
          <div className="cr-money">
            <select className="cr-money-currency" value={data.currency} onChange={(e) => update("currency", e.target.value)}>
              <option value="GBP">GBP</option><option value="USD">USD</option>
              <option value="EUR">EUR</option><option value="CAD">CAD</option><option value="AUD">AUD</option>
            </select>
            <span className="cr-money-symbol">{sym}</span>
            <input
              type="number" min={0} step={5}
              className="cr-money-input"
              value={data.price || ""}
              onChange={(e) => update("price", Number(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="cr-split-foot">
            you keep <strong>{sym}{youKeep}</strong> of every {sym}{data.price || 0} · Heelar takes 15% to keep the platform running
          </div>
        </WField>

        <WField label="scholarship slots"
          hint="Hold one or two places at no charge for someone who can't afford the ticket. They apply through a short form; you decide who gets in.">
          <div className="cr-stepper" style={{ maxWidth: 340 }}>
            <button className="cr-stepper-btn" type="button"
              onClick={() => update("scholarshipSlots", Math.max(0, data.scholarshipSlots - 1))}
              disabled={data.scholarshipSlots <= 0}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14" /></svg>
            </button>
            <div className="cr-stepper-value">
              <span className="cr-stepper-n">{data.scholarshipSlots}</span>
              <span className="cr-stepper-u">scholarship{data.scholarshipSlots === 1 ? "" : "s"} held back</span>
            </div>
            <button className="cr-stepper-btn" type="button"
              onClick={() => update("scholarshipSlots", Math.min(10, data.scholarshipSlots + 1))}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </button>
          </div>
        </WField>

        <WField label="when plans change"
          hint="Most practitioners hold the window at 48 hours and refund in full — workshops cost more to swap into than a session.">
          <div className="cr-sentence">
            <span className="cr-sentence-text">Ticket-holders can cancel up to</span>
            <span className="cr-sentence-pick">
              <WChips options={W_CANCEL_WINDOWS} value={data.cancelWindow} onChange={(v) => update("cancelWindow", v)} />
            </span>
          </div>
          <div className="cr-sentence" style={{ marginTop: 12 }}>
            <span className="cr-sentence-text">Within that window, they get</span>
            <span className="cr-sentence-pick">
              <WChips options={W_REFUND_OPTS} value={data.cancelRefund} onChange={(v) => update("cancelRefund", v)} />
            </span>
          </div>
        </WField>

        <WField label="if a ticket-holder doesn't show up"
          hint="Most practitioners forgive a first no-show. Repeat no-shows can be handled with a 'half' or 'full' policy.">
          <div className="cr-noshow">
            {W_NO_SHOW.map((o) => (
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
        </WField>
      </>
    );
  },
  checklist: (d) => [
    { done: d.price > 0,        required: true,  label: "Set a price" },
    { done: d.scholarshipSlots >= 0, required: false, label: `${d.scholarshipSlots} scholarship slot${d.scholarshipSlots === 1 ? "" : "s"}` },
    { done: !!d.cancelWindow,   required: false, label: "Cancellation window" },
    { done: !!d.noShow,         required: false, label: "No-show policy" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// PHASE 7 — REVIEW & PUBLISH
// Summary cards + (if in-person) the Heelar review gate
// ══════════════════════════════════════════════════════════════════

const W_MODALITY_LABEL = { online: "Online", inperson: "In person", hybrid: "Either way" };
const W_ENROLL_LABEL   = { open: "Open registration", application: "Application", invite: "Invite-only" };
const W_NO_SHOW_LABEL  = { full: "Full charge if missed", half: "Half charge if missed", none: "No charge if missed" };
const W_REFUND_LABEL   = { full: "Full refund", half: "Half refund", none: "No refund" };

const fmtDate = (iso) => {
  if (!iso) return "— no date";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
};

const ReviewCardW = ({ num, name, onEdit, primary, secondary }) => (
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

const ReviewGate = () => (
  <div className="wk-review-gate">
    <div className="wk-review-gate-head">
      <span className="wk-review-gate-dot" />
      <span className="wk-review-gate-eyebrow">heelar review · pending submission</span>
    </div>
    <h3 className="wk-review-gate-title">
      An in-person workshop. <em>The team will check it first.</em>
    </h3>
    <p className="wk-review-gate-body">
      Once you publish, this enters our review queue. We check the venue against a short checklist
      and get back to you within two working days. You can keep editing the workshop in the
      meantime — the date and venue are locked from changes during review.
    </p>
    <div className="wk-review-gate-items">
      <div className="wk-review-gate-item">
        <span className="wk-review-gate-item-dot" />
        <div>
          <strong>Venue check</strong>
          <span>address verified, capacity matches, accessible from public transport</span>
        </div>
      </div>
      <div className="wk-review-gate-item">
        <span className="wk-review-gate-item-dot" />
        <div>
          <strong>Accessibility notes</strong>
          <span>step-free or with note; quiet room; sensory considerations</span>
        </div>
      </div>
      <div className="wk-review-gate-item">
        <span className="wk-review-gate-item-dot" />
        <div>
          <strong>Insurance & safety</strong>
          <span>your practitioner insurance on file covers the modality</span>
        </div>
      </div>
      <div className="wk-review-gate-item">
        <span className="wk-review-gate-item-dot" />
        <div>
          <strong>Capacity match</strong>
          <span>the room comfortably holds your stated capacity</span>
        </div>
      </div>
    </div>
  </div>
);

const Phase7Review = {
  Component: ({ data, goTo }) => {
    const sym = W_CURRENCY_SYM[data.currency] || "£";
    const isLocal = data.modality === "inperson" || data.modality === "hybrid";
    const youKeep = Math.round(data.price * 0.85);
    const careOn = [data.preEventEmail.on, data.intakeForm.on, data.recording.on, data.postEventRecap.on, data.worksheet.on].filter(Boolean).length;

    return (
      <>
        <WPhaseIntro
          num="07" total={7} name="review & publish"
          question="One <em>last look</em>."
          lede="Read it once more. Edit anything that isn't quite right. Then submit — to your audience, or for Heelar's review if it's in person."
        />

        <div className="cr-review-grid">
          <ReviewCardW
            num="01" name="intent" onEdit={() => goTo(0)}
            primary={data.title.trim() || <em style={{ fontStyle: "italic", color: "var(--sand-500)" }}>Untitled</em>}
            secondary={[
              data.tagline.trim() || "— no tagline",
              data.intent.trim() ? "with opening words" : "no opening words",
            ]}
          />
          <ReviewCardW
            num="02" name="description" onEdit={() => goTo(1)}
            primary={data.description.trim()
              ? data.description.split("\n\n")[0].slice(0, 80) + (data.description.length > 80 ? "…" : "")
              : "— no description"}
            secondary={[`${data.expectations.filter(Boolean).length} things to expect`]}
          />
          <ReviewCardW
            num="03" name="the event" onEdit={() => goTo(2)}
            primary={data.date ? `${fmtDate(data.date)} · ${data.startTime}` : "— no date set"}
            secondary={[
              `${data.duration} min · ${W_MODALITY_LABEL[data.modality] || "—"} · up to ${data.capacity}`,
              isLocal ? (data.venueName.trim() ? `At ${data.venueName}` : "no venue named") : null,
              data.agenda.length > 0 ? `${data.agenda.length}-section agenda` : "no agenda",
            ]}
          />
          <ReviewCardW
            num="04" name="care & materials" onEdit={() => goTo(3)}
            primary={`${careOn} touch${careOn === 1 ? "" : "es"} chosen`}
            secondary={[
              data.preEventEmail.on  ? "welcome email" : null,
              data.recording.on      ? "recording on" : null,
              data.postEventRecap.on ? "morning-after recap" : null,
            ]}
          />
          <ReviewCardW
            num="05" name="enrollment" onEdit={() => goTo(4)}
            primary={W_ENROLL_LABEL[data.enrollMode]}
            secondary={[data.waitlist ? "Waitlist on" : "No waitlist"]}
          />
          <ReviewCardW
            num="06" name="exchange" onEdit={() => goTo(5)}
            primary={data.price > 0 ? `${sym}${data.price} per ticket` : "— no price"}
            secondary={[
              data.price > 0 ? `You keep ${sym}${youKeep}` : null,
              `Cancel ${data.cancelWindow} before · ${W_REFUND_LABEL[data.cancelRefund].toLowerCase()}`,
              W_NO_SHOW_LABEL[data.noShow],
            ]}
          />
        </div>

        {isLocal && <ReviewGate />}

        <div className="cr-publish">
          <div className="cr-publish-l">
            <div className="cr-publish-eyebrow">phase 07 of 07 · the submission</div>
            <div className="cr-publish-title">
              {isLocal
                ? <>Submit for <em>Heelar review</em></>
                : <>Ready to <em>let this out</em>?</>}
            </div>
            <div className="cr-publish-sub">
              {isLocal
                ? "Your workshop enters the review queue. We'll respond within two working days."
                : "Once published, ticket-holders can find this workshop through your profile and Heelar's listings."}
            </div>
          </div>
          <div className="cr-publish-actions">
            <button className="cr-publish-btn" type="button">
              {isLocal ? "One last look" : "Publish now"}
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
    { done: !!d.title.trim(), required: true,  label: "Has a name" },
    { done: !!d.date,         required: true,  label: "Has a date" },
    { done: d.price > 0,      required: true,  label: "Has a price" },
    { done: d.modality === "inperson" || d.modality === "hybrid"
        ? !!d.venueName.trim() && !!d.venueAddress.trim()
        : true,
      required: true, label: d.modality === "inperson" || d.modality === "hybrid" ? "Venue named & located" : "Online — no venue needed" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// EXPORT
// ══════════════════════════════════════════════════════════════════

window.WorkshopPhases = [
  WPhase1,
  WPhase2,
  Phase3TheEvent,
  Phase4CareAndMaterials,
  Phase5Enrollment,
  Phase6Exchange,
  Phase7Review,
];
