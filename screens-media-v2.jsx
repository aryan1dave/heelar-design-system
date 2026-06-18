/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// MEDIA editorial — 6 phases (v2)
// Parameterized by `mediaType`: "video" or "audio"
// Video → green accent; Audio → purple accent
// "Releasing a piece of media — a meditation, a teaching, a podcast."
// ════════════════════════════════════════════════════════════════

const { HeelarStar: HS_M, Phase: BasePhase_M, Grip: Grip_M } = EditorialShared;

const M_PHASES = [
  "The piece",
  "Description",
  "Trim & chapters",
  "Release",
  "Pricing",
  "Review",
];

const buildMediaConfig = (mediaType) => {
  const isVideo = mediaType === "video";
  return {
    crumb: isVideo ? "publishing a teaching" : "publishing an audio practice",
    phone: (phase) => ({
      eyebrow: isVideo ? "Video · 24 min" : "Audio · 18 min",
      title: phase >= 1
        ? (isVideo
          ? "A short teaching on the long exhale"
          : "A 20-min sleep practice for tired bodies")
        : (isVideo ? "Your video" : "Your audio"),
      meta: phase >= 1 ? [
        { t: "★ 4.9", star: true },
        { t: phase >= 2 ? (isVideo ? "4 chapters" : "5 chapters") : "—" },
      ] : null,
      price: phase >= 4 ? { label: "One-time", value: phase >= 4 ? "$9" : "Free" } : null,
      cta: phase >= 3 ? (isVideo ? "Watch" : "Listen") : "Coming soon",
    }),
  };
};

const MediaPhase = ({ mediaType, ...props }) => {
  const { crumb, phone } = buildMediaConfig(mediaType);
  return (
    <BasePhase_M
      type={mediaType}
      phases={M_PHASES}
      crumb={crumb}
      phone={phone}
      {...props}
    />
  );
};

const noun = (mt) => mt === "video" ? "video" : "audio";
const Verb = (mt) => mt === "video" ? "Watch" : "Listen";

// ─── 1 · The piece ───
const Media_E1 = ({ mediaType = "video" }) => {
  const isVideo = mediaType === "video";
  return (
    <MediaPhase mediaType={mediaType}
      active={0} saved="Just now"
      eyebrow={`Phase one · the ${noun(mediaType)} itself`}
      title={`Bring in the <em>${noun(mediaType)}</em>.`}
      lede={`Drop a file from your computer, or pull from the recordings of past sessions and workshops you've already held on Heelar.`}
    >
      <div className="ed-section" style={{ marginTop: 0 }}>
        <div className="ed-section-head"><h2>Source</h2></div>
        <div className="ed-choices cols-3">
          <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Upload a file</h4><p>{isVideo ? "MP4, MOV — up to 4GB" : "MP3, WAV, M4A — up to 500MB"}</p></div></div>
          <div className="ed-choice"><div className="ring" /><div className="body"><h4>From a recording</h4><p>Past Heelar sessions you've held.</p></div></div>
          <div className="ed-choice"><div className="ring" /><div className="body"><h4>{isVideo ? "Import from YouTube" : "Import from podcast feed"}</h4><p>By URL.</p></div></div>
        </div>
      </div>

      <div className="ed-hero-zone" style={{ height: 200, marginTop: 24 }}>
        <div className="actions">
          <button className="ed-btn sm">Choose a file</button>
          <button className="ed-btn ghost sm">Or drop here</button>
        </div>
        <span className="label">{isVideo ? "Long_exhale_master_v3.mp4 · 24:18 · 1.2 GB" : "sleep_practice_master.wav · 18:42 · 184 MB"}</span>
      </div>

      <div className="ed-tip">
        <span className="star"><HS_M size={14} /></span>
        <div className="ed-tip-body">
          <strong>Heelar Co-pilot:</strong> while you continue, I'll{" "}
          {isVideo
            ? "transcribe the audio and generate chapter suggestions from natural pauses. Usually 2–3 minutes."
            : "transcribe and segment by silence — usually under a minute for a piece this size."}
        </div>
        <span style={{ fontSize: 12, color: "var(--ed-accent-deep)", fontFamily: "var(--font-system)" }}>~2 min</span>
      </div>

      <div className="ed-field">
        <label className="ed-field-label"><span>Working title</span></label>
        <input className="ed-input lg" defaultValue={isVideo
          ? "A short teaching on the long exhale"
          : "A 20-minute practice for sleep — for tired bodies"
        } />
      </div>

      <div className="ed-field">
        <label className="ed-field-label"><span>What kind of piece is this?</span></label>
        <div className="ed-chips">
          {(isVideo
            ? ["Teaching", "Guided practice", "Talk", "Story", "Series episode"]
            : ["Meditation", "Sleep", "Breathwork", "Talk", "Podcast episode"]
          ).map((c, i) => (
            <span key={c} className={`ed-chip ${i === 0 ? "on" : ""}`}>{c}</span>
          ))}
          <span className="ed-chip add">+ another</span>
        </div>
      </div>
    </MediaPhase>
  );
};

// ─── 2 · Description ───
const Media_E2 = ({ mediaType = "video" }) => (
  <MediaPhase mediaType={mediaType}
    active={1} saved="Saved 8s ago"
    eyebrow="Phase two · the words around it"
    title="The <em>page</em> people land on."
    lede="Cover, subtitle, description. Read it back as someone who has never met you."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Subtitle</span></label>
      <input className="ed-input" defaultValue={mediaType === "video"
        ? "Why slowing the exhale settles the whole nervous system — and a short practice you can do right now."
        : "A long exhale, a soft voice, and 20 minutes to come down. Headphones make this gentler."
      } />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Description</span><span className="ed-ai"><HS_M size={10} /> Draft with Co-pilot</span></label>
      <textarea className="ed-textarea" rows={5} defaultValue={mediaType === "video"
        ? "A 24-minute teaching on the long exhale — what's happening in the body when we slow it down, why it works on anxiety faster than thinking does, and a short practice to take with you.\n\nGood for: anxious days, before sleep, mid-afternoon when everything is too much."
        : "A slow practice for tired bodies. Lie down somewhere soft. We'll move through a long body scan, slow the breath, and ease into rest.\n\nMade for the in-between hour — the one before sleep where the mind keeps going."
      } />
      <div className="ed-hint"><em>Specific is kinder than poetic.</em><span>284 / 400</span></div>
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>{mediaType === "video" ? "Cover image / poster" : "Cover artwork"}</span></label>
      <div className="ed-hero-zone">
        <div className="actions">
          <button className="ed-btn sm">Replace</button>
          <button className="ed-btn ghost sm">Use a frame from the video</button>
          <button className="ed-btn ghost sm">Use a Heelar still</button>
        </div>
        <span className="label">{mediaType === "video" ? "exhale_poster_03.jpg · 1920×1080" : "cover_sleep_practice.jpg · 1200×1200"}</span>
      </div>
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Tags</span></label>
      <div className="ed-chips">
        {(mediaType === "video"
          ? ["Breathwork", "Anxiety", "Short teaching", "Beginner-friendly"]
          : ["Sleep", "Body scan", "Slow practice", "Headphones recommended"]
        ).map(c => <span key={c} className="ed-chip on">{c}</span>)}
        <span className="ed-chip add">+ tag</span>
      </div>
    </div>
  </MediaPhase>
);

// ─── 3 · Trim & chapters ───
const Media_E3 = ({ mediaType = "video" }) => {
  const isVideo = mediaType === "video";
  return (
    <MediaPhase mediaType={mediaType}
      active={2} saved="Saved 18s ago"
      eyebrow={`Phase three · shaping the ${noun(mediaType)}`}
      title="<em>Trim</em>, and mark the chapters."
      lede="Trim the head and tail; the middle stays untouched. Chapters help people find their way back."
    >
      <div className="ed-section" style={{ marginTop: 0 }}>
        <div className="ed-section-head"><h2><em>Trim</em> the edges</h2><p className="lede">Heelar suggested cuts based on silence.</p></div>
        <div className="ed-card flat" style={{ padding: 24 }}>
          {/* simple waveform */}
          <div style={{
            height: 48, background: "var(--sand-100)", borderRadius: 4,
            position: "relative", overflow: "hidden", marginBottom: 14,
          }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
              {Array.from({ length: 80 }).map((_, i) => {
                const h = 6 + Math.abs(Math.sin(i * 0.7)) * 30 + (i > 4 && i < 76 ? 8 : 0);
                return <div key={i} style={{
                  width: 3, height: h, background: i < 4 || i > 76 ? "var(--sand-300)" : "var(--ed-accent)",
                  opacity: i < 4 || i > 76 ? 0.5 : 0.85, borderRadius: 1.5,
                }} />;
              })}
            </div>
            {/* trim handles */}
            <div style={{ position: "absolute", left: "5%", top: 0, bottom: 0, width: 2, background: "var(--ed-accent-deep)" }} />
            <div style={{ position: "absolute", right: "5%", top: 0, bottom: 0, width: 2, background: "var(--ed-accent-deep)" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-system)", fontSize: 12, color: "var(--ink-700)" }}>
            <span>Trim start: <strong style={{ color: "var(--ink-900)" }}>00:08</strong></span>
            <span style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>· final length 24:10 ·</span>
            <span>Trim end: <strong style={{ color: "var(--ink-900)" }}>24:18</strong></span>
          </div>
        </div>
      </div>

      <div className="ed-section">
        <div className="ed-section-head"><h2><em>Chapters</em></h2><p className="lede">Co-pilot suggested these from the transcript. Edit any title.</p></div>
        <div className="ed-arc">
          {(isVideo ? [
            { i: "00:00", t: "Why the exhale matters", n: "The vagus nerve, in two minutes." },
            { i: "07:14", t: "The 4-7-8 breath", n: "Where it comes from, why it works." },
            { i: "13:30", t: "Try it with me", n: "Five rounds, slow and steady." },
            { i: "20:42", t: "Carrying it into your day", n: "Three places to use it." },
          ] : [
            { i: "00:00", t: "Arriving", n: "Settling in. A few slow breaths." },
            { i: "03:20", t: "Body scan", n: "Slow descent through the body." },
            { i: "09:45", t: "Long exhale", n: "Lengthening the out-breath." },
            { i: "14:10", t: "Rest", n: "Drop into stillness." },
            { i: "17:00", t: "Return", n: "A soft voice on the way back." },
          ]).map((p, i) => (
            <div key={i} className="ed-arc-row">
              <Grip_M />
              <span className="when">{p.i}</span>
              <div className="what"><h5>{p.t}</h5><p>{p.n}</p></div>
            </div>
          ))}
        </div>
        <button className="ed-arc-add">+ Add a chapter</button>
      </div>

      <div className="ed-section">
        <div className="ed-section-head"><h2>Transcript & <em>captions</em></h2></div>
        <div className="ed-card">
          {[
            { t: "Auto-transcript ready", n: "98% confidence · review and edit", on: true },
            { t: isVideo ? "Burned-in captions" : "Show transcript on the page", n: isVideo ? "Off — turn on for accessibility." : "Members can read along.", on: false },
            { t: "Translate captions", n: "Spanish, French, German — on demand.", on: false },
          ].map((row, i, arr) => (
            <div key={row.t} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: i < arr.length - 1 ? "1px dotted var(--sand-300)" : "none" }}>
              <div className={`ed-toggle ${row.on ? "on" : ""}`}><div className="dot" /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: "var(--ink-900)", fontWeight: 500 }}>{row.t}</div>
                <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{row.n}</div>
              </div>
              <button className="ed-btn ghost sm">Open</button>
            </div>
          ))}
        </div>
      </div>
    </MediaPhase>
  );
};

// ─── 4 · Release ───
const Media_E4 = ({ mediaType = "video" }) => (
  <MediaPhase mediaType={mediaType}
    active={3} saved="Saved 32s ago"
    eyebrow="Phase four · how it goes out"
    title="<em>When</em>, and to whom."
    lede="Public on the marketplace, a quiet drop to your members, or a scheduled release."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Release</span></label>
      <div className="ed-choices cols-3">
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Now, public</h4><p>Live on the marketplace.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Scheduled</h4><p>Pick a day and time.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Members only</h4><p>Hidden from search.</p></div></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Schedule</h2></div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Release date</div><input className="ed-input" defaultValue="Mon · Apr 14, 2025" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Release time</div><input className="ed-input" defaultValue="7:00 am" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Timezone</div><input className="ed-input" defaultValue="London (GMT+1)" style={{ fontFamily: "var(--font-system)" }} /></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Notify <em>your people</em></h2></div>
      <div className="ed-card">
        {[
          { t: "Email subscribers", on: true, n: "248 people · sent at release time." },
          { t: "Course students (current cohort)", on: true, n: "12 people · in-app + email." },
          { t: "Heelar marketplace", on: true, n: "Surfaces in discovery for the first 14 days." },
          { t: "Cross-post to my podcast feed", on: false, n: "Only if RSS connected." },
        ].map((row, i, arr) => (
          <div key={row.t} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: i < arr.length - 1 ? "1px dotted var(--sand-300)" : "none" }}>
            <div className={`ed-toggle ${row.on ? "on" : ""}`}><div className="dot" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: "var(--ink-900)", fontWeight: 500 }}>{row.t}</div>
              <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{row.n}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </MediaPhase>
);

// ─── 5 · Pricing ───
const Media_E5 = ({ mediaType = "video" }) => (
  <MediaPhase mediaType={mediaType}
    active={4} saved="Saved 1m ago"
    eyebrow="Phase five · the exchange"
    title="Free, <em>paid</em>, or pay-what-you-can."
    lede="Most short pieces are free; longer practices and teachings are often paid. You can change this later."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Pricing</span></label>
      <div className="ed-choices cols-4">
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Free</h4><p>For everyone.</p></div></div>
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>One-time</h4><p>A single price.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Pay-what-you-can</h4><p>Suggested amount.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Bundle</h4><p>Part of a series.</p></div></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Price</h2></div>
      <div className="ed-card flat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Price</div><input className="ed-input" defaultValue="$9" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>For members</div><input className="ed-input" defaultValue="Included" style={{ fontFamily: "var(--font-system)" }} /></div>
        <div><div className="ed-field-label" style={{ marginBottom: 6 }}>Currency</div><input className="ed-input" defaultValue="USD" style={{ fontFamily: "var(--font-system)" }} /></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>You <em>receive</em></h2><p className="lede">Per purchase, at the listed price.</p></div>
      <div className="ed-summary">
        <div className="ed-summary-row"><span>Price</span><span className="v">$9.00</span></div>
        <div className="ed-summary-row"><span>Heelar service fee (5%)</span><span className="v">− $0.45</span></div>
        <div className="ed-summary-row"><span>Payment processing</span><span className="v">− $0.56</span></div>
        <div className="ed-summary-row total"><span>You receive</span><span className="v">$7.99</span></div>
      </div>
    </div>
  </MediaPhase>
);

// ─── 6 · Review ───
const Media_E6 = ({ mediaType = "video" }) => {
  const isVideo = mediaType === "video";
  return (
    <MediaPhase mediaType={mediaType}
      active={5} saved="Saved 2m ago"
      eyebrow="Phase six · the final read"
      title="Looks <em>good</em>?"
      lede={`Last look before this ${noun(mediaType)} goes out.`}
    >
      <div className="ed-card" style={{ padding: 0 }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--sand-200)" }}>
          <div className="ed-eyebrow" style={{ marginBottom: 6 }}><HS_M size={11} /><span>Your {noun(mediaType)}</span></div>
          <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 22, color: "var(--ink-900)", margin: "0 0 4px", letterSpacing: "-0.01em" }}>{isVideo ? "A short teaching on the long exhale" : "A 20-minute practice for sleep"}</h3>
          <p style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, color: "var(--ink-700)", margin: 0, lineHeight: 1.5 }}>
            {isVideo
              ? "Why slowing the exhale settles the whole nervous system — and a short practice you can do right now."
              : "A long exhale, a soft voice, and 20 minutes to come down. Headphones make this gentler."}
          </p>
        </div>
        <div style={{ padding: "8px 24px" }}>
          <div className="ed-check">
            {(isVideo ? [
              ["File", "Long_exhale_master_v3.mp4 · 24:10 final", "ok"],
              ["Cover", "exhale_poster_03 · 1920×1080", "ok"],
              ["Chapters", "4 chapters · titles edited", "ok"],
              ["Captions", "Auto-transcript ready · burned-in off", "todo"],
              ["Release", "Mon Apr 14 · 7am · public", "ok"],
              ["Notify", "Subscribers · students · marketplace", "ok"],
              ["Pricing", "$9 · included for members", "ok"],
            ] : [
              ["File", "sleep_practice_master.wav · 18:42", "ok"],
              ["Artwork", "cover_sleep_practice · 1200×1200", "ok"],
              ["Chapters", "5 chapters · arriving → return", "ok"],
              ["Transcript", "On the page · members can read along", "ok"],
              ["Release", "Mon Apr 14 · 7am · public", "ok"],
              ["Notify", "Subscribers · members · marketplace", "ok"],
              ["Pricing", "$9 · included for members", "ok"],
            ]).map(([k, v, state]) => (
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
        <h2><em>{Verb(mediaType)}</em>-ready.</h2>
        <p>You can publish now, schedule for the morning, or quietly send to members first.</p>
        <div className="actions">
          <button className="ed-btn">Publish now ↗</button>
          <button className="ed-btn ghost">Schedule for Mon 7am</button>
          <button className="ed-btn ghost">Send to members only</button>
        </div>
      </div>
    </MediaPhase>
  );
};

window.MediaEditorial = { Media_E1, Media_E2, Media_E3, Media_E4, Media_E5, Media_E6 };
