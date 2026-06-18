/* global React, TZ, GStar, Dot, Zone, StatusBar, Head */
// ════════════════════════════════════════════════════════════════════
// TIMEZONE CLARITY (CD25) · states 5–8
//   5 · the DST week (reminder + push)
//   6 · studio availability editor (the permanent label + dual preview)
//   7 · my bookings, after travel
//   8 · the extended law — every communicated time names its zone
// ════════════════════════════════════════════════════════════════════

// ─── 5 · THE DST WEEK — the reminder that carries one extra clause ───
function DstReminder() {
  return (
    <div className="tz-screen tz">
      <StatusBar time="08:55" />
      <Head title="Notifications" zone="BST" />
      <div className="tz-body scroll">
        <div className="tz-section-label" style={{ marginTop: 4 }}>This morning</div>

        {/* the reminder for a cross-DST session */}
        <div className="tz-notif">
          <span className="nic">{TZ.clock({})}</span>
          <div className="nmid">
            <div className="nt">Your session is today</div>
            <div className="ns">Breathwork with Aaron — a gentle hour to land in.</div>
            <div className="nwhen">Today · 14:00 your time (BST)</div>
            {/* the sentence that prevents the panicked email */}
            <div className="tz-dst-clause">{TZ.info({})}<span>Clocks changed this week — this time is correct for you.</span></div>
          </div>
        </div>

        <div className="tz-section-label">Earlier</div>
        <div className="tz-notif">
          <span className="nic" style={{ background: "var(--accent-circle-soft)", color: "var(--accent-circle)" }}>{TZ.users({})}</span>
          <div className="nmid">
            <div className="nt">The Sunday Sitting meets tomorrow</div>
            <div className="ns">Priya's circle — your seat is held.</div>
            <div className="nwhen">Sun · 18:00 your time</div>
          </div>
        </div>

        <div className="tz-hint" style={{ marginTop: 16 }}>{TZ.info({})}<span>A booking that spans a clock change renders correctly by construction. The reminder just says so out loud — once, for the week it matters.</span></div>
      </div>
    </div>
  );
}

// ─── 5b · the push on the lock screen ───
function DstPush() {
  return (
    <div className="tz-screen tz tz-lock">
      <StatusBar time="" light />
      <div className="tz-lock-clock">
        <div className="d">Sunday, 30 March</div>
        <div className="c">14:30</div>
      </div>
      <div className="tz-body" style={{ display: "flex", flexDirection: "column", gap: 10, justifyContent: "flex-end" }}>
        <div className="tz-push">
          <span className="pic"><GStar size={16} /></span>
          <div className="pmid">
            <div className="ph"><span>Heelar</span><span className="ago">now</span></div>
            <div className="pb">Aaron at 14:00 BST today. Clocks changed last night — this time is correct for you.</div>
          </div>
        </div>
        <div className="tz-push">
          <span className="pic"><GStar size={16} /></span>
          <div className="pmid">
            <div className="ph"><span>Heelar</span><span className="ago">8:00</span></div>
            <div className="pb">A new week. Your Sunday sitting is tonight, 18:00 your time.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 6 · STUDIO AVAILABILITY EDITOR (web) ───
function AvailabilityEditor() {
  const Slot = ({ time, dur, dual, tap }) => (
    <div className={"tz-slot" + (tap ? " tap" : "")}>
      <div className="stime">{time}</div>
      <div className="smeta">{dur} · session</div>
      {dual && <div className="dual">{TZ.globe({})}<span>this is <b>{dual}</b> for a London client</span></div>}
    </div>
  );
  const days = [
    { dn: "Mon", dd: "16", slots: [["09:00", "60 min", null], ["11:00", "60 min", null]] },
    { dn: "Tue", dd: "17", slots: [["10:00", "60 min", "02:00", true], ["14:00", "90 min", null]] },
    { dn: "Wed", dd: "18", slots: [["09:00", "60 min", null]] },
    { dn: "Thu", dd: "19", slots: [["17:00", "75 min", null]] },
    { dn: "Fri", dd: "20", slots: [["08:00", "60 min", null], ["10:00", "60 min", null]] },
    { dn: "Sat", dd: "21", slots: [] },
    { dn: "Sun", dd: "22", slots: [] },
  ];
  return (
    <div className="tz-studio tz">
      <div className="tz-st-top">
        <span className="wm"><GStar size={20} />Heelar</span>
        <span className="crumb">Creator Studio · Availability</span>
        <span className="sp" />
        <span className="who"><img src="https://i.pravatar.cc/64?img=47" alt="" />Maya Sari</span>
      </div>
      <div className="tz-st-main">
        <div className="tz-st-h">Your week</div>
        <div className="tz-st-sub">Drop the hours you hold space. Clients see them converted to their own zone — you only ever think in yours.</div>

        {/* the permanent studio-time label */}
        <div className="tz-st-anchor">{TZ.globe({})}<span>Times in <b>Asia/Makassar</b> — your studio time</span><span className="chg">change</span></div>

        <div className="tz-week">
          {days.map((d) => (
            <div key={d.dn} className="tz-day">
              <div className="dn"><span>{d.dn}</span><span className="dd">{d.dd}</span></div>
              {d.slots.map((s, i) => <Slot key={i} time={s[0]} dur={s[1]} dual={s[2]} tap={s[3]} />)}
              <button className="addslot">{TZ.plus({ width: 11, height: 11, style: { verticalAlign: "-1px" } })} add</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 7 · MY BOOKINGS, AFTER TRAVEL — re-rendered in current zone ───
function BookingsAfterTravel() {
  return (
    <div className="tz-screen tz">
      <StatusBar time="08:14" />
      <Head title="Your bookings" zone="GST" />
      <div className="tz-body scroll">
        <div className="tz-section-label" style={{ marginTop: 4 }}>Upcoming</div>
        <div className="tz-bk">
          <img className="bkav" src="https://i.pravatar.cc/96?img=12" alt="" />
          <div className="bkmid">
            <div className="bktype">Session · 1:1</div>
            <div className="bkt">Breathwork with Aaron</div>
            <div className="bkw"><span>Tomorrow · 21:00</span><Zone>your time · GST</Zone></div>
          </div>
          {TZ.chevR({ width: 18, height: 18, style: { color: "var(--fg-4)" } })}
        </div>

        {/* the one-time divider note — history stays honest */}
        <div className="tz-divider">
          <span className="ln" />
          <span className="lbl">{TZ.plane({})}<span>times shown in your current zone — <b>GST</b></span></span>
          <span className="ln" />
        </div>

        <div className="tz-bk">
          <img className="bkav" src="https://i.pravatar.cc/96?img=45" alt="" />
          <div className="bkmid">
            <div className="bktype circle">Circle · online</div>
            <div className="bkt">The Sunday Sitting</div>
            <div className="bkw"><span className="past">Sun 1 Jun · 18:00</span></div>
          </div>
        </div>
        <div className="tz-bk">
          <img className="bkav" src="https://i.pravatar.cc/96?img=32" alt="" />
          <div className="bkmid">
            <div className="bktype workshop">Workshop · in person</div>
            <div className="bkt">Crystal bowl sound bath</div>
            <div className="bkw"><span className="past">Thu 22 May · 17:00</span><Zone kind="venue">{TZ.pin({})}venue · Ubud</Zone></div>
          </div>
        </div>
        <div className="tz-bk">
          <img className="bkav" src="https://i.pravatar.cc/96?img=12" alt="" />
          <div className="bkmid">
            <div className="bktype">Session · 1:1</div>
            <div className="bkt">First sit with Aaron</div>
            <div className="bkw"><span className="past">Mon 12 May · 13:30</span></div>
          </div>
        </div>
        <div className="tz-hint" style={{ marginTop: 14 }}>{TZ.info({})}<span>Past sessions re-render in the zone you're in now, so the history reads true to where you stand today.</span></div>
      </div>
    </div>
  );
}

// ─── 8 · THE EXTENDED LAW — email names its zone ───
function ConfirmationEmail() {
  return (
    <div className="tz-email tz">
      <div className="tz-email-bar">
        <span className="dots"><i style={{ background: "#f0ad4e" }} /><i style={{ background: "#5cb85c" }} /><i style={{ background: "#d9534f" }} /></span>
        <span style={{ marginLeft: 6 }}>From Heelar · to sasha@hey.com</span>
      </div>
      <div className="tz-email-scroll">
        <div className="tz-email-card">
          <div className="tz-email-top">
            <span className="wm"><GStar size={22} />Heelar</span>
            <div className="loc">Locale · en-GB · times resolved for your zone</div>
          </div>
          <div className="tz-email-body">
            <h2>You're booked with <em>Maya</em></h2>
            <p className="lead">A quiet hour is held for you. The video link arrives an hour before — nothing to prepare, just arrive.</p>

            <div className="tz-email-when">
              <div className="k">{TZ.clock({ width: 13, height: 13 })}When</div>
              <div className="v">Thursday 10:00 <span className="z">WITA</span></div>
              <div className="sub">17:00 for Maya — she's in London. Your calendar invite carries the zone, so it lands right wherever you open it.</div>
            </div>

            <span className="tz-email-btn">{TZ.video({ width: 16, height: 16 })}View your booking</span>

            <div className="tz-email-foot">
              Every time we send names its zone — in this email, in your reminders, and in the calendar file attached. Didn't book this? <a href="#">Let us know</a> and we'll look into it.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 8b · the .ics + push — comms surface ───
function CommsStack() {
  return (
    <div className="tz-screen tz">
      <StatusBar time="10:24" />
      <Head title="Added to calendar" />
      <div className="tz-body scroll">
        <div className="tz-section-label" style={{ marginTop: 4 }}>Calendar file · TZID-correct</div>
        <div className="tz-ics">
          <div className="tz-ics-top">
            <span className="ical"><span className="m">JUN</span><span className="d">19</span></span>
            <div>
              <div className="it">Breathwork with Maya</div>
              <div className="is">Thursday · 10:00–11:00</div>
            </div>
          </div>
          <div className="tz-ics-row">{TZ.clock({})}<span>Starts <strong style={{ fontWeight: 600 }}>10:00 WITA</strong> — never a naked time</span></div>
          <div className="tz-ics-row">{TZ.globe({})}<span>TZID</span><span className="mono">Asia/Makassar</span></div>
          <div className="tz-ics-row">{TZ.video({})}<span>Video room link included</span></div>
        </div>

        <div className="tz-section-label">How it reads everywhere</div>
        <div className="tz-push" style={{ background: "var(--bg-surface)" }}>
          <span className="pic"><GStar size={16} /></span>
          <div className="pmid">
            <div className="ph"><span>Push</span><span className="ago">1h before</span></div>
            <div className="pb">Maya at 10:00 WITA — your video room is ready.</div>
          </div>
        </div>
        <div className="tz-push" style={{ background: "var(--bg-surface)", marginTop: 10 }}>
          <span className="pic" style={{ background: "var(--accent-circle)" }}>{TZ.mail({ width: 16, height: 16, style: { color: "#fff" } })}</span>
          <div className="pmid">
            <div className="ph"><span>Email</span><span className="ago">just now</span></div>
            <div className="pb">"Thursday 10:00 WITA" — recipient-local, always, the AD2b law extended to everything.</div>
          </div>
        </div>

        <div className="tz-hint" style={{ marginTop: 16 }}>{TZ.info({})}<span>Emails, pushes, and the <em>.ics</em> all name the zone. One law, every surface.</span></div>
      </div>
    </div>
  );
}

Object.assign(window, { DstReminder, DstPush, AvailabilityEditor, BookingsAfterTravel, ConfirmationEmail, CommsStack });
