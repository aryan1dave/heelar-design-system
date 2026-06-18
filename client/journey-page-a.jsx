/* global React */
const JOURNEY = window.JOURNEY;
const MARA = window.MARA;
const JIco = window.JIco;
const JRatingStars = window.JRatingStars;
const { useState: useJPS_A, useEffect: useJPE_A, useRef: useJPR_A, useMemo: useJPM_A } = React;

const JChrome = () => (
  <div className="chrome">
    <div className="chrome-left">
      <div className="star-mark"><JIco.starN /></div>
      <div className="chrome-sep" />
      <div className="crumb">
        <a>Journeys</a>
        <span className="crumb-sep">/</span>
        <a>{MARA.name}</a>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">{JOURNEY.title.lead}</span>
      </div>
    </div>
    <div className="chrome-right">
      <div className="chrome-tier"><span className="dot" />Journey</div>
      <button className="chrome-btn" aria-label="Search"><JIco.search /></button>
      <button className="chrome-btn" aria-label="Share"><JIco.share /></button>
      <button className="chrome-btn" aria-label="Save"><JIco.bookmark /></button>
      <button className="chrome-btn" aria-label="More"><JIco.more /></button>
    </div>
  </div>
);

const JHero = ({ avail = 'open' }) => (
  <section className="s-hero">
    <div className="s-bento">
      {JOURNEY.gallery.slice(0, 5).map((src, i) => (
        <div key={i} className={`s-bento-tile t${i+1}`}><img src={src} alt="" /></div>
      ))}
      <div className="s-bento-pillar">{JOURNEY.pillar}</div>
      <button className="s-bento-gallery-link"><JIco.gallery /> See all {JOURNEY.gallery.length}</button>
    </div>
    <div className="s-hero-below">
      <div className="s-hero-title-block">
        <div className="s-hero-eyebrow">A guided journey<span className="sep" /><em>with {MARA.name}</em></div>
        <h1 className="s-hero-title">{JOURNEY.title.lead} <em>{JOURNEY.title.tail}</em></h1>
        <p className="s-hero-tagline">{JOURNEY.tagline}</p>
        {JOURNEY.tags && JOURNEY.tags.length > 0 && (
          <div className="s-hero-tags">
            {JOURNEY.tags.map((t, i) => <span key={i} className="s-hero-tag">{t}</span>)}
          </div>
        )}
      </div>
      <div className="s-hero-meta">
        <div className="s-hero-meta-left">
          <div className="s-hero-byline">
            <div className="by-av"><img src={MARA.portrait} alt={MARA.name} /></div>
            <div>
              <span className="by-name">{MARA.name}</span>
              <span className="by-where">{MARA.modality}</span>
            </div>
            <div className="by-stand">
              <JIco.starS className="star" />
              <strong>{MARA.rating}</strong>
              <em>· {MARA.reviews} reviews</em>
            </div>
          </div>
          <div className="s-hero-facts">
            <div className="s-fact"><JIco.calendar /><span><strong>{JOURNEY.weeks} weeks</strong> <em>· {JOURNEY.chapters} chapters</em></span></div>
            <div className="s-fact"><JIco.envelope /><span><strong>{JOURNEY.weeks} letters</strong> <em>· one each Sunday</em></span></div>
            <div className="s-fact"><JIco.audio /><span><strong>{JOURNEY.weeks} audio practices</strong> <em>· short, in Mara's voice</em></span></div>
            <div className="s-fact"><JIco.video /><span><strong>{JOURNEY.oneToOneCalls} private hours</strong> <em>· 1:1 with Mara</em></span></div>
          </div>
        </div>
        <div className="s-hero-cta">
          <div className="s-hero-cta-price">
            <span className="s-price-num">{JOURNEY.price}</span>
            <span className="s-price-cur">{JOURNEY.currency}</span>
            <span className="s-price-per">or 3 × {JOURNEY.currencySymbol}{JOURNEY.paymentPlans[1].perInstall}</span>
          </div>
          {avail === 'soldout' ? (
            <button className="s-book-primary">Join the next cohort’s list <JIco.arrRsm /></button>
          ) : avail === 'paused' ? (
            <button className="s-book-primary">Notify me when Mara returns <JIco.arrRsm /></button>
          ) : (<>
          <button className="s-book-primary" onClick={() => window.heelarOpenEnrol && window.heelarOpenEnrol()}>
            Begin the journey <JIco.arrRsm />
          </button>
          <button className="s-book-secondary">
            <em>30-day refund · no questions</em>
          </button>
          </>)}
        </div>
      </div>
    </div>
  </section>
);

const JLetter = () => {
  const intentHtml = JOURNEY.intent
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
  return (
    <section className="s-desc j-desc">
      <div className="s-desc-inner">
        <div className="s-desc-head">
          <div className="s-section-eye"><span className="sep" />What this journey is</div>
          <h2 className="s-section-h2">Twelve weeks, <em>held by one woman who knows the territory</em></h2>
        </div>
        <div className="s-desc-grid">
          <div className="s-desc-image">
            <div className="s-desc-image-wrap">
              <img src={JOURNEY.gallery[5] || JOURNEY.gallery[2]} alt="" />
            </div>
            <div className="s-desc-sig">
              <div className="s-desc-sig-av"><img src={MARA.portrait} alt="" /></div>
              <div className="s-desc-sig-text">
                <span className="s-desc-sig-name">Mara</span>
                <span className="s-desc-sig-where">Toronto · before enrolling, with you</span>
              </div>
            </div>
            <blockquote className="w-desc-pull">
              <span className="w-desc-pull-mark">"</span>
              <p>{JOURNEY.pullQuote}</p>
              <span className="w-desc-pull-attr">A line Mara opens with</span>
            </blockquote>
            <div className="w-desc-stats">
              <div className="w-desc-stat">
                <span className="w-desc-stat-num">12</span>
                <span className="w-desc-stat-label">years holding<br/><em>this work</em></span>
              </div>
              <div className="w-desc-stat-sep" />
              <div className="w-desc-stat">
                <span className="w-desc-stat-num">{MARA.reviews}</span>
                <span className="w-desc-stat-label">women have<br/><em>walked this arc</em></span>
              </div>
              <div className="w-desc-stat-sep" />
              <div className="w-desc-stat">
                <span className="w-desc-stat-num">{JOURNEY.weeks}</span>
                <span className="w-desc-stat-label">weeks held<br/><em>across the journey</em></span>
              </div>
            </div>
          </div>
          <div className="s-desc-body">
            <p className="s-desc-intent" dangerouslySetInnerHTML={{ __html: intentHtml }} />
            <div className="w-desc-prose">
              {JOURNEY.description.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="w-desc-tenets">
              <div className="w-desc-tenets-head">
                <span className="w-desc-tenets-eye">How the journey holds you</span>
                <span className="w-desc-tenets-sub">Five quiet agreements</span>
              </div>
              <ol className="w-desc-tenets-list">
                {JOURNEY.expectations.map((e, i) => (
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

// — THE ARC — 12 weeks across 4 chapters, the marquee moment —
const JArc = () => {
  return (
    <section className="j-arc">
      <div className="j-arc-inner">
        <div className="j-arc-head">
          <div className="s-section-eye"><span className="sep" />The arc</div>
          <h2 className="s-section-h2">Twelve weeks, <em>four chapters</em></h2>
          <p className="s-tl-caption">
            Each week arrives Sunday at 8am — a letter, a short practice, a single reflection prompt. <em>Three of the weeks include a private hour with Mara.</em>
          </p>
        </div>

        <div className="j-arc-chapters">
          {JOURNEY.arc.map((ch, ci) => (
            <article key={ch.id} className="j-arc-chapter">
              <header className="j-arc-chapter-head">
                <div className="j-arc-chapter-eye">
                  <span className="j-arc-chapter-num">{String(ci+1).padStart(2,"0")}</span>
                  <span className="j-arc-chapter-of">of {String(JOURNEY.chapters).padStart(2,"0")}</span>
                </div>
                <h3 className="j-arc-chapter-title">{ch.title}</h3>
                <p className="j-arc-chapter-summary">{ch.summary}</p>
              </header>
              <ol className="j-arc-weeks">
                {ch.weeks.map((w) => (
                  <li key={w.n} className={"j-arc-week" + (w.note ? " has-note" : "")}>
                    <span className="j-arc-week-num">Week {w.n}</span>
                    <span className="j-arc-week-title">{w.title}</span>
                    {w.note && (
                      <span className="j-arc-week-note">
                        <JIco.video /> {w.note}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

// — INSIDE A TYPICAL WEEK — vertical timeline of the three moments —
const JTypical = () => (
  <section className="j-typical">
    <div className="j-typical-inner">
      <div className="j-typical-head">
        <div className="s-section-eye"><span className="sep" />Inside a typical week</div>
        <h2 className="s-section-h2">A small, <em>weekly rhythm</em></h2>
        <p className="s-tl-caption">Three quiet moments across the week — about thirty to forty-five minutes in total. <em>Everything arrives in your local time.</em></p>
      </div>

      <div className="j-typical-stage">
        <div className="j-typical-stagebg" aria-hidden>
          <img src={JOURNEY.gallery[3]} alt="" />
        </div>

        <ol className="j-typical-timeline">
          {JOURNEY.typicalWeek.map((t, i) => {
            const Ic = JIco[t.icon] || JIco.envelope;
            const meta = i === 0 ? "10 — 12 min read · in Mara's voice"
                       : i === 1 ? "8 — 15 min · guided · best lain down"
                       : "One question · your own time";
            return (
              <li key={i} className="j-typical-node">
                <div className="j-typical-node-marker">
                  <span className="j-typical-node-icon"><Ic /></span>
                  {i < JOURNEY.typicalWeek.length - 1 && <span className="j-typical-node-line" />}
                </div>
                <div className="j-typical-node-body">
                  <div className="j-typical-node-day">{t.day}<em>{i === 0 ? " at 8am" : ""}</em></div>
                  <h3 className="j-typical-node-title">{t.title}</h3>
                  <div className="j-typical-node-meta">{meta}</div>
                  <p className="j-typical-node-text">{t.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="j-typical-foot">
          <div className="j-typical-foot-stat">
            <span className="num">~40</span>
            <span className="lbl">minutes <em>across the week</em></span>
          </div>
          <div className="j-typical-foot-divider" />
          <div className="j-typical-foot-stat">
            <span className="num">12</span>
            <span className="lbl">weeks <em>of this rhythm</em></span>
          </div>
          <div className="j-typical-foot-divider" />
          <div className="j-typical-foot-stat">
            <span className="num">∞</span>
            <span className="lbl">return any time <em>· lifetime access</em></span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const JReactions = () => {
  const featured = JOURNEY.reactions.find(r => r.featured) || JOURNEY.reactions[0];
  const supporting = JOURNEY.reactions.filter(r => r !== featured).slice(0, 3);
  const stars = (n) => Array.from({ length: 5 }, (_, i) => (
    <JIco.starS key={i} className={i < n ? "" : "empty"} />
  ));
  return (
    <section className="s-rx">
      <div className="s-rx-inner">
        <div className="s-rx-head">
          <div className="s-rx-head-l">
            <div className="s-section-eye"><span className="sep" />What landed after</div>
            <h2 className="s-section-h2">Notes from <em>women who walked this arc</em></h2>
          </div>
          <div className="s-rx-agg">
            <div className="s-rx-agg-row">
              <span className="s-rx-agg-num">{MARA.rating}</span>
              <JRatingStars value={MARA.rating} />
            </div>
            <div className="s-rx-agg-meta"><em>across</em> {MARA.reviews} <em>reviews</em></div>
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
          <button className="s-rx-all">Read all {MARA.reviews} reviews of Mara's work <JIco.arrRsm /></button>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { JChrome, JHero, JLetter, JArc, JTypical, JReactions });
