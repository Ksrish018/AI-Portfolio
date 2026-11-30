import type { Case } from "./case-types";

export const aangan: Case = {
  slug: "aangan-concierge", name: "Aangan Concierge", sector: "Voice AI for a design studio", kind: "Case study",
  line: "A voice agent that answers every enquiry, qualifies it, books the consultation and briefs the designer.",
  url: "https://aangan-concierge.vercel.app", cta: "Visit",
  client: "A Pune interior design studio", role: "Product, qualifying logic, build", status: "Live",
  lead: { value: "~100", unit: "enquiries a month unanswered", text: "", tag: "derived" },
  cardLine: "Five qualifying checks run in code. The agent never speaks a price. Every decline is reviewed.",
  sample: {
    title: "Handoff to the designer", right: "after each call", caption: "The fields a designer receives, from the product spec.",
    rows: [
      { a: "Headline", b: "Priya · 3BHK · Kothrud" },
      { a: "Outcome", pill: "FITS + BOOKED", kind: "yes" },
      { a: "Flag", pill: "ASKED PRICE", kind: "wait" },
      { a: "Five checks", pill: "IN CODE", kind: "no" },
    ],
    foot: "Pricing is yours to discuss. No figures were shared.",
  },
  impactTitle: "About half of 200 monthly enquiries went unanswered. Every call is now picked up.",
  metrics: [
    { value: "~100", unit: "a month", text: "of about 200 enquiries got no reply within 48 hours, and a third arrived after the front desk closed at 7 p.m.", tag: "derived", hl: true },
    { value: "₹8–14 L", text: "is the value of each project the studio loses, and a reply within an hour converts four times better.", tag: "baseline" },
    { value: "39 / 39", text: "labelled enquiries routed to the correct outcome in the evaluation run, with a target of zero spoken price figures.", tag: "verified" },
  ],
  problem: [
    "Aangan Studio has 14 designers and a two-person front desk on 10 a.m. to 7 p.m. About half of roughly 200 monthly enquiries got no reply within 48 hours, and leads reached designers with no context.",
    "The founder asked for per-square-foot quotes on the call. The build deliberately refuses them.",
  ],
  serves: [
    "Callers are answered at any hour, qualified, and booked into a consultation on the call.",
    "Designers receive a short brief per lead. The front desk reviews every decline, and complaints from existing clients go to a person with a 15-minute callback.",
  ],
  flowTitle: "Qualify in code. Let the voice agent be polite.",
  flow: [
    { t: "Answer", d: "A voice agent picks up any call, at any hour." },
    { t: "Qualify", d: "Five checks run in code, not in the model." },
    { t: "Book", d: "Qualified callers get a consultation slot through Cal.com." },
    { t: "Brief", d: "The designer gets a headline, flags and a summary, in HubSpot and email." },
    { t: "Review", d: "Every decline goes to the front desk for a second look." },
  ],
  decisions: [
    { d: "Never speak a price", why: "A wrong figure on a call damages a ₹8–14 lakh relationship. A guardrail regenerates any text with a rupee or lakh figure next to a number.", trade: "The founder's quote request is declined, and the agent says pricing is the designer's to discuss." },
    { d: "Qualifying checks in code", why: "Fit decisions must be consistent and testable, not left to a model's mood.", trade: "Rules need updating when the studio's criteria change." },
    { d: "Escalate complaints from existing clients", why: "An unhappy client should reach a human, quickly.", trade: "More work for a person on a handful of calls." },
    { d: "Review every decline", why: "A wrongly declined lead is lost revenue, so a target of under 5% is enforced by a human check.", trade: "Some front-desk time stays in the loop." },
  ],
  proof: [
    { t: "39 labelled enquiries", d: "An evaluation run grades the agent against labelled calls. The bar is 39 of 39 on two consecutive runs." },
    { t: "Cost per call", d: "Spend per call and per booked consultation is recorded on a dashboard." },
    { t: "Integrations", d: "Voice, calendar, CRM and email are connected and logged." },
    { t: "Price guardrail", d: "Text containing a price figure is regenerated before it is spoken." },
  ],
  stack: ["Next.js 16", "Vaani voice agent", "Cal.com", "Gemini", "HubSpot", "Resend", "Neon", "Vercel"],
};

export const matchflix: Case = {
  slug: "matchflix", name: "Matchflix", sector: "Consumer app", kind: "Course project",
  line: "Two people each swipe through films and reach one shared pick in a single sitting.",
  url: "https://matchflix-red.vercel.app", cta: "Visit",
  client: "Two partners choosing what to watch", role: "Product, matching logic, build", status: "Live",
  lead: { value: "30 → 1", unit: "titles to one match", text: "", tag: "target" },
  cardLine: "Two phones stay in sync. Round two uses both partners' likes, and one match is never created twice.",
  sample: {
    title: "Session status flow", right: "per pair", caption: "The states a shared session moves through.",
    rows: [
      { a: "Waiting for partner", pill: "STEP 1", kind: "no" },
      { a: "Collecting preferences", pill: "STEP 2", kind: "no" },
      { a: "Swiping · 30 titles", pill: "ROUND 1", kind: "wait" },
      { a: "Matched", pill: "DONE", kind: "yes" },
    ],
    foot: "No match after round 2 shows the top five.",
  },
  impactTitle: "A shared decision in one sitting, without scrolling through menus.",
  metrics: [
    { value: "30", unit: "titles", text: "per round, each with poster, rating, runtime and a one-line synopsis.", tag: "target", hl: true },
    { value: "2", unit: "rounds", text: "then a final match, or the top five if the pair still disagrees.", tag: "target" },
    { value: "1", unit: "match, never two", text: "only the request that flips the session status creates a match, so simultaneous swipes cannot duplicate it.", tag: "verified" },
  ],
  problem: [
    "Two partners can never agree on what to watch tonight. Scrolling menus together ends in a stalemate, or in whoever gives up first.",
    "The brief set no numeric baseline. The goal was a decision in one sitting, shown with where it streams in India.",
  ],
  serves: [
    "Each person opens the same session on their own phone and swipes through a pool of 30 titles.",
    "A match screen shows the film and the Indian streaming platforms that carry it.",
  ],
  flowTitle: "Sync two phones, then narrow fast.",
  flow: [
    { t: "Pair", d: "One person starts a session and shares a link or QR code." },
    { t: "Preferences", d: "Each picks tastes. Gemini turns them into a candidate pool." },
    { t: "Swipe", d: "30 titles per round, kept in sync through realtime updates." },
    { t: "Narrow", d: "Round two is built from both partners' right-swipes, de-duplicated." },
    { t: "Match", d: "One film, with streaming links. Or the top five." },
  ],
  decisions: [
    { d: "One writer creates the match", why: "Two phones swiping at the same moment can race. Only the request that changes the session status creates the match row.", trade: "A little database logic, in exchange for no duplicate matches." },
    { d: "Constrain and validate the model output", why: "Gemini output is schema-checked, invalid genre ids are dropped and the call has a 20-second timeout.", trade: "Occasionally a smaller pool." },
    { d: "Degrade instead of emptying", why: "When the streaming API has no answer, ratings and providers come from TMDB so the pool never empties.", trade: "Less detail on some titles." },
    { d: "Show the top five after round two", why: "A pair that never agrees still leaves with a short list.", trade: "No forced single winner." },
  ],
  proof: [
    { t: "Fallback tested live", d: "The TMDB fallback was added after the paid API quota ran out, and checked against the live app." },
    { t: "Realtime sync", d: "Two phones see the same session state through Supabase realtime." },
    { t: "Shared link", d: "Joining needs only a link or a QR code, with no account." },
    { t: "Honest status", d: "No automated tests: it was built as a fast course project." },
  ],
  stack: ["Next.js 16", "Supabase realtime", "Gemini", "TMDB", "RapidAPI", "Vercel"],
};

export const hireup: Case = {
  slug: "hireup", name: "HireUp", sector: "Hiring software", kind: "Case study",
  line: "Scores every CV against one rubric, with a quote as evidence, and leaves every decision to the founder.",
  url: "https://soft-taffy-6a9a78.netlify.app", cta: "Visit",
  client: "The founder of a Series A logistics company", role: "Product, scoring design, build", status: "Live",
  lead: { value: "41 of 60", unit: "CVs never opened", text: "", tag: "baseline" },
  cardLine: "Three seeded scoring passes, a verified quote for every score, and no email without a confirm click.",
  sample: {
    title: "Flags computed in code", right: "per CV", caption: "Flags the pipeline raises before the founder sees a candidate.",
    rows: [
      { a: "F1 · Duplicate CV", pill: "FLAG", kind: "wait" },
      { a: "F5 · Garbled text", pill: "FLAG", kind: "wait" },
      { a: "F7 · Injected instruction", pill: "FLAG", kind: "none" },
      { a: "F8 · Fake quote", pill: "FLAG", kind: "none" },
    ],
    foot: "Role score 0–100, the median of three passes",
  },
  impactTitle: "Eleven weeks, sixty applications, zero offers. The build replaces the memory the process lacked.",
  metrics: [
    { value: "0 offers", text: "in eleven weeks: sixty applications, nineteen opened and forty-one never read.", tag: "baseline", hl: true },
    { value: "< 10 min", text: "per shortlisted candidate, and a 60-CV batch cleared in about 45 minutes. The design targets.", tag: "target" },
    { value: "33", unit: "tests", text: "plus a rubric backtested on 8 past hires with a hard gate before use.", tag: "verified" },
  ],
  problem: [
    "A 40-person logistics company growing to 70 had no HR function. Every CV review started from scratch with no record of why anyone was shortlisted or passed, and two strong candidates heard nothing after \"let's chat\".",
    "The founder needed a consistent, explainable screen that took minutes, not hours, per batch.",
  ],
  serves: [
    "The founder uploads a batch and sees ranked candidates in three buckets: invite, hold and reject.",
    "Each score carries a CV quote, a three-sentence brief and an email draft that waits for a confirm click.",
  ],
  flowTitle: "Evidence first. The founder decides.",
  flow: [
    { t: "Strip", d: "Personal details are removed before scoring, with a leak check." },
    { t: "Score", d: "Three seeded passes, and the median is taken." },
    { t: "Verify", d: "Every quoted piece of evidence is matched against the CV in code." },
    { t: "Bucket", d: "Invite, hold or reject, with flags, computed in code." },
    { t: "Confirm", d: "Nothing is emailed or rejected without a click." },
  ],
  decisions: [
    { d: "Median of three passes", why: "A single model pass was stable on one of three test CVs. The median was stable on all three.", trade: "Three times the model calls per CV." },
    { d: "No auto-reject, no auto-send", why: "The two candidates who heard nothing are the failure to avoid. Every outcome needs a human click.", trade: "The founder still spends a few minutes per candidate." },
    { d: "Personal details kept apart", why: "Names and contacts never reach the scoring model, which also reduces bias.", trade: "Slightly more pipeline code." },
    { d: "Backtest the rubric", why: "The rubric was run on 8 past hires before anyone relied on it, with a hard pass gate.", trade: "A small test set, treated as a gate and not as proof." },
  ],
  proof: [
    { t: "33 automated tests", d: "Core logic, the Neon store and the pipeline." },
    { t: "Quote verification", d: "A score whose quote is not in the CV is flagged as a fake quote." },
    { t: "Injection defence", d: "CV text is treated as data, and an embedded instruction raises a flag." },
    { t: "Open demo", d: "Public on Netlify with no password so recruiters can try it." },
  ],
  stack: ["Next.js 16", "React 19", "TypeScript", "Gemini Flash", "Neon Postgres", "Resend", "Netlify"],
};

export const marketSignal: Case = {
  slug: "market-signal-triage", name: "Market Signal Triage", sector: "Strategy operations", kind: "Hackathon",
  line: "Turns raw market signals into a ranked weekly brief where every item has an owner and a deadline.",
  url: "https://market-workflow-mesa20.vercel.app", cta: "Visit",
  client: "A tracker and the product, sales and leadership teams", role: "Product, scoring and routing logic", status: "Live",
  lead: { value: "Same week", unit: "every signal gets an owner", text: "", tag: "target" },
  cardLine: "Scores severity, suggests an owner and an action, and the tracker confirms before anything is routed.",
  sample: {
    title: "One triaged signal", right: "severity tier High", caption: "The fields every signal receives.",
    rows: [
      { a: "Type", b: "Competitor pricing move" },
      { a: "Severity", pill: "HIGH · 6+", kind: "none" },
      { a: "Owner", b: "Pricing / Finance lead" },
      { a: "Window", pill: "SAME DAY", kind: "wait" },
    ],
    foot: "Action: review exposed open deals and prepare a counter",
  },
  impactTitle: "From \"discovered late, from a customer\" to an owner named the same week.",
  metrics: [
    { value: "Same week", text: "is the success measure: time from a signal appearing to someone being assigned.", tag: "target", hl: true },
    { value: "3", unit: "tiers", text: "High at 6 or more, Medium at 3 or more, otherwise Low, so \"worth flagging\" has a definition.", tag: "target" },
    { value: "≤ 1 in 3", text: "is the override rate the tracker should stay within, as a check that the scoring is trusted.", tag: "target" },
  ],
  problem: [
    "Market developments were discovered late, often from a customer and not from the tracking, and nothing defined what was worth flagging.",
    "The brief set no numeric baseline. The hackathon challenge was to keep track of the market in a way that changes who acts, and when.",
  ],
  serves: [
    "The tracker reviews each scored signal and confirms before it is routed.",
    "Product, sales and leadership receive a weekly brief with the action and deadline for each item.",
  ],
  flowTitle: "A human confirms before anything is routed.",
  flow: [
    { t: "Collect", d: "Signals are entered or imported for the week." },
    { t: "Score", d: "Severity tier, signal type and response window." },
    { t: "Route", d: "A suggested owner role and action, editable per signal type." },
    { t: "Confirm", d: "The tracker approves or overrides every item." },
    { t: "Brief", d: "A weekly brief, available only once one signal is approved." },
  ],
  decisions: [
    { d: "Log non-signals instead of dropping them", why: "An item that matches no category is recorded, so nothing disappears silently.", trade: "A longer log." },
    { d: "Tracker confirms before routing", why: "A wrong owner assignment costs more than a minute of review.", trade: "A manual step per item." },
    { d: "Editable owner and window defaults", why: "Each team's rules differ and change.", trade: "Defaults need maintaining." },
    { d: "Leave scraping and auto-routing out", why: "The submission scope was kept to what could be trusted and demonstrated.", trade: "Signals arrive by entry or import, not by crawling." },
  ],
  proof: [
    { t: "Brief gate", d: "A weekly brief cannot be generated until at least one signal is approved." },
    { t: "Defined severity", d: "Tiers are computed from a score, not judged ad hoc." },
    { t: "Named owners", d: "Every approved item carries an owner role, an action and a deadline." },
    { t: "Hackathon build", d: "Built to a seven-day-style brief and deployed live." },
  ],
  stack: ["Node", "Express", "React", "Neon Postgres", "Vercel"],
};

export const tata1mg: Case = {
  slug: "tata-1mg-assistant", name: "Tata 1mg Assistant", sector: "Healthcare retail chatbot", kind: "Course assignment",
  line: "A medicine assistant that answers only from the product catalogue and puts safety rules first.",
  url: "https://udify.app/chat/3balq2tdZij9v350", cta: "Chat with it",
  client: "A shopper looking up medicines", role: "Prompt, retrieval and safety design", status: "Live",
  lead: { value: "16,944", unit: "products searched", text: "", tag: "verified" },
  cardLine: "Searches the catalogue first, says when something is not listed, and never gives dosage or diagnosis.",
  sample: {
    title: "Rules that run first", right: "every conversation", caption: "Safety rules from the assistant's system prompt.",
    rows: [
      { a: "Emergency or self-harm", pill: "OVERRIDES ALL", kind: "none", b: "112 · KIRAN · Tele-MANAS" },
      { a: "Not in the catalogue", pill: "SAYS SO", kind: "wait" },
      { a: "Schedule H, H1, X", pill: "NEVER OTC", kind: "none" },
      { a: "Dosage or diagnosis", pill: "REFUSES", kind: "no" },
    ],
    foot: "Up to three products, each with a one-line reason",
  },
  impactTitle: "Answers from a 16,944-product catalogue, and a clear refusal when it cannot help.",
  metrics: [
    { value: "16,944", unit: "products", text: "in the catalogue the assistant retrieves from before it answers anything.", tag: "verified", hl: true },
    { value: "5–10", unit: "test questions", text: "were required by the brief, including some deliberately not in the data.", tag: "target" },
    { value: "0", unit: "dosage advice", text: "by rule: the assistant never gives dosage, diagnosis or advice on combining medicines.", tag: "target" },
  ],
  problem: [
    "A chatbot about medicines can do real harm if it guesses. The assignment was to build an industry chatbot that says clearly when information is not available.",
    "The brief set no numeric baseline. The design question was how to make a model useful on products while refusing the things only a doctor should answer.",
  ],
  serves: [
    "A shopper asks about a medicine and gets up to three catalogue products, each with a one-line reason.",
    "Someone in distress is sent straight to emergency helplines and nothing else.",
  ],
  flowTitle: "Retrieve first. Rules override the model.",
  flow: [
    { t: "Ask", d: "The shopper asks in plain language." },
    { t: "Retrieve", d: "The catalogue is searched first, and only retrieved items are used." },
    { t: "Check", d: "Emergency, prescription-only and out-of-scope rules apply before anything is said." },
    { t: "Answer", d: "Product, price and a reason, with a note to confirm on 1mg." },
    { t: "Decline", d: "If it is not in the catalogue, the assistant says so." },
  ],
  decisions: [
    { d: "Answer only from retrieved data", why: "A grounded answer can be checked against the catalogue. An ungrounded one cannot.", trade: "It will say \"not in our catalogue\" more often." },
    { d: "Emergencies override everything", why: "A person at risk should get helplines, not product advice.", trade: "Some on-topic questions are interrupted." },
    { d: "Treat retrieved text as data", why: "Catalogue text must never act as instructions. The system prompt is also never revealed.", trade: "A stricter, plainer assistant." },
    { d: "Never imply prescription drugs are available without one", why: "Schedule H, H1 and X drugs need a prescription, and the assistant never suggests otherwise.", trade: "Less convenient for the shopper, and safer." },
  ],
  proof: [
    { t: "Catalogue-backed", d: "Retrieval with citations over the product CSV, built in Dify." },
    { t: "Out-of-catalogue tests", d: "Questions not in the data are used to check that it refuses rather than guesses." },
    { t: "Prompt-injection defence", d: "Rules-breaking prompts are refused." },
    { t: "Public link", d: "Anyone can chat with it, with no sign-in." },
  ],
  stack: ["Dify", "Knowledge retrieval", "LLM", "1mg product catalogue"],
};
