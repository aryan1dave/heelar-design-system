/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Sign in / Sign out · every edge case.
// PRIMARY (clients): email-first, passwordless MAGIC LINK — one field →
// "a sign-in link is on its way" (15-min token) → the landing. OTP code
// stays as the step-up/fallback factor; practitioners keep password + 2FA.
// Plus new-device/location verification, lockout, social, suspended; and
// sign-out: confirm, signed-out, inactivity. Web (split panel) + mobile.
// Reuses onboarding.css (.ob-*) + magic-link.css (.ml-*) + the real star.
// ════════════════════════════════════════════════════════════
const { useState: useSIS, useEffect: useSIE, useRef: useSIR } = React;

const SIStar = ({ cut = '#E8F7EE', ...p }) => (
  <svg viewBox="0 0 1024 1024" fill="none" {...p}>
    <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"></path>
    <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={cut}></path>
  </svg>
);
const SI = {
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  device:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
  phone:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="7" y="2" width="10" height="20" rx="2.4"/><path d="M11 18h2"/></svg>,
  pin:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  out:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
  apple:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M16.4 12.8c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.9-3-.8c-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.8 1.1 9 .7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.9-.7s1.7.7 2.9.7c1.2 0 2-1.1 2.7-2.1.8-1.2 1.2-2.4 1.2-2.4s-2.3-.9-2.3-3.4zM14.2 5.9c.6-.8 1-1.8.9-2.9-.9 0-2 .6-2.6 1.4-.6.7-1.1 1.7-.9 2.7 1 .1 2-.5 2.6-1.2z"/></svg>,
  google:(p={})=><svg viewBox="0 0 24 24" {...p}><path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-7.9z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.2 1.1-3.8 1.1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.2V7.2H2.2a11 11 0 0 0 0 9.8l3.6-2.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.2l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>,
};

const SI_EMAIL = 'sasha@gmail.com';
const SI_MASK = 's•••@gmail.com';

// 6-box OTP (paste-friendly, auto-advance)
function SIOtp({ value, onChange, error }) {
  const refs = useSIR([]);
  const set = (i, v) => {
    const d = v.replace(/\D/g, '');
    if (!d) { onChange(value.slice(0, i) + ' ' + value.slice(i + 1)); return; }
    if (d.length > 1) { onChange((value.slice(0, i) + d).slice(0, 6)); const l = Math.min(i + d.length, 5); refs.current[l] && refs.current[l].focus(); return; }
    onChange((value.slice(0, i) + d + value.slice(i + 1)).slice(0, 6));
    if (i < 5) refs.current[i + 1] && refs.current[i + 1].focus();
  };
  return (
    <div className={"ob-otp" + (error ? ' is-error' : '')}>
      {[0,1,2,3,4,5].map(i => (
        <input key={i} ref={el => refs.current[i] = el} className="ob-otp-box" inputMode="numeric" maxLength={6}
          value={(value[i] || '').trim()} onChange={e => set(i, e.target.value)} aria-label={`Digit ${i+1}`} />
      ))}
    </div>
  );
}

// ── the web split shell — brand panel + auth card; mobile = single card ──
function SIShell({ children, viewport, foot, onBack, mark = true }) {
  const isMobile = viewport === 'mobile';
  if (isMobile) {
    return (
      <div className="si-host is-mobile">
        <div className="si-m-top">{onBack ? <button className="ob-back" onClick={onBack}><SI.back /></button> : <span className="si-wordmark"><span className="si-wm-star"><SIStar cut="#f9f7f4" /></span>Heelar</span>}</div>
        <div className="si-m-stage"><div className="si-card">{mark && <span className="si-card-star"><SIStar /></span>}{children}</div></div>
        {foot && <div className="si-foot">{foot}</div>}
      </div>
    );
  }
  return (
    <div className="si-host">
      <aside className="si-brand">
        <img className="si-brand-img" src="https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&h=1600&fit=crop" alt="" />
        <div className="si-brand-veil" />
        <div className="si-brand-body">
          <span className="si-wordmark light"><span className="si-wm-star"><SIStar cut="#12352a" /></span>Heelar</span>
          <p className="si-brand-line">The work is still here. <em>Welcome back to it.</em></p>
        </div>
        <div className="si-brand-foot">Creating change within.</div>
      </aside>
      <main className="si-main">
        <div className="si-card">{mark && <span className="si-card-star"><SIStar /></span>}{children}</div>
        {foot && <div className="si-foot">{foot}</div>}
      </main>
    </div>
  );
}

function SignIn({ state = 'welcome-back', viewport = 'desktop' }) {
  const [otp, setOtp] = useSIS('');
  const [trust, setTrust] = useSIS(true);
  const back = ['otp','otp-wrong','locked','new-device','trusted'].includes(state) ? () => {} : null;

  // ── SIGN-OUT states render their own centred surfaces ──
  if (state === 'signout-confirm') {
    return (
      <SIShell viewport={viewport} mark={false}>
        <span className="si-card-star si-amberless"><SI.out /></span>
        <h2 className="ob-h">Step away for now?</h2>
        <p className="ob-sub">You’ll be signed out on this device. Your place is kept — everything will be here when you’re ready to return.</p>
        <button className="ob-cta">Sign out</button>
        <button className="si-textbtn">Stay signed in</button>
      </SIShell>
    );
  }
  if (state === 'signed-out') {
    return (
      <SIShell viewport={viewport} mark={false}>
        <span className="si-card-star"><SIStar /></span>
        <h2 className="ob-h">You’re signed out</h2>
        <p className="ob-sub">Take whatever time you need. The work will keep — come back whenever it’s right.</p>
        <button className="ob-cta">Sign back in<SI.arr /></button>
      </SIShell>
    );
  }
  if (state === 'inactivity') {
    return (
      <SIShell viewport={viewport} mark={false}>
        <span className="si-card-star"><SI.clock /></span>
        <h2 className="ob-h">We paused your session</h2>
        <p className="ob-sub">You’d been away a while, so we signed you out to keep your space private — especially if this device is shared. Nothing is lost.</p>
        <button className="ob-cta">Sign back in<SI.arr /></button>
      </SIShell>
    );
  }
  if (state === 'magic-link') {
    return (
      <SIShell viewport={viewport} mark={false}>
        <span className="si-card-star si-spin"><SIStar /></span>
        <h2 className="ob-h">Signing you in…</h2>
        <p className="ob-sub">We recognised your link. Settling you back into Heelar — you can close the email tab.</p>
      </SIShell>
    );
  }

  // ── SIGN-IN entry — one door, email-first (magic link primary) ──
  if (state === 'welcome-back' || state === 'unrecognized') {
    const unknown = state === 'unrecognized';
    return (
      <SIShell viewport={viewport}
        foot={<>New to Heelar? <button className="si-link">Find your place</button></>}>
        <h2 className="ob-h">Welcome back</h2>
        <p className="ob-sub">Enter your email and we’ll send a sign-in link — nothing to remember.</p>
        <div className={"ob-field" + (unknown ? ' is-error' : '')}>
          <SI.mail /><input type="email" defaultValue={SI_EMAIL} />
        </div>
        {unknown && <div className="ob-inline-err"><SI.warn />We don’t know this email yet. Want to <button className="si-link sm">create your place</button> instead?</div>}
        <button className="ob-cta">Continue<SI.arr /></button>
        <div className="si-or"><span>or</span></div>
        <div className="si-social">
          <button className="si-social-btn"><SI.apple />Continue with Apple</button>
          <button className="si-social-btn"><SI.google />Continue with Google</button>
        </div>
      </SIShell>
    );
  }

  // ── CHECK YOUR EMAIL — the link is on its way (the new primary beat) ──
  // `check-email-pw` = a password-holder, who sees the quiet fallback beneath.
  if (state === 'check-email' || state === 'check-email-pw') {
    const hasPw = state === 'check-email-pw';
    return (
      <SIShell viewport={viewport} mark={false}
        foot={<button className="si-link" style={{ fontWeight: 500, color: 'var(--ink-700)' }}>Wrong address? Use a different email</button>}>
        <span className="si-card-star"><SI.mail style={{ width: 50, height: 50 }} /></span>
        <h2 className="ob-h">A sign-in link is on its way</h2>
        <p className="ob-sub">We sent it to <span className="ml-mask"><SI.mail />{SI_MASK}</span></p>
        <div className="ml-truths">
          <div className="ml-truth"><SI.clock /><span>The link <strong>works for 15 minutes</strong>, then quietly expires — for your safety.</span></div>
          <div className="ml-truth"><SI.device /><span>Open it on <strong>any device</strong> — you’ll be signed in there.</span></div>
        </div>
        <div className="ml-resend"><span className="ml-resend-wait"><SI.clock />Didn’t arrive? Resend in <span className="ml-count">0:42</span></span></div>
        {hasPw && <div className="ml-pwfall"><button>Use your password instead</button></div>}
      </SIShell>
    );
  }

  // ── OTP (+ trusted device) ──
  if (state === 'otp' || state === 'otp-wrong' || state === 'trusted') {
    const wrong = state === 'otp-wrong';
    return (
      <SIShell viewport={viewport} onBack={back}>
        <h2 className="ob-h">Check your email</h2>
        <p className="ob-sub">We sent a 6-digit code to <strong>{SI_EMAIL}</strong>.</p>
        <SIOtp value={wrong ? '048261' : (otp || '0482  ')} onChange={setOtp} error={wrong} />
        {wrong && <div className="ob-inline-err"><SI.warn />That code didn’t work — it may have expired. Try again or resend.</div>}
        <label className="si-trust"><span className={"si-trust-box" + (trust ? ' on' : '')} onClick={() => setTrust(t => !t)}>{trust && <SI.check />}</span>Trust this device for 30 days — skip the code next time here.</label>
        <button className="ob-cta">Continue<SI.arr /></button>
        <div className="ob-resend"><button className="ob-resend-btn">Didn’t arrive? Resend the code</button></div>
      </SIShell>
    );
  }

  // ── lockout — too many attempts ──
  if (state === 'locked') {
    return (
      <SIShell viewport={viewport} onBack={back} mark={false}>
        <span className="si-card-star si-amber-mark"><SI.shield /></span>
        <h2 className="ob-h">Let’s slow down a moment</h2>
        <p className="ob-sub">That’s a few tries that didn’t match. For your safety we’ve paused new codes for <strong>15 minutes</strong>. No rush — your account is fine.</p>
        <div className="si-locktimer"><SI.clock /><span>Try again in 14:38</span></div>
        <button className="si-textbtn">Email our care team for help</button>
      </SIShell>
    );
  }

  // ── new device / location verification ──
  if (state === 'new-device') {
    return (
      <SIShell viewport={viewport} onBack={back} mark={false}>
        <span className="si-card-star"><SI.shield /></span>
        <h2 className="ob-h">Is this you?</h2>
        <p className="ob-sub">We noticed a sign-in from a place we haven’t seen before. Just making sure it’s you — your space is worth protecting.</p>
        <div className="si-devicecard">
          <div className="si-device-row"><SI.device /><div><div className="si-device-k">Chrome on Mac</div><div className="si-device-v">A new device</div></div></div>
          <div className="si-device-row"><SI.pin /><div><div className="si-device-k">Lisbon, Portugal</div><div className="si-device-v">Around 9:42 this morning</div></div></div>
        </div>
        <button className="ob-cta">Yes — that’s me<SI.arr /></button>
        <button className="si-textbtn danger">This wasn’t me — secure my account</button>
      </SIShell>
    );
  }

  // ── session expired → step-up re-auth ──
  if (state === 'session-expired') {
    return (
      <SIShell viewport={viewport} mark={false}>
        <span className="si-card-star"><SI.clock /></span>
        <h2 className="ob-h">Welcome back, Sasha</h2>
        <p className="ob-sub">Your session timed out after a quiet spell — sign in again and you’ll land right where you left off. Nothing is lost.</p>
        <SIOtp value={'0482  '} onChange={setOtp} />
        <button className="ob-cta">Continue<SI.arr /></button>
        <div className="ob-resend"><button className="ob-resend-btn">Use a different email</button></div>
      </SIShell>
    );
  }

  // ── step-up before a sensitive action ──
  if (state === 'step-up') {
    return (
      <SIShell viewport={viewport} onBack={back} mark={false}>
        <span className="si-card-star"><SI.shield /></span>
        <h2 className="ob-h">Confirm it’s you</h2>
        <p className="ob-sub">You’re about to change something sensitive — your email. Pop in the code we just sent to <strong>{SI_EMAIL}</strong> so we know it’s really you.</p>
        <SIOtp value={otp || '04    '} onChange={setOtp} />
        <button className="ob-cta">Confirm</button>
        <button className="si-textbtn">Cancel</button>
      </SIShell>
    );
  }

  // ── suspended / needs attention ──
  if (state === 'suspended') {
    return (
      <SIShell viewport={viewport} mark={false}>
        <span className="si-card-star si-amber-mark"><SI.warn /></span>
        <h2 className="ob-h">Your account needs a moment</h2>
        <p className="ob-sub">There’s something we need to sort out together before you sign back in — nothing alarming. Our care team will walk you through it.</p>
        <button className="ob-cta">Contact our care team<SI.arr /></button>
        <button className="si-textbtn">Learn what this means</button>
      </SIShell>
    );
  }

  return <SIShell viewport={viewport}><h2 className="ob-h">Sign in</h2></SIShell>;
}

Object.assign(window, { SignIn });
