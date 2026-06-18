/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Discover · the surface
// A masonry of practitioner posts + woven mindful interstitials.
// Tap any tile → an immersive vertical story feed opens.
// ════════════════════════════════════════════════════════════

const { useState: useDS, useEffect: useDE, useRef: useDR } = React;

const DIco = {
  search:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  bell:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
  bag:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  play:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  heart:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  bookmark:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  share:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>,
  close:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  chevD:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  star:    (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--sand-50,#fdfcfa)"/></svg>,
  home:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  compass: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  find:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  book:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4z"/><path d="M4 17a3 3 0 0 1 3-3h13"/></svg>,
  lotus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 4c2 2.4 2 5.6 0 8-2-2.4-2-5.6 0-8zM4.5 9.5c3 .4 5 2.2 5.6 5.2-3-.4-5-2.2-5.6-5.2zM19.5 9.5c-3 .4-5 2.2-5.6 5.2 3-.4 5-2.2 5.6-5.2zM5 14c2.4 3.4 5 4 7 4s4.6-.6 7-4"/></svg>,
  users:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
};

const D_NAV = [
  { id: 'today', label: 'Today' },
  { id: 'discover', label: 'Discover' },
  { id: 'practice', label: 'Practice' },
  { id: 'find', label: 'Find' },
  { id: 'bazaar', label: 'Bazaar' },
];
const D_NAV_MOBILE = [
  { id: 'today', label: 'Today', icon: 'home' },
  { id: 'discover', label: 'Discover', icon: 'compass' },
  { id: 'practice', label: 'Practice', icon: 'lotus' },
  { id: 'find', label: 'Find', icon: 'find' },
  { id: 'you', label: 'You', icon: 'users' },
];
const DSASHA = 'https://i.pravatar.cc/240?img=47';
const OTYPE_LABEL = { session: 'Session', course: 'Course', workshop: 'Workshop', circle: 'Circle' };

// somatic poem lines
const SOMATIC_LINES = ['Soften the jaw.', 'Drop the shoulders.', 'Let the breath fall.', 'You are already here.'];

// ─── chrome ───────────────────────────────────────────────────
function DHeader() {
  return (
    <div className="d-header">
      <a className="d-logo"><span className="d-mark"><DIco.star /></span>Heelar</a>
      <nav className="d-nav">{D_NAV.map(n => <a key={n.id} className={n.id === 'discover' ? 'on' : ''}>{n.label}</a>)}</nav>
      <div className="d-tools">
        <button className="d-tool" aria-label="Search"><DIco.search /></button>
        <button className="d-tool" aria-label="Notifications"><DIco.bell /><span className="d-ping" /></button>
        <button className="d-avatar" aria-label="Your account"><img src={DSASHA} alt="" /></button>
      </div>
    </div>
  );
}
function DMobileHead() {
  return (
    <div className="d-mobile-head">
      <a className="d-logo"><span className="d-mark"><DIco.star /></span>Heelar</a>
      <div className="d-right">
        <button className="d-tool" aria-label="Search"><DIco.search /></button>
        <button className="d-tool" aria-label="Bazaar"><DIco.bag /></button>
      </div>
    </div>
  );
}
function DTabbar() {
  return (
    <div className="d-tabbar">
      {D_NAV_MOBILE.map(n => { const I = DIco[n.icon] || DIco.compass; return <a key={n.id} className={n.id === 'discover' ? 'on' : ''}><I /><span>{n.label}</span></a>; })}
    </div>
  );
}

// ─── tile renderers ───────────────────────────────────────────
function AuthorChip({ person }) {
  if (!person) return null;
  return <span className="d-author"><img src={person.av} alt="" /><span>{person.name}</span></span>;
}

function Tile({ item, onOpen }) {
  const P = window.D_PEOPLE;
  const person = item.by ? P[item.by] : null;
  const k = item.kind;
  const stop = (e) => e.stopPropagation();
  const [saved, setSaved] = useDS(false);

  const Save = () => (
    <button className={"d-save" + (saved ? ' saved' : '')} onClick={(e) => { stop(e); setSaved(s => !s); }} aria-label="Save"><DIco.bookmark /></button>
  );

  if (k === 'photo') {
    return (
      <div className={"d-tile d-tile-photo"} onClick={onOpen}>
        <div className="d-img-wrap">
          <img src={item.cover} alt="" style={{ aspectRatio: item.ar }} />
          <AuthorChip person={person} />
          <Save />
        </div>
      </div>
    );
  }

  if (k === 'video') {
    return (
      <div className="d-tile d-tile-video" onClick={onOpen}>
        <div className="d-img-wrap">
          <img src={item.cover} alt="" style={{ aspectRatio: item.ar }} />
          <span className="d-play"><DIco.play /></span>
          <AuthorChip person={person} />
          {item.dur && <span className="d-dur">{item.dur}</span>}
          <Save />
        </div>
      </div>
    );
  }

  if (k === 'audio') {
    return (
      <div className="d-tile d-tile-audio" onClick={onOpen}>
        <div className="d-img-wrap">
          <img src={item.cover} alt="" style={{ aspectRatio: item.ar }} />
          <span className="d-play"><DIco.play /></span>
          {item.free && <span className="d-badge is-free">Free</span>}
          {item.dur && <span className="d-dur">{item.dur}</span>}
          <Save />
        </div>
        <div className="d-cap">
          <div className="d-cap-text" style={{ fontFamily: 'var(--font-body)', fontStyle: 'normal', fontWeight: 500, color: 'var(--ink-900)', fontSize: 14 }}>{item.title}</div>
          {person && <div className="d-cap-by"><img src={person.av} alt="" /><span>{person.name}</span></div>}
        </div>
      </div>
    );
  }

  if (k === 'offering') {
    return (
      <div className="d-tile d-tile-offering" data-otype={item.otype} onClick={onOpen}>
        <div className="d-img-wrap">
          <img src={item.cover} alt="" style={{ aspectRatio: item.ar }} />
          <span className={"d-badge is-" + item.otype}>{OTYPE_LABEL[item.otype]}</span>
          <Save />
          <div className="d-offer-foot">
            <div>
              <div className="d-offer-title">{item.title}</div>
              <div className="d-offer-meta">{item.meta}</div>
            </div>
            <div className="d-offer-price">£{item.price}{item.sub ? '/mo' : ''}</div>
          </div>
        </div>
      </div>
    );
  }

  if (k === 'writing') {
    return (
      <div className="d-tile d-tile-writing" onClick={onOpen}>
        <div className="d-img-wrap">
          <img src={item.cover} alt="" style={{ aspectRatio: item.ar }} />
          <Save />
        </div>
        <div className="d-write-body">
          <div className="d-write-kicker">Writing</div>
          <div className="d-write-title">{item.title}</div>
          {person && <div className="d-write-by"><img src={person.av} alt="" /><span>{person.name} <span className="d-write-read">· {item.read}</span></span></div>}
        </div>
      </div>
    );
  }

  if (k === 'quote') {
    return (
      <div className={"d-tile d-tile-quote" + (item.tint ? ' tint-' + item.tint : '')} onClick={onOpen}>
        <div className="d-q-mark">&ldquo;</div>
        <div className="d-q-text">{item.text}</div>
        {person && <div className="d-q-by"><img src={person.av} alt="" /><span>{person.name}</span></div>}
      </div>
    );
  }

  if (k === 'quoteDark') {
    return (
      <div className={"d-tile d-tile-quoteDark tone-" + (item.tone || 'green')} onClick={onOpen}>
        <div className="d-q-mark">&ldquo;</div>
        <div className="d-q-text">{item.text}</div>
        {person && <div className="d-q-by"><img src={person.av} alt="" /><span>{person.name}</span></div>}
      </div>
    );
  }

  if (k === 'practitioner') {
    return (
      <div className="d-tile d-tile-practitioner" onClick={onOpen}>
        <div className="d-prac-img">
          <img src={item.portrait} alt="" />
          <div className="d-prac-info">
            <div className="d-prac-eyebrow">Practitioner</div>
            <div className="d-prac-name">{item.name}</div>
            <div className="d-prac-mod">{item.mod}</div>
            <button className="d-prac-follow" onClick={stop}>Follow<span className="d-prac-followers">{item.followers}</span></button>
          </div>
        </div>
      </div>
    );
  }

  if (k === 'breathe') {
    return (
      <div className="d-tile d-tile-breathe">
        <div className="d-breathe-circle" />
        <div className="d-breathe-text">Take a moment<br />before you continue</div>
      </div>
    );
  }

  if (k === 'community') {
    return (
      <div className="d-tile d-tile-community">
        <div className="d-comm-num">1,247</div>
        <div className="d-comm-text">people breathed together<br />this week on Heelar</div>
      </div>
    );
  }

  if (k === 'somatic') {
    return (
      <div className="d-tile d-tile-somatic">
        <div>
          {SOMATIC_LINES.map((l, i) => <div key={i} className="d-somatic-line">{l}</div>)}
        </div>
        <div className="d-somatic-from">a breath from {person ? person.name : 'Heelar'}</div>
      </div>
    );
  }

  if (k === 'product') {
    return (
      <div className="d-tile d-tile-product" onClick={onOpen}>
        <div className="d-img-wrap">
          <img src={item.cover} alt="" style={{ aspectRatio: item.ar }} />
          <span className="d-badge">Bazaar</span>
          <Save />
        </div>
        <div className="d-prod-body">
          <div className="d-prod-energy" style={{ '--c': item.intent || 'var(--royale-green)' }}><span className="d-prod-dot" />{item.energy}</div>
          <div className="d-prod-name">{item.name}</div>
          <div className="d-prod-foot"><span className="d-prod-price">£{item.price}</span><span className="d-prod-add">Add</span></div>
        </div>
      </div>
    );
  }

  return null;
}

// ─── story overlay ────────────────────────────────────────────
function StoryCard({ item }) {
  const P = window.D_PEOPLE;
  const person = item.by ? P[item.by] : null;
  const [saved, setSaved] = useDS(false);

  if (item.kind === 'breathe') {
    return (
      <div className="d-ov-card is-breathe">
        <div className="d-ov-breathe-circle" />
        <div className="d-ov-breathe-text">Take a moment<br />before you continue</div>
      </div>
    );
  }
  if (item.kind === 'quote' || item.kind === 'quoteDark') {
    const TONE_BG = { green: 'var(--royale-green)', teal: 'var(--teal-700)', clay: '#7a4a28', purple: 'var(--purple-900)' };
    const bg = item.kind === 'quoteDark' ? (TONE_BG[item.tone] || 'var(--royale-green)') : 'var(--royale-green)';
    return (
      <div className="d-ov-card" style={{ background: bg }}>
        <div className="d-ov-body" style={{ paddingBottom: 40 }}>
          {person && (
            <div className="d-ov-author">
              <img src={person.av} alt="" />
              <div><div className="d-ov-author-name">{person.name}</div><div className="d-ov-author-mod">{person.mod}</div></div>
            </div>
          )}
          <div className="d-ov-cap" style={{ fontSize: 24 }}>&ldquo;{item.text}&rdquo;</div>
          <div className="d-ov-actions">
            <button className={"d-ov-icon" + (saved ? ' saved' : '')} aria-label="Save" aria-pressed={saved} onClick={() => setSaved(s => !s)}><DIco.bookmark /></button>
            <button className="d-ov-icon" aria-label="Share"><DIco.share /></button>
          </div>
        </div>
      </div>
    );
  }

  const cover = item.cover || item.portrait;
  const isOffering = item.kind === 'offering';
  const isMedia = item.kind === 'video' || item.kind === 'audio';
  return (
    <div className="d-ov-card">
      <div className="d-ov-img"><img src={cover} alt="" /></div>
      {isMedia && <span className="d-ov-play"><DIco.play /></span>}
      <div className="d-ov-body">
        {person && (
          <div className="d-ov-author">
            <img src={person.av} alt="" />
            <div><div className="d-ov-author-name">{person.name}</div><div className="d-ov-author-mod">{person.mod}</div></div>
            <button className="d-ov-follow">Follow</button>
          </div>
        )}
        {item.kind === 'practitioner' && (
          <div className="d-ov-author"><div><div className="d-ov-author-name" style={{ fontSize: 20 }}>{item.name}</div><div className="d-ov-author-mod">{item.mod}</div></div><button className="d-ov-follow">Follow</button></div>
        )}
        {item.caption && <div className="d-ov-cap">{item.caption}</div>}
        {(item.title && (isOffering || isMedia || item.kind === 'writing')) && <div className="d-ov-title">{item.title}</div>}
        {item.meta && <div className="d-ov-meta">{item.meta}</div>}
        {(isOffering) && (
          <div className="d-ov-actions">
            <button className="d-ov-cta">View {OTYPE_LABEL[item.otype].toLowerCase()} · £{item.price}{item.sub ? '/mo' : ''}</button>
            <button className={"d-ov-icon" + (saved ? ' saved' : '')} aria-label="Save" aria-pressed={saved} onClick={() => setSaved(s => !s)}><DIco.bookmark /></button>
          </div>
        )}
        {!isOffering && (
          <div className="d-ov-actions">
            {isMedia && <button className="d-ov-cta">{item.kind === 'audio' ? 'Listen' : 'Watch'}{item.dur ? ` · ${item.dur}` : ''}</button>}
            {item.kind === 'writing' && <button className="d-ov-cta">Read · {item.read}</button>}
            <button className={"d-ov-icon" + (saved ? ' saved' : '')} aria-label="Save" aria-pressed={saved} onClick={() => setSaved(s => !s)}><DIco.bookmark /></button>
            <button className="d-ov-icon" aria-label="Appreciate"><DIco.heart /></button>
            <button className="d-ov-icon" aria-label="Share"><DIco.share /></button>
          </div>
        )}
      </div>
    </div>
  );
}

function StoryOverlay({ open, items, startIndex, onClose }) {
  const feedRef = useDR(null);
  const [active, setActive] = useDS(startIndex || 0);

  useDE(() => {
    if (open && feedRef.current) {
      const el = feedRef.current;
      // jump to the tapped card without animation
      requestAnimationFrame(() => {
        const card = el.children[startIndex];
        if (card) el.scrollTop = card.offsetTop;
        setActive(startIndex || 0);
      });
    }
  }, [open, startIndex]);

  const onScroll = (e) => {
    const el = e.currentTarget;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    if (idx !== active) setActive(idx);
  };

  return (
    <div className={"d-overlay" + (open ? ' open' : '')} onClick={onClose}>
      <button className="d-ov-close" aria-label="Close" onClick={onClose}><DIco.close /></button>
      <div className="d-ov-prog">
        {items.map((_, i) => (
          <span key={i} className={"d-ov-ps" + (i < active ? ' done' : i === active ? ' active' : '')}><span className="d-ov-pf" /></span>
        ))}
      </div>
      <div className="d-ov-feed" ref={feedRef} onScroll={onScroll} onClick={(e) => e.stopPropagation()}>
        {items.map((it, i) => <StoryCard key={it.id || i} item={it} />)}
      </div>
      <div className="d-ov-hint"><DIco.chevD /><span>swipe</span></div>
    </div>
  );
}

// ─── reveal-on-scroll ─────────────────────────────────────────
function useReveal() {
  const ref = useDR(null);
  useDE(() => {
    const root = ref.current;
    if (!root) return;
    const tiles = root.querySelectorAll('.d-tile');
    // fallback: guarantee everything is visible even outside a scroll context
    // (e.g. zoomed-out design canvas where IO never fires)
    const revealAll = () => tiles.forEach(t => t.classList.add('in'));
    const fallback = setTimeout(revealAll, 1200);
    if (!('IntersectionObserver' in window)) { revealAll(); return () => clearTimeout(fallback); }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '200px 0px 200px 0px', threshold: 0.01 });
    tiles.forEach((t, i) => { t.style.transitionDelay = `${Math.min(i * 18, 240)}ms`; io.observe(t); });
    return () => { io.disconnect(); clearTimeout(fallback); };
  }, []);
  return ref;
}

// ─── the page ─────────────────────────────────────────────────
function DiscoverPage({ viewport = 'desktop', initialFilter = 'all', storyOnly = false, overlayStart = 0, state = 'full' }) {
  const isMobile = viewport === 'mobile';
  const [filter, setFilter] = useDS(initialFilter);
  const [overlay, setOverlay] = useDS({ open: storyOnly, index: overlayStart });
  const masonryRef = useReveal();

  const feed = window.D_FEED;
  // story feed = only the "openable" posts (skip pure interstitials except breathe)
  const storyItems = feed.filter(it => it.kind !== 'community' && it.kind !== 'somatic');
  const storyIndexOf = (item) => storyItems.findIndex(s => s.id === item.id);

  // story-only mode — overlay fills a phone-sized frame (for the canvas artboard)
  if (storyOnly) {
    return (
      <div className="disc-host is-mobile" style={{ height: '100%', background: '#000' }}>
        <StoryOverlay open={true} items={storyItems} startIndex={overlayStart} onClose={() => {}} />
      </div>
    );
  }

  const visible = feed.filter(it => {
    if (filter === 'all') return true;
    if (filter === 'following') return ['luna', 'aria', 'james'].includes(it.by); // demo: followed set
    const b = window.D_bucket(it);
    return b === filter;
  });
  const sparse = state === 'sparse';
  const offline = state === 'offline';
  const shown = sparse ? visible.slice(0, 5) : visible;

  const openStory = (item) => {
    const idx = storyIndexOf(item);
    if (idx >= 0) setOverlay({ open: true, index: idx });
  };

  return (
    <div className={"disc-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="d-ambient" />
      {isMobile ? <DMobileHead /> : <DHeader />}

      <div className="d-page">
        <div className="d-titleblock">
          <div>
            <div className="d-eyebrow"><span className="d-dot" />Discover</div>
            <h1>Wander a while in <em>good company</em></h1>
          </div>
          {!isMobile && <div className="d-sub">Posts from practitioners across Heelar — and a few breaths of our own.</div>}
        </div>

        <div className="d-filters">
          {window.D_FILTERS.map(f => (
            <button key={f.id} className={"d-filter" + (filter === f.id ? ' on' : '')} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>
      </div>

      <div className="d-masonry" ref={masonryRef}>
        {shown.map(it => <Tile key={it.id} item={it} onOpen={() => openStory(it)} />)}
      </div>

      {offline && <div className="d-offline"><span className="d-offline-dot" />You’re offline — these are glimpses you’ve seen before. The full wander returns when you’re back.</div>}

      <div className="d-end">
        <div className="d-end-text">{sparse ? 'Heelar is young here — these are the few glimpses shared so far. More practitioners arrive each week; the wander deepens with them.' : "That's the feed for now. Come back tomorrow — the practitioners will have moved, and so, perhaps, will you."}</div>
        <button className="d-end-btn">Back to Today</button>
      </div>

      {isMobile && <DTabbar />}

      <StoryOverlay
        open={overlay.open}
        items={storyItems}
        startIndex={overlay.index}
        onClose={() => setOverlay({ open: false, index: 0 })}
      />
    </div>
  );
}

Object.assign(window, { DiscoverPage, Tile, useReveal, StoryOverlay });
