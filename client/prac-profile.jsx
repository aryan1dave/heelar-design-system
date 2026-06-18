/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · PROFILE / the living grid. Instagram-easy:
// tap + → pick → lands; drag to reorder; tap → quick-edit. Desktop = full
// drag composer; mobile = the daily acts. Whole-profile preview.
//   <PracProfile viewport state add edit preview dark />
// ════════════════════════════════════════════════════════════
const { useState: usePf, useRef: useRefP, useLayoutEffect: useLayoutP } = React;
const VI = {
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  pin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  eye:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>,
  edit:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  grip:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></svg>,
  grid:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/></svg>,
  hero:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="10" rx="1.5"/><rect x="3" y="16" width="8" height="5" rx="1.5"/><rect x="13" y="16" width="8" height="5" rx="1.5"/></svg>,
  feat:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="11" height="18" rx="1.5"/><rect x="16" y="3" width="5" height="8" rx="1.5"/><rect x="16" y="13" width="5" height="8" rx="1.5"/></svg>,
  car:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="6" y="5" width="12" height="14" rx="1.5"/><path d="M3 8v8M21 8v8"/></svg>,
  image:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4.5" width="18" height="15" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5L5 20"/></svg>,
  quote:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 7h4v4H8v3H5v-4a3 3 0 013-3zm9 0h4v4h-3v3h-3v-4a3 3 0 013-3z" transform="translate(-1 1)"/></svg>,
  pen:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
  book:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
  flame:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z"/></svg>,
  wave:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 12h2M9 7v10M14 4v16M19 9v6M21.5 11v2"/></svg>,
  play:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="13" height="14" rx="2"/><path d="M22 8l-6 4 6 4z"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5"/></svg>,
  bag:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 2l-2 4v14a2 2 0 002 2h12a2 2 0 002-2V6l-2-4z"/><path d="M4 6h16M9 10a3 3 0 006 0"/></svg>,
  remove:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>,
  share:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v13"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  resize:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v6h-6M21 21l-7-7"/></svg>,
  link:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/></svg>,
  qr:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v7h-7M17 21h.01"/></svg>,
  mail:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/></svg>,
  ig:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>,
};
const LAYOUT_ICO = { masonry:'grid', featured:'feat', carousel:'car', featured_hero:'hero' };

// ════════════════════════════════════════════════════════════
// Reanimated-style gesture engine for the bento grid.
//   • press-and-hold to LIFT (long-press on touch, grip-grab on desktop)
//   • drag to reorder — neighbours flow aside via FLIP
//   • drag the corner to RESIZE — snaps to the nearest grid aspect
// Pointer events → one path for touch + mouse. Scale-aware (works inside
// the design-canvas zoom and the phone frame). Production maps to
// react-native-reanimated (mobile) / react-grid-layout (web).
// ════════════════════════════════════════════════════════════
const ASPECT_BY_RATIO = (r) => r < 0.92 ? '4:5' : r < 1.18 ? '1:1' : r < 1.6 ? '4:3' : '16:9';

function useSortableGrid({ tiles, setTiles, gridRef, onCommit }){
  const [dragId, setDragId] = usePf(null);
  const [resizeId, setResizeId] = usePf(null);
  const s = useRefP({});            // live drag state (mutable, no re-render)
  const flip = useRefP(new Map());  // id → {left,top} for FLIP

  // FLIP — after each reorder commit, glide the non-dragged tiles from their
  // previous slot to the new one; keep the lifted tile glued to the finger.
  useLayoutP(() => {
    const grid = gridRef.current; if (!grid) return;
    const els = [...grid.querySelectorAll('[data-tid]')];
    const next = new Map();
    els.forEach(el => { const r = el.getBoundingClientRect(); next.set(el.dataset.tid, { left: r.left, top: r.top }); });
    if (s.current.dragId) {
      const prev = flip.current;
      els.forEach(el => {
        if (el.dataset.tid === s.current.dragId) return;
        const p = prev.get(el.dataset.tid), n = next.get(el.dataset.tid);
        if (p && n) { const dx = p.left - n.left, dy = p.top - n.top;
          if (dx || dy) { el.style.transition = 'none'; el.style.transform = `translate(${dx}px,${dy}px)`;
            requestAnimationFrame(() => { el.style.transition = 'transform .3s cubic-bezier(.22,.61,.36,1)'; el.style.transform = ''; });
          }
        }
      });
      place(); // re-glue the lifted tile to its new slot
    }
    flip.current = next;
  });

  // position the lifted tile under the finger (scale-aware, measures its slot)
  function place(){
    const el = s.current.el; if (!el) return;
    el.style.transition = 'none'; el.style.transform = 'none';
    const r = el.getBoundingClientRect();
    const scale = (r.width / el.offsetWidth) || 1;
    const vx = (s.current.fx - s.current.gx) - r.left;
    const vy = (s.current.fy - s.current.gy) - r.top;
    el.style.transform = `translate(${vx/scale}px,${vy/scale}px) scale(1.06) rotate(-1.6deg)`;
  }

  function lift(id, e){
    const grid = gridRef.current; if (!grid) return;
    const el = grid.querySelector(`[data-tid="${id}"]`); if (!el) return;
    const pt = e.touches ? e.touches[0] : e;
    const r = el.getBoundingClientRect();
    s.current = { dragId: id, el, gx: pt.clientX - r.left, gy: pt.clientY - r.top, fx: pt.clientX, fy: pt.clientY };
    setDragId(id);
    el.classList.add('lifting'); el.style.zIndex = '60'; el.style.willChange = 'transform';
    if (navigator.vibrate) { try { navigator.vibrate(9); } catch(_){} }
    place();
    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
  }
  function onMove(e){
    if (!s.current.dragId) return;
    if (e.cancelable) e.preventDefault();
    s.current.fx = e.clientX; s.current.fy = e.clientY;
    place();
    const grid = gridRef.current; if (!grid) return;
    const dragId = s.current.dragId;
    for (const el of grid.querySelectorAll('[data-tid]')){
      if (el.dataset.tid === dragId) continue;
      const r = el.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom){
        const tid = el.dataset.tid;
        setTiles(ts => { const from = ts.findIndex(t=>t.id===dragId), to = ts.findIndex(t=>t.id===tid);
          if (from < 0 || to < 0 || from === to) return ts;
          const n = [...ts]; const [m] = n.splice(from,1); n.splice(to,0,m); return n; });
        break;
      }
    }
  }
  function onUp(){
    window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp);
    const el = s.current.el;
    if (el){ el.style.transition = 'transform .26s cubic-bezier(.22,.61,.36,1)'; el.style.transform = '';
      el.classList.remove('lifting');
      setTimeout(() => { if (el){ el.style.zIndex=''; el.style.willChange=''; el.style.transition=''; } }, 280);
    }
    s.current = {}; setDragId(null); onCommit && onCommit();
  }

  // ── corner drag-to-resize (desktop) ──
  const rz = useRefP({});
  function startResize(id, e){
    e.stopPropagation(); if (e.cancelable) e.preventDefault();
    const grid = gridRef.current; if (!grid) return;
    const el = grid.querySelector(`[data-tid="${id}"]`); if (!el) return;
    const r = el.getBoundingClientRect();
    rz.current = { id, left: r.left, top: r.top };
    setResizeId(id);
    window.addEventListener('pointermove', onResize, { passive: false });
    window.addEventListener('pointerup', endResize);
  }
  function onResize(e){
    if (!rz.current.id) return;
    if (e.cancelable) e.preventDefault();
    const id = rz.current.id;
    const w = Math.max(44, e.clientX - rz.current.left);
    const h = Math.max(44, e.clientY - rz.current.top);
    const aspect = ASPECT_BY_RATIO(w / h);
    setTiles(ts => ts.map(t => t.id === id && t.aspect !== aspect ? { ...t, aspect } : t));
  }
  function endResize(){
    window.removeEventListener('pointermove', onResize); window.removeEventListener('pointerup', endResize);
    rz.current = {}; setResizeId(null); onCommit && onCommit();
  }

  // ── pinch-to-resize (mobile): shape the tile between two fingers ──
  // the finger bounding-box ratio → nearest aspect (wide=16:9, tall=4:5, square=1:1)
  const pz = useRefP({});
  function pinch(id, e){
    if (!e.touches || e.touches.length < 2) return;
    e.stopPropagation();
    pz.current = { id };
    setResizeId(id);
    if (navigator.vibrate) { try { navigator.vibrate(6); } catch(_){} }
    window.addEventListener('touchmove', onPinch, { passive: false });
    window.addEventListener('touchend', endPinch);
  }
  function onPinch(e){
    if (!pz.current.id || !e.touches || e.touches.length < 2) return;
    if (e.cancelable) e.preventDefault();
    const id = pz.current.id;
    const w = Math.abs(e.touches[0].clientX - e.touches[1].clientX);
    const h = Math.abs(e.touches[0].clientY - e.touches[1].clientY);
    const aspect = ASPECT_BY_RATIO((w + 1) / (h + 1));
    setTiles(ts => ts.map(t => t.id === id && t.aspect !== aspect ? { ...t, aspect } : t));
  }
  function endPinch(){
    window.removeEventListener('touchmove', onPinch); window.removeEventListener('touchend', endPinch);
    pz.current = {}; setResizeId(null); onCommit && onCommit();
  }

  return { dragId, resizeId, lift, startResize, pinch };
}

function Tile({ t, onEdit, lift, startResize, pinch, dragging, resizing, allowResize }){
  const A = window.PF_TYPE_ACCENT;
  const isQuote = t.type==='quote'||t.type==='thought';
  const cls = "pf-tile"+(isQuote?' quote pf-th-'+(t.theme||'sage'):'')+(dragging?' dragging':'')+(resizing?' resizing':'');
  const hold = useRefP(null);
  const holdCancel = useRefP(null);
  const moved = useRefP(false);
  // press-and-hold to lift; a quick tap (no hold, no drift) opens edit.
  const onDown = (e) => {
    if (e.target.closest('.pf-tile-edit, .pf-tile-resize')) return; // controls handle themselves
    moved.current = false;
    const sx = e.clientX, sy = e.clientY;
    const onPre = (ev) => { if (Math.hypot(ev.clientX-sx, ev.clientY-sy) > 9) { moved.current = true; cancel(); } };
    const cancel = () => { clearTimeout(hold.current); holdCancel.current = null; window.removeEventListener('pointermove', onPre); window.removeEventListener('pointerup', cancel); };
    holdCancel.current = cancel;
    window.addEventListener('pointermove', onPre);
    window.addEventListener('pointerup', cancel);
    hold.current = setTimeout(() => { cancel(); lift(t.id, e); }, 230);
  };
  // a second finger turns the gesture into a pinch-resize (mobile)
  const onTouch = (e) => {
    if (e.touches && e.touches.length === 2 && pinch) { holdCancel.current && holdCancel.current(); pinch(t.id, e); }
  };
  const onTap = (e) => { if (!moved.current && !dragging) onEdit(t); };
  return (
    <div className={cls} data-tid={t.id} data-aspect={t.aspect} onPointerDown={onDown} onTouchStart={onTouch} onClick={onTap}>
      {isQuote ? (
        <div className="q">“{t.title}”</div>
      ) : (<>
        <img src={t.cover} alt="" draggable={false} />
        <div className="pf-tile-veil" />
        {(t.title) && <div className="pf-tile-cap"><div className="pf-tile-title">{t.title}</div>{t.ref && <div className="pf-tile-ref">{t.ref}</div>}</div>}
      </>)}
      <span className="pf-tile-type" style={isQuote?{background:'rgba(0,0,0,.12)',color:'inherit'}:null}>{t.type}</span>
      {resizing && <span className="pf-tile-aspect">{t.aspect}</span>}
      <button className="pf-tile-edit" onClick={(e)=>{e.stopPropagation();onEdit(t);}}><VI.edit /></button>
      <span className="pf-tile-grip" onPointerDown={(e)=>{e.stopPropagation(); lift(t.id, e);}} title="Hold and drag to move"><VI.grip /></span>
      {allowResize && <span className="pf-tile-resize" title="Drag to resize on the grid" onPointerDown={(e)=>startResize(t.id, e)}><VI.resize /></span>}
    </div>
  );
}

function ComposeSheet({ kind, onClose, onPlace, isWeb }){
  const A = window.PF_TYPE_ACCENT;
  const share = kind==='quote'||kind==='photo'||kind==='thought';
  const [text,setText]=usePf('');
  const [theme,setTheme]=usePf('sage');
  const [aspect,setAspect]=usePf(kind==='quote'||kind==='thought'?'1:1':kind==='photo'?'4:5':'4:3');
  const [picked,setPicked]=usePf(null);
  const THEME_BG = { cream:'#f4f0e9', mist:'#e8eeeb', sage:'#cdddd0', sand:'#e9dcc6', charcoal:'#2a2925', royale:'#0f4e29' };
  const label = { quote:'a quote', photo:'a photo', thought:'a thought', session:'a session', course:'a course', workshop:'a workshop', audio:'audio', video:'a video', article:'an article', product:'from Bazaar' }[kind] || kind;
  const feat = window.PF_FEATURABLE[kind];
  const Preview = () => {
    if(kind==='quote'||kind==='thought') return (
      <div className={"pf-tile quote pf-th-"+theme} style={{cursor:'default',width:188,height:188,flex:'none'}}>{kind==='quote' && <span style={{fontFamily:'var(--font-body)',fontSize:40,lineHeight:.5,opacity:.22}}>“</span>}<div className="q">{text|| (kind==='quote'?'Your words appear here':'A thought to share…')}</div></div>
    );
    const cover = kind==='photo' ? window.pf_img('1545389336-cf090694435e') : (picked? feat.find(f=>f.id===picked).cover : (feat&&feat[0].cover));
    const title = kind==='photo' ? text : (picked? feat.find(f=>f.id===picked).title : (feat&&feat[0].title));
    const ref = (kind!=='photo'&&feat) ? (picked? feat.find(f=>f.id===picked).ref : feat[0].ref) : '';
    return (
      <div className="pf-tile" style={{cursor:'default',width:188,height:aspect==='4:5'?232:aspect==='16:9'?112:aspect==='1:1'?188:150,flex:'none'}}>
        <img src={cover} alt="" /><div className="pf-tile-veil" />
        {kind!=='photo' && <span className="pf-tile-type" style={{opacity:1,transform:'none'}}>{kind}</span>}
        {(title||ref) && <div className="pf-tile-cap"><div className="pf-tile-title">{title}</div>{ref && <div className="pf-tile-ref">{ref}</div>}</div>}
      </div>
    );
  };
  return (
    <div className="pf-add-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="pf-add-sheet pf-compose" onClick={e=>e.stopPropagation()}>
        <div className="pf-add-grip"><span /></div>
        <div className="pf-add-head"><div className="pf-add-h">Add <em>{label}</em></div><button className="pf-add-x" onClick={onClose}><VI.x /></button></div>
        <div className="pf-compose-body">
          <div className="pf-compose-live"><Preview /><span className="pf-compose-live-l">Live preview</span></div>
          <div className="pf-compose-form">
            {(kind==='quote'||kind==='thought') && (<>
              <div className="pf-edit-field"><label className="pf-edit-label">{kind==='quote'?'The words':'Your thought'}</label><textarea className="pf-edit-input" value={text} onChange={e=>setText(e.target.value)} placeholder={kind==='quote'?'Something true, in your voice…':'A note to the people who follow you…'} style={{minHeight:72,fontFamily:'var(--font-heart)',fontStyle:'italic'}} /></div>
              {kind==='quote' && <div className="pf-seeds">{window.PF_QUOTE_SEEDS.map(s=><button key={s} className="pf-seed" onClick={()=>setText(s)}>{s}</button>)}</div>}
              <div className="pf-edit-field"><label className="pf-edit-label">Theme</label><div className="pf-themes">{window.PF_THEMES.map(th=><span key={th} className={"pf-theme-sw"+(theme===th?' on':'')} style={{background:THEME_BG[th]}} onClick={()=>setTheme(th)} />)}</div></div>
            </>)}
            {kind==='photo' && (<>
              <div className="pf-drop"><VI.image /><span>Drop a photo, or tap to choose</span></div>
              <div className="pf-edit-field"><label className="pf-edit-label">Caption <span style={{color:'var(--fg-5)',fontWeight:400}}>· optional</span></label><input className="pf-edit-input" value={text} onChange={e=>setText(e.target.value)} placeholder="A few words, or none…" /></div>
            </>)}
            {!share && feat && (<>
              <label className="pf-edit-label">Choose which {label.replace(/^an? /,'')} to feature</label>
              <div className="pf-pick">{feat.map((f,i)=>{const on=(picked===f.id||(picked==null&&i===0));return (<button key={f.id} className={"pf-pick-row"+(on?' on':'')} onClick={()=>setPicked(f.id)}><img src={f.cover} alt="" /><div className="pf-pick-mid"><div className="pf-pick-t">{f.title}</div><div className="pf-pick-r">{f.ref}</div></div>{on && <span className="pf-pick-check" style={{color:A[kind]}}>✓</span>}</button>);})}</div>
            </>)}
            <div className="pf-edit-field"><label className="pf-edit-label">Size on the grid</label><div className="pf-sizes">{['1:1','4:5','4:3','16:9'].map(s=><button key={s} className={"pf-size"+(aspect===s?' on':'')} onClick={()=>setAspect(s)}>{s}</button>)}</div></div>
          </div>
        </div>
        <div className="pf-edit-foot"><button className="pf-edit-remove" style={{color:'var(--fg-4)'}} onClick={onClose}>Cancel</button><span style={{flex:1}} /><button className="ma-btn primary" style={{background:A[kind]||'var(--royale-green)'}} onClick={()=>{
          const isShare = kind==='quote'||kind==='thought'||kind==='photo';
          let cover=null, title=text, ref='';
          if(kind==='photo'){ cover = window.pf_img('1545389336-cf090694435e'); }
          else if(!isShare && feat){ const f = feat.find(x=>x.id===picked)||feat[0]; cover=f.cover; title=text||f.title; ref=f.ref; }
          onPlace({ id:'new-'+Date.now(), type:kind, title, cover, aspect, theme, ref });
        }}><VI.plus />Place on grid</button></div>
      </div>
    </div>
  );
}

function AddSheet({ onClose, onAdd }){
  return (
    <div className="pf-add-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="pf-add-sheet" onClick={e=>e.stopPropagation()}>
        <div className="pf-add-grip"><span /></div>
        <div className="pf-add-head"><div className="pf-add-h">Add to your <em>space</em></div><button className="pf-add-x" onClick={onClose}><VI.x /></button></div>
        <div className="pf-add-eye">Share — a moment</div>
        <div className="pf-add-grid">{window.PF_ADD.share.map(o=>{const I=VI[o.ic];return <button className="pf-add-opt" key={o.id} onClick={()=>onAdd(o.id)}><span className="pf-add-opt-ic"><I /></span><span className="pf-add-opt-l">{o.label}</span></button>;})}</div>
        <div className="pf-add-eye">Feature — your work</div>
        <div className="pf-add-grid">{window.PF_ADD.feature.map(o=>{const I=VI[o.ic];return <button className="pf-add-opt" key={o.id} onClick={()=>onAdd(o.id)}><span className="pf-add-opt-ic"><I /></span><span className="pf-add-opt-l">{o.label}</span></button>;})}</div>
      </div>
    </div>
  );
}

function EditSheet({ t, onClose, onSave, onRemove, isWeb }){
  const [aspect,setAspect]=usePf(t.aspect);
  const [theme,setTheme]=usePf(t.theme||'sage');
  const [title,setTitle]=usePf(t.title||'');
  const isQuote = t.type==='quote'||t.type==='thought';
  const THEME_BG = { cream:'#f4f0e9', mist:'#e8eeeb', sage:'#cdddd0', sand:'#e9dcc6', charcoal:'#2a2925', royale:'#0f4e29' };
  return (
    <div className="pf-add-scrim" onClick={(e)=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="pf-add-sheet" onClick={e=>e.stopPropagation()}>
        <div className="pf-add-grip"><span /></div>
        <div className="pf-add-head"><div className="pf-add-h">Edit tile</div><button className="pf-add-x" onClick={onClose}><VI.x /></button></div>
        {!isQuote && <div className="pf-edit-cover"><img src={t.cover} alt="" /><button className="pf-edit-cover-btn"><VI.image />Swap cover</button></div>}
        <div className="pf-edit-field"><label className="pf-edit-label">{isQuote?'The words':'Caption'}</label>{isQuote ? <textarea className="pf-edit-input" value={title} onChange={e=>setTitle(e.target.value)} style={{minHeight:64,fontFamily:'var(--font-heart)',fontStyle:'italic'}} /> : <input className="pf-edit-input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="A few words…" />}</div>
        {isQuote && <div className="pf-edit-field"><label className="pf-edit-label">Theme</label><div className="pf-themes">{window.PF_THEMES.map(th=><span key={th} className={"pf-theme-sw"+(theme===th?' on':'')} style={{background:THEME_BG[th]}} onClick={()=>setTheme(th)} />)}</div></div>}
        <div className="pf-edit-field"><label className="pf-edit-label">Size</label><div className="pf-sizes">{['1:1','4:5','4:3','16:9'].map(s=><button key={s} className={"pf-size"+(aspect===s?' on':'')} onClick={()=>setAspect(s)}>{s}</button>)}</div></div>
        <div className="pf-edit-foot"><button className="pf-edit-remove" onClick={()=>onRemove&&onRemove(t)}><VI.remove />Remove from grid</button><span style={{flex:1}} /><button className="ma-btn primary" onClick={()=>onSave&&onSave(t,{aspect,theme,title})}>Done</button></div>
      </div>
    </div>
  );
}

function OfferingsTab({ isWeb }){
  const [offs,setOffs]=usePf(window.PF_OFFERINGS);
  const A = window.PF_TYPE_ACCENT;
  const featured = offs.find(o=>o.featured);
  const shownCount = offs.filter(o=>o.shown).length;
  const toggle=(id)=>setOffs(os=>os.map(o=>o.id===id?{...o,shown:!o.shown}:o));
  const makeFeatured=(id)=>setOffs(os=>os.map(o=>({...o,featured:o.id===id})));
  return (
    <div className="pf-offedit">
      <div className="pf-oe-eye">Start here · the one you recommend first</div>
      {featured && <div className="pf-oe-feat"><img src={featured.cover} alt="" /><div className="pf-oe-feat-mid"><div className="pf-oe-feat-k" style={{color:A[featured.kind]}}>{featured.kind}</div><div className="pf-oe-feat-t">{featured.title}</div><div className="pf-oe-feat-m">{featured.meta} · {featured.price}</div></div><button className="pf-oe-feat-btn">Change</button></div>}
      <div className="pf-oe-eye" style={{marginTop:18}}>What shows on your profile <span style={{color:'var(--fg-5)',fontWeight:400}}>· {shownCount} shown · drag to reorder</span></div>
      <div className="pf-oe-list">
        {offs.map(o=>(
          <div className={"pf-oe-row"+(o.shown?'':' off')} key={o.id}>
            <span className="pf-oe-grip"><VI.grip /></span>
            <img src={o.cover} alt="" />
            <div className="pf-oe-mid"><div className="pf-oe-t">{o.title}{o.featured && <span className="pf-oe-tag" style={{color:A[o.kind],background:'color-mix(in srgb,'+A[o.kind]+' 12%,transparent)'}}>Start here</span>}</div><div className="pf-oe-m">{o.kind} · {o.meta} · {o.price}</div></div>
            {!o.featured && o.shown && <button className="pf-oe-star" onClick={()=>makeFeatured(o.id)} title="Make this the start-here"><VI.pin /></button>}
            <button className={"pf-oe-toggle"+(o.shown?' on':'')} onClick={()=>toggle(o.id)} aria-label={o.shown?'Shown':'Hidden'}><span /></button>
          </div>
        ))}
      </div>
      <div className="pf-oe-note"><VI.eye />Hidden offerings stay live and bookable by direct link — they just don’t crowd your profile.</div>
    </div>
  );
}

function AboutTab({ isWeb }){
  const ab = window.PF_ABOUT;
  const felt = window.PF_FELT;
  const [facts,setFacts]=usePf(window.PF_FACTS);
  const [replyTo,setReplyTo]=usePf(null);
  const [replied,setReplied]=usePf(false);
  return (
    <div className="pf-aboutedit">
      <div className="pf-ae-card">
        <div className="pf-ae-head"><div className="pf-ae-eye">Your letter <span style={{color:'var(--fg-5)',fontWeight:400}}>· the heart of your About</span></div></div>
        <input className="pf-ae-place" defaultValue={ab.letterPlace} />
        <textarea className="pf-ae-salute" defaultValue={ab.salute} />
        <textarea className="pf-ae-body" defaultValue={ab.body} />
        <div className="pf-ae-pull-wrap"><span className="pf-ae-pull-mark"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></span><textarea className="pf-ae-pull" defaultValue={ab.pull} /></div>
        <textarea className="pf-ae-body" defaultValue={ab.close} />
        <div className="pf-ae-sign">With care,<input className="pf-ae-signname" defaultValue={ab.sign} /></div>
      </div>
      <div className="pf-ae-card">
        <div className="pf-ae-head"><div className="pf-ae-eye">Quiet facts <span style={{color:'var(--fg-5)',fontWeight:400}}>· up to 4, shown under your letter</span></div><button className="pf-ae-add" onClick={()=>facts.length<4&&setFacts(f=>[...f,'A new fact'])}><VI.plus />Add</button></div>
        <div className="pf-facts-edit">
          {facts.map((f,i)=>(<div className="pf-fact-row" key={i}><span className="pf-fact-mark"><window.NorthStar outer="var(--royale-green)" cut="var(--green-50)" /></span><input defaultValue={f} /><button className="pf-lin-del" onClick={()=>setFacts(p=>p.filter((_,j)=>j!==i))}><VI.remove /></button></div>))}
        </div>
      </div>
      <div className="pf-ae-card">
        <div className="pf-ae-head"><div className="pf-ae-eye">What clients feel <span style={{color:'var(--fg-5)',fontWeight:400}}>· gathered from reflections — yours to answer, never to edit</span></div></div>
        <div className="pf-felt-ro">
          <div className="pf-felt-ro-agg"><span className="big">{felt.avg}</span><span className="sub">from {felt.count} reflections</span></div>
          <div className="pf-felt-ro-bars">{felt.aspects.map(([l,v])=>(<div key={l} className="pf-felt-ro-aspect"><span className="l">{l}</span><span className="track"><span style={{width:(v/5*100)+'%'}} /></span><span className="v">{v.toFixed(1)}</span></div>))}</div>
        </div>
        {felt.reviews.map((r,i)=>(
          <div key={r.who} className="pf-rev">
            <div className="pf-rev-top"><span className="pf-rev-stars">{'★'.repeat(r.stars)}</span><b>{r.who}</b><span className="pf-rev-date">{r.date}</span></div>
            <p className="pf-rev-body">{r.body}</p>
            {r.reply ? (
              <div className="pf-rev-reply"><span className="eye">You replied</span><p>{r.reply}</p></div>
            ) : (i===1 && replied) ? (
              <div className="pf-rev-reply"><span className="eye">You replied · just now</span><p>Thank you, Marcus — that’s exactly the work.</p></div>
            ) : replyTo===i ? (
              <div className="pf-rev-replybox"><textarea placeholder="A reply in your own voice — clients see it under their reflection." defaultValue="Thank you, Marcus — that’s exactly the work." /><div className="row"><button className="pf-ae-add" onClick={()=>{setReplied(true);setReplyTo(null);}}>Send reply</button><button className="pf-rev-cancel" onClick={()=>setReplyTo(null)}>Cancel</button></div></div>
            ) : (
              <button className="pf-rev-replybtn" onClick={()=>setReplyTo(i)}>Reply</button>
            )}
          </div>
        ))}
      </div>
      <div className="pf-ae-card">
        <div className="pf-ae-head"><div className="pf-ae-eye">Training &amp; lineage</div><button className="pf-ae-add"><VI.plus />Add</button></div>
        <div className="pf-lin-edit">
          {ab.lineage.map((r,i)=>(<div className="pf-lin-row" key={i}><input className="pf-lin-year" defaultValue={r[0]} /><input className="pf-lin-what" defaultValue={r[1]} /><button className="pf-lin-del"><VI.remove /></button></div>))}
        </div>
      </div>
    </div>
  );
}

function PracProfile({ viewport='web', state='ready', add=false, edit=null, preview=false, compose=null, tab=null, share=false, dark=false }){
  const isWeb = viewport==='web';
  const [tiles,setTiles]=usePf(window.PF_TILES);
  const [showAdd,setShowAdd]=usePf(add);
  const [composeKind,setComposeKind]=usePf(compose);
  const [pfTab,setPfTab]=usePf(tab||(state==='empty'?'grid':'grid'));
  const [editTile,setEditTile]=usePf(edit!=null ? window.PF_TILES.find(t=>t.id===edit) : null);
  const [layout,setLayout]=usePf('masonry');
  const [showPrev,setShowPrev]=usePf(preview);
  const [prevMode,setPrevMode]=usePf('app');
  const [showShare,setShowShare]=usePf(share);
  const [copied,setCopied]=usePf(false);
  const [avail,setAvail]=usePf(true);
  const [dirty,setDirty]=usePf(false);
  const [publishing,setPublishing]=usePf(false);
  const P = window.PF;
  const gridRef = useRefP(null);
  const markDirty=()=>setDirty(true);
  const publish=()=>{ if(publishing||!dirty) return; setPublishing(true); setTimeout(()=>{ setPublishing(false); setDirty(false); }, 1400); };
  // gesture engine — lift-drag reorder + corner drag-to-resize
  const { dragId, resizeId, lift, startResize, pinch } = useSortableGrid({ tiles, setTiles, gridRef, onCommit: markDirty });
  const placeTile=(tile)=>{ setTiles(ts=>[...ts,tile]); setComposeKind(null); markDirty(); };
  const saveTile=(t,patch)=>{ setTiles(ts=>ts.map(x=>x.id===t.id?{...x,...patch}:x)); setEditTile(null); markDirty(); };
  const removeTile=(t)=>{ setTiles(ts=>ts.filter(x=>x.id!==t.id)); setEditTile(null); markDirty(); };

  if(showPrev) return (
    <div className={"pf "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="pf-wrap">
        <button className="pf-hbtn ghost" style={{marginBottom:16}} onClick={()=>setShowPrev(false)}><VI.x />Close preview</button>
        <div className="pf-prev-intro">This is exactly how a prospective client sees your profile.</div>
        <div className="pf-prev-toggle"><div className="ma-range" style={{padding:4}}>
          <button className={prevMode==='app'?'on':''} style={{padding:'7px 16px',fontSize:12.5}} onClick={()=>setPrevMode('app')}>App</button>
          <button className={prevMode==='desktop'?'on':''} style={{padding:'7px 16px',fontSize:12.5}} onClick={()=>setPrevMode('desktop')}>Desktop</button>
        </div></div>
        {prevMode==='app'
          ? <div className="pf-prev-stage"><div className="pf-phone"><div className="pf-phone-screen"><iframe className="pf-prev-frame" style={{height:'100%'}} title="Profile preview" src="../_preview/pp-profile.html" /></div></div></div>
          : <div className="pf-prev-stage"><div className="pf-prev-web"><iframe className="pf-prev-frame" title="Profile preview · desktop" src="../_preview/pp-profile.html?desktop=1" /></div></div>}
        {!isWeb && prevMode==='desktop' && <p style={{textAlign:'center',fontSize:12,color:'var(--fg-5)',marginTop:12}}>The full desktop layout, shown to scale.</p>}
      </div>
    </div>
  );

  return (
    <div className={"pf "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="pf-wrap">
        <div className="pf-topbar">
          <div className="pf-topbar-l"><div className="pf-topbar-eye">Your studio</div><div className="pf-topbar-t">Your profile</div></div>
          <div className="pf-topbar-r">
            <button className="pf-hbtn ghost" onClick={()=>setShowPrev(true)}><VI.eye /><span className="pf-hbtn-label">Preview</span></button>
            <div className="pf-share-wrap">
              <button className={"pf-hbtn ghost"+(showShare?' on':'')} onClick={()=>setShowShare(s=>!s)}><VI.share /><span className="pf-hbtn-label">Share</span></button>
              {showShare && (<>
                <div className="pf-share-scrim" onClick={()=>setShowShare(false)} />
                <div className="pf-share-pop">
                  <div className="pf-share-url"><span className="pf-share-url-t">heelar.com/aaron-okonkwo</span><button className={"pf-share-copy"+(copied?' done':'')} onClick={()=>{setCopied(true);setTimeout(()=>setCopied(false),1600);}}>{copied?<><VI.check />Copied</>:<><VI.link />Copy</>}</button></div>
                  <div className="pf-share-row"><span className="pf-share-ic"><VI.qr /></span>Show QR code</div>
                  <div className="pf-share-row"><span className="pf-share-ic"><VI.ig /></span>Share to a story</div>
                  <div className="pf-share-row"><span className="pf-share-ic"><VI.mail /></span>Send by email</div>
                  <div className="pf-share-foot">Your public profile — set the link in <strong>Settings · Account</strong>.</div>
                </div>
              </>)}
            </div>
            <button className={"pf-hbtn publish"+(publishing?' is-busy':'')+(!dirty&&!publishing?' is-clean':'')} onClick={publish}><VI.check /><span className="pf-hbtn-label">{publishing?'Publishing…':dirty?'Publish':'Published'}</span></button>
          </div>
        </div>
        <div className="pf-saved"><span className={"pf-saved-dot"+(dirty?' is-dirty':'')} />{dirty?'Unpublished changes · saved to your draft — publish when you’re ready':'All changes published · your profile is live'}</div>
        <div className="pf-header">
          <div className="pf-avatar-wrap"><img className="pf-avatar" src={P.avatar} alt="" /><button className="pf-avatar-edit" title="Change photo"><VI.image /></button><span className={"pf-avail-dot"+(avail?'':' off')} title={avail?'Available':'Not shown'} /></div>
          <div className="pf-hmid">
            <div className="pf-name-row"><span className="pf-name">{P.name}</span><span className="pf-pronouns">{P.pronouns}</span></div>
            <div className="pf-tagline">{P.tagline}</div>
            <div className="pf-tagline-hint">{P.tagline.length} / 90 · short taglines read as one clean line</div>
            <div className="pf-loc"><VI.pin />{P.location}</div>
            <div className="pf-mods">{P.modalities.map(m=><span className="pf-mod" key={m}>{m}</span>)}<button className="pf-mod-add"><VI.plus /></button></div>
            <button className={"pf-avail-toggle"+(avail?' on':'')} onClick={()=>{setAvail(a=>!a);markDirty();}}><span className="pf-avail-sw"><span /></span>{avail?'Showing as available — a green dot on your profile':'Not showing availability'}</button>
          </div>
          <div className="pf-hactions">
            <button className="pf-hbtn ghost"><VI.edit />Edit details</button>
          </div>
        </div>

        <div className="pf-edittabs">
          {['grid','offerings','about'].map(t=>(<button key={t} className={"pf-edittab"+(pfTab===t?' on':'')} onClick={()=>setPfTab(t)}>{t==='grid'?'The grid':t==='offerings'?'Offerings':'About'}</button>))}
          <span className="pf-edittabs-hint">This is what clients see — in their three tabs</span>
        </div>

        {state==='empty' ? (
          <div className="pf-empty">
            <div className="pf-empty-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div>
            <div className="pf-empty-h">Start building your <em>space</em></div>
            <div className="pf-empty-p">Add a photo, a few words, the offerings you’re proud of. Arrange it however feels like you — this grid is how people meet you.</div>
            <button className="pf-add-btn" style={{margin:'0 auto'}} onClick={()=>setShowAdd(true)}><VI.plus />Add your first tile</button>
          </div>
        ) : pfTab==='offerings' ? <OfferingsTab isWeb={isWeb} />
        : pfTab==='about' ? <AboutTab isWeb={isWeb} />
        : (<>
          <div className="pf-toolbar">
            <div className="pf-layouts">{window.PF_LAYOUTS.map(l=>{const I=VI[LAYOUT_ICO[l.id]];return <button key={l.id} className={layout===l.id?'on':''} onClick={()=>{setLayout(l.id);markDirty();}} title={l.desc}><I />{l.name}</button>;})}</div>
            <button className="pf-add-btn" onClick={()=>setShowAdd(true)}><VI.plus />Add</button>
          </div>
          <div className="pf-arrange-hint" style={{marginBottom:12}}>{isWeb?'Hold a tile to lift it, drag to arrange · drag a corner to resize · tap to edit':'Hold a tile to lift it, drag to arrange · pinch a tile to resize · tap to edit'}</div>
          <div className={"pf-grid pf-lay-"+layout} ref={gridRef}>
            {tiles.map((t)=>(
              <Tile key={t.id} t={t} onEdit={setEditTile} lift={lift} startResize={startResize} pinch={pinch}
                dragging={dragId===t.id} resizing={resizeId===t.id} allowResize={isWeb} />
            ))}
          </div>
        </>)}
      </div>
      {showAdd && <AddSheet onClose={()=>setShowAdd(false)} onAdd={(k)=>{setShowAdd(false);setComposeKind(k);}} />}
      {composeKind && <ComposeSheet kind={composeKind} isWeb={isWeb} onClose={()=>setComposeKind(null)} onPlace={placeTile} />}
      {editTile && <EditSheet t={editTile} onClose={()=>setEditTile(null)} onSave={saveTile} onRemove={removeTile} isWeb={isWeb} />}
    </div>
  );
}
window.PracProfile = PracProfile;
