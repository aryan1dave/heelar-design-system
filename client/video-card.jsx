/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Video card component (reusable)
// Used in feeds, rails, recommendation grids.
// Teaser plays muted on hover OR when card is in viewport.
// Respects prefers-reduced-motion.
// ════════════════════════════════════════════════════════════

const { useState: useVCS, useRef: useVCR, useEffect: useVCE } = React;

const VCIco = {
  play:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  bookmark: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  bookmarkFill: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  muted:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>,
  warn:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/></svg>,
};

const VCfmt = (sec) => {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2,"0")}`;
};

const VCfmtPlays = (n) => {
  if (n >= 10000) return `${(n/1000).toFixed(0)}k`;
  if (n >= 1000) return `${(n/1000).toFixed(1)}k`;
  return String(n);
};

// ─── card ───
const VideoCard = ({
  thumb, title, pillar, durationSec, playsCount,
  by, savedDefault = false, contentWarning = false,
  size = "feed", layout = "stack",
  forceTeasing = false, // for prototype demos
}) => {
  const ref = useVCR(null);
  const [teasing, setTeasing] = useVCS(forceTeasing);
  const [hovering, setHovering] = useVCS(false);
  const [saved, setSaved] = useVCS(savedDefault);

  // intersection observer for in-viewport teaser
  useVCE(() => {
    if (forceTeasing) return;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const el = ref.current;
    if (!el) return;
    let timer = null;
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting && e.intersectionRatio > 0.6) {
          // wait 600ms — don't flicker as people scroll past
          timer = setTimeout(() => setTeasing(true), 600);
        } else {
          if (timer) clearTimeout(timer);
          if (!hovering) setTeasing(false);
        }
      }
    }, { threshold: [0, 0.6, 1] });
    obs.observe(el);
    return () => { obs.disconnect(); if (timer) clearTimeout(timer); };
  }, [hovering, forceTeasing]);

  // hover teaser
  const onEnter = () => {
    setHovering(true);
    if (forceTeasing) return;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) setTeasing(true);
  };
  const onLeave = () => {
    setHovering(false);
    if (forceTeasing) return;
    setTeasing(false);
  };

  return (
    <a
      ref={ref}
      className={`vc-card size-${size} layout-${layout}${teasing ? " teasing" : ""}${saved ? " saved" : ""}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={(e) => e.preventDefault()}
    >
      <div className="vc-thumb">
        <img src={thumb} alt="" />

        <div className="vc-pillar">{pillar}</div>
        {contentWarning && (
          <div className="vc-cw" title="Contains a content warning"><VCIco.warn /></div>
        )}
        <button
          className="vc-save"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSaved(!saved); }}
          aria-label={saved ? "Remove from library" : "Save to library"}
        >
          {saved ? <VCIco.bookmarkFill /> : <VCIco.bookmark />}
        </button>

        <div className="vc-play"><VCIco.play /></div>

        <div className="vc-muted"><VCIco.muted /> muted teaser</div>
        <div className="vc-duration">{VCfmt(durationSec)}</div>
      </div>

      <div className="vc-body">
        <div className="vc-title" dangerouslySetInnerHTML={{ __html: title }} />
        <div className="vc-by">
          <div className="vc-by-av"><img src={by.avatar} alt="" /></div>
          <div>
            <span className="vc-by-name">{by.name}</span>
            <span className="vc-by-where">{by.where}</span>
          </div>
        </div>
        {size !== "small" && playsCount != null && (
          <div className="vc-meta">
            <span>{VCfmtPlays(playsCount)} plays</span>
            <span className="dot" />
            <span>{Math.round(durationSec/60)} min watch</span>
            {contentWarning && (
              <>
                <span className="dot" />
                <span style={{ color: "#b45309", fontStyle: "italic", fontFamily: "Poppins" }}>content note</span>
              </>
            )}
          </div>
        )}
      </div>
    </a>
  );
};

window.VideoCard = VideoCard;
