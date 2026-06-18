/* global React */
const CIRCLE = window.CIRCLE;
const THEO = window.THEO;
const CiIco = window.CiIco;
const CiRatingStars = window.CiRatingStars;
const { useState: useCiS_A, useEffect: useCiE_A, useRef: useCiR_A, useMemo: useCiM_A } = React;

const CiChrome = () => (
  <div className="chrome">
    <div className="chrome-left">
      <div className="star-mark"><CiIco.starN /></div>
      <div className="chrome-sep" />
      <div className="crumb">
        <a>Circles</a>
        <span className="crumb-sep">/</span>
        <a>{THEO.name}</a>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">{CIRCLE.title.lead}</span>
      </div>
    </div>
    <div className="chrome-right">
      <div className="chrome-tier"><span className="dot" />Circle</div>
      <button className="chrome-btn" aria-label="Search"><CiIco.search /></button>
      <button className="chrome-btn" aria-label="Share"><CiIco.share /></button>
      <button className="chrome-btn" aria-label="Save"><CiIco.bookmark /></button>
      <button className="chrome-btn" aria-label="More"><CiIco.more /></button>
    </div>
  </div>
);

const CiHero = ({ avail = 'open', rel = 'prospective' }) => (
  <section className="s-hero">
    <div className="s-bento">
      {CIRCLE.gallery.slice(0, 5).map((src, i) => (
        <div key={i} className={`s-bento-tile t${i+1}`}><img src={src} alt="" /></div>
      ))}
      <div className="s-bento-pillar">{CIRCLE.pillar}</div>
      <button className="s-bento-gallery-link"><CiIco.gallery /> See all {CIRCLE.gallery.length}</button>
    </div>
    <div className="s-hero-below">
      <div className="s-hero-title-block">
        <div className="s-hero-eyebrow">Online circle · monthly<span className="sep" /><em>with {THEO.name}</em></div>
        <h1 className="s-hero-title">{CIRCLE.title.lead} <em>{CIRCLE.title.tail}</em></h1>
        <p className="s-hero-tagline">{CIRCLE.tagline}</p>
        {CIRCLE.tags && CIRCLE.tags.length > 0 && (
          <div className="s-hero-tags">
            {CIRCLE.tags.map((t, i) => <span key={i} className="s-hero-tag">{t}</span>)}
          </div>
        )}
      </div>
      <div className="s-hero-meta">
        <div className="s-hero-meta-left">
          <div className="s-hero-byline">
            <div className="by-av"><img src={THEO.portrait} alt={THEO.name} /></div>
            <div>
              <span className="by-name">{THEO.name}</span>
              <span className="by-where">{THEO.modality}</span>
            </div>
            <div className="by-stand">
              <CiIco.starS className="star" />
              <strong>{THEO.rating}</strong>
              <em>· {THEO.reviews} reviews</em>
            </div>
          </div>
          <div className="s-hero-facts">
            <div className="s-fact"><CiIco.calendar /><span><strong>Next: {CIRCLE.nextDate}</strong> <em>{CIRCLE.nextTime}</em></span></div>
            <div className="s-fact"><CiIco.refresh /><span><strong>{CIRCLE.cadenceWhen}</strong></span></div>
            <div className="s-fact"><CiIco.group /><span><strong>{CIRCLE.currentMembers} of {CIRCLE.capacity}</strong> <em>currently — {CIRCLE.seatsOpen} seats open</em></span></div>
            <div className="s-fact"><CiIco.clock /><span><strong>{CIRCLE.durationLabel}</strong> <em>per gathering</em></span></div>
          </div>
        </div>
        <div className="s-hero-cta">
          <div className="s-hero-cta-price">
            <span className="s-price-num">{CIRCLE.price}</span>
            <span className="s-price-cur">{CIRCLE.currency}</span>
            <span className="s-price-per">{CIRCLE.cadenceShort}</span>
          </div>
          {rel === 'member-active' ? (<>
          <button className="s-book-primary" onClick={() => window.heelarEnterCircle && window.heelarEnterCircle()}>
            Enter the circle <CiIco.arrRsm />
          </button>
          <button className="s-book-secondary">You're a member · <em>next: {CIRCLE.nextDate}</em></button>
          </>) : rel === 'member-paused' ? (<>
          <button className="s-book-primary" onClick={() => window.heelarEnterCircle && window.heelarEnterCircle()}>
            Resume your seat <CiIco.arrRsm />
          </button>
          <button className="s-book-secondary">Paused · <em>your seat is held</em></button>
          </>) : rel === 'applied' ? (
          <button className="s-book-primary is-quiet">Application received · <em>Theo reads within 48h</em></button>
          ) : avail === 'soldout' ? (
            <button className="s-book-primary">Apply for next season <CiIco.arrRsm /></button>
          ) : avail === 'paused' ? (
            <button className="s-book-primary">Notify me when Theo returns <CiIco.arrRsm /></button>
          ) : (<>
          <button className="s-book-primary" onClick={() => window.heelarOpenApply && window.heelarOpenApply()}>
            Apply for a seat <CiIco.arrRsm />
          </button>
          <button className="s-book-secondary">
            Or: <em>pause or leave any time</em>
          </button>
          </>)}
        </div>
      </div>
    </div>
  </section>
);

const CiLetter = () => {
  const intentHtml = CIRCLE.intent.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
  return (
    <section className="s-desc ci-desc">
      <div className="s-desc-inner">
        <div className="s-desc-head">
          <div className="s-section-eye"><span className="sep" />What this circle is</div>
          <h2 className="s-section-h2">A small room, <em>returning each month</em></h2>
        </div>
        <div className="s-desc-grid">
          <div className="s-desc-image">
            <div className="s-desc-image-wrap">
              <img src={CIRCLE.gallery[5] || CIRCLE.gallery[2]} alt="" />
            </div>
            <div className="s-desc-sig">
              <div className="s-desc-sig-av"><img src={THEO.portrait} alt="" /></div>
              <div className="s-desc-sig-text">
                <span className="s-desc-sig-name">Theo</span>
                <span className="s-desc-sig-where">Lagos · before applying, with you</span>
              </div>
            </div>
            <blockquote className="w-desc-pull">
              <span className="w-desc-pull-mark">"</span>
              <p>{CIRCLE.pullQuote}</p>
              <span className="w-desc-pull-attr">A line Theo opens with</span>
            </blockquote>
            <div className="w-desc-stats">
              <div className="w-desc-stat">
                <span className="w-desc-stat-num">{CIRCLE.pastMeetings}</span>
                <span className="w-desc-stat-label">months <br/><em>this circle has met</em></span>
              </div>
              <div className="w-desc-stat-sep" />
              <div className="w-desc-stat">
                <span className="w-desc-stat-num">{CIRCLE.currentMembers}</span>
                <span className="w-desc-stat-label">men returning <br/><em>this season</em></span>
              </div>
              <div className="w-desc-stat-sep" />
              <div className="w-desc-stat">
                <span className="w-desc-stat-num">{CIRCLE.seatsOpen}</span>
                <span className="w-desc-stat-label">seats open <br/><em>right now</em></span>
              </div>
            </div>
          </div>
          <div className="s-desc-body">
            <p className="s-desc-intent" dangerouslySetInnerHTML={{ __html: intentHtml }} />
            <div className="w-desc-prose">
              {CIRCLE.description.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="w-desc-tenets">
              <div className="w-desc-tenets-head">
                <span className="w-desc-tenets-eye">What we hold together</span>
                <span className="w-desc-tenets-sub">{CIRCLE.expectations.length} agreements for the room</span>
              </div>
              <ol className="w-desc-tenets-list">
                {CIRCLE.expectations.map((e, i) => (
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

// — RHYTHM — diary stack: featured next + grid of past gatherings —
const CiRhythm = () => {
  const next = CIRCLE.meetings.find(m => m.state === "next");
  const past = CIRCLE.meetings.filter(m => m.state === "past").reverse();
  const monthOf = (label) => label.split(" ")[0];
  const dayOf = (label) => label.split(" ")[1];
  return (
    <section className="ci-rhythm">
      <div className="ci-rhythm-inner">
        <div className="ci-rhythm-head">
          <div className="s-section-eye"><span className="sep" />The rhythm</div>
          <h2 className="s-section-h2">{CIRCLE.pastMeetings} gatherings held, <em>and the one that's next</em></h2>
          <p className="s-tl-caption">Same room, every fourth Sunday. <em>Each circle picks up where the last one left off.</em></p>
        </div>

        {next && (
          <article className="ci-diary-next">
            <div className="ci-diary-next-eye">
              <span className="dot" />
              The next gathering
            </div>
            <div className="ci-diary-next-date">{CIRCLE.nextDate}<em> · {CIRCLE.nextTime}</em></div>
            <h3 className="ci-diary-next-theme">{next.theme}</h3>
            <div className="ci-diary-next-foot">
              <span className="ci-diary-next-foot-stat"><strong>{CIRCLE.currentMembers}</strong> men returning</span>
              <span className="ci-diary-next-foot-sep" />
              <span className="ci-diary-next-foot-stat"><strong>{CIRCLE.seatsOpen}</strong> seats open</span>
              <span className="ci-diary-next-foot-sep" />
              <span className="ci-diary-next-foot-stat"><strong>{CIRCLE.currencySymbol}{CIRCLE.price}</strong> per month</span>
            </div>
            <div className="ci-diary-next-cta">
              <button className="ci-diary-next-apply" onClick={() => window.heelarOpenApply && window.heelarOpenApply()}>
                Apply for a seat in this gathering <CiIco.arrRsm />
              </button>
              <span className="ci-diary-next-cta-sub"><em>Apply once</em> · pause or leave any time</span>
            </div>
          </article>
        )}

        <div className="ci-diary-divider">
          <span className="ci-diary-divider-rule" />
          <span className="ci-diary-divider-text">The last three gatherings</span>
          <span className="ci-diary-divider-rule" />
        </div>

        <div className="ci-diary-grid">
          {past.slice(0, 3).map((m) => (
            <article key={m.iso} className="ci-diary-card">
              <div className="ci-diary-card-date">{monthOf(m.label)} <em>the {dayOf(m.label)}</em></div>
              <span className="ci-diary-card-rule" />
              <p className="ci-diary-card-theme">{m.theme}</p>
              <div className="ci-diary-card-mark">
                <CiIco.starN />
                <span>Held by Theo</span>
              </div>
            </article>
          ))}
        </div>

        {past.length > 3 && (
          <div className="ci-diary-foot">
            <button className="ci-diary-all">
              See all {past.length} past gatherings <CiIco.arrRsm />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

// — ROSTER — anonymized current members —
const CiRoster = () => {
  const cohort = CIRCLE.cohort;
  return (
    <section className="ci-roster">
      <div className="ci-roster-inner">
        <div className="ci-roster-head">
          <div className="s-section-eye"><span className="sep" />Who's in the room</div>
          <h2 className="s-section-h2">These {CIRCLE.currentMembers} men, <em>currently</em></h2>
          <p className="s-tl-caption">First names only, by their wish. <em>Most have been in this circle for half a year or more.</em></p>
        </div>
        <div className="ci-roster-grid">
          {cohort.map((m, i) => (
            <div key={i} className="ci-roster-card">
              <div className="ci-roster-av">
                <img src={`https://i.pravatar.cc/200?img=${m.av}`} alt="" />
              </div>
              <div className="ci-roster-name">{m.name}</div>
              <div className="ci-roster-where">{m.where}</div>
              <div className="ci-roster-meta">
                <span className="ci-roster-meta-line">
                  <span className="ci-roster-circles">{m.circles}</span>
                  <span className="ci-roster-circles-label">circles</span>
                </span>
                <span className="ci-roster-since">{m.since}</span>
              </div>
            </div>
          ))}
          {Array.from({ length: CIRCLE.seatsOpen }, (_, i) => (
            <div key={"empty"+i} className="ci-roster-card empty">
              <div className="ci-roster-av empty-av"><CiIco.group /></div>
              <div className="ci-roster-name">Seat open</div>
              <div className="ci-roster-where">— for someone</div>
              <div className="ci-roster-meta">
                <span className="ci-roster-since">apply this season</span>
              </div>
            </div>
          ))}
        </div>
        <div className="ci-roster-foot">
          Scroll to meet the room <em>— {CIRCLE.currentMembers + CIRCLE.seatsOpen} in total this season</em>
        </div>
      </div>
    </section>
  );
};

const CiReactions = () => {
  const featured = CIRCLE.reactions.find(r => r.featured) || CIRCLE.reactions[0];
  const supporting = CIRCLE.reactions.filter(r => r !== featured).slice(0, 3);
  const stars = (n) => Array.from({ length: 5 }, (_, i) => (
    <CiIco.starS key={i} className={i < n ? "" : "empty"} />
  ));
  return (
    <section className="s-rx">
      <div className="s-rx-inner">
        <div className="s-rx-head">
          <div className="s-rx-head-l">
            <div className="s-section-eye"><span className="sep" />Notes from inside the circle</div>
            <h2 className="s-section-h2">From <em>Theo's circle, this season</em></h2>
          </div>
          <div className="s-rx-agg">
            <div className="s-rx-agg-row">
              <span className="s-rx-agg-num">{THEO.rating}</span>
              <CiRatingStars value={THEO.rating} />
            </div>
            <div className="s-rx-agg-meta"><em>across</em> {THEO.reviews} <em>reviews</em></div>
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
          <button className="s-rx-all">Read all {THEO.reviews} reviews of Theo's work <CiIco.arrRsm /></button>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { CiChrome, CiHero, CiLetter, CiRhythm, CiRoster, CiReactions });
