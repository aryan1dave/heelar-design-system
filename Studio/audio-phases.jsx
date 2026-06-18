/* eslint-disable */
// Audio phases — 4-phase structure (simpler than Session canon).
// About merges name + short description + cover into one phase.
// No separate description phase; no separate review phase.

const { PhaseIntro: APhaseIntro, Field: AField, Chips: AChips } = window.CreationAtoms;

const PILLARS_A = [
  { id: "heart", label: "Heart" },
  { id: "body",  label: "Body" },
  { id: "mind",  label: "Mind" },
  { id: "soul",  label: "Soul" },
];

const fmtTime = (sec) => {
  if (!sec || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};
const fmtMB = (mb) => mb >= 1024 ? `${(mb/1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`;

// ──────────────────────────────────────────────────────────────────
// PHASE 1 — ABOUT
// Name + short description + cover art + pillar
// ──────────────────────────────────────────────────────────────────

const Phase1About = {
  Component: ({ data, update }) => (
    <>
      <APhaseIntro
        num="01" total={4} name="about"
        question="What is this <em>piece</em>?"
        lede="An audio is a short artefact — listeners see a cover, a name, a line about what's inside, and tap play. Set those four things here."
      />

      <AField label="name it" required>
        <input
          className="cr-input-title"
          placeholder="First settling — a twenty-minute body scan"
          value={data.title}
          onChange={(e) => update("title", e.target.value)}
        />
      </AField>

      <AField label="short description"
        hint="One or two lines that explain what the listener will experience. This is what shows under the title in their library, on your profile, and on the player.">
        <textarea
          className="cr-textarea cr-textarea-short"
          style={{ minHeight: 80, fontSize: 14.5, lineHeight: 1.6 }}
          placeholder="Twenty minutes of guided breath and body scan, with three soft bells. Best done lying down, with eyes closed."
          value={data.tagline}
          onChange={(e) => update("tagline", e.target.value)}
        />
      </AField>

      <AField label="cover art" required
        hint="A square image is what listeners see when scrolling. Recommend quiet colour or texture; 1400×1400 or larger.">
        {data.coverArt.uploaded ? (
          <div className="aud-cover-preview">
            <img src={data.coverArt.preview} alt="Cover" />
            <div className="aud-cover-actions">
              <button type="button">Replace</button>
              <button type="button" onClick={() => update("coverArt", { uploaded: false, preview: null })}>Remove</button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="aud-cover-empty"
            onClick={() => update("coverArt", { uploaded: true, preview: "https://images.unsplash.com/photo-1465146633011-14f8e0781093?w=400" })}
          >
            <div className="aud-cover-empty-inner">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span>Add cover art</span>
              <em>square, 1400×1400 or larger</em>
            </div>
          </button>
        )}
      </AField>

      <AField label="anchor it to a pillar"
        hint="Where on the body of practice does this sit? You can change it later.">
        <div className="cr-pillars">
          {PILLARS_A.map((p) => (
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
      </AField>
    </>
  ),
  checklist: (d) => [
    { done: !!d.title.trim(),     required: true,  label: "Give it a name" },
    { done: !!d.tagline.trim(),   required: true,  label: "Write the short description" },
    { done: d.coverArt.uploaded,  required: true,  label: "Cover art" },
    { done: !!d.pillar,           required: false, label: "Pillar chosen" },
  ],
};

// Pseudo-random waveform for the demo
const DEMO_WAVEFORM = (() => {
  const seed = (n) => {
    const x = Math.sin(n) * 10000;
    return x - Math.floor(x);
  };
  return Array.from({ length: 88 }, (_, i) => {
    const pos = i / 87;
    const envelope = 0.35 + 0.6 * Math.sin(pos * Math.PI);
    const noise = seed(i * 1.7) * 0.4 - 0.2;
    return Math.max(0.08, Math.min(0.98, envelope + noise));
  });
})();

const QUALITY_META = {
  hd:   { label: "HD",   color: "var(--royale-green)", tip: "lossless / high-bitrate" },
  good: { label: "Good", color: "#12B76A",             tip: "fine for streaming" },
  low:  { label: "Low",  color: "var(--ink-ochre)",    tip: "consider 192 kbps+ for better fidelity" },
};

const Waveform = ({ bars, progress, onSeek }) => (
  <div
    className="aud-waveform"
    onClick={(e) => {
      if (!onSeek) return;
      const r = e.currentTarget.getBoundingClientRect();
      onSeek((e.clientX - r.left) / r.width);
    }}
  >
    {bars.map((h, i) => {
      const pct = i / bars.length;
      return (
        <span
          key={i}
          className={"aud-waveform-bar" + (pct < progress ? " played" : "")}
          style={{ height: `${Math.max(8, h * 100)}%` }}
        />
      );
    })}
  </div>
);

const PlayerScrubber = ({ data }) => {
  const [playing, setPlaying] = React.useState(false);
  const [t, setT] = React.useState(0);
  const dur = data.audioFile.durationSec;
  const tickRef = React.useRef(null);

  React.useEffect(() => {
    if (!playing) { clearInterval(tickRef.current); return; }
    tickRef.current = setInterval(() => {
      setT((curr) => (curr + 0.5 >= dur ? 0 : curr + 0.5));
    }, 200);
    return () => clearInterval(tickRef.current);
  }, [playing, dur]);

  const progress = dur > 0 ? t / dur : 0;
  const seek = (pct) => setT(pct * dur);

  const bellMarkers = [];
  if (data.openingBell.on) bellMarkers.push({ at: 0, kind: "open" });
  if (data.intervalBells.on) {
    const every = data.intervalBells.everyMin * 60;
    for (let s = every; s < dur; s += every) bellMarkers.push({ at: s, kind: "interval" });
  }
  if (data.closingBell.on) bellMarkers.push({ at: dur, kind: "close" });

  return (
    <div className="aud-player">
      <div className="aud-player-waverow">
        <button
          className="aud-player-play"
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing
            ? <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            : <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>}
        </button>
        <div className="aud-player-wave-wrap">
          <Waveform bars={DEMO_WAVEFORM} progress={progress} onSeek={seek} />
          {bellMarkers.map((m, i) => (
            <span
              key={i}
              className={"aud-bell-marker " + m.kind}
              style={{ left: `${(m.at / dur) * 100}%` }}
              title={m.kind === "open" ? "Opening bell" : m.kind === "close" ? "Closing bell" : `Bell at ${fmtTime(m.at)}`}
            />
          ))}
        </div>
      </div>
      <div className="aud-player-foot">
        <span className="aud-player-time">{fmtTime(t)}</span>
        <span className="aud-player-name">{data.audioFile.name}</span>
        <span className="aud-player-time">{fmtTime(dur)}</span>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────
// PHASE 2 — THE RECORDING
// Upload + waveform preview
// ──────────────────────────────────────────────────────────────────

const Phase2Recording = {
  Component: ({ data, update }) => {
    const quality = QUALITY_META[data.audioFile.quality] || QUALITY_META.good;
    return (
      <>
        <APhaseIntro
          num="02" total={4} name="the recording"
          question="The <em>audio itself</em>."
          lede="Upload your file. We'll generate a waveform you can scrub, detect duration, and flag quality. Bell markers — set in the next step — appear along the timeline."
        />

        <AField label="the audio file" required>
          {data.audioFile.uploaded ? (
            <div className="aud-file-card">
              <div className="aud-file-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>
              <div className="aud-file-card-body">
                <div className="aud-file-card-name">{data.audioFile.name}</div>
                <div className="aud-file-card-meta">
                  <span>{fmtTime(data.audioFile.durationSec)}</span>
                  <span className="dot" />
                  <span>{fmtMB(data.audioFile.sizeMB)}</span>
                  <span className="dot" />
                  <span>{data.audioFile.bitrateKbps} kbps</span>
                  <span className="aud-quality-pill" style={{
                    background: quality.color === "#12B76A" ? "#d1fadf" : quality.color === "var(--royale-green)" ? "var(--green-50)" : "var(--gold-leaf-soft)",
                    color: quality.color,
                  }}>
                    {quality.label}
                  </span>
                  <em>{quality.tip}</em>
                </div>
              </div>
              <div className="aud-file-card-actions">
                <button type="button" className="aud-file-card-replace">replace</button>
                <button type="button" className="aud-file-card-remove" aria-label="Remove">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
                </button>
              </div>
            </div>
          ) : (
            <div className="aud-dropzone">
              <div className="aud-dropzone-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <div className="aud-dropzone-title">Drag your file here, or click to browse</div>
              <div className="aud-dropzone-sub">MP3, WAV, M4A, or OGG · up to 500 MB</div>
            </div>
          )}
        </AField>

        {data.audioFile.uploaded && (
          <AField label="how it sounds"
            hint="Scrub the waveform to spot-check. Bells from the next phase appear as markers.">
            <PlayerScrubber data={data} />
          </AField>
        )}
      </>
    );
  },
  checklist: (d) => [
    { done: d.audioFile.uploaded,             required: true,  label: "Audio uploaded" },
    { done: d.audioFile.quality !== "low",    required: false, label: "Quality at least good" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// PHASE 3 — BELLS & GUIDANCE
// ──────────────────────────────────────────────────────────────────

const BELL_SOUNDS = [
  { id: "tibetan",    name: "Tibetan singing bowl" },
  { id: "soft_chime", name: "Soft chime" },
  { id: "deep_gong",  name: "Deep gong" },
  { id: "japanese",   name: "Japanese rin" },
  { id: "crystal",    name: "Crystal bowl" },
  { id: "wind_chime", name: "Wind chimes" },
];

const GUIDANCE_LEVELS = [
  {
    id: "silent",
    name: "Silent",
    desc: "Only bells — no voice. The practitioner holds the structure; the listener fills it.",
    icon: <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 10v8M14 7v14M19 12v4" /></svg>,
  },
  {
    id: "lightly_guided",
    name: "Lightly guided",
    desc: "Voice at the start, a few cues in the middle, voice at the close. Mostly silence in between.",
    icon: <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 14h2M11 11v6M17 13v2M23 14h-2M9 14h0M13 17h0M19 14h0" /><path d="M5 14a4 4 0 0 1 8 0M15 14a4 4 0 0 1 8 0" opacity="0.5" /></svg>,
  },
  {
    id: "guided",
    name: "Fully guided",
    desc: "Your voice throughout — instruction, breath cues, body prompts. Closest to a 1:1 session.",
    icon: <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 14h2M9 11v6M13 8v12M17 10v8M21 12v4" /></svg>,
  },
];

const BACKGROUND_PRESETS = [
  { id: "none",   name: "None",       desc: "Just voice" },
  { id: "forest", name: "Forest",     desc: "Birds, leaves" },
  { id: "ocean",  name: "Ocean",      desc: "Soft waves" },
  { id: "rain",   name: "Soft rain",  desc: "Steady, gentle" },
  { id: "drone",  name: "Drone",      desc: "Low ambient pad" },
  { id: "own",    name: "Upload own", desc: "Your own track" },
];

const Phase3BellsGuidance = {
  Component: ({ data, update }) => {
    const setNested = (key, field, value) =>
      update((prev) => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
    const toggleNested = (key) =>
      update((prev) => ({ ...prev, [key]: { ...prev[key], on: !prev[key].on } }));

    return (
      <>
        <APhaseIntro
          num="03" total={4} name="bells & guidance"
          question="The <em>punctuation</em> of the practice."
          lede="Bells mark the openings, closings, and pauses. Choose how guided the practice is, and whether anything plays underneath. All optional — skip if your file already includes everything."
        />

        <AField label="how guided" required>
          <div className="aud-guide-modes">
            {GUIDANCE_LEVELS.map((g) => (
              <button
                key={g.id}
                type="button"
                className={"aud-guide-mode" + (data.guidanceLevel === g.id ? " active" : "")}
                onClick={() => update("guidanceLevel", g.id)}
              >
                <span className="aud-guide-mode-icon">{g.icon}</span>
                <span className="aud-guide-mode-name">{g.name}</span>
                <span className="aud-guide-mode-desc">{g.desc}</span>
              </button>
            ))}
          </div>
        </AField>

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">i</span>
          The bells
        </div>

        <AField label="opening bell">
          <div className={"aud-bell-row" + (data.openingBell.on ? " on" : "")}>
            <button type="button" className="aud-bell-toggle" onClick={() => toggleNested("openingBell")}>
              <span className="cr-toggle-switch" />
              <span className="aud-bell-toggle-body">
                <span className="aud-bell-toggle-title">A single tone to open</span>
                <span className="aud-bell-toggle-desc">Sounds at 0:00 — the listener knows the practice has begun.</span>
              </span>
            </button>
            {data.openingBell.on && (
              <div className="aud-bell-config">
                <label className="aud-bell-config-label">sound</label>
                <select className="aud-bell-config-select"
                  value={data.openingBell.sound}
                  onChange={(e) => setNested("openingBell", "sound", e.target.value)}>
                  {BELL_SOUNDS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
                <button type="button" className="aud-bell-preview" aria-label="Preview bell">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  hear it
                </button>
              </div>
            )}
          </div>
        </AField>

        <AField label="interval bells"
          hint="Soft tones during the silence. Many practitioners use a bell every 5 minutes.">
          <div className={"aud-bell-row" + (data.intervalBells.on ? " on" : "")}>
            <button type="button" className="aud-bell-toggle" onClick={() => toggleNested("intervalBells")}>
              <span className="cr-toggle-switch" />
              <span className="aud-bell-toggle-body">
                <span className="aud-bell-toggle-title">Periodic bells through the practice</span>
                <span className="aud-bell-toggle-desc">A gentle reminder of time passing — useful for silent or lightly-guided practices.</span>
              </span>
            </button>
            {data.intervalBells.on && (
              <div className="aud-bell-config">
                <label className="aud-bell-config-label">every</label>
                <div className="aud-bell-stepper">
                  <button type="button" aria-label="Less often"
                    onClick={() => setNested("intervalBells", "everyMin", Math.max(1, data.intervalBells.everyMin - 1))}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14" /></svg>
                  </button>
                  <span>{data.intervalBells.everyMin} min</span>
                  <button type="button" aria-label="More often"
                    onClick={() => setNested("intervalBells", "everyMin", Math.min(30, data.intervalBells.everyMin + 1))}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                  </button>
                </div>
                <label className="aud-bell-config-label" style={{ marginLeft: 8 }}>sound</label>
                <select className="aud-bell-config-select"
                  value={data.intervalBells.sound}
                  onChange={(e) => setNested("intervalBells", "sound", e.target.value)}>
                  {BELL_SOUNDS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
            )}
          </div>
        </AField>

        <AField label="closing bell">
          <div className={"aud-bell-row" + (data.closingBell.on ? " on" : "")}>
            <button type="button" className="aud-bell-toggle" onClick={() => toggleNested("closingBell")}>
              <span className="cr-toggle-switch" />
              <span className="aud-bell-toggle-body">
                <span className="aud-bell-toggle-title">A held tone to close</span>
                <span className="aud-bell-toggle-desc">Sounds at the end — slow and clear, the door of the practice closing.</span>
              </span>
            </button>
            {data.closingBell.on && (
              <div className="aud-bell-config">
                <label className="aud-bell-config-label">sound</label>
                <select className="aud-bell-config-select"
                  value={data.closingBell.sound}
                  onChange={(e) => setNested("closingBell", "sound", e.target.value)}>
                  {BELL_SOUNDS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
                <button type="button" className={"aud-bell-fade" + (data.closingBell.fadeOut ? " active" : "")}
                  onClick={() => setNested("closingBell", "fadeOut", !data.closingBell.fadeOut)}>
                  <span className="aud-bell-fade-check" />
                  fade out
                </button>
              </div>
            )}
          </div>
        </AField>

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">ii</span>
          What's underneath
        </div>

        <AField label="background sound"
          hint="An ambient layer beneath your voice. Subtle is the rule — listeners are here for the practice, not the music.">
          <div className="aud-bg-grid">
            {BACKGROUND_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={"aud-bg-card"
                  + (p.id === "none"
                    ? (!data.backgroundMusic.on ? " active" : "")
                    : (data.backgroundMusic.on && data.backgroundMusic.preset === p.id ? " active" : ""))}
                onClick={() => {
                  if (p.id === "none") update("backgroundMusic", { ...data.backgroundMusic, on: false });
                  else update("backgroundMusic", { ...data.backgroundMusic, on: true, preset: p.id });
                }}
              >
                <span className="aud-bg-card-name">{p.name}</span>
                <span className="aud-bg-card-desc">{p.desc}</span>
              </button>
            ))}
          </div>
        </AField>

        {data.backgroundMusic.on && (
          <AField label="volume vs your voice"
            hint="The background should sit at about a quarter of your voice — felt more than heard.">
            <div className="aud-volume-row">
              <span className="aud-volume-label">quiet</span>
              <input
                type="range" min={5} max={60} step={1}
                className="aud-volume-slider"
                value={data.backgroundMusic.volume}
                onChange={(e) => setNested("backgroundMusic", "volume", Number(e.target.value))}
              />
              <span className="aud-volume-label">prominent</span>
              <span className="aud-volume-value">{data.backgroundMusic.volume}%</span>
            </div>
          </AField>
        )}
      </>
    );
  },
  checklist: (d) => [
    { done: !!d.guidanceLevel,         required: true,  label: "Guidance level" },
    { done: d.openingBell.on || d.closingBell.on, required: false, label: "Bells on" },
    { done: true,                      required: false, label: d.backgroundMusic.on ? "Background sound on" : "No background sound" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// PHASE 4 — ACCESS & PUBLISH
// Tier · visibility · downloads · publish-mode
// ──────────────────────────────────────────────────────────────────

const ACCESS_TIERS = [
  { id: "free", name: "Open & free",       desc: "Anyone on Heelar can play it. Plays count toward your reach.",                          pill: "no cost" },
  { id: "plus", name: "Heelar+ exclusive", desc: "Only Heelar+ subscribers can play it. Plays earn from the subscription pool.",          pill: "subscription" },
  { id: "paid", name: "One-time purchase", desc: "Listeners buy this single track. Useful for longer guided arcs (30+ minutes).",         pill: "set a price" },
];

const CURRENCY_SYM_AUD = { GBP: "£", USD: "$", EUR: "€", CAD: "$", AUD: "$" };

const Phase4AccessPublish = {
  Component: ({ data, update }) => {
    const sym = CURRENCY_SYM_AUD[data.currency] || "£";
    const youKeep = Math.round(data.price * 0.85);

    return (
      <>
        <APhaseIntro
          num="04" total={4} name="access & publish"
          question="Who can <em>listen</em> — and when?"
          lede="Set who finds this, what they pay, and when it lands. Last step."
        />

        <AField label="who can find it" required>
          <div className="aud-access-tiers">
            {ACCESS_TIERS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={"aud-access-tier" + (data.tier === t.id ? " active" : "")}
                onClick={() => update("tier", t.id)}
              >
                <div className="aud-access-tier-head">
                  <span className="aud-access-tier-name">{t.name}</span>
                  <span className="aud-access-tier-pill">{t.pill}</span>
                </div>
                <div className="aud-access-tier-desc">{t.desc}</div>
              </button>
            ))}
          </div>
        </AField>

        {data.tier === "paid" && (
          <AField label="price">
            <div className="cr-money">
              <select className="cr-money-currency"
                value={data.currency} onChange={(e) => update("currency", e.target.value)}>
                <option value="GBP">GBP</option><option value="USD">USD</option>
                <option value="EUR">EUR</option><option value="CAD">CAD</option><option value="AUD">AUD</option>
              </select>
              <span className="cr-money-symbol">{sym}</span>
              <input
                type="number" min={0} step={1}
                className="cr-money-input"
                value={data.price || ""}
                onChange={(e) => update("price", Number(e.target.value) || 0)}
                placeholder="0"
              />
            </div>
            <div className="cr-split-foot">
              you keep <strong>{sym}{youKeep}</strong> of every {sym}{data.price || 0} · Heelar takes 15%
            </div>
          </AField>
        )}

        <AField label="visibility">
          <div className="cr-vis" style={{ maxWidth: 400 }}>
            {[
              { id: "public",   label: "Public",   sub: "discoverable" },
              { id: "unlisted", label: "Unlisted", sub: "by link only" },
              { id: "private",  label: "Private",  sub: "draft" },
            ].map((o) => (
              <button key={o.id}
                className={"cr-vis-opt" + (data.visibility === o.id ? " active" : "")}
                onClick={() => update("visibility", o.id)}>
                <span className="cr-vis-dot" />
                {o.label}
                <span className="cr-vis-sub">{o.sub}</span>
              </button>
            ))}
          </div>
        </AField>

        <AField label="downloads"
          hint="Listeners with access can save the file to listen offline. Off keeps everything in the Heelar player.">
          <button
            type="button"
            className={"cr-toggle" + (data.allowDownloads ? " active" : "")}
            onClick={() => update("allowDownloads", !data.allowDownloads)}
          >
            <span className="cr-toggle-switch" />
            <span className="cr-toggle-body">
              <span className="cr-toggle-title">Allow downloads</span>
              <span className="cr-toggle-desc">Listeners with access can save the file to listen offline.</span>
            </span>
          </button>
        </AField>

        <div className="cr-publish">
          <div className="cr-publish-l">
            <div className="cr-publish-eyebrow">phase 04 of 04 · when it lands</div>
            <div className="cr-publish-title">When should this <em>be heard</em>?</div>
            <div className="cr-publish-sub">
              Publish now and listeners can find it within minutes. Schedule and we'll release it at the chosen time. Or save as a draft to keep editing.
            </div>
            <div className="aud-schedule-options">
              {[
                { id: "now",      label: "Publish now",   sub: "available within five minutes" },
                { id: "schedule", label: "Schedule for…", sub: "release at a chosen time" },
                { id: "draft",    label: "Save as draft", sub: "no one else sees it yet" },
              ].map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={"aud-schedule-opt" + (data.publishMode === o.id ? " active" : "")}
                  onClick={() => update("publishMode", o.id)}
                >
                  <span className="aud-schedule-opt-label">{o.label}</span>
                  <span className="aud-schedule-opt-sub">{o.sub}</span>
                </button>
              ))}
            </div>
            {data.publishMode === "schedule" && (
              <input
                type="datetime-local"
                className="aud-schedule-when"
                value={data.scheduleAt}
                onChange={(e) => update("scheduleAt", e.target.value)}
              />
            )}
          </div>
          <div className="cr-publish-actions">
            <button className="cr-publish-btn" type="button">
              {data.publishMode === "now"      ? "Publish now"
              : data.publishMode === "schedule" ? "Schedule release"
              :                                   "Save as draft"}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </>
    );
  },
  checklist: (d) => [
    { done: !!d.tier,        required: true,  label: "Access tier" },
    { done: !!d.visibility,  required: true,  label: "Visibility" },
    { done: d.tier === "paid" ? d.price > 0 : true,
      required: d.tier === "paid",
      label: d.tier === "paid" ? "Set a price" : "Free or H+" },
    { done: !!d.publishMode, required: false, label: "Publish decision" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// EXPORT
// ──────────────────────────────────────────────────────────────────

window.AudioPhases = [
  Phase1About,
  Phase2Recording,
  Phase3BellsGuidance,
  Phase4AccessPublish,
];
