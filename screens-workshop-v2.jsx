/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// WORKSHOP editorial — 8 phases, orange accent (v2)
// "A workshop is one held container, on a date, for a small group."
// ════════════════════════════════════════════════════════════════

const { HeelarStar: HS_W, Phase: BasePhase_W, Grip: Grip_W } = EditorialShared;

const WS_PHASES = [
  "Intent",
  "Description",
  "When",
  "Capacity",
  "What you'll need",
  "Pricing",
  "Pre & post",
  "Review",
];
const WS_CRUMB = "running a workshop";

const wsPhone = (phase) => ({
  eyebrow: phase >= 2 ? "Workshop · Sat May 18 · 2 hrs" : "Workshop · 2 hrs",
  title: phase >= 1 ? "A Sunday morning sound bath — for groups of eight" : "Your workshop",
  meta: phase >= 1 ? [{ t: "★ 4.9", star: true }, { t: phase >= 3 ? "8 seats" : "—" }] : null,
  price: phase >= 5 ? { label: "Per seat", value: "$48" } : null,
  cta: phase >= 2 ? "Reserve a seat" : "Coming soon",
});

const WSPhase = (props) => (
  <BasePhase_W type="workshop" phases={WS_PHASES} crumb={WS_CRUMB} phone={wsPhone} {...props} />
);

// ─── 1 · Intent ───
const WS_E1 = () => (
  <WSPhase
    active={0} saved="Just now"
    eyebrow="Phase one · the seed"
    title='What kind of workshop, on what <em>day</em>?'
    lede="A workshop is one held container — a date, a small group, a felt arc. Tell me what you're making."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Working title</span><span className="help">change anytime</span></label>
      <input className="ed-input lg" defaultValue="Sunday Sound Bath — a slow morning for the body" />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Rooted in</span></label>
      <div className="ed-chips">
        {["Sound healing", "Breathwork", "Yin yoga", "Cacao ceremony", "Somatic practice", "Tea ritual"].map((c, i) => (
          <span key={c} className={`ed-chip ${i === 0 ? "on" : ""}`}>{c}</span>
        ))}
        <span className="ed-chip add">+ another</span>
      </div>
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Where</span></label>
      <div className="ed-choices cols-3">
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>In person</h4><p>A studio or your space.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Online</h4><p>Held over video.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Hybrid</h4><p>Both rooms, one circle.</p></div></div>
      </div>
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Who is it for?</span><span className="ed-ai"><HS_W size={10} /> Co-pilot</span></label>
      <textarea className="ed-textarea" defaultValue="Anyone who wants two slow hours away from screens. Beginners welcome — bring a blanket and someone you love, or come alone." />
    </div>
  </WSPhase>
);

// ─── 2 · Description ───
const WS_E2 = () => (
  <WSPhase
    active={1} saved="Saved 6s ago"
    eyebrow="Phase two · the words"
    title="A page that <em>invites</em>."
    lede="Hero image, subtitle, the description that lives on the listing."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Subtitle</span></label>
      <input className="ed-input" defaultValue="Two hours of singing bowls, slow breath, and the smell of cedar — eight people, one room." />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Description</span><span className="ed-ai"><HS_W size={10} /> Draft with Co-pilot</span></label>
      <textarea className="ed-textarea" rows={5} defaultValue={"You'll arrive to tea. We'll close the curtains, light a candle, and lie down on bolsters with the bowls between us.\n\nNothing to perform; just an invitation to let the sound do the work. Two hours, and you walk back into your Sunday softer."} />
      <div className="ed-hint"><em>Read it like you're handing it to a friend.</em><span>247 / 400</span></div>
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Hero image</span></label>
      <div className="ed-hero-zone">
        <div className="actions"><button className="ed-btn sm">Replace</button><button className="ed-btn ghost sm">Use a Heelar still</button></div>
        <span className="label">"Bowls at first light" · 1920×1080</span>
      </div>
    </div>
  </WSPhase>
);

// ─── 3 · When ───
const WS_E3 = () => (
  <WSPhase
    active={2} saved="Saved 14s ago"
    eyebrow="Phase three · the day itself"
    title="A <em>date</em>, a time, an arrival window."
    lede="Workshops run once. You can clone this listing afterwards to run it again."
  >
    <div className="ed-section" style={{ marginTop: 0 }}>
      <div className="ed-section-head"><h2>The <em>date</em></h2></div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Date</div><input className="ed-input" defaultValue="Sat May 18, 2025" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Start</div><input className="ed-input" defaultValue="10:00 am" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Length</div><input className="ed-input" defaultValue="2 hours" style={{ fontFamily: "var(--font-system)" }} /></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>The <em>arc</em> of the morning</h2><p className="lede">A felt sense of how the time flows. Optional, but helpful for the listing.</p></div>
      <div className="ed-arc">
        {[
          { i: "9:45", t: "Doors open", n: "Tea, soft lighting. Settle in." },
          { i: "10:00", t: "Opening circle", n: "A short welcome. Names. One breath together." },
          { i: "10:15", t: "Sound bath", n: "Lie down. Bowls, gongs, voice." },
          { i: "11:30", t: "Quiet integration", n: "Tea, journals, no rush to speak." },
          { i: "12:00", t: "Closing", n: "A blessing for the rest of the day." },
        ].map((p, i) => (
          <div key={i} className="ed-arc-row"><Grip_W /><span className="when">{p.i}</span><div className="what"><h5>{p.t}</h5><p>{p.n}</p></div></div>
        ))}
      </div>
      <button className="ed-arc-add">+ Add a moment</button>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Where in the <em>world</em></h2></div>
      <div className="ed-field">
        <input className="ed-input lg" defaultValue="The Listening Room · 14 Wilkes Street, London E1" />
        <div className="ed-hint" style={{ marginTop: 8 }}><em>Heelar will share the exact address with confirmed seats only.</em></div>
      </div>
    </div>
  </WSPhase>
);

// ─── 4 · Capacity ───
const WS_E4 = () => (
  <WSPhase
    active={3} saved="Saved 22s ago"
    eyebrow="Phase four · the room"
    title="How many <em>seats</em>?"
    lede="The number is part of the experience. Eight is intimate; twenty is a different room entirely."
  >
    <div className="ed-section" style={{ marginTop: 0 }}>
      <div className="ed-section-head"><h2>Group <em>size</em></h2></div>
      <div className="ed-choices cols-3">
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>1-on-1</h4><p>Just two of you.</p></div></div>
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Small (4–10)</h4><p>Eyes meet. Names known.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Larger (12–30)</h4><p>A held room, more energy.</p></div></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Exact <em>count</em></h2></div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Seats available</div><input className="ed-input" defaultValue="8" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Waitlist after</div><input className="ed-input" defaultValue="up to 4" style={{ fontFamily: "var(--font-system)" }} /></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Companions <em>welcome</em>?</h2><p className="lede">Some workshops are richer in pairs.</p></div>
      <div className="ed-choices cols-2">
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Solo only</h4><p>Each seat is one person.</p></div></div>
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Bring a companion</h4><p>Pair-seat option at checkout.</p></div></div>
      </div>
    </div>
  </WSPhase>
);

// ─── 5 · What you'll need ───
const WS_E5 = () => (
  <WSPhase
    active={4} saved="Saved 38s ago"
    eyebrow="Phase five · what to bring, what's provided"
    title="The <em>practical</em> bits."
    lede="The kind of details people email to ask. Putting them on the listing saves a few back-and-forths."
  >
    <div className="ed-section" style={{ marginTop: 0 }}>
      <div className="ed-section-head"><h2>What you <em>provide</em></h2></div>
      <div className="ed-card">
        {["Bolsters, blankets, eye pillows", "All the singing bowls and gongs", "Herbal tea and warm water", "Soft lighting, candles, palo santo"].map((t, i, arr) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: i < arr.length - 1 ? "1px dotted var(--sand-300)" : "none" }}>
            <span style={{ fontSize: 14, color: "var(--ed-accent)" }}>✓</span>
            <span style={{ flex: 1, fontSize: 14, color: "var(--ink-900)" }}>{t}</span>
          </div>
        ))}
      </div>
      <button className="ed-arc-add" style={{ marginTop: 12 }}>+ Add</button>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>What to <em>bring</em></h2></div>
      <textarea className="ed-textarea" rows={3} defaultValue={"Wear something soft. A water bottle if you like. If you have a journal you love, bring it — there's quiet time at the end."} />
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Access <em>notes</em></h2><p className="lede">A small kindness for people who need to know before they book.</p></div>
      <div className="ed-card flat">
        <div className="ed-field" style={{ marginBottom: 12 }}>
          <div className="ed-field-label"><span>Stairs</span></div>
          <div className="ed-chips"><span className="ed-chip on">One flight up</span><span className="ed-chip">Step-free</span></div>
        </div>
        <div className="ed-field">
          <div className="ed-field-label"><span>Scent</span></div>
          <div className="ed-chips"><span className="ed-chip on">Light incense</span><span className="ed-chip">Fragrance-free room</span></div>
        </div>
      </div>
    </div>
  </WSPhase>
);

// ─── 6 · Pricing ───
const WS_E6 = () => (
  <WSPhase
    active={5} saved="Saved 1m ago"
    eyebrow="Phase six · the exchange"
    title="Per <em>seat</em>."
    lede="Heelar takes a 5% service fee on top of payment processing."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Pricing model</span></label>
      <div className="ed-choices cols-3">
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Fixed per seat</h4><p>One price, simple.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Sliding</h4><p>A range; guest picks.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Pay what you can</h4><p>Suggested amount.</p></div></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Seat <em>price</em></h2></div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Per seat</div><input className="ed-input" defaultValue="$48" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Companion seat</div><input className="ed-input" defaultValue="$84 (pair)" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Currency</div><input className="ed-input" defaultValue="USD" style={{ fontFamily: "var(--font-system)" }} /></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Refund <em>window</em></h2><p className="lede">A workshop is harder to fill last-minute. Most teachers offer 72 hrs.</p></div>
      <div className="ed-choices cols-3">
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Up to 24 hrs</h4><p>Most flexible.</p></div></div>
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Up to 72 hrs</h4><p>Sweet spot.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Non-refundable</h4><p>Transferable to next workshop.</p></div></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>You <em>receive</em></h2><p className="lede">Per seat, at the listed price.</p></div>
      <div className="ed-summary">
        <div className="ed-summary-row"><span>Seat price</span><span className="v">$48.00</span></div>
        <div className="ed-summary-row"><span>Heelar service fee (5%)</span><span className="v">− $2.40</span></div>
        <div className="ed-summary-row"><span>Payment processing</span><span className="v">− $1.69</span></div>
        <div className="ed-summary-row total"><span>You receive per seat</span><span className="v">$43.91</span></div>
      </div>
    </div>
  </WSPhase>
);

// ─── 7 · Pre & post ───
const WS_E7 = () => (
  <WSPhase
    active={6} saved="Saved 2m ago"
    eyebrow="Phase seven · the days around it"
    title="Before, and <em>after</em>."
    lede="Two emails do most of the work: a soft preparation note, and a closing letter the next morning."
  >
    <div className="ed-tip">
      <span className="star"><HS_W size={14} /></span>
      <div className="ed-tip-body">
        <strong>Heelar Co-pilot:</strong> I can draft both from your description, in your voice. You can edit anything before they go.
      </div>
      <button className="ed-btn sm" style={{ alignSelf: "flex-start" }}>Draft both</button>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Preparation <em>note</em></h2><p className="lede">Sent two evenings before. Calm, specific, no marketing.</p></div>
      <textarea className="ed-textarea" rows={5} defaultValue={"Hi —\n\nA quick note for Sunday. Doors open at 9:45; aim to arrive by 9:55. Wear something soft, and bring a water bottle if you can.\n\nWe'll have bolsters, blankets and eye pillows for everyone. If you'd rather use your own, bring it.\n\nSee you Sunday.\nMaya"} />
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>The <em>morning after</em></h2><p className="lede">A short letter while the workshop is still in their body.</p></div>
      <textarea className="ed-textarea" rows={4} defaultValue={"Thank you for being there yesterday. The room felt held.\n\nIf you'd like to keep the practice going, I left a 10-minute audio in your Heelar inbox. No pressure to use it — just a small companion."} />
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Recordings <em>or stills</em>?</h2></div>
      <div className="ed-choices cols-2">
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>No recording</h4><p>Honour the privacy of the room.</p></div></div>
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>A few stills</h4><p>If you'd like, with consent.</p></div></div>
      </div>
    </div>
  </WSPhase>
);

// ─── 8 · Review ───
const WS_E8 = () => (
  <WSPhase
    active={7} saved="Saved 3m ago"
    eyebrow="Phase eight · the final read"
    title="One <em>workshop</em>, ready to open."
    lede="A last look. Once published, the listing is live and seats can be reserved."
  >
    <div className="ed-card" style={{ padding: 0 }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--sand-200)" }}>
        <div className="ed-eyebrow" style={{ marginBottom: 6 }}><HS_W size={11} /><span>Your workshop</span></div>
        <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 22, color: "var(--ink-900)", margin: "0 0 4px", letterSpacing: "-0.01em" }}>Sunday Sound Bath</h3>
        <p style={{ fontSize: 14, color: "var(--ink-700)", margin: 0, lineHeight: 1.5 }}>Two hours of singing bowls, slow breath, and the smell of cedar — eight people, one room.</p>
      </div>
      <div style={{ padding: "8px 24px" }}>
        <div className="ed-check">
          {[
            ["Date & time", "Sat May 18 · 10:00 am · 2 hrs", "ok"],
            ["Where", "The Listening Room · London E1", "ok"],
            ["Capacity", "8 seats + 4 waitlist · companions welcome", "ok"],
            ["What's provided", "Bolsters, bowls, tea, soft lighting", "ok"],
            ["Pricing", "$48 / seat · 72 hr refund window", "ok"],
            ["Pre & post emails", "Both drafted & scheduled", "ok"],
            ["Hero image", "Bowls at first light", "ok"],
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
      <h2>Open <em>seats</em>?</h2>
      <p>Publishing now puts this on your studio page and on Heelar's marketplace. Eight people will find their way in.</p>
      <div className="actions">
        <button className="ed-btn">Publish workshop ↗</button>
        <button className="ed-btn ghost">Save as draft</button>
        <button className="ed-btn ghost">Preview the listing</button>
      </div>
    </div>
  </WSPhase>
);

window.WorkshopEditorial = { WS_E1, WS_E2, WS_E3, WS_E4, WS_E5, WS_E6, WS_E7, WS_E8 };
