/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// OPS — Edit-existing entry, Unpublish/Archive/Delete, Reschedule,
// Cancel-with-attendees. All use the editorial chrome but reframed
// as "tending to a thing already in the world", not creating one.
// ════════════════════════════════════════════════════════════════

const { HeelarStar, TopBar, Phases } = EditorialShared;

// ─────────────────────────────────────────────────────────────
// Helper — modal-on-canvas (a soft confirmation overlay that sits
// inside the editor, not a browser alert). Used for unpublish,
// archive, delete, cancel-workshop, etc.
// ─────────────────────────────────────────────────────────────
const OpsScrim = ({ children }) => (
  <div className="ops-scrim">
    <div className="ops-scrim-bg" />
    {children}
  </div>
);

// ─────────────────────────────────────────────────────────────
// 1 · Edit existing offering — entry state
// You opened "Sound healing — Reset & rest" from your Studio. It's
// already live. Five future sessions are booked. You're not making
// a new thing; you're tending to one already in the world.
// ─────────────────────────────────────────────────────────────
const EditExisting = () => (
  <div className="ed session">
    <TopBar saved="All changes saved" crumb="editing a published offering" />
    <div className="ed-body">
      <Phases phases={["Intent","Description","Shape","Availability","Logistics","Exchange","Care touches","Review"]} active={1} />
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            {/* Live banner — the thing about an existing offering */}
            <div className="ops-live-banner">
              <div className="dot" />
              <div className="copy">
                <div className="t1"><strong>This session is live.</strong> Five people are already booked.</div>
                <div className="t2">Most edits go out gently — small wording, photo. <em>Schedule, price, or cancellation policy changes</em> trigger a note to people already booked.</div>
              </div>
              <button className="ed-btn sm">View bookings →</button>
            </div>

            <div className="ed-eyebrow">
              <HeelarStar size={12} />
              <span>Editing · phase two</span>
            </div>
            <h1 className="ed-h1">A few <em>true</em> sentences.</h1>
            <p className="ed-lede">You wrote these last spring. They're working — but you can polish anytime.</p>

            <div className="ed-field">
              <label className="ed-field-label">
                <span>Headline</span>
                <span className="help">last edited 4 months ago</span>
              </label>
              <input className="ed-input" defaultValue="A 60-minute sound bath for nervous-system release" />
            </div>

            <div className="ed-field">
              <label className="ed-field-label">
                <span>Description</span>
                <span className="ed-ai"><HeelarStar size={10} /> Refresh with Co-pilot</span>
              </label>
              <textarea className="ed-textarea" rows={5} defaultValue="A held hour of sound — singing bowls, gongs, voice — designed to slow your nervous system down. You'll lie on a mat, eyes closed. I'll guide your breath in, and the sound carries you the rest of the way." />
            </div>

            {/* The "danger row" — only visible when editing */}
            <div className="ops-danger-row">
              <div className="head">Lifecycle</div>
              <div className="opts">
                <button className="ops-danger-btn">Unpublish</button>
                <button className="ops-danger-btn">Archive</button>
                <button className="ops-danger-btn warn">Delete forever</button>
              </div>
              <div className="hint">
                <em>Unpublish</em> hides it from new bookings — already-booked sessions still happen.
                <em> Archive</em> is for things you're done with.
                <em> Delete</em> is permanent — only available if no one is booked.
              </div>
            </div>

            <div className="ed-foot">
              <button className="ed-btn">← Back</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Discard changes</button>
              <button className="ed-btn primary">Save changes</button>
            </div>
          </div>

          {/* Sidebar — what's different about editing */}
          <div className="ops-side">
            <div className="ops-side-block">
              <div className="ops-side-head">This offering</div>
              <div className="ops-meta">
                <div><span>Status</span><strong className="live">Live</strong></div>
                <div><span>Published</span><strong>Mar 14, 2026</strong></div>
                <div><span>Bookings</span><strong>23 to date · 5 upcoming</strong></div>
                <div><span>Earned</span><strong>$1,955 · all-time</strong></div>
                <div><span>Average rating</span><strong>★ 4.9 · 18 reviews</strong></div>
              </div>
            </div>

            <div className="ops-side-block">
              <div className="ops-side-head">Upcoming bookings</div>
              <ul className="ops-bookings">
                <li><span className="who">Anya R.</span><span className="when">Tue · May 12, 6:30pm</span></li>
                <li><span className="who">Carlos M.</span><span className="when">Wed · May 13, 7:30am</span></li>
                <li><span className="who">Jules T.</span><span className="when">Sat · May 16, 10am</span></li>
                <li><span className="who">Priya S.</span><span className="when">Sun · May 17, 9am</span></li>
                <li><span className="who">Kim O.</span><span className="when">Tue · May 19, 6:30pm</span></li>
              </ul>
              <button className="ed-btn sm">Open bookings →</button>
            </div>

            <div className="ops-side-block soft">
              <div className="ops-side-head">Version history</div>
              <ul className="ops-history">
                <li><em>Today</em> · price 75 → 85</li>
                <li><em>Apr 2</em> · description shortened</li>
                <li><em>Mar 14</em> · published</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 2 · Unpublish confirmation
// A soft scrim modal — keeps the editor visible behind, doesn't
// feel like a system alert.
// ─────────────────────────────────────────────────────────────
const UnpublishConfirm = () => (
  <div className="ed session">
    <TopBar saved="Saved a moment ago" crumb="editing a published offering" />
    <div className="ed-body" style={{ position: "relative" }}>
      <Phases phases={["Intent","Description","Shape","Availability","Logistics","Exchange","Care touches","Review"]} active={1} />
      <div className="ed-canvas" style={{ filter: "blur(2px) brightness(0.96)" }}>
        <div className="ed-canvas-grid">
          <div className="ed-col-main"><h1 className="ed-h1" style={{ opacity: 0.5 }}>A few <em>true</em> sentences.</h1></div>
        </div>
      </div>
      <OpsScrim>
        <div className="ops-modal">
          <div className="ops-modal-eyebrow"><HeelarStar size={11} /><span>A pause before</span></div>
          <h2 className="ops-modal-title">Take this <em>down</em>?</h2>
          <p className="ops-modal-lede">No one new will be able to book <strong>Sound healing — Reset & rest</strong>. <em>The five people already booked will keep their times.</em> You can publish it again any time.</p>

          <div className="ops-modal-card">
            <div className="row"><span>What happens</span></div>
            <ul>
              <li>Hidden from your studio page and from search</li>
              <li>5 upcoming bookings stay scheduled and paid</li>
              <li>Past clients can still see their recap pages</li>
              <li>You can republish in one tap</li>
            </ul>
          </div>

          <label className="ops-modal-check">
            <input type="checkbox" defaultChecked />
            <span>Send a soft note to the 5 booked people: <em>"This will still happen — just letting you know I'm pausing new bookings."</em></span>
          </label>

          <div className="ops-modal-foot">
            <button className="ed-btn ghost">Keep it live</button>
            <span className="ed-flex" />
            <button className="ed-btn primary">Unpublish</button>
          </div>
        </div>
      </OpsScrim>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 3 · Delete forever — has the most friction
// ─────────────────────────────────────────────────────────────
const DeleteConfirm = () => (
  <div className="ed session">
    <TopBar saved="Saved a moment ago" crumb="editing a published offering" />
    <div className="ed-body" style={{ position: "relative" }}>
      <Phases phases={["Intent","Description","Shape","Availability","Logistics","Exchange","Care touches","Review"]} active={1} />
      <div className="ed-canvas" style={{ filter: "blur(2px) brightness(0.96)" }}>
        <div className="ed-canvas-grid">
          <div className="ed-col-main"><h1 className="ed-h1" style={{ opacity: 0.5 }}>A few <em>true</em> sentences.</h1></div>
        </div>
      </div>
      <OpsScrim>
        <div className="ops-modal danger">
          <div className="ops-modal-eyebrow"><HeelarStar size={11} /><span>This is permanent</span></div>
          <h2 className="ops-modal-title">Delete <em>Sound healing</em> forever?</h2>
          <p className="ops-modal-lede">This removes the offering, every draft of it, and disconnects it from past bookings. <em>It cannot be undone.</em></p>

          <div className="ops-modal-card warn">
            <div className="row"><span>You can't delete this yet.</span></div>
            <ul className="warn">
              <li>5 people have upcoming bookings — please reschedule or cancel them first</li>
              <li>You have $1,955 in past earnings linked to this offering — those records stay even after delete</li>
            </ul>
            <button className="ed-btn sm">Open bookings →</button>
          </div>

          <div className="ops-modal-card soft">
            <div className="row"><span>If you want it out of the way</span></div>
            <p>You can <strong>archive</strong> it instead — it leaves your studio shelf, past records stay readable, and you can pull it back any time.</p>
          </div>

          <label className="ops-modal-typeit disabled">
            <span>To delete, type the offering's name:</span>
            <input className="ed-input" placeholder="Sound healing — Reset & rest" disabled />
          </label>

          <div className="ops-modal-foot">
            <button className="ed-btn ghost">Cancel</button>
            <span className="ed-flex" />
            <button className="ed-btn">Archive instead</button>
            <button className="ed-btn primary danger" disabled>Delete forever</button>
          </div>
        </div>
      </OpsScrim>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 4 · Reschedule a single booked session
// ─────────────────────────────────────────────────────────────
const Reschedule = () => (
  <div className="ed session">
    <TopBar saved="—" crumb="rescheduling a session" />
    <div className="ed-body">
      <div className="ops-singlepath">Booking · Anya R · Tuesday, May 12 → reschedule</div>
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>One client, one move</span></div>
            <h1 className="ed-h1">A new time for <em>Anya</em>.</h1>
            <p className="ed-lede">Pick from your open slots. Anya's notified gently — your message goes out together with the new time.</p>

            <div className="ops-resched-current">
              <div className="lbl">Currently booked</div>
              <div className="time"><strong>Tuesday, May 12</strong> · 6:30 — 7:30 pm</div>
              <div className="meta">Booked Apr 8 · paid $85 · sliding scale tier 2</div>
            </div>

            <div className="ed-field">
              <label className="ed-field-label">
                <span>New time</span>
                <span className="help">your open slots in the next 14 days</span>
              </label>
              <div className="ops-slot-grid">
                {[
                  ["Thu May 14","6:30 pm",false],
                  ["Sat May 16","10 am",true],
                  ["Sat May 16","11:30 am",false],
                  ["Sun May 17","9 am",false],
                  ["Tue May 19","6:30 pm",false],
                  ["Thu May 21","7 am",false],
                  ["Fri May 22","6:30 pm",false],
                  ["Sat May 23","10 am",false],
                ].map(([d,t,sel]) => (
                  <button key={d+t} className={`ops-slot ${sel ? "sel":""}`}>
                    <em>{d}</em>
                    <span>{t}</span>
                  </button>
                ))}
              </div>
              <button className="ed-btn ghost sm">+ Open a new slot just for Anya</button>
            </div>

            <div className="ed-field">
              <label className="ed-field-label">
                <span>A note to Anya</span>
                <span className="ed-ai"><HeelarStar size={10} /> Soften with Co-pilot</span>
              </label>
              <textarea className="ed-textarea" rows={4} defaultValue="Hi Anya — I'm going to be travelling on the 12th. Could we move our session to Saturday the 16th at 10am? I'll be holding the same hour for you, same intention. Let me know if it works." />
            </div>

            <div className="ed-foot">
              <button className="ed-btn">← Cancel</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Send & let her confirm</button>
              <button className="ed-btn primary">Move it now</button>
            </div>
          </div>

          <div className="ops-side">
            <div className="ops-side-block">
              <div className="ops-side-head">Anya's history with you</div>
              <ul className="ops-history small">
                <li><em>Apr 18</em> · session · "Settled and slow"</li>
                <li><em>Mar 22</em> · session · "Held"</li>
                <li><em>Feb 14</em> · first booking</li>
              </ul>
            </div>
            <div className="ops-side-block soft">
              <p className="ops-care"><em>Anya has rescheduled twice before.</em> A short, warm note tends to land best — Heelar will draft one if you'd like.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 5 · Cancel a workshop with paid attendees
// ─────────────────────────────────────────────────────────────
const CancelWorkshop = () => (
  <div className="ed workshop">
    <TopBar saved="—" crumb="cancelling a workshop" />
    <div className="ed-body">
      <div className="ops-singlepath">Workshop · Spring Reset, Sat May 17 · 9 attendees · cancel</div>
      <div className="ed-canvas">
        <div className="ed-canvas-grid wide">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>A real moment for nine people</span></div>
            <h1 className="ed-h1">Cancelling <em>Spring Reset</em>.</h1>
            <p className="ed-lede">Nine people made room for this on their Saturday. Cancellation is a real thing — Heelar will refund automatically and send the message you write below. <em>Take a breath. Then write to them.</em></p>

            <div className="ops-cancel-grid">
              <div className="ops-cancel-step">
                <div className="step-n">1</div>
                <div className="step-body">
                  <h3>Refund</h3>
                  <div className="ops-refund-options">
                    <label className="opt sel">
                      <input type="radio" name="refund" defaultChecked />
                      <div className="copy">
                        <div className="t1">Full refund · all 9 attendees</div>
                        <div className="t2">$540 returned · arrives in 2–4 business days · Heelar fees waived for cancellations you initiate</div>
                      </div>
                    </label>
                    <label className="opt">
                      <input type="radio" name="refund" />
                      <div className="copy">
                        <div className="t1">Credit toward a future workshop</div>
                        <div className="t2">$60 · 12 month expiry · attendees can refund instead at any time</div>
                      </div>
                    </label>
                    <label className="opt">
                      <input type="radio" name="refund" />
                      <div className="copy">
                        <div className="t1">Let each attendee choose</div>
                        <div className="t2">They pick refund or credit when they get your note · the kindest, takes more days</div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              <div className="ops-cancel-step">
                <div className="step-n">2</div>
                <div className="step-body">
                  <h3>The message</h3>
                  <p className="hint">Goes out as soon as you confirm. Each person also gets a cancellation receipt automatically.</p>
                  <textarea className="ed-textarea" rows={6} defaultValue="Hi all — I'm so sorry to do this. My back has gone out and I can't safely hold the room on Saturday. You're all being refunded in full, and I'd love to invite you to the rescheduled date once I can stand again. Thank you for the room you made for this. — Maya" />
                  <div className="ed-ai-line"><HeelarStar size={10} /><span><em>Co-pilot will adjust tone if you'd like — gentle, brisk, formal.</em></span></div>
                </div>
              </div>

              <div className="ops-cancel-step">
                <div className="step-n">3</div>
                <div className="step-body">
                  <h3>What happens next</h3>
                  <ul className="ops-flow">
                    <li>Workshop is unpublished from your studio</li>
                    <li>Refunds initiate within the hour</li>
                    <li>Attendees receive your note + a cancellation receipt</li>
                    <li>The replay placeholder is removed</li>
                    <li>Earnings dashboard reflects the reversal</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="ed-foot">
              <button className="ed-btn">← Keep it on</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Reschedule instead</button>
              <button className="ed-btn primary">Cancel & refund 9</button>
            </div>
          </div>

          <div className="ops-side">
            <div className="ops-side-block dark">
              <div className="ops-side-head">The 9 people</div>
              <ul className="ops-attendees">
                <li>Anya R · paid $60 · Apr 28</li>
                <li>Carlos M · paid $60 · May 1</li>
                <li>Jules T · paid $60 · May 2</li>
                <li>Priya S · paid $60 · May 3</li>
                <li>Kim O · paid $60 · May 4</li>
                <li>Theo W · paid $60 · May 5</li>
                <li>Nadia B · paid $60 · May 6</li>
                <li>Marcus L · paid $60 · May 7</li>
                <li>Hana Y · paid $40 · May 8 · sliding scale</li>
              </ul>
            </div>
            <div className="ops-side-block soft">
              <p className="ops-care"><em>Three of these attendees (Anya, Priya, Hana) are first-time Heelar bookings.</em> A short reassuring note keeps them in the marketplace.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

window.OpsEdit = { EditExisting, UnpublishConfirm, DeleteConfirm, Reschedule, CancelWorkshop };
