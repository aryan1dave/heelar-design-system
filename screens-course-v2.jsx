/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// COURSE editorial — 8 phases, purple-900 accent (v2)
// "Building a course" voice: it's a body of work, not a slot to fill.
// ════════════════════════════════════════════════════════════════

const { HeelarStar: HS_C, Phase: BasePhase_C, Grip: Grip_C } = EditorialShared;

const COURSE_PHASES = [
  "Intent",
  "Description",
  "Curriculum",
  "Drip & schedule",
  "Community",
  "Pricing",
  "Welcome cadence",
  "Review",
];
const COURSE_CRUMB = "building a course";

const coursePhone = (phase) => ({
  eyebrow: "Course · 6 weeks",
  title: phase >= 1 ? "The Quiet Practice — a 6-week return to breath" : "Your course",
  meta: phase >= 1 ? [{ t: "★ 4.9", star: true }, { t: phase >= 3 ? "12 lessons" : "—" }] : null,
  price: phase >= 5 ? { label: "Course access", value: "$285" } : null,
  cta: phase >= 4 ? "Enroll" : "Coming soon",
});

const CoursePhase = (props) => (
  <BasePhase_C
    type="course"
    phases={COURSE_PHASES}
    crumb={COURSE_CRUMB}
    phone={coursePhone}
    {...props}
  />
);

// ════════════════════════════════════════════════════════════════
// Phase 1 · Intent
// ════════════════════════════════════════════════════════════════
const Course_E1 = () => (
  <CoursePhase
    active={0}
    saved="Just now"
    eyebrow="Phase one · the seed of the course"
    title='What <em>shift</em> are you teaching toward?'
    lede="A course is a journey, not a content dump. A few framing answers shape the rest of the build."
  >
    <div className="ed-field">
      <label className="ed-field-label">
        <span>Working title</span>
        <span className="help">you can rename anytime</span>
      </label>
      <input className="ed-input lg" defaultValue="The Quiet Practice — a 6-week return to breath" />
    </div>

    <div className="ed-field">
      <label className="ed-field-label">
        <span>What's it rooted in?</span>
        <span className="help">pick one or many</span>
      </label>
      <div className="ed-chips">
        {["Breathwork", "Meditation", "Pranayama", "Somatic work", "Yoga therapy", "Self-inquiry"].map((c, i) => (
          <span key={c} className={`ed-chip ${i === 0 ? "on" : ""}`}>{c}</span>
        ))}
        <span className="ed-chip add">+ another</span>
      </div>
    </div>

    <div className="ed-field">
      <label className="ed-field-label">
        <span>Who is this for?</span>
        <span className="ed-ai"><HS_C size={10} /> Co-pilot</span>
      </label>
      <textarea className="ed-textarea" defaultValue="People who want a daily practice to stick. Beginners welcome — but anyone who has tried to start and stopped will recognise themselves here." />
    </div>

    <div className="ed-field">
      <label className="ed-field-label">
        <span>By the end, what will they have changed?</span>
        <span className="help">the post-state</span>
      </label>
      <textarea className="ed-textarea" defaultValue="A 10-minute daily practice that survives a hard day. Less reactivity. A clearer relationship to their own breath." />
    </div>
  </CoursePhase>
);

// ════════════════════════════════════════════════════════════════
// Phase 2 · Description
// ════════════════════════════════════════════════════════════════
const Course_E2 = () => (
  <CoursePhase
    active={1}
    saved="Saved 4s ago"
    eyebrow="Phase two · the words people will read"
    title="A few <em>true</em> sentences."
    lede="A subtitle, a description, a hero image. This is the marketing page. Read it back like someone deciding."
  >
    <div className="ed-field">
      <label className="ed-field-label">
        <span>Subtitle</span>
        <span className="help">what it actually is, in one line</span>
      </label>
      <input className="ed-input" defaultValue="Six gentle weeks of breathwork to make a daily practice that lasts." />
    </div>

    <div className="ed-field">
      <label className="ed-field-label">
        <span>Course description</span>
        <span className="ed-ai"><HS_C size={10} /> Draft with Co-pilot</span>
      </label>
      <textarea
        className="ed-textarea"
        rows={6}
        defaultValue={"A six-week course to build a 10-minute daily practice that survives a hard day. Each week opens on Monday with a short video, two guided practices, and a journaling prompt.\n\nNothing to keep up with. No live calls you'll regret missing. The point is to make this yours."}
      />
      <div className="ed-hint">
        <em>Honest, calm, specific. Reads like a friend.</em>
        <span>284 / 400</span>
      </div>
    </div>

    <div className="ed-field">
      <label className="ed-field-label">
        <span>Hero image</span>
        <span className="help">one image carries the listing</span>
      </label>
      <div className="ed-hero-zone">
        <div className="actions">
          <button className="ed-btn sm">Replace</button>
          <button className="ed-btn ghost sm">Use a Heelar still</button>
        </div>
        <span className="label">"Cushion at first light" · 1920×1080</span>
      </div>
    </div>

    <div className="ed-field">
      <label className="ed-field-label"><span>Tags</span><span className="help">helps people discover you</span></label>
      <div className="ed-chips">
        <span className="ed-chip on">Breathwork</span>
        <span className="ed-chip on">Daily practice</span>
        <span className="ed-chip on">6 weeks</span>
        <span className="ed-chip on">Beginner-friendly</span>
        <span className="ed-chip add">+ tag</span>
      </div>
    </div>
  </CoursePhase>
);

// ════════════════════════════════════════════════════════════════
// Phase 3 · Curriculum
// ════════════════════════════════════════════════════════════════
const Course_E3 = () => (
  <CoursePhase
    active={2}
    saved="Saved 12s ago"
    eyebrow="Phase three · the journey itself"
    title="Six <em>weeks</em> in shape."
    lede="Modules and lessons. You can flesh them out here or in the Curriculum Studio later."
  >
    <div className="ed-section" style={{ marginTop: 0 }}>
      <div className="ed-section-head">
        <h2><em>Modules</em></h2>
        <p className="lede">Drag to reorder. Each module opens into lessons.</p>
      </div>
      <div className="ed-arc">
        {[
          { i: "Wk 1", t: "Arriving in the body", n: "What it means to find your seat. Two short practices, one journaling prompt." },
          { i: "Wk 2", t: "The mechanics of breath", n: "Diaphragm, ribs, belly. We slow the exhale and the system follows." },
          { i: "Wk 3", t: "Box breath & coherence", n: "Stable practices for stable days. The week most people skip — let's not." },
          { i: "Wk 4", t: "When the mind argues", n: "What to do when 10 minutes feels like 100. Permission to be human." },
          { i: "Wk 5", t: "Practice in the world", n: "Practices for waiting rooms, for difficult conversations, for the school run." },
          { i: "Wk 6", t: "The practice that stays", n: "How to keep this when the course ends. A small ceremony to mark it." },
        ].map((p, idx) => (
          <div key={idx} className="ed-arc-row">
            <Grip_C />
            <span className="when">{p.i}</span>
            <div className="what">
              <h5>{p.t}</h5>
              <p>{p.n}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="ed-arc-add">+ Add a module</button>
    </div>

    <div className="ed-tip">
      <span className="star"><HS_C size={14} /></span>
      <div className="ed-tip-body">
        <strong>Heelar Co-pilot:</strong> you can flesh each module into video, audio,
        and reading lessons in the Curriculum Studio. Want to jump there now, or finish
        the rest of the marketing page first?
      </div>
      <button className="ed-btn sm" style={{ alignSelf: "flex-start" }}>Open Studio</button>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Course <em>format</em></h2>
        <p className="lede">Self-paced, cohort-based, or both.</p>
      </div>
      <div className="ed-choices cols-3">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>Self-paced</h4><p>Open whenever they enrol; lessons drip on a schedule.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Cohort</h4><p>Everyone starts together. Stronger field, harder to fill.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Both</h4><p>Open self-paced; run cohorts seasonally.</p></div>
        </div>
      </div>
    </div>
  </CoursePhase>
);

// ════════════════════════════════════════════════════════════════
// Phase 4 · Drip & schedule
// ════════════════════════════════════════════════════════════════
const Course_E4 = () => (
  <CoursePhase
    active={3}
    saved="Saved 18s ago"
    eyebrow="Phase four · pacing the journey"
    title="How will the course <em>unfold</em>?"
    lede="A drip schedule lets the work breathe. People stay enrolled longer when the next module is something to look forward to."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Release pattern</span></label>
      <div className="ed-choices cols-3">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>Weekly</h4><p>One module every Monday morning.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>All at once</h4><p>Everything unlocks on enrolment.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Custom</h4><p>Set a specific cadence per module.</p></div>
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>The <em>release</em> calendar</h2>
        <p className="lede">Mondays at 7am — gentle on the start of the week.</p>
      </div>
      <div className="ed-card">
        {[
          { wk: "Week 1", t: "Arriving in the body", d: "Mon · Apr 7 · 7:00 am" },
          { wk: "Week 2", t: "The mechanics of breath", d: "Mon · Apr 14 · 7:00 am" },
          { wk: "Week 3", t: "Box breath & coherence", d: "Mon · Apr 21 · 7:00 am" },
          { wk: "Week 4", t: "When the mind argues", d: "Mon · Apr 28 · 7:00 am" },
          { wk: "Week 5", t: "Practice in the world", d: "Mon · May 5 · 7:00 am" },
          { wk: "Week 6", t: "The practice that stays", d: "Mon · May 12 · 7:00 am" },
        ].map((row, i) => (
          <div key={row.wk} className="ed-dayrow">
            <span className="day">{row.wk}</span>
            <div className="windows" style={{ alignItems: "baseline" }}>
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 14, color: "var(--ink-900)" }}>{row.t}</span>
              <span style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginLeft: "auto" }}>{row.d}</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Small <em>edges</em></h2>
        <p className="lede">How long after the course can people still access it?</p>
      </div>
      <div className="ed-choices cols-3">
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>30 days after</h4><p>A short tail to integrate.</p></div>
        </div>
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>1 year</h4><p>Time to come back when life lets you.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Lifetime</h4><p>Yours forever.</p></div>
        </div>
      </div>
    </div>
  </CoursePhase>
);

// ════════════════════════════════════════════════════════════════
// Phase 5 · Community
// ════════════════════════════════════════════════════════════════
const Course_E5 = () => (
  <CoursePhase
    active={4}
    saved="Saved 32s ago"
    eyebrow="Phase five · who else is on the path"
    title="Will there be a <em>group</em>?"
    lede="A course is more powerful with people doing it alongside you. But silence has its own grace — both work."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Community shape</span></label>
      <div className="ed-choices cols-2">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>A shared thread per module</h4><p>People post reflections; you reply when moved to.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>No community</h4><p>Just the lessons. Quieter, simpler.</p></div>
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Live <em>moments</em></h2>
        <p className="lede">Optional. Often the heart of why people enrol.</p>
      </div>
      <div className="ed-card">
        {[
          { t: "Opening circle", on: true, n: "Sun before week 1 · 30 min · welcome + Q&A" },
          { t: "Mid-course Q&A", on: true, n: "Sun before week 4 · 60 min · answers questions that have arisen" },
          { t: "Closing ritual", on: true, n: "Sun after week 6 · 60 min · land the course" },
        ].map((row, i) => (
          <div key={row.t} style={{
            display: "flex", alignItems: "center", gap: 14,
            padding: "14px 0",
            borderBottom: i < 2 ? "1px dotted var(--sand-300)" : "none",
          }}>
            <div className={`ed-toggle ${row.on ? "on" : ""}`}><div className="dot" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: "var(--ink-900)", fontWeight: 500 }}>{row.t}</div>
              <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{row.n}</div>
            </div>
            <button className="ed-btn ghost sm">Edit</button>
          </div>
        ))}
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Completion <em>certificate</em></h2>
        <p className="lede">Some people want a paper. Some find that funny. You decide.</p>
      </div>
      <div className="ed-choices cols-2">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>Yes — issue a certificate</h4><p>Sent on the day they finish module 6.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>No — the practice is the certificate</h4><p>Nothing tangible.</p></div>
        </div>
      </div>
    </div>
  </CoursePhase>
);

// ════════════════════════════════════════════════════════════════
// Phase 6 · Pricing
// ════════════════════════════════════════════════════════════════
const Course_E6 = () => (
  <CoursePhase
    active={5}
    saved="Saved 1m ago"
    eyebrow="Phase six · the exchange"
    title="What's the <em>exchange</em>?"
    lede="One price, a payment plan, or scholarship seats. Heelar takes a 5% service fee on top of payment processing."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Pricing model</span></label>
      <div className="ed-choices cols-3">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>Fixed</h4><p>One price for the whole course.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Payment plan</h4><p>Two or three monthly payments.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Sliding scale</h4><p>A range; learner picks.</p></div>
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Course <em>price</em></h2>
      </div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <div className="ed-field-label" style={{ marginBottom: 6 }}>Price</div>
          <input className="ed-input" defaultValue="$285" style={{ fontFamily: "var(--font-system)" }} />
        </div>
        <div>
          <div className="ed-field-label" style={{ marginBottom: 6 }}>Currency</div>
          <input className="ed-input" defaultValue="USD" style={{ fontFamily: "var(--font-system)" }} />
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Scholarship <em>seats</em></h2>
        <p className="lede">A few free seats every cohort, by application. Quietly, in the footer of the page.</p>
      </div>
      <div className="ed-card">
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 0" }}>
          <div className="ed-toggle on"><div className="dot" /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, color: "var(--ink-900)", fontWeight: 500 }}>Offer 3 scholarship seats per launch</div>
            <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>Application form lives at the bottom of the listing.</div>
          </div>
          <button className="ed-btn sm">Edit form</button>
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>What you'll <em>receive</em></h2>
        <p className="lede">Per enrolment, at the listed price.</p>
      </div>
      <div className="ed-summary">
        <div className="ed-summary-row"><span>Course price</span><span className="v">$285.00</span></div>
        <div className="ed-summary-row"><span>Heelar service fee (5%)</span><span className="v">− $14.25</span></div>
        <div className="ed-summary-row"><span>Payment processing</span><span className="v">− $8.55</span></div>
        <div className="ed-summary-row total"><span>You receive</span><span className="v">$262.20</span></div>
      </div>
    </div>
  </CoursePhase>
);

// ════════════════════════════════════════════════════════════════
// Phase 7 · Welcome cadence
// ════════════════════════════════════════════════════════════════
const Course_E7 = () => (
  <CoursePhase
    active={6}
    saved="Saved 2m ago"
    eyebrow="Phase seven · how the course welcomes them"
    title="The <em>first</em> seven days."
    lede="The window where most people decide whether they're really going to do this. A few small touches make all the difference."
  >
    <div className="ed-tip">
      <span className="star"><HS_C size={14} /></span>
      <div className="ed-tip-body">
        <strong>Heelar Co-pilot:</strong> you can write each of these in your voice, or
        let me draft them from your course description. They land in the same warm tone.
      </div>
      <button className="ed-btn sm" style={{ alignSelf: "flex-start" }}>Draft them all</button>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Welcome <em>email</em></h2>
        <p className="lede">Sent the moment someone enrols.</p>
      </div>
      <textarea
        className="ed-textarea"
        rows={5}
        defaultValue={"Welcome — and thank you for trusting this with me.\n\nThe first module opens Monday, but you can find your home base any time at heelar.app/quiet-practice. There's nothing to do until then; if anything, a slow few days might be the right way in.\n\nWith care,\nMaya"}
      />
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Module-open <em>nudges</em></h2>
        <p className="lede">A small note each Monday morning. Heelar sends these in your voice.</p>
      </div>
      <div className="ed-card">
        {[
          { t: "Each Monday at 7am", on: true, n: "Email · the next module is now open" },
          { t: "If they haven't opened by Wednesday", on: true, n: "A gentler nudge. Once. Never again." },
          { t: "Reflection prompt mid-week", on: false, n: "\"How's it landing?\" · email" },
        ].map((row, i) => (
          <div key={row.t} style={{
            display: "flex", alignItems: "center", gap: 14,
            padding: "14px 0",
            borderBottom: i < 2 ? "1px dotted var(--sand-300)" : "none",
          }}>
            <div className={`ed-toggle ${row.on ? "on" : ""}`}><div className="dot" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: "var(--ink-900)", fontWeight: 500 }}>{row.t}</div>
              <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{row.n}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Closing <em>letter</em></h2>
        <p className="lede">Sent after they finish the last module. The most important email of the course.</p>
      </div>
      <textarea
        className="ed-textarea"
        rows={4}
        defaultValue={"You finished. That itself is rare.\n\nKeep one thing — the smallest practice you actually did this week. Let it be the one that stays. The course door is open for a year if you'd like to come back."}
      />
    </div>
  </CoursePhase>
);

// ════════════════════════════════════════════════════════════════
// Phase 8 · Review
// ════════════════════════════════════════════════════════════════
const Course_E8 = () => (
  <CoursePhase
    active={7}
    saved="Saved 3m ago"
    eyebrow="Phase eight · the final read-through"
    title="Looks <em>good</em>?"
    lede="A last look before this lives on your studio page and the marketplace."
  >
    <div className="ed-card" style={{ padding: 0 }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--sand-200)" }}>
        <div className="ed-eyebrow" style={{ marginBottom: 6 }}><HS_C size={11} /><span>Your course</span></div>
        <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 22, color: "var(--ink-900)", margin: "0 0 4px", letterSpacing: "-0.01em" }}>The Quiet Practice</h3>
        <p style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, color: "var(--ink-700)", margin: 0, lineHeight: 1.5 }}>Six gentle weeks of breathwork to make a daily practice that lasts.</p>
      </div>
      <div style={{ padding: "8px 24px" }}>
        <div className="ed-check">
          {[
            ["Title & description", "The Quiet Practice — 6 weeks", "ok"],
            ["Hero image", "Cushion at first light · 1920×1080", "ok"],
            ["Curriculum", "6 modules · 18 lessons drafted", "ok"],
            ["Drip schedule", "Weekly · Mondays 7am · April 7 start", "ok"],
            ["Community", "Threads per module · 3 live moments", "ok"],
            ["Pricing", "Fixed · $285 USD · 3 scholarship seats", "ok"],
            ["Welcome cadence", "Welcome + 6 nudges + closing letter", "ok"],
            ["Lessons drafted", "12 / 18 lessons have content", "todo"],
          ].map(([k, v, state]) => (
            <div className="row" key={k}>
              <span className={`tick ${state === "todo" ? "todo" : ""}`}>{state === "todo" ? "!" : "✓"}</span>
              <span className="label">{k}</span>
              <span className="v">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="ed-publish">
      <h2>Almost <em>ready</em>.</h2>
      <p>You can publish now and finish drafting the last 6 lessons before week 1 opens — or hold until the curriculum is complete.</p>
      <div className="actions">
        <button className="ed-btn">Publish now ↗</button>
        <button className="ed-btn ghost">Open Curriculum Studio</button>
        <button className="ed-btn ghost">Save as draft</button>
      </div>
    </div>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, fontSize: 12, color: "var(--ink-700)" }}>
      <span style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>
        Visibility: <strong style={{ fontStyle: "normal", fontFamily: "var(--font-body)", fontWeight: 500, color: "var(--ink-900)" }}>Public · marketplace + studio</strong>
        <span style={{ color: "var(--purple-900)", marginLeft: 10, cursor: "pointer", fontStyle: "normal" }}>change</span>
      </span>
      <span style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>Last saved 3m ago</span>
    </div>
  </CoursePhase>
);

window.CourseEditorial = {
  Course_E1, Course_E2, Course_E3, Course_E4,
  Course_E5, Course_E6, Course_E7, Course_E8,
};
