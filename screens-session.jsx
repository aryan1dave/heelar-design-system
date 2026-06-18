/* global React, HeelarCreator */
const { TYPE_META, Topbar, Rail, PhonePreview, StepFooter, Editor } = HeelarCreator;

// ════════════════════════════════════════════════════════════════
// SESSION journey — 8 screens
// ════════════════════════════════════════════════════════════════

const Session_1_Intent = () => (
  <Editor type="session" step="Type & intent" active={0} saved="Just now">
    <div className="wf-eyebrow">Step 1 · Setting intention</div>
    <h1 className="wf-h1">Who is this <em>session</em> for?</h1>
    <p className="wf-sub">A few quick framing answers — they shape the next steps and the language we'll suggest.</p>

    <div className="wf-field">
      <label>Working title</label>
      <input className="wf-input lg" defaultValue="Sound healing — Reset & rest" />
      <div className="hint">You can rename anytime. Final title comes later.</div>
    </div>

    <div className="wf-field">
      <label>What modality is this rooted in?</label>
      <div className="wf-chips">
        {["Sound healing","Breathwork","Reiki","Somatic","Yoga therapy","Meditation","Coaching","+ Custom"].map((c,i) => (
          <span key={c} className={`wf-chip ${i===0?"active":""}`}>{c}</span>
        ))}
      </div>
    </div>

    <div className="wf-field">
      <label>Who is this for?</label>
      <textarea className="wf-textarea" defaultValue="People recovering from burnout — first-timers welcome. No experience needed." />
      <div className="hint">2-3 sentences. We'll use this to write your description if you want.</div>
    </div>

    <div className="wf-field">
      <label>What will they leave feeling?</label>
      <textarea className="wf-textarea" defaultValue="Settled, slower-breathing, less wound-up." />
    </div>

    <StepFooter back="← Cancel" next="Continue → Core details" />
  </Editor>
);

const Session_2_Core = () => (
  <Editor type="session" step="Core details" active={1} saved="Saved 4s ago">
    <div className="wf-eyebrow">Step 2 · The essentials</div>
    <h1 className="wf-h1">Tell people what to <em>expect</em>.</h1>
    <p className="wf-sub">A clear description and a hero image. <span className="wf-ai">✨ Draft with AI</span></p>

    <div className="wf-field">
      <label>Headline</label>
      <input className="wf-input lg" defaultValue="A 60-minute sound bath for nervous-system release" />
      <div className="hint">12-word maximum recommended for marketplace cards.</div>
    </div>

    <div className="wf-field">
      <label>Description</label>
      <textarea className="wf-textarea" rows={5} defaultValue={"You'll lie down, fully clothed, on a mat or your own bed. I'll guide you through a slow breath, then play singing bowls, gongs and chimes for around 45 minutes. Nothing to do. Nothing to figure out."} />
      <div className="hint" style={{ display:"flex", justifyContent:"space-between" }}>
        <span>200-400 characters reads best on the marketplace.</span>
        <span style={{ color: "var(--royale-green)" }}>312 / 400</span>
      </div>
    </div>

    <div className="wf-field">
      <label>Hero image</label>
      <div className="wf-hero-zone">
        <div className="label">Drop a photo or use a Heelar still</div>
      </div>
    </div>

    <div className="wf-field">
      <label>Tags</label>
      <div className="wf-taglist">
        <span className="wf-tagchip">Sound healing <span className="x">×</span></span>
        <span className="wf-tagchip">Nervous system <span className="x">×</span></span>
        <span className="wf-tagchip">Beginner-friendly <span className="x">×</span></span>
        <span style={{ color:"var(--fg-4)", fontSize:11 }}>+ add tag</span>
      </div>
    </div>

    <StepFooter />
  </Editor>
);

const Session_3_Structure = () => (
  <Editor type="session" step="Structure" active={2} saved="Saved 12s ago">
    <div className="wf-eyebrow">Step 3 · Shape of the time</div>
    <h1 className="wf-h1">How will the <em>time</em> flow?</h1>
    <p className="wf-sub">Optional but loved by clients — a small arc helps people arrive prepared and leave landed.</p>

    <div className="wf-field">
      <label>Length</label>
      <div className="wf-seg">
        {["30 min","45 min","60 min","75 min","90 min","Custom"].map((t,i) => (
          <button key={t} className={i===2?"active":""}>{t}</button>
        ))}
      </div>
    </div>

    <div className="wf-sec-h">
      <h3>Arc of the session</h3>
      <span className="help">Drag to reorder · optional</span>
    </div>

    <div className="wf-card" style={{ padding: 0 }}>
      <div className="wf-lessons">
        {[
          { i: "10m", t: "Settling-in & intention", n: "Brief check-in, breath" },
          { i: "5m",  t: "Body scan + grounding", n: "Guided" },
          { i: "40m", t: "Sound bath", n: "Bowls → gongs → chimes" },
          { i: "5m",  t: "Integration", n: "Silent rest + closing" },
        ].map((p, idx) => (
          <div key={idx} className="wf-lesson">
            <span className="grip" style={{ color:"var(--fg-5)", cursor:"grab" }}>⋮⋮</span>
            <span className="icon" style={{ background:"var(--green-50)", color:"var(--royale-green)", fontFamily:"var(--font-system)", fontWeight:600 }}>{p.i}</span>
            <span className="title">{p.t}</span>
            <span className="meta">{p.n}</span>
          </div>
        ))}
      </div>
    </div>
    <button className="wf-add">+ Add a phase</button>

    <div className="wf-sec-h">
      <h3>Group size</h3>
    </div>
    <div className="wf-2col">
      <div className="wf-radio-card active">
        <div className="ring" />
        <div><h5>1:1</h5><p>One person at a time, your full presence</p></div>
      </div>
      <div className="wf-radio-card">
        <div className="ring" />
        <div><h5>Small group</h5><p>Up to 8 — hybrid presence</p></div>
      </div>
    </div>

    <StepFooter />
  </Editor>
);

const Session_4_Schedule = () => (
  <Editor type="session" step="Schedule" active={3} saved="Saved 18s ago">
    <div className="wf-eyebrow">Step 4 · Bookable time</div>
    <h1 className="wf-h1">When are you <em>available</em>?</h1>
    <p className="wf-sub">Set the windows. People will book within them.</p>

    <div className="wf-field">
      <label>Booking model</label>
      <div className="wf-2col">
        <div className="wf-radio-card active">
          <div className="ring" />
          <div><h5>Recurring availability</h5><p>Weekly windows; people pick a time</p></div>
        </div>
        <div className="wf-radio-card">
          <div className="ring" />
          <div><h5>Specific dates only</h5><p>You schedule each session by hand</p></div>
        </div>
      </div>
    </div>

    <div className="wf-sec-h">
      <h3>Weekly availability</h3>
      <span className="help">Times in your timezone · Asia/Kolkata</span>
    </div>

    <div className="wf-card">
      {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, i) => (
        <div key={d} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom: i<6?"1px solid var(--sand-100)":"none", fontSize:13 }}>
          <div className={`wf-toggle ${i<5?"on":""}`}><div className="dot" /></div>
          <strong style={{ width:48, fontWeight:500 }}>{d}</strong>
          {i < 5 ? (
            <>
              <span className="wf-tagchip" style={{ background:"var(--green-50)", color:"var(--royale-green)", fontFamily:"var(--font-system)" }}>09:00 — 12:00</span>
              <span className="wf-tagchip" style={{ background:"var(--green-50)", color:"var(--royale-green)", fontFamily:"var(--font-system)" }}>16:00 — 19:00</span>
              <button className="wf-add" style={{ marginTop:0, padding:"4px 10px", fontSize:11 }}>+ window</button>
            </>
          ) : (
            <span style={{ color:"var(--fg-4)", fontSize:12 }}>—</span>
          )}
        </div>
      ))}
    </div>

    <div className="wf-2col" style={{ marginTop:20 }}>
      <div className="wf-field">
        <label>Buffer before/after</label>
        <select className="wf-select" defaultValue="15"><option value="0">No buffer</option><option value="15">15 min</option><option value="30">30 min</option></select>
      </div>
      <div className="wf-field">
        <label>Minimum notice</label>
        <select className="wf-select" defaultValue="24"><option value="2">2 hours</option><option value="24">24 hours</option><option value="48">48 hours</option></select>
      </div>
    </div>

    <StepFooter />
  </Editor>
);

const Session_5_Logistics = () => (
  <Editor type="session" step="Logistics" active={4} saved="Saved 32s ago">
    <div className="wf-eyebrow">Step 5 · Where & how</div>
    <h1 className="wf-h1">How will you <em>meet</em>?</h1>
    <p className="wf-sub">Format, location, and what people should arrive with.</p>

    <div className="wf-field">
      <label>Format</label>
      <div className="wf-3col">
        <div className="wf-radio-card active"><div className="ring" /><div><h5>Online</h5><p>Heelar Meet</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>In person</h5><p>At your studio</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Either</h5><p>Client picks</p></div></div>
      </div>
    </div>

    <div className="wf-field">
      <label>Meeting link</label>
      <div style={{ display:"flex", gap:8, alignItems:"center", padding:"10px 12px", border:"1px solid var(--sand-300)", borderRadius:10, background:"#fff", fontSize:13 }}>
        <span style={{ color:"var(--royale-green)" }}>✓</span>
        <span>Heelar Meet generates a unique room per booking</span>
        <span style={{ flex:1 }} />
        <span style={{ color:"var(--fg-4)", fontSize:11 }}>or use Zoom / Google Meet</span>
      </div>
    </div>

    <div className="wf-field">
      <label>What should clients prepare?</label>
      <textarea className="wf-textarea" rows={3} defaultValue={"• A quiet room\n• Headphones (recommended for online)\n• A blanket and pillow — you'll be lying down"} />
    </div>

    <div className="wf-field">
      <label>Pre-booking questions <span style={{ color:"var(--fg-4)", fontWeight:400 }}>(optional)</span></label>
      <div className="wf-card" style={{ padding: 0 }}>
        {["Anything I should know about your week?","Any health concerns I should be aware of?","Is this your first sound healing session?"].map((q,i) => (
          <div key={q} className="wf-lesson">
            <span className="grip" style={{ color:"var(--fg-5)", cursor:"grab" }}>⋮⋮</span>
            <span className="title">{q}</span>
            <span className="meta">{i===1?"Required":"Optional"}</span>
          </div>
        ))}
      </div>
      <button className="wf-add">+ Add question</button>
    </div>

    <StepFooter />
  </Editor>
);

const Session_6_Pricing = () => (
  <Editor type="session" step="Pricing & access" active={5} saved="Saved 1m ago">
    <div className="wf-eyebrow">Step 6 · Exchange</div>
    <h1 className="wf-h1">What's the <em>exchange</em>?</h1>
    <p className="wf-sub">Set the price. You can offer sliding scale, or include this in a package.</p>

    <div className="wf-2col">
      <div className="wf-field">
        <label>Currency</label>
        <select className="wf-select" defaultValue="USD"><option>USD</option><option>EUR</option><option>INR</option></select>
      </div>
      <div className="wf-field">
        <label>Price per session</label>
        <input className="wf-input lg" defaultValue="$85" style={{ fontFamily:"var(--font-system)" }}/>
      </div>
    </div>

    <div className="wf-field">
      <label>Pricing model</label>
      <div className="wf-3col">
        <div className="wf-radio-card active"><div className="ring" /><div><h5>Fixed</h5><p>$85 · same for everyone</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Sliding scale</h5><p>$45 — $120</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Package</h5><p>4 for $300</p></div></div>
      </div>
    </div>

    <div className="wf-field">
      <label>Cancellation</label>
      <select className="wf-select" defaultValue="24h"><option>Free up to 24h before</option><option>Free up to 48h before</option><option>Non-refundable</option></select>
    </div>

    <div className="wf-summary">
      <div className="wf-summary-row"><span>List price</span><span>$85.00</span></div>
      <div className="wf-summary-row"><span>Heelar service fee</span><span>− $4.25</span></div>
      <div className="wf-summary-row"><span>Payment processing</span><span>− $2.55</span></div>
      <div className="wf-summary-row total"><span>You receive</span><span>$78.20</span></div>
    </div>

    <StepFooter />
  </Editor>
);

const Session_7_Polish = () => (
  <Editor type="session" step="Polish" active={6} saved="Saved 2m ago">
    <div className="wf-eyebrow">Step 7 · Small touches</div>
    <h1 className="wf-h1">Small <em>touches</em> that travel far.</h1>
    <p className="wf-sub">Optional, but they make people feel held. Skip any.</p>

    <div className="wf-tip">
      <span className="icn">✦</span>
      <div><strong>Heelar Co-pilot:</strong> based on your description, we suggest a confirmation email tone of "calm and warm." Want to draft it?</div>
    </div>

    <div className="wf-sec-h"><h3>Confirmation message</h3></div>
    <textarea className="wf-textarea" rows={4} defaultValue={"Thank you for booking. I'll see you {{date}} at {{time}}. A few reminders: arrive 5 minutes early, dim lighting helps, and please come hydrated."} />

    <div className="wf-sec-h"><h3>Reminders</h3></div>
    <div className="wf-card">
      {[
        { t: "24 hours before", a: true, n: "Email" },
        { t: "1 hour before", a: true, n: "Email + SMS" },
        { t: "After session", a: false, n: "Reflection prompt" },
      ].map((r,i) => (
        <div key={r.t} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom: i<2?"1px solid var(--sand-100)":"none", fontSize:13 }}>
          <div className={`wf-toggle ${r.a?"on":""}`}><div className="dot" /></div>
          <strong style={{ flex:1, fontWeight:500 }}>{r.t}</strong>
          <span className="meta" style={{ fontSize:12, color:"var(--fg-4)" }}>{r.n}</span>
        </div>
      ))}
    </div>

    <div className="wf-sec-h"><h3>Post-session ritual</h3></div>
    <div className="wf-2col">
      <div className="wf-radio-card active"><div className="ring" /><div><h5>Reflection prompt</h5><p>"What did you notice?" — sent the next morning</p></div></div>
      <div className="wf-radio-card"><div className="ring" /><div><h5>Audio takeaway</h5><p>Send a short integration audio</p></div></div>
    </div>

    <StepFooter />
  </Editor>
);

const Session_8_Review = () => (
  <Editor type="session" step="Review & publish" active={7} saved="Saved 3m ago" showPreview={false}>
    <div className="wf-eyebrow">Step 8 · Final look</div>
    <h1 className="wf-h1">Looks <em>good</em>?</h1>
    <p className="wf-sub">A last check before this goes live on your studio and the marketplace.</p>

    <div className="wf-checklist">
      {[
        ["Title & description","Sound healing — Reset & rest"],
        ["Hero image","Uploaded · 1920×1080"],
        ["Length","60 minutes"],
        ["Availability","Mon-Fri · 09-12, 16-19"],
        ["Format","Online · Heelar Meet"],
        ["Price","$85 fixed · refundable up to 24h"],
        ["Reminders","24h + 1h before"],
      ].map(([k,v]) => (
        <div key={k} className="item">
          <span className="check">✓</span>
          <strong style={{ flex:1, fontWeight:500, color:"var(--fg-1)" }}>{k}</strong>
          <span style={{ color:"var(--fg-4)", fontSize:12 }}>{v}</span>
        </div>
      ))}
      <div className="item">
        <span className="check todo">!</span>
        <strong style={{ flex:1, fontWeight:500, color:"var(--fg-1)" }}>Pre-booking questions</strong>
        <span style={{ color:"var(--orange-600)", fontSize:12 }}>3 added · skip ok</span>
      </div>
    </div>

    <div className="wf-publish-hero" style={{ marginTop: 28 }}>
      <h2>You're <em>ready</em>.</h2>
      <p>This will appear on your studio page and in marketplace search within ~2 minutes.</p>
      <div style={{ display:"flex", gap:10, marginTop:20 }}>
        <button className="wf-btn" style={{ background:"#fff", color:"var(--royale-green)", border:"none" }}>Schedule for later</button>
        <button className="wf-btn" style={{ background:"transparent", color:"#fff", borderColor:"rgba(255,255,255,0.3)" }}>Save as draft</button>
        <span className="wf-flex" />
        <button className="wf-btn primary" style={{ background:"#fff", color:"var(--royale-green)", border:"none", fontWeight:600 }}>Publish ↗</button>
      </div>
    </div>

    <div style={{ display:"flex", justifyContent:"space-between", marginTop:24, fontSize:12, color:"var(--fg-4)" }}>
      <span>Visibility: <strong style={{ color:"var(--fg-2)", fontWeight:500 }}>Public · Marketplace + Studio</strong> · <span style={{ color:"var(--royale-green)", cursor:"pointer" }}>Change</span></span>
      <span>Last saved 3m ago</span>
    </div>
  </Editor>
);

window.SessionScreens = { Session_1_Intent, Session_2_Core, Session_3_Structure, Session_4_Schedule, Session_5_Logistics, Session_6_Pricing, Session_7_Polish, Session_8_Review };
