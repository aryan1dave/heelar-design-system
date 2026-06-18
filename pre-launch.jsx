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

// Bespoke pillar marks load via pillar-icons.jsx (script tag in Pre-launch.html).
const { HeartGlyph, BodyGlyph, MindGlyph, SoulGlyph, GreetingStar } = window;

/* ═══════════════════════════════════════════════════════
   AppEmbed — a real Heelar app screen, embedded.
   Loads a screen-only build of the production app (embed/*.html)
   inside a 390×844 iframe, scaled to fill its phone frame. Lazy-
   loaded as it nears the viewport so four live screens never boot
   at once. This is the actual product, not a mockup.
   ═══════════════════════════════════════════════════════ */
const AppEmbed = ({ src, label, base = 390, frameH = 844 }) => {
  const wrapRef = React.useRef(null);
  const frameRef = React.useRef(null);
  const [load, setLoad] = React.useState(false);
  React.useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const scale = () => {
      const f = frameRef.current;
      if (!f) return;
      f.style.transform = `scale(${wrap.clientWidth / base})`;
    };
    scale();
    // Eager load — all four real-app screens boot at page load (lightly
    // staggered so the hero entrance stays smooth), so they're fully
    // rendered well before the About section scrolls into view.
    if (window.__embedSeq == null) window.__embedSeq = 0;
    const seq = window.__embedSeq++;
    const kick = () => setLoad(true);
    const t = setTimeout(() => {
      if ('requestIdleCallback' in window) requestIdleCallback(kick, { timeout: 1500 });
      else kick();
    }, 350 + seq * 300);
    let ro;
    if (window.ResizeObserver) { ro = new ResizeObserver(scale); ro.observe(wrap); }
    window.addEventListener('resize', scale);
    return () => { clearTimeout(t); ro && ro.disconnect(); window.removeEventListener('resize', scale); };
  }, []);
  return (
    <div className="about-embed" ref={wrapRef}>
      <div className="about-embed-skel" aria-hidden="true">
        <span className="about-embed-star"><GreetingStar /></span>
      </div>
      <iframe
        ref={frameRef}
        className="about-embed-frame"
        style={{ width: base + 'px', height: frameH + 'px' }}
        title={label}
        src={load ? src : undefined}
        scrolling="no"
        tabIndex={-1}
        loading="eager"
      />
    </div>
  );
};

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
          <a href="#about">How it works</a>
          <a href="#healers-intro">Cohort</a>
          <a href="#for-practitioners">For practitioners</a>
          <a href="#" className="nav-signin" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('login'); }}>Sign in</a>
          <a href="#" className="nav-cta" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('waitlist'); }}>Join the waitlist</a>
        </div>
      </div>
    </nav>
  </>
);

/* ═══════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════
   FOREST HERO — three-scene cinematic entrance.
   Scene 1: arrival. Scene 2: inward. Scene 3: clearing.
   ═══════════════════════════════════════════════════════ */
const ConstellationField = () => {
  // Deterministic pseudo-random so the layout is stable across re-renders.
  const stars = React.useMemo(() => {
    const out = [];
    let s = 1.7;
    const rnd = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    for (let i = 0; i < 72; i++) {
      const isLuminous = i % 9 === 0;
      out.push({
        i,
        x: rnd() * 100,
        y: rnd() * 100,
        size: isLuminous ? 2.4 + rnd() * 1.4 : 0.8 + rnd() * 1.6,
        opacity: isLuminous ? 0.85 + rnd() * 0.15 : 0.25 + rnd() * 0.55,
        delay: rnd() * 6,
        duration: 5 + rnd() * 4,
        luminous: isLuminous,
      });
    }
    return out;
  }, []);

  return (
    <div className="constellation" aria-hidden="true">
      <div className="constellation-haze" />
      {stars.map(s => (
        <span
          key={s.i}
          className={`star${s.luminous ? ' star-luminous' : ''}`}
          style={{
            left: s.x + '%',
            top: s.y + '%',
            width: s.size + 'px',
            height: s.size + 'px',
            '--star-op': s.opacity,
            '--star-delay': s.delay + 's',
            '--star-dur': s.duration + 's',
          }}
        />
      ))}
      <div className="constellation-glow" />
    </div>
  );
};

const ForestHero = ({ heroVariant }) => {
  const headline = heroVariant === 'doors'
    ? <>Some doors only open from the <em>inside.</em></>
    : heroVariant === 'quiet'
      ? <><em>Quiet</em> is the medicine.</>
      : heroVariant === 'becoming'
        ? <>The slow work of <em>becoming.</em></>
        : <>A platform <em>connecting</em> Clients to Practitioners.</>;

  return (
    <section className="forest-hero" id="top" data-scene="1">
      <div className="forest-stage">
        <div className="forest-aurora" aria-hidden="true">
          <div className="aurora-blob b-1" />
          <div className="aurora-blob b-2" />
          <div className="aurora-blob b-3" />
        </div>
        <div className="forest-aurora-halo" aria-hidden="true" />
        <div className="forest-layer l-1" />
        <div className="forest-layer l-2" />
        <div className="forest-layer l-3" />
        <div className="forest-scrim" />
        <div className="forest-grain" />
      </div>

      <div className="forest-scene forest-scene-1" data-scene-i="1">
        <div className="forest-scene-inner">
          <img
            src="assets/heelar-wordmark.svg"
            className="forest-mark-large"
            alt="Heelar"
          />
        </div>
      </div>

      <div className="forest-scene forest-scene-2" data-scene-i="2">
        <div className="forest-scene-inner">
          <div className="forest-tagline-block">
            <p className="forest-tagline">Creating change <em>within.</em></p>
          </div>
        </div>
      </div>

      <div className="forest-scene forest-scene-3" data-scene-i="3">
        <div className="forest-scene-inner">
          <div className="forest-arrival">
            <div className="forest-eyebrow">
              <span className="pulse" />
              Spring 2026 · The founding cohort is forming
            </div>
            <h1 className="forest-headline">
              A platform that embraces <em>safe spaces to heal.</em>
            </h1>
            <div className="forest-features-label">Sessions, courses, circles, and the practitioners who guide them — built slowly, with real people.</div>
            <div className="forest-features">
              <span>Sessions</span>
              <span>Practices</span>
              <span>Circles</span>
              <span>Journals</span>
              <span>Heelar+</span>
            </div>
            <div className="forest-cta-row">
              <button type="button" className="btn-primary" onClick={() => window.HeelarModal?.open('waitlist')}>
                Join the waitlist <ArrowRight className="arrow" />
              </button>
              <a href="#" className="btn-ghost" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('apply-1'); }}>
                Apply as a practitioner <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="forest-scroll-hint" aria-hidden="true">
        <div className="line" />
      </div>
    </section>
  );
};

const Hero = ({ heroVariant }) => {
  const headline = heroVariant === 'doors'
    ? <>Some doors only open from the <em>inside.</em></>
    : heroVariant === 'quiet'
      ? <><em>Quiet</em> is the medicine.</>
      : heroVariant === 'becoming'
        ? <>The slow work of <em>becoming.</em></>
        : <>A platform <em>connecting</em> Clients to Practitioners.</>;

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-text">
          <div className="hero-badge">
            <span className="pulse" />
            Launching Spring 2026 · Waitlist open
          </div>
          <h1 className="h-display">{headline}</h1>
          <p className="hero-tagline">Creating change <em>within</em></p>
          <p className="hero-sub">
            Sessions, courses, circles, journals, and the quiet space to
            come back to — built with the practitioners who guide this work.
          </p>
          <div className="hero-cta-row">
            <button type="button" className="btn-primary" onClick={() => window.HeelarModal?.open('waitlist')}>
              Join the waitlist <ArrowRight className="arrow" />
            </button>
            <a href="#" className="btn-ghost" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('apply-1'); }}>
              Apply as a practitioner <ArrowRight />
            </a>
          </div>
        </div>

        <div className="hero-mosaic">
          <div className="corner-star" />
          <div className="hero-tile t-a">
            <image-slot id="hero-prac-a" shape="rect" placeholder="Aaron Quinn · Yoga · Ubud"></image-slot>
            <div className="caption">
              <span className="who">Aaron Quinn</span>
              <span className="where">Yoga · Ubud, Bali</span>
            </div>
          </div>
          <div className="hero-tile t-b">
            <image-slot id="hero-prac-b" shape="rect" placeholder="Luna Morales · Sound · Bali"></image-slot>
            <div className="caption">
              <span className="who">Luna Morales</span>
              <span className="where">Sound · Bali</span>
            </div>
          </div>
          <div className="hero-tile t-c">
            <image-slot id="hero-prac-c" shape="rect" placeholder="Romi Ochwani · Ceremony · São Paulo"></image-slot>
            <div className="caption">
              <span className="who">Romi Ochwani</span>
              <span className="where">Ceremony · São Paulo</span>
            </div>
          </div>
          <div className="hero-tile t-d">
            <image-slot id="hero-prac-d" shape="rect" placeholder="Houda Abdelhabib · Energy · Marrakech"></image-slot>
            <div className="caption">
              <span className="who">Houda Abdelhabib</span>
              <span className="where">Energy · Marrakech</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════
   TWO DOORS — paired client + practitioner credo
   ═══════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════
   TWO DOORS — paired client + practitioner credo.
   A real forking moment: tall thresholds, a breathing North
   Star between them, glimpses-on-hover, and a click that
   commits the user to one of two parallel reading paths.
   ═══════════════════════════════════════════════════════ */
const TwoDoors = () => {
  const [hovered, setHovered] = React.useState(null);
  const [committed, setCommitted] = React.useState(null);
  const sectionRef = React.useRef(null);

  // On mount: check URL hash + restore previous choice
  React.useEffect(() => {
    const restoreFromHash = () => {
      const h = window.location.hash.replace('#', '');
      if (h === 'client' || h === 'practitioner') {
        setCommitted(h);
        document.body.setAttribute('data-path', h);
      } else {
        const stored = sessionStorage.getItem('heelar-path');
        if (stored) {
          setCommitted(stored);
          document.body.setAttribute('data-path', stored);
        }
      }
    };
    restoreFromHash();
    window.addEventListener('hashchange', restoreFromHash);
    return () => window.removeEventListener('hashchange', restoreFromHash);
  }, []);

  const choose = (path) => {
    setCommitted(path);
    document.body.setAttribute('data-path', path);
    sessionStorage.setItem('heelar-path', path);
    // Update URL hash without jump
    history.replaceState(null, '', '#' + path);
    // Scroll into the tailored downstream section
    const target = path === 'client'
      ? document.querySelector('#about')
      : document.querySelector('#for-practitioners');
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  };

  // Mini inline two-path star used inside the threshold star + glimpses
  const ThresholdStar = ({ size = 1 }) => (
    <svg viewBox="0 0 1024 1024" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      <path
        d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"
        fill="currentColor"
      />
      <path
        d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z"
        fill="var(--sand-50)"
      />
    </svg>
  );

  return (
    <section
      className="thresholds"
      id="two-doors"
      ref={sectionRef}
      data-hover={hovered || ''}
      data-committed={committed || ''}
    >
      <div className="container">
        <div className="thresholds-head">
          <div className="thresholds-eyebrow"><span className="dash" />two thresholds</div>
          <h2 className="thresholds-title">Step through.</h2>
          <p className="thresholds-sub">
            Heelar holds two practices. One for the person seeking it, one for the person guiding it. <em>You&rsquo;ll know which is yours.</em>
          </p>
        </div>

        <div className="threshold-pair">
          {/* Spine — North Star floating between the doors, drifts to hovered side */}
          <div className="threshold-spine" aria-hidden="true">
            <div className="threshold-spine-line top" />
            <div className="threshold-spine-star">
              <ThresholdStar />
            </div>
            <div className="threshold-spine-line bottom" />
          </div>

          {/* Door 1 — Client */}
          <button
            type="button"
            className="threshold threshold--client"
            onMouseEnter={() => setHovered('client')}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered('client')}
            onBlur={() => setHovered(null)}
            onClick={() => choose('client')}
          >
            <div className="threshold-frame">
              <div className="threshold-arch" aria-hidden="true">
                <svg viewBox="0 0 200 280" preserveAspectRatio="none">
                  <path d="M 4 280 L 4 100 Q 4 4, 100 4 Q 196 4, 196 100 L 196 280" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="threshold-image">
                <image-slot id="door-client" shape="rect" placeholder="A client in practice — hands together, eyes closed, soft daylight"></image-slot>
              </div>
              {/* Glimpses — small chips that fade in from beyond the threshold on hover */}
              <div className="threshold-glimpses" aria-hidden="true">
                <div className="glimpse g1"><span className="g-dot" />practitioners who hold the work</div>
                <div className="glimpse g2"><span className="g-dot" />free practices, between sessions</div>
                <div className="glimpse g3"><span className="g-dot" />a private journal that remembers</div>
              </div>
              <div className="threshold-line" aria-hidden="true" />
            </div>
            <div className="threshold-content">
              <div className="threshold-eyebrow">01 &middot; the seeker</div>
              <h3 className="threshold-h">If you are seeking</h3>
              <p className="threshold-lead">
                A practitioner, a practice, a way back to yourself.
              </p>
              <div className="threshold-cta">
                <span>Step through</span>
                <ArrowRight />
              </div>
            </div>
          </button>

          {/* Door 2 — Practitioner */}
          <button
            type="button"
            className="threshold threshold--practitioner"
            onMouseEnter={() => setHovered('practitioner')}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered('practitioner')}
            onBlur={() => setHovered(null)}
            onClick={() => choose('practitioner')}
          >
            <div className="threshold-frame">
              <div className="threshold-arch" aria-hidden="true">
                <svg viewBox="0 0 200 280" preserveAspectRatio="none">
                  <path d="M 4 280 L 4 100 Q 4 4, 100 4 Q 196 4, 196 100 L 196 280" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="threshold-image">
                <image-slot id="door-practitioner" shape="rect" placeholder="A practitioner at work — sound bowl, candle, studio interior"></image-slot>
              </div>
              <div className="threshold-glimpses" aria-hidden="true">
                <div className="glimpse g1"><span className="g-dot" />your clients, your calendar, your voice</div>
                <div className="glimpse g2"><span className="g-dot" />85% kept &middot; paid weekly</div>
                <div className="glimpse g3"><span className="g-dot" />insurance, GDPR &amp; identity, handled</div>
              </div>
              <div className="threshold-line" aria-hidden="true" />
            </div>
            <div className="threshold-content">
              <div className="threshold-eyebrow">02 &middot; the guide</div>
              <h3 className="threshold-h">If you are guiding</h3>
              <p className="threshold-lead">
                Bring your practice to a quiet platform, built by people who respect it.
              </p>
              <div className="threshold-cta">
                <span>Step through</span>
                <ArrowRight />
              </div>
            </div>
          </button>
        </div>

        <div className="thresholds-footnote">
          <span className="dash" />
          <span>or scroll to see both</span>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════
   NOT-THIS — three quiet lines, definition by negation
   ═══════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════
   PILLARS STRIP
   ═══════════════════════════════════════════════════════ */
const PILLARS = [
  { name: 'Heart', line: 'love, grief, intimacy',   num: '01', Glyph: HeartGlyph },
  { name: 'Body',  line: 'breath, movement, rest',  num: '02', Glyph: BodyGlyph },
  { name: 'Mind',  line: 'clarity, focus, calm',    num: '03', Glyph: MindGlyph },
  { name: 'Soul',  line: 'meaning, presence, awe',  num: '04', Glyph: SoulGlyph },
];

const PillarsStrip = () => (
  <section className="pillars-strip">
    <div className="pillars-strip-inner">
      <div className="pillars-eyebrow">
        <GreetingStar className="pillars-eyebrow-star" />
        Four dimensions
      </div>
      <p className="pillars-tag">
        The work meets you <em>wherever you are.</em>
      </p>
      <div className="pillars-row">
        {PILLARS.map(({ name, line, num, Glyph }, i) => (
          <div key={name} className="pillar" style={{ '--breath-delay': `${i * -2.5}s` }}>
            <span className="pillar-num">{num}</span>
            <div className="pillar-icon-wrap"><Glyph /></div>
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
      <div className="trust-grid">
        <div className="trust-stat"><div className="val">12</div><div className="lbl">Founding modalities</div></div>
        <div className="trust-stat"><div className="val">100%</div><div className="lbl">Insured &amp; vetted</div></div>
        <div className="trust-stat"><div className="val">Six</div><div className="lbl">Ways practitioners earn</div></div>
        <div className="trust-stat"><div className="val">Zero</div><div className="lbl">Engagement metrics</div></div>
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
    cta: { label: 'Meet the founding cohort', href: '#healers-intro' },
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
    cta: { label: 'Get early access', href: '#waitlist' },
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
    cta: { label: 'Try a sample practice', href: '#practices' },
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
    cta: { label: 'Join the waitlist', href: '#waitlist' },
  },
];

const PhoneStatusBar = ({ light, time = '9:41' }) => (
  <div className={`phone-statusbar ${light ? 'light' : ''}`}>
    <span>{time}</span>
    <span className="phone-status-icons">
      <span className="signal"><i/><i/><i/><i/></span>
      <span className="wifi">􀙇</span>
      <span className="battery"><i/></span>
    </span>
  </div>
);

/* North Star watermark for refined phone screens — the REAL two-path star
   with the inner sand/white cutout. Use color="..." on the wrapper to tint
   the OUTER fill; the inner cutout always reads against the surface. */
const StarMotif = ({ className = '', cutout = 'var(--sand-50)' }) => (
  <svg className={`ps2-star ${className}`} viewBox="0 0 1024 1024" aria-hidden="true">
    <path
      d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"
      fill="currentColor"
    />
    <path
      d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z"
      fill={cutout}
    />
  </svg>
);

/* Small inline North Star used as bead-marker on the constellation thread.
   currentColor on the outer star, dark forest fill on the inner cutout so
   the bead reads cleanly against the green backdrop. */
const BeadStar = () => (
  <svg viewBox="0 0 1024 1024" aria-hidden="true">
    <path
      d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"
      fill="currentColor"
    />
    <path
      d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z"
      fill="#0a2614"
    />
  </svg>
);

const PhoneScene1 = () => (
  <div className="phone-scene ps-profile-v3" data-i="0">
    <PhoneStatusBar />
    <div className="ps3-back">← Back to discover</div>
    <div className="ps3-frame">
      <div className="ps3-crest">
        <span className="star"><StarMotif /></span>
        <span className="label">Practitioner</span>
        <span className="dot" />
        <span className="loc">Ubud, Bali</span>
      </div>
      <div className="ps3-portrait-wrap">
        <span className="ring2" />
        <span className="ring" />
        <div className="ps3-portrait">
          <div className="ps3-portrait-inner">
            <span className="ps3-initials">GH</span>
          </div>
        </div>
        <span className="ps3-avail" />
      </div>
      <h1 className="ps3-name">
        Gaurav <strong>Harchwani</strong>
        <span className="ps3-pronouns">he/him</span>
      </h1>
      <div className="ps3-modality">Sound Healing · Nervous-System Work</div>
      <p className="ps3-tagline">
        “Sound healing and nervous-system work for the modern human.”
      </p>
      <div className="ps3-meta">
        <div className="col">
          <span className="n"><span className="star">✦</span> 4.9</span>
          <span className="l">127 REVIEWS</span>
        </div>
        <span className="div" />
        <div className="col">
          <span className="n">842</span>
          <span className="l">FOLLOWERS</span>
        </div>
        <span className="div" />
        <div className="col">
          <span className="n">3</span>
          <span className="l">SESSIONS</span>
        </div>
      </div>
      <div className="ps3-ctas">
        <button className="btn-primary">Book a session</button>
        <div className="ps3-ctas-row">
          <button className="btn-outline">Follow</button>
          <button className="btn-ghost">
            <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg>
            Message
          </button>
        </div>
      </div>
    </div>
  </div>
);

const PhoneScene2 = () => (
  <div className="phone-scene ps-discover-v5" data-i="1">
    <PhoneStatusBar />
    <div className="ps5d-frame">
      {/* Editorial header */}
      <div className="ps5d-head">
        <div className="ps5d-eyebrow">
          <span className="dash" />
          <span>saturday, 29 march</span>
        </div>
        <h3 className="ps5d-title">For you, today.</h3>
        <p className="ps5d-sub">Take what resonates, leave the rest.</p>
      </div>

      {/* Hero session — large, image-led, single focal point */}
      <article className="ps5d-hero">
        <div className="ps5d-hero-bg" />
        <div className="ps5d-hero-grad" />
        <span className="ps5d-hero-eyebrow">
          <span className="dot" />tonight · 7:30 pm
        </span>
        <div className="ps5d-hero-body">
          <div className="ps5d-hero-t">Sunset sound bath</div>
          <div className="ps5d-hero-m">Luna Morales · 45 min</div>
        </div>
      </article>

      {/* Curated list — quiet horizontal rows, hairline separators */}
      <div className="ps5d-list-label"><span className="dash" />also gathering</div>
      <div className="ps5d-list">
        <a className="ps5d-row" href="#">
          <span className="ps5d-row-mark ps5d-row-mark--audio">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 12 C 2 8 4 6 6 6 L 6 18 C 4 18 2 16 2 12 Z M 22 12 C 22 16 20 18 18 18 L 18 6 C 20 6 22 8 22 12 Z M 6 6 L 18 6 L 18 18 L 6 18 Z" />
              <path d="M9 9 L 9 15 M 12 8 L 12 16 M 15 10 L 15 14" />
            </svg>
          </span>
          <span className="ps5d-row-body">
            <span className="t">A morning breath</span>
            <span className="m">Aaron Quinn · audio</span>
          </span>
          <span className="ps5d-row-meta">12 min</span>
        </a>
        <div className="ps5d-row-rule" />
        <a className="ps5d-row" href="#">
          <span className="ps5d-row-mark ps5d-row-mark--prac">
            <svg viewBox="0 0 1024 1024" aria-hidden="true">
              <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor" />
            </svg>
          </span>
          <span className="ps5d-row-body">
            <span className="t">Marcus Chen</span>
            <span className="m">Breathwork · Berlin</span>
          </span>
          <span className="ps5d-row-meta">new</span>
        </a>
        <div className="ps5d-row-rule" />
        <a className="ps5d-row" href="#">
          <span className="ps5d-row-mark ps5d-row-mark--course">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 4 H 19 A 1 1 0 0 1 20 5 V 20 H 5 A 1 1 0 0 1 4 19 Z" />
              <path d="M4 17 H 20" />
            </svg>
          </span>
          <span className="ps5d-row-body">
            <span className="t">Breathwork foundations</span>
            <span className="m">Lara Alexander · 8 modules</span>
          </span>
          <span className="ps5d-row-meta">course</span>
        </a>
      </div>

      {/* A quiet Lora-italic pull at the bottom */}
      <div className="ps5d-quote">
        <span className="q-mark">“</span>
        <span className="q-text">Sound doesn’t fix you. It creates the conditions for your nervous system to remember it’s <em>safe.</em></span>
      </div>
    </div>
  </div>
);

const PhoneScene3 = () => (
  <div className="phone-scene ps-practice-v2" data-i="2">
    <PhoneStatusBar light />
    <div className="ps2p-frame">
      <div className="ps2p-eyebrow">
        <span className="dash" />now practising<span className="dash" />
      </div>
      <div className="ps2p-art">
        <div className="ring r1" />
        <div className="ring r2" />
        <div className="ring r3" />
        <div className="center" />
      </div>
      <h3 className="ps2p-name">
        A practice for <em>grounding,</em>
        <span className="line2">when the day asks too much.</span>
      </h3>
      <div className="ps2p-by">Aaron Quinn · 20 minutes</div>
      <div className="ps2p-progress">
        <div className="ps2p-bar"><span style={{ width: '30%' }} /></div>
        <div className="ps2p-times">
          <span>05:47</span>
          <span className="remaining">14:13 remaining</span>
        </div>
      </div>
      <button className="ps2p-play" aria-label="play">
        <PlayTri />
      </button>
    </div>
  </div>
);

const PhoneScene4 = () => (
  <div className="phone-scene ps-journal-v4" data-i="3">
    <PhoneStatusBar />
    <div className="ps4j-frame">
      {/* Subtle eyebrow — the section, not a tab */}
      <div className="ps4j-eyebrow">
        <span className="dash" />
        <span className="label">mornings</span>
        <span className="dot-sep" />
        <span className="muted">day 21</span>
      </div>

      {/* Editorial date stamp */}
      <div className="ps4j-date">
        <span className="dow">Saturday</span>
        <span className="dd">29 March</span>
        <span className="sep">·</span>
        <span className="time">8:12 am</span>
      </div>

      <h3 className="ps4j-title">After this morning’s breath</h3>

      {/* "tied to" — small editorial caption */}
      <div className="ps4j-tied">
        <span className="tied-star">
          <svg viewBox="0 0 1024 1024" aria-hidden="true">
            <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor" />
          </svg>
        </span>
        <span>after breathwork with Aaron Quinn</span>
      </div>

      {/* Body — Lora italic, handwritten feel */}
      <div className="ps4j-body">
        <p>
          <span className="ps4j-q">“</span>Something released in my chest. Not gone — just <em>lighter.</em>
        </p>
        <p>
          Sat with it for ten minutes before getting up. Noticed I wasn’t holding my breath the way I usually do at that hour.<span className="ps4j-q">”</span>
        </p>
      </div>

      {/* Quiet ritual release — a hand-drawn flame, not a button */}
      <div className="ps4j-ritual">
        <button className="ps4j-flame" aria-label="Release this entry">
          <svg viewBox="0 0 24 32" fill="none" aria-hidden="true">
            <path
              d="M12 2 C 14 5 17.5 8 17.5 13 C 17.5 15.3 16.3 16.5 14.6 16.5 C 13.5 16.5 12.8 15.6 12.9 14.5 C 13 13 14.2 12 14.2 10 C 12 11 10 14 10 17 C 10 19.5 11.7 21 13.2 21 C 15.6 21 18.5 19 18.5 15.5 C 19.8 17.5 20 19.5 20 21.5 C 20 26 16.5 30 12 30 C 7 30 4 26 4 21 C 4 14 8 8 12 2 Z"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </button>
        <div className="ps4j-ritual-copy">
          <div className="t">Release this entry</div>
          <div className="m">When it no longer serves.</div>
        </div>
      </div>

      {/* Quiet earlier-entries list at the bottom — captions, not cards */}
      <div className="ps4j-rule" />
      <div className="ps4j-earlier">
        <div className="ps4j-earlier-label">
          <span className="dash" />earlier this week
        </div>
        <div className="ps4j-prev">
          <span className="d">Yesterday</span>
          <span className="t">Sat at the window</span>
        </div>
        <div className="ps4j-prev">
          <span className="d">28 Mar</span>
          <span className="t">When the call came</span>
        </div>
      </div>
    </div>
  </div>
);

/* Helper — render a felt-line as per-word spans for staggered reveal.
   words = ['Find', 'someone', ...]; emTail wraps the final italic phrase. */
const FeltLine = ({ words, emTail }) => (
  <p className="about-felt-line">
    {words.map((w, i) => (
      <React.Fragment key={i}>
        <span className="w" style={{ '--w-i': i }}>{w}</span>
        {' '}
      </React.Fragment>
    ))}
    <span className="w" style={{ '--w-i': words.length }}><em>{emTail}</em></span>
  </p>
);

const About = () => {
  return (
    <section className="about" id="about" data-scene="1">
      <div className="about-stage">
        <div className="about-stage-inner">
          {/* Calm, single-canvas background. Replaces the old 4-photo crossfade
              for a continuous space the four scenes can share. */}
          <div className="about-canvas" />
          <div className="about-grain" aria-hidden="true" />
          <div className="about-vignette" aria-hidden="true" />
          {/* North-star watermark — a constant brand anchor, with the
              real two-path star (inner cutout) */}
          <svg className="about-watermark" viewBox="0 0 1024 1024" aria-hidden="true">
            <path className="hi-outer" d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" />
            <path className="hi-inner" d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" />
          </svg>
        </div>
      </div>

      {/* Constellation: a hand-drawn thread that weaves between the four phones.
          Phones alternate right (scene 1) → left (scene 2) → right (scene 3) →
          left (scene 4), so the path mirrors that. Lives outside .about-stage
          so it scrolls with the section content. */}
      <svg
        className="about-thread"
        viewBox="0 0 100 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="threadGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(207,234,220,0)" />
            <stop offset="6%" stopColor="rgba(207,234,220,0.7)" />
            <stop offset="50%" stopColor="rgba(207,234,220,0.85)" />
            <stop offset="95%" stopColor="rgba(207,234,220,0.7)" />
            <stop offset="100%" stopColor="rgba(207,234,220,0)" />
          </linearGradient>
          <linearGradient id="threadShimmer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="45%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="55%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
        {/* Single continuous path. Phones alternate right (scene 1) → left
            (scene 2) → right (scene 3) → left (scene 4) so the path mirrors
            that. Beads sit at y = 100, 300, 500, 700 in the 0–800 viewBox
            (12.5%, 37.5%, 62.5%, 87.5% of section height). */}
        <path
          className="about-thread-path"
          d="M 78 0
             L 78 100
             C 78 200, 22 200, 22 300
             C 22 400, 78 400, 78 500
             C 78 600, 22 600, 22 700
             L 22 800"
          fill="none"
          stroke="url(#threadGrad)"
          strokeWidth="1.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Traveling shimmer — same path painted over, with a moving dash
            offset that creates a single bright "comet" sliding down the line. */}
        <path
          className="about-thread-shimmer"
          d="M 78 0
             L 78 100
             C 78 200, 22 200, 22 300
             C 22 400, 78 400, 78 500
             C 78 600, 22 600, 22 700
             L 22 800"
          fill="none"
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth="1.8"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* Beads on the thread — the REAL Heelar North Star (with the inner
          cutout) at each phone's vertical position. DOM-positioned so they
          stay perfectly round regardless of the stretched-SVG viewBox. */}
      <div className="about-thread-beads" aria-hidden="true">
        <div className="bead b1"><BeadStar /></div>
        <div className="bead b2"><BeadStar /></div>
        <div className="bead b3"><BeadStar /></div>
        <div className="bead b4"><BeadStar /></div>
      </div>

      <div className="about-scene about-split" data-about-i="1">
        <div className="about-scene-inner">
          <div className="about-words">
            <p className="about-eyebrow"><span className="dash" />the practitioner question</p>
            <FeltLine words={['How', 'do', 'you', 'know', 'who', 'to']} emTail="trust?" />
            <p className="about-value">
              Read how they think. Hear how they talk. Watch the way they hold a room — long before you book a session. Every practitioner on Heelar is vetted by us, one at a time. <em>No anonymous coaches. No "certified in 6 weekends."</em>
            </p>
            <p className="about-attribution">
              <span className="who">Gaurav Harchwani</span>
              <span className="sep">·</span> Sound healing &amp; nervous-system work
              <span className="sep">·</span> Ubud, Bali
            </p>
            <div className="about-scene-cta">
              <a href="#healers-intro" className="scene-pill primary">Meet the founding cohort <ArrowRight /></a>
              <a href="#" className="scene-pill ghost" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('waitlist'); }}>Or join the waitlist <ArrowRight /></a>
            </div>
          </div>
          <div className="about-device">
            <div className="about-glow" aria-hidden="true" />
            <div className="about-phone">
              <div className="about-phone-screen"><AppEmbed src="embed/profile.html" label="Heelar — a practitioner's profile" /></div>
            </div>
          </div>
        </div>
      </div>

      <div className="about-scene about-split about-split--reverse" data-about-i="2">
        <div className="about-scene-inner">
          <div className="about-words">
            <p className="about-eyebrow"><span className="dash" />the where-do-i-start question</p>
            <FeltLine words={['Too', 'many', 'doors.', 'Which', 'one']} emTail="first?" />
            <p className="about-value">
              Heelar holds the thread of your work — the session you booked, the practice between, the course you've been circling. Gathered, in order, around what you're actually moving through. <em>Not another feed. Not another algorithm.</em>
            </p>
            <p className="about-attribution">
              <span className="who">Today</span>
              <span className="sep">·</span> the calm map
              <span className="sep">·</span> what the day holds
            </p>
            <div className="about-scene-cta">
              <a href="#" className="scene-pill primary" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('waitlist'); }}>Get early access <ArrowRight /></a>
              <a href="#" className="scene-pill ghost" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('apply-1'); }}>Apply as a practitioner <ArrowRight /></a>
            </div>
          </div>
          <div className="about-device">
            <div className="about-glow" aria-hidden="true" />
            <div className="about-phone">
              <div className="about-phone-screen"><AppEmbed src="embed/today.html" label="Heelar — Today, the calm map" /></div>
            </div>
          </div>
        </div>
      </div>

      <div className="about-scene about-split" data-about-i="3">
        <div className="about-scene-inner">
          <div className="about-words">
            <p className="about-eyebrow"><span className="dash" />the ten-minute question</p>
            <FeltLine words={['What', 'do', 'you', 'do', 'with']} emTail="ten minutes?" />
            <p className="about-value">
              Short practices recorded by your practitioners — five minutes, ten, twenty. For the commute, the bathroom floor, the moment before a hard meeting. <em>Their voice, not a stranger's. The exact thing they'd ask you to do, between sessions.</em>
            </p>
            <p className="about-attribution">
              <span className="who">Body scan</span>
              <span className="sep">·</span> head to feet
              <span className="sep">·</span> 20 minutes
            </p>
            <div className="about-scene-cta">
              <a href="#practices" className="scene-pill primary">Try a sample practice <ArrowRight /></a>
              <a href="#" className="scene-pill ghost" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('waitlist'); }}>Or join the waitlist <ArrowRight /></a>
            </div>
          </div>
          <div className="about-device">
            <div className="about-glow" aria-hidden="true" />
            <div className="about-phone">
              <div className="about-phone-screen"><AppEmbed src="embed/practice.html" label="Heelar — a guided practice" /></div>
            </div>
          </div>
        </div>
      </div>

      <div className="about-scene about-split about-split--reverse" data-about-i="4">
        <div className="about-scene-inner">
          <div className="about-words">
            <p className="about-eyebrow"><span className="dash" />the is-this-working question</p>
            <FeltLine words={['How', 'do', 'you', 'know', 'the', 'work']} emTail="is working?" />
            <p className="about-value">
              A private record that remembers what your practitioners asked of you — and what shifted after. Tag a session. Note a feeling. Release what no longer serves. <em>The proof is in your own handwriting.</em>
            </p>
            <p className="about-attribution">
              <span className="who">My reflections</span>
              <span className="sep">·</span> private to you
              <span className="sep">·</span> end-to-end encrypted
            </p>
            <div className="about-scene-cta">
              <a href="#" className="scene-pill primary" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('waitlist'); }}>Join the waitlist <ArrowRight /></a>
              <a href="#about" className="scene-pill ghost">See how it works <ArrowRight /></a>
            </div>
          </div>
          <div className="about-device">
            <div className="about-glow" aria-hidden="true" />
            <div className="about-phone">
              <div className="about-phone-screen"><AppEmbed src="embed/journal.html" label="Heelar — your private journal" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutLegacyPoetic = () => {
  const QUOTE = "Sound doesn't fix you. It creates the conditions for your nervous system to remember it's safe.";
  return (
    <section className="about" id="about" data-scene="1">
      <div className="about-stage">
        <div className="about-layer l-1" />
        <div className="about-layer l-2" />
        <div className="about-layer l-3" />
        <div className="about-layer l-4" />
        <div className="about-tone" />
        <div className="about-scrim" />
      </div>

      {/* Scene 1 — Practitioner becomes type */}
      <div className="about-scene about-voice" data-about-i="1">
        <div className="about-scene-inner">
          <div className="about-eye"><span className="dash" />a voice<span className="dash" /></div>
          <p className="about-big-quote">
            {QUOTE.split(' ').map((w, i) => (
              <span key={i} className="word" style={{ '--w-i': i }}>{w} </span>
            ))}
          </p>
          <p className="about-attribution">
            <span className="who">Luna Morales</span>
            <span className="sep">·</span> Sound Healing
            <span className="sep">·</span> Bali
          </p>
          <div className="about-scene-cta">
            <a href="#healers-intro" className="scene-pill primary">Meet the founding cohort <ArrowRight /></a>
            <a href="#waitlist" className="scene-pill ghost">Or join the waitlist <ArrowRight /></a>
          </div>
        </div>
      </div>

      {/* Scene 2 — Constellation, not feed */}
      <div className="about-scene about-constellation" data-about-i="2">
        <div className="about-scene-inner">
          <div className="about-eye"><span className="dash" />a sky to navigate<span className="dash" /></div>
          <p className="about-felt-line">The work finds you, <em>slowly.</em></p>
          <div className="about-sky">
            <svg className="about-sky-lines" viewBox="0 0 600 280" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path className="line line-1" d="M110 70 L300 175" stroke="currentColor" strokeWidth="1" />
              <path className="line line-2" d="M300 175 L490 90" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div className="about-star s-1">
              <div className="dot" />
              <div className="label">
                <div className="kind">Session</div>
                <div className="t">Crystal sound bath</div>
                <div className="m">Aria · 45 min</div>
              </div>
            </div>
            <div className="about-star s-2">
              <div className="dot" />
              <div className="label">
                <div className="kind">Audio</div>
                <div className="t">Morning breath</div>
                <div className="m">Aaron Quinn · 10 min</div>
              </div>
            </div>
            <div className="about-star s-3">
              <div className="dot" />
              <div className="label">
                <div className="kind">Course</div>
                <div className="t">Breathwork foundations</div>
                <div className="m">Lara Alexander · 8 modules</div>
              </div>
            </div>
          </div>
          <div className="about-scene-cta">
            <a href="#waitlist" className="scene-pill primary">Get early access <ArrowRight /></a>
            <a href="#for-practitioners" className="scene-pill ghost">Apply as a practitioner <ArrowRight /></a>
          </div>
        </div>
      </div>

      {/* Scene 3 — One breath */}
      <div className="about-scene about-breath" data-about-i="3">
        <div className="about-scene-inner">
          <div className="about-eye"><span className="dash" />a breath<span className="dash" /></div>
          <p className="about-felt-line">Practices for your <em>eyes closed.</em></p>
          <div className="about-breath-circle" aria-hidden="true">
            <div className="ring r-1" />
            <div className="ring r-2" />
            <div className="ring r-3" />
            <div className="center" />
          </div>
          <p className="about-practice-name">A breathwork practice, for <em>grounding.</em></p>
          <p className="about-attribution">
            <span className="who">Aaron Quinn</span>
            <span className="sep">·</span> Recorded in Ubud
            <span className="sep">·</span> 20 min
          </p>
          <div className="about-scene-cta">
            <a href="#practices" className="scene-pill primary">Try a sample practice <ArrowRight /></a>
            <a href="#waitlist" className="scene-pill ghost">Or join the waitlist <ArrowRight /></a>
          </div>
        </div>
      </div>

      {/* Scene 4 — Handwriting */}
      <div className="about-scene about-handwriting" data-about-i="4">
        <div className="about-scene-inner">
          <div className="about-eye"><span className="dash" />a record<span className="dash" /></div>
          <p className="about-felt-line">A quiet record of <em>the work.</em></p>
          <div className="about-page">
            <div className="line-0">Today · 8:12 am · after breathwork</div>
            <div className="line line-1">"Something released in my chest.</div>
            <div className="line line-2">Not gone — just lighter.</div>
            <div className="line line-3">Sat with it for ten minutes."</div>
            <div className="about-page-tags">
              <span>Breathwork</span>
              <span>Aaron Q.</span>
            </div>
          </div>
          <div className="about-scene-cta">
            <a href="#waitlist" className="scene-pill primary">Join the waitlist <ArrowRight /></a>
            <a href="#about" className="scene-pill ghost">See how it works <ArrowRight /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutLegacyImmersive = () => {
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
                <div className="scene-cta-row">
                  <a href={s.cta.href} className="scene-cta">{s.cta.label} <ArrowRight /></a>
                  {s.cta.href !== '#waitlist' && (
                    <a href="#waitlist" className="scene-cta-secondary">Or join the waitlist <ArrowRight /></a>
                  )}
                </div>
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
   PULL-QUOTE — felt-sense moment
   ═══════════════════════════════════════════════════════ */
const PullQuote = () => (
  <section className="pull-quote-section">
    <div className="pull-quote-inner">
      <div className="breath-block">
        <div className="quote-star" aria-hidden="true" />
      </div>
      <div className="pull-quote-text-side">
        <div className="pull-quote-mark">"</div>
        <p className="pull-quote-text">
          Healing isn't becoming someone new.
          <br />It's <em>meeting,</em> with care, the one you've always been.
        </p>
        <div className="pull-quote-attribution">
          <span className="who">Houda Abdelhabib</span>
          <span className="sep" />
          <span className="role">Life coaching & Kundalini · Founding cohort</span>
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   PROFILE — Valbona Rukic editorial hero + bento
   ═══════════════════════════════════════════════════════ */
const Profile = () => (
  <section className="profile-section" id="practitioners">
    <div className="container">
      <div className="profile-header">
        <div className="eyebrow"><span className="star" /> Profiles</div>
        <h2 className="h-section">Connection, before <em>the connection.</em></h2>
        <p className="profile-lede">A Heelar profile is a room you can walk into before you ever book — their free practices, the way they actually speak, the sessions they hold, their real availability. You&rsquo;ll know who someone is, first.</p>
      </div>

      <div className="profile-browser reveal">
        <div className="profile-browser-bar">
          <span className="pbb-dots"><i /><i /><i /></span>
          <span className="pbb-url">
            <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            heelar.com/phanibushan
          </span>
          <span className="pbb-spacer" />
        </div>
        <div className="profile-browser-view">
          <AppEmbed src="embed/profile-web.html" base={1180} frameH={820} label="A practitioner&rsquo;s profile on the Heelar web app" />
        </div>
      </div>

      <div className="profile-close">
        <p className="profile-close-line">
          Profiles like this, <em>opening soon.</em>
        </p>
        <div className="profile-close-row">
          <a href="#" className="btn-primary" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('waitlist'); }}>
            Join the waitlist <ArrowRight className="arrow" />
          </a>
          <a href="#" className="btn-ghost" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('apply-1'); }}>
            Are you a practitioner? <ArrowRight />
          </a>
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   SILENCE — three forest moments, woven between high-emotion gaps.
   Each is full-bleed, single line, no chrome.
   ═══════════════════════════════════════════════════════ */
const Silence = ({ tone = '1', line, em: emText, slotId }) => (
  <section className={`silence tone-${tone}`} aria-hidden="false">
    {slotId && (
      <div className="silence-photo">
        <image-slot id={slotId} shape="rect" placeholder="Forest moment photograph" />
      </div>
    )}
    <p className="silence-line">
      {line}
      <em>{emText}</em>
    </p>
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
      <header className="fp-header">
        <span className="fp-eyebrow">For practitioners</span>
        <h2 className="fp-title h-section">
          A place for your <em>sacred work.</em>
        </h2>
        <p className="fp-lede">
          The rest of this page shows the work, the practitioners, the practices.
          This is the deal — the part you'd forward to your accountant.
        </p>
      </header>

      <div className="fp-deal">
        {/* Block 1 — What you keep */}
        <div className="fp-block fp-keep">
          <div className="fp-block-eye">01 · What you keep</div>
          <div className="fp-keep-line">
            <span className="fp-keep-num">85<span className="pct">%</span></span>
            <span className="fp-keep-of">of every session, course, and minute of Heelar+.</span>
          </div>
          <p className="fp-keep-meta">
            Paid weekly to your Stripe account. No subscription tax. No "creator economy" cut.
          </p>
        </div>

        {/* Block 2 — What we handle */}
        <div className="fp-block fp-handle">
          <div className="fp-block-eye">02 · What we handle, so you don't</div>
          <ul className="fp-list">
            <li><span><strong>Insurance verification &amp; reminders</strong> — we hold your PLI documents and remind you before they expire. (You bring the cover; we keep the paperwork in order.)</span></li>
            <li><span><strong>Identity verification</strong> — your profile is trusted from day one.</span></li>
            <li><span><strong>Stripe Connect onboarding</strong> — set up once, payouts handled forever.</span></li>
            <li><span><strong>GDPR-compliant data handling</strong> — your clients' privacy by default.</span></li>
            <li><span><strong>Vetting and credential review</strong> — done by a real human, not an algorithm.</span></li>
            <li><span><strong>Payout reconciliation</strong> — clean records for your accountant or tax return.</span></li>
          </ul>
        </div>

        {/* Block 3 — What we'll never do */}
        <div className="fp-block fp-never">
          <div className="fp-block-eye">03 · What we'll never do</div>
          <ul className="fp-never-list">
            <li>Sell your data, or your audience.</li>
            <li>Gamify your work with streaks or scores.</li>
            <li>Optimize for engagement over outcomes.</li>
          </ul>
        </div>
      </div>

      <div className="fp-cta-row">
        <button type="button" className="fp-cta" onClick={() => window.HeelarModal?.open('apply-1')}>
          Apply to the founding cohort <ArrowRight />
        </button>
        <a href="#" className="fp-ghost-link" onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('criteria'); }}>
          What we look for <ArrowTR />
        </a>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   FOUNDING COHORT
   ═══════════════════════════════════════════════════════ */
const COHORT = [
  { name: 'Aaron Quinn',        modality: 'Yoga & breathwork',        slotId: 'cohort-aaron' },
  { name: 'Romi Ochwani',       modality: 'Breathwork',               slotId: 'cohort-romi' },
  { name: 'Houda Abdelhabib',   modality: 'Life coaching & Kundalini', slotId: 'cohort-houda' },
  { name: 'Gaurav Harchwani',   modality: 'Bhakti yoga & kirtan',     slotId: 'cohort-gaurav' },
  { name: 'Lara Alexander',     modality: 'Light code embodiment',    slotId: 'cohort-lara' },
  { name: 'Siti Mariam',        modality: 'Shamanic sound healing',   slotId: 'cohort-siti' },
  { name: 'Carolina Scarafina', modality: 'Vocal & sound activation', slotId: 'cohort-carolina' },
  { name: 'Valbona Rukic',      modality: 'Sound healing',            slotId: 'cohort-valbona' },
  { name: 'Patrycja Mochocka',  modality: 'Relationship coaching',    slotId: 'cohort-patrycja' },
  { name: 'Phanibushan',        modality: 'Chinese astrology',        slotId: 'cohort-phani' },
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
        <h2 className="h-section">The first practitioners, in their <em>own words.</em></h2>
        <p className="lede">
          A founding circle making Heelar home. We sat with each of them and
          filmed the conversation — the work, the why, the way they actually
          speak. Watch, long before you ever book.
        </p>
      </div>

      <div className="cohort-grid">
        {COHORT.map((p) => (
          <article key={p.name} className="cohort-card">
            <image-slot
              id={p.slotId}
              shape="rect"
              placeholder={p.name}
            ></image-slot>
            <span className="cohort-scrim" aria-hidden="true" />
            <span className="cohort-badge">Interview</span>
            <button type="button" className="cohort-play" aria-label={`Watch ${p.name}'s interview`}><PlayTri /></button>
            <div className="cohort-overlay">
              <h3 className="cohort-name">{p.name}</h3>
              <p className="cohort-mod">{p.modality}</p>
              <span className="cohort-watch">Watch the interview <ArrowRight /></span>
            </div>
          </article>
        ))}
      </div>

      <p className="cohort-fine">
        Every practitioner is interviewed, vetted, and verified by us before
        launch. More are joining the circle.
      </p>

      <div className="cohort-close">
        <p className="cohort-close-line">Want to be part of this next round?</p>
        <div className="cohort-close-row">
          <button type="button" className="fp-cta" onClick={() => window.HeelarModal?.open('apply-1')}>
            Apply to the founding cohort <ArrowRight />
          </button>
          <a href="#" className="fp-ghost-link" style={{ color: 'var(--royale-green)' }} onClick={(e) => { e.preventDefault(); window.HeelarModal?.open('waitlist'); }}>
            Or join the client waitlist <ArrowRight />
          </a>
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   SAMPLE PRACTICES — Aaron Quinn cinematic teaser, waitlist-locked
   ═══════════════════════════════════════════════════════ */
const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="11" width="16" height="10" rx="2"/>
    <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
  </svg>
);

const MARQUEE = [
  { pillar: 'heart', title: 'A meditation for self-compassion', by: 'Patrycja Mochocka',     dur: '8 min',  Glyph: HeartGlyph },
  { pillar: 'mind',  title: 'A focus reset for cluttered days', by: 'Lara Alexander',       dur: '5 min',  Glyph: MindGlyph },
  { pillar: 'soul',  title: 'An evening sound bath',            by: 'Valbona Rukic',  dur: '22 min', Glyph: SoulGlyph },
  { pillar: 'body',  title: 'Breathwork for anxious days',      by: 'Aaron Quinn',    dur: '15 min', Glyph: BodyGlyph },
  { pillar: 'heart', title: 'Grief, tended slowly',             by: 'Houda Abdelhabib',   dur: '18 min', Glyph: HeartGlyph },
  { pillar: 'body',  title: 'Morning grounding',                by: 'Aaron Quinn',    dur: '10 min', Glyph: BodyGlyph },
  { pillar: 'soul',  title: 'Letting go, before sleep',         by: 'Romi Ochwani',  dur: '25 min', Glyph: SoulGlyph },
  { pillar: 'heart', title: 'Meeting your inner child',         by: 'Patrycja Mochocka',     dur: '30 min', Glyph: HeartGlyph },
  { pillar: 'mind',  title: 'Boundaries, gently held',          by: 'Lara Alexander',       dur: '12 min', Glyph: MindGlyph },
  { pillar: 'heart', title: 'Releasing what was held',          by: 'Houda Abdelhabib',   dur: '20 min', Glyph: HeartGlyph },
  { pillar: 'body',  title: 'A body scan for sleep',            by: 'Aaron Quinn',    dur: '28 min', Glyph: BodyGlyph },
  { pillar: 'soul',  title: 'Ancestral remembering',            by: 'Romi Ochwani',  dur: '35 min', Glyph: SoulGlyph },
  { pillar: 'soul',  title: 'Crystal bowl sound bath',          by: 'Siti Mariam',    dur: '45 min', Glyph: SoulGlyph },
  { pillar: 'soul',  title: 'Understanding the third eye',      by: 'Houda Abdelhabib',   dur: '35 min', Glyph: SoulGlyph },
  { pillar: 'body',  title: 'A practice for grounding',         by: 'Aaron Quinn',    dur: '20 min', Glyph: BodyGlyph },
];

const Practices = () => {
  // Duplicate the list so the marquee loops seamlessly when it hits -50%.
  const looped = [...MARQUEE, ...MARQUEE];

  return (
    <section className="practices" id="practices">
      <div className="container">
        <header className="practices-header">
          <div className="eyebrow"><span className="star" /> A taste of the work</div>
          <h2 className="h-section">The kind of work you'll <em>find here.</em></h2>
          <p className="lede">
            One sample practice from our founding cohort. Unlock it with the
            waitlist — the rest arrive as the platform launches.
          </p>
        </header>

        <article className="teaser" role="button" tabIndex={0}>
          <image-slot
            id="practice-aaron-poster"
            shape="rect"
            placeholder="Aaron Quinn · breathwork practice · 16:9 poster"
          ></image-slot>
          <div className="teaser-overlay" />

          <div className="teaser-content">
            <div className="teaser-top">
              <span className="teaser-badge">
                <span className="star" /> Founding cohort sample
              </span>
              <span className="teaser-locked">
                <LockIcon /> Free with the waitlist
              </span>
            </div>

            <div className="teaser-foot">
              <div className="teaser-title-block">
                <div className="teaser-eyebrow-foot">Breathwork · 20 min</div>
                <h3 className="teaser-title">
                  A practice for <em>grounding,</em> when the day asks too much.
                </h3>
                <div className="teaser-meta">
                  <span className="avatar">A</span>
                  <span>Aaron Quinn</span>
                  <span className="dot" />
                  <span>Recorded in Ubud</span>
                  <span className="dot" />
                  <span>Founding cohort</span>
                </div>
              </div>
              <button type="button" className="teaser-cta" onClick={(e) => { e.stopPropagation(); window.HeelarModal?.open('waitlist'); }}>
                Unlock the practice <ArrowRight />
              </button>
            </div>
          </div>

          <div className="teaser-play" aria-hidden="true"><PlayTri /></div>
        </article>

        <div className="practices-marquee">
          <p className="practices-marquee-label">
            And more, <em>arriving slowly</em> — the work of our founding cohort
          </p>
          <div className="marquee-viewport">
            <div className="marquee-track">
              {looped.map((p, i) => (
                <div key={i} className={`marquee-item ${p.pillar}`} aria-hidden={i >= MARQUEE.length}>
                  <div className="icon"><p.Glyph /></div>
                  <div className="info">
                    <div className="title">{p.title}</div>
                    <div className="meta">
                      {p.by}
                      <span className="dot" />
                      {p.dur}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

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
      <div className="mission-divider" />
      <p className="mission-tagline mission-tagline--hero">
        <span className="w w-1">Creating</span>{' '}
        <span className="w w-2">change</span>{' '}
        <span className="w w-3"><em>within.</em></span>
      </p>

      <div className="founders-note">
        <p className="founders-label">Built with care by</p>
        <div className="founders-row">
          <div className="founder">
            <div className="founder-avatar">
              <image-slot id="founder-niketa" shape="circle" placeholder="Niketa Bagdai"></image-slot>
            </div>
            <span className="founder-name">Niketa Bagdai</span>
          </div>
          <div className="founder">
            <div className="founder-avatar">
              <image-slot id="founder-rajeev" shape="circle" placeholder="Rajeev Dave"></image-slot>
            </div>
            <span className="founder-name">Rajeev Dave</span>
          </div>
          <div className="founder">
            <div className="founder-avatar">
              <image-slot id="founder-aryan" shape="circle" placeholder="Aryan Dave"></image-slot>
            </div>
            <span className="founder-name">Aryan Dave</span>
          </div>
        </div>
        <p className="founders-role">Founders · Heelar</p>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════ */
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-quiet">
        <div className="footer-brand">
          <img src="assets/heelar-wordmark.svg" alt="Heelar" />
          <p className="tag">Creating change <em style={{ color: 'var(--green-200)' }}>within.</em></p>
        </div>
        <nav className="footer-links">
          <a href="#about">Heelar</a>
          <span className="sep">·</span>
          <a href="#for-practitioners">For practitioners</a>
          <span className="sep">·</span>
          <a href="#waitlist">Waitlist</a>
          <span className="sep">·</span>
          <a href="#" className="crisis">In crisis? Find support →</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <div>© 2026 Heelar Ltd.</div>
        <div>Built with care.</div>
      </div>
    </div>
  </footer>
);

window.HeelarSections = {
  TopChrome, ForestHero, Hero, TwoDoors, PillarsStrip, TrustStrip, About, PullQuote, Profile,
  Silence, ForPractitioners, Cohort, Practices, Mission, Footer,
};
