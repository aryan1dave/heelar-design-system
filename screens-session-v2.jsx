/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// SESSION editorial — 8 phases (v2)
// Uses shared editorial chrome from editorial-shared.jsx.
// ════════════════════════════════════════════════════════════════

const { HeelarStar, Phase: BasePhase } = EditorialShared;

const SES_PHASES = [
  "Intent",
  "Description",
  "Shape",
  "Availability",
  "Logistics",
  "Exchange",
  "Care touches",
  "Review",
];
const SES_CRUMB = "creating a healing session";

// Phone state evolves as the listing fills out
const sessionPhone = (phase) => ({
  eyebrow: "Healing session · 60 min",
  title: phase >= 1 ? "A 60-min sound bath for nervous-system release" : "Your healing session",
  meta: phase >= 1 ? [{ t: "★ 4.9", star: true }, { t: phase >= 2 ? "Online" : "—" }] : null,
  price: phase >= 4 ? {
    label: phase >= 5 ? "Sliding scale" : "Per session",
    value: phase >= 5 ? "$45–$120" : "$85",
  } : null,
  cta: phase >= 3 ? "Book a time" : "Coming soon",
});

const Phase = (props) => (
  <BasePhase
    type="session"
    phases={SES_PHASES}
    crumb={SES_CRUMB}
    phone={sessionPhone}
    {...props}
  />
);

// ════════════════════════════════════════════════════════════════
// Phase 1 · Intent
// ════════════════════════════════════════════════════════════════
const E1_Intent = () => (
  <Phase
    active={0}
    saved="Just now"
    eyebrow="Phase one · setting the intention"
    title='Who is this <em>session</em> for?'
    lede="A few framing answers. They shape every step that follows — and the language Heelar will gently suggest."
  >
    <div className="ed-field">
      <label className="ed-field-label">
        <span>Working title</span>
        <span className="help">you can rename anytime</span>
      </label>
      <input className="ed-input lg" defaultValue="Sound healing — Reset & rest" />
    </div>

    <div className="ed-field">
      <label className="ed-field-label">
        <span>What's this rooted in?</span>
        <span className="help">pick one or many</span>
      </label>
      <div className="ed-chips">
        {["Sound healing","Breathwork","Reiki","Somatic work","Yoga therapy","Meditation","Coaching"].map((c, i) => (
          <span key={c} className={`ed-chip ${i === 0 ? "on" : ""}`}>{c}</span>
        ))}
        <span className="ed-chip add">+ another modality</span>
      </div>
    </div>

    <div className="ed-field">
      <label className="ed-field-label">
        <span>Who is this for?</span>
        <span className="ed-ai"><HeelarStar size={10} /> Co-pilot</span>
      </label>
      <textarea className="ed-textarea" defaultValue="People recovering from burnout. First-timers welcome — no experience needed, just a willingness to lie down for an hour." />
    </div>

    <div className="ed-field">
      <label className="ed-field-label">
        <span>What will they leave feeling?</span>
        <span className="help">the post-state</span>
      </label>
      <textarea className="ed-textarea" defaultValue="Settled. Slower-breathing. Less wound-up. Like the body remembered something it had forgotten." />
    </div>
  </Phase>
);

// ════════════════════════════════════════════════════════════════
// Phase 2 · Description
// ════════════════════════════════════════════════════════════════
const E2_Description = () => (
  <Phase
    active={1}
    saved="Saved 4s ago"
    eyebrow="Phase two · the words people will read"
    title="A few <em>true</em> sentences."
    lede="A short headline, a description in your voice, and a hero image. Together these are the marketplace card."
  >
    <div className="ed-field">
      <label className="ed-field-label">
        <span>Headline</span>
        <span className="help">12 words reads best on cards</span>
      </label>
      <input className="ed-input" defaultValue="A 60-minute sound bath for nervous-system release" />
    </div>

    <div className="ed-field">
      <label className="ed-field-label">
        <span>Description</span>
        <span className="ed-ai"><HeelarStar size={10} /> Draft with Co-pilot</span>
      </label>
      <textarea
        className="ed-textarea"
        rows={6}
        defaultValue={"You'll lie down, fully clothed, on a mat or your own bed. We'll start with a slow breath, then I'll play singing bowls, gongs, and chimes for around 45 minutes.\n\nNothing to do. Nothing to figure out. Most people drift in and out — that's the point."}
      />
      <div className="ed-hint">
        <em>Reads warm. People feel that.</em>
        <span>312 / 400</span>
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
        <span className="label">"Bowls before sunrise" · uploaded · 1920×1080</span>
      </div>
    </div>

    <div className="ed-field">
      <label className="ed-field-label"><span>Tags</span><span className="help">helps people discover you</span></label>
      <div className="ed-chips">
        <span className="ed-chip on">Sound healing</span>
        <span className="ed-chip on">Nervous system</span>
        <span className="ed-chip on">Beginner-friendly</span>
        <span className="ed-chip add">+ tag</span>
      </div>
    </div>
  </Phase>
);

// ════════════════════════════════════════════════════════════════
// Phase 3 · Shape
// ════════════════════════════════════════════════════════════════
const E3_Shape = () => (
  <Phase
    active={2}
    saved="Saved 12s ago"
    eyebrow="Phase three · shape of the time"
    title="How will the <em>hour</em> flow?"
    lede="An optional arc that helps people arrive prepared and leave landed. Most practitioners write three or four phases."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Length</span></label>
      <div className="ed-chips">
        {["30 min", "45 min", "60 min", "75 min", "90 min", "Custom"].map((t, i) => (
          <span key={t} className={`ed-chip ${i === 2 ? "on" : ""}`}>{t}</span>
        ))}
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>The <em>arc</em> of a session</h2>
        <p className="lede">Drag to reorder. People love seeing this on the listing — it lowers the unknown.</p>
      </div>
      <div className="ed-arc">
        {[
          { i: "10m", t: "Settling-in & intention", n: "A short check-in. We breathe together until the room is quiet." },
          { i: "5m", t: "Body scan + grounding", n: "Guided, slow, head-to-feet — finding the floor under the body." },
          { i: "40m", t: "The sound bath itself", n: "Bowls, then gongs, then chimes. You don't have to do anything." },
          { i: "5m", t: "Integration", n: "Silent rest. A small closing word. We don't rush the doorway." },
        ].map((p, idx) => (
          <div key={idx} className="ed-arc-row">
            <span className="grip">⋮⋮</span>
            <span className="when">{p.i}</span>
            <div className="what">
              <h5>{p.t}</h5>
              <p>{p.n}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="ed-arc-add">+ Add a phase</button>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Group <em>size</em></h2>
        <p className="lede">Sound work is good 1:1. Some practitioners hold small groups too.</p>
      </div>
      <div className="ed-choices cols-2">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>1:1</h4><p>One person. Your full presence.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Small group</h4><p>Up to 8. Shared field.</p></div>
        </div>
      </div>
    </div>
  </Phase>
);

// ════════════════════════════════════════════════════════════════
// Phase 4 · Availability
// ════════════════════════════════════════════════════════════════
const E4_Availability = () => (
  <Phase
    active={3}
    saved="Saved 18s ago"
    eyebrow="Phase four · when you can hold this"
    title="When are you <em>available</em>?"
    lede="Set the windows. Clients book within them. You can adjust week-to-week from your dashboard."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Booking model</span></label>
      <div className="ed-choices cols-2">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>Recurring availability</h4><p>Weekly windows; clients pick a time inside them.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Specific dates only</h4><p>You schedule each session by hand.</p></div>
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Your <em>weekly</em> rhythm</h2>
        <p className="lede">All times in your timezone — Asia/Kolkata.</p>
      </div>
      <div className="ed-card">
        {[
          { d: "Monday", on: true, w: ["09:00 — 12:00", "16:00 — 19:00"] },
          { d: "Tuesday", on: true, w: ["09:00 — 12:00", "16:00 — 19:00"] },
          { d: "Wednesday", on: true, w: ["09:00 — 12:00"] },
          { d: "Thursday", on: true, w: ["16:00 — 19:00"] },
          { d: "Friday", on: true, w: ["09:00 — 12:00", "16:00 — 19:00"] },
          { d: "Saturday", on: false, w: [] },
          { d: "Sunday", on: false, w: [] },
        ].map((row) => (
          <div key={row.d} className={`ed-dayrow ${row.on ? "" : "off"}`}>
            <div className={`ed-toggle ${row.on ? "on" : ""}`}><div className="dot" /></div>
            <span className="day">{row.d}</span>
            <div className="windows">
              {row.on
                ? <>
                    {row.w.map((w) => (
                      <span key={w} className="ed-window">{w} <span className="x">×</span></span>
                    ))}
                    <button className="ed-add-window">+ window</button>
                  </>
                : <span>resting</span>}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Small <em>edges</em></h2>
        <p className="lede">Buffers and notice — the things that protect your day.</p>
      </div>
      <div className="ed-choices cols-3">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>15-min buffer</h4><p>Before & after each session.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>30-min buffer</h4><p>If you need longer to land.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>None</h4><p>Back-to-back is fine.</p></div>
        </div>
      </div>

      <div className="ed-field" style={{ marginTop: 24 }}>
        <label className="ed-field-label"><span>Minimum notice for new bookings</span></label>
        <div className="ed-chips">
          {["2 hours", "12 hours", "24 hours", "48 hours", "3 days"].map((t, i) => (
            <span key={t} className={`ed-chip ${i === 2 ? "on" : ""}`}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  </Phase>
);

// ════════════════════════════════════════════════════════════════
// Phase 5 · Logistics
// ════════════════════════════════════════════════════════════════
const E5_Logistics = () => (
  <Phase
    active={4}
    saved="Saved 32s ago"
    eyebrow="Phase five · where & how"
    title="How will you <em>meet</em>?"
    lede="Online, in person, or either — and what people should bring with them."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Format</span></label>
      <div className="ed-choices cols-3">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>Online</h4><p>Heelar Meet — a unique room per booking.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>In person</h4><p>At your studio or a venue.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Either</h4><p>Client picks at booking.</p></div>
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Meeting <em>setup</em></h2>
      </div>
      <div className="ed-card flat">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 32, height: 32, borderRadius: 8, background: "var(--green-mist)", color: "var(--royale-green)", display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500, fontSize: 14, color: "var(--ink-900)" }}>Heelar Meet (recommended)</div>
            <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>Unique link per booking · waiting room · auto-record optional</div>
          </div>
          <button className="ed-btn sm ghost">Use Zoom instead</button>
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>What to <em>bring</em></h2>
        <p className="lede">A handful of bullets people will see in their confirmation email.</p>
      </div>
      <textarea className="ed-textarea" rows={4} defaultValue={"• A quiet room where you won't be interrupted\n• Headphones — important for online sessions\n• A blanket and pillow; you'll be lying down the whole time\n• Water for after"} />
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Pre-booking <em>questions</em></h2>
        <p className="lede">Optional. Three or four short prompts to help you arrive prepared.</p>
      </div>
      <div className="ed-card">
        {[
          { q: "Anything I should know about your week?", t: "Optional" },
          { q: "Any health concerns I should be aware of?", t: "Required" },
          { q: "Is this your first sound healing session?", t: "Optional" },
        ].map((row, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 14,
            padding: "14px 0",
            borderBottom: i < 2 ? "1px dotted var(--sand-300)" : "none"
          }}>
            <span style={{ color: "var(--sand-400)", fontSize: 14, cursor: "grab" }}>⋮⋮</span>
            <span style={{ flex: 1, fontSize: 14, color: "var(--ink-900)" }}>{row.q}</span>
            <span style={{
              fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 12,
              color: row.t === "Required" ? "var(--royale-green)" : "var(--ink-700)",
            }}>{row.t}</span>
          </div>
        ))}
      </div>
      <button className="ed-arc-add">+ Add a question</button>
    </div>
  </Phase>
);

// ════════════════════════════════════════════════════════════════
// Phase 6 · Exchange (Pricing)
// ════════════════════════════════════════════════════════════════
const E6_Exchange = () => (
  <Phase
    active={5}
    saved="Saved 1m ago"
    eyebrow="Phase six · the exchange"
    title="What's the <em>exchange</em>?"
    lede="One price for everyone, a sliding scale, or a small package. Heelar takes a 5% service fee on top of payment processing."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Pricing model</span></label>
      <div className="ed-choices cols-3">
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Fixed</h4><p>$85 — same for everyone.</p></div>
        </div>
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>Sliding scale</h4><p>$45 — $120, client chooses.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Package</h4><p>4 sessions for $300.</p></div>
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Sliding <em>range</em></h2>
        <p className="lede">A note explaining your range earns trust. Heelar suggests one if you'd like.</p>
      </div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <div className="ed-field-label" style={{ marginBottom: 6 }}>Lowest</div>
          <input className="ed-input" defaultValue="$45" style={{ fontFamily: "var(--font-system)" }} />
        </div>
        <div>
          <div className="ed-field-label" style={{ marginBottom: 6 }}>Highest</div>
          <input className="ed-input" defaultValue="$120" style={{ fontFamily: "var(--font-system)" }} />
        </div>
        <div style={{ gridColumn: "span 2" }}>
          <div className="ed-field-label" style={{ marginBottom: 6 }}><span>A note about your range</span><span className="ed-ai"><HeelarStar size={10} /> Suggest</span></div>
          <textarea className="ed-textarea" rows={3} defaultValue="Pay what feels right. The lower end keeps this accessible; the higher end helps me hold space for someone who can't pay full." />
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Refunds & <em>cancellations</em></h2>
        <p className="lede">Most practitioners offer free cancellation up to 24 hours before.</p>
      </div>
      <div className="ed-choices cols-3">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>24-hour grace</h4><p>Free cancel up to 24h before.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>48-hour grace</h4><p>For longer or held sessions.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Non-refundable</h4><p>Once booked, it holds the time.</p></div>
        </div>
      </div>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>What you'll <em>receive</em></h2>
        <p className="lede">Per session, at the suggested price.</p>
      </div>
      <div className="ed-summary">
        <div className="ed-summary-row"><span>Suggested price</span><span className="v">$85.00</span></div>
        <div className="ed-summary-row"><span>Heelar service fee (5%)</span><span className="v">− $4.25</span></div>
        <div className="ed-summary-row"><span>Payment processing</span><span className="v">− $2.55</span></div>
        <div className="ed-summary-row total"><span>You receive</span><span className="v">$78.20</span></div>
      </div>
    </div>
  </Phase>
);

// ════════════════════════════════════════════════════════════════
// Phase 7 · Care touches
// ════════════════════════════════════════════════════════════════
const E7_Polish = () => (
  <Phase
    active={6}
    saved="Saved 2m ago"
    eyebrow="Phase seven · small touches"
    title="The <em>small</em> things that travel far."
    lede="Optional. These are the threads that make a person feel held — before, during, and after."
  >
    <div className="ed-tip">
      <span className="star"><HeelarStar size={14} /></span>
      <div className="ed-tip-body">
        <strong>Heelar Co-pilot:</strong> based on your description, your warmth comes through quietly.
        Want me to draft a confirmation email in that same tone?
      </div>
      <button className="ed-btn sm" style={{ alignSelf: "flex-start" }}>Draft it</button>
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2>Confirmation <em>message</em></h2>
        <p className="lede">Sent the moment a session is booked.</p>
      </div>
      <textarea
        className="ed-textarea"
        rows={4}
        defaultValue={"Thank you for booking — I'll see you {{date}} at {{time}}.\n\nA few small things: arrive 5 minutes early, dim lighting helps, and please come hydrated. There's nothing to prepare beyond that."}
      />
    </div>

    <div className="ed-section">
      <div className="ed-section-head">
        <h2><em>Reminders</em></h2>
        <p className="lede">Heelar sends these in your voice.</p>
      </div>
      <div className="ed-card">
        {[
          { t: "24 hours before", on: true, n: "Email" },
          { t: "1 hour before", on: true, n: "Email + SMS" },
          { t: "Reflection prompt the next morning", on: false, n: "\"What did you notice?\"" },
        ].map((row, i) => (
          <div key={row.t} style={{
            display: "flex", alignItems: "center", gap: 14,
            padding: "14px 0",
            borderBottom: i < 2 ? "1px dotted var(--sand-300)" : "none"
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
        <h2>Post-session <em>ritual</em></h2>
        <p className="lede">A small thing the next day. People remember it.</p>
      </div>
      <div className="ed-choices cols-2">
        <div className="ed-choice on">
          <div className="ring" />
          <div className="body"><h4>Reflection prompt</h4><p>"What did you notice?" — sent the next morning.</p></div>
        </div>
        <div className="ed-choice">
          <div className="ring" />
          <div className="body"><h4>Audio takeaway</h4><p>A short integration audio to keep.</p></div>
        </div>
      </div>
    </div>
  </Phase>
);

// ════════════════════════════════════════════════════════════════
// Phase 8 · Review
// ════════════════════════════════════════════════════════════════
const E8_Review = () => (
  <Phase
    active={7}
    saved="Saved 3m ago"
    eyebrow="Phase eight · the final read-through"
    title="Looks <em>good</em>?"
    lede="A last look before this lives on your studio page and the marketplace."
  >
    <div className="ed-card" style={{ padding: 0 }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--sand-200)" }}>
        <div className="ed-eyebrow" style={{ marginBottom: 6 }}><HeelarStar size={11} /><span>Your session</span></div>
        <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 22, color: "var(--ink-900)", margin: "0 0 4px", letterSpacing: "-0.01em" }}>Sound healing — Reset & rest</h3>
        <p style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, color: "var(--ink-700)", margin: 0, lineHeight: 1.5 }}>A 60-minute sound bath for nervous-system release.</p>
      </div>
      <div style={{ padding: "8px 24px" }}>
        <div className="ed-check">
          {[
            ["Title & description", "Sound healing — Reset & rest", "ok"],
            ["Hero image", "Bowls before sunrise · 1920×1080", "ok"],
            ["Length & arc", "60 min · 4 phases", "ok"],
            ["Availability", "Mon–Fri · 09–12, 16–19", "ok"],
            ["Format", "Online · Heelar Meet", "ok"],
            ["Exchange", "Sliding scale · $45 — $120", "ok"],
            ["Care touches", "24h + 1h reminders · reflection prompt", "ok"],
            ["Pre-booking questions", "3 added — you can skip", "todo"],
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
      <h2>You're <em>ready</em>.</h2>
      <p>This will appear on your studio page within a couple of minutes, and in marketplace search shortly after.</p>
      <div className="actions">
        <button className="ed-btn">Publish now ↗</button>
        <button className="ed-btn ghost">Schedule for later</button>
        <button className="ed-btn ghost">Save as draft</button>
      </div>
    </div>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, fontSize: 12, color: "var(--ink-700)" }}>
      <span style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>
        Visibility: <strong style={{ fontStyle: "normal", fontFamily: "var(--font-body)", fontWeight: 500, color: "var(--ink-900)" }}>Public · marketplace + studio</strong>
        <span style={{ color: "var(--royale-green)", marginLeft: 10, cursor: "pointer", fontStyle: "normal" }}>change</span>
      </span>
      <span style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>Last saved 3m ago</span>
    </div>
  </Phase>
);

window.SessionEditorial = {
  E1_Intent, E2_Description, E3_Shape, E4_Availability,
  E5_Logistics, E6_Exchange, E7_Polish, E8_Review,
};
