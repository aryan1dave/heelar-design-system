/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Bazaar PDP (apothecary) · NATIVE translation of
// client/pdp-page.jsx. Product-forward: native swipe gallery + buy
// box, accordion, gem-colour metaphysical detail, ethical sourcing,
// reviews, similar. The Add-to-cart CTA sticks in the thumb zone.
// Reuses window.PDP / PDP_SIMILAR / BZ_CHAKRAS + the shared bazaar
// status/head/tabbar/product-card. No dark patterns: gentle low-stock,
// honest sold-out, clear 14-day returns.
// scenario: null | 'low' | 'sold' | 'loading' | 'offline'
// ════════════════════════════════════════════════════════════
const { useState: usePdpS } = React;
const Di = window.BzIcons;
const PdpStatus = window.BznStatus, PdpHead = window.BznHead, PdpTab = window.BznTabbar;
const BzCard = window.BzProductCard;

const Pi = {
  truck:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>,
  minus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M5 12h14"/></svg>,
  gem:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 3h12l4 6-10 12L2 9z" opacity="0.92"/><path d="M2 9h20M8 3 6 9l6 12M16 3l2 6-6 12" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" fill="none"/></svg>,
  leaf:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 8-4 13-9 14-2 .4-4-.5-5-2"/><path d="M9 17c2-4 5-6 8-7"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  pick:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 21l9-9M5 5c4 0 9 3 11 7M19 5c-4 0-9 3-11 7"/></svg>,
  rotate:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>,
};
const PD_TRUST = { leaf:Pi.leaf, shield:Pi.shield, pick:Pi.pick };
const PD_CHAIN = { pick:Pi.pick, gem:Pi.gem, star:Di.starMark };

const PdpStars = ({ n=5 }) => <span className="pdp-stars">{Array.from({length:5}).map((_,i)=><Di.star key={i} style={{opacity:i<n?1:0.25}} />)}</span>;
function Gem({ color, label }){ return <span className="pdp-gem" style={{'--g':color}}><span className="pdp-gem-ico"><Pi.gem /></span>{label}</span>; }

function PdpView({ scenario=null }){
  const d = window.PDP;
  const [g, setG] = usePdpS(0);
  const [size, setSize] = usePdpS(d.sizes[0].id);
  const [qty, setQty] = usePdpS(1);
  const [acc, setAcc] = usePdpS('details');
  const [saved, setSaved] = usePdpS(false);
  const [added, setAdded] = usePdpS(false);
  const loading = scenario==='loading', offline = scenario==='offline';
  const sold = scenario==='sold', low = scenario==='low';
  const PURPLE='var(--accent-course)', TEAL='var(--accent-circle)';
  const chakraMap = {}; (window.BZ_CHAKRAS||[]).forEach(c=>chakraMap[c.id]=c);

  const addToCart = () => { if(sold) return; setAdded(true); setTimeout(()=>setAdded(false), 2600); };

  if(loading){
    return (
      <div className="bzn"><div className="bzn-ambient" /><PdpStatus />
        <div className="bzn-scroll">
          <div className="pdp-sk-hero pdp-sk-bar" />
          <div className="pdp-sk-buy"><div className="pdp-sk-bar ln s" /><div className="pdp-sk-bar ln t" /><div className="pdp-sk-bar ln" /><div className="pdp-sk-bar ln" style={{width:'80%'}} /><div className="pdp-sk-bar ln cta" /></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bzn">
      <div className="bzn-ambient" />
      <PdpStatus />
      <div className="bzn-scroll">
        {/* GALLERY — full-bleed, floating back/cart/save (content over chrome) */}
        <div className={"pdp-gallery"+(sold?' soldout':'')}>
          <button className="pdp-fab back" aria-label="Back"><Di.back /></button>
          <div className="pdp-fab-row">
            <button className="pdp-fab" aria-label="Cart"><Di.cart /><span className="ct">2</span></button>
            <button className={"pdp-fab"+(saved?' on':'')} onClick={()=>setSaved(s=>!s)} aria-label="Save"><Di.heart /></button>
          </div>
          <div className="pdp-swipe" onScroll={e=>{ const i=Math.round(e.target.scrollLeft/e.target.clientWidth); if(i!==g) setG(i); }}>
            {d.gallery.map((src,i)=><div className="pdp-slide" key={i}><img src={src} alt="" /></div>)}
          </div>
          {low && <span className="pdp-gallery-tag low">Only a few left</span>}
          {sold && <span className="pdp-gallery-tag sold">Sold out</span>}
          <div className="pdp-dots">{d.gallery.map((_,i)=><span key={i} className={"pdp-dot"+(i===g?' on':'')} />)}</div>
        </div>
        <div className="pdp-thumbs">
          {d.gallery.map((src,i)=><button key={i} className={"pdp-thumb"+(i===g?' on':'')} onClick={()=>setG(i)}><img src={src} alt="" /></button>)}
        </div>
        {offline && <div className="pdp-offline"><Di.offline /><span><strong>You’re offline.</strong> You can browse this piece from cache — checkout needs a connection, so Add to cart waits until you’re back.</span></div>}

        {/* BUY BOX */}
        <div className="pdp-buy">
          <div className="pdp-rating"><PdpStars n={5} /><span className="pdp-rating-link">{d.reviewCount} reviews</span></div>
          <h1 className="pdp-title">{d.name}</h1>
          <div className="pdp-energy">{d.energy}</div>
          <div className="pdp-price"><span className="amt">${d.price.toFixed(2)}</span><span className="unit">/ {d.priceUnit}</span></div>
          {sold ? <div className="pdp-stocknote sold"><span className="d" />Out of stock — we’ll restock from our sourcing partner</div>
            : low ? <div className="pdp-stocknote"><span className="d" />Low stock — a small batch left from this mine</div>
            : <div className="pdp-eta"><Pi.truck />Order now to get it <strong>{d.deliveryEta}</strong></div>}

          <div className="pdp-sizelbl">Select size</div>
          <div className="pdp-sizes">
            {d.sizes.map(s=><button key={s.id} className={"pdp-size"+(size===s.id?' on':'')} onClick={()=>setSize(s.id)} disabled={sold}><span className="l">{s.label}</span><span className="s">{s.sub}</span></button>)}
          </div>

          <div className="pdp-cartrow">
            <div className="pdp-qty">
              <button onClick={()=>setQty(q=>Math.max(1,q-1))} disabled={sold||qty<=1}><Pi.minus /></button>
              <span>{qty}</span>
              <button onClick={()=>setQty(q=>q+1)} disabled={sold}><Di.plus /></button>
            </div>
            {sold ? <button className="pdp-addcart sold"><Pi.rotate />Notify me</button>
              : <button className="pdp-addcart" onClick={addToCart}><Di.cart />Add to cart</button>}
          </div>

          <div className="pdp-acc">
            {d.accordions.map(a=>(
              <div key={a.id} className={"pdp-acc-item"+(acc===a.id?' open':'')}>
                <button className="pdp-acc-head" onClick={()=>setAcc(acc===a.id?null:a.id)}><span className="pdp-acc-ico"><Di.plus /></span><span className="pdp-acc-title">{a.title}</span></button>
                {acc===a.id && <div className="pdp-acc-body">{a.body}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* INSPIRED + METAPHYSICAL */}
        <div className="pdp-section">
          <div className="pdp-inspired"><div className="pi-eye">Inspired connection</div><p>{d.inspired}</p></div>
          <div className="pdp-meta">
            <div className="pdp-meta-head">Metaphysical details</div>
            <div className="pdp-tags">{d.healingTags.map(t=><span key={t} className="pdp-tag">{t}</span>)}</div>
            <div className="pdp-meta-groups">
              <div className="pdp-meta-group"><div className="pdp-meta-label">Chakras</div><div className="pdp-gems">{d.chakras.map(id=>{ const c=chakraMap[id]; return c?<Gem key={id} color={c.color} label={c.name} />:null; })}</div></div>
              <div className="pdp-meta-group"><div className="pdp-meta-label">Element</div><div className="pdp-gems"><Gem color={TEAL} label={d.element} /></div></div>
              <div className="pdp-meta-group"><div className="pdp-meta-label">Western Zodiac</div><div className="pdp-gems">{d.westernZodiac.map(z=><Gem key={z} color={PURPLE} label={z} />)}</div></div>
              <div className="pdp-meta-group"><div className="pdp-meta-label">Chinese Zodiac</div><div className="pdp-gems"><Gem color={PURPLE} label={d.chineseZodiac} /></div></div>
              <div className="pdp-meta-group"><div className="pdp-meta-label">Numerology</div><div className="pdp-gems">{d.numerology.map(z=><Gem key={z} color={PURPLE} label={z} />)}</div></div>
            </div>
          </div>
          <div className="pdp-quote">
            <span className="pdp-quote-mark">&ldquo;</span>
            <div className="pdp-quote-body"><div className="pqb-text">{d.reviews[0].text}</div><div className="pqb-by"><strong>{d.reviews[0].name}</strong> · {d.reviews[0].place} · verified owner</div></div>
          </div>
        </div>

        {/* PRODUCT DETAILS */}
        <div className="pdp-section pdp-details"><div className="pdp-eyebrow">Product details</div><p>{d.productDetails}</p></div>

        {/* ETHICAL SOURCING */}
        <div className="pdp-section">
          <div className="pdp-eth-intro"><h2>This crystal is <em>ethically sourced</em></h2><p>We developed 9 guidelines to ensure your crystals are consciously sourced — protecting both the earth and the people who mine and shape them.</p></div>
          <div className="pdp-eth-card">
            <div className="pec-title">Ethically sourced {d.name} from {d.origin.country}</div>
            <p>This gem has passed the following ethical standards to protect the environment and workers.</p>
            <div className="pdp-eth-badges">{d.ethicalBadges.map((b,i)=>{ const I=PD_TRUST[b.icon]; return <span key={i} className="pdp-eth-badge"><I />{b.label}</span>; })}</div>
          </div>
          <div className="pdp-stats">{d.stats.map((s,i)=><div key={i} className="pdp-stat"><div className="pdp-stat-n">{s.n}</div><div className="pdp-stat-l">{s.label}</div></div>)}</div>
          <div className="pdp-supply-head"><h3>Ethical sourcing requires transparency</h3><div className="psh-sub">Supply chain for Tumbled {d.name}</div></div>
          <div className="pdp-chain">
            {d.supplyChain.map((step,i)=>{ const I=PD_CHAIN[step.icon]; return (
              <div key={step.id} className="pdp-chain-step"><div className="pdp-chain-ico"><I /><span className="pdp-chain-num">{i+1}</span></div><div><h4>{step.label}</h4><p>{step.note}</p></div></div>
            ); })}
          </div>
        </div>

        {/* LEARN */}
        <div className="pdp-section">
          <div className="pdp-learn">
            <div className="pdp-learn-img"><img src={d.article.cover} alt="" /></div>
            <div className="pdp-learn-body">
              <div className="pdp-learn-eye">Learn about crystals</div>
              <h3>{d.article.title}</h3>
              <div className="pdp-learn-meta">{d.article.meta}</div>
              <p>{d.article.excerpt}</p>
              <a className="pdp-learn-link">Read more<Di.arrR /></a>
            </div>
          </div>
        </div>

        {/* REVIEWS */}
        <div className="pdp-section">
          <div className="pdp-reviews-head">
            <div className="pdp-rev-score"><div className="prs-n">{d.rating}</div><div className="prs-stars"><PdpStars n={5} /></div><div className="prs-count">{d.reviewCount} reviews</div></div>
            <div className="pdp-rev-bars">{d.ratingBreakdown.map(b=><div key={b.s} className="pdp-rev-bar"><span className="prb-label">{b.s} star</span><span className="prb-track"><span className="prb-fill" style={{width:b.pct+'%'}} /></span><span className="prb-pct">{b.pct}%</span></div>)}</div>
          </div>
          <div className="pdp-rev-list">
            {d.reviews.map((r,i)=>(
              <div key={i} className="pdp-rev">
                <div className="pdp-rev-top">
                  <div><div className="pdp-rev-who">{r.name} <span className="prw-place">· {r.place}</span></div>{r.verified && <div className="pdp-rev-verified"><Di.check />Verified owner</div>}</div>
                  <span className="pdp-rev-stars"><PdpStars n={r.stars} /></span>
                </div>
                <div className="pdp-rev-text">{r.text}</div>
                <div className="pdp-rev-date">{r.date}</div>
              </div>
            ))}
          </div>
          <div className="pdp-rev-all"><button>Read all {d.reviewCount} reviews</button></div>
        </div>

        {/* SIMILAR */}
        <div className="pdp-section">
          <div style={{marginBottom:18}}><div className="bzn-eyebrow">You might also feel drawn to</div><div className="bzn-sec-title">Similar <em>gems</em></div></div>
          <div className="pdp-similar-grid">{window.PDP_SIMILAR.map(p=><BzCard key={p.id} p={p} />)}</div>
        </div>

        <div style={{height:20}} />
      </div>

      {/* gentle add-to-cart confirm */}
      {added && (
        <div className="pdp-toast">
          <span className="pdp-toast-ico"><Di.check /></span>
          <span className="pdp-toast-t"><strong>{qty} {d.name}</strong> added to your cart</span>
          <button className="pdp-toast-go">View cart</button>
        </div>
      )}

      {/* STICKY BUY BAR — primary action in the thumb zone */}
      <div className="pdp-stickybuy">
        <div className="psb-info"><span className="psb-price">${(d.price*qty).toFixed(2)}</span><span className="psb-unit">{qty>1?`${qty} stones`:d.priceUnit}</span></div>
        {sold ? <button className="psb-cta sold"><Pi.rotate />Notify me when back</button>
          : offline ? <button className="psb-cta sold"><Di.cart />Add when back online</button>
          : <button className={"psb-cta"+(added?' added':'')} onClick={addToCart}>{added ? <><Di.check />Added</> : <><Di.cart />Add to cart</>}</button>}
      </div>
    </div>
  );
}

window.PdpView = PdpView;
