/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Find · NATIVE (the marketplace front room)
// Intent architecture (locked): Find = intentful BROWSE of the paid
// catalogue (featured hero + curated shelves + grid). Search lives at
// the TOP OF FIND — tapping it / typing enters query-mode; Find's
// filtered state and Search's results converge on the SAME result grid.
// Find is the central tab; also reached from Today's "explore sessions".
// Native: thumb-zone, filter as a bottom SHEET, skeletons, content-over-
// chrome, the five accents, sentence case. Reuses window.FIND_*.
//   mode = browse | filtered | search | searching | empty | loading
// ════════════════════════════════════════════════════════════
const { useState: useFiS, useRef: useFiR, useEffect: useFiE } = React;
const Fi = window.YI || {};
const ACC = { session:'var(--accent-session,#0F4E29)', course:'var(--accent-course,#462E8A)', workshop:'var(--accent-workshop,#A96127)', circle:'var(--accent-circle,#0E7490)', journey:'#A8553F' };
const TYPE_LABEL = { session:'Session', course:'Course', workshop:'Workshop', circle:'Circle', journey:'Journey' };
const FX = {
  search:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  sliders:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h7M15 18h5"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="13" cy="18" r="2"/></svg>,
  star:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l2.6 6.6L21 9.2l-5 4.3 1.6 6.5L12 16.9 6.4 20l1.6-6.5-5-4.3 6.4-.6z"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
};
const RECENT = ['breathwork','grief, gently','sound bath','Mara Okeke'];
window.HERO_VARIANT_DATA = window.HERO_VARIANT_DATA || {
  quoted: { type:'circle', title:'The Stillness', titleAccent:'circle', cover:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=600&fit=crop',
    quote:{ text:'It made my Tuesdays mine again — two years in, still the calmest room I sit in each week.', by:'Asha Mehta', byMeta:'Member · year two', byAvatar:'https://i.pravatar.cc/120?img=37' },
    facts:{ lead:'Every Sunday · 7pm', tail:'14 of 40 members' }, price:22, cta:'Open the room' },
  cohort: { type:'journey', title:'After the noise', titleAccent:'twelve weeks', cover:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=520&fit=crop',
    practitioner:{ name:'Mara Okeke', modality:'Cohort · 12 weeks', portrait:'https://i.pravatar.cc/120?img=44' },
    intro:'A guided arc for women navigating the body and identity shifts of midlife — twelve letters, twelve practices, three private hours.',
    arc:{ totalWeeks:12, startWeekIdx:0, startLabel:'Jun 17', totalLabel:'12 weeks', milestonesIdx:[3,7,11] }, seats:'3 of 8 places', price:1280, priceUnit:'or 3 monthly', cta:'Apply to join' },
};
const SUGGEST = [
  { t:'Sound baths', k:'12 offerings' }, { t:'Grief work', k:'8 offerings' },
  { t:'Morning practices', k:'1:1 sessions' }, { t:'Cohort journeys', k:'starting soon' },
];

// ── the offering card — uses the canonical HCard (consistent across the app) ──
const TYPE_META = { // map a catalogue item → HCard props
  session:  it => ({ meta: it.facts.tail || it.facts.lead }),
  course:   it => ({ meta: it.facts.tail }),
  workshop: it => ({ when: it.facts.date, meta: it.facts.meta }),
  circle:   it => ({ meta: it.facts.lead }),
  journey:  it => ({ meta: it.facts.lead }),
};
function FCard({ it, wide }) {
  const H = window.HCard;
  const extra = (TYPE_META[it.type] || (()=>({})))(it);
  return (
    <span className={"fn-cardwrap"+(wide?' wide':'')}>
      <H
        kind={it.type}
        shape={wide ? 'hero' : 'rail'}
        cover={it.cover}
        title={it.titleAccent ? `${it.title} ${it.titleAccent}` : it.title}
        who={{ name: it.practitioner.name, av: it.practitioner.portrait }}
        price={it.price}
        sub={it.priceSub}
        seats={it.seats}
        status={it.status && /paused|sold|full|closed/i.test(it.status) ? it.status : null}
        {...extra}
      />
    </span>
  );
}

function Pill({ on, children, onClick, accent }) {
  return <button className={"fn-pill"+(on?' on':'')} onClick={onClick} style={on&&accent?{background:accent,borderColor:accent}:null}>{children}</button>;
}

// ── full-width feature heroes (interleaved, break the rail rhythm) ──
function FQuoted() {
  const d = (window.HERO_VARIANT_DATA||{}).quoted; if(!d) return null;
  return (
    <section className="fn-feat fn-feat-quote">
      <div className="fn-fq-quote">
        <span className="fn-fq-mark">“</span>
        <p className="fn-fq-text">{d.quote.text}</p>
        <div className="fn-fq-by">{d.quote.byAvatar && <img src={d.quote.byAvatar} alt="" />}<span><em>{d.quote.by}</em>{d.quote.byMeta && <span className="fn-fq-meta">{d.quote.byMeta}</span>}</span></div>
      </div>
      <button className="fn-fq-off">
        <span className="fn-fq-cov"><img src={d.cover} alt="" /></span>
        <span className="fn-fq-body">
          <span className="fn-fq-type" style={{color:ACC[d.type]}}><span className="fn-tdot" style={{background:ACC[d.type]}} />{TYPE_LABEL[d.type]}</span>
          <span className="fn-fq-t">{d.title}<em> {d.titleAccent}</em></span>
          <span className="fn-fq-facts">{d.facts.lead} · {d.facts.tail}</span>
          <span className="fn-fq-foot"><span className="fn-fq-price">£{d.price}<em>/mo</em></span><span className="fn-fq-cta">{d.cta}<FX.arr style={{width:15,height:15}} /></span></span>
        </span>
      </button>
    </section>
  );
}
function FCohort() {
  const d = (window.HERO_VARIANT_DATA||{}).cohort; if(!d) return null;
  const total = d.arc.totalWeeks, ms = new Set(d.arc.milestonesIdx||[]);
  return (
    <button className="fn-feat fn-feat-cohort">
      <span className="fn-fc-cov"><img src={d.cover} alt="" /><span className="fn-fc-scrim" /><span className="fn-fc-pr"><img src={d.practitioner.portrait} alt="" /><span>{d.practitioner.name}<span className="fn-fc-prmod">{d.practitioner.modality}</span></span></span></span>
      <span className="fn-fc-body">
        <span className="fn-fq-type" style={{color:ACC[d.type]}}><span className="fn-tdot" style={{background:ACC[d.type]}} />{TYPE_LABEL[d.type]}</span>
        <span className="fn-fc-t">{d.title}<em> {d.titleAccent}</em></span>
        <span className="fn-fc-intro">{d.intro}</span>
        <span className="fn-fc-arc">{Array.from({length:total}).map((_,i)=><span key={i} className={"fn-fc-wk"+(i===d.arc.startWeekIdx?' start':ms.has(i)?' major':'')} />)}</span>
        <span className="fn-fc-meta"><strong>{d.arc.totalLabel}</strong> · starts {d.arc.startLabel} · {d.seats}</span>
        <span className="fn-fc-foot"><span className="fn-fq-price">£{d.price}<em> · {d.priceUnit}</em></span><span className="fn-fq-cta dark">{d.cta}<FX.arr style={{width:15,height:15}} /></span></span>
      </span>
    </button>
  );
}

function FindApp({ mode='browse', coldStart=false, onBack, inShell=false }) {
  const [view, setView] = useFiS(mode);          // browse | filtered | search | searching | empty | loading
  const [type, setType] = useFiS('all');
  const [pillar, setPillar] = useFiS('all');
  const [sort, setSort] = useFiS('recommended');
  const [sheet, setSheet] = useFiS(false);
  const [q, setQ] = useFiS(mode==='search'||mode==='searching'||mode==='empty' ? (mode==='empty'?'crystal healing in person tomorrow':'sound') : '');
  const cat = window.FIND_CATALOG, shelves = window.FIND_SHELVES, hero = window.FIND_HERO;

  // result set for filtered/search
  let results = cat.filter(it => (type==='all'||it.type===type) && (pillar==='all'||it.pillar===pillar));
  if (view==='search' && q) results = cat.filter(it => (it.title+' '+(it.titleAccent||'')+' '+it.practitioner.name+' '+it.modality).toLowerCase().includes(q.toLowerCase()));
  if (sort==='soonest') results=[...results].sort((a,b)=>b.soonScore-a.soonScore);
  if (sort==='rating') results=[...results].sort((a,b)=>parseFloat(b.rating)-parseFloat(a.rating));
  if (sort==='price-low') results=[...results].sort((a,b)=>a.price-b.price);
  const isResults = view==='filtered' || view==='search' || view==='empty';
  const offline = view==='offline', sparse = view==='sparse';
  const isBrowse = view==='browse' || offline || sparse;
  const activeFilters = (type!=='all'?1:0)+(pillar!=='all'?1:0);

  if (view==='loading') return (
    <div className={"fn-host"+(inShell?' fn-inshell':'')}>
      <div className="fn-searchbar"><span className="fn-sk" style={{height:46,borderRadius:100,flex:1}} /></div>
      <div className="fn-scroll"><div className="fn-sk" style={{height:230,borderRadius:22,margin:'4px 0 22px'}} /><div className="fn-sk" style={{height:13,width:'40%',marginBottom:14}} /><div className="fn-hrail">{[0,1,2].map(i=><div key={i} className="fn-sk" style={{height:250,borderRadius:18,minWidth:172}} />)}</div></div>
    </div>
  );

  return (
    <div className={"fn-host"+(inShell?' fn-inshell':'')}>
      {/* search lives at the TOP OF FIND */}
      <div className="fn-topbar">
        {!isResults && view!=='searching' && <div className="fn-title"><span className="fn-title-eye"><span className="fn-tdot" style={{background:'var(--green-400,#6bbf8f)'}} />{coldStart?'Welcome — where to begin':'Everything on Heelar'}</span><h1 className="fn-title-h">{coldStart?<>A place to <em>start</em></>:'Find'}</h1></div>}
        <div className="fn-searchbar">
        {isResults || view==='searching' ? <button className="fn-sb-back" onClick={()=>{ setView('browse'); setQ(''); }}><FX.back /></button> : null}
        <div className={"fn-sb-field"+((view==='search'||view==='searching'||view==='empty')?' typing':'')} onClick={()=>{ if(view==='browse') setView('searching'); }}>
          <FX.search style={{width:18,height:18,color:'var(--sand-500)'}} />
          {view==='searching'
            ? <input className="fn-sb-input" autoFocus placeholder="Search offerings, people, modalities" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') setView(q?'search':'browse'); }} />
            : <span className={"fn-sb-ph"+(q?' val':'')}>{q || 'Search the marketplace'}</span>}
          {(q && (view==='search'||view==='searching'||view==='empty')) ? <button className="fn-sb-clear" onClick={(e)=>{e.stopPropagation();setQ('');setView('searching');}}><FX.x style={{width:15,height:15}} /></button> : null}
        </div>
        {!isResults && view!=='searching' && <button className="fn-sb-filter" onClick={()=>setSheet(true)}><FX.sliders />{activeFilters>0 && <span className="fn-sb-badge">{activeFilters}</span>}</button>}
        </div>
      </div>

      <div className="fn-scroll">
        {/* ── SEARCHING (intent entry) ── */}
        {view==='searching' && (
          <div className="fn-searching">
            <div className="fn-sg-l">Recent</div>
            <div className="fn-recents">{RECENT.map(r=><button key={r} className="fn-recent" onClick={()=>{setQ(r);setView('search');}}><FX.clock style={{width:15,height:15,color:'var(--sand-400)'}} />{r}</button>)}</div>
            <div className="fn-sg-l">Try</div>
            <div className="fn-suggests">{SUGGEST.map(s=><button key={s.t} className="fn-suggest" onClick={()=>{setQ(s.t);setView('search');}}><span className="fn-suggest-t">{s.t}</span><span className="fn-suggest-k">{s.k}</span></button>)}</div>
          </div>
        )}

        {/* ── BROWSE (the front room) ── */}
        {isBrowse && (<>
          {offline && <div className="fn-offline"><FX.clock style={{width:15,height:15}} />You’re offline — showing the catalogue you’ve seen before. Booking returns when you’re back.</div>}
          <button className="fn-hero">
            <img src={hero.cover} alt="" /><span className="fn-hero-scrim" />
            <span className="fn-hero-eye" style={{color:'#fff'}}><span className="fn-tdot" style={{background:'#fff'}} />Featured this week</span>
            <span className="fn-hero-body">
              <span className="fn-hero-flag">{hero.status}</span>
              <span className="fn-hero-t">{hero.title} <em>{hero.titleAccent}</em></span>
              <span className="fn-hero-pr"><img src={hero.practitioner.portrait} alt="" />with {hero.practitioner.name} · {hero.facts.lead}</span>
              <span className="fn-hero-cta">{hero.cta} · £{hero.price}<FX.arr style={{width:16,height:16}} /></span>
            </span>
          </button>

          {/* quick type chips — browse-with-intent */}
          <div className="fn-chips">{window.FIND_TYPES.map(t=><Pill key={t.id} on={type===t.id} onClick={()=>{ setType(t.id); if(t.id!=='all') setView('filtered'); }}>{t.label}</Pill>)}</div>

          {(sparse ? shelves.slice(0,1) : shelves).map((sh,si)=>(
            <React.Fragment key={sh.id}>
              <section className="fn-shelf">
                <div className="fn-shelf-head"><div><div className="fn-shelf-eye">{coldStart && si===0 ? 'Loved across Heelar' : sh.eyebrow}</div><div className="fn-shelf-t">{coldStart && si===0 ? <>Where most people <em>begin</em></> : sh.title}</div></div><button className="fn-shelf-all" onClick={()=>setView('filtered')}>See all<FX.arr style={{width:14,height:14}} /></button></div>
                <div className="fn-hrail">{sh.ids.map(id=>{ const it=window.FIND_byId(id); return it?<div key={id} className="fn-rail-item"><FCard it={it} /></div>:null; })}</div>
              </section>
              {/* interleaved feature hero — a member voice (trust work personalization can't do) */}
              {si===0 && !sparse && <FQuoted />}
            </React.Fragment>
          ))}

          {/* practitioner spotlight — paid browsing is trust-led */}
          <section className="fn-shelf">
            <div className="fn-shelf-head"><div><div className="fn-shelf-eye">People you could sit with</div><div className="fn-shelf-t">{coldStart ? <>Practitioners <em>taking new clients</em></> : <>Guides for your <em>Mind season</em></>}</div></div></div>
            <div className="fn-hrail">{window.FIND_PRACTITIONERS.slice(0,5).map(p=>(
              <button key={p.id} className="fn-prac"><span className="fn-prac-cov"><img src={p.portrait} alt="" /><span className="fn-prac-scrim" /><span className="fn-prac-name">{p.name}</span><span className="fn-prac-loc">{p.location}</span></span><span className="fn-prac-foot"><span className="fn-prac-mod">{p.mods[0]}</span><span className="fn-prac-from">from £{p.fromPrice}</span></span></button>
            ))}</div>
          </section>

          {/* interleaved feature hero — a standout cohort journey given an editorial moment */}
          {!sparse && <FCohort />}

          {/* the full catalogue grid sits beneath the shelves (default browse) */}
          <section className="fn-shelf">
            <div className="fn-shelf-head"><div><div className="fn-shelf-eye">{sparse?'Newly opened':'The full catalogue'}</div><div className="fn-shelf-t">{sparse?<>A small, <em>tended</em> beginning</>:<>Everything, <em>in one place</em></>}</div></div></div>
            {sparse && <p className="fn-sparse-note">Heelar is young in your area — these are the offerings open right now. More arrive as practitioners join; tell us what you’re looking for and we’ll let you know.</p>}
            <div className="fn-grid">{(sparse?cat.slice(0,4):cat).map(it=><FCard key={it.id} it={it} wide />)}</div>
          </section>
          <div className="fn-pad" />
        </>)}

        {/* ── RESULTS (filtered ∪ search converge here) ── */}
        {isResults && (<>
          <div className="fn-res-head">
            <div className="fn-res-count">{view==='empty'?'No matches':`${results.length} ${results.length===1?'offering':'offerings'}`}{view==='search'&&q?<span className="fn-res-q"> for “{q}”</span>:''}</div>
            <button className="fn-res-sort" onClick={()=>setSheet(true)}><FX.sliders style={{width:15,height:15}} />Refine{activeFilters>0?` · ${activeFilters}`:''}</button>
          </div>
          {activeFilters>0 && <div className="fn-active">{type!=='all'&&<span className="fn-active-pill" style={{color:ACC[type]||'var(--royale-green)'}}>{TYPE_LABEL[type]}<button onClick={()=>setType('all')}><FX.x style={{width:12,height:12}} /></button></span>}{pillar!=='all'&&<span className="fn-active-pill">{window.FIND_PILLARS.find(p=>p.id===pillar)?.label}<button onClick={()=>setPillar('all')}><FX.x style={{width:12,height:12}} /></button></span>}</div>}
          {view==='empty' ? (
            <div className="fn-empty">
              <span className="fn-empty-ico"><FX.search style={{width:26,height:26}} /></span>
              <h3>Nothing matched <em>that, yet</em></h3>
              <p>Heelar is small and tended — not everything exists here. Try a broader word, or let us widen the search.</p>
              <button className="fn-empty-cta" onClick={()=>{setQ('sound');setView('search');}}>Widen the search<FX.arr style={{width:15,height:15}} /></button>
              <div className="fn-empty-alt">Or — <button className="fn-empty-link">notify me when something fits</button></div>
            </div>
          ) : (
            <div className="fn-grid">{results.map(it=><FCard key={it.id} it={it} wide />)}</div>
          )}
          <div className="fn-pad" />
        </>)}
      </div>

      {/* filter / refine bottom sheet */}
      {sheet && (
        <div className="fn-sheet-ov" onClick={()=>setSheet(false)}>
          <div className="fn-sheet-scrim" />
          <div className="fn-sheet" onClick={e=>e.stopPropagation()}>
            <div className="fn-sheet-grip"><span /></div>
            <div className="fn-sheet-head"><div className="fn-sheet-title">Refine</div><button className="fn-sheet-x" onClick={()=>setSheet(false)}><FX.x style={{width:18,height:18}} /></button></div>
            <div className="fn-sheet-body">
              <div className="fn-sheet-l">Type</div>
              <div className="fn-sheet-pills">{window.FIND_TYPES.map(t=><Pill key={t.id} on={type===t.id} accent={t.id!=='all'?ACC[t.id]:null} onClick={()=>setType(t.id)}>{t.label}</Pill>)}</div>
              <div className="fn-sheet-l">Pillar</div>
              <div className="fn-sheet-pills">{window.FIND_PILLARS.map(p=><Pill key={p.id} on={pillar===p.id} accent={p.id!=='all'?p.color:null} onClick={()=>setPillar(p.id)}>{p.label}</Pill>)}</div>
              <div className="fn-sheet-l">Sort by</div>
              <div className="fn-sheet-sorts">{window.FIND_SORTS.map(s=><button key={s.id} className={"fn-sort-row"+(sort===s.id?' on':'')} onClick={()=>setSort(s.id)}>{s.label}{sort===s.id && <FX.check style={{width:17,height:17}} />}</button>)}</div>
            </div>
            <div className="fn-sheet-foot"><button className="fn-sheet-clear" onClick={()=>{setType('all');setPillar('all');setSort('recommended');}}>Clear</button><button className="fn-sheet-apply" onClick={()=>{setSheet(false); if(view==='browse') setView('filtered');}}>Show {results.length} offerings</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
window.FindApp = FindApp;
