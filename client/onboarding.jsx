/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Onboarding + Auth · the front door.
// A warm threshold, not a form. Welcome → email → OTP → the REAL
// arrival check-in (reused) → dissolves into Today. One calm thing
// per screen. Captures almost nothing. The check-in is the value;
// its distress path carries through. Returning users skip straight in.
// Reuses window.TodayCheckin (+ today-data: TIco, CI_*, prompt).
// ════════════════════════════════════════════════════════════
const { useState: useOS, useEffect: useOE, useRef: useOR } = React;

// the authentic Heelar North Star — two routes: outer star + inner cutout.
// `cut` = the colour behind the mark, so the inner route reads as a true cutout.
const OBStar = ({ cut = '#E8F7EE', ...p }) => (
  <svg viewBox="0 0 1024 1024" fill="none" {...p}>
    <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"></path>
    <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={cut}></path>
  </svg>
);
const OBIco = {
  arr:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  mail: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  back: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  check:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  warn: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
};

const OB_WELCOME_IMG = 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1400&h=1900&fit=crop';

// ── OTP entry — 6 boxes, auto-advance, paste-friendly ──
function OtpBoxes({ value, onChange, error }) {
  const refs = useOR([]);
  const set = (i, v) => {
    const d = v.replace(/\D/g, '');
    if (!d) { const next = value.slice(0, i) + '' + value.slice(i + 1); onChange(next); return; }
    if (d.length > 1) { // paste
      const filled = (value.slice(0, i) + d).slice(0, 6).padEnd(value.length, '');
      onChange(filled.slice(0, 6));
      const last = Math.min(i + d.length, 5); refs.current[last] && refs.current[last].focus(); return;
    }
    const next = (value.slice(0, i) + d + value.slice(i + 1)).slice(0, 6);
    onChange(next);
    if (i < 5) refs.current[i + 1] && refs.current[i + 1].focus();
  };
  const onKey = (i, e) => { if (e.key === 'Backspace' && !value[i] && i > 0) refs.current[i - 1] && refs.current[i - 1].focus(); };
  return (
    <div className={"ob-otp" + (error ? ' is-error' : '')}>
      {[0,1,2,3,4,5].map(i => (
        <input key={i} ref={el => refs.current[i] = el} className="ob-otp-box" inputMode="numeric" maxLength={6}
          value={value[i] || ''} onChange={e => set(i, e.target.value)} onKeyDown={e => onKey(i, e)} aria-label={`Digit ${i+1}`} />
      ))}
    </div>
  );
}

// ── the shell — one calm thing, centred ──
function Onboarding({ step: forced, viewport = 'mobile', onLand }) {
  const isMobile = viewport === 'mobile';
  const [step, setStep] = useOS(forced || 'welcome');
  const [email, setEmail] = useOS(forced === 'email-invalid' ? 'sasha@gmail' : '');
  const [emailErr, setEmailErr] = useOS(false);
  const [otp, setOtp] = useOS('');
  const [cooldown, setCooldown] = useOS(0);

  useOE(() => { if (forced) setStep(forced); }, [forced]);
  useOE(() => { if (cooldown <= 0) return; const t = setTimeout(() => setCooldown(c => c - 1), 1000); return () => clearTimeout(t); }, [cooldown]);

  const frozen = !!forced; // canvas artboards lock to a step
  const go = (s) => { if (!frozen) setStep(s); };
  const submitEmail = () => {
    const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim());
    if (!ok) { setEmailErr(true); return; }
    setEmailErr(false); setCooldown(30); go('otp');
  };

  // distress / skipped / returning are check-in or routing states
  const distressOn = step === 'distress';
  const skipFrozen = step === 'skipped';

  // ── WELCOME — a single warm threshold ──
  if (step === 'welcome') {
    return (
      <div className={"ob-host" + (isMobile ? ' is-mobile' : '')}>
        <div className="ob-welcome">
          <img className="ob-welcome-img" src={OB_WELCOME_IMG} alt="" />
          <div className="ob-welcome-veil" />
          <div className="ob-welcome-body">
            <span className="ob-mark"><OBStar cut="#12352a" /></span>
            <h1 className="ob-welcome-line">A quieter place to <em>tend to yourself</em> — held by real people.</h1>
            <p className="ob-welcome-sub">Heelar is where you meet practitioners who hold space for the inner work. Free to begin, fully supported. No catch.</p>
            <button className="ob-cta light" onClick={() => go('email')}>Step inside<OBIco.arr /></button>
            <button className="ob-textlink" onClick={() => go('email')}>I already have a place here</button>
          </div>
        </div>
      </div>
    );
  }

  // ── AUTH: EMAIL ──
  if (step === 'email' || step === 'email-invalid') {
    const showErr = emailErr || step === 'email-invalid';
    return (
      <Frame isMobile={isMobile} onBack={() => go('welcome')} progress={1}>
        <span className="ob-step-mark"><OBStar /></span>
        <h2 className="ob-h">Let’s save your place</h2>
        <p className="ob-sub">Pop in your email and we’ll send a 6-digit code — no password to invent, nothing to remember.</p>
        <div className={"ob-field" + (showErr ? ' is-error' : '')}>
          <OBIco.mail />
          <input type="email" inputMode="email" placeholder="you@email.com" value={email}
            onChange={e => { setEmail(e.target.value); setEmailErr(false); }}
            onKeyDown={e => { if (e.key === 'Enter') submitEmail(); }} autoFocus={!frozen} />
        </div>
        {showErr && <div className="ob-inline-err"><OBIco.warn />That doesn’t look like an email yet — mind checking it?</div>}
        <button className="ob-cta" onClick={submitEmail}>Send my code<OBIco.arr /></button>
        <p className="ob-fineprint">By continuing you agree to our care guidelines. We’ll never share your email.</p>
      </Frame>
    );
  }

  // ── AUTH: OTP (entry / sent / wrong / slow) ──
  if (step === 'otp' || step === 'otp-wrong' || step === 'otp-slow') {
    const wrong = step === 'otp-wrong';
    const slow = step === 'otp-slow';
    return (
      <Frame isMobile={isMobile} onBack={() => go('email')} progress={2}>
        <span className="ob-step-mark"><OBStar /></span>
        <h2 className="ob-h">Check your email</h2>
        <p className="ob-sub">We sent a 6-digit code to <strong>{email || 'you@email.com'}</strong>. Enter it below — it’ll let itself in.</p>
        <OtpBoxes value={frozen ? (wrong ? '048261' : '0482') : otp} onChange={setOtp} error={wrong} />
        {wrong && <div className="ob-inline-err"><OBIco.warn />That code didn’t work — it may have expired. Try again or resend.</div>}
        {slow && <div className="ob-waiting"><span className="ob-waiting-dot" />Still sending — the code is on its way. Hang tight a moment.</div>}
        <button className="ob-cta" onClick={() => go('checkin')}>Continue<OBIco.arr /></button>
        <div className="ob-resend">
          {cooldown > 0 && !frozen
            ? <span className="ob-resend-wait">Resend code in {cooldown}s</span>
            : <button className="ob-resend-btn" onClick={() => { setOtp(''); setCooldown(30); }}>Didn’t arrive? Resend the code</button>}
        </div>
      </Frame>
    );
  }

  // ── RETURNING — recognized, straight in (no onboarding again) ──
  if (step === 'returning') {
    return (
      <Frame isMobile={isMobile} progress={null} center>
        <span className="ob-welcome-back-av"><img src="https://i.pravatar.cc/160?img=47" alt="" /><span className="ob-wb-tick"><OBIco.check /></span></span>
        <h2 className="ob-h">Welcome back, Sasha</h2>
        <p className="ob-sub">We know this email — no need to start over. Taking you back to where you left off.</p>
        <button className="ob-cta" onClick={() => onLand && onLand()}>Go to Today<OBIco.arr /></button>
      </Frame>
    );
  }

  // ── ARRIVAL — the immersive Heelar clearing (the value + distress path).
  //    Same ritual you'll do every morning; dissolves into Today. ──
  if (step === 'checkin' || distressOn || skipFrozen) {
    return <ObArrival isMobile={isMobile} frozen={frozen} forcedSub={distressOn ? 'distress' : skipFrozen ? 'skipped' : null} onBack={() => go('otp')} onLand={() => go('landing')} />;
  }

  // ── LANDING — dissolves into Today ──
  if (step === 'landing') {
    return (
      <div className={"ob-host" + (isMobile ? ' is-mobile' : '')}>
        <div className="ob-land">
          <span className="ob-land-mark"><OBStar cut="#eef5ef" /></span>
          <p className="ob-land-line"><em>You’re in.</em></p>
          <p className="ob-land-sub">Settling Today around how you arrived…</p>
        </div>
      </div>
    );
  }

  // ── LOADING — calm placeholder, never white flash ──
  return (
    <div className={"ob-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="ob-loading"><span className="ob-load-mark"><OBStar cut="#f9f7f4" /></span></div>
    </div>
  );
}

// shared calm frame: back, a quiet progress, centred content
function Frame({ children, isMobile, onBack, progress, center, wide }) {
  return (
    <div className={"ob-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="ob-frame">
        <div className="ob-topbar">
          {onBack ? <button className="ob-back" onClick={onBack}><OBIco.back /></button> : <span className="ob-back-spacer" />}
          {progress != null && (
            <div className="ob-prog">{[1,2,3].map(n => <span key={n} className={"ob-prog-tick" + (n <= progress ? ' on' : '')} />)}</div>
          )}
          <span className="ob-back-spacer" />
        </div>
        <div className={"ob-stage" + (center ? ' center' : '') + (wide ? ' wide' : '')}>
          <div className="ob-card">{children}</div>
        </div>
      </div>
    </div>
  );
}

// ── the immersive arrival — Heelar's clearing, the heart of onboarding ──
const OBMic = (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>;
const OB_ARR_REFLECT = "that weight you’re naming — it’s real, and it’s allowed to be here. let’s let today be gentle with it.";
const OB_ARR_DISTRESS = [
  { name:'Samaritans', line:'Free · any time · 116 123' },
  { name:'Crisis Text Line', line:'Text SHOUT to 85258' },
];

function ObArrival({ isMobile, frozen, forcedSub, onBack, onLand }) {
  const [sub, setSub] = useOS(forcedSub || 'idle'); // idle | reflected | distress | skipped
  const [draft, setDraft] = useOS('');
  useOE(() => { if (forcedSub) setSub(forcedSub); }, [forcedSub]);
  const meet = (text) => {
    const t = (text || '').toLowerCase();
    const distress = /\b(kill myself|end (it|my life)|want to die|don'?t want to (be here|live)|no reason to|can'?t go on|hurt myself)\b/.test(t);
    setSub(distress ? 'distress' : 'reflected');
  };

  return (
    <div className={"ob-host" + (isMobile ? ' is-mobile' : '')}>
      <div className={"ob-clearing eve-" + (sub === 'distress' ? 'deep' : 'dawn')}>
        <div className="ob-clearing-sky" />
        <div className="ob-clearing-top">
          {onBack && sub === 'idle' ? <button className="ob-cl-back" onClick={onBack}><OBIco.back /></button> : <span className="ob-back-spacer" />}
          {sub === 'idle' && <button className="ob-cl-skip" onClick={() => setSub('skipped')}>Skip for now</button>}
        </div>

        {sub === 'idle' && (
          <div className="ob-clearing-body">
            <div className="ob-cl-eye"><span className="ob-cl-dot" />Heelar is here with you</div>
            <h1 className="ob-cl-prompt">How are you arriving <em>this morning</em>, Sasha?</h1>
            <button className="ob-orb" onClick={() => meet('')} aria-label="Speak"><span className="ob-orb-core" /><OBMic /></button>
            <div className="ob-cl-tap">tap to speak — I’ll listen, and reflect once</div>
            <div className="ob-cl-write">
              <input value={draft} placeholder="or write a line…" onChange={e => setDraft(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && draft.trim()) meet(draft); }} />
              <button onClick={() => draft.trim() && meet(draft)} aria-label="Send"><OBIco.arr /></button>
            </div>
          </div>
        )}

        {sub === 'reflected' && (
          <div className="ob-clearing-body reflected">
            <span className="ob-cl-mark"><OBStar cut="#0d2a1b" /></span>
            <p className="ob-cl-reflect">{OB_ARR_REFLECT}</p>
            <button className="ob-cta light" onClick={() => onLand && onLand()}>Step into Today<OBIco.arr /></button>
          </div>
        )}

        {sub === 'skipped' && (
          <div className="ob-clearing-body reflected">
            <span className="ob-cl-mark"><OBStar cut="#0d2a1b" /></span>
            <p className="ob-cl-reflect">that’s okay — some mornings you just arrive. Today will be here, gently, whenever you want it.</p>
            <button className="ob-cta light" onClick={() => onLand && onLand()}>Step into Today<OBIco.arr /></button>
          </div>
        )}

        {sub === 'distress' && (
          <div className="ob-clearing-body distress">
            <h2 className="ob-cl-care-h">This is bigger than I can hold — and you shouldn’t hold it alone.</h2>
            <p className="ob-cl-care-sub">I’m not the right kind of help for what you’re carrying. Real, kind people are — right now.</p>
            <div className="ob-cl-care-list">
              {OB_ARR_DISTRESS.map(o => (
                <div key={o.name} className="ob-cl-care-row"><div><div className="ob-cl-care-name">{o.name}</div><div className="ob-cl-care-line">{o.line}</div></div><span className="ob-cl-care-go"><OBIco.arr /></span></div>
              ))}
            </div>
            <button className="ob-cl-care-soft" onClick={() => !frozen && setSub('idle')}>I’m okay — go back</button>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { Onboarding });
