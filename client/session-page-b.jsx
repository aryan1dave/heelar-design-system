/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Session page · part 2 (room, care, about, quote, commit, sticky, keep, bridge, page)
// ════════════════════════════════════════════════════════════
const { useState: useSPS2, useMemo: useSPM2, useEffect: useSPE2, useRef: useSPR2 } = React;

const SESSION = window.SESSION;
const AARON = window.AARON;
const SIco = window.SIco;
const SRatingStars = window.SRatingStars;

const SRoom = () => (
  <section className="s-room">
    <div className="s-room-inner">
      <div className="s-room-text">
        <div className="s-section-eye">
          <span className="sep" />
          How we'll connect
        </div>
        <h2 className="s-section-h2">In <em>Heelar's room</em>, wherever you are</h2>
        <p className="s-room-lede">
          A private video link arrives the morning of your hour — no downloads, no extra apps. The room opens five minutes early.
        </p>
        <div className="s-room-includes">
          <div className="s-room-include">
            <SIco.video />
            <span>HD video and audio. <em>Camera-on for the practice, off if you'd rather just listen at any point.</em></span>
          </div>
          <div className="s-room-include">
            <SIco.recordOff />
            <span><em>Aaron doesn't record.</em> What happens in the room stays there.</span>
          </div>
          <div className="s-room-include">
            <SIco.envelope />
            <span>A short note lands the morning after — <em>a practice to carry, in Aaron's voice</em>.</span>
          </div>
        </div>
        <div className="s-room-tz">
          Aaron is in <strong>{AARON.where} · {AARON.timezone}</strong>. <em>We'll show every slot in your local timezone.</em>
        </div>
      </div>

      <div className="s-room-visual">
      <div className="s-room-mock">
        <div className="s-room-mock-bar">
          <span className="dot" /><span className="dot" /><span className="dot" />
          <span className="label">heelar.com/room · live</span>
        </div>
        <div className="s-room-mock-tiles">
          <div className="s-room-mock-tile with-img">
            <img src={AARON.portrait} alt="" />
            <span className="breath" />
            <span className="name">Aaron</span>
          </div>
          <div className="s-room-mock-tile">
            <span className="name">You</span>
          </div>
        </div>
        <div className="s-room-mock-controls">
          <div className="s-room-mock-ctrl"><SIco.mic /></div>
          <div className="s-room-mock-ctrl primary"><SIco.video /></div>
          <div className="s-room-mock-ctrl alert"><SIco.hangup /></div>
        </div>
      </div>
      </div>
    </div>
  </section>
);

const SCare = () => (
  <section className="s-care">
    <div className="s-care-inner">
      <div className="s-section-eye">
        <span className="sep" />
        How we hold it
      </div>
      <h2 className="s-section-h2">The <em>frame around the work</em></h2>
      <div className="s-care-grid">
        {SESSION.intakeForm.on && (
          <div className="s-care-item">
            <div className="s-care-icon"><SIco.notes /></div>
            <div className="s-care-body">
              <div className="s-care-title">A short intake before we begin</div>
              <div className="s-care-desc">A few questions Aaron reads ahead — what you've been carrying, anything in the body that's flared. <em>So the hour can shape itself around you.</em></div>
            </div>
          </div>
        )}
        {SESSION.consentForm.on && (
          <div className="s-care-item">
            <div className="s-care-icon"><SIco.shield /></div>
            <div className="s-care-body">
              <div className="s-care-title">Heelar's standard consent</div>
              <div className="s-care-desc">Signed once, on your first booking. Covers the body, the breath, what's recorded (<em>nothing, here</em>), how your data is held.</div>
            </div>
          </div>
        )}
        {SESSION.postNote.on && (
          <div className="s-care-item">
            <div className="s-care-icon"><SIco.envelope /></div>
            <div className="s-care-body">
              <div className="s-care-title">A morning-after note</div>
              <div className="s-care-desc">A short letter from Aaron the day after — <em>a single thing to carry, a small practice if it lands.</em> It's never long.</div>
            </div>
          </div>
        )}
        <div className="s-care-item">
          <div className="s-care-icon"><SIco.recordOff /></div>
          <div className="s-care-body">
            <div className="s-care-title">No recording, by Aaron's choice</div>
            <div className="s-care-desc">The room captures nothing. <em>What you say, do, and feel here is not stored anywhere.</em></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SAbout = () => (
  <section className="channel">
    <div className="channel-inner">
      <div className="channel-portrait"><img src={AARON.portrait} alt={AARON.name} /></div>
      <div className="channel-body">
        <div className="channel-eye">About</div>
        <div className="channel-name">{AARON.name}</div>
        <p className="channel-bio">{AARON.bio}</p>
        <div className="channel-rep">
          <span className="rep-num">{AARON.rating}</span>
          <SRatingStars value={AARON.rating} />
          <span className="rep-sep" />
          <span>{AARON.reviews} reviews across his work</span>
          <span className="rep-sep" />
          <span>{AARON.followers.toLocaleString()} practise with him</span>
        </div>
      </div>
      <button className="channel-cta">Enter Aaron's space <SIco.arrRsm /></button>
    </div>
  </section>
);

const SQuote = () => (
  <section className="s-quote">
    <div className="s-quote-inner">
      <span className="s-quote-mark">"</span>
      <p className="s-quote-text">{SESSION.reviewQuote}</p>
      <div className="s-quote-attr">
        <span className="s-quote-attr-dash" />
        <em>{SESSION.reviewAttr}</em>
        <span className="s-quote-attr-dash" />
      </div>
    </div>
  </section>
);

// — calendar helpers —
const monthName = (d) => d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
const buildCalendar = (year, month) => {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  const prev = new Date(year, month, 0).getDate();
  for (let i = offset - 1; i >= 0; i--) cells.push({ day: prev - i, muted: true });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, muted: false });
  while (cells.length % 7 !== 0) cells.push({ day: cells.length, muted: true });
  return cells;
};

const SCommit = ({ onOpenBook, avail = 'open' }) => {
  if (avail === 'soldout' || avail === 'paused') return (
    <section className="s-commit">
      <div className="s-commit-inner">
        <div className="s-commit-head">
          <div className="s-commit-eye">Commit</div>
          <h2 className="s-commit-title">{avail === 'paused' ? <>Aaron is <em>away just now</em></> : <>Aaron’s hours are <em>full</em></>}</h2>
        </div>
        <div className="s-commit-gap">
          {avail === 'paused'
            ? <window.OfferingPaused type="session" who="Aaron" portrait={AARON.portrait} />
            : <window.OfferingSoldOut type="session" />}
        </div>
      </div>
    </section>
  );
  return (
  <section className="s-commit">
    <div className="s-commit-inner">
      <div className="s-commit-head">
        <div className="s-commit-eye">Commit</div>
        <h2 className="s-commit-title">Hold a time with <em>Aaron</em></h2>
        <p className="s-commit-sub">Aaron holds these hours from Ubud. Every slot is shown in your local timezone.</p>
      </div>

      <div className="s-commit-cta">
        <div className="s-commit-cta-row">
          <span className="s-commit-cta-price">
            <span className="num">{SESSION.currencySymbol}{SESSION.price}</span>
            <em>per session</em>
          </span>
          <span className="s-commit-cta-divider" />
          <span className="s-commit-cta-next">
            Next opening: <strong>Tue 28, 8:30</strong> <em>your local time</em>
          </span>
        </div>
        <button className="s-commit-open" onClick={() => window.heelarOpenBook && window.heelarOpenBook()}>
          See Aaron's available times <SIco.arrRsm />
        </button>
        {SESSION.freeFirst && (
          <div className="s-commit-cta-free">
            <strong>Your first hour with Aaron is on him</strong> — no charge if it doesn't land.
          </div>
        )}
      </div>

      <div className="s-policies">
        <div className="s-policy">
          <div className="s-policy-eye">If plans change</div>
          <div className="s-policy-text">Cancel up to <em>{SESSION.cancelWindow}</em> before for a full refund. Inside that window, the hour is already held.</div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">If you can't make it</div>
          <div className="s-policy-text">No-shows are charged at <em>{SESSION.noShow}</em>. First-time forgiveness — mornings run away.</div>
        </div>
        <div className="s-policy">
          <div className="s-policy-eye">After you book</div>
          <div className="s-policy-text">Intake, consent (once), and the room link arrive by email. <em>Bahasa available on request.</em></div>
        </div>
      </div>
    </div>
  </section>
  );
};

// ─── MODAL CALENDAR — opens from any "Hold a time" CTA ───
const SCalModal = ({ open, onClose, preselectedSlot = null }) => {
  const today = new Date();
  const [year, setYear] = useSPS2(today.getFullYear());
  const [month, setMonth] = useSPS2(today.getMonth());
  const initialDay = Math.min(today.getDate() + 2, new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate());
  const [selectedDay, setSelectedDay] = useSPS2(initialDay);
  const [selectedSlot, setSelectedSlot] = useSPS2(preselectedSlot);

  // close on Escape
  useSPE2(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const cells = buildCalendar(year, month);
  const dayHasSlots = (cellDay) => {
    if (year === today.getFullYear() && month === today.getMonth() && cellDay <= today.getDate()) return false;
    const date = new Date(year, month, cellDay);
    const dow = date.getDay();
    return dow === 1 || dow === 3 || dow === 5 || dow === 6;
  };
  const slotsForSelected = ["07:00", "08:30", "10:00", "11:30", "16:30", "18:00"];
  const navMonth = (delta) => {
    let m = month + delta, y = year;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    setYear(y); setMonth(m);
  };

  const selectedDate = new Date(year, month, selectedDay);
  const selectedLabel = selectedDate.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const shortLabel = selectedDate.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

  return (
    <div className="s-modal-backdrop" onClick={onClose}>
      <div className="s-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Hold a time with Aaron">
        <div className="s-modal-head">
          <div className="s-modal-head-l">
            <span className="s-modal-eye">commit · hour with Aaron</span>
            <h2 className="s-modal-title">Hold a time with <em>Aaron</em></h2>
            <p className="s-modal-sub">Aaron's in {AARON.where} ({AARON.timezone}). Every slot below is in <em>your local timezone</em>.</p>
          </div>
          <button className="s-modal-close" onClick={onClose} aria-label="Close"><SIco.close /></button>
        </div>

        <div className="s-modal-body">
          <div className="s-cal">
            <div>
              <div className="s-cal-head">
                <div className="s-cal-month">{monthName(new Date(year, month, 1))}</div>
                <div className="s-cal-nav">
                  <button className="s-cal-navbtn" onClick={() => navMonth(-1)} aria-label="Previous"><SIco.arrL /></button>
                  <button className="s-cal-navbtn" onClick={() => navMonth(1)} aria-label="Next"><SIco.arrR /></button>
                </div>
              </div>
              <div className="s-cal-grid">
                {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => (
                  <div key={d} className="s-cal-dow">{d}</div>
                ))}
                {cells.map((c, i) => {
                  const isToday = !c.muted && c.day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                  const has = !c.muted && dayHasSlots(c.day);
                  const sel = !c.muted && c.day === selectedDay;
                  let cls = "s-cal-day";
                  if (c.muted) cls += " muted";
                  if (has) cls += " has-slots";
                  if (sel && has) cls += " selected";
                  if (isToday) cls += " today";
                  return (
                    <button
                      key={i}
                      className={cls}
                      onClick={() => { if (!c.muted && has) { setSelectedDay(c.day); setSelectedSlot(null); } }}
                    >
                      {c.day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="s-slots">
              <div className="s-slots-head">
                <div className="s-slots-date">{selectedLabel} <em>· your time</em></div>
                <div className="s-slots-tz">Aaron is in <em>{AARON.where} · {AARON.timezone}</em></div>
              </div>
              <div className="s-slots-list">
                {slotsForSelected.map((t) => (
                  <button
                    key={t}
                    className={"s-slot" + (selectedSlot === t ? " selected" : "")}
                    onClick={() => setSelectedSlot(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="s-modal-foot">
          <div className="s-modal-foot-l">
            <div className="s-modal-foot-price">
              {SESSION.currencySymbol}{SESSION.price} <em>· per session</em>
            </div>
            <div className="s-modal-foot-sub">
              {SESSION.freeFirst
                ? <>First hour with Aaron is <strong style={{color: "var(--accent-deep)", fontStyle: "normal", fontWeight: 500}}>on him</strong> — no charge if it doesn't land</>
                : <>Free cancellation up to {SESSION.cancelWindow} before</>}
            </div>
          </div>
          <button className="s-modal-confirm" disabled={!selectedSlot}>
            {selectedSlot
              ? <>Confirm {shortLabel} at {selectedSlot} <SIco.arrRsm /></>
              : <>Pick a time to continue</>}
          </button>
        </div>
      </div>
    </div>
  );
};

const SSticky = ({ active, avail = 'open' }) => (
  <div className={"s-sticky" + (active ? " active" : "")}>
    <div className="s-sticky-l">
      <div className="s-sticky-title">{SESSION.title.lead} {SESSION.title.tail}</div>
      <div className="s-sticky-sub">
        {SESSION.duration} min · 1:1 with Aaron · <strong>{SESSION.currencySymbol}{SESSION.price}</strong>
        {SESSION.freeFirst && <em> · first hour free</em>}
      </div>
    </div>
    <div className="s-sticky-spacer" />
    {avail === 'soldout'
      ? <button className="s-sticky-cta">Join the waitlist <SIco.arrRsm /></button>
      : avail === 'paused'
      ? <button className="s-sticky-cta">Notify me <SIco.arrRsm /></button>
      : <button className="s-sticky-cta" onClick={() => window.heelarOpenBook && window.heelarOpenBook()}>Hold a time <SIco.arrRsm /></button>}
  </div>
);

const SKeep = () => (
  <section className="keep">
    <div className="keep-inner">
      <div className="keep-head">
        <div>
          <div className="keep-eye">More from Aaron</div>
          <h2 className="keep-title">Other ways <em>to practise</em></h2>
        </div>
        <button className="keep-link">All of Aaron's work <SIco.arrRsm /></button>
      </div>
      <div className="more-rail">
        <button className="more-card">
          <div className="mc-img">
            <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900" alt="" />
            <span className="mc-kind">Session · 90 min · £105</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>longer arc</em> — breath, ashtanga, integration</div>
            <div className="mc-meta">1:1 · online · for people coming back to practice</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src="https://images.unsplash.com/photo-1591291621164-2c6367723315?w=900" alt="" />
            <span className="mc-kind">Course · 6 weeks · £180</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>six-week return</em> to breath and body</div>
            <div className="mc-meta">small group · online · starts each month</div>
          </div>
        </button>
        <button className="more-card">
          <div className="mc-img">
            <img src="https://images.unsplash.com/photo-1545389336-cf090694435e?w=900" alt="" />
            <span className="mc-kind">Audio · 22 min · free</span>
          </div>
          <div className="mc-body">
            <div className="mc-title">A <em>morning breath</em> sequence — to start with</div>
            <div className="mc-meta">guided · headphones · 1,840 plays</div>
          </div>
        </button>
      </div>
    </div>
  </section>
);

const SBridge = () => (
  <section className="bridge">
    <div className="bridge-inner">
      <div className="bridge-av"><img src={AARON.portrait} alt={AARON.name} /></div>
      <div className="bridge-body">
        <div className="bridge-from">From <em>Aaron</em></div>
        <p className="bridge-quote">
          "If a whole hour feels like a lot, take the free morning breath audio first — it's how most people meet me anyway. <strong>Then come and find me in the room when you're ready.</strong>"
        </p>
      </div>
      <button className="bridge-cta">Listen to Aaron's free audio <SIco.arrRsm /></button>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════
//  PAGE
//  state: "rest" | "scroll" | "booking"
// ════════════════════════════════════════════════════════════
const SessionPage = ({ state = "rest", viewport = "desktop", avail = "open" }) => {
  const isMobile = viewport === "mobile";
  const showSticky = state === "scroll" || state === "booking" || avail !== "open";
  const preselectedSlot = state === "booking" ? "08:30" : null;
  const [modalOpen, setModalOpen] = useSPS2(state === "booking" && avail === "open");
  const hostRef = useSPR2(null);

  useSPE2(() => {
    window.heelarOpenBook = () => setModalOpen(true);
    return () => { if (window.heelarOpenBook) delete window.heelarOpenBook; };
  }, []);

  // ATTENTION DISCIPLINE — track which section is in view, recede the rest.
  useSPE2(() => {
    const host = hostRef.current;
    if (!host) return;
    const sections = Array.from(host.querySelectorAll(
      '.surface > section, .page > .keep, .page > .bridge'
    ));
    if (sections.length === 0) return;
    host.classList.add('attn-on');
    // STILLNESS — sections only animate as they enter the viewport,
    // not on initial load. Add 'has-entered' once any has been seen.
    sections.forEach((s) => s.classList.add('await-entry'));
    const enterObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('has-entered');
          enterObs.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    sections.forEach((s) => enterObs.observe(s));

    let ticking = false;
    const focus = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      const eyeline = vh * 0.42;
      let bestIdx = 0, bestDist = Infinity;
      sections.forEach((s, i) => {
        const r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const centre = r.top + r.height / 2;
        const dist = Math.abs(centre - eyeline);
        if (dist < bestDist) { bestDist = dist; bestIdx = i; }
      });
      sections.forEach((s, i) => {
        if (i === bestIdx) s.classList.remove('is-recede');
        else s.classList.add('is-recede');
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(focus);
    };
    focus();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      enterObs.disconnect();
    };
  }, []);

  const hostCls = "session-host " + (isMobile ? "is-mobile" : "is-desktop") + " state-" + state;

  return (
    <div className={hostCls} ref={hostRef}>
      <div className="page">
        <window.SChrome />
        <div className="shell">
          <div className="surface">
            <window.SHero avail={avail} />
            <window.SLetter />
            <window.STimeline />
            <window.SReactions />
            <SRoom />
            <window.SFrame />
            <SAbout />
            <SCommit avail={avail} />
          </div>
        </div>
        <SKeep />
        <SBridge />
      </div>
      <SSticky active={showSticky} avail={avail} />
      <SCalModal open={modalOpen} onClose={() => setModalOpen(false)} preselectedSlot={preselectedSlot} />
    </div>
  );
};

window.SessionPage = SessionPage;
