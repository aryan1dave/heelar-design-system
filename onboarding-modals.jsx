/* eslint-disable */
/* ─────────────────────────────────────────────────────────────
   HEELAR — Practitioner onboarding modals
   Each modal sits inside a <Frame> that mimics looking at the
   pre-launch page with a backdrop-blur overlay. The modal is
   pinned center, so what you see is exactly what a user
   would see in flight.
   ───────────────────────────────────────────────────────────── */

/* ═════ The Heelar north star — actual brand asset, inlined ═════ */
function HeelarStar({ size = 32, color = 'var(--royale-green)', inner = '#fff', style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024" fill="none" style={{ display: 'block', ...style }}>
      <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill={color}/>
      <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={inner}/>
    </svg>
  );
}

/* ═════ tiny icon set (stroke=currentColor) ═════ */
const Icon = {
  X: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>,
  ArrowL: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  ArrowR: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  Tick: () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Mail: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>,
  Phone: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.7 19.7 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.7 19.7 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.95.36 1.88.7 2.78a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.3-1.27a2 2 0 0 1 2.11-.45c.9.34 1.83.57 2.78.7A2 2 0 0 1 22 16.92Z"/></svg>,
  Globe: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>,
  Lock: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>,
  Eye: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/></svg>,
  Star: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15 9 22 10 17 15 18 22 12 19 6 22 7 15 2 10 9 9 12 2"/></svg>,
  Shield: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3Z"/></svg>,
  Doc: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  Calendar: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  Clock: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Upload: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  Heart: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  Sparkle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/></svg>,
  Info: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  Alert: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  Pin: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Edit: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
  Trash: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
  ChevL: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
  ChevR: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  Plus: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Camera: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,
  Insta: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  YT: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>,
  Google: () => <svg width="14" height="14" viewBox="0 0 24 24"><path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.67-2.26 1.06-3.71 1.06-2.85 0-5.27-1.92-6.13-4.51H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#fbbc04" d="M5.87 14.12a6.56 6.56 0 0 1 0-4.24V7.04H2.18a11 11 0 0 0 0 9.92l3.69-2.84z"/><path fill="#ea4335" d="M12 5.38c1.62 0 3.07.56 4.21 1.64l3.15-3.15A11 11 0 0 0 12 1a11 11 0 0 0-9.82 6.04l3.69 2.84C6.73 7.3 9.15 5.38 12 5.38z"/></svg>,
  Apple: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.3c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1.9-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.7-4zM14.1 4.9c.7-.9 1.2-2 1.1-3.2-1 .1-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.2-.6 3-1.5z"/></svg>,
};


/* ═════ Frame — backdrop + page hint ═════ */
function Frame({ children, hero = "default", noNote, scrim = true }) {
  return (
    <div className="frame">
      <div className="frame-bar"><span className="dot" /> Founding cohort applications open · <em style={{color:'#fff'}}>now</em></div>
      <div className="frame-nav">
        <div className="frame-nav-brand">heelar</div>
        <div className="frame-nav-links">
          <span>Heelar</span><span>Profiles</span><span>For practitioners</span><span>Cohort</span>
        </div>
        <div className="frame-nav-cta">Join the waitlist</div>
      </div>
      <div className="frame-hint">
        {hero === "default" && (
          <>
            <div className="eyebrow">For practitioners</div>
            <div className="h">A home for your practice — built by people who <em>respect the work</em>.</div>
            <div className="sub">Sessions, content, clients, community. Six revenue streams under one roof.</div>
          </>
        )}
        {hero === "studio" && (
          <>
            <div className="eyebrow">Heelar Studio</div>
            <div className="h">Welcome <span className="reg">back</span>, Aaron.</div>
            <div className="sub">Your dashboard is being prepared.</div>
          </>
        )}
      </div>
      {scrim && <div className="scrim" />}
      {children}
    </div>
  );
}

/* ═════ MODAL 01 — Account Type Chooser ═════ */
function ModalAccountChooser() {
  return (
    <Frame>
      <div className="modal modal-lg">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={56} /></div>
          <h2 className="m-title">Sign up to Heelar</h2>
          <p className="m-sub">Pick the path that fits. You can always create a second account later.</p>
        </div>
        <div className="m-body tight">
          <div className="acct-grid">
            <button className="acct-card" type="button">
              <div className="acct-num">01</div>
              <div className="acct-h"><span className="reg">I'm</span> looking <em>for</em> healing.</div>
              <div className="acct-body">Find practitioners whose words feel like yours. Book sessions, follow practices, keep a private journal.</div>
              <div className="acct-meta">Free to join · No card required<br/>Available at platform launch</div>
              <div className="acct-cta">Continue as client <Icon.ArrowR /></div>
            </button>
            <button className="acct-card selected" type="button">
              <div className="acct-num">02</div>
              <div className="acct-h"><span className="reg">I</span> guide <em>this work</em>.</div>
              <div className="acct-body">Apply to the founding cohort. Bring your sessions, content, and clients under one quiet roof.</div>
              <div className="acct-meta">85/15 revenue share · Insurance &amp; vetting included<br/>5-step application · ~20 minutes</div>
              <div className="acct-cta">Apply as practitioner <Icon.ArrowR /></div>
            </button>
          </div>
        </div>
        <div className="m-foot">
          Already have an account? <a href="#">Sign in</a>
        </div>
      </div>
      <div className="note" style={{ left: 24, top: 110 }}>
        <strong>The fork.</strong> High-emotion moment — was a flat two-button list. Now each door earns its choice with weight, copy, and the editorial pair from the pre-launch page.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 02 — Sign-up step 1 (contact + criteria + terms) ═════ */
function ModalSignup1() {
  return (
    <Frame>
      <div className="modal modal-md">
        <button className="modal-back" aria-label="back"><Icon.ArrowL /></button>
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-eyebrow">Practitioner application · Step 1 of 5</div>
          <h2 className="m-title">Your contact details</h2>
          <p className="m-sub">Just a few things to get started.</p>
          <div className="m-pips">
            <span className="m-pip now" />
            <span className="m-pip" />
            <span className="m-pip" />
            <span className="m-pip" />
            <span className="m-pip" />
          </div>
        </div>
        <div className="m-body">
          <div className="field">
            <label className="label">Email</label>
            <div className="input-wrap">
              <span className="ico"><Icon.Mail /></span>
              <div className="input with-icon is-focused"><span className="input-val">aaron@quinn.healing</span><span className="input-caret" /></div>
            </div>
          </div>
          <div className="field">
            <label className="label">Phone number</label>
            <div className="input-wrap">
              <span className="ico"><Icon.Phone /></span>
              <div className="input with-icon placeholder">+44 7700 900 000</div>
            </div>
          </div>
          <div className="field">
            <label className="label">Preferred language</label>
            <div className="select-wrap">
              <div className="input input-val">English</div>
            </div>
          </div>

          <div className="criteria">
            <div className="criteria-h"><HeelarStar size={12} /> What we look for</div>
            <ul>
              <li><span className="tick"><Icon.Tick /></span> Qualified healing practitioner</li>
              <li><span className="tick"><Icon.Tick /></span> At least 1 year offering healing work</li>
              <li><span className="tick"><Icon.Tick /></span> Certificates available for your modalities</li>
              <li><span className="tick"><Icon.Tick /></span> Public liability insurance you can evidence</li>
            </ul>
          </div>

          <div className="check-row" style={{ marginBottom: 18 }}>
            <span className="check-box checked"><Icon.Tick /></span>
            <div className="copy">
              I confirm I meet the criteria above and accept Heelar's <a href="#">Terms &amp; Conditions</a> and <a href="#">Privacy Policy</a>.
            </div>
          </div>

          <button className="btn">Continue <Icon.ArrowR /></button>
        </div>
        <div className="m-foot">
          Already applied? <a href="#">Sign in</a><span className="sep">·</span><a href="#">I'm a client instead</a>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Step 1.</strong> Replaces a flat 3-field form. Criteria moved <em>above</em> the consent — accepting the box means something. Pip rail introduces the 5 steps.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 03 — Personal info (step 2) ═════ */
function ModalSignup2() {
  return (
    <Frame>
      <div className="modal modal-md">
        <button className="modal-back" aria-label="back"><Icon.ArrowL /></button>
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-eyebrow">Practitioner application · Step 2 of 5</div>
          <h2 className="m-title">Your details</h2>
          <p className="m-sub">These appear on your profile. You can edit them later.</p>
          <div className="m-pips">
            <span className="m-pip done" />
            <span className="m-pip now" />
            <span className="m-pip" />
            <span className="m-pip" />
            <span className="m-pip" />
          </div>
        </div>
        <div className="m-body">
          <div className="field-row">
            <div className="field">
              <label className="label">First name</label>
              <div className="input input-val">Aaron</div>
            </div>
            <div className="field">
              <label className="label">Last name</label>
              <div className="input input-val">Quinn</div>
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label className="label">Country</label>
              <div className="select-wrap">
                <div className="input input-val">Indonesia</div>
              </div>
            </div>
            <div className="field">
              <label className="label">City</label>
              <div className="select-wrap">
                <div className="input input-val">Ubud, Bali</div>
              </div>
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label className="label">Years of healing experience</label>
              <div className="select-wrap">
                <div className="input input-val">5 years</div>
              </div>
            </div>
            <div className="field">
              <label className="label">Age</label>
              <div className="input input-val">38</div>
            </div>
          </div>
          <div className="field">
            <label className="label">Website <span className="opt">— optional</span></label>
            <div className="input-wrap">
              <span className="ico"><Icon.Globe /></span>
              <div className="input with-icon placeholder">https://your-practice.com</div>
            </div>
          </div>
          <div className="field">
            <label className="label">Social profiles <span className="opt">— optional</span></label>
            <div className="social-row" style={{ marginTop: 0, marginBottom: 0 }}>
              <button type="button" className="social-btn">Instagram +</button>
              <button type="button" className="social-btn">YouTube +</button>
              <button type="button" className="social-btn">TikTok +</button>
            </div>
          </div>

          <button className="btn" style={{ marginTop: 12 }}>Continue <Icon.ArrowR /></button>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Step 2.</strong> Pre-filled state shown. The "social" trio replaces a separate modal — added inline, removable inline. Optional fields are labelled, not hidden.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 04 — Create password (step 3) ═════ */
function ModalSignup3() {
  return (
    <Frame>
      <div className="modal modal-md">
        <button className="modal-back" aria-label="back"><Icon.ArrowL /></button>
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-eyebrow">Practitioner application · Step 3 of 5</div>
          <h2 className="m-title">Create a password</h2>
          <p className="m-sub">We'll email you a confirmation. Then you'll continue with your modalities, insurance, and interview.</p>
          <div className="m-pips">
            <span className="m-pip done" />
            <span className="m-pip done" />
            <span className="m-pip now" />
            <span className="m-pip" />
            <span className="m-pip" />
          </div>
        </div>
        <div className="m-body">
          <div className="field">
            <label className="label">Password</label>
            <div className="input-wrap">
              <span className="ico"><Icon.Lock /></span>
              <div className="input with-icon input-val is-focused">••••••••••••<span style={{ marginLeft: 'auto' }}><Icon.Eye /></span></div>
            </div>
            <div className="helper" style={{ display: 'flex', gap: 4, marginTop: 8 }}>
              <span style={{ flex: 1, height: 3, borderRadius: 3, background: 'var(--green-400)' }} />
              <span style={{ flex: 1, height: 3, borderRadius: 3, background: 'var(--green-400)' }} />
              <span style={{ flex: 1, height: 3, borderRadius: 3, background: 'var(--green-400)' }} />
              <span style={{ flex: 1, height: 3, borderRadius: 3, background: 'var(--sand-300)' }} />
            </div>
            <div className="helper" style={{ marginTop: 6 }}>Strong — minimum 8 characters, mix of cases and a number. ✓</div>
          </div>
          <div className="field">
            <label className="label">Confirm password</label>
            <div className="input-wrap">
              <span className="ico"><Icon.Lock /></span>
              <div className="input with-icon input-val">••••••••••••</div>
            </div>
          </div>

          <div className="check-row" style={{ marginTop: 6, marginBottom: 18 }}>
            <span className="check-box checked"><Icon.Tick /></span>
            <div className="copy">Send me the occasional, slowly-paced email about Heelar's launch. <em>No more than monthly.</em></div>
          </div>

          <button className="btn">Create my account <Icon.ArrowR /></button>

          <div className="divider">or continue with</div>
          <div className="social-row" style={{ margin: 0 }}>
            <button type="button" className="social-btn"><Icon.Google /> Google</button>
            <button type="button" className="social-btn"><Icon.Apple /> Apple</button>
            <button type="button" className="social-btn"><Icon.Mail /> Magic link</button>
          </div>
        </div>
      </div>
      <div className="note" style={{ left: 24, top: 110 }}>
        <strong>Step 3.</strong> Strength meter shows green for 3 of 4 segments — the existing Zod rules without amber-alarming a near-strong password. Social fallback moved to bottom, not competing for attention.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 05 — Sign in (fallback) ═════ */
function ModalSignIn() {
  return (
    <Frame>
      <div className="modal modal-sm">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={56} /></div>
          <h2 className="m-title">Welcome back</h2>
          <p className="m-sub">Pick up where you left off.</p>
        </div>
        <div className="m-body">
          <div className="field">
            <label className="label">Email</label>
            <div className="input-wrap">
              <span className="ico"><Icon.Mail /></span>
              <div className="input with-icon input-val">aaron@quinn.healing</div>
            </div>
          </div>
          <div className="field">
            <label className="label">Password</label>
            <div className="input-wrap">
              <span className="ico"><Icon.Lock /></span>
              <div className="input with-icon input-val is-error">••••••••<span style={{ marginLeft: 'auto' }}><Icon.Eye /></span></div>
            </div>
            <div className="error"><Icon.Alert /> That doesn't match. Try again, or reset.</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
            <a href="#" style={{ fontSize: 12.5, color: 'var(--royale-green)', textDecoration: 'underline' }}>Forgot password?</a>
          </div>
          <button className="btn">Sign in <Icon.ArrowR /></button>
          <div className="divider">or</div>
          <div className="social-row" style={{ margin: 0 }}>
            <button type="button" className="social-btn"><Icon.Google /> Google</button>
            <button type="button" className="social-btn"><Icon.Apple /> Apple</button>
            <button type="button" className="social-btn"><Icon.Mail /> Magic link</button>
          </div>
        </div>
        <div className="m-foot">
          New here? <a href="#">Apply to the founding cohort</a>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Sign in.</strong> Error state in amber, never red. Reset link sits next to the field, not buried below. Apply CTA in the foot reinforces the practitioner door.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 06 — Application Progress (two-panel, Modalities active) ═════ */
/* ═════ Helper — shared progress aside (5-step rail) ═════ */
function ProgressAside({ active = 2, done = [1], titleNode, summary = {} }) {
  const steps = [
    { n: 1, t: 'Complete profile',  sub: summary.s1 || 'Aaron Quinn · Ubud, Bali · 5 yrs' },
    { n: 2, t: 'Add modalities',    sub: summary.s2 || '2 added · 1 awaiting verification' },
    { n: 3, t: 'Insurance details', sub: summary.s3 || 'Public liability cover' },
    { n: 4, t: 'Schedule interview',sub: summary.s4 || '30 minutes with our team' },
    { n: 5, t: 'Final review',      sub: summary.s5 || 'Held by our cohort team' },
  ];
  const completedCount = done.length;
  return (
    <aside className="ap-aside">
      <div className="ap-aside-h">Your application</div>
      <h2 className="ap-aside-title">{titleNode}</h2>
      <div className="ap-progress">
        <div className="ap-progress-meta">
          <span>{completedCount} of 5 complete</span>
          <span className="saved-pill"><span className="dot" /> Saved 2 min ago</span>
        </div>
        <div className="ap-progress-bar"><div className="fill" style={{ width: (completedCount / 5 * 100) + '%' }} /></div>
      </div>
      <div className="ap-steps">
        {steps.map(s => {
          const isDone = done.includes(s.n);
          const isNow = s.n === active;
          const isLocked = !isDone && !isNow && s.n > active;
          const cls = isNow ? 'ap-step now' : isDone ? 'ap-step done' : isLocked ? 'ap-step locked' : 'ap-step';
          return (
            <div key={s.n} className={cls}>
              <div className="ap-step-num">Step 0{s.n}{isNow ? ' — in progress' : ''}</div>
              <div className="ap-step-t">{s.t}</div>
              <div className="ap-step-sub">{s.sub}</div>
              {isNow && <div className="ap-step-cta">Continue <Icon.ArrowR /></div>}
            </div>
          );
        })}
      </div>
      <div className="ap-aside-foot">
        <strong>Save &amp; continue anywhere.</strong><br />
        We hold your place. Come back when the day is yours.
      </div>
    </aside>
  );
}

/* ═════ Helper — single canonical dropdown (open state) ═════ */
function DropdownPanel({ label, value, placeholder = "Choose…", isOpen = false, options = [], hovered, selected, search = false, groupBy }) {
  return (
    <div className="field">
      {label && <label className="label">{label}</label>}
      <div className="dd">
        <div className={`dd-trigger ${isOpen ? 'is-open' : ''} ${!value ? 'placeholder' : ''}`}>
          {value || placeholder}
        </div>
        {isOpen && (
          <div className="dd-panel">
            {search && (
              <div className="dd-search">
                <Icon.Search /> <input placeholder="Search…" defaultValue="" />
              </div>
            )}
            <div className="dd-options">
              {groupBy ? (
                Object.entries(groupBy).map(([group, opts]) => (
                  <React.Fragment key={group}>
                    <div className="dd-group-h">{group}</div>
                    {opts.map(o => (
                      <div key={o.value} className={`dd-option ${selected === o.value ? 'is-selected' : ''} ${hovered === o.value ? 'is-hover' : ''}`}>
                        <span>{o.label}{o.meta && <span className="meta">{o.meta}</span>}</span>
                        {selected === o.value && <span className="tick"><Icon.Tick /></span>}
                      </div>
                    ))}
                  </React.Fragment>
                ))
              ) : (
                options.map(o => (
                  <div key={o.value} className={`dd-option ${selected === o.value ? 'is-selected' : ''} ${hovered === o.value ? 'is-hover' : ''}`}>
                    <span>{o.label}{o.meta && <span className="meta">{o.meta}</span>}</span>
                    {selected === o.value && <span className="tick"><Icon.Tick /></span>}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* Mini "Search" icon used inside dropdown search */
Icon.Search = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;

/* ═════ MODAL 06a — Step 01 · Complete profile ═════ */
function ModalStep1Profile() {
  return (
    <Frame>
      <div className="modal modal-xxl">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="ap">
          <ProgressAside
            active={1}
            done={[]}
            titleNode={<>1 of 5 complete</>}
            summary={{ s1: 'In progress', s2: 'Unlocks after profile', s3: 'Unlocks after profile', s4: 'Unlocks after insurance' }}
          />
          <div className="ap-main">
            <div className="ap-main-h">Step 01</div>
            <h3 className="ap-main-title">Your profile</h3>
            <p className="ap-main-sub">
              This appears on your public profile. Write it as you'd speak to one person.
            </p>

            <div className="photo-up">
              <div className="preview has-image">A</div>
              <div className="body">
                <div className="t">Profile photo</div>
                <div className="s">Square JPG or PNG, 600 × 600 minimum. We'll auto-crop.</div>
              </div>
              <div className="actions">
                <button className="btn-sm">Replace</button>
                <button className="btn-sm danger">Remove</button>
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label className="label">First name</label>
                <div className="input input-val">Aaron</div>
              </div>
              <div className="field">
                <label className="label">Last name</label>
                <div className="input input-val">Quinn</div>
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label className="label">Country</label>
                <div className="dd">
                  <div className="dd-trigger">Indonesia</div>
                </div>
              </div>
              <div className="field">
                <label className="label">City</label>
                <div className="dd">
                  <div className="dd-trigger">Ubud, Bali</div>
                </div>
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label className="label">Years of healing experience</label>
                <div className="dd">
                  <div className="dd-trigger">5 years</div>
                </div>
              </div>
              <div className="field">
                <label className="label">Date of birth</label>
                <div className="input input-val">11 March 1988</div>
              </div>
            </div>

            <div className="field">
              <label className="label">Short bio <span className="opt">— shown on your profile</span></label>
              <div className="input input-val" style={{ minHeight: 80, alignItems: 'flex-start', paddingTop: 12, lineHeight: 1.5, color: 'var(--ink-700)' }}>
                I came to this work through years of injury and a long silence. I teach soft, slow yoga and meditation for people who already think too much.
                <span className="input-caret" />
              </div>
              <div className="helper" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>One paragraph. Plain words.</span>
                <span>132 / 600</span>
              </div>
            </div>

            <div className="field">
              <label className="label">Website <span className="opt">— optional</span></label>
              <div className="input-wrap">
                <span className="ico"><Icon.Globe /></span>
                <div className="input with-icon input-val">https://aaronquinn.healing</div>
              </div>
            </div>

            <div className="field">
              <label className="label">Social profiles <span className="opt">— optional, up to 3</span></label>
              <div className="social-list">
                <div className="social-pill">
                  <span className="ic"><Icon.Insta /></span>
                  <span>Instagram</span>
                  <span className="handle">@aaron.quinn.healing</span>
                  <span className="x"><Icon.X /></span>
                </div>
                <div className="social-pill">
                  <span className="ic"><Icon.YT /></span>
                  <span>YouTube</span>
                  <span className="handle">@aaronquinnyoga</span>
                  <span className="x"><Icon.X /></span>
                </div>
                <button type="button" className="add-modality" style={{ padding: '10px 12px' }}>
                  <span className="plus"><Icon.Plus /></span>
                  Add another social profile
                  <span className="hint">1 of 3 added</span>
                </button>
              </div>
            </div>

            <div className="ap-footer">
              <div className="hint"><Icon.Info /> All fields can be edited later from your studio.</div>
              <button className="save">Save profile &amp; continue <Icon.ArrowR /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="note" style={{ left: 24, bottom: 24 }}>
        <strong>Step 01.</strong> Photo upload as the FIRST thing — sets the tone that this is a profile, not a form. Bio character counter encourages restraint. Socials as removable chips, capped at 3.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 06 — Step 02 · Modalities (overview / list) ═════ */
function ModalAppProgress() {
  return (
    <Frame>
      <div className="modal modal-xxl">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="ap">
          <ProgressAside
            active={2}
            done={[1]}
            titleNode={<>2 of 5 complete</>}
          />
          <div className="ap-main">
            <div className="ap-main-h">Step 02</div>
            <h3 className="ap-main-title">Your modalities</h3>
            <p className="ap-main-sub">
              Add up to 5 modalities. We verify each one with the issuing institution within 48 hours.
            </p>

            <div className="mod-card">
              <div className="swatch"><HeelarStar size={22} /></div>
              <div className="body">
                <div className="t">Yoga &amp; Meditation</div>
                <div className="m">Yoga Alliance RYT-500 · Bali, 2021 · 5 years of practice</div>
                <div className="cert"><Icon.Doc /> yoga-alliance-ryt500.pdf <a href="#">View</a></div>
              </div>
              <span className="tag tag-verified">Verified</span>
              <div className="mod-card-actions">
                <button className="mod-action" aria-label="edit"><Icon.Edit /></button>
                <button className="mod-action danger" aria-label="remove"><Icon.Trash /></button>
              </div>
            </div>

            <div className="mod-card">
              <div className="swatch"><HeelarStar size={22} color="var(--orange-600)" inner="var(--sand-100)" /></div>
              <div className="body">
                <div className="t">Sound Healing</div>
                <div className="m">Globe Institute · San Francisco, 2023 · 3 years of practice</div>
                <div className="cert"><Icon.Doc /> sound-healing-globe-2022.pdf <a href="#">View</a></div>
              </div>
              <span className="tag tag-pending">Awaiting review</span>
              <div className="mod-card-actions">
                <button className="mod-action" aria-label="edit"><Icon.Edit /></button>
                <button className="mod-action danger" aria-label="remove"><Icon.Trash /></button>
              </div>
            </div>

            <button type="button" className="add-modality">
              <span className="plus"><Icon.Plus /></span>
              Add another modality
              <span className="hint">2 of 5 added</span>
            </button>

            <div className="tip">
              <span className="ic"><Icon.Info /></span>
              <div>Don't see your modality? <a href="#">Tell us about it</a> — we add new ones every week.</div>
            </div>

            <div className="ap-footer">
              <div className="hint">At least one modality must be verified before you can list services.</div>
              <button className="save">Save &amp; continue <Icon.ArrowR /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="note" style={{ left: 24, bottom: 24 }}>
        <strong>Step 02 — list view.</strong> Each modality is a full card with cert + meta + edit/remove. The "Add" CTA is a quiet dashed slot, not a primary button — adding another is a soft action, not a hurry.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 06b — Step 02 · Add modality (detail panel, dropdown OPEN) ═════ */
function ModalStep2Add() {
  return (
    <Frame>
      <div className="modal modal-xxl">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="ap">
          <ProgressAside
            active={2}
            done={[1]}
            titleNode={<>Adding a modality</>}
          />
          <div className="ap-main">
            <div className="ap-main-h">Step 02 · adding a modality</div>
            <h3 className="ap-main-title">Add a modality</h3>
            <p className="ap-main-sub">
              We'll verify your certificate with the institution before this modality goes live.
            </p>

            <div className="mod-detail">
              <div className="mod-detail-h">
                <div className="t"><Icon.Plus /> New modality</div>
                <div className="step">3 of 5</div>
              </div>

              <DropdownPanel
                label="Modality"
                value=""
                placeholder="Choose a modality from our list"
                isOpen={true}
                search={true}
                hovered="breathwork"
                groupBy={{
                  'Body & breath': [
                    { value: 'yoga', label: 'Yoga & Meditation', meta: 'already added' },
                    { value: 'breathwork', label: 'Breathwork' },
                    { value: 'somatic', label: 'Somatic Therapy' },
                    { value: 'movement', label: 'Movement & Dance' },
                  ],
                  'Sound & energy': [
                    { value: 'sound', label: 'Sound Healing', meta: 'already added' },
                    { value: 'reiki', label: 'Reiki & Energy Work' },
                    { value: 'craniosacral', label: 'Craniosacral' },
                  ],
                  'Mind & ceremony': [
                    { value: 'meditation', label: 'Meditation (Vipassana / Zen)' },
                    { value: 'ceremony', label: 'Plant ceremony facilitation' },
                  ],
                }}
              />

              <div className="row-2" style={{ marginTop: 14 }}>
                <div className="field">
                  <label className="label">Years of practice</label>
                  <div className="dd">
                    <div className="dd-trigger placeholder">Select years</div>
                  </div>
                </div>
                <div className="field">
                  <label className="label">Year of certification</label>
                  <div className="input placeholder">e.g. 2022</div>
                </div>
              </div>

              <div className="field">
                <label className="label">Training institution</label>
                <div className="input placeholder">e.g. The Breath Centre, London</div>
              </div>

              <div className="field">
                <label className="label">Certificate <span className="opt">— PDF, JPG or PNG · max 10 MB</span></label>
                <div className="up-zone">
                  <div className="icon-box"><Icon.Upload /></div>
                  <div className="text">
                    <div className="t">Drag certificate here, or <span className="browse">browse</span></div>
                    <div className="s">We verify with the institution within 48 hours. Your file is private.</div>
                  </div>
                </div>
              </div>

              <div className="tip">
                <span className="ic"><Icon.Info /></span>
                <div>Lost your original? <a href="#">A signed letter from your teacher</a> works while we verify.</div>
              </div>

              <div className="footer">
                <button className="ghost">Cancel</button>
                <button className="save">Add modality <Icon.Tick /></button>
              </div>
            </div>

            <div className="mod-card" style={{ opacity: 0.7 }}>
              <div className="swatch"><HeelarStar size={22} /></div>
              <div className="body">
                <div className="t">Yoga &amp; Meditation</div>
                <div className="m">RYT-500 · Verified</div>
              </div>
              <span className="tag tag-verified">Verified</span>
              <div className="mod-card-actions">
                <button className="mod-action" aria-label="edit"><Icon.Edit /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Step 02 — add detail.</strong> The single canonical dropdown component (search, grouped sections, hovered + already-added meta). Each modality has its own form so cert + dates are bound to that specific practice.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 06c — Step 03 · Insurance ═════ */
function ModalStep3Insurance() {
  return (
    <Frame>
      <div className="modal modal-xxl">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="ap">
          <ProgressAside
            active={3}
            done={[1, 2]}
            titleNode={<>3 of 5 complete</>}
            summary={{ s2: '2 modalities · both verified' }}
          />
          <div className="ap-main">
            <div className="ap-main-h">Step 03</div>
            <h3 className="ap-main-title">Insurance details</h3>
            <p className="ap-main-sub">
              Public liability insurance is required. Add yours below, or let us help you get covered.
            </p>

            <div className="field-row">
              <div className="field">
                <label className="label">Insurance provider</label>
                <div className="dd">
                  <div className="dd-trigger">Balens</div>
                </div>
              </div>
              <div className="field">
                <label className="label">Policy number</label>
                <div className="input input-val">BAL-2025-104872</div>
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label className="label">Coverage amount</label>
                <div className="input-wrap">
                  <span className="ico">£</span>
                  <div className="input with-icon input-val">5,000,000</div>
                </div>
              </div>
              <div className="field">
                <label className="label">Modalities covered</label>
                <div className="dd">
                  <div className="dd-trigger">2 selected · Yoga, Sound Healing</div>
                </div>
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label className="label">Cover begins</label>
                <div className="input input-val">12 May 2025</div>
              </div>
              <div className="field">
                <label className="label">Cover expires</label>
                <div className="input input-val">11 May 2027</div>
              </div>
            </div>

            <div className="field">
              <label className="label">Insurance certificate <span className="opt">— PDF · max 10 MB</span></label>
              <div className="up-filled">
                <div className="doc"><Icon.Doc /></div>
                <div className="body">
                  <div className="name">balens-2025-aaron-quinn.pdf</div>
                  <div className="meta">847 KB · uploaded today · matches policy number on document</div>
                </div>
                <span className="badge">Matched</span>
                <div className="x"><Icon.X /></div>
              </div>
            </div>

            <div className="tip">
              <span className="ic"><Icon.Info /></span>
              <div>
                Don't have cover yet? Heelar partners with <a href="#">Balens</a> — most practitioners are covered within 24 hours, from £92 per year.
              </div>
            </div>

            <div className="ap-footer">
              <div className="hint">We'll remind you 30 days before your policy expires.</div>
              <button className="save">Save &amp; continue <Icon.ArrowR /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="note" style={{ left: 24, bottom: 24 }}>
        <strong>Step 03.</strong> Cert filename matched to policy number — saves admin a check. Partner link to Balens for those without cover. Renewal reminder set inline so it's not a surprise later.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 06d — Step 04 · Schedule interview ═════ */
function ModalStep4Interview() {
  // Build a 35-cell month view (May 2026) for visual layout
  const monthLayout = [];
  // Leading blanks (May 1 2026 is a Friday → 5 blank cells for Sun-start, or 4 for Mon-start)
  // We'll do Mon-start, May 1 2026 = Fri, so 4 leading blanks
  const leading = 4;
  for (let i = 0; i < leading; i++) monthLayout.push({ blank: true });
  for (let d = 1; d <= 31; d++) monthLayout.push({ d });
  // Pad to 35
  while (monthLayout.length < 35) monthLayout.push({ blank: true });

  const available = [12, 13, 14, 19, 20, 21, 26, 27, 28, 29];
  const today = 17;
  const selected = 28;

  return (
    <Frame>
      <div className="modal modal-xxl">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="ap">
          <ProgressAside
            active={4}
            done={[1, 2, 3]}
            titleNode={<>Almost there</>}
            summary={{ s2: '2 modalities · both verified', s3: 'Balens · valid through 2027' }}
          />
          <div className="ap-main">
            <div className="ap-main-h">Step 04</div>
            <h3 className="ap-main-title">Pick a time for your interview</h3>
            <p className="ap-main-sub">
              A 30-minute video call with our cohort team. We'll talk about your practice and how Heelar fits.
            </p>

            <div className="cal">
              <div className="cal-h">
                <div className="t">May 2026</div>
                <div className="nav">
                  <button aria-label="previous"><Icon.ChevL /></button>
                  <button aria-label="next"><Icon.ChevR /></button>
                </div>
              </div>
              <div className="cal-dow">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <span key={d}>{d}</span>)}
              </div>
              <div className="cal-grid">
                {monthLayout.map((c, i) => {
                  if (c.blank) return <div key={i} className="cal-day muted" />;
                  const isAvail = available.includes(c.d);
                  const isToday = c.d === today;
                  const isSelected = c.d === selected;
                  let cls = 'cal-day';
                  if (!isAvail && !isToday) cls += ' muted';
                  if (isAvail) cls += ' available';
                  if (isToday && !isSelected) cls += ' today';
                  if (isSelected) cls += ' selected';
                  return <div key={i} className={cls}>{c.d}</div>;
                })}
              </div>
            </div>

            <div className="slot-h">
              Times on <span className="day">Wednesday 28 May</span>
            </div>
            <div className="slots">
              {[
                { t: '09:00', state: '' },
                { t: '10:00', state: 'unavailable' },
                { t: '11:00', state: '' },
                { t: '12:00', state: '' },
                { t: '13:00', state: 'unavailable' },
                { t: '14:00', state: 'selected' },
                { t: '15:00', state: '' },
                { t: '16:00', state: '' },
              ].map(s => (
                <div key={s.t} className={`slot-chip ${s.state}`}>{s.t}</div>
              ))}
            </div>
            <div className="slot-tz">
              <Icon.Globe /> Showing GMT · You're in WITA (+8) — call will be at 22:00 your time
            </div>

            <div className="tip" style={{ marginTop: 16 }}>
              <span className="ic"><Icon.Info /></span>
              <div>Need to reschedule later? You can move this slot once, free, up to 24 hours before.</div>
            </div>

            <div className="ap-footer">
              <div className="hint">Selected: <strong style={{ color: 'var(--ink-900)' }}>Wed 28 May · 14:00 GMT</strong></div>
              <button className="save">Confirm slot <Icon.ArrowR /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Step 04.</strong> Calendar with green dot under available days. Timezone hint shows the practitioner's local time inline — no mental math. Slots that are taken don't disappear (they cross out), so you can see demand.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 07 — Application Progress (all 5 done, awaiting review) ═════ */
function ModalAppProgressDone() {
  return (
    <Frame>
      <div className="modal modal-xxl">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="ap">
          <aside className="ap-aside">
            <div className="ap-aside-h">Your application</div>
            <h2 className="ap-aside-title">All 5 complete</h2>
            <div className="ap-progress">
              <div className="ap-progress-meta"><span>5 of 5 complete</span><span>Awaiting our review</span></div>
              <div className="ap-progress-bar"><div className="fill" style={{ width: '100%' }} /></div>
            </div>

            <div className="ap-steps">
              <div className="ap-step done"><div className="ap-step-num">Step 01</div><div className="ap-step-t">Complete profile</div><div className="ap-step-sub">Aaron Quinn · Ubud, Bali</div></div>
              <div className="ap-step done"><div className="ap-step-num">Step 02</div><div className="ap-step-t">Add modalities</div><div className="ap-step-sub">2 modalities · both verified</div></div>
              <div className="ap-step done"><div className="ap-step-num">Step 03</div><div className="ap-step-t">Insurance details</div><div className="ap-step-sub">Balens · valid through 2027</div></div>
              <div className="ap-step done"><div className="ap-step-num">Step 04</div><div className="ap-step-t">Schedule interview</div><div className="ap-step-sub">Held · 28 May, 14:00 GMT</div></div>
              <div className="ap-step done"><div className="ap-step-num">Step 05</div><div className="ap-step-t">Final review</div><div className="ap-step-sub">With our cohort team</div></div>
            </div>

            <div className="ap-aside-foot">
              <strong>That's all from you.</strong><br/>
              We'll write the moment a decision is made — at the address you gave us, and here.
            </div>
          </aside>

          <div className="ap-main">
            <div className="ap-main-h">All complete</div>
            <h3 className="ap-main-title">Application submitted</h3>
            <p className="ap-main-sub">
              Our cohort team is reviewing your application. We'll be in touch within 5 working days.
            </p>

            <div style={{ background: 'var(--sand-100)', border: '1px solid var(--sand-300)', borderRadius: 14, padding: 20, marginBottom: 18 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div className="m-star framed" style={{ width: 44, height: 44, marginBottom: 0, flex: '0 0 44px', padding: 9 }}><HeelarStar size={26} color="#fff" inner="var(--royale-green)" /></div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink-900)' }}>Currently reviewing</div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-700)', marginTop: 4, lineHeight: 1.55 }}>
                    Interview notes · modality certificates · public liability cover. Three real humans, one decision.
                  </div>
                </div>
              </div>
            </div>

            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-900)', margin: '10px 0 10px' }}>While you wait</div>
            <div className="prep-list">
              <div className="row"><span className="ic"><Icon.Tick /></span> Read the <a href="#" style={{ color: 'var(--royale-green)', textDecoration: 'underline' }}>practitioner ethics charter</a> — we'll talk about it on first call.</div>
              <div className="row"><span className="ic"><Icon.Tick /></span> Browse the founding cohort to see how listings read.</div>
              <div className="row"><span className="ic"><Icon.Tick /></span> Take it slowly. There's nothing you need to do.</div>
            </div>

            <div className="ap-footer">
              <div className="hint"><Icon.Info /> You can update modalities or insurance anytime before a decision.</div>
              <button className="save" style={{ background: 'transparent', color: 'var(--royale-green)', border: '1px solid var(--sand-300)' }}>Close <Icon.X /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>All-complete state.</strong> No fake progress, no "estimated" timeline. We say <em>5 working days</em> and mean it. The "while you wait" list is care, not filler.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 08 — PENDING / Under review interstitial ═════ */
function ModalPending() {
  return (
    <Frame>
      <div className="modal modal-lg">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="status">
          <div className="orb bg"><Icon.Clock /></div>
          <h2 className="h">Application under review</h2>
          <p className="sub">Our cohort team is reviewing your application. We typically respond within 5 working days.</p>

          <div className="timeline">
            <div className="tl-step done">
              <div className="num">Step 01</div>
              <div className="t">Submitted</div>
              <div className="when">Tue, 14 May</div>
            </div>
            <div className="tl-step now">
              <div className="num">Step 02</div>
              <div className="t">Under review</div>
              <div className="when">Now · ~3 days</div>
            </div>
            <div className="tl-step">
              <div className="num">Step 03</div>
              <div className="t">Decision</div>
              <div className="when">By 22 May</div>
            </div>
            <div className="tl-step">
              <div className="num">Step 04</div>
              <div className="t">Your studio</div>
              <div className="when">When accepted</div>
            </div>
          </div>

          <p className="sub" style={{ fontSize: 13, marginBottom: 22 }}>
            We'll email you the moment there's news. If you'd like, you can browse the cohort while you wait.
          </p>

          <div className="btn-row">
            <button className="btn btn-ghost">Browse cohort</button>
            <button className="btn">I'll be patient <Icon.Heart /></button>
          </div>
        </div>
      </div>
      <div className="note" style={{ left: 24, bottom: 24 }}>
        <strong>Under review.</strong> Currently a "review in progress" banner. Now: real timeline with dates, breathing live indicator on the active node, a soft second CTA that isn't a wait button.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — Join interview now (the live moment) ═════ */
function ModalJoinInterview() {
  return (
    <Frame hero="studio">
      <div className="modal modal-md">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="join">
          <div className="join-countdown">
            <span className="pulse" /> Starting in 7 minutes
          </div>
          <h2>Your interview is starting</h2>
          <p className="sub">Maya is online and ready. Join when you are.</p>

          <div className="join-host">
            <div className="avatar">M</div>
            <div>
              <div className="who">Maya Olufsen</div>
              <div className="role">Founding cohort lead</div>
              <div className="live">— Online now</div>
            </div>
          </div>

          <button className="join-cta">
            <span className="cam">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
            </span>
            Join the call
          </button>

          <div className="join-checks">
            <div className="row"><span className="ic"><Icon.Tick /></span> Microphone ready</div>
            <div className="row"><span className="ic"><Icon.Tick /></span> Camera ready</div>
            <div className="row"><span className="ic"><Icon.Tick /></span> Quiet space</div>
          </div>

          <p className="later">
            Something urgent? <a href="#">Reschedule once — free of charge</a>.
          </p>
        </div>
      </div>
      <div className="note" style={{ left: 24, top: 110 }}>
        <strong>The live moment.</strong> Appears 10 min before the slot — and whenever the practitioner returns during the call window. Amber countdown is the only "hurry" signal on the platform.
      </div>
    </Frame>
  );
}

/* ═════ RESUME — ribbon under the announcement bar ═════ */
function ResumeRibbon() {
  return (
    <div className="frame">
      <div className="frame-bar"><span className="dot" /> Founding cohort applications open · <em style={{color:'#fff'}}>now</em></div>

      <div className="resume-ribbon">
        <div className="star"><HeelarStar size={26} /></div>
        <div className="body">
          <div className="t">Continue your application</div>
          <div className="meta">
            <span>2 of 5 complete</span>
            <div className="pips">
              <span className="done" /><span className="now" /><span /><span /><span />
            </div>
            <span>Next: Insurance details</span>
          </div>
        </div>
        <a href="#" className="cta">Continue <Icon.ArrowR /></a>
      </div>

      <div className="frame-nav" style={{ top: 96 }}>
        <div className="frame-nav-brand">heelar</div>
        <div className="frame-nav-links">
          <span>Heelar</span><span>Profiles</span><span>For practitioners</span><span>Cohort</span>
        </div>
        <div className="frame-nav-cta" style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div className="nav-avatar">A</div>
          <span>Aaron</span>
        </div>
      </div>

      <div className="frame-hint" style={{ top: 200 }}>
        <div className="eyebrow">For practitioners</div>
        <div className="h">A home for your practice — built by people who <em>respect the work</em>.</div>
        <div className="sub">Sessions, content, clients, community. Six revenue streams under one roof.</div>
      </div>

      <div className="note" style={{ right: 24, bottom: 24 }}>
        <strong>The pre-launch surface.</strong> Returning practitioner sees the ribbon at the very top — single click back into the progress modal. Real Heelar star, not a generic save icon.
      </div>
    </div>
  );
}

/* ═════ RESUME — sticky pickup card variant ═════ */
function ResumeCard() {
  return (
    <div className="frame">
      <div className="frame-bar"><span className="dot" /> Founding cohort applications open · <em style={{color:'#fff'}}>now</em></div>
      <div className="frame-nav">
        <div className="frame-nav-brand">heelar</div>
        <div className="frame-nav-links">
          <span>Heelar</span><span>Profiles</span><span>For practitioners</span><span>Cohort</span>
        </div>
        <div className="frame-nav-cta" style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div className="nav-avatar">A</div>
          <span>Aaron</span>
        </div>
      </div>
      <div className="frame-hint">
        <div className="eyebrow">For practitioners</div>
        <div className="h">A home for your practice — built by people who <em>respect the work</em>.</div>
        <div className="sub">Sessions, content, clients, community. Six revenue streams under one roof.</div>
      </div>

      <div className="resume-card">
        <div className="card-h"><span className="star"><HeelarStar size={16} /></span> Your application</div>
        <div className="card-t">2 of 5 steps done</div>
        <div className="card-s">Last touched yesterday — modalities. Insurance is next, then your interview.</div>
        <div className="mini-progress"><div className="fill" style={{ width: '40%' }} /></div>
        <div className="mini-meta"><span>Profile, modalities</span><span>2 / 5</span></div>
        <a href="#" className="card-cta">Continue application <Icon.ArrowR /></a>
        <div className="card-foot">
          <span>Held for 30 days</span>
          <a href="#">Hide for now</a>
        </div>
      </div>

      <div className="note" style={{ left: 24, bottom: 24 }}>
        <strong>Variant — sticky card.</strong> Quieter than the ribbon. Shows last-touched step, time-remaining, and a soft dismiss. Comes up only on the home / For-practitioners surfaces.
      </div>
    </div>
  );
}

/* ═════ MODAL 09 — INTERVIEW scheduled ═════ */
function ModalInterview() {
  return (
    <Frame>
      <div className="modal modal-lg">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="status">
          <div className="orb bg"><Icon.Calendar /></div>
          <h2 className="h">Interview scheduled</h2>
          <p className="sub">Your slot is confirmed. Here's what to expect.</p>

          <div className="interview-card">
            <div className="cal">
              <div className="mon">May</div>
              <div className="day">28</div>
            </div>
            <div className="info">
              <div className="t">Wednesday at 14:00 GMT · 30 minutes</div>
              <div className="m">Video call · link emailed an hour before</div>
              <div className="who">With Maya Olufsen, founding cohort lead</div>
            </div>
            <div className="pill">Confirmed</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 22 }}>
            <button className="btn btn-ghost"><Icon.Calendar /> Add to calendar</button>
            <button className="btn btn-ghost">Reschedule</button>
          </div>

          <div style={{ background: 'var(--sand-100)', border: '1px solid var(--sand-200)', borderRadius: 12, padding: '18px 20px', textAlign: 'left' }}>
            <div style={{ fontSize: 12, letterSpacing: '0.01em', color: 'var(--green-700)', marginBottom: 10, fontWeight: 500 }}>What we'll talk about</div>
            <div className="prep-list" style={{ marginBottom: 0 }}>
              <div className="row"><span className="ic"><Icon.Tick /></span> The practice you guide and who you guide it for.</div>
              <div className="row"><span className="ic"><Icon.Tick /></span> How you hold consent, safety, and the difficult moments.</div>
              <div className="row"><span className="ic"><Icon.Tick /></span> What "supported" would mean for you at Heelar.</div>
            </div>
          </div>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Interview scheduled.</strong> Was: a sparse "interview-scheduled" message. Now: the slot is the centerpiece, with a calendar action and the three things we'll actually discuss — so nobody arrives blind.
      </div>
    </Frame>
  );
}

/* ═════ MODAL 10 — ACCEPTED celebration ═════ */
function ModalAccepted() {
  return (
    <div className="frame" style={{ background: '#0a2812' }}>
      <div className="frame-bar" style={{ background: '#082010', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <span className="dot" /> Heelar Studio · welcome
      </div>
      <div className="celebrate">
        <div className="stars">
          {Array.from({ length: 40 }).map((_, i) => {
            const left = (i * 31) % 100;
            const top = (i * 47) % 100;
            const big = i % 7 === 0;
            return <span key={i} className={`s${big ? ' big' : ''}`} style={{ left: left + '%', top: top + '%' }} />;
          })}
        </div>
      </div>
      <div className="celebrate-modal">
        <div className="celebrate-eyebrow">— Founding cohort · No. 04 —</div>
        <div className="celebrate-star">
          <HeelarStar size={110} inner="#fdfcfa" />
        </div>
        <h1 className="celebrate-h">Welcome, <em>Aaron.</em></h1>
        <p className="celebrate-sub">
          You're in. Welcome to the founding cohort — your studio is ready when you are.
        </p>
        <button className="celebrate-cta">Open your studio <Icon.ArrowR /></button>
        <div className="celebrate-fine">85 / 15 · Insured · Weekly payouts — always</div>
      </div>
      <div className="note" style={{ left: 24, bottom: 24, background: '#fffbe8' }}>
        <strong>The moment.</strong> Currently a silent redirect. Now: a one-time full-screen overlay that names what just happened. Cohort number is real — generated server-side at acceptance. Personal, calm, no confetti.
      </div>
    </div>
  );
}

/* ═════ MODAL 11 — REJECTED / Not this time ═════ */
function ModalRejected() {
  return (
    <Frame>
      <div className="modal modal-lg">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="status gentle">
          <div className="orb bg"><HeelarStar size={32} color="var(--orange-600)" inner="var(--sand-200)" /></div>
          <h2 className="h">Not this time</h2>
          <p className="sub">
            Thank you for your application. We're not able to offer you a place in the founding cohort at this time.
          </p>

          <div style={{ background: 'var(--sand-100)', border: '1px solid var(--sand-200)', borderRadius: 12, padding: '20px 22px', textAlign: 'left', margin: '24px 0 22px' }}>
            <div style={{ fontSize: 12, letterSpacing: '0.01em', color: 'var(--orange-600)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 500 }}>
              <Icon.Info /> A note from our team
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.65, color: 'var(--ink-800)', margin: 0 }}>
              We weren't able to verify two years of continuous practice from the documents you shared. If that doesn't reflect your story, we'd love to look again — reply to the email with anything you'd like us to consider.
            </p>
            <p style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--ink-500)', margin: '10px 0 0', fontStyle: 'italic' }}>
              — Maya, founding cohort lead
            </p>
          </div>

          <div className="btn-row">
            <button className="btn btn-ghost">Read full feedback</button>
            <button className="btn">Reply to Maya <Icon.Mail /></button>
          </div>

          <p className="sub" style={{ fontSize: 12, marginTop: 18, color: 'var(--ink-500)' }}>
            You can re-apply after 90 days. We hold no record of this decision against you.
          </p>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Not this time.</strong> Today: silent redirect home. Now: a named, signed, human note — with a re-open path. Color shifts from green to amber so the room feels different, but it's still warm sand, not red.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — Forgot password (email entry) ═════ */
function ModalForgotPassword() {
  return (
    <Frame>
      <div className="modal modal-sm">
        <button className="modal-back" aria-label="back"><Icon.ArrowL /></button>
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={48} /></div>
          <h2 className="m-title">Reset your password</h2>
          <p className="m-sub">Enter your email and we'll send you a code.</p>
        </div>
        <div className="m-body">
          <div className="field">
            <label className="label">Email</label>
            <div className="input-wrap">
              <span className="ico"><Icon.Mail /></span>
              <div className="input with-icon is-focused"><span className="input-val">aaron@quinn.healing</span><span className="input-caret" /></div>
            </div>
          </div>
          <button className="btn">Send code <Icon.ArrowR /></button>
        </div>
        <div className="m-foot">
          Remembered it? <a href="#">Back to sign in</a>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Forgot password.</strong> Single field, friendly title — never feel like you're being interrogated. "Send code" is more honest than "Reset password" since that's the next step.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — OTP verify ═════ */
function ModalOTP() {
  const digits = ['4', '7', '3', '2', '', ''];
  return (
    <Frame>
      <div className="modal modal-sm">
        <button className="modal-back" aria-label="back"><Icon.ArrowL /></button>
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={48} /></div>
          <h2 className="m-title">Enter your code</h2>
          <p className="m-sub">
            We sent a 6-digit code to <strong style={{ color: 'var(--ink-900)' }}>aaron@quinn.healing</strong>. It expires in 10 minutes.
          </p>
        </div>
        <div className="m-body">
          <div className="otp-row">
            {digits.map((d, i) => {
              let cls = 'otp-box';
              if (d) cls += ' filled';
              if (i === 4 && !d) cls += ' focus';
              return <div key={i} className={cls}>{d}</div>;
            })}
          </div>
          <div className="resend">
            Didn't arrive? <span className="timer">Resend in 0:42</span>
          </div>
          <button className="btn">Verify code <Icon.ArrowR /></button>
        </div>
        <div className="m-foot">
          Wrong email? <a href="#">Use a different one</a>
        </div>
      </div>
      <div className="note" style={{ left: 24, top: 110 }}>
        <strong>OTP verify.</strong> Six clean boxes, caret in box 5 to show focus, timer not a button until it can be pressed. Email shown so they can sanity-check before opening their inbox.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — Reset password (set new) ═════ */
function ModalResetPassword() {
  return (
    <Frame>
      <div className="modal modal-sm">
        <button className="modal-back" aria-label="back"><Icon.ArrowL /></button>
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={48} /></div>
          <h2 className="m-title">Choose a new password</h2>
          <p className="m-sub">At least 8 characters, with a mix of letters and numbers.</p>
        </div>
        <div className="m-body">
          <div className="field">
            <label className="label">New password</label>
            <div className="input-wrap">
              <span className="ico"><Icon.Lock /></span>
              <div className="input with-icon input-val is-focused">••••••••••<span style={{ marginLeft: 'auto' }}><Icon.Eye /></span></div>
            </div>
            <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
              <span style={{ flex: 1, height: 3, borderRadius: 3, background: 'var(--green-400)' }} />
              <span style={{ flex: 1, height: 3, borderRadius: 3, background: 'var(--green-400)' }} />
              <span style={{ flex: 1, height: 3, borderRadius: 3, background: 'var(--green-400)' }} />
              <span style={{ flex: 1, height: 3, borderRadius: 3, background: 'var(--sand-300)' }} />
            </div>
            <div className="helper" style={{ marginTop: 6 }}>Strong — 10 characters, mix of cases and a number. ✓</div>
          </div>
          <div className="field">
            <label className="label">Confirm new password</label>
            <div className="input-wrap">
              <span className="ico"><Icon.Lock /></span>
              <div className="input with-icon input-val">••••••••••</div>
            </div>
          </div>
          <div className="tip">
            <span className="ic"><Icon.Info /></span>
            <div>Choosing this password will sign you out everywhere else. You'll come back fresh.</div>
          </div>
          <button className="btn" style={{ marginTop: 14 }}>Update password <Icon.ArrowR /></button>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Reset password.</strong> Strength meter mirrors signup so they're not learning a new rule under stress. The "signs you out everywhere" note is honest — that's what the backend does.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — Password reset success ═════ */
function ModalPasswordSuccess() {
  return (
    <Frame>
      <div className="modal modal-sm">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header" style={{ paddingBottom: 28 }}>
          <div className="m-star framed"><HeelarStar size={28} color="#fff" inner="var(--royale-green)" /></div>
          <h2 className="m-title">Password updated</h2>
          <p className="m-sub">Your password's been changed. You've been signed out of other devices.</p>
        </div>
        <div className="m-body">
          <button className="btn">Sign in with new password <Icon.ArrowR /></button>
          <p className="helper" style={{ textAlign: 'center', marginTop: 14 }}>
            Didn't change this? <a href="#" style={{ color: 'var(--amber-700)', textDecoration: 'underline' }}>Tell our security team</a>
          </p>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Success.</strong> Solid royale-green disc with the white star inside — the same brand mark used at acceptance, scaled down. Security escape hatch sits low.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — Logout confirm ═════ */
function ModalLogout() {
  return (
    <Frame>
      <div className="modal modal-sm">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={44} /></div>
          <h2 className="m-title">Sign out?</h2>
          <p className="m-sub">
            Your application stays exactly as it is. We hold it for 30 days from your last visit.
          </p>
        </div>
        <div className="m-body">
          <div className="btn-row">
            <button className="btn btn-ghost">Stay</button>
            <button className="btn">Sign out <Icon.ArrowR /></button>
          </div>
        </div>
      </div>
      <div className="note" style={{ left: 24, top: 110 }}>
        <strong>Logout confirm.</strong> Quiet — no warnings. The "we hold it for 30 days" sentence is the only line. Ghost on the left ("Stay") so they can dismiss without thinking.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — Withdraw application ═════ */
function ModalWithdraw() {
  return (
    <Frame>
      <div className="modal modal-md">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="m-header">
          <div className="m-star"><HeelarStar size={44} color="var(--amber-700)" inner="var(--sand-50)" /></div>
          <h2 className="m-title">Withdraw your application?</h2>
          <p className="m-sub">
            This closes your application. You can start a new one after 30 days.
          </p>
        </div>
        <div className="m-body">
          <label className="label" style={{ marginBottom: 8 }}>If you'd like to share why <span className="opt">— optional, no follow-up</span></label>
          <div className="choice-list">
            <button className="choice selected" type="button">
              <span className="dot" />
              <div className="body">
                <div className="t">Not the right time</div>
                <div className="s">My practice isn't ready, but Heelar might be later.</div>
              </div>
            </button>
            <button className="choice" type="button">
              <span className="dot" />
              <div className="body">
                <div className="t">Found a different home</div>
                <div className="s">I'm building somewhere else.</div>
              </div>
            </button>
            <button className="choice" type="button">
              <span className="dot" />
              <div className="body">
                <div className="t">Concerns about Heelar</div>
                <div className="s">Something we should hear. We'll read it.</div>
              </div>
            </button>
            <button className="choice" type="button">
              <span className="dot" />
              <div className="body">
                <div className="t">I'd rather not say</div>
                <div className="s">That's also fine. Withdraw without a reason.</div>
              </div>
            </button>
          </div>

          <div className="tip">
            <span className="ic"><Icon.Info /></span>
            <div>Your documents and answers will be deleted within 30 days, per <a href="#">our retention policy</a>.</div>
          </div>

          <div className="btn-row" style={{ marginTop: 16 }}>
            <button className="btn btn-ghost">Keep my application</button>
            <button className="btn btn-danger">Withdraw <Icon.ArrowR /></button>
          </div>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Withdraw application.</strong> Reason choices are care, not friction — they're optional and explicit about that. Amber-not-red "Withdraw" button. Soft retention promise.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — DROPPED · Application closed ═════ */
function ModalDropped() {
  return (
    <Frame>
      <div className="modal modal-lg">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="status gentle">
          <div className="orb bg"><HeelarStar size={32} color="#fff" inner="var(--sand-200)" /></div>
          <h2 className="h">Application closed</h2>
          <p className="sub">
            Applications close after 30 days of inactivity. Yours has closed, but you can start a new one any time.
          </p>

          <div style={{ background: 'var(--sand-100)', border: '1px solid var(--sand-300)', borderRadius: 12, padding: '18px 20px', textAlign: 'left', margin: '20px 0' }}>
            <div style={{ fontSize: 12, color: 'var(--ink-500)', marginBottom: 8, fontWeight: 500 }}>What happened</div>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--ink-800)', margin: 0 }}>
              Last touched <strong style={{ color: 'var(--ink-900)' }}>22 February</strong> · 2 of 5 steps complete. We sent two reminder emails, then closed it on <strong style={{ color: 'var(--ink-900)' }}>24 March</strong>. Your documents have been deleted.
            </p>
          </div>

          <div className="btn-row">
            <button className="btn btn-ghost">Browse Heelar</button>
            <button className="btn">Start a new application <Icon.ArrowR /></button>
          </div>

          <p className="sub" style={{ fontSize: 12, marginTop: 14, color: 'var(--ink-500)' }}>
            Starting fresh means starting fresh. None of your previous answers carry over.
          </p>
        </div>
      </div>
      <div className="note" style={{ left: 24, bottom: 24 }}>
        <strong>Application closed.</strong> No "we lost touch with you" guilt — the door image keeps it gentle. Honest about what was deleted (GDPR retention) and what re-applying means.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — CANCELLED · Account closed ═════ */
function ModalCancelled() {
  return (
    <Frame>
      <div className="modal modal-lg">
        <button className="modal-close" aria-label="close"><Icon.X /></button>
        <div className="status gentle">
          <div className="orb bg"><HeelarStar size={32} color="#fff" inner="var(--sand-200)" /></div>
          <h2 className="h">Account closed</h2>
          <p className="sub">
            As you asked, we've closed your Heelar account on <strong style={{ color: 'var(--ink-900)' }}>14 May 2026</strong>. You've been signed out.
          </p>

          <div style={{ background: 'var(--sand-100)', border: '1px solid var(--sand-300)', borderRadius: 12, padding: '20px 22px', textAlign: 'left', margin: '22px 0' }}>
            <div className="prep-list" style={{ marginBottom: 0 }}>
              <div className="row"><span className="ic"><Icon.Tick /></span> Your application and documents will be deleted within 30 days, per UK GDPR Article 12(3).</div>
              <div className="row"><span className="ic"><Icon.Tick /></span> Any emails on file will receive one final confirmation. After that, silence.</div>
              <div className="row"><span className="ic"><Icon.Tick /></span> If you change your mind in the next 30 days, write to us and we can restore everything.</div>
            </div>
          </div>

          <div className="btn-row">
            <button className="btn btn-ghost">Contact support</button>
            <button className="btn">Close this window <Icon.X /></button>
          </div>
        </div>
      </div>
      <div className="note" style={{ right: 24, top: 110 }}>
        <strong>Account closed.</strong> Currently a force-logout-to-/login with no explanation. Now: a calm sign-off page that names the 30-day window, the GDPR article, and a way back.
      </div>
    </Frame>
  );
}

/* ═════ MODAL — SUSPENDED · in-studio banner ═════ */
function ModalSuspended() {
  return (
    <div className="frame" style={{ background: '#f5f0e3' }}>
      <div className="frame-bar"><span className="dot" /> Heelar Studio</div>

      <div className="suspend-ribbon">
        <div className="ic"><Icon.Alert /></div>
        <div className="body">
          <div className="t">Your studio is paused</div>
          <div className="s">
            We're reviewing a concern from a recent session. Bookings, payouts, and new content are paused until we resolve it. <a href="#">See the full notice</a>.
          </div>
        </div>
        <a href="#" className="cta">Reply to support <Icon.ArrowR /></a>
      </div>

      <div className="frame-nav" style={{ top: 96 }}>
        <div className="frame-nav-brand">heelar studio</div>
        <div className="frame-nav-links">
          <span>Dashboard</span><span>Sessions</span><span>Content</span><span>Clients</span><span>Earnings</span>
        </div>
        <div className="frame-nav-cta" style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div className="nav-avatar">A</div>
          <span>Aaron</span>
        </div>
      </div>

      <div className="frame-hint" style={{ top: 200 }}>
        <div className="eyebrow">Read-only mode</div>
        <div className="h">Studio paused</div>
        <div className="sub">You can view existing bookings and clients. Anything that creates new commitments is paused until we hear from you.</div>
      </div>

      <div className="note" style={{ right: 24, bottom: 24 }}>
        <strong>Studio paused.</strong> Amber banner — never red. Names what's off (bookings, payouts, new content) and what's still on (viewing). Direct reply path to support sits inline so they don't have to hunt.
      </div>
    </div>
  );
}

/* ═════════════ CANVAS LAYOUT ═════════════ */
function App() {
  return (
    <DesignCanvas>
      <DCSection id="signup" title="Signup wizard" subtitle="From the “Apply to the founding cohort” CTA · 5 modals in sequence">
        <DCArtboard id="01-chooser" label="01 · Account-type chooser" width={1200} height={760}>
          <ModalAccountChooser />
        </DCArtboard>
        <DCArtboard id="02-signup-1" label="02 · Step 1 · Contact + criteria" width={1200} height={760}>
          <ModalSignup1 />
        </DCArtboard>
        <DCArtboard id="03-signup-2" label="03 · Step 2 · Personal info" width={1200} height={760}>
          <ModalSignup2 />
        </DCArtboard>
        <DCArtboard id="04-signup-3" label="04 · Step 3 · Password + social" width={1200} height={760}>
          <ModalSignup3 />
        </DCArtboard>
        <DCArtboard id="05-signin" label="05 · Sign in (fallback)" width={1200} height={760}>
          <ModalSignIn />
        </DCArtboard>
      </DCSection>

      <DCSection id="resume" title="Resuming an application" subtitle="What a returning practitioner sees on the pre-launch page · two surfaces">
        <DCArtboard id="resume-ribbon" label="Ribbon · pinned at top" width={1200} height={760}>
          <ResumeRibbon />
        </DCArtboard>
        <DCArtboard id="resume-card" label="Sticky card · bottom-right" width={1200} height={760}>
          <ResumeCard />
        </DCArtboard>
      </DCSection>

      <DCSection id="progress" title="Application progress · the five steps" subtitle="Two-panel modal — same shell, each step fully designed">
        <DCArtboard id="step-01-profile" label="Step 01 · Complete profile" width={1400} height={900}>
          <ModalStep1Profile />
        </DCArtboard>
        <DCArtboard id="step-02-list" label="Step 02 · Modalities (list)" width={1400} height={840}>
          <ModalAppProgress />
        </DCArtboard>
        <DCArtboard id="step-02-add" label="Step 02 · Add modality" width={1400} height={900}>
          <ModalStep2Add />
        </DCArtboard>
        <DCArtboard id="step-03-insurance" label="Step 03 · Insurance" width={1400} height={840}>
          <ModalStep3Insurance />
        </DCArtboard>
        <DCArtboard id="step-04-interview" label="Step 04 · Schedule interview" width={1400} height={900}>
          <ModalStep4Interview />
        </DCArtboard>
        <DCArtboard id="step-05-done" label="Step 05 · All complete · under review" width={1400} height={840}>
          <ModalAppProgressDone />
        </DCArtboard>
      </DCSection>

      <DCSection id="password-reset" title="Password reset" subtitle="Flow E from the handoff · four modals, one shell">
        <DCArtboard id="pr-01-forgot" label="01 · Forgot password" width={1200} height={760}>
          <ModalForgotPassword />
        </DCArtboard>
        <DCArtboard id="pr-02-otp" label="02 · OTP verify" width={1200} height={760}>
          <ModalOTP />
        </DCArtboard>
        <DCArtboard id="pr-03-set" label="03 · Set new password" width={1200} height={760}>
          <ModalResetPassword />
        </DCArtboard>
        <DCArtboard id="pr-04-success" label="04 · All set" width={1200} height={760}>
          <ModalPasswordSuccess />
        </DCArtboard>
      </DCSection>

      <DCSection id="account" title="Account lifecycle" subtitle="Logging out · withdrawing an application — the quieter moments">
        <DCArtboard id="ac-01-logout" label="Logout confirm" width={1200} height={760}>
          <ModalLogout />
        </DCArtboard>
        <DCArtboard id="ac-02-withdraw" label="Withdraw application" width={1200} height={760}>
          <ModalWithdraw />
        </DCArtboard>
      </DCSection>

      <DCSection id="status" title="Status moments" subtitle="The four currently-missing interstitials + the acceptance moment">
        <DCArtboard id="08-pending" label="08 · PENDING — under review" width={1200} height={760}>
          <ModalPending />
        </DCArtboard>
        <DCArtboard id="09-interview" label="09 · INTERVIEW — slot held" width={1200} height={760}>
          <ModalInterview />
        </DCArtboard>
        <DCArtboard id="09b-join" label="09b · INTERVIEW — join now" width={1200} height={760}>
          <ModalJoinInterview />
        </DCArtboard>
        <DCArtboard id="10-accepted" label="10 · ACCEPTED — the moment" width={1200} height={760}>
          <ModalAccepted />
        </DCArtboard>
        <DCArtboard id="11-rejected" label="11 · REJECTED — not this time" width={1200} height={760}>
          <ModalRejected />
        </DCArtboard>
        <DCArtboard id="12-dropped" label="12 · DROPPED — application closed" width={1200} height={760}>
          <ModalDropped />
        </DCArtboard>
        <DCArtboard id="13-cancelled" label="13 · CANCELLED — account closed" width={1200} height={760}>
          <ModalCancelled />
        </DCArtboard>
        <DCArtboard id="14-suspended" label="14 · SUSPENDED — read-only studio" width={1200} height={760}>
          <ModalSuspended />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
