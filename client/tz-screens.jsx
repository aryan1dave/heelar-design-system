/* global React, TZ, GStar, Dot, Zone, StatusBar, Head */
// ════════════════════════════════════════════════════════════════════
// TIMEZONE CLARITY (CD25) · states 1–4
//   1 · the timezone setting + the traveling moment
//   2 · clarity at booking — the confirm card (3 anchor rules)
//   3 · the rhythm line, anchored
//   4 · event cards everywhere
// ════════════════════════════════════════════════════════════════════

// ─── 1 · THE TIMEZONE SETTING (client / practitioner) ───
function SettingScreen({ who = "client" }) {
  const studio = who === "practitioner";
  return (
    <div className="tz-screen tz">
      <StatusBar time="10:02" />
      <Head title="Your times" />
      <div className="tz-body scroll">
        <div className="tz-set-hero">
          <h1>{studio ? <>Your <em>studio</em> time</> : <>The time everything <em>shows in</em></>}</h1>
          <p>{studio
            ? "Your availability is anchored to a declared studio timezone — not the device you happen to be holding. Travel won't quietly move your Tuesdays."
            : "Bookings, reminders, and journey letters all arrive in this zone. We follow your device unless you'd rather pin it."}</p>
        </div>

        <div className="tz-section-label">{studio ? "Studio timezone" : "How we show times"}</div>
        <div className="tz-opt on">
          <span className="tz-radio" />
          <div className="mid">
            <div className="ot">Automatic {TZ.globe({ width: 14, height: 14, style: { color: "var(--fg-4)" } })}</div>
            <div className="os">{studio ? "Anchored to Asia/Makassar" : "Follows your device"}</div>
          </div>
          <span className="now">{studio ? "WITA" : "Now WITA"}</span>
        </div>
        <div className="tz-opt">
          <span className="tz-radio" />
          <div className="mid">
            <div className="ot">Set it myself</div>
            <div className="os">Pin a zone — it won't change when you travel</div>
          </div>
        </div>

        <div className="tz-hint">{TZ.info({})}<span>{studio
          ? <>This is the zone your <em>clients</em> see converted from. Your Tuesdays stay Bali Tuesdays unless you change it here.</>
          : <>We detected <em>Asia/Makassar (WITA)</em> from your device. Pin a zone above if you'd rather it held still.</>}</span></div>

        {studio && <>
          <div className="tz-section-label">Search a zone</div>
          <input className="tz-search" placeholder="Search city or zone…" />
          {[["Asia/Makassar · GMT+8 (WITA)", "Your studio", true], ["Europe/London · GMT+1 (BST)", "", false], ["America/New_York · GMT-4", "", false]].map(([t, s, on]) => (
            <div key={t} className={"tz-opt" + (on ? " on" : "")}><span className="tz-radio" /><div className="mid"><div className="ot">{t}</div>{s && <div className="os">{s}</div>}</div></div>
          ))}
        </>}
      </div>
    </div>
  );
}

// ─── 1b · THE TRAVELING MOMENT — one quiet toast, once ───
function TravelToast() {
  return (
    <div className="tz-screen tz">
      <StatusBar time="08:14" />
      <Head title="Today" zone="GST" />
      <div className="tz-body tz-faded">
        <div className="tz-today-hero">
          <img src="https://images.unsplash.com/photo-1502790671504-542ad42d5189?w=900&h=700&fit=crop" alt="" />
          <span className="scrim" />
          <div className="cap">
            <span className="e"><GStar size={11} />A quiet beginning</span>
            <h2>One hour with Aaron this evening</h2>
          </div>
        </div>
        <div className="tz-ev session" style={{ marginTop: 14 }}>
          <span className="bar" />
          <div className="ebody">
            <div className="etype">Session · 1:1</div>
            <div className="etitle">Breathwork with Aaron Cole</div>
            <div className="ewhen"><span className="t">Today · 17:00</span><Zone>your time · GST</Zone></div>
          </div>
        </div>
      </div>
      <div className="tz-toast">
        <span className="tic">{TZ.plane({})}</span>
        <div className="tmid">
          <div className="tt">You're in <b>Dubai (GST)</b> now — times now show in your local time.</div>
          <div className="ta">
            <button className="keep">Keep WITA</button>
            <button className="ok">Got it</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 1c · PRACTITIONER travel question — keep studio time or switch anchor ───
function PractitionerTravel() {
  return (
    <div className="tz-screen tz">
      <StatusBar time="08:14" />
      <Head title="Availability" zone="Studio · WITA" />
      <div className="tz-body">
        <div className="tz-card" style={{ marginTop: 6 }}>
          <span className="tz-eye green"><GStar size={11} />You seem to have travelled</span>
          <h3 style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-.02em", margin: "12px 0 8px", lineHeight: 1.25 }}>You're in <em>London</em> — keep your studio time?</h3>
          <p style={{ fontSize: 13.5, color: "var(--fg-3)", lineHeight: 1.55 }}>Your availability is anchored to <b style={{ color: "var(--fg-2)", fontWeight: 600 }}>Asia/Makassar</b>. Keep it, and your Tuesdays stay Bali Tuesdays for every client. Switch, and your slots move to London.</p>

          <div className="tz-opt on" style={{ marginTop: 16 }}>
            <span className="tz-radio" />
            <div className="mid"><div className="ot">Keep studio time {TZ.globe({ width: 14, height: 14, style: { color: "var(--fg-4)" } })}</div><div className="os">Slots stay anchored to Makassar (WITA)</div></div>
          </div>
          <div className="tz-opt">
            <span className="tz-radio" />
            <div className="mid"><div className="ot">Switch anchor to London</div><div className="os">Every slot shifts to Europe/London (BST)</div></div>
          </div>
          <button className="tz-cta" style={{ marginTop: 18 }}>{TZ.check({})}Keep studio time</button>
          <div className="tz-hint" style={{ marginTop: 14 }}>{TZ.info({})}<span>We only ask once. You can change your studio timezone any time in availability settings.</span></div>
        </div>
      </div>
    </div>
  );
}

// ─── 2 · CLARITY AT BOOKING — the confirm card ───
// kind: 'inperson' | 'online' | 'local'
function BookingConfirm({ kind = "online" }) {
  const inperson = kind === "inperson";
  const online = kind === "online";
  return (
    <div className="tz-screen tz">
      <StatusBar time="10:24" />
      <Head title="Booked" />
      <div className="tz-body scroll">
        <div className="tz-confirm">
          <div className="tz-confirm-mark">{TZ.check({})}</div>
          <h3>{inperson ? <>Your seat is <em>saved</em></> : <>You're <em>booked</em></>}</h3>
          <div className="sub">{inperson
            ? "Maya will see you at the barn. The room holds 14."
            : "Maya will send the video link an hour before."}</div>

          {/* the hero WHEN line — the anchor rule per event kind */}
          {inperson ? (
            <div className="tz-when venue">
              <div className="wlbl">{TZ.pin({ width: 13, height: 13 })}Venue time — always</div>
              <div className="whero">Thursday · 17:00 <span className="z">venue time</span></div>
              <div className="wvenue">{TZ.pin({})}The Yoga Barn, Ubud</div>
              <div className="wsecond">{TZ.clock({})}<span>≈ your <b>17:00</b> too — you're both in Bali this week</span></div>
            </div>
          ) : (
            <div className="tz-when">
              <div className="wlbl">{TZ.clock({ width: 13, height: 13 })}Your time</div>
              <div className="whero">Thursday · 10:00 <span className="z">WITA</span></div>
              {online && <div className="wsecond">{TZ.video({})}<span><b>17:00 for Maya</b> — she's in London</span></div>}
            </div>
          )}

          <div className="tz-recap">
            <div className="tz-recap-row">
              <span className="tz-recap-ic">{inperson ? TZ.users({}) : TZ.video({})}</span>
              <div><div className="tz-recap-k">{inperson ? "In person" : "Online"}</div><div className="tz-recap-v">{inperson ? "Sound bath — bring a layer for the cool-down" : "A private video room, link arrives by email"}</div></div>
            </div>
            <div className="tz-recap-row">
              <span className="tz-recap-ic">{TZ.cal({})}</span>
              <div><div className="tz-recap-k">Calendar</div><div className="tz-recap-v">Added with the right zone — <em>{inperson ? "17:00 WITA" : "10:00 WITA"}</em></div></div>
            </div>
            <div className="tz-recap-row">
              <span className="tz-recap-ic">{TZ.bell({})}</span>
              <div><div className="tz-recap-k">Reminder</div><div className="tz-recap-v">The morning of, and 1 hour before</div></div>
            </div>
          </div>

          <button className="tz-cta">{TZ.cal({})}Add to calendar</button>
          <span className="tz-ghostlink">Manage this booking</span>
        </div>
      </div>
    </div>
  );
}

// ─── 3 · THE RHYTHM LINE, ANCHORED ───
function RhythmScreen() {
  return (
    <div className="tz-screen tz">
      <StatusBar time="18:06" />
      <Head title="Circle" onLight />
      <div className="tz-body scroll">
        <div className="tz-circle-hero">
          <img src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=900&h=600&fit=crop" alt="" />
          <span className="scrim" />
          <div className="cap">
            <span className="e"><GStar size={11} />Your circle</span>
            <h2>The Sunday Sitting</h2>
          </div>
        </div>

        {/* anchor stated, conversion personal — a member knows both truths */}
        <div className="tz-rhythm">
          <div className="rl">{TZ.repeat({ width: 13, height: 13 })}Your rhythm</div>
          <div className="ranchor">First Sunday of the month · <span className="a">10:00 London time</span></div>
          <div className="ryou">18:00 for you</div>
          <div className="rnote">Anchored to where Priya holds it — converted to your zone (GST) so you always know both.</div>
        </div>

        <div className="tz-nextrow">
          <img className="av" src="https://i.pravatar.cc/88?img=45" alt="" />
          <div style={{ flex: 1 }}>
            <div className="nm">Next gathering · Sun 6 Jul</div>
            <div className="ns">In 24 days · 18:00 your time</div>
          </div>
          {TZ.chevR({ width: 18, height: 18, style: { color: "var(--fg-4)" } })}
        </div>

        <div className="tz-section-label">Held by</div>
        <div className="tz-nextrow" style={{ marginTop: 0 }}>
          <img className="av" src="https://i.pravatar.cc/88?img=32" alt="" />
          <div style={{ flex: 1 }}>
            <div className="nm">Priya Anand</div>
            <div className="ns">In London · 5 hours behind you</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 4 · EVENT CARDS EVERYWHERE — chip only when ambiguity bites ───
function EventCards() {
  return (
    <div className="tz-screen tz">
      <StatusBar time="10:02" />
      <Head title="Find" zone="WITA" />
      <div className="tz-body scroll">
        <div className="tz-section-label" style={{ marginTop: 4 }}>This week · in your time</div>

        {/* normal local event — no chip, clarity without clutter */}
        <div className="tz-ev session">
          <span className="bar" />
          <div className="ebody">
            <div className="etype">Session · 1:1</div>
            <div className="etitle">Breathwork with Aaron Cole</div>
            <div className="ewhen"><span className="t">Tomorrow · 09:30</span></div>
          </div>
        </div>

        {/* in-person — venue time, chip ALWAYS */}
        <div className="tz-ev workshop">
          <span className="bar" />
          <img className="ethumb" src="https://images.unsplash.com/photo-1591291621164-2c6367723315?w=200&h=200&fit=crop" alt="" />
          <div className="ebody">
            <div className="etype">Workshop · in person</div>
            <div className="etitle">Crystal bowl sound bath</div>
            <div className="ewhen"><span className="t">Thu · 17:00</span><Zone kind="venue">{TZ.pin({})}venue · Ubud</Zone></div>
          </div>
        </div>

        {/* online cross-zone — chip because the practitioner is far */}
        <div className="tz-ev circle">
          <span className="bar" />
          <div className="ebody">
            <div className="etype">Circle · online</div>
            <div className="etitle">The Sunday Sitting</div>
            <div className="ewhen"><span className="t">Sun · 18:00</span><Zone>your time</Zone></div>
          </div>
        </div>

        {/* cross-DST week — chip flags the ambiguity */}
        <div className="tz-ev course">
          <span className="bar" />
          <div className="ebody">
            <div className="etype">Course · live call</div>
            <div className="etitle">Tending the Mind · week 4</div>
            <div className="ewhen"><span className="t">Fri · 14:00</span><Zone kind="amber">{TZ.warn({})}clocks change this week</Zone></div>
          </div>
        </div>

        <div className="tz-hint" style={{ marginTop: 16 }}>{TZ.info({})}<span>Times read in <em>your</em> zone. The zone tag appears only when travel, a venue, or a clock change could make it ambiguous.</span></div>
      </div>
    </div>
  );
}

Object.assign(window, { SettingScreen, TravelToast, PractitionerTravel, BookingConfirm, RhythmScreen, EventCards });
