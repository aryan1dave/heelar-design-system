/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Discover · the calm scroll (reel).
// Keep the gesture, remove the machine: finite · self-paced ·
// even · settling · ends on purpose. Content breathes as the
// hero; caption + practitioner sit BELOW, never overlaid. The
// practitioner avatar/name is the bridge to the human.
// Reuses window.D_PEOPLE.
// ════════════════════════════════════════════════════════════
const { useState: useRS, useRef: useRR, useEffect: useRE } = React;

const RIco = {
  back:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  save:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  saved: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  hold:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>,
  held:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>,
  play:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>,
  down:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v13M6 13l6 6 6-6"/></svg>,
  arr:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  more:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>,
  mute:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>,
  flag:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/></svg>,
  star:  (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="#091a12"/></svg>,
};

// ── a tended set for today — finite, curated to how you arrived.
//    Deliberately MIXED ratios: the reel must hold any shape whole on
//    the dark ground (never crop, never white-letterbox). `ratio` is the
//    native w/h the item floats at. ──
const REEL_SET = [
  { id:'r1', kind:'photo', by:'luna', date:'this morning', ratio:'9 / 16',
    cover:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=720&h=1280&fit=crop',
    caption:'Morning light through the canopy. Where I take new clients to begin.' },
  { id:'r2', kind:'quote', by:'james',
    text:'Your nervous system is not broken. It learned to protect you — and it can learn safety again.' },
  { id:'r3', kind:'video', by:'marcus', date:'2 days ago', dur:'0:48', ratio:'16 / 9',
    cover:'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=1280&h=720&fit=crop',
    caption:'One round of the long exhale — breathe out for longer than you breathe in.' },
  { id:'r4', kind:'photo', by:'priya', date:'last week', followed:true, ratio:'1 / 1', sensitive:'This touches on grief',
    cover:'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=900&h=900&fit=crop',
    caption:'A grief altar from Sunday’s circle. We make room for what we carry.' },
  { id:'r5', kind:'quote', by:'aria',
    text:'You don’t have to earn rest. It is not a reward — it is a need.' },
  { id:'r6', kind:'photo', by:'imogen', date:'3 days ago', ratio:'4 / 5', paused:true,
    cover:'https://images.unsplash.com/photo-1525087740718-9e0f2c58c7ef?w=1000&h=1250&fit=crop',
    caption:'Setting the room before a ceremony. The space holds half the work.' },
];

// the dignified close — points to a human, never refreshes
const REEL_END = {
  prac:'luna',
  line:'That’s enough for now.',
  sub:'You’ve seen today’s glimpses. The rest of the day is yours — nothing more is asked of you here.',
  toward:{ eye:'If one stayed with you', name:'Sit with Luna', meta:'Somatic unwinding · 1:1 from £75' },
};

// ── the flexible item — reshapes to its kind; caption ALWAYS below ──
function ReelItem({ item, isActive, forceMenu }) {
  const P = window.D_PEOPLE || {};
  const person = item.by ? P[item.by] : null;
  const [saved, setSaved] = useRS(false);
  const [held, setHeld] = useRS(false);
  const [playing, setPlaying] = useRS(false);
  const [revealed, setRevealed] = useRS(false);   // sensitive-content veil
  const [menu, setMenu] = useRS(forceMenu || false); // mute / report sheet
  const [acted, setActed] = useRS(null);           // 'muted' | 'reported'
  const isQuote = item.kind === 'quote';
  const isVideo = item.kind === 'video';
  const veiled = item.sensitive && !revealed;

  // self-paced: a video never auto-advances; it plays only on the user's tap,
  // and pauses when it's no longer the active item.
  useRE(() => { if (!isActive && playing) setPlaying(false); }, [isActive]);

  // gentle confirmation after mute/report — the post recedes, never a harsh removal
  if (acted) {
    return (
      <article className="rl-item rl-acted">
        <div className="rl-acted-inner">
          <span className="rl-acted-mark"><RIco.star /></span>
          <p className="rl-acted-line">{acted === 'muted' ? `You won’t see ${person ? person.name.split(' ')[0] : 'this'} in your wander for now.` : 'Thank you — our care team will take a look. You did the right thing.'}</p>
          <button className="rl-acted-undo" onClick={() => setActed(null)}>{acted === 'muted' ? 'Undo' : 'Okay'}</button>
        </div>
      </article>
    );
  }

  return (
    <article className="rl-item">
      {/* a barely-there menu — your space, gently governed */}
      {person && (
        <button className="rl-menu" onClick={() => setMenu(true)} aria-label="More"><RIco.more /></button>
      )}

      {/* HERO — whole at native ratio, floating on the dark ground; never cropped */}
      {isQuote ? (
        <div className="rl-hero rl-hero-quote">
          <span className="rl-q-mark"><RIco.star /></span>
          <p className="rl-q-line">{item.text}</p>
        </div>
      ) : (
        <div className="rl-stage">
          <div className="rl-media" style={{ aspectRatio: item.ratio || '4 / 5' }}>
            <img src={item.cover} alt="" style={veiled ? { filter: 'blur(26px)', transform: 'scale(1.06)' } : null} />
            {veiled && (
              <button className="rl-veil" onClick={() => setRevealed(true)}>
                <span className="rl-veil-star"><RIco.star /></span>
                <span className="rl-veil-eye">{item.sensitive}</span>
                <span className="rl-veil-line">Tap when you’re ready</span>
              </button>
            )}
            {!veiled && isVideo && (
              <button className={"rl-playpause" + (playing ? ' is-playing' : '')} onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause' : 'Play'}>
                {playing ? <RIco.pause /> : <RIco.play />}
              </button>
            )}
            {!veiled && isVideo && <span className="rl-dur">{item.dur}</span>}
          </div>
        </div>
      )}

      {/* CAPTION ZONE — below the hero, never overlaid */}
      <div className="rl-cap">
        {person && (
          <button className={"rl-bridge" + (item.paused ? ' is-paused' : '')}>
            <img className="rl-bridge-av" src={person.av} alt="" />
            <span className="rl-bridge-mid">
              <span className="rl-bridge-name">{person.name}{item.followed && <span className="rl-following">· following</span>}</span>
              <span className="rl-bridge-mod">{person.mod}{item.date ? ` · ${item.date}` : ''}</span>
            </span>
            <span className="rl-bridge-go"><RIco.arr /></span>
          </button>
        )}
        {item.caption && !veiled && <p className="rl-cap-text">{item.caption}</p>}

        {/* paused — gentle, never a dead tile */}
        {item.paused && (
          <div className="rl-paused">
            <span className="rl-paused-dot" />
            <span className="rl-paused-text">{person ? person.name.split(' ')[0] : 'They'} isn’t taking new bookings right now.<button className="rl-paused-cta">Follow for when they return<RIco.arr /></button></span>
          </div>
        )}

        <div className="rl-gestures">
          <button className={"rl-gest" + (held ? ' on' : '')} onClick={() => setHeld(h => !h)} aria-label="I'm with you">
            {held ? <RIco.held /> : <RIco.hold />}<span>{held ? 'with you' : 'I’m with you'}</span>
          </button>
          <button className={"rl-gest" + (saved ? ' on' : '')} onClick={() => setSaved(s => !s)} aria-label="Save">
            {saved ? <RIco.saved /> : <RIco.save />}<span>{saved ? 'saved' : 'save'}</span>
          </button>
        </div>
      </div>

      {/* mute / report — a calm bottom sheet, dignified not punitive */}
      {menu && (
        <div className="rl-sheet-ov" onClick={() => setMenu(false)}>
          <div className="rl-sheet" onClick={e => e.stopPropagation()}>
            <span className="rl-sheet-grip" />
            <div className="rl-sheet-head"><img src={person.av} alt="" /><span>Your wander, your space</span></div>
            <button className="rl-sheet-row" onClick={() => { setMenu(false); setActed('muted'); }}>
              <span className="rl-sheet-ic"><RIco.mute /></span>
              <span className="rl-sheet-mid"><span className="rl-sheet-t">See less from {person.name.split(' ')[0]}</span><span className="rl-sheet-s">Quietly — they’re never told</span></span>
            </button>
            <button className="rl-sheet-row" onClick={() => { setMenu(false); setActed('reported'); }}>
              <span className="rl-sheet-ic"><RIco.flag /></span>
              <span className="rl-sheet-mid"><span className="rl-sheet-t">Something’s not right here</span><span className="rl-sheet-s">Our care team will look, with discretion</span></span>
            </button>
            <button className="rl-sheet-cancel" onClick={() => setMenu(false)}>Keep wandering</button>
          </div>
        </div>
      )}
    </article>
  );
}

// ── the dignified end — a held exhale, pointing toward a human ──
function ReelEnd() {
  const P = window.D_PEOPLE || {};
  const prac = P[REEL_END.prac] || {};
  const portrait = prac.img ? `https://i.pravatar.cc/400?img=${prac.img}` : prac.av;
  return (
    <article className="rl-item rl-end">
      <div className="rl-end-inner">
        <div className="rl-end-crown">
          <span className="rl-end-halo" />
          <span className="rl-end-star"><RIco.star /></span>
        </div>
        <h2 className="rl-end-line">{REEL_END.line}</h2>
        <p className="rl-end-sub">{REEL_END.sub}</p>

        <div className="rl-end-portal">
          <span className="rl-end-portal-eye"><span className="rl-end-portal-rule" />{REEL_END.toward.eye}<span className="rl-end-portal-rule" /></span>
          <button className="rl-end-portal-card">
            <span className="rl-end-portal-top">
              <img className="rl-end-portrait" src={portrait} alt="" />
              <span className="rl-end-portal-id">
                <span className="rl-end-portal-name">{REEL_END.toward.name}</span>
                <span className="rl-end-portal-meta">{REEL_END.toward.meta}</span>
              </span>
            </span>
            <span className="rl-end-portal-cta">Step toward {prac.name ? prac.name.split(' ')[0] : 'them'}<RIco.arr /></span>
          </button>
        </div>

        <div className="rl-end-foot">
          <button className="rl-end-foot-btn">Back to Discover</button>
          <span className="rl-end-foot-sep" />
          <button className="rl-end-foot-btn ghost"><RIco.save />Saved to revisit</button>
        </div>
      </div>
    </article>
  );
}

// ── the reel — finite vertical scroll, self-paced, ends on purpose ──
function DiscoverReel({ viewport='mobile', set=REEL_SET, startIndex=0, loading=false, demoMenu=false, onClose }) {
  const isMobile = viewport === 'mobile';
  const feedRef = useRR(null);
  const [active, setActive] = useRS(startIndex);
  const total = set.length; // items, not counting the end card

  useRE(() => {
    if (loading) return;
    const el = feedRef.current; if (!el) return;
    requestAnimationFrame(() => { const c = el.children[startIndex]; if (c) el.scrollTop = c.offsetTop; setActive(startIndex); });
  }, [startIndex, loading]);

  const onScroll = (e) => {
    const el = e.currentTarget;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    if (idx !== active) setActive(idx);
  };

  if (loading) {
    return (
      <div className={"rl-host" + (isMobile ? ' is-mobile' : '')}>
        <div className="rl-top"><button className="rl-back" onClick={onClose}><RIco.back /></button><div className="rl-top-label">A few glimpses for today</div></div>
        <div className="rl-feed"><article className="rl-item"><div className="rl-stage"><div className="rl-media rl-skel" style={{aspectRatio:'9 / 16'}} /></div><div className="rl-cap"><div className="rl-skel-row" /><div className="rl-skel-line" /></div></article></div>
      </div>
    );
  }

  const atEnd = active >= total;
  return (
    <div className={"rl-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="rl-top">
        <button className="rl-back" onClick={onClose}><RIco.back /></button>
        <div className="rl-top-label">{atEnd ? 'That’s today’s set' : `A few glimpses · ${Math.min(active + 1, total)} of ${total}`}</div>
        <span className="rl-top-dot" />
      </div>

      {/* a quiet finite tracker — ticks, never a filling dopamine bar */}
      <div className="rl-ticks">
        {set.map((_, i) => <span key={i} className={"rl-tick" + (i === active ? ' active' : i < active ? ' past' : '')} />)}
        <span className={"rl-tick rl-tick-end" + (atEnd ? ' active' : '')} />
      </div>

      <div className="rl-feed" ref={feedRef} onScroll={onScroll}>
        {set.map((it, i) => <ReelItem key={it.id} item={it} isActive={i === active} forceMenu={demoMenu && i === active} />)}
        <ReelEnd />
      </div>

      {!atEnd && <div className="rl-restcue" aria-hidden="true"><RIco.down /></div>}
    </div>
  );
}

Object.assign(window, { DiscoverReel, ReelItem, ReelEnd, REEL_SET });
