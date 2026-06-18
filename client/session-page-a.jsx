/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Session page · part 1
// Chrome, cinematic hero, letter intent, hour timeline,
// reactions strip, compact frame.
// ════════════════════════════════════════════════════════════
const { useState: useSPS, useMemo: useSPM, useEffect: useSPE, useRef: useSPR } = React;

const SESSION = window.SESSION;
const AARON = window.AARON;
const SIco = window.SIco;
const SRatingStars = window.SRatingStars;

// ─── CHROME ───
const SChrome = () => (
  <div className="chrome">
    <div className="chrome-left">
      <div className="star-mark"><SIco.starN /></div>
      <div className="chrome-sep" />
      <div className="crumb">
        <a>Sessions</a>
        <span className="crumb-sep">/</span>
        <a>{AARON.name}</a>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">{SESSION.title.lead}</span>
      </div>
    </div>
    <div className="chrome-right">
      <div className="chrome-tier"><span className="dot" />Session</div>
      <button className="chrome-btn" aria-label="Search"><SIco.search /></button>
      <button className="chrome-btn" aria-label="Share"><SIco.share /></button>
      <button className="chrome-btn" aria-label="Save"><SIco.bookmark /></button>
      <button className="chrome-btn" aria-label="More"><SIco.more /></button>
    </div>
  </div>
);

// ─── HERO — full-width bento with title block underneath ───
const SHero = ({ avail = 'open' }) => (
  <section className="s-hero">
    <div className="s-bento">
      {SESSION.gallery.slice(0, 5).map((src, i) => (
        <div key={i} className={`s-bento-tile t${i+1}`}>
          <img src={src} alt="" />
        </div>
      ))}
      <div className="s-bento-pillar">{SESSION.pillar}</div>
      <button className="s-bento-gallery-link">
        <SIco.gallery /> See all {SESSION.gallery.length}
      </button>
    </div>

    <div className="s-hero-below">
      <div className="s-hero-title-block">
        <div className="s-hero-eyebrow">
          Online session
          <span className="sep" />
          <em>with {AARON.name}</em>
        </div>
        <h1 className="s-hero-title">
          {SESSION.title.lead} <em>{SESSION.title.tail}</em>
        </h1>
        <p className="s-hero-tagline">{SESSION.tagline}</p>

        {SESSION.tags && SESSION.tags.length > 0 && (
          <div className="s-hero-tags">
            {SESSION.tags.map((t, i) => (
              <span key={i} className="s-hero-tag">{t}</span>
            ))}
          </div>
        )}
      </div>

      <div className="s-hero-meta">
        <div className="s-hero-meta-left">
          <div className="s-hero-byline">
            <div className="by-av"><img src={AARON.portrait} alt={AARON.name} /></div>
            <div>
              <span className="by-name">{AARON.name}</span>
              <span className="by-where">{AARON.modality}</span>
            </div>
            <div className="by-stand">
              <SIco.starS className="star" />
              <strong>{AARON.rating}</strong>
              <em>· {AARON.reviews} reviews</em>
            </div>
          </div>

          <div className="s-hero-facts">
            <div className="s-fact"><SIco.clock /><span><strong>{SESSION.duration} min</strong></span></div>
            <div className="s-fact"><SIco.person /><span><strong>1:1</strong> <em>just you and Aaron</em></span></div>
            <div className="s-fact"><SIco.video /><span><strong>Online</strong> <em>Heelar's room</em></span></div>
            <div className="s-fact"><SIco.language /><span><em>{SESSION.languages}</em></span></div>
          </div>
        </div>

        <div className="s-hero-cta">
          <div className="s-hero-cta-price">
            <span className="s-price-num">{SESSION.price}</span>
            <span className="s-price-cur">{SESSION.currency}</span>
            <span className="s-price-per">per session</span>
          </div>
          {avail === 'soldout' ? (
            <button className="s-book-primary">Join the waitlist <SIco.arrRsm /></button>
          ) : avail === 'paused' ? (
            <button className="s-book-primary">Notify me when Aaron returns <SIco.arrRsm /></button>
          ) : (<>
          <button className="s-book-primary" onClick={() => window.heelarOpenBook && window.heelarOpenBook()}>
            Hold a time with Aaron <SIco.arrRsm />
          </button>
          {SESSION.freeFirst && (
            <button className="s-book-secondary">
              Or: <em>try the first one free</em>
            </button>
          )}
          </>)}
        </div>
      </div>
    </div>
  </section>
);

// ─── DESCRIPTION (themed paragraphs + cinematic image + signature) ───
const SLetter = () => {
  const themes = SESSION.themedDescription;
  const intentHtml = SESSION.intent
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
  return (
    <section className="s-desc">
      <div className="s-desc-inner">
        <div className="s-desc-head">
          <div className="s-section-eye"><span className="sep" />What this hour is</div>
          <h2 className="s-section-h2">An invitation, <em>and a shape</em></h2>
        </div>

        <div className="s-desc-grid">
          <div className="s-desc-image">
            <div className="s-desc-image-wrap">
              <img src={SESSION.gallery[5] || SESSION.gallery[2]} alt="" />
            </div>
            <div className="s-desc-sig">
              <div className="s-desc-sig-av"><img src={AARON.portrait} alt="" /></div>
              <div className="s-desc-sig-text">
                <span className="s-desc-sig-name">Aaron</span>
                <span className="s-desc-sig-where">Ubud · before booking, with you</span>
              </div>
            </div>
          </div>

          <div className="s-desc-body">
            <p className="s-desc-intent" dangerouslySetInnerHTML={{ __html: intentHtml }} />
            <ul className="s-desc-themes">
              {themes.map((t, i) => (
                <li key={i} className="s-desc-theme">
                  <div className="s-desc-theme-eye">
                    <span className="s-desc-theme-num">{String(i+1).padStart(2,"0")}</span>
                    <span className="s-desc-theme-name">{t.heading}</span>
                  </div>
                  <p className="s-desc-theme-body">{t.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── TIMELINE — scroll-revealed clock-face dial (meticulous build) ───
const STimeline = () => {
  const movements = SESSION.movements;
  const totalMin = movements[movements.length - 1].end;
  const sectionRef = useSPR(null);
  const [progress, setProgress] = useSPS(0);
  const [hoverIdx, setHoverIdx] = useSPS(null);

  useSPE(() => {
    const el = sectionRef.current;
    if (!el) return;
    let raf = null;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end   = vh * 0.20;
      const range = start - end;
      const p = Math.max(0, Math.min(1, (start - rect.top) / range));
      setProgress(p);
    };
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Eased scroll progress
  const eased = progress < 0.5
    ? 2 * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 2) / 2;
  const currentMin = eased * totalMin;

  let scrollIdx = movements.findIndex((m) => currentMin >= m.start && currentMin < m.end);
  if (scrollIdx < 0) scrollIdx = currentMin <= 0 ? 0 : movements.length - 1;
  // hover overrides scroll for the centre card + active label
  const activeIdx = hoverIdx != null ? hoverIdx : scrollIdx;
  const active = movements[activeIdx];
  const captionHtml = SESSION.descriptionShort.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Geometry — tighter, more refined
  const R = 184;
  const STROKE = 1.5;
  const TRACK_STROKE = 1;
  const LABEL_R = R + 66;
  const C = R + 110;
  const SIZE = C * 2;

  const minuteToAngle = (min) => (min / totalMin) * 360 - 90;
  const polar = (radius, angleDeg) => {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: C + radius * Math.cos(rad), y: C + radius * Math.sin(rad) };
  };
  const arcPath = (startMin, endMin, radius) => {
    const a1 = minuteToAngle(startMin);
    const a2 = minuteToAngle(Math.max(endMin, startMin + 0.01));
    const p1 = polar(radius, a1);
    const p2 = polar(radius, a2);
    const large = endMin - startMin > totalMin / 2 ? 1 : 0;
    return `M ${p1.x} ${p1.y} A ${radius} ${radius} 0 ${large} 1 ${p2.x} ${p2.y}`;
  };

  const handAngle = minuteToAngle(currentMin);
  const handTip = polar(R, handAngle);
  const progressEndMin = Math.max(0.01, currentMin);
  const beforeMinute0 = currentMin <= 0.05;

  return (
    <section className="s-timeline-dial" ref={sectionRef}>
      <div className="s-tld-sticky">
        <div className="s-tld-inner">
          <div className="s-tld-head">
            <div className="s-section-eye"><span className="sep" />What we'll do together</div>
            <h2 className="s-section-h2">The hour, in <em>{movements.length} movements</em></h2>
            <p className="s-tl-caption" dangerouslySetInnerHTML={{ __html: captionHtml }} />
          </div>

          <div className="s-tld-stage">
            <svg className="s-tld-svg" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden>
              <defs>
                <radialGradient id="tld-halo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--royale-green)" stopOpacity="0.07" />
                  <stop offset="60%" stopColor="var(--royale-green)" stopOpacity="0.02" />
                  <stop offset="100%" stopColor="var(--royale-green)" stopOpacity="0" />
                </radialGradient>
                <filter id="tld-tip-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
              </defs>

              {/* halo behind dial */}
              <circle cx={C} cy={C} r={R + 80} fill="url(#tld-halo)" />

              {/* faint North Star watermark — small, tucked centre */}
              <g transform={`translate(${C - 110} ${C - 110}) scale(0.215)`} opacity={0.035}>
                <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="var(--royale-green)"/>
              </g>

              {/* 60 minute ticks, hierarchy */}
              {Array.from({ length: 60 }, (_, i) => {
                const a = (i * 6 - 90) * Math.PI / 180;
                const isQuarter = i % 15 === 0;
                const isMajor = i % 5 === 0;
                const inner = R - (isQuarter ? 14 : isMajor ? 9 : 5);
                const outer = R - 2;
                return (
                  <line
                    key={i}
                    x1={C + inner * Math.cos(a)} y1={C + inner * Math.sin(a)}
                    x2={C + outer * Math.cos(a)} y2={C + outer * Math.sin(a)}
                    stroke="var(--sand-400)"
                    strokeWidth={isQuarter ? 1.2 : isMajor ? 0.8 : 0.5}
                    opacity={isQuarter ? 0.65 : isMajor ? 0.45 : 0.22}
                  />
                );
              })}

              {/* base ring */}
              <circle cx={C} cy={C} r={R} fill="none" stroke="var(--sand-300)" strokeWidth={TRACK_STROKE} opacity={0.5} />

              {/* movement boundary marks — subtle radial ticks */}
              {movements.map((m, i) => {
                if (i === 0) return null;
                const a = minuteToAngle(m.start) * Math.PI / 180;
                const inner = R - 4;
                const outer = R + 6;
                return (
                  <line
                    key={`bnd-${i}`}
                    x1={C + inner * Math.cos(a)} y1={C + inner * Math.sin(a)}
                    x2={C + outer * Math.cos(a)} y2={C + outer * Math.sin(a)}
                    stroke="var(--sand-400)"
                    strokeWidth={1}
                    opacity={0.75}
                  />
                );
              })}

              {/* progress arc — soft trailing green */}
              {!beforeMinute0 && (
                <path
                  d={arcPath(0, progressEndMin, R)}
                  fill="none"
                  stroke="var(--royale-green)"
                  strokeWidth={STROKE}
                  strokeLinecap="round"
                  opacity={0.85}
                />
              )}

              {/* current-movement arc highlight — thicker */}
              {!beforeMinute0 && (
                <path
                  d={arcPath(active.start, Math.min(currentMin, active.end), R)}
                  fill="none"
                  stroke="var(--royale-green)"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              )}

              {/* hand tip — refined concentric glow */}
              {!beforeMinute0 && (
                <g>
                  <circle cx={handTip.x} cy={handTip.y} r={22} fill="var(--royale-green)" opacity={0.08} filter="url(#tld-tip-glow)" />
                  <circle cx={handTip.x} cy={handTip.y} r={14} fill="var(--royale-green)" opacity={0.15} />
                  <circle cx={handTip.x} cy={handTip.y} r={7} fill="var(--royale-green)" opacity={0.30} />
                  <circle cx={handTip.x} cy={handTip.y} r={4} fill="var(--royale-green)" />
                </g>
              )}

              {/* opening dot at 12 — always visible */}
              <circle cx={polar(R, -90).x} cy={polar(R, -90).y} r={2.5} fill="var(--royale-green)" opacity={0.65} />
            </svg>

            {/* labels around the ring */}
            {movements.map((m, i) => {
              const mid = (m.start + m.end) / 2;
              const a = minuteToAngle(mid);
              const p = polar(LABEL_R, a);
              const isActive = i === activeIdx;
              const isPassed = currentMin >= m.end;
              const isCurrent = scrollIdx === i;
              return (
                <button
                  key={i}
                  type="button"
                  className={
                    "s-tld-label"
                    + (isActive ? " active" : "")
                    + (isPassed ? " passed" : "")
                    + (isCurrent && !beforeMinute0 ? " current" : "")
                  }
                  style={{ left: `${(p.x / SIZE) * 100}%`, top: `${(p.y / SIZE) * 100}%` }}
                  onMouseEnter={() => setHoverIdx(i)}
                  onMouseLeave={() => setHoverIdx(null)}
                  onFocus={() => setHoverIdx(i)}
                  onBlur={() => setHoverIdx(null)}
                  aria-label={`${m.name}, ${m.mins} minutes`}
                >
                  <span className="s-tld-label-dot" />
                  <span className="s-tld-label-mins">{m.mins.replace(" — ", "–")}</span>
                  <span className="s-tld-label-name">{m.name}</span>
                </button>
              );
            })}

            {/* centre focus */}
            <div className="s-tld-centre">
              <div className="s-tld-centre-card" key={activeIdx}>
                <div className="s-tld-centre-eye">
                  <span className="s-tld-centre-num">{String(activeIdx + 1).padStart(2, "0")}</span>
                  <span className="s-tld-centre-divider" />
                  <span className="s-tld-centre-of">of {String(movements.length).padStart(2, "0")}</span>
                </div>
                <div className="s-tld-centre-name">{active.name}</div>
                <div className="s-tld-centre-mins">{active.mins} min</div>
                <p className="s-tld-centre-desc">{active.desc}</p>
              </div>
            </div>
          </div>

          <div className="s-tld-footnote">
            <span className="s-tld-footnote-dot" />
            <span className="s-tld-footnote-text">
              Scroll to walk the hour
              <span className="s-tld-footnote-sep">·</span>
              <em>Hover a movement to preview</em>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── REACTIONS — featured + 3 supporting reviews ───
const SReactions = () => {
  const featured = SESSION.reactions.find(r => r.featured) || SESSION.reactions[0];
  const supporting = SESSION.reactions.filter(r => r !== featured).slice(0, 3);

  const stars = (n) => Array.from({ length: 5 }, (_, i) => (
    <SIco.starS key={i} className={i < n ? "" : "empty"} />
  ));

  return (
    <section className="s-rx">
      <div className="s-rx-inner">
        <div className="s-rx-head">
          <div className="s-rx-head-l">
            <div className="s-section-eye"><span className="sep" />What landed afterwards</div>
            <h2 className="s-section-h2">Notes from <em>Aaron's hours</em></h2>
          </div>
          <div className="s-rx-agg">
            <div className="s-rx-agg-row">
              <span className="s-rx-agg-num">{AARON.rating}</span>
              <SRatingStars value={AARON.rating} />
            </div>
            <div className="s-rx-agg-meta">
              <em>across</em> {AARON.reviews} <em>reviews of Aaron's work</em>
            </div>
          </div>
        </div>

        <article className="s-rx-featured">
          <div className="s-rx-stars">{stars(featured.rating)}</div>
          <p className="s-rx-featured-quote">"{featured.text}"</p>
          <div className="s-rx-attr">
            <div className="s-rx-attr-av">{featured.name[0]}</div>
            <div className="s-rx-attr-text">
              <span className="s-rx-attr-name">{featured.name}<span className="s-rx-attr-where"> · {featured.where}</span></span>
              <span className="s-rx-attr-meta">{featured.hour} · {featured.when}</span>
            </div>
          </div>
        </article>

        <div className="s-rx-row">
          {supporting.map((r, i) => (
            <article key={i} className="s-rx-card">
              <div className="s-rx-stars small">{stars(r.rating)}</div>
              <p className="s-rx-card-quote">"{r.text}"</p>
              <div className="s-rx-attr small">
                <div className="s-rx-attr-av">{r.name[0]}</div>
                <div className="s-rx-attr-text">
                  <span className="s-rx-attr-name">{r.name}<span className="s-rx-attr-where"> · {r.where}</span></span>
                  <span className="s-rx-attr-meta">{r.hour}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="s-rx-foot">
          <button className="s-rx-all">
            Read all {AARON.reviews} reviews of Aaron's work <SIco.arrRsm />
          </button>
        </div>
      </div>
    </section>
  );
};

// ─── FRAME — compact merged practicalities + care ───
const SFrame = () => {
  const t = SESSION.thingsToKnow;
  return (
    <section className="s-frame">
      <div className="s-frame-inner">
        <div className="s-section-eye" style={{ textAlign: 'center', justifyContent: 'center', display: 'flex' }}>
          <span className="sep" />The frame around the work
        </div>
        <h2 className="s-section-h2" style={{ textAlign: 'center', margin: '12px auto 8px' }}>
          What you'll need, <em>and how we hold it</em>
        </h2>

        <div className="s-frame-cols">
          <div>
            <div className="s-frame-col-head">Before, nearby, after</div>
            <div className="s-frame-rows">
              <div className="s-frame-row">
                <div className="ic"><SIco.clock /></div>
                <div className="s-frame-row-text">
                  <strong>Before</strong>
                  {t.prep.text}
                </div>
              </div>
              <div className="s-frame-row">
                <div className="ic"><SIco.person /></div>
                <div className="s-frame-row-text">
                  <strong>Have nearby</strong>
                  {t.bring.text}
                </div>
              </div>
              <div className="s-frame-row">
                <div className="ic"><SIco.envelope /></div>
                <div className="s-frame-row-text">
                  <strong>After</strong>
                  {t.aftercare.text}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="s-frame-col-head">How we hold it</div>
            <div className="s-frame-rows">
              {SESSION.intakeForm.on && (
                <div className="s-frame-row">
                  <div className="ic"><SIco.notes /></div>
                  <div className="s-frame-row-text">
                    <strong>A short intake before we begin</strong>
                    A few questions Aaron reads ahead — so the hour can shape itself around you.
                  </div>
                </div>
              )}
              {SESSION.consentForm.on && (
                <div className="s-frame-row">
                  <div className="ic"><SIco.shield /></div>
                  <div className="s-frame-row-text">
                    <strong>Heelar's standard consent</strong>
                    Signed once on first booking. <em>Nothing recorded, here.</em>
                  </div>
                </div>
              )}
              <div className="s-frame-row">
                <div className="ic"><SIco.recordOff /></div>
                <div className="s-frame-row-text">
                  <strong>Aaron doesn't record</strong>
                  What happens in the room stays there.
                </div>
              </div>
              {SESSION.postNote.on && (
                <div className="s-frame-row">
                  <div className="ic"><SIco.envelope /></div>
                  <div className="s-frame-row-text">
                    <strong>A morning-after note</strong>
                    A short letter from Aaron the day after — <em>a single thing to carry.</em>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── BREATH DIVIDER ───
const SBreath = () => (
  <div className="s-breath-line" aria-hidden>
    <svg viewBox="0 0 280 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <path d="M0 14 Q 30 14 40 8 T 70 14 T 100 14 Q 130 14 140 4 Q 150 14 170 14 T 200 14 T 240 14 L 280 14" />
    </svg>
  </div>
);

window.SChrome = SChrome;
window.SHero = SHero;
window.SLetter = SLetter;
window.STimeline = STimeline;
window.SReactions = SReactions;
window.SFrame = SFrame;
window.SBreath = SBreath;
