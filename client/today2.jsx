/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Today reimagined · two worlds, same content.
// <Almanac time="morning|evening" /> · <Clearing time="morning|evening" />
// ════════════════════════════════════════════════════════════
const { useState: useT2S, useEffect: useT2E, useRef: useT2R } = React;
const T2I = {
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  down:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12l7 7 7-7"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
};
const SKY = {
  morning:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&h=1400&fit=crop',
  evening:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&h=1400&fit=crop',
};

function Almanac({ time='morning' }) {
  const d = window.TD, w = d[time];
  const [mood,setMood] = useT2S(null);
  return (
    <div className={"t2 alm"+(time==='evening'?' eve':'')}>
      <div className="t2-scroll">
        <div className="alm-sky">
          <span className="alm-sky-star"><T2I.star /></span>
          <div className="alm-dateline"><span className="ad-dot" />{w.dateline} · tending the {d.pillar}</div>
          <div className="alm-greet">Good {time}, {d.name}. {w.greet}</div>
          <div className="alm-open">{w.open.split('Luna')[0]}<em>Luna</em>{w.open.split('Luna')[1]||''}</div>
        </div>

        <div className="alm-lead">
          <div className="alm-lead-eye">{d.thing.eyebrow}</div>
          <div className="alm-lead-img"><img src={d.thing.cover} alt="" /><span className="alm-lead-when"><span className="alw-dot" />{d.thing.sub} · {d.thing.rel}</span></div>
          <div className="alm-lead-body">
            <div className="alm-lead-title">An hour with <em>Luna</em></div>
            <div className="alm-lead-by"><img src={d.thing.portrait} alt="" />with <em>{d.thing.who}</em> · {d.thing.whoMod}</div>
            <div className="alm-lead-actions"><button className="alm-btn">Prepare</button><button className="alm-btn ghost">Reschedule</button></div>
          </div>
        </div>

        <div className="alm-rule"><span /><T2I.star /><span /></div>

        <div className="alm-checkin">
          <div className="alm-checkin-q">{d.checkin.prompt}</div>
          <div className="alm-moods">{d.checkin.moods.map(m=><button key={m} className={"alm-mood"+(mood===m?' on':'')} onClick={()=>setMood(m)}>{m}</button>)}</div>
          <div className="alm-checkin-or"><T2I.mic />or speak a line — I’ll reflect once</div>
        </div>

        <div className="alm-passage">
          <button className="alm-passage-play"><T2I.play /></button>
          <div className="alm-passage-eye">{d.passage.kind}</div>
          <div className="alm-passage-quote">“{d.passage.text}”</div>
          <div className="alm-passage-by"><img src={d.passage.cover} alt="" />{d.passage.who} · 6 min</div>
        </div>

        <div className="alm-colo">
          <div className="alm-colo-star"><T2I.star /></div>
          <div className="alm-colo-line">That’s today. Come back tomorrow.</div>
        </div>
      </div>
    </div>
  );
}

function Clearing({ time='morning' }) {
  const d = window.TD, w = d[time];
  return (
    <div className={"t2 clr"+(time==='evening'?' eve':'')}>
      <div className="clr-sky"><img src={SKY[time]} alt="" /></div>
      <div className="clr-haze" />
      <div className="clr-inner">
        <div className="clr-greet">
          <div className="clr-date">{w.dateline} · the {d.pillar}</div>
          <div className="clr-greet-line">Good {time}, {d.name}.</div>
          <div className="clr-greet-name">{w.greet}</div>
        </div>

        <div className="clr-horizon">
          {d.horizon.map((l,i)=>(
            <div key={i} className={"clr-layer "+l.d}>
              <span className="clr-layer-when">{l.label}</span>
              <span className="clr-layer-mid2"><span className="clr-layer-t">{l.t}</span><span className="clr-layer-s" style={{display:'block'}}>{l.sub}</span></span>
              <span className="clr-layer-go">{l.d==='near'?<T2I.play />:<T2I.arr />}</span>
            </div>
          ))}
        </div>

        <div className="clr-pool">
          <div className="clr-pool-q">{d.checkin.prompt}</div>
          <button className="clr-pool-orb"><T2I.mic /></button>
          <div className="clr-pool-cap">touch to settle, before you look outward</div>
          <div className="clr-path"><T2I.down />wander a passage to keep</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Almanac, Clearing });

// ─── Clearing · Desktop (hero → grounded day) ───
function ClearingDesktop({ time='morning', contained=false, variant, onTalk }) {
  const d = window.TD, w = d[time];
  const mode = variant || (contained ? 'card' : 'bleed');
  const isCard = mode === 'card';
  const isThreshold = mode === 'threshold';
  const chrome = isCard || isThreshold; // show the top bar
  return (
    <div className={"cd"+(time==='evening'?' eve':'')+(isCard?' contained':'')+(isThreshold?' threshold':'')}>
      <div className="cd-scroll" style={{height:'auto'}}>
        {chrome && (
          <div className="cd-topbar">
            <a className="cd-logo"><span className="cdl-mark"><T2I.star /></span>Heelar</a>
            <nav className="cd-nav-links"><a className="on">Today</a><a>Discover</a><a>Practice</a><a>Find</a><a>Bazaar</a></nav>
            <span className="cd-nav-av"><img src="https://i.pravatar.cc/120?img=47" alt="" /></span>
          </div>
        )}
        <div className={isCard?"cd-herowrap":""}>
        <div className="cd-hero">
          <div className="cd-hero-sky"><img src={SKY[time]} alt="" /></div>
          <div className="cd-haze" />
          <div className="cd-nav">
            <a className="cd-logo"><span className="cdl-mark"><T2I.star /></span>Heelar</a>
            <nav className="cd-nav-links"><a className="on">Today</a><a>Discover</a><a>Practice</a><a>Find</a><a>Bazaar</a></nav>
            <span className="cd-nav-av"><img src="https://i.pravatar.cc/120?img=47" alt="" /></span>
          </div>
          <div className="cd-hero-inner">
            <div className="cd-greet">
              <div className="cd-greet-date"><span className="cgd-dot" />{w.dateline} · tending the {d.pillar}</div>
              <div className="cd-greet-sub">Good {time}, {d.name}.</div>
              <div className="cd-greet-line">{w.greet}</div>
            </div>
            <div className="cd-horizon">
              {d.horizon.map((l,i)=>(
                <div key={i} className={"cd-layer "+l.d}>
                  <div className="cd-layer-when">{l.label}</div>
                  <div className="cd-layer-t">{l.t}</div>
                  <div className="cd-layer-s">{l.sub}</div>
                  {l.d==='near' && <div className="cd-layer-row"><span className="cd-layer-with"><img src={d.thing.portrait} alt="" />begin when ready</span><span className="cd-layer-go"><T2I.play /></span></div>}
                </div>
              ))}
            </div>
          </div>
          <div className="cd-pool">
            <div className="cd-pool-q">{d.checkin.prompt}</div>
            <button className="cd-pool-orb" onClick={()=> onTalk && onTalk('speak')}><T2I.mic /></button>
            {onTalk && <button className="cd-pool-write" onClick={()=> onTalk('write')}>or write to me</button>}
          </div>
        </div>
        </div>

        <div className="cd-day">
          <div className="cd-day-eye">— you’ve arrived. here is the day, when you’re ready —</div>
          {React.createElement(window.__todayLower || window.TodayGateways)}
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { ClearingDesktop, SKY });
