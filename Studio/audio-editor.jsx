/* eslint-disable */
// Audio Editor — wraps the editor shell in the ink-dusk accent
// and loads audio-specific phases.
const { useState: useAudS, useMemo: useAudM } = React;
const AudIcons = window.HSIcons;

const AUDIO_PHASES_META = [
  { num: "01", label: "About" },
  { num: "02", label: "The recording" },
  { num: "03", label: "Bells & guidance" },
  { num: "04", label: "Access & publish" },
];

const AUDIO_INITIAL_DATA = {
  // Phase 1 (reused)
  title: "", tagline: "", pillar: "body", intent: "",
  // Phase 2 (reused)
  description: "",
  expectations: [
    "Twenty minutes of guided breath and body scan, with three soft bells.",
    "Best lain down, with eyes closed, and headphones if you have them.",
    "End with three slow breaths before opening your eyes.",
    "",
  ],
  prep: "", bring: "", aftercare: "",
  // Phase 3 — The recording
  audioFile: {
    uploaded: true,           // demo-seeded
    name: "first-settling.wav",
    sizeMB: 24.3,
    durationSec: 1247,        // 20:47
    quality: "hd",            // low | good | hd
    bitrateKbps: 320,
    waveform: null,           // generated client-side; stub here
  },
  coverArt: { uploaded: false, preview: null },
  // Phase 4 — Bells & guidance (Insight Timer-style)
  openingBell:  { on: true,  sound: "tibetan",       fadeIn: false },
  intervalBells: { on: true, sound: "soft_chime",    everyMin: 5 },
  closingBell:  { on: true,  sound: "deep_gong",     fadeOut: true },
  guidanceLevel: "guided",    // silent | lightly_guided | guided
  backgroundMusic: {
    on: false,
    preset: "forest",          // none | forest | ocean | rain | drone | own
    volume: 25,                // 0-100, relative to voice
  },
  voiceGender: "her",          // for the consumer's filter (informational only)
  // Phase 5 — Chapters & companions
  chapters: [
    { id: "ch1", at: "0:00",   title: "Arriving, finding your shape" },
    { id: "ch2", at: "3:30",   title: "First settling — breath into the belly" },
    { id: "ch3", at: "9:00",   title: "Body scan, head to feet" },
    { id: "ch4", at: "16:00",  title: "Held silence" },
    { id: "ch5", at: "19:00",  title: "Returning to the room" },
  ],
  listenBefore: { id: null, title: null }, // optional library ref
  listenAfter:  { id: null, title: null },
  // Phase 6 — Access & exchange
  visibility: "public",       // public | unlisted | private
  tier: "free",               // free | plus | paid
  price: 0,
  currency: "GBP",
  allowDownloads: true,
  // Phase 7 — Scheduling
  publishMode: "now",         // now | schedule | draft
  scheduleAt: "",

  // Ephemeral
  uploadProgress: 100,        // 0-100; 100 = done
};

// ── CREATOR TOPBAR (audio flavor) ──
const AudioTopbar = ({ title, readiness, onBack }) => (
  <div className="cr-topbar">
    <div className="cr-topbar-left">
      <button className="cr-back" onClick={onBack} aria-label="Back">
        <AudIcons.back />
      </button>
      <div className="cr-doc-meta">
        <div className="cr-doc-title">
          {title || <span className="cr-doc-title-italic">Untitled audio</span>}
        </div>
        <div className="cr-doc-type">
          <span className="dot" />Audio · draft
        </div>
      </div>
    </div>
    <div className="cr-topbar-right">
      <div className="cr-save saved">
        <span className="cr-save-dot" />
        <span className="cr-save-label">Saved</span>
        <span className="cr-save-when">a moment ago</span>
      </div>
      <div className="cr-readiness">
        <span className="cr-readiness-pct">{readiness}%</span>
        <span className="cr-readiness-track">
          <span className="cr-readiness-fill" style={{ width: `${readiness}%` }} />
        </span>
      </div>
      <button className="cr-action ghost"><AudIcons.eye size={13} />Preview</button>
      <button className="cr-action primary">Publish when ready</button>
    </div>
  </div>
);

const AudioPhaseRail = ({ current, onJump }) => (
  <div className="cr-rail" role="navigation" aria-label="Phases">
    {AUDIO_PHASES_META.map((p, i) => {
      const cls = i < current ? "done" : i === current ? "current" : "";
      return (
        <button key={p.num} type="button" className={"cr-rail-step " + cls} onClick={() => onJump(i)}>
          <div className="cr-rail-tick" />
          <div className="cr-rail-num">{p.num}</div>
          <div className="cr-rail-label">{p.label}</div>
        </button>
      );
    })}
  </div>
);

const AudioRightPanel = ({ phase, checklist }) => {
  const [tier, setTier] = useAudS("free");
  const [vis, setVis] = useAudS("private");
  const phaseMeta = AUDIO_PHASES_META[phase];
  return (
    <aside className="cr-right">
      <div className="cr-rpanel">
        <div className="cr-rpanel-eyebrow">phase {phaseMeta.num} · in this step</div>
        <div className="cr-rpanel-title">What's <em>still to settle</em></div>
        {checklist.map((c, i) => (
          <div key={i} className={"cr-check" + (c.done ? " done" : "") + (c.required ? " required" : "")}>
            <span className="cr-check-box" />
            <span className="cr-check-label">{c.label}</span>
          </div>
        ))}
      </div>
      <div className="cr-rpanel">
        <div className="cr-rpanel-eyebrow">access</div>
        <div className="cr-rpanel-title">Who can find this</div>
        <div className="cr-tier">
          <button className={"cr-tier-opt" + (tier === "free" ? " active" : "")} onClick={() => setTier("free")}>Open · Free</button>
          <button className={"cr-tier-opt plus" + (tier === "plus" ? " active" : "")} onClick={() => setTier("plus")}>Heelar+ only</button>
        </div>
        <div style={{ height: 18 }} />
        <div className="cr-vis">
          {[
            { id: "public",   label: "Public",   sub: "discoverable" },
            { id: "unlisted", label: "Unlisted", sub: "by link only" },
            { id: "private",  label: "Private",  sub: "draft" },
          ].map((o) => (
            <button key={o.id} className={"cr-vis-opt" + (vis === o.id ? " active" : "")} onClick={() => setVis(o.id)}>
              <span className="cr-vis-dot" />
              {o.label}
              <span className="cr-vis-sub">{o.sub}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

const AudioPhaseNav = ({ phase, onPrev, onNext }) => {
  const prevP = AUDIO_PHASES_META[phase - 1];
  const nextP = AUDIO_PHASES_META[phase + 1];
  return (
    <div className="cr-phase-nav">
      {prevP ? (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <AudIcons.back size={14} />
          <em>phase {prevP.num} ·</em> back to {prevP.label.toLowerCase()}
        </button>
      ) : (
        <button className="cr-phase-nav-btn" onClick={onPrev}>
          <AudIcons.back size={14} />
          <em>phase 00 ·</em> back to type
        </button>
      )}
      {nextP && (
        <button className="cr-phase-nav-btn next" onClick={onNext}>
          save · continue to <em>{nextP.label.toLowerCase()}</em>
          <AudIcons.arrowRight size={14} />
        </button>
      )}
      {!nextP && (
        <button className="cr-phase-nav-btn next">
          <em>send it</em> out
          <AudIcons.arrowRight size={14} />
        </button>
      )}
    </div>
  );
};

const AudioEditorPage = () => {
  const [phase, setPhase] = useAudS(0);
  const [data, setData]   = useAudS(AUDIO_INITIAL_DATA);
  const update = (field, value) =>
    setData((prev) => (typeof field === "function" ? field(prev) : { ...prev, [field]: value }));

  const readiness = useAudM(() => {
    let pts = 0;
    if (data.title.trim())       pts += 14;
    if (data.tagline.trim())     pts += 8;
    if (data.coverArt.uploaded)  pts += 10;
    if (data.audioFile.uploaded) pts += 24;
    if (data.guidanceLevel)      pts += 6;
    if (data.openingBell.on || data.closingBell.on) pts += 6;
    if (data.tier)               pts += 8;
    if (data.visibility)         pts += 6;
    if (data.tier === "paid" ? data.price > 0 : true) pts += 10;
    if (data.publishMode)        pts += 8;
    return Math.min(100, pts);
  }, [data]);

  const Phase = window.AudioPhases[phase];

  return (
    <div className="cr-dusk">
      <AudioTopbar title={data.title} readiness={readiness} />
      <AudioPhaseRail current={phase} onJump={setPhase} />
      <div className="cr-split">
        <div>
          <Phase.Component data={data} update={update} goTo={setPhase} />
          <AudioPhaseNav
            phase={phase}
            onPrev={() => setPhase(Math.max(0, phase - 1))}
            onNext={() => setPhase(Math.min(AUDIO_PHASES_META.length - 1, phase + 1))}
          />
        </div>
        <AudioRightPanel phase={phase} checklist={Phase.checklist(data)} />
      </div>
    </div>
  );
};

window.AudioEditorPage = AudioEditorPage;
