/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Magic link & the auth states (CD-27).
// The missing faces of the HMAC signer (15-min magic tokens,
// dual-key rotation): email-first sign-in, check-your-email,
// the link landing (deep-link preserved), expired/invalid/used,
// the email templates, account-lock self-unlock, the
// report-unauthorized landing, and the practitioner password+2FA
// path with a magic-link secondary.
// Reuses signin.css (.si-*) + onboarding.css (.ob-*) + magic-link.css.
// Email-first, passwordless-primary for clients · sentence case ·
// amber never red · breathing rhythm.
// ════════════════════════════════════════════════════════════
const { useState: useMLS } = React;

const MLStar = ({ cut = '#E8F7EE', ...p }) => (
  <svg viewBox="0 0 1024 1024" fill="none" {...p}>
    <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"></path>
    <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={cut}></path>
  </svg>
);
const ML = {
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  send:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  devices:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="14" height="10" rx="2"/><path d="M6 18h6M9 14v4"/><rect x="17" y="9" width="5" height="11" rx="1.4"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  unlock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-1.9"/></svg>,
  key:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M16 4l3 3M19 7l2-2"/></svg>,
  eye:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>,
  apple:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M16.4 12.8c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.9-3-.8c-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.8 1.1 9 .7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.9-.7s1.7.7 2.9.7c1.2 0 2-1.1 2.7-2.1.8-1.2 1.2-2.4 1.2-2.4s-2.3-.9-2.3-3.4zM14.2 5.9c.6-.8 1-1.8.9-2.9-.9 0-2 .6-2.6 1.4-.6.7-1.1 1.7-.9 2.7 1 .1 2-.5 2.6-1.2z"/></svg>,
  google:(p={})=><svg viewBox="0 0 24 24" {...p}><path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-7.9z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.2 1.1-3.8 1.1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.2V7.2H2.2a11 11 0 0 0 0 9.8l3.6-2.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.2l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>,
  globe:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/></svg>,
};

const ML_EMAIL = 'sasha@gmail.com';
const ML_MASK = 's•••@gmail.com';
const PRAC_THUMB = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop';

// ── shell: web = brand panel + auth card; mobile = single card ──
const MLSample = () => (
  <span className="ml-sample"><span className="ml-sample-dot"><MLStar cut="transparent" /></span>Sample</span>
);
function MLShell({ children, viewport, foot, onBack, mark = true, markEl }) {
  const isMobile = viewport === 'mobile';
  const star = markEl || <span className="si-card-star"><MLStar /></span>;
  if (isMobile) {
    return (
      <div className="si-host is-mobile">
        <MLSample />
        <div className="si-m-top">{onBack ? <button className="ob-back" onClick={onBack}><ML.back /></button> : <span className="si-wordmark"><span className="si-wm-star"><MLStar cut="#f9f7f4" /></span></span>}</div>
        <div className="si-m-stage"><div className="si-card">{mark && star}{children}</div></div>
        {foot && <div className="si-foot">{foot}</div>}
      </div>
    );
  }
  return (
    <div className="si-host">
      <MLSample />
      <aside className="si-brand">
        <img className="si-brand-img" src="https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&h=1600&fit=crop" alt="" />
        <div className="si-brand-veil" />
        <div className="si-brand-body">
          <span className="si-wordmark light"><span className="si-wm-star"><MLStar cut="#12352a" /></span></span>
          <p className="si-brand-line">The work is still here. <em>Welcome back to it.</em></p>
        </div>
        <div className="si-brand-foot">Creating change within.</div>
      </aside>
      <main className="si-main">
        <div className="si-card">{mark && star}{children}</div>
        {foot && <div className="si-foot">{foot}</div>}
      </main>
    </div>
  );
}

function MagicAuth({ state = 'email-entry', viewport = 'desktop' }) {
  const [pw, setPw] = useMLS('');
  const back = () => {};

  // ── 1 · EMAIL-FIRST SIGN-IN — one door, no fork anxiety ──
  if (state === 'email-entry') {
    return (
      <MLShell viewport={viewport} foot={<>New to Heelar? <button className="si-link">Find your place</button></>}>
        <h2 className="ob-h">Welcome back</h2>
        <p className="ob-sub">Enter your email and we’ll send a sign-in link — nothing to remember.</p>
        <div className="ob-field"><ML.mail /><input type="email" placeholder="Your email" defaultValue={ML_EMAIL} /></div>
        <button className="ob-cta">Continue<ML.arr /></button>
        <div className="si-or"><span>or</span></div>
        <div className="si-social">
          <button className="si-social-btn"><ML.apple />Continue with Apple</button>
          <button className="si-social-btn"><ML.google />Continue with Google</button>
        </div>
      </MLShell>
    );
  }

  // ── 2 · CHECK YOUR EMAIL — link on its way, 15-min, cross-device ──
  // `check-email-pw` = a password-holder, who sees the quiet fallback beneath.
  if (state === 'check-email' || state === 'check-email-pw') {
    const hasPw = state === 'check-email-pw';
    return (
      <MLShell viewport={viewport}
        markEl={<span className="si-card-star"><ML.mail style={{ width: 50, height: 50 }} /></span>}
        foot={<button className="si-link" style={{ fontWeight: 500, color: 'var(--ink-700)' }}>Wrong address? Use a different email</button>}>
        <h2 className="ob-h">A sign-in link is on its way</h2>
        <p className="ob-sub">We sent it to <span className="ml-mask"><ML.mail />{ML_MASK}</span></p>
        <div className="ml-truths">
          <div className="ml-truth"><ML.clock /><span>The link <strong>works for 15 minutes</strong>, then quietly expires — for your safety.</span></div>
          <div className="ml-truth"><ML.devices /><span>Open it on <strong>any device</strong> — you’ll be signed in there.</span></div>
        </div>
        <div className="ml-resend">
          <span className="ml-resend-wait"><ML.clock />Didn’t arrive? Resend in <span className="ml-count">0:42</span></span>
        </div>
        {hasPw && <div className="ml-pwfall"><button>Use your password instead</button></div>}
      </MLShell>
    );
  }

  // ── 2b · CLIENT PASSWORD FALLBACK — the door beneath the door ──
  // Where "use your password instead" lands. Calm, never the default; the
  // way back to the link is always offered.
  if (state === 'client-password') {
    return (
      <MLShell viewport={viewport} onBack={back} mark={false}>
        <span className="si-card-star"><ML.key style={{ color: 'var(--royale-green)' }} /></span>
        <h2 className="ob-h">Enter your password</h2>
        <p className="ob-sub">Signing in as <strong>{ML_EMAIL}</strong>. Or skip it — we’re happy to email you a link instead.</p>
        <div className="ml-pwfield"><ML.key /><input type="password" defaultValue="passwordhere" /><span className="ml-eye"><ML.eye /></span></div>
        <button className="ml-forgot">Forgot your password?</button>
        <button className="ob-cta" style={{ marginTop: 14 }}>Sign in<ML.arr /></button>
        <div className="si-or"><span>or</span></div>
        <button className="si-social-btn"><ML.mail style={{ color: 'var(--royale-green)' }} />Email me a sign-in link instead</button>
      </MLShell>
    );
  }
  // resend now available (cooldown elapsed)
  if (state === 'check-email-resend') {
    return (
      <MLShell viewport={viewport}
        markEl={<span className="si-card-star"><ML.mail style={{ width: 50, height: 50 }} /></span>}
        foot={<button className="si-link" style={{ fontWeight: 500, color: 'var(--ink-700)' }}>Wrong address? Use a different email</button>}>
        <h2 className="ob-h">A sign-in link is on its way</h2>
        <p className="ob-sub">We sent it to <span className="ml-mask"><ML.mail />{ML_MASK}</span></p>
        <div className="ml-truths">
          <div className="ml-truth"><ML.clock /><span>The link <strong>works for 15 minutes</strong>, then quietly expires — for your safety.</span></div>
          <div className="ml-truth"><ML.devices /><span>Open it on <strong>any device</strong> — you’ll be signed in there.</span></div>
        </div>
        <div className="ml-resend"><span>Still nothing?</span><button className="ml-resend-btn">Send a fresh link</button></div>
      </MLShell>
    );
  }

  // ── 3 · THE LANDING — link clicked → verifying beat → deep-link kept ──
  if (state === 'verifying') {
    return (
      <MLShell viewport={viewport} mark={false}>
        <span className="si-card-star ml-verify"><MLStar /></span>
        <h2 className="ob-h" style={{ alignSelf: 'center', textAlign: 'center' }}>Signing you in…</h2>
        <p className="ob-sub" style={{ textAlign: 'center' }}>We recognised your link. One breath — taking you to where you were headed.</p>
        <div style={{ alignSelf: 'center' }} className="ml-deeplink">
          <img className="ml-dl-thumb" src={PRAC_THUMB} alt="" />
          <span className="ml-dl-txt">Your booking with <strong>Yara</strong></span>
          <ML.arr />
        </div>
      </MLShell>
    );
  }

  // ── 4 · EXPIRED / INVALID / USED — one screen, three copies ──
  if (state === 'link-expired') {
    return (
      <MLShell viewport={viewport}
        markEl={<span className="si-card-star si-amber-mark"><ML.clock /></span>}
        foot={<>Trouble signing in? <button className="si-link">We’re here to help</button></>}>
        <h2 className="ob-h">This link has expired</h2>
        <p className="ob-sub">Sign-in links last 15 minutes, then they let go — so an old one can never be used. Send yourself a fresh one and you’re straight back in.</p>
        <button className="ob-cta">Send a fresh link<ML.arr /></button>
      </MLShell>
    );
  }
  if (state === 'link-invalid') {
    return (
      <MLShell viewport={viewport}
        markEl={<span className="si-card-star si-amber-mark"><ML.warn /></span>}
        foot={<>Trouble signing in? <button className="si-link">We’re here to help</button></>}>
        <h2 className="ob-h">This link isn’t valid</h2>
        <p className="ob-sub">It may have been copied incompletely, or it wasn’t a link we recognise. Request a new one below — that always works.</p>
        <button className="ob-cta">Request a new link<ML.arr /></button>
      </MLShell>
    );
  }
  if (state === 'link-used') {
    return (
      <MLShell viewport={viewport}
        markEl={<span className="si-card-star"><ML.check style={{ color: 'var(--royale-green)' }} /></span>}>
        <h2 className="ob-h">This link was already used</h2>
        <p className="ob-sub">Each sign-in link works once, then it’s spent — that’s what keeps it safe. If you’re already signed in elsewhere, you’re all set.</p>
        <button className="ob-cta">Send me a new link<ML.arr /></button>
        <button className="si-textbtn danger">This wasn’t me — secure my account</button>
      </MLShell>
    );
  }

  // ── 6 · ACCOUNT LOCK → SELF-UNLOCK (the signer's 24h descriptor, faced) ──
  if (state === 'locked') {
    return (
      <MLShell viewport={viewport} mark={false}>
        <span className="si-card-star si-amber-mark"><ML.lock /></span>
        <h2 className="ob-h">We’ve paused sign-in for safety</h2>
        <p className="ob-sub">That’s a few attempts that didn’t match. To protect your space, we’ve paused new sign-ins for a short while. You can lift it yourself — by email.</p>
        <button className="ob-cta"><ML.unlock style={{ width: 17, height: 17 }} />Email me an unlock link</button>
        <button className="si-textbtn">It wasn’t me — tell our care team</button>
      </MLShell>
    );
  }
  if (state === 'unlock-landing') {
    return (
      <MLShell viewport={viewport} mark={false}>
        <span className="si-card-star"><ML.unlock style={{ color: 'var(--royale-green)' }} /></span>
        <h2 className="ob-h">You’re unlocked</h2>
        <p className="ob-sub">The pause is lifted — thank you for confirming it’s you. Sign in fresh and pick up right where you left off.</p>
        <button className="ob-cta">Continue to sign in<ML.arr /></button>
        <div className="ml-reassure">
          <span className="ml-reassure-check"><ML.shield /></span>
          <span className="ml-reassure-txt">If those earlier attempts weren’t you, <strong>change nothing yet</strong> — we’ve already secured your account and our care team can walk you through it.</span>
        </div>
      </MLShell>
    );
  }

  // ── 5b · REPORT-UNAUTHORISED landing (the report_unauthorized_url's UX) ──
  if (state === 'report-landing') {
    return (
      <MLShell viewport={viewport} mark={false}>
        <span className="si-card-star"><ML.shield style={{ color: 'var(--royale-green)' }} /></span>
        <h2 className="ob-h">Thank you — we’ve locked things down</h2>
        <p className="ob-sub">That sign-in link has been cancelled, and any open sessions have been signed out. Nothing of yours was reached.</p>
        <div className="ml-reassure" style={{ borderTop: 'none', paddingTop: 0, marginTop: 4 }}>
          <span className="ml-reassure-check"><ML.check /></span>
          <span className="ml-reassure-txt">The link in that email <strong>no longer works</strong> for anyone.</span>
        </div>
        <div className="ml-reassure" style={{ marginTop: 0 }}>
          <span className="ml-reassure-check"><ML.check /></span>
          <span className="ml-reassure-txt">We’ve <strong>signed out every device</strong>, just to be sure.</span>
        </div>
        <button className="ob-cta" style={{ marginTop: 22 }}>Sign in safely<ML.arr /></button>
        <button className="si-textbtn">Talk to our care team</button>
      </MLShell>
    );
  }

  // ── 7 · PRACTITIONER / ADMIN — password + 2FA, magic-link secondary ──
  if (state === 'prac-signin') {
    return (
      <MLShell viewport={viewport} mark={false}
        foot={<>Not a practitioner? <button className="si-link">Client sign-in</button></>}>
        <span className="ml-prac-tag"><ML.shield />Creator Studio</span>
        <h2 className="ob-h">Welcome back</h2>
        <p className="ob-sub">Your clients’ bookings and your earnings live here — so we keep a password and a second step on this door.</p>
        <div className="ob-field"><ML.mail /><input type="email" defaultValue="yara@heelar.com" /></div>
        <div className="ml-pwfield"><ML.key /><input type="password" defaultValue="passwordhere" /><span className="ml-eye"><ML.eye /></span></div>
        <button className="ml-forgot">Forgot your password?</button>
        <button className="ob-cta" style={{ marginTop: 14 }}>Sign in<ML.arr /></button>
        <span className="ml-2fa-note"><ML.shield />Protected with two-step verification</span>
        <div className="si-or"><span>or</span></div>
        <button className="si-social-btn"><ML.mail style={{ color: 'var(--royale-green)' }} />Email me a link instead</button>
      </MLShell>
    );
  }
  if (state === 'prac-2fa') {
    return (
      <MLShell viewport={viewport} onBack={back} mark={false}>
        <span className="si-card-star"><ML.shield style={{ color: 'var(--royale-green)' }} /></span>
        <h2 className="ob-h">One more step</h2>
        <p className="ob-sub">Enter the 6-digit code from your authenticator app — the second key to your Studio.</p>
        <div className="ob-otp">
          {['0','4','8','2','',''].map((d, i) => <input key={i} className="ob-otp-box" defaultValue={d} maxLength={1} />)}
        </div>
        <button className="ob-cta" style={{ marginTop: 18 }}>Verify<ML.arr /></button>
        <button className="si-textbtn">Use a backup code</button>
      </MLShell>
    );
  }

  return <MLShell viewport={viewport}><h2 className="ob-h">Sign in</h2></MLShell>;
}

// ════════════════════════════════════════════════════════════
// THE EMAIL ITSELF — registry template (locale-keyed per the law).
// kind: 'signin' | 'unlock'
// ════════════════════════════════════════════════════════════
function MagicEmail({ kind = 'signin' }) {
  const unlock = kind === 'unlock';
  return (
    <div className="ml-email-stage">
      <MLSample />
      <div className="ml-client-bar">
        <div className="ml-client-avatar"><MLStar cut="#0F4E29" /></div>
        <div className="ml-client-meta">
          <div className="ml-client-subject">{unlock ? 'Unlock your Heelar sign-in' : 'Your Heelar sign-in link'}</div>
          <div className="ml-client-from"><strong>Heelar</strong> &lt;hello@heelar.com&gt; · to {ML_EMAIL}</div>
        </div>
        <div className="ml-client-locale"><ML.globe />EN · en-GB</div>
      </div>
      <div className="ml-email-scroll">
        <div className="ml-email">
          <div className="ml-email-band" />
          <div className="ml-email-inner">
            <span className="ml-email-wm"><span className="ml-email-star"><MLStar /></span></span>
            <h1 className="ml-email-h">{unlock ? 'Let’s lift the pause' : 'Sign in to Heelar'}</h1>
            <p className="ml-email-lead">
              {unlock
                ? 'We paused sign-in after a few attempts that didn’t match. Tap below to confirm it’s you, lift the pause, and sign in fresh.'
                : 'Tap the button below and you’ll be signed in — no password to remember.'}
            </p>
            <a className="ml-email-btn" href="#"><ML.unlock style={unlock ? {} : { display: 'none' }} />{unlock ? 'Unlock & sign in' : 'Sign in to Heelar'}<ML.arr style={unlock ? { display: 'none' } : {}} /></a>
            <div className="ml-email-expiry"><ML.clock />This link works for 15 minutes, then it quietly expires.</div>
            <div className="ml-email-fallback">Button not working? Copy and paste this link into your browser:<br /><span className="ml-link-raw">https://heelar.com/m/{unlock ? 'unlock' : 'in'}/8f2a·c41d·9e07·b6…</span></div>
          </div>
          <div className="ml-email-foot">
            <p className="ml-email-report">Didn’t request this? <strong>Someone may have typed your email by mistake — or it’s worth a look.</strong> One tap and we’ll lock things down.</p>
            <a className="ml-report-btn" href="#"><ML.shield />Report it — secure my account</a>
            <p className="ml-email-fine">You’re receiving this because someone asked to sign in to Heelar with this address. Heelar will never ask for your password by email. · Creating change within. · <a href="#">heelar.com</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MagicAuth, MagicEmail });
