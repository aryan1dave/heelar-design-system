/* global React */

// ════════════════════════════════════════════════════════════════
// LISTING CARDS — Heelar-voice cards for the For You / Discover feeds
// Replaces the chunky shop-style content_cards with editorial cards.
// Cards live as the AMBIENT PREVIEW in the editor right-rail —
// what each offering will look like to a member when published.
//
// 4 cards, one per type — each tuned to its native rhythm:
//   · Session   — the calling-card. Practitioner-led, modality-coloured.
//   · Course    — the spine. A vertical journey, drips visible.
//   · Workshop  — the date. A stamped moment, run-of-show legible.
//   · Circle    — the room. Members visible, cadence as a heartbeat.
//
// Plus a CardBoard layout to display all four side-by-side.
// ════════════════════════════════════════════════════════════════

const _ROYALE = "var(--royale-green)";
const _PURPLE = "var(--purple-900)";
const _ORANGE = "var(--orange-500, #E2693C)";
const _TEAL_C = "var(--teal-600, #1B7E7F)";
const _TEAL_SOFT_C = "var(--teal-50, #E5F1F1)";
const _SAND_50_X = "var(--sand-50)";
const _SAND_100_X = "var(--sand-100)";
const _SAND_200_X = "var(--sand-200)";
const _FG1 = "var(--fg-1)";
const _FG2 = "var(--fg-2)";
const _FG3 = "var(--fg-3)";
const _FG4 = "var(--fg-4)";
const _FG5 = "var(--fg-5)";

// Card-level shadow token — soft ambient + sharp lift, like premium editorial cards
const _CARD_SHADOW = "0 1px 2px rgba(26,23,16,0.06), 0 6px 16px -4px rgba(26,23,16,0.10), 0 24px 40px -12px rgba(26,23,16,0.14)";
const _CARD_SHADOW_LIFT = "0 2px 4px rgba(26,23,16,0.08), 0 12px 28px -6px rgba(26,23,16,0.14), 0 32px 56px -16px rgba(26,23,16,0.18)";

const _AvCard = ({ size = 22, hue = 180, label }) => (
  <div style={{
    width: size, height: size, borderRadius: size / 2, flexShrink: 0,
    background: `linear-gradient(135deg, hsl(${hue},35%,55%), hsl(${(hue + 40) % 360},45%,40%))`,
    border: "1.5px solid #fff", boxShadow: "0 0 0 1px " + _SAND_200_X,
    color: "#fff", fontSize: size * 0.4, fontWeight: 600,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "var(--font-text)" }}>{label}</div>
);

// Heelar star — taken straight from the logo. Two paths: outer + inner highlight.
const _Mark = ({ color = _ROYALE, size = 12, glow = false }) => (
  <svg width={size} height={size} viewBox="140 5 16 16" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path fill={color} d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/>
    {glow && <path fill="#fff" d="M147.708 8.55029C147.708 8.55029 147.856 9.51343 148.253 10.3921C148.437 10.7995 148.923 11.3555 149.218 11.6281C150.019 12.3677 151.739 12.497 151.739 12.497C151.739 12.497 150.685 12.6598 149.793 13.0733C149.458 13.2287 148.858 13.8178 148.643 14.1382C147.967 15.1465 147.748 16.5503 147.748 16.5503C147.748 16.5503 147.563 15.3057 147.066 14.4235C146.796 13.9442 146.496 13.5886 146.073 13.33C145.048 12.7025 143.739 12.4952 143.739 12.4952C143.739 12.4952 145.309 12.3682 146.064 11.7992C146.557 11.4276 146.77 11.245 147.076 10.7041C147.492 9.96755 147.708 8.55029 147.708 8.55029Z"/>}
  </svg>
);

// ─────────────────────────────────────────────────────────────────
// SESSION CARD — the calling card.
// 320 wide. The practitioner is the hero. Modality dot as accent.
// ─────────────────────────────────────────────────────────────────
const SessionCard = ({ width = 320 }) => (
  <div style={{
    width, background: "#fff", borderRadius: 16, overflow: "hidden",
    border: "1px solid " + _SAND_100_X, fontFamily: "var(--font-text)", color: _FG1,
    boxShadow: _CARD_SHADOW,
    transition: "all 0.3s var(--ease-default, ease)" }}>
    {/* Image with practitioner overlay */}
    <div style={{ position: "relative", aspectRatio: "5 / 4", overflow: "hidden", background: "#a08966" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.5))" }} />

      {/* Modality chip — top left */}
      <div style={{
        position: "absolute", top: 12, left: 12,
        background: "rgba(255,255,255,0.92)", backdropFilter: "blur(6px)",
        padding: "4px 10px 4px 8px", borderRadius: 99, fontSize: 10,
        fontWeight: 600, letterSpacing: "0.02em", 
        color: _ROYALE, display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: _ROYALE }} />
        Sound healing
      </div>

      {/* Availability — bottom right, breathing dot */}
      <div style={{
        position: "absolute", bottom: 12, right: 12,
        display: "flex", alignItems: "center", gap: 6,
        background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)",
        padding: "4px 10px", borderRadius: 99, fontSize: 10, color: "#fff", fontWeight: 500 }}>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: "#69D27A", boxShadow: "0 0 0 3px rgba(105,210,122,0.3)" }} />
        Booking now
      </div>

      {/* Practitioner row — bottom left */}
      <div style={{ position: "absolute", left: 14, bottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
        <_AvCard size={28} hue={30} label="G" />
        <div style={{ color: "#fff" }}>
          <div style={{ fontSize: 11, fontWeight: 500 }}>Gaurav Harchwani</div>
          <div style={{ fontSize: 9.5, opacity: 0.8 }}>★ 4.9 · 127 reviews</div>
        </div>
      </div>
    </div>

    {/* Body */}
    <div style={{ padding: "16px 18px 18px" }}>
      <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: _ROYALE, fontWeight: 600, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
        <_Mark color={_ROYALE} size={10} /> Session · 1:1
      </div>
      <div style={{
        fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 400,
        lineHeight: 1.2, letterSpacing: "-0.01em", marginBottom: 4 }}>
        Sunset <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>sound bath</em>
      </div>
      <div style={{ fontSize: 12, color: _FG4, marginBottom: 14 }}>60 minutes · in person · Ubud studio</div>

      {/* Slot pills */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
        {["Sat 11:00", "Sun 16:30", "Tue 10:00"].map((s, i) => (
          <span key={i} style={{
            fontSize: 11, padding: "5px 11px", borderRadius: 99,
            background: i === 0 ? _ROYALE : _SAND_50_X,
            color: i === 0 ? "#fff" : _FG3,
            border: "1px solid " + (i === 0 ? _ROYALE : _SAND_200_X),
            fontFamily: "inherit", cursor: "pointer" }}>{s}</span>
        ))}
        <span style={{ fontSize: 11, color: _FG5, padding: "5px 0", alignSelf: "center" }}>+5 more</span>
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "baseline", paddingTop: 14, borderTop: "1px solid " + _SAND_200_X }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 400, color: _FG1 }}>$85</span>
        <span style={{ fontSize: 11, color: _FG4, marginLeft: 4 }}>per session</span>
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: _ROYALE, fontWeight: 500 }}>Book →</span>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────
// COURSE CARD — the spine.
// 320 wide. A small vertical journey is visible: dripped modules
// shown as vertebrae running down the side of the cover.
// ─────────────────────────────────────────────────────────────────
const CourseCard = ({ width = 320 }) => (
  <div style={{
    width, background: "#fff", borderRadius: 16, overflow: "hidden",
    border: "1px solid " + _SAND_100_X, fontFamily: "var(--font-text)", color: _FG1,
    boxShadow: _CARD_SHADOW }}>
    <div style={{
      position: "relative", aspectRatio: "5 / 4", overflow: "hidden",
      background: "var(--purple-900)" }}>
      {/* Spine — module count as vertebrae on left */}
      <div style={{ position: "absolute", left: 14, top: 14, bottom: 14, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {[1, 2, 3, 4].map((n) => (
          <div key={n} style={{
            display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{
              width: 22, height: 22, borderRadius: 11,
              background: "rgba(255,255,255,0.92)", color: _PURPLE,
              fontSize: 10, fontWeight: 600, fontFamily: "var(--font-mono, monospace)",
              display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</span>
            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", letterSpacing: "0.03em",  fontWeight: 500 }}>
              {["Meeting", "Listening", "Writing", "Returning"][n - 1]}
            </span>
          </div>
        ))}
      </div>

      {/* Title overlay — bottom right */}
      <div style={{ position: "absolute", right: 14, bottom: 14, textAlign: "right" }}>
        <div style={{ fontSize: 9, letterSpacing: "0.02em",  color: "rgba(255,255,255,0.7)", fontWeight: 600, marginBottom: 4 }}>6-week journey</div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 11, color: "rgba(255,255,255,0.85)", fontStyle: "italic" }}>4 modules · 9 lessons</div>
      </div>
    </div>

    <div style={{ padding: "16px 18px 18px" }}>
      <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: _PURPLE, fontWeight: 600, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
        <_Mark color={_PURPLE} size={10} /> Course · self-paced
      </div>
      <div style={{
        fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 400,
        lineHeight: 1.2, letterSpacing: "-0.01em", marginBottom: 4 }}>
        Inner Child — <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>a journey home</em>
      </div>
      <div style={{ fontSize: 12, color: _FG4, marginBottom: 14, lineHeight: 1.5 }}>
        Six weeks of guided practice. Short videos, daily prompts, two live calls.
      </div>

      {/* By + cohort */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <_AvCard size={20} hue={30} label="G" />
        <span style={{ fontSize: 11, color: _FG3 }}>Gaurav Harchwani</span>
        <span style={{ width: 3, height: 3, borderRadius: 1.5, background: _FG5 }} />
        <span style={{ fontSize: 11, color: _FG4 }}>14 alumni</span>
      </div>

      <div style={{ display: "flex", alignItems: "baseline", paddingTop: 14, borderTop: "1px solid " + _SAND_200_X }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 400, color: _FG1 }}>$148</span>
        <span style={{ fontSize: 11, color: _FG4, marginLeft: 4 }}>full course</span>
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: _PURPLE, fontWeight: 500 }}>Begin →</span>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────
// WORKSHOP CARD — the date.
// 320 wide. A stamped moment. Big calendar block, run-of-show peek.
// ─────────────────────────────────────────────────────────────────
const WorkshopCard = ({ width = 320 }) => (
  <div style={{
    width, background: "#fff", borderRadius: 16, overflow: "hidden",
    border: "1px solid " + _SAND_100_X, fontFamily: "var(--font-text)", color: _FG1,
    boxShadow: _CARD_SHADOW }}>
    <div style={{
      position: "relative", aspectRatio: "5 / 4", overflow: "hidden",
      background: "#8b4f3a" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.35))" }} />

      {/* Date stamp — top right */}
      <div style={{
        position: "absolute", top: 14, right: 14,
        background: "#fff", borderRadius: 10, padding: "8px 14px",
        textAlign: "center", lineHeight: 1, boxShadow: "0 2px 12px rgba(0,0,0,0.15)" }}>
        <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.02em",  color: _ORANGE }}>April</div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 400, color: _FG1, marginTop: 2 }}>28</div>
        <div style={{ fontSize: 9, color: _FG4, marginTop: 3 }}>Sun · 17:00</div>
      </div>

      {/* In-person tag */}
      <div style={{
        position: "absolute", top: 14, left: 14,
        background: "rgba(255,255,255,0.92)", backdropFilter: "blur(6px)",
        padding: "4px 10px", borderRadius: 99, fontSize: 10,
        fontWeight: 600, letterSpacing: "0.02em", 
        color: _ORANGE, display: "flex", alignItems: "center", gap: 5 }}>
        <span>📍</span>
        In person · Ubud
      </div>

      {/* Spots */}
      <div style={{ position: "absolute", left: 16, bottom: 14, color: "#fff" }}>
        <div style={{ fontSize: 10, opacity: 0.7, letterSpacing: "0.03em",  fontWeight: 600 }}>Filling up</div>
        <div style={{ fontSize: 12, marginTop: 2, fontWeight: 500 }}>14 of 20 seats taken</div>
      </div>
    </div>

    <div style={{ padding: "16px 18px 18px" }}>
      <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: _ORANGE, fontWeight: 600, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
        <_Mark color={_ORANGE} size={10} /> Workshop · one-time
      </div>
      <div style={{
        fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 400,
        lineHeight: 1.2, letterSpacing: "-0.01em", marginBottom: 10 }}>
        Singing-bowl <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>gathering</em>
      </div>

      {/* Mini run-of-show */}
      <div style={{ borderLeft: "2px solid " + _SAND_200_X, paddingLeft: 12, marginBottom: 14 }}>
        {[
          ["17:00", "Arrival & tea"],
          ["17:30", "Sound bath I — bowls"],
          ["18:30", "Pause & tea"],
          ["18:45", "Sound bath II — gongs"],
        ].map(([t, n], i) => (
          <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
            <span style={{ fontSize: 10, color: _ORANGE, fontFamily: "var(--font-mono, monospace)", fontWeight: 500, width: 38 }}>{t}</span>
            <span style={{ fontSize: 11.5, color: _FG3 }}>{n}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "baseline", paddingTop: 14, borderTop: "1px solid " + _SAND_200_X }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 400, color: _FG1 }}>$45</span>
        <span style={{ fontSize: 11, color: _FG4, marginLeft: 4 }}>incl. tea & tonic</span>
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: _ORANGE, fontWeight: 500 }}>Reserve a seat →</span>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────
// CIRCLE CARD — the room.
// 320 wide. Members visible up front. Cadence is a heartbeat.
// Gradient cover hints at depth without being a stock photo.
// ─────────────────────────────────────────────────────────────────
const CircleCard = ({ width = 320 }) => (
  <div style={{
    width, background: "#fff", borderRadius: 16, overflow: "hidden",
    border: "1px solid " + _SAND_100_X, fontFamily: "var(--font-text)", color: _FG1,
    boxShadow: _CARD_SHADOW }}>
    {/* Cover — ceremonial, no photo. The "circle" is the visual */}
    <div style={{
      position: "relative", aspectRatio: "5 / 4", overflow: "hidden",
      background: "var(--teal-700, #155556)" }}>
      {/* Concentric circle motif */}
      <svg viewBox="0 0 320 256" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
        <defs>
          <radialGradient id="circleGlow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="140" r="90" fill="url(#circleGlow)" />
        {[36, 56, 78, 100].map((r, i) => (
          <circle key={i} cx="160" cy="140" r={r} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.6" strokeDasharray={i === 1 ? "1 3" : "none"} />
        ))}
        {/* Ritual marks around the inner circle — like compass points */}
        {[
          [160, 96], [196, 124], [196, 156], [160, 184], [124, 156], [124, 124],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2" fill="rgba(255,255,255,0.7)" />
        ))}
      </svg>

      {/* Members preview — top right */}
      <div style={{ position: "absolute", top: 14, right: 14, display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ display: "flex" }}>
          {[200, 110, 280, 30].map((h, i) => (
            <div key={i} style={{ marginLeft: i === 0 ? 0 : -7 }}><_AvCard size={22} hue={h} label="·" /></div>
          ))}
        </div>
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>+10</span>
      </div>

      {/* Cadence — bottom left, like a heartbeat */}
      <div style={{ position: "absolute", left: 14, bottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: "#fff", boxShadow: "0 0 0 3px rgba(255,255,255,0.25)" }} />
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.9)", letterSpacing: "0.03em",  fontWeight: 600 }}>Monthly · 1st & 3rd Sundays</span>
      </div>
    </div>

    <div style={{ padding: "16px 18px 18px" }}>
      <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: _TEAL_C, fontWeight: 600, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
        <_Mark color={_TEAL_C} size={10} /> Circle · subscription
      </div>
      <div style={{
        fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 400,
        lineHeight: 1.2, letterSpacing: "-0.01em", marginBottom: 4 }}>
        The Stillness <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>Circle</em>
      </div>
      <div style={{ fontSize: 12, color: _FG4, marginBottom: 14, lineHeight: 1.5 }}>
        For people committed to slowness — reading, reflecting, meeting our edges in good company.
      </div>

      {/* Application chip */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        background: _TEAL_SOFT_C, color: _TEAL_C,
        padding: "5px 11px", borderRadius: 99, fontSize: 10.5, fontWeight: 600,
        marginBottom: 14, letterSpacing: "0.02em" }}>
        <_Mark color={_TEAL_C} size={11} /> By application · 14 of 40 seats
      </div>

      <div style={{ display: "flex", alignItems: "baseline", paddingTop: 14, borderTop: "1px solid " + _SAND_200_X }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 400, color: _FG1 }}>$22</span>
        <span style={{ fontSize: 11, color: _FG4, marginLeft: 4 }}>/ month · 14-day trial</span>
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: _TEAL_C, fontWeight: 500 }}>Apply →</span>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────
// CardBoard — display surface for the four cards on a single artboard.
// Used in the canvas section to show the system in one glance.
// ─────────────────────────────────────────────────────────────────
const CardBoard = () => (
  <div style={{
    width: "100%", height: "100%",
    background: "var(--sand-100)",
    backgroundImage: "radial-gradient(120% 60% at 50% -10%, rgba(255,255,255,0.7), transparent 60%)",
    overflow: "hidden", display: "flex", flexDirection: "column",
    fontFamily: "var(--font-text)", color: _FG1 }}>
    {/* Header strip */}
    <div style={{ padding: "26px 40px 18px", flexShrink: 0 }}>
      <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: _FG4, fontWeight: 600, marginBottom: 8 }}>
        Heelar listing cards · the system
      </div>
      <h2 style={{
        fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 300,
        margin: 0, letterSpacing: "-0.02em" }}>
        Four cards, four <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>rhythms</em>.
      </h2>
      <p style={{ fontSize: 13, color: _FG3, margin: "6px 0 0", maxWidth: 720, lineHeight: 1.6 }}>
        Each card type leads with what matters most for that offering — the practitioner, the journey, the date, the room. Same rhythm of marks, type, and price strip; different soul. Replaces the cookie-cutter shop card.
      </p>
    </div>

    {/* The four cards */}
    <div style={{
      flex: 1, padding: "10px 40px 40px",
      display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24,
      alignItems: "start", overflow: "hidden" }}>
      {[
        { node: <SessionCard width="100%" />, label: "Session", note: "Practitioner-led — modality leads, slot pills, available now" },
        { node: <CourseCard width="100%" />, label: "Course", note: "The journey — module spine on the cover, alumni count" },
        { node: <WorkshopCard width="100%" />, label: "Workshop", note: "The date — stamp + run-of-show peek + filling-up state" },
        { node: <CircleCard width="100%" />, label: "Circle", note: "The room — members visible, cadence as heartbeat" },
      ].map((c, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {c.node}
          <div style={{ paddingLeft: 4 }}>
            <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: _FG4, fontWeight: 600, marginBottom: 4 }}>{i + 1} · {c.label}</div>
            <div style={{ fontSize: 11.5, color: _FG3, lineHeight: 1.5 }}>{c.note}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────
// PreviewRail — drop-in editor right-rail showing the live card.
// This is what replaces the chunky phone-frame preview.
// ─────────────────────────────────────────────────────────────────
const PreviewRail = ({ type = "circle" }) => {
  const card = {
    session: <SessionCard width={300} />,
    course: <CourseCard width={300} />,
    workshop: <WorkshopCard width={300} />,
    circle: <CircleCard width={300} /> }[type];
  const accent = { session: _ROYALE, course: _PURPLE, workshop: _ORANGE, circle: _TEAL_C }[type];
  const label = { session: "Session listing", course: "Course detail card", workshop: "Workshop ticket card", circle: "Circle invitation" }[type];

  return (
    <div style={{
      width: 380, height: "100%",
      background: "var(--sand-100)",
      backgroundImage: "radial-gradient(120% 60% at 50% -10%, rgba(255,255,255,0.6), transparent 60%)",
      borderLeft: "1px solid " + _SAND_200_X,
      padding: "26px 28px 28px",
      fontFamily: "var(--font-text)", display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: _FG4, fontWeight: 600, marginBottom: 4 }}>Live preview</div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 400, color: _FG1, display: "flex", alignItems: "center", gap: 6 }}>
          <_Mark color={accent} size={11} /> {label}
        </div>
        <div style={{ fontSize: 11.5, color: _FG4, marginTop: 4, lineHeight: 1.55 }}>
          What members see in their feed when they discover this offering.
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", paddingTop: 6 }}>
        {card}
      </div>

      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8, paddingTop: 14, borderTop: "1px solid " + _SAND_200_X }}>
        <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: _FG4, fontWeight: 600 }}>Where this card appears</div>
        <div style={{ fontSize: 11.5, color: _FG3, lineHeight: 1.55 }}>
          For You feed · Discover · your profile · linked from your story posts · email digests
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
          <button style={{ background: "#fff", border: "1px solid " + _SAND_200_X, color: _FG3, padding: "7px 12px", borderRadius: 99, fontSize: 11, cursor: "pointer", fontFamily: "inherit", flex: 1 }}>Preview full page →</button>
          <button style={{ background: "transparent", border: "1px solid " + _SAND_200_X, color: _FG3, padding: "7px 10px", borderRadius: 99, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>Re-cover</button>
        </div>
      </div>
    </div>
  );
};

// PreviewRailDemo — an artboard showing the rail in editor context.
const PreviewRailDemo = () => (
  <div style={{
    width: "100%", height: "100%", display: "flex",
    background: _SAND_50_X, fontFamily: "var(--font-text)", color: _FG1, overflow: "hidden" }}>
    {/* Mock editor body — left */}
    <div style={{ flex: 1, padding: "40px 56px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: _TEAL_C, fontWeight: 600, marginBottom: 10 }}>
        Step 1 of 7 · The container
      </div>
      <h1 style={{
        fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 300,
        margin: 0, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
        A <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>circle</em> is a recurring container.
      </h1>
      <p style={{ fontSize: 14, color: _FG3, lineHeight: 1.65, margin: "14px 0 32px", maxWidth: 540 }}>
        Members pay a subscription to gather with you and each other on a rhythm.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 540 }}>
        <div>
          <label style={{ fontSize: 11, color: _FG4, letterSpacing: "0.02em",  fontWeight: 600 }}>Circle name</label>
          <div style={{ marginTop: 6, padding: "12px 16px", background: "#fff", border: "1px solid " + _SAND_200_X, borderRadius: 12, fontSize: 18, fontFamily: "var(--font-display)", color: _FG1, fontWeight: 400 }}>
            The Stillness Circle
          </div>
        </div>
        <div>
          <label style={{ fontSize: 11, color: _FG4, letterSpacing: "0.02em",  fontWeight: 600 }}>Cadence</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 8 }}>
            {["Weekly", "Bi-weekly", "Monthly"].map((c, i) => (
              <div key={c} style={{
                padding: "14px 16px", background: "#fff",
                border: "1px solid " + (i === 2 ? _TEAL_C : _SAND_200_X),
                borderRadius: 12, fontSize: 13, color: _FG1, fontWeight: 500,
                display: "flex", alignItems: "center", gap: 10,
                boxShadow: i === 2 ? "0 0 0 3px " + _TEAL_SOFT_C : "none" }}>
                <span style={{
                  width: 14, height: 14, borderRadius: 7,
                  border: "1.5px solid " + (i === 2 ? _TEAL_C : _SAND_200_X),
                  background: i === 2 ? _TEAL_C : "transparent",
                  position: "relative" }}>{i === 2 && <span style={{ position: "absolute", inset: 3, borderRadius: 4, background: "#fff" }} />}</span>
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>

      <span style={{ flex: 1 }} />

      <div style={{
        display: "flex", alignItems: "center", paddingTop: 22,
        borderTop: "1px solid " + _SAND_200_X, gap: 12, fontSize: 12, color: _FG4 }}>
        <span>Saved · just now</span>
        <span style={{ flex: 1 }} />
        <button style={{ background: "transparent", border: "1px solid " + _SAND_200_X, color: _FG3, padding: "9px 18px", borderRadius: 99, fontSize: 12, fontFamily: "inherit", cursor: "pointer" }}>← Back</button>
        <button style={{ background: _TEAL_C, border: "none", color: "#fff", padding: "10px 22px", borderRadius: 99, fontSize: 12, fontFamily: "inherit", fontWeight: 500, cursor: "pointer" }}>Continue →</button>
      </div>
    </div>

    {/* The new preview rail */}
    <PreviewRail type="circle" />
  </div>
);

window.ListingCards = { SessionCard, CourseCard, WorkshopCard, CircleCard, CardBoard, PreviewRail, PreviewRailDemo };
