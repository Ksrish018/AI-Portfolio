import type { Case } from "./case-types";

// Numbers are tagged by source: baseline (from the client brief), derived (arithmetic on a baseline),
// verified (tests or live checks), target (set by the design). Nothing is estimated beyond that.

export const sutranet: Case = {
  slug: "sutranet", name: "Sutranet", sector: "Strategy software", kind: "Independent project",
  line: "A strategy advisor for founders, grounded in 23 business authors and the day's market signals.",
  url: "https://sutranet.vercel.app", cta: "Try the demo",
  note: "No sign-up: the demo account is shared and limited to 10 new sessions a day. The first visit after a quiet spell can take a minute.",
  client: "Founders and operators", role: "Product, retrieval design, build", status: "Live, demo account",
  lead: { value: "23", unit: "authors, 820 passages", text: "", tag: "verified" },
  cardLine: "Breaks a business problem down, asks sharp questions, then recommends with named frameworks and live signals.",
  sample: {
    title: "Sessions in the demo account", right: "3 of 3 complete", caption: "Three finished sessions that visitors can open in the demo account.",
    rows: [
      { a: "GTM", pill: "COMPLETE", kind: "yes", b: "Meta ad costs up 40%" },
      { a: "Operations", pill: "COMPLETE", kind: "yes", b: "18% monthly churn" },
      { a: "Finance", pill: "COMPLETE", kind: "yes", b: "7 months of runway" },
    ],
    foot: "Export: PDF, Word or Excel brief",
  },
  impactTitle: "A consultant-style second opinion in about five minutes.",
  metrics: [
    { value: "23", unit: "authors", text: "behind a library of 820 indexed passages that every recommendation draws on.", tag: "verified", hl: true },
    { value: "4", unit: "modules", text: "covering growth, operations, strategy and finance, each with its own reasoning path.", tag: "verified" },
    { value: "5", unit: "min a session", text: "per module, with the output exported as a PDF, Word or Excel brief.", tag: "target" },
  ],
  problem: [
    "Founders make strategic calls alone. A consultant is expensive, and the standard frameworks take time to work through properly.",
    "The aim was a structured second opinion that asks the right questions first, reasons with established frameworks, and checks itself against what the market is doing now.",
  ],
  serves: [
    "A founder or operator describes a problem in plain language and answers a few clarifying questions.",
    "They receive a recommendation they can defend in a meeting, with the framework named only at the end.",
  ],
  flowTitle: "Retrieval first, opinion second.",
  flow: [
    { t: "Describe", d: "The problem in plain language, with business context from a saved profile." },
    { t: "Break down", d: "Symptoms, likely causes and the data that would settle it." },
    { t: "Clarify", d: "The number of questions scales with how clear the problem already is." },
    { t: "Recommend", d: "Grounded in the authors' frameworks and Hacker News, Reddit and GDELT signals." },
    { t: "Take away", d: "A brief to share, exported in three formats." },
  ],
  decisions: [
    { d: "Name the framework only at the end", why: "Founders want the answer, not the jargon. The reasoning leads and the source follows.", trade: "Less impressive on first read, more usable in a meeting." },
    { d: "Cap clarifying questions by clarity", why: "A clear problem needs fewer questions. A heuristic score sets the cap so sessions stay short.", trade: "A vague problem gets more questions before any advice." },
    { d: "Let users bring their own model key", why: "Keeps the demo free to run and the user in control of cost. Keys are stored encrypted.", trade: "One extra setup step for heavy users." },
    { d: "Lock the demo account", why: "A shared account must not be edited or deleted by visitors. Settings and deletes are blocked, and sessions are capped at 10 a day.", trade: "Visitors cannot save their own work without signing up." },
  ],
  proof: [
    { t: "Free to run", d: "Deployed on Render, MongoDB Atlas and Vercel free tiers, with no paid service needed." },
    { t: "Three seeded sessions", d: "Growth, operations and finance cases run end to end through the live API." },
    { t: "Live signals", d: "Market data from Hacker News, Reddit and GDELT, fetched at session time." },
    { t: "Safe by default", d: "Password reset, account locks and key encryption are handled server side." },
  ],
  stack: ["FastAPI", "React", "MongoDB Atlas", "Gemini", "Render", "Vercel"],
};

export const fundingRadar: Case = {
  slug: "funding-radar", name: "Funding Radar", sector: "Venture capital", kind: "Final project",
  line: "Reads the startup funding news each morning and drafts the first email to every founder who fits.",
  url: "https://funding-radar-sand.vercel.app", cta: "Explore the demo", access: true,
  note: "Open as a read-only demo with contact emails masked. Running and approving need a personal access link.",
  client: "An accelerator partner", role: "Product, rules engine, build", status: "Live, read-only demo",
  lead: { value: "860", unit: "articles → 233 startups", text: "", tag: "verified" },
  cardLine: "Reads 20 sources daily. Code verifies every quote and scores every fit. The partner sends.",
  sample: {
    title: "Last pipeline run", right: "counts from the live app", caption: "Run counts from the live pipeline.",
    rows: [
      { a: "Articles read", b: "860" },
      { a: "Funding rounds found", b: "358" },
      { a: "Startups profiled", b: "233" },
      { a: "Emails sent unapproved", pill: "NONE", kind: "yes", b: "0" },
    ],
    foot: "Gmail drafts only. A test fails if any send call appears.",
  },
  impactTitle: "From 860 articles to 233 profiled startups, with nothing sent unapproved.",
  metrics: [
    { value: "860 → 233", text: "articles read to startups profiled, from 358 funding rounds found in the live pipeline.", tag: "verified", hl: true },
    { value: "126", unit: "tests", text: "including a guard that fails the build if any send-email call appears in the source.", tag: "verified" },
    { value: "20", unit: "sources", text: "read every morning at 6 a.m. IST, then de-duplicated so one round reported by five outlets is one company.", tag: "verified" },
  ],
  problem: [
    "An accelerator partner read startup news by hand and still missed funded companies that fit the fund. Each miss is a founder who never hears from him.",
    "The requirement: every morning, a list of newly funded startups matching the fund's criteria, a personal email ready for each, and no poor fits in the view.",
  ],
  serves: [
    "The partner reviews a ranked list, reads the sources behind each fit, edits the draft and presses send himself.",
    "The fund's criteria live in a versioned table, so the thesis can change without a deploy.",
  ],
  flowTitle: "Code checks. The model reads and writes.",
  flow: [
    { t: "Read", d: "Twenty sources: startup press and Google News across four regions." },
    { t: "Spot", d: "Real rounds only. Historical rounds mentioned in an article never trigger outreach." },
    { t: "Score", d: "The model rates each criterion. The total and cut-off are computed in code." },
    { t: "Draft", d: "A personal Gmail draft with the sources it was based on." },
    { t: "Approve", d: "The software never sends. The partner reads and presses send." },
  ],
  decisions: [
    { d: "Deterministic scoring, model for reading", why: "Stage mapping, window maths, exclusions and totals must be reproducible and testable.", trade: "More code to write, in exchange for decisions that can be audited." },
    { d: "Drop any fact without its quote", why: "A fact whose verbatim quote is not in the source is removed and the item flagged.", trade: "Fewer facts per startup, and every one of them traceable." },
    { d: "Never send, only draft", why: "A wrong email to a founder cannot be unsent. Gmail drafts keep the partner as the sender.", trade: "One manual click per email." },
    { d: "Show what was filtered out", why: "Every startup turned away is kept with its reason and a Rescue button.", trade: "A longer list, but no silent misses." },
  ],
  proof: [
    { t: "126 automated tests", d: "Stage mapping, amount parsing, dedupe, quote checks and the no-send guard." },
    { t: "Golden set", d: "15 cases with traps: pre-seed rounds, roundups, injected instructions, debt-only rounds." },
    { t: "Respectful scraping", d: "robots.txt honoured, an identifying user agent, one request a second per domain." },
    { t: "Read-only demo", d: "Visitors browse everything with emails masked. Writes are refused without a signed link." },
  ],
  stack: ["Next.js", "Supabase", "Gemini", "Gmail API", "Vercel Cron"],
};

export const founderbot: Case = {
  slug: "founderbot", name: "Founderbot", sector: "Content software", kind: "Case study",
  line: "Turns a founder's Telegram notes into LinkedIn drafts in her own voice, for her approval.",
  url: "https://founderbot-one.vercel.app", cta: "Explore the demo", access: true,
  note: "Open as a read-only demo. Capturing notes and approving drafts need a personal access link.",
  client: "A skincare-brand founder", role: "Product, voice rules, build", status: "Live, read-only demo",
  lead: { value: "90–180", unit: "min per post, before", text: "", tag: "baseline" },
  cardLine: "Ranks her saved notes, drafts with a news angle, and checks style and facts in code before she sees it.",
  sample: {
    title: "Checks run on every draft", right: "before she reviews it", caption: "Voice rules enforced in code on every draft.",
    rows: [
      { a: "Word count 380–520", pill: "AUTO-RETRY", kind: "wait" },
      { a: "No em dash, emoji or '!'", pill: "AUTO-RETRY", kind: "wait" },
      { a: "British spelling", pill: "AUTO-RETRY", kind: "wait" },
      { a: "Every claim traced", pill: "FACT CHECK", kind: "yes" },
    ],
    foot: "Hard fails retry twice, then show a visible warning.",
  },
  impactTitle: "From sixty unused notes to a draft she approves in minutes.",
  metrics: [
    { value: "0 of 60", text: "notes had become posts in eight months, after eleven weeks of silence.", tag: "baseline" },
    { value: "90–180 → 15", unit: "min", text: "per post: the stall time before, and the review time the system is built to reach.", tag: "target", hl: true },
    { value: "115", unit: "tests", text: "covering the style linter, triage, drafting, web access and the review flow.", tag: "verified" },
  ],
  problem: [
    "A founder saved sixty ideas in Telegram over eight months and turned none into posts. Each post she did write took hours, and a hired writer's drafts took longer to fix than to write.",
    "Her last post drove 340 profile visits in 48 hours and three wholesale enquiries, so every silent week had a cost.",
  ],
  serves: [
    "She keeps writing into her Telegram channel exactly as before.",
    "Three mornings a week she gets a shortlist, taps one, and approves, revises or rejects a draft. She posts it herself.",
  ],
  flowTitle: "She chooses. The system drafts and checks.",
  flow: [
    { t: "Capture", d: "Text and voice notes are stored and transcribed. Nothing changes for her." },
    { t: "Shortlist", d: "Notes are scored and ranked, with a one-line reason each." },
    { t: "Draft", d: "In her voice, with a recent news angle or none if nothing fits." },
    { t: "Check", d: "Style rules and a fact check against her note and verified fact list." },
    { t: "Approve", d: "She decides. The approved text is copy-ready for LinkedIn." },
  ],
  decisions: [
    { d: "Human picks the note and approves every post", why: "Her brand is scientific accuracy. A wrong figure would damage the one asset that converts.", trade: "Time per post drops to about fifteen minutes, not to zero." },
    { d: "No invented industry data", why: "The model may cite only news items actually retrieved, shown with their link. Missing evidence becomes a placeholder.", trade: "Some posts carry a gap she fills herself." },
    { d: "Voice rules linted in code", why: "Banned phrases, spelling and length are deterministic. Code catches them before she does.", trade: "Rules need upkeep as her voice evolves." },
    { d: "Reject LinkedIn auto-posting", why: "Two earlier tools that posted end to end were passed on. The boundary is explicit.", trade: "She pastes the post herself." },
  ],
  proof: [
    { t: "115 automated tests", d: "Linter, triage, news, drafting, web dashboard and the Telegram flow." },
    { t: "Fact check", d: "Every claim traces to the note, her fact bank or the news snippet." },
    { t: "Two surfaces", d: "Telegram and a web dashboard stay in sync through one database." },
    { t: "Read-only demo", d: "Visitors browse the feed. Writes need a signed personal link." },
  ],
  stack: ["Python", "FastAPI", "Telegram Bot API", "Supabase", "Gemini", "Vercel"],
};

export const freshroots: Case = {
  slug: "freshroots-demand-planner", name: "Freshroots Demand Planner", sector: "Supply planning", kind: "Case study",
  line: "Tells a snacks distributor what to reorder twice a week, and explains every flag in plain words.",
  url: "https://freshroots-demand-planner-gold.vercel.app", cta: "Explore the demo", access: true,
  note: "Open as a read-only demo. Running the rules and approving orders need a personal access link.",
  client: "A regional FMCG company's demand planner", role: "Initiative choice, rules, build", status: "Live, read-only demo",
  lead: { value: "2 days", unit: "a month, before", text: "", tag: "baseline" },
  cardLine: "Five written rules, 62 documented edge cases, 23 automated checks. Runs twice a week. Orders stay drafts until a person approves.",
  sample: {
    title: "Run #16 · weeks of stock", right: "live data", caption: "Flags from the latest live run.",
    rows: [
      { a: "Peanut Butter 300g", pill: "REORDER", kind: "none", b: "3.3 wks · 120" },
      { a: "Brown Rice 1kg", pill: "REORDER", kind: "none", b: "4.6 wks · 300" },
      { a: "Mango Drink 200ml", pill: "REORDER", kind: "none", b: "5.5 wks · 500" },
      { a: "Coconut Water 330ml", pill: "PAUSE", kind: "wait", b: "4.3 wks" },
      { a: "Quinoa 500g", pill: "PAUSE", kind: "wait", b: "26.8 wks" },
    ],
    foot: "920 units to order if everything is approved",
  },
  impactTitle: "A two-day monthly exercise became a twice-weekly run the planner can trust.",
  metrics: [
    { value: "2 days", unit: "a month", text: "of data pulling and Excel work for one senior planner, run once a month.", tag: "baseline" },
    { value: "2 runs", unit: "a week", text: "Monday and Thursday at 7 a.m., on demand as well, across 15 products.", tag: "verified", hl: true },
    { value: "23", unit: "engine checks pass", text: "automated against five written planning rules, covering 62 documented edge cases in the spec, including festival uplift.", tag: "verified" },
  ],
  problem: [
    "A 200-person snacks and staples company planned demand monthly. The planner spent two working days a cycle in Excel, and fast sellers still ran out while slow ones expired.",
    "The CEO had asked for AI running by Q1, with 15 lakh and 90 days. The case asked which of three candidate initiatives to solve first. I chose demand planning using the nine-check framework.",
  ],
  serves: [
    "The demand planner reviews flags, each with a one-line reason, and approves, changes or rejects.",
    "Procurement checks and issues the purchase orders that approvals create as drafts in Zoho.",
  ],
  flowTitle: "The planner's own rules, run on schedule.",
  flow: [
    { t: "Read", d: "Sales, stock, festival calendar and open purchase orders in Zoho." },
    { t: "Check", d: "If the data looks wrong, the run stops and the planner plans by hand." },
    { t: "Apply", d: "Five rules, with 62 edge cases specified, give each product one outcome." },
    { t: "Explain", d: "Gemini writes one line per flag. Every figure is checked against the calculation." },
    { t: "Approve", d: "An approved order becomes a draft purchase order only." },
  ],
  decisions: [
    { d: "Rules in code, model for the explanation", why: "A reorder number must be reproducible. The model only phrases the reason, and a figure that does not match is replaced.", trade: "Less flexible than a forecasting model, and fully explainable." },
    { d: "Stop the run on bad data", why: "A plan built on faulty sales or stock data does more harm than no plan.", trade: "Occasionally the planner plans by hand." },
    { d: "Draft purchase orders only", why: "Procurement keeps the final control and an audit trail.", trade: "One extra human step." },
    { d: "A kill switch tied to real losses", why: "Losses caused by wrong suggestions are tracked, and enough of them stop the system.", trade: "Requires someone to log losses." },
  ],
  proof: [
    { t: "Rules engine tests", d: "23 edge-case checks run with npm run test:engine, in code, without live services." },
    { t: "Three feedback loops", d: "Orders count as stock on the way, change reasons feed a monthly rule review, losses feed the kill switch." },
    { t: "Scheduled and on demand", d: "Vercel Cron twice a week plus a Run now button, both through the same pipeline." },
    { t: "Read-only demo", d: "Visitors see every screen. Actions show a clear request-access message." },
  ],
  stack: ["Next.js 15", "Neon Postgres", "Zoho Inventory", "Gemini", "Vercel Cron"],
};

export const sprinto: Case = {
  slug: "sprinto-outreach", name: "Sprinto Outreach", sector: "Sales software", kind: "Case study",
  line: "Finds SaaS companies that need a compliance audit and drafts the first email to the right person.",
  url: "https://sprinto-outreach.vercel.app", cta: "Explore the demo", access: true,
  note: "Open as a read-only demo with prospects' emails masked. In pilot mode every draft goes to the team's own inbox.",
  client: "A compliance software company's Growth Lead", role: "ICP, pipeline logic, build", status: "Live, read-only demo",
  lead: { value: "2–5 hrs", unit: "a week, before", text: "", tag: "derived" },
  cardLine: "Qualifies each company Go or No-go with sources, then leaves a personal draft in Gmail.",
  sample: {
    title: "Needs a decision", right: "from the live run", caption: "Companies waiting for the Growth Lead, with the gate that is not yet proven.",
    rows: [
      { a: "Verlo · score 75", pill: "DECIDE", kind: "wait", b: "headcount" },
      { a: "NABU · score 45", pill: "DECIDE", kind: "wait", b: "headcount" },
      { a: "Wilgot · score 45", pill: "DECIDE", kind: "wait", b: "SaaS, headcount" },
      { a: "Noah · score 35", pill: "DECIDE", kind: "wait", b: "headcount" },
    ],
    foot: "Unproven gates go to a person, never guessed.",
  },
  impactTitle: "Two to five hours of weekly research and drafting, done before Monday.",
  metrics: [
    { value: "15–20", unit: "min", text: "of research and writing per company, by hand, for 8 to 15 companies a week.", tag: "baseline" },
    { value: "2–5 hrs", unit: "a week", text: "of outbound work at that rate, with quality dropping toward the end of the list.", tag: "derived", hl: true },
    { value: "122", unit: "tests", text: "run in CI with a secret scan and a check that no key reaches the browser.", tag: "verified" },
  ],
  problem: [
    "Sprinto's Growth Lead researched each prospect, found the contact and wrote every email by hand. At ten or more companies a week, the last emails were the weakest, through fatigue and not fit.",
    "Identifying companies that are actually preparing for an audit, and finding the right person, is research that does not scale by hand.",
  ],
  serves: [
    "The Growth Lead reviews Go companies with reasons and a draft in Gmail. He edits and sends.",
    "Every edit he makes is stored and shapes the next draft.",
  ],
  flowTitle: "Qualify with evidence. Learn from every edit.",
  flow: [
    { t: "Find", d: "SaaS firms at Series A to C under pressure to get SOC 2 or ISO 27001." },
    { t: "Research", d: "A scraper loop gathers signals and keeps the source for each." },
    { t: "Qualify", d: "Go or No-go with sourced reasons. An unproven gate is sent to a person." },
    { t: "Draft", d: "Hunter.io finds the contact. A personal draft lands in Gmail." },
    { t: "Learn", d: "Corrections are stored and used next time." },
  ],
  decisions: [
    { d: "Escalate unproven gates", why: "A company whose headcount cannot be confirmed should not be rejected or approved on a guess.", trade: "More items for the Growth Lead to decide." },
    { d: "A kill switch on quality", why: "If rewrites exceed 50% over 20 drafts after two weeks, drafting stops.", trade: "The system can pause itself when it is not good enough." },
    { d: "Pilot mode by default", why: "Every draft is addressed to the team's own inbox until the quality is proven.", trade: "Slower to real outreach, with no risk of a bad cold email." },
    { d: "Protect free API quotas", why: "Hunter's free tier is limited, so tests never call live APIs and spend is tracked.", trade: "Live behaviour is checked separately." },
  ],
  proof: [
    { t: "122 tests plus CI", d: "Type check, lint, unit tests, a gitleaks scan and a bundle check on every push." },
    { t: "Every claim sourced", d: "Each sentence in a draft maps to a fact and its source URL." },
    { t: "Spend visible", d: "A health page shows Gemini, Hunter, HubSpot and Gmail usage against limits." },
    { t: "Read-only demo", d: "Prospect emails are masked and runs need a signed link." },
  ],
  stack: ["Next.js 16", "Neon Postgres + pgvector", "Gemini", "Hunter.io", "HubSpot", "Gmail API"],
};

export const allInCapital: Case = {
  slug: "all-in-capital-triage", name: "All In Capital Triage", sector: "Venture capital", kind: "Case study",
  line: "Scores a week of startup applications against a pre-seed fund's thesis, with a source for every claim.",
  url: "https://all-in-capital-three.vercel.app", cta: "Explore the demo", access: true,
  note: "Open as a read-only demo. Outreach here runs in simulate mode and cannot send email or book calls.",
  client: "A pre-seed fund's associate and partner", role: "Thesis design, workflow, build", status: "Live, read-only demo",
  lead: { value: "19+ days", unit: "a quarter, before", text: "", tag: "baseline" },
  cardLine: "Reads, researches and scores every application. The associate decides; the partner signs off.",
  sample: {
    title: "Associate's queue", right: "from the live board", caption: "Applications waiting for the associate, with the reason each needs a person.",
    rows: [
      { a: "StockSathi", pill: "NEEDS HUMAN", kind: "wait", b: "regulatory exposure" },
      { a: "RentRoute", pill: "NEEDS HUMAN", kind: "wait", b: "regulatory exposure" },
      { a: "Settlr", pill: "FLAGGED EARLY", kind: "none", b: "later stage" },
      { a: "CareCorner", pill: "FLAGGED EARLY", kind: "none", b: "heavy on capital" },
    ],
    foot: "Flagged early: research skipped to save cost.",
  },
  impactTitle: "Nineteen days a quarter of first-pass reading, cut to minutes an application.",
  metrics: [
    { value: "30", unit: "min each", text: "for an associate to triage one application by hand.", tag: "baseline" },
    { value: "19+", unit: "days a quarter", text: "of first-pass reading, mostly on applications that were never going to fit.", tag: "baseline", hl: true },
    { value: "154", unit: "tests", text: "including a volume test that sends 20 applications at once, none of which may vanish.", tag: "verified" },
  ],
  problem: [
    "An associate spent about 30 minutes on each application: read the deck, check the founders, form a view, write two lines. Over a quarter that exceeded nineteen working days.",
    "Her sense of fit had also drifted from the fund's stated thesis, and nobody had reconciled the two.",
  ],
  serves: [
    "The associate gets a scored brief per application, criterion by criterion, with a source behind every claim and every gap named.",
    "The partner signs off each yes. Emails and the call booking are drafted only after that.",
  ],
  flowTitle: "Two sign-offs, and cheap checks before expensive research.",
  flow: [
    { t: "Intake", d: "The whole week's pile arrives together. None may go missing." },
    { t: "Checks", d: "Likely passes are flagged before research, to save cost." },
    { t: "Research", d: "Public evidence on the company and founders, scored against the thesis." },
    { t: "Decide", d: "The associate chooses. The partner signs off." },
    { t: "Outreach", d: "Emails and a call slot are drafted. A person clicks to send." },
  ],
  decisions: [
    { d: "Reconstruct the thesis from public material", why: "The fund publishes no rubric, so the scoring criteria are drawn from press, interviews and its site, then versioned.", trade: "A partner must approve each thesis version." },
    { d: "Flag likely passes before research", why: "Researching an application that is clearly the wrong stage wastes model spend.", trade: "A flagged company still gets a human look." },
    { d: "Simulate mode for outreach", why: "Nothing goes out until the team says outreach may go live.", trade: "The hosted demo cannot send email." },
    { d: "Back-test thesis changes", why: "A new thesis card is tested against past applications before it is approved.", trade: "More ceremony per change." },
  ],
  proof: [
    { t: "154 automated tests", d: "Gates, scoring, intake, research fixtures and the outreach state machine." },
    { t: "Volume test", d: "Twenty applications at once, with none dropped." },
    { t: "Gold labels", d: "An eval set with labelled applications and recorded research fixtures." },
    { t: "Pilot runbook", d: "A written checklist for day one, the first week and the stop list." },
  ],
  stack: ["Next.js 16", "Supabase", "Gemini", "Google Workspace APIs", "Vercel"],
};

export const basilBrass: Case = {
  slug: "basil-brass-rsvp-concierge", name: "Basil & Brass RSVP Concierge", sector: "Events software", kind: "Mid-term build",
  line: "A guest-list upload that returns a dependable headcount in two hours, so a caterer stops over-ordering.",
  url: "https://basil-brass-rsvp-concierge-pkfj.vercel.app", cta: "Try the live demo",
  note: "The demo needs no sign-in and never sends real email: letters land in an in-app outbox and you reply as any guest.",
  client: "An events agency, Pune", role: "Product, rules, build", status: "Live, no sign-in",
  lead: { value: "₹2–3 L", unit: "a month exposed", text: "", tag: "derived" },
  cardLine: "One AI step reads replies; code decides everything else. 75 tests, 18 rules.",
  sample: {
    title: "Subject: [EV-01] Final headcount", right: "to the host", caption: "The report format from the client brief, with the brief's own sample rows.",
    rows: [
      { a: "G001", pill: "ATTENDING", kind: "yes", b: "2" },
      { a: "G002", pill: "DECLINED", kind: "no", b: "0" },
      { a: "G003", pill: "WAITLISTED", kind: "wait", b: "0" },
      { a: "G004", pill: "NO_REPLY", kind: "none", b: "0" },
    ],
    foot: "Total with plus-ones, then each dietary need counted",
  },
  impactTitle: "The problem put ₹2–3 lakh a month at risk. The build removes its cause.",
  metrics: [
    { value: "1 in 3", unit: "events", text: "ended with a wrong final headcount, across about 15 events a month.", tag: "baseline" },
    { value: "₹2–3 L", unit: "a month", text: "exposed to over-ordering: 5 wrong events × ₹40,000–60,000 each.", tag: "derived", hl: true },
    { value: "75", unit: "tests pass", text: "across 18 enforced rules, upload checks, reply parsing and a full event end to end.", tag: "verified" },
  ],
  problem: [
    "The agency runs dinners and offsites for 40 to 120 guests. An executive emailed the list, chased silent guests and kept a tally in a spreadsheet. Replies like \"will bring my wife\" or \"maybe\" were counted by hand.",
    "The owner wanted the final headcount sent straight to the caterer.",
  ],
  serves: [
    "The event host uploads one Excel file and receives one report: a line per guest, a total including plus-ones, and each dietary need counted.",
    "Guests reply in their own words, in English, Hindi or Hinglish, and are never emailed again once they decline.",
  ],
  flowTitle: "One AI step. Code makes every decision.",
  flow: [
    { t: "Upload", d: "Every check runs at once. A bad file is explained and nothing goes out." },
    { t: "Ask", d: "One letter per guest. Up to two reminders." },
    { t: "Read", d: "The model extracts the answer with its evidence. Unclear gets one follow-up." },
    { t: "Seat", d: "VIPs first, then reply order. Plus-ones count against capacity." },
    { t: "Report", d: "One sealed sheet to the host. A silent VIP is escalated." },
  ],
  decisions: [
    { d: "Use the model for reading replies only", why: "A headcount must be auditable. The model fills named fields with a verbatim quote; rules in code decide status, seats and the report.", trade: "Fewer clever behaviours, and a result the host can check line by line." },
    { d: "Do not send the headcount to the caterer", why: "The owner asked for it, but a wrong number would reach the supplier unchecked. The host gets a sealed sheet and a Copy for caterer button.", trade: "One human click stays in the loop. The brief itself forbids contacting the caterer." },
    { d: "Escalate a silent VIP; never count them", why: "Whether to hold a seat is the host's judgement, so the host hears at once.", trade: "An extra email for a late VIP, in place of a silent guess." },
    { d: "Fall back from Claude Haiku to Gemini to plain rules", why: "A model outage must not stop an event closing on time.", trade: "Rule-based reading is less flexible, so evidence is shown and any parse can be corrected." },
  ],
  proof: [
    { t: "Tested edge cases", d: "Maybe replies, plus-ones over capacity, waitlists, opt-outs and a prompt-injection reply." },
    { t: "Guardrails in the product", d: "A daily AI budget, stop-rule counters and a Pause all sending switch on a health page." },
    { t: "Safe demo", d: "No real email leaves the demo. Letters land in an in-app outbox." },
    { t: "Accuracy tracking", d: "Parses are checked against real attendance after the event." },
  ],
  stack: ["Next.js", "Supabase", "Claude Haiku", "Gemini", "Resend", "Cloudflare AI Gateway", "Vercel"],
};

export const tripPlanner: Case = {
  slug: "group-trip-planner", name: "Group Trip Planner", sector: "Group travel", kind: "Assessment",
  line: "Helps a group of friends agree on trip dates and a destination, ranked so the least happy person is as happy as possible.",
  url: "https://trip-planner-inky-eta.vercel.app", cta: "Plan a trip",
  note: "Brought back on Neon Postgres after its free database was paused. Reminder emails are switched off in this hosted copy.",
  client: "A group of up to 20 friends", role: "Product, ranking logic, build", status: "Live, recovered",
  lead: { value: "1 file", unit: "changed to move databases", text: "", tag: "verified" },
  cardLine: "Rules out impossible dates, ranks the rest fairly, and the group votes Yes, OK or No.",
  sample: {
    title: "Top option from a test trip", right: "live app", caption: "Output of a test trip run end to end on the live app.",
    rows: [
      { a: "Destination", b: "Goa" },
      { a: "Dates", b: "16–19 Jan" },
      { a: "Group minimum", pill: "8.7 / 10", kind: "yes" },
      { a: "Vote", b: "Yes · OK · No" },
    ],
    foot: "Ranked by the least satisfied person",
  },
  impactTitle: "A paused database became a live app again by changing one storage module.",
  metrics: [
    { value: "20", unit: "people", text: "per trip, each with their own limits, preferences and holidays.", tag: "target" },
    { value: "1 module", text: "rewritten (a Neon store behind the existing interface) to leave a paused free-tier database, with the full flow re-verified live.", tag: "verified", hl: true },
    { value: "3", unit: "ways to vote", text: "Yes, OK or No on the top options, then a calendar invite for the winner.", tag: "target" },
  ],
  problem: [
    "Group trips stall in the group chat. Polls change overnight, and nobody wants to be the one who overrules a friend.",
    "The aim: collect everyone's limits once, rule out what is impossible, and rank the rest fairly so the decision is easy to accept.",
  ],
  serves: [
    "An organiser creates a trip and shares one link. Each friend says what will not work.",
    "The group votes on the best options and the final dates go out as a calendar invite.",
  ],
  flowTitle: "Fair by construction.",
  flow: [
    { t: "Invite", d: "The organiser creates the trip and shares one link." },
    { t: "Limits", d: "Each friend sets hard limits and preferences, including holidays." },
    { t: "Rank", d: "Impossible dates are removed and the rest ordered for the least happy person." },
    { t: "Vote", d: "A quick Yes, OK or No on the top options." },
    { t: "Lock", d: "A calendar invite for everyone, then gentle reminders." },
  ],
  decisions: [
    { d: "Rank by the least satisfied person", why: "A group choice is only easy to accept if nobody is left out. Maximin scoring protects the unhappiest member.", trade: "The average score can be lower than a majority-pleasing option." },
    { d: "Gemini proposes places, code decides", why: "The model suggests destinations from the group's vibes. Dates and scores are computed.", trade: "Suggestions are only as good as the stated preferences." },
    { d: "Isolate storage behind one interface", why: "When the free database was paused, the app moved to Neon by adding one store class. Nothing else changed.", trade: "A thin abstraction, kept deliberately small." },
    { d: "Verify the whole flow after a migration", why: "Create trip, submit answers, generate options and vote were all run on the live site, which exposed a date-format difference that was fixed.", trade: "A short extra test cycle." },
  ],
  proof: [
    { t: "Migration verified live", d: "Health check green on Neon, then a full trip through to a ranked, voting state." },
    { t: "Schema as code", d: "A single portable schema file works on Neon or Supabase." },
    { t: "Safe queries", d: "Bound parameters throughout, with table and column names checked against a typed map." },
    { t: "Automated tests", d: "Ten tests cover the ranking and date logic." },
  ],
  stack: ["Next.js", "Neon Postgres", "Gemini", "Vercel Cron"],
};
