/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Find · the surface
// The paid-offerings catalogue. Airbnb/Spotify-grade browse,
// tuned to Heelar: warm, editorial, calm.
//
// Two states, driven by filter:
//   DEFAULT  (type=all, no search) → featured hero + curated
//            shelves + the catalogue grid
//   FILTERED (type chosen / pillar / search) → shelves collapse,
//            a sorted result grid takes over
//
// Cards come from offering-cards.jsx (OfferingCard + HeroCinematic).
// ════════════════════════════════════════════════════════════

const { useState: useFPS, useMemo: useFPM } = React;

const FIco = {
  search:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  bell:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2v1h16v-1z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>,
  bag:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  sliders: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="14" cy="18" r="2"/></svg>,
  sort:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 4v16M7 20l-3-3M7 4l3 3M17 20V4M17 4l-3 3M17 20l3-3"/></svg>,
  chevD:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  arrR:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  close:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  home:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  lotus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 4c2 2.4 2 5.6 0 8-2-2.4-2-5.6 0-8zM4.5 9.5c3 .4 5 2.2 5.6 5.2-3-.4-5-2.2-5.6-5.2zM19.5 9.5c-3 .4-5 2.2-5.6 5.2 3-.4 5-2.2 5.6-5.2zM5 14c2.4 3.4 5 4 7 4s4.6-.6 7-4"/></svg>,
  compass: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  find:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  book:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4z"/><path d="M4 17a3 3 0 0 1 3-3h13"/></svg>,
  users:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
  star:    (p={}) => <svg viewBox="140 5 16 16" fill="currentColor" {...p}><path d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/></svg>,
};

const F_NAV = [
  { id: 'today',    label: 'Today' },
  { id: 'discover', label: 'Discover' },
  { id: 'practice', label: 'Practice' },
  { id: 'find',     label: 'Find' },
  { id: 'bazaar',   label: 'Bazaar' },
];
const F_NAV_MOBILE = [
  { id: 'today',    label: 'Today',   icon: 'home' },
  { id: 'discover', label: 'Discover',icon: 'compass' },
  { id: 'practice', label: 'Practice',icon: 'lotus' },
  { id: 'find',     label: 'Find',    icon: 'find' },
  { id: 'you',      label: 'You',     icon: 'users' },
];

const SASHA_AV = 'https://i.pravatar.cc/240?img=47';

// ─── chrome ───────────────────────────────────────────────────
function FHeader() {
  return (
    <div className="f-header">
      <a className="f-logo"><span className="f-mark"><FIco.star /></span>Heelar</a>
      <nav className="f-nav">
        {F_NAV.map(n => <a key={n.id} className={n.id === 'find' ? 'on' : ''}>{n.label}</a>)}
      </nav>
      <div className="f-tools">
        <button className="f-tool" aria-label="Search"><FIco.search /></button>
        <button className="f-tool" aria-label="Notifications"><FIco.bell /><span className="f-ping" /></button>
        <button className="f-avatar" aria-label="You"><img src={SASHA_AV} alt="" /></button>
      </div>
    </div>
  );
}
function FMobileHead() {
  return (
    <div className="f-mobile-head">
      <a className="f-logo"><span className="f-mark"><FIco.star /></span>Heelar</a>
      <div className="f-right">
        <button className="f-tool" aria-label="Search"><FIco.search /></button>
        <button className="f-tool" aria-label="Bazaar"><FIco.bag /></button>
      </div>
    </div>
  );
}
function FTabbar() {
  return (
    <div className="f-tabbar">
      {F_NAV_MOBILE.map(n => {
        const Ico = FIco[n.icon] || FIco.find;
        return <a key={n.id} className={n.id === 'find' ? 'on' : ''}><Ico /><span>{n.label}</span></a>;
      })}
    </div>
  );
}

// ─── filter bar ───────────────────────────────────────────────
function FilterBar({ type, pillar, sort, onType, onPillar, onSort, isMobile }) {
  const [sortOpen, setSortOpen] = useFPS(false);
  const sorts = window.FIND_SORTS;
  const sortLabel = (sorts.find(s => s.id === sort) || sorts[0]).label;

  return (
    <div className="f-filterbar">
      <div className="f-filterbar-inner">
        <div className="f-types">
          {window.FIND_TYPES.map(t => (
            <button
              key={t.id}
              className={"f-chip" + (type === t.id ? ' on' : '')}
              data-type={t.id}
              onClick={() => onType(t.id)}
            >{t.label}</button>
          ))}
        </div>

        {!isMobile && (
          <div className="f-controls">
            <div className="f-pillars">
              {window.FIND_PILLARS.filter(p => p.id !== 'all').map(p => (
                <button
                  key={p.id}
                  className={"f-pillar" + (pillar === p.id ? ' on' : '')}
                  style={{ '--p-color': p.color }}
                  onClick={() => onPillar(pillar === p.id ? 'all' : p.id)}
                >
                  <span className="f-pillar-dot" />{p.label}
                </button>
              ))}
            </div>
            <div style={{ position: 'relative' }}>
              <button className="f-control" onClick={() => setSortOpen(o => !o)}>
                <FIco.sort />
                <span className="f-control-val">{sortLabel}</span>
                <FIco.chevD />
              </button>
              {sortOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0, zIndex: 30,
                  background: '#fff', borderRadius: 14, boxShadow: 'var(--shadow-float)',
                  border: '1px solid var(--sand-200)', padding: 6, minWidth: 200,
                }}>
                  {sorts.map(s => (
                    <button key={s.id}
                      onClick={() => { onSort(s.id); setSortOpen(false); }}
                      style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        padding: '10px 14px', borderRadius: 9, fontSize: 13, fontWeight: 500,
                        color: s.id === sort ? 'var(--royale-green)' : 'var(--ink-800)',
                        background: s.id === sort ? 'var(--green-50)' : 'transparent',
                        letterSpacing: '-0.002em',
                      }}>{s.label}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {isMobile && (
          <button className="f-control" onClick={() => onSort(sort)}>
            <FIco.sliders />
          </button>
        )}
      </div>
    </div>
  );
}

// ─── shelves (default view) ───────────────────────────────────
function Shelf({ shelf }) {
  const items = shelf.ids.map(id => window.FIND_byId(id)).filter(Boolean);
  return (
    <div className="f-shelf">
      <div className="f-shelf-head">
        <div>
          <div className="f-shelf-eyebrow">{shelf.eyebrow}</div>
          <h2>{shelf.title}</h2>
          {shelf.note && <div className="f-shelf-note">{shelf.note}</div>}
        </div>
        <a className="f-shelf-all">See all<FIco.arrR /></a>
      </div>
      <div className="f-rail">
        {items.map(it => (
          <window.OfferingCard key={it.id} density="discovery" {...it} />
        ))}
      </div>
    </div>
  );
}

// ─── catalogue grid ───────────────────────────────────────────
function CatalogueGrid({ items }) {
  return (
    <div className="f-grid">
      {items.map(it => (
        <window.OfferingCard key={it.id} density="compact" {...it} />
      ))}
    </div>
  );
}

// ─── practitioner spotlight ───────────────────────────────────
function PractitionerCard({ p }) {
  return (
    <button className="f-prac">
      <div className="f-prac-img">
        <img src={p.portrait} alt="" />
        <span className={"f-prac-status" + (p.status === 'Waitlist' ? ' is-waitlist' : '')}>
          <span className="f-prac-status-dot" />{p.status}
        </span>
      </div>
      <div className="f-prac-info">
        <div className="f-prac-name">{p.name}</div>
        <div className="f-prac-headline">{p.headline}</div>
        <div className="f-prac-mods">
          {p.mods.map(m => <span key={m} className="f-prac-mod">{m}</span>)}
        </div>
        <div className="f-prac-foot">
          <span className="f-prac-rating"><FIco.star />{p.rating}<span>· {p.reviews}</span></span>
          <span className="f-prac-from">${p.fromPrice} <em>· from</em></span>
        </div>
      </div>
    </button>
  );
}

function PractitionerShelf({ coldStart }) {
  return (
    <div className="f-shelf">
      <div className="f-shelf-head">
        <div>
          <div className="f-shelf-eyebrow">The people behind the work</div>
          <h2>{coldStart
            ? <>Practitioners <em>taking new clients</em></>
            : <>Guides for your <em>Mind season</em></>}</h2>
          <div className="f-shelf-note">{coldStart
            ? 'You commit to a person, not a thumbnail — here\u2019s who has space this week.'
            : 'You commit to a person, not a thumbnail — here\u2019s who\u2019s taking new clients.'}</div>
        </div>
        <a className="f-shelf-all">All practitioners<FIco.arrR /></a>
      </div>
      <div className="f-prac-rail">
        {window.FIND_PRACTITIONERS.map(p => <PractitionerCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}

// ─── interleaved feature hero ─────────────────────────────────
// breaks the rail rhythm + does trust work personalization can't.
function FeatureHero({ kind }) {
  const data = window.HERO_VARIANT_DATA || {};
  if (kind === 'quoted')  return <div className="f-feature"><window.HeroQuoted {...data.quoted} /></div>;
  if (kind === 'cohort')  return <div className="f-feature"><window.HeroCohort {...data.cohort} /></div>;
  if (kind === 'dated')   return <div className="f-feature"><window.HeroDated {...data.dated} /></div>;
  return null;
}

// ─── the page ─────────────────────────────────────────────────
function FindPage({
  viewport = 'desktop',
  initialType = 'all',
  initialPillar = 'all',
  initialSort = 'recommended',
  coldStart = false,
}) {
  const isMobile = viewport === 'mobile';
  const [type, setType] = useFPS(initialType);
  const [pillar, setPillar] = useFPS(initialPillar);
  const [sort, setSort] = useFPS(initialSort);
  const [modality, setModality] = useFPS('all');

  const isFiltered = type !== 'all' || pillar !== 'all';

  // sorted + filtered catalogue
  const results = useFPM(() => {
    let list = window.FIND_CATALOG.slice();
    if (type !== 'all') list = list.filter(x => x.type === type);
    if (pillar !== 'all') list = list.filter(x => x.pillar === pillar);
    const num = (p) => (typeof p === 'number' ? p : 999999);
    if (sort === 'soonest')    list.sort((a, b) => (a.soonScore ?? 99) - (b.soonScore ?? 99));
    else if (sort === 'rating') list.sort((a, b) => parseFloat(b.rating || 0) - parseFloat(a.rating || 0));
    else if (sort === 'price-low') list.sort((a, b) => num(a.price) - num(b.price));
    else list.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0)); // recommended
    return list;
  }, [type, pillar, sort]);

  // catalogue grid (default view) — refined by modality sub-filter
  const gridItems = useFPM(() => {
    let list = window.FIND_CATALOG.slice().sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0));
    if (modality !== 'all') list = list.filter(x => x.modality === modality);
    return list;
  }, [modality]);

  const typeLabel = (window.FIND_TYPES.find(t => t.id === type) || {}).label || 'All';
  const pillarLabel = (window.FIND_PILLARS.find(p => p.id === pillar) || {}).label || '';

  // shelves by id, for placing into zones
  const shelf = (id) => window.FIND_SHELVES.find(s => s.id === id);

  return (
    <div className={"find-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="f-ambient" />
      {isMobile ? <FMobileHead /> : <FHeader />}

      {/* title block */}
      <div className="f-page">
        <div className="f-titleblock">
          <div>
            <div className="f-eyebrow"><span className="f-dot" />{coldStart ? 'Welcome — where to begin' : 'The catalogue'}</div>
            <h1>{coldStart ? <>A place to <em>start</em></> : <>Find your <em>practice</em></>}</h1>
          </div>
          <div className="f-count">
            <strong>{window.FIND_CATALOG.length}</strong> offerings · {window.FIND_PRACTITIONERS.length} guides
          </div>
        </div>
      </div>

      <FilterBar
        type={type} pillar={pillar} sort={sort}
        onType={setType} onPillar={setPillar} onSort={setSort}
        isMobile={isMobile}
      />

      {!isFiltered ? (
        <>
          {/* featured hero */}
          <div className="f-hero-wrap">
            <window.HeroCinematic {...window.FIND_HERO} />
          </div>

          {/* featured rail (editorial — same in both modes) */}
          <div className="f-shelves" style={{ paddingBottom: 8 }}>
            {shelf('featured') && <Shelf shelf={shelf('featured')} />}
          </div>

          {/* zone-cool · practitioner spotlight */}
          <div className="f-zone f-zone-cool">
            <div className="f-shelves" style={{ padding: '24px 0' }}>
              <PractitionerShelf coldStart={coldStart} />
            </div>
          </div>

          {/* interleaved feature hero — testimonial (trust, esp. for cold start) */}
          <div className="f-shelves" style={{ padding: '28px 0 8px' }}>
            <FeatureHero kind="quoted" />
          </div>

          {/* second rail — warm: personalized · cold: social proof */}
          <div className="f-shelves" style={{ padding: '24px 0 8px' }}>
            {coldStart
              ? (shelf('most-loved') && <Shelf shelf={shelf('most-loved')} />)
              : (shelf('mind-season') && <Shelf shelf={shelf('mind-season')} />)}
          </div>

          {/* zone-warm · starting soon */}
          <div className="f-zone f-zone-warm">
            <div className="f-shelves" style={{ padding: '24px 0' }}>
              {shelf('starting-soon') && <Shelf shelf={shelf('starting-soon')} />}
            </div>
          </div>

          {/* interleaved feature hero — a standout journey */}
          <div className="f-shelves" style={{ padding: '28px 0 8px' }}>
            <FeatureHero kind="cohort" />
          </div>

          {/* catalogue grid + modality sub-filter */}
          <div className="f-grid-section">
            <div className="f-grid-head">
              <div className="f-grid-eyebrow">The full catalogue · {gridItems.length}</div>
              <div className="f-grid-sort">Sorted by <strong>recommended</strong></div>
            </div>
            <div className="f-subfilter">
              {window.FIND_MODALITIES.map(m => (
                <button key={m.id}
                  className={"f-subchip" + (modality === m.id ? ' on' : '')}
                  onClick={() => setModality(m.id)}
                >{m.label}</button>
              ))}
            </div>
            <CatalogueGrid items={gridItems} />
          </div>

          <div className="f-loadmore">
            <button><span className="f-loadmore-dot" />Show more of the catalogue</button>
          </div>
        </>
      ) : (
        <>
          {/* filtered results */}
          <div className="f-results-head">
            <h2>
              <em>{results.length}</em> {type !== 'all' ? typeLabel.toLowerCase() : 'offerings'}
              {pillar !== 'all' ? ` · ${pillarLabel}` : ''}
            </h2>
            <button className="f-results-clear" onClick={() => { setType('all'); setPillar('all'); }}>
              <FIco.close /> Clear
            </button>
          </div>
          <div className="f-grid-section" style={{ paddingTop: 22 }}>
            <CatalogueGrid items={results} />
          </div>
        </>
      )}

      {isMobile && <FTabbar />}
    </div>
  );
}

Object.assign(window, { FindPage });
