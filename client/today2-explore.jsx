/* global React */
// ════════════════════════════════════════════════════════════
// Today · lower-page EXPLORATION — tightening Discover / Find / Bazaar.
// Two directions, rendered beside the current bands on a canvas.
//   A · "Shelves"   — dense horizontal rails that rhyme with Practice
//   B · "Editorial" — feature-led but materially smaller & asymmetric
// Reuses TG_Head + TGI + .tg-* classes from today2-gateways.
// ════════════════════════════════════════════════════════════
const { TG_Head: XHead, TGI: XI } = window;

// a few more practitioners for the Find rail
const X_PRACS = [
  { name:'Aria Thompson', mod:'Yoga & embodiment · Lisbon', tag:'1:1 · from $75', portrait:'https://i.pravatar.cc/300?img=38' },
  { name:'Theo Imoh',     mod:'Men’s circle · Accra',       tag:'Circle · monthly', portrait:'https://i.pravatar.cc/300?img=12' },
  { name:'Priya Sharma',  mod:'Grief & ritual · London',    tag:'1:1 · from $90', portrait:'https://i.pravatar.cc/300?img=47' },
  { name:'Marcus Chen',   mod:'Breathwork · Singapore',     tag:'1:1 · from $60', portrait:'https://i.pravatar.cc/300?img=15' },
];

/* ─────────────── A · SHELVES (dense rails) ─────────────── */
function XA_Discover(){
  const g = window.TD.gateways.discover;
  return (
    <section className="tg-sec xa-sec">
      <XHead eyebrow="Discover" title={<>Ideas from <em>your people</em></>} link="Open the feed" />
      <div className="xa-disc">
        <article className="xa-post">
          <img src={g.post.cover} alt="" /><span className="xa-post-veil" />
          <div className="xa-post-foot">
            <span className="xa-post-by"><img src={g.post.av} alt="" />{g.post.by}</span>
            <p>{g.post.caption}</p>
          </div>
        </article>
        <article className="xa-quote">
          <span className="xa-quote-mark"><XI.spark /></span>
          <p>“{g.quote.text}”</p>
          <span className="xa-quote-by"><img src={g.quote.av} alt="" />{g.quote.by}</span>
        </article>
        <article className="xa-read">
          <img src={g.writing.cover} alt="" />
          <span className="xa-read-eye">{g.writing.read}</span>
          <span className="xa-read-t">{g.writing.title}</span>
          <span className="xa-read-by">{g.writing.by}</span>
        </article>
      </div>
    </section>
  );
}
function XA_Find(){
  return (
    <section className="tg-sec xa-sec">
      <XHead eyebrow="Find" title={<>People to <em>sit with</em></>} link="Browse practitioners" />
      <div className="xa-find">
        {X_PRACS.map((p,i)=>(
          <button key={i} className="xa-prac">
            <span className="xa-prac-img"><img src={p.portrait} alt="" /></span>
            <span className="xa-prac-name">{p.name}</span>
            <span className="xa-prac-mod">{p.mod}</span>
            <span className="xa-prac-tag">{p.tag}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
function XA_Bazaar(){
  const b = window.TD.gateways.bazaar;
  const items = [{ ...b.featured, energy:b.featured.energy, lead:true }, ...b.picks];
  return (
    <section className="tg-sec xa-sec">
      <XHead eyebrow="Bazaar" title={<>An object for <em>where you are</em></>} link="Browse the Bazaar" />
      <div className="xa-baz">
        {items.map((p,i)=>(
          <button key={i} className={"xa-obj"+(p.lead?' lead':'')}>
            <span className="xa-obj-img"><img src={p.cover} alt="" />{p.lead && <span className="xa-obj-ribbon">For your mind</span>}</span>
            <span className="xa-obj-energy" style={{'--c':p.intent||'#0f4e29'}}><span className="xa-obj-dot" />{p.energy}</span>
            <span className="xa-obj-name">{p.name}</span>
            <span className="xa-obj-price">${(p.price).toFixed ? p.price : p.price}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
function XploreShelves(){
  return <div className="tg xa"><XA_Discover /><XA_Find /><XA_Bazaar /></div>;
}

/* ─────────────── B · EDITORIAL (smaller, asymmetric) ─────────────── */
function XB_Discover(){
  const g = window.TD.gateways.discover;
  return (
    <section className="tg-sec xb-sec">
      <XHead eyebrow="Discover" title={<>Ideas from <em>your people</em></>} link="Open the feed" />
      <div className="xb-disc">
        <article className="xb-post">
          <img src={g.post.cover} alt="" /><span className="xb-veil" />
          <div className="xb-post-foot">
            <span className="xb-by"><img src={g.post.av} alt="" /><span><b>{g.post.by}</b><i>{g.post.mod}</i></span></span>
            <p>{g.post.caption}</p>
          </div>
        </article>
        <div className="xb-disc-side">
          <article className="xb-quote"><span className="xb-quote-mark"><XI.spark /></span><p>“{g.quote.text}”</p><span className="xb-quote-by"><img src={g.quote.av} alt="" />{g.quote.by}</span></article>
          <article className="xb-read"><img src={g.writing.cover} alt="" /><span className="xb-read-b"><span className="xb-read-eye">{g.writing.read}</span><span className="xb-read-t">{g.writing.title}</span></span></article>
        </div>
      </div>
    </section>
  );
}
function XB_FindBazaar(){
  const f = X_PRACS[0]; const b = window.TD.gateways.bazaar;
  return (
    <section className="tg-sec xb-sec">
      <div className="xb-fb">
        <div className="xb-fb-col">
          <XHead eyebrow="Find" title={<>Someone to <em>sit with</em></>} link="All practitioners" />
          <article className="xb-prac">
            <span className="xb-prac-img"><img src={f.portrait} alt="" /></span>
            <div className="xb-prac-b">
              <span className="xb-prac-eye">Suggested for you</span>
              <span className="xb-prac-name">{f.name}</span>
              <span className="xb-prac-mod">{f.mod}</span>
              <span className="xb-prac-tag">{f.tag}</span>
            </div>
          </article>
        </div>
        <div className="xb-fb-col">
          <XHead eyebrow="Bazaar" title={<>An object for <em>now</em></>} link="The Bazaar" />
          <article className="xb-obj">
            <span className="xb-obj-img"><img src={b.featured.cover} alt="" /></span>
            <div className="xb-obj-b">
              <span className="xb-obj-energy">{b.featured.energy}</span>
              <span className="xb-obj-name">{b.featured.name}</span>
              <span className="xb-obj-foot"><span className="xb-obj-price">${b.featured.price.toFixed(2)}</span><span className="xb-obj-add">Add</span></span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
function XploreEditorial(){
  return <div className="tg xb"><XB_Discover /><XB_FindBazaar /></div>;
}

Object.assign(window, { XploreShelves, XploreEditorial });
