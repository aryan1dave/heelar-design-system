/* global React */
// Heelar — Content detail · audio/free practice rendered in the SAME
// layout/classes as the session & other detail pages (.sd from
// app-session.css). Landing-first: a play button on the hero. Reuses
// the exact session structure — hero, head, letter, frame, book bar.
const { useState: useACS } = React;
const AcStar = ({ cut='var(--sand-150,#f4f0e9)', ...p }) => (
  <svg viewBox="0 0 1024 1024" fill="none" {...p}>
    <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/>
    <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={cut}/>
  </svg>
);
const AcI = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  share:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>,
  save:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  star:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.6 6.6L21 9.2l-5 4.3 1.6 6.5L12 16.9 6.4 20l1.6-6.5-5-4.3 6.4-.6z"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  audio:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
  person:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  headphones:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 1 1 0 0 1-1-1v-4zM20 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 1 1 0 0 0 1-1v-4z"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
};
const AC = {
  prac:{ name:'Luna Morales', modality:'Sound healer · Bali', portrait:'https://i.pravatar.cc/240?img=45', rating:'4.9', reviews:247, from:55 },
  pillar:'Body', title:'First settling — a twenty-minute body scan', eyebrow:'Free audio practice', kind:'Audio', mins:'20:47', plays:'8.2k plays',
  tagline:'Twenty minutes of guided breath and body scan, with three soft bells. Best lain down, with eyes closed, and headphones if you have them.',
  tags:['Fully guided','Her voice','Forest, beneath','Best with headphones'],
  cover:'https://picsum.photos/seed/luna-first-settling/900/700',
  intent:'There’s nothing to achieve here. Lie down somewhere you won’t be disturbed, and let the three soft bells carry you. <strong>End with three slow breaths before opening your eyes</strong> — most people drift, and that’s allowed.',
  themes:[
    { h:'How it begins', b:'A minute of nothing — just your breath finding its own pace before the first bell. You don’t have to be ready; the practice meets you where you are.' },
    { h:'Why a body scan', b:'Naming each part in turn gives the mind one quiet thing to hold, and the body permission to set the rest down — rest, not effort.' },
    { h:'What you’ll leave with', b:'A slower morning, a softer jaw, and a breath you can return to whenever the day tightens.' },
  ],
  near:[
    { k:'Before', t:'Somewhere quiet you won’t be interrupted for twenty minutes. Headphones help — the low bells carry detail phone speakers lose.' },
    { k:'Posture', t:'Lie down if you can, a blanket over you. Eyes closed. Nothing to follow, nothing to do.' },
    { k:'After', t:'Three slow breaths before you open your eyes. Move slowly back into the day, a glass of water.' },
  ],
};

function ContentDetail({ state='rest', onClose }) {
  const [scrolled, setScrolled] = useACS(false);
  const [playing, setPlaying] = useACS(state==='playing');
  const [openTheme, setOpenTheme] = useACS(0);
  const [openCare, setOpenCare] = useACS(-1);
  const p = AC.prac;
  const plus = state==='plus', fail = state==='fail';
  const stars = (n)=> Array.from({length:5},(_,i)=><AcI.star key={i} style={{width:13,height:13,color:i<n?'#F9A333':'var(--sand-300)'}} />);
  return (
    <div className="sd">
      <div className={"sd-mini"+(scrolled?' vis':'')}>
        <button className="sd-mini-back" onClick={onClose}><AcI.back /></button>
        <div className="sd-mini-info"><span className="sd-mini-title">{AC.title}</span><span className="sd-mini-meta">{p.name} · {AC.mins}</span></div>
        <button className="sd-mini-save" onClick={()=>setPlaying(x=>!x)} aria-label="Play">{playing?<AcI.pause />:<AcI.play />}</button>
      </div>

      <div className="sd-scroll" onScroll={e=>setScrolled(e.currentTarget.scrollTop>220)}>
        {/* hero — full-bleed, with the play affordance (the page is the player) */}
        <div className="sd-hero">
          <img className="sd-hero-img" src={AC.cover} alt="" /><span className="sd-hero-scrim" />
          <div className="sd-hero-top"><button className="sd-fab" onClick={onClose}><AcI.back /></button><div className="sd-fab-row"><button className="sd-fab" aria-label="Share"><AcI.share /></button><button className="sd-fab" aria-label="Save"><AcI.save /></button>{window.ReportFab && <window.ReportFab kind="video" />}</div></div>
          {!fail ? (
            <button className="ac-hero-play" onClick={()=>setPlaying(x=>!x)} aria-label={playing?'Pause':'Play'}>{playing?<AcI.pause />:<AcI.play />}</button>
          ) : (
            <div className="ac-fail"><span className="ac-fail-ic"><AcI.warn /></span><div className="ac-fail-t">This one wouldn’t load</div><button className="ac-fail-retry">Try again<AcI.arrR style={{width:14,height:14}} /></button></div>
          )}
          {playing && !fail && <div className="ac-wave">{[...Array(38)].map((_,i)=><span key={i} style={{height:(20+64*Math.abs(Math.sin(i*0.7)))+'%',opacity:i/38<0.3?1:.42}} />)}</div>}
          <div className="sd-hero-foot"><span className="sd-hero-pillar">{AC.pillar}</span></div>
        </div>

        <div className="sd-head">
          <div className="sd-eyebrow"><span className="ac-eye-type"><AcI.audio style={{width:13,height:13}} />{AC.eyebrow}</span><span className="sd-eye-dot" />{AC.mins}<span className="sd-eye-dot" />{plus ? <em style={{color:'#b8893a',fontStyle:'normal',fontWeight:600}}>Heelar+</em> : <em style={{color:'var(--royale-green)',fontStyle:'normal',fontWeight:600}}>Free</em>}</div>
          <h1 className="sd-title">{AC.title}</h1>
          <p className="sd-tagline">{AC.tagline}</p>
          <div className="sd-tags">{AC.tags.map((t,i)=><span key={i} className="sd-tag">{t}</span>)}</div>

          <div className="sd-byline">
            <img className="sd-byline-av" src={p.portrait} alt={p.name} />
            <div className="sd-byline-text"><span className="sd-byline-name">{p.name}</span><span className="sd-byline-mod">{p.modality}</span></div>
            <div className="sd-byline-rating"><AcI.star style={{width:13,height:13,color:'#F9A333'}} /><strong>{p.rating}</strong><em>· {p.reviews}</em></div>
          </div>

          <div className="sd-facts">
            <div className="sd-fact"><AcI.clock /><span><strong>{AC.mins}</strong> · fully guided</span></div>
            <div className="sd-fact"><AcI.audio /><span><strong>Audio</strong> · {AC.plays}</span></div>
            <div className="sd-fact"><AcI.headphones /><span>Best with headphones</span></div>
            <div className="sd-fact"><AcI.person /><span>{plus ? 'Heelar+' : 'Free, no account'}</span></div>
          </div>

          {plus && <div className="sd-gap" style={{borderColor:'color-mix(in oklab,#b8893a 24%,transparent)',background:'color-mix(in oklab,#b8893a 8%,#fff)'}}><span className="sd-gap-dot" style={{background:'#b8893a'}} /><div><div className="sd-gap-t">A Heelar+ practice</div><div className="sd-gap-s">Press play and your first 7 days are on us — no card needed to start. An invitation, never a wall.</div></div></div>}
        </div>

        {/* practitioner bridge — every free practice leads to a human */}
        <button className="ac-bridge">
          <img src={p.portrait} alt="" />
          <div className="ac-bridge-mid"><span className="ac-bridge-eye">Guided by {p.name.split(' ')[0]}</span><span className="ac-bridge-t">Sit with {p.name.split(' ')[0]} one-to-one</span><span className="ac-bridge-s">Sound &amp; nervous-system sessions · from £{p.from}</span></div>
          <span className="ac-bridge-arr"><AcI.arrR /></span>
        </button>

        {/* the Letter — same as session about */}
        <section className="sd-letter">
          <div className="sd-sec-eye"><span className="sd-eye-line" />What this is</div>
          <h2 className="sd-h2">An invitation, <em>not an effort</em></h2>
          <p className="sd-letter-intent" dangerouslySetInnerHTML={{ __html: AC.intent }} />
          <ul className="sd-themes">
            {AC.themes.map((t,i)=>(
              <li key={i} className={"sd-theme"+(openTheme===i?' open':'')}><button className="sd-theme-eye" onClick={()=>setOpenTheme(openTheme===i?-1:i)}><span className="sd-theme-num">{String(i+1).padStart(2,'0')}</span><span className="sd-theme-name">{t.h}</span><span className="sd-theme-chev" aria-hidden>+</span></button><div className="sd-theme-wrap"><p className="sd-theme-body">{t.b}</p></div></li>
            ))}
          </ul>
        </section>

        {/* the frame — same as session */}
        <section className="sd-frame">
          <div className="sd-sec-eye centre"><span className="sd-eye-line" />How to take it</div>
          <h2 className="sd-h2 centre">Set yourself up, <em>then let go</em></h2>
          <div className="sd-frame-group"><div className="sd-frame-head">Before, posture, after</div>
            {AC.near.map((r,i)=><div key={i} className={"sd-frame-acc"+(openCare===i?' open':'')}><button className="sd-frame-acc-head" onClick={()=>setOpenCare(openCare===i?-1:i)}><span className="sd-frame-k">{r.k}</span><span className="sd-frame-chev" aria-hidden>+</span></button><div className="sd-frame-acc-wrap"><p className="sd-frame-t">{r.t}</p></div></div>)}
          </div>
        </section>
        <div className="sd-scroll-pad" />
      </div>

      {/* thumb-zone bar — the play action */}
      {playing ? (
        <div className="sd-bookbar ac-playing-bar"><span className="ac-bar-orb"><img src={AC.cover} alt="" /></span><div className="ac-bar-mid"><span className="ac-bar-t">{AC.title}</span><span className="ac-bar-prog"><span style={{width:'24%'}} /></span></div><button className="ac-bar-btn" onClick={()=>setPlaying(false)}><AcI.pause /></button></div>
      ) : (
        <div className="sd-bookbar"><button className="sd-book" style={{width:'100%'}} onClick={()=>!fail && setPlaying(true)}><AcI.play />{plus ? 'Play — start 7 days free' : `Play · ${AC.mins}`}</button></div>
      )}
    </div>
  );
}
window.ContentDetail = ContentDetail;
