/* eslint-disable */
/* ─────────────────────────────────────────────────────────────
   HEELAR — modal runtime
   Live overlay versions of the practitioner-onboarding modals,
   plus a Waitlist + "What we look for" pair the prelaunch needs.
   Mounted once at the root of Pre-launch.html.

   Exposed as window.HeelarModal:
     .open(name, props?)  — open a modal by name
     .close()             — dismiss current
     .back()              — wizard back step
   ───────────────────────────────────────────────────────────── */
(() => {
  const { useState, useEffect, useRef, useCallback, createContext, useContext } = React;

  /* ═════ icons ═════ */
  const I = {
    X:     () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>,
    ArrL:  () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
    ArrR:  () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    Tick:  () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    Mail:  () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>,
    Phone: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.7 19.7 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.7 19.7 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.95.36 1.88.7 2.78a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.3-1.27a2 2 0 0 1 2.11-.45c.9.34 1.83.57 2.78.7A2 2 0 0 1 22 16.92Z"/></svg>,
    Lock:  () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>,
    Eye:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/></svg>,
    Info:  () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
    Alert: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    Globe: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>,
  };

  function HeelarStar({ size = 32, color = 'var(--royale-green)', inner = '#fff' }) {
    return (
      <svg width={size} height={size} viewBox="0 0 1024 1024" fill="none" style={{ display: 'block' }}>
        <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill={color}/>
        <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={inner}/>
      </svg>
    );
  }

  /* ═════ Modal context — shared state for all live modals ═════ */
  const ModalCtx = createContext(null);

  /* ═════ Modal shell — scrim + centered modal + close handling ═════ */
  function ModalShell({ size = 'md', children, onClose, onBack, showBack = false, dim = 'cool' }) {
    // Close on Escape
    useEffect(() => {
      const k = (e) => { if (e.key === 'Escape') onClose(); };
      document.addEventListener('keydown', k);
      return () => document.removeEventListener('keydown', k);
    }, [onClose]);

    // Lock body scroll while modal is open
    useEffect(() => {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }, []);

    const sizeClass = { sm: 'modal-sm', md: 'modal-md', lg: 'modal-lg', xxl: 'modal-xxl' }[size] || 'modal-md';

    return (
      <div className="hm-overlay" onMouseDown={(e) => { if (e.target.classList.contains('hm-overlay')) onClose(); }}>
        <div className={`scrim ${dim === 'warm' ? 'warm' : ''}`} />
        <div className={`modal ${sizeClass} hm-modal-frame`} onMouseDown={(e) => e.stopPropagation()}>
          {showBack && (
            <button className="modal-back" aria-label="back" onClick={onBack}><I.ArrL /></button>
          )}
          <button className="modal-close" aria-label="close" onClick={onClose}><I.X /></button>
          {children}
        </div>
      </div>
    );
  }

  /* ═════ Field — controlled input ═════ */
  function Field({ label, type = 'text', value, onChange, placeholder, icon, error, helper, inputRef, ...rest }) {
    return (
      <div className="field">
        <label className="label">{label}</label>
        <div className={`input-wrap ${icon ? '' : 'no-ico'}`}>
          {icon && <span className="ico">{icon}</span>}
          <input
            ref={inputRef}
            type={type}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={`input hm-input ${icon ? 'with-icon' : ''} ${error ? 'is-error' : ''}`}
            {...rest}
          />
        </div>
        {error && <div className="error"><I.Alert /> {error}</div>}
        {!error && helper && <div className="helper">{helper}</div>}
      </div>
    );
  }

  /* ═════ Waitlist ═════ */
  const INTENT_OPTIONS = [
    { value: 'seeking', label: "I'm seeking healing support", sub: "Looking for someone to work with." },
    { value: 'curious', label: "I'm curious to explore", sub: "Open to where this leads." },
    { value: 'modality', label: "Looking for a specific modality", sub: "I know what kind of work I want." },
    { value: 'community', label: "I want to join a community", sub: "Practices, conversations, the slower web." },
  ];

  function WaitlistModal({ onClose }) {
    const [form, setForm] = useState({ name: '', email: '', intent: '' });
    const [done, setDone] = useState(false);
    const [errors, setErrors] = useState({});

    const submit = () => {
      const e = {};
      if (!form.name.trim()) e.name = 'Please tell us your name.';
      if (!form.email.trim()) e.email = 'Email is needed so we can write to you.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That doesn't look like a valid email.";
      if (!form.intent) e.intent = 'Pick one — or skip with "I\'m curious to explore".';
      if (Object.keys(e).length) { setErrors(e); return; }
      setDone(true);
    };

    if (done) {
      return (
        <ModalShell size="sm" onClose={onClose}>
          <div className="m-header" style={{ paddingBottom: 24 }}>
            <div className="m-star framed"><HeelarStar size={28} color="#fff" inner="var(--royale-green)" /></div>
            <h2 className="m-title">You're on the list</h2>
            <p className="m-sub">We'll write to <strong style={{ color: 'var(--ink-900)' }}>{form.email}</strong> when Heelar opens. Slowly, never too often.</p>
          </div>
          <div className="m-body">
            <button className="btn" onClick={onClose}>Close <I.X /></button>
          </div>
        </ModalShell>
      );
    }

    return (
      <ModalShell size="md" onClose={onClose}>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={48} /></div>
          <h2 className="m-title">Join the waitlist</h2>
          <p className="m-sub">Be among the first when Heelar opens. We'll write rarely, and only when there's something to say.</p>
        </div>
        <div className="m-body">
          <Field
            label="Your name"
            value={form.name}
            onChange={(v) => { setForm({ ...form, name: v }); if (errors.name) setErrors({ ...errors, name: null }); }}
            placeholder="First and last"
            error={errors.name}
          />
          <Field
            label="Email"
            type="email"
            icon={<I.Mail />}
            value={form.email}
            onChange={(v) => { setForm({ ...form, email: v }); if (errors.email) setErrors({ ...errors, email: null }); }}
            placeholder="your@email.com"
            error={errors.email}
          />
          <div className="field">
            <label className="label">What brings you here?</label>
            <div className="choice-list">
              {INTENT_OPTIONS.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  className={`choice ${form.intent === o.value ? 'selected' : ''}`}
                  onClick={() => { setForm({ ...form, intent: o.value }); if (errors.intent) setErrors({ ...errors, intent: null }); }}
                >
                  <span className="dot" />
                  <div className="body">
                    <div className="t">{o.label}</div>
                    <div className="s">{o.sub}</div>
                  </div>
                </button>
              ))}
            </div>
            {errors.intent && <div className="error" style={{ marginTop: 6 }}><I.Alert /> {errors.intent}</div>}
          </div>
          <button className="btn" onClick={submit}>Join the waitlist <I.ArrR /></button>
        </div>
        <div className="m-foot">
          <a href="#" onClick={(e) => { e.preventDefault(); window.HeelarModal.open('apply-1'); }}>
            I'm a practitioner — apply instead
          </a>
        </div>
      </ModalShell>
    );
  }

  /* ═════ What we look for (info modal) ═════ */
  function CriteriaModal({ onClose }) {
    const steps = [
      { n: '01', t: 'Contact details', s: 'A few minutes — email, phone, language.' },
      { n: '02', t: 'Personal info', s: 'Name, where you practise, your story.' },
      { n: '03', t: 'Modalities', s: 'Each one verified with the institution.' },
      { n: '04', t: 'Insurance', s: 'Public liability cover, or we help you get it.' },
      { n: '05', t: 'A conversation', s: '30 minutes with our cohort team.' },
    ];

    return (
      <ModalShell size="md" onClose={onClose}>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={48} /></div>
          <h2 className="m-title">What we look for</h2>
          <p className="m-sub">We're building Heelar with a small founding cohort. Here's who we're hoping to hear from, and how the process works.</p>
        </div>
        <div className="m-body">
          <div className="criteria">
            <div className="criteria-h"><HeelarStar size={12} /> The four things</div>
            <ul>
              <li><span className="tick"><I.Tick /></span> Qualified healing practitioner</li>
              <li><span className="tick"><I.Tick /></span> At least 1 year offering healing work</li>
              <li><span className="tick"><I.Tick /></span> Certificates available for your modalities</li>
              <li><span className="tick"><I.Tick /></span> Public liability insurance you can evidence</li>
            </ul>
          </div>

          <div style={{ marginTop: 14 }}>
            <div className="label" style={{ marginBottom: 10 }}>The process — about 20 minutes</div>
            <div className="hm-steps">
              {steps.map((s) => (
                <div key={s.n} className="hm-step">
                  <span className="num">{s.n}</span>
                  <div>
                    <div className="t">{s.t}</div>
                    <div className="s">{s.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="tip" style={{ marginTop: 16 }}>
            <span className="ic"><I.Info /></span>
            <div>Heelar holds the rest — payouts, insurance, identity verification. You keep <strong>85%</strong> of every session.</div>
          </div>

          <div className="btn-row" style={{ marginTop: 18 }}>
            <button className="btn btn-ghost" onClick={onClose}>Close</button>
            <button className="btn" onClick={() => window.HeelarModal.open('apply-1')}>Start application <I.ArrR /></button>
          </div>
        </div>
      </ModalShell>
    );
  }

  /* ═════ Sign in ═════ */
  function SignInModal({ onClose }) {
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});

    const submit = () => {
      const e = {};
      if (!form.email.trim()) e.email = 'Enter your email.';
      if (!form.password) e.password = 'Enter your password.';
      if (Object.keys(e).length) { setErrors(e); return; }
      // Stub — would be wired to backend
      setErrors({ password: "That doesn't match. Try again, or reset." });
    };

    return (
      <ModalShell size="sm" onClose={onClose}>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={48} /></div>
          <h2 className="m-title">Welcome back</h2>
          <p className="m-sub">Pick up where you left off.</p>
        </div>
        <div className="m-body">
          <Field
            label="Email"
            type="email"
            icon={<I.Mail />}
            value={form.email}
            onChange={(v) => { setForm({ ...form, email: v }); if (errors.email) setErrors({ ...errors, email: null }); }}
            placeholder="your@email.com"
            error={errors.email}
          />
          <Field
            label="Password"
            type="password"
            icon={<I.Lock />}
            value={form.password}
            onChange={(v) => { setForm({ ...form, password: v }); if (errors.password) setErrors({ ...errors, password: null }); }}
            placeholder="••••••••"
            error={errors.password}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
            <a href="#" onClick={(e) => { e.preventDefault(); window.HeelarModal.open('forgot'); }} style={{ fontSize: 12.5, color: 'var(--royale-green)', textDecoration: 'underline' }}>Forgot password?</a>
          </div>
          <button className="btn" onClick={submit}>Sign in <I.ArrR /></button>
        </div>
        <div className="m-foot">
          New here? <a href="#" onClick={(e) => { e.preventDefault(); window.HeelarModal.open('apply-1'); }}>Apply to the founding cohort</a>
        </div>
      </ModalShell>
    );
  }

  /* ═════ Forgot password ═════ */
  function ForgotPasswordModal({ onClose }) {
    const [email, setEmail] = useState('');
    const [err, setErr] = useState(null);
    const submit = () => {
      if (!email.trim()) { setErr('Enter your email.'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('That doesn\'t look like an email.'); return; }
      window.HeelarModal.open('otp', { email });
    };
    return (
      <ModalShell size="sm" onClose={onClose} showBack onBack={() => window.HeelarModal.open('login')}>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={48} /></div>
          <h2 className="m-title">Reset your password</h2>
          <p className="m-sub">Enter your email and we'll send you a code.</p>
        </div>
        <div className="m-body">
          <Field label="Email" type="email" icon={<I.Mail />} value={email} onChange={(v) => { setEmail(v); setErr(null); }} placeholder="your@email.com" error={err} />
          <button className="btn" onClick={submit}>Send code <I.ArrR /></button>
        </div>
        <div className="m-foot">
          Remembered it? <a href="#" onClick={(e) => { e.preventDefault(); window.HeelarModal.open('login'); }}>Back to sign in</a>
        </div>
      </ModalShell>
    );
  }

  /* ═════ OTP verify ═════ */
  function OTPModal({ onClose, props }) {
    const email = props?.email || 'your inbox';
    const [code, setCode] = useState(['', '', '', '', '', '']);
    const refs = useRef([]);
    const [seconds, setSeconds] = useState(60);

    useEffect(() => {
      if (seconds <= 0) return;
      const t = setTimeout(() => setSeconds(seconds - 1), 1000);
      return () => clearTimeout(t);
    }, [seconds]);

    const setDigit = (i, v) => {
      const d = v.replace(/\D/g, '').slice(-1);
      const next = [...code]; next[i] = d; setCode(next);
      if (d && i < 5) refs.current[i + 1]?.focus();
    };
    const onKey = (i, e) => {
      if (e.key === 'Backspace' && !code[i] && i > 0) refs.current[i - 1]?.focus();
    };
    const fmt = `0:${String(seconds).padStart(2, '0')}`;
    const full = code.join('');
    const submit = () => {
      if (full.length < 6) return;
      window.HeelarModal.open('reset');
    };

    return (
      <ModalShell size="sm" onClose={onClose} showBack onBack={() => window.HeelarModal.open('forgot')}>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={48} /></div>
          <h2 className="m-title">Enter your code</h2>
          <p className="m-sub">We sent a 6-digit code to <strong style={{ color: 'var(--ink-900)' }}>{email}</strong>. It expires in 10 minutes.</p>
        </div>
        <div className="m-body">
          <div className="otp-row">
            {code.map((d, i) => (
              <input
                key={i}
                ref={(el) => (refs.current[i] = el)}
                className={`otp-box hm-otp-input ${d ? 'filled' : ''}`}
                value={d}
                onChange={(e) => setDigit(i, e.target.value)}
                onKeyDown={(e) => onKey(i, e)}
                maxLength={1}
                inputMode="numeric"
              />
            ))}
          </div>
          <div className="resend">
            {seconds > 0 ? (
              <>Didn't arrive? <span className="timer">Resend in {fmt}</span></>
            ) : (
              <>Didn't arrive? <a href="#" onClick={(e) => { e.preventDefault(); setSeconds(60); }}>Send another code</a></>
            )}
          </div>
          <button className="btn" onClick={submit} disabled={full.length < 6}>Verify code <I.ArrR /></button>
        </div>
        <div className="m-foot">
          Wrong email? <a href="#" onClick={(e) => { e.preventDefault(); window.HeelarModal.open('forgot'); }}>Use a different one</a>
        </div>
      </ModalShell>
    );
  }

  /* ═════ Reset password ═════ */
  function ResetPasswordModal({ onClose }) {
    const [p1, setP1] = useState('');
    const [p2, setP2] = useState('');
    const [err, setErr] = useState(null);
    const strength = Math.min(4, Math.floor(p1.length / 3) + (/[A-Z]/.test(p1) ? 1 : 0) + (/\d/.test(p1) ? 1 : 0));
    const submit = () => {
      if (p1.length < 8) { setErr('At least 8 characters.'); return; }
      if (p1 !== p2) { setErr('Passwords don\'t match.'); return; }
      window.HeelarModal.open('reset-success');
    };
    return (
      <ModalShell size="sm" onClose={onClose}>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={48} /></div>
          <h2 className="m-title">Choose a new password</h2>
          <p className="m-sub">At least 8 characters, with a mix of letters and numbers.</p>
        </div>
        <div className="m-body">
          <Field label="New password" type="password" icon={<I.Lock />} value={p1} onChange={(v) => { setP1(v); setErr(null); }} placeholder="••••••••" />
          <div style={{ display: 'flex', gap: 4, marginTop: -6, marginBottom: 14 }}>
            {[0,1,2,3].map(i => <span key={i} style={{ flex: 1, height: 3, borderRadius: 3, background: i < strength ? 'var(--green-400)' : 'var(--sand-300)' }} />)}
          </div>
          <Field label="Confirm new password" type="password" icon={<I.Lock />} value={p2} onChange={(v) => { setP2(v); setErr(null); }} placeholder="••••••••" error={err} />
          <div className="tip">
            <span className="ic"><I.Info /></span>
            <div>Choosing this password will sign you out everywhere else.</div>
          </div>
          <button className="btn" onClick={submit} style={{ marginTop: 14 }}>Update password <I.ArrR /></button>
        </div>
      </ModalShell>
    );
  }

  function ResetSuccessModal({ onClose }) {
    return (
      <ModalShell size="sm" onClose={onClose}>
        <div className="m-header" style={{ paddingBottom: 28 }}>
          <div className="m-star framed"><HeelarStar size={28} color="#fff" inner="var(--royale-green)" /></div>
          <h2 className="m-title">Password updated</h2>
          <p className="m-sub">Your password's been changed. You've been signed out of other devices.</p>
        </div>
        <div className="m-body">
          <button className="btn" onClick={() => window.HeelarModal.open('login')}>Sign in with new password <I.ArrR /></button>
        </div>
      </ModalShell>
    );
  }

  /* ═════ Apply step 1 — contact + criteria + terms ═════ */
  const LANGS = ['English', 'Arabic', 'Hindi', 'Spanish', 'French', 'German', 'Portuguese', 'Mandarin', 'Japanese', 'Turkish', 'Italian', 'Dutch', 'Other'];

  function ApplyStep1({ onClose, wizard, setWizard }) {
    const [errors, setErrors] = useState({});

    const next = () => {
      const e = {};
      if (!wizard.email.trim()) e.email = 'Email is required.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(wizard.email)) e.email = 'Not a valid email.';
      if (!wizard.phone.trim()) e.phone = 'Phone is required.';
      if (!wizard.terms) e.terms = 'Please accept the criteria and terms.';
      if (Object.keys(e).length) { setErrors(e); return; }
      window.HeelarModal.open('apply-2');
    };

    return (
      <ModalShell size="md" onClose={onClose}>
        <div className="m-header">
          <div className="m-eyebrow">Practitioner application · Step 1 of 3</div>
          <h2 className="m-title">Your contact details</h2>
          <p className="m-sub">Just a few things to get started.</p>
          <div className="m-pips">
            <span className="m-pip now" /><span className="m-pip" /><span className="m-pip" />
            <span className="m-pip" /><span className="m-pip" />
          </div>
        </div>
        <div className="m-body">
          <Field label="Email" type="email" icon={<I.Mail />} value={wizard.email} onChange={(v) => { setWizard({ ...wizard, email: v }); if (errors.email) setErrors({ ...errors, email: null }); }} placeholder="your@email.com" error={errors.email} />
          <Field label="Phone number" type="tel" icon={<I.Phone />} value={wizard.phone} onChange={(v) => { setWizard({ ...wizard, phone: v }); if (errors.phone) setErrors({ ...errors, phone: null }); }} placeholder="+44 7700 900 000" error={errors.phone} />
          <div className="field">
            <label className="label">Preferred language</label>
            <select className="input hm-input" value={wizard.language || 'English'} onChange={(e) => setWizard({ ...wizard, language: e.target.value })}>
              {LANGS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <div className="criteria">
            <div className="criteria-h"><HeelarStar size={12} /> What we look for</div>
            <ul>
              <li><span className="tick"><I.Tick /></span> Qualified healing practitioner</li>
              <li><span className="tick"><I.Tick /></span> At least 1 year offering healing work</li>
              <li><span className="tick"><I.Tick /></span> Certificates available for your modalities</li>
              <li><span className="tick"><I.Tick /></span> Public liability insurance you can evidence</li>
            </ul>
          </div>

          <button type="button" className={`check-row ${wizard.terms ? 'is-checked' : ''}`} style={{ marginBottom: 18, cursor: 'pointer', textAlign: 'left' }} onClick={() => { setWizard({ ...wizard, terms: !wizard.terms }); if (errors.terms) setErrors({ ...errors, terms: null }); }}>
            <span className={`check-box ${wizard.terms ? 'checked' : ''}`}>{wizard.terms && <I.Tick />}</span>
            <div className="copy">
              I confirm I meet the criteria above and accept Heelar's <a href="#" onClick={(e) => e.stopPropagation()}>Terms &amp; Conditions</a> and <a href="#" onClick={(e) => e.stopPropagation()}>Privacy Policy</a>.
            </div>
          </button>
          {errors.terms && <div className="error" style={{ marginTop: -10, marginBottom: 14 }}><I.Alert /> {errors.terms}</div>}

          <button className="btn" onClick={next}>Continue <I.ArrR /></button>
        </div>
        <div className="m-foot">
          Already applied? <a href="#" onClick={(e) => { e.preventDefault(); window.HeelarModal.open('login'); }}>Sign in</a><span className="sep">·</span><a href="#" onClick={(e) => { e.preventDefault(); window.HeelarModal.open('waitlist'); }}>I'm a client instead</a>
        </div>
      </ModalShell>
    );
  }

  /* ═════ Apply step 2 — personal info ═════ */
  function ApplyStep2({ onClose, wizard, setWizard }) {
    const [errors, setErrors] = useState({});
    const next = () => {
      const e = {};
      if (!wizard.firstName?.trim()) e.firstName = 'Required.';
      if (!wizard.lastName?.trim()) e.lastName = 'Required.';
      if (!wizard.country) e.country = 'Required.';
      if (!wizard.city?.trim()) e.city = 'Required.';
      if (Object.keys(e).length) { setErrors(e); return; }
      window.HeelarModal.open('apply-3');
    };
    return (
      <ModalShell size="md" onClose={onClose} showBack onBack={() => window.HeelarModal.open('apply-1')}>
        <div className="m-header">
          <div className="m-eyebrow">Practitioner application · Step 2 of 3</div>
          <h2 className="m-title">Your details</h2>
          <p className="m-sub">These appear on your profile. You can edit them later.</p>
          <div className="m-pips">
            <span className="m-pip done" /><span className="m-pip now" /><span className="m-pip" />
            <span className="m-pip" /><span className="m-pip" />
          </div>
        </div>
        <div className="m-body">
          <div className="field-row">
            <Field label="First name" value={wizard.firstName} onChange={(v) => setWizard({ ...wizard, firstName: v })} error={errors.firstName} />
            <Field label="Last name" value={wizard.lastName} onChange={(v) => setWizard({ ...wizard, lastName: v })} error={errors.lastName} />
          </div>
          <div className="field-row">
            <div className="field">
              <label className="label">Country</label>
              <select className="input hm-input" value={wizard.country || ''} onChange={(e) => setWizard({ ...wizard, country: e.target.value })}>
                <option value="">Select country</option>
                {['United Kingdom', 'Indonesia', 'India', 'Spain', 'Brazil', 'Morocco', 'United States', 'Other'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.country && <div className="error"><I.Alert /> {errors.country}</div>}
            </div>
            <Field label="City" value={wizard.city} onChange={(v) => setWizard({ ...wizard, city: v })} placeholder="e.g. Ubud, Bali" error={errors.city} />
          </div>
          <div className="field-row">
            <div className="field">
              <label className="label">Years of healing experience</label>
              <select className="input hm-input" value={wizard.years || ''} onChange={(e) => setWizard({ ...wizard, years: e.target.value })}>
                <option value="">Select years</option>
                {['1', '1.5', '2', '3', '4', '5', '6-10', '10+'].map((y) => <option key={y} value={y}>{y} {parseFloat(y) === 1 ? 'year' : 'years'}</option>)}
              </select>
            </div>
            <Field label="Age" type="number" value={wizard.age} onChange={(v) => setWizard({ ...wizard, age: v })} placeholder="e.g. 38" />
          </div>
          <Field label="Website" type="url" icon={<I.Globe />} value={wizard.website} onChange={(v) => setWizard({ ...wizard, website: v })} placeholder="https://your-practice.com" helper="Optional — your existing site or portfolio." />

          <button className="btn" onClick={next} style={{ marginTop: 8 }}>Continue <I.ArrR /></button>
        </div>
        <div className="m-foot">
          Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); window.HeelarModal.open('login'); }}>Sign in</a>
        </div>
      </ModalShell>
    );
  }

  /* ═════ Apply step 3 — password ═════ */
  function ApplyStep3({ onClose, wizard, setWizard }) {
    const [p1, setP1] = useState(wizard.password || '');
    const [p2, setP2] = useState('');
    const [err, setErr] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const strength = Math.min(4, Math.floor(p1.length / 3) + (/[A-Z]/.test(p1) ? 1 : 0) + (/\d/.test(p1) ? 1 : 0));
    const submit = () => {
      if (p1.length < 8) { setErr('At least 8 characters.'); return; }
      if (p1 !== p2) { setErr('Passwords don\'t match.'); return; }
      setWizard({ ...wizard, password: p1 });
      setSubmitted(true);
    };
    if (submitted) {
      return (
        <ModalShell size="md" onClose={onClose}>
          <div className="m-header" style={{ paddingBottom: 28 }}>
            <div className="m-star framed"><HeelarStar size={28} color="#fff" inner="var(--royale-green)" /></div>
            <h2 className="m-title">Account created</h2>
            <p className="m-sub">We've sent a confirmation to <strong style={{ color: 'var(--ink-900)' }}>{wizard.email}</strong>. From there you'll continue with your modalities, insurance, and interview.</p>
          </div>
          <div className="m-body">
            <div className="tip" style={{ marginBottom: 16 }}>
              <span className="ic"><I.Info /></span>
              <div>The application normally takes 15–20 more minutes. You can save your place and come back any time.</div>
            </div>
            <button className="btn" onClick={onClose}>Continue to your application <I.ArrR /></button>
          </div>
        </ModalShell>
      );
    }
    return (
      <ModalShell size="md" onClose={onClose} showBack onBack={() => window.HeelarModal.open('apply-2')}>
        <div className="m-header">
          <div className="m-eyebrow">Practitioner application · Step 3 of 3</div>
          <h2 className="m-title">Create a password</h2>
          <p className="m-sub">We'll email you a confirmation. Then you'll continue with your modalities, insurance, and interview.</p>
          <div className="m-pips">
            <span className="m-pip done" /><span className="m-pip done" /><span className="m-pip now" />
            <span className="m-pip" /><span className="m-pip" />
          </div>
        </div>
        <div className="m-body">
          <Field label="Password" type="password" icon={<I.Lock />} value={p1} onChange={(v) => { setP1(v); setErr(null); }} placeholder="At least 8 characters" />
          <div style={{ display: 'flex', gap: 4, marginTop: -6, marginBottom: 14 }}>
            {[0,1,2,3].map(i => <span key={i} style={{ flex: 1, height: 3, borderRadius: 3, background: i < strength ? 'var(--green-400)' : 'var(--sand-300)' }} />)}
          </div>
          <Field label="Confirm password" type="password" icon={<I.Lock />} value={p2} onChange={(v) => { setP2(v); setErr(null); }} placeholder="Type it again" error={err} />
          <button className="btn" onClick={submit}>Create my account <I.ArrR /></button>
        </div>
        <div className="m-foot">
          Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); window.HeelarModal.open('login'); }}>Sign in</a>
        </div>
      </ModalShell>
    );
  }

  /* ═════ Root orchestrator ═════ */
  function ModalRoot() {
    const [active, setActive] = useState(null);
    const [props, setProps] = useState({});
    const [wizard, setWizard] = useState({
      email: '', phone: '', language: 'English', terms: false,
      firstName: '', lastName: '', country: '', city: '', years: '', age: '', website: '',
      password: '',
    });

    const close = useCallback(() => { setActive(null); setProps({}); }, []);
    const open = useCallback((name, p) => { setActive(name); setProps(p || {}); }, []);

    useEffect(() => {
      window.HeelarModal = { open, close, _peek: () => active };
      return () => { delete window.HeelarModal; };
    }, [open, close, active]);

    if (!active) return null;

    const shared = { onClose: close, wizard, setWizard, props };

    switch (active) {
      case 'waitlist':       return <WaitlistModal {...shared} />;
      case 'criteria':       return <CriteriaModal {...shared} />;
      case 'login':          return <SignInModal {...shared} />;
      case 'forgot':         return <ForgotPasswordModal {...shared} />;
      case 'otp':            return <OTPModal {...shared} />;
      case 'reset':          return <ResetPasswordModal {...shared} />;
      case 'reset-success':  return <ResetSuccessModal {...shared} />;
      case 'apply-1':        return <ApplyStep1 {...shared} />;
      case 'apply-2':        return <ApplyStep2 {...shared} />;
      case 'apply-3':        return <ApplyStep3 {...shared} />;
      default:               return null;
    }
  }

  window.HeelarModalRoot = ModalRoot;
})();
