/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Course page · part A
// Chrome, hero, description, preview player, curriculum tree.
// ════════════════════════════════════════════════════════════
const COURSE = window.COURSE;
const EIRA = window.EIRA;
const CIco = window.CIco;
const CRatingStars = window.CRatingStars;
const { useState: useCPS_A, useEffect: useCPE_A, useRef: useCPR_A, useMemo: useCPM_A } = React;

const CChrome = () => (
  <div className="chrome">
    <div className="chrome-left">
      <div className="star-mark"><CIco.starN /></div>
      <div className="chrome-sep" />
      <div className="crumb">
        <a>Courses</a>
        <span className="crumb-sep">/</span>
        <a>{EIRA.name}</a>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">{COURSE.title.lead} {COURSE.title.tail}</span>
      </div>
    </div>
    <div className="chrome-right">
      <div className="chrome-tier"><span className="dot" />Course</div>
      <button className="chrome-btn" aria-label="Search"><CIco.search /></button>
      <button className="chrome-btn" aria-label="Share"><CIco.share /></button>
      <button className="chrome-btn" aria-label="Save"><CIco.bookmark /></button>
      <button className="chrome-btn" aria-label="More"><CIco.more /></button>
    </div>
  </div>
);

const CHero = ({ avail = 'open' }) => (
  <section className="s-hero">
    <div className="s-bento">
      {COURSE.gallery.slice(0, 5).map((src, i) => (
        <div key={i} className={`s-bento-tile t${i+1}`}><img src={src} alt="" /></div>
      ))}
      <div className="s-bento-pillar">{COURSE.pillar}</div>
      <button className="s-bento-gallery-link"><CIco.gallery /> See all {COURSE.gallery.length}</button>
    </div>
    <div className="s-hero-below">
      <div className="s-hero-title-block">
        <div className="s-hero-eyebrow">
          Self-paced course<span className="sep" /><em>with {EIRA.name}</em>
        </div>
        <h1 className="s-hero-title">
          {COURSE.title.lead} <em>{COURSE.title.tail}</em>
        </h1>
        <p className="s-hero-tagline">{COURSE.tagline}</p>
        {COURSE.tags && COURSE.tags.length > 0 && (
          <div className="s-hero-tags">
            {COURSE.tags.map((t, i) => <span key={i} className="s-hero-tag">{t}</span>)}
          </div>
        )}
      </div>
      <div className="s-hero-meta">
        <div className="s-hero-meta-left">
          <div className="s-hero-byline">
            <div className="by-av"><img src={EIRA.portrait} alt={EIRA.name} /></div>
            <div>
              <span className="by-name">{EIRA.name}</span>
              <span className="by-where">{EIRA.modality}</span>
            </div>
            <div className="by-stand">
              <CIco.starS className="star" />
              <strong>{EIRA.rating}</strong>
              <em>· {EIRA.reviews} reviews</em>
            </div>
          </div>
          <div className="s-hero-facts">
            <div className="s-fact"><CIco.layers /><span><strong>{COURSE.modules} modules</strong> <em>· {COURSE.lessons} lessons</em></span></div>
            <div className="s-fact"><CIco.clock /><span><strong>~{COURSE.durationHours} hrs</strong> <em>total content</em></span></div>
            <div className="s-fact"><CIco.level /><span><strong>{COURSE.level}</strong> <em>level</em></span></div>
            <div className="s-fact"><CIco.refresh /><span><strong>Self-paced</strong> <em>begin when you enrol</em></span></div>
          </div>
        </div>
        <div className="s-hero-cta">
          <div className="s-hero-cta-price">
            <span className="s-price-num">{COURSE.price}</span>
            <span className="s-price-cur">{COURSE.currency}</span>
            <span className="s-price-per">or {COURSE.paymentPlans[2].installs} × {COURSE.currencySymbol}{COURSE.paymentPlans[2].perInstall}</span>
          </div>
          {avail === 'soldout' ? (
            <button className="s-book-primary">Notify me when it reopens <CIco.arrRsm /></button>
          ) : avail === 'paused' ? (
            <button className="s-book-primary">Notify me when Eira returns <CIco.arrRsm /></button>
          ) : (<>
          <button className="s-book-primary" onClick={() => window.heelarOpenEnrol && window.heelarOpenEnrol()}>
            Enrol <CIco.arrRsm />
          </button>
          <button className="s-book-secondary" onClick={() => {
            const el = document.querySelector('.c-preview');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}>
            Or: <em>try a free lesson first</em>
          </button>
          </>)}
        </div>
      </div>
    </div>
  </section>
);

const CLetter = () => {
  const intentHtml = COURSE.intent
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
  return (
    <section className="s-desc c-desc">
      <div className="s-desc-inner">
        <div className="s-desc-head">
          <div className="s-section-eye"><span className="sep" />What this course is</div>
          <h2 className="s-section-h2">Eight weeks, <em>and a daily practice you can keep</em></h2>
        </div>
        <div className="s-desc-grid">
          <div className="s-desc-image">
            <div className="s-desc-image-wrap">
              <img src={COURSE.gallery[2]} alt="" />
            </div>
            <div className="s-desc-sig">
              <div className="s-desc-sig-av"><img src={EIRA.portrait} alt="" /></div>
              <div className="s-desc-sig-text">
                <span className="s-desc-sig-name">Eira</span>
                <span className="s-desc-sig-where">Stockholm · before enrolling, with you</span>
              </div>
            </div>
            <blockquote className="w-desc-pull">
              <span className="w-desc-pull-mark">"</span>
              <p>{COURSE.pullQuote}</p>
              <span className="w-desc-pull-attr">A line Eira opens with</span>
            </blockquote>
          </div>
          <div className="s-desc-body">
            <p className="s-desc-intent" dangerouslySetInnerHTML={{ __html: intentHtml }} />
            <div className="w-desc-prose">
              {COURSE.description.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="w-desc-tenets">
              <div className="w-desc-tenets-head">
                <span className="w-desc-tenets-eye">What you'll come away with</span>
                <span className="w-desc-tenets-sub">Three honest expectations</span>
              </div>
              <ol className="w-desc-tenets-list">
                {COURSE.expectations.map((e, i) => (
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

// — PREVIEW PLAYER — the marquee Trust beat — inline play of a real free lesson —
const CPreview = () => {
  const freeRefs = COURSE.freePreviews;
  const freeLessons = freeRefs.map((ref) => ({
    ...COURSE.curriculum[ref.moduleIdx].lessons[ref.lessonIdx],
    moduleTitle: COURSE.curriculum[ref.moduleIdx].title,
    moduleIdx: ref.moduleIdx,
  }));
  const [activeIdx, setActiveIdx] = useCPS_A(0);
  const [playing, setPlaying] = useCPS_A(false);
  const [pos, setPos] = useCPS_A(0);
  const active = freeLessons[activeIdx];
  const totalSec = active.type === "video" ? 9 * 60 : 18 * 60;

  useCPE_A(() => {
    if (!playing) return;
    const id = setInterval(() => setPos((p) => (p + 0.5 >= totalSec) ? 0 : p + 0.5), 250);
    return () => clearInterval(id);
  }, [playing, totalSec]);
  useCPE_A(() => { setPos(0); setPlaying(false); }, [activeIdx]);

  // simple synthetic waveform for audio
  const wave = useCPM_A(() => Array.from({ length: 56 }, (_, i) => {
    const seeded = (n) => { const x = Math.sin(n * 1.7) * 10000; return x - Math.floor(x); };
    const pos = i / 55;
    const env = 0.35 + 0.55 * Math.sin(pos * Math.PI);
    const noise = seeded(i + 19) * 0.40 - 0.20;
    return Math.max(0.15, Math.min(0.96, env + noise));
  }), []);
  const progress = pos / totalSec;

  const fmt = (s) => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;

  return (
    <section className="c-preview">
      <div className="c-preview-inner">
        <div className="c-preview-head">
          <div className="s-section-eye"><span className="sep" />Press play before you enrol</div>
          <h2 className="s-section-h2">A real lesson, <em>for free</em></h2>
          <p className="s-tl-caption">
            Two lessons are open — Eira's introduction, and a morning practice from week two. <em>The same lessons you'll find inside the course.</em>
          </p>
        </div>

        <div className="c-preview-stage">
          <div className="c-preview-tabs">
            {freeLessons.map((l, i) => (
              <button
                key={l.id}
                type="button"
                className={"c-preview-tab" + (i === activeIdx ? " active" : "")}
                onClick={() => setActiveIdx(i)}
              >
                <span className={"c-preview-tab-icon kind-" + l.type}>
                  {l.type === "video" ? <CIco.video /> :
                   l.type === "audio" ? <CIco.audio /> :
                   l.type === "text"  ? <CIco.text /> :
                   l.type === "live"  ? <CIco.live /> : <CIco.practice />}
                </span>
                <span className="c-preview-tab-body">
                  <span className="c-preview-tab-lesson">Lesson {l.num} · {l.type}</span>
                  <span className="c-preview-tab-title">{l.title}</span>
                </span>
                <span className="c-preview-tab-dur">{l.duration}</span>
              </button>
            ))}
          </div>

          {active.type === "video" ? (
            <div className="c-preview-video">
              <img src={COURSE.gallery[0]} alt="" />
              <button className="c-preview-play-center" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>
                {playing ? <CIco.pause /> : <CIco.play />}
              </button>
              <div className="c-preview-video-meta">
                <span className="c-preview-video-eye">Lesson {active.num} · {active.duration} · free preview</span>
                <span className="c-preview-video-title">{active.title}</span>
              </div>
              <div className="c-preview-video-scrub">
                <div className="c-preview-video-track">
                  <span className="c-preview-video-fill" style={{ width: `${progress*100}%` }} />
                </div>
                <span className="c-preview-video-time">{fmt(pos)} / {active.duration}</span>
              </div>
            </div>
          ) : (
            <div className="c-preview-audio">
              <div className="c-preview-audio-cover">
                <img src={COURSE.gallery[3]} alt="" />
              </div>
              <div className="c-preview-audio-body">
                <div className="c-preview-audio-eye">Lesson {active.num} · {active.duration} · free preview</div>
                <div className="c-preview-audio-title">{active.title}</div>
                <div className="c-preview-audio-sub">From <em>{active.moduleTitle}</em> · {EIRA.name}</div>
                <div className="c-preview-audio-row">
                  <button className="c-preview-play-disk" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>
                    {playing ? <CIco.pause /> : <CIco.play />}
                  </button>
                  <div className="c-preview-audio-wave">
                    {wave.map((h, i) => {
                      const p = (i + 0.5) / wave.length;
                      const cls = "c-preview-bar" + (p < progress ? " played" : "");
                      return <span key={i} className={cls} style={{ height: `${Math.max(20, h*100)}%` }} />;
                    })}
                  </div>
                  <span className="c-preview-audio-time">{fmt(pos)}/{active.duration}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="c-preview-foot">
          If this lands, the other {COURSE.lessons - 2} lessons unlock when you enrol.
          <button className="c-preview-enrol" onClick={() => window.heelarOpenEnrol && window.heelarOpenEnrol()}>
            Enrol — {COURSE.currencySymbol}{COURSE.price} <CIco.arrRsm />
          </button>
        </div>
      </div>
    </section>
  );
};

// — CURRICULUM TREE — always-open editorial layout —
const CCurriculum = () => {
  const totalFree = COURSE.curriculum.flatMap(m => m.lessons).filter(l => l.free).length;
  return (
    <section className="c-curriculum">
      <div className="c-curriculum-inner">
        <div className="c-curriculum-head">
          <div className="s-section-eye"><span className="sep" />The whole arc</div>
          <h2 className="s-section-h2">{COURSE.modules} modules, <em>{COURSE.lessons} lessons, in order</em></h2>
          <p className="s-tl-caption">
            All unlocked the moment you enrol — return to any lesson, any time. <em>{totalFree} of them are free to try before you do.</em>
          </p>
        </div>

        <div className="c-curriculum-list">
          {COURSE.curriculum.map((m, mi) => {
            const totalDur = m.lessons.reduce((s, l) => {
              const n = parseInt(l.duration);
              return s + (isNaN(n) ? 0 : n);
            }, 0);
            return (
              <article key={m.id} className="c-module">
                <header className="c-module-head">
                  <div className="c-module-num">{String(mi+1).padStart(2,"0")}</div>
                  <div className="c-module-titles">
                    <div className="c-module-title">{m.title}</div>
                    <div className="c-module-summary">{m.summary}</div>
                  </div>
                  <div className="c-module-meta">
                    <span><strong>{m.lessons.length}</strong> lessons</span>
                    <span className="dot" />
                    <span><strong>{totalDur}</strong> min</span>
                  </div>
                </header>
                <ul className="c-lessons">
                  {m.lessons.map((l) => {
                    const Ic = l.type === "video" ? CIco.video :
                               l.type === "audio" ? CIco.audio :
                               l.type === "text"  ? CIco.text :
                               l.type === "live"  ? CIco.live : CIco.practice;
                    return (
                      <li key={l.id} className={"c-lesson" + (l.free ? " is-free" : "")}>
                        <span className="c-lesson-num">{l.num}</span>
                        <span className={"c-lesson-type kind-" + l.type} aria-label={l.type}>
                          <Ic />
                        </span>
                        <span className="c-lesson-title">{l.title}</span>
                        <span className="c-lesson-kind">{l.type}</span>
                        <span className="c-lesson-dur">{l.duration}</span>
                        <span className="c-lesson-state">
                          {l.free
                            ? <span className="c-lesson-free-pill"><CIco.play /> Free preview</span>
                            : <span className="c-lesson-lock"><CIco.lock /></span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>

        {COURSE.credential.on && (
          <div className="c-credential">
            <div className="c-credential-mark"><CIco.certificate /></div>
            <div className="c-credential-body">
              <div className="c-credential-eye">When you finish</div>
              <div className="c-credential-title">{COURSE.credential.name}</div>
              <p className="c-credential-text">{COURSE.credential.description}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

Object.assign(window, { CChrome, CHero, CLetter, CPreview, CCurriculum });
