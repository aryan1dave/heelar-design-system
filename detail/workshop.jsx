/* WORKSHOP DETAIL — refined v2.
   • 5-image hero bento (the studio, the room, the after)
   • Rail terminates after agenda; subsequent sections full-width
   • Magazine flow for "the room"
   • Practitioner-entered fields: capacity, address, agenda, what to bring,
     accessibility, refund window, health considerations */

const WorkshopDetail = () => {
  const practitioner = {
    name: 'Sarah Chen-Okafor',
    role: 'Breathwork Facilitator · Esalen-trained',
    portrait: 'assets/portrait-2.jpg',
  };

  return (
    <article className="dpPage" data-screen-label="03 Workshop detail">
      <AppNav active="discover" />
      <div className="dpWrap">
        <BackRow to="Workshops" kind="workshop" />
        <IssueLine kind="Workshop" issue="One morning" date="Sat · Oct 26" />
      </div>

      <header className="dpHero">
        <div className="dpWrap">
          <div className="eyebrow"><span className="dot"></span>LIVE WORKSHOP · CAPPED AT TWELVE</div>
          <h1 className="title">A morning of <em>breath</em>.</h1>
          <p className="standfirst">Three hours, twelve people, one quiet practice — held by Sarah at Heelar's Brooklyn studio. We end with tea, and the kind of conversation that follows from real silence.</p>
          <div className="factrow">
            <div className="fact"><span className="k">DATE</span><span className="v">Sat · <em>Oct 26</em></span></div>
            <div className="fact"><span className="k">TIME</span><span className="v">8:30 — 11:30 AM</span></div>
            <div className="fact"><span className="k">PLACE</span><span className="v">Heelar Studio · Brooklyn</span></div>
            <div className="fact"><span className="k">SIZE</span><span className="v">12 seats · <em>4 left</em></span></div>
          </div>
        </div>
      </header>

      <div className="dpWrap">
        <div className="dpBento" style={{gridAutoRows: '142px'}}>
          <div className="tile c6 r4 lab">
            <img src="assets/tile-1.jpg" alt="The studio" />
            <div className="cap">42 Wythe Avenue · Brooklyn</div>
            <button className="viewAll">
              <Icon name="search" size={12} />
              View all 14 photos
            </button>
          </div>
          <div className="tile c3 r2 lab">
            <img src="assets/tile-3.jpg" alt="Cushions and bolsters" />
            <div className="cap">Twelve cushions, one altar</div>
          </div>
          <div className="tile c3 r2 lab">
            <img src="assets/tile-6.jpg" alt="The long table" />
            <div className="cap">The long oak table · for after</div>
          </div>
          <div className="tile c3 r2 lab">
            <img src="assets/tile-4.jpg" alt="Studio detail" />
            <div className="cap">Soft light, late morning</div>
          </div>
          <div className="tile c3 r2 lab">
            <img src="assets/tile-5.jpg" alt="Tea service" />
            <div className="cap">Tea at both ends</div>
          </div>
        </div>
      </div>

      {/* PART 1 — Railed */}
      <div className="dpWrap dpBody">
        <main>
          <BylineRow practitioner={practitioner} />

          <Highlights items={[
            { icon: 'users', title: 'Twelve seats, no more', body: 'Small enough that Sarah will know your breath by the second hour. Held with intention.' },
            { icon: 'flame', title: 'A real room, real tea', body: 'Brooklyn studio with floor cushions, soft light, and a long table for the after.' },
            { icon: 'pkg', title: 'A small parcel to take home', body: 'Loose-leaf, a small candle, and Sarah\'s breath card. Yours to bring back into the week.' },
          ]} />

          <Sec num="01 — THE INVITATION" title='Why a <em>morning</em>, not an hour.'
               lede="An hour is enough to learn a breath. A morning is enough to live in one. The difference is everything.">
            <p>This is not a class. There is no lecture, no slide deck, no introduction round. We arrive, we settle, we breathe — for longer than feels reasonable, then for a little longer than that. That's where the practice begins.</p>
            <p>Sarah's facilitation draws on three years at Esalen and another five at Spirit Rock. She holds the room the way a good editor holds a paragraph — quietly, without rearranging it.</p>
          </Sec>

          <Sec num="02 — WHEN & WHERE" title="The <em>shape</em> of the morning.">
            <div className="dpWhen">
              <div className="it">
                <div className="lbl">DATE</div>
                <div className="v">Saturday · <em>October 26</em></div>
                <div className="s">Doors at 8:15. We begin promptly at 8:30.</div>
              </div>
              <div className="it">
                <div className="lbl">DURATION</div>
                <div className="v">Three hours</div>
                <div className="s">8:30 — 11:30 AM, with tea after for those who want it.</div>
              </div>
              <div className="it">
                <div className="lbl">LOCATION</div>
                <div className="v">Heelar Studio · <em>Brooklyn</em></div>
                <div className="s">42 Wythe Avenue · 4 min from Bedford Ave subway.</div>
              </div>
            </div>

            <div className="dpAgenda">
              <div className="it">
                <div className="time">8:15</div>
                <div className="body">
                  <div className="t">Doors open · arrival tea</div>
                  <div className="s">A pot of something gentle. Find a cushion. No need to talk.</div>
                </div>
              </div>
              <div className="it">
                <div className="time">8:30</div>
                <div className="body">
                  <div className="t">Settling — twenty minutes of nothing</div>
                  <div className="s">No instruction yet. The room learns itself.</div>
                </div>
              </div>
              <div className="it">
                <div className="time">8:50</div>
                <div className="body">
                  <div className="t">Foundations — three breaths to know</div>
                  <div className="s">Box, coherent, and physiological sigh. Sarah introduces each by feeling, then by name.</div>
                </div>
              </div>
              <div className="it">
                <div className="time">9:30</div>
                <div className="body">
                  <div className="t">The long practice — sixty minutes, held</div>
                  <div className="s">An extended cycle Sarah developed at Esalen. Music low. Eye masks if you'd like one.</div>
                </div>
              </div>
              <div className="it">
                <div className="time">10:30</div>
                <div className="body">
                  <div className="t">Integration — slow, on the floor</div>
                  <div className="s">Blankets, water, twenty minutes of nothing again. Sarah walks the room.</div>
                </div>
              </div>
              <div className="it">
                <div className="time">10:50</div>
                <div className="body">
                  <div className="t">A small circle of words</div>
                  <div className="s">Optional. One sentence each, if you'd like to share. The pass is honoured.</div>
                </div>
              </div>
              <div className="it">
                <div className="time">11:15</div>
                <div className="body">
                  <div className="t">Tea, and the after</div>
                  <div className="s">A long table, slow conversation, no rush to leave. Sarah stays.</div>
                </div>
              </div>
            </div>
          </Sec>
        </main>

        <aside className="dpRail">
          <div className="dpBook">
            <div className="priceLine">
              <span className="price">$45</span>
              <span className="unit">· 3 hours · seat</span>
              <button className="save" aria-label="Save"><Icon name="heart" size={16} /></button>
            </div>
            <div className="help"><Icon name="spark" size={14} /> Four seats remain — held quietly.</div>

            <div style={{display:'flex', flexDirection:'column', gap:12, padding:'16px 0', borderTop:'1px solid var(--sand-200)', borderBottom:'1px solid var(--sand-200)', margin:'4px 0 16px'}}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div style={{display:'flex', alignItems:'center', gap:10}}>
                  <Icon name="cal" size={16} style={{color:'var(--royale-green)'}}/>
                  <span style={{fontSize:13, color:'var(--ink-900)', fontWeight:500}}>Sat · Oct 26</span>
                </div>
                <span style={{fontSize:12, color:'var(--ink-700)'}}>8:30 – 11:30 AM</span>
              </div>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div style={{display:'flex', alignItems:'center', gap:10}}>
                  <Icon name="pin" size={16} style={{color:'var(--royale-green)'}}/>
                  <span style={{fontSize:13, color:'var(--ink-900)', fontWeight:500}}>Heelar Studio</span>
                </div>
                <span style={{fontSize:12, color:'var(--ink-700)'}}>Brooklyn, NY</span>
              </div>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div style={{display:'flex', alignItems:'center', gap:10}}>
                  <Icon name="users" size={16} style={{color:'var(--royale-green)'}}/>
                  <span style={{fontSize:13, color:'var(--ink-900)', fontWeight:500}}>4 seats remaining</span>
                </div>
                <span style={{fontSize:12, color:'var(--ink-700)'}}>of 12</span>
              </div>
            </div>

            <div className="dpSlots">
              <div className="lbl">Quantity</div>
              <div className="grid" style={{gridTemplateColumns:'repeat(4, 1fr)'}}>
                <div className="slot on">1</div>
                <div className="slot">2</div>
                <div className="slot">3</div>
                <div className="slot">4</div>
              </div>
            </div>

            <button className="dpCta">Reserve your seat</button>
            <button className="dpCta outline" style={{marginTop:8}}>Add to waitlist instead</button>

            <div className="dpTrust">
              <div className="t"><Icon name="shield" size={14}/><span>Full refund up to 7 days before</span></div>
              <div className="t"><Icon name="users" size={14}/><span>Capped at twelve · held with intention</span></div>
              <div className="t"><Icon name="leaf" size={14}/><span>Cushions, blankets, and tea provided</span></div>
            </div>
          </div>
        </aside>
      </div>

      {/* PART 2 — Full width */}
      <div className="dpFull">

        {/* MAGAZINE FLOW — the room */}
        <section className="dpSec">
          <div className="secNum">03 — THE ROOM</div>
          <h2>The <em>space</em> we'll be in.</h2>
          <div className="dpFlow" style={{marginTop: 24}}>
            <div className="body">
              <p className="lede" style={{marginBottom: 24}}>The Brooklyn studio is a single ground-floor room, restored last year by an architect-carpenter who spent six months on the floors alone. It's a room that asks nothing of you when you walk into it.</p>
              <p>Twelve floor cushions in a wide circle. A low altar — fresh flowers, two candles, a small bowl of water. The floors are wide-plank white oak, oiled. The light arrives east in the morning, then south through old industrial windows by ten. A long oak table runs along the back wall where tea is set out at the end.</p>
              <p>There are no chairs in the practice space, by design. Bolsters, blocks, and eye masks are provided in a basket by the door — take what you need. If sitting on the floor isn't accessible, please tell us when you book; Sarah keeps two reclined-meditation chairs in the studio next door for exactly this.</p>
            </div>
            <aside className="side">
              <img src="assets/tile-3.jpg" alt="Studio interior detail" />
              <div className="cap">"The room is part of the practice. We chose it carefully."</div>
            </aside>
          </div>
        </section>

        <div className="dpQuote">
          <div className="mark">"</div>
          <blockquote>I came in cynical about breathwork. I left having cried the way I cry once a year, and feeling, oddly, ready for Monday.</blockquote>
          <cite>Anna L. — May workshop</cite>
        </div>

        {/* WHAT TO BRING + ACCESS */}
        <section className="dpSec">
          <div className="secNum">04 — WHAT TO BRING</div>
          <h2>Practical <em>notes</em>.</h2>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, marginTop: 32}}>
            <div>
              <div style={{fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--royale-green)', fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8}}>
                <Icon name="check" size={14}/> Bring with you
              </div>
              <div className="dpExpect" style={{gridTemplateColumns: '1fr'}}>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">Loose, warm clothing</div><div className="s">Layers. The body cools quickly during long practice.</div></div></div>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">A water bottle</div><div className="s">We refill mid-morning.</div></div></div>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">A journal, optional</div><div className="s">For the bit at the end, if it wants to be written.</div></div></div>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">Headphones not needed</div><div className="s">All sound is in the room.</div></div></div>
              </div>
            </div>
            <div>
              <div style={{fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--royale-green)', fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8}}>
                <Icon name="leaf" size={14}/> We provide
              </div>
              <div className="dpExpect" style={{gridTemplateColumns: '1fr'}}>
                <div className="it"><div className="ic"><Icon name="leaf" size={18}/></div><div><div className="t">Cushions, bolsters, blankets</div><div className="s">Eye masks too. Reclined chairs available on request.</div></div></div>
                <div className="it"><div className="ic"><Icon name="leaf" size={18}/></div><div><div className="t">Tea at both ends</div><div className="s">Loose-leaf, organic. Decaf options.</div></div></div>
                <div className="it"><div className="ic"><Icon name="leaf" size={18}/></div><div><div className="t">A small parcel to take home</div><div className="s">Loose-leaf, a small candle, Sarah's breath card.</div></div></div>
                <div className="it"><div className="ic"><Icon name="leaf" size={18}/></div><div><div className="t">Step-free access</div><div className="s">Ground floor, single room. Accessible bathroom across the hall.</div></div></div>
              </div>
            </div>
          </div>
        </section>

        {/* HEALTH NOTE — practitioner-set contraindications */}
        <section className="dpSec">
          <div className="secNum">05 — HEALTH NOTE</div>
          <h2>A few <em>conversations</em> we'd like to have first.</h2>
          <p className="lede" style={{marginTop: 16}}>Long-form breathwork is a real practice, not a gentle one. Most people are well-suited to it. A few should check in with Sarah before booking — not to be turned away, but to choose the right pacing.</p>
          <div className="dpExpect" style={{marginTop: 32, gridTemplateColumns: 'repeat(2, 1fr)'}}>
            <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="shield" size={18}/></div><div><div className="t">Pregnancy</div><div className="s">A modified version is available — please ask first.</div></div></div>
            <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="shield" size={18}/></div><div><div className="t">Cardiac conditions</div><div className="s">Brief consultation call before booking.</div></div></div>
            <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="shield" size={18}/></div><div><div className="t">Recent surgery (under 8 weeks)</div><div className="s">We'll wait for you.</div></div></div>
            <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="shield" size={18}/></div><div><div className="t">Active panic disorder</div><div className="s">Sarah is trauma-trained; she'll suggest 1:1 first if it's the right call.</div></div></div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="dpSec">
          <div className="secNum">06 — REVIEWS</div>
          <h2>From <em>past</em> mornings.</h2>
          <div className="dpAcc">
            <div className="icon"><Icon name="lotus" size={56} /></div>
            <div className="body">
              <div className="lbl"><Icon name="check" size={12}/>FOURTH MORNING WITH SARAH · ALL PRIOR SOLD OUT</div>
              <div className="meta">She has run this workshop quarterly since spring 2024.</div>
            </div>
            <div className="score">
              <div className="num">4.9</div>
              <div className="out">68 REVIEWS</div>
            </div>
          </div>

          <div className="dpRevs">
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-1.jpg" alt=""/></div><div><div className="nm">Mira P.</div><div className="dt">JULY MORNING</div></div></div>
              <Stars n={5}/>
              <div className="body">The twenty silent minutes at the start were the most generous facilitation choice I've experienced. The room landed before anyone spoke a word.</div>
            </div>
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-3.jpg" alt=""/></div><div><div className="nm">Sam W.</div><div className="dt">APRIL MORNING</div></div></div>
              <Stars n={5}/>
              <div className="body">Twelve people, three hours, one practice. I came home and slept for two hours. I've never slept in the afternoon.</div>
            </div>
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-2.jpg" alt=""/></div><div><div className="nm">Aiyana B.</div><div className="dt">JANUARY MORNING</div></div></div>
              <Stars n={5}/>
              <div className="body">Sarah holds a room like she has all the time in the world. Which, for those three hours, you do too.</div>
            </div>
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-1.jpg" alt=""/></div><div><div className="nm">Devon C.</div><div className="dt">JANUARY MORNING</div></div></div>
              <Stars n={4}/>
              <div className="body">The tea after is not a small thing. The conversations were the kind I'd been missing for months.</div>
            </div>
          </div>
        </section>

        {/* PRACTITIONER */}
        <section className="dpPrac">
          <div className="portrait"><img src="assets/portrait-2.jpg" alt="Sarah Chen-Okafor" /></div>
          <div className="body">
            <div className="lbl">YOUR FACILITATOR</div>
            <h3>Sarah <em>Chen-Okafor</em></h3>
            <div className="role">Breathwork facilitator · Esalen-trained · Spirit Rock teacher-in-residence</div>
            <p className="bio">Sarah has been holding rooms since 2017 — first in retreat centres in Big Sur, now in Brooklyn. She teaches a long-form practice she developed at Esalen, with roots in pranayama and Stanislav Grof's holotropic work. Her workshops sell out quietly; this is her fourth at Heelar.</p>
            <div className="stats">
              <div className="stat"><div className="n">8 yrs</div><div className="l">FACILITATING</div></div>
              <div className="stat"><div className="n">230+</div><div className="l">WORKSHOPS</div></div>
              <div className="stat"><div className="n">4.9</div><div className="l">RATING</div></div>
              <div className="stat"><div className="n">100%</div><div className="l">SOLD OUT</div></div>
            </div>
            <div className="acts">
              <button className="dpCta outline" style={{width:'auto', padding:'12px 22px', fontSize:14}}>Read full profile</button>
              <button className="dpCta outline" style={{width:'auto', padding:'12px 22px', fontSize:14}}>See other workshops</button>
            </div>
          </div>
        </section>

        <section className="dpMore">
          <div className="head">
            <h3>Other <em>upcoming</em> workshops</h3>
            <a className="all" href="#">VIEW ALL WORKSHOPS →</a>
          </div>
          <div className="dpRel">
            <div className="card">
              <div className="img"><img src="assets/tile-2.jpg" alt="" /><div className="badge">Workshop</div></div>
              <div className="meta">SAT · NOV 02 · 90 MIN</div>
              <div className="t">Restorative yoga for grief</div>
              <div className="s">A slower morning with Lila. Small group, soft floor.</div>
              <div className="price">$45</div>
            </div>
            <div className="card">
              <div className="img"><img src="assets/tile-5.jpg" alt="" /><div className="badge">Workshop</div></div>
              <div className="meta">SUN · NOV 10 · 3 HRS</div>
              <div className="t">Tea ceremony as practice</div>
              <div className="s">With Yui. Twelve seats. Brooklyn studio.</div>
              <div className="price">$60</div>
            </div>
            <div className="card">
              <div className="img"><img src="assets/tile-6.jpg" alt="" /><div className="badge">Workshop</div></div>
              <div className="meta">SAT · NOV 16 · 4 HRS</div>
              <div className="t">A morning of writing & rest</div>
              <div className="s">Lena and Sarah, together. A long format.</div>
              <div className="price">$85</div>
            </div>
          </div>
        </section>

        <section className="dpTtk">
          <div>
            <h4>Cancellation</h4>
            <div className="it"><Icon name="check" size={14}/><span>Full refund up to 7 days before.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>50% refund up to 48 hours before.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Transfer your seat to a friend any time.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Sliding-scale seats: 2 per workshop.</span></div>
          </div>
          <div>
            <h4>Getting there</h4>
            <div className="it"><Icon name="check" size={14}/><span>L train · Bedford Ave · 4 min walk west.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Limited street parking on Wythe.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Step-free access; accessible bathroom.</span></div>
            <a className="more" href="#">Open in Maps →</a>
          </div>
          <div>
            <h4>After</h4>
            <div className="it"><Icon name="check" size={14}/><span>A short audio note arrives by Sunday morning.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>You'll be invited to Sarah's quiet email list — opt-in.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>10% off any future workshop, automatic.</span></div>
            <a className="more" href="#">Read all FAQs →</a>
          </div>
        </section>

        <DpFoot />
      </div>

      <div className="dpMBar">
        <div className="price">$45<small>Sat · Oct 26 · 4 left</small></div>
        <button className="cta">Reserve seat →</button>
      </div>
    </article>
  );
};

window.WorkshopDetail = WorkshopDetail;
