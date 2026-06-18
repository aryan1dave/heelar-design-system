const HeelarStarSm = ({ size = 14, color = "var(--royale-green)" }) => (
  <svg width={size} height={size} viewBox="140 5 16 16" aria-hidden="true">
    <path fill={color} d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z" />
  </svg>
);

const ICO = {
  play: "M8 5v14l11-7z",
  headphones: "M3 18v-6a9 9 0 0118 0v6m-3 0v-4a3 3 0 116 0v4a3 3 0 01-6 0zm-12 0v-4a3 3 0 116 0v4a3 3 0 01-6 0z",
  doc: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6",
  clock: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  arrow: "M5 12h14M13 5l7 7-7 7",
};

const Ico = ({ d, size = 14, color = "currentColor", sw = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

/* ── Top-of-page nav ── */
const PageHeader = ({ active }) => (
  <>
    <button className="po-back" onClick={() => history.back()}><Ico d="M19 12H5M12 19l-7-7 7-7" size={14} /> Back to profile</button>
    <nav className="po-pageNav">
      <a href="Practitioner Profile Header.html" className={active === "grid" ? "active" : ""}>Grid</a>
      <a href="Offerings.html" className={active === "offerings" ? "active" : ""}>Offerings</a>
      <a href="About.html" className={active === "about" ? "active" : ""}>About</a>
    </nav>
  </>
);

/* ════════════════════════════════════════════════════
   OFFERINGS — Practice Map
   ════════════════════════════════════════════════════ */

const HERO_SESSION = {
  title: "Sunset Sound Bath",
  duration: "75 min",
  format: "1:1 · Video call",
  rating: 4.92, reviews: 89,
  price: 85,
  next: "Thu 24 Apr · 18:30",
  img: "assets/tile-1.jpg",
  note: "If you've never done sound healing, start here. We'll work with the bowls slowly — there's nothing to do, nothing to perform. Most people leave their first session having forgotten their phone for an hour. That's the point.",
};

const PATHWAYS = [
  {
    cover: "assets/tile-5.jpg",
    duration: "30 days",
    num: "Pathway one",
    title: "First steps",
    sub: "If this is new to you",
    desc: "A gentle four-week arc to introduce your nervous system to sound and stillness. Designed for people new to healing work.",
    items: [
      { ico: ICO.play, t: "1 introductory session (75 min)" },
      { ico: ICO.headphones, t: "4 guided audios (10–20 min)" },
      { ico: ICO.doc, t: "Reading: 'Notes on coherence'" },
      { ico: ICO.play, t: "1 follow-up integration call" },
    ],
    price: 145,
    priceNote: "save £40",
  },
  {
    cover: "assets/tile-6.jpg",
    duration: "60 days",
    num: "Pathway two",
    title: "For sleep",
    sub: "When the body forgets how to rest",
    desc: "Eight weeks of evening practices, 1:1 sessions, and somatic work for those caught in chronic dysregulation. Best after pathway one or with prior experience.",
    items: [
      { ico: ICO.play, t: "3 1:1 sessions (75 min each)" },
      { ico: ICO.headphones, t: "8 evening sound baths" },
      { ico: ICO.headphones, t: "Body-scan series (8 audios)" },
      { ico: ICO.doc, t: "Sleep journal prompts" },
    ],
    price: 320,
    priceNote: "save £85",
  },
  {
    cover: "assets/tile-2.jpg",
    duration: "90 days",
    num: "Pathway three",
    title: "Going deeper",
    sub: "For practitioners and the practiced",
    desc: "Twelve weeks of advanced work — extended sessions, somatic experiencing principles, and a small group circle for those committed to the inner path.",
    items: [
      { ico: ICO.play, t: "6 deep sessions (90 min)" },
      { ico: ICO.clock, t: "Weekly group circle (8 weeks)" },
      { ico: ICO.headphones, t: "Advanced practice library" },
      { ico: ICO.doc, t: "Lineage readings + reflections" },
    ],
    price: 680,
    priceNote: "save £120",
  },
];

const LIBRARY = [
  { type: "Session", title: "Morning attunement", meta: "45 min · 1:1 · From £55", img: "assets/tile-4.jpg", price: 55, badge: null },
  { type: "Audio", title: "Body-scan for sleep", meta: "20 min · Audio", img: "assets/tile-2.jpg", price: 0, badge: "Free" },
  { type: "Workshop", title: "Singing-bowl gathering", meta: "Apr 28 · Group of 12", img: "assets/tile-5.jpg", price: 35, badge: null },
  { type: "Article", title: "Notes on coherence", meta: "8 min read", img: "assets/tile-6.jpg", price: 0, badge: "Free" },
];

const OfferingsPage = () => (
  <div className="po-page po-offerings">
    <PageHeader active="offerings" />

    <div className="po-varNote"><HeelarStarSm size={11} /> Offerings · Practice Map · Curated journeys, not a flat catalog</div>

    <div className="po-hero">
      <div className="img">
        <img src={HERO_SESSION.img} alt={HERO_SESSION.title} />
        <div className="corner"><HeelarStarSm size={10} color="white" /> Start here</div>
      </div>
      <div className="body">
        <div className="recommend"><HeelarStarSm size={12} /> Gaurav recommends starting with this</div>
        <h1>{HERO_SESSION.title}</h1>
        <div className="meta">
          <span>★ <strong>{HERO_SESSION.rating}</strong> ({HERO_SESSION.reviews} reviews)</span>
          <span className="dot" />
          <span>{HERO_SESSION.duration}</span>
          <span className="dot" />
          <span>{HERO_SESSION.format}</span>
        </div>
        <p className="note">"{HERO_SESSION.note}"<span className="sig">— G.</span></p>
        <div className="priceRow">
          <div>
            <div className="price">£{HERO_SESSION.price}<small>/ session</small></div>
            <div className="nextSlot">Next: {HERO_SESSION.next}</div>
          </div>
          <button className="bookBtn">Book this session →</button>
        </div>
      </div>
    </div>

    <section className="po-section">
      <div className="sectionHead">
        <h2>Curated <em>pathways</em></h2>
        <p className="lede">Three shaped journeys — each pairs sessions, audios, and reading to meet you where you are.</p>
      </div>
      <div className="po-pathways">
        {PATHWAYS.map((p, i) => (
          <div className="po-pathway" key={i}>
            <div className="cover">
              <img src={p.cover} alt={p.title} />
              <div className="duration">{p.duration}</div>
              <div className="num">{p.num}</div>
            </div>
            <div className="body">
              <h3>{p.title}</h3>
              <div className="sub">{p.sub}</div>
              <p className="desc">{p.desc}</p>
              <div className="includes">
                <div className="label">Includes</div>
                <ul>
                  {p.items.map((it, j) => (
                    <li key={j}><span className="ico"><Ico d={it.ico} size={11} sw={2} /></span>{it.t}</li>
                  ))}
                </ul>
              </div>
              <div className="footer">
                <div className="price">£{p.price} <small>· {p.priceNote}</small></div>
                <span className="start">Begin <Ico d={ICO.arrow} size={12} /></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="po-section po-library">
      <div className="sectionHead">
        <h2>Full <em>library</em></h2>
        <p className="lede">Every session, audio, and piece of writing — browse freely.</p>
      </div>
      <div className="libFilters">
        {["All", "Sessions", "Audios", "Workshops", "Articles", "Free"].map((f, i) => (
          <button key={f} className={`pill ${i === 0 ? "on" : ""}`}>{f}</button>
        ))}
      </div>
      <div className="libGrid">
        {LIBRARY.map((l, i) => (
          <div className="po-libCard" key={i}>
            <div className="img">
              <img src={l.img} alt={l.title} />
              {l.badge && <span className="badge">{l.badge}</span>}
            </div>
            <div className="body">
              <div className="type">{l.type}</div>
              <h4>{l.title}</h4>
              <div className="meta">{l.meta}</div>
            </div>
            <div className="price">
              {l.price > 0 ? <><span className="v">£{l.price}</span><span className="l">from</span></> : <span className="v" style={{ color: 'var(--accent-green)' }}>Free</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

/* ════════════════════════════════════════════════════
   ABOUT — Letter
   ════════════════════════════════════════════════════ */

const HIGHLIGHTS = [
  { v: "9", l: "Years practicing" },
  { v: "1,200+", l: "Sessions held" },
  { v: "4.9", l: "Average rating", italic: true },
  { v: "Bali", l: "Currently based" },
];

const LINEAGE = [
  { year: "2016", what: "Sound healing apprenticeship, Rishikesh", who: "with Anant Kumar" },
  { year: "2018", what: "Somatic Experiencing, level 1–2", who: "SE International" },
  { year: "2020", what: "Polyvagal & nervous-system regulation", who: "Deb Dana intensive" },
  { year: "2022", what: "Tibetan singing-bowl lineage transmission", who: "Lama Tenzin, Kathmandu" },
  { year: "2024", what: "Now teaching practitioner trainings", who: "Ubud, Bali" },
];

const AboutPage = () => (
  <div className="po-page">
    <PageHeader active="about" />

    <div className="po-varNote"><HeelarStarSm size={11} /> About · The Letter · Personal, written in their own voice</div>

    <div className="po-about">
      <div className="letterHead">
        <div className="portrait"><img src="assets/portrait-3.jpg" alt="Gaurav" /></div>
        <div className="crest"><HeelarStarSm size={12} /> A note from the practitioner</div>
        <h1>I'm <em>Gaurav</em>.</h1>
        <div className="dateline">Ubud, April 2025</div>
      </div>

      <div className="letter">
        <p className="salute">If you've found your way here, you're probably looking for something — even if you haven't named it yet.</p>

        <p>For most people who reach out, the body has been carrying a low hum of stress for so long it doesn't notice anymore. The shoulders held. The breath shallow. Sleep that doesn't quite restore. Years of <span className="accent">trying to think your way out</span> of it.</p>

        <p>Sound work meets the body where it actually is. Not where the mind says it should be.</p>

        <p>I came to this practice almost by accident — a difficult year, a singing bowl borrowed from a friend, an hour on the floor. Whatever happened in that hour is what I've been studying ever since. I trained in Rishikesh, then in Kathmandu with a Tibetan lineage, and folded in somatic experiencing and polyvagal theory along the way because the science matters as much as the felt sense.</p>

        <div className="pullquote">
          <span className="mark">"</span>
          <blockquote>Stillness is not the absence of sound — it's the presence of yourself, finally arriving.</blockquote>
          <div className="attr">— from a session note, March 2025</div>
        </div>

        <p>What a session looks like, in practice: you arrive, we talk for ten minutes, then you lie down. I work with seven Himalayan bowls and occasional vocal tones. You don't need to do anything. You don't need to "achieve" relaxation. Most people drift between sleep and a kind of soft awake. We close with five minutes of silence and a brief integration.</p>

        <p>I see clients <span className="accent">1:1, in person in Ubud, and over video calls</span> for those abroad. I run a small group circle on Sundays. Once a year I host a longer retreat in the rice fields north of town.</p>

        <p>If you're new to this, the gentlest doorway is the <span className="accent">Sunset Sound Bath</span> — 75 minutes, nothing to prepare. If you're returning to deeper work, I'd point you to <span className="accent">Pathway Two</span>.</p>

        <p>Either way — write to me. I read every message myself.</p>

        <div className="signature">
          With care,
          <span className="name">Gaurav</span>
        </div>
      </div>

      <div className="po-highlights">
        {HIGHLIGHTS.map((h, i) => (
          <div className="h-item" key={i}>
            <div className="v">{h.italic ? <em>{h.v}</em> : h.v}</div>
            <div className="l">{h.l}</div>
          </div>
        ))}
      </div>

      <div className="po-lineage">
        <h2>Training & <em>lineage</em></h2>
        {LINEAGE.map((row, i) => (
          <div className="row" key={i}>
            <span className="year">{row.year}</span>
            <span className="what">{row.what}</span>
            <span className="who">{row.who}</span>
          </div>
        ))}
      </div>

      <div className="po-letterFooter">
        <h3>Want to <em>begin</em>?</h3>
        <p>Book a first session, or send a message — whichever feels easier.</p>
        <div className="ctaRow">
          <button className="ctaP">Book Sunset Sound Bath</button>
          <button className="ctaO">Send a message</button>
        </div>
        <div className="links">
          <a>heelar.com/gaurav</a>
          <a>@gaurav.sound</a>
          <a>youtube</a>
        </div>
      </div>
    </div>
  </div>
);

window.OfferingsPage = OfferingsPage;
window.AboutPage = AboutPage;
