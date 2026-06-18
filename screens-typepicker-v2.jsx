/* global React, window */

// ════════════════════════════════════════════════════════════════
// SCREEN 0 — STATE-OF-THE-ART ENTRY PICKER
// "What are you holding today?"
// One ceremonial moment. Not a modal — a full canvas.
// Seven painted covers on a shelf, the practitioner's most recent
// work below to duplicate, and a quiet Maya prompt at the bottom.
// ════════════════════════════════════════════════════════════════

const { useState } = React;

// Local Heelar tokens (kept private to this file)
const TP_INK = "#1F1B16";
const TP_FG2 = "#3D3429";
const TP_FG3 = "#6B5E4D";
const TP_FG4 = "#9C907E";
const TP_BG  = "#F7F2E9";   // sand-50, but warmer for ceremony
const TP_PANEL = "#FBF7EF";
const TP_LINE  = "#E8E0D2";
const TP_LINE_2= "#D8CDB7";
const TP_ACC   = "#365E2C"; // royale green
const TP_ACC_S = "#E8EFE0";

// ─── Type catalogue ─────────────────────────────────────────────
// One sentence per type — plain sans, written like a practitioner
// would describe what they're making, not feature copy.
const TYPES = [
  { key: "session",  title: "A session",   sub: "A held hour. One person, one breath at a time.",       hint: "1:1 · live · scheduled" },
  { key: "circle",   title: "A circle",    sub: "A room you keep returning to. Cadence over time.",     hint: "Group · ongoing · members" },
  { key: "course",   title: "A course",    sub: "A path with a beginning. People walk it at their pace.", hint: "Modules · self-paced · drip" },
  { key: "workshop", title: "A workshop",  sub: "One date. A room of people. A held arc.",              hint: "Group · live · one-time" },
  { key: "audio",    title: "An audio",    sub: "Something to put on. A voice, a meditation, a guide.", hint: "Audio · on-demand" },
  { key: "video",    title: "A video",     sub: "Something to watch. A practice, a teaching, a story.", hint: "Video · on-demand" },
  { key: "blog",     title: "A piece",     sub: "Something to read. Long-form, in your own voice.",     hint: "Writing · long-form" },
];

// Type emblems — small painted glyphs, NOT lucide icons
const TP_Glyph = ({ k, size = 22, color = "currentColor" }) => {
  const s = size;
  switch (k) {
    case "session":
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="6" stroke={color} strokeWidth="1.4" />
        <circle cx="12" cy="12" r="2" fill={color} />
      </svg>);
    case "circle":
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.4" />
        <circle cx="12" cy="6"  r="1.4" fill={color} />
        <circle cx="18" cy="12" r="1.4" fill={color} />
        <circle cx="12" cy="18" r="1.4" fill={color} />
        <circle cx="6"  cy="12" r="1.4" fill={color} />
      </svg>);
    case "course":
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <path d="M5 7h14M5 12h10M5 17h14" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="20" cy="12" r="1.6" fill={color} />
      </svg>);
    case "workshop":
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <rect x="4" y="6" width="16" height="14" rx="1.5" stroke={color} strokeWidth="1.4" />
        <path d="M4 10h16" stroke={color} strokeWidth="1.4" />
        <path d="M9 4v4M15 4v4" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      </svg>);
    case "audio":
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <path d="M5 14V10M9 17V7M13 15V9M17 13V11M21 14V10" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </svg>);
    case "video":
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="6" width="14" height="12" rx="1.5" stroke={color} strokeWidth="1.4" />
        <path d="M17 10l4-2v8l-4-2z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      </svg>);
    case "blog":
      return (<svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <path d="M6 4h9l4 4v12H6z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M9 12h7M9 16h5M9 8h4" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      </svg>);
    default: return null;
  }
};

// ─── A painted cover-card the practitioner picks ────────────────
const TP_Card = ({ t, idx, hovered, onHover, onLeave }) => {
  const HC = window.HeelarCover;
  const isHover = hovered === idx;
  const dim = hovered != null && !isHover;
  return (
    <div
      onMouseEnter={() => onHover(idx)}
      onMouseLeave={onLeave}
      style={{
        position: "relative",
        width: 240, flexShrink: 0,
        cursor: "pointer",
        transition: "transform 320ms cubic-bezier(.2,.7,.2,1), opacity 240ms ease",
        transform: isHover ? "translateY(-6px)" : "translateY(0)",
        opacity: dim ? 0.45 : 1,
      }}
    >
      {/* Painted cover with type name baked in */}
      <div style={{
        position: "relative",
        aspectRatio: "4 / 5",
        borderRadius: 10,
        overflow: "hidden",
        boxShadow: isHover
          ? "0 18px 40px -16px rgba(54,40,20,0.32), 0 4px 14px -6px rgba(54,40,20,0.18)"
          : "0 6px 18px -10px rgba(54,40,20,0.22), 0 1px 4px -2px rgba(54,40,20,0.10)",
        transition: "box-shadow 320ms ease",
      }}>
        {HC ? <HC type={t.key} seed={idx * 7 + 3} aspect="4 / 5" style={{ position: "absolute", inset: 0 }} /> : null}
        {/* Vignette to strengthen text legibility */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.42) 100%)" }} />
        {/* Type name painted onto the cover */}
        <div style={{ position: "absolute", left: 18, right: 18, bottom: 18, color: "#fff" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 8, opacity: 0.9 }}>
            <TP_Glyph k={t.key} size={14} color="#fff" />
            <span style={{ fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500 }}>{t.hint}</span>
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 300, letterSpacing: "-0.01em", lineHeight: 1.1 }}>
            {t.title.split(" ")[0]} <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontWeight: 400 }}>{t.title.split(" ").slice(1).join(" ")}</em>
          </div>
        </div>
      </div>
      {/* Subtitle — appears under the card on hover */}
      <div style={{
        marginTop: 14, height: 36,
        opacity: isHover ? 1 : 0,
        transform: isHover ? "translateY(0)" : "translateY(-4px)",
        transition: "opacity 280ms ease 60ms, transform 280ms ease 60ms",
        fontSize: 13, lineHeight: 1.45, color: TP_FG2,
      }}>
        {t.sub}
      </div>
    </div>
  );
};

// ─── Recent shelf ───────────────────────────────────────────────
const TP_Recent = ({ items }) => {
  const HC = window.HeelarCover;
  return (
    <div style={{ display: "flex", gap: 14 }}>
      {items.map((it, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 12,
          background: TP_PANEL, border: "1px solid " + TP_LINE,
          borderRadius: 10, padding: "10px 14px 10px 10px", minWidth: 280, cursor: "pointer",
        }}>
          <div style={{ width: 44, height: 56, borderRadius: 6, overflow: "hidden", position: "relative", flexShrink: 0 }}>
            {HC ? <HC type={it.type} seed={i * 11 + 1} aspect="4 / 5" style={{ position: "absolute", inset: 0 }} /> : null}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 9.5, letterSpacing: "0.08em", textTransform: "uppercase", color: TP_FG4, fontWeight: 600, marginBottom: 2 }}>
              <TP_Glyph k={it.type} size={10} color={TP_FG4} />
              <span style={{ marginLeft: 6 }}>{it.typeLabel}</span>
            </div>
            <div style={{ fontSize: 13.5, color: TP_INK, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.title}</div>
            <div style={{ fontSize: 11.5, color: TP_FG3, marginTop: 1 }}>{it.note}</div>
          </div>
          <div style={{ fontSize: 11, color: TP_ACC, fontWeight: 500, whiteSpace: "nowrap" }}>Hold again ↗</div>
        </div>
      ))}
    </div>
  );
};

// ─── The picker frame ───────────────────────────────────────────
const TypePicker_StateOfTheArt = () => {
  const [hovered, setHovered] = useState(null);
  const recent = [
    { type: "session",  typeLabel: "Session",  title: "Sunset sound bath",         note: "Held 23 times · last on Tuesday" },
    { type: "workshop", typeLabel: "Workshop", title: "Coming home to the body",   note: "Held twice · 47 in the room" },
    { type: "circle",   typeLabel: "Circle",   title: "The mothers' circle",       note: "Open · 12 of you · weekly" },
  ];

  return (
    <div style={{
      width: "100%", height: "100%", position: "relative",
      background: TP_BG,
      fontFamily: "var(--font-text)", color: TP_INK,
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>
      {/* Soft painted wash, top-right */}
      <div aria-hidden style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(60% 50% at 92% 18%, rgba(214,224,210,0.65) 0%, rgba(247,242,233,0) 60%)",
      }} />
      {/* Hairline horizon */}
      <div aria-hidden style={{
        position: "absolute", left: 0, right: 0, top: "62%",
        borderTop: "1px solid " + TP_LINE_2, opacity: 0.7,
      }} />

      {/* Top bar — minimal. Just a way out and the practitioner's name. */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "22px 36px", position: "relative", zIndex: 2,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: TP_ACC, color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 500 }}>h</div>
          <div style={{ fontSize: 12.5, color: TP_FG3 }}>Heelar studio · Maya's space</div>
        </div>
        <button style={{
          background: "transparent", border: "none", color: TP_FG3,
          fontSize: 13, padding: "6px 10px", cursor: "pointer", fontFamily: "inherit",
        }}>Cancel ✕</button>
      </div>

      {/* Question — the only piece of copy that earns big type */}
      <div style={{
        padding: "12px 36px 0", position: "relative", zIndex: 2,
        maxWidth: 760,
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase",
          color: TP_ACC, fontWeight: 600, marginBottom: 14,
        }}>
          <span style={{ width: 18, height: 1, background: TP_ACC, display: "inline-block" }} />
          New offering
        </div>
        <h1 style={{
          fontFamily: "var(--font-display)", fontWeight: 300, fontSize: 56,
          letterSpacing: "-0.02em", lineHeight: 1.04, color: TP_INK, margin: 0,
        }}>
          What are you <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontWeight: 400, color: TP_ACC }}>holding</em> today, Maya?
        </h1>
        <p style={{
          fontSize: 15, lineHeight: 1.55, color: TP_FG2,
          margin: "16px 0 0", maxWidth: 540,
        }}>
          Pick the shape it wants to take. You can change your mind later — the words you write travel with you.
        </p>
      </div>

      {/* The shelf — 7 painted covers, slow horizontal scroll */}
      <div style={{
        position: "relative", zIndex: 2,
        marginTop: 36, paddingLeft: 36, paddingRight: 36,
        flex: 1, minHeight: 0,
        display: "flex", alignItems: "center",
      }}>
        <div
          style={{
            display: "flex", gap: 22, alignItems: "flex-start",
            overflowX: "auto", paddingBottom: 24, paddingTop: 12,
            width: "100%",
            scrollbarWidth: "thin",
          }}
          onMouseLeave={() => setHovered(null)}
        >
          {TYPES.map((t, i) => (
            <TP_Card key={t.key} t={t} idx={i}
              hovered={hovered}
              onHover={setHovered}
              onLeave={() => setHovered(null)}
            />
          ))}
          <div style={{ flexShrink: 0, width: 12 }} />
        </div>
      </div>

      {/* Bottom strip — recent + Maya */}
      <div style={{
        position: "relative", zIndex: 2,
        padding: "14px 36px 24px",
        borderTop: "1px solid " + TP_LINE,
        background: "rgba(251,247,239,0.92)",
        backdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", gap: 28,
      }}>
        <div style={{ flexShrink: 0 }}>
          <div style={{ fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase", color: TP_FG4, fontWeight: 600, marginBottom: 6 }}>
            Held recently
          </div>
          <div style={{ fontSize: 12, color: TP_FG3 }}>Pick one to start a new copy.</div>
        </div>
        <div style={{ flex: 1, minWidth: 0, overflowX: "auto" }}>
          <TP_Recent items={recent} />
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 14px", borderRadius: 999,
          background: TP_ACC_S, border: "1px solid " + TP_ACC_S,
          color: TP_ACC, cursor: "pointer", flexShrink: 0,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="12" cy="12" r="4" fill="currentColor" opacity="0.18" />
          </svg>
          <span style={{ fontSize: 13, fontWeight: 500 }}>Maya, help me choose</span>
        </div>
      </div>
    </div>
  );
};

// Export
window.TypePickerV2 = { TypePicker_StateOfTheArt };
