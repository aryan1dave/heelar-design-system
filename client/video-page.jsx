/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Video consumption surface
// Same shell pattern as audio. Player IS the hero.
// New: content-warning pre-roll, transcript (read-along & read-instead),
// captions toggle. Accent: ink-slate.
// ════════════════════════════════════════════════════════════

const { useState: useVS, useMemo: useVM, useEffect: useVE, useRef: useVR } = React;

const VIco = {
  retry:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
  failwave:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/><path d="M3 3l18 18" stroke="currentColor"/></svg>,
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  arrRsm: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  search: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  more:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>,
  share:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  bookmark:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  bookmarkFill:(p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  heart:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  heartFill:(p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  play:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  captions:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M7 11h4M7 14h6M13 11h4"/></svg>,
  expand: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 7V3h4M21 7V3h-4M21 17v4h-4M3 17v4h4"/></svg>,
  speak:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>,
  eyeRead:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>,
  watch:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="5 3 19 12 5 21 5 3"/></svg>,
  readAlong:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="14" y2="11"/></svg>,
  read:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  download:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  starN:  (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner, #ffffff)"/></svg>,
  starS:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starH:  (p={}) => <svg viewBox="0 0 24 24" {...p}><defs><linearGradient id="vsH"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="currentColor" stopOpacity="0.25"/></linearGradient></defs><path fill="url(#vsH)" d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starE:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.25" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  warn:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/></svg>,
};

const VRatingStars = ({ value }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) stars.push(<VIco.starS key={i} />);
    else if (value >= i - 0.5) stars.push(<VIco.starH key={i} />);
    else stars.push(<VIco.starE key={i} />);
  }
  return <span className="rep-stars">{stars}</span>;
};

const VfmtMSS = (sec) => {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2,"0")}`;
};
const VfmtPlays = (n) => n >= 1000 ? `${(n/1000).toFixed(1)}k` : String(n);

// ─── demo content — Marcus, breathwork teacher, Cape Town ───
const MARCUS = {
  name: "Marcus Adeyemi",
  where: "Cape Town",
  modality: "Breathwork teacher",
  bio: "Marcus teaches breath as a doorway into the body — for sleepless nights, held grief, and the days the world feels too loud. Sessions online and in his Sea Point studio.",
  rating: 4.8,
  reviews: 184,
  followers: 2410,
  portrait: "https://i.pravatar.cc/440?img=68",
};

const VIDEO = {
  title: { lead: "On why your shoulders won't drop —", tail: "and four breaths that ask them to" },
  tagline: "A fourteen-minute talk on the mechanics of held tension, with a guided practice in the last six minutes. Best with headphones, in a chair with your feet on the floor.",
  poster: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1600",
  pillar: "Body",
  durationSec: 847, // 14:07
  plays: 3120,
  contentWarning: {
    on: true,
    text: "Brief mention of panic-attack symptoms in the first two minutes. Skip to 02:30 if you'd rather not.",
  },
  captions: { on: true, language: "English" },
  chapters: [
    { at: 0,   title: "Where shoulders carry what we won't say" },
    { at: 105, title: "What's actually happening, mechanically" },
    { at: 320, title: "Four breaths — building the sequence" },
    { at: 540, title: "The practice, six minutes" },
    { at: 800, title: "Closing — what to notice afterwards" },
  ],
  transcript: [
    { at: 0,   text: "Most of us carry our shoulders an inch too high. Not from posture — from waiting." },
    { at: 18,  text: "Waiting for the email back. Waiting for the diagnosis. Waiting for the conversation we know is coming." },
    { at: 42,  text: "The body doesn't know the difference between a real threat and an anticipated one. So it holds." },
    { at: 78,  text: "Most of you watching can probably feel it now — that band across the trapezius, the soft ache between the shoulder blades." },
    { at: 105, text: "Here's what's happening, mechanically." },
    { at: 132, text: "When the nervous system stays sympathetic-dominant — fight, flight, freeze — it tightens accessory breathing muscles." },
    { at: 168, text: "The diaphragm gets lazy. The chest and the neck take over. And the shoulders get drafted." },
    { at: 220, text: "They never fully let go, because the body still thinks the threat hasn't passed." },
    { at: 268, text: "So we have to tell it directly — through the breath — that it has." },
    { at: 320, text: "These four breaths are not magic. They're a small, repeatable conversation with your vagus nerve." },
    { at: 380, text: "Box breath. Physiological sigh. Extended exhale. And the one I've been teaching longest — the four-into-eight." },
    { at: 450, text: "We'll do each one twice. Don't worry about getting them right — getting them familiar is the work." },
    { at: 540, text: "Sit comfortably. Feet on the floor, hands wherever they want to be." },
    { at: 580, text: "Soften your jaw. Soften the place between your eyebrows." },
    { at: 620, text: "Inhale through the nose, four counts." },
    { at: 660, text: "Hold, four counts." },
    { at: 700, text: "Exhale through the mouth, four counts." },
    { at: 740, text: "Hold empty, four counts." },
    { at: 800, text: "Notice — not now, but in the next ten minutes — whether your shoulders are sitting lower than they were." },
    { at: 825, text: "Notice if there's any thought that comes up about why they were holding what they were." },
    { at: 840, text: "And if you find this useful, do it again tomorrow. The body listens slowly." },
  ],
};

// ════════════════════════════════════════════════════════════
//  PIECES
// ════════════════════════════════════════════════════════════

const VChrome = ({ tier }) => (
  <div className="chrome">
    <div className="chrome-left">
      <div className="star-mark"><VIco.starN /></div>
      <div className="chrome-sep" />
      <div className="crumb">
        <a>Watching</a>
        <span className="crumb-sep">/</span>
        <a>Marcus Adeyemi</a>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">On why your shoulders won't drop</span>
      </div>
    </div>
    <div className="chrome-right">
      <div className={"chrome-tier" + (tier === "plus" ? " plus" : "")}>
        <span className="dot" />
        {tier === "plus" ? "Heelar+" : "Free"}
      </div>
      <button className="chrome-btn" aria-label="Search"><VIco.search /></button>
      <button className="chrome-btn" aria-label="Share"><VIco.share /></button>
      <button className="chrome-btn" aria-label="More"><VIco.more /></button>
    </div>
  </div>
);

// — content warning overlay —
const VContentWarning = ({ text, onContinue, onDismiss }) => (
  <div className="v-cw">
    <div className="v-cw-inner">
      <div className="v-cw-eyebrow">A note from Marcus before you watch</div>
      <p className="v-cw-text">"{text}"</p>
      <div className="v-cw-from">— Marcus, the practitioner</div>
      <div className="v-cw-actions">
        <button className="v-cw-secondary" onClick={onDismiss}>Not right now</button>
        <button className="v-cw-primary" onClick={onContinue}>Continue to the video</button>
      </div>
    </div>
  </div>
);

// — the player hero —
const VPlayer = ({ state, playing, setPlaying, showCW, dismissCW }) => {
  const isPlus = state === "plus";
  return (
    <section className="v-hero">
      <div className={`v-player${playing ? " playing" : ""}${!playing ? " dimmed" : ""}`}>
        <img className="v-poster" src={VIDEO.poster} alt="" />

        <div className="v-corner-tl">{VIDEO.pillar}</div>

        <div className="v-corner-tr">
          {VIDEO.contentWarning.on && (
            <button className="vct-btn cw" aria-label="Content warning" title="This video has a content note"><VIco.warn /></button>
          )}
          <button className="vct-btn" aria-label="Captions"><VIco.captions /></button>
          <button className="vct-btn" aria-label="Fullscreen"><VIco.expand /></button>
        </div>

        <div className="v-corner-br">{VfmtMSS(VIDEO.durationSec)}</div>

        {!playing && (
          <button className="v-play-center" onClick={() => setPlaying(true)} aria-label="Play">
            <span className="pulse" />
            <VIco.play />
          </button>
        )}

        {showCW && (
          <VContentWarning
            text={VIDEO.contentWarning.text}
            onContinue={() => { dismissCW(); setPlaying(true); }}
            onDismiss={dismissCW}
          />
        )}
      </div>
    </section>
  );
};
// — info row beneath the player —
const VInfo = () => (
  <section className="v-info">
    <div className="v-info-eyebrow">
      Video
      <span className="sep" />
      <span className="meta">{VfmtMSS(VIDEO.durationSec)} · {Math.round(VIDEO.durationSec/60)} min talk + practice</span>
    </div>
    <h1 className="v-info-title">
      {VIDEO.title.lead}<br/>
      <em>{VIDEO.title.tail}</em>
    </h1>
    <p className="v-info-stand">{VIDEO.tagline}</p>
    <div className="v-info-row">
      <div className="by-av"><img src={MARCUS.portrait} alt={MARCUS.name} /></div>
      <div>
        <span className="by-name">{MARCUS.name}</span>
        <span className="by-where">{MARCUS.modality} · {MARCUS.where}</span>
      </div>
      <div className="by-stand">
        <VIco.starS className="star" />
        <strong>{MARCUS.rating}</strong>
        <em>across {MARCUS.reviews} reviews</em>
      </div>
    </div>
  </section>
);

// — viewer mode tabs —
const VMode = ({ mode, setMode, captions, setCaptions }) => (
  <div className="v-mode">
    <button className={"v-mode-tab" + (mode === "watch" ? " active" : "")} onClick={() => setMode("watch")}>
      <VIco.watch /> Watch
    </button>
    <button className={"v-mode-tab" + (mode === "along" ? " active" : "")} onClick={() => setMode("along")}>
      <VIco.readAlong /> Watch & read along
    </button>
    <button className={"v-mode-tab" + (mode === "read" ? " active" : "")} onClick={() => setMode("read")}>
      <VIco.read /> Read instead <em>14 min</em>
    </button>
    <div className="v-mode-spacer" />
    <div className="v-mode-tools">
      <button
        className={"v-mode-icon" + (captions ? " on" : "")}
        aria-label="Captions" aria-pressed={captions}
        onClick={() => setCaptions(!captions)}
        title={captions ? "Captions on" : "Captions off"}
      >
        <VIco.captions />
      </button>
      <button className="v-mode-icon" aria-label="Audio description"><VIco.speak /></button>
    </div>
  </div>
);

// — transcript panel —
const VTranscript = ({ currentSec, setCurrentSec, mode }) => {
  const idx = useVM(() => {
    let i = 0;
    for (let k = 0; k < VIDEO.transcript.length; k++) {
      if (currentSec >= VIDEO.transcript[k].at) i = k;
    }
    return i;
  }, [currentSec]);
  return (
    <section className="v-transcript" aria-label="Transcript">
      {VIDEO.transcript.map((row, i) => (
        <button
          key={i}
          className={"v-transcript-row" + (i === idx ? " current" : "")}
          onClick={() => setCurrentSec(row.at)}
        >
          <span className="v-transcript-time">{VfmtMSS(row.at)}</span>
          <span className="v-transcript-text">{row.text}</span>
        </button>
      ))}
    </section>
  );
};

// — chapters —
const VChapters = ({ currentSec, setCurrentSec }) => {
  const idx = useVM(() => {
    let i = 0;
    for (let k = 0; k < VIDEO.chapters.length; k++) {
      if (currentSec >= VIDEO.chapters[k].at) i = k;
    }
    return i;
  }, [currentSec]);
  return (
    <section className="v-chapters">
      <div className="v-chapters-head">
        <div className="v-chapters-eye">In this video <em>{VIDEO.chapters.length} chapters</em></div>
      </div>
      <div className="v-chapters-list">
        {VIDEO.chapters.map((c, i) => (
          <button key={i} className={"v-chapter" + (i === idx ? " current" : "")} onClick={() => setCurrentSec(c.at)}>
            <span className="v-chapter-time">{VfmtMSS(c.at)}</span>
            <span className="v-chapter-title">{c.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

// — react row (same pattern as audio's) —
const VReactRow = ({ saved, setSaved, appreciated, setAppreciated, downloadsAllowed }) => (
  <section className="react">
    <div className="react-inner">
      <div className="plays">
        <strong>{VfmtPlays(VIDEO.plays + (appreciated ? 1 : 0))}</strong> plays
        <span className="sep" />
        {MARCUS.followers.toLocaleString()} <em>watch with Marcus</em>
      </div>
      <div className="react-tools">
        <button className={"react-tool" + (appreciated ? " appreciated" : "")} onClick={() => setAppreciated(!appreciated)}>
          {appreciated ? <VIco.heartFill /> : <VIco.heart />}
          {appreciated ? "Appreciated" : "Appreciate"}
        </button>
        <button className={"react-tool" + (saved ? " saved" : "")} onClick={() => setSaved(!saved)}>
          {saved ? <VIco.bookmarkFill /> : <VIco.bookmark />}
          {saved ? "Saved" : "Save"}
        </button>
        {downloadsAllowed && (<button className="react-tool"><VIco.download /> Download</button>)}
      </div>
    </div>
  </section>
);

// — channel card —
const VChannel = () => (
  <section className="channel">
    <div className="channel-inner">
      <div className="channel-portrait"><img src={MARCUS.portrait} alt={MARCUS.name} /></div>
      <div className="channel-body">
        <div className="channel-eye">Held by</div>
        <div className="channel-name">{MARCUS.name}</div>
        <p className="channel-bio">{MARCUS.bio}</p>
        <div className="channel-rep">
          <span className="rep-num">{MARCUS.rating}</span>
          <VRatingStars value={MARCUS.rating} />
          <span className="rep-sep" />
          <span>{MARCUS.reviews} reviews across his work</span>
          <span className="rep-sep" />
          <span>{MARCUS.followers.toLocaleString()} watch with him</span>
        </div>
      </div>
      <button className="channel-cta">
        Enter Marcus's space <VIco.arrRsm />
      </button>
    </div>
  </section>
);

// — keep-going (uses VideoCard) —
const VKeepGoing = () => {
  const cards = [
    {
      thumb: "https://images.unsplash.com/photo-1483794344563-d27a8d18014e?w=900",
      title: "On <em>letting the jaw go slack</em>",
      pillar: "Body", durationSec: 9*60+20, playsCount: 1820, contentWarning: false,
      by: { name: "Marcus Adeyemi", where: "Cape Town", avatar: MARCUS.portrait },
    },
    {
      thumb: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900",
      title: "A <em>sleepless-night sequence</em>",
      pillar: "Body", durationSec: 22*60+10, playsCount: 4200, contentWarning: false,
      by: { name: "Marcus Adeyemi", where: "Cape Town", avatar: MARCUS.portrait },
    },
    {
      thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900",
      title: "What grief does to <em>the breath, mechanically</em>",
      pillar: "Body", durationSec: 18*60+45, playsCount: 980, contentWarning: true,
      by: { name: "Marcus Adeyemi", where: "Cape Town", avatar: MARCUS.portrait },
    },
  ];
  return (
    <section className="keep">
      <div className="keep-inner">
        <div className="keep-head">
          <div>
            <div className="keep-eye">Marcus suggests next</div>
            <h2 className="keep-title">If this opened something, <em>go on</em></h2>
          </div>
          <button className="keep-link">Browse all of Marcus's work <VIco.arrRsm /></button>
        </div>
        <div className="more-rail" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          {cards.map((c, i) => (<window.VideoCard key={i} size="feed" {...c} />))}
        </div>
      </div>
    </section>
  );
};

// — bridge —
const VBridge = () => (
  <section className="bridge">
    <div className="bridge-inner">
      <div className="bridge-av"><img src={MARCUS.portrait} alt={MARCUS.name} /></div>
      <div className="bridge-body">
        <div className="bridge-from">From <em>Marcus</em></div>
        <p className="bridge-quote">
          "If the shoulders thing landed, I also run a <strong>private four-week breath course</strong> for people who keep waking up at 3am. Small group, online, starts every month."
        </p>
      </div>
      <button className="bridge-cta">See Marcus's course <VIco.arrRsm /></button>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════
//  PAGE
//  state: "free-rest" | "free-playing" | "plus" | "warn"
// ════════════════════════════════════════════════════════════
const VMediaFail = () => (
  <section className="v-mediafail">
    <span className="v-mediafail-ico"><VIco.failwave /></span>
    <h2 className="v-mediafail-h">This isn’t loading right now</h2>
    <p className="v-mediafail-sub">The video didn’t come through — it’s on our side, not yours. Take a breath and try again in a moment.</p>
    <button className="v-mediafail-retry"><VIco.retry />Try again</button>
  </section>
);
const VideoPage = ({ state = "free-rest", viewport = "desktop" }) => {
  const isMobile = viewport === "mobile";
  const [playing, setPlaying] = useVS(state === "free-playing");
  const [showCW, setShowCW] = useVS(state === "warn");
  const [currentSec, setCurrentSec] = useVS(state === "free-playing" ? 220 : 0);
  const [mode, setMode] = useVS("watch");
  const [captions, setCaptions] = useVS(false);
  const [saved, setSaved] = useVS(false);
  const [appreciated, setAppreciated] = useVS(false);

  useVE(() => {
    if (!playing) return;
    const t = setInterval(() => setCurrentSec((c) => Math.min(VIDEO.durationSec, c + 1)), 1000);
    return () => clearInterval(t);
  }, [playing]);

  const hostCls = "video-host " + (isMobile ? "is-mobile" : "is-desktop") + " state-" + state;

  return (
    <div className={hostCls}>
      <div className="page">
        <VChrome tier={state === "plus" ? "plus" : "free"} />
        <div className="shell">
          <div className="surface">
            {state === "fail" ? <VMediaFail /> : <VPlayer state={state === "plus" ? "plus" : "free"}
              playing={playing} setPlaying={setPlaying}
              showCW={showCW} dismissCW={() => setShowCW(false)} />}
            <VInfo />
            <VMode mode={mode} setMode={setMode} captions={captions} setCaptions={setCaptions} />
            {(mode === "along" || mode === "read") && (
              <VTranscript currentSec={currentSec} setCurrentSec={setCurrentSec} mode={mode} />
            )}
            <VChapters currentSec={currentSec} setCurrentSec={setCurrentSec} />
            <VReactRow saved={saved} setSaved={setSaved}
              appreciated={appreciated} setAppreciated={setAppreciated}
              downloadsAllowed={state !== "plus"} />
            <VChannel />
          </div>
        </div>
        <VKeepGoing />
        <VBridge />
      </div>
    </div>
  );
};

window.VideoPage = VideoPage;
