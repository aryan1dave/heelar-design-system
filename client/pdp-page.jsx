/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Bazaar PDP · the page
// Self-contained (own header/icons), reuses .bz-host tokens,
// .bp product card, and BZ_CHAKRAS jewel colours for gem icons.
// ════════════════════════════════════════════════════════════

const { useState: usePDS } = React;

const DIco = {
  search:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  heart:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  cart:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/><path d="M2 3h3l2.4 13.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.3L22 7H6"/></svg>,
  star:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.6 6.3 6.8.5-5.2 4.4 1.6 6.6L12 16.9 6.2 20.4l1.6-6.6L2.6 8.8l6.8-.5z"/></svg>,
  starMark:(p={}) => <svg viewBox="140 5 16 16" fill="currentColor" {...p}><path d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/></svg>,
  gem:     (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 3h12l4 6-10 12L2 9z" opacity="0.92"/><path d="M2 9h20M8 3 6 9l6 12M16 3l2 6-6 12" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" fill="none"/></svg>,
  truck:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>,
  plus:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  minus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M5 12h14"/></svg>,
  arrR:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  check:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  leaf:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 8-4 13-9 14-2 .4-4-.5-5-2"/><path d="M9 17c2-4 5-6 8-7"/></svg>,
  shield:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  pick:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 21l9-9M5 5c4 0 9 3 11 7M19 5c-4 0-9 3-11 7"/></svg>,
  home:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  compass: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  lotus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20c-4 0-8-2.5-8-6 1.6.2 3 .8 4 1.6C7.5 11 9 8.5 12 6c3 2.5 4.5 5 4 9.6 1-.8 2.4-1.4 4-1.6 0 3.5-4 6-8 6z"/></svg>,
  find:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  bag:     (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
};
const PD_TRUST = { leaf: DIco.leaf, shield: DIco.shield, pick: DIco.pick };
const PD_CHAIN = { pick: DIco.pick, gem: DIco.gem, star: DIco.starMark };

const PD_NAV = [
  { id: 'today', label: 'Today' }, { id: 'discover', label: 'Discover' },
  { id: 'practice', label: 'Practice' }, { id: 'find', label: 'Find' }, { id: 'bazaar', label: 'Bazaar' },
];
const PD_NAV_MOBILE = [
  { id: 'today', label: 'Today', icon: 'home' }, { id: 'discover', label: 'Discover', icon: 'compass' },
  { id: 'practice', label: 'Practice', icon: 'lotus' }, { id: 'find', label: 'Find', icon: 'find' }, { id: 'bazaar', label: 'Bazaar', icon: 'bag' },
];

function Stars({ n = 5, of = 5 }) {
  return <span className="pdp-stars">{Array.from({ length: of }).map((_, i) => <DIco.star key={i} style={{ opacity: i < n ? 1 : 0.25 }} />)}</span>;
}

// gem chip — colored gem glyph + label
function Gem({ color, label }) {
  return (
    <div className="pdp-gem" style={{ '--g': color }}>
      <span className="pdp-gem-ico"><DIco.gem /></span>
      <span className="pdp-gem-name">{label}</span>
    </div>
  );
}

function Accordion({ item, open, onToggle }) {
  return (
    <div className={"pdp-acc-item" + (open ? ' open' : '')}>
      <div className="pdp-acc-head" onClick={onToggle}>
        <span className="pdp-acc-ico"><DIco.plus /></span>
        <span className="pdp-acc-title">{item.title}</span>
      </div>
      {open && <div className="pdp-acc-body">{item.body}</div>}
    </div>
  );
}

function PdpHeader({ isMobile }) {
  if (isMobile) {
    return (
      <div className="bz-mobile-head">
        <a className="bz-logo"><span className="bz-mark"><DIco.starMark /></span>Heelar</a>
        <div style={{ display: 'flex', gap: 2 }}><button className="bz-tool" aria-label="Search"><DIco.search /></button><button className="bz-tool" aria-label="Cart"><DIco.cart /><span className="bz-cart-count">2</span></button></div>
      </div>
    );
  }
  return (
    <div className="bz-header">
      <a className="bz-logo"><span className="bz-mark"><DIco.starMark /></span>Heelar</a>
      <nav className="bz-nav">{PD_NAV.map(n => <a key={n.id} className={n.id === 'bazaar' ? 'on' : ''}>{n.label}</a>)}</nav>
      <div className="bz-tools">
        <button className="bz-tool" aria-label="Search"><DIco.search /></button>
        <button className="bz-tool" aria-label="Saved items"><DIco.heart /></button>
        <button className="bz-tool" aria-label="Cart"><DIco.cart /><span className="bz-cart-count">2</span></button>
        <button className="bz-avatar" aria-label="Your account"><img src="https://i.pravatar.cc/240?img=47" alt="" /></button>
      </div>
    </div>
  );
}

function SimilarCard({ p }) {
  return (
    <a className="bp">
      <div className="bp-art"><img src={p.cover} alt="" /><span className="bp-heart"><DIco.heart /></span><span className="bp-quickadd"><DIco.plus />Add to cart</span></div>
      <div className="bp-body">
        <div className="bp-name">{p.name}</div>
        <div className="bp-energy">{p.energy}</div>
        <div className="bp-foot">
          <div className="bp-price">${p.price.toFixed(2)}<span className="bp-price-unit"> /stone</span></div>
          <div className="bp-rating"><DIco.star />{p.rating}<span className="bp-rev">({p.reviews})</span></div>
        </div>
      </div>
    </a>
  );
}

function ChakraGems({ ids }) {
  const map = {}; (window.BZ_CHAKRAS || []).forEach(c => { map[c.id] = c; });
  return ids.map(id => { const c = map[id]; return c ? <Gem key={id} color={c.color} label={c.name} /> : null; });
}

// ─── the page ─────────────────────────────────────────────────
function PdpPage({ viewport = 'desktop' }) {
  const isMobile = viewport === 'mobile';
  const d = window.PDP;
  const [gallery, setGallery] = usePDS(0);
  const [size, setSize] = usePDS(d.sizes[0].id);
  const [qty, setQty] = usePDS(1);
  const [acc, setAcc] = usePDS('details');

  const PURPLE = 'var(--accent-course)';
  const TEAL = 'var(--accent-circle)';

  return (
    <div className={"bz-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="bz-ambient" />
      <PdpHeader isMobile={isMobile} />

      <div className="c-crumb">
        <a>Bazaar</a><span className="c-crumb-sep">/</span><a>Crystals</a><span className="c-crumb-sep">/</span><span className="c-crumb-now">{d.name}</span>
      </div>

      <div className="pdp-page">
        {/* TOP — gallery + buy box */}
        <div className="pdp-top">
          <div className="pdp-gallery">
            <div className="pdp-hero-img">
              <img src={d.gallery[gallery]} alt="" />
              <button className="pdp-hero-save" aria-label="Save"><DIco.heart /></button>
            </div>
            <div className="pdp-thumbs">
              {d.gallery.map((g, i) => (
                <div key={i} className={"pdp-thumb" + (i === gallery ? ' on' : '')} onClick={() => setGallery(i)}><img src={g} alt="" /></div>
              ))}
            </div>
          </div>

          <div className="pdp-buy">
            <div className="pdp-rating"><Stars n={5} /><span className="pdp-rating-link">{d.reviewCount} reviews</span></div>
            <h1 className="pdp-title">{d.name}</h1>
            <div className="pdp-energy">{d.energy}</div>
            <div className="pdp-price"><span className="pp-amt">${d.price.toFixed(2)}</span><span className="pp-unit">/ {d.priceUnit}</span></div>
            <div className="pdp-eta"><DIco.truck />Order now to get it <strong>{d.deliveryEta}</strong></div>

            <div className="pdp-sizelbl">Select size</div>
            <div className="pdp-sizes">
              {d.sizes.map(s => (
                <button key={s.id} className={"pdp-size" + (size === s.id ? ' on' : '')} onClick={() => setSize(s.id)}>
                  <span className="ps-label">{s.label}</span><span className="ps-sub">{s.sub}</span>
                </button>
              ))}
            </div>

            <div className="pdp-cartrow">
              <div className="pdp-qty">
                <button aria-label="Decrease quantity" onClick={() => setQty(q => Math.max(1, q - 1))}><DIco.minus /></button>
                <span>{qty}</span>
                <button aria-label="Increase quantity" onClick={() => setQty(q => q + 1)}><DIco.plus /></button>
              </div>
              <button className="pdp-addcart"><DIco.cart />Add to cart</button>
            </div>

            <div className="pdp-acc">
              {d.accordions.map(a => <Accordion key={a.id} item={a} open={acc === a.id} onToggle={() => setAcc(acc === a.id ? null : a.id)} />)}
            </div>
          </div>
        </div>

        {/* INSPIRED CONNECTION + METAPHYSICAL */}
        <div className="pdp-section">
          <div className="pdp-inspired">
            <div className="pi-eye">Inspired connection</div>
            <p>{d.inspired}</p>
          </div>

          <div className="pdp-meta">
            <div className="pdp-meta-head">Metaphysical details</div>
            <div className="pdp-tags">
              {d.healingTags.map(t => <span key={t} className="pdp-tag">{t}</span>)}
            </div>
            <div className="pdp-meta-groups">
              <div className="pdp-meta-group">
                <div className="pdp-meta-label">Chakras</div>
                <div className="pdp-gems"><ChakraGems ids={d.chakras} /></div>
              </div>
              <div className="pdp-meta-group">
                <div className="pdp-meta-label">Element</div>
                <div className="pdp-gems"><Gem color={TEAL} label={d.element} /></div>
              </div>
              <div className="pdp-meta-group">
                <div className="pdp-meta-label">Western Zodiac</div>
                <div className="pdp-gems">{d.westernZodiac.map(z => <Gem key={z} color={PURPLE} label={z} />)}</div>
              </div>
              <div className="pdp-meta-group">
                <div className="pdp-meta-label">Chinese Zodiac</div>
                <div className="pdp-gems"><Gem color={PURPLE} label={d.chineseZodiac} /></div>
              </div>
              <div className="pdp-meta-group">
                <div className="pdp-meta-label">Numerology</div>
                <div className="pdp-gems">{d.numerology.map(z => <Gem key={z} color={PURPLE} label={z} />)}</div>
              </div>
            </div>
          </div>

          {/* review quote */}
          <div className="pdp-quote">
            <span className="pdp-quote-mark">&ldquo;</span>
            <div className="pdp-quote-body">
              <div className="pqb-text">{d.reviews[0].text}</div>
              <div className="pqb-by"><strong>{d.reviews[0].name}</strong> · {d.reviews[0].place} · verified owner</div>
            </div>
          </div>
        </div>

        {/* PRODUCT DETAILS */}
        <div className="pdp-section" style={{ paddingTop: 0 }}>
          <div style={{ maxWidth: 760 }}>
            <div className="pi-eye" style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--royale-green)', marginBottom: 14 }}>Product details</div>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--ink-700)' }}>{d.productDetails}</p>
          </div>
        </div>

        {/* ETHICAL SOURCING */}
        <div className="pdp-ethical pdp-section" style={{ paddingTop: 0 }}>
          <div className="pdp-eth-grid">
            <div className="pdp-eth-intro">
              <h2>This crystal is <em>ethically sourced</em></h2>
              <p>We developed 9 guidelines to ensure your crystals are consciously sourced — protecting both the earth and the people who mine and shape them.</p>
            </div>
            <div className="pdp-eth-card">
              <div className="pec-title">Ethically sourced {d.name} from {d.origin.country}</div>
              <p>This gem has passed the following ethical standards to protect the environment and workers.</p>
              <div className="pdp-eth-badges">
                {d.ethicalBadges.map((b, i) => { const I = PD_TRUST[b.icon]; return <span key={i} className="pdp-eth-badge"><I />{b.label}</span>; })}
              </div>
            </div>
          </div>

          <div className="pdp-stats">
            {d.stats.map((s, i) => <div key={i} className="pdp-stat"><div className="pdp-stat-n">{s.n}</div><div className="pdp-stat-l">{s.label}</div></div>)}
          </div>

          <div className="pdp-supply-head">
            <h3>Ethical sourcing requires transparency</h3>
            <div className="psh-sub">Supply chain for Tumbled {d.name}</div>
          </div>
          <div className="pdp-chain">
            {d.supplyChain.map((step, i) => { const I = PD_CHAIN[step.icon]; return (
              <div key={step.id} className="pdp-chain-step">
                <div className="pdp-chain-ico"><I /><span className="pdp-chain-num">{i + 1}</span></div>
                <div>
                  <h4>{step.label}</h4>
                  <p>{step.note}</p>
                </div>
              </div>
            ); })}
          </div>
        </div>

        {/* LEARN */}
        <div className="pdp-section" style={{ paddingTop: 0 }}>
          <div className="pdp-learn">
            <div className="pdp-learn-body">
              <div className="pdp-learn-eye">Learn about crystals</div>
              <h3>{d.article.title}</h3>
              <div className="pdp-learn-meta">{d.article.meta}</div>
              <p>{d.article.excerpt}</p>
              <a className="pdp-learn-link">Read more<DIco.arrR /></a>
            </div>
            <div className="pdp-learn-img"><img src={d.article.cover} alt="" /></div>
          </div>
        </div>

        {/* REVIEWS */}
        <div className="pdp-section" style={{ paddingTop: 0 }}>
          <div className="pdp-reviews-head">
            <div className="pdp-rev-score">
              <div className="prs-n">{d.rating}</div>
              <div className="prs-stars"><Stars n={5} /></div>
              <div className="prs-count">{d.reviewCount} reviews</div>
            </div>
            <div className="pdp-rev-bars">
              {d.ratingBreakdown.map(b => (
                <div key={b.s} className="pdp-rev-bar">
                  <span className="prb-label">{b.s} star</span>
                  <span className="prb-track"><span className="prb-fill" style={{ width: b.pct + '%' }} /></span>
                  <span className="prb-pct">{b.pct}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="pdp-rev-list">
            {d.reviews.map((r, i) => (
              <div key={i} className="pdp-rev">
                <div className="pdp-rev-top">
                  <div>
                    <div className="pdp-rev-who">{r.name} <span className="prw-place">· {r.place}</span></div>
                    {r.verified && <div className="pdp-rev-verified"><DIco.check />Verified owner</div>}
                  </div>
                  <span className="pdp-rev-stars"><Stars n={r.stars} /></span>
                </div>
                <div className="pdp-rev-text">{r.text}</div>
                <div className="pdp-rev-date">{r.date}</div>
              </div>
            ))}
          </div>
          <div className="pdp-rev-all"><button>Read all {d.reviewCount} reviews</button></div>
        </div>

        {/* SIMILAR */}
        <div className="pdp-section" style={{ paddingTop: 0 }}>
          <div className="bz-sec-head" style={{ marginBottom: 24 }}>
            <div className="bz-eyebrow">You might also feel drawn to</div>
            <div className="bz-sec-title">Similar <em>gems</em></div>
          </div>
          <div className="pdp-similar-grid">
            {window.PDP_SIMILAR.map(p => <SimilarCard key={p.id} p={p} />)}
          </div>
        </div>
      </div>

      <div style={{ height: isMobile ? 150 : 40 }} />

      {/* sticky mobile buy bar */}
      {isMobile && (
        <div className="pdp-stickybuy">
          <span className="psb-price">${d.price.toFixed(2)}</span>
          <button className="psb-cta"><DIco.cart />Add to cart</button>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { PdpPage });
