/* global React */
const JOURNEY_B = window.JOURNEY;
const JOURNEY_MEMBER = window.JOURNEY_MEMBER;
const MARA_B = window.MARA;
const JIco_B = window.JIco;
const JRatingStars_B = window.JRatingStars;
const { useState: useJPS_B, useEffect: useJPE_B, useRef: useJPR_B } = React;

const JAbout = () => (
  <section className="channel">
    <div className="channel-inner">
      <div className="channel-portrait"><img src={MARA_B.portrait} alt={MARA_B.name} /></div>
      <div className="channel-body">
        <div className="channel-eye">About</div>
        <div className="channel-name">{MARA_B.name}</div>
        <p className="channel-bio">{MARA_B.bio}</p>
        <div className="channel-rep">
          <span className="rep-num">{MARA_B.rating}</span>
          <JRatingStars_B value={MARA_B.rating} />
          <span className="rep-sep" />
          <span>{MARA_B.reviews} reviews across her work</span>
          <span className="rep-sep" />
          <span>{MARA_B.followers.toLocaleString()} sit with her</span>
        </div>
      </div>
      <button className="channel-cta">Enter Mara's space <JIco_B.arrRsm /></button>
    </div>
  </section>
);

const JFrame = () => {
  const t = JOURNEY_B.thingsToKnow;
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
            <div className="s-frame-col-head">For each week</div>
            <div className="s-frame-rows">
              <div className="s-frame-row"><div className="ic"><JIco_B.clock /></div>
                <div className="s-frame-row-text"><strong>{t.prep.when}</strong>{t.prep.text}</div></div>
              <div className="s-frame-row"><div className="ic"><JIco_B.envelope /></div>
                <div className="s-frame-row-text"><strong>{t.bring.when}</strong>{t.bring.text}</div></div>
              <div className="s-frame-row"><div className="ic"><JIco_B.notes /></div>
                <div className="s-frame-row-text"><strong>{t.aftercare.when}</strong>{t.aftercare.text}</div></div>
            </div>
          </div>
          <div>
            <div className="s-frame-col-head">How Mara holds the arc</div>
            <div className="s-frame-rows">
              <div className="s-frame-row"><div className="ic"><JIco_B.shield /></div>
                <div className="s-frame-row-text"><strong>Your thread is private</strong>
                Only you and Mara see your reflections. <em>Never shared, never sold, never trained on.</em></div></div>
              <div className="s-frame-row"><div className="ic"><JIco_B.envelope /></div>
                <div className="s-frame-row-text"><strong>Mara reads every reflection</strong>
                Most replies arrive within three days — not automated, not templated.</div></div>
              <div className="s-frame-row"><div className="ic"><JIco_B.video /></div>
                <div className="s-frame-row-text"><strong>Three 1:1 hours</strong>
                Scheduled at week 1, 6, and 12. <em>Booked once you enrol.</em></div></div>
              <div className="s-frame-row"><div className="ic"><JIco_B.recordOff /></div>
                <div className="s-frame-row-text"><strong>The hours aren't recorded</strong>
                What's said in your private hour stays there.</div></div>
              <div className="s-frame-row"><div className="ic"><JIco_B.check /></div>
                <div className="s-frame-row-text"><strong>30-day full refund</strong>
                Begin the journey. If it's not for you, refund — no questions, no exit interview.</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const JEnrolModal = ({ open, onClose, preselected = null }) => {
  const [selected, setSelected] = useJPS_B(preselected || "once");
  useJPE_B(() => {
    if (!open) return;
    const k = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  const plan = JOURNEY_B.paymentPlans.find(p => p.id === selected);

  return (
    <div className="s-modal-backdrop" onClick={onClose}>
      <div className="s-modal c-modal-enrol" onClick={(e) => e.stopPropagation()} role="dialog">
        <div className="s-modal-head">
          <div className="s-modal-head-l">
            <span className="s-modal-eye">Begin · with Mara</span>
            <h2 className="s-modal-title">{JOURNEY_B.title.lead}<em>{JOURNEY_B.title.tail}</em></h2>
            <p className="s-modal-sub">Choose how you'd like to pay. <em>{JOURNEY_B.cancelWindow} full-refund window — if it's not for you, no questions.</em></p>
          </div>
          <button className="s-modal-close" onClick={onClose} aria-label="Close"><JIco_B.close /></button>
        </div>
        <div className="s-modal-body">
          <div className="c-enrol-plans">
            {JOURNEY_B.paymentPlans.map((p) => (
              <button
                key={p.id}
                type="button"
                className={"c-enrol-plan" + (p.id === selected ? " selected" : "")}
                onClick={() => setSelected(p.id)}
              >
                <span className="c-enrol-plan-radio"><span className="c-enrol-plan-radio-inner" /></span>
                <span className="c-enrol-plan-body">
                  <span className="c-enrol-plan-label">{p.label}</span>
                  <span className="c-enrol-plan-sub">{p.sub}</span>
                </span>
                <span className="c-enrol-plan-price">
                  {p.installs === 1
                    ? <><strong>{JOURNEY_B.currencySymbol}{p.total}</strong></>
                    : <><strong>{JOURNEY_B.currencySymbol}{p.perInstall}</strong><em>× {p.installs} · {JOURNEY_B.currencySymbol}{p.total} total</em></>}
                </span>
              </button>
            ))}
          </div>
          <div className="c-enrol-summary">
            <div className="c-enrol-summary-head">What's included</div>
            <ul className="c-enrol-summary-list">
              <li><JIco_B.check /> {JOURNEY_B.weeks} weekly letters from Mara, each Sunday at 8am your time</li>
              <li><JIco_B.check /> {JOURNEY_B.weeks} short audio practices, in Mara's voice</li>
              <li><JIco_B.check /> A private reflection thread — only you and Mara</li>
              <li><JIco_B.check /> {JOURNEY_B.oneToOneCalls} private 30-min hours with Mara at week 1, 6, and 12</li>
              <li><JIco_B.check /> Lifetime access to the letters and practices</li>
              <li><JIco_B.check /> {JOURNEY_B.cancelWindow} full-refund window</li>
            </ul>
          </div>
        </div>
        <div className="s-modal-foot">
          <div className="s-modal-foot-l">
            <div className="s-modal-foot-price">
              {plan.installs === 1
                ? <><strong style={{color:"var(--accent-journey, #A8553F)", fontStyle:"normal", fontWeight:500}}>{JOURNEY_B.currencySymbol}{plan.total}</strong> <em>· paid today</em></>
                : <><strong style={{color:"var(--accent-journey, #A8553F)", fontStyle:"normal", fontWeight:500}}>{JOURNEY_B.currencySymbol}{plan.perInstall}/mo</strong> <em>· for {plan.installs} months</em></>}
            </div>
            <div className="s-modal-foot-sub">First letter arrives the Sunday after you begin · full refund inside {JOURNEY_B.cancelWindow}</div>
          </div>
          <button className="s-modal-confirm">
            Begin — {plan.installs === 1 ? `${JOURNEY_B.currencySymbol}${plan.total}` : `${JOURNEY_B.currencySymbol}${plan.perInstall} × ${plan.installs}`} <JIco_B.arrRsm />
          </button>
        </div>
      </div>
    </div>
  );
};

const JCommit = ({ avail = 'open' }) => {
  if (avail === 'soldout' || avail === 'paused') return (
    <section className="s-commit">
      <div className="s-commit-inner">
        <div className="s-commit-head">
          <div className="s-commit-eye">Commit</div>
          <h2 className="s-commit-title">{avail === 'paused' ? <>Mara is <em>away just now</em></> : <>Not open for <em>new walkers right now</em></>}</h2>
        </div>
        <div className="s-commit-gap">
          {avail === 'paused'
            ? <window.OfferingPaused type="journey" who="Mara" portrait={window.MARA.portrait} />
            : <window.OfferingSoldOut type="journey" />}
        </div>
      </div>
    </section>
  );
  return (
  <section className="s-commit">
    <div className="s-commit-inner">
      <div className="s-commit-head">
        <div className="s-commit-eye">Begin</div>
        <h2 className="s-commit-title">Begin the journey with <em>Mara</em></h2>
        <p className="s-commit-sub">The first letter arrives the Sunday after you enrol. <em>{JOURNEY_B.cancelWindow} full refund, no questions.</em></p>
      </div>
      <div className="c-commit-plans" style={{ gridTemplateColumns: "1fr 1fr", maxWidth: "560px" }}>
        {JOURNEY_B.paymentPlans.map((p, i) => (
          <div key={p.id} className={"c-commit-plan" + (i === 0 ? " primary" : "")}>
            <div className="c-commit-plan-label">{p.label}</div>
            <div className="c-commit-plan-price">
              <span className="num">{JOURNEY_B.currencySymbol}{p.installs === 1 ? p.total : p.perInstall}</span>
              {p.installs > 1 && <span className="suf">/ mo</span>}
            </div>
            <div className="c-commit-plan-sub">
              {p.installs === 1
                ? "Paid once · full refund within " + JOURNEY_B.cancelWindow
                : `${p.installs} monthly payments · ${JOURNEY_B.currencySymbol}${p.total} total`}
            </div>
          </div>
        ))}
      </div>
      <div className="c-commit-foot">
        <button className="s-commit-open" onClick={() => window.heelarOpenEnrol && window.heelarOpenEnrol()}>
          Begin the journey <JIco_B.arrRsm />
        </button>
        <div className="s-commit-cta-free">
          <strong>{JOURNEY_B.cancelWindow} full-refund window</strong> — try week one, see if Mara's voice lands.
        </div>
      </div>
      <div className="s-policies">
        <div className="s-policy">
          <div className="s-policy-eye">When it begins</div>
          <div className="s-policy-text">The first letter arrives <em>the Sunday after you enrol</em>. Twelve weeks from there. No starting cohort, no deadlines.</div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">If it's not for you</div>
          <div className="s-policy-text">Full refund inside <em>{JOURNEY_B.cancelWindow}</em>. No reason needed, no exit interview.</div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">Privacy</div>
          <div className="s-policy-text">Your thread with Mara is <em>private</em> — never shared, never sold, never trained on.</div>
        </div>
      </div>
    </div>
  </section>
  );
};

const JSticky = ({ active, avail = 'open' }) => (
  <div className={"s-sticky" + (active ? " active" : "")}>
    <div className="s-sticky-l">
      <div className="s-sticky-title">{JOURNEY_B.title.lead} {JOURNEY_B.title.tail}</div>
      <div className="s-sticky-sub">
        {JOURNEY_B.weeks} weeks · {JOURNEY_B.oneToOneCalls} private hours · <strong>{JOURNEY_B.currencySymbol}{JOURNEY_B.price}</strong>
        <em> · or 3 × {JOURNEY_B.currencySymbol}{JOURNEY_B.paymentPlans[1].perInstall}/mo</em>
      </div>
    </div>
    <div className="s-sticky-spacer" />
    {avail === 'soldout'
      ? <button className="s-sticky-cta">Join the next cohort’s list <JIco_B.arrRsm /></button>
      : avail === 'paused'
      ? <button className="s-sticky-cta">Notify me <JIco_B.arrRsm /></button>
      : <button className="s-sticky-cta" onClick={() => window.heelarOpenEnrol && window.heelarOpenEnrol()}>
      Begin <JIco_B.arrRsm />
    </button>}
  </div>
);

const JKeep = () => (
  <section className="keep">
    <div className="keep-inner">
      <div className="keep-head">
        <div>
          <div className="keep-eye">More from Mara</div>
          <h2 className="keep-title">Other rooms <em>she holds</em></h2>
        </div>
        <button className="keep-link">All of Mara's work <JIco_B.arrRsm /></button>
      </div>
      <div className="more-rail">
        <button className="more-card">
          <div className="mc-img">
            <img src={JOURNEY_B.gallery[1]} alt="" />
            <span className="mc-kind" style={{ color: "var(--accent-journey, #A8553F)" }}>Session · 60 min · £95</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>private hour</em>, one to one</div>
            <div className="mc-meta">1:1 · online · for women in midlife</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src={JOURNEY_B.gallery[3]} alt="" />
            <span className="mc-kind">Workshop · 2 hrs · £48</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">An <em>evening on sleep</em> in midlife</div>
            <div className="mc-meta">group of 12 · online · quarterly</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src={JOURNEY_B.gallery[5]} alt="" />
            <span className="mc-kind">Audio · 14 min · free</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>three-minute body check</em>, for crowded mornings</div>
            <div className="mc-meta">guided · headphones · 2,140 plays</div>
          </div>
        </button>
      </div>
    </div>
  </section>
);

const JBridge = () => (
  <section className="bridge">
    <div className="bridge-inner">
      <div className="bridge-av"><img src={MARA_B.portrait} alt={MARA_B.name} /></div>
      <div className="bridge-body">
        <div className="bridge-from">From <em>Mara</em></div>
        <p className="bridge-quote">
          "If twelve weeks feels like a lot, take the free body-check audio first. <strong>It's how most women meet me — and the journey is here when you're ready.</strong>"
        </p>
      </div>
      <button className="bridge-cta">Listen to Mara's free audio <JIco_B.arrRsm /></button>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════
// POST-ENROL PRIVATE MAP — the second surface
// ════════════════════════════════════════════════════════════

const JMemberHeader = () => (
  <div className="jm-header">
    <div className="jm-header-l">
      <span className="jm-header-eye">Your journey</span>
      <span className="jm-header-title">After the noise — twelve weeks <em>into the second half</em></span>
    </div>
    <div className="jm-header-r">
      <div className="jm-header-where">
        <span className="jm-header-week">Week {JOURNEY_MEMBER.currentWeek}<em> of {JOURNEY_B.weeks}</em></span>
        <span className="jm-header-chapter">Chapter {JOURNEY_MEMBER.currentChapter} · {JOURNEY_B.arc[JOURNEY_MEMBER.currentChapter-1].title}</span>
      </div>
      <div className="jm-header-mara">
        <img src={MARA_B.portrait} alt="" />
        <div>
          <span>Held by</span>
          <strong>Mara</strong>
        </div>
      </div>
    </div>
  </div>
);

const JMemberWhere = () => {
  // visual: 12 weeks across 4 chapters, current week highlighted
  return (
    <section className="jm-where">
      <div className="jm-where-inner">
        <div className="jm-where-eye">Where you are</div>
        <div className="jm-where-arc">
          {JOURNEY_B.arc.map((ch, ci) => (
            <div key={ch.id} className="jm-where-chapter">
              <div className="jm-where-chapter-label">{ch.label} <em>· {ch.title}</em></div>
              <div className="jm-where-weeks">
                {ch.weeks.map((w) => {
                  const isCurrent = w.n === JOURNEY_MEMBER.currentWeek;
                  const isPast = w.n < JOURNEY_MEMBER.currentWeek;
                  return (
                    <div key={w.n} className={"jm-where-week" + (isCurrent ? " current" : isPast ? " past" : "")}>
                      <span className="jm-where-week-num">{w.n}</span>
                      <span className="jm-where-week-dot" />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const JMemberThisWeek = () => {
  const l = JOURNEY_MEMBER.thisWeekLetter;
  const p = JOURNEY_MEMBER.thisWeekPractice;
  return (
    <section className="jm-thisweek">
      <div className="jm-thisweek-inner">
        <div className="jm-thisweek-eye">This week's letter <em>· arrived Sunday 23 February at 8:00</em></div>
        <h2 className="jm-thisweek-title">{l.title}</h2>
        <p className="jm-thisweek-preview">{l.preview}</p>
        <div className="jm-thisweek-foot">
          <span className="jm-thisweek-meta">{l.readMin} min read · in Mara's voice</span>
          <button className="jm-thisweek-cta">Read the full letter <JIco_B.arrRsm /></button>
        </div>

        <div className="jm-practice">
          <div className="jm-practice-cover">
            <img src={JOURNEY_B.gallery[2]} alt="" />
            <button className="jm-practice-play"><JIco_B.play /></button>
          </div>
          <div className="jm-practice-body">
            <div className="jm-practice-eye">This week's practice</div>
            <div className="jm-practice-title">{p.title}</div>
            <p className="jm-practice-desc">{p.description}</p>
            <div className="jm-practice-meta">{p.duration} · audio · {p.type}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const JMemberReflect = () => (
  <section className="jm-reflect">
    <div className="jm-reflect-inner">
      <div className="jm-reflect-head">
        <div className="jm-reflect-eye">This week's prompt</div>
        <h3 className="jm-reflect-prompt">{JOURNEY_MEMBER.thisWeekPrompt}</h3>
      </div>
      <div className="jm-reflect-input">
        <textarea placeholder="A line, or three pages — yours. Mara reads everything." rows={4} />
        <div className="jm-reflect-input-foot">
          <span className="jm-reflect-input-meta"><em>Private</em> · only you and Mara see this</span>
          <button className="jm-reflect-send">Send to Mara <JIco_B.arrRsm /></button>
        </div>
      </div>

      <div className="jm-thread">
        <div className="jm-thread-head">
          <span className="jm-thread-eye">The thread so far</span>
          <span className="jm-thread-sub"><em>{JOURNEY_MEMBER.thread.length} reflections · {JOURNEY_MEMBER.notes.length} notes back from Mara</em></span>
        </div>
        <div className="jm-thread-list">
          {[...JOURNEY_MEMBER.thread].reverse().map((entry) => {
            const note = JOURNEY_MEMBER.notes.find(n => n.week === entry.week);
            return (
              <article key={entry.week} className="jm-thread-entry">
                <header className="jm-thread-entry-head">
                  <span className="jm-thread-entry-week">Week {entry.week}</span>
                  <span className="jm-thread-entry-day">{entry.day}</span>
                </header>
                <div className="jm-thread-entry-prompt"><em>{entry.prompt}</em></div>
                <p className="jm-thread-entry-text">{entry.text}</p>
                {note && (
                  <div className="jm-thread-note">
                    <div className="jm-thread-note-head">
                      <img src={MARA_B.portrait} alt="" />
                      <span><strong>Mara</strong><em>{note.date}</em></span>
                    </div>
                    <p>{note.text}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

const JMemberNext = () => {
  const o2o = JOURNEY_MEMBER.nextOneToOne;
  return (
    <section className="jm-next">
      <div className="jm-next-inner">
        <div className="jm-next-1to1">
          <div className="jm-next-1to1-eye">Next 1:1 with Mara</div>
          <div className="jm-next-1to1-date">{o2o.date} <em>· {o2o.time}</em></div>
          <div className="jm-next-1to1-sub">{o2o.duration} · at the start of <em>chapter {JOURNEY_MEMBER.currentChapter + 1}</em></div>
          <button className="jm-next-1to1-cta">View call details <JIco_B.arrRsm /></button>
        </div>
        <div className="jm-next-letter">
          <div className="jm-next-letter-eye">What's next</div>
          <div className="jm-next-letter-title">Week {JOURNEY_MEMBER.currentWeek + 1} opens <em>Sunday at 8am</em></div>
          <p className="jm-next-letter-sub">A new letter, a new practice, a new prompt. <em>You can re-read this week's letter any time.</em></p>
        </div>
      </div>
    </section>
  );
};

const JourneyPage = ({ state = "rest", viewport = "desktop", avail = "open" }) => {
  const isMobile = viewport === "mobile";
  const isMember = state === "enrolled";
  const showSticky = state === "scroll" || state === "enrolling" || avail !== "open";
  const [modalOpen, setModalOpen] = useJPS_B(state === "enrolling" && avail === "open");
  const hostRef = useJPR_B(null);

  useJPE_B(() => {
    window.heelarOpenEnrol = () => setModalOpen(true);
    return () => { if (window.heelarOpenEnrol) delete window.heelarOpenEnrol; };
  }, []);

  useJPE_B(() => {
    const host = hostRef.current;
    if (!host) return;
    const sections = Array.from(host.querySelectorAll('.surface > section, .page > .keep, .page > .bridge'));
    if (sections.length === 0) return;
    sections.forEach((s) => s.classList.add('await-entry'));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('has-entered'); obs.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const cls = "journey-host " + (isMobile ? "is-mobile" : "is-desktop") + " state-" + state + (isMember ? " is-member" : "");

  if (isMember) {
    return (
      <div className={cls} ref={hostRef}>
        <div className="page">
          <window.JChrome />
          <div className="shell">
            <div className="surface">
              <JMemberHeader />
              <JMemberWhere />
              <JMemberThisWeek />
              <JMemberReflect />
              <JMemberNext />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cls} ref={hostRef}>
      <div className="page">
        <window.JChrome />
        <div className="shell">
          <div className="surface">
            <window.JHero avail={avail} />
            <window.JLetter />
            <window.JArc />
            <window.JTypical />
            <window.JReactions />
            <JAbout />
            <JFrame />
            <JCommit avail={avail} />
          </div>
        </div>
        <JKeep />
        <JBridge />
      </div>
      <JSticky active={showSticky} avail={avail} />
      <JEnrolModal open={modalOpen} onClose={() => setModalOpen(false)} preselected={state === "enrolling" ? "three" : null} />
    </div>
  );
};

window.JourneyPage = JourneyPage;
