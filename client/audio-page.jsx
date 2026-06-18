/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Audio consumption surface
// One responsive component. Pass `state` and `viewport`.
// Every visible field traces to the audio creator (audio-phases.jsx,
// audio-editor.jsx, creator.content.model.js).
// ════════════════════════════════════════════════════════════

const { useState: useAS, useMemo: useAM, useEffect: useAE, useRef: useAR } = React;

// ─── tiny icons ───
const AIco = {
  wave:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12h2l2-5 3 12 3-16 3 14 2-5h3"/></svg>,
  retry:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
  arrL:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M12 19l-7-7 7-7"/></svg>,
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  arrRsm: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  search: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  more:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>,
  play:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  share:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  download:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  bookmark:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  bookmarkFill:(p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  heart:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  heartFill:(p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  bell:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  headphones:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
  clock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  voice:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 14h2M11 11v6M17 13v2M21 14h-2M9 14h0M13 17h0M19 14h0"/><path d="M5 14a4 4 0 0 1 8 0M15 14a4 4 0 0 1 8 0" opacity="0.5"/></svg>,
  trees:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l-4 5h2v4h-3l5 6 5-6h-3V8h2zM12 18v3"/></svg>,
  chev:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="6 9 12 15 18 9"/></svg>,
  skipBack:(p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20 5v14l-9-7zM10 5v14L1 12z"/></svg>,
  skipFwd:(p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M4 5v14l9-7zM14 5v14l9-7z"/></svg>,
  rewind15:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 1 0 3-6.7"/><polyline points="3 4 3 9 8 9"/><text x="12" y="16" fontSize="7" fill="currentColor" stroke="none" fontFamily="Inter, sans-serif" fontWeight="600" textAnchor="middle">15</text></svg>,
  ff15:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7"/><polyline points="21 4 21 9 16 9"/><text x="12" y="16" fontSize="7" fill="currentColor" stroke="none" fontFamily="Inter, sans-serif" fontWeight="600" textAnchor="middle">15</text></svg>,
  starN:  (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner, #ffffff)"/></svg>,
  starS:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starH:  (p={}) => <svg viewBox="0 0 24 24" {...p}><defs><linearGradient id="sH"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="currentColor" stopOpacity="0.25"/></linearGradient></defs><path fill="url(#sH)" d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starE:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.25" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
};

// ─── demo content (Luna — sound healer, Bali) ───
const LUNA = {
  name: "Luna Morales",
  where: "Bali",
  modality: "Sound healer",
  bio: "Luna holds quiet rooms for the over-thinking nervous system — bowls, breath, and a slow voice — on her terrace in Ubud and in private sessions held online.",
  rating: 4.9,
  reviews: 247,
  followers: 3142,
  portrait: "https://i.pravatar.cc/440?img=47",
  localTime: "12:24 ICT",
};

const AUDIO = {
  title: { lead: "First settling —", tail: "a twenty-minute body scan" },
  tagline: "Twenty minutes of guided breath and body scan, with three soft bells. Best lain down, with eyes closed, and headphones if you have them. End with three slow breaths before opening your eyes.",
  cover: "https://picsum.photos/seed/luna-first-settling/700/700",
  pillar: "Body",
  durationSec: 1247, // 20:47
  guidance: "Fully guided",
  background: "Forest, beneath",
  prep: "Best lain down · with headphones",
  voice: "Her voice",
  chapters: [
    { at: 0,     title: "Arriving, finding your shape" },
    { at: 210,   title: "First settling — breath into the belly" },
    { at: 540,   title: "Body scan, head to feet" },
    { at: 960,   title: "Held silence" },
    { at: 1140,  title: "Returning to the room" },
  ],
  bells: { open: 0, intervalEvery: 300, close: 1247 }, // seconds
  plays: 1247,
};

// rating stars by numeric value
const RatingStars = ({ value }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) stars.push(<AIco.starS key={i} />);
    else if (value >= i - 0.5) stars.push(<AIco.starH key={i} />);
    else stars.push(<AIco.starE key={i} />);
  }
  return <span className="rep-stars">{stars}</span>;
};

// Pseudo-random but stable waveform (88 bars)
const WAVEFORM = (() => {
  const seeded = (n) => { const x = Math.sin(n * 1.7) * 10000; return x - Math.floor(x); };
  return Array.from({ length: 88 }, (_, i) => {
    const pos = i / 87;
    const env = 0.32 + 0.62 * Math.sin(pos * Math.PI);
    const noise = seeded(i) * 0.42 - 0.21;
    return Math.max(0.10, Math.min(0.98, env + noise));
  });
})();

const fmtMSS = (sec) => {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2,"0")}`;
};
const fmtPlays = (n) => n >= 1000 ? `${(n/1000).toFixed(1)}k` : String(n);

// ════════════════════════════════════════════════════════════
//  PIECES
// ════════════════════════════════════════════════════════════

const Chrome = ({ tier }) => (
  <div className="chrome">
    <div className="chrome-left">
      <div className="star-mark"><AIco.starN /></div>
      <div className="chrome-sep" />
      <div className="crumb">
        <a>Listening</a>
        <span className="crumb-sep">/</span>
        <a>Luna Morales</a>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">First settling — a twenty-minute body scan</span>
      </div>
    </div>
    <div className="chrome-right">
      <div className={"chrome-tier" + (tier === "plus" ? " plus" : "")}>
        <span className="dot" />
        {tier === "plus" ? "Heelar+" : "Free"}
      </div>
      <button className="chrome-btn" aria-label="Search"><AIco.search /></button>
      <button className="chrome-btn" aria-label="Share"><AIco.share /></button>
      <button className="chrome-btn" aria-label="More"><AIco.more /></button>
    </div>
  </div>
);

const Hero = ({ state, playing, setPlaying }) => {
  const isPlus = state === "plus";
  return (
    <section className="hero">
      <div className="cover-wrap">
        <div className="cover">
          <img src={AUDIO.cover} alt="Cover" />
          <div className="cover-pillar">{AUDIO.pillar}</div>
          <div className="cover-localtime">recorded in Ubud · {LUNA.localTime}</div>
        </div>
      </div>

      <div className="hero-core">
        {isPlus && (
          <div className="plus-chip">
            <AIco.starN />
            Heelar+ <em>included</em>
          </div>
        )}
        <div className="eyebrow">
          Audio
          <span className="eyebrow-sep" />
          <span className="eyebrow-meta">{fmtMSS(AUDIO.durationSec)} · {AUDIO.guidance.toLowerCase()}</span>
        </div>

        <h1 className="title">
          {AUDIO.title.lead}<br/>
          <em>{AUDIO.title.tail}</em>
        </h1>

        <p className="standfirst">{AUDIO.tagline}</p>

        <div className="by-line">
          <div className="by-av"><img src={LUNA.portrait} alt={LUNA.name} /></div>
          <div>
            <span className="by-name">{LUNA.name}</span>
            <span className="by-where">{LUNA.modality} · {LUNA.where}</span>
          </div>
          <div className="by-stand">
            <AIco.starS className="star" />
            <strong>{LUNA.rating}</strong>
            <em>across {LUNA.reviews} reviews</em>
          </div>
        </div>

        <div className="ritual">
          <span className="r-bit"><AIco.clock className="ic" /> <em>{fmtMSS(AUDIO.durationSec)}</em></span>
          <span className="r-sep" />
          <span className="r-bit"><AIco.voice className="ic" /> {AUDIO.guidance.toLowerCase()}, <em>her voice</em></span>
          <span className="r-sep" />
          <span className="r-bit"><AIco.trees className="ic" /> <em>forest</em>, beneath</span>
          <span className="r-sep" />
          <span className="r-bit"><AIco.headphones className="ic" /> best lain down, with <em>headphones</em></span>
        </div>

        <div className="play-row">
          <button
            className={"play-btn" + (isPlus ? " plus" : "") + (playing ? " playing" : "")}
            onClick={() => setPlaying(!playing)}
          >
            <span className="play-glyph">
              {playing ? <AIco.pause /> : <AIco.play />}
            </span>
            {playing ? "Pause" : "Press play"}
            {isPlus
              ? <em>your first 7 days of Heelar+ are free</em>
              : <em>{fmtMSS(AUDIO.durationSec)}</em>}
          </button>
          <button className="play-secondary"><AIco.bookmark /> Save</button>
          <button className="play-secondary"><AIco.share /> Share</button>
        </div>

        {isPlus && (
          <div className="plus-foot">
            <AIco.starN />
            after the trial, Heelar+ is £8/month — pause or leave any time
          </div>
        )}
      </div>
    </section>
  );
};

// — strip with waveform + bell markers + chapter ticks + TOC —
const PlayerStrip = ({ state, playing, setPlaying, currentSec, setCurrentSec }) => {
  const isPlus = state === "plus";
  const [chaptersOpen, setChaptersOpen] = useAS(false);
  const dur = AUDIO.durationSec;
  const progress = currentSec / dur;

  const bellAtSec = (sec, kind) => ({ pct: (sec / dur) * 100, kind });
  const bells = [
    bellAtSec(AUDIO.bells.open, "open"),
    bellAtSec(AUDIO.bells.close, "close"),
  ];
  for (let s = AUDIO.bells.intervalEvery; s < dur; s += AUDIO.bells.intervalEvery) {
    bells.push(bellAtSec(s, "int"));
  }

  const onSeek = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - r.left) / r.width;
    setCurrentSec(Math.max(0, Math.min(dur, pct * dur)));
  };

  const currentChIdx = useAM(() => {
    let idx = 0;
    for (let i = 0; i < AUDIO.chapters.length; i++) {
      if (currentSec >= AUDIO.chapters[i].at) idx = i;
    }
    return idx;
  }, [currentSec]);

  return (
    <section className="strip">
      <div className="player-card">
        <div className="wave-row">
          <button
            className={"wave-play" + (isPlus ? " plus" : "") + (playing ? " playing" : "")}
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <AIco.pause /> : <AIco.play />}
          </button>
          <div className="wave-wrap" onClick={onSeek}>
            {AUDIO.chapters.map((c, i) => (
              <span key={`ch-${i}`} className="chapter-tick" style={{ left: `${(c.at / dur) * 100}%` }} />
            ))}
            <div className="waveform">
              {WAVEFORM.map((h, i) => {
                const pct = (i + 0.5) / WAVEFORM.length;
                const cls = pct < progress ? "wave-bar played"
                          : Math.abs(pct - progress) < (1 / WAVEFORM.length / 2) ? "wave-bar cursor"
                          : "wave-bar";
                return (
                  <span key={i} className={cls} style={{ height: `${Math.max(10, h * 100)}%` }} />
                );
              })}
            </div>
            {bells.map((b, i) => {
              const sec = (b.pct / 100) * dur;
              const label = b.kind === "open" ? "Opening" : b.kind === "close" ? "Closing" : "Interval";
              const tip = b.kind === "open" ? "Tibetan bowl" : b.kind === "close" ? "Deep gong, fading" : "Soft chime";
              return (
                <span key={`b-${i}`} className={`bell ${b.kind}`} style={{ left: `${b.pct}%` }}>
                  <span className="bell-tip">{fmtMSS(sec)} {label} <em>{tip}</em></span>
                </span>
              );
            })}
          </div>
        </div>

        <div className="wave-foot">
          <span>{fmtMSS(currentSec)}</span>
          <span className="wf-mid">
            you're in <em>{AUDIO.chapters[currentChIdx].title.toLowerCase()}</em>
          </span>
          <span>−{fmtMSS(Math.max(0, dur - currentSec))}</span>
        </div>

        <div className="strip-meta">
          <div className="legend">
            <span className="lg-item"><span className="lg-dot open" /> opening, <em>Tibetan bowl</em></span>
            <span className="lg-item"><span className="lg-dot" /> every <em>5 min</em></span>
            <span className="lg-item"><span className="lg-dot close" /> closing, <em>fades</em></span>
            <span className="lg-hint">hover a bell</span>
          </div>

          <button className={"chapters-toggle" + (chaptersOpen ? " open" : "")} onClick={() => setChaptersOpen(!chaptersOpen)}>
            {chaptersOpen ? "Hide chapters" : "In this practice"} <em>{AUDIO.chapters.length}</em>
            <AIco.chev className="chev" />
          </button>

          {chaptersOpen && (
            <div className="chapters">
              {AUDIO.chapters.map((c, i) => (
                <button key={i} className={"chapter" + (i === currentChIdx ? " current" : "")} onClick={() => setCurrentSec(c.at)}>
                  <span className="ch-time">{fmtMSS(c.at)}</span>
                  <span className="ch-title">{c.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// — react + save row —
const ReactRow = ({ saved, setSaved, appreciated, setAppreciated, downloadsAllowed }) => (
  <section className="react">
    <div className="react-inner">
      <div className="plays">
        <strong>{fmtPlays(AUDIO.plays + (appreciated ? 1 : 0))}</strong> plays
        <span className="sep" />
        {LUNA.followers.toLocaleString()} <em>listen with Luna</em>
      </div>
      <div className="react-tools">
        <button
          className={"react-tool" + (appreciated ? " appreciated" : "")}
          onClick={() => setAppreciated(!appreciated)}
        >
          {appreciated ? <AIco.heartFill /> : <AIco.heart />}
          {appreciated ? "Appreciated" : "Appreciate"}
        </button>
        <button
          className={"react-tool" + (saved ? " saved" : "")}
          onClick={() => setSaved(!saved)}
        >
          {saved ? <AIco.bookmarkFill /> : <AIco.bookmark />}
          {saved ? "Saved" : "Save"}
        </button>
        {downloadsAllowed && (
          <button className="react-tool"><AIco.download /> Download</button>
        )}
      </div>
    </div>
  </section>
);

// — practitioner attribution module (the channel) —
const Channel = () => (
  <section className="channel">
    <div className="channel-inner">
      <div className="channel-portrait">
        <img src={LUNA.portrait} alt={LUNA.name} />
      </div>
      <div className="channel-body">
        <div className="channel-eye">Held by</div>
        <div className="channel-name">{LUNA.name}</div>
        <p className="channel-bio">{LUNA.bio}</p>
        <div className="channel-rep">
          <span className="rep-num">{LUNA.rating}</span>
          <RatingStars value={LUNA.rating} />
          <span className="rep-sep" />
          <span>{LUNA.reviews} reviews across her work</span>
          <span className="rep-sep" />
          <span>{LUNA.followers.toLocaleString()} listen with her</span>
        </div>
      </div>
      <button className="channel-cta">
        Enter Luna's space <AIco.arrRsm />
      </button>
    </div>
  </section>
);

// — keep-going: featured (listenAfter) + rail —
const KeepGoing = () => (
  <section className="keep">
    <div className="keep-inner">
      <div className="keep-head">
        <div>
          <div className="keep-eye">Luna suggests next</div>
          <h2 className="keep-title">When you've settled, <em>go on</em></h2>
        </div>
        <button className="keep-link">Browse all of Luna's audio <AIco.arrRsm /></button>
      </div>

      <button className="next-feature">
        <div className="nf-cover">
          <img src="https://picsum.photos/seed/luna-after-settled/440/440" alt="" />
        </div>
        <div className="nf-body">
          <div className="nf-eye">Audio · 32 min <em>once you can stay with the body</em></div>
          <div className="nf-title">A longer scan — <em>through the held places</em></div>
          <div className="nf-meta">guided + bowls · best lain down · Luna</div>
        </div>
        <div className="nf-play"><AIco.play /></div>
      </button>

      <div className="more-rail">
        <button className="more-card">
          <div className="mc-img">
            <img src="https://picsum.photos/seed/luna-evening-breath/520/360" alt="" />
            <span className="mc-kind audio">Audio · 9 min</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">An evening <em>three-breath wind-down</em></div>
            <div className="mc-meta">guided · before bed · 1,820 plays</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src="https://picsum.photos/seed/luna-bowls-video/520/360" alt="" />
            <span className="mc-kind video">Video · 14 min</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">On <em>why bowls work on the body</em>, with bowls</div>
            <div className="mc-meta">a quiet talk · 612 plays</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src="https://picsum.photos/seed/luna-letter-grief/520/360" alt="" />
            <span className="mc-kind blog">Letter · 6 min read</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A note on <em>grief that lives in the shoulders</em></div>
            <div className="mc-meta">essay · 318 saves</div>
          </div>
        </button>
      </div>
    </div>
  </section>
);

// — the bridge — free → paid, in Luna's voice —
const Bridge = () => (
  <section className="bridge">
    <div className="bridge-inner">
      <div className="bridge-av"><img src={LUNA.portrait} alt={LUNA.name} /></div>
      <div className="bridge-body">
        <div className="bridge-from">From <em>Luna</em></div>
        <p className="bridge-quote">
          "If this settled something — I also hold private hours, in the same slow voice, for what the body's been carrying. <strong>Sixty minutes, online or in Ubud.</strong>"
        </p>
      </div>
      <button className="bridge-cta">See Luna's sessions <AIco.arrRsm /></button>
    </div>
  </section>
);

// — mini player (persistent) —
const MiniPlayer = ({ playing, setPlaying, currentSec, total }) => (
  <div className="mini">
    {playing && (
      <div className="mini-listening">
        <span className="breath" />
        listening
      </div>
    )}
    <div className="mini-cover"><img src={AUDIO.cover} alt="" /></div>
    <div className="mini-body">
      <div className="mini-title">{AUDIO.title.tail}</div>
      <div className="mini-sub">Luna Morales <em>·</em> {fmtMSS(currentSec)} / {fmtMSS(total)}</div>
    </div>
    <div className="mini-controls">
      <button aria-label="Back 15"><AIco.rewind15 /></button>
      <button className={"mini-play" + (playing ? " playing" : "")} onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>
        {playing ? <AIco.pause /> : <AIco.play />}
      </button>
      <button aria-label="Forward 15"><AIco.ff15 /></button>
    </div>
    <div className="mini-progress"><span className="fill" style={{ width: `${(currentSec/total)*100}%` }} /></div>
  </div>
);

// — soft footer —
const SoftFoot = () => (
  <footer className="softfoot">
    <div className="softfoot-inner">
      <div className="softfoot-mark">
        Heelar <em>Creating change within.</em>
      </div>
      <div className="softfoot-links">
        <a>For listeners</a><a>For practitioners</a><a>Heelar+</a><a>Bazaar</a><a>The journal</a>
      </div>
    </div>
  </footer>
);

// ════════════════════════════════════════════════════════════
//  PAGE
//  state: "free-rest" | "free-playing" | "plus"
//  viewport: "mobile" | "desktop"
// ════════════════════════════════════════════════════════════
// media failed to load — only the player area shows it; the page around it stays
const MediaFail = () => (
  <section className="media-fail">
    <span className="media-fail-ico"><AIco.wave /></span>
    <h2 className="media-fail-h">This isn’t loading right now</h2>
    <p className="media-fail-sub">The audio didn’t come through — it’s on our side, not yours. Take a breath and try again in a moment.</p>
    <button className="media-fail-retry"><AIco.retry />Try again</button>
  </section>
);

const AudioPage = ({ state = "free-rest", viewport = "desktop" }) => {
  const isMobile = viewport === "mobile";
  const [playing, setPlaying] = useAS(state === "free-playing");
  const [currentSec, setCurrentSec] = useAS(state === "free-playing" ? 327 : 0);
  const [saved, setSaved] = useAS(false);
  const [appreciated, setAppreciated] = useAS(false);

  // simulate live playing for the playing-state demo
  useAE(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setCurrentSec((c) => Math.min(AUDIO.durationSec, c + 1));
    }, 1000);
    return () => clearInterval(t);
  }, [playing]);

  const showMini = state === "free-playing" || (playing && state !== "plus");

  const hostCls = "audio-host " + (isMobile ? "is-mobile" : "is-desktop") + " state-" + state;

  return (
    <div className={hostCls}>
      <div className="page">
        <Chrome tier={state === "plus" ? "plus" : "free"} />
        <div className="shell">
          <div className="surface">
            {state === "fail" ? <MediaFail /> : <>
            <Hero state={state === "plus" ? "plus" : "free"} playing={playing} setPlaying={setPlaying} />
            <PlayerStrip
              state={state === "plus" ? "plus" : "free"}
              playing={playing} setPlaying={setPlaying}
              currentSec={currentSec} setCurrentSec={setCurrentSec}
            />
            </>}
            <ReactRow
              saved={saved} setSaved={setSaved}
              appreciated={appreciated} setAppreciated={setAppreciated}
              downloadsAllowed={state !== "plus"}
            />
            <Channel />
          </div>
        </div>
        <KeepGoing />
        <Bridge />
      </div>
      {showMini && (
        <MiniPlayer
          playing={playing} setPlaying={setPlaying}
          currentSec={currentSec} total={AUDIO.durationSec}
        />
      )}
    </div>
  );
};

window.AudioPage = AudioPage;
