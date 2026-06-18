/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — The felt layer (app-only). The OS-level details that make
// Heelar feel like a premium 2026 app: calm haptics (soothe, not
// reward-buzz), ambient widgets that invite (never nag — no counts/
// badges/streaks), Live Activities + Dynamic Island that honestly
// mirror the docking player and end cleanly, and lifecycle fit —
// reopen exactly where they left, full dark mode (no light flash),
// Dynamic Type that flexes without clipping, interruptions that
// pause → resume → restore.  Calm, not gamified.
// ════════════════════════════════════════════════════════════
const { useState: useFtS, useEffect: useFtE, useRef: useFtR } = React;

const STAR_OUT = "M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z";
const STAR_IN = "M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z";
const Star = ({ cut = true }) => (
  <span className="ft-star"><svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true"><path d={STAR_OUT} fill="currentColor" />{cut && <path d={STAR_IN} fill="var(--star-inner,#fff)" />}</svg></span>
);

const I = {
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5.5v13l11-6.5z"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6.5" y="5.5" width="3.6" height="13" rx="1.2"/><rect x="13.9" y="5.5" width="3.6" height="13" rx="1.2"/></svg>,
  practice:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20c-4 0-8-2.5-8-6 1.6.2 3 .8 4 1.6C7.5 11 9 8.5 12 6c3 2.5 4.5 5 4 9.6 1-.8 2.4-1.4 4-1.6 0 3.5-4 6-8 6z"/></svg>,
  breath:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12.5l4.2 4.2L19 7"/></svg>,
  replay:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>,
  phone:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 3h3.5l1.5 4.5-2 1.5a13 13 0 0 0 6 6l1.5-2 4.5 1.5V20a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z"/></svg>,
  moon:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/></svg>,
  sun:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/></svg>,
  type:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 7V5h16v2M9 19h6M12 5v14"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 20a2 2 0 0 0 4 0"/></svg>,
  circle:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="9" r="3"/><circle cx="16" cy="14" r="3"/><path d="M3 20c.5-2.4 2.4-4 5-4M12 20c.4-1.8 1.8-3 4-3"/></svg>,
};

// soft single-bump waveform (calm — NOT a dense buzz)
const WaveCalm = () => (
  <svg viewBox="0 0 46 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M1 12h13c3 0 4-9 8-9s5 18 8 18 4-9 6-9h3" opacity=".9"/></svg>
);
const WaveBuild = () => (
  <svg viewBox="0 0 46 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M1 12c6 0 7-1 10-3s5-5 10-5 6 3 9 3h5"/></svg>
);

function FtStatus({ dark }) {
  return (
    <div className={"ft-status" + (dark ? ' on-dark' : '')}>
      <span className="ft-status-time">9:41</span>
      <span className="ft-status-r">
        <svg viewBox="0 0 20 12" className="ft-st-ico"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill="currentColor"/><rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity=".4"/></svg>
        <svg viewBox="0 0 18 13" className="ft-st-ico"><path d="M9 11.5 1.5 4A10.5 10.5 0 0 1 9 1a10.5 10.5 0 0 1 7.5 3L9 11.5Z" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5"/><path d="M9 11.5 4.7 7.2A6 6 0 0 1 9 5.4a6 6 0 0 1 4.3 1.8L9 11.5Z" fill="currentColor"/></svg>
        <span className="ft-st-batt"><span className="ft-st-batt-f" /></span>
      </span>
    </div>
  );
}

const WALL = 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=900&h=1900&fit=crop';

// ════════════════ 1 · CALM HAPTICS ════════════════

// The arrival orb — breathes; a single gentle confirm on press (not a buzz).
function ArriveOrb() {
  const [go, setGo] = useFtS(false);
  const [show, setShow] = useFtS(false);
  function tap() {
    setGo(false); setShow(false);
    requestAnimationFrame(() => { setGo(true); setShow(true); });
    if (navigator.vibrate) try { navigator.vibrate(18); } catch {}
    setTimeout(() => setShow(false), 1400);
  }
  return (
    <div className="ft-hap">
      <FtStatus dark />
      <div className="ft-hap-body">
        <div className="ft-hap-eye">A single gentle tap</div>
        <div className="ft-hap-title">Arrive</div>
        <div className="ft-orb-wrap">
          <span className="ft-orb-halo" />
          <span className={"ft-confirm-ring" + (go ? ' go' : '')} onAnimationEnd={() => setGo(false)} />
          <button className="ft-orb" onClick={tap} aria-label="Arrive"><Star /></button>
        </div>
        <div className={"ft-hap-tap" + (show ? ' show' : '')}>· one soft confirm ·</div>
        <div className="ft-hap-note">A soft pulse as it's pressed — never a celebratory buzz. Tap the orb to feel it.</div>
      </div>
    </div>
  );
}

// Hold-to-release (Journal's Release ritual) — a slow felt build → release.
function ReleaseRitual() {
  const [holding, setHolding] = useFtS(false);
  const [burst, setBurst] = useFtS(false);
  const [done, setDone] = useFtS(false);
  const t = useFtR(null);
  function start() {
    setBurst(false); setDone(false); setHolding(true);
    t.current = setTimeout(() => { setHolding(false); setBurst(true); setDone(true);
      if (navigator.vibrate) try { navigator.vibrate([14, 60, 30]); } catch {} }, 1850);
  }
  function end() { if (t.current) clearTimeout(t.current); if (!done) setHolding(false); }
  useFtE(() => () => t.current && clearTimeout(t.current), []);
  return (
    <div className="ft-hap">
      <FtStatus dark />
      <div className="ft-hap-body">
        <div className="ft-hap-eye">Release ritual · Journal</div>
        <div className="ft-hap-title">Hold to let it go</div>
        <div className={"ft-release" + (holding ? ' holding' : '')}>
          <svg className="ft-release-fill" viewBox="0 0 174 174"><circle className="ft-release-ring-bg" cx="87" cy="87" r="85"/><circle className="ft-release-ring-fg" cx="87" cy="87" r="85"/></svg>
          <span className={"ft-release-burst" + (burst ? ' go' : '')} onAnimationEnd={() => setBurst(false)} />
          <button className="ft-release-core"
            onPointerDown={start} onPointerUp={end} onPointerLeave={end}>
            <span>{done ? 'Released' : holding ? 'Keep holding…' : 'Press &\nhold'}</span>
          </button>
        </div>
        <div className="ft-hap-note">A slow build you can feel, then a single soft release — never a streak buzz. Press and hold.</div>
      </div>
    </div>
  );
}

// The calm map — every haptic moment, with its soft waveform.
function HapticMap() {
  const rows = [
    ['Booking placed', 'a gentle tap as it confirms', 'soft confirm', 'calm'],
    ['Circle joined', 'one quiet tap of welcome', 'soft confirm', 'calm'],
    ['Arrival orb', 'a soft pulse as it breathes', 'soft pulse', 'calm'],
    ['Release ritual', 'a slow felt build → release', 'build · release', 'build'],
    ['Mark a lesson done', 'a quiet single tap', 'soft confirm', 'calm'],
    ['Pull to refresh', 'a breath at the top', 'breath', 'calm'],
    ['Sheet snap', 'a barely-there settle', 'snap', 'calm'],
  ];
  return (
    <div className="ft-map">
      <div className="ft-map-head">
        <div className="ft-map-eye">Calm, not casino</div>
        <div className="ft-map-h">Haptics only where they confirm a real moment</div>
      </div>
      <div className="ft-map-list">
        {rows.map(([a, b, k, w]) => (
          <div className="ft-map-row" key={a}>
            <span className="ft-wave">{w === 'build' ? <WaveBuild /> : <WaveCalm />}</span>
            <span className="ft-map-t"><span className="a">{a}</span><span className="b">{b}</span></span>
            <span className="ft-map-kind">{k}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Calm vs casino — what we do, what we never do.
function CalmVsCasino() {
  return (
    <div className="ft-vs">
      <div>
        <div className="ft-vs-eye">The discipline</div>
        <div className="ft-vs-h">Soothe, never stimulate</div>
      </div>
      <div className="ft-vs-col calm">
        <div className="ft-vs-lab"><span className="ft-vs-dot" />Heelar — calm haptics</div>
        <div className="ft-vs-item"><span className="ft-vs-chk"><I.check style={{width:15,height:15}}/></span>Gentle, sparing, meaningful</div>
        <div className="ft-vs-item"><span className="ft-vs-chk"><I.check style={{width:15,height:15}}/></span>Only where they accompany a real moment</div>
        <div className="ft-vs-item"><span className="ft-vs-chk"><I.check style={{width:15,height:15}}/></span>Respects the system haptic setting</div>
      </div>
      <div className="ft-vs-col casino">
        <div className="ft-vs-lab"><span className="ft-vs-dot" />Never — casino haptics</div>
        <div className="ft-vs-item"><span className="ft-vs-x">✕</span>Rapid, buzzy, achievement buzzes</div>
        <div className="ft-vs-item"><span className="ft-vs-x">✕</span>Streak / reward stimulation</div>
        <div className="ft-vs-item"><span className="ft-vs-x">✕</span>A haptic on every single tap</div>
      </div>
      <div className="ft-vs-foot">Subtle haptics lift engagement — but ours <b>soothe</b>, they don't reward-buzz. Sparse and intentional, off entirely when the system says so.</div>
    </div>
  );
}

// ════════════════ 2 · WIDGETS ════════════════

function HsBg({ dark, children }) {
  return (
    <div className="ft-hs" style={{ backgroundImage: `url(${WALL})` }}>
      <div className="ft-hs-scrim" style={{ background: `linear-gradient(rgba(20,16,11,${dark ? .5 : .28}),rgba(20,16,11,${dark ? .62 : .4}))` }} />
      <div className="ft-hs-inner">{children}</div>
    </div>
  );
}
const DOCK = ['#3b82f6', '#22c55e', '#a855f7', '#f59e0b'];

function WidgetSmallInvite() {
  return (
    <div className="ft-wg small">
      <span className="ft-wg-mark"><Star /></span>
      <div className="ft-wg-eye">Today</div>
      <div className="ft-wg-line">A small arrival, whenever you're ready.</div>
      <div className="ft-wg-foot"><span className="ft-wg-th" style={{width:30,height:30,borderRadius:9}}><Star /></span><span className="lab">Arrive</span></div>
    </div>
  );
}
function WidgetSmallContinue() {
  return (
    <div className="ft-wg small">
      <span className="ft-wg-mark"><Star /></span>
      <div className="ft-wg-eye">Continue</div>
      <div className="ft-wg-cont" style={{ marginTop: 12 }}><span className="ft-wg-th"><I.practice /></span></div>
      <div className="ft-wg-pname" style={{ position: 'absolute', left: 18, bottom: 38, right: 18 }}>Breath &amp; Body</div>
      <div className="ft-wg-foot"><span className="lab">Week 3 · pick up where you left off</span></div>
    </div>
  );
}
function WidgetMedium() {
  return (
    <div className="ft-wg medium">
      <div className="ft-wg-grid">
        <div className="ft-wg-col">
          <div className="ft-wg-k">Next session</div>
          <div className="ft-wg-cd">in 2<small> h</small></div>
          <div className="ft-wg-when">Grief &amp; the body</div>
          <div className="ft-wg-with">4:00pm · with Marcus</div>
        </div>
        <div className="ft-wg-col">
          <div className="ft-wg-k">A practice</div>
          <div className="ft-wg-cont" style={{ marginTop: 2 }}><span className="ft-wg-th"><I.breath /></span></div>
          <div className="ft-wg-pname">A breath before the day</div>
          <div className="ft-wg-pmeta">3 min · whenever</div>
        </div>
      </div>
      <span className="ft-wg-mark"><Star /></span>
    </div>
  );
}
function WidgetEmpty() {
  return (
    <div className="ft-wg medium" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <span className="ft-wg-mark"><Star /></span>
      <div style={{ maxWidth: '74%' }}>
        <span className="ft-wg-th" style={{ margin: '0 auto 10px' }}><I.breath /></span>
        <div className="ft-wg-line" style={{ marginTop: 0 }}>Nothing on today. A breath, if you'd like one.</div>
      </div>
    </div>
  );
}

// home screen with a placed widget
function WidgetHome({ which = 'medium' }) {
  return (
    <HsBg>
      <FtStatus dark />
      <div className="ft-hs-pad">
        {which === 'medium' && <WidgetMedium />}
        {which === 'empty' && <WidgetEmpty />}
        {which === 'small' && (
          <div style={{ display: 'flex', gap: 20 }}><WidgetSmallInvite /><WidgetSmallContinue /></div>
        )}
      </div>
      <div className="ft-hs-approw">
        <div className="ft-hs-app"><span className="ic heelar"><Star /></span><span className="nm">Heelar</span></div>
        {['#3b82f6','#ef4444','#06b6d4'].map((c,i)=><div className="ft-hs-app" key={i}><span className="ic" style={{background:c}} /><span className="nm">{['Mail','Photos','Notes'][i]}</span></div>)}
      </div>
      <div className="ft-hs-dock">{DOCK.map((c, i) => <span className="ic" key={i} style={{ background: c }} />)}</div>
    </HsBg>
  );
}

// lock screen — circular + inline widgets, calm objects (no badges)
function LockWidgets() {
  return (
    <div className="ft-ls" style={{ backgroundImage: `url(${WALL})` }}>
      <div className="ft-ls-scrim" />
      <div className="ft-ls-top"><span>Tue 6 June</span><span>9:41</span></div>
      <div className="ft-ls-clock">
        <div className="ft-ls-date">Tuesday, 6 June</div>
        <div className="ft-ls-time">9:41</div>
      </div>
      <div className="ft-ls-circ-row">
        <div className="ft-ls-circ"><span className="big">2h</span><span className="sm">next session</span></div>
        <div className="ft-ls-circ"><Star /><span className="sm">a breath</span></div>
        <div className="ft-ls-circ"><I.practice style={{width:18,height:18}} /><span className="sm">continue</span></div>
      </div>
      <div className="ft-ls-rect">
        <Star />
        <span className="t"><span className="a">A small arrival, whenever you're ready</span><span className="b">Today · tap to arrive</span></span>
      </div>
    </div>
  );
}

// ════════════════ 3 · LIVE ACTIVITY + DYNAMIC ISLAND ════════════════

function DynamicIsland({ variant = 'practice', expanded = false }) {
  const isSession = variant === 'session';
  return (
    <div className="ft-di-stage" style={{ backgroundImage: `url(${WALL})` }}>
      <div className="ft-di-scrim" />
      <div className="ft-di-slot">
        {expanded ? (
          <div className="ft-island expanded">
            <div className="ft-di-top">
              <span className="ft-di-art">{isSession ? <I.circle style={{ width: 24, height: 24, color: '#f3ece0' }} /> : <Star />}</span>
              <span className="ft-di-meta">
                <span className="a">{isSession ? 'Grief & the body' : 'A breath before the day'}</span>
                <span className="b">{isSession ? 'Room opens soon · with Marcus' : 'with Marcus · breathwork'}</span>
              </span>
              <span className="ft-di-btn">{isSession ? <I.bell /> : <I.pause />}</span>
            </div>
            <div className="ft-di-prog">
              <div className="ft-di-bar"><i style={{ width: isSession ? '88%' : '46%' }} /></div>
              <div className="ft-di-times">{isSession ? <><span>opens in</span><span>4:00</span></> : <><span>1:23</span><span>-1:37</span></>}</div>
            </div>
          </div>
        ) : (
          <div className="ft-island compact">
            <span className="ico">{isSession ? <I.circle style={{ width: 15, height: 15, color: '#f3ece0' }} /> : <Star />}</span>
            <span className="prog">{isSession ? 'in 4m' : '1:23'}</span>
          </div>
        )}
      </div>
      <div className="ft-di-cap">{expanded
        ? (isSession ? 'Long-press — the session is nearing. Honest controls; tap to join when the room opens.' : 'Long-press — the docking player, at OS level. Tap to drop back into the practice.')
        : (isSession ? 'A session today, counting down quietly in the Island.' : 'A practice playing — it lives in the Island. Tap to return.')}</div>
    </div>
  );
}

// lock-screen Live Activity
function LiveActivityLock({ variant = 'practice', joinable = false }) {
  const isSession = variant === 'session';
  return (
    <div className="ft-ls" style={{ backgroundImage: `url(${WALL})` }}>
      <div className="ft-ls-scrim" />
      <div className="ft-ls-top"><span>Tue 6 June</span><span>9:41</span></div>
      <div className="ft-ls-clock"><div className="ft-ls-time" style={{ fontSize: 60 }}>9:41</div></div>
      <div style={{ flex: 1 }} />
      <div className="ft-la" style={{ marginBottom: 30 }}>
        <div className="ft-la-row">
          <span className={"ft-la-art" + (isSession ? ' session' : '')}>{isSession ? <I.circle /> : <Star />}</span>
          <span className="ft-la-meta">
            <span className="ft-la-eye">{isSession ? (joinable ? 'The room is open' : 'Session today') : 'Now playing'}</span>
            <span className="a">{isSession ? 'Grief & the body' : 'A breath before the day'}</span>
            <span className="b">with Marcus</span>
          </span>
          {isSession
            ? (joinable ? null : <span className="ft-la-cd">4:00</span>)
            : <span className="ft-la-ctrl"><I.pause /></span>}
        </div>
        {isSession
          ? (joinable
              ? <button className="ft-la-join">Join the room</button>
              : <div className="ft-la-bar"><i style={{ width: '88%' }} /></div>)
          : <div className="ft-la-bar"><i style={{ width: '46%' }} /></div>}
      </div>
    </div>
  );
}

// ends cleanly — no lingering
function EndsCleanly() {
  return (
    <div className="ft-end" style={{ backgroundImage: `url(${WALL})` }}>
      <div className="ft-ls-scrim" />
      <div className="ft-ls-top"><span>Tue 6 June</span><span>9:41</span></div>
      <div className="ft-ls-clock"><div className="ft-ls-time" style={{ fontSize: 60 }}>9:42</div></div>
      <div className="ft-end-toast">
        <div className="ft-end-chk"><I.check /></div>
        <span className="a">That's complete.</span>
        <span className="b ft-heart">The activity clears itself — nothing left lingering on your screen.</span>
      </div>
    </div>
  );
}

// ════════════════ 4 · LIFECYCLE & SYSTEM FIT ════════════════

// state restoration — reopen exactly where they left (mid-practice resumes)
function StateRestore({ dark = false }) {
  return (
    <div className={"ft-rs" + (dark ? ' dark' : '')}>
      <FtStatus dark={dark} />
      <span className="ft-rs-tag">Reopened — not retraced</span>
      <div className="ft-rs-body">
        <div className="ft-rs-eye">Where you left off</div>
        <div className="ft-rs-h">Right back into the breath</div>
        <div className="ft-rs-sub">You closed the app mid-practice. It resumes exactly here.</div>
        <div className="ft-rs-player">
          <div className="ft-rs-pl-top">
            <span className="ft-rs-art"><Star /></span>
            <span className="ft-rs-pl-meta"><span className="a">A breath before the day</span><span className="b">with Marcus · breathwork</span></span>
          </div>
          <div className="ft-rs-pl-bar"><i style={{ width: '46%' }} /></div>
          <div className="ft-rs-pl-times"><span>1:23</span><span>-1:37</span></div>
        </div>
        <span className="ft-rs-chip"><I.check />Scroll, draft &amp; player position — all held</span>
      </div>
    </div>
  );
}

// dark mode — every screen has a dark variant; no light flash
function DarkModeToggle() {
  const [dark, setDark] = useFtS(true);
  return (
    <div className={"ft-dm " + (dark ? 'dark' : 'light')}>
      <button className="ft-dm-toggle" onClick={() => setDark(d => !d)}>
        {dark ? <I.moon /> : <I.sun />}{dark ? 'Dark' : 'Light'} · tap to switch
      </button>
      <StateRestore dark={dark} />
    </div>
  );
}

// dynamic type — slider drives a reading surface that flexes, never clips
function DynamicType() {
  const [v, setV] = useFtS(1);
  const pct = Math.round(v * 100);
  return (
    <div className="ft-dt" style={{ '--dt': v }}>
      <FtStatus />
      <div className="ft-dt-read">
        <div className="ft-dt-eye">Reading · the blog</div>
        <div className="ft-dt-h">The body keeps its own time</div>
        <div className="ft-dt-p">Healing rarely arrives on a schedule. It moves at the pace of a slow exhale — and the page should move with it.</div>
        <div className="ft-dt-p">However large you set your text, the layout flexes to meet you. Nothing clips, nothing crowds; the reading simply makes room.</div>
      </div>
      <div className="ft-dt-ctrl">
        <div className="ft-dt-lab"><span><I.type style={{ width: 14, height: 14, verticalAlign: -2, marginRight: 6 }} />Text size</span><b>{pct}%</b></div>
        <input className="ft-dt-slider" type="range" min="0.85" max="1.6" step="0.05" value={v} onChange={e => setV(+e.target.value)} />
      </div>
    </div>
  );
}

// interruption — call pauses audio → resumes → state intact
const INT_STEPS = [
  { icon: 'play', t: 'A practice, playing', b: 'Background audio carries on, even with the screen locked.' },
  { icon: 'call', t: 'A call comes in', b: 'The audio pauses on its own — gently, the moment the call arrives.' },
  { icon: 'pause', t: 'Held, not lost', b: 'It waits exactly where it was. Nothing resets, nothing restarts.' },
  { icon: 'play', t: 'Back, and resumed', b: 'The call ends, you return — and the breath picks up from 1:23.' },
];
function Interruption() {
  const [step, setStep] = useFtS(0);
  const timers = useFtR([]);
  function run() {
    timers.current.forEach(clearTimeout); timers.current = [];
    setStep(0);
    [1, 2, 3].forEach((s, i) => timers.current.push(setTimeout(() => setStep(s), 2000 * (i + 1))));
  }
  useFtE(() => { run(); return () => timers.current.forEach(clearTimeout); }, []);
  const cur = INT_STEPS[step];
  return (
    <div className="ft-int">
      <FtStatus dark />
      <div className="ft-int-stage">
        {INT_STEPS.map((s, i) => (
          <div className={"ft-int-step" + (i === step ? ' on' : '')} key={i}>
            <span className={"ft-int-icon " + s.icon}>
              {s.icon === 'call' ? <I.phone /> : s.icon === 'pause' ? <I.pause /> : <I.play />}
            </span>
            <span className="ft-int-t">{s.t}</span>
            <span className="ft-int-b">{s.b}</span>
          </div>
        ))}
        <div className="ft-int-prog">
          <div className="lab">{step === 1 || step === 2 ? 'Paused · 1:23' : '1:23 / 3:00'}</div>
          <div className="track"><i style={{ opacity: step === 1 || step === 2 ? .5 : 1 }} /></div>
        </div>
      </div>
      <div className="ft-int-dots">{INT_STEPS.map((_, i) => <i className={i === step ? 'on' : ''} key={i} />)}</div>
      <button className="ft-replay" onClick={run}><I.replay />Replay</button>
    </div>
  );
}

Object.assign(window, {
  ArriveOrb, ReleaseRitual, HapticMap, CalmVsCasino,
  WidgetHome, WidgetSmallInvite, WidgetSmallContinue, WidgetMedium, WidgetEmpty, LockWidgets,
  DynamicIsland, LiveActivityLock, EndsCleanly,
  StateRestore, DarkModeToggle, DynamicType, Interruption,
  FeltStar: Star,
});
