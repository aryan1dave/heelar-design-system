/* SESSION DETAIL — refined v2.
   • 5-image bento gallery (pure imagery, no quote/stat tiles)
   • Rail terminates after the first stretch of content; subsequent
     sections go full-width and use magazine flow (image floats right)
   • Adds fields a practitioner would have set during creation:
     modality, preparation, contraindications, languages, refund,
     credentials, location/format. */

const SessionDetail = ({ heroVariant = 'editorial' }) => {
  const practitioner = {
    name: 'Dr. Maya Aronson',
    role: 'Somatic Therapist · Polyvagal-informed',
    portrait: 'assets/portrait-1.jpg',
  };

  const Hero = () => {
    if (heroVariant === 'imageFirst') {
      return (
        <header className="dpHero imageFirst">
          <div className="dpPlate">
            <img src="assets/cover-bali.jpg" alt="Studio of Dr. Maya Aronson" />
          </div>
          <div className="overlay">
            <div className="eyebrow"><span className="dot"></span>1:1 SESSION · 60 MINUTES</div>
            <h1 className="title">Settling the body, <em>then</em> the story.</h1>
            <p className="standfirst">A guided somatic session for the moments your nervous system asks for slower air, gentler ground.</p>
          </div>
        </header>
      );
    }
    if (heroVariant === 'split') {
      return (
        <header className="dpHero split">
          <div className="dpWrap splitGrid">
            <div className="titleSide">
              <div className="eyebrow"><span className="dot"></span>1:1 SESSION · 60 MINUTES</div>
              <h1 className="title">Settling the body, <em>then</em> the story.</h1>
              <p className="standfirst">A guided somatic session for the moments your nervous system asks for slower air, gentler ground.</p>
              <div className="factrow">
                <div className="fact"><span className="k">DURATION</span><span className="v">60 min</span></div>
                <div className="fact"><span className="k">FORMAT</span><span className="v">Video · 1:1</span></div>
                <div className="fact"><span className="k">LANGUAGE</span><span className="v">English, <em>Spanish</em></span></div>
              </div>
            </div>
            <div className="imgSide"><img src="assets/portrait-1.jpg" alt="Dr. Maya Aronson" /></div>
          </div>
        </header>
      );
    }
    return (
      <header className="dpHero">
        <div className="dpWrap">
          <div className="eyebrow"><span className="dot"></span>1:1 SESSION · 60 MINUTES</div>
          <h1 className="title">Settling the body, <em>then</em> the story.</h1>
          <p className="standfirst">A guided somatic session for the moments your nervous system asks for slower air, gentler ground. Each meeting begins with breath, ends with a single question to carry forward.</p>
          <div className="factrow">
            <div className="fact"><span className="k">DURATION</span><span className="v">60 min</span></div>
            <div className="fact"><span className="k">FORMAT</span><span className="v">Video · 1:1</span></div>
            <div className="fact"><span className="k">LANGUAGE</span><span className="v">English, <em>Spanish</em></span></div>
            <div className="fact"><span className="k">FOR</span><span className="v">Anxiety · Burnout · Grief</span></div>
          </div>
        </div>
      </header>
    );
  };

  // 5-image hero bento. Pure imagery. The largest tile carries a "View all" button.
  const Bento = () => (
    <div className="dpWrap">
      <div className="dpBento" style={{gridAutoRows: '142px'}}>
        <div className="tile c6 r4 lab">
          <img src="assets/portrait-1.jpg" alt="Maya in her studio" />
          <div className="cap">In the studio · Brooklyn</div>
          <button className="viewAll">
            <Icon name="search" size={12} />
            View all 12 photos
          </button>
        </div>
        <div className="tile c3 r2 lab">
          <img src="assets/tile-1.jpg" alt="Studio detail" />
          <div className="cap">The room</div>
        </div>
        <div className="tile c3 r2 lab">
          <img src="assets/tile-3.jpg" alt="Hands and tea" />
          <div className="cap">Hands · tea</div>
        </div>
        <div className="tile c3 r2 lab">
          <img src="assets/tile-5.jpg" alt="Bookshelf" />
          <div className="cap">Bookshelf</div>
        </div>
        <div className="tile c3 r2 lab">
          <img src="assets/tile-6.jpg" alt="Window light" />
          <div className="cap">Soft light, late morning</div>
        </div>
      </div>
    </div>
  );

  return (
    <article className="dpPage" data-screen-label="01 Session detail">
      <AppNav active="discover" />
      {heroVariant !== 'imageFirst' && (
        <div className="dpWrap">
          <BackRow to="Discover" kind="session" />
          <IssueLine kind="Session" issue="Vol. XII" date="October 2026" />
        </div>
      )}
      <Hero />
      {heroVariant !== 'split' && <Bento />}

      {/* ─────────────────────────────────────────────────────────
          PART 1 — Railed: hero info + how it unfolds + included
          The booking rail is sticky for this stretch only.
          ───────────────────────────────────────────────────────── */}
      <div className="dpWrap dpBody">
        <main>
          <BylineRow practitioner={practitioner} />

          <Highlights items={[
            { icon: 'leaf', title: 'Slow opening', body: 'The first 10 minutes are breathwork — no agenda, no worksheet. We arrive before we work.' },
            { icon: 'shield', title: 'Confidential & licensed', body: 'Held by a licensed clinician. Recordings off by default; you control the archive.' },
            { icon: 'spark', title: 'One question to carry', body: 'Each session ends with a single, written prompt — yours to sit with until next time.' },
          ]} />

          <Sec num="01 — THE INVITATION" title='What this <em>session</em> is for.'
               lede="If you've felt your shoulders living near your ears for weeks, if your sleep has thinned, if your jaw is asking a question your words haven't found yet — start here.">
            <p>This is a session for the body that has been carrying things quietly. We work somatically: noticing first, narrating later. You don't need to arrive with the right words; you only need to arrive.</p>
            <p>Together we'll move slowly through breath, gentle inquiry, and — when it's welcome — a single felt-sense exercise drawn from polyvagal practice. By the end, most clients report a softening they can't quite name. That's the work. That's the point.</p>
          </Sec>

          <Sec num="02 — RHYTHM" title="How a <em>session</em> unfolds.">
            <div className="dpSteps">
              <div className="step"><div className="n">i.</div><div className="body">
                <div className="t">Arriving (10 min)</div>
                <div className="s">Breath, posture, a brief scan of the body. No questions yet — just permission to land.</div>
              </div></div>
              <div className="step"><div className="n">ii.</div><div className="body">
                <div className="t">The work (35 min)</div>
                <div className="s">A guided somatic inquiry shaped to what you bring. Sometimes movement. Sometimes silence. Always your pace.</div>
              </div></div>
              <div className="step"><div className="n">iii.</div><div className="body">
                <div className="t">Integration (10 min)</div>
                <div className="s">A gentle return. We name what shifted, and I leave you with one written prompt for the week ahead.</div>
              </div></div>
              <div className="step"><div className="n">iv.</div><div className="body">
                <div className="t">After (5 min)</div>
                <div className="s">A short audio note arrives in your inbox by morning — your prompt, plus one breathwork track to keep close.</div>
              </div></div>
            </div>
          </Sec>

          <Sec num="03 — WHAT'S INCLUDED" title="What you'll <em>leave with</em>.">
            <div className="dpExpect">
              <div className="it"><div className="ic"><Icon name="video" size={18}/></div><div><div className="t">A 60-minute live video session</div><div className="s">Held over Heelar's encrypted video room — no app needed.</div></div></div>
              <div className="it"><div className="ic"><Icon name="mic" size={18}/></div><div><div className="t">A personal audio note</div><div className="s">A 5-minute voice memo from Maya, sent the morning after.</div></div></div>
              <div className="it"><div className="ic"><Icon name="book" size={18}/></div><div><div className="t">A written prompt</div><div className="s">One question to sit with — not to solve.</div></div></div>
              <div className="it"><div className="ic"><Icon name="leaf" size={18}/></div><div><div className="t">A breathwork track</div><div className="s">Eight minutes, recorded by Maya. Yours to keep.</div></div></div>
              <div className="it"><div className="ic"><Icon name="users" size={18}/></div><div><div className="t">Optional check-in</div><div className="s">A 15-minute follow-up call within two weeks, if you'd like one.</div></div></div>
              <div className="it"><div className="ic"><Icon name="shield" size={18}/></div><div><div className="t">Full confidentiality</div><div className="s">No notes shared. Recording is off unless you opt in.</div></div></div>
            </div>
          </Sec>
        </main>

        <aside className="dpRail">
          <BookingCard
            price="$140"
            unit="/ 60 min · 1:1"
            helpText="Held with care, ends with a question."
            ctaLabel="Reserve this session"
            secondaryCta="Send Maya a note first"
            trust={[
              { icon: 'shield', text: 'HSA / FSA eligible · superbill available' },
              { icon: 'cal', text: 'Free reschedule up to 24 hours before' },
              { icon: 'check', text: 'Held in Heelar\'s encrypted room — no app needed' },
            ]}
          />
        </aside>
      </div>

      {/* ─────────────────────────────────────────────────────────
          PART 2 — Full-width. Sections breathe edge-to-edge.
          Magazine flow: text-and-image asymmetric, pull quote, etc.
          ───────────────────────────────────────────────────────── */}
      <div className="dpFull">

        {/* MAGAZINE FLOW — modality + practice */}
        <section className="dpSec">
          <div className="secNum">04 — THE PRACTICE</div>
          <h2>Where the <em>work</em> comes from.</h2>
          <div className="dpFlow" style={{marginTop: 24}}>
            <div className="body">
              <p className="lede" style={{marginBottom: 24}}>Maya's work is rooted in three lineages — and a long, quiet apprenticeship in each. What you'll feel in session is the integration, not the citation.</p>
              <p>The framework is <strong>polyvagal-informed somatic therapy</strong>: we treat the nervous system as the first responder, the mind as the second. When the body feels safe, the story softens — sometimes to be told, sometimes to be set down.</p>
              <p>The practice draws on Peter Levine's Somatic Experiencing (Maya completed the full three-year certification at the SE Institute), Stephen Porges's polyvagal theory, and a year spent in residence at Esalen between 2018 and 2019 studying with Diane Poole Heller.</p>
              <p>In any given session, you might sit. You might lie down. You might be asked to feel for the floor of your chest, or to track the temperature in your palms. None of it is performance. None of it requires you to feel anything in particular. The body is allowed to do whatever it's already doing — only now it's being noticed.</p>
            </div>
            <aside className="side">
              <img src="assets/tile-3.jpg" alt="Detail of session space" />
              <div className="cap">"Notice the floor of your chest. Don't move it. Just say hello."</div>
            </aside>
          </div>
        </section>

        {/* Pull quote — sits between magazine flow and the next sections */}
        <div className="dpQuote">
          <div className="mark">"</div>
          <blockquote>I came in flooded. Forty minutes later I was breathing into the floor of my chest for the first time in months.</blockquote>
          <cite>Sofia M. — three sessions in</cite>
        </div>

        {/* WHO IT'S FOR + CONTRAINDICATIONS — practitioner-set fields */}
        <section className="dpSec">
          <div className="secNum">05 — IS THIS FOR YOU?</div>
          <h2>Who tends to <em>find their way</em> here.</h2>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, marginTop: 32}}>
            <div>
              <div style={{fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--royale-green)', fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8}}>
                <Icon name="check" size={14}/> Most welcome
              </div>
              <div className="dpExpect" style={{gridTemplateColumns: '1fr'}}>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">High-functioning anxiety</div><div className="s">The kind that doesn't show up at the office, but keeps you up at 3am.</div></div></div>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">Burnout & nervous-system fatigue</div><div className="s">When rest doesn't restore. When you've forgotten what slow feels like.</div></div></div>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">Grief, fresh or unfinished</div><div className="s">A loss, a transition, a thing you set down too quickly.</div></div></div>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">First-time somatic clients</div><div className="s">No prior practice needed. Many start here.</div></div></div>
              </div>
            </div>
            <div>
              <div style={{fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ink-700)', fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8}}>
                <Icon name="shield" size={14}/> Please ask first
              </div>
              <div className="dpExpect" style={{gridTemplateColumns: '1fr'}}>
                <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="shield" size={18}/></div><div><div className="t">Active acute crisis</div><div className="s">Maya recommends crisis-trained support first; she can help you find it.</div></div></div>
                <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="shield" size={18}/></div><div><div className="t">Recent significant trauma (under 6 weeks)</div><div className="s">A short consultation call helps choose pacing.</div></div></div>
                <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="shield" size={18}/></div><div><div className="t">Diagnosed dissociative disorders</div><div className="s">Maya works closely with your existing clinician when relevant.</div></div></div>
                <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="shield" size={18}/></div><div><div className="t">Under 18</div><div className="s">Maya practises with adults only at this time.</div></div></div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews — wider, calmer */}
        <section className="dpSec">
          <div className="secNum">06 — REVIEWS</div>
          <h2>What clients <em>tell us</em> after.</h2>
          <div className="dpAcc">
            <div className="icon"><Icon name="lotus" size={56} /></div>
            <div className="body">
              <div className="lbl"><Icon name="check" size={12}/>HEELAR-VERIFIED · 2024 PRACTITIONER FELLOWSHIP</div>
              <div className="meta">Maya is among 47 practitioners awarded fellowship status this year — recognition reserved for the top 5% by client outcomes.</div>
            </div>
            <div className="score">
              <div className="num">4.9</div>
              <div className="out">142 REVIEWS</div>
            </div>
          </div>

          <div className="dpRevs">
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-2.jpg" alt="" /></div><div><div className="nm">Hannah K.</div><div className="dt">3 WEEKS AGO</div></div></div>
              <Stars n={5}/>
              <div className="body">She didn't try to fix me. She just made the room safe enough that the part of me holding everything could put it down for a minute.</div>
            </div>
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-3.jpg" alt="" /></div><div><div className="nm">Daniel R.</div><div className="dt">1 MONTH AGO</div></div></div>
              <Stars n={5}/>
              <div className="body">First therapist who didn't make me feel like I needed to perform being well. We sat with the hard thing. That was the work.</div>
            </div>
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-2.jpg" alt="" /></div><div><div className="nm">Priya V.</div><div className="dt">2 MONTHS AGO</div></div></div>
              <Stars n={5}/>
              <div className="body">The audio note the next morning was the part I didn't know I needed. It made the session feel held even after it ended.</div>
            </div>
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-3.jpg" alt="" /></div><div><div className="nm">Jordan T.</div><div className="dt">3 MONTHS AGO</div></div></div>
              <Stars n={4}/>
              <div className="body">Slow in the best way. I came in expecting tools and left with something quieter than that — a permission slip, almost.</div>
            </div>
          </div>
        </section>

        {/* PRACTITIONER — full block */}
        <section className="dpPrac">
          <div className="portrait"><img src="assets/portrait-1.jpg" alt="Dr. Maya Aronson" /></div>
          <div className="body">
            <div className="lbl">ABOUT THE PRACTITIONER</div>
            <h3>Dr. Maya <em>Aronson</em></h3>
            <div className="role">PsyD · Licensed in CA, NY · Polyvagal & Somatic Experiencing certified</div>
            <p className="bio">Maya trained at Esalen and the Somatic Experiencing Institute after a decade in cognitive-behavioural therapy. Her work centres the body as the first responder, the mind as the second — a sequence she calls "ground first, story second." She writes the Heelar journal column on rest as a practice, not a reward.</p>
            <div className="stats">
              <div className="stat"><div className="n">12 yrs</div><div className="l">PRACTICE</div></div>
              <div className="stat"><div className="n">1,400+</div><div className="l">SESSIONS</div></div>
              <div className="stat"><div className="n">4.9</div><div className="l">RATING</div></div>
              <div className="stat"><div className="n">96%</div><div className="l">RETURN RATE</div></div>
            </div>
            <div className="acts">
              <button className="dpCta outline" style={{width:'auto', padding:'12px 22px', fontSize:14}}>Read full profile</button>
              <button className="dpCta outline" style={{width:'auto', padding:'12px 22px', fontSize:14}}>Send a question</button>
            </div>
          </div>
        </section>

        {/* MORE FROM PRACTITIONER */}
        <section className="dpMore">
          <div className="head">
            <h3>More <em>with Maya</em></h3>
            <a className="all" href="#">VIEW ALL 7 OFFERINGS →</a>
          </div>
          <div className="dpRel">
            <div className="card">
              <div className="img"><img src="assets/tile-2.jpg" alt="" /><div className="badge">Course</div></div>
              <div className="meta">6 WEEKS · SELF-PACED</div>
              <div className="t">Coming back to the body</div>
              <div className="s">A foundational somatic curriculum, paced for the over-thinker.</div>
              <div className="price">$220</div>
            </div>
            <div className="card">
              <div className="img"><img src="assets/tile-4.jpg" alt="" /><div className="badge">Workshop</div></div>
              <div className="meta">SAT · OCT 26 · 90 MIN</div>
              <div className="t">A morning of breath</div>
              <div className="s">Live group breathwork, capped at twelve. Tea after.</div>
              <div className="price">$45</div>
            </div>
            <div className="card">
              <div className="img"><img src="assets/tile-5.jpg" alt="" /><div className="badge">Session</div></div>
              <div className="meta">90 MIN · 1:1</div>
              <div className="t">Extended somatic intensive</div>
              <div className="s">For when an hour isn't quite the right shape.</div>
              <div className="price">$220</div>
            </div>
          </div>
        </section>

        {/* Things to know — practitioner-entered fields */}
        <section className="dpTtk">
          <div>
            <h4>Cancellation & rescheduling</h4>
            <div className="it"><Icon name="check" size={14}/><span>Free cancellation up to 24 hours before the session.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Reschedule any time with no fee.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Cancellations within 24 hours: 50% refund.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>If Maya cancels, you receive a full refund and a future credit.</span></div>
          </div>
          <div>
            <h4>Before we begin</h4>
            <div className="it"><Icon name="check" size={14}/><span>A short pre-session form — five minutes, optional.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Find a quiet room. Headphones if you have them.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Water nearby. A blanket, even better.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Loose, warm clothing — the body cools as it slows.</span></div>
          </div>
          <div>
            <h4>Practical details</h4>
            <div className="it"><Icon name="check" size={14}/><span>Held in English or Spanish — your choice.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Insurance superbill available on request.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>HSA / FSA eligible.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Sliding-scale slots open the first Monday each month.</span></div>
            <a className="more" href="#">Read all FAQs →</a>
          </div>
        </section>

        <DpFoot />
      </div>

      <div className="dpMBar">
        <div className="price">$140<small>per 60-min session</small></div>
        <button className="cta">Reserve →</button>
      </div>
    </article>
  );
};

window.SessionDetail = SessionDetail;
