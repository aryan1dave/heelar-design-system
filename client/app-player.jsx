/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — The Practice Player (Phase 4 · the convergence screen)
// Everything hands off here: Today's Continue, course/journey/circle
// elements, the reel's audio, a session recording. The docking
// mini-player's full form. Three acts: ENTER (human) → PLAY (immersive,
// app falls away) → AFTERGLOW (human — reflect / book 1:1 / return to
// path). Honours the practitioner-traced content model (Luna/audio,
// Marcus/video). Native-audio table stakes (background / lock-screen /
// offline) are flagged to engineering — represented here as states.
//   medium: audio | video    act: enter | play | afterglow
//   variant: voicenote|controls|buffering|failed|offline-yes|offline-no
//          | gated | mini | lockscreen | standalone | pip
// ════════════════════════════════════════════════════════════
const { useState: usePpS, useEffect: usePpE, useRef: usePpR } = React;
const SP = "M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z";
const SP_IN = "M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z";
const PI = {
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="none" {...p}><path d={SP} fill="currentColor"/><path d={SP_IN} fill="var(--star-cut, currentColor)"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  back15:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 1 0 3-6.7"/><polyline points="3 4 3 9 8 9"/><text x="12.5" y="16" fontSize="7.5" fill="currentColor" stroke="none" fontWeight="600" textAnchor="middle">15</text></svg>,
  fwd15:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7"/><polyline points="21 4 21 9 16 9"/><text x="11.5" y="16" fontSize="7.5" fill="currentColor" stroke="none" fontWeight="600" textAnchor="middle">15</text></svg>,
  chev:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="6 9 12 15 18 9"/></svg>,
  down:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="6 9 12 15 18 9"/></svg>,
  list:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  hp:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  pen:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 4l6 6L8 22H2v-6z"/><path d="M13 5l6 6"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  share:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  dl:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>,
  dlDone:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-5"/></svg>,
  retry:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  wifi:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/><path d="M2 2l20 20" opacity="0.9"/></svg>,
  pip:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><rect x="12" y="12" width="7" height="5" rx="1" fill="currentColor"/></svg>,
  cc:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M8 11a2 2 0 0 0-2 2 2 2 0 0 0 2 2M16 11a2 2 0 0 0-2 2 2 2 0 0 0 2 2"/></svg>,
  phone:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.25 1z"/></svg>,
};

const P = {
  audio:{
    medium:'audio', who:'Luna Morales', whoWhere:'Bali', whoMod:'Sound healer', portrait:'https://i.pravatar.cc/440?img=47',
    titleLead:'First settling —', titleTail:'a twenty-minute body scan',
    tagline:'Twenty minutes of guided breath and body scan, with three soft bells. Best lain down, eyes closed, headphones if you have them.',
    voicenote:'Before we begin — let the floor take your full weight. There’s nowhere to get to.',
    cover:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=900&h=900&fit=crop', pillar:'Body', dur:1247, durLabel:'20:47',
    guidance:'Fully guided · her voice', ambient:'Forest, beneath', prep:'Best lain down · with headphones',
    chapters:[ {at:0,t:'Arriving, finding your shape'},{at:210,t:'Breath into the belly'},{at:540,t:'Body scan, head to feet'},{at:960,t:'Held silence'},{at:1140,t:'Returning to the room'} ],
    at:543, ch:2,
  },
  video:{
    medium:'video', who:'Marcus Adeyemi', whoWhere:'Cape Town', whoMod:'Somatic bodyworker', portrait:'https://i.pravatar.cc/440?img=12',
    titleLead:'On why your shoulders won’t drop —', titleTail:'and four breaths that ask them to',
    tagline:'A fourteen-minute talk on the mechanics of held tension, with a guided practice in the last six minutes. Best with headphones, feet on the floor.',
    voicenote:'You don’t need to do anything with this but watch. The practice comes later, gently.',
    cover:'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1000&h=620&fit=crop', pillar:'Body', dur:847, durLabel:'14:07',
    guidance:'Talk + practice · captions on', ambient:null, prep:'Best with headphones · seated',
    chapters:[ {at:0,t:'Where shoulders carry what we won’t say'},{at:105,t:'What’s happening, mechanically'},{at:300,t:'Four breaths, together'},{at:560,t:'A practice to keep'} ],
    at:212, ch:1,
  },
};
const fmt = (s)=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const WAVE = Array.from({length:64},(_,i)=>{ const x=Math.sin(i*1.7)*1e4; const n=(x-Math.floor(x))*.5-.25; return Math.max(.14,Math.min(1,.4+.55*Math.sin(i/63*Math.PI)+n)); });

// ════ ACT 1 · ENTERING (human) ════
function Enter({ d, variant }) {
  const gated = variant==='gated';
  return (
    <div className="pp pp-enter">
      <div className="pp-enter-bg"><img src={d.cover} alt="" /><span className="pp-enter-veil" /></div>
      <div className="pp-enter-top"><button className="pp-fab"><PI.down /></button><div className="pp-enter-eye"><PI.star />{d.medium==='audio'?'A practice to listen to':'A practice to watch'}</div><button className="pp-fab"><PI.share /></button></div>
      <div className="pp-enter-body">
        <div className="pp-enter-portrait"><img src={d.portrait} alt="" /><span className="pp-enter-avail" /></div>
        <div className="pp-enter-with">with <em>{d.who}</em></div>
        <div className="pp-enter-mod">{d.whoMod} · {d.whoWhere}</div>
        <h1 className="pp-enter-title">{d.titleLead} <em>{d.titleTail}</em></h1>
        {/* voice-note intro — you're about to sit with a person */}
        <button className="pp-voicenote"><span className="pp-vn-play"><PI.play /></span><span className="pp-vn-mid"><span className="pp-vn-l">A word from {d.who.split(' ')[0]} before you begin</span><span className="pp-vn-wave">{WAVE.slice(0,38).map((h,i)=><span key={i} style={{height:(h*100)+'%'}} />)}</span></span><span className="pp-vn-dur">0:18</span></button>
        <p className="pp-enter-tag">“{d.voicenote}”</p>
        <div className="pp-enter-prep"><span><PI.hp />{d.prep}</span>{d.ambient && <span className="pp-enter-amb"><PI.star />{d.ambient}</span>}</div>
      </div>
      {gated && <div className="pp-gate"><PI.star /><span>A taste is open to all. <strong>The full {d.durLabel} is part of Heelar+</strong> — join when it’s right, never mid-practice.</span></div>}
      <div className="pp-enter-cta">
        <div className="pp-enter-meta">{d.medium==='audio'?'Audio':'Video'} · {d.durLabel} · {d.guidance}</div>
        <button className="pp-begin"><PI.play />{gated?'Begin the free taste':'Begin'}</button>
      </div>
    </div>
  );
}

// ════ ACT 2 · PLAYING (immersive — the app falls away) ════
function Play({ d, variant }) {
  const [controls,setControls] = usePpS(variant==='controls'||variant==='buffering'||variant==='failed'||variant==='pip');
  const video = d.medium==='video';
  const buffering = variant==='buffering', failed = variant==='failed', pip = variant==='pip';
  const prog = d.at/d.dur;
  return (
    <div className={"pp pp-play"+(video?' video':'')+(controls?' show':'')} onClick={()=>setControls(c=>!c)}>
      <div className="pp-play-bg">{video && <img src={d.cover} alt="" />}<span className="pp-play-veil" /></div>
      {/* breathing ambient orb (audio) */}
      {!video && !failed && <div className="pp-orb"><span className="pp-orb-ring r1" /><span className="pp-orb-ring r2" /><span className="pp-orb-core"><img src={d.cover} alt="" /></span></div>}

      {failed ? (
        <div className="pp-fail">
          <span className="pp-fail-ico"><PI.warn /></span>
          <div className="pp-fail-t">The audio caught for a moment</div>
          <div className="pp-fail-s">Nothing’s lost — you’re still at {fmt(d.at)}. Let’s try that again.</div>
          <button className="pp-fail-btn"><PI.retry />Resume from {fmt(d.at)}</button>
        </div>
      ) : (<>
        {/* top: recede chrome */}
        <div className="pp-play-top">
          <button className="pp-fab ghost"><PI.down /></button>
          <div className="pp-play-now"><span className="pp-play-with">with {d.who.split(' ')[0]}</span><span className="pp-play-ch">{d.chapters[d.ch].t}</span></div>
          <button className="pp-fab ghost">{video?<PI.pip />:<PI.list />}</button>
        </div>
        {/* center: the held practice */}
        {buffering ? (
          <div className="pp-buffer"><span className="pp-buffer-pulse"><PI.star /></span><span className="pp-buffer-l">finding the thread…</span></div>
        ) : (
          <div className="pp-play-center">
            {!controls && <div className="pp-play-breath"><span className="pp-breath-word">breathe</span></div>}
          </div>
        )}
        {video && <div className="pp-cc">{d.chapters[d.ch].t}</div>}
        {/* bottom: minimal controls (fade) */}
        <div className="pp-play-ctrl">
          <div className="pp-scrub"><span className="pp-scrub-fill" style={{width:(prog*100)+'%'}}><span className="pp-scrub-dot" /></span>{d.chapters.map((c,i)=><span key={i} className="pp-scrub-tick" style={{left:(c.at/d.dur*100)+'%'}} />)}</div>
          <div className="pp-time"><span>{fmt(d.at)}</span><span className="pp-time-ch">you’re in <em>{d.chapters[d.ch].t.toLowerCase()}</em></span><span>−{fmt(d.dur-d.at)}</span></div>
          <div className="pp-transport"><button className="pp-tbtn"><PI.back15 /></button><button className="pp-play-big"><PI.pause /></button><button className="pp-tbtn"><PI.fwd15 /></button></div>
          <div className="pp-play-foot"><button className="pp-foot-chip"><PI.bell />Bells · every 5 min</button>{!video && <button className="pp-foot-chip"><PI.star />{d.ambient}</button>}{video && <button className="pp-foot-chip"><PI.cc />Captions</button>}</div>
        </div>
      </>)}
    </div>
  );
}

// ════ ACT 3 · AFTERGLOW (human — finishing is the feature) ════
function Afterglow({ d, variant }) {
  const fromPath = variant!=='standalone';
  return (
    <div className="pp pp-after">
      <div className="pp-after-bg"><img src={d.cover} alt="" /><span className="pp-after-veil" /></div>
      <div className="pp-after-inner">
        <div className="pp-after-mark"><PI.star /></div>
        <div className="pp-after-eye">That’s the practice</div>
        <h2 className="pp-after-h">Stay a moment <em>before the day comes back</em></h2>
        <p className="pp-after-p">Three slow breaths, in your own time. {d.who.split(' ')[0]} is here whenever you’d like to go deeper.</p>
        <div className="pp-after-actions">
          <button className="pp-after-act primary"><span className="pp-aa-ico"><PI.pen /></span><span className="pp-aa-mid"><span className="pp-aa-t">Reflect on this</span><span className="pp-aa-s">A line in your journal, while it’s close</span></span><PI.arr /></button>
          <button className="pp-after-act"><span className="pp-aa-ico"><img src={d.portrait} alt="" /></span><span className="pp-aa-mid"><span className="pp-aa-t">Sit with {d.who.split(' ')[0]}, one to one</span><span className="pp-aa-s">Book a private hour · from £75</span></span><PI.arr /></button>
          {fromPath && <button className="pp-after-act"><span className="pp-aa-ico path"><PI.arr /></span><span className="pp-aa-mid"><span className="pp-aa-t">Return to your path</span><span className="pp-aa-s">Breath &amp; Body · this marks lesson 8 done</span></span><PI.arr /></button>}
        </div>
        <button className="pp-after-replay"><PI.retry />Replay this practice</button>
      </div>
    </div>
  );
}

// ════ docking mini-player (the same object, smaller) ════
function Mini({ d }) {
  const prog = d.at/d.dur;
  return (
    <div className="pp-miniwrap">
      <div className="pp-mini-demo">a tap rises back to the full player · drag down docks it here</div>
      <div className="pp-mini">
        <span className="pp-mini-cover"><img src={d.cover} alt="" /></span>
        <span className="pp-mini-mid"><span className="pp-mini-t">{d.titleLead} {d.titleTail}</span><span className="pp-mini-w">with {d.who.split(' ')[0]} · {d.chapters[d.ch].t.toLowerCase()}</span></span>
        <button className="pp-mini-play"><PI.pause /></button>
        <span className="pp-mini-bar" style={{width:(prog*100)+'%'}} />
      </div>
      <div className="pp-tabbar-stub">{['Today','Discover','','Practice','You'].map((t,i)=> i===2 ? <span key={i} className="pp-tab-star"><PI.star /></span> : <span key={i} className={"pp-tab"+(t==='Practice'?' on':'')}>{t}</span>)}</div>
    </div>
  );
}

// ════ lock-screen now-playing (background audio — engineering dep) ════
function LockScreen({ d }) {
  const prog = d.at/d.dur;
  return (
    <div className="pp-lock">
      <img className="pp-lock-bg" src={d.cover} alt="" /><span className="pp-lock-veil" />
      <div className="pp-lock-time"><span className="pp-lock-clock">9:41</span><span className="pp-lock-date">Tuesday 3 June</span></div>
      <div className="pp-lock-np">
        <div className="pp-lock-art"><img src={d.cover} alt="" /></div>
        <div className="pp-lock-meta"><div className="pp-lock-t">{d.titleLead} {d.titleTail}</div><div className="pp-lock-w">{d.who} · Heelar</div></div>
        <div className="pp-lock-scrub"><span style={{width:(prog*100)+'%'}} /></div>
        <div className="pp-lock-times"><span>{fmt(d.at)}</span><span>−{fmt(d.dur-d.at)}</span></div>
        <div className="pp-lock-tp"><button><PI.back15 /></button><button className="big"><PI.pause /></button><button><PI.fwd15 /></button></div>
      </div>
      <div className="pp-lock-note"><PI.star />Heelar · plays on, screen locked</div>
    </div>
  );
}

// offline (downloaded vs not)
function Offline({ d, has }) {
  return (
    <div className="pp pp-enter">
      <div className="pp-enter-bg"><img src={d.cover} alt="" /><span className="pp-enter-veil" /></div>
      <div className="pp-enter-top"><button className="pp-fab"><PI.down /></button><div className="pp-enter-eye"><PI.wifi />Offline</div><span style={{width:40}} /></div>
      <div className="pp-enter-body">
        <div className="pp-enter-portrait"><img src={d.portrait} alt="" /></div>
        <div className="pp-enter-with">with <em>{d.who}</em></div>
        <h1 className="pp-enter-title">{d.titleLead} <em>{d.titleTail}</em></h1>
        {has ? (
          <div className="pp-off-ok"><PI.dlDone /><span><strong>Saved on your phone</strong> — this plays with no signal at all. Begin whenever you’re ready.</span></div>
        ) : (
          <div className="pp-off-no"><PI.wifi /><span><strong>Not saved for offline yet.</strong> You’re without signal — but two practices you saved are ready below.</span></div>
        )}
      </div>
      {has ? (
        <div className="pp-enter-cta"><div className="pp-enter-meta">Audio · {d.durLabel} · downloaded</div><button className="pp-begin"><PI.play />Begin offline</button></div>
      ) : (
        <div className="pp-off-list"><div className="pp-off-list-l">Ready offline</div>{[['A morning attunement','12 min'],['Body-scan for sleep','20 min']].map((r,i)=><button key={i} className="pp-off-item"><span className="pp-off-item-ico"><PI.dlDone /></span><span className="pp-off-item-mid"><span>{r[0]}</span><span>{r[1]} · saved</span></span><PI.play /></button>)}</div>
      )}
    </div>
  );
}

// ════ landscape video (rotated — full-bleed cinema) ════
function Landscape({ d }) {
  const prog = d.at/d.dur;
  return (
    <div className="pp-land">
      <video className="pp-land-bg" poster={d.cover} />
      <img className="pp-land-bg" src={d.cover} alt="" /><span className="pp-land-veil" />
      <div className="pp-land-top"><button className="pp-fab ghost"><PI.down /></button><div className="pp-land-now"><span className="pp-land-w">with {d.who.split(' ')[0]}</span><span className="pp-land-ch">{d.chapters[d.ch].t}</span></div><button className="pp-fab ghost"><PI.pip /></button></div>
      <div className="pp-land-ctrl">
        <div className="pp-land-transport"><button className="pp-tbtn"><PI.back15 /></button><button className="pp-play-big"><PI.pause /></button><button className="pp-tbtn"><PI.fwd15 /></button></div>
        <div className="pp-scrub">{<span className="pp-scrub-fill" style={{width:(prog*100)+'%'}}><span className="pp-scrub-dot" /></span>}{d.chapters.map((c,i)=><span key={i} className="pp-scrub-tick" style={{left:(c.at/d.dur*100)+'%'}} />)}</div>
        <div className="pp-land-times"><span>{fmt(d.at)}</span><span className="pp-land-cap"><PI.cc />Captions on</span><span>−{fmt(d.dur-d.at)}</span></div>
      </div>
    </div>
  );
}

function PracticePlayer({ medium='audio', act='enter', variant='default', preview=false }) {
  const d = P[medium] || P.audio;
  if (act==='landscape') return <Landscape d={P.video} />;
  if (act==='mini') return <Mini d={d} />;
  if (act==='lockscreen') return <LockScreen d={d} />;
  if (act==='offline') return <Offline d={d} has={variant!=='offline-no'} />;
  if (act==='play') return <Play d={d} variant={variant} />;
  if (act==='afterglow') return <Afterglow d={d} variant={variant} />;
  return <Enter d={d} variant={variant} />;
}
window.PracticePlayer = PracticePlayer;
