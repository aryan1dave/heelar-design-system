/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Bazaar · landing variants
// Three directions for where you land on Bazaar:
//   Wander     — editorial-first (the souk)
//   Apothecary — shop-first (faceted, Moonrise-analytical)
//   Threshold  — hybrid (intention entry → curated → collection)
// Shared: header, product card, intention pills, featured, trust.
// ════════════════════════════════════════════════════════════

const { useState: useBS } = React;

const BIco = {
  search:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  heart:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  cart:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/><path d="M2 3h3l2.4 13.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.3L22 7H6"/></svg>,
  arrR:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrDown: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12l7 7 7-7"/></svg>,
  plus:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  check:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  close:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  sort:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6-6 6 6M6 15l6 6 6-6"/></svg>,
  star:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.6 6.3 6.8.5-5.2 4.4 1.6 6.6L12 16.9 6.2 20.4l1.6-6.6L2.6 8.8l6.8-.5z"/></svg>,
  starMark:(p={}) => <svg viewBox="140 5 16 16" fill="currentColor" {...p}><path d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/></svg>,
  pin:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  leaf:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 8-4 13-9 14-2 .4-4-.5-5-2"/><path d="M9 17c2-4 5-6 8-7"/></svg>,
  shield:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  pick:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 21l9-9M5 5c4 0 9 3 11 7M19 5c-4 0-9 3-11 7"/></svg>,
  truck:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>,
  home:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  compass: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  lotus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20c-4 0-8-2.5-8-6 1.6.2 3 .8 4 1.6C7.5 11 9 8.5 12 6c3 2.5 4.5 5 4 9.6 1-.8 2.4-1.4 4-1.6 0 3.5-4 6-8 6z"/></svg>,
  find:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  bag:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
};
const TRUST_ICON = { leaf: BIco.leaf, shield: BIco.shield, pick: BIco.pick, truck: BIco.truck };

const BZ_NAV = [
  { id: 'today', label: 'Today' }, { id: 'discover', label: 'Discover' },
  { id: 'practice', label: 'Practice' }, { id: 'find', label: 'Find' }, { id: 'bazaar', label: 'Bazaar' },
];
const BZ_NAV_MOBILE = [
  { id: 'today', label: 'Today', icon: 'home' }, { id: 'discover', label: 'Discover', icon: 'compass' },
  { id: 'practice', label: 'Practice', icon: 'lotus' }, { id: 'find', label: 'Find', icon: 'find' }, { id: 'bazaar', label: 'Bazaar', icon: 'bag' },
];
const BSASHA = 'https://i.pravatar.cc/240?img=47';

function BHeader() {
  return (
    <div className="bz-header">
      <a className="bz-logo"><span className="bz-mark"><BIco.starMark /></span>Heelar</a>
      <nav className="bz-nav">{BZ_NAV.map(n => <a key={n.id} className={n.id === 'bazaar' ? 'on' : ''}>{n.label}</a>)}</nav>
      <div className="bz-tools">
        <button className="bz-tool"><BIco.search /></button>
        <button className="bz-tool"><BIco.heart /></button>
        <button className="bz-tool"><BIco.cart /><span className="bz-cart-count">2</span></button>
        <button className="bz-avatar"><img src={BSASHA} alt="" /></button>
      </div>
    </div>
  );
}
function BMobileHead() {
  return (
    <div className="bz-mobile-head">
      <a className="bz-logo"><span className="bz-mark"><BIco.starMark /></span>Heelar</a>
      <div style={{ display: 'flex', gap: 2 }}><button className="bz-tool"><BIco.search /></button><button className="bz-tool"><BIco.cart /><span className="bz-cart-count">2</span></button></div>
    </div>
  );
}
function BTabbar() {
  return <div className="bz-tabbar">{BZ_NAV_MOBILE.map(n => { const I = BIco[n.icon] || BIco.bag; return <a key={n.id} className={n.id === 'bazaar' ? 'on' : ''}><I /><span>{n.label}</span></a>; })}</div>;
}

// ─── product card (shared) ───
function ProductCard({ p, quickAdd = true }) {
  const [saved, setSaved] = useBS(false);
  return (
    <button className="bp">
      <div className="bp-art">
        <img src={p.cover} alt="" />
        {p.tag && <span className={"bp-tag" + (p.tag === 'New' ? ' is-new' : '')}>{p.tag}</span>}
        <span className={"bp-heart" + (saved ? ' saved' : '')} onClick={(e) => { e.stopPropagation(); setSaved(s => !s); }}><BIco.heart /></span>
        {quickAdd && <span className="bp-quickadd"><BIco.plus />Add to cart</span>}
      </div>
      <div className="bp-body">
        <div className="bp-name">{p.name}</div>
        <div className="bp-energy">{p.energy}</div>
        <div className="bp-foot">
          <div className="bp-price">${p.price.toFixed(2)}{p.priceTo ? <span className="bp-price-unit"> – ${p.priceTo.toFixed(2)}</span> : <span className="bp-price-unit"> /stone</span>}</div>
          <div className="bp-rating"><BIco.star />{p.rating}<span className="bp-rev">({p.reviews})</span></div>
        </div>
      </div>
    </button>
  );
}

// ─── intention pills (shared) ───
function IntentionPills({ center }) {
  const [on, setOn] = useBS(null);
  return (
    <div className={"bz-intents" + (center ? ' t-intents' : '')}>
      {window.BZ_INTENTIONS.map(it => (
        <button key={it.id} className={"bz-intent" + (on === it.id ? ' on' : '')} style={{ '--in-color': it.color }} onClick={() => setOn(on === it.id ? null : it.id)}>
          <span className="bz-intent-dot" />{it.label}
        </button>
      ))}
    </div>
  );
}

// ─── featured spotlight (shared) — elevated ───
function Featured() {
  const f = window.BZ_FEATURED;
  return (
    <div className="bz-featured">
      <div className="bz-featured-img"><img src={f.cover} alt="" /><span className="bz-featured-badge"><BIco.starMark />Featured this week</span></div>
      <div className="bz-featured-body">
        <span className="bz-featured-star"><BIco.starMark /></span>
        <div className="bz-featured-eye">The shopkeeper's pick</div>
        <h3>{f.name}</h3>
        <div className="bz-featured-energy">{f.energy}</div>
        <p>{f.blurb}</p>
        <div className="bz-featured-meta">
          <span className="bz-fm-item rating"><BIco.star /><strong>4.9</strong> · 42 reviews</span>
          <span className="bz-fm-item"><BIco.pin />Ethically sourced · {f.origin}</span>
        </div>
        <div className="bz-featured-foot">
          <div className="bz-featured-price">${f.price.toFixed(2)} <span className="bfp-from">– ${f.priceTo.toFixed(2)}</span></div>
          <button className="bz-featured-cta">View piece<BIco.arrR /></button>
        </div>
      </div>
    </div>
  );
}

// ─── ethical trust band (shared) ───
function TrustBand() {
  return (
    <div style={{ padding: '24px var(--gutter) 64px' }}>
      <div className="bz-trust">
        <div className="bz-trust-inner">
          <div className="bz-trust-head">
            <div className="bzt-eye">Ethical sourcing</div>
            <h2>Every piece carries <em>a story of where it was found</em></h2>
          </div>
          <div className="bz-stats">
            {window.BZ_STATS.map((s, i) => <div key={i} className="bz-stat"><div className="bz-stat-n">{s.n}</div><div className="bz-stat-l">{s.label}</div></div>)}
          </div>
          <div className="bz-trust-badges">
            {window.BZ_TRUST.map((t, i) => { const I = TRUST_ICON[t.icon]; return <div key={i} className="bz-trust-badge"><I />{t.label}</div>; })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── product shelf (shared) ───
function Shelf({ eyebrow, title, sub, items }) {
  return (
    <div className="bz-page bz-sec">
      <div className="bz-shelf-head">
        <div className="bz-sec-head" style={{ marginBottom: 0 }}>
          <div className="bz-eyebrow">{eyebrow}</div>
          <div className="bz-sec-title">{title}</div>
          {sub && <div className="bz-sec-sub">{sub}</div>}
        </div>
        <a className="bz-shelf-all">Shop all<BIco.arrR /></a>
      </div>
      <div className="bz-shelf-rail">{items.map(p => <ProductCard key={p.id} p={p} />)}</div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// VARIANT 1 — WANDER · VISIONARY
// The bazaar opens to your intention.
// ════════════════════════════════════════════════════════════
function Wander() {
  const C = window.BZ_CATEGORIES;
  const INT = window.BZ_INTENTIONS;
  const [intent, setIntent] = useBS(null);
  const sel = INT.find(i => i.id === intent);
  const aura = sel ? sel.color : 'var(--royale-green)';

  // curation responds to the chosen intention
  const curated = intent
    ? window.BZ_PRODUCTS.filter(p => p.intention === intent)
    : [window.BZ_byId('p2'), window.BZ_byId('p11'), window.BZ_byId('p1'), window.BZ_byId('p6'), window.BZ_byId('p3')];
  const fill = [...curated];
  while (fill.length < 4) fill.push(window.BZ_PRODUCTS[fill.length]);

  return (
    <div style={{ '--aura': sel ? sel.color : '#0f4e29' }}>
      {/* THE THRESHOLD — immersive intention hero */}
      <div className="wv-hero">
        <div className="wv-hero-bg"><img src={window.BCOV.hero} alt="" /></div>
        <div className="wv-aura" /><div className="wv-aura2" />
        <div className="wv-hero-inner">
          <div className="wv-eye"><span className="wv-star"><BIco.starMark /></span>Heelar Bazaar · ethically sourced</div>
          <h1>What does your <em>spirit</em> need today?</h1>
          <div className="wv-hero-sub">{sel ? `Tools chosen to bring you ${sel.label.toLowerCase()}.` : 'Choose a feeling — the bazaar will gather what serves it.'}</div>
          <div className="wv-portals">
            {INT.map(it => (
              <button key={it.id} className={"wv-portal" + (intent === it.id ? ' on' : '')} style={{ '--p': it.color }} onClick={() => setIntent(intent === it.id ? null : it.id)}>
                <span className="wv-portal-dot" />{it.label}
              </button>
            ))}
          </div>
        </div>
        <div className="wv-scrollcue"><BIco.arrDown /><span>wander</span></div>
      </div>

      {/* RESPONSIVE CURATION */}
      <div className="bz-page bz-sec">
        <div className="wv-curated-head">
          <div>
            <div className="wv-curated-eye"><span className="wvc-dot" />{sel ? `For ${sel.label.toLowerCase()}` : 'Where to begin'}</div>
            <div className="wv-curated-title">{sel ? <>Gathered for <em>{sel.label.toLowerCase()}</em></> : <>Loved <em>across Heelar</em></>}</div>
          </div>
          <a className="bz-shelf-all" style={{ color: aura }}>Shop all<BIco.arrR /></a>
        </div>
        <div className="bz-shelf-rail">{fill.map((p, i) => <ProductCard key={p.id + '-' + i} p={p} />)}</div>
      </div>

      {/* LAYERED GALLERY — wander the stalls */}
      <div className="bz-page bz-sec" style={{ paddingTop: 8 }}>
        <div className="bz-sec-head">
          <div className="bz-eyebrow">Wander the stalls</div>
          <div className="bz-sec-title">Six worlds, <em>one bazaar</em></div>
          <div className="bz-sec-sub">Each a doorway into a different kind of healing.</div>
        </div>
        <div className="wv-gallery">
          <span className="wv-gstar"><BIco.starMark /></span>
          {C.slice(0, 6).map((c, i) => (
            <a key={c.id} className={"wv-gtile g" + (i + 1)}>
              <img src={c.cover} alt="" />
              <span className="wv-gnum">{String(i + 1).padStart(2, '0')}</span>
              <div className="wv-glabel">
                <div className="wvg-name">{c.label}</div>
                <div className="wvg-sub">{c.sub}</div>
                <div className="wvg-go">Browse {c.count}<BIco.arrR /></div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* CHAKRA SPECTRUM — shop by energy centre (below the stalls) */}
      <div className="bz-page bz-sec wv-spectrum" style={{ paddingTop: 8 }}>
        <div className="bz-sec-head" style={{ textAlign: 'center' }}>
          <div className="bz-eyebrow" style={{ justifyContent: 'center' }}>Shop by energy centre</div>
          <div className="bz-sec-title">Where do you <em>feel it?</em></div>
          <div className="bz-sec-sub" style={{ margin: '10px auto 0' }}>From root to crown — let the body lead you to the stone.</div>
        </div>
        <div className="wv-chakras">
          <div className="wv-spectrum-line" />
          {window.BZ_CHAKRAS.map(ck => (
            <button key={ck.id} className="wv-chakra" style={{ '--ck': ck.color }}>
              <span className="wv-orb"><img src={ck.cover} alt="" /></span>
              <span className="wv-chakra-name">{ck.name}</span>
              <span className="wv-chakra-feel">{ck.feel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* FEATURED PIECE */}
      <div className="bz-page bz-sec" style={{ paddingTop: 8 }}>
        <div className="bz-sec-head">
          <div className="bz-eyebrow">Curated rituals</div>
          <div className="bz-sec-title">Sets we've <em>gathered for you</em></div>
        </div>
        <div className="wv-rituals">
          {window.BZ_COLLECTIONS.map(col => (
            <div key={col.id} className="wv-ritual" style={{ '--rk': col.accent }}>
              <img src={col.cover} alt="" />
              <div className="wv-ritual-body">
                <div className="wv-ritual-count">{col.count} pieces</div>
                <div className="wv-ritual-title">{col.title}</div>
                <div className="wv-ritual-blurb">{col.blurb}</div>
                <div className="wv-ritual-go">Open the collection<BIco.arrR /></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bz-page bz-sec" style={{ paddingTop: 8 }}>
        <Featured />
      </div>

      {/* ETHICAL STORY */}
      <div className="bz-page bz-sec" style={{ paddingTop: 8 }}>
        <div className="w-story flip">
          <div className="w-story-img"><img src={window.BCOV.cacao} alt="" /><span className="w-story-tag"><BIco.pin />Ecuador</span></div>
          <div className="w-story-body sand">
            <div className="bz-eyebrow">The story behind</div>
            <h3>The story of <em>Palo Santo</em></h3>
            <p>"Holy wood," used for centuries by indigenous communities in South America for cleansing and meditation. Ours is sustainably harvested from <em>naturally fallen trees</em> — never cut from living wood.</p>
            <div className="w-story-product">
              <span className="w-story-product-img"><img src={window.BCOV.cacao} alt="" /></span>
              <div className="w-story-product-info">
                <div className="w-story-product-name">Palo Santo Sticks · Pack of 6</div>
                <div className="w-story-product-price">$14.00</div>
              </div>
              <button className="w-story-product-add"><BIco.plus /></button>
            </div>
            <a className="w-story-link">Explore Sage &amp; Herbs<BIco.arrR /></a>
          </div>
        </div>
      </div>

      <TrustBand />
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// VARIANT 2 — APOTHECARY (faceted shop)
// ════════════════════════════════════════════════════════════
function Facet({ f }) {
  const [open, setOpen] = useBS(f.open);
  const [sel, setSel] = useBS(f.id === 'intention' ? ['Calm'] : []);
  const toggle = (o) => setSel(s => s.includes(o) ? s.filter(x => x !== o) : [...s, o]);
  return (
    <div className={"a-facet" + (open ? ' open' : '')}>
      <div className="a-facet-head" onClick={() => setOpen(o => !o)}>
        <span className="afh-label">{f.label}</span>
        <span className="afh-ico"><BIco.plus /></span>
      </div>
      {open && (
        <div className="a-facet-opts">
          {f.options.map(o => (
            <div key={o} className={"a-opt" + (sel.includes(o) ? ' on' : '')} onClick={() => toggle(o)}>
              <span className="a-check"><BIco.check /></span>{o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Apothecary() {
  return (
    <>
      <div className="a-bar">
        <div className="a-bar-bg"><img src={window.BCOV.heroAlt} alt="" /></div>
        <div className="a-bar-inner">
          <h1>Find your <em>perfect healing stone</em></h1>
          <p>Scroll and see which catch your eye — or, if you tend to be analytical, our filters were made for you.</p>
        </div>
      </div>

      <div className="a-shell">
        <div className="a-rail">
          {window.BZ_FACETS.map(f => <Facet key={f.id} f={f} />)}
        </div>

        <div className="a-results">
          <div className="a-results-bar">
            <div>
              <div className="a-results-title"><em>142</em> crystals &amp; tools</div>
              <div className="a-results-meta">Ethically sourced · ships next business day</div>
            </div>
            <button className="a-sort"><BIco.sort />Sort · Recommended</button>
          </div>
          <div className="a-chips">
            <span className="a-chip">Calm<BIco.close /></span>
            <span className="a-chip">Crown chakra<BIco.close /></span>
            <button className="a-chip-clear">Clear all</button>
          </div>
          <div className="a-grid">
            {window.BZ_PRODUCTS.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </div>
    </>
  );
}

// ════════════════════════════════════════════════════════════
// VARIANT 3 — THRESHOLD (hybrid)
// ════════════════════════════════════════════════════════════
function Threshold() {
  const C = window.BZ_CATEGORIES;
  return (
    <>
      <div className="bz-page t-hero">
        <div className="t-hero-eye"><span className="the-dot" />Heelar Bazaar</div>
        <h1>Tools for the <em>inner life</em></h1>
        <div className="t-hero-sub">Ethically sourced crystals, sound, and ritual — chosen for energy and origin. Begin with what you're drawn to.</div>
        <IntentionPills center />
      </div>

      <div className="bz-page bz-sec" style={{ paddingTop: 36 }}>
        <div className="t-cats">
          {C.slice(0, 3).map(c => (
            <div key={c.id} className="t-cat">
              <img src={c.cover} alt="" />
              <div className="t-cat-label">
                <div className="tcl-name">{c.label}</div>
                <div className="tcl-sub">{c.sub}</div>
                <div className="tcl-go">Browse {c.count}<BIco.arrR /></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bz-page bz-sec" style={{ paddingTop: 0 }}>
        <Featured />
      </div>

      <Shelf eyebrow="New in the bazaar" title={<>Just <em>arrived</em></>} sub="Fresh from our sourcing partners this week." items={[window.BZ_byId('p5'), window.BZ_byId('p3'), window.BZ_byId('p7'), window.BZ_byId('p9'), window.BZ_byId('p10')]} />

      <TrustBand />

      <div className="bz-page bz-sec" style={{ textAlign: 'center' }}>
        <div className="bz-sec-title" style={{ marginBottom: 18 }}>Ready to browse <em>everything</em>?</div>
        <button className="bz-featured-cta" style={{ margin: '0 auto' }}>Open the full collection<BIco.arrR /></button>
      </div>
    </>
  );
}

// ─── the page ─────────────────────────────────────────────────
function BazaarLanding({ viewport = 'desktop', variant = 'wander' }) {
  const isMobile = viewport === 'mobile';
  return (
    <div className={"bz-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="bz-ambient" />
      {isMobile ? <BMobileHead /> : <BHeader />}
      {variant === 'wander' && <Wander />}
      {variant === 'apothecary' && <Apothecary />}
      {variant === 'threshold' && <Threshold />}
      <div style={{ height: isMobile ? 80 : 0 }} />
      {isMobile && <BTabbar />}
    </div>
  );
}

Object.assign(window, { BazaarLanding });

// ════════════════════════════════════════════════════════════
// COLLECTION PAGE — one template, contextual entry
//   context: 'category' | 'chakra' | 'curated'
// ════════════════════════════════════════════════════════════
function CollectionBody({ products, total, sortLabel = 'Recommended', chips }) {
  const [sheet, setSheet] = useBS(false);
  const fCount = chips ? chips.length : 0;
  const Funnel = (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 5h18l-7 8v6l-4-2v-4z"/></svg>;
  return (
    <div className="a-shell">
      <div className="a-rail">
        {window.BZ_FACETS.map(f => <Facet key={f.id} f={f} />)}
      </div>
      <div className="a-results">
        <div className="a-results-bar">
          <div>
            <div className="a-results-title"><em>{total}</em> pieces</div>
            <div className="a-results-meta">Ethically sourced · ships next business day</div>
          </div>
          <button className="a-sort"><BIco.sort />Sort · {sortLabel}</button>
        </div>
        {chips && chips.length > 0 && (
          <div className="a-chips">
            {chips.map((c, i) => <span key={i} className="a-chip">{c}<BIco.close /></span>)}
            <button className="a-chip-clear">Clear all</button>
          </div>
        )}
        <div className="c-mfilter">
          <button className="c-mfilter-btn" onClick={() => setSheet(true)}><Funnel />Filters{fCount > 0 && <span className="c-mf-count">{fCount}</span>}</button>
          <button className="c-mfilter-btn"><BIco.sort />Sort</button>
        </div>
        <div className="a-grid">
          {products.map((p, i) => <ProductCard key={p.id + '-' + i} p={p} />)}
        </div>
        <div className="c-loadmore">
          <div className="c-loadmore-count">Showing <strong>{products.length}</strong> of {total}</div>
          <div className="c-loadmore-bar"><div className="c-loadmore-fill" style={{ width: Math.round(products.length / total * 100) + '%' }} /></div>
          <button className="c-loadmore-btn"><BIco.plus />Load more</button>
        </div>
      </div>

      {/* mobile filter sheet */}
      <div className={"c-sheet" + (sheet ? ' open' : '')} onClick={() => setSheet(false)}>
        <div className="c-sheet-inner" onClick={(e) => e.stopPropagation()}>
          <div className="c-sheet-grip" />
          <div className="c-sheet-head">
            <h3>Filters</h3>
            <button onClick={() => setSheet(false)}><BIco.close /></button>
          </div>
          <div className="c-sheet-body">
            {window.BZ_FACETS.map(f => <Facet key={'s-' + f.id} f={f} />)}
          </div>
          <div className="c-sheet-foot">
            <button className="cs-clear">Clear</button>
            <button className="cs-apply" onClick={() => setSheet(false)}>Show {total} pieces</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CollectionPage({ viewport = 'desktop', context = 'category', categoryId = 'candles', chakraId = 'heart', collectionId = 'fullmoon' }) {
  const isMobile = viewport === 'mobile';
  const pool = window.BZ_PRODUCTS;
  const many = [...pool, ...pool].slice(0, 9); // a partial page for load-more

  let header = null, body = null, crumbNow = '';

  if (context === 'category') {
    const cat = window.BZ_CATEGORIES.find(c => c.id === categoryId) || window.BZ_CATEGORIES[3];
    crumbNow = cat.label;
    header = (
      <div className="c-cat">
        <div className="c-cat-bg"><img src={cat.cover} alt="" /></div>
        <div className="c-cat-inner">
          <div className="c-cat-eye">Category</div>
          <h1>{cat.label}</h1>
          <div className="c-cat-sub">{cat.sub} · {cat.count} pieces</div>
        </div>
      </div>
    );
    body = <CollectionBody products={many} total={cat.count} chips={['Candles']} />;
  }

  if (context === 'chakra') {
    const ck = window.BZ_CHAKRAS.find(c => c.id === chakraId) || window.BZ_CHAKRAS[3];
    crumbNow = `${ck.name} chakra`;
    const META = {
      root:    { sanskrit: 'Muladhara', element: 'Earth', note: 'C', heals: 'For safety, steadiness, and grounding when the mind races. Dark, dense stones that anchor you back into the body.' },
      sacral:  { sanskrit: 'Svadhisthana', element: 'Water', note: 'D', heals: 'For creativity, pleasure, and emotional flow. Warm stones that loosen what has gone rigid.' },
      solar:   { sanskrit: 'Manipura', element: 'Fire', note: 'E', heals: 'For confidence, will, and personal power. Golden stones that rekindle your inner fire.' },
      heart:   { sanskrit: 'Anahata', element: 'Air', note: 'F', heals: 'For self-love, compassion, grief, and emotional repair. Green and pink stones that open and steady the heart.' },
      throat:  { sanskrit: 'Vishuddha', element: 'Ether', note: 'G', heals: 'For honest expression and finding your voice. Blue stones that clear the channel between feeling and word.' },
      thirdeye:{ sanskrit: 'Ajna', element: 'Light', note: 'A', heals: 'For intuition, insight, and inner sight. Indigo stones that quiet the noise so you can hear yourself.' },
      crown:   { sanskrit: 'Sahasrara', element: 'Thought', note: 'B', heals: 'For clarity, spiritual connection, and stillness above the noise. Violet and clear stones.' },
    };
    const m = META[ck.id] || {};
    header = (
      <div style={{ '--ck': ck.color }}>
        <div className="c-attune">
          <div className="c-attune-inner">
            <div className="c-attune-sanskrit">{m.sanskrit}</div>
            <h1>{ck.name} <em>chakra</em></h1>
            <div className="c-attune-feel">The seat of {ck.feel.toLowerCase()}</div>
            <div className="c-attune-heals">{m.heals}</div>
            <div className="c-attune-chips">
              <span className="c-attune-chip"><strong>Element</strong> {m.element}</span>
              <span className="c-attune-chip"><strong>Note</strong> {m.note}</span>
              <span className="c-attune-chip"><strong>48</strong> stones</span>
            </div>
          </div>
        </div>
        <div className="c-switch">
          <div className="c-switch-label">Glide between energy centres</div>
          <div className="c-switch-rail">
            {window.BZ_CHAKRAS.map(c => (
              <div key={c.id} className={"c-switch-item" + (c.id === ck.id ? ' on' : '')} style={{ '--d': c.color }}>
                <span className="c-switch-dot" />
                <span className="c-switch-name">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
    body = <CollectionBody products={many} total={48} chips={[`${ck.name} chakra`]} />;
  }

  if (context === 'intention') {
    const it = window.BZ_INTENTIONS.find(c => c.id === (chakraId)) || window.BZ_INTENTIONS.find(c => c.id === collectionId) || window.BZ_INTENTIONS[0];
    crumbNow = it.label;
    const LINES = {
      calm: 'Let the nervous system soften. Stones that slow the breath and quiet a racing mind.',
      protect: 'A steady boundary around your energy. Stones that hold the line so you don\u2019t have to.',
      love: 'Open the heart — to others, and to yourself. Stones for tenderness and repair.',
      ground: 'Come back down into the body. Stones that anchor you when you\u2019re scattered.',
      abundance: 'Invite flow and worth. Stones that open you to receiving.',
      clarity: 'Clear the fog. Stones that sharpen focus and let you hear yourself think.',
    };
    header = (
      <div style={{ '--ck': it.color }}>
        <div className="c-attune">
          <div className="c-attune-inner">
            <div className="c-attune-sanskrit">An intention</div>
            <h1>For <em>{it.label.toLowerCase()}</em></h1>
            <div className="c-attune-feel">Tools chosen to bring you {it.label.toLowerCase()}</div>
            <div className="c-attune-heals">{LINES[it.id] || `Stones gathered for ${it.label.toLowerCase()}.`}</div>
            <div className="c-attune-chips">
              <span className="c-attune-chip"><strong>36</strong> pieces</span>
              <span className="c-attune-chip">Across all categories</span>
            </div>
          </div>
        </div>
        <div className="c-switch">
          <div className="c-switch-label">Shift the intention</div>
          <div className="c-switch-rail" style={{ alignItems: 'center' }}>
            {window.BZ_INTENTIONS.map(c => (
              <div key={c.id} className={"c-switch-item" + (c.id === it.id ? ' on' : '')} style={{ '--d': c.color }}>
                <span className="c-switch-dot" />
                <span className="c-switch-name">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
    body = <CollectionBody products={many} total={36} chips={[it.label]} />;
  }

  if (context === 'curated') {
    const col = window.BZ_COLLECTIONS.find(c => c.id === collectionId) || window.BZ_COLLECTIONS[0];
    crumbNow = col.title;
    const curated = [...pool].slice(0, 8);
    header = (
      <>
        <div className="c-curated">
          <div className="c-curated-eye"><span className="ce-dot" />Curated collection</div>
          <h1>{col.title}</h1>
          <div className="c-curated-note">{col.blurb} Hand-picked by our shopkeepers — not an algorithm.</div>
          <div className="c-curated-by">
            <img src="https://i.pravatar.cc/80?img=32" alt="" />
            <div><div className="ceb-name">Curated by Maya</div><div className="ceb-role">Heelar Bazaar</div></div>
          </div>
        </div>
        <div className="c-curated-grid">
          <div className="a-results-bar" style={{ maxWidth: 'none' }}>
            <div><div className="a-results-title"><em>{col.count}</em> gathered pieces</div><div className="a-results-meta">A fixed collection · no filters needed</div></div>
            <button className="a-sort"><BIco.sort />Sort · Curated order</button>
          </div>
          <div className="c-cgrid">{curated.map((p, i) => <ProductCard key={p.id + '-' + i} p={p} />)}</div>
          <div className="c-loadmore">
            <div className="c-loadmore-count">Showing <strong>8</strong> of {col.count}</div>
            <div className="c-loadmore-bar"><div className="c-loadmore-fill" style={{ width: Math.round(8 / col.count * 100) + '%' }} /></div>
            <button className="c-loadmore-btn"><BIco.plus />Load more</button>
          </div>
        </div>
      </>
    );
    body = null;
  }

  return (
    <div className={"bz-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="bz-ambient" />
      {isMobile ? <BMobileHead /> : <BHeader />}
      <div className="c-crumb">
        <a>Bazaar</a><span className="c-crumb-sep">/</span><span className="c-crumb-now">{crumbNow}</span>
      </div>
      {header}
      {body}
      <TrustBand />
      <div style={{ height: isMobile ? 80 : 40 }} />
      {isMobile && <BTabbar />}
    </div>
  );
}

Object.assign(window, { CollectionPage });
