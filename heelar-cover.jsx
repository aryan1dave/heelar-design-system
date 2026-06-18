/* global React */

// ════════════════════════════════════════════════════════════════
// HeelarCover — soft, painted SVG covers shared across the system.
// Replaces flat gradient covers in listing cards, editor previews,
// and twin hero images. One component, one visual world.
// ════════════════════════════════════════════════════════════════

const HEELAR_COVER_PALETTES = {
  // type → [base, deep, soft, accent]
  session:  ["#A89A7A", "#5C4F33", "#E8DEC8", "#7a8a4f"],
  course:   ["#5d4d8a", "#2A2052", "#D8CFE8", "#8E7CC9"],
  workshop: ["#B47358", "#4F2C1E", "#F1D5C2", "#C75D2A"],
  circle:   ["#3F8689", "#103D3F", "#CDE3E2", "#1B7E7F"],
  video:    ["#7C9079", "#2D3D2F", "#D6E0D2", "#5E7259"],
  audio:    ["#7E6C9B", "#332858", "#DACFE3", "#5E4D86"],
  blog:     ["#B07857", "#5A331E", "#EFD8C5", "#C75D2A"],
};

// One painted cover. Layers (back to front):
//  1. Warm wash gradient (base → deep)
//  2. A pair of soft organic curves (light + shadow)
//  3. A thin horizon line (sand)
//  4. Subtle paper grain (SVG turbulence at low opacity)
// All deterministic on `seed` so two cards next to each other don't twin.
const HeelarCover = ({
  type = "session",
  seed = 0,
  aspect = "5 / 4",
  radius = 0,
  children,           // optional overlay (save heart, type glyph)
  style,
}) => {
  const [base, deep, soft, accent] = HEELAR_COVER_PALETTES[type] || HEELAR_COVER_PALETTES.session;
  const sId = `hc-${type}-${seed}`;

  // Pseudo-random offsets driven by seed
  const r = (n) => {
    const x = Math.sin((seed + n) * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  };
  const horizonY = 58 + r(1) * 14;            // 58–72%
  const sunCx = 22 + r(2) * 56;               // 22–78%
  const sunCy = horizonY - 6 - r(3) * 14;
  const sunR = 18 + r(4) * 12;
  const curveOff = 6 + r(5) * 8;

  return (
    <div style={{
      position: "relative", width: "100%", aspectRatio: aspect,
      borderRadius: radius, overflow: "hidden",
      background: deep, ...(style || {})
    }}>
      <svg
        width="100%" height="100%" viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, display: "block" }}
        aria-hidden="true"
      >
        <defs>
          {/* Warm sky wash */}
          <linearGradient id={`${sId}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={base} stopOpacity="1" />
            <stop offset="55%" stopColor={base} stopOpacity="0.92" />
            <stop offset="100%" stopColor={deep} stopOpacity="1" />
          </linearGradient>
          {/* Land wash */}
          <linearGradient id={`${sId}-land`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={deep} stopOpacity="0.95" />
            <stop offset="100%" stopColor={deep} stopOpacity="1" />
          </linearGradient>
          {/* Sun glow */}
          <radialGradient id={`${sId}-sun`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={soft} stopOpacity="0.85" />
            <stop offset="55%" stopColor={soft} stopOpacity="0.20" />
            <stop offset="100%" stopColor={soft} stopOpacity="0" />
          </radialGradient>
          {/* Paper grain — turbulence pulled down to a whisper */}
          <filter id={`${sId}-grain`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed + 3} />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0" />
          </filter>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="100" height={horizonY} fill={`url(#${sId}-sky)`} />
        {/* Sun glow (soft round body, behind horizon) */}
        <circle cx={sunCx} cy={sunCy} r={sunR} fill={`url(#${sId}-sun)`} />
        {/* Soft secondary curve in the sky */}
        <path
          d={`M -5 ${horizonY - 24 - curveOff} C 30 ${horizonY - 36}, 70 ${horizonY - 18}, 105 ${horizonY - 28} L 105 ${horizonY} L -5 ${horizonY} Z`}
          fill={base} opacity="0.18"
        />
        {/* Horizon line — hairline */}
        <path
          d={`M 0 ${horizonY} C 30 ${horizonY - 1.2}, 65 ${horizonY + 1.2}, 100 ${horizonY - 0.4}`}
          stroke={soft} strokeOpacity="0.45" strokeWidth="0.4" fill="none"
        />
        {/* Land — soft organic shape */}
        <path
          d={`M -5 ${horizonY} C 25 ${horizonY + 8 + r(6) * 4}, 70 ${horizonY - 4 + r(7) * 5}, 105 ${horizonY + 6} L 105 105 L -5 105 Z`}
          fill={`url(#${sId}-land)`}
        />
        {/* Foreground hill / accent shape */}
        <path
          d={`M -5 ${horizonY + 22} C 25 ${horizonY + 12 + r(8) * 6}, 65 ${horizonY + 28}, 105 ${horizonY + 14} L 105 105 L -5 105 Z`}
          fill={accent} opacity="0.32"
        />
        {/* Grain wash on top */}
        <rect x="0" y="0" width="100" height="100" filter={`url(#${sId}-grain)`} />
      </svg>

      {/* Slot for overlays (save button, glyph, etc) */}
      {children}
    </div>
  );
};

window.HeelarCover = HeelarCover;
