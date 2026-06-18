/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Search (Phase 4) · the intentful marketplace.
// Calm intent, never a filter wall. The innovation for the healing
// space: you search by what you're MOVING THROUGH (topic/feeling
// blocks), not by SKU. The practitioner is foregrounded — search is
// the most intentful path to a human. Never a blank box, never a
// dead end. Full-screen mode, dismissible back to where it came from.
//   state: rest | restNew | typing | zero | loading | offline
//   filters: boolean (the gentle tray) · filteredZero: boolean
// ════════════════════════════════════════════════════════════
const { useState: useSS } = React;
const SCard = window.HCard;

const SIco = {
  search:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6L6 18"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  refine:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 6h16M7 12h10M10 18h4"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  spark:(p={})=><svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--sand-150,#f4f0e9)"/></svg>,
};

// the innovation — search by what you're moving through (felt experience, not SKU)
const MOVING_THROUGH = [
  { t:'Grief & loss', s:'when something’s gone', c:'#5b7a8c' },
  { t:'Anxiety', s:'a mind that won’t settle', c:'#0e7490' },
  { t:'Burnout', s:'running on empty', c:'#a96127' },
  { t:'Heartbreak', s:'a tender, open ache', c:'#b5546a' },
  { t:'Sleep & rest', s:'the night won’t hold you', c:'#462E8A' },
  { t:'Self-worth', s:'meeting your own eyes', c:'#0F4E29' },
  { t:'Big change', s:'standing at a threshold', c:'#A8553F' },
  { t:'Loneliness', s:'reaching for connection', c:'#6F5CA7' },
];

const PILLARS = [ { t:'Heart', c:'#6F5CA7' }, { t:'Body', c:'#F9A333' }, { t:'Mind', c:'#0e7490' }, { t:'Soul', c:'#0F4E29' } ];
const TYPES = ['Sessions','Courses','Workshops','Circles','Journeys'];
const RECENTS = ['breathwork', 'Luna Morales', 'somatic grief', 'sleep'];

const SUGGEST_PRAC = [
  { name:'Luna Morales', mod:'Sound & somatic · Lisbon', av:'https://i.pravatar.cc/120?img=25' },
  { name:'James Okafor', mod:'Nervous-system work · online', av:'https://i.pravatar.cc/120?img=12' },
  { name:'Aria Thompson', mod:'Yoga & embodiment · Lisbon', av:'https://i.pravatar.cc/120?img=38' },
];

// predictive results for the demo query "grief" — practitioners foregrounded
const RES_PRAC = [
  { name:'Priya Sharma', mod:'Grief & ritual · London', av:'https://i.pravatar.cc/120?img=47', tag:'1:1 · from $70' },
  { name:'Theo Imoh', mod:'Men’s grief circles · online', av:'https://i.pravatar.cc/120?img=68', tag:'circle · $22/mo' },
];

function PracRow({ p, onOpen }) {
  return (
    <button className="srch-prac" onClick={onOpen}>
      <img className="srch-prac-av" src={p.av} alt="" />
      <span className="srch-prac-mid"><span className="srch-prac-name">{p.name}</span><span className="srch-prac-mod">{p.mod}</span></span>
      {p.tag && <span className="srch-prac-tag">{p.tag}</span>}
      <span className="srch-prac-arr"><SIco.arr /></span>
    </button>
  );
}

function SearchScreen({ state='rest', filters=false, filteredZero=false, onClose }) {
  const [tray, setTray] = useSS(filters);
  const typed = state === 'typing' || state === 'zero' || state === 'loading' || filteredZero;
  const query = state==='zero' ? 'grei' : typed ? 'grief' : '';

  return (
    <div className="srch">
      {/* search field — the mode is active-seeking; back dismisses it */}
      <div className="srch-bar">
        <button className="srch-back" onClick={onClose} aria-label="Close search"><SIco.back /></button>
        <div className="srch-field">
          <SIco.search />
          <input defaultValue={query} placeholder="Search sessions, practitioners, practices…" autoFocus={typed} />
          {query && <button className="srch-clear" aria-label="Clear"><SIco.x /></button>}
        </div>
      </div>

      {state === 'offline' && <div className="srch-offline"><span className="srch-off-dot" />Offline — searching what you’ve saved. Full search returns when you’re back.</div>}

      <div className="srch-scroll">
        {/* ─── AT REST — never a blank box ─── */}
        {(state === 'rest' || state === 'restNew' || state === 'offline') && (
          <>
            {state === 'rest' && (
              <section className="srch-sec">
                <div className="srch-sec-h"><span>Recent</span><button className="srch-sec-clear">Clear</button></div>
                <div className="srch-recents">{RECENTS.map((r,i)=><button key={i} className="srch-recent"><SIco.clock />{r}</button>)}</div>
              </section>
            )}

            {/* the innovation — moving-through topic blocks lead */}
            <section className="srch-sec">
              <div className="srch-sec-h"><span>What are you moving through?</span></div>
              <div className="srch-topics">
                {MOVING_THROUGH.map((m,i)=>(
                  <button key={i} className="srch-topic" style={{ '--c': m.c }}>
                    <span className="srch-topic-glow" />
                    <span className="srch-topic-t">{m.t}</span>
                    <span className="srch-topic-s">{m.s}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="srch-sec">
              <div className="srch-sec-h"><span>Browse by pillar</span></div>
              <div className="srch-pillars">
                {PILLARS.map((p,i)=><button key={i} className="srch-pillar" style={{'--c':p.c}}><span className="srch-pillar-dot" />{p.t}</button>)}
              </div>
              <div className="srch-types">
                {TYPES.map((t,i)=><button key={i} className="srch-type">{t}</button>)}
                <button className="srch-type">Online</button><button className="srch-type">In person</button>
              </div>
            </section>

            <section className="srch-sec">
              <div className="srch-sec-h"><span>{state==='offline' ? 'Saved practitioners' : 'Practitioners you might sit with'}</span></div>
              <div className="srch-praclist">{SUGGEST_PRAC.map((p,i)=><PracRow key={i} p={p} />)}</div>
            </section>
          </>
        )}

        {/* ─── LOADING — skeleton rows in shape ─── */}
        {state === 'loading' && (
          <div className="srch-results">
            <div className="srch-grp-h">Practitioners</div>
            {[0,1].map(i=><div key={i} className="srch-skel-prac"><span className="ss-av" /><span className="ss-lines"><span/><span/></span></div>)}
            <div className="srch-grp-h">Sessions</div>
            <div className="srch-skel-rail">{[0,1].map(i=><span key={i} className="ss-card" />)}</div>
          </div>
        )}

        {/* ─── TYPING — predictive, grouped, practitioners foregrounded ─── */}
        {state === 'typing' && !filteredZero && (
          <div className="srch-results">
            <button className="srch-refine" onClick={()=>setTray(true)}><SIco.refine />Refine<span className="srch-refine-n">142 results</span></button>

            <div className="srch-grp-h"><span className="sgh-dot" />Practitioners <em>· the people for this</em><button className="srch-seeall">All 24<SIco.arr /></button></div>
            <div className="srch-praclist">{RES_PRAC.map((p,i)=><PracRow key={i} p={p} />)}</div>

            <div className="srch-grp-h">Sessions<button className="srch-seeall">All 38<SIco.arr /></button></div>
            <div className="srch-rail">
              <SCard kind="session" cover="https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=600&h=450&fit=crop" title="Sitting with grief" meta="60 min · online" price={70} who={{name:'Priya Sharma', av:'https://i.pravatar.cc/80?img=47'}} />
              <SCard kind="session" cover="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=450&fit=crop" title="Somatic grief work" meta="75 min · online" price={85} who={{name:'Luna Morales', av:'https://i.pravatar.cc/80?img=25'}} />
            </div>

            <div className="srch-grp-h">Courses & journeys<button className="srch-seeall">All 21<SIco.arr /></button></div>
            <div className="srch-rail">
              <SCard kind="course" cover="https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=400&fit=crop" title="Tending loss" weeks={6} lessons={18} who={{name:'James Okafor', av:'https://i.pravatar.cc/80?img=12'}} />
              <SCard kind="journey" cover="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=480&h=600&fit=crop" title="After the Noise" weeks={12} who={{name:'Mara Lindqvist', av:'https://i.pravatar.cc/80?img=31'}} />
            </div>
          </div>
        )}

        {/* ─── ZERO / FILTERED-ZERO — never a dead end ─── */}
        {(state === 'zero' || filteredZero) && (
          <div className="srch-zero">
            <span className="srch-zero-mark"><SIco.spark /></span>
            {filteredZero ? (
              <>
                <h2 className="srch-zero-h">Nothing matches all of those</h2>
                <p className="srch-zero-s">You’ve narrowed it a little far. Loosen one and we’ll find you more.</p>
                <div className="srch-zero-chips"><span className="srch-fchip">In person<SIco.x /></span><span className="srch-fchip">Under $30<SIco.x /></span><span className="srch-fchip">This week<SIco.x /></span></div>
                <button className="srch-zero-btn">Clear filters</button>
              </>
            ) : (
              <>
                <h2 className="srch-zero-h">No exact match for “{query}” — here’s what’s close</h2>
                <p className="srch-zero-s">We caught a near-miss. These felt right for what you might mean.</p>
                <div className="srch-praclist" style={{marginTop:'8px'}}>{RES_PRAC.map((p,i)=><PracRow key={i} p={p} />)}</div>
                <div className="srch-zero-off"><div className="srch-zero-off-t">Or simply wander</div><button className="srch-zero-btn ghost">Open Discover<SIco.arr /></button></div>
              </>
            )}
          </div>
        )}
      </div>

      {/* ─── the gentle filter tray (summoned, never imposed) ─── */}
      {tray && (
        <div className="srch-tray-scrim" onClick={()=>setTray(false)}>
          <div className="srch-tray" onClick={e=>e.stopPropagation()}>
            <div className="srch-tray-grip" />
            <div className="srch-tray-h"><span>Refine</span><button className="srch-tray-reset">Reset</button></div>
            <div className="srch-tray-grp"><div className="srch-tray-lbl">Pillar</div><div className="srch-chips">{PILLARS.map((p,i)=><span key={i} className={"srch-chip"+(i===0?' on':'')} style={{'--c':p.c}}>{p.t}</span>)}</div></div>
            <div className="srch-tray-grp"><div className="srch-tray-lbl">Type</div><div className="srch-chips">{TYPES.map((t,i)=><span key={i} className={"srch-chip"+(i===0?' on':'')}>{t}</span>)}</div></div>
            <div className="srch-tray-grp"><div className="srch-tray-lbl">Format</div><div className="srch-chips"><span className="srch-chip on">Online</span><span className="srch-chip">In person</span></div></div>
            <div className="srch-tray-grp"><div className="srch-tray-lbl">Price</div><div className="srch-chips"><span className="srch-chip">Free</span><span className="srch-chip on">Under $50</span><span className="srch-chip">$50–100</span><span className="srch-chip">$100+</span></div></div>
            <button className="srch-tray-apply">Show 38 results</button>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { SearchScreen });
