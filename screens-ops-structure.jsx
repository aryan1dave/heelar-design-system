/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// OPS — Structure: recurring series, capacity & waitlist, co-host,
// post-publish "you made a thing" moment, empty state.
// ════════════════════════════════════════════════════════════════

const { HeelarStar, TopBar, Phases } = EditorialShared;

// ─────────────────────────────────────────────────────────────
// 1 · Recurring series
// Lives inside the Availability / When phases. A toggle reveals
// rhythm controls — weekly, every other Saturday, three Sundays.
// ─────────────────────────────────────────────────────────────
const RecurringSeries = () => (
  <div className="ed session">
    <TopBar saved="Saved 1s ago" crumb="setting your rhythm" />
    <div className="ed-body">
      <Phases phases={["Intent","Description","Shape","Availability","Logistics","Exchange","Care touches","Review"]} active={3} />
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>Phase four · the rhythm</span></div>
            <h1 className="ed-h1">Once, or <em>weekly</em>?</h1>
            <p className="ed-lede">Some sessions land best as a one-off. Others want a rhythm. Pick the shape — Heelar handles the rest, including week-to-week reminders.</p>

            <div className="rec-shape-row">
              <button className="rec-shape">
                <div className="rec-glyph one">·</div>
                <div className="rec-name">One time</div>
                <p>A single date. Use this for retreats and pop-ups.</p>
              </button>
              <button className="rec-shape sel">
                <div className="rec-glyph rec"><span/><span/><span/><span/></div>
                <div className="rec-name">Weekly · ongoing</div>
                <p>Same day, same time, every week. Clients book one or many.</p>
              </button>
              <button className="rec-shape">
                <div className="rec-glyph rec"><span/><span/><span/></div>
                <div className="rec-name">A series · fixed dates</div>
                <p>Three Saturdays, four Mondays. People sign up for the arc.</p>
              </button>
            </div>

            <div className="rec-rhythm">
              <div className="rec-rhythm-head">Weekly · ongoing</div>
              <div className="rec-rhythm-row">
                <div className="ed-field inline">
                  <label className="ed-field-label"><span>Day</span></label>
                  <div className="rec-days">
                    {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i) => (
                      <button key={d} className={`rec-day ${i===1 || i===5 ? "sel":""}`}>{d}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="rec-rhythm-row">
                <div className="ed-field inline">
                  <label className="ed-field-label"><span>Time</span></label>
                  <div className="rec-times">
                    <span className="rec-time">Tue · 6:30 pm</span>
                    <span className="rec-time">Sat · 10:00 am</span>
                    <button className="rec-time-add">+ Add a time</button>
                  </div>
                </div>
              </div>
              <div className="rec-rhythm-row">
                <div className="ed-field inline">
                  <label className="ed-field-label"><span>Starting</span></label>
                  <span className="rec-pill">Tue, May 12</span>
                </div>
                <div className="ed-field inline">
                  <label className="ed-field-label"><span>Ends</span></label>
                  <div className="rec-end-opts">
                    <button className="rec-end sel">No end · ongoing</button>
                    <button className="rec-end">After 12 weeks</button>
                    <button className="rec-end">On a date…</button>
                  </div>
                </div>
              </div>
              <div className="rec-rhythm-row">
                <div className="ed-field inline">
                  <label className="ed-field-label"><span>Skip these dates</span><span className="help">holidays, travel</span></label>
                  <div className="rec-skips">
                    <span className="rec-skip">May 26 · Memorial Day</span>
                    <span className="rec-skip">Jul 4 · travelling</span>
                    <button className="rec-skip add">+ a date</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rec-cal">
              <div className="rec-cal-head">May 2026 · what people will see</div>
              <div className="rec-cal-grid">
                {["S","M","T","W","T","F","S"].map(d => <div key={d} className="rec-cal-dh">{d}</div>)}
                {Array.from({length: 35}).map((_,i) => {
                  const day = i - 4; // May 1 starts on Friday
                  const isMonth = day >= 1 && day <= 31;
                  const dow = i % 7;
                  const isSlot = isMonth && (dow === 2 || dow === 6) && day >= 12;
                  const isSkip = isMonth && day === 26;
                  return (
                    <div key={i} className={`rec-cal-cell ${!isMonth ? "off":""} ${isSlot && !isSkip ? "slot":""} ${isSkip ? "skip":""}`}>
                      <span>{isMonth ? day : ""}</span>
                      {isSlot && !isSkip && <em>open</em>}
                      {isSkip && <em className="skipl">skip</em>}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="ed-foot">
              <button className="ed-btn">← Back</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Save & exit</button>
              <button className="ed-btn primary">Continue →</button>
            </div>
          </div>

          <div className="ops-side">
            <div className="ops-side-block">
              <div className="ops-side-head">What this generates</div>
              <ul className="ops-flow">
                <li>14 bookable slots over the next 12 weeks</li>
                <li>Auto-extends as weeks pass — never runs out</li>
                <li>Automatic reminder to clients each week</li>
                <li>One client can book a "package of 4" at a time</li>
              </ul>
            </div>
            <div className="ops-side-block soft">
              <p className="ops-care"><em>A weekly rhythm out-earns one-offs by 3–4×, but only if it's something you can hold week after week.</em> If you'd rather be more deliberate, fixed series are kinder to your calendar.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 2 · Capacity & waitlist (workshop view)
// ─────────────────────────────────────────────────────────────
const CapacityWaitlist = () => (
  <div className="ed workshop">
    <TopBar saved="Saved 4s ago" crumb="setting capacity" />
    <div className="ed-body">
      <Phases phases={["Intent","Description","When","Capacity","What you'll need","Pricing","Pre & post","Review"]} active={3} />
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>Phase four · how many</span></div>
            <h1 className="ed-h1">A room of <em>twelve</em>.</h1>
            <p className="ed-lede">Workshop intimacy comes from size. Pick a number you can actually hold — Heelar will softly close registration when it's met.</p>

            <div className="cap-shape">
              <div className="cap-row">
                <span className="cap-lbl">Maximum</span>
                <div className="cap-stepper">
                  <button>−</button>
                  <strong>12</strong>
                  <button>+</button>
                </div>
                <span className="cap-hint"><em>Most healers cap workshops at 8–15.</em></span>
              </div>
              <div className="cap-row">
                <span className="cap-lbl">Minimum to run</span>
                <div className="cap-stepper">
                  <button>−</button>
                  <strong>4</strong>
                  <button>+</button>
                </div>
                <span className="cap-hint">If under by 24h, Heelar gently asks: run, postpone, or cancel?</span>
              </div>
            </div>

            <div className="cap-block">
              <div className="cap-block-head">
                <h3>Waitlist</h3>
                <div className="ed-toggle on" />
              </div>
              <p className="hint">When the room is full, people can join a waitlist. If a spot opens, the next on the list gets <em>30 minutes</em> to confirm.</p>

              <div className="cap-waitlist-rules">
                <div className="row"><span>Hold time when a seat opens</span>
                  <div className="ed-segment">
                    <button>15m</button>
                    <button className="sel">30m</button>
                    <button>1h</button>
                    <button>4h</button>
                  </div>
                </div>
                <div className="row"><span>Auto-charge when offered</span>
                  <div className="ed-segment">
                    <button>Yes</button>
                    <button className="sel">Ask first</button>
                  </div>
                </div>
                <div className="row"><span>Cap waitlist at</span>
                  <div className="cap-stepper sm"><button>−</button><strong>10</strong><button>+</button></div>
                </div>
              </div>
            </div>

            {/* Live state — what it looks like once people are in the room */}
            <div className="cap-live">
              <div className="cap-live-head">
                <h3>Right now</h3>
                <span className="ops-singlepath inline">live · last updated 2m ago</span>
              </div>
              <div className="cap-room">
                {Array.from({length: 12}).map((_,i) => (
                  <div key={i} className={`cap-seat ${i < 9 ? "filled" : i === 9 ? "soft":""}`}>
                    <span/>
                  </div>
                ))}
              </div>
              <div className="cap-live-meta">
                <div><strong>9 of 12</strong> · seats filled</div>
                <div><strong>1</strong> · sliding scale seat held</div>
                <div><strong>0</strong> · waitlist (no one yet)</div>
              </div>
            </div>

            <div className="ed-foot">
              <button className="ed-btn">← Back</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Save & exit</button>
              <button className="ed-btn primary">Continue →</button>
            </div>
          </div>

          <div className="ops-side">
            <div className="ops-side-block">
              <div className="ops-side-head">When the room fills</div>
              <ul className="ops-flow">
                <li>Listing shows <em>"Full · join waitlist"</em></li>
                <li>People can join with one tap</li>
                <li>If a seat opens, next person is offered it for 30 min</li>
                <li>If they don't take it, it rolls to the next</li>
                <li>You get a quiet daily summary</li>
              </ul>
            </div>
            <div className="ops-side-block soft">
              <p className="ops-care"><em>A short waitlist (5–10) is healthy.</em> A long one starts to feel like loss. Heelar caps yours at 10 by default.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 3 · Co-host / multi-practitioner
// ─────────────────────────────────────────────────────────────
const CoHost = () => (
  <div className="ed workshop">
    <TopBar saved="Saved 1s ago" crumb="adding a co-host" />
    <div className="ed-body">
      <div className="ops-singlepath">Workshop · Spring Reset · co-host setup</div>
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>Two people, one room</span></div>
            <h1 className="ed-h1">Holding it <em>together</em>.</h1>
            <p className="ed-lede">Workshops co-led with another practitioner often land deeper. Add Anya — she'll see this in her drafts, edit her bio, and split goes through Stripe automatically.</p>

            <div className="ch-current">
              <div className="ch-host">
                <div className="ch-avatar primary">M</div>
                <div className="ch-meta">
                  <div className="ch-name">Maya Caldwell <span className="ch-role">Lead</span></div>
                  <div className="ch-sub">Sound healing · breathwork · 4y on Heelar</div>
                </div>
                <div className="ch-share">
                  <span className="ed-pct">60%</span>
                  <span className="ch-paid">$ payouts to Maya</span>
                </div>
              </div>

              <div className="ch-host added">
                <div className="ch-avatar second">A</div>
                <div className="ch-meta">
                  <div className="ch-name">Anya Reese <span className="ch-role second">Co-host</span></div>
                  <div className="ch-sub">Somatic therapy · trauma-informed · invited Apr 30</div>
                  <div className="ch-state"><em>Awaiting Anya's confirmation.</em> She'll see your invite in her Studio drafts.</div>
                </div>
                <div className="ch-share">
                  <span className="ed-pct">40%</span>
                  <span className="ch-paid">$ payouts to Anya</span>
                </div>
                <button className="t-x">×</button>
              </div>
            </div>

            <div className="ed-field">
              <label className="ed-field-label"><span>Add another co-host</span></label>
              <input className="ed-input" placeholder="search by name, @handle, or email…" />
            </div>

            <div className="ch-rules">
              <div className="ch-rules-head">How splits work</div>
              <div className="ch-split-bar">
                <div className="seg primary" style={{width:"60%"}}>Maya · 60%</div>
                <div className="seg second" style={{width:"40%"}}>Anya · 40%</div>
              </div>
              <p className="hint">Stripe splits payouts automatically — neither of you ever holds the other's money. Heelar's fee comes off the top.</p>

              <div className="ch-perms">
                <div className="ch-perm-head">What can Anya do?</div>
                <label className="ch-perm"><input type="checkbox" defaultChecked /><span>Edit description, photos, what to bring</span></label>
                <label className="ch-perm"><input type="checkbox" defaultChecked /><span>Message attendees</span></label>
                <label className="ch-perm"><input type="checkbox" defaultChecked /><span>Open the live room</span></label>
                <label className="ch-perm"><input type="checkbox" /><span>Change date, capacity, or price</span></label>
                <label className="ch-perm"><input type="checkbox" /><span>Cancel the workshop</span></label>
              </div>
            </div>

            <div className="ed-field">
              <label className="ed-field-label"><span>A note to Anya with the invite</span></label>
              <textarea className="ed-textarea" rows={3} defaultValue="Anya — I'd love to hold Spring Reset with you. The somatic work would land beautifully with the breath. 60/40 split. Take a look and tell me what you'd change." />
            </div>

            <div className="ed-foot">
              <button className="ed-btn">← Back to workshop</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Save without inviting</button>
              <button className="ed-btn primary">Send invite to Anya</button>
            </div>
          </div>

          <div className="ops-side">
            <div className="ops-side-block">
              <div className="ops-side-head">On the listing</div>
              <div className="ch-preview-card">
                <div className="ch-preview-cover" />
                <div className="ch-preview-body">
                  <div className="ch-preview-type"><HeelarStar size={9} color="var(--orange-600)" /> Workshop</div>
                  <div className="ch-preview-title">Spring Reset</div>
                  <div className="ch-preview-pair">
                    <span className="ch-preview-av primary">M</span>
                    <span className="ch-preview-av second">A</span>
                    <em>Held by Maya & Anya</em>
                  </div>
                  <div className="ch-preview-fact">Sat May 17 · 2 hours · $60</div>
                </div>
              </div>
            </div>
            <div className="ops-side-block soft">
              <p className="ops-care"><em>Co-led workshops earn 1.6× more on average — but only when both bios are present.</em> Anya's profile will be pulled in once she confirms.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 4 · Post-publish moment — "you made a thing"
// The screen that comes after Review → Publish. The most satisfying
// moment in the whole flow; deserves its own visual signature.
// ─────────────────────────────────────────────────────────────
const PostPublish = () => (
  <div className="ed session post">
    <TopBar saved="Live since just now" crumb="published" />
    <div className="ed-body">
      <div className="post-canvas">
        <div className="post-glow"><div /><div /><div /></div>

        <div className="post-eyebrow">
          <HeelarStar size={14} />
          <span>Published · just now</span>
        </div>

        <h1 className="post-title">It's <em>out</em> in the world.</h1>
        <p className="post-lede">"Sound healing — Reset & rest" is on your studio page and discoverable across Heelar. <em>Take a breath.</em> Here's what you can do next.</p>

        <div className="post-card-row">
          {/* The new card, cinema-sized */}
          <div className="post-cardwrap">
            <div className="post-card">
              <div className="post-card-cover">
                {window.HeelarCover ? <window.HeelarCover type="session" seed={2} aspect="5 / 4" /> : null}
              </div>
              <div className="post-card-body">
                <div className="post-card-type"><HeelarStar size={10} color="var(--royale-green)" /><span>Session</span><span className="dot">·</span><span className="rating">★ new</span></div>
                <div className="post-card-title">A 60-minute sound bath for nervous-system release</div>
                <div className="post-card-fact">Online · weekly · Tuesdays & Saturdays</div>
                <div className="post-card-price"><span>$45</span><em> · sliding scale up to $120</em></div>
                <div className="post-card-cta">Book a time →</div>
              </div>
            </div>
            <em className="post-card-foot">This is what people will see in the For You feed.</em>
          </div>

          {/* Right column — share + next */}
          <div className="post-actions">
            <div className="post-block">
              <div className="post-block-head">Share it</div>
              <div className="post-share-row">
                <button className="post-share">
                  <div className="ic">↗</div>
                  <div className="copy"><strong>Copy link</strong><em>heelar.co/maya/sound-healing</em></div>
                </button>
                <button className="post-share">
                  <div className="ic ig">○</div>
                  <div className="copy"><strong>Story-ready image</strong><em>portrait · with cover</em></div>
                </button>
                <button className="post-share">
                  <div className="ic">@</div>
                  <div className="copy"><strong>Write to past clients</strong><em>23 people who'd love this</em></div>
                </button>
              </div>
            </div>

            <div className="post-block">
              <div className="post-block-head">See it as a client would</div>
              <button className="post-preview-btn">
                <div className="ic">👁</div>
                <div className="copy"><strong>Preview as a member →</strong><em>walks the page, the booking flow, the recap</em></div>
              </button>
            </div>

            <div className="post-block soft">
              <div className="post-block-head">What's next</div>
              <ul className="post-next">
                <li><span className="g">·</span><strong>Open availability</strong> on your studio calendar</li>
                <li><span className="g">·</span><strong>Add a co-host</strong> — pair with Anya for breathwork</li>
                <li><span className="g">·</span><strong>Make a $25 gift code</strong> for first-timers</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="post-foot">
          <button className="ed-btn ghost">Make another offering</button>
          <span className="ed-flex" />
          <button className="ed-btn">Edit this</button>
          <button className="ed-btn primary">Open my studio →</button>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 5 · Empty / first-run picker state
// What Maya sees the very first time she opens the studio with
// nothing on her shelf yet.
// ─────────────────────────────────────────────────────────────
const FirstRunPicker = () => (
  <div className="ed firstrun">
    <TopBar saved="—" crumb="your studio · day one" />
    <div className="ed-body">
      <div className="fr-canvas">
        <div className="fr-eyebrow"><HeelarStar size={12} /><span>Welcome, Maya</span></div>
        <h1 className="fr-title">A blank <em>shelf</em>, on purpose.</h1>
        <p className="fr-lede">Heelar holds your offerings the way a gallery holds work — empty, until you put something on it. <em>Start with one. The others can wait.</em></p>

        <div className="fr-shelf">
          <div className="fr-shelf-bar" />
          <div className="fr-shelf-empty">
            <em>Nothing here yet.</em>
            <span>Your first offering will sit right here.</span>
          </div>
        </div>

        <div className="fr-paths">
          <button className="fr-path featured">
            <div className="fr-path-num">1</div>
            <div className="fr-path-name">Start with what you do most</div>
            <p>A 1:1 healing session — the most loved shape on Heelar. <em>About 15 minutes.</em></p>
            <div className="fr-path-cta">Begin a session →</div>
          </button>
          <button className="fr-path">
            <div className="fr-path-num">2</div>
            <div className="fr-path-name">Help me choose</div>
            <p>Three short questions, then Heelar suggests the best first offering.</p>
            <div className="fr-path-cta">Ask Heelar →</div>
          </button>
          <button className="fr-path">
            <div className="fr-path-num">3</div>
            <div className="fr-path-name">Browse all seven shapes</div>
            <p>Session · Course · Workshop · Circle · Video · Audio · Article</p>
            <div className="fr-path-cta">See the shelf →</div>
          </button>
        </div>

        <div className="fr-meta">
          <div className="fr-meta-block">
            <div className="fr-meta-head">Before you publish anything</div>
            <ul>
              <li>· Studio profile <span className="dot">half-done</span></li>
              <li>· Bio + photo</li>
              <li>· Stripe payouts <span className="dot warn">not yet</span></li>
              <li>· Refund policy <span className="dot warn">not yet</span></li>
            </ul>
            <button className="ed-btn ghost sm">Finish profile →</button>
          </div>
          <div className="fr-meta-block soft">
            <div className="fr-meta-head">A note from Heelar</div>
            <p><em>Your first offering doesn't need to be your best work.</em> It just needs to exist. The shelf gets easier to fill once something's on it.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

window.OpsStructure = { RecurringSeries, CapacityWaitlist, CoHost, PostPublish, FirstRunPicker };
