/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Workshop detail page · part A
// Chrome, hero, description, timeline, reactions.
// ════════════════════════════════════════════════════════════

const WORKSHOP = window.WORKSHOP;
const YARA = window.YARA;
const WIco = window.WIco;
const WRatingStars = window.WRatingStars;
const { useState: useWPS_A, useEffect: useWPE_A, useRef: useWPR_A } = React;

const WChrome = () => (
  <div className="chrome">
    <div className="chrome-left">
      <div className="star-mark"><WIco.starN /></div>
      <div className="chrome-sep" />
      <div className="crumb">
        <a>Workshops</a>
        <span className="crumb-sep">/</span>
        <a>{YARA.name}</a>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">{WORKSHOP.title.lead} {WORKSHOP.title.tail}</span>
      </div>
    </div>
    <div className="chrome-right">
      <div className="chrome-tier"><span className="dot" />Workshop</div>
      <button className="chrome-btn" aria-label="Search"><WIco.search /></button>
      <button className="chrome-btn" aria-label="Share"><WIco.share /></button>
      <button className="chrome-btn" aria-label="Save"><WIco.bookmark /></button>
      <button className="chrome-btn" aria-label="More"><WIco.more /></button>
    </div>
  </div>
);

const WHero = ({ avail = 'open' }) => (
  <section className="s-hero">
    <div className="s-bento">
      {WORKSHOP.gallery.slice(0, 5).map((src, i) => (
        <div key={i} className={`s-bento-tile t${i+1}`}><img src={src} alt="" /></div>
      ))}
      <div className="s-bento-pillar">{WORKSHOP.pillar}</div>
      <button className="s-bento-gallery-link"><WIco.gallery /> See all {WORKSHOP.gallery.length}</button>
    </div>
    <div className="s-hero-below">
      <div className="s-hero-title-block">
        <div className="s-hero-eyebrow">
          Online workshop<span className="sep" /><em>with {YARA.name}</em>
        </div>
        <h1 className="s-hero-title">
          {WORKSHOP.title.lead} <em>{WORKSHOP.title.tail}</em>
        </h1>
        <p className="s-hero-tagline">{WORKSHOP.tagline}</p>
        {WORKSHOP.tags && WORKSHOP.tags.length > 0 && (
          <div className="s-hero-tags">
            {WORKSHOP.tags.map((t, i) => <span key={i} className="s-hero-tag">{t}</span>)}
          </div>
        )}
      </div>
      <div className="s-hero-meta">
        <div className="s-hero-meta-left">
          <div className="s-hero-byline">
            <div className="by-av"><img src={YARA.portrait} alt={YARA.name} /></div>
            <div>
              <span className="by-name">{YARA.name}</span>
              <span className="by-where">{YARA.modality}</span>
            </div>
            <div className="by-stand">
              <WIco.starS className="star" />
              <strong>{YARA.rating}</strong>
              <em>· {YARA.reviews} reviews</em>
            </div>
          </div>
          <div className="s-hero-facts">
            <div className="s-fact"><WIco.calendar /><span><strong>{WORKSHOP.date}</strong> <em>{WORKSHOP.startTime}–{WORKSHOP.endTime}</em></span></div>
            <div className="s-fact"><WIco.clock /><span><strong>{WORKSHOP.durationLabel}</strong></span></div>
            <div className="s-fact"><WIco.group /><span><strong>{WORKSHOP.seatsRemaining} of {WORKSHOP.capacity}</strong> <em>seats remaining</em></span></div>
            <div className="s-fact"><WIco.video /><span><strong>Online</strong> <em>Heelar's room</em></span></div>
          </div>
        </div>
        <div className="s-hero-cta">
          <div className="s-hero-cta-price">
            <span className="s-price-num">{WORKSHOP.price}</span>
            <span className="s-price-cur">{WORKSHOP.currency}</span>
            <span className="s-price-per">per ticket</span>
          </div>
          {avail === 'soldout' ? (
            <button className="s-book-primary">Join the waitlist <WIco.arrRsm /></button>
          ) : avail === 'paused' ? (
            <button className="s-book-primary">Notify me when Yara returns <WIco.arrRsm /></button>
          ) : (<>
          <button className="s-book-primary" onClick={() => window.heelarOpenApply && window.heelarOpenApply()}>
            Apply for a seat <WIco.arrRsm />
          </button>
          {WORKSHOP.scholarshipSlots > 0 && (
            <button className="s-book-secondary">
              Or: <em>apply for a scholarship seat</em>
            </button>
          )}
          </>)}
        </div>
      </div>
    </div>
  </section>
);

const WLetter = () => {
  const intentHtml = WORKSHOP.intent
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
  return (
    <section className="s-desc w-desc">
      <div className="s-desc-inner">
        <div className="s-desc-head">
          <div className="s-section-eye"><span className="sep" />What this evening is</div>
          <h2 className="s-section-h2">A quiet room, <em>and a slow two hours</em></h2>
        </div>
        <div className="s-desc-grid">
          <div className="s-desc-image">
            <div className="s-desc-image-wrap">
              <img src={WORKSHOP.gallery[5] || WORKSHOP.gallery[2]} alt="" />
            </div>
            <div className="s-desc-sig">
              <div className="s-desc-sig-av"><img src={YARA.portrait} alt="" /></div>
              <div className="s-desc-sig-text">
                <span className="s-desc-sig-name">Yara</span>
                <span className="s-desc-sig-where">Cairo · before applying, with you</span>
              </div>
            </div>
            <blockquote className="w-desc-pull">
              <span className="w-desc-pull-mark">"</span>
              <p>{WORKSHOP.pullQuote}</p>
              <span className="w-desc-pull-attr">A line Yara opens with</span>
            </blockquote>
            <div className="w-desc-stats">
              <div className="w-desc-stat">
                <span className="w-desc-stat-num">9</span>
                <span className="w-desc-stat-label">years holding<br/><em>this work</em></span>
              </div>
              <div className="w-desc-stat-sep" />
              <div className="w-desc-stat">
                <span className="w-desc-stat-num">62</span>
                <span className="w-desc-stat-label">evenings held<br/><em>on Heelar</em></span>
              </div>
              <div className="w-desc-stat-sep" />
              <div className="w-desc-stat">
                <span className="w-desc-stat-num">14</span>
                <span className="w-desc-stat-label">people in<br/><em>each room</em></span>
              </div>
            </div>
          </div>
          <div className="s-desc-body">
            <p className="s-desc-intent" dangerouslySetInnerHTML={{ __html: intentHtml }} />
            <div className="w-desc-prose">
              {WORKSHOP.description.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="w-desc-tenets">
              <div className="w-desc-tenets-head">
                <span className="w-desc-tenets-eye">What we hold together</span>
                <span className="w-desc-tenets-sub">Five quiet agreements for the room</span>
              </div>
              <ol className="w-desc-tenets-list">
                {WORKSHOP.expectations.map((e, i) => (
                  <li key={i} className="w-desc-tenet">
                    <span className="w-tenet-num">{String(i+1).padStart(2,"0")}</span>
                    <span className="w-tenet-text">{e}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// — TIMELINE — scroll-revealed dial, adapted from session —
const WTimeline = () => {
  const movements = WORKSHOP.movements;
  const totalMin = movements[movements.length - 1].end;
  const sectionRef = useWPR_A(null);
  const [progress, setProgress] = useWPS_A(0);
  const [hoverIdx, setHoverIdx] = useWPS_A(null);

  useWPE_A(() => {
    const el = sectionRef.current;
    if (!el) return;
    let raf = null;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85, end = vh * 0.20;
      const range = start - end;
      const p = Math.max(0, Math.min(1, (start - rect.top) / range));
      setProgress(p);
    };
    const onScroll = () => { if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
  const currentMin = eased * totalMin;
  let scrollIdx = movements.findIndex((m) => currentMin >= m.start && currentMin < m.end);
  if (scrollIdx < 0) scrollIdx = currentMin <= 0 ? 0 : movements.length - 1;
  const activeIdx = hoverIdx != null ? hoverIdx : scrollIdx;
  const active = movements[activeIdx];
  const captionHtml = WORKSHOP.descriptionShort.replace(/\*(.+?)\*/g, '<em>$1</em>');

  const R = 184, STROKE = 1.5, TRACK_STROKE = 1, LABEL_R = R + 66;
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
            <div className="s-section-eye"><span className="sep" />The shape of the evening</div>
            <h2 className="s-section-h2">Two hours, in <em>{movements.length} movements</em></h2>
            <p className="s-tl-caption" dangerouslySetInnerHTML={{ __html: captionHtml }} />
          </div>
          <div className="s-tld-stage">
            <svg className="s-tld-svg" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden>
              <defs>
                <radialGradient id="tld-halo-w" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--accent-workshop, #A96127)" stopOpacity="0.07"/>
                  <stop offset="60%" stopColor="var(--accent-workshop, #A96127)" stopOpacity="0.02"/>
                  <stop offset="100%" stopColor="var(--accent-workshop, #A96127)" stopOpacity="0"/>
                </radialGradient>
                <filter id="tld-tip-glow-w" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
              </defs>
              <circle cx={C} cy={C} r={R + 80} fill="url(#tld-halo-w)" />
              <g transform={`translate(${C - 110} ${C - 110}) scale(0.215)`} opacity={0.035}>
                <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="var(--accent-workshop, #A96127)"/>
              </g>
              {Array.from({ length: 60 }, (_, i) => {
                const a = (i * 6 - 90) * Math.PI / 180;
                const isQuarter = i % 15 === 0, isMajor = i % 5 === 0;
                const inner = R - (isQuarter ? 14 : isMajor ? 9 : 5);
                const outer = R - 2;
                return (
                  <line key={i}
                    x1={C + inner * Math.cos(a)} y1={C + inner * Math.sin(a)}
                    x2={C + outer * Math.cos(a)} y2={C + outer * Math.sin(a)}
                    stroke="var(--sand-400)"
                    strokeWidth={isQuarter ? 1.2 : isMajor ? 0.8 : 0.5}
                    opacity={isQuarter ? 0.65 : isMajor ? 0.45 : 0.22}/>
                );
              })}
              <circle cx={C} cy={C} r={R} fill="none" stroke="var(--sand-300)" strokeWidth={TRACK_STROKE} opacity={0.5} />
              {movements.map((m, i) => {
                if (i === 0) return null;
                const a = minuteToAngle(m.start) * Math.PI / 180;
                return (
                  <line key={`bnd-${i}`}
                    x1={C + (R - 4) * Math.cos(a)} y1={C + (R - 4) * Math.sin(a)}
                    x2={C + (R + 6) * Math.cos(a)} y2={C + (R + 6) * Math.sin(a)}
                    stroke="var(--sand-400)" strokeWidth={1} opacity={0.75}/>
                );
              })}
              {!beforeMinute0 && (
                <path d={arcPath(0, progressEndMin, R)} fill="none"
                  stroke="var(--accent-workshop, #A96127)" strokeWidth={STROKE}
                  strokeLinecap="round" opacity={0.85}/>
              )}
              {!beforeMinute0 && (
                <path d={arcPath(active.start, Math.min(currentMin, active.end), R)}
                  fill="none" stroke="var(--accent-workshop, #A96127)"
                  strokeWidth={3.5} strokeLinecap="round"/>
              )}
              {!beforeMinute0 && (
                <g>
                  <circle cx={handTip.x} cy={handTip.y} r={22} fill="var(--accent-workshop, #A96127)" opacity={0.08} filter="url(#tld-tip-glow-w)"/>
                  <circle cx={handTip.x} cy={handTip.y} r={14} fill="var(--accent-workshop, #A96127)" opacity={0.15}/>
                  <circle cx={handTip.x} cy={handTip.y} r={7} fill="var(--accent-workshop, #A96127)" opacity={0.30}/>
                  <circle cx={handTip.x} cy={handTip.y} r={4} fill="var(--accent-workshop, #A96127)"/>
                </g>
              )}
              <circle cx={polar(R, -90).x} cy={polar(R, -90).y} r={2.5} fill="var(--accent-workshop, #A96127)" opacity={0.65}/>
            </svg>
            {movements.map((m, i) => {
              const mid = (m.start + m.end) / 2;
              const a = minuteToAngle(mid);
              const p = polar(LABEL_R, a);
              const isActive = i === activeIdx;
              const isPassed = currentMin >= m.end;
              const isCurrent = scrollIdx === i;
              return (
                <button key={i} type="button"
                  className={"s-tld-label" + (isActive ? " active" : "") + (isPassed ? " passed" : "") + (isCurrent && !beforeMinute0 ? " current" : "")}
                  style={{ left: `${(p.x / SIZE) * 100}%`, top: `${(p.y / SIZE) * 100}%` }}
                  onMouseEnter={() => setHoverIdx(i)}
                  onMouseLeave={() => setHoverIdx(null)}
                  aria-label={`${m.name}, ${m.mins}`}>
                  <span className="s-tld-label-dot" />
                  <span className="s-tld-label-mins">{m.mins}</span>
                  <span className="s-tld-label-name">{m.name}</span>
                </button>
              );
            })}
            <div className="s-tld-centre">
              <div className="s-tld-centre-card" key={activeIdx}>
                <div className="s-tld-centre-eye">
                  <span className="s-tld-centre-num">{String(activeIdx + 1).padStart(2, "0")}</span>
                  <span className="s-tld-centre-divider" />
                  <span className="s-tld-centre-of">of {String(movements.length).padStart(2, "0")}</span>
                </div>
                <div className="s-tld-centre-name">{active.name}</div>
                <div className="s-tld-centre-mins">{active.mins}</div>
                <p className="s-tld-centre-desc">{active.desc}</p>
              </div>
            </div>
          </div>
          <div className="s-tld-footnote">
            <span className="s-tld-footnote-dot" />
            <span className="s-tld-footnote-text">
              Scroll to walk the evening
              <span className="s-tld-footnote-sep">·</span>
              <em>Hover a movement to preview</em>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

const WReactions = () => {
  const featured = WORKSHOP.reactions.find(r => r.featured) || WORKSHOP.reactions[0];
  const supporting = WORKSHOP.reactions.filter(r => r !== featured).slice(0, 3);
  const stars = (n) => Array.from({ length: 5 }, (_, i) => (
    <WIco.starS key={i} className={i < n ? "" : "empty"} />
  ));
  return (
    <section className="s-rx">
      <div className="s-rx-inner">
        <div className="s-rx-head">
          <div className="s-rx-head-l">
            <div className="s-section-eye"><span className="sep" />What landed afterwards</div>
            <h2 className="s-section-h2">Notes from <em>Yara's evenings</em></h2>
          </div>
          <div className="s-rx-agg">
            <div className="s-rx-agg-row">
              <span className="s-rx-agg-num">{YARA.rating}</span>
              <WRatingStars value={YARA.rating} />
            </div>
            <div className="s-rx-agg-meta">
              <em>across</em> {YARA.reviews} <em>reviews of Yara's work</em>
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
            Read all {YARA.reviews} reviews of Yara's work <WIco.arrRsm />
          </button>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { WChrome, WHero, WLetter, WTimeline, WReactions });
