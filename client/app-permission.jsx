/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Permission primers (app-only). Always prime, never spring.
// ONE PrimerSheet shape, configured per permission, shown over the
// surface where it's genuinely needed (mic→Heelar Talk, camera→Journal,
// photos→profile, notifications→after first booking). SystemPrompt fires
// only after "Yes, allow". Recovery = a calm Settings path when a denied
// permission is later needed (no nag). AllDenied = the app still works.
// Voice: warm, spare, honest, no emoji, no dark patterns.
// ════════════════════════════════════════════════════════════
const { useState: usePmS } = React;

const PM_STAR_O = "M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z";
const PM_STAR_I = "M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z";
const PmStar = () => <svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true"><path d={PM_STAR_O} fill="currentColor" /><path d={PM_STAR_I} fill="var(--star-inner,#fff)" /></svg>;

const Pi = {
  cell:()=><svg viewBox="0 0 20 12" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="5" y="4.5" width="3" height="7.5" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity=".4"/></svg>,
  wifi:()=><svg viewBox="0 0 18 13" fill="currentColor"><path d="M9 11.5 4.7 7.2A6 6 0 0 1 9 5.4a6 6 0 0 1 4.3 1.8L9 11.5Z"/><path d="M9 11.5 1.5 4A10.5 10.5 0 0 1 9 1a10.5 10.5 0 0 1 7.5 3L9 11.5Z" opacity=".45"/></svg>,
  batt:()=><svg viewBox="0 0 26 13" fill="none"><rect x="0.5" y="0.5" width="21" height="12" rx="3" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="16" height="9" rx="1.5" fill="currentColor"/><rect x="23" y="4" width="1.6" height="5" rx="1" fill="currentColor" opacity=".5"/></svg>,
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>,
  camera:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 7h3l1.5-2.5h9L18 7h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/></svg>,
  photos:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.8"/><path d="M21 15l-5-5L5 21"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  bellOff:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M13.7 21a2 2 0 0 1-3.4 0M18 8a6 6 0 0 0-9.3-5M6 8c0 7-3 9-3 9h13M1 1l22 22"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  pen:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  chev:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 6l6 6-6 6"/></svg>,
  gear:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H1a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 2.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H7a1.6 1.6 0 0 0 1-1.5V1a2 2 0 0 1 4 0v.1A1.6 1.6 0 0 0 17 2.6a1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V7a1.6 1.6 0 0 0 1.5 1H23a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 14c1.5-1.5 3-3.3 3-5.5A4.5 4.5 0 0 0 12 5 4.5 4.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7z"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
};

// each permission's primer copy — what / why / honest line / system prompt text / context
const PM_CONFIG = {
  mic: {
    icon: <Pi.mic />, ctx:'deep',
    where:'Heelar Talk', whereImg:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&h=1900&fit=crop',
    what:<>Speak what’s present, <em>instead of typing</em></>,
    why:<>Heelar would like to use your <b>microphone</b>, so you can talk out loud and be heard — the way you might with someone sitting beside you.</>,
    honest:'Your voice is used only while you’re speaking to Heelar. It’s never recorded or kept.',
    allow:'Yes, allow the mic',
    not:'Not now — I’ll write',
    foot:'You can always type instead. Writing works exactly the same.',
    sysTitle:'“Heelar” Would Like to Access the Microphone',
    sysBody:'To let you speak with Heelar instead of typing.',
  },
  camera: {
    icon: <Pi.camera />, ctx:'sand',
    where:'A journal entry', whereImg:null,
    what:<>Add a photo <em>to this entry</em></>,
    why:<>Heelar would like to use your <b>camera</b>, so you can keep a moment from today alongside what you wrote — a sky, a page, a face.</>,
    honest:'Only the photos you take here are added to your entry. Heelar can’t see your camera otherwise.',
    allow:'Yes, allow the camera',
    not:'Not now — text only',
    foot:'Your entry saves perfectly well without a photo.',
    sysTitle:'“Heelar” Would Like to Access the Camera',
    sysBody:'To add a photo to your journal entry.',
  },
  photos: {
    icon: <Pi.photos />, ctx:'sand',
    where:'Your profile', whereImg:null,
    what:<>Choose a photo <em>that feels like you</em></>,
    why:<>Heelar would like access to your <b>photos</b>, so you can pick one for your profile — what your practitioners and circles will see.</>,
    honest:'You choose exactly which photos to share. Heelar only sees the ones you pick.',
    allow:'Choose a photo',
    not:'Not now',
    foot:'A soft initial stands in until you’re ready.',
    sysTitle:'“Heelar” Would Like to Access Your Photos',
    sysBody:'To set a photo on your profile.',
  },
  notifications: {
    icon: <Pi.bell />, ctx:'sand',
    where:'You’re booked with Luna', whereImg:null,
    what:<>A gentle reminder <em>before your session</em></>,
    why:<>Heelar would like to send <b>notifications</b> — a nudge before you meet Luna, and word when a practitioner replies. Nothing else.</>,
    honest:'No streaks, no “we miss you,” no guilt — ever. Just the things you set in motion.',
    allow:'Yes, remind me',
    not:'Not now',
    foot:'You can choose exactly what we send in You → How we reach you.',
    sysTitle:'“Heelar” Would Like to Send You Notifications',
    sysBody:'Notifications may include alerts, sounds, and icon badges.',
  },
};

function PmStatus({ light }){
  return (
    <div className="pm-ctx-status" style={{color: light?'#fff':'var(--ink-900,#1a1710)'}}>
      <span className="t">9:41</span>
      <span className="r"><Pi.cell /><Pi.wifi /><Pi.batt /></span>
    </div>
  );
}

// ── one primer, configured per permission ──
function PrimerSheet({ permission='mic', stage='primer' }){
  const c = PM_CONFIG[permission];
  const deep = c.ctx==='deep';
  return (
    <div className="pm">
      <div className={"pm-ctx "+c.ctx}>
        {c.whereImg && <img src={c.whereImg} alt="" />}
        <PmStatus light={deep} />
        <div className="pm-ctx-where" style={{color: deep?'rgba(255,255,255,.7)':'var(--sand-500,#9c917e)'}}>
          <div className="star" style={{color: deep?'#e9c87a':'var(--royale-green,#0f4e29)'}}><PmStar /></div>
          <div className="lbl">{c.where}</div>
        </div>
      </div>
      <div className="pm-scrim" />
      <div className="pm-sheet">
        <div className="pm-grip" />
        <div className="pm-icon">{c.icon}</div>
        <div className="pm-what">{c.what}</div>
        <div className="pm-why">{c.why}</div>
        <div className="pm-honest"><Pi.lock /><span>{c.honest}</span></div>
        <div className="pm-actions">
          <button className="pm-allow">{c.allow}<Pi.arrR /></button>
          <button className="pm-not">{c.not}</button>
        </div>
        <div className="pm-foot">{c.foot}</div>
      </div>
      {stage==='system' && (
        <div className="pm-sys">
          <div className="pm-sys-box">
            <div className="pm-sys-body"><b>{c.sysTitle}</b><span>{c.sysBody}</span></div>
            <div className="pm-sys-actions"><button>Don’t Allow</button><button className="bold">Allow</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── recovery: declined earlier, now genuinely needed → calm Settings path ──
function Recovery({ permission='mic' }){
  const c = PM_CONFIG[permission];
  return (
    <div className="pm">
      <div className="pm-ctx deep"><img src={PM_CONFIG.mic.whereImg} alt="" /><PmStatus light /></div>
      <div className="pm-scrim" />
      <div className="pm-recover">
        <div className="pm-grip" />
        <div className="pm-icon"><Pi.mic /></div>
        <div className="pm-what">To speak, Heelar needs the <em>microphone</em></div>
        <div className="pm-why">You turned this off before — no problem at all. If you’d like to talk out loud now, you can switch it back on in Settings. Or keep writing; that works just as well.</div>
        <div className="pm-steps">
          <div className="pm-step"><span className="n">1</span><span>Open <b>Settings</b></span><span className="chev"><Pi.chev /></span></div>
          <div className="pm-step"><span className="n">2</span><span>Tap <b>Heelar</b></span><span className="chev"><Pi.chev /></span></div>
          <div className="pm-step"><span className="n">3</span><span>Turn on <b>Microphone</b></span></div>
        </div>
        <div className="pm-actions">
          <button className="pm-allow"><Pi.gear />Open Settings</button>
          <button className="pm-not">Keep writing instead</button>
        </div>
        <div className="pm-foot">We won’t ask again this session.</div>
      </div>
    </div>
  );
}

// ── the app stays fully usable with every permission denied ──
function AllDenied(){
  const rows = [
    { ico:<Pi.mic />, t:'Microphone off', s:'Heelar Talk works in writing — type what’s present, and Heelar still meets you there.', fb:'Falls back to write mode' },
    { ico:<Pi.bellOff />, t:'Notifications off', s:'Your sessions, messages and orders all live in the app; we just won’t nudge your lock screen.', fb:'Everything shown on Today' },
    { ico:<Pi.camera />, t:'Camera & photos off', s:'Journal entries save as text; your profile uses a soft initial.', fb:'Text & initials instead' },
  ];
  return (
    <div className="pm">
      <div className="pm-panel">
        <div className="pm-panel-status"><span className="t">9:41</span><span className="r"><Pi.cell /><Pi.wifi /><Pi.batt /></span></div>
        <div className="pm-panel-scroll">
          <div className="pm-panel-eye">Nothing is gated</div>
          <div className="pm-panel-h">Heelar works fully, either way</div>
          <div className="pm-panel-p">Every permission is a convenience, never a gate. Say no to all of them and the whole of Heelar is still yours — here’s how each one quietly falls back.</div>
          <div className="pm-deny-rows">
            {rows.map((r,i)=>(
              <div key={i} className="pm-deny">
                <span className="pm-deny-ico">{r.ico}</span>
                <span className="pm-deny-t"><b>{r.t}</b><span>{r.s}</span><span className="pm-deny-fallback"><Pi.check />{r.fb}</span></span>
              </div>
            ))}
          </div>
          <div className="pm-panel-foot"><Pi.heart /><div className="t"><b>“Not now” is always allowed.</b><span>We never block, never guilt, never spring a cold prompt. You decide what to share, and you can change your mind any time.</span></div></div>
          <div style={{height:14}} />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PrimerSheet, Recovery, AllDenied });
