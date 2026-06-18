/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Search RESULTS (Phase 4) · the committed-search surface
// where the booking funnel begins. Grouped by kind by default
// (Practitioners first — the human is the win), FLAT when filtered
// to a type (categories become noise). Persistent bar + Refine with
// a live count. Never a dead result, never empty.
//   state: grouped | flat | sort | loading | zero | fzero | offline
// ════════════════════════════════════════════════════════════
const { useState: useRS } = React;
const RCard = window.HCard;

const RIco = {
  search:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6L6 18"/></svg>,
  refine:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 6h16M7 12h10M10 18h4"/></svg>,
  sort:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 4v16M7 4l-3 3M7 4l3 3M17 20V4M17 20l-3-3M17 20l3-3"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--sand-150,#f4f0e9)"/></svg>,
};

const R_PRACS = [
  { name:'Priya Sharma', mod:'Grief & ritual · London', av:'https://i.pravatar.cc/120?img=47', tag:'1:1 · from £70' },
  { name:'Theo Imoh', mod:'Men’s grief circles · online', av:'https://i.pravatar.cc/120?img=68', tag:'circle · £22/mo' },
  { name:'Luna Morales', mod:'Sound & somatic · Lisbon', av:'https://i.pravatar.cc/120?img=25', tag:'1:1 · from £90' },
];
function RPrac({ p }) {
  return (
    <button className="srch-prac">
      <img className="srch-prac-av" src={p.av} alt="" />
      <span className="srch-prac-mid"><span className="srch-prac-name">{p.name}</span><span className="srch-prac-mod">{p.mod}</span></span>
      {p.tag && <span className="srch-prac-tag">{p.tag}</span>}
      <span className="srch-prac-arr"><RIco.arr /></span>
    </button>
  );
}

// flat-list session rows (the precise, filtered view)
const R_SESSIONS = [
  { title:'Sitting with grief', who:{name:'Priya Sharma', av:'https://i.pravatar.cc/80?img=47'}, meta:'60 min · online', price:70, cover:'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=300&h=300&fit=crop' },
  { title:'Somatic grief work', who:{name:'Luna Morales', av:'https://i.pravatar.cc/80?img=25'}, meta:'75 min · online', price:85, cover:'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop' },
  { title:'Breath through loss', who:{name:'Marcus Chen', av:'https://i.pravatar.cc/80?img=13'}, meta:'45 min · online', price:60, cover:'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=300&h=300&fit=crop', status:'Fully booked' },
  { title:'A taster: grounding', who:{name:'Aria Thompson', av:'https://i.pravatar.cc/80?img=38'}, meta:'20 min · online', free:true, cover:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=300&h=300&fit=crop' },
];

function SearchResults({ state='grouped', onClose }) {
  const [sortOpen, setSortOpen] = useRS(false);
  const flat = state === 'flat' || state === 'sort';
  const query = (state==='zero') ? 'grei' : 'grief';
  const count = flat ? 38 : 142;

  return (
    <div className="srch srch-res">
      {/* persistent: editable query + refine + live count */}
      <div className="srch-bar">
        <button className="srch-back" onClick={onClose} aria-label="Back"><RIco.back /></button>
        <div className="srch-field"><RIco.search /><input defaultValue={query} placeholder="Search…" /><button className="srch-clear" aria-label="Clear"><RIco.x /></button></div>
      </div>

      {/* active filters (flat) or refine bar (grouped) */}
      <div className="srch-resbar">
        <button className="srch-refine"><RIco.refine />Refine<span className="srch-refine-n">{count} results</span></button>
        {flat && <button className="srch-sortbtn" onClick={()=>setSortOpen(s=>!s)}><RIco.sort />Relevance</button>}
      </div>
      {flat && (
        <div className="srch-activef">
          <span className="srch-fchip on">Sessions<RIco.x /></span>
          <span className="srch-fchip on">Online<RIco.x /></span>
          <span className="srch-fchip on">Under £50<RIco.x /></span>
          <button className="srch-clearall">Clear</button>
        </div>
      )}

      <div className="srch-scroll">
        {state === 'offline' && <div className="srch-offline"><span className="srch-off-dot" />Offline — showing saved &amp; cached results only.</div>}

        {/* ─── LOADING ─── */}
        {state === 'loading' && (
          <div className="srch-results">
            <div className="srch-grp-h">Practitioners</div>
            {[0,1,2].map(i=><div key={i} className="srch-skel-prac"><span className="ss-av" /><span className="ss-lines"><span/><span/></span></div>)}
            <div className="srch-grp-h">Sessions</div>
            <div className="srch-skel-rail">{[0,1].map(i=><span key={i} className="ss-card" />)}</div>
          </div>
        )}

        {/* ─── GROUPED (broad query) — practitioners first ─── */}
        {(state === 'grouped' || state === 'offline') && (
          <div className="srch-results">
            <div className="srch-grp-h"><span className="sgh-dot" />Practitioners <em>· the people for this</em><button className="srch-seeall">All 24<RIco.arr /></button></div>
            <div className="srch-praclist">{R_PRACS.map((p,i)=><RPrac key={i} p={p} />)}</div>

            <div className="srch-grp-h">Sessions<button className="srch-seeall">All 38<RIco.arr /></button></div>
            <div className="srch-rail">
              <RCard kind="session" cover={R_SESSIONS[0].cover} title="Sitting with grief" meta="60 min · online" price={70} who={R_SESSIONS[0].who} />
              <RCard kind="session" cover={R_SESSIONS[1].cover} title="Somatic grief work" meta="75 min · online" price={85} who={R_SESSIONS[1].who} />
              <RCard kind="session" cover={R_SESSIONS[2].cover} title="Breath through loss" meta="45 min · online" status="Fully booked" who={R_SESSIONS[2].who} />
            </div>

            <div className="srch-grp-h">Courses &amp; journeys<button className="srch-seeall">All 21<RIco.arr /></button></div>
            <div className="srch-rail">
              <RCard kind="course" cover="https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=400&fit=crop" title="Tending loss" weeks={6} lessons={18} who={{name:'James Okafor', av:'https://i.pravatar.cc/80?img=12'}} />
              <RCard kind="journey" cover="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=480&h=600&fit=crop" title="After the Noise" weeks={12} who={{name:'Mara Lindqvist', av:'https://i.pravatar.cc/80?img=31'}} />
            </div>

            <div className="srch-grp-h">Circles &amp; workshops<button className="srch-seeall">All 9<RIco.arr /></button></div>
            <div className="srch-rail">
              <RCard kind="circle" cover="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=450&fit=crop" title="A grief circle" meta="monthly" price={22} sub status="Paused by Theo" who={{name:'Theo Imoh', av:'https://i.pravatar.cc/80?img=68'}} />
              <RCard kind="workshop" cover="https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=600&h=400&fit=crop" title="Holding loss together" when="Sat 21 Jun" price={34} who={{name:'Imogen Bell', av:'https://i.pravatar.cc/80?img=47'}} />
            </div>
          </div>
        )}

        {/* ─── FLAT (filtered to one type) — clean single-type list ─── */}
        {flat && (
          <div className="srch-flat">
            {sortOpen && (
              <div className="srch-sortmenu">
                {['Relevance','Soonest available','Price — low to high','Price — high to low'].map((o,i)=>(
                  <button key={i} className={"srch-sortopt"+(i===0?' on':'')}>{o}{i===0 && <RIco.star />}</button>
                ))}
              </div>
            )}
            {R_SESSIONS.map((s,i)=>(
              <button key={i} className={"srch-flatrow"+(s.status?' held':'')}>
                <span className="srch-flat-cover"><img src={s.cover} alt="" />{s.status && <span className="srch-flat-status">{s.status}</span>}</span>
                <span className="srch-flat-mid">
                  <span className="srch-flat-eye"><span className="srch-flat-dot" />Session{s.free?' · taster':''}</span>
                  <span className="srch-flat-t">{s.title}</span>
                  <span className="srch-flat-who"><img src={s.who.av} alt="" />{s.who.name} · {s.meta}</span>
                </span>
                <span className="srch-flat-price">{s.free ? <em>Free</em> : `£${s.price}`}</span>
              </button>
            ))}
            <button className="srch-loadmore">Show more sessions</button>
          </div>
        )}

        {/* ─── ZERO ─── */}
        {state === 'zero' && (
          <div className="srch-zero">
            <span className="srch-zero-mark"><RIco.star /></span>
            <h2 className="srch-zero-h">No exact match for “{query}” — here’s what’s close</h2>
            <p className="srch-zero-s">We caught a near-miss. These felt right for what you might mean.</p>
            <div className="srch-praclist" style={{marginTop:'8px'}}>{R_PRACS.slice(0,2).map((p,i)=><RPrac key={i} p={p} />)}</div>
            <div className="srch-zero-off"><div className="srch-zero-off-t">Or simply wander</div><button className="srch-zero-btn ghost">Open Discover<RIco.arr /></button></div>
          </div>
        )}

        {/* ─── FILTERED TO ZERO ─── */}
        {state === 'fzero' && (
          <div className="srch-zero">
            <span className="srch-zero-mark"><RIco.star /></span>
            <h2 className="srch-zero-h">Nothing matches all of those</h2>
            <p className="srch-zero-s">You’ve narrowed it a little far. Loosen one and we’ll find you more.</p>
            <div className="srch-zero-chips"><span className="srch-fchip">In person<RIco.x /></span><span className="srch-fchip">Under £30<RIco.x /></span><span className="srch-fchip">This week<RIco.x /></span></div>
            <button className="srch-zero-btn">Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { SearchResults });
