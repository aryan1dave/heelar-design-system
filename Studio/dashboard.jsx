/* eslint-disable */
// Studio Dashboard — heatmap centerpiece, with quiet inline stats + today/alerts beneath
const Icons = window.HSIcons;
const HeelarStar = window.HeelarStar;
const { useState: useDS } = React;

// ── morning crest: a slim ornamental band, not a hero
const DashCrest = () => (
  <div className="dash-crest" role="img" aria-label="Heelar — creating change within">
    <span className="dash-crest-star">
      <HeelarStar size={22} color="#BCE7CC" inner="#0f4e29" />
    </span>
    <span className="dash-crest-mark">heelar</span>
    <span className="dash-crest-sep" aria-hidden="true" />
    <span className="dash-crest-tag">Creating change <em>within</em></span>
    <span className="dash-crest-dot" aria-hidden="true" />
  </div>
);

// ── tiny inline stats: KPIs without the SaaS card-strip
const Stat = ({ label, value, unit, delta, deltaDir = "up" }) => (
  <div className="dash-stat">
    <div className="dash-stat-label">{label}</div>
    <div className="dash-stat-value">
      {value}{unit && <span>{unit}</span>}
    </div>
    <div className={"dash-stat-delta" + (deltaDir === "flat" ? " flat" : "")}>{delta}</div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// HEATMAP CENTERPIECE
// ─────────────────────────────────────────────────────────────
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
// rows × cols (Mon-Sun). Intensities 0..5. Tuesday evening peak, Saturday morning weight.
const HM_DATA = [
  [0, 1, 0, 0, 1, 0, 0], // 08
  [2, 1, 0, 1, 2, 1, 0], // 09
  [3, 2, 1, 2, 3, 3, 1], // 10
  [3, 3, 2, 3, 3, 4, 1], // 11
  [1, 2, 0, 1, 2, 2, 0], // 12 (lunch dip)
  [0, 0, 0, 0, 0, 0, 0], // 13
  [2, 3, 2, 2, 3, 2, 1], // 14
  [3, 4, 2, 3, 3, 1, 0], // 15
  [2, 4, 3, 3, 4, 1, 0], // 16
  [1, 3, 2, 2, 3, 0, 0], // 17
  [1, 4, 1, 3, 2, 0, 1], // 18
  [0, 5, 0, 2, 1, 0, 1], // 19 (Tue peak)
  [0, 3, 0, 1, 0, 0, 0], // 20
  [0, 1, 0, 0, 0, 0, 0], // 21
];
const TODAY_COL = 0; // Monday
const NOW_ROW   = 1; // 9am-ish (current hour highlight)
const MAX = 5;
const fmtHour = (h) => (h < 12 ? `${h}a` : h === 12 ? "12p" : `${h - 12}p`);

const HeatmapCenterpiece = () => {
  const [scope, setScope] = useDS("week");

  let filled = 0, available = 0;
  HM_DATA.forEach((row) => row.forEach((v) => { if (v > 0) filled++; available++; }));
  const pct = Math.round((filled / available) * 100);

  return (
    <section className="dash-hm-card">
      <div className="dash-hm-head-row">
        <div className="dash-hm-head-left">
          <div className="dash-hm-eyebrow">where the time settles</div>
          <h2 className="dash-hm-title">
            Your bookings shape — <em>{filled} of {available} hours</em>, {pct}% filled
          </h2>
        </div>
        <div className="dash-hm-toggle" role="tablist">
          <button className={scope === "week" ? "active" : ""}    onClick={() => setScope("week")}>This week</button>
          <button className={scope === "month" ? "active" : ""}   onClick={() => setScope("month")}>30 days</button>
          <button className={scope === "season" ? "active" : ""}  onClick={() => setScope("season")}>Season</button>
        </div>
      </div>

      <div className="dash-hm-grid" role="grid" aria-label="Booking heatmap">
        <div />
        {DAYS.map((d, i) => (
          <div key={i} className={"dash-hm-day" + (i === TODAY_COL ? " today" : "")}>{d}</div>
        ))}
        {HOURS.map((h, r) => (
          <React.Fragment key={h}>
            <div className="dash-hm-hour">{fmtHour(h)}</div>
            {HM_DATA[r].map((v, c) => {
              const opacity = v === 0 ? 0 : 0.14 + (v / MAX) * 0.82;
              const bg = v === 0 ? "var(--sand-100)" : `rgba(15, 78, 41, ${opacity.toFixed(2)})`;
              let cls = "dash-hm-cell";
              if (c === TODAY_COL) cls += " today";
              if (c === TODAY_COL && r === NOW_ROW) cls += " now";
              return (
                <div
                  key={c}
                  className={cls}
                  style={{ background: bg }}
                  title={v === 0 ? `${fmtHour(h)} · open` : `${fmtHour(h)} · ${v} booking${v === 1 ? "" : "s"} (avg)`}
                />
              );
            })}
          </React.Fragment>
        ))}
      </div>

      <div className="dash-hm-readings">
        <div className="dash-hm-reading">
          <span><em>Tuesday evening</em> is the heaviest seam — 7pm fills first.</span>
        </div>
        <div className="dash-hm-reading">
          <span><em>Saturday morning</em> carries weight; consider opening another slot.</span>
        </div>
        <div className="dash-hm-reading">
          <span><em>Friday early</em> stays open — could become protected time.</span>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────
// EXISTING — today's schedule, alerts, activity (kept)
// ─────────────────────────────────────────────────────────────
const Event = ({ time, period, title, modality, length, type, action = "Open" }) => (
  <div className="dash-event">
    <div className="dash-event-time">{time}<span>{period}</span></div>
    <div className="dash-event-body">
      <div className="dash-event-title">{title}</div>
      <div className="dash-event-meta">
        <span className={"dash-event-type " + type}>
          <span className="dot" />{type === "session" ? "1:1 session" : type === "workshop" ? "workshop" : type === "circle" ? "circle" : "course"}
        </span>
        <span className="dash-event-sep">·</span>
        <span>{modality}</span>
        <span className="dash-event-sep">·</span>
        <span>{length}</span>
      </div>
    </div>
    <button className="dash-event-action">
      {action}
      <Icons.arrowRight size={10} />
    </button>
  </div>
);

const Alert = ({ severity = "warning", title, sub, cta }) => (
  <div className={"dash-alert " + (severity === "info" ? "info" : "")}>
    <span className="dash-alert-mark" />
    <div className="dash-alert-body">
      <div className="dash-alert-title">{title}</div>
      <div className="dash-alert-sub">{sub}</div>
      {cta && <a className="dash-alert-cta">{cta} <Icons.arrowRight size={11} /></a>}
    </div>
  </div>
);

const Activity = ({ when, children }) => (
  <div className="dash-activity-row">
    <div className="dash-activity-when">{when}</div>
    <div className="dash-activity-body">{children}</div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────
const DashboardPage = () => {
  return (
    <>
      <DashCrest />

      <div className="dash-head">
        <h1 className="dash-head-title">The week, <em>so far</em></h1>
        <div className="dash-head-meta">22 may → 28 may · BST</div>
      </div>

      {/* Inline stats strip — quiet replacement for the KPI card row */}
      <div className="dash-stats">
        <Stat label="earnings · mtd"      value="£4,260" delta="+18% on april" />
        <Stat label="sessions held · mtd" value="47"     delta="+6 on april" />
        <Stat label="new clients"         value="11"     delta="steady" deltaDir="flat" />
        <Stat label="avg rating · 30d"    value="4.9"    unit=" / 5" delta="26 reviews" deltaDir="flat" />
      </div>

      {/* Two-col body — today's schedule + alerts */}
      <div className="dash-body">
        <section>
          <div className="dash-section-head">
            <div>
              <div className="dash-section-eyebrow">today · monday</div>
              <div className="dash-section-title">Three sessions, <em>one workshop</em></div>
            </div>
            <a className="dash-section-link">view calendar →</a>
          </div>

          <div className="dash-today">
            <Event
              time="09:30" period="60 min"
              title="Somatic settling with Maya R."
              modality="online · zoom"
              length="returning · 4th"
              type="session"
            />
            <Event
              time="11:00" period="75 min"
              title="Threshold breathwork — small group"
              modality="in person · studio south"
              length="6 of 8 spots"
              type="workshop"
            />
            <Event
              time="14:30" period="60 min"
              title="Initial consultation · Tomás L."
              modality="online · zoom"
              length="new client"
              type="session"
              action="Prepare"
            />
            <Event
              time="18:00" period="90 min"
              title="The Stillness Circle · week 14"
              modality="online · zoom"
              length="9 members"
              type="circle"
            />
          </div>
        </section>

        <div className="dash-right">
          <div className="dash-card">
            <div className="dash-section-eyebrow" style={{ marginBottom: 10 }}>tending to</div>
            <Alert
              severity="warning"
              title="Maya's intake form is unread"
              sub="Submitted Saturday evening. She mentioned the recurring tension you spoke about in March."
              cta="Open intake"
            />
            <Alert
              severity="warning"
              title="Two clients waiting on a reply"
              sub="Sarah K. and a new enquiry from Lisbon — both since yesterday."
              cta="Open messages"
            />
            <Alert
              severity="info"
              title="One reschedule request"
              sub="Aaron Q. asks to move Thursday 16:00 → Friday 10:00."
              cta="Decide"
            />
          </div>

          <div className="dash-card">
            <div className="dash-section-eyebrow" style={{ marginBottom: 12 }}>recent activity</div>
            <Activity when="just now">
              <strong>Tomás L.</strong> booked an <em>initial consultation</em> for today.
            </Activity>
            <Activity when="2h">
              <strong>Aaron Q.</strong> left a 5-star review for last week's session.
            </Activity>
            <Activity when="yesterday">
              You published <em>Threshold breathwork</em> — 3 spots already taken.
            </Activity>
            <Activity when="2 days">
              <strong>Maya R.</strong> renewed her session package · 5 sessions.
            </Activity>
            <Activity when="3 days">
              The Stillness Circle hit <em>nine members</em> — at quiet capacity now.
            </Activity>
          </div>
        </div>
      </div>

      {/* Heatmap demoted to the bottom — full-width supporting view */}
      <HeatmapCenterpiece />
    </>
  );
};

window.DashboardPage = DashboardPage;
