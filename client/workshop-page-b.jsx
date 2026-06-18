/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Workshop · part B
// About, room (online), frame, apply modal, commit, sticky, keep, bridge, WorkshopPage.
// ════════════════════════════════════════════════════════════
const { useState: useWPS_B, useEffect: useWPE_B, useRef: useWPR_B } = React;
const WORKSHOP_B = window.WORKSHOP;
const YARA_B = window.YARA;
const WIco_B = window.WIco;
const WRatingStars_B = window.WRatingStars;

const WAbout = () => (
  <section className="channel">
    <div className="channel-inner">
      <div className="channel-portrait"><img src={YARA_B.portrait} alt={YARA_B.name} /></div>
      <div className="channel-body">
        <div className="channel-eye">About</div>
        <div className="channel-name">{YARA_B.name}</div>
        <p className="channel-bio">{YARA_B.bio}</p>
        <div className="channel-rep">
          <span className="rep-num">{YARA_B.rating}</span>
          <WRatingStars_B value={YARA_B.rating} />
          <span className="rep-sep" />
          <span>{YARA_B.reviews} reviews across her work</span>
          <span className="rep-sep" />
          <span>{YARA_B.followers.toLocaleString()} sit with her</span>
        </div>
      </div>
      <button className="channel-cta">Enter Yara's space <WIco_B.arrRsm /></button>
    </div>
  </section>
);

const WRoom = () => (
  <section className="s-room">
    <div className="s-room-inner">
      <div className="s-room-text">
        <div className="s-section-eye"><span className="sep" />How we gather</div>
        <h2 className="s-section-h2">A small room of <em>fourteen</em>, online</h2>
        <p className="s-room-lede">
          Heelar's video room opens fifteen minutes before — a private link in your inbox the day of the workshop. Cameras on, gently encouraged; off whenever you'd rather just listen.
        </p>
        <div className="s-room-includes">
          <div className="s-room-include">
            <WIco_B.group />
            <span><em>Up to {WORKSHOP_B.capacity} people.</em> Small enough that no one disappears, large enough that you are not alone with your own attention.</span>
          </div>
          <div className="s-room-include">
            <WIco_B.recordOff />
            <span><em>Yara doesn't record.</em> What happens in the room stays in the room.</span>
          </div>
          <div className="s-room-include">
            <WIco_B.envelope />
            <span><em>A morning-after note from Yara</em> — one thing to carry, never long.</span>
          </div>
        </div>
        <div className="s-room-tz">
          Yara is in <strong>{YARA_B.where} · {YARA_B.timezone}</strong>. <em>Workshop time will appear in your local zone when you apply.</em>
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
              <img src={YARA_B.portrait} alt="" />
              <span className="breath" /><span className="name">Yara</span>
            </div>
            {[..."ABCDE"].map((c, i) => (
              <div key={i} className="s-room-mock-tile"><span className="name">{c}</span></div>
            ))}
          </div>
          <div className="s-room-mock-controls">
            <div className="s-room-mock-ctrl"><WIco_B.mic /></div>
            <div className="s-room-mock-ctrl primary"><WIco_B.video /></div>
            <div className="s-room-mock-ctrl alert"><WIco_B.hangup /></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const WFrame = () => {
  const t = WORKSHOP_B.thingsToKnow;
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
              <div className="s-frame-row"><div className="ic"><WIco_B.clock /></div>
                <div className="s-frame-row-text"><strong>{t.prep.when}</strong>{t.prep.text}</div></div>
              <div className="s-frame-row"><div className="ic"><WIco_B.group /></div>
                <div className="s-frame-row-text"><strong>{t.bring.when}</strong>{t.bring.text}</div></div>
              <div className="s-frame-row"><div className="ic"><WIco_B.envelope /></div>
                <div className="s-frame-row-text"><strong>{t.aftercare.when}</strong>{t.aftercare.text}</div></div>
            </div>
          </div>
          <div>
            <div className="s-frame-col-head">How we hold it</div>
            <div className="s-frame-rows">
              {WORKSHOP_B.preEventEmail.on && (
                <div className="s-frame-row"><div className="ic"><WIco_B.envelope /></div>
                  <div className="s-frame-row-text"><strong>A welcome email, 24 hours before</strong>
                  What to expect, what to bring, how to settle in.</div></div>
              )}
              {WORKSHOP_B.intakeForm.on && (
                <div className="s-frame-row"><div className="ic"><WIco_B.notes /></div>
                  <div className="s-frame-row-text"><strong>A short application — five questions</strong>
                  Yara reads each one personally. <em>Most applications are accepted within 48 hours.</em></div></div>
              )}
              <div className="s-frame-row"><div className="ic"><WIco_B.recordOff /></div>
                <div className="s-frame-row-text"><strong>Yara doesn't record</strong>
                What happens in the room stays there.</div></div>
              {WORKSHOP_B.postEventRecap.on && (
                <div className="s-frame-row"><div className="ic"><WIco_B.envelope /></div>
                  <div className="s-frame-row-text"><strong>A morning-after note</strong>
                  A short letter from Yara — <em>a single thing to carry, never long.</em></div></div>
              )}
              {WORKSHOP_B.worksheet.on && (
                <div className="s-frame-row"><div className="ic"><WIco_B.download /></div>
                  <div className="s-frame-row-text"><strong>An optional worksheet to take away</strong>
                  A small grief-pacing handout you can come back to.</div></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// — APPLICATION MODAL — replaces session's calendar — five questions —
const WApplyModal = ({ open, onClose, prefilledAnswers = null }) => {
  const [answers, setAnswers] = useWPS_B(prefilledAnswers || Array(WORKSHOP_B.applicationQuestions.length).fill(""));
  const [step, setStep] = useWPS_B(0);
  const total = WORKSHOP_B.applicationQuestions.length;
  useWPE_B(() => {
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
            <span className="s-modal-eye">Apply for a seat · with Yara</span>
            <h2 className="s-modal-title">Tell Yara a little about <em>why this calls you</em></h2>
            <p className="s-modal-sub">Five short questions. Only the first is required — <em>Yara reads each application personally.</em></p>
          </div>
          <button className="s-modal-close" onClick={onClose} aria-label="Close"><WIco_B.close /></button>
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
            <label className="w-apply-q-label">{WORKSHOP_B.applicationQuestions[step].q}</label>
            <textarea
              className="w-apply-textarea"
              value={answers[step]}
              onChange={(e) => setAns(step, e.target.value)}
              placeholder={WORKSHOP_B.applicationQuestions[step].placeholder}
              rows={4}
            />
          </div>
          <div className="w-apply-nav">
            <button className="w-apply-back" disabled={step === 0} onClick={() => setStep(Math.max(0, step - 1))}>
              <WIco_B.arrL /> Back
            </button>
            <div className="w-apply-dots">
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className={"w-apply-dot" + (i === step ? " current" : i < step ? " done" : "")} />
              ))}
            </div>
            {canNext ? (
              <button className="w-apply-next" onClick={() => setStep(Math.min(total - 1, step + 1))}>
                Next <WIco_B.arrRsm />
              </button>
            ) : (
              <button className="w-apply-next active" disabled={!canSubmit}>
                Submit <WIco_B.arrRsm />
              </button>
            )}
          </div>
        </div>
        <div className="s-modal-foot">
          <div className="s-modal-foot-l">
            <div className="s-modal-foot-price">
              {WORKSHOP_B.currencySymbol}{WORKSHOP_B.price} <em>· per ticket · only if accepted</em>
            </div>
            <div className="s-modal-foot-sub">
              {WORKSHOP_B.scholarshipFilled < WORKSHOP_B.scholarshipSlots ? (
                <>Two <strong style={{color: "var(--accent-workshop, #A96127)", fontStyle: "normal", fontWeight: 500}}>scholarship seats</strong> are reserved — one remains</>
              ) : (
                <>Free cancellation up to {WORKSHOP_B.cancelWindow} before</>
              )}
            </div>
          </div>
          <button className="s-modal-confirm" disabled={!canSubmit}>
            {canSubmit ? <>Send application to Yara <WIco_B.arrRsm /></> : <>Answer the first question to continue</>}
          </button>
        </div>
      </div>
    </div>
  );
};

const WCommit = ({ avail = 'open' }) => {
  if (avail === 'soldout' || avail === 'paused') return (
    <section className="s-commit">
      <div className="s-commit-inner">
        <div className="s-commit-head">
          <div className="s-commit-eye">Commit</div>
          <h2 className="s-commit-title">{avail === 'paused' ? <>Yara is <em>away just now</em></> : <>This sitting is <em>full</em></>}</h2>
        </div>
        <div className="s-commit-gap">
          {avail === 'paused'
            ? <window.OfferingPaused type="workshop" who="Yara" portrait={YARA_B.portrait} />
            : <window.OfferingSoldOut type="workshop" />}
        </div>
      </div>
    </section>
  );
  return (
  <section className="s-commit">
    <div className="s-commit-inner">
      <div className="s-commit-head">
        <div className="s-commit-eye">Commit</div>
        <h2 className="s-commit-title">Apply for a seat <em>with Yara</em></h2>
        <p className="s-commit-sub">Yara reviews each application personally. <em>Most hear back within 48 hours.</em></p>
      </div>
      <div className="s-commit-cta w-commit-event">
        <div className="w-commit-date">
          <div className="w-commit-date-eye">The workshop</div>
          <div className="w-commit-date-day">{WORKSHOP_B.date}</div>
          <div className="w-commit-date-time">{WORKSHOP_B.startTime} — {WORKSHOP_B.endTime} <em>your local time</em></div>
        </div>
        <div className="w-commit-divider" />
        <div className="w-commit-seats">
          <div className="w-commit-seats-num">{WORKSHOP_B.seatsRemaining}</div>
          <div className="w-commit-seats-label">of {WORKSHOP_B.capacity} <em>seats remaining</em></div>
          <div className="w-commit-seats-dots">
            {Array.from({ length: WORKSHOP_B.capacity }, (_, i) => (
              <span key={i} className={"w-seat-dot" + (i < (WORKSHOP_B.capacity - WORKSHOP_B.seatsRemaining) ? " taken" : "")} />
            ))}
          </div>
        </div>
        <div className="w-commit-cta-wrap">
          <button className="s-commit-open" onClick={() => window.heelarOpenApply && window.heelarOpenApply()}>
            Apply for a seat <WIco_B.arrRsm />
          </button>
          {WORKSHOP_B.scholarshipSlots > 0 && (
            <div className="s-commit-cta-free">
              <strong>Two scholarship seats</strong> are reserved — one remains.
            </div>
          )}
        </div>
      </div>
      <div className="s-policies">
        <div className="s-policy">
          <div className="s-policy-eye">If plans change</div>
          <div className="s-policy-text">Full refund if you cancel up to <em>{WORKSHOP_B.cancelWindow}</em> before. Inside that window, the seat is yours and Yara holds it.</div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">If the room fills</div>
          <div className="s-policy-text">Join the waitlist — Yara opens seats from it when she can. <em>She also runs this evening monthly.</em></div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">Once accepted</div>
          <div className="s-policy-text">Payment, intake, the room link, and a workshop welcome arrive by email. <em>You can step back any time.</em></div>
        </div>
      </div>
    </div>
  </section>
  );
};

const WSticky = ({ active, avail = 'open' }) => (
  <div className={"s-sticky" + (active ? " active" : "")}>
    <div className="s-sticky-l">
      <div className="s-sticky-title">{WORKSHOP_B.title.lead} {WORKSHOP_B.title.tail}</div>
      <div className="s-sticky-sub">
        {WORKSHOP_B.date} · {WORKSHOP_B.startTime} · <strong>{WORKSHOP_B.currencySymbol}{WORKSHOP_B.price}</strong>
        <em> · {WORKSHOP_B.seatsRemaining} of {WORKSHOP_B.capacity} seats left</em>
      </div>
    </div>
    <div className="s-sticky-spacer" />
    {avail === 'soldout'
      ? <button className="s-sticky-cta">Join the waitlist <WIco_B.arrRsm /></button>
      : avail === 'paused'
      ? <button className="s-sticky-cta">Notify me <WIco_B.arrRsm /></button>
      : <button className="s-sticky-cta" onClick={() => window.heelarOpenApply && window.heelarOpenApply()}>
      Apply for a seat <WIco_B.arrRsm />
    </button>}
  </div>
);

const WKeep = () => (
  <section className="keep">
    <div className="keep-inner">
      <div className="keep-head">
        <div>
          <div className="keep-eye">More from Yara</div>
          <h2 className="keep-title">Other rooms <em>she holds</em></h2>
        </div>
        <button className="keep-link">All of Yara's work <WIco_B.arrRsm /></button>
      </div>
      <div className="more-rail">
        <button className="more-card">
          <div className="mc-img">
            <img src="https://images.unsplash.com/photo-1531686264889-56fdcabd163f?w=900" alt="" />
            <span className="mc-kind" style={{ color: "var(--accent-workshop, #A96127)" }}>Session · 60 min · £75</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>private grief hour</em>, one to one</div>
            <div className="mc-meta">1:1 · online · for after the workshop, or before</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src="https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?w=900" alt="" />
            <span className="mc-kind">Course · 6 weeks · £180</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>six-week somatic return</em> after loss</div>
            <div className="mc-meta">small group · online · monthly intake</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src="https://images.unsplash.com/photo-1480497490787-505ec076689f?w=900" alt="" />
            <span className="mc-kind">Audio · 18 min · free</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>short body scan</em> for grief that won't sit still</div>
            <div className="mc-meta">guided · headphones · 1,240 plays</div>
          </div>
        </button>
      </div>
    </div>
  </section>
);

const WBridge = () => (
  <section className="bridge">
    <div className="bridge-inner">
      <div className="bridge-av"><img src={YARA_B.portrait} alt={YARA_B.name} /></div>
      <div className="bridge-body">
        <div className="bridge-from">From <em>Yara</em></div>
        <p className="bridge-quote">
          "If a workshop with thirteen others feels like too much, take the free short audio first. <strong>It's how most people meet me anyway — and then come and find me when you're ready.</strong>"
        </p>
      </div>
      <button className="bridge-cta">Listen to Yara's free audio <WIco_B.arrRsm /></button>
    </div>
  </section>
);

const WorkshopPage = ({ state = "rest", viewport = "desktop", avail = "open" }) => {
  const isMobile = viewport === "mobile";
  const showSticky = state === "scroll" || state === "applying" || avail !== "open";
  const [modalOpen, setModalOpen] = useWPS_B(state === "applying" && avail === "open");
  const hostRef = useWPR_B(null);

  useWPE_B(() => {
    window.heelarOpenApply = () => setModalOpen(true);
    return () => { if (window.heelarOpenApply) delete window.heelarOpenApply; };
  }, []);

  useWPE_B(() => {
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

  const cls = "workshop-host " + (isMobile ? "is-mobile" : "is-desktop") + " state-" + state;
  const prefilled = state === "applying" ? [
    "I lost my mother in November. The world has moved on but my body hasn't — I'm hoping to spend some time with that.",
    "", "", "", ""
  ] : null;

  return (
    <div className={cls} ref={hostRef}>
      <div className="page">
        <window.WChrome />
        <div className="shell">
          <div className="surface">
            <window.WHero avail={avail} />
            <window.WLetter />
            <window.WTimeline />
            <window.WReactions />
            <WRoom />
            <WFrame />
            <WAbout />
            <WCommit avail={avail} />
          </div>
        </div>
        <WKeep />
        <WBridge />
      </div>
      <WSticky active={showSticky} avail={avail} />
      <WApplyModal open={modalOpen} onClose={() => setModalOpen(false)} prefilledAnswers={prefilled} />
    </div>
  );
};

window.WorkshopPage = WorkshopPage;
