/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Today hero VARIANTS. Same arrival content (eyebrow +
// greeting + line), different treatments — so every base is covered
// and we can pick the register. All sit in the shell, fade to the
// warm sand ground (no seam), keep text fully legible, sentence case.
// ════════════════════════════════════════════════════════════
const HStarV = window.HStar;

const HV_CONTENT = { eye:'Tuesday morning', greet:<>Welcome back, <em>Sasha</em></>, line:'Drawn from your rhythm this week — a calm guess at what today might hold.' };
const HV_IMG = 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&h=1100&fit=crop';

function Eye(){ return <div className="hv-eye"><span className="hv-dot" />{HV_CONTENT.eye}</div>; }

function TodayHero({ variant='photo' }){
  // 1 · Photographic — full-bleed warm photo + protection scrim (the current default)
  if (variant==='photo') return (
    <div className="hv hv-photo"><img className="hv-img" src={HV_IMG} alt="" /><span className="hv-veil" />
      <div className="hv-body"><Eye /><h1 className="hv-greet">{HV_CONTENT.greet}</h1><p className="hv-line">{HV_CONTENT.line}</p></div>
    </div>
  );
  // 2 · Duotone — same photo washed in royale-green; quieter, more brand-anchored
  if (variant==='duotone') return (
    <div className="hv hv-duotone"><img className="hv-img" src={HV_IMG} alt="" /><span className="hv-duo-wash" /><span className="hv-veil" />
      <div className="hv-body"><Eye /><h1 className="hv-greet">{HV_CONTENT.greet}</h1><p className="hv-line">{HV_CONTENT.line}</p></div>
    </div>
  );
  // 3 · Gradient clearing — no photo; soft dawn gradient, calmest, fastest to load
  if (variant==='gradient') return (
    <div className="hv hv-gradient">
      <span className="hv-star-motif"><HStarV cut="transparent" /></span>
      <div className="hv-body dark"><Eye /><h1 className="hv-greet ink">{HV_CONTENT.greet}</h1><p className="hv-line ink">{HV_CONTENT.line}</p></div>
    </div>
  );
  // 4 · Typographic — sand ground, the greeting IS the hero; most minimal
  if (variant==='type') return (
    <div className="hv hv-type">
      <div className="hv-body dark"><Eye /><h1 className="hv-greet ink big">{HV_CONTENT.greet}</h1><p className="hv-line ink">{HV_CONTENT.line}</p></div>
    </div>
  );
  // 5 · North-star motif — sand + a large faint star watermark; brand-forward, calm
  if (variant==='star') return (
    <div className="hv hv-starbg">
      <span className="hv-star-big"><HStarV cut="transparent" /></span>
      <div className="hv-body dark"><Eye /><h1 className="hv-greet ink">{HV_CONTENT.greet}</h1><p className="hv-line ink">{HV_CONTENT.line}</p></div>
    </div>
  );
  // 6 · Framed — a rounded photo card on sand beside the greeting; structured, "card" register
  if (variant==='framed') return (
    <div className="hv hv-framed">
      <div className="hv-framed-row">
        <div className="hv-body dark"><Eye /><h1 className="hv-greet ink">{HV_CONTENT.greet}</h1><p className="hv-line ink">{HV_CONTENT.line}</p></div>
        <span className="hv-framed-img"><img src={HV_IMG} alt="" /></span>
      </div>
    </div>
  );
  return null;
}

Object.assign(window, { TodayHero });
