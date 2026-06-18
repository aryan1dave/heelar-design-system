/* global React */

// ════════════════════════════════════════════════════════════════
// WT1 · LOBBY (waiting room — countdown to start)
// What an attendee sees in the 30 minutes before a workshop opens.
// Calm, hopeful — countdown set against the workshop's promise, the
// host's note, who else is here, and what to bring.
// ════════════════════════════════════════════════════════════════

const WTA = window.WorkshopTwinAtoms;
const { WS_ACCENT: WT_AC, WS_ACCENT_SOFT: WT_ACS, WS_TopNav: WT_Nav, WSAv: WT_Av, WSMark: WT_Mark, WSCard: WT_Card } = WTA;

const WT_INK = "var(--ink-900)";
const WT_F2 = "var(--fg-2)";
const WT_F3 = "var(--fg-3)";
const WT_F4 = "var(--fg-4)";
const WT_S50 = "var(--sand-50)";
const WT_S100 = "var(--sand-100)";
const WT_S200 = "var(--sand-200)";

const WT1_Lobby = () => (
  <div style={{ width: "100%", height: "100%", background: WT_S50, display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: "var(--font-text)" }}>
    <WT_Nav active="Workshops" />
    <div style={{ flex: 1, overflow: "auto" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "44px 40px 80px" }}>

        {/* Eyebrow */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: WT_AC, fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, marginBottom: 12 }}>
          <WT_Mark color={WT_AC} /> <span>Lobby is open · doors in 23 minutes</span>
        </div>

        {/* Hero — workshop name + countdown */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 40, alignItems: "start", marginBottom: 40 }}>
          <div>
            <h1 style={{ fontFamily: "var(--font-text)", fontWeight: 300, fontSize: 42, lineHeight: 1.12, letterSpacing: "-0.02em", color: WT_INK, margin: "0 0 14px" }}>
              Holding Hard Conversations<br/>
              <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", color: WT_AC, fontWeight: 400, fontSize: 32, letterSpacing: "-0.01em" }}>without losing yourself.</em>
            </h1>
            <p style={{ fontSize: 15.5, lineHeight: 1.65, color: WT_F3, maxWidth: 520, margin: "0 0 22px" }}>
              A 90-minute live workshop with Anya Petrov. We'll move through three
              practices for staying grounded when the room gets tight — together,
              with cameras on or off, your call.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <WT_Av size={42} hue={25} label="A" />
              <div>
                <div style={{ fontSize: 14, color: WT_INK, fontWeight: 500 }}>Anya Petrov</div>
                <div style={{ fontSize: 12.5, color: WT_F4 }}>Conflict mediator · she/her</div>
              </div>
              <span style={{ width: 1, height: 28, background: WT_S200, margin: "0 4px" }} />
              <div style={{ fontSize: 12.5, color: WT_F3 }}>
                <div>Saturday, 11:00 am</div>
                <div style={{ color: WT_F4 }}>90 minutes · live</div>
              </div>
            </div>
          </div>

          {/* Countdown card */}
          <WT_Card style={{ padding: "28px 24px", textAlign: "center" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.04em", color: WT_F4, marginBottom: 14 }}>DOORS OPEN IN</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 14, marginBottom: 18 }}>
              {[{n: "00", l: "hrs"}, {n: "23", l: "min"}, {n: "47", l: "sec"}].map((t, i) => (
                <div key={i}>
                  <div style={{ fontFamily: "var(--font-text)", fontWeight: 300, fontSize: 38, lineHeight: 1, color: WT_INK, letterSpacing: "-0.02em" }}>{t.n}</div>
                  <div style={{ fontSize: 10.5, color: WT_F4, marginTop: 3, letterSpacing: "0.04em" }}>{t.l.toUpperCase()}</div>
                </div>
              ))}
            </div>
            <div style={{ height: 4, background: WT_S100, borderRadius: 2, marginBottom: 18, overflow: "hidden" }}>
              <div style={{ height: "100%", width: "62%", background: WT_AC, borderRadius: 2 }} />
            </div>
            <button disabled style={{ width: "100%", padding: "11px 14px", borderRadius: 100, border: "1px solid " + WT_S200, background: WT_S100, color: WT_F4, fontSize: 13, fontFamily: "var(--font-text)", cursor: "not-allowed", marginBottom: 8 }}>
              Doors open at 10:55 am
            </button>
            <div style={{ fontSize: 11.5, color: WT_F4, fontFamily: "var(--font-heart)", fontStyle: "italic" }}>
              We'll wake the room when it's time.
            </div>
          </WT_Card>
        </div>

        {/* Three columns: host's note · who's here · what to bring */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22, marginBottom: 40 }}>
          {/* Host note */}
          <WT_Card style={{ padding: "20px 22px" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.04em", color: WT_F4, marginBottom: 10 }}>A NOTE FROM ANYA</div>
            <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14.5, lineHeight: 1.6, color: WT_INK }}>
              "If you can, find a corner where you won't be interrupted.
              I'll keep cameras optional — you're invited, never required."
            </div>
          </WT_Card>

          {/* Who's here */}
          <WT_Card style={{ padding: "20px 22px" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.04em", color: WT_F4, marginBottom: 12 }}>WHO'S HERE · 47 ARRIVED</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
              {[
                { h: 25, l: "M" }, { h: 200, l: "J" }, { h: 320, l: "K" }, { h: 80, l: "S" },
                { h: 160, l: "L" }, { h: 270, l: "T" }, { h: 40, l: "R" }, { h: 120, l: "P" },
                { h: 220, l: "C" }, { h: 50, l: "B" }, { h: 290, l: "F" }, { h: 100, l: "Y" },
              ].map((a, i) => <WT_Av key={i} size={26} hue={a.h} label={a.l} />)}
              <div style={{ width: 26, height: 26, borderRadius: 13, background: WT_S100, fontSize: 10, color: WT_F3, display: "flex", alignItems: "center", justifyContent: "center" }}>+35</div>
            </div>
            <div style={{ fontSize: 12, color: WT_F4, fontStyle: "italic", lineHeight: 1.5 }}>
              You're early. People keep arriving — coming from 14 cities so far.
            </div>
          </WT_Card>

          {/* To bring */}
          <WT_Card style={{ padding: "20px 22px" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.04em", color: WT_F4, marginBottom: 12 }}>TO HAVE NEAR YOU</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                "Something to write on",
                "A glass of water",
                "Headphones if you can",
                "Tissues, maybe",
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 9, alignItems: "center" }}>
                  <span style={{ width: 5, height: 5, borderRadius: 3, background: WT_AC, flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, color: WT_F2 }}>{t}</span>
                </div>
              ))}
            </div>
          </WT_Card>
        </div>

        {/* Pre-roll prompt — the workshop opens with this question */}
        <WT_Card style={{ padding: "26px 28px", background: WT_ACS, border: "1px solid " + WT_S200 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.04em", color: WT_AC, marginBottom: 10, fontWeight: 500 }}>WHAT WE'LL OPEN WITH</div>
          <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 22, lineHeight: 1.4, color: WT_INK, maxWidth: 640 }}>
            "Think of one conversation you've been carrying. Don't replay it — just hold it for a moment."
          </div>
          <div style={{ marginTop: 14, fontSize: 12.5, color: WT_F3, fontStyle: "italic" }}>
            You don't have to share. We'll work with whatever surfaces.
          </div>
        </WT_Card>
      </div>
    </div>
  </div>
);

window.WorkshopTwin1 = { WT1_Lobby };
