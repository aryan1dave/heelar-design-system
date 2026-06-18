/* eslint-disable */
/**
 * Heelar — Pre-launch page sections.
 * Single JSX file so the brand voice stays consistent across all sections.
 * Copy is verbatim from the production components in /uploads.
 */

const { useState, useEffect, useRef } = React;

/* ═══════════════════════════════════════════════════════
   Icons — small, hand-drawn, 1.4–1.6 stroke
   ═══════════════════════════════════════════════════════ */
const ArrowRight = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14" {...p}>
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);
const ArrowTR = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="13" height="13"><path d="M7 17L17 7M7 7h10v10" /></svg>
);
const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
);
const Pin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);
const PlayTri = () => <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>;

const HeartGlyph = () => (
  <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.5-9.2C0.7 8 2.3 4 6 4c2 0 3.3 1 4.5 2.3l1.5 1.6 1.5-1.6C14.7 5 16 4 18 4c3.7 0 5.3 4 3.5 7.8C19 16.5 12 21 12 21z" /></svg>
);
const BodyGlyph = () => (
  <svg viewBox="0 0 24 24"><circle cx="12" cy="4.5" r="2.2"/><path d="M12 7c-2.5 0-4 1.5-4 3.5V14h2v6.5h4V14h2v-3.5C16 8.5 14.5 7 12 7z"/></svg>
);
const MindGlyph = () => (
  <svg viewBox="0 0 24 24"><path d="M9 3c-3 0-5 2.2-5 5 0 1 .3 2 .8 2.8C3.7 11.5 3 12.7 3 14c0 2.3 1.9 4 4.5 4H8v3l3-2.5h3c2.8 0 5-2.2 5-5 0-1-.3-2-.8-2.8C18.3 9.5 19 8.3 19 7c0-2.3-1.9-4-4.5-4H14"/></svg>
);
const SoulGlyph = () => (
  <svg viewBox="0 0 24 24"><path d="M12 2.5c0 2 .5 5.5 2 7.5 1.5 2 4 2.5 6 2.5-2 0-4.5.5-6 2.5-1.5 2-2 5.5-2 7.5 0-2-.5-5.5-2-7.5-1.5-2-4-2.5-6-2.5 2 0 4.5-.5 6-2.5 1.5-2 2-5.5 2-7.5z"/></svg>
);

/* ═══════════════════════════════════════════════════════
   TOP — announcement banner + nav
   ═══════════════════════════════════════════════════════ */
const TopChrome = () => (
  <>
    <div className="top-banner">
      <span className="breathing-dot" />
      <span>Launching <em>Spring 2026</em></span>
      <span style={{ opacity: 0.45 }}>·</span>
      <a href="#waitlist">Join the waitlist <span style={{ marginLeft: 4 }}>→</span></a>
    </div>
    <nav className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-logo">
          <img src="assets/heelar-wordmark.svg" alt="Heelar" />
        </a>
        <div className="nav-links">
          <a href="#about">Heelar</a>
          <a href="#practitioners">Profiles</a>
          <a href="#for-practitioners">For practitioners</a>
          <a href="#healers-intro">Cohort</a>
          <a href="#waitlist" className="nav-cta">Join the waitlist</a>
        </div>
      </div>
    </nav>
  </>
);

/* ═══════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════ */
const Hero = ({ heroVariant }) => {
  const headline = heroVariant === 'within'
    ? <>Creating change <em>within.</em></>
    : heroVariant === 'home'
      ? <>A home for the <em>inner work.</em></>
      : <>Healing, <em>held</em> in good hands.</>;

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-text">
          <div className="hero-badge">
            <span className="pulse" />
            Launching Spring 2026 · Waitlist open
          </div>
          <h1 className="h-display">{headline}</h1>
          <p className="hero-sub">
            A platform for healing practitioners and the people they guide.
            Sessions, courses, circles, and journals — built with the
            practitioners who guide this work.
          </p>
          <div className="hero-cta-row">
            <button type="button" className="btn-primary">
              Join the waitlist <ArrowRight className="arrow" />
            </button>
            <a href="#for-practitioners" className="btn-ghost">
              I'm a practitioner <ArrowRight />
            </a>
          </div>
          <div className="hero-stats">
            <span>Founding practitioners across 12 modalities</span>
            <span className="dot" />
            <span>Online &amp; in-person</span>
            <span className="dot" />
            <span>Set your own pricing</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="corner-star" />
          <image-slot
            id="hero-photo"
            shape="rect"
            placeholder="Hero photograph · golden-hour, warm, breath-fogged"
          ></image-slot>
          <div className="hero-visual-caption">
            "Stillness was always there. We just stop long enough to notice."
            <span className="who">Aaron Quinn · Founding cohort · Ubud</span>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════
   PILLARS STRIP
   ═══════════════════════════════════════════════════════ */
const PILLARS = [
  { name: 'Heart', line: 'love, grief, intimacy', Glyph: HeartGlyph },
  { name: 'Body',  line: 'breath, movement, rest', Glyph: BodyGlyph },
  { name: 'Mind',  line: 'clarity, focus, calm',  Glyph: MindGlyph },
  { name: 'Soul',  line: 'meaning, presence, awe', Glyph: SoulGlyph },
];

const PillarsStrip = () => (
  <section className="pillars-strip">
    <div className="pillars-strip-inner">
      <div className="pillars-eyebrow">Heart · Body · Mind · Soul</div>
      <p className="pillars-tag">
        Four dimensions of one life. The work meets you <em>wherever you are.</em>
      </p>
      <div className="pillars-row">
        {PILLARS.map(({ name, line, Glyph }) => (
          <div key={name} className="pillar">
            <div className="pillar-icon"><Glyph /></div>
            <div className="pillar-name">{name}</div>
            <div className="pillar-line">{line}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   TRUST STRIP
   ═══════════════════════════════════════════════════════ */
const TrustStrip = () => (
  <section className="trust">
    <div className="container trust-inner">
      <div className="trust-eyebrow">By design</div>
      <div className="trust-grid">
        <div className="trust-stat"><div className="val">200+</div><div className="lbl">Healing modalities</div></div>
        <div className="trust-stat"><div className="val">100%</div><div className="lbl">Vetted practitioners</div></div>
        <div className="trust-stat"><div className="val">1:1</div><div className="lbl">Private sessions</div></div>
        <div className="trust-stat"><div className="val">24/7</div><div className="lbl">Global access</div></div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   ABOUT — scrolling text + sticky phone
   ═══════════════════════════════════════════════════════ */
const SCENES = [
  {
    num: '01', name: 'Practitioners',
    title: <>Find someone whose work feels like <em>yours.</em></>,
    desc: "Profiles built like rooms — sessions, free content, workshops, photographs, the way they actually speak. You'll know who someone is before you book.",
    points: [
      'Real bios, real credentials, real availability',
      'Sample free content before you commit',
      "1:1, group, online, in-person — practitioner's call",
    ],
  },
  {
    num: '02', name: 'Discover',
    title: <>A feed shaped by your <em>journey.</em></>,
    desc: "Sessions, audio, courses, workshops — surfaced by modality, by pillar, and by the work you've been doing. Less an algorithm. More a compass.",
    points: [
      'Filtered by Heart, Body, Mind, Soul',
      'Mix of sessions, audio, courses & workshops',
      'No engagement metrics — just what serves you',
    ],
  },
  {
    num: '03', name: 'Practice',
    title: <>Courses you can do with your eyes <em>closed.</em></>,
    desc: 'Guided practices, breathing exercises, audio meditations, reflection prompts that write to your journal. Designed for the hour you actually have.',
    points: [
      'Audio-first: practice with eyes closed',
      'Live sessions woven into self-paced lessons',
      'Picks up where you left off, on any device',
    ],
  },
  {
    num: '04', name: 'Journal',
    title: <>A quiet record of <em>the work.</em></>,
    desc: 'Notes from sessions, prompts from courses, your own reflections. Tagged by practitioner and modality, so patterns surface on their own time.',
    points: [
      'Sessions, prompts, and free-form entries in one place',
      'Tagged by practitioner, modality, and pillar',
      'End-to-end encrypted — only you can read it',
    ],
  },
];

const PhoneStatusBar = ({ light, time = '9:41' }) => (
  <div className={`phone-statusbar ${light ? 'light' : ''}`}>
    <span>{time}</span>
    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center', fontSize: 11 }}>● ◐ ▮▮</span>
  </div>
);

const PhoneScene1 = () => (
  <div className="phone-scene ps-profile active" data-i="0">
    <PhoneStatusBar />
    <div className="top-row"><span>‹ Back</span><span>···</span></div>
    <div className="cover">
      <div className="avatar">A</div>
      <div className="stat-row">
        <div className="s"><strong>140</strong><span>SESSIONS</span></div>
        <div className="s"><strong>4.9</strong><span>RATING</span></div>
        <div className="s"><strong>2.4k</strong><span>FOLLOWERS</span></div>
      </div>
    </div>
    <div className="meta">
      <div className="crest">Practitioner · Ubud, Bali</div>
      <div className="name">Aaron <strong>Quinn</strong></div>
      <div className="modality">Yoga &amp; Meditation</div>
      <div className="quote">"Stillness was always there. We just stop long enough to notice."</div>
    </div>
    <div className="actions">
      <div className="primary">Book a session</div>
      <div className="ghost">Follow</div>
    </div>
    <div className="price">from <strong>£45</strong> · weekly availability</div>
  </div>
);

const PhoneScene2 = () => (
  <div className="phone-scene ps-discover" data-i="1">
    <PhoneStatusBar />
    <div className="greet-block">
      <div className="small">Saturday · 4 April</div>
      <h3>Good morning, <strong>Maya</strong></h3>
      <div className="sub">a quiet practice for today</div>
    </div>
    <div className="chips">
      <span className="chip on">For you</span>
      <span className="chip">Sessions</span>
      <span className="chip">Audio</span>
      <span className="chip">Courses</span>
    </div>
    <div className="grid">
      <div className="tile green">
        <span className="badge">Session</span>
        <div className="t">Crystal sound bath</div>
        <div className="m">with Aria · 45 min</div>
      </div>
      <div className="tile amber">
        <span className="badge">Workshop</span>
        <div className="t">Full moon ceremony</div>
        <div className="m">Apr 28 · 75 min</div>
      </div>
      <div className="tile quote">
        <div className="qm">"</div>
        <div className="qt">The wound is the place where the light enters you.</div>
        <div className="qa">— Rumi</div>
      </div>
      <div className="tile purple">
        <span className="badge">Course</span>
        <div className="t">Breathwork foundations</div>
        <div className="m">8 modules · Lia Chen</div>
      </div>
      <div className="tile breathe" style={{ gridColumn: 'span 2' }}>
        <div>
          <div className="circ" />
          <div className="bt">Pause.<br/>Breathe with me.</div>
        </div>
      </div>
    </div>
  </div>
);

const PhoneScene3 = () => (
  <div className="phone-scene ps-course" data-i="2">
    <div className="video">
      <PhoneStatusBar light />
      <div className="play"><PlayTri /></div>
    </div>
    <div className="meta-block">
      <div className="ttl">Understanding the Third Eye</div>
      <div className="by">Houda Amrani · Module 1 of 5</div>
    </div>
    <div className="progress">
      <div className="pbar"><div /></div>
      <span>40%</span>
    </div>
    <div className="mod">Module 1: Foundations</div>
    <div className="rows">
      <div className="row"><div className="check done"><Check /></div><div><div className="lt">Understanding the Third Eye</div><div className="lm">Video · 35 min</div></div></div>
      <div className="row"><div className="check done"><Check /></div><div><div className="lt">Breathwork activation</div><div className="lm">Audio · 25 min</div></div></div>
      <div className="row"><div className="check"></div><div><div className="lt">Grounding practice</div><div className="lm">Practice · 12 min</div></div></div>
      <div className="row"><div className="check"></div><div><div className="lt">Reflection prompt</div><div className="lm">Journal · 5 min</div></div></div>
    </div>
  </div>
);

const PhoneScene4 = () => (
  <div className="phone-scene ps-journal" data-i="3">
    <PhoneStatusBar />
    <div className="head">
      <div className="ttl">Journal</div>
      <div className="sub">A quiet record of the work</div>
    </div>
    <div className="stats">
      <div className="stat"><div className="v">28</div><div className="l">ENTRIES</div></div>
      <div className="stat"><div className="v">12</div><div className="l">SESSIONS</div></div>
      <div className="stat"><div className="v">21d</div><div className="l">STREAK</div></div>
    </div>
    <div className="section-l"><span>Recent</span><span>All →</span></div>
    <div className="entry">
      <div className="top"><span>Today · 8:12 AM</span><span>🌿</span></div>
      <div className="et">After the breath session</div>
      <div className="ep">Something released in my chest. Not gone — just lighter. Sat with it for ten minutes.</div>
      <div className="tags"><span className="tag">Breathwork</span><span className="tag">Aaron Q.</span></div>
    </div>
    <div className="entry">
      <div className="top"><span>Yesterday</span><span>✨</span></div>
      <div className="et">Gratitude practice</div>
      <div className="ep">The quiet morning. The course prompt about what I take for granted.</div>
    </div>
  </div>
);

const About = () => {
  const [active, setActive] = useState(0);
  const textRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = parseInt(e.target.dataset.index, 10);
            setActive(i);
          }
        });
      },
      { threshold: 0.5, rootMargin: '-25% 0px -25% 0px' }
    );
    textRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scenes = [<PhoneScene1 />, <PhoneScene2 />, <PhoneScene3 />, <PhoneScene4 />];

  return (
    <section className="about" id="about">
      <div className="about-grid">
        <div className="about-text-col">
          {SCENES.map((s, i) => (
            <div
              key={s.num}
              ref={(el) => (textRefs.current[i] = el)}
              data-index={i}
              className="about-scene-text"
            >
              <div className="inner">
                <div className="scene-num-eyebrow">
                  <span className="num">{s.num}</span>
                  <span className="name">{s.name}</span>
                </div>
                <h2>{s.title}</h2>
                <p className="desc">{s.desc}</p>
                <div className="scene-points">
                  {s.points.map((p, j) => (
                    <div key={j} className="scene-point">
                      <span className="check"><Check /></span>
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
                <a href="#waitlist" className="btn-ghost">Join the waitlist <ArrowRight /></a>
              </div>
            </div>
          ))}
        </div>

        <div className="about-phone-col">
          <div className="about-phone-stage">
            <div className="phone-frame">
              <div className="phone-screen">
                <div className="phone-island" />
                {scenes.map((s, i) => (
                  <div
                    key={i}
                    className={`phone-scene-wrap ${i === active ? 'is-active' : ''}`}
                    style={{
                      position: 'absolute', inset: 0,
                      opacity: i === active ? 1 : 0,
                      transition: 'opacity 0.55s cubic-bezier(0.22, 0.61, 0.36, 1)',
                      pointerEvents: i === active ? 'auto' : 'none',
                    }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <div className="about-dots">
              {SCENES.map((_, i) => (
                <button
                  key={i}
                  className={`about-dot ${i === active ? 'active' : ''}`}
                  onClick={() => textRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════
   PROFILE — Luna Morales editorial hero + bento
   ═══════════════════════════════════════════════════════ */
const Profile = () => (
  <section className="profile-section" id="practitioners">
    <div className="container">
      <div className="profile-header">
        <div className="eyebrow"><span className="star" /> Profiles</div>
        <h2 className="h-section">Connection, before <em>the connection.</em></h2>
        <p className="lede">
          Every Heelar profile is a room of its own — what they do, who they are,
          the work they make. You feel them before you book.
        </p>
      </div>

      <div className="profile-hero">
        <div className="profile-portrait">
          <image-slot
            id="luna-portrait"
            shape="circle"
            placeholder="Luna Morales · sound healer · Bali"
          ></image-slot>
          <div className="profile-avail" />
        </div>
        <div className="profile-info">
          <div className="crest">
            <span>Practitioner</span>
            <span className="dot" />
            <span>Bali, Indonesia</span>
          </div>
          <div className="name">
            Luna<strong> Morales</strong>
            <span className="pronoun">she/her</span>
          </div>
          <div className="modality">Sound Healing · Reiki · Crystal Bowls</div>
          <p className="tagline">
            "Sound doesn't fix you. It creates the conditions for your nervous
            system to remember it's safe."
          </p>
          <div className="profile-meta">
            <div className="profile-meta-col">
              <span className="n"><svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg> 4.9</span>
              <span className="l">89 reviews</span>
            </div>
            <span className="profile-meta-div" />
            <div className="profile-meta-col">
              <span className="n">312</span>
              <span className="l">Sessions</span>
            </div>
            <span className="profile-meta-div" />
            <div className="profile-meta-col">
              <span className="n">8</span>
              <span className="l">Years</span>
            </div>
          </div>
          <div className="profile-ctas">
            <span className="p">Book a session</span>
            <span className="o">Follow</span>
            <span className="g">
              <svg viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
              Message
            </span>
            <span className="price">from <strong>£85</strong></span>
          </div>
        </div>
      </div>

      <div className="profile-bento">
        <div className="bento">
          <img src="https://picsum.photos/seed/lunastudio42/600/400" alt="" />
          <div className="ov"><div className="m">Home studio, Bali</div></div>
        </div>
        <div className="bento">
          <img src="https://picsum.photos/seed/sbathluna/600/400" alt="" />
          <span className="badge session">Session</span>
          <div className="ov">
            <div className="t">Crystal Bowl Sound Bath</div>
            <div className="m">45 min · 1:1 · £85</div>
          </div>
        </div>
        <div className="bento span-tall">
          <img src="https://picsum.photos/seed/lunatalkmedia/600/800" alt="" />
          <span className="duration">2:14</span>
          <div className="play"><PlayTri /></div>
          <div className="ov"><div className="t">Why I fell in love with sound</div></div>
        </div>
        <div className="bento quote span-wide">
          <div className="qm">"</div>
          <div className="qt">Sound doesn't fix you. It creates the conditions for your nervous system to remember it's safe.</div>
          <div className="qa">— Luna</div>
        </div>
        <div className="bento">
          <img src="https://picsum.photos/seed/freev1luna/600/400" alt="" />
          <span className="badge free">Free</span>
          <span className="duration">8:24</span>
          <div className="play"><PlayTri /></div>
          <div className="ov"><div className="t">What is sound healing?</div></div>
        </div>
        <div className="bento">
          <img src="https://picsum.photos/seed/lunaclientroom/600/400" alt="" />
          <div className="ov"><div className="m">Setting up for a private session</div></div>
        </div>
        <div className="bento">
          <img src="https://picsum.photos/seed/freea1audio/600/400" alt="" />
          <span className="badge free">Free</span>
          <span className="duration">5:00</span>
          <div className="play"><PlayTri /></div>
          <div className="ov"><div className="t">5-minute grounding sound</div></div>
        </div>
        <div className="bento span-banner">
          <img src="https://picsum.photos/seed/fullmoonceremony/1400/400" alt="" />
          <div className="date-pill"><span className="mon">Apr</span><span className="day">28</span></div>
          <div className="ov" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
            <div>
              <div className="t">Full moon sound ceremony</div>
              <div className="m">90 min · Group · £25</div>
            </div>
            <span className="cta" style={{ background: 'var(--orange-500)', color: '#fff' }}>Register</span>
          </div>
        </div>
      </div>

      <p className="profile-fine">
        Profile content shown above is provided by the practitioner. Not independently verified by Heelar.
      </p>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   FOR PRACTITIONERS
   ═══════════════════════════════════════════════════════ */
const FP_POINTS = [
  {
    title: '85/15 revenue share',
    body: 'Weekly Stripe payouts. You keep 85% of every session, course play, and Heelar+ minute streamed.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  },
  {
    title: 'Insurance & vetting included',
    body: 'Professional liability cover for every accepted practitioner. Identity-verified profiles. The trust your clients need.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3Z"/></svg>,
  },
  {
    title: 'Your schedule, your pace',
    body: 'Set availability, take breaks, raise prices. Clients book directly from your profile, on terms you set.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  },
];

const ForPractitioners = () => (
  <section className="for-practitioners" id="for-practitioners">
    <div className="container">
      <div className="fp-grid">
        <div className="fp-text">
          <span className="fp-eyebrow">For practitioners</span>
          <h2 className="fp-title">
            A home for your practice — built by people who <em>respect the work</em>.
          </h2>
          <p className="fp-lede">
            Sessions, content, clients, community. Six revenue streams under one
            roof. Built to support your practice, not extract from it.
          </p>

          <div className="fp-points">
            {FP_POINTS.map((p) => (
              <div key={p.title} className="fp-point">
                <div className="fp-point-icon">{p.icon}</div>
                <div>
                  <div className="fp-point-title">{p.title}</div>
                  <div className="fp-point-body">{p.body}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="fp-cta-row">
            <button type="button" className="fp-cta">
              Apply to the founding cohort <ArrowRight />
            </button>
            <a href="#" className="fp-ghost-link">
              What we look for <ArrowTR />
            </a>
          </div>
        </div>

        <div className="fp-preview">
          <span className="fp-preview-label">Preview · Practitioner dashboard</span>
          <div className="fp-dash-h">
            <div className="fp-dash-h-l">
              <div className="fp-dash-av">A</div>
              <div>
                <div className="fp-dash-name">Aaron Quinn</div>
                <div className="fp-dash-role">Yoga &amp; Meditation · Ubud, Bali</div>
              </div>
            </div>
            <div className="fp-dash-h-r">
              <span className="fp-dash-pulse" />
              Live in design
            </div>
          </div>

          <div className="fp-dash-stats">
            <div className="fp-dash-stat">
              <div className="fp-dash-stat-l">This month</div>
              <div className="fp-dash-stat-v"><span className="currency">£</span><span className="placeholder" /></div>
              <div className="fp-dash-stat-h"><span className="fp-dash-pill">85%</span> Stripe weekly</div>
            </div>
            <div className="fp-dash-stat">
              <div className="fp-dash-stat-l">Sessions</div>
              <div className="fp-dash-stat-v"><span className="placeholder" /></div>
              <div className="fp-dash-stat-h">1:1 · groups · circles</div>
            </div>
            <div className="fp-dash-stat">
              <div className="fp-dash-stat-l">Heelar+ plays</div>
              <div className="fp-dash-stat-v"><span className="placeholder" /></div>
              <div className="fp-dash-stat-h">Per-minute split</div>
            </div>
          </div>

          <div className="fp-dash-list">
            <div className="fp-dash-list-h">
              <span>Content library</span>
              <span>Audio · Video · Sessions</span>
            </div>
            {[
              { t: 'Soul regression journey', m: 'Deep guided visualisation', seed: 'soulreg1', pill: 'video', price: 'Heelar+', priceCls: 'plus' },
              { t: 'Clearing away the past', m: '30-min audio meditation', seed: 'clearpast2', pill: 'audio', price: 'Heelar+', priceCls: 'plus' },
              { t: 'Crystal sound bath', m: '45 min · 1:1 · Online', seed: 'sbath33', pill: 'session', price: '£85', priceCls: '' },
              { t: 'Letting go of fears', m: 'Free introduction', seed: 'lettinggo4', pill: 'video', price: 'Free', priceCls: 'free' },
            ].map((r) => (
              <div key={r.t} className="fp-dash-row">
                <div className="fp-dash-thumb"><img src={`https://picsum.photos/seed/${r.seed}/120/120`} alt="" /></div>
                <div className="fp-dash-row-info">
                  <div className="fp-dash-row-t">{r.t}</div>
                  <div className="fp-dash-row-m">{r.m}</div>
                </div>
                <span className={`fp-dash-rpill ${r.pill}`}>{r.pill}</span>
                <span className={`fp-dash-price ${r.priceCls}`}>{r.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="fp-footnote">
        Dashboard is a design preview. Earnings depend on the practitioner's
        pricing, schedule, and content — all of which they set.
      </p>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   FOUNDING COHORT
   ═══════════════════════════════════════════════════════ */
const COHORT = [
  {
    name: 'Aaron Quinn',
    role: 'Yoga & Meditation Teacher',
    location: 'Ubud, Bali',
    modality: 'Yoga & Meditation',
    watch: '2:14',
    bio: "Aaron traded Dublin's corporate world for the mat. After two years in Rishikesh, he now helps others find the same stillness he found there.",
    chips: ['Ashtanga', 'Meditation', 'Breathwork'],
    initial: 'A',
    slotId: 'cohort-aaron',
  },
  {
    name: 'Romi Ochiwani',
    role: 'Sound Healer & Ceremonial Practitioner',
    location: 'São Paulo, Brazil',
    modality: 'Sound Healing',
    watch: '1:48',
    bio: 'Born into a lineage of Afro-Brazilian healers, Romi bridges ancestral ceremony with sound therapy. His drum circles draw seekers from across the Americas.',
    chips: ['Sound Healing', 'Ceremony', 'Ancestral'],
    initial: 'R',
    slotId: 'cohort-romi',
  },
  {
    name: 'Houda Amrani',
    role: 'Energy Healer & Sufi Breathwork Guide',
    location: 'Marrakech, Morocco',
    modality: 'Energy Healing',
    watch: '2:02',
    bio: "Houda grew up between Fez's medinas and London's therapy rooms. Her work braids Sufi breathing with somatic healing rooted in North African wisdom.",
    chips: ['Energy Healing', 'Breathwork', 'Sufi Meditation'],
    initial: 'H',
    slotId: 'cohort-houda',
  },
];

const TRUST_ITEMS = [
  { label: 'Insured by Balens', d: <path d="M12 2 4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3Z" /> },
  { label: 'Payments via Stripe Connect', d: <><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/></> },
  { label: 'Identity-verified practitioners', d: <><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M14 10h4M14 14h4"/></> },
  { label: 'GDPR-compliant', d: <><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></> },
];

const Cohort = () => (
  <section className="cohort" id="healers-intro">
    <div className="container">
      <div className="cohort-header">
        <div className="eyebrow"><span className="star" /> Founding cohort</div>
        <h2 className="h-section">The people building Heelar with us, in their <em>own words.</em></h2>
        <p className="lede">
          A first cohort of practitioners shaping the platform from the inside —
          three of them, and counting, introducing the work they do.
        </p>
      </div>

      <div className="cohort-grid">
        {COHORT.map((p) => (
          <article key={p.name} className="cohort-card">
            <div className="cohort-img">
              <image-slot
                id={p.slotId}
                shape="rect"
                placeholder={`Headshot · ${p.name}`}
              ></image-slot>
              <span className="cohort-img-letter">{p.initial}</span>
              <span className="cohort-modality-tag">{p.modality}</span>
              <button type="button" className="cohort-watch">
                <PlayTri /> Watch — {p.watch}
              </button>
            </div>
            <div className="cohort-body">
              <h3 className="cohort-name">{p.name}</h3>
              <p className="cohort-role">{p.role}</p>
              <p className="cohort-loc"><Pin /> {p.location}</p>
              <p className="cohort-bio">{p.bio}</p>
              <div className="cohort-chips">
                {p.chips.map((c) => <span key={c}>{c}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="cohort-fine">
        Bios and photographs provided by each practitioner. All listings
        undergo verification before launch.
      </p>

      <div className="cohort-trust">
        {TRUST_ITEMS.map((t) => (
          <span key={t.label} className="t">
            <svg viewBox="0 0 24 24">{t.d}</svg>
            {t.label}
          </span>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   SAMPLE PRACTICES
   ═══════════════════════════════════════════════════════ */
const PLACEHOLDERS = [
  { pillar: 'heart', Glyph: HeartGlyph, modality: 'Compassion meditation', title: 'A meditation for self-compassion', duration: '8 min' },
  { pillar: 'mind', Glyph: MindGlyph, modality: 'Focus reset',         title: 'A focus reset for cluttered days',  duration: '5 min' },
  { pillar: 'soul', Glyph: SoulGlyph, modality: 'Sound healing',       title: 'An evening sound bath',             duration: '22 min' },
];

const Practices = () => (
  <section className="practices" id="practices">
    <div className="container">
      <header className="practices-header">
        <div className="eyebrow"><span className="star" /> A taste of the work</div>
        <h2 className="h-section">The kind of work you'll <em>find here.</em></h2>
        <p className="lede">
          One sample practice you can listen to today. The rest arrive as our
          founding cohort brings their work to the platform.
        </p>
      </header>

      <div className="practices-bento">
        <article className="practice-featured">
          <div className="practice-featured-content">
            <div className="practice-featured-top">
              <span className="pill">Sample practice</span>
              <span className="pill"><PlayTri /> Breathwork</span>
            </div>
            <div className="practice-featured-foot">
              <h3>A 20-minute breathwork practice.</h3>
              <p>With Aaron Quinn · Founding cohort · 20 min</p>
              <span className="practice-featured-cta">Watch the practice <ArrowRight /></span>
            </div>
          </div>
        </article>

        {PLACEHOLDERS.map((p) => (
          <article key={p.pillar} className={`practice-placeholder ${p.pillar}`}>
            <div className="pl-cover">
              <p.Glyph />
              <span className="pl-coming">Coming soon</span>
            </div>
            <div className="modality">{p.modality}</div>
            <h4>{p.title}</h4>
            <div className="meta">{p.duration} · Spring 2026</div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   MISSION
   ═══════════════════════════════════════════════════════ */
const Mission = () => (
  <section className="mission" id="waitlist">
    <div className="mission-content">
      <div className="mission-star" />
      <blockquote className="mission-quote">
        We envision a world where authenticity is celebrated, vulnerability is
        embraced, and individuals are empowered to speak their truth without fear.
      </blockquote>
      <p className="mission-tagline">Creating change <em>within</em></p>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════ */
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="assets/heelar-wordmark.svg" alt="Heelar" />
          <p className="tag">Creating change <em style={{ color: 'var(--green-200)' }}>within.</em></p>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>© 2026 Heelar Ltd.</div>
        </div>
        <div className="footer-col">
          <div className="footer-col-title">Heelar</div>
          <a href="#">About</a>
          <a href="#">For practitioners</a>
          <a href="#">Founding cohort</a>
          <a href="#">Press</a>
        </div>
        <div className="footer-col">
          <div className="footer-col-title">The work</div>
          <a href="#">Modalities</a>
          <a href="#">Five pillars</a>
          <a href="#">Sessions</a>
          <a href="#">Bazaar</a>
        </div>
        <div className="footer-col">
          <div className="footer-col-title">Customer care</div>
          <a href="#">Help</a>
          <a href="#" style={{ color: 'var(--green-200)', fontWeight: 500 }}>In crisis? Find support →</a>
          <a href="#">Contact</a>
          <a href="#">Privacy &amp; terms</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-available">
          <span className="label">Available across</span>
          <span className="region active">United Kingdom</span>
          <span className="sep">·</span>
          <span className="region">Ireland</span>
          <span className="sep">·</span>
          <span className="region">EU</span>
          <span className="sep">·</span>
          <span className="region">Australia</span>
          <span className="sep">·</span>
          <span className="region">Canada</span>
        </div>
        <div>Built with care.</div>
      </div>
    </div>
  </footer>
);

window.HeelarSections = {
  TopChrome, Hero, PillarsStrip, TrustStrip, About, Profile,
  ForPractitioners, Cohort, Practices, Mission, Footer,
};
