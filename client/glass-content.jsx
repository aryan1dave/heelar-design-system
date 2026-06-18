/* global React, GI, GStar */
// ════════════════════════════════════════════════════════════════════
// HEELAR — GLASS SHELL · content surfaces for the master examples.
// Real warm-sand content so the chrome has something honest to sit over.
// (Self-contained; uses the project's local imagery in ../assets.)
// ════════════════════════════════════════════════════════════════════
const A = '../assets';

// ── TODAY — standard screen · arrival orb + Heelar Talk + the set ──
function TodaySurface(){
  return (
    <div className="gc gc-today">
      <p className="gc-eye">Friday evening · the light is going soft</p>
      <h1 className="gc-greet">Welcome back, <em>Maya</em></h1>

      <div className="gc-arrive">
        <button className="gc-orb" aria-label="Arrive — check in with Heelar"><GI.mic /></button>
        <p className="gc-arrive-h">What’s present for you right now?</p>
        <p className="gc-arrive-sub">Tap to speak, or write a line — I’ll reflect once, then step back.</p>
      </div>

      <div className="gc-talk">
        <span className="gc-talk-mark"><GStar cut="var(--green-mist)" /></span>
        <span>
          <span className="gc-talk-t" style={{display:'block'}}>I’m here whenever you want to talk</span>
          <span className="gc-talk-s">Heelar Talk · a calm conversation, not a chatbot</span>
        </span>
        <span className="gc-talk-arr"><GI.arr /></span>
      </div>

      <p className="gc-shelf-h">Pick up where you left</p>
      <div className="gc-card" style={{'--bar':'var(--royale-green)'}}>
        <div className="gc-card-row">
          <span className="gc-card-cover"><img src={`${A}/tile-2.jpg`} alt="" /></span>
          <span className="gc-card-meta">
            <p className="gc-card-kick">Practice · 6 min left</p>
            <p className="gc-card-title">Settling the evening nervous system</p>
            <p className="gc-card-by">with Priya Anand</p>
          </span>
        </div>
        <span className="gc-card-prog"><span style={{width:'68%'}} /></span>
      </div>

      <p className="gc-shelf-h">A session tonight</p>
      <div className="gc-card" style={{'--bar':'var(--royale-green)'}}>
        <div className="gc-card-row">
          <span className="gc-card-cover"><img src={`${A}/portrait-1.jpg`} alt="" /></span>
          <span className="gc-card-meta">
            <p className="gc-card-kick">Session · 7:30pm</p>
            <p className="gc-card-title">Grief, gently held</p>
            <p className="gc-card-by">with Daniel Okafor</p>
            <span className="gc-card-pill"><span style={{width:6,height:6,borderRadius:6,background:'currentColor'}} />Opens in 40 min</span>
          </span>
        </div>
      </div>

      <p className="gc-shelf-h">Drawn from your people</p>
      <div className="gc-card" style={{'--bar':'var(--purple-900)'}}>
        <div className="gc-card-row">
          <span className="gc-card-cover"><img src={`${A}/tile-4.jpg`} alt="" /></span>
          <span className="gc-card-meta">
            <p className="gc-card-kick">Course · 8 lessons</p>
            <p className="gc-card-title">Coming home to the body</p>
            <p className="gc-card-by">with Lena Maro</p>
          </span>
        </div>
      </div>
      <div className="gc-card" style={{'--bar':'var(--teal-600)'}}>
        <div className="gc-card-row">
          <span className="gc-card-cover"><img src={`${A}/tile-6.jpg`} alt="" /></span>
          <span className="gc-card-meta">
            <p className="gc-card-kick">Circle · meets Sundays</p>
            <p className="gc-card-title">The slow-morning circle</p>
            <p className="gc-card-by">14 fellow travellers</p>
          </span>
        </div>
      </div>
    </div>
  );
}

// ── HERO-TOPPED — practitioner profile · clear over the cover, glass on scroll ──
function HeroDetail(){
  return (
    <div className="gc">
      <div className="gc-hero">
        <img src={`${A}/cover-bali.jpg`} alt="" />
        <span className="gc-hero-veil" />
        <div className="gc-hero-text">
          <p className="gc-hero-eye">Breathwork · trauma-informed · Bali</p>
          <h1 className="gc-hero-name">Priya <em>Anand</em></h1>
        </div>
      </div>
      <div className="gc-detail">
        <p className="gc-heartline">Where the breath leads, the body follows it home.</p>
        <p className="gc-body">Eleven years guiding breathwork and somatic release — first in a small studio in Ubud, now with fellow travellers all over the world. We will go slowly, and we will go only where you are ready to go.</p>
        <div className="gc-row2">
          <div className="gc-mini-card"><p className="gc-mini-k">Sessions held</p><p className="gc-mini-v">1,240</p></div>
          <div className="gc-mini-card"><p className="gc-mini-k">Tends toward</p><p className="gc-mini-v">Grief · anxiety</p></div>
        </div>
        <p className="gc-shelf-h" style={{marginTop:18}}>What you can sit with her in</p>
        <div className="gc-card" style={{'--bar':'var(--royale-green)'}}>
          <div className="gc-card-row">
            <span className="gc-card-cover"><img src={`${A}/tile-1.jpg`} alt="" /></span>
            <span className="gc-card-meta">
              <p className="gc-card-kick">Session · 50 min · 1:1</p>
              <p className="gc-card-title">A first breath together</p>
              <p className="gc-card-by">From £60</p>
            </span>
          </div>
        </div>
        <div className="gc-card" style={{'--bar':'var(--purple-900)'}}>
          <div className="gc-card-row">
            <span className="gc-card-cover"><img src={`${A}/tile-3.jpg`} alt="" /></span>
            <span className="gc-card-meta">
              <p className="gc-card-kick">Course · 6 lessons</p>
              <p className="gc-card-title">The nervous-system reset</p>
              <p className="gc-card-by">Self-paced</p>
            </span>
          </div>
        </div>
        <div className="gc-card" style={{'--bar':'var(--orange-600)'}}>
          <div className="gc-card-row">
            <span className="gc-card-cover"><img src={`${A}/tile-5.jpg`} alt="" /></span>
            <span className="gc-card-meta">
              <p className="gc-card-kick">Workshop · Sat 10am</p>
              <p className="gc-card-title">Breathing through the hard week</p>
              <p className="gc-card-by">12 places left</p>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── IMMERSIVE — the player · chrome falls away entirely ──
function ImmersivePlayer(){
  return (
    <div className="gc-player">
      <button className="gc-player-x" aria-label="Close"><GI.chevDown /></button>
      <p className="gc-player-eye">Practice · settling the evening nervous system</p>
      <span className="gc-player-cover"><img src={`${A}/tile-2.jpg`} alt="" /></span>
      <h1 className="gc-player-title">A slow exhale</h1>
      <p className="gc-player-by">with Priya Anand</p>
      <div className="gc-wave">
        {Array.from({length:27}).map((_,i)=>(
          <i key={i} style={{height:`${20+Math.abs(Math.sin(i*0.7))*14}px`, animationDelay:`${(i%9)*0.18}s`}} />
        ))}
      </div>
      <div className="gc-player-ctrls">
        <button className="gc-pbtn" aria-label="Back 15s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4 5 9l6 5"/><path d="M5 9h9a6 6 0 0 1 0 12H9"/></svg></button>
        <button className="gc-pmain" aria-label="Pause"><GI.pause /></button>
        <button className="gc-pbtn" aria-label="Forward 15s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m13 4 6 5-6 5"/><path d="M19 9h-9a6 6 0 0 0 0 12h5"/></svg></button>
      </div>
    </div>
  );
}

// ── MODAL — the refine sheet (its own glass layer) ──
function RefineSheet(){
  return (
    <div className="gs-sheet">
      <span className="gs-sheet-grip" />
      <div className="gc-sheet-pad">
        <h2 className="gc-sheet-h">Refine</h2>
        <p className="gc-sheet-sub">Summoned only when the guess is wrong — never a wall to get through first.</p>
        <div className="gc-sheet-grp">
          <p className="gc-sheet-lbl">Type</p>
          <div className="gc-chips">
            <span className="gc-chip on">Sessions</span>
            <span className="gc-chip cs">Courses</span>
            <span className="gc-chip ws">Workshops</span>
            <span className="gc-chip ci">Circles</span>
          </div>
        </div>
        <div className="gc-sheet-grp">
          <p className="gc-sheet-lbl">What you’re tending</p>
          <div className="gc-chips">
            <span className="gc-chip on">Anxiety</span>
            <span className="gc-chip">Grief</span>
            <span className="gc-chip">Sleep</span>
            <span className="gc-chip">Burnout</span>
          </div>
        </div>
        <button className="gc-sheet-apply">Show me these</button>
      </div>
    </div>
  );
}

Object.assign(window, { TodaySurface, HeroDetail, ImmersivePlayer, RefineSheet });
