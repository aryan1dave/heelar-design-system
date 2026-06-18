/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Journal · the surface
// Bookshelf → reader → editor, plus the Release ritual:
// write to let go, hold to burn, breathe, leave only ash.
// ════════════════════════════════════════════════════════════

const { useState: useJS, useRef: useJR, useEffect: useJE } = React;

const JIco = {
  search:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  bell:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
  plus:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  back:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  lock:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  flame:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-1 .3-1.8.7-2.5C9 10 9 11.5 10 12c0-2.5 1-4 2-6z"/><path d="M12 22a6 6 0 0 0 6-6c0-1.5-.5-3-1.5-4.2"/></svg>,
  flameFill:(p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M13.5 1.5c.5 4 4.5 5.5 4.5 10.5a6 6 0 0 1-12 0c0-2 .8-3.4 1.8-4.6.3 1.8 1.2 2.8 2.2 3.1-.3-3 1-6 3.5-9z"/></svg>,
  pen:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>,
  clock:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  message: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-1.2 4.3 8.6 8.6 0 0 1-7.4 4.2 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3 8.6 8.6 0 0 1 4.2-7.4A8.4 8.4 0 0 1 11.5 2a8.6 8.6 0 0 1 8.5 8.5z"/></svg>,
  heart:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  pulse:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3a3 3 0 0 1 3 3c0 1.6-1 2.4-1 4 0 .8.4 1.3 1 2 .9 1 1.5 2 1.5 3.5A4.5 4.5 0 0 1 12 20a4.5 4.5 0 0 1-4.5-4.5c0-1.5.6-2.5 1.5-3.5.6-.7 1-1.2 1-2 0-1.6-1-2.4-1-4a3 3 0 0 1 3-3z"/></svg>,
  quote:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 7h4v6a4 4 0 0 1-4 4v-2a2 2 0 0 0 2-2H7zM15 7h4v6a4 4 0 0 1-4 4v-2a2 2 0 0 0 2-2h-2z"/></svg>,
  spark:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 4c.7 2.6 1.4 3.3 4 4-2.6.7-3.3 1.4-4 4-.7-2.6-1.4-3.3-4-4 2.6-.7 3.3-1.4 4-4z"/><path d="M18 14c.4 1.4.8 1.8 2.2 2.2-1.4.4-1.8.8-2.2 2.2-.4-1.4-.8-1.8-2.2-2.2 1.4-.4 1.8-.8 2.2-2.2z"/></svg>,
  breath:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}><circle cx="12" cy="12" r="9" opacity="0.4"/><circle cx="12" cy="12" r="5.5" opacity="0.7"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/></svg>,
  image:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5L5 20"/></svg>,
  dots:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>,
  face:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="0.6" fill="currentColor"/><circle cx="15" cy="10" r="0.6" fill="currentColor"/><path d="M9 15c1.5 1.2 4.5 1.2 6 0"/></svg>,
  close:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  warn:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  star:    (p={}) => <svg viewBox="140 5 16 16" fill="currentColor" {...p}><path d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/></svg>,
  home:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  lotus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 4c2 2.4 2 5.6 0 8-2-2.4-2-5.6 0-8zM4.5 9.5c3 .4 5 2.2 5.6 5.2-3-.4-5-2.2-5.6-5.2zM19.5 9.5c-3 .4-5 2.2-5.6 5.2 3-.4 5-2.2 5.6-5.2zM5 14c2.4 3.4 5 4 7 4s4.6-.6 7-4"/></svg>,
  compass: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  find:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  book:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4z"/><path d="M4 17a3 3 0 0 1 3-3h13"/></svg>,
  users:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/></svg>,
};

// mood faces — circular, mouth varies (no red anywhere)
function MoodFace({ mood, className }) {
  const M = (window.J_MOODS || []).find(m => m.id === mood) || { color: '#0f4e29' };
  const mouths = {
    heavy:  <path d="M11 21c1.2-1 2.8-1 4 0" />,
    tender: <path d="M11 21h4" />,
    steady: <path d="M11 20.5h4" />,
    open:   <path d="M11 20c1.2 1 2.8 1 4 0" />,
    bright: <path d="M10.5 19.5c1.5 1.6 3.5 1.6 5 0" />,
  };
  return (
    <span className={"jm " + (className || '')} style={{ color: M.color, display: 'inline-block' }}>
      <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" width="100%" height="100%">
        <circle cx="13" cy="13" r="11" />
        <circle cx="9.5" cy="11" r="0.6" fill="currentColor" stroke="none" />
        <circle cx="16.5" cy="11" r="0.6" fill="currentColor" stroke="none" />
        {mouths[mood] || mouths.steady}
      </svg>
    </span>
  );
}

const J_NAV = [
  { id: 'today', label: 'Today' }, { id: 'discover', label: 'Discover' },
  { id: 'practice', label: 'Practice' }, { id: 'find', label: 'Find' }, { id: 'bazaar', label: 'Bazaar' },
];
const J_NAV_MOBILE = [
  { id: 'today', label: 'Today', icon: 'home' }, { id: 'discover', label: 'Discover', icon: 'compass' },
  { id: 'practice', label: 'Practice', icon: 'lotus' }, { id: 'find', label: 'Find', icon: 'find' }, { id: 'you', label: 'You', icon: 'users' },
];
const JSASHA = 'https://i.pravatar.cc/240?img=47';

function JHeader() {
  return (
    <div className="j-header">
      <a className="j-logo"><span className="j-mark"><JIco.star /></span>Heelar</a>
      <nav className="j-nav">{J_NAV.map(n => <a key={n.id} className={n.id === 'journal' ? 'on' : ''}>{n.label}</a>)}</nav>
      <div className="j-tools">
        <button className="j-tool" aria-label="Search"><JIco.search /></button>
        <button className="j-tool" aria-label="Notifications"><JIco.bell /></button>
        <button className="j-avatar" aria-label="Your account"><img src={JSASHA} alt="" /></button>
      </div>
    </div>
  );
}
// JTabbar + JMobileHead retired: the native app consumes the shared GlassShell
// (its glass header + floating tab bar). Desktop keeps JHeader.
function JMobileHead() { return null; }

// ─── bookshelf ────────────────────────────────────────────────
function Bookshelf({ onOpen, onNew, onRelease, onWrite }) {
  return (
    <div className="j-page">
      <div className="j-shelf-head">
        <div className="j-shelf-headtop">
          <div className="j-eyebrow"><span className="j-dot" />Journal</div>
          <h1>Your <em>inner record</em></h1>
        </div>
        <div className="j-shelf-acts">
          <button className="j-newbtn" onClick={onWrite}><JIco.pen />Write</button>
          <button className="j-newbtn ghost" onClick={onNew}><JIco.plus />New journal</button>
        </div>
      </div>
      <div className="j-shelf-stat">47 entries across 5 journals · since January 2026</div>
      <div className="j-grid">
        {window.J_JOURNALS.map(j => {
          const Ico = JIco[j.icon] || JIco.pen;
          return (
            <div key={j.id} className="jc" onClick={() => onOpen(j)}>
              <div className="jc-bg"><img src={j.cover} alt="" /></div>
              <div className="jc-ov" style={{ background: `linear-gradient(to top, ${j.tint} 0%, ${j.tint.replace(/[\d.]+\)$/, '0.3)')} 50%, transparent 100%)` }} />
              <div className="jc-ico"><Ico /></div>
              {j.shared ? <span className="jc-lock"><JIco.message />Shared</span> : <span className="jc-lock"><JIco.lock />Private</span>}
              <div className="jc-content">
                <div className="jc-title">{j.title}</div>
                <div className="jc-meta">{j.count} entries · {j.meta}</div>
                <div className="jc-preview">{j.preview}</div>
                {j.dots.length > 0 && <div className="jc-dots">{j.dots.map((d, i) => <span key={i} className="jc-dot" style={{ background: d }} />)}</div>}
              </div>
            </div>
          );
        })}
        <div className="jc-new" onClick={onNew}>
          <div className="jc-new-ico"><JIco.plus /></div>
          <div className="jc-new-txt">Create new journal</div>
          <div className="jc-new-sub">Choose a cover, name it, make it yours</div>
        </div>
      </div>
      {/* release entry point — quiet, at the foot of the shelf */}
      <div style={{ textAlign: 'center', padding: '8px 0 64px' }}>
        <button onClick={onRelease} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 13, fontWeight: 500, color: 'var(--ember-deep)', padding: '11px 22px', borderRadius: 100, border: '1px solid rgba(180,83,9,0.25)' }}>
          <JIco.flame /> Write something to release
        </button>
      </div>
    </div>
  );
}

// ─── reader ───────────────────────────────────────────────────
function Reader({ journal, onBack, onBurn, onNewEntry, isMobile, mobileEntryOpen = false }) {
  const [sel, setSel] = useJS('e1');
  const [mOpen, setMOpen] = useJS(mobileEntryOpen); // mobile: is an entry pushed open?
  const entries = window.J_ENTRIES;
  const entry = entries.find(e => e.id === sel) || entries[0];
  const groups = [...new Set(entries.map(e => e.group))];
  const canWrite = !journal.shared; // can't write INTO a practitioner-authored journal

  const openEntry = (id) => { setSel(id); if (isMobile) setMOpen(true); };

  const List = (
    <div className="j-list">
      <div className="j-list-head">
        <button className="j-list-back" aria-label="Back" onClick={onBack}><JIco.back /></button>
        <div>
          <div className="j-list-title">{journal.title}</div>
          <div className="j-list-sub">{journal.shared ? <><JIco.message />Written to you</> : <><JIco.lock />Private to you</>}</div>
        </div>
      </div>
      {canWrite && <button className="j-list-new" onClick={onNewEntry}><JIco.pen />New entry</button>}
      <div className="j-list-search"><JIco.search /><input placeholder="Search this journal…" /></div>
      {groups.map(g => (
        <div key={g}>
          <div className="j-date">{g}</div>
          {entries.filter(e => e.group === g).map(e => (
            <div key={e.id} className={"j-item" + (e.id === sel && !isMobile ? ' on' : '')} onClick={() => openEntry(e.id)}>
              <span className="j-item-mood"><MoodFace mood={e.mood} /></span>
              <div>
                <div className="j-item-text">{e.text}</div>
                <div className="j-item-meta">{e.time}{e.linked && <><span className="j-link-dot" />{e.linked}</>}</div>
              </div>
              {isMobile && <span className="j-item-chev"><JIco.back style={{ transform: 'rotate(180deg)' }} /></span>}
            </div>
          ))}
        </div>
      ))}
      {/* an ash marker — a released note's trace */}
      <div className="j-date">Sunday 30 March</div>
      <div className="j-ash">
        <span className="j-ash-ico"><JIco.flameFill /></span>
        <div className="j-ash-text">A note released.<span>11:20 PM · nothing was kept</span></div>
      </div>
    </div>
  );

  const Entry = (
    <div className="j-entry">
      {isMobile && (
        <button className="j-entry-mobileback" onClick={() => setMOpen(false)}><JIco.back />{journal.title}</button>
      )}
      <div className="j-entry-top">
        <div className="j-entry-date">{entry.group} · {entry.time}</div>
        <div className="j-entry-actions">
          <button className="j-entry-act" aria-label="Edit entry"><JIco.pen /></button>
          <button className="j-entry-act is-burn" aria-label="Release this entry" onClick={onBurn} title="Release this entry"><JIco.flame /></button>
          <button className="j-entry-act" aria-label="More options"><JIco.dots /></button>
        </div>
      </div>
      <div className={"j-entry-privacy" + (journal.shared ? ' is-shared' : '')}>
        {journal.shared ? <><JIco.message />Written to you by Luna</> : <><JIco.lock />Private to you</>}
      </div>
      <div className="j-entry-mood-line"><MoodFace mood={entry.mood} /> Feeling {window.J_MOODS.find(m => m.id === entry.mood)?.label.toLowerCase()}</div>
      <div className="j-entry-body">{entry.body.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div>
      {entry.linked && (
        <div className="j-entry-linked">
          <img src={window.jav(25)} alt="" />
          <div><div className="jl-name">{entry.linked}</div><div className="jl-meta">Tap to revisit the session</div></div>
        </div>
      )}
    </div>
  );

  if (isMobile) return mOpen ? Entry : List;
  return <div className="j-reader">{List}{Entry}</div>;
}

// ─── release mode + burn ritual ───────────────────────────────
function ReleaseMode({ onCancel, initialStage = 'idle', frozen = false, isMobile }) {
  const [stage, setStage] = useJS(initialStage); // idle | burning | after
  const [holding, setHolding] = useJS(false);
  const holdTimer = useJR(null);
  const writeRef = useJR(null);

  const startHold = () => {
    setHolding(true);
    holdTimer.current = setTimeout(() => { ignite(); }, 2400);
  };
  const endHold = () => {
    if (stage !== 'idle') return;
    setHolding(false);
    if (holdTimer.current) { clearTimeout(holdTimer.current); holdTimer.current = null; }
  };
  const ignite = () => {
    setHolding(false);
    setStage('burning');
    setTimeout(() => setStage('after'), 2600);
  };

  useJE(() => () => holdTimer.current && clearTimeout(holdTimer.current), []);

  const burning = stage === 'burning';
  // frozen mid-burn for static presentation; live burn animates
  const writeCls = burning ? (frozen ? ' stage-burn-frozen' : ' stage-burning') : '';
  const embers = frozen
    ? Array.from({ length: 9 }).map((_, i) => ({ left: `${14 + (i * 9) % 72}%`, bottom: `${52 + (i * 5) % 14}%`, ex: 0, delay: 0 }))
    : Array.from({ length: 16 }).map(() => ({ left: `${5 + Math.random() * 90}%`, bottom: `${10 + Math.random() * 70}%`, ex: Math.random() * 60 - 30, delay: Math.random() * 1.4 }));

  return (
    <div className="j-release">
      <div className="j-release-glow" />
      <div className="j-release-inner">
        <div className="j-release-top">
          <button className="j-release-cancel" onClick={onCancel}><JIco.back />Keep this instead</button>
          <span className="j-release-badge"><span className="jrb-dot" />Release · not saved</span>
        </div>

        <div className="j-release-prompt">Write what you need to put down.</div>
        <div className="j-release-note"><JIco.lock />This is never saved. When you burn it, it's gone — even to us.</div>

        <div className="j-burning-wrap">
          <div ref={writeRef} className={"j-release-write" + writeCls} data-ph="Say the thing you haven't said…">{window.J_RELEASE_SAMPLE}</div>
          <div className={"j-burn-front" + (burning ? (frozen ? ' show frozen' : ' show') : '')} />
          <div className={"j-embers" + (burning ? (frozen ? ' go frozen' : ' go') : '')}>
            {burning && embers.map((e, i) => (
              <span key={i} className="j-ember" style={{ left: e.left, bottom: e.bottom, '--ex': `${e.ex}px`, animationDelay: `${e.delay}s` }} />
            ))}
          </div>
        </div>

        {stage === 'idle' && (
          <div className="j-burn-dock">
            <div className="j-burn-hint">{holding ? 'Hold… releasing' : 'Press and hold to release'}</div>
            <button
              className={"j-burn-btn" + (holding ? ' holding' : '')}
              onMouseDown={startHold} onMouseUp={endHold} onMouseLeave={endHold}
              onTouchStart={startHold} onTouchEnd={endHold}
            >
              <svg className="j-burn-ring" viewBox="0 0 76 76"><circle cx="38" cy="38" r="36" /></svg>
              <JIco.flame />
            </button>
          </div>
        )}
      </div>

      {/* aftermath */}
      <div className={"j-after" + (stage === 'after' ? ' show' : '')}>
        <div className="j-after-circle"><span className="j-after-star"><JIco.star /></span></div>
        <h3>It's <em>gone</em>.</h3>
        <p>Nothing was kept — not by you, not by us. Notice what's different in your body now.</p>
        <div className="j-after-feel">How does that feel?</div>
        <div className="j-after-moods">
          {['heavy', 'steady', 'open', 'bright'].map(m => (
            <button key={m} className="j-after-mood" aria-label={m}><MoodFace mood={m} /></button>
          ))}
        </div>
        <button className="j-after-done" onClick={onCancel}>Return to Journal</button>
      </div>
    </div>
  );
}

// ─── confirm sheet (burning a SAVED entry) ────────────────────
function ConfirmBurn({ open, onCancel, onConfirm }) {
  const [fill, setFill] = useJS(0);
  const timer = useJR(null);
  const start = () => {
    let t = 0;
    timer.current = setInterval(() => { t += 4; setFill(Math.min(t, 100)); if (t >= 100) { clearInterval(timer.current); onConfirm && onConfirm(); } }, 60);
  };
  const stop = () => { if (timer.current) clearInterval(timer.current); setFill(0); };
  useJE(() => () => timer.current && clearInterval(timer.current), []);
  return (
    <div className={"j-confirm" + (open ? ' open' : '')} onClick={onCancel}>
      <div className="j-confirm-card" onClick={(e) => e.stopPropagation()}>
        <div className="j-confirm-flame"><JIco.flame /></div>
        <h3>Release this <em>entry</em>?</h3>
        <p>You're about to burn a saved entry. Once released, it's gone — we keep no copy, and it can't be brought back.</p>
        <div className="j-confirm-warn"><JIco.warn />This entry is linked to a session. The session stays; only your written reflection is released.</div>
        <div className="j-confirm-actions">
          <button className="j-confirm-hold" onMouseDown={start} onMouseUp={stop} onMouseLeave={stop} onTouchStart={start} onTouchEnd={stop}>
            <span className="j-confirm-hold-fill" style={{ width: `${fill}%` }} />
            <JIco.flame />{fill > 0 ? 'Hold to release…' : 'Hold to release'}
          </button>
          <button className="j-confirm-cancel" onClick={onCancel}>Hold a moment — keep it</button>
        </div>
      </div>
    </div>
  );
}

// ─── create-journal sheet ─────────────────────────────────────
function CreateJournal({ open, onClose }) {
  const covers = Object.values(window.JCOV);
  const [sel, setSel] = useJS(0);
  return (
    <div className={"j-cj" + (open ? ' open' : '')} onClick={onClose}>
      <div className="j-cj-card" onClick={(e) => e.stopPropagation()}>
        <div className="j-cj-preview">
          <img src={covers[sel]} alt="" />
          <div className="j-cj-preview-ov" />
          <div className="j-cj-preview-title">Untitled journal</div>
        </div>
        <div className="j-cj-body">
          <input className="j-cj-input" placeholder="Name your journal…" defaultValue="" />
          <div className="j-cj-lbl">Choose a cover</div>
          <div className="j-cj-covers">
            {covers.map((c, i) => (
              <div key={i} className={"j-cj-cover" + (i === sel ? ' sel' : '')} onClick={() => setSel(i)}><img src={c} alt="" /></div>
            ))}
          </div>
          <button className="j-cj-create" onClick={onClose}>Create journal</button>
        </div>
      </div>
    </div>
  );
}

// ─── inline blocks (rendered inside an entry / editor) ────────
function InlineBlock({ type, onRemove }) {
  const D = window.J_BLOCK_DATA[type] || {};
  const X = onRemove ? <button className="j-blk-x" aria-label="Remove block" onClick={onRemove}><JIco.close /></button> : null;

  if (type === 'mood') {
    return (
      <div className="j-blk j-blk-mood">{X}
        <span className="jbm-face"><MoodFace mood={D.mood} /></span>
        <div>
          <div className="jbm-label">How I feel</div>
          <div className="jbm-mood">{window.J_MOODS.find(m => m.id === D.mood)?.label}</div>
        </div>
        <div className="jbm-pick">
          {window.J_MOODS.map(m => (
            <span key={m.id} className={"jbm-dot" + (m.id === D.mood ? ' on' : '')} style={{ borderColor: m.id === D.mood ? m.color : undefined }}>
              <MoodFace mood={m.id} />
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'body') {
    return (
      <div className="j-blk j-blk-body">{X}
        <div className="j-blk-head"><JIco.pulse />Body scan</div>
        <div className="j-bodymap">
          <div className="j-bodymap-fig">
            <svg viewBox="0 0 64 130" fill="none" stroke="rgba(15,78,41,0.25)" strokeWidth="1.4">
              <circle cx="32" cy="14" r="9" />
              <path d="M32 23 L32 78 M32 30 L14 52 M32 30 L50 52 M32 78 L20 120 M32 78 L44 120" strokeLinecap="round" />
              <circle cx="32" cy="40" r="6" fill="#a96127" stroke="none" opacity="0.55" />
              <circle cx="20" cy="33" r="4" fill="#462E8A" stroke="none" opacity="0.5" />
              <circle cx="44" cy="33" r="4" fill="#462E8A" stroke="none" opacity="0.5" />
              <circle cx="32" cy="62" r="5" fill="#0f4e29" stroke="none" opacity="0.5" />
            </svg>
          </div>
          <div className="j-bodymap-spots">
            {D.spots.map((s, i) => (
              <div key={i} className="j-bodymap-spot"><span className="jbs-dot" style={{ background: s.color }} /><strong>{s.label.split('—')[0]}</strong>{s.label.includes('—') ? '— ' + s.label.split('—')[1].trim() : ''}</div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'session') {
    return (
      <div className="j-blk j-blk-session">{X}
        <span className="jbsx-av"><img src={window.jav(D.av || 25)} alt="" /></span>
        <div>
          <div className="jbsx-kicker">{D.kicker}</div>
          <div className="jbsx-title">{D.title}</div>
          <div className="jbsx-meta">{D.meta}</div>
        </div>
        <span className="jbsx-go"><JIco.back style={{ transform: 'rotate(180deg)' }} /></span>
      </div>
    );
  }

  if (type === 'quote') {
    return (
      <div className="j-blk j-blk-quote">{X}
        <div className="jbq-mark">&ldquo;</div>
        <div className="jbq-text">{D.text}</div>
        <div className="jbq-by">{D.by}</div>
      </div>
    );
  }

  if (type === 'prompt') {
    return (
      <div className="j-blk j-blk-prompt">{X}
        <div className="jbp-kicker"><JIco.spark />A prompt</div>
        <div className="jbp-q">{D.q}</div>
      </div>
    );
  }

  if (type === 'breathe') {
    return (
      <div className="j-blk j-blk-breathe">{X}
        <span className="jbb-ring" />
        <div className="jbb-text">{D.title}<span>{D.sub}</span></div>
      </div>
    );
  }

  if (type === 'photo') {
    return (
      <div className="j-blk j-blk-photo">{X}
        <img src={D.src} alt="" />
        {D.cap && <div className="jbph-cap">{D.cap}</div>}
      </div>
    );
  }
  return null;
}

// ─── + block menu (bottom sheet) ──────────────────────────────
function BlockMenu({ open, onClose, onAdd }) {
  return (
    <div className={"j-blockmenu" + (open ? ' open' : '')} onClick={onClose}>
      <div className="j-blockmenu-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="j-blockmenu-grip" />
        <div className="j-blockmenu-title">Add to this entry</div>
        {window.J_BLOCKS.map(b => {
          const Ico = JIco[b.icon] || JIco.spark;
          return (
            <button key={b.id} className="j-block" onClick={() => { onAdd(b.id); onClose(); }}>
              <span className="j-block-ico"><Ico /></span>
              <div>
                <div className="j-block-label">{b.label}</div>
                <div style={{ fontSize: 11.5, color: 'var(--sand-500)' }}>{b.hint}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── editor — new entry (kept, autosaved) ─────────────────────
function Editor({ journal, draft, onBack, isMobile, startMenuOpen = false }) {
  const d = draft || window.J_NEW_DRAFT;
  const [mood, setMood] = useJS(d.mood || null);
  const [blocks, setBlocks] = useJS(d.blocks || []);
  const [menu, setMenu] = useJS(startMenuOpen);
  const [saved, setSaved] = useJS(d.text ? true : false);
  const hasContent = d.text || blocks.length || mood;

  const addBlock = (id) => setBlocks(b => (b.includes(id) ? b : [...b, id]));
  const removeBlock = (id) => setBlocks(b => b.filter(x => x !== id));

  return (
    <div className="j-editor">
      <div className="j-ed-top">
        <button className="j-list-back" aria-label="Back" onClick={onBack}><JIco.back /></button>
        <div className="j-saved">
          {saved ? <><span className="j-saved-dot" />Saved to {journal ? journal.title : 'My Reflections'}</> : <>Draft · autosaves as you write</>}
        </div>
        <div className="j-ed-date">Today · 9:06 AM</div>
      </div>

      <div className="j-ed-moodrow">
        <span className="j-ed-moodlbl">How are you arriving?</span>
        {window.J_MOODS.map(m => (
          <button key={m.id} className={"j-mood-btn" + (mood === m.id ? ' on' : '')} style={{ color: m.color }} aria-label={m.label || m.id} onClick={() => { setMood(m.id); setSaved(true); }}>
            <MoodFace mood={m.id} />
          </button>
        ))}
      </div>

      <input className="j-ed-title" placeholder="Title (optional)" defaultValue={d.title || ''} />
      <div className="j-ed-write" data-ph={d.placeholder || 'Start writing…'} contentEditable suppressContentEditableWarning>{d.text || ''}</div>

      {blocks.length > 0 && (
        <div className="j-blocks">
          {blocks.map(id => <InlineBlock key={id} type={id} onRemove={() => removeBlock(id)} />)}
        </div>
      )}

      {!hasContent && (
        <div className="j-prompt-nudge">
          <span className="jpn-ico"><JIco.spark /></span>
          <span className="jpn-text">{window.J_PROMPTS[0]}</span>
        </div>
      )}

      <button className="j-ed-plus" onClick={() => setMenu(true)}><JIco.plus />Add a block</button>

      <BlockMenu open={menu} onClose={() => setMenu(false)} onAdd={(id) => { addBlock(id); setSaved(true); }} />
    </div>
  );
}

// ─── the page ─────────────────────────────────────────────────
function JournalPage({ viewport = 'desktop', screen = 'shelf', burnStage = 'idle', frozen = false, modal = null, empty = false, editorDraft = 'new', editorMenu = false, mobileEntryOpen = false, inShell = false }) {
  const isMobile = viewport === 'mobile';
  const [view, setView] = useJS(screen);          // shelf | reader | editor | release
  const [journal, setJournal] = useJS(window.J_JOURNALS[0]);
  const [sheet, setSheet] = useJS(modal);         // null | confirm | create
  const [draftKind, setDraftKind] = useJS(editorDraft); // 'new' | 'compose'

  const release = view === 'release';
  const draft = draftKind === 'compose' ? window.J_COMPOSE_DRAFT : window.J_NEW_DRAFT;

  const openEditor = (j, kind = 'new') => { if (j) setJournal(j); setDraftKind(kind); setView('editor'); };

  return (
    <div className={"jr-host" + (isMobile ? ' is-mobile' : '') + (release ? ' is-release' : '') + (inShell ? ' jr-inshell' : '')}>
      {!release && <div className="j-ambient" />}
      {/* native consumes the shared GlassShell for chrome; the desktop brand header stays */}
      {!release && !isMobile && <JHeader />}

      {view === 'shelf' && !empty && (
        <Bookshelf
          onOpen={(j) => { setJournal(j); setView('reader'); }}
          onNew={() => setSheet('create')}
          onRelease={() => setView('release')}
          onWrite={() => openEditor(window.J_JOURNALS[0], 'new')}
        />
      )}

      {view === 'shelf' && empty && (
        <div className="j-empty">
          <div className="j-empty-star" style={{ color: 'var(--royale-green)' }}><JIco.star /></div>
          <h2>Nothing written <em>yet</em>.</h2>
          <p>A journal is a quiet place to notice what's moving through you. Start with a line — or let your sessions fill the first pages on their own.</p>
          <button className="j-newbtn" style={{ margin: '0 auto' }} onClick={() => setSheet('create')}><JIco.plus />Start your first journal</button>
        </div>
      )}

      {view === 'reader' && (
        <>
          <Reader journal={journal} isMobile={isMobile} mobileEntryOpen={mobileEntryOpen} onBack={() => setView('shelf')} onBurn={() => setSheet('confirm')} onNewEntry={() => openEditor(journal, 'new')} />
          {isMobile && !journal.shared && !mobileEntryOpen && <button className="j-fab" aria-label="New entry" onClick={() => openEditor(journal, 'new')}><JIco.pen /></button>}
        </>
      )}

      {view === 'editor' && (
        <Editor journal={journal} draft={draft} isMobile={isMobile} startMenuOpen={editorMenu} onBack={() => setView('reader')} />
      )}

      {release && (
        <ReleaseMode initialStage={burnStage} frozen={frozen} isMobile={isMobile} onCancel={() => { setView('shelf'); }} />
      )}

      <ConfirmBurn open={sheet === 'confirm'} onCancel={() => setSheet(null)} onConfirm={() => { setSheet(null); }} />
      <CreateJournal open={sheet === 'create'} onClose={() => setSheet(null)} />
    </div>
  );
}

Object.assign(window, { JournalPage });
