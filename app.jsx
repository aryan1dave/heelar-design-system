/* Practitioner profile — Studio direction, 4 sub-variations */

const SAMPLE = {
  name: "Gaurav Harchwani",
  pronouns: "he/him",
  modalities: "Sound Healing · Nervous-System Work",
  location: "Ubud, Bali",
  rating: 4.9,
  reviewCount: 127,
  followers: 842,
  sessions: 3,
  tagline: "Sound healing and nervous-system work for the modern human.",
  portrait: "assets/portrait-3.jpg",
};

const TILES = [
  { cls: "a", img: "assets/tile-1.jpg", t: "Sunset sound bath", m: "45 min · Session" },
  { cls: "b", img: "assets/tile-2.jpg", t: "Republic of breath", m: "Photo essay" },
  { cls: "c", quote: { text: "Stillness is not the absence of sound — it's the presence of yourself.", attr: "From a session note, March" } },
  { cls: "d", img: "assets/tile-4.jpg", t: "Morning practice", m: "Audio · 12 min" },
  { cls: "e", img: "assets/tile-5.jpg", t: "Singing-bowl gathering", m: "Workshop · Apr 28" },
  { cls: "f", img: "assets/tile-6.jpg", t: "Notes on coherence", m: "Article" },
  { cls: "g", img: "assets/tile-3.jpg", t: "Studio", m: "Photo" },
];

const StarSVG = ({ size = 12, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path fill={color} d="M12 2 L13.6 9.4 L21 11 L13.6 12.6 L12 20 L10.4 12.6 L3 11 L10.4 9.4 Z" />
  </svg>
);

const Filled = ({ d, size = 14, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d={d} /></svg>
);

const ICON = {
  pin: "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z",
  star: "M12 2 L13.6 9.4 L21 11 L13.6 12.6 L12 20 L10.4 12.6 L3 11 L10.4 9.4 Z",
  send: "M2 21l21-9L2 3v7l15 2-15 2z",
};

const CTAs = () => (
  <div className="ctas">
    <button className="btnP">Book a session</button>
    <button className="btnO">Follow</button>
    <button className="btnG"><Filled d={ICON.send} size={13} /> Message</button>
  </div>
);

const HeelarStar = ({ size = 16, color = "var(--royale-green)" }) => (
  <svg width={size} height={size} viewBox="140 5 16 16" aria-hidden="true">
    <path fill={color} d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z" />
  </svg>
);

const Crest = ({ left = "Practitioner", right }) => (
  <div className="crest">
    <span className="star"><HeelarStar size={14} /></span>
    <span>{left}</span>
    {right && <><span className="dot" /><span>{right}</span></>}
  </div>
);

/* ── Variation A: Classic ── */
const StudioAStats = ({ d, kind }) => {
  if (kind === "quiet") {
    return (
      <div className="meta">
        <div className="col"><Filled d={ICON.star} size={11} color="#F9A333" /> <span className="n">{d.rating}</span><span className="l">· {d.reviewCount} reviews</span></div>
        <div className="div" />
        <div className="col"><span className="n">{d.followers}</span><span className="l">followers</span></div>
        <div className="div" />
        <div className="col"><span className="n">{d.sessions}</span><span className="l">sessions</span></div>
      </div>
    );
  }
  if (kind === "chips") {
    return (
      <div className="meta">
        <div className="col"><Filled d={ICON.star} size={12} color="#F9A333" /> <span className="n">{d.rating}</span><span className="l">{d.reviewCount} reviews</span></div>
        <div className="col"><span className="n">{d.followers}</span><span className="l">followers</span></div>
        <div className="col"><span className="n">{d.sessions}</span><span className="l">sessions</span></div>
      </div>
    );
  }
  if (kind === "receipt") {
    return (
      <div className="meta">
        <div className="row"><span>Rating</span><strong><span className="star">★</span> {d.rating.toFixed(1)} <span style={{color:'var(--sand-500)'}}>({d.reviewCount})</span></strong></div>
        <div className="row"><span>Followers</span><strong>{d.followers.toLocaleString()}</strong></div>
        <div className="row"><span>Sessions</span><strong>{d.sessions.toString().padStart(2,'0')}</strong></div>
      </div>
    );
  }
  // default: classic
  return (
    <div className="meta">
      <div className="col"><span className="n"><Filled d={ICON.star} size={13} color="#F9A333" /> {d.rating}</span><span className="l">{d.reviewCount} REVIEWS</span></div>
      <div className="div" />
      <div className="col"><span className="n">{d.followers}</span><span className="l">FOLLOWERS</span></div>
      <div className="div" />
      <div className="col"><span className="n">{d.sessions}</span><span className="l">SESSIONS</span></div>
    </div>
  );
};

const StudioA = ({ d, statsVariant, layout }) => {
  if (layout === "side") {
    return (
      <header className="studio s-a a-side">
        <div className="sideGrid">
          <div className="portraitWrap">
            <span className="ring2" />
            <span className="ring" />
            <div className="portrait"><img src={d.portrait} alt={d.name} /></div>
            <span className="availDot" title="Available" />
          </div>
          <div className="content">
            <Crest left="Practitioner" right={d.location} />
            <h1 className="name">Gaurav <strong>Harchwani</strong><span className="pronouns">{d.pronouns}</span></h1>
            <div className="modalities">{d.modalities}</div>
            <p className="tagline">"{d.tagline}"</p>
            <StudioAStats d={d} kind={statsVariant} />
            <CTAs />
          </div>
        </div>
      </header>
    );
  }
  return (
    <header className={`studio s-a a-${statsVariant}`}>
      <div className="portraitWrap">
        <span className="ring2" />
        <span className="ring" />
        <div className="portrait"><img src={d.portrait} alt={d.name} /></div>
        <span className="availDot" title="Available" />
      </div>
      <Crest left="Practitioner" right={d.location} />
      <h1 className="name">Gaurav <strong>Harchwani</strong><span className="pronouns">{d.pronouns}</span></h1>
      <div className="modalities">{d.modalities}</div>
      <p className="tagline">"{d.tagline}"</p>
      <StudioAStats d={d} kind={statsVariant} />
      <CTAs />
    </header>
  );
};

/* ── Variation B: Polaroid ── */
const StudioB = ({ d }) => (
  <header className="studio s-b">
    <Crest left="Practitioner" right={d.location} />
    <div className="portraitWrap">
      <div className="portrait" data-month="April"><img src={d.portrait} alt={d.name} /></div>
      <span className="availDot" title="Available" />
    </div>
    <h1 className="name">Gaurav <em>Harchwani</em><span className="pronouns">{d.pronouns}</span></h1>
    <div className="modalities">{d.modalities}</div>
    <p className="tagline">"{d.tagline}"</p>
    <div className="meta">
      <span className="item star"><Filled d={ICON.star} size={13} color="#F9A333" /> <strong>{d.rating}</strong> ({d.reviewCount})</span>
      <span className="item"><strong>{d.followers}</strong> followers</span>
      <span className="item"><strong>{d.sessions}</strong> sessions</span>
    </div>
    <CTAs />
  </header>
);

/* ── Variation C: Halo (breathing) ── */
const StudioC = ({ d }) => (
  <header className="studio s-c">
    <div className="portraitWrap">
      <span className="halo" />
      <span className="ring" />
      <div className="portrait"><img src={d.portrait} alt={d.name} /></div>
      <span className="availDot" title="Available" />
    </div>
    <Crest left="Practitioner" right={d.location} />
    <h1 className="name">Gaurav <strong>Harchwani</strong><span className="pronouns">{d.pronouns}</span></h1>
    <div className="modalities">{d.modalities}</div>
    <p className="tagline">"{d.tagline}"</p>
    <div className="meta">
      <span className="pill"><Filled d={ICON.star} size={12} color="#F9A333" /> <strong>{d.rating}</strong> · {d.reviewCount} reviews</span>
      <span className="pill"><strong>{d.followers}</strong> followers</span>
      <span className="pill"><strong>{d.sessions}</strong> sessions</span>
      <span className="pill"><Filled d={ICON.pin} size={12} color="var(--ink-700)" /> {d.location}</span>
    </div>
    <CTAs />
  </header>
);

/* ── Variation D: Plaque ── */
const StudioD = ({ d }) => (
  <header className="studio s-d">
    <div className="portraitWrap">
      <span className="ring" />
      <div className="portrait"><img src={d.portrait} alt={d.name} /></div>
      <span className="availDot" title="Available" />
    </div>
    <Crest left="Heelar Practitioner" />
    <div className="plaque">
      <h1 className="name">Gaurav Harchwani<span className="pronouns">{d.pronouns}</span></h1>
      <div className="modalities">Sound Healing · Nervous-System Work</div>
    </div>
    <p className="tagline">"{d.tagline}"</p>
    <div className="meta">
      <span className="item star"><Filled d={ICON.star} size={12} color="#F9A333" /> <strong>{d.rating}</strong> ({d.reviewCount} reviews)</span>
      <span className="sep" />
      <span className="item"><strong>{d.followers}</strong> followers</span>
      <span className="sep" />
      <span className="item"><strong>{d.sessions}</strong> sessions</span>
      <span className="sep" />
      <span className="item">{d.location}</span>
    </div>
    <CTAs />
  </header>
);

/* ── Tabs + bento grid below ── */
const TabsAndGrid = () => {
  const [tab, setTab] = React.useState("grid");
  const [filter, setFilter] = React.useState("All");
  return (
    <>
      <div className="tabBar" role="tablist">
        {["grid", "offerings", "about"].map((t) => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      <div className="filters">
        {["All", "Sessions", "Photos", "Quotes", "Audio"].map((f) => (
          <button key={f} className={`pill ${filter === f ? "on" : ""}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="bento">
        {TILES.map((t, i) => (
          t.quote ? (
            <div key={i} className={`tile quote ${t.cls}`}>
              <div>"{t.quote.text}"</div>
              <div className="attr">— {t.quote.attr}</div>
            </div>
          ) : (
            <div key={i} className={`tile ${t.cls}`}>
              <img src={t.img} alt={t.t} />
              <div className="ov"><div className="t">{t.t}</div><div className="m">{t.m}</div></div>
            </div>
          )
        ))}
      </div>
    </>
  );
};

const TopNav = () => (
  <nav className="appNav">
    <div className="logo">Heelar<span className="star">✦</span></div>
    <div className="links"><a>For You</a><a>Content</a><a>Discover</a><a>Bazaar</a></div>
    <div className="right">
      <button className="iconBtn" title="Search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
      </button>
      <button className="iconBtn" title="Notifications">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2h16z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>
      </button>
      <div className="me">G</div>
    </div>
  </nav>
);

const VARIANT_INFO = {
  a: { label: "Studio · A · Classic", desc: "Round portrait centred, double-ring suggestion, stats on a thin rule. The clean baseline." },
  b: { label: "Studio · B · Polaroid", desc: "A signed Polaroid: 'Ubud, April — Heelar'. Italic Lora accent on the surname. Personal, archival, hand-made." },
  c: { label: "Studio · C · Halo", desc: "Soft green-mist halo breathing at 0.1 Hz behind the portrait. Stats become quiet pills." },
  d: { label: "Studio · D · Plaque", desc: "A gallery wall plaque. Engraved feel, modalities in tracked-out caps. Most ceremonial." },
};

const App = () => {
  const [tw, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "studioVariant": "a",
    "aStats": "classic",
    "aLayout": "side"
  }/*EDITMODE-END*/);

  const Header = { a: StudioA, b: StudioB, c: StudioC, d: StudioD }[tw.studioVariant];
  const info = VARIANT_INFO[tw.studioVariant];
  const A_STATS_INFO = {
    classic: "Original — values stacked above tracked-out caps, on a thin rule.",
    quiet: "Inline single line. Values bold, labels lowercase. Most restrained.",
    chips: "Soft cream pills. Conversational — closer to a marketplace listing.",
    receipt: "Monospace ledger. Three rows, dotted dividers. Tactile and editorial.",
  };

  return (
    <>
      <TopNav />
      <div className="page">
        <div className="varNote">
          <span className="pill"><StarSVG size={10} color="var(--royale-green)" /> {info.label}</span>
          <span className="desc">{info.desc}</span>
        </div>
        <div className="backRow"><button className="backLink">← Back to discover</button></div>
        <Header d={SAMPLE} statsVariant={tw.aStats} layout={tw.aLayout} />
        <TabsAndGrid />
      </div>

      <TweaksPanel title="Tweaks" defaultOpen={true}>
        <TweakSection title="Studio variation">
          <TweakRadio
            value={tw.studioVariant}
            onChange={(v) => setTweak("studioVariant", v)}
            options={[
              { value: "a", label: "A · Classic" },
              { value: "b", label: "B · Polaroid" },
              { value: "c", label: "C · Halo" },
              { value: "d", label: "D · Plaque" },
            ]}
          />
        </TweakSection>
        {tw.studioVariant === "a" && (
          <>
            <TweakSection title="A · Layout">
              <TweakRadio
                value={tw.aLayout}
                onChange={(v) => setTweak("aLayout", v)}
                options={[
                  { value: "center", label: "Centered" },
                  { value: "side", label: "Side-by-side" },
                ]}
              />
            </TweakSection>
            <TweakSection title="A · Stats block" subtitle={A_STATS_INFO[tw.aStats]}>
              <TweakRadio
                value={tw.aStats}
                onChange={(v) => setTweak("aStats", v)}
                options={[
                  { value: "classic", label: "1 · Classic" },
                  { value: "quiet", label: "2 · Quiet" },
                  { value: "chips", label: "3 · Chips" },
                  { value: "receipt", label: "4 · Receipt" },
                ]}
              />
            </TweakSection>
          </>
        )}
      </TweaksPanel>
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
