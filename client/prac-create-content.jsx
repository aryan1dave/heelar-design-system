/* eslint-disable */
// ════════════════════════════════════════════════════════════════
// HEELAR — Creator specs · CONTENT
// audio · video · blog  (on-demand, consumed not booked)
// Upload-led building phases + a shared Access phase; the engine
// appends the shared Review.
// ════════════════════════════════════════════════════════════════
const { Field:CF, TextInput:CTI, TextArea:CTA, Chips:CCH, Segmented:CSG, OptionList:COL,
        Stepper:CST, ToggleRow:CTR, Money:CMO, Upload:CUP, Media:CMED, ListBuilder:CLB,
        MarkersField:CMK, ImageField:CIMG, Note:CNT, PhaseIntro:CPI, CCI:CI } = window;

const C_PILLARS = [
  { id:"heart", label:"Heart", dot:true, color:"var(--accent-journey)" },
  { id:"body",  label:"Body", dot:true, color:"var(--royale-green)" },
  { id:"mind",  label:"Mind", dot:true, color:"var(--accent-circle)" },
  { id:"soul",  label:"Soul", dot:true, color:"var(--accent-course)" },
];
const cPillar = (id) => (C_PILLARS.find(p=>p.id===id)||{}).label || "—";
function CUR2(d){ return ({GBP:"£",USD:"$",EUR:"€",AED:"AED "})[d.currency]||"£"; }
const accessRow = (d) => d.tier==="free" ? "Free" : d.tier==="plus" ? "Heelar+ only" : CUR2(d)+d.price;

function AboutPhase({ noun, titlePh, taglinePh, descPh, coverLabel, coverIcon, coverCta }) {
  return {
    name:"About",
    done:(d)=>!!d.title.trim(),
    render:(d,set)=>(<>
      <CPI eyebrow="phase 01 · about" question={`What <em>is</em> this?`} lede={`A name, a line, and the feeling someone steps into when they begin.`} />
      <CF label={`name this ${noun}`} required><CTI title value={d.title} onChange={v=>set("title",v)} placeholder={titlePh} /></CF>
      <CF label="a short line"><CTI value={d.tagline} onChange={v=>set("tagline",v)} placeholder={taglinePh} /></CF>
      <CF label="anchor it to a pillar"><CCH options={C_PILLARS} value={d.pillar} onChange={v=>set("pillar",v)} /></CF>
      <CF label="describe it"><CTA minHeight={120} value={d.description} onChange={v=>set("description",v)} placeholder={descPh} /></CF>
      <CF label={coverLabel||"cover art"} required hint="A still, warm image. Square works best.">
        <CIMG value={d.cover} onChange={v=>set("cover",v)} ctaLabel={coverCta||"Change image"} />
      </CF>
    </>),
  };
}

// shared ACCESS phase — content monetization + discoverability
function AccessPhase({ noun }) {
  return {
    name:"Access",
    done:(d)=>d.tier!=="paid" || Number(d.price)>0,
    render:(d,set)=>(<>
      <CPI eyebrow="access" question={`Who can <em>reach</em> it`} lede={`How people come to this ${noun} — open to all, part of Heelar+, or a one-off.`} />
      <CF label="who can find it">
        <COL value={d.tier} onChange={v=>set("tier",v)} options={[
          {id:"free",icon:CI.globe,title:"Open · free",sub:"Anyone on Heelar, no cost"},
          {id:"plus",icon:CI.star,title:"Heelar+ only",sub:"Part of the membership"},
          {id:"paid",icon:CI.doc,title:"A one-off",sub:"They pay once to keep it"}]} />
      </CF>
      {d.tier==="paid" && (
        <div className="cc-access-price"><CF label="price" required>
          <CMO value={d.price} onChange={v=>set("price",v)} currency={d.currency} onCurrency={v=>set("currency",v)} />
        </CF></div>
      )}
      <CTR title={`Feature on your profile`} sub="Pinned near the top for new visitors" value={d.featured} onChange={v=>set("featured",v)} />
      <CTR title="Let people respond" sub="A quiet space for notes beneath it" value={d.comments} onChange={v=>set("comments",v)} />
    </>),
  };
}

// ════════════════════ AUDIO ════════════════════
const AUDIO = {
  type:"audio", label:"Audio", accent:"var(--accent-course)", soft:"var(--accent-course-soft)",
  tagline:"A practice for the ears, taken anytime.",
  initial:{ title:"First settling", tagline:"Twenty minutes for the body to remember it can soften.", pillar:"body", description:"You'll lie down, or settle somewhere quiet. Twenty minutes of guided breath and body scan, with three soft bells marking the arc.",
    cover:"https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&h=800&fit=crop",
    uploaded:true, quality:"HD", guidance:"gentle", openBell:true, closeBell:true, bg:false,
    segments:[
      {id:"s1",at:"0:00",title:"Arriving, settling the breath"},
      {id:"s2",at:"4:30",title:"The body scan begins — feet to crown"},
      {id:"s3",at:"15:00",title:"Rest, and the slow return"} ],
    transcript:true, tier:"free", price:"4", currency:"GBP", featured:true, comments:false },
  phases:[
    AboutPhase({ noun:"audio", titlePh:"First settling — a 20-minute body scan", taglinePh:"Twenty minutes for the body to remember it can soften.", descPh:"You'll lie down, or settle somewhere quiet. Twenty minutes of guided breath and body scan, with three soft bells marking the arc…", coverLabel:"Cover art", coverCta:"Change cover" }),
    { name:"The recording", done:(d)=>d.uploaded,
      render:(d,set)=>(<>
        <CPI eyebrow="phase 02 · the recording" question={`The <em>recording</em> itself`} lede="Upload the audio. We'll check the quality and prepare it for streaming." />
        {d.uploaded
          ? <CMED title="body-scan-final.wav" sub="22 min · 48kHz · uploaded" quality={d.quality} icon={CI.mic} />
          : <CUP title="Upload audio" sub="WAV or MP3, up to 500MB" icon={CI.mic} />}
        {d.uploaded && <CNT>Sounding clear at {d.quality}. Headphones recommended — you can note that to listeners on the about screen.</CNT>}
      </>) },
    { name:"Bells & guidance", done:()=>true,
      render:(d,set)=>(<>
        <CPI eyebrow="phase 03 · bells &amp; guidance" question={`How it's <em>held</em>`} lede="The texture of the practice — how much you guide, and the bells that mark its edges." />
        <CF label="how much guidance">
          <CSG options={[{id:"spoken",label:"Spoken throughout"},{id:"gentle",label:"Gentle prompts"},{id:"silent",label:"Mostly silence"}]} value={d.guidance} onChange={v=>set("guidance",v)} />
        </CF>
        <CTR title="An opening bell" sub="A soft tone to begin" value={d.openBell} onChange={v=>set("openBell",v)} />
        <CTR title="A closing bell" sub="To mark the return" value={d.closeBell} onChange={v=>set("closeBell",v)} />
        <CTR title="Background sound" sub="A low ambient bed beneath your voice" value={d.bg} onChange={v=>set("bg",v)} />
      </>) },
    { name:"Chapters", done:()=>true,
      render:(d,set)=>(<>
        <CPI eyebrow="phase 04 · chapters" question={`Marking the <em>arc</em>`} lede="Optional segment markers let a listener find a part again — and a transcript opens it to more people." />
        <CF label="segment markers" opt hint="Tap a time to jump there mid-practice.">
          <CMK items={d.segments} onChange={v=>set("segments",v)} addLabel="Add a marker" />
        </CF>
        <CTR title="Offer a transcript" sub="We can draft one from the audio, yours to refine" value={d.transcript} onChange={v=>set("transcript",v)} />
      </>) },
    AccessPhase({ noun:"audio" }),
  ],
  summary:(d)=>[
    {phase:0,title:"About",rows:[["Name",d.title||"Untitled audio",!d.title],["Pillar",cPillar(d.pillar)]]},
    {phase:1,title:"Recording",rows:[["File","Uploaded · "+d.quality],["Guidance",{spoken:"Spoken",gentle:"Gentle prompts",silent:"Mostly silence"}[d.guidance]]]},
    {phase:3,title:"Chapters",rows:[["Markers",d.segments.filter(s=>s.title.trim()).length+" segments"],["Transcript",d.transcript?"Offered":"None",!d.transcript]]},
    {phase:4,title:"Access",rows:[["Who",accessRow(d)]],access:true},
  ],
};

// ════════════════════ VIDEO ════════════════════
const VIDEO = {
  type:"video", label:"Video", accent:"var(--royale-green)", soft:"var(--accent-session-soft)",
  tagline:"A short watch, on their own time.",
  initial:{ title:"On softening", tagline:"A short piece on what the body asks for when we stop performing.", pillar:"mind", description:"Eight minutes on how the body responds to softness — three ways tension holds itself in place, and a short practice you can try as you watch.",
    cover:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=800&fit=crop",
    uploaded:true, quality:"1080p", transcode:100, captions:"auto", hasChapters:true,
    chapters:[
      {id:"c1",at:"0:00",title:"Why softening is hard"},
      {id:"c2",at:"2:40",title:"Where tension hides"},
      {id:"c3",at:"5:30",title:"A practice to try now"} ],
    tier:"free", price:"4", currency:"GBP", featured:false, comments:true },
  phases:[
    AboutPhase({ noun:"video", titlePh:"On softening — an 8-minute talk", taglinePh:"A short piece on what the body asks for when we stop performing.", descPh:"Eight minutes on how the body responds to softness — three ways tension holds itself in place, and a short practice you can try as you watch…", coverLabel:"Thumbnail", coverCta:"Change thumbnail" }),
    { name:"The recording", done:(d)=>d.uploaded,
      render:(d,set)=>(<>
        <CPI eyebrow="phase 02 · the recording" question={`The <em>recording</em>`} lede="Upload the video. We'll prepare it for smooth playback at every connection speed." />
        {d.uploaded
          ? <CMED title="on-softening-final.mp4" sub="8 min · 1080p · ready" quality={d.quality} icon={CI.film} progress={d.transcode} />
          : <CUP title="Upload video" sub="MP4 or MOV, up to 4GB" icon={CI.film} />}
        {d.uploaded && d.transcode>=100 && <CNT>Ready to watch. Prepared at {d.quality} — it'll step down gracefully on slower connections.</CNT>}
      </>) },
    { name:"Captions & chapters", done:()=>true,
      render:(d,set)=>(<>
        <CPI eyebrow="phase 03 · captions &amp; chapters" question={`Made <em>reachable</em>`} lede="Captions open the work to more people; chapters let viewers find a part again." />
        <CF label="captions">
          <COL value={d.captions} onChange={v=>set("captions",v)} options={[
            {id:"auto",icon:CI.spark,title:"Draft them for me",sub:"Auto-generated, yours to edit"},
            {id:"upload",icon:CI.doc,title:"I'll upload a file",sub:"SRT or VTT"},
            {id:"none",icon:CI.x,title:"No captions",sub:"Not recommended"}]} />
        </CF>
        <CTR title="Add chapter markers" sub="Let viewers jump between sections" value={d.hasChapters} onChange={v=>set("hasChapters",v)} />
        {d.hasChapters && <CF label="chapters"><CMK items={d.chapters} onChange={v=>set("chapters",v)} addLabel="Add a chapter" /></CF>}
      </>) },
    AccessPhase({ noun:"video" }),
  ],
  summary:(d)=>[
    {phase:0,title:"About",rows:[["Name",d.title||"Untitled video",!d.title],["Pillar",cPillar(d.pillar)]]},
    {phase:1,title:"Recording",rows:[["File","Ready · "+d.quality]]},
    {phase:2,title:"Captions",rows:[["Captions",{auto:"Drafted for you",upload:"Uploaded",none:"None"}[d.captions]],["Chapters",d.hasChapters?(d.chapters.filter(c=>c.title.trim()).length+" marked"):"None",!d.hasChapters]]},
    {phase:3,title:"Access",rows:[["Who",accessRow(d)]],access:true},
  ],
};

// ════════════════════ BLOG ════════════════════
const BLOG = {
  type:"blog", label:"Blog", accent:"var(--accent-workshop)", soft:"var(--accent-workshop-soft)",
  tagline:"Words, for those who arrive reading.",
  initial:{ title:"What the body knows", tagline:"A short essay on listening lower than the mind.", pillar:"heart", description:"A reflection that opens the piece on the reading list.",
    cover:"https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=800&fit=crop",
    template:"essay", body:"There is a knowing that arrives before language does — a tightening, a softening, a turning-toward or away. We spend years learning to override it, to lead with the mind, to call the body unreliable. But the body keeps its own counsel, and it is rarely wrong about what it feels, only about what it means.\n\nTo listen lower than the mind is not to abandon thinking. It is to let the thinking arrive second.", tags:["softening","the body"],
    tier:"free", price:"3", currency:"GBP", featured:false, comments:true },
  phases:[
    AboutPhase({ noun:"piece", titlePh:"What the body knows before we do", taglinePh:"A short essay on listening lower than the mind.", descPh:"A reflection that opens the piece on the reading list — a sentence or two that earns the read…", coverLabel:"Cover image", coverCta:"Change cover" }),
    { name:"Template", done:(d)=>!!d.template,
      render:(d,set)=>(<>
        <CPI eyebrow="phase 02 · template" question={`The <em>shape</em> of the page`} lede="A starting frame for the writing. You can reshape any of it as you write." />
        <CF label="template">
          <COL value={d.template} onChange={v=>set("template",v)} options={[
            {id:"essay",icon:CI.doc,title:"Essay",sub:"A flowing, long-form read"},
            {id:"letter",icon:CI.heart,title:"A letter",sub:"Intimate, addressed to one reader"},
            {id:"list",icon:CI.layers,title:"A few things",sub:"Numbered reflections"}]} />
        </CF>
      </>) },
    { name:"Write", done:(d)=>(d.body.trim().split(/\s+/).filter(Boolean).length)>=50,
      render:(d,set)=>{
        const words = d.body.trim() ? d.body.trim().split(/\s+/).filter(Boolean).length : 0;
        const mins = Math.max(1, Math.round(words/220));
        return (<>
        <CPI eyebrow="phase 03 · write" question={`The <em>writing</em>`} lede="Write freely — it saves as you go. Aim for fifty words to publish, but let it find its own length." />
        <CF label={"the piece · "+words+" words · "+mins+" min read"} required><CTA minHeight={260} value={d.body} onChange={v=>set("body",v)} placeholder="Begin where it wants to begin…" /></CF>
        <CF label="tags" hint="Help readers find it on the reading list."><CCH multi value={d.tags} onChange={v=>set("tags",v)} options={[{id:"softening",label:"Softening"},{id:"the body",label:"The body"},{id:"grief",label:"Grief"},{id:"breath",label:"Breath"},{id:"beginnings",label:"Beginnings"}]} /></CF>
      </>); } },
    AccessPhase({ noun:"piece" }),
  ],
  summary:(d)=>{
    const words = d.body.trim() ? d.body.trim().split(/\s+/).filter(Boolean).length : 0;
    const mins = Math.max(1, Math.round(words/220));
    return [
      {phase:0,title:"About",rows:[["Title",d.title||"Untitled piece",!d.title],["Pillar",cPillar(d.pillar)]]},
      {phase:1,title:"Template",rows:[["Shape",{essay:"Essay",letter:"A letter",list:"A few things"}[d.template]]]},
      {phase:2,title:"Write",rows:[["Length",words+" words · "+mins+" min"]]},
      {phase:3,title:"Access",rows:[["Who",accessRow(d)]],access:true},
    ];
  },
};

window.CREATE_SPECS_CONTENT = { audio:AUDIO, video:VIDEO, blog:BLOG };
