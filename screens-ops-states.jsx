/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// OPS — States: validation/error states, autosave conflict, mobile.
// ════════════════════════════════════════════════════════════════

const { HeelarStar, TopBar, Phases } = EditorialShared;

// ─────────────────────────────────────────────────────────────
// 1 · Validation & error states — composite screen showing
// the four most common error shapes in the editor.
// ─────────────────────────────────────────────────────────────
const ValidationErrors = () => (
  <div className="ed session">
    <TopBar saved="Couldn't save · trying again" crumb="something to attend to" />
    <div className="ed-body">
      <Phases phases={["Intent","Description","Shape","Availability","Logistics","Exchange","Care touches","Review"]} active={3} />
      <div className="ed-canvas">
        <div className="ed-canvas-grid wide">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>Phase four · with a few snags</span></div>
            <h1 className="ed-h1">A few things <em>need a hand</em>.</h1>
            <p className="ed-lede">Errors are gentle in Heelar. Inline, kind, with a way out. Read top-to-bottom — these are the four shapes you'll see across every editor.</p>

            {/* 1 — date that doesn't make sense */}
            <div className="err-shape">
              <div className="err-shape-tag">1 · invalid input</div>
              <div className="ed-field err">
                <label className="ed-field-label"><span>First open day</span></label>
                <input className="ed-input err" defaultValue="2024-02-30" />
                <div className="err-line">
                  <span className="g">⚠</span>
                  <span><em>February doesn't have 30 days.</em> Heelar guesses you meant <a>Feb 28, 2024</a> or <a>Mar 1, 2024</a>.</span>
                </div>
              </div>
            </div>

            {/* 2 — required field empty on Continue */}
            <div className="err-shape">
              <div className="err-shape-tag">2 · gentle nudge on Continue</div>
              <div className="ed-field err">
                <label className="ed-field-label"><span>Headline</span></label>
                <input className="ed-input err" defaultValue="" placeholder="A short title…" />
                <div className="err-line soft">
                  <span className="g">·</span>
                  <span>This is what shows on the marketplace card. Heelar can <a>draft one for you</a> in your voice.</span>
                </div>
              </div>
            </div>

            {/* 3 — upload failure */}
            <div className="err-shape">
              <div className="err-shape-tag">3 · upload failed</div>
              <div className="err-upload">
                <div className="thumb" />
                <div className="copy">
                  <div className="t1">cover.jpg · couldn't upload</div>
                  <div className="t2"><em>"Connection dropped at 47%."</em> Heelar will try again automatically — or you can drop a different file.</div>
                  <div className="row">
                    <button className="ed-btn sm">Try again</button>
                    <button className="ed-btn ghost sm">Pick a different image</button>
                    <span className="g">retrying in 4s…</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 — Stripe declined a payout test */}
            <div className="err-shape big">
              <div className="err-shape-tag warn">4 · Stripe declined</div>
              <div className="err-banner">
                <div className="head">
                  <span className="g">⚠</span>
                  <strong>Stripe needs another piece of ID before payouts can run.</strong>
                </div>
                <p>Your verification stalled — likely because the photo's blurry. <em>You can keep editing this offering, but no one can pay you until Stripe's happy.</em></p>
                <div className="row">
                  <button className="ed-btn sm">Re-upload ID</button>
                  <button className="ed-btn ghost sm">Talk to Stripe support</button>
                  <button className="ed-btn ghost sm">Talk to a real person at Heelar</button>
                </div>
              </div>
            </div>

            <div className="ed-foot">
              <button className="ed-btn">← Back</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Save & exit</button>
              <button className="ed-btn primary" disabled>Continue · 2 things first</button>
            </div>
          </div>

          <div className="ops-side">
            <div className="ops-side-block">
              <div className="ops-side-head">A few principles</div>
              <ul className="ops-quietlinks">
                <li><strong>Inline, not banner</strong> — errors next to the field</li>
                <li><strong>Always offer an out</strong> — never just "fix this"</li>
                <li><strong>Co-pilot drafts</strong> — for empty required fields</li>
                <li><strong>"Save & exit" stays alive</strong> — never trap someone</li>
                <li><strong>Soft language</strong> — "needs a hand" not "INVALID"</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 2 · Autosave conflict — two tabs open
// ─────────────────────────────────────────────────────────────
const AutosaveConflict = () => (
  <div className="ed session">
    <TopBar saved="Conflict · paused" crumb="two tabs · two stories" />
    <div className="ed-body">
      <Phases phases={["Intent","Description","Shape","Availability","Logistics","Exchange","Care touches","Review"]} active={1} />
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>Two versions · choose one</span></div>
            <h1 className="ed-h1">You're <em>writing twice</em>.</h1>
            <p className="ed-lede">Heelar noticed this offering open in another tab — Maya on iPad, an hour ago. You've both been editing the description. <em>Pick the version to keep.</em> Heelar will merge what's safe.</p>

            <div className="conflict-row">
              <div className="conflict-card">
                <div className="conflict-card-head">
                  <div className="who"><span className="dot a" /> This tab · Mac · just now</div>
                  <button className="ed-btn sm">Keep this</button>
                </div>
                <div className="conflict-body">
                  <div className="lbl">Description</div>
                  <p>A held hour of sound — singing bowls, gongs, voice — designed to slow your nervous system down. <ins>You'll lie on a mat, eyes closed.</ins> I'll guide your breath in, and the sound carries you the rest of the way.</p>
                  <div className="lbl">Price</div>
                  <p>$85 · sliding scale to $45</p>
                </div>
                <em>last saved 0s ago</em>
              </div>

              <div className="conflict-card">
                <div className="conflict-card-head">
                  <div className="who"><span className="dot b" /> iPad · 1h ago</div>
                  <button className="ed-btn sm">Keep that</button>
                </div>
                <div className="conflict-body">
                  <div className="lbl">Description</div>
                  <p>A held hour of sound — singing bowls, gongs, voice — designed to slow your nervous system down. <ins>Wear something you can lie down in; bring a blanket.</ins> I'll guide your breath in, and the sound carries you the rest of the way.</p>
                  <div className="lbl">Price</div>
                  <p>$85 · no sliding scale</p>
                </div>
                <em>last saved 1h ago</em>
              </div>
            </div>

            <div className="conflict-merge">
              <div className="conflict-merge-head">
                <h3>Or merge by hand</h3>
                <p className="hint">Heelar will combine fields you didn't change in either version automatically. You only need to resolve the differences.</p>
              </div>
              <div className="conflict-diff">
                <div className="row">
                  <div className="diff-lbl">Description</div>
                  <div className="diff-opts">
                    <label className="diff-opt sel"><input type="radio" name="d" defaultChecked /><span>"You'll lie on a mat, eyes closed."</span></label>
                    <label className="diff-opt"><input type="radio" name="d" /><span>"Wear something you can lie down in; bring a blanket."</span></label>
                    <label className="diff-opt"><input type="radio" name="d" /><span>Use both — keep both sentences</span></label>
                  </div>
                </div>
                <div className="row">
                  <div className="diff-lbl">Price · sliding scale</div>
                  <div className="diff-opts">
                    <label className="diff-opt sel"><input type="radio" name="p" defaultChecked /><span>Yes · sliding scale to $45</span></label>
                    <label className="diff-opt"><input type="radio" name="p" /><span>No sliding scale</span></label>
                  </div>
                </div>
              </div>
            </div>

            <div className="ed-foot">
              <button className="ed-btn">Open the iPad version side-by-side</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Discard both & restart</button>
              <button className="ed-btn primary">Keep this version</button>
            </div>
          </div>

          <div className="ops-side">
            <div className="ops-side-block">
              <div className="ops-side-head">What's safe</div>
              <ul className="ops-quietlinks">
                <li>Heelar always keeps both versions for 7 days</li>
                <li>Nothing is published until you choose</li>
                <li>The live offering is unchanged</li>
                <li>Closing this tab keeps the iPad's version</li>
              </ul>
            </div>
            <div className="ops-side-block soft">
              <p className="ops-care"><em>Conflicts happen most when iPad sleeps mid-edit.</em> A future Heelar will let two tabs co-edit live — for now this is the safer shape.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 3 · Mobile creation — phone editor
// Three states inside one phone frame: type picker, mid-edit
// (Description phase), and the publish moment. Stacked.
// ─────────────────────────────────────────────────────────────
const MobilePhone = ({ children, label }) => (
  <div className="m-phone">
    <div className="m-phone-bezel">
      <div className="m-phone-notch" />
      <div className="m-phone-screen">{children}</div>
      <div className="m-phone-home" />
    </div>
    <em className="m-phone-label">{label}</em>
  </div>
);

const MobileCreator = () => (
  <div className="ed session mobile-canvas">
    <TopBar saved="—" crumb="creating from a phone" />
    <div className="ed-body">
      <div className="ops-singlepath">Heelar Studio · iOS · creator side</div>

      <div className="mobile-stage">
        {/* 1 · Type picker on phone */}
        <MobilePhone label="01 · What are you holding?">
          <div className="m-screen pick">
            <div className="m-top">
              <span className="m-top-x">×</span>
              <span className="m-top-title">New offering</span>
            </div>
            <div className="m-pick-eyebrow"><HeelarStar size={10} /><span>Tuesday morning</span></div>
            <div className="m-pick-q">What are you <em>holding</em> today, Maya?</div>
            <div className="m-pick-shelf">
              {[
                {t:"session", c:"#9c8466", n:"Session"},
                {t:"course", c:"#2c2452", n:"Course"},
                {t:"workshop", c:"#8b4f3a", n:"Workshop"},
                {t:"circle", c:"#155556", n:"Circle"},
                {t:"video", c:"#6c8270", n:"Video"},
                {t:"audio", c:"#2c2452", n:"Audio"},
                {t:"blog", c:"#a87156", n:"Article"},
              ].map(x => (
                <button key={x.t} className="m-pick-cover" style={{background: x.c}}>
                  <span className="m-pick-cover-name">{x.n}</span>
                </button>
              ))}
            </div>
            <div className="m-pick-recent">
              <div className="m-pick-recent-h">Held recently</div>
              <ul>
                <li><em>Sound healing — Reset & rest</em><span>session · 23 booked</span></li>
                <li><em>Spring Reset</em><span>workshop · 9 booked</span></li>
              </ul>
            </div>
            <button className="m-pick-help">
              <HeelarStar size={9} /><span>Help me choose</span>
            </button>
          </div>
        </MobilePhone>

        {/* 2 · Mid-edit · Description phase, phone-tuned */}
        <MobilePhone label="02 · Mid-edit · Description">
          <div className="m-screen edit">
            <div className="m-top">
              <span className="m-top-x">‹</span>
              <span className="m-top-title">Sound healing</span>
              <span className="m-top-saved"><span className="breath" />Saved</span>
            </div>

            <div className="m-phase-pip">
              <span/><span/><span className="on"/><span/><span/><span/><span/><span/>
              <em>Phase 2 of 8 · Description</em>
            </div>

            <div className="m-edit-eyebrow"><HeelarStar size={9} /><span>Phase two</span></div>
            <h2 className="m-edit-h">A few <em>true</em> sentences.</h2>
            <p className="m-edit-l">Headline first. Description in your voice. A photo.</p>

            <div className="m-field">
              <label>Headline</label>
              <input defaultValue="A 60-min sound bath for nervous-system release" />
            </div>
            <div className="m-field">
              <label>Description <span className="m-ai"><HeelarStar size={8} /> Co-pilot</span></label>
              <textarea rows={4} defaultValue="A held hour of sound — singing bowls, gongs, voice — designed to slow your nervous system down…" />
            </div>
            <div className="m-field">
              <label>Cover photo</label>
              <div className="m-photo-drop">
                <div className="m-photo-thumb" />
                <span>cover.jpg · 2.4 MB</span>
              </div>
            </div>

            <div className="m-edit-foot">
              <button className="m-btn ghost">‹ Back</button>
              <button className="m-btn primary">Continue ›</button>
            </div>
          </div>
        </MobilePhone>

        {/* 3 · Publish moment on phone */}
        <MobilePhone label="03 · Published · the moment">
          <div className="m-screen publish">
            <div className="m-top">
              <span className="m-top-x">×</span>
              <span className="m-top-title">Just published</span>
            </div>
            <div className="m-pub-glow"><div/><div/></div>
            <div className="m-pub-eyebrow"><HeelarStar size={11} /><span>Live · just now</span></div>
            <h2 className="m-pub-h">It's <em>out</em> in the world.</h2>
            <p className="m-pub-l">Sound healing is on your studio page and across Heelar.</p>

            <div className="m-pub-card">
              <div className="m-pub-cover" />
              <div className="m-pub-body">
                <div className="m-pub-type"><HeelarStar size={8} color="var(--royale-green)" /><span>Session</span></div>
                <div className="m-pub-title">A 60-minute sound bath for nervous-system release</div>
                <div className="m-pub-fact">Online · weekly</div>
                <div className="m-pub-price">$45 · sliding scale to $120</div>
              </div>
            </div>

            <div className="m-pub-actions">
              <button className="m-pub-act"><span className="g">↗</span><span>Copy link</span></button>
              <button className="m-pub-act"><span className="g">○</span><span>Story image</span></button>
              <button className="m-pub-act"><span className="g">@</span><span>Tell past clients</span></button>
            </div>
            <button className="m-pub-cta">Open my studio →</button>
          </div>
        </MobilePhone>
      </div>

      <div className="mobile-notes">
        <div className="mobile-note">
          <strong>Phase rail collapses</strong> to dot pips on phone — same model, less chrome.
        </div>
        <div className="mobile-note">
          <strong>Two-pane preview disappears.</strong> The card preview is reachable via a "Preview" sheet, not a side panel.
        </div>
        <div className="mobile-note">
          <strong>Co-pilot moves to a sheet</strong> from the keyboard accessory bar — never a sidebar on mobile.
        </div>
        <div className="mobile-note">
          <strong>Save & exit always one tap</strong> — back chevron auto-saves and closes.
        </div>
      </div>
    </div>
  </div>
);

window.OpsStates = { ValidationErrors, AutosaveConflict, MobileCreator };
