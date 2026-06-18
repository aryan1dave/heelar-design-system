/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Bazaar landing (Threshold) · NATIVE translation of the
// Threshold() variant of client/bazaar-landing.jsx. The warm doorway:
// intention → curated → collection. NOT Wander, NOT Apothecary.
// Sanctuary that happens to sell — editorial warmth, clear path into
// product; the gradient sharpens to product-forward at the PDP.
// Reuses window.BZ_* from bazaar-data.jsx. Only phone conventions
// change: status bar, sticky head + tabbar, momentum shelves,
// floating cards (quick-add always shown), states.
// ════════════════════════════════════════════════════════════
const { useState: useBzS } = React;

const Bz = {
  search:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  cart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/><path d="M2 3h3l2.4 13.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.3L22 7H6"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrDown:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12l7 7 7-7"/></svg>,
  funnel:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 5h18l-7 8v6l-4-2v-4z"/></svg>,
  sortI:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6-6 6 6M6 15l6 6 6-6"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  star:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.6 6.3 6.8.5-5.2 4.4 1.6 6.6L12 16.9 6.2 20.4l1.6-6.6L2.6 8.8l6.8-.5z"/></svg>,
  starMark:(p={})=><svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner,#fff)"/></svg>,
  pin:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  leaf:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 8-4 13-9 14-2 .4-4-.5-5-2"/><path d="M9 17c2-4 5-6 8-7"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  pick:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 21l9-9M5 5c4 0 9 3 11 7M19 5c-4 0-9 3-11 7"/></svg>,
  truck:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>,
  rotate:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>,
  offline:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M1 1l22 22M16.7 11.3A6 6 0 0 0 12 9M5 12.5a10 10 0 0 1 3-2M2 8.8A15 15 0 0 1 7 6M22 8.8a15 15 0 0 0-5.6-3M8.5 16a5 5 0 0 1 5.8-.6M12 20h.01"/></svg>,
  home:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  compass:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  lotus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20c-4 0-8-2.5-8-6 1.6.2 3 .8 4 1.6C7.5 11 9 8.5 12 6c3 2.5 4.5 5 4 9.6 1-.8 2.4-1.4 4-1.6 0 3.5-4 6-8 6z"/></svg>,
  bag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
};
const BZ_TRUST_ICON = { leaf: Bz.leaf, shield: Bz.shield, pick: Bz.pick, truck: Bz.truck };
const BZ_TAB = [ {id:'today',label:'Today',icon:'home'}, {id:'discover',label:'Discover',icon:'compass'}, {id:'practice',label:'Practice',icon:'lotus'}, {id:'find',label:'Find',icon:'find'}, {id:'bazaar',label:'Bazaar',icon:'bag'} ];
Bz.find = Bz.search;
const BSASHA = 'https://i.pravatar.cc/240?img=47';

function BznStatus(){
  return (
    <div className="bzn-status">
      <span className="bzn-status-time">9:41</span>
      <span className="bzn-status-r">
        <svg viewBox="0 0 20 12" className="bzn-st-ico"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill="currentColor"/><rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity=".4"/></svg>
        <svg viewBox="0 0 18 13" className="bzn-st-ico"><path d="M9 11.5 1.5 4A10.5 10.5 0 0 1 9 1a10.5 10.5 0 0 1 7.5 3L9 11.5Z" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5"/><path d="M9 11.5 4.7 7.2A6 6 0 0 1 9 5.4a6 6 0 0 1 4.3 1.8L9 11.5Z" fill="currentColor"/></svg>
        <span className="bzn-st-batt"><span className="bzn-st-batt-f" /></span>
      </span>
    </div>
  );
}

function BznHead(){
  return (
    <div className="bzn-head">
      <a className="bzn-logo"><span className="bzn-mark"><Bz.starMark /></span>Heelar</a>
      <div className="bzn-head-tools">
        <button className="bzn-tool"><Bz.search /></button>
        <button className="bzn-tool"><Bz.cart /><span className="bzn-cart-count">2</span></button>
      </div>
    </div>
  );
}

function BznTabbar(){
  return <div className="bzn-tabbar">{BZ_TAB.map(n => { const I = Bz[n.icon] || Bz.bag; return <a key={n.id} className={"bzn-tab"+(n.id==='bazaar'?' on':'')}><I /><span>{n.label}</span></a>; })}</div>;
}

// ─── product card (shared) — tap → PDP ───
function ProductCard({ p, soldout }){
  const [saved, setSaved] = useBzS(false);
  return (
    <button className={"bp"+(soldout?" soldout":"")}>
      <div className="bp-art">
        <img src={p.cover} alt="" />
        {soldout ? <span className="bp-tag is-soldout">Back in soon</span> : p.tag && <span className={"bp-tag"+(p.tag==='New'?' is-new':'')}>{p.tag}</span>}
        <span className={"bp-heart"+(saved?' saved':'')} onClick={(e)=>{ e.stopPropagation(); setSaved(s=>!s); }}><Bz.heart /></span>
        {soldout
          ? <span className="bp-quickadd soldout"><Bz.rotate />Notify me</span>
          : <span className="bp-quickadd"><Bz.plus />Add to cart</span>}
      </div>
      <div className="bp-body">
        <div className="bp-name">{p.name}</div>
        <div className="bp-energy">{p.energy}</div>
        <div className="bp-foot">
          <div className="bp-price">${p.price.toFixed(2)}{p.priceTo ? <span className="unit"> – ${p.priceTo.toFixed(2)}</span> : <span className="unit"> /stone</span>}</div>
          <div className="bp-rating"><Bz.star />{p.rating}<span className="rev">({p.reviews})</span></div>
        </div>
      </div>
    </button>
  );
}

// ─── intention pills (shared) — the doorway, tap → collection ───
function IntentionPills({ on, setOn }){
  return (
    <div className="bzn-intents">
      {window.BZ_INTENTIONS.map(it => (
        <button key={it.id} className={"bzn-intent"+(on===it.id?' on':'')} style={{'--in-color': it.color}} onClick={()=>setOn(on===it.id?null:it.id)}>
          <span className="dot" />{it.label}
        </button>
      ))}
    </div>
  );
}

// ─── featured spotlight (shared) ───
function Featured(){
  const f = window.BZ_FEATURED;
  return (
    <div className="bzn-featured">
      <div className="bzn-featured-img"><img src={f.cover} alt="" /><span className="bzn-featured-badge"><Bz.starMark />Featured this week</span></div>
      <div className="bzn-featured-body">
        <span className="bzn-featured-star"><Bz.starMark /></span>
        <div className="bzn-featured-eye">The shopkeeper’s pick</div>
        <h3>{f.name}</h3>
        <div className="bzn-featured-energy">{f.energy}</div>
        <p>{f.blurb}</p>
        <div className="bzn-featured-meta">
          <span className="bzn-fm-item rating"><Bz.star /><strong>4.9</strong> · 42 reviews</span>
          <span className="bzn-fm-item"><Bz.pin />Ethically sourced · {f.origin}</span>
        </div>
        <div className="bzn-featured-foot">
          <div className="bzn-featured-price">${f.price.toFixed(2)} <span className="from">– ${f.priceTo.toFixed(2)}</span></div>
          <button className="bzn-featured-cta">View piece<Bz.arrR /></button>
        </div>
      </div>
    </div>
  );
}

// ─── product shelf (shared) — horizontal momentum row ───
function Shelf({ eyebrow, title, sub, items, soldoutIds }){
  return (
    <div className="bzn-page bzn-sec">
      <div className="bzn-shelf-head">
        <div>
          <div className="bzn-eyebrow">{eyebrow}</div>
          <div className="bzn-sec-title">{title}</div>
          {sub && <div className="bzn-sec-sub">{sub}</div>}
        </div>
        <a className="bzn-shelf-all">Shop all<Bz.arrR /></a>
      </div>
      <div className="bzn-shelf-rail">{items.map((p,i) => <ProductCard key={p.id+'-'+i} p={p} soldout={soldoutIds && soldoutIds.includes(p.id)} />)}</div>
    </div>
  );
}

// ─── ethical trust band (shared) + calm commerce reassurance ───
function TrustBand(){
  return (
    <div className="bzn-sec" style={{paddingTop:32}}>
      <div className="bzn-trust">
        <div className="bzn-trust-inner">
          <div className="bzn-trust-head">
            <div className="bzn-trust-eye">Ethical sourcing</div>
            <h2>Every piece carries <em>a story of where it was found</em></h2>
          </div>
          <div className="bzn-stats">
            {window.BZ_STATS.map((s,i) => <div key={i} className="bzn-stat"><div className="bzn-stat-n">{s.n}</div><div className="bzn-stat-l">{s.label}</div></div>)}
          </div>
          <div className="bzn-trust-badges">
            {window.BZ_TRUST.map((t,i) => { const I = BZ_TRUST_ICON[t.icon]; return <div key={i} className="bzn-trust-badge"><I />{t.label}</div>; })}
          </div>
          <div className="bzn-trust-foot"><Bz.rotate />Heelar-owned &amp; shipped · free 14-day returns on every piece</div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// scenario: null | 'sparse' | 'loading' | 'offline'
// intent: preselected intention id (shows the curated response)
// ════════════════════════════════════════════════════════════
function BazaarLanding({ scenario=null, intent:intentInit=null }){
  const [intent, setIntent] = useBzS(intentInit);
  const C = window.BZ_CATEGORIES;
  const sel = window.BZ_INTENTIONS.find(i => i.id === intent);
  const loading = scenario === 'loading';
  const sparse = scenario === 'sparse';
  const offline = scenario === 'offline';

  // intention chosen → the curated response narrows (shared Wander logic)
  const curated = intent ? window.BZ_PRODUCTS.filter(p => p.intention === intent) : [];

  // new-in shelf (sparse catalogue trims it to a couple at launch)
  const newIn = ['p5','p3','p7','p9','p10'].map(window.BZ_byId);
  const shelfItems = sparse ? newIn.slice(0,2) : newIn;
  const soldoutIds = scenario === null ? ['p7'] : [];   // one honest sold-out tile in the default shelf

  return (
    <div className="bzn">
      <div className="bzn-ambient" />
      <BznStatus />
      <BznHead />

      {loading ? (
        <div className="bzn-scroll">
          <div className="bzn-sk">
            <div className="bzn-sk-bar bzn-sk-eye" />
            <div className="bzn-sk-bar bzn-sk-title" />
            <div className="bzn-sk-bar bzn-sk-title s" />
            <div className="bzn-sk-pills">{[0,1,2].map(i=><div key={i} className="bzn-sk-bar bzn-sk-pill" />)}</div>
            <div className="bzn-sk-bar bzn-sk-tile" />
            <div className="bzn-sk-shelf">{[0,1].map(i=><div key={i} className="bzn-sk-card"><div className="bzn-sk-bar img" /><div className="bzn-sk-bar ln" /><div className="bzn-sk-bar ln s" /></div>)}</div>
          </div>
        </div>
      ) : (
        <div className="bzn-scroll">
          {offline && <div className="bzn-offline"><Bz.offline /><span><strong>You’re offline.</strong> Showing what we’ve saved — prices and stock will refresh when you’re back.</span></div>}

          {/* THE WARM DOORWAY — intention entry */}
          <div className="bzn-hero">
            <div className="bzn-hero-eye"><span className="bzn-hero-dot" />Heelar Bazaar</div>
            <h1>Tools for the <em>inner life</em></h1>
            <div className="bzn-hero-sub">Ethically sourced crystals, sound, and ritual — chosen for energy and origin. Begin with what you’re drawn to.</div>
            <IntentionPills on={intent} setOn={setIntent} />
          </div>

          {/* INTENTION CHOSEN → curated response narrows */}
          {sel && curated.length > 0 && (
            <div className="bzn-page bzn-sec tight" style={{'--cur': sel.color}}>
              <div className="bzn-curated-head">
                <div>
                  <div className="bzn-curated-eye"><span className="cdot" />For {sel.label.toLowerCase()}</div>
                  <div className="bzn-curated-title">Gathered for <em>{sel.label.toLowerCase()}</em></div>
                </div>
                <a className="bzn-curated-all">All<Bz.arrR /></a>
              </div>
              <div className="bzn-shelf-rail">{curated.map((p,i) => <ProductCard key={p.id+'-c'+i} p={p} />)}</div>
            </div>
          )}

          {/* CURATED CATEGORIES — into the collection */}
          <div className="bzn-page bzn-sec">
            <div className="bzn-cats">
              {(sparse ? C.slice(0,2) : C.slice(0,3)).map(c => (
                <div key={c.id} className="bzn-cat">
                  <img src={c.cover} alt="" />
                  <div className="bzn-cat-label">
                    <div className="bzn-cat-name">{c.label}</div>
                    <div className="bzn-cat-sub">{c.sub}</div>
                    <div className="bzn-cat-go">Browse {c.count}<Bz.arrR /></div>
                  </div>
                </div>
              ))}
            </div>
            {sparse && (
              <div className="bzn-sparse">
                <span className="bzn-sparse-ico"><Bz.leaf /></span>
                <div><div className="bzn-sparse-t">A small, growing shelf</div><div className="bzn-sparse-m">We open with a handful of pieces we can stand behind. More arrive as our sourcing partners do — slowly, and with care.</div></div>
              </div>
            )}
          </div>

          {/* FEATURED */}
          <div className="bzn-page bzn-sec tight"><Featured /></div>

          {/* NEW IN — momentum shelf */}
          <Shelf eyebrow="New in the bazaar" title={<>Just <em>arrived</em></>} sub="Fresh from our sourcing partners this week." items={shelfItems} soldoutIds={soldoutIds} />

          {/* TRUST */}
          <TrustBand />

          {/* FINAL CTA */}
          <div className="bzn-finalcta">
            <div className="bzn-finalcta-title">Ready to browse <em>everything</em>?</div>
            <button className="bzn-finalcta-btn">Open the full collection<Bz.arrR /></button>
          </div>

          <div style={{height:24}} />
        </div>
      )}

      <BznTabbar />
    </div>
  );
}

window.BazaarLanding = BazaarLanding;

// ════════════════════════════════════════════════════════════
// WANDER — the immersive variant. The bazaar opens to your intention:
// a full-bleed hero with a colour aura, responsive curation, the
// Six-worlds mosaic, a chakra spectrum, curated rituals, the featured
// pick, an ethical story band, and trust. Reproduces Wander() faithfully.
// scenario: null | 'sparse' | 'loading' | 'offline'
// ════════════════════════════════════════════════════════════
function WanderLanding({ scenario=null, intent:intentInit=null }){
  const [intent, setIntent] = useBzS(intentInit);
  const INT = window.BZ_INTENTIONS, C = window.BZ_CATEGORIES;
  const sel = INT.find(i => i.id === intent);
  const aura = sel ? sel.color : '#0f4e29';
  const loading = scenario === 'loading';
  const sparse = scenario === 'sparse';
  const offline = scenario === 'offline';

  // curation responds to the chosen intention (faithful to source)
  let curated = intent
    ? window.BZ_PRODUCTS.filter(p => p.intention === intent)
    : ['p2','p11','p1','p6','p3'].map(window.BZ_byId);
  const fill = [...curated];
  while (fill.length < 4) fill.push(window.BZ_PRODUCTS[fill.length]);
  const curatedItems = sparse ? fill.slice(0,2) : fill;

  const worlds = (sparse ? C.slice(0,3) : C.slice(0,6));
  const story = window.BCOV.cacao;

  if (loading) {
    return (
      <div className="bzn wander">
        <div className="bzn-ambient" /><BznStatus /><BznHead />
        <div className="bzn-scroll">
          <div style={{padding:'12px 22px 0'}}><div className="bzn-sk-bar" style={{height:480, borderRadius:24}} /></div>
          <div className="bzn-sk">
            <div className="bzn-sk-shelf">{[0,1].map(i=><div key={i} className="bzn-sk-card"><div className="bzn-sk-bar img" /><div className="bzn-sk-bar ln" /><div className="bzn-sk-bar ln s" /></div>)}</div>
          </div>
        </div>
        <BznTabbar />
      </div>
    );
  }

  return (
    <div className="bzn wander" style={{'--aura': aura}}>
      <div className="bzn-ambient" />
      <BznStatus />
      <BznHead />
      <div className="bzn-scroll">
        {offline && <div className="bzn-offline"><Bz.offline /><span><strong>You’re offline.</strong> Showing what we’ve saved — prices and stock will refresh when you’re back.</span></div>}

        {/* THE THRESHOLD — immersive intention hero */}
        <div className="bzn-whero">
          <div className="bzn-whero-bg"><img src={window.BCOV.hero} alt="" /></div>
          <div className="bzn-waura" /><div className="bzn-waura2" />
          <div className="bzn-whero-inner">
            <div className="bzn-weye"><span className="wstar"><Bz.starMark /></span>Heelar Bazaar · ethically sourced</div>
            <h1>What does your <em>spirit</em> need today?</h1>
            <div className="bzn-whero-sub">{sel ? `Tools chosen to bring you ${sel.label.toLowerCase()}.` : 'Choose a feeling — the bazaar will gather what serves it.'}</div>
            <div className="bzn-portals">
              {INT.map(it => (
                <button key={it.id} className={"bzn-portal"+(intent===it.id?' on':'')} style={{'--p': it.color}} onClick={()=>setIntent(intent===it.id?null:it.id)}>
                  {it.label}
                </button>
              ))}
            </div>
          </div>
          <div className="bzn-wscrollcue"><Bz.arrDown /><span>wander</span></div>
        </div>

        {/* RESPONSIVE CURATION */}
        <div className="bzn-page bzn-sec">
          <div className="bzn-wcur-head">
            <div>
              <div className="bzn-wcur-eye"><span className="wcdot" />{sel ? `For ${sel.label.toLowerCase()}` : 'Where to begin'}</div>
              <div className="bzn-wcur-title">{sel ? <>Gathered for <em>{sel.label.toLowerCase()}</em></> : <>Loved <em>across Heelar</em></>}</div>
            </div>
            <a className="bzn-wcur-all">Shop all<Bz.arrR /></a>
          </div>
          <div className="bzn-shelf-rail">{curatedItems.map((p,i) => <ProductCard key={p.id+'-'+i} p={p} soldout={scenario===null && p.id==='p3'} />)}</div>
        </div>

        {/* SIX WORLDS — layered mosaic */}
        <div className="bzn-page bzn-sec tight">
          <div style={{marginBottom:18}}>
            <div className="bzn-eyebrow">Wander the stalls</div>
            <div className="bzn-sec-title">Six worlds, <em>one bazaar</em></div>
            <div className="bzn-sec-sub">Each a doorway into a different kind of healing.</div>
          </div>
          <div className="bzn-wgallery">
            {worlds.map((c,i) => (
              <a key={c.id} className={"bzn-wtile"+(i===0?' big':'')+(i===worlds.length-1 && worlds.length%2===0?' wide':'')}>
                <img src={c.cover} alt="" />
                <span className="bzn-wnum">{String(i+1).padStart(2,'0')}</span>
                <div className="bzn-wlabel">
                  <div className="wname">{c.label}</div>
                  <div className="wsub">{c.sub}</div>
                  <div className="wgo">Browse {c.count}<Bz.arrR /></div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* CHAKRA SPECTRUM */}
        <div className="bzn-page bzn-sec tight">
          <div style={{textAlign:'center', marginBottom:18}}>
            <div className="bzn-eyebrow" style={{justifyContent:'center'}}>Shop by energy centre</div>
            <div className="bzn-sec-title">Where do you <em>feel it?</em></div>
            <div className="bzn-sec-sub" style={{margin:'8px auto 0'}}>From root to crown — let the body lead you to the stone.</div>
          </div>
          <div className="bzn-chakras">
            {window.BZ_CHAKRAS.map(ck => (
              <button key={ck.id} className="bzn-chakra" style={{'--ck': ck.color}}>
                <span className="bzn-chakra-orb"><img src={ck.cover} alt="" /></span>
                <span className="bzn-chakra-name">{ck.name}</span>
                <span className="bzn-chakra-feel">{ck.feel}</span>
              </button>
            ))}
          </div>
        </div>

        {/* CURATED RITUALS */}
        <div className="bzn-page bzn-sec tight">
          <div style={{marginBottom:18}}>
            <div className="bzn-eyebrow">Curated rituals</div>
            <div className="bzn-sec-title">Sets we’ve <em>gathered for you</em></div>
          </div>
          <div className="bzn-rituals">
            {window.BZ_COLLECTIONS.map(col => (
              <div key={col.id} className="bzn-ritual" style={{'--rk': col.accent}}>
                <img src={col.cover} alt="" />
                <div className="bzn-ritual-body">
                  <div className="bzn-ritual-count">{col.count} pieces</div>
                  <div className="bzn-ritual-title">{col.title}</div>
                  <div className="bzn-ritual-blurb">{col.blurb}</div>
                  <div className="bzn-ritual-go">Open the collection<Bz.arrR /></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FEATURED */}
        <div className="bzn-page bzn-sec tight"><Featured /></div>

        {/* ETHICAL STORY */}
        <div className="bzn-page bzn-sec tight">
          <div className="bzn-story">
            <div className="bzn-story-img"><img src={story} alt="" /><span className="bzn-story-tag"><Bz.pin />Ecuador</span></div>
            <div className="bzn-story-body">
              <div className="bzn-eyebrow">The story behind</div>
              <h3>The story of <em>Palo Santo</em></h3>
              <p>“Holy wood,” used for centuries by indigenous communities in South America for cleansing and meditation. Ours is sustainably harvested from <em>naturally fallen trees</em> — never cut from living wood.</p>
              <div className="bzn-story-product">
                <span className="bzn-story-product-img"><img src={story} alt="" /></span>
                <div className="bzn-story-product-info">
                  <div className="bzn-story-product-name">Palo Santo Sticks · Pack of 6</div>
                  <div className="bzn-story-product-price">$14.00</div>
                </div>
                <button className="bzn-story-product-add"><Bz.plus /></button>
              </div>
              <a className="bzn-story-link">Explore Sage &amp; Herbs<Bz.arrR /></a>
            </div>
          </div>
        </div>

        {/* TRUST */}
        <TrustBand />

        <div style={{height:24}} />
      </div>
      <BznTabbar />
    </div>
  );
}

window.WanderLanding = WanderLanding;

// ════════════════════════════════════════════════════════════
// COLLECTION / LISTING — the step from editorial souk → product.
// A collection cover header (recedes on scroll) + the faceted product
// grid; facets/sort live in a gentle summoned bottom-sheet tray (the
// Refine pattern). Reuses BZ_COLLECTIONS + BZ_FACETS + ProductCard.
// scenario: null | 'sparse' | 'empty' | 'loading' | 'offline'
// ════════════════════════════════════════════════════════════
const BZ_SORTS = ['Curated order','Recommended','Price: low to high','Price: high to low','New arrivals','Highest rated'];
const MAYA = 'https://i.pravatar.cc/80?img=32';
function bzMatch(p, applied){
  if(!applied.length) return true;
  return applied.some(ch => { const c = ch.toLowerCase(); return c.includes(p.chakra.toLowerCase()) || c.includes(p.intention); });
}

const BZ_LINES = { calm:'Let the nervous system soften. Stones that slow the breath and quiet a racing mind.', protect:'A steady boundary around your energy. Stones that hold the line so you don’t have to.', love:'Open the heart — to others, and to yourself. Stones for tenderness and repair.', ground:'Come back down into the body. Stones that anchor you when you’re scattered.', abundance:'Invite flow and worth. Stones that open you to receiving.', clarity:'Clear the fog. Stones that sharpen focus and let you hear yourself think.' };
const BZ_CK_META = { root:{sanskrit:'Muladhara',element:'Earth',note:'C',heals:'For safety, steadiness, and grounding when the mind races. Dark, dense stones that anchor you back into the body.'}, sacral:{sanskrit:'Svadhisthana',element:'Water',note:'D',heals:'For creativity, pleasure, and emotional flow. Warm stones that loosen what has gone rigid.'}, solar:{sanskrit:'Manipura',element:'Fire',note:'E',heals:'For confidence, will, and personal power. Golden stones that rekindle your inner fire.'}, heart:{sanskrit:'Anahata',element:'Air',note:'F',heals:'For self-love, compassion, grief, and emotional repair. Green and pink stones that open and steady the heart.'}, throat:{sanskrit:'Vishuddha',element:'Ether',note:'G',heals:'For honest expression and finding your voice. Blue stones that clear the channel between feeling and word.'}, thirdeye:{sanskrit:'Ajna',element:'Light',note:'A',heals:'For intuition, insight, and inner sight. Indigo stones that quiet the noise so you can hear yourself.'}, crown:{sanskrit:'Sahasrara',element:'Thought',note:'B',heals:'For clarity, spiritual connection, and stillness above the noise. Violet and clear stones.'} };

function CollectionPage({ context='curated', collectionId='heart', intentionId:intInit='love', chakraId:ckInit='heart', scenario=null, applied:appliedInit=[], sort:sortInit='Curated order', sheet:sheetInit=null }){
  const col = window.BZ_COLLECTIONS.find(c=>c.id===collectionId) || window.BZ_COLLECTIONS[0];
  const [intentionId, setIntentionId] = useBzS(intInit);
  const [chakraId, setChakraId] = useBzS(ckInit);
  const it = window.BZ_INTENTIONS.find(c=>c.id===intentionId) || window.BZ_INTENTIONS[0];
  const ck = window.BZ_CHAKRAS.find(c=>c.id===chakraId) || window.BZ_CHAKRAS[3];
  const [applied, setApplied] = useBzS(appliedInit);
  const [sort, setSort] = useBzS(sortInit);
  const [sheet, setSheet] = useBzS(sheetInit);                      // 'filters' | 'sort'
  const [openF, setOpenF] = useBzS(()=> window.BZ_FACETS.filter(f=>f.open).map(f=>f.id));
  const loading = scenario==='loading', offline = scenario==='offline', sparse = scenario==='sparse';

  const baseTotal = context==='intention' ? 36 : context==='chakra' ? 48 : col.count;
  const accent = context==='intention' ? it.color : context==='chakra' ? ck.color : col.accent;
  const crumbNow = context==='intention' ? it.label : context==='chakra' ? `${ck.name} chakra` : col.title;
  const pool = window.BZ_PRODUCTS;
  const all = [...pool, ...pool].slice(0, Math.min(12, baseTotal));
  const filtered = applied.length ? all.filter(p=>bzMatch(p,applied)) : all;
  const empty = scenario==='empty' || (applied.length>0 && filtered.length===0);
  const shown = sparse ? all.slice(0,3) : filtered;
  const total = sparse ? 3 : (applied.length ? filtered.length : baseTotal);
  const soldoutIdx = scenario===null ? 3 : -1;

  const toggleOpt = opt => setApplied(a => a.includes(opt) ? a.filter(x=>x!==opt) : [...a, opt]);
  const toggleF = id => setOpenF(s => s.includes(id) ? s.filter(x=>x!==id) : [...s, id]);

  if(loading){
    return (
      <div className="bzn"><div className="bzn-ambient" /><BznStatus /><BznHead />
        <div className="bzn-scroll">
          <div style={{padding:'12px 22px 0'}}><div className="bzn-sk-bar" style={{height:228,borderRadius:22}} /></div>
          <div className="bzc-sk-grid">{[0,1,2,3].map(i=><div key={i} className="bzc-sk-card"><div className="bzn-sk-bar img" /><div className="bzn-sk-bar ln" /><div className="bzn-sk-bar ln s" /></div>)}</div>
        </div>
        <BznTabbar />
      </div>
    );
  }

  return (
    <div className="bzn">
      <div className="bzn-ambient" />
      <BznStatus />
      <BznHead />
      <div className="bzn-scroll">
        <div className="bzc-crumb"><a>Bazaar</a><span className="sep">/</span><span className="now">{crumbNow}</span></div>
        {offline && <div className="bzn-offline"><Bz.offline /><span><strong>You’re offline.</strong> Showing this collection from cache — prices and stock refresh when you’re back.</span></div>}

        {/* HEADER — curated cover, or an immersive attune header (intention / chakra) */}
        {context==='intention' ? (
          <>
            <div className="bzc-attune" style={{'--ck': it.color}}>
              <div className="bzc-attune-eye">An intention</div>
              <h1>For <em>{it.label.toLowerCase()}</em></h1>
              <div className="bzc-attune-feel">Tools chosen to bring you {it.label.toLowerCase()}</div>
              <div className="bzc-attune-heals">{BZ_LINES[it.id] || `Stones gathered for ${it.label.toLowerCase()}.`}</div>
              <div className="bzc-attune-chips"><span className="bzc-attune-chip"><strong>36</strong> pieces</span><span className="bzc-attune-chip">Across all categories</span></div>
            </div>
            <div className="bzc-switch">
              <div className="bzc-switch-label">Shift the intention</div>
              <div className="bzc-switch-rail">
                {window.BZ_INTENTIONS.map(c => (
                  <button key={c.id} className={"bzc-switch-item"+(c.id===it.id?' on':'')} style={{'--d': c.color}} onClick={()=>setIntentionId(c.id)}><span className="dot" />{c.label}</button>
                ))}
              </div>
            </div>
          </>
        ) : context==='chakra' ? (
          <>
            <div className="bzc-attune" style={{'--ck': ck.color}}>
              <div className="bzc-attune-eye">{(BZ_CK_META[ck.id]||{}).sanskrit}</div>
              <h1>{ck.name} <em>chakra</em></h1>
              <div className="bzc-attune-feel">The seat of {ck.feel.toLowerCase()}</div>
              <div className="bzc-attune-heals">{(BZ_CK_META[ck.id]||{}).heals}</div>
              <div className="bzc-attune-chips"><span className="bzc-attune-chip"><strong>Element</strong> {(BZ_CK_META[ck.id]||{}).element}</span><span className="bzc-attune-chip"><strong>Note</strong> {(BZ_CK_META[ck.id]||{}).note}</span><span className="bzc-attune-chip"><strong>48</strong> stones</span></div>
            </div>
            <div className="bzc-switch">
              <div className="bzc-switch-label">Glide between energy centres</div>
              <div className="bzc-switch-rail">
                {window.BZ_CHAKRAS.map(c => (
                  <button key={c.id} className={"bzc-switch-item"+(c.id===ck.id?' on':'')} style={{'--d': c.color}} onClick={()=>setChakraId(c.id)}><span className="dot" />{c.name}</button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="bzc-cover" style={{'--ck': col.accent}}>
            <div className="bzc-cover-bg"><img src={col.cover} alt="" /></div>
            <div className="bzc-cover-inner">
              <div className="bzc-cover-eye"><span className="dot" />Curated collection</div>
              <h1>{col.title}</h1>
              <div className="bzc-cover-note">{col.blurb}</div>
              <div className="bzc-cover-by"><img src={MAYA} alt="" /><div><div className="n">Curated by Maya</div><div className="r">Heelar Bazaar</div></div></div>
            </div>
          </div>
        )}

        {/* STICKY REFINE BAR — summoned tray */}
        <div className="bzc-bar">
          <div className="bzc-count"><strong>{total}</strong> {total===1?'piece':'pieces'}{applied.length>0 && <> · <em>filtered</em></>}</div>
          <button className="bzc-refine-btn" onClick={()=>setSheet('sort')}><Bz.sortI />Sort</button>
          <button className="bzc-refine-btn" onClick={()=>setSheet('filters')}><Bz.funnel />Filters{applied.length>0 && <span className="ct">{applied.length}</span>}</button>
        </div>

        {applied.length>0 && (
          <div className="bzc-chips">
            {applied.map(c => <button key={c} className="bzc-chip" onClick={()=>toggleOpt(c)}>{c}<Bz.x /></button>)}
            <button className="bzc-chip-clear" onClick={()=>setApplied([])}>Clear all</button>
          </div>
        )}

        {empty ? (
          <div className="bzc-empty">
            <span className="bzc-empty-star"><Bz.starMark /></span>
            <h3>Nothing matches — yet</h3>
            <p>No pieces in this collection fit those filters right now. Loosen one, and the shelf fills back in.</p>
            <button className="bzc-empty-btn" onClick={()=>setApplied([])}><Bz.rotate />Clear filters</button>
          </div>
        ) : (
          <>
            <div className="bzc-grid">
              {shown.map((p,i) => <ProductCard key={p.id+'-'+i} p={p} soldout={i===soldoutIdx} />)}
            </div>
            {sparse ? (
              <div className="bzc-sparse-note">
                <span className="bzc-sparse-ico"><Bz.leaf /></span>
                <div><div className="bzc-sparse-t">A small, growing collection</div><div className="bzc-sparse-m">Maya keeps this set deliberately tight — only pieces she’d stand behind. More join it slowly, as they’re found.</div></div>
              </div>
            ) : shown.length < total && (
              <div className="bzc-loadmore">
                <div className="bzc-loadmore-count">Showing <strong>{shown.length}</strong> of {total}</div>
                <div className="bzc-loadmore-bar"><div className="bzc-loadmore-fill" style={{width: Math.round(shown.length/total*100)+'%'}} /></div>
                <button className="bzc-loadmore-btn"><Bz.plus />Load more</button>
              </div>
            )}
          </>
        )}
        <div style={{height:24}} />
      </div>
      <BznTabbar />

      {/* FILTERS SHEET */}
      {sheet==='filters' && (
        <div className="bzc-sheet-scrim" onClick={()=>setSheet(null)}>
          <div className="bzc-sheet" onClick={e=>e.stopPropagation()}>
            <div className="bzc-sheet-grip" />
            <div className="bzc-sheet-head"><h3>Refine</h3><button className="bzc-sheet-x" onClick={()=>setSheet(null)}><Bz.x /></button></div>
            <div className="bzc-sheet-body">
              {window.BZ_FACETS.map(f => (
                <div key={f.id} className={"bzc-facet"+(openF.includes(f.id)?' open':'')}>
                  <button className="bzc-facet-head" onClick={()=>toggleF(f.id)}><span className="bzc-facet-label">{f.label}</span><span className="bzc-facet-ico"><Bz.plus /></span></button>
                  {openF.includes(f.id) && (
                    <div className="bzc-facet-opts">
                      {f.options.map(o => (
                        <button key={o} className={"bzc-opt"+(applied.includes(o)?' on':'')} onClick={()=>toggleOpt(o)}>
                          <span className="bzc-check"><Bz.check /></span>{o}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="bzc-sheet-foot">
              <button className="bzc-foot-clear" onClick={()=>setApplied([])}>Clear</button>
              <button className="bzc-foot-apply" onClick={()=>setSheet(null)}>Show {applied.length?filtered.length:baseTotal} pieces</button>
            </div>
          </div>
        </div>
      )}

      {/* SORT SHEET */}
      {sheet==='sort' && (
        <div className="bzc-sheet-scrim" onClick={()=>setSheet(null)}>
          <div className="bzc-sheet" onClick={e=>e.stopPropagation()}>
            <div className="bzc-sheet-grip" />
            <div className="bzc-sheet-head"><h3>Sort</h3><button className="bzc-sheet-x" onClick={()=>setSheet(null)}><Bz.x /></button></div>
            <div className="bzc-sheet-body">
              {BZ_SORTS.map(s => (
                <button key={s} className={"bzc-sort-opt"+(sort===s?' on':'')} onClick={()=>{ setSort(s); setSheet(null); }}>{s}{sort===s && <span className="tick"><Bz.check /></span>}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

window.CollectionPage = CollectionPage;
Object.assign(window, { BznStatus, BznHead, BznTabbar, BzProductCard: ProductCard, BzIcons: Bz });
