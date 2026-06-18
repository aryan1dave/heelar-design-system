/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Reading view DATA. POSTS + ANYA reproduced VERBATIM
// from client/blog-page.jsx. Five templates, one practitioner.
// Every field traces to the practitioner. Do not paraphrase copy.
// ════════════════════════════════════════════════════════════

// ─── practitioner ───
const ANYA = {
  name: "Anya Reinhardt",
  where: "Berlin",
  modality: "Somatic therapist",
  bio: "Anya works with the parts of the nervous system that learned to wait — at the desk, with the news, with the person who never came back. Private hours, online and in her Mitte studio.",
  rating: 4.9,
  reviews: 312,
  followers: 4180,
  portrait: "https://i.pravatar.cc/440?img=32",
};

// ─── posts — one per template ───
const POSTS = {
  essay: {
    template: "essay",
    pillar: "Mind",
    title: "On softening — and why it isn't the same as giving up",
    subtitle: "An essay on the difference between yielding and collapsing, and the small daily practice of telling them apart.",
    cover: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1600",
    date: "Sunday, the 11th",
    readingMin: 7,
    tags: ["softening", "the body", "boundaries"],
    paragraphs: [
      "When we talk about softening, we often mean allowing. Allowing the breath to come without effort. Allowing the shoulders to settle a fraction lower than usual. Allowing the day's preferred posture — the held one — to be set down for a moment.",
      "But softening, properly understood, is not the same as collapsing. A field of long grass softens in the wind without breaking. The body, when it softens well, does the same — it bends, it yields, it stays rooted. It does not pour itself onto the floor.",
      { pull: "Softening is the act of meeting the moment with less armour than the moment seems to ask for. It is not surrender. It is a closer kind of attention." },
      "I think we miscalibrate this because the word arrives to us in the wrong company. It tends to sit next to words like let go, which most people interpret as let everything fall. But softening is closer to let through. The thing you've been bracing against — let it pass without taking up residence.",
      "What I notice, with the people I sit with, is that the moment of softening is almost always preceded by a moment of naming. Naming the held thing. Naming the bracing. Naming, sometimes, the fact that the body has been on duty for years without anyone telling it the war is over.",
      { pause: "Pause here. Take three slow breaths before reading on." },
      "And so what I want to offer — not as instruction but as a small daily practice — is a noticing. Once a day, find the place in your body that is still on duty. Greet it, briefly. And ask it, gently, whether it might be a degree less braced than it is.",
      "It will not always answer. Some bracings have been with us so long they have become structural. But the asking is the work. The body listens slowly, and it listens, mostly, to the shape of the question.",
    ],
  },

  letter: {
    template: "letter",
    pillar: "Heart",
    title: "On the morning after a hard conversation",
    subtitle: "A short letter to anyone who woke up wondering whether they said too much, or not enough.",
    date: "Berlin, the morning of —",
    cover: null,
    readingMin: 4,
    tags: ["repair", "letters"],
    paragraphs: [
      "Dear reader,",
      "I've been thinking about you this morning — not you specifically, but the particular way someone arrives at a piece of writing about repair. Probably tired. Probably running over the same sentence on a loop. Probably wondering whether to send a clarifying message, and whether that message would be repair or rehearsal.",
      "There is a thing my supervisor used to say, which I'll pass on: the conversation continues even when no one is speaking. The body keeps having it. The dreams keep having it. The walk to the kitchen for water at 2am — that's part of it too.",
      { pull: "What this means, practically, is that the repair you're worrying about is already underway." },
      "What you can do, this morning, is sit with the question of what you wanted to say. Not what you said. What you wanted to. The gap between the two is the place where the next conversation lives.",
      "And if you decide, after sitting with it, that there is a small clarification to be made — make it briefly. Repair is rarely long. It is mostly: here is what I meant. And then a pause, because the other person also needs the room to land.",
      "Take care of yourself today.",
    ],
    signature: { name: "Anya", place: "Berlin, in the cold sun" },
  },

  annotated: {
    template: "annotated",
    pillar: "Mind",
    title: "What the vagus nerve actually does, briefly and accurately",
    subtitle: "A teaching piece for clients who'd rather understand the mechanism than be told to just breathe.",
    cover: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1600",
    date: "9 March",
    readingMin: 11,
    tags: ["nervous system", "teaching", "polyvagal"],
    tag: "Essay · with notes",
    blocks: [
      {
        body: "The body's response to softness has been studied under different names — the relaxation response, the parasympathetic shift, downregulation. Across these frames, the mechanism is roughly the same: a long, slow exhale carries the body, by way of the vagus nerve, out of mobilisation and into rest.",
        note: { eyebrow: "References", text: "Porges, 1995; Benson, 1975; Sapolsky, 2004. The polyvagal account is the most current; the relaxation-response account is the most testable." },
      },
      {
        body: "What's worth knowing — and what is usually skipped — is that the vagus is not one nerve doing one thing. It is two distinct pathways with different evolutionary ages and different jobs. The older, dorsal branch produces the freeze response. The newer, ventral branch produces the felt sense of safety, of being-with.",
        note: null,
      },
      {
        body: "Most of the breath work that gets recommended at scale — the four-second-in, eight-second-out, the box-breath, the physiological sigh — is targeting the ventral vagus. It works, mechanically, by lengthening the exhale, which lowers the heart rate, which the brainstem reads as the threat is over, which loosens the sympathetic grip.",
        note: { eyebrow: "Worth saying", text: "If you find these techniques don't land, it may not be that they're failing — it may be that the body is still in dorsal freeze, where breath work is the wrong intervention." },
      },
      {
        body: "I tell clients this not to make them clinicians, but because the body settles faster when it knows what's happening. Mystery, even benign mystery, keeps the surveillance circuit awake.",
        note: null,
      },
    ],
  },

  broadside: {
    template: "broadside",
    pillar: "Spirit",
    title: "The body is not a problem to be fixed.",
    subtitle: "On the only thing I'll say loudly.",
    cover: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1600",
    date: "March 2025",
    readingMin: 3,
    tags: ["manifesto"],
    paragraphs: [
      "It is a place you live in. Sometimes it asks for less. Sometimes it asks for more. Mostly it asks to be heard.",
      "If the wellness industry has taught you to treat your body like a project, you have my permission to fire it and rehire your body — as roommate, as home, as collaborator. Not as job site.",
      "The thing in you that has been waiting to be told it's okay — that thing is not broken. That thing is the part that kept you alive while the rest of the world told you you were wrong.",
      "Soften towards it. That's all.",
    ],
  },

  quiet: {
    template: "quiet",
    pillar: "Spirit",
    title: "It is enough",
    subtitle: "A short note for a long day.",
    cover: null,
    date: "The 23rd, late",
    readingMin: 1,
    tags: [],
    paragraphs: [
      "It is enough.",
      "The day, the breath, the body holding you up through another hour.",
      { pull: "It is enough." },
      "Anything else, you can do tomorrow.",
    ],
  },
};

const BL_KIND = { essay:"An essay", letter:"A letter", annotated:"Essay · with notes", broadside:"A broadside", quiet:"A note" };
const BL_KIND_SHORT = { essay:"Essay", letter:"Letter", annotated:"Essay · with notes", broadside:"Broadside", quiet:"A note" };

Object.assign(window, { ANYA, POSTS, BL_KIND, BL_KIND_SHORT });
