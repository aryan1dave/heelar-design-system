/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practice · the surface
// The free (+ Heelar+) media library. Enter by FELT STATE and
// TIME, not genre. Browse / Library modes. A breathing
// mini-player and a full-screen ambient now-playing.
// ════════════════════════════════════════════════════════════

const { useState: usePS, useMemo: usePM } = React;

const PIco = {
  search:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  bell:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
  play:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  prev:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 5v14M20 5v14l-11-7z"/></svg>,
  next:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M18 5v14M4 5v14l11-7z"/></svg>,
  audio:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
  video:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><polygon points="6,3 20,12 6,21"/></svg>,
  practice:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/></svg>,
  course:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5h12a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2z"/><path d="M18 7h2v12a2 2 0 0 1-2 2"/></svg>,
  star:    (p={}) => <svg viewBox="140 5 16 16" fill="currentColor" {...p}><path d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/></svg>,
  bookmark:(p={}) => <svg viewBox="0 0 24 24" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  close:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  arrR:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  sort:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6-6 6 6M6 15l6 6 6-6"/></svg>,
  grid:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  list:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>,
  plus:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  expand:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>,
  collapse:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>,
  heart:   (p={}) => <svg viewBox="0 0 24 24" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  download:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>,
  home:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  compass: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  find:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  lotus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20c-4 0-8-2.5-8-6 1.6.2 3 .8 4 1.6C7.5 11 9 8.5 12 6c3 2.5 4.5 5 4 9.6 1-.8 2.4-1.4 4-1.6 0 3.5-4 6-8 6z"/></svg>,
};

// felt-state glyphs (animated breathing ring inside)
const StateGlyph = ({ id }) => {
  const ring = <circle className="psg-ring" cx="13" cy="13" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />;
  const map = {
    moon:    <path d="M19 14.5A8 8 0 0 1 9.5 5a7 7 0 1 0 9.5 9.5z" fill="currentColor" stroke="none"/>,
    mountain:<path d="M3 19l6-10 4 6 2-3 6 7z" fill="currentColor" stroke="none"/>,
    wind:    <path d="M3 9h11a3 3 0 1 0-3-3M3 14h16a3 3 0 1 1-3 3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>,
    target:  <g fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="13" cy="13" r="8"/><circle cx="13" cy="13" r="3.5"/></g>,
    heart:   <path d="M13 21l-7-6.5A4.3 4.3 0 1 1 13 8a4.3 4.3 0 1 1 7 6.5z" fill="currentColor" stroke="none"/>,
    star:    ring,
  };
  return <svg viewBox="0 0 26 26">{map[id] || ring}</svg>;
};

const P_NAV = [
  { id: 'today', label: 'Today' }, { id: 'discover', label: 'Discover' },
  { id: 'practice', label: 'Practice' }, { id: 'find', label: 'Find' }, { id: 'bazaar', label: 'Bazaar' },
];
const P_NAV_MOBILE = [
  { id: 'today', label: 'Today', icon: 'home' }, { id: 'discover', label: 'Discover', icon: 'compass' },
  { id: 'practice', label: 'Practice', icon: 'lotus' }, { id: 'find', label: 'Find', icon: 'find' }, { id: 'you', label: 'You', icon: 'bookmark' },
];
const PSASHA = 'https://i.pravatar.cc/240?img=47';
const KIND_ICON = { audio: 'audio', video: 'video', practice: 'practice', course: 'course' };

function PHeader() {
  return (
    <div className="p-header">
      <a className="p-logo"><span className="p-mark"><PIco.star /></span>Heelar</a>
      <nav className="p-nav">{P_NAV.map(n => <a key={n.id} className={n.id === 'practice' ? 'on' : ''}>{n.label}</a>)}</nav>
      <div className="p-tools"><button className="p-tool" aria-label="Search"><PIco.search /></button><button className="p-tool" aria-label="Notifications"><PIco.bell /></button><button className="p-avatar" aria-label="Your account"><img src={PSASHA} alt="" /></button></div>
    </div>
  );
}
function PMobileHead() {
  return (
    <div className="p-mobile-head">
      <a className="p-logo"><span className="p-mark"><PIco.star /></span>Heelar</a>
      <div style={{ display: 'flex', gap: 2 }}><button className="p-tool" aria-label="Search"><PIco.search /></button><button className="p-tool" aria-label="Notifications"><PIco.bell /></button></div>
    </div>
  );
}
function PTabbar() {
  return <div className="p-tabbar">{P_NAV_MOBILE.map(n => { const I = PIco[n.icon] || PIco.lotus; return <a key={n.id} className={n.id === 'practice' ? 'on' : ''}><I /><span>{n.label}</span></a>; })}</div>;
}

// ─── media card ───────────────────────────────────────────────
function MediaCard({ m, onPlay }) {
  const P = window.PR_PEOPLE; const person = P[m.by];
  const Ki = PIco[KIND_ICON[m.kind]] || PIco.audio;
  const durLabel = m.kind === 'course' ? `${m.lessons} lessons` : `${m.mins} min`;
  return (
    <button className="mc" onClick={onPlay}>
      <div className="mc-art">
        <img src={m.cover} alt="" />
        <span className="mc-type"><Ki />{m.kind}</span>
        <span className={"mc-tier " + m.tier}>{m.tier === 'plus' ? <><PIco.star />Heelar+</> : 'Free'}</span>
        <span className="mc-dur">{durLabel}</span>
        <span className="mc-play"><PIco.play /></span>
        {m.progress != null && <span className="mc-prog"><span className="mc-prog-fill" style={{ width: m.progress + '%' }} /></span>}
      </div>
      <div className="mc-info">
        <div className="mc-title">{m.title}</div>
        <div className="mc-by"><em>{person.name}</em><span className="mc-plays">· {m.plays}</span></div>
      </div>
    </button>
  );
}

// ─── continue card ────────────────────────────────────────────
function ContinueCard({ m, onPlay }) {
  const P = window.PR_PEOPLE; const person = P[m.by];
  const left = Math.max(1, Math.round(m.mins * (1 - (m.progress || 0) / 100)));
  return (
    <button className="cc" onClick={onPlay}>
      <div className="cc-art"><img src={m.cover} alt="" /><span className="cc-play"><PIco.play /></span></div>
      <div className="cc-info">
        <div className="cc-kicker">Pick back up</div>
        <div className="cc-title">{m.title}</div>
        <div className="cc-left">{left} min left · {person.name}</div>
        <div className="cc-bar"><span className="cc-bar-fill" style={{ width: (m.progress || 0) + '%' }} /></div>
      </div>
    </button>
  );
}

// ─── shelf ─────────────────────────────────────────────────────
function Shelf({ shelf, onPlay }) {
  const items = shelf.ids.map(id => window.PR_byId(id)).filter(Boolean);
  return (
    <div className="p-shelf">
      <div className="p-shelf-head">
        <div>
          <div className="p-shelf-eye">{shelf.eyebrow}</div>
          <h2>{shelf.title}</h2>
        </div>
        <a className="p-shelf-all">See all<PIco.arrR /></a>
      </div>
      <div className="p-rail">{items.map(m => <MediaCard key={m.id} m={m} onPlay={() => onPlay(m)} />)}</div>
    </div>
  );
}

// ─── browse mode ──────────────────────────────────────────────
function Browse({ onPlay, isMobile, initState=null, initDur='any' }) {
  const [state, setState] = usePS(initState);   // felt state filter
  const [dur, setDur] = usePS(initDur);       // time budget
  const STATES = window.PR_STATES;
  const stateObj = STATES.find(s => s.id === state);
  const durObj = window.PR_DURATIONS.find(d => d.id === dur);

  // hero = a calm featured piece, tinted by state if chosen
  const hero = window.PR_byId('m1');
  const heroPerson = window.PR_PEOPLE[hero.by];

  const continueItems = window.PR_CONTINUE.map(id => window.PR_byId(id));

  // shelves filtered by state + duration
  const shelves = usePM(() => {
    return window.PR_SHELVES.map(sh => {
      let ids = sh.ids;
      if (state) ids = ids.filter(id => (window.PR_byId(id).states || []).includes(state));
      if (durObj && durObj.id !== 'any') ids = ids.filter(id => {
        const mm = window.PR_byId(id).mins;
        return durObj.min ? mm >= durObj.min : mm <= durObj.max;
      });
      return { ...sh, ids };
    }).filter(sh => sh.ids.length);
  }, [state, dur]);

  return (
    <>
      {/* state chooser */}
      <div className="p-page">
        <div className="p-states-wrap">
          <div className="p-states-q">What do you need right now?</div>
          <div className="p-states">
            {STATES.map(s => (
              <button key={s.id} className={"p-state" + (state === s.id ? ' on' : '')} style={{ '--st-color': s.color }} onClick={() => setState(state === s.id ? null : s.id)}>
                <span className="p-state-glyph"><StateGlyph id={s.glyph} /></span>
                <div>
                  <div className="p-state-label">{s.label}</div>
                  <div className="p-state-sub">{s.sub}</div>
                </div>
              </button>
            ))}
          </div>

          {stateObj && (
            <div className="p-state-active">
              <span className="psa-dot" style={{ background: stateObj.color }} />
              <span className="psa-text">Tuned to <strong>{stateObj.label.toLowerCase()}</strong> — {stateObj.sub}.</span>
              <button className="psa-clear" onClick={() => setState(null)}><PIco.close />Clear</button>
            </div>
          )}

          {/* time budget */}
          <div className="p-time">
            <span className="p-time-lbl">I have…</span>
            {window.PR_DURATIONS.map(d => (
              <button key={d.id} className={"p-time-chip" + (dur === d.id ? ' on' : '')} onClick={() => setDur(d.id)}>{d.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* continue — resume-first, right after you've named your need */}
      {continueItems.length > 0 && (
        <div className="p-page">
          <div className="p-continue p-shelf">
            <div className="p-shelf-head"><div><div className="p-shelf-eye">Where you left off</div><h2>Pick back <em>up</em></h2></div></div>
            <div className="p-cont-rail">{continueItems.map(m => <ContinueCard key={m.id} m={m} onPlay={() => onPlay(m)} />)}</div>
          </div>
        </div>
      )}

      {/* featured hero */}
      <div className="p-page">
        <div className="p-hero-wrap">
          <div className="p-hero" onClick={() => onPlay(hero)}>
            <div className="p-hero-bg"><img src={hero.cover} alt="" /></div>
            <div className="p-hero-body">
              <div className="p-hero-eye"><span className="phe-dot" />{stateObj ? `For when you want to ${stateObj.label.toLowerCase()}` : 'Daily practice · for your Mind season'}</div>
              <div className="p-hero-title">{hero.title}</div>
              <div className="p-hero-meta">
                <span className="p-hero-prac"><img src={heroPerson.av} alt="" /><span><span className="p-hero-prac-name">{heroPerson.name}</span><span className="p-hero-prac-sub" style={{ display: 'block' }}>{heroPerson.mod}</span></span></span>
                <span className="p-hero-stats">{hero.mins} min · {hero.plays} plays</span>
              </div>
              <div className="p-hero-actions">
                <button className="p-hero-play"><PIco.play />{hero.progress ? 'Resume' : 'Begin'}</button>
                <button className="p-hero-save" aria-label="Save" onClick={(e) => e.stopPropagation()}><PIco.bookmark style={{ fill: 'none' }} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* shelves */}
      <div className="p-page">
        <div className="p-shelves">
          {shelves.map(sh => <Shelf key={sh.id} shelf={sh} onPlay={onPlay} />)}
        </div>
      </div>
    </>
  );
}

// ─── library mode ─────────────────────────────────────────────
function Library({ onPlay, isMobile, listView = false, firstRun = false, onBrowse }) {
  const [view, setView] = usePS(listView ? 'list' : 'grid');
  // first-run: nothing saved / downloaded / in-progress yet — a warm invitation
  // back to Browse (the felt-state chooser), never a barren shelf or a streak nudge.
  if (firstRun) return (
    <div className="p-page">
      <div className="p-lib-first">
        <span className="p-lib-first-ic"><PIco.lotus /></span>
        <h3>Your library fills as you <em>practise</em></h3>
        <p>Anything you save, download, or leave partway through gathers here — yours to return to. Begin by choosing how you’d like to feel.</p>
        <button className="p-lib-first-cta" onClick={onBrowse}>Choose how you’d like to feel</button>
      </div>
    </div>
  );
  const all = window.PR_LIBRARY_ITEMS.map(id => window.PR_byId(id));
  const inProgress = all.filter(m => m.progress != null);
  const downloaded = window.PR_DOWNLOADED.map(id => window.PR_byId(id));
  const dlSet = new Set(window.PR_DOWNLOADED);
  const saved = all.filter(m => m.progress == null && !dlSet.has(m.id));
  const renderItems = (items) => view === 'grid'
    ? <div className="p-lib-grid">{items.map(m => <MediaCard key={m.id} m={m} onPlay={() => onPlay(m)} />)}</div>
    : <div className="p-lib-list">{items.map((m, i) => {
        const Ki = PIco[KIND_ICON[m.kind]] || PIco.audio; const person = window.PR_PEOPLE[m.by];
        return (
          <div key={m.id} className="lr" onClick={() => onPlay(m)}>
            <span className="lr-num">{i + 1}</span>
            <span className="lr-thumb"><img src={m.cover} alt="" />{dlSet.has(m.id) && <span className="lr-dl"><PIco.download /></span>}</span>
            <div className="lr-info">
              <div className="lr-title">{m.title}</div>
              <div className="lr-meta"><span className="lr-type"><Ki />{m.kind}</span> · {person.name}{m.progress != null ? ` · ${m.progress}% in` : ''}</div>
            </div>
            <span className="lr-dur">{m.kind === 'course' ? `${m.lessons} lessons` : `${m.mins} min`}</span>
            <button className="lr-add" aria-label="Add to library" onClick={(e) => e.stopPropagation()}><PIco.plus /></button>
          </div>
        );
      })}</div>;
  return (
    <div className="p-page">
      <div className="p-lib">
        <div className="p-lib-pinned">
          {window.PR_PLAYLISTS.map(pl => {
            const badge = pl.kind === 'liked' ? <PIco.heart style={{ fill: '#fff', stroke: 'none' }} /> : pl.kind === 'offline' ? <PIco.download /> : <PIco.play />;
            return (
              <div key={pl.id} className="pin" onClick={() => onPlay(window.PR_byId(window.PR_LIBRARY_ITEMS[0]))}>
                <div className="pin-art"><img src={pl.cover} alt="" /><span className="pin-badge">{badge}</span></div>
                <div><div className="pin-title">{pl.title}</div><div className="pin-meta">{pl.meta}</div></div>
              </div>
            );
          })}
        </div>

        <div className="p-lib-head">
          <div className="p-lib-head-l"><span className="p-shelf-eye">Your library</span><h2>What you’ve <em>kept</em></h2></div>
          <div className="p-lib-vt">
            <button className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')} aria-label="Grid view"><PIco.grid /></button>
            <button className={view === 'list' ? 'on' : ''} onClick={() => setView('list')} aria-label="List view"><PIco.list /></button>
          </div>
        </div>

        {inProgress.length > 0 && <>
          <div className="p-lib-sec"><span className="p-lib-sec-t">In progress</span><span className="p-lib-sec-n">{inProgress.length}</span></div>
          {renderItems(inProgress)}
        </>}

        <div className="p-lib-sec"><span className="p-lib-sec-t">Saved</span><span className="p-lib-sec-n">{saved.length}</span></div>
        {renderItems(saved)}

        {downloaded.length > 0 && <>
          <div className="p-lib-sec"><span className="p-lib-sec-t"><PIco.download style={{ width: 14, height: 14, marginRight: 6, verticalAlign: '-2px' }} />Downloaded</span><span className="p-lib-sec-n">{downloaded.length} · offline</span></div>
          {renderItems(downloaded)}
        </>}
      </div>
    </div>
  );
}

// ─── mini-player ──────────────────────────────────────────────
function MiniPlayer({ now, isMobile, onExpand }) {
  const m = window.PR_byId(now.id); const person = window.PR_PEOPLE[m.by];
  const [playing, setPlaying] = usePS(true);
  return (
    <div className="p-player">
      {isMobile && <div className="pp-mobile-bar"><div className="pp-mobile-bar-fill" style={{ width: now.progress + '%' }} /></div>}
      <div className="pp-orb" onClick={onExpand}><img src={m.cover} alt="" /></div>
      <div className="pp-meta"><div className="pp-title">{m.title}</div><div className="pp-by">{person.name}</div></div>
      <div className="pp-controls">
        {!isMobile && <button className="pp-ctl" aria-label="Previous"><PIco.prev /></button>}
        <button className="pp-play" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(p => !p)}>{playing ? <PIco.pause /> : <PIco.play />}</button>
        {!isMobile && <button className="pp-ctl" aria-label="Next"><PIco.next /></button>}
      </div>
      <div className="pp-scrub">
        <span className="pp-time">{now.elapsed}</span>
        <div className="pp-track"><div className="pp-track-fill" style={{ width: now.progress + '%' }} /><span className="pp-track-knob" style={{ left: now.progress + '%' }} /></div>
        <span className="pp-time">{now.total}</span>
      </div>
      <div className="pp-right">
        <button className="pp-expand" aria-label="Expand player" onClick={onExpand}><PIco.expand /></button>
      </div>
    </div>
  );
}

// ─── full-screen breathing player ─────────────────────────────
function FullPlayer({ open, now, onClose }) {
  const m = window.PR_byId(now.id); const person = window.PR_PEOPLE[m.by];
  const isVideo = m.kind === 'video';
  if (isVideo) return (
    <div className={"p-fsplayer p-fsvideo" + (open ? ' open' : '')}>
      <div className="p-fsv-stage"><img src={m.cover} alt="" />
        <span className="p-fsv-scrim" />
        <div className="p-fsv-top">
          <button className="p-fsv-ic" aria-label="Close" onClick={onClose}><PIco.collapse /></button>
          <span className="p-fs-label">Now playing</span>
          <button className="p-fsv-ic" aria-label="Fullscreen"><svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></button>
        </div>
        <button className="p-fsv-bigplay" aria-label="Pause"><PIco.pause /></button>
        <div className="p-fsv-rotate"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12a10 10 0 0 1 17-7M22 12a10 10 0 0 1-17 7"/><path d="M19 2v3h-3M5 22v-3h3"/></svg>Rotate for full screen</div>
      </div>
      <div className="p-fsv-meta">
        <div className="p-fsv-title">{m.title}</div>
        <div className="p-fsv-by"><img src={person.av} alt="" />{person.name} · {person.mod}</div>
      </div>
      <div className="p-fsv-controls">
        <div className="p-fs-track"><div className="p-fs-track-fill" style={{ width: now.progress + '%' }} /><span className="p-fs-track-knob" style={{ left: now.progress + '%' }} /></div>
        <div className="p-fs-times"><span>{now.elapsed}</span><span>-{now.total}</span></div>
        <div className="p-fsv-row">
          <button className="p-fsv-tic" aria-label="Back 15 seconds"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L4 12l7 7M20 5l-7 7 7 7"/></svg></button>
          <button className="p-fsv-tic" aria-label="Play"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><polyline points="3 4 3 9 8 9"/><text x="12" y="15.5" fontSize="7" fill="currentColor" stroke="none" textAnchor="middle">15</text></svg></button>
          <button className="p-fsv-cc">CC</button>
          <button className="p-fsv-tic" aria-label="Forward 15 seconds"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M13 5l7 7-7 7M4 5l7 7-7 7"/></svg></button>
        </div>
      </div>
    </div>
  );
  return (
    <div className={"p-fsplayer" + (open ? ' open' : '')}>
      <div className="p-fsplayer-bg"><img src={m.cover} alt="" /></div>
      <div className="p-fs-top">
        <button className="p-fs-close" aria-label="Close" onClick={onClose}><PIco.collapse /></button>
        <span className="p-fs-label">Now playing</span>
        <button className="p-fs-close" aria-label="Save" style={{ background: 'transparent' }}><PIco.bookmark style={{ fill: 'none', stroke: '#fff', strokeWidth: 1.8, width: 18, height: 18 }} /></button>
      </div>
      <div className="p-fs-body">
        <div className="p-fs-orb">
          <div className="p-fs-orb-ring r2" />
          <div className="p-fs-orb-ring r1" />
          <div className="p-fs-orb-core"><img src={m.cover} alt="" /></div>
        </div>
        <div className="p-fs-info">
          <div className="p-fs-title">{m.title}</div>
          <div className="p-fs-by">{person.name} · {person.mod}</div>
        </div>
        <div className="p-fs-breathe-cue">breathe with the light — in… and out…</div>
      </div>
      <div className="p-fs-controls">
        <div className="p-fs-track"><div className="p-fs-track-fill" style={{ width: now.progress + '%' }} /></div>
        <div className="p-fs-times"><span>{now.elapsed}</span><span>-{now.total}</span></div>
        <div className="p-fs-btns">
          <button className="p-fs-btn" aria-label="Previous"><PIco.prev /></button>
          <button className="p-fs-bigplay" aria-label="Pause"><PIco.pause /></button>
          <button className="p-fs-btn" aria-label="Next"><PIco.next /></button>
        </div>
      </div>
    </div>
  );
}

// ─── search overlay (searches the media library) ──────────────
function PSearch({ q, setQ, view, setView, onPlay, onClose }) {
  const RECENTS = ['long exhale', 'sleep', 'grounding', 'Luna Vargas'];
  const SUGGEST = ['Breathwork', 'Sound baths', 'Sleep', 'Grief', 'Morning', 'Focus'];
  const results = q ? window.PR_MEDIA.filter(m => {
    const p = window.PR_PEOPLE[m.by];
    return (m.title + ' ' + m.kind + ' ' + (p ? p.name + ' ' + p.mod : '')).toLowerCase().includes(q.toLowerCase());
  }) : [];
  const showResults = view === 'results' && q;
  return (
    <div className="p-search-ov">
      <div className="p-search-bar">
        <button className="p-search-back" aria-label="Back" onClick={onClose}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
        <div className="p-search-field">
          <PIco.search />
          <input autoFocus value={q} placeholder="Search practices, people, sounds" onChange={e => { setQ(e.target.value); setView(e.target.value ? 'results' : 'open'); }} />
          {q && <button className="p-search-clear" aria-label="Clear search" onClick={() => { setQ(''); setView('open'); }}><PIco.close /></button>}
        </div>
      </div>
      <div className="p-search-body">
        {!showResults ? (
          <>
            <div className="p-search-sec">Recent</div>
            <div className="p-search-recents">{RECENTS.map(r => <button key={r} className="p-search-recent" onClick={() => { setQ(r); setView('results'); }}><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>{r}</button>)}</div>
            <div className="p-search-sec">Try</div>
            <div className="p-search-sugg">{SUGGEST.map(s => <button key={s} className="p-search-chip" onClick={() => { setQ(s); setView('results'); }}>{s}</button>)}</div>
          </>
        ) : results.length ? (
          <>
            <div className="p-search-count">{results.length} {results.length === 1 ? 'practice' : 'practices'} for “{q}”</div>
            <div className="p-lib-list">{results.map((m, i) => {
              const Ki = PIco[KIND_ICON[m.kind]] || PIco.audio; const person = window.PR_PEOPLE[m.by];
              return (
                <div key={m.id} className="lr" onClick={() => { onPlay(m); onClose(); }}>
                  <span className="lr-thumb"><img src={m.cover} alt="" /></span>
                  <div className="lr-info"><div className="lr-title">{m.title}</div><div className="lr-meta"><span className="lr-type"><Ki />{m.kind}</span> · {person.name} · {m.tier === 'plus' ? 'Heelar+' : 'Free'}</div></div>
                  <span className="lr-dur">{m.mins} min</span>
                  <button className="lr-add" aria-label="Play" onClick={(e) => e.stopPropagation()}><PIco.play /></button>
                </div>
              );
            })}</div>
          </>
        ) : (
          <div className="p-search-empty"><span className="p-search-empty-ic"><PIco.search /></span><h3>Nothing matched <em>that, yet</em></h3><p>Try a feeling or a length — or let the felt-state chooser guide you.</p></div>
        )}
      </div>
    </div>
  );
}

// ─── the page ─────────────────────────────────────────────────
function PracticePage({ viewport = 'desktop', mode = 'browse', player = 'mini', libraryList = false, libraryEmpty = false, initState = null, initDur = 'any', search = null, inShell = false }) {
  const isMobile = viewport === 'mobile';
  const [tab, setTab] = usePS(mode);            // browse | library
  const [now, setNow] = usePS(player === 'videofull' ? { id: 'm2', elapsed: '4:12', total: '20:00', progress: 21 } : window.PR_NOW);
  const [showPlayer, setShowPlayer] = usePS(player !== 'none');
  const [full, setFull] = usePS(player === 'full' || player === 'videofull');
  const [searchView, setSearchView] = usePS(search);   // null | 'open' | 'results'
  const [q, setQ] = usePS(search === 'results' ? 'breath' : '');

  const onPlay = (m) => { setNow({ id: m.id, elapsed: '0:00', total: `${m.mins}:00`, progress: m.progress || 2 }); setShowPlayer(true); };

  return (
    <div className={"pr-host" + (isMobile ? ' is-mobile' : '') + (inShell ? ' pr-inshell' : '')}>
      <div className="p-ambient" />
      {isMobile ? null : <PHeader />}

      <div className="p-page">
        <div className="p-modebar">
          <div className="p-modebar-top">
            <div className="p-title-grp"><div className="p-eyebrow"><span className="p-dot" />Free &amp; Heelar+</div><h1 className="p-title-h">Practice</h1></div>
            <button className="p-search" aria-label="Search" onClick={() => setSearchView('open')}><PIco.search /></button>
          </div>
          <div className="p-seg" role="tablist">
            <span className="p-seg-thumb" style={{ transform: tab === 'library' ? 'translateX(100%)' : 'none' }} />
            <button role="tab" aria-selected={tab === 'browse'} className={"p-seg-btn" + (tab === 'browse' ? ' on' : '')} onClick={() => setTab('browse')}>Browse</button>
            <button role="tab" aria-selected={tab === 'library'} className={"p-seg-btn" + (tab === 'library' ? ' on' : '')} onClick={() => setTab('library')}>Your library</button>
          </div>
        </div>
      </div>

      {tab === 'browse' ? <Browse onPlay={onPlay} isMobile={isMobile} initState={initState} initDur={initDur} /> : <Library onPlay={onPlay} isMobile={isMobile} listView={libraryList} firstRun={libraryEmpty} onBrowse={() => setTab('browse')} />}

      {/* spacer so player doesn't cover content */}
      <div style={{ height: inShell ? (showPlayer && !full ? 72 : 8) : (showPlayer ? (isMobile ? 140 : 84) : (isMobile ? 80 : 0)) }} />

      {/* In the shared GlassShell the tab bar is the shell's, and the mini-player
         docks as the shell's GMini accessory — neither is re-rendered here. */}
      {!inShell && isMobile && <PTabbar />}
      {showPlayer && !full && !inShell && <MiniPlayer now={now} isMobile={isMobile} onExpand={() => setFull(true)} />}
      <FullPlayer open={full} now={now} onClose={() => setFull(false)} />
      {searchView && <PSearch q={q} setQ={setQ} view={searchView} setView={setSearchView} onPlay={onPlay} onClose={() => setSearchView(null)} />}
    </div>
  );
}

Object.assign(window, { PracticePage });
