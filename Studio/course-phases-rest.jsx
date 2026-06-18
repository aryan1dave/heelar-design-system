/* eslint-disable */
// Course Phases 4–8 — Drip, Community, Pricing, Welcome cadence, Review.
// Appended to window.CoursePhases after course-phases.jsx loads.

const { PhaseIntro: PI, Field: F, Chips: Chx } = window.CreationAtoms;
const Icns = window.HSIcons;

// ─── shared icons ───
const PickArrowC = () => (
  <svg className="cr-template-pick-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);
const TemplatePickC = ({ title, sub, placeholder }) => (
  <button className="cr-template-pick" type="button">
    <div className="cr-template-pick-l">
      <div className="cr-template-pick-title">{title || placeholder}</div>
      <div className="cr-template-pick-sub">{sub}</div>
    </div>
    <PickArrowC />
  </button>
);

// ══════════════════════════════════════════════════════
// PHASE 4 — DRIP SCHEDULE
// Three modes: all unlocked / sequential / time-based.
// ══════════════════════════════════════════════════════

const DRIP_MODES = [
  {
    id: "all",
    name: "All unlocked from day one",
    desc: "Students see every module at once and move at their own pace.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3"  y="5"  width="7" height="6" rx="1.5" />
        <rect x="14" y="5"  width="7" height="6" rx="1.5" />
        <rect x="3"  y="13" width="7" height="6" rx="1.5" />
        <rect x="14" y="13" width="7" height="6" rx="1.5" />
      </svg>
    ),
  },
  {
    id: "sequential",
    name: "Sequential — one unlocks the next",
    desc: "Students must finish each module before the next becomes available.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="5" cy="12" r="2.5" />
        <circle cx="12" cy="12" r="2.5" />
        <circle cx="19" cy="12" r="2.5" />
        <path d="M7.5 12h2M14.5 12h2" />
      </svg>
    ),
  },
  {
    id: "time",
    name: "Time-based after enrollment",
    desc: "A new module opens every few days, giving the practice time to settle.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
];

const Phase4DripC = {
  Component: ({ data, update }) => (
    <>
      <PI
        num="04" total={8} name="drip schedule"
        question="When does <em>each piece</em> open?"
        lede="Self-paced doesn't have to mean everything at once. Choose whether the course arrives all at once, unlocks one module at a time, or releases on a slow rhythm after a student enrolls."
      />
      <F label="how the course opens" required>
        <div className="drip-modes">
          {DRIP_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={"drip-mode" + (data.dripMode === m.id ? " active" : "")}
              onClick={() => update("dripMode", m.id)}
            >
              <span className="drip-mode-icon">{m.icon}</span>
              <span>
                <span className="drip-mode-name">{m.name}</span>
                <span className="drip-mode-desc">{m.desc}</span>
              </span>
              <span className="drip-mode-dot" />
            </button>
          ))}
        </div>

        {data.dripMode === "time" && (
          <div className="drip-time-config">
            Release a new module every
            <span className="drip-time-input">
              <input
                type="number" min={1} max={60}
                value={data.dripDays}
                onChange={(e) => update("dripDays", Number(e.target.value) || 1)}
              />
              <span>days</span>
            </span>
            after the student enrolls.
          </div>
        )}
      </F>
    </>
  ),
  checklist: (d) => [
    { done: !!d.dripMode,                          required: true,  label: "Pick a release mode" },
    { done: d.dripMode !== "time" || d.dripDays >= 1, required: false, label: "Set days between releases" },
  ],
};

// ══════════════════════════════════════════════════════
// PHASE 5 was COMMUNITY — removed.
// ══════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// PHASE 5 — PRICING (was 06)
// Same shape as Session's Exchange, with payment plans for courses.
// ══════════════════════════════════════════════════════

const CURRENCY_SYM_C = { GBP: "£", USD: "$", EUR: "€", CAD: "$", AUD: "$" };
const PLAN_OPTS = [
  { id: "once",      name: "Pay once",      desc: "Single charge at enrollment." },
  { id: "3monthly",  name: "3 monthly",     desc: "Split across three months, no fee." },
  { id: "6monthly",  name: "6 monthly",     desc: "Gentler entry, lower monthly cost." },
];
const CANCEL_WIN_COURSE = [
  { value: "0d",  label: "No",  unit: "refunds" },
  { value: "7d",  label: "7",   unit: "days" },
  { value: "14d", label: "14",  unit: "days" },
  { value: "30d", label: "30",  unit: "days" },
];
const REFUND_OPTS_C = [
  { value: "full", label: "Full refund" },
  { value: "half", label: "Half" },
  { value: "none", label: "Pro-rated" },
];

const Phase5PricingC = {
  Component: ({ data, update }) => {
    const sym = CURRENCY_SYM_C[data.currency] || "£";
    const youKeep = Math.round(data.price * 0.85);
    const planDivisor = data.paymentPlan === "3monthly" ? 3 : data.paymentPlan === "6monthly" ? 6 : 1;
    const perMonth = Math.round(data.price / planDivisor);

    return (
      <>
        <PI
          num="05" total={7} name="pricing"
          question="What's the <em>exchange</em>?"
          lede="What does the course cost, and how can students enter? Set the terms the way you'd want them set if you were on the other side."
        />

        <F
          label="price for the whole course"
          required
          hint="The course's lifetime price — students keep access after they finish. Heelar takes 15% to keep the platform running."
        >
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
              type="number" min={0} step={5}
              value={data.price || ""}
              onChange={(e) => update("price", Number(e.target.value) || 0)}
              placeholder="0"
            />
          </div>
          <div className="cr-split-foot">
            you keep <strong>{sym}{youKeep}</strong> of every {sym}{data.price || 0} students pay
          </div>
        </F>

        <F
          label="how they pay"
          hint="Payment plans give a softer entry for higher-priced work. Students unlock the course in full from day one regardless of plan."
        >
          <div className="pp-plans">
            {PLAN_OPTS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={"pp-plan" + (data.paymentPlan === p.id ? " active" : "")}
                onClick={() => update("paymentPlan", p.id)}
              >
                <span className="pp-plan-name">{p.name}</span>
                <span className="pp-plan-desc">{p.desc}</span>
              </button>
            ))}
          </div>
          {data.paymentPlan !== "once" && data.price > 0 && (
            <div className="cr-split-foot" style={{ marginTop: 14 }}>
              Students pay <strong>{sym}{perMonth}</strong> per month for {planDivisor} months — {sym}{perMonth * planDivisor} total.
            </div>
          )}
        </F>

        <F
          label="when plans change"
          hint="Most practitioners hold a seven-day window with a full refund — students who realise the work isn't right shouldn't feel trapped."
        >
          <div className="cr-sentence">
            <span className="cr-sentence-text">Students can request a refund up to</span>
            <span className="cr-sentence-pick">
              <Chx options={CANCEL_WIN_COURSE} value={data.cancelWindow} onChange={(v) => update("cancelWindow", v)} />
            </span>
          </div>
          <div className="cr-sentence" style={{ marginTop: 12 }}>
            <span className="cr-sentence-text">Within that window, they get</span>
            <span className="cr-sentence-pick">
              <Chx options={REFUND_OPTS_C} value={data.refund} onChange={(v) => update("refund", v)} />
            </span>
          </div>
        </F>
      </>
    );
  },
  checklist: (d) => [
    { done: d.price > 0,        required: true,  label: "Set a price" },
    { done: !!d.paymentPlan,    required: false, label: "Pick a payment plan" },
    { done: !!d.cancelWindow,   required: false, label: "Refund window" },
  ],
};

// ══════════════════════════════════════════════════════
// PHASE 6 — WELCOME CADENCE (was 07)
// ══════════════════════════════════════════════════════

const CADENCE_STEPS = [
  { key: "welcome",    when: "day 0",     name: "Welcome letter",       desc: "Arrives the moment they enroll." },
  { key: "settling",   when: "day 3",     name: "Settling in",          desc: "A check-in after the first few lessons." },
  { key: "checkin",    when: "week 1",    name: "First check-in",       desc: "How are you finding it? Anything stuck?" },
  { key: "midpoint",   when: "halfway",   name: "Midpoint reflection",  desc: "Encouragement at the harder middle." },
  { key: "completion", when: "completion",name: "A close",              desc: "Closing words once they finish." },
];

const Phase6CadenceC = {
  Component: ({ data, update }) => (
    <>
      <PI
        num="06" total={7} name="welcome cadence"
        question="What <em>arrives</em>, and when?"
        lede="A handful of letters that arrive at the right moments — welcome, settling in, a midpoint encouragement, the close. Each is optional; only switch on what you'll actually write."
      />
      <F label="the rhythm">
        <div className="cad-timeline">
          {CADENCE_STEPS.map((s) => {
            const v = data.cadence[s.key] || { on: false, template: "" };
            return (
              <div key={s.key} className={"cad-step" + (v.on ? " on" : "")}>
                <span className="cad-step-dot" />
                <div className="cad-step-body">
                  <div className="cad-step-row">
                    <div>
                      <div className="cad-step-when">{s.when}</div>
                      <div className="cad-step-name">{s.name}</div>
                      <div className="cad-step-template">
                        {v.on ? (v.template ? <>using <strong>{v.template}</strong></> : "no template chosen yet") : s.desc}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cad-step-toggle"
                      aria-label={"Toggle " + s.name}
                      onClick={() =>
                        update("cadence", { ...data.cadence, [s.key]: { ...v, on: !v.on } })
                      }
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </F>
    </>
  ),
  checklist: (d) => {
    const onCount = Object.values(d.cadence).filter((v) => v && v.on).length;
    return [
      { done: onCount >= 1, required: false, label: "At least one touchpoint" },
      { done: !!d.cadence.welcome.on, required: false, label: "Welcome letter on" },
    ];
  },
};

// ══════════════════════════════════════════════════════
// PHASE 7 — REVIEW (was 08)
// ══════════════════════════════════════════════════════

const DRIP_LABEL = { all: "All unlocked from day one", sequential: "Sequential", time: "Time-based" };
const PLAN_LABEL = { once: "One-time payment", "3monthly": "3 monthly installments", "6monthly": "6 monthly installments" };
const REFUND_LABEL_C = { full: "Full refund", half: "Half refund", none: "Pro-rated refund" };

const ReviewCardC = ({ num, name, onEdit, primary, secondary }) => (
  <div className="cr-review-card">
    <div className="cr-review-card-eyebrow"><span>{num} · {name}</span></div>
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

const Phase7ReviewC = {
  Component: ({ data, goTo }) => {
    const sym = CURRENCY_SYM_C[data.currency] || "£";
    const youKeep = Math.round(data.price * 0.85);
    const modules = data.modules || [];
    const totalLessons = modules.reduce((s, m) => s + m.lessons.length, 0);
    const cadOnCount = Object.values(data.cadence).filter((v) => v && v.on).length;

    return (
      <>
        <PI
          num="07" total={7} name="review"
          question="Read it once <em>more</em>."
          lede="A last look at the whole arc — title, voice, curriculum, drip rhythm, pricing, the letters that will arrive. Edit anything that isn't quite right, then let it out into the world."
        />

        <div className="cr-review-grid">
          <ReviewCardC
            num="01" name="intent" onEdit={() => goTo(0)}
            primary={data.title.trim() || <em style={{ fontStyle: "italic", color: "var(--sand-500)" }}>Untitled</em>}
            secondary={[
              data.tagline.trim() || "— no tagline yet",
              data.intent.trim() ? "with opening words" : "no opening words",
            ]}
          />
          <ReviewCardC
            num="02" name="description" onEdit={() => goTo(1)}
            primary={
              data.description.trim()
                ? data.description.split("\n\n")[0].slice(0, 90) + (data.description.length > 90 ? "…" : "")
                : "— no description yet"
            }
            secondary={[
              `${data.expectations.filter(Boolean).length} things to expect`,
              [data.prep, data.bring, data.aftercare].filter((x) => (x || "").trim()).length
                ? "things to know written"
                : "no things-to-know yet",
            ]}
          />
          <ReviewCardC
            num="03" name="curriculum" onEdit={() => goTo(2)}
            primary={`${modules.length} ${modules.length === 1 ? "module" : "modules"} · ${totalLessons} lessons`}
            secondary={[
              modules.length > 0 ? `Starting with: ${modules[0].title || "Untitled"}` : "no modules yet",
              modules.reduce((s, m) => s + m.lessons.filter((l) => l.free).length, 0) > 0
                ? "free previews offered"
                : "no free previews",
            ]}
          />
          <ReviewCardC
            num="04" name="drip schedule" onEdit={() => goTo(3)}
            primary={DRIP_LABEL[data.dripMode]}
            secondary={[
              data.dripMode === "time" ? `New module every ${data.dripDays} days` : null,
              data.dripMode === "sequential" ? "Each module unlocks the next" : null,
              data.dripMode === "all" ? "Students see everything from day one" : null,
            ].filter(Boolean)}
          />
          <ReviewCardC
            num="05" name="pricing" onEdit={() => goTo(4)}
            primary={data.price > 0 ? `${sym}${data.price}` : "— no price set"}
            secondary={[
              data.price > 0 ? `You keep ${sym}${youKeep} per enrollment` : "set a price to publish",
              PLAN_LABEL[data.paymentPlan],
              data.cancelWindow === "0d" ? "No refunds" : `Refund within ${data.cancelWindow} · ${REFUND_LABEL_C[data.refund].toLowerCase()}`,
            ]}
          />
          <ReviewCardC
            num="06" name="welcome cadence" onEdit={() => goTo(5)}
            primary={cadOnCount === 0 ? "No letters scheduled" : `${cadOnCount} ${cadOnCount === 1 ? "letter" : "letters"} along the way`}
            secondary={CADENCE_STEPS
              .filter((s) => data.cadence[s.key] && data.cadence[s.key].on)
              .map((s) => `${s.when} · ${s.name}`)}
          />
        </div>

        <div className="cr-publish">
          <div className="cr-publish-l">
            <div className="cr-publish-eyebrow">phase 07 of 07 · the close</div>
            <div className="cr-publish-title">
              Ready to <em>let this course out</em> into the world?
            </div>
            <div className="cr-publish-sub">
              Once published, students can enroll through your profile. You'll be able to keep editing the fields that aren't locked by active enrollments.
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
    { done: (d.modules || []).length >= 1, required: true, label: "Has at least one module" },
    { done: d.price > 0,            required: true,  label: "Has a price" },
  ],
};

// Replace stubs in CoursePhases (idx 3..6 = phases 04..07)
window.CoursePhases = [
  window.CoursePhases[0],
  window.CoursePhases[1],
  window.CoursePhases[2],
  Phase4DripC,
  Phase5PricingC,
  Phase6CadenceC,
  Phase7ReviewC,
];
