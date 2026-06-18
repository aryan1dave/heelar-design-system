/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// CIRCLE editorial — 7 phases, teal accent (v2)
// "A circle is an ongoing held space — a rhythm, not an event."
// ════════════════════════════════════════════════════════════════

const { HeelarStar: HS_CR, Phase: BasePhase_CR, Grip: Grip_CR } = EditorialShared;

const CR_PHASES = [
  "Intent",
  "Description",
  "Rhythm",
  "Membership",
  "Rituals",
  "Pricing",
  "Review",
];
const CR_CRUMB = "tending a circle";

const crPhone = (phase) => ({
  eyebrow: "Circle · ongoing",
  title: phase >= 1 ? "The Threshold — a quiet circle for women in transition" : "Your circle",
  meta: phase >= 1 ? [{ t: "★ 4.9", star: true }, { t: phase >= 3 ? "12 members" : "—" }] : null,
  price: phase >= 5 ? { label: "Monthly", value: "$28 / mo" } : null,
  cta: phase >= 3 ? "Request to join" : "Coming soon",
});

const CRPhase = (props) => (
  <BasePhase_CR type="circle" phases={CR_PHASES} crumb={CR_CRUMB} phone={crPhone} {...props} />
);

// ─── 1 · Intent ───
const CR_E1 = () => (
  <CRPhase
    active={0} saved="Just now"
    eyebrow="Phase one · the seed of the circle"
    title="Who are you <em>gathering</em>?"
    lede="A circle is a rhythm — a place people return to. The shape matters more than the size."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Working title</span></label>
      <input className="ed-input lg" defaultValue="The Threshold — a quiet circle for women in transition" />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>What's it rooted in?</span></label>
      <div className="ed-chips">
        {["Grief & change", "Motherhood", "Creative practice", "Recovery", "Spiritual companionship", "Somatic practice"].map((c, i) => (
          <span key={c} className={`ed-chip ${i === 0 ? "on" : ""}`}>{c}</span>
        ))}
        <span className="ed-chip add">+ another</span>
      </div>
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Who is this circle for?</span><span className="ed-ai"><HS_CR size={10} /> Co-pilot</span></label>
      <textarea className="ed-textarea" defaultValue="Women in their thirties and forties moving through a threshold — leaving a marriage, becoming a mother, leaving a city, leaving who they were. People who don't want to do this alone but don't want to be performed at, either." />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>What changes by being part of it?</span></label>
      <textarea className="ed-textarea" defaultValue="A monthly place to put down what's heavy. A small group of witnesses who know your story. The feeling of not being the only one." />
    </div>
  </CRPhase>
);

// ─── 2 · Description ───
const CR_E2 = () => (
  <CRPhase
    active={1} saved="Saved 8s ago"
    eyebrow="Phase two · the page they will read"
    title="A page that <em>welcomes</em>."
    lede="The right people will recognise themselves in your words. Don't try to invite everyone."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Subtitle</span></label>
      <input className="ed-input" defaultValue="Twelve women, one Sunday a month, four years and counting." />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Description</span><span className="ed-ai"><HS_CR size={10} /> Draft with Co-pilot</span></label>
      <textarea className="ed-textarea" rows={6} defaultValue={"The Threshold is a small monthly circle for women moving through change. We meet on the first Sunday of the month for two hours — a held conversation, a guided practice, and time to be quietly together.\n\nIt is not therapy. It is not a class. It is a long table where you can put your story down and be witnessed by women who are also moving."} />
      <div className="ed-hint"><em>You can keep this short. People apply because of the feeling.</em><span>312 / 500</span></div>
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Hero image</span></label>
      <div className="ed-hero-zone">
        <div className="actions"><button className="ed-btn sm">Replace</button><button className="ed-btn ghost sm">Use a Heelar still</button></div>
        <span className="label">"Sunday table" · 1920×1080</span>
      </div>
    </div>
  </CRPhase>
);

// ─── 3 · Rhythm ───
const CR_E3 = () => (
  <CRPhase
    active={2} saved="Saved 18s ago"
    eyebrow="Phase three · the rhythm of the circle"
    title="How <em>often</em>, and how it shows up between."
    lede="A circle is held by its rhythm. Two threads: when you gather live, and what tends the space in between."
  >
    <div className="ed-section" style={{ marginTop: 0 }}>
      <div className="ed-section-head"><h2>Live <em>gatherings</em></h2></div>
      <div className="ed-choices cols-3">
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Weekly</h4><p>Tight rhythm, intense field.</p></div></div>
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Monthly</h4><p>Sustainable, anchoring.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Seasonal</h4><p>Four times a year.</p></div></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>The <em>standing</em> time</h2></div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Day</div><input className="ed-input" defaultValue="First Sunday of the month" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Time</div><input className="ed-input" defaultValue="10:00 am – 12:00 pm" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Where</div><input className="ed-input" defaultValue="Online" style={{ fontFamily: "var(--font-system)" }} /></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Between <em>gatherings</em></h2><p className="lede">What lives in the field when you're not on a call together.</p></div>
      <div className="ed-card">
        {[
          { t: "A shared thread", on: true, n: "A quiet space for reflections, links, small notes." },
          { t: "A weekly prompt", on: true, n: "Sunday morning: a question to sit with for the week." },
          { t: "Voice notes from you", on: false, n: "A 3-min audio every other Friday." },
          { t: "A new-moon pause", on: true, n: "A short ritual on the new moon — yours alone." },
        ].map((row, i, arr) => (
          <div key={row.t} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: i < arr.length - 1 ? "1px dotted var(--sand-300)" : "none" }}>
            <div className={`ed-toggle ${row.on ? "on" : ""}`}><div className="dot" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: "var(--ink-900)", fontWeight: 500 }}>{row.t}</div>
              <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{row.n}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </CRPhase>
);

// ─── 4 · Membership ───
const CR_E4 = () => (
  <CRPhase
    active={3} saved="Saved 30s ago"
    eyebrow="Phase four · who is in the room"
    title="How members <em>arrive</em>."
    lede="A circle is only as held as its threshold. Application keeps the field intact."
  >
    <div className="ed-section" style={{ marginTop: 0 }}>
      <div className="ed-section-head"><h2>Joining <em>shape</em></h2></div>
      <div className="ed-choices cols-3">
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Open</h4><p>Anyone can join, anytime.</p></div></div>
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>By application</h4><p>A short form; you decide.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Invitation only</h4><p>Closed; you add members.</p></div></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>The <em>application</em></h2><p className="lede">Three questions. Anything more is a barrier.</p></div>
      <div className="ed-arc">
        {[
          { i: "Q1", t: "What is moving in your life right now?" },
          { i: "Q2", t: "What would you most like a circle to hold for you?" },
          { i: "Q3", t: "Anything I should know before we meet?" },
        ].map((p, i) => (
          <div key={i} className="ed-arc-row"><Grip_CR /><span className="when">{p.i}</span><div className="what"><h5>{p.t}</h5></div></div>
        ))}
      </div>
      <button className="ed-arc-add">+ Add a question</button>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Group <em>size</em></h2></div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Capacity</div><input className="ed-input" defaultValue="12 members" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Waitlist</div><input className="ed-input" defaultValue="Open · seasonally drawn from" style={{ fontFamily: "var(--font-system)" }} /></div>
      </div>
    </div>
  </CRPhase>
);

// ─── 5 · Rituals ───
const CR_E5 = () => (
  <CRPhase
    active={4} saved="Saved 45s ago"
    eyebrow="Phase five · the small ceremonies"
    title="The <em>rituals</em> that hold the year."
    lede="The bigger movements: how someone joins, what marks the seasons, how someone leaves."
  >
    <div className="ed-section" style={{ marginTop: 0 }}>
      <div className="ed-section-head"><h2>Welcoming a <em>new member</em></h2></div>
      <div className="ed-card">
        {[
          { t: "Welcome letter", n: "A handwritten-feel email when they're accepted." },
          { t: "First-month one-to-one", n: "A 30-minute call with you before their first circle." },
          { t: "Quiet introduction", n: "Their answer to one question is shared with the group." },
        ].map((row, i, arr) => (
          <div key={row.t} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: i < arr.length - 1 ? "1px dotted var(--sand-300)" : "none" }}>
            <div className="ed-toggle on"><div className="dot" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: "var(--ink-900)", fontWeight: 500 }}>{row.t}</div>
              <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{row.n}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>The <em>seasonal</em> markers</h2><p className="lede">Four moments a year that aren't a regular gathering.</p></div>
      <div className="ed-arc">
        {[
          { i: "Spring", t: "A naming ritual", n: "Each member offers one word for the season ahead." },
          { i: "Summer", t: "A long call", n: "Three hours instead of two. Tea afterwards." },
          { i: "Autumn", t: "Witness pairings", n: "Members are paired for a month of deeper listening." },
          { i: "Winter", t: "Year's-end retreat", n: "Two days, in person, for those who can come." },
        ].map((p, i) => (
          <div key={i} className="ed-arc-row"><Grip_CR /><span className="when">{p.i}</span><div className="what"><h5>{p.t}</h5><p>{p.n}</p></div></div>
        ))}
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>When someone <em>leaves</em></h2><p className="lede">Endings deserve as much care as beginnings.</p></div>
      <div className="ed-card flat">
        <textarea className="ed-textarea" rows={3} defaultValue={"A short closing letter from you, and an offer to share what they learned with the circle if they'd like. Their seat stays open for one season before being given."} />
      </div>
    </div>
  </CRPhase>
);

// ─── 6 · Pricing ───
const CR_E6 = () => (
  <CRPhase
    active={5} saved="Saved 1m ago"
    eyebrow="Phase six · the exchange"
    title="The <em>monthly</em> hold."
    lede="A circle is sustained by a steady exchange — usually monthly, sometimes annual."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Pricing model</span></label>
      <div className="ed-choices cols-3">
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Monthly</h4><p>Renews each month.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Seasonal</h4><p>Quarterly enrolment.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Annual</h4><p>One commitment a year.</p></div></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Membership <em>price</em></h2></div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Monthly</div><input className="ed-input" defaultValue="$28" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Annual (save 2 mo)</div><input className="ed-input" defaultValue="$280" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Currency</div><input className="ed-input" defaultValue="USD" style={{ fontFamily: "var(--font-system)" }} /></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Scholarship <em>seats</em></h2></div>
      <div className="ed-card">
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 0" }}>
          <div className="ed-toggle on"><div className="dot" /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, color: "var(--ink-900)", fontWeight: 500 }}>Hold 2 of 12 seats as scholarship</div>
            <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>Quietly, by application. No one in the circle knows who they are.</div>
          </div>
        </div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>You <em>receive</em></h2><p className="lede">Per member, per month.</p></div>
      <div className="ed-summary">
        <div className="ed-summary-row"><span>Monthly fee</span><span className="v">$28.00</span></div>
        <div className="ed-summary-row"><span>Heelar service fee (5%)</span><span className="v">− $1.40</span></div>
        <div className="ed-summary-row"><span>Payment processing</span><span className="v">− $1.11</span></div>
        <div className="ed-summary-row total"><span>You receive per member</span><span className="v">$25.49</span></div>
      </div>
    </div>
  </CRPhase>
);

// ─── 7 · Review ───
const CR_E7 = () => (
  <CRPhase
    active={6} saved="Saved 2m ago"
    eyebrow="Phase seven · the final read"
    title="A <em>circle</em>, ready to open."
    lede="A last look. Once published, you can begin reviewing applications."
  >
    <div className="ed-card" style={{ padding: 0 }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--sand-200)" }}>
        <div className="ed-eyebrow" style={{ marginBottom: 6 }}><HS_CR size={11} /><span>Your circle</span></div>
        <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 22, color: "var(--ink-900)", margin: "0 0 4px", letterSpacing: "-0.01em" }}>The Threshold</h3>
        <p style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, color: "var(--ink-700)", margin: 0, lineHeight: 1.5 }}>Twelve women, one Sunday a month, four years and counting.</p>
      </div>
      <div style={{ padding: "8px 24px" }}>
        <div className="ed-check">
          {[
            ["Rhythm", "Monthly · 1st Sunday · 10am–12pm online", "ok"],
            ["Between gatherings", "Shared thread · weekly prompt · new-moon pause", "ok"],
            ["Membership", "By application · 12 seats · 2 scholarship", "ok"],
            ["Welcoming ritual", "Letter + 1:1 + quiet introduction", "ok"],
            ["Seasonal markers", "4 set · spring naming → winter retreat", "ok"],
            ["Pricing", "$28 / mo · $280 annual", "ok"],
            ["Hero & description", "Sunday table · 312 chars", "ok"],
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
      <h2>Open the <em>door</em>?</h2>
      <p>Publishing makes the application form live. You'll review responses one by one, and people only join when you accept them.</p>
      <div className="actions">
        <button className="ed-btn">Open applications ↗</button>
        <button className="ed-btn ghost">Save as draft</button>
        <button className="ed-btn ghost">Preview the listing</button>
      </div>
    </div>
  </CRPhase>
);

window.CircleEditorial = { CR_E1, CR_E2, CR_E3, CR_E4, CR_E5, CR_E6, CR_E7 };
