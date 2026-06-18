/* global React */

// ════════════════════════════════════════════════════════════════
// SESSION CLIENT TWIN — three artboards
// Loads window.SessionTwinAtoms (top nav, accent, avatar) from screens-session-twin.jsx
// ════════════════════════════════════════════════════════════════

const STA = window.SessionTwinAtoms;
const { SESSION_ACCENT: STA_AC, SESSION_ACCENT_SOFT: STA_ACS, ClientTopNav: STA_Nav, Av: STA_Av, HeelarMark: STA_Mark } = STA;

const ST_SAND50 = "var(--sand-50)";
const ST_SAND100 = "var(--sand-100)";
const ST_SAND200 = "var(--sand-200)";
const ST_INK = "var(--ink-900)";
const ST_F2 = "var(--fg-2)";
const ST_F3 = "var(--fg-3)";
const ST_F4 = "var(--fg-4)";

// Card shell used across the three artboards
const STCard = ({ children, style }) => (
  <div style={{
    background: "#fff", border: "1px solid " + ST_SAND100, borderRadius: 14,
    boxShadow: "0 1px 2px rgba(26,23,16,0.04)",
    ...(style || {}) }}>{children}</div>
);

// ════════════════════════════════════════════════════════════════
// ST1 · CONFIRMED BOOKING
// Post-checkout. Calm, factual, calendar-ready. Sand canvas, single
// hero confirmation card centered, side meta with practitioner +
// preparation note. The page after Stripe redirects.
// ════════════════════════════════════════════════════════════════
const ST1_Confirmed = () => (
  <div style={{ width: "100%", height: "100%", background: ST_SAND50, display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: "var(--font-text)" }}>
    <STA_Nav active="Sessions" />
    <div style={{ flex: 1, overflow: "auto" }}>
      <div style={{ maxWidth: 920, margin: "0 auto", padding: "56px 40px 80px" }}>

        {/* Eyebrow + heading */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: STA_AC, fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, marginBottom: 12 }}>
          <STA_Mark color={STA_AC} /> <span>Confirmed</span>
        </div>
        <h1 style={{ fontFamily: "var(--font-text)", fontWeight: 300, fontSize: 38, lineHeight: 1.15, letterSpacing: "-0.02em", color: ST_INK, margin: "0 0 12px" }}>
          You're booked with Maya. <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", color: STA_AC, fontWeight: 400 }}>Tuesday, 4:00 pm.</em>
        </h1>
        <p style={{ fontSize: 15, lineHeight: 1.6, color: ST_F3, maxWidth: 560, margin: "0 0 32px" }}>
          A reminder will land in your inbox the morning of. Until then, nothing
          you need to do — except maybe set the room before you arrive.
        </p>

        {/* Main grid: confirmation card + side meta */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 32, alignItems: "start" }}>

          {/* Confirmation card */}
          <STCard style={{ overflow: "hidden" }}>
            <div style={{ padding: "22px 24px 18px", borderBottom: "1px solid " + ST_SAND100, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: STA_AC }} />
              <div style={{ fontSize: 12, color: ST_F3, letterSpacing: "0.02em" }}>SESSION CONFIRMATION</div>
              <span style={{ flex: 1 }} />
              <div style={{ fontSize: 12, color: ST_F4 }}>#HE-2438</div>
            </div>

            <div style={{ padding: "26px 24px 24px" }}>
              <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: ST_F4, marginBottom: 6 }}>The Quiet Hour · 1:1 deep listening</div>
              <div style={{ fontSize: 22, color: ST_INK, marginBottom: 18, lineHeight: 1.3 }}>50 minutes with Maya Okafor</div>

              {/* Date / time block */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 22 }}>
                <div>
                  <div style={{ fontSize: 11, color: ST_F4, marginBottom: 4, letterSpacing: "0.02em" }}>WHEN</div>
                  <div style={{ fontSize: 15, color: ST_INK, fontWeight: 500 }}>Tue, Mar 18</div>
                  <div style={{ fontSize: 13, color: ST_F3 }}>4:00 – 4:50 pm · your time (PT)</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: ST_F4, marginBottom: 4, letterSpacing: "0.02em" }}>WHERE</div>
                  <div style={{ fontSize: 15, color: ST_INK, fontWeight: 500 }}>Heelar room</div>
                  <div style={{ fontSize: 13, color: ST_F3 }}>Link opens 5 min before</div>
                </div>
              </div>

              {/* Calendar buttons */}
              <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
                <button style={{ padding: "9px 14px", borderRadius: 100, border: "1px solid " + ST_SAND200, background: "#fff", fontSize: 12.5, color: ST_INK, fontFamily: "var(--font-text)", cursor: "pointer" }}>Add to Google Calendar</button>
                <button style={{ padding: "9px 14px", borderRadius: 100, border: "1px solid " + ST_SAND200, background: "#fff", fontSize: 12.5, color: ST_INK, fontFamily: "var(--font-text)", cursor: "pointer" }}>Apple Calendar</button>
                <button style={{ padding: "9px 14px", borderRadius: 100, border: "1px solid " + ST_SAND200, background: "#fff", fontSize: 12.5, color: ST_INK, fontFamily: "var(--font-text)", cursor: "pointer" }}>.ics</button>
              </div>

              <div style={{ height: 1, background: ST_SAND100, margin: "8px 0 18px" }} />

              {/* Receipt */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", rowGap: 8, columnGap: 12, fontSize: 13.5 }}>
                <span style={{ color: ST_F3 }}>The Quiet Hour · 50 min</span>
                <span style={{ color: ST_INK }}>$120.00</span>
                <span style={{ color: ST_F3 }}>Sliding scale credit applied</span>
                <span style={{ color: ST_F3 }}>−$20.00</span>
                <span style={{ color: ST_INK, fontWeight: 500, paddingTop: 8, borderTop: "1px solid " + ST_SAND100 }}>Charged to Visa ending 0428</span>
                <span style={{ color: ST_INK, fontWeight: 500, paddingTop: 8, borderTop: "1px solid " + ST_SAND100 }}>$100.00</span>
              </div>
            </div>
          </STCard>

          {/* Side meta column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Practitioner */}
            <STCard style={{ padding: 18 }}>
              <div style={{ fontSize: 11, color: ST_F4, marginBottom: 10, letterSpacing: "0.02em" }}>YOUR PRACTITIONER</div>
              <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                <STA_Av size={44} hue={70} label="M" />
                <div>
                  <div style={{ fontSize: 14, color: ST_INK, fontWeight: 500 }}>Maya Okafor</div>
                  <div style={{ fontSize: 12, color: ST_F4 }}>Somatic counsellor · she/her</div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: ST_F3, lineHeight: 1.5, marginBottom: 12 }}>
                "I keep the first ten minutes spacious so we can settle. Bring whatever's loud in you that day."
              </div>
              <button style={{ width: "100%", padding: "9px 14px", borderRadius: 100, border: "1px solid " + ST_SAND200, background: "transparent", fontSize: 12.5, color: ST_INK, fontFamily: "var(--font-text)", cursor: "pointer" }}>Message Maya</button>
            </STCard>

            {/* Prep note */}
            <STCard style={{ padding: 18 }}>
              <div style={{ fontSize: 11, color: ST_F4, marginBottom: 10, letterSpacing: "0.02em" }}>BEFORE WE MEET</div>
              <div style={{ fontSize: 13, color: ST_INK, lineHeight: 1.55 }}>
                Find a place where your shoulders can drop. Headphones help. The link opens five minutes early — there's no waiting room.
              </div>
            </STCard>

            {/* Reschedule */}
            <STCard style={{ padding: 18 }}>
              <div style={{ fontSize: 11, color: ST_F4, marginBottom: 10, letterSpacing: "0.02em" }}>NEED TO MOVE THIS?</div>
              <div style={{ fontSize: 13, color: ST_F3, lineHeight: 1.55, marginBottom: 12 }}>
                Reschedule up to 12 hours before. Cancel up to 24 hours before for a full refund.
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ flex: 1, padding: "9px 12px", borderRadius: 100, border: "1px solid " + ST_SAND200, background: "transparent", fontSize: 12, color: ST_INK, fontFamily: "var(--font-text)", cursor: "pointer" }}>Reschedule</button>
                <button style={{ flex: 1, padding: "9px 12px", borderRadius: 100, border: "1px solid " + ST_SAND200, background: "transparent", fontSize: 12, color: ST_F3, fontFamily: "var(--font-text)", cursor: "pointer" }}>Cancel</button>
              </div>
            </STCard>
          </div>
        </div>

        {/* Margin note (pulled from Heelar voice) */}
        <div style={{ marginTop: 56, fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, color: ST_F4, textAlign: "center", lineHeight: 1.6, maxWidth: 480, margin: "56px auto 0" }}>
          "Healing isn't something you have to prepare for.<br/>You only have to arrive."
        </div>
      </div>
    </div>
  </div>
);

window.SessionTwin1 = { ST1_Confirmed };
