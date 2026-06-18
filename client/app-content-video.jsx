/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Content detail · FREE VIDEO (native translation)
// A faithful phone translation of client/video-page.jsx. The player IS
// the hero (16:9). Preserves the humane touches: a gentle content-
// warning pre-roll before play, the watch / watch-&-read-along /
// read-instead modes, captions, the transcript (read-along follows
// playback; read-instead is a calm reading mode that needs no playback),
// chapters that launch the player at a point, the practitioner channel
// + bridge. Accent: ink-slate. This page LAUNCHES the immersive player.
// ════════════════════════════════════════════════════════════
const { useState: useVdS, useEffect: useVdE, useMemo: useVdM, useRef: useVdR } = React;

const VdI = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  share:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>,
  save:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  saveFill:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8l1.1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>,
  heartFill:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8l1.1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>,
  download:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  star:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.6 6.6L21 9.2l-5 4.3 1.6 6.5L12 16.9 6.4 20l1.6-6.5-5-4.3 6.4-.6z"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  captions:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M7 11h4M7 14h6M13 11h4"/></svg>,
  expand:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>,
  watch:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  readAlong:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="14" y2="11"/></svg>,
  read:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  speak:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h16.9a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/></svg>,
  chev:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="6 9 12 15 18 9"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  retry:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
  rotate:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="7" width="13" height="13" rx="2"/><path d="M16 7h3a2 2 0 0 1 2 2v3M18.5 4.5 21 7l-2.5 2.5"/></svg>,
};

// ─── content (Marcus — breathwork teacher, Cape Town) — faithful to video-page.jsx ───
const VD_M = {
  name:"Marcus Adeyemi", where:"Cape Town", modality:"Breathwork teacher",
  bio:"Marcus teaches breath as a doorway into the body — for sleepless nights, held grief, and the days the world feels too loud. Sessions online and in his Sea Point studio.",
  rating:4.8, reviews:184, followers:2410, portrait:"https://i.pravatar.cc/240?img=68",
};
const VD = {
  poster:"https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200",
  pillar:"Body", durationSec:847, plays:3120,
  contentWarning:"Brief mention of panic-attack symptoms in the first two minutes. Skip to 02:30 if you'd rather not.",
  chapters:[
    { at:0,   title:"Where shoulders carry what we won't say" },
    { at:105, title:"What's actually happening, mechanically" },
    { at:320, title:"Four breaths — building the sequence" },
    { at:540, title:"The practice, six minutes" },
    { at:800, title:"Closing — what to notice afterwards" },
  ],
  transcript:[
    { at:0,   text:"Most of us carry our shoulders an inch too high. Not from posture — from waiting." },
    { at:18,  text:"Waiting for the email back. Waiting for the diagnosis. Waiting for the conversation we know is coming." },
    { at:42,  text:"The body doesn't know the difference between a real threat and an anticipated one. So it holds." },
    { at:78,  text:"Most of you can probably feel it now — that band across the trapezius, the soft ache between the shoulder blades." },
    { at:105, text:"Here's what's happening, mechanically." },
    { at:132, text:"When the nervous system stays sympathetic-dominant — fight, flight, freeze — it tightens accessory breathing muscles." },
    { at:168, text:"The diaphragm gets lazy. The chest and the neck take over. And the shoulders get drafted." },
    { at:220, text:"They never fully let go, because the body still thinks the threat hasn't passed." },
    { at:268, text:"So we have to tell it directly — through the breath — that it has." },
    { at:320, text:"These four breaths are not magic. They're a small, repeatable conversation with your vagus nerve." },
    { at:380, text:"Box breath. Physiological sigh. Extended exhale. And the one I've been teaching longest — the four-into-eight." },
    { at:450, text:"We'll do each one twice. Don't worry about getting them right — getting them familiar is the work." },
    { at:540, text:"Sit comfortably. Feet on the floor, hands wherever they want to be." },
    { at:580, text:"Soften your jaw. Soften the place between your eyebrows." },
    { at:620, text:"Inhale through the nose, four counts." },
    { at:660, text:"Hold, four counts." },
    { at:700, text:"Exhale through the mouth, four counts." },
    { at:740, text:"Hold empty, four counts." },
    { at:800, text:"Notice — not now, but in the next ten minutes — whether your shoulders are sitting lower than they were." },
    { at:825, text:"Notice if there's any thought that comes up about why they were holding what they were." },
    { at:840, text:"And if you find this useful, do it again tomorrow. The body listens slowly." },
  ],
  // read-instead — the transcript composed into calm reading prose (groups of lines → paragraphs)
  read:[ [0,4], [4,9], [9,12], [12,18], [18,21] ],
};
const vdFmt = (s)=>{ const m=Math.floor(s/60), x=Math.floor(s%60); return `${m}:${String(x).padStart(2,"0")}`; };
const vdPlays = (n)=> n>=1000 ? `${(n/1000).toFixed(1)}k` : String(n);

function VideoDetail({ state='rest', initScroll, preview=false }) {
  const plus = state==='plus', fail = state==='fail', loading = state==='loading';
  const playingStates = ['fullscreen','captions','playing','along'];
  const [scrolled, setScrolled] = useVdS(false);
  const [full, setFull] = useVdS(state==='fullscreen' || state==='captions');
  const [playing, setPlaying] = useVdS(playingStates.includes(state));
  const [showCW, setShowCW] = useVdS(state==='warn');
  const [currentSec, setCurrentSec] = useVdS(playingStates.includes(state) ? 220 : 0);
  const [mode, setMode] = useVdS(state==='along' ? 'along' : state==='read' ? 'read' : 'watch');
  const [captions, setCaptions] = useVdS(state==='captions');
  const [tocOpen, setTocOpen] = useVdS(state==='chapters');
  const [saved, setSaved] = useVdS(false);
  const [appreciated, setAppreciated] = useVdS(false);
  const scrollRef = useVdR(null);
  const p = VD_M, dur = VD.durationSec, isPlaying = playing && !fail;
  const minimized = playing && !full && !fail;

  useVdE(()=>{ if(!isPlaying) return; const t=setInterval(()=>setCurrentSec(c=>Math.min(dur,c+1)),1000); return ()=>clearInterval(t); },[isPlaying]);
  // jump the native scroll to a section (for the section-by-section boards)
  useVdE(()=>{ if(!initScroll) return; const t=setTimeout(()=>{ const sc=scrollRef.current; if(!sc) return; const el=sc.querySelector(initScroll); if(!el) return; const top=Math.max(0, el.offsetTop - 8); sc.scrollTop=top; setScrolled(top>240); },80); return ()=>clearTimeout(t); },[]);

  const transIdx = useVdM(()=>{ let i=0; VD.transcript.forEach((r,k)=>{ if(currentSec>=r.at) i=k; }); return i; },[currentSec]);
  let curCh = 0; VD.chapters.forEach((c,i)=>{ if(currentSec>=c.at) curCh=i; });

  const openFull = ()=>{ setFull(true); setPlaying(true); };
  const pressPlay = ()=>{ if(VD.contentWarning && currentSec===0){ setShowCW(true); return; } openFull(); };
  const launchAt = (sec)=>{ setCurrentSec(sec); openFull(); };

  if (loading) return <VideoSkeleton />;

  return (
    <div className="sd cd-video">
      <div className={"sd-mini"+(scrolled?' vis':'')}>
        <button className="sd-mini-back"><VdI.back /></button>
        <div className="sd-mini-info"><span className="sd-mini-title">{p.name} — shoulders won't drop</span><span className="sd-mini-meta">{p.name} · {vdFmt(dur)}</span></div>
        <button className="sd-mini-save" onClick={pressPlay} aria-label="Play"><VdI.play /></button>
      </div>

      <div className="sd-scroll" ref={scrollRef} onScroll={e=>setScrolled(e.currentTarget.scrollTop>240)}>
        {/* ── the player IS the hero ── */}
        <div className={"vd-hero"+(isPlaying?' playing':' dimmed')}>
          {!fail && <img className="vd-poster" src={VD.poster} alt="" />}
          <div className="vd-hero-top">
            <button className="sd-fab"><VdI.back /></button>
            <div className="vd-corner-r">
              {VD.contentWarning && <button className="vd-cbtn cw" aria-label="Content note" onClick={()=>setShowCW(true)}><VdI.warn /></button>}
              <button className={"vd-cbtn"+(captions?' on':'')} onClick={()=>setCaptions(c=>!c)} aria-label="Captions"><VdI.captions /></button>
              <button className="sd-fab" onClick={()=>setSaved(s=>!s)} aria-label="Save">{saved?<VdI.saveFill />:<VdI.save />}</button>
            </div>
          </div>
          {!fail && <><span className="vd-pillar"><span className="d" />{VD.pillar}</span><span className="vd-dur">{vdFmt(dur)}</span></>}
          {!fail && !isPlaying && <button className="vd-play-c" onClick={pressPlay} aria-label="Play"><span className="pulse" /><VdI.play /></button>}
          {fail && (
            <div className="cd-fail">
              <span className="cd-fail-ic"><VdI.video /></span>
              <div className="cd-fail-t">This isn't loading right now</div>
              <p className="cd-fail-s">The video didn't come through — it's on our side, not yours. Take a breath and try again in a moment.</p>
              <button className="cd-fail-retry"><VdI.retry />Try again</button>
            </div>
          )}
        </div>

        {/* ── title block beneath the player ── */}
        <div className="sd-head">
          <div className="sd-eyebrow">
            <span className="cd-eye-type"><VdI.video />Video</span>
            <span className="sd-eye-dot" />{vdFmt(dur)} · talk + practice
            <span className="sd-eye-dot" />
            {plus ? <em className="cd-plus" style={{fontStyle:'normal',fontWeight:600}}>Heelar+</em> : <em style={{fontStyle:'normal',fontWeight:600,color:'var(--royale-green)'}}>Free</em>}
          </div>
          <h1 className="sd-title">On why your shoulders won't drop — <em>and four breaths that ask them to</em></h1>
          <p className="sd-tagline">A fourteen-minute talk on the mechanics of held tension, with a guided practice in the last six minutes. Best with headphones, in a chair with your feet on the floor.</p>
          <div className="sd-byline">
            <img className="sd-byline-av" src={p.portrait} alt={p.name} />
            <div className="sd-byline-text"><span className="sd-byline-name">{p.name}</span><span className="sd-byline-mod">{p.modality} · {p.where}</span></div>
            <div className="sd-byline-rating"><VdI.star style={{width:13,height:13,color:'#F9A333'}} /><strong>{p.rating}</strong><em>· {p.reviews}</em></div>
          </div>
          {plus && <div className="sd-gap cd-plus-soft"><span className="sd-gap-dot" style={{background:'#b8893a'}} /><div><div className="sd-gap-t">A Heelar+ practice</div><div className="sd-gap-s">Press play and your first 7 days are on us — no card to start. An invitation, never a wall.</div></div></div>}
        </div>

        {/* ── viewer modes — watch / read along / read instead ── */}
        <div className="cd-mode">
          <div className="cd-mode-row">
            <button className={"cd-mode-tab"+(mode==='watch'?' active':'')} onClick={()=>setMode('watch')}><VdI.watch />Watch</button>
            <button className={"cd-mode-tab"+(mode==='along'?' active':'')} onClick={()=>setMode('along')}><VdI.readAlong />Read along</button>
            <button className={"cd-mode-tab"+(mode==='read'?' active':'')} onClick={()=>setMode('read')}><VdI.read />Read instead</button>
          </div>
          <div className="cd-mode-tools">
            <button className={"cd-cap-toggle"+(captions?' on':'')} onClick={()=>setCaptions(c=>!c)}><VdI.captions />Captions {captions?'on':'off'}</button>
            <button className="cd-cap-toggle"><VdI.speak />Audio description</button>
          </div>
        </div>

        {/* ── transcript ── */}
        {mode==='along' && (
          <div className="cd-trans">
            <div className="cd-trans-head"><span>Transcript · follows the video</span><span className="line" /></div>
            <div className="cd-trans-along">
              {VD.transcript.map((r,i)=>(
                <button key={i} className={"cd-trow"+(i===transIdx?' current':i<transIdx?' past':'')} onClick={()=>launchAt(r.at)}>
                  <span className="cd-trow-time">{vdFmt(r.at)}</span>
                  <span className="cd-trow-text">{r.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {mode==='read' && (
          <div className="cd-trans">
            <div className="cd-read">
              <div className="cd-read-kicker">Read instead · 14 min · the whole talk, in your own quiet</div>
              <h3 className="cd-read-title">On why your shoulders won't drop — <em>and four breaths that ask them to</em></h3>
              <div className="cd-read-body">
                {VD.read.map(([a,b],i)=>(
                  <p key={i} className={i===0?'lead':''}>{VD.transcript.slice(a,b).map(r=>r.text).join(' ')}</p>
                ))}
              </div>
              <div className="cd-read-foot"><VdI.read style={{width:15,height:15}} />Reading rather than watching — <em>no sound needed</em>. Tap watch any time.</div>
            </div>
          </div>
        )}

        {/* ── chapters — tap to launch the player at a point ── */}
        <div className={"cd-toc"+(tocOpen?' open':'')} style={{marginTop:18}}>
          <button className="cd-toc-head" onClick={()=>setTocOpen(o=>!o)}>
            <span className="t">In this video</span>
            <span className="n"><em>{VD.chapters.length}</em> chapters</span>
            <VdI.chev className="cd-toc-chev" />
          </button>
          <div className="cd-toc-wrap"><div className="cd-toc-list">
            {VD.chapters.map((c,i)=>(
              <button key={i} className={"cd-ch"+(i===curCh?' current':'')} onClick={()=>launchAt(c.at)}>
                <span className="cd-ch-time">{vdFmt(c.at)}</span>
                <span className="cd-ch-title">{c.title}</span>
                <span className="cd-ch-go"><VdI.play /></span>
              </button>
            ))}
          </div></div>
        </div>

        {/* ── react row ── */}
        <div className="cd-react">
          <div className="cd-react-plays"><strong>{vdPlays(VD.plays + (appreciated?1:0))}</strong> plays<span className="dot" />{p.followers.toLocaleString()} <em>watch with Marcus</em></div>
          <div className="cd-react-tools">
            <button className={"cd-tool"+(appreciated?' on':'')} onClick={()=>setAppreciated(a=>!a)}>{appreciated?<VdI.heartFill />:<VdI.heart />}{appreciated?'Appreciated':'Appreciate'}</button>
            <button className={"cd-tool"+(saved?' on':'')} onClick={()=>setSaved(s=>!s)}>{saved?<VdI.saveFill />:<VdI.save />}{saved?'Saved':'Save'}</button>
            {!plus && <button className="cd-tool"><VdI.download />Download</button>}
          </div>
        </div>

        {/* ── the channel ── */}
        <div className="cd-channel"><div className="cd-channel-card">
          <div className="cd-channel-top">
            <img className="cd-channel-av" src={p.portrait} alt={p.name} />
            <div><div className="cd-channel-eye">Held by</div><div className="cd-channel-name">{p.name}</div></div>
          </div>
          <p className="cd-channel-bio">{p.bio}</p>
          <div className="cd-channel-rep">
            <span className="num">{p.rating}</span>
            <span className="stars">{Array.from({length:5},(_,i)=><VdI.star key={i} />)}</span>
            <span className="sep" /><span>{p.reviews} reviews across his work</span>
            <span className="sep" /><span>{p.followers.toLocaleString()} watch with him</span>
          </div>
          <a className="cd-channel-cta" href="Practitioner Profile (Client).html">Enter Marcus's space <VdI.arrR /></a>
        </div></div>

        {/* ── bridge ── */}
        <div className="cd-bridge"><div className="cd-bridge-card">
          <div className="cd-bridge-top"><img className="cd-bridge-av" src={p.portrait} alt="" /><div className="cd-bridge-from">From <em>Marcus</em></div></div>
          <p className="cd-bridge-quote">"If the shoulders thing landed, I also run a <strong>private four-week breath course</strong> for people who keep waking up at 3am. Small group, online, starts every month."</p>
          <button className="cd-bridge-cta">See Marcus's course <VdI.arrR /></button>
        </div></div>

        {/* ── keep going ── */}
        <div className="cd-keep">
          <div className="cd-keep-eye">Marcus suggests next</div>
          <h2 className="cd-keep-title">If this opened something, <em>go on</em></h2>
          <button className="cd-next">
            <img className="cd-next-cover" src="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=240" alt="" />
            <div><div className="cd-next-eye">Video · 22 min <em>for the nights you wake at 3am</em></div><div className="cd-next-t">A <em>sleepless-night sequence</em></div><div className="cd-next-m">guided practice · in bed · Marcus · 4.2k plays</div></div>
            <span className="cd-next-play"><VdI.play /></span>
          </button>
          <div className="cd-more">
            <button className="cd-more-card"><div className="cd-more-img"><img src="https://images.unsplash.com/photo-1483794344563-d27a8d18014e?w=360" alt="" /><span className="cd-more-kind">Video · 9 min</span></div><div className="cd-more-body"><div className="cd-more-t">On <em>letting the jaw go slack</em></div><div className="cd-more-m">a short practice · 1,820 plays</div></div></button>
            <button className="cd-more-card"><div className="cd-more-img"><img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=360" alt="" /><span className="cd-more-kind">Video · 18 min</span></div><div className="cd-more-body"><div className="cd-more-t">What grief does to <em>the breath, mechanically</em></div><div className="cd-more-m">a quiet talk · content note · 980 plays</div></div></button>
          </div>
        </div>

        <div className="sd-scroll-pad" />
      </div>

      {/* ── thumb-zone ── */}
      {!full && (minimized ? (
        <div className="cd-playbar cd-mini">
          <span className="cd-mini-orb"><img src={VD.poster} alt="" /></span>
          <div className="cd-mini-mid">
            <span className="cd-mini-listening"><span className="cd-mini-breath" />playing in the player</span>
            <span className="cd-mini-t">Shoulders won't drop</span>
            <span className="cd-mini-prog"><span style={{width:`${(currentSec/dur)*100}%`}} /></span>
          </div>
          <button className="cd-mini-btn" onClick={()=>setPlaying(x=>!x)} aria-label={playing?'Pause':'Play'}>{playing?<VdI.pause />:<VdI.play />}</button>
          <button className="cd-mini-expand" onClick={()=>setFull(true)} aria-label="Open player"><VdI.expand /></button>
        </div>
      ) : (
        <div className="cd-playbar">
          <button className={"cd-play"+(plus?' plus':'')} onClick={()=>!fail && pressPlay()} disabled={fail}>
            <span className="cd-play-glyph"><VdI.play /></span>
            {mode==='read' ? 'Watch instead' : 'Press play'}
            <em>{plus ? 'your first 7 days free' : vdFmt(dur)}</em>
          </button>
        </div>
      ))}

      {/* ── fullscreen player — the hero pops into the immersive surface ── */}
      {full && (
        <div className="vd-full">
          <div className="vd-full-stage">
            <div className="vd-full-video"><img src={VD.poster} alt="" /></div>
            <div className="vd-full-top">
              <button className="vd-full-min" onClick={()=>setFull(false)} aria-label="Minimise"><VdI.chev /></button>
              <div className="vd-full-titles">
                <span className="vd-full-eye"><span className="b" />Heelar player · {p.name}</span>
                <span className="vd-full-t">On why your shoulders won't drop</span>
              </div>
              <button className={"vd-full-icbtn"+(captions?' on':'')} onClick={()=>setCaptions(c=>!c)} aria-label="Captions"><VdI.captions /></button>
              <button className="vd-full-icbtn" aria-label="Rotate"><VdI.rotate /></button>
            </div>
            <button className="vd-full-center" onClick={()=>setPlaying(x=>!x)} aria-label={playing?'Pause':'Play'}>{playing?<VdI.pause />:<VdI.play />}</button>
            {captions && <div className="vd-full-cue">{VD.transcript[transIdx].text}</div>}
          </div>
          <div className="vd-full-bottom">
            <div className="vd-full-scrub"><span className="f" style={{width:`${(currentSec/dur)*100}%`}} /><span className="knob" style={{left:`${(currentSec/dur)*100}%`}} /></div>
            <div className="vd-full-times"><span>{vdFmt(currentSec)}</span><span>−{vdFmt(Math.max(0,dur-currentSec))}</span></div>
            <div className="vd-full-actions">
              <button className={"vd-full-chip"+(captions?' on':'')} onClick={()=>setCaptions(c=>!c)}><VdI.captions />Captions</button>
              <button className="vd-full-chip"><VdI.read />Chapters</button>
            </div>
            <span className="vd-full-rotate"><VdI.rotate />rotate for a full cinema view</span>
          </div>
        </div>
      )}

      {/* ── content-warning modal — gentle, before play ── */}
      {showCW && (
        <div className="cd-modal-scrim" onClick={()=>setShowCW(false)}>
          <div className="cd-modal" onClick={e=>e.stopPropagation()}>
            <div className="cd-modal-ic"><VdI.warn /></div>
            <div className="cd-modal-eye">A note from Marcus, before you watch</div>
            <p className="cd-modal-text">"{VD.contentWarning}"</p>
            <div className="cd-modal-from">— Marcus, the practitioner</div>
            <div className="cd-modal-acts">
              <button className="cd-modal-primary" onClick={()=>{ setShowCW(false); openFull(); }}>Continue to the video</button>
              <button className="cd-modal-secondary" onClick={()=>setShowCW(false)}>Not right now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function VideoSkeleton() {
  return (
    <div className="sd cd-video">
      <div className="sd-skel-hero" style={{aspectRatio:'16/9', height:'auto'}} />
      <div className="sd-skel-body">
        <div className="sd-skel-line w45" /><div className="sd-skel-line w90" /><div className="sd-skel-line w80" />
        <div className="sd-skel-byline"><div className="sd-skel-av" /><div style={{flex:1}}><div className="sd-skel-line w55" style={{marginBottom:8}} /><div className="sd-skel-line w45" style={{height:14}} /></div></div>
        <div className="sd-skel-ribbon" style={{height:42,borderRadius:100}} />
        <div className="sd-skel-block" />
      </div>
      <div className="cd-playbar"><div className="sd-skel-btn" /></div>
    </div>
  );
}
window.VideoDetail = VideoDetail;
