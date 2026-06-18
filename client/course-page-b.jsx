/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Course page · part B
// Reactions, About, Welcome cadence, Enrol Modal, Commit, Sticky, Keep, Bridge, CoursePage.
// ════════════════════════════════════════════════════════════
const COURSE_B = window.COURSE;
const EIRA_B = window.EIRA;
const CIco_B = window.CIco;
const CRatingStars_B = window.CRatingStars;
const { useState: useCPS_B, useEffect: useCPE_B, useRef: useCPR_B } = React;

const CReactions = () => {
  const featured = COURSE_B.reactions.find(r => r.featured) || COURSE_B.reactions[0];
  const supporting = COURSE_B.reactions.filter(r => r !== featured).slice(0, 3);
  const stars = (n) => Array.from({ length: 5 }, (_, i) => (
    <CIco_B.starS key={i} className={i < n ? "" : "empty"} />
  ));
  return (
    <section className="s-rx">
      <div className="s-rx-inner">
        <div className="s-rx-head">
          <div className="s-rx-head-l">
            <div className="s-section-eye"><span className="sep" />What people found here</div>
            <h2 className="s-section-h2">Notes from <em>Eira's students</em></h2>
          </div>
          <div className="s-rx-agg">
            <div className="s-rx-agg-row">
              <span className="s-rx-agg-num">{EIRA_B.rating}</span>
              <CRatingStars_B value={EIRA_B.rating} />
            </div>
            <div className="s-rx-agg-meta">
              <em>across</em> {EIRA_B.reviews} <em>reviews of Eira's work</em>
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
            Read all {EIRA_B.reviews} reviews of Eira's work <CIco_B.arrRsm />
          </button>
        </div>
      </div>
    </section>
  );
};

const CAbout = () => (
  <section className="channel">
    <div className="channel-inner">
      <div className="channel-portrait"><img src={EIRA_B.portrait} alt={EIRA_B.name} /></div>
      <div className="channel-body">
        <div className="channel-eye">About</div>
        <div className="channel-name">{EIRA_B.name}</div>
        <p className="channel-bio">{EIRA_B.bio}</p>
        <div className="channel-rep">
          <span className="rep-num">{EIRA_B.rating}</span>
          <CRatingStars_B value={EIRA_B.rating} />
          <span className="rep-sep" />
          <span>{EIRA_B.reviews} reviews across her work</span>
          <span className="rep-sep" />
          <span>{EIRA_B.followers.toLocaleString()} sit with her</span>
        </div>
      </div>
      <button className="channel-cta">Enter Eira's space <CIco_B.arrRsm /></button>
    </div>
  </section>
);

// — CADENCE — what arrives by email post-enrol —
const CCadence = () => (
  <section className="s-frame">
    <div className="s-frame-inner">
      <div className="s-section-eye" style={{ textAlign: 'center', justifyContent: 'center', display: 'flex' }}>
        <span className="sep" />After you enrol
      </div>
      <h2 className="s-section-h2" style={{ textAlign: 'center', margin: '12px auto 8px' }}>
        Small letters from <em>Eira, across the eight weeks</em>
      </h2>
      <div className="c-cadence">
        {COURSE_B.cadence.map((c, i) => (
          <div key={i} className="c-cadence-row">
            <div className="c-cadence-day">{c.label}</div>
            <div className="c-cadence-dot" />
            <div className="c-cadence-text">{c.text}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// — ENROL MODAL — payment plan picker —
const CEnrolModal = ({ open, onClose, preselected = null }) => {
  const [selected, setSelected] = useCPS_B(preselected || "once");
  useCPE_B(() => {
    if (!open) return;
    const k = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  const plan = COURSE_B.paymentPlans.find(p => p.id === selected);

  return (
    <div className="s-modal-backdrop" onClick={onClose}>
      <div className="s-modal c-modal-enrol" onClick={(e) => e.stopPropagation()} role="dialog">
        <div className="s-modal-head">
          <div className="s-modal-head-l">
            <span className="s-modal-eye">Enrol · with Eira</span>
            <h2 className="s-modal-title">{COURSE_B.title.lead}<em>{COURSE_B.title.tail}</em></h2>
            <p className="s-modal-sub">Choose how you'd like to pay. <em>{COURSE_B.cancelWindow} full-refund window — if the work isn't right, you're not trapped.</em></p>
          </div>
          <button className="s-modal-close" onClick={onClose} aria-label="Close"><CIco_B.close /></button>
        </div>
        <div className="s-modal-body">
          <div className="c-enrol-plans">
            {COURSE_B.paymentPlans.map((p) => (
              <button
                key={p.id}
                type="button"
                className={"c-enrol-plan" + (p.id === selected ? " selected" : "")}
                onClick={() => setSelected(p.id)}
              >
                <span className="c-enrol-plan-radio">
                  <span className="c-enrol-plan-radio-inner" />
                </span>
                <span className="c-enrol-plan-body">
                  <span className="c-enrol-plan-label">{p.label}</span>
                  <span className="c-enrol-plan-sub">{p.sub}</span>
                </span>
                <span className="c-enrol-plan-price">
                  {p.installs === 1
                    ? <><strong>{COURSE_B.currencySymbol}{p.total}</strong></>
                    : <><strong>{COURSE_B.currencySymbol}{p.perInstall}</strong><em>× {p.installs} · {COURSE_B.currencySymbol}{p.total} total</em></>}
                </span>
              </button>
            ))}
          </div>

          <div className="c-enrol-summary">
            <div className="c-enrol-summary-head">What's included</div>
            <ul className="c-enrol-summary-list">
              <li><CIco_B.check /> All {COURSE_B.lessons} lessons across {COURSE_B.modules} modules</li>
              <li><CIco_B.check /> Three live calls with Eira</li>
              <li><CIco_B.check /> Lifetime access — return any time, on any device</li>
              <li><CIco_B.check /> The welcome cadence, settling-in, and follow-up letters</li>
              {COURSE_B.credential.on && <li><CIco_B.check /> A verifiable Heelar credential when you complete</li>}
              <li><CIco_B.check /> {COURSE_B.cancelWindow} full-refund window</li>
            </ul>
          </div>
        </div>
        <div className="s-modal-foot">
          <div className="s-modal-foot-l">
            <div className="s-modal-foot-price">
              {plan.installs === 1
                ? <><strong style={{color:"var(--accent-course, #462E8A)", fontStyle:"normal", fontWeight:500}}>{COURSE_B.currencySymbol}{plan.total}</strong> <em>· paid in full today</em></>
                : <><strong style={{color:"var(--accent-course, #462E8A)", fontStyle:"normal", fontWeight:500}}>{COURSE_B.currencySymbol}{plan.perInstall}/mo</strong> <em>· for {plan.installs} months, starting today</em></>}
            </div>
            <div className="s-modal-foot-sub">
              Cancel any time before lesson one — full refund inside {COURSE_B.cancelWindow}
            </div>
          </div>
          <button className="s-modal-confirm">
            Enrol — {plan.installs === 1 ? `${COURSE_B.currencySymbol}${plan.total}` : `${COURSE_B.currencySymbol}${plan.perInstall} × ${plan.installs}`} <CIco_B.arrRsm />
          </button>
        </div>
      </div>
    </div>
  );
};

const CCommit = ({ avail = 'open' }) => {
  if (avail === 'soldout' || avail === 'paused') return (
    <section className="s-commit">
      <div className="s-commit-inner">
        <div className="s-commit-head">
          <div className="s-commit-eye">Commit</div>
          <h2 className="s-commit-title">{avail === 'paused' ? <>Eira is <em>away just now</em></> : <>Enrolment is <em>closed right now</em></>}</h2>
        </div>
        <div className="s-commit-gap">
          {avail === 'paused'
            ? <window.OfferingPaused type="course" who="Eira" portrait={window.EIRA.portrait} />
            : <window.OfferingSoldOut type="course" />}
        </div>
      </div>
    </section>
  );
  return (
  <section className="s-commit">
    <div className="s-commit-inner">
      <div className="s-commit-head">
        <div className="s-commit-eye">Commit</div>
        <h2 className="s-commit-title">Enrol with <em>Eira</em></h2>
        <p className="s-commit-sub">Begin the moment you pay. <em>{COURSE_B.cancelWindow} full refund — no questions asked.</em></p>
      </div>
      <div className="c-commit-plans">
        {COURSE_B.paymentPlans.map((p, i) => (
          <div key={p.id} className={"c-commit-plan" + (i === 0 ? " primary" : "")}>
            <div className="c-commit-plan-label">{p.label}</div>
            <div className="c-commit-plan-price">
              <span className="num">{COURSE_B.currencySymbol}{p.installs === 1 ? p.total : p.perInstall}</span>
              {p.installs > 1 && <span className="suf">/ mo</span>}
            </div>
            <div className="c-commit-plan-sub">
              {p.installs === 1
                ? "Paid once · full refund within " + COURSE_B.cancelWindow
                : `${p.installs} monthly payments · ${COURSE_B.currencySymbol}${p.total} total`}
            </div>
          </div>
        ))}
      </div>
      <div className="c-commit-foot">
        <button className="s-commit-open" onClick={() => window.heelarOpenEnrol && window.heelarOpenEnrol()}>
          Enrol now <CIco_B.arrRsm />
        </button>
        <div className="s-commit-cta-free">
          <strong>{COURSE_B.cancelWindow} full-refund window</strong> — try the first lesson; if it isn't for you, we refund.
        </div>
      </div>

      <div className="s-policies">
        <div className="s-policy">
          <div className="s-policy-eye">When you'll begin</div>
          <div className="s-policy-text">The full curriculum unlocks <em>the moment you pay</em>. No drip; no scarcity. Return to any lesson, any time.</div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">Refund policy</div>
          <div className="s-policy-text">A full refund within <em>{COURSE_B.cancelWindow}</em> — no reason needed. Try lesson one, see if Eira's voice lands.</div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">Heelar credential</div>
          <div className="s-policy-text">Complete every lesson + the final reflection and Eira issues a <em>verifiable Heelar credential</em>. Optional, never required.</div>
        </div>
      </div>
    </div>
  </section>
  );
};

const CSticky = ({ active, avail = 'open' }) => (
  <div className={"s-sticky" + (active ? " active" : "")}>
    <div className="s-sticky-l">
      <div className="s-sticky-title">{COURSE_B.title.lead} {COURSE_B.title.tail}</div>
      <div className="s-sticky-sub">
        {COURSE_B.modules} modules · {COURSE_B.lessons} lessons · <strong>{COURSE_B.currencySymbol}{COURSE_B.price}</strong>
        <em> · or 6 × {COURSE_B.currencySymbol}{COURSE_B.paymentPlans[2].perInstall}/mo</em>
      </div>
    </div>
    <div className="s-sticky-spacer" />
    {avail === 'soldout'
      ? <button className="s-sticky-cta">Notify me when it reopens <CIco_B.arrRsm /></button>
      : avail === 'paused'
      ? <button className="s-sticky-cta">Notify me <CIco_B.arrRsm /></button>
      : <button className="s-sticky-cta" onClick={() => window.heelarOpenEnrol && window.heelarOpenEnrol()}>
      Enrol <CIco_B.arrRsm />
    </button>}
  </div>
);

const CKeep = () => (
  <section className="keep">
    <div className="keep-inner">
      <div className="keep-head">
        <div>
          <div className="keep-eye">More from Eira</div>
          <h2 className="keep-title">Other rooms <em>she holds</em></h2>
        </div>
        <button className="keep-link">All of Eira's work <CIco_B.arrRsm /></button>
      </div>
      <div className="more-rail">
        <button className="more-card">
          <div className="mc-img">
            <img src={COURSE_B.gallery[1]} alt="" />
            <span className="mc-kind" style={{ color: "var(--accent-course, #462E8A)" }}>Session · 60 min · £85</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>private somatic hour</em>, one to one</div>
            <div className="mc-meta">1:1 · online · once you've found the practice</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src={COURSE_B.gallery[3]} alt="" />
            <span className="mc-kind">Workshop · 2 hrs · £42</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">An <em>evening on appetite and rest</em></div>
            <div className="mc-meta">group of 14 · online · monthly</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src={COURSE_B.gallery[5]} alt="" />
            <span className="mc-kind">Audio · 12 min · free</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>three-minute body check</em>, for busy days</div>
            <div className="mc-meta">guided · headphones · 3,140 plays</div>
          </div>
        </button>
      </div>
    </div>
  </section>
);

const CBridge = () => (
  <section className="bridge">
    <div className="bridge-inner">
      <div className="bridge-av"><img src={EIRA_B.portrait} alt={EIRA_B.name} /></div>
      <div className="bridge-body">
        <div className="bridge-from">From <em>Eira</em></div>
        <p className="bridge-quote">
          "If eight weeks feels like a lot, take the free three-minute audio first. <strong>It's how most people meet me anyway — and then come and find me when you're ready.</strong>"
        </p>
      </div>
      <button className="bridge-cta">Listen to Eira's free audio <CIco_B.arrRsm /></button>
    </div>
  </section>
);

const CoursePage = ({ state = "rest", viewport = "desktop", avail = "open" }) => {
  const isMobile = viewport === "mobile";
  const showSticky = state === "scroll" || state === "enroling" || avail !== "open";
  const [modalOpen, setModalOpen] = useCPS_B(state === "enroling" && avail === "open");
  const hostRef = useCPR_B(null);

  useCPE_B(() => {
    window.heelarOpenEnrol = () => setModalOpen(true);
    return () => { if (window.heelarOpenEnrol) delete window.heelarOpenEnrol; };
  }, []);

  useCPE_B(() => {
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

  const cls = "course-host " + (isMobile ? "is-mobile" : "is-desktop") + " state-" + state;
  const presel = state === "enroling" ? "three" : null;

  return (
    <div className={cls} ref={hostRef}>
      <div className="page">
        <window.CChrome />
        <div className="shell">
          <div className="surface">
            <window.CHero avail={avail} />
            <window.CLetter />
            <window.CPreview />
            <window.CCurriculum />
            <CReactions />
            <CAbout />
            <CCadence />
            <CCommit avail={avail} />
          </div>
        </div>
        <CKeep />
        <CBridge />
      </div>
      <CSticky active={showSticky} avail={avail} />
      <CEnrolModal open={modalOpen} onClose={() => setModalOpen(false)} preselected={presel} />
    </div>
  );
};

window.CoursePage = CoursePage;
