/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// OPS — Money flows: Stripe Connect setup, Discounts/early-bird/bundles,
// Refund-policy editor.
// ════════════════════════════════════════════════════════════════

const { HeelarStar, TopBar, Phases } = EditorialShared;

// ─────────────────────────────────────────────────────────────
// 1 · Stripe Connect — first-time setup
// Triggered from the Exchange phase when no payout account exists.
// Stays inside the editor — doesn't kick out to a separate flow.
// ─────────────────────────────────────────────────────────────
const StripeConnect = () => (
  <div className="ed session">
    <TopBar saved="Saved a moment ago" crumb="setting up payouts" />
    <div className="ed-body">
      <Phases phases={["Intent","Description","Shape","Availability","Logistics","Exchange","Care touches","Review"]} active={5} />
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>Phase six · before money can move</span></div>
            <h1 className="ed-h1">A bank account, <em>once</em>.</h1>
            <p className="ed-lede">You only do this the first time. Heelar uses Stripe — the standard for online payouts. Takes about three minutes; you'll come back here when it's done.</p>

            <div className="stripe-flow">
              <div className="stripe-step done">
                <div className="dot">✓</div>
                <div className="copy">
                  <div className="t1">Account created</div>
                  <div className="t2">maya@stillwater.studio · personal · United States</div>
                </div>
              </div>
              <div className="stripe-step active">
                <div className="dot">2</div>
                <div className="copy">
                  <div className="t1">Verify identity</div>
                  <div className="t2">Stripe will ask for a photo ID and your date of birth — required for payouts over $1,000.</div>
                  <div className="stripe-fields">
                    <div className="ed-field">
                      <label className="ed-field-label"><span>Legal name</span><span className="help">as on your ID</span></label>
                      <input className="ed-input" defaultValue="Maya Caldwell" />
                    </div>
                    <div className="ed-field">
                      <label className="ed-field-label"><span>Date of birth</span></label>
                      <input className="ed-input" defaultValue="1989-04-22" />
                    </div>
                    <div className="ed-field">
                      <label className="ed-field-label"><span>Photo ID</span><span className="help">passport or driving license</span></label>
                      <div className="stripe-upload">
                        <span className="stripe-upload-glyph">↑</span>
                        <span><strong>Drop your ID here</strong> or click to browse · jpg/png/pdf</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="stripe-step">
                <div className="dot">3</div>
                <div className="copy">
                  <div className="t1">Bank account</div>
                  <div className="t2">Where money lands. Routing + account numbers, or instant via Plaid.</div>
                </div>
              </div>
              <div className="stripe-step">
                <div className="dot">4</div>
                <div className="copy">
                  <div className="t1">Tax form</div>
                  <div className="t2">A short W-9 (US) or local equivalent. Heelar fills as much as we can.</div>
                </div>
              </div>
            </div>

            <div className="stripe-trust">
              <div className="row"><span>Why Stripe</span></div>
              <ul>
                <li>Heelar never sees or stores your bank details</li>
                <li>Stripe is what Substack, Glow, Insight Timer use — same rails</li>
                <li>Payouts arrive every Friday · 2–4 business days from session date</li>
                <li>Fees: 2.9% + $0.30 per transaction · Heelar takes nothing extra</li>
              </ul>
            </div>

            <div className="ed-foot">
              <button className="ed-btn">← Save & finish later</button>
              <span className="ed-flex" />
              <button className="ed-btn primary">Continue to verification →</button>
            </div>
          </div>

          <div className="ops-side">
            <div className="ops-side-block">
              <div className="ops-side-head">Why we ask</div>
              <p className="ops-care small"><em>Online payments need a regulated rail — like a bank does.</em> If Heelar held your money directly, we'd need a banking license. So we connect you to Stripe, and money flows from your client straight to your account.</p>
            </div>
            <div className="ops-side-block soft">
              <div className="ops-side-head">If something feels off</div>
              <ul className="ops-quietlinks">
                <li><a>I don't have a US-based bank — what now?</a></li>
                <li><a>I'd rather not put a real name on my listings</a></li>
                <li><a>Talk to a real person</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 2 · Discount codes, early-bird tiers, bundle pricing
// Lives as a deeper layer of the Exchange (pricing) phase.
// ─────────────────────────────────────────────────────────────
const PricingAdvanced = () => (
  <div className="ed workshop">
    <TopBar saved="Saved 2s ago" crumb="setting prices" />
    <div className="ed-body">
      <Phases phases={["Intent","Description","When","Capacity","What you'll need","Pricing","Pre & post","Review"]} active={5} />
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>Phase six · the exchange</span></div>
            <h1 className="ed-h1">Generosity, with <em>edges</em>.</h1>
            <p className="ed-lede">Base price first. Then optional ways to invite people in earlier, in groups, or at a softer price.</p>

            <div className="ed-field">
              <label className="ed-field-label"><span>Base price · per person</span></label>
              <div className="ed-price">
                <span className="cur">$</span>
                <input className="ed-input" defaultValue="60" />
                <span className="unit">USD</span>
              </div>
            </div>

            <div className="adv-block">
              <div className="adv-head">
                <h3>Early bird tiers</h3>
                <p className="hint">Reward people who commit early. Auto-tightens as the date approaches.</p>
                <button className="ed-btn ghost sm">+ Add a tier</button>
              </div>
              <div className="adv-tiers">
                <div className="tier">
                  <div className="t-when"><em>Until</em> Apr 25</div>
                  <div className="t-price">$45</div>
                  <div className="t-cap">first 5 seats</div>
                  <div className="t-state taken">3 of 5 taken</div>
                  <button className="t-x">×</button>
                </div>
                <div className="tier">
                  <div className="t-when"><em>Apr 25 — May 10</em></div>
                  <div className="t-price">$55</div>
                  <div className="t-cap">no cap</div>
                  <div className="t-state on">active now</div>
                  <button className="t-x">×</button>
                </div>
                <div className="tier">
                  <div className="t-when"><em>May 10 onward</em></div>
                  <div className="t-price">$60</div>
                  <div className="t-cap">door price</div>
                  <div className="t-state">queued</div>
                  <button className="t-x">×</button>
                </div>
              </div>
            </div>

            <div className="adv-block">
              <div className="adv-head">
                <h3>Discount codes</h3>
                <p className="hint">Give to people who carried this with you, or to past clients.</p>
                <button className="ed-btn ghost sm">+ New code</button>
              </div>
              <div className="adv-codes">
                <div className="code">
                  <div className="c-name">SPRING50</div>
                  <div className="c-rule">50% off · all tiers · max 10 uses</div>
                  <div className="c-state">7 of 10 used</div>
                  <button className="t-x">×</button>
                </div>
                <div className="code">
                  <div className="c-name">ANYA-INVITES</div>
                  <div className="c-rule">$25 off · max 3 uses</div>
                  <div className="c-state">1 of 3 used</div>
                  <button className="t-x">×</button>
                </div>
                <div className="code">
                  <div className="c-name">FIRST-TIMER</div>
                  <div className="c-rule">$10 off · automatic for new clients</div>
                  <div className="c-state on">active · 4 used</div>
                  <button className="t-x">×</button>
                </div>
              </div>
            </div>

            <div className="adv-block">
              <div className="adv-head">
                <h3>Bundle with another offering</h3>
                <p className="hint">Pair this workshop with a course, a session, or a circle. The buyer pays once, both unlock.</p>
                <button className="ed-btn ghost sm">+ Add a bundle</button>
              </div>
              <div className="adv-bundles">
                <div className="bundle">
                  <div className="b-pair">
                    <span>Spring Reset workshop</span>
                    <span className="amp">+</span>
                    <span>Sound healing · 1:1 session</span>
                  </div>
                  <div className="b-price">
                    <em>Together $120</em>
                    <span className="orig">normally $145</span>
                    <span className="save">save $25</span>
                  </div>
                  <div className="b-state on">live · 2 sold</div>
                  <button className="t-x">×</button>
                </div>
              </div>
            </div>

            <div className="adv-block soft">
              <div className="adv-head">
                <h3>Sliding scale</h3>
                <p className="hint">A separate path. People who can't pay full pick a softer price, no questions asked.</p>
              </div>
              <div className="ed-toggle-row">
                <span>Sliding scale enabled</span>
                <span className="ed-toggle on" />
              </div>
              <div className="ed-slide-range">
                <div className="row"><span>Floor</span><strong>$30</strong></div>
                <div className="row"><span>Ceiling</span><strong>$60 · same as base</strong></div>
                <div className="row"><span>Cap</span><strong>3 sliding seats per workshop</strong></div>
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
              <div className="ops-side-head">What people will see</div>
              <div className="adv-preview">
                <div className="pp-headline">Spring Reset</div>
                <div className="pp-rows">
                  <div className="pp-row"><span>Early bird · until Apr 25</span><strong>$45</strong></div>
                  <div className="pp-row sub"><em>3 of 5 left</em></div>
                  <div className="pp-row"><span>Apr 25 — May 10</span><strong>$55</strong></div>
                  <div className="pp-row"><span>From May 10</span><strong>$60</strong></div>
                  <div className="pp-row hint"><span>Or pay what you can</span><strong className="soft">from $30</strong></div>
                </div>
              </div>
            </div>
            <div className="ops-side-block soft">
              <p className="ops-care"><em>Heelar voice tip:</em> a single sentence next to your tiers tends to work — "Pay what you can — and if it's tight, the $30 seats are always there."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// 3 · Refund policy editor
// ─────────────────────────────────────────────────────────────
const RefundPolicy = () => (
  <div className="ed session">
    <TopBar saved="—" crumb="setting your refund policy" />
    <div className="ed-body">
      <div className="ops-singlepath">Studio settings · Refund policy</div>
      <div className="ed-canvas">
        <div className="ed-canvas-grid">
          <div className="ed-col-main">
            <div className="ed-eyebrow"><HeelarStar size={12} /><span>What happens when plans change</span></div>
            <h1 className="ed-h1">Your <em>refund</em> agreement.</h1>
            <p className="ed-lede">A clear policy is kindness — it prevents anxious DMs and bad endings. Heelar shows your policy on every checkout. <em>Pick a starting shape, then tune.</em></p>

            <div className="rp-presets">
              <button className="rp-preset">
                <div className="lbl">Soft</div>
                <p>Full refund up to 24h before. After that, credit only.</p>
                <em>Used by ~52% of healers on Heelar</em>
              </button>
              <button className="rp-preset sel">
                <div className="lbl">Balanced</div>
                <p>Full refund 48h before. 50% within 48h. No refund after start.</p>
                <em>Heelar's default · most workshops</em>
              </button>
              <button className="rp-preset">
                <div className="lbl">Firm</div>
                <p>Non-refundable. Reschedule once at no charge if you give 24h.</p>
                <em>Best for retreats, multi-week courses</em>
              </button>
              <button className="rp-preset">
                <div className="lbl">Custom</div>
                <p>Write your own policy. Heelar will format it.</p>
                <em>For complex offerings</em>
              </button>
            </div>

            <div className="rp-rules">
              <div className="rp-head">Your active policy</div>
              <div className="rp-tier">
                <div className="rp-when"><em>More than 48h before</em></div>
                <div className="rp-what">100% refund</div>
                <div className="rp-fee">Heelar fee returned</div>
              </div>
              <div className="rp-tier">
                <div className="rp-when"><em>24 – 48h before</em></div>
                <div className="rp-what">50% refund or full credit</div>
                <div className="rp-fee">Heelar fee returned on credit</div>
              </div>
              <div className="rp-tier">
                <div className="rp-when"><em>Less than 24h or no-show</em></div>
                <div className="rp-what">No refund</div>
                <div className="rp-fee">Credit at your discretion</div>
              </div>
              <div className="rp-tier creator">
                <div className="rp-when"><em>If you cancel</em></div>
                <div className="rp-what">100% refund · Heelar fees waived</div>
                <div className="rp-fee">always · regardless of policy</div>
              </div>
            </div>

            <div className="ed-field">
              <label className="ed-field-label">
                <span>A line in your own voice</span>
                <span className="help">shown above the rules at checkout · optional</span>
              </label>
              <textarea className="ed-textarea" rows={3} defaultValue="Things come up. If you need to move a session for any reason, write to me — I'll work with you." />
            </div>

            <div className="ed-toggle-row">
              <span>Apply this to all my offerings</span>
              <span className="ed-toggle on" />
            </div>

            <div className="ed-foot">
              <button className="ed-btn">← Back to studio</button>
              <span className="ed-flex" />
              <button className="ed-btn ghost">Cancel</button>
              <button className="ed-btn primary">Save policy</button>
            </div>
          </div>

          <div className="ops-side">
            <div className="ops-side-block">
              <div className="ops-side-head">Preview · checkout</div>
              <div className="rp-preview">
                <div className="rp-pp-head"><HeelarStar size={10} /><span>Refund policy</span></div>
                <em>"Things come up. If you need to move a session for any reason, write to me — I'll work with you."</em>
                <ul>
                  <li>48h+ · full refund</li>
                  <li>24–48h · 50% or credit</li>
                  <li>&lt;24h · no refund</li>
                </ul>
                <div className="rp-pp-foot">If Maya cancels, you're refunded in full.</div>
              </div>
            </div>
            <div className="ops-side-block soft">
              <p className="ops-care"><em>Heelar tracks how often each policy correlates with cancellations.</em> Balanced is the default because it's the kindest shape that still protects your time.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

window.OpsMoney = { StripeConnect, PricingAdvanced, RefundPolicy };
