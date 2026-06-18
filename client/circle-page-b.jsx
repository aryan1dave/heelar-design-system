/* global React */
const CIRCLE_B = window.CIRCLE;
const THEO_B = window.THEO;
const CiIco_B = window.CiIco;
const CiRatingStars_B = window.CiRatingStars;
const { useState: useCiS_B, useEffect: useCiE_B, useRef: useCiR_B } = React;

const CiAbout = () => (
  <section className="channel">
    <div className="channel-inner">
      <div className="channel-portrait"><img src={THEO_B.portrait} alt={THEO_B.name} /></div>
      <div className="channel-body">
        <div className="channel-eye">About</div>
        <div className="channel-name">{THEO_B.name}</div>
        <p className="channel-bio">{THEO_B.bio}</p>
        <div className="channel-rep">
          <span className="rep-num">{THEO_B.rating}</span>
          <CiRatingStars_B value={THEO_B.rating} />
          <span className="rep-sep" />
          <span>{THEO_B.reviews} reviews across his work</span>
          <span className="rep-sep" />
          <span>{THEO_B.followers.toLocaleString()} sit with him</span>
        </div>
      </div>
      <button className="channel-cta">Enter Theo's space <CiIco_B.arrRsm /></button>
    </div>
  </section>
);

const CiRoom = () => (
  <section className="s-room">
    <div className="s-room-inner">
      <div className="s-room-text">
        <div className="s-section-eye"><span className="sep" />How we gather</div>
        <h2 className="s-section-h2">Same room, <em>online, every fourth Sunday</em></h2>
        <p className="s-room-lede">
          Heelar's video room opens fifteen minutes early. A private link arrives the morning of every circle — same link, same room, every time.
        </p>
        <div className="s-room-includes">
          <div className="s-room-include">
            <CiIco_B.group />
            <span><em>Same nine to fourteen men.</em> The room knows you by the third circle.</span>
          </div>
          <div className="s-room-include">
            <CiIco_B.recordOff />
            <span><em>Theo doesn't record.</em> What's said in the circle stays in the circle.</span>
          </div>
          <div className="s-room-include">
            <CiIco_B.envelope />
            <span><em>A short note after every circle</em> — a line to carry into the next month.</span>
          </div>
        </div>
        <div className="s-room-tz">
          Theo is in <strong>{THEO_B.where} · {THEO_B.timezone}</strong>. <em>Circle times appear in your local timezone when you apply.</em>
        </div>
      </div>
      <div className="s-room-visual">
        <div className="s-room-mock">
          <div className="s-room-mock-bar">
            <span className="dot" /><span className="dot" /><span className="dot" />
            <span className="label">heelar.com/room · private</span>
          </div>
          <div className="s-room-mock-tiles" style={{ gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "1fr 1fr" }}>
            <div className="s-room-mock-tile with-img">
              <img src={THEO_B.portrait} alt="" />
              <span className="breath" /><span className="name">Theo</span>
            </div>
            {["A","S","N","J","C"].map((c, i) => (
              <div key={i} className="s-room-mock-tile"><span className="name">{c}</span></div>
            ))}
          </div>
          <div className="s-room-mock-controls">
            <div className="s-room-mock-ctrl"><CiIco_B.mic /></div>
            <div className="s-room-mock-ctrl primary"><CiIco_B.video /></div>
            <div className="s-room-mock-ctrl alert"><CiIco_B.hangup /></div>
          </div>
        </div>
      </div>
    </div>
    <div className="ci-room-cta">
      <button className="ci-room-apply" onClick={() => window.heelarOpenApply && window.heelarOpenApply()}>
        Apply for a seat <CiIco_B.arrRsm />
      </button>
      <span className="ci-room-cta-sub"><em>Apply once</em> · pause or leave any time</span>
    </div>
  </section>
);

const CiFrame = () => {
  const t = CIRCLE_B.thingsToKnow;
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
            <div className="s-frame-col-head">For each gathering</div>
            <div className="s-frame-rows">
              <div className="s-frame-row"><div className="ic"><CiIco_B.clock /></div>
                <div className="s-frame-row-text"><strong>{t.prep.when}</strong>{t.prep.text}</div></div>
              <div className="s-frame-row"><div className="ic"><CiIco_B.group /></div>
                <div className="s-frame-row-text"><strong>{t.bring.when}</strong>{t.bring.text}</div></div>
              <div className="s-frame-row"><div className="ic"><CiIco_B.envelope /></div>
                <div className="s-frame-row-text"><strong>{t.aftercare.when}</strong>{t.aftercare.text}</div></div>
            </div>
          </div>
          <div>
            <div className="s-frame-col-head">How Theo holds the season</div>
            <div className="s-frame-rows">
              {CIRCLE_B.preEventEmail.on && (
                <div className="s-frame-row"><div className="ic"><CiIco_B.envelope /></div>
                  <div className="s-frame-row-text"><strong>A morning prompt, the day of</strong>
                  Theo sends a single question to sit with before we begin.</div></div>
              )}
              {CIRCLE_B.intakeForm.on && (
                <div className="s-frame-row"><div className="ic"><CiIco_B.notes /></div>
                  <div className="s-frame-row-text"><strong>A short application — first time only</strong>
                  Theo reads each one personally. <em>Most replies within 48 hours.</em></div></div>
              )}
              <div className="s-frame-row"><div className="ic"><CiIco_B.recordOff /></div>
                <div className="s-frame-row-text"><strong>Theo doesn't record</strong>
                What's said in the circle stays in the circle. By his word, and ours.</div></div>
              {CIRCLE_B.postEventRecap.on && (
                <div className="s-frame-row"><div className="ic"><CiIco_B.envelope /></div>
                  <div className="s-frame-row-text"><strong>A short note after every circle</strong>
                  A single line to carry — <em>not homework, not a recap.</em></div></div>
              )}
              <div className="s-frame-row"><div className="ic"><CiIco_B.shield /></div>
                <div className="s-frame-row-text"><strong>If life pulls you away</strong>
                Pause your membership any time. Your seat is held for one season. <em>No questions.</em></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CiApplyModal = ({ open, onClose, prefilledAnswers = null }) => {
  const [answers, setAnswers] = useCiS_B(prefilledAnswers || Array(CIRCLE_B.applicationQuestions.length).fill(""));
  const [step, setStep] = useCiS_B(0);
  const total = CIRCLE_B.applicationQuestions.length;
  useCiE_B(() => {
    if (!open) return;
    const k = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  const setAns = (i, v) => setAnswers((a) => { const n = [...a]; n[i] = v; return n; });
  const canNext = step < total - 1;
  const canSubmit = answers[0].trim().length > 0;
  const completed = answers.filter(a => a.trim()).length;
  return (
    <div className="s-modal-backdrop" onClick={onClose}>
      <div className="s-modal w-modal-apply" onClick={(e) => e.stopPropagation()} role="dialog">
        <div className="s-modal-head">
          <div className="s-modal-head-l">
            <span className="s-modal-eye">Apply for a seat · with Theo</span>
            <h2 className="s-modal-title">Tell Theo a little about <em>what brings you here</em></h2>
            <p className="s-modal-sub">Five short questions. Only the first is required — <em>Theo reads each application personally.</em></p>
          </div>
          <button className="s-modal-close" onClick={onClose} aria-label="Close"><CiIco_B.close /></button>
        </div>
        <div className="s-modal-body">
          <div className="w-apply-progress">
            <span className="w-apply-progress-label">Question {step + 1} of {total}</span>
            <div className="w-apply-progress-bar">
              <span className="w-apply-progress-fill" style={{ width: `${((step + 1) / total) * 100}%` }} />
            </div>
            <span className="w-apply-progress-meta">{completed} of {total} answered</span>
          </div>
          <div className="w-apply-q">
            <div className="w-apply-q-eye">
              <span className="w-apply-q-num">{String(step + 1).padStart(2, "0")}</span>
              <span className="w-apply-q-of">of {String(total).padStart(2, "0")}</span>
              {step > 0 && <span className="w-apply-q-opt">Optional</span>}
            </div>
            <label className="w-apply-q-label">{CIRCLE_B.applicationQuestions[step].q}</label>
            <textarea className="w-apply-textarea" value={answers[step]} onChange={(e) => setAns(step, e.target.value)} placeholder={CIRCLE_B.applicationQuestions[step].placeholder} rows={4} />
          </div>
          <div className="w-apply-nav">
            <button className="w-apply-back" disabled={step === 0} onClick={() => setStep(Math.max(0, step - 1))}>
              <CiIco_B.arrL /> Back
            </button>
            <div className="w-apply-dots">
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className={"w-apply-dot" + (i === step ? " current" : i < step ? " done" : "")} />
              ))}
            </div>
            {canNext ? (
              <button className="w-apply-next" onClick={() => setStep(Math.min(total - 1, step + 1))}>
                Next <CiIco_B.arrRsm />
              </button>
            ) : (
              <button className="w-apply-next active" disabled={!canSubmit}>Submit <CiIco_B.arrRsm /></button>
            )}
          </div>
        </div>
        <div className="s-modal-foot">
          <div className="s-modal-foot-l">
            <div className="s-modal-foot-price">
              {CIRCLE_B.currencySymbol}{CIRCLE_B.price} <em>/ month · only if accepted</em>
            </div>
            <div className="s-modal-foot-sub">
              <strong style={{color: "var(--accent-circle, #0E7490)", fontStyle: "normal", fontWeight: 500}}>No minimum</strong> — pause or leave any time
            </div>
          </div>
          <button className="s-modal-confirm" disabled={!canSubmit}>
            {canSubmit ? <>Send application to Theo <CiIco_B.arrRsm /></> : <>Answer the first question</>}
          </button>
        </div>
      </div>
    </div>
  );
};

const CiCommit = ({ avail = 'open', rel = 'prospective' }) => {
  if (rel === 'member-active' || rel === 'member-paused') {
    const paused = rel === 'member-paused';
    return (
    <section className="s-commit">
      <div className="s-commit-inner">
        <div className="s-commit-head">
          <div className="s-commit-eye">Your membership</div>
          <h2 className="s-commit-title">{paused ? <>Your seat is <em>held</em></> : <>You're in <em>Theo's circle</em></>}</h2>
          <p className="s-commit-sub">{paused ? <>Paused for the season. <em>Resume whenever you're ready.</em></> : <>Active member · <em>next gathering {CIRCLE_B.nextDate}</em></>}</p>
        </div>
        <div className="s-commit-cta ci-commit-card">
          <div className="ci-commit-row">
            <div className="ci-commit-block">
              <div className="ci-commit-block-eye">{paused ? 'Status' : 'Next gathering'}</div>
              <div className="ci-commit-block-strong">{paused ? 'Paused' : CIRCLE_B.nextDate}</div>
              <div className="ci-commit-block-sub">{paused ? 'seat held one season' : CIRCLE_B.nextTime+' your time'}</div>
            </div>
            <div className="ci-commit-divider" />
            <div className="ci-commit-block">
              <div className="ci-commit-block-eye">Membership</div>
              <div className="ci-commit-block-strong">{CIRCLE_B.currencySymbol}{CIRCLE_B.price} <em>/ month</em></div>
              <div className="ci-commit-block-sub">{paused ? 'resumes on return' : 'active'}</div>
            </div>
          </div>
          <button className="s-commit-open" onClick={() => window.heelarEnterCircle && window.heelarEnterCircle()}>
            {paused ? 'Resume your seat' : 'Enter the circle'} <CiIco_B.arrRsm />
          </button>
          <div className="s-commit-cta-free">
            {paused ? <>Resuming restarts your monthly membership — <strong>cancel any time</strong>.</> : <><strong>Manage anytime</strong> — pause for a season, or cancel before the next gathering.</>}
          </div>
        </div>
      </div>
    </section>
    );
  }
  if (rel === 'applied') return (
    <section className="s-commit">
      <div className="s-commit-inner">
        <div className="s-commit-head">
          <div className="s-commit-eye">Your application</div>
          <h2 className="s-commit-title">Application <em>received</em></h2>
          <p className="s-commit-sub">Theo reads each one personally. <em>Most hear back within 48 hours.</em></p>
        </div>
        <div className="s-commit-cta ci-commit-card">
          <div className="ci-commit-row">
            <div className="ci-commit-block">
              <div className="ci-commit-block-eye">Status</div>
              <div className="ci-commit-block-strong">Under review</div>
              <div className="ci-commit-block-sub">within 48 hours</div>
            </div>
            <div className="ci-commit-divider" />
            <div className="ci-commit-block">
              <div className="ci-commit-block-eye">If accepted</div>
              <div className="ci-commit-block-strong">{CIRCLE_B.currencySymbol}{CIRCLE_B.price} <em>/ month</em></div>
              <div className="ci-commit-block-sub">nothing charged yet</div>
            </div>
          </div>
          <div className="s-commit-cta-free">
            We'll email you the moment Theo replies — <strong>nothing is charged</strong> until you're in.
          </div>
        </div>
      </div>
    </section>
  );
  if (avail === 'soldout' || avail === 'paused') return (
    <section className="s-commit">
      <div className="s-commit-inner">
        <div className="s-commit-head">
          <div className="s-commit-eye">Commit</div>
          <h2 className="s-commit-title">{avail === 'paused' ? <>Theo is <em>away just now</em></> : <>The circle is <em>full this season</em></>}</h2>
        </div>
        <div className="s-commit-gap">
          {avail === 'paused'
            ? <window.OfferingPaused type="circle" who="Theo" portrait={window.THEO.portrait} />
            : <window.OfferingSoldOut type="circle" />}
        </div>
      </div>
    </section>
  );
  return (
  <section className="s-commit">
    <div className="s-commit-inner">
      <div className="s-commit-head">
        <div className="s-commit-eye">Commit</div>
        <h2 className="s-commit-title">Join Theo's <em>circle</em></h2>
        <p className="s-commit-sub">A monthly membership. <em>Pause or leave any time, no notice.</em></p>
      </div>

      <div className="s-commit-cta ci-commit-card">
        <div className="ci-commit-row">
          <div className="ci-commit-block">
            <div className="ci-commit-block-eye">Next gathering</div>
            <div className="ci-commit-block-strong">{CIRCLE_B.nextDate}</div>
            <div className="ci-commit-block-sub">{CIRCLE_B.nextTime} <em>your time</em></div>
          </div>
          <div className="ci-commit-divider" />
          <div className="ci-commit-block">
            <div className="ci-commit-block-eye">Seats open</div>
            <div className="ci-commit-block-strong">{CIRCLE_B.seatsOpen} <em>of {CIRCLE_B.capacity}</em></div>
            <div className="ci-commit-seats-dots">
              {Array.from({ length: CIRCLE_B.capacity }, (_, i) => (
                <span key={i} className={"ci-seat-dot" + (i < CIRCLE_B.currentMembers ? " taken" : "")} />
              ))}
            </div>
          </div>
          <div className="ci-commit-divider" />
          <div className="ci-commit-block">
            <div className="ci-commit-block-eye">Membership</div>
            <div className="ci-commit-block-strong">{CIRCLE_B.currencySymbol}{CIRCLE_B.price} <em>/ month</em></div>
            <div className="ci-commit-block-sub">Pause any time</div>
          </div>
        </div>
        <button className="s-commit-open" onClick={() => window.heelarOpenApply && window.heelarOpenApply()}>
          {window.CIRCLE_DIRECT ? 'Join the circle' : 'Apply for a seat'} <CiIco_B.arrRsm />
        </button>
        <div className="s-commit-cta-free">
          <strong>No minimum commitment</strong> — leave whenever it stops landing.
        </div>
      </div>

      <div className="s-policies">
        <div className="s-policy">
          <div className="s-policy-eye">How the membership works</div>
          <div className="s-policy-text">Apply once. If accepted, <em>{CIRCLE_B.currencySymbol}{CIRCLE_B.price}/month</em> until you pause or cancel. Each month is a circle.</div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">If life pulls you away</div>
          <div className="s-policy-text">Pause your membership for a season — your seat is <em>held for you</em>. No questions, no penalty.</div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">Cancel any time</div>
          <div className="s-policy-text">No minimum, no notice period. Cancel before the next gathering and you're not charged again.</div>
        </div>
      </div>
    </div>
  </section>
  );
};

const CiSticky = ({ active, avail = 'open', rel = 'prospective' }) => (
  <div className={"s-sticky" + (active ? " active" : "")}>
    <div className="s-sticky-l">
      <div className="s-sticky-title">{CIRCLE_B.title.lead} {CIRCLE_B.title.tail}</div>
      <div className="s-sticky-sub">
        Next: {CIRCLE_B.nextDate} · <strong>{CIRCLE_B.currencySymbol}{CIRCLE_B.price}/mo</strong>
        <em> · {CIRCLE_B.seatsOpen} seats open</em>
      </div>
    </div>
    <div className="s-sticky-spacer" />
    {rel === 'member-active'
      ? <button className="s-sticky-cta" onClick={() => window.heelarEnterCircle && window.heelarEnterCircle()}>Enter the circle <CiIco_B.arrRsm /></button>
      : rel === 'member-paused'
      ? <button className="s-sticky-cta" onClick={() => window.heelarEnterCircle && window.heelarEnterCircle()}>Resume your seat <CiIco_B.arrRsm /></button>
      : rel === 'applied'
      ? <button className="s-sticky-cta is-quiet">Application received</button>
      : avail === 'soldout'
      ? <button className="s-sticky-cta">Apply for next season <CiIco_B.arrRsm /></button>
      : avail === 'paused'
      ? <button className="s-sticky-cta">Notify me <CiIco_B.arrRsm /></button>
      : <button className="s-sticky-cta" onClick={() => window.heelarOpenApply && window.heelarOpenApply()}>
      {window.CIRCLE_DIRECT ? 'Join the circle' : 'Apply for a seat'} <CiIco_B.arrRsm />
    </button>}
  </div>
);

const CiKeep = () => (
  <section className="keep">
    <div className="keep-inner">
      <div className="keep-head">
        <div>
          <div className="keep-eye">More from Theo</div>
          <h2 className="keep-title">Other rooms <em>he holds</em></h2>
        </div>
        <button className="keep-link">All of Theo's work <CiIco_B.arrRsm /></button>
      </div>
      <div className="more-rail">
        <button className="more-card">
          <div className="mc-img">
            <img src={CIRCLE_B.gallery[1]} alt="" />
            <span className="mc-kind" style={{ color: "var(--accent-circle, #0E7490)" }}>Session · 60 min · £75</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>private hour</em>, one to one</div>
            <div className="mc-meta">1:1 · online · between circles, or after</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src={CIRCLE_B.gallery[3]} alt="" />
            <span className="mc-kind">Workshop · 2 hrs · £42</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">An <em>evening on fathers</em> — open to anyone</div>
            <div className="mc-meta">group of 14 · online · quarterly</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src={CIRCLE_B.gallery[5]} alt="" />
            <span className="mc-kind">Audio · 12 min · free</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>three-minute settling</em>, for crowded days</div>
            <div className="mc-meta">guided · headphones · 1,640 plays</div>
          </div>
        </button>
      </div>
    </div>
  </section>
);

const CiBridge = () => (
  <section className="bridge">
    <div className="bridge-inner">
      <div className="bridge-av"><img src={THEO_B.portrait} alt={THEO_B.name} /></div>
      <div className="bridge-body">
        <div className="bridge-from">From <em>Theo</em></div>
        <p className="bridge-quote">
          "If a year-long room feels like a lot, take the free audio first. <strong>It's how most men meet me — and then they come and find me in the circle when they're ready.</strong>"
        </p>
      </div>
      <button className="bridge-cta">Listen to Theo's free audio <CiIco_B.arrRsm /></button>
    </div>
  </section>
);

const CirclePage = ({ state = "rest", viewport = "desktop", avail = "open", rel = "prospective" }) => {
  const isMobile = viewport === "mobile";
  const showSticky = state === "scroll" || state === "applying" || avail !== "open" || rel !== "prospective";
  const [modalOpen, setModalOpen] = useCiS_B(state === "applying");
  const hostRef = useCiR_B(null);
  useCiE_B(() => {
    window.heelarOpenApply = () => setModalOpen(true);
    return () => { if (window.heelarOpenApply) delete window.heelarOpenApply; };
  }, []);
  useCiE_B(() => {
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
  const cls = "circle-host " + (isMobile ? "is-mobile" : "is-desktop") + " state-" + state;
  const prefilled = state === "applying" ? [
    "I've been feeling tight for a while, in ways I don't have language for yet. A friend who's been in the circle for six months suggested I apply.",
    "", "", "", ""
  ] : null;
  return (
    <div className={cls} ref={hostRef}>
      <div className="page">
        <window.CiChrome />
        <div className="shell">
          <div className="surface">
            <window.CiHero avail={avail} rel={rel} />
            <window.CiLetter />
            <window.CiRhythm />
            <window.CiRoster />
            <CiRoom />
            <window.CiReactions />
            <CiAbout />
            <CiFrame />
            <CiCommit avail={avail} rel={rel} />
          </div>
        </div>
        <CiKeep />
        <CiBridge />
      </div>
      <CiSticky active={showSticky} avail={avail} rel={rel} />
      <CiApplyModal open={modalOpen} onClose={() => setModalOpen(false)} prefilledAnswers={prefilled} />
    </div>
  );
};

window.CirclePage = CirclePage;
