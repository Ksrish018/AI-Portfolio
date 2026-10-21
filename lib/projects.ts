import type { Motif } from "./engrave";

export type Step = { tag: string; title: string; text: string };
export type Fact = { value: string; label: string };

export type Project = {
  slug: string;
  name: string;
  label: string;
  kicker: string;
  what: string;
  outcome: string;
  proof: string[];
  context: string;
  stack: string;
  motto: string;
  motif: Motif;
  turns: boolean;
  live: boolean;
  url?: string;
  host?: string;
  cta?: string;
  note?: string;
  /** Read-only demo with a "Request full access" link to /access?app=slug. */
  access?: boolean;
  brief: string;
  briefMore: string;
  steps: Step[];
  facts: Fact[];
};

export const projects: Project[] = [
  {
    slug: "sutranet",
    name: "Sutranet",
    label: "Strategy software · Independent project",
    kicker: "A strategy advisor that draws on the thinking of twenty-three business authors and the day's market news.",
    what: "You describe a business problem. Sutranet breaks it down, asks the questions a consultant would ask, then recommends a course of action grounded in those authors' frameworks and live market signals. The result downloads as a PDF, Word or Excel brief.",
    outcome: "A recommendation you can defend in a meeting, ready in minutes.",
    proof: ["Ideas from 23 authors", "Live market signals", "PDF, Word and Excel"],
    context: "Founders and operators",
    stack: "FastAPI, React, MongoDB, Gemini",
    motto: "Many minds, one answer.",
    motif: "threads",
    turns: true,
    live: true,
    url: "https://sutranet.vercel.app",
    host: "sutranet.vercel.app",
    cta: "Visit",
    note: "Try the demo account, no sign-up needed. The first visit after a quiet spell can take a minute while the server wakes.",
    brief: "Founders make strategic calls alone, without a consultant on hand or the time to work through the standard frameworks.",
    briefMore: "The aim: a structured second opinion that asks the right questions first, reasons with established frameworks, and checks itself against what the market is doing now.",
    steps: [
      { tag: "Describe", title: "State the problem", text: "In plain language, with the business context you already have." },
      { tag: "Break down", title: "Find the real question", text: "Symptoms, likely causes and the data that would settle it." },
      { tag: "Clarify", title: "A few sharp questions", text: "The number depends on how clear the problem already is." },
      { tag: "Recommend", title: "A course of action", text: "Grounded in the authors' frameworks and signals from Hacker News, Reddit and GDELT." },
      { tag: "Take away", title: "A brief to share", text: "Download as PDF, Word or Excel. The framework is named only at the end." },
    ],
    facts: [
      { value: "23", label: "Authors behind the library" },
      { value: "820", label: "Indexed passages" },
      { value: "4", label: "Modules: growth, operations, strategy, finance" },
      { value: "3", label: "Download formats" },
    ],
  },
  {
    slug: "funding-radar",
    name: "Funding Radar",
    label: "Venture capital · Final project",
    kicker: "Reads the startup funding news every morning and drafts the first email to each founder who fits.",
    what: "At 6 a.m. it checks twenty news sources, picks out new funding rounds, scores each company against the fund's investment criteria and saves a personal email as a Gmail draft. The partner reviews it and sends.",
    outcome: "Fewer missed founders, no duplicate emails, and nothing sent without the partner.",
    proof: ["20 sources, daily", "Criteria editable without code", "Drafts only"],
    context: "An accelerator partner",
    stack: "Next.js, Supabase, Gemini",
    motto: "First, every morning.",
    motif: "radar",
    turns: true,
    live: true,
    url: "https://funding-radar-sand.vercel.app",
    host: "funding-radar-sand.vercel.app",
    cta: "Explore the demo",
    note: "Open to everyone as a read-only demo. Approve, draft and run need a personal access link.",
    access: true,
    brief: "An accelerator partner reads startup news by hand and still misses funded companies that fit the fund. Each one missed is a founder who never hears from him.",
    briefMore: "The requirement: each morning, a list of newly funded startups that match the fund's criteria, a personal email ready for each, and no poor fits in the view.",
    steps: [
      { tag: "06:00 · Read", title: "Twenty sources", text: "Startup press and Google News across India, Europe, Africa and Asia." },
      { tag: "Spot", title: "Real rounds only", text: "One round reported by five outlets becomes one company and one email." },
      { tag: "Score", title: "Fit, calculated", text: "The model rates each criterion. The total and the cut-off are computed in code." },
      { tag: "Draft", title: "A personal email", text: "Saved in Gmail drafts, with the sources it was based on." },
      { tag: "Approve", title: "The partner sends", text: "The software never sends. He reads, edits if needed, and presses send." },
    ],
    facts: [
      { value: "860", label: "Articles read" },
      { value: "358", label: "Funding rounds found" },
      { value: "233", label: "Startups profiled" },
      { value: "0", label: "Emails sent unapproved" },
    ],
  },
  {
    slug: "aangan-concierge",
    name: "Aangan Concierge",
    label: "Voice software · Interior design",
    kicker: "Answers enquiry calls for a design studio, day or night, and books the right designer.",
    what: "A voice agent takes the call. The conversation becomes a written brief, five qualifying checks run in code, and qualified clients get a consultation slot, a CRM record and an introduction to a designer.",
    outcome: "No missed enquiries, and designers meet only the clients who fit.",
    proof: ["39 of 39 test calls routed", "Price check on every quote", "Cost per call recorded"],
    context: "An interior-design studio",
    stack: "Voice agent, Next.js, Neon, Gemini",
    motto: "Every call, answered.",
    motif: "voice",
    turns: false,
    live: true,
    url: "https://aangan-concierge.vercel.app",
    host: "aangan-concierge.vercel.app",
    cta: "Visit",
    brief: "A design studio loses enquiries that call after hours or while the team is busy, and its designers spend consultations on clients who were never a fit.",
    briefMore: "The aim: every call answered, every caller understood, and only qualified clients booked in front of the right designer.",
    steps: [
      { tag: "Answer", title: "The call is taken", text: "A voice agent picks up and talks the caller through their project." },
      { tag: "Understand", title: "A written brief", text: "The conversation becomes structured details: space, budget, timing, location." },
      { tag: "Qualify", title: "Five checks in code", text: "The studio's own rules decide who is a fit. Quoted prices are checked first." },
      { tag: "Book", title: "A consultation slot", text: "Qualified callers get a calendar booking and a CRM record." },
      { tag: "Hand over", title: "The designer is told", text: "The matched designer receives the brief by email." },
    ],
    facts: [
      { value: "39/39", label: "Labelled calls routed correctly" },
      { value: "5", label: "Qualifying checks" },
      { value: "24/7", label: "Calls answered" },
    ],
  },
  {
    slug: "matchflix",
    name: "Matchflix",
    label: "Consumer app · Film night",
    kicker: "Two people choose a film they both want to watch.",
    what: "Each person picks a mood. The two moods become one search, you both swipe through thirty titles, and the first title you both like is the match, along with where to stream it in India.",
    outcome: "A decision in one sitting, without scrolling through menus.",
    proof: ["Two phones in sync", "One match, no ties", "Streaming options in India"],
    context: "Couples and flatmates",
    stack: "Next.js, Supabase, Gemini, TMDB",
    motto: "One film, two yeses.",
    motif: "reels",
    turns: false,
    live: true,
    url: "https://matchflix-red.vercel.app",
    host: "matchflix-red.vercel.app",
    cta: "Visit",
    brief: "Two people lose the evening scrolling through menus for something they will both watch.",
    briefMore: "The aim: each person says what they feel like, privately, and the app finds the first title both of them say yes to.",
    steps: [
      { tag: "Mood", title: "Each sets a mood", text: "Mood, language, minimum rating and era, chosen on each phone." },
      { tag: "Search", title: "One shared brief", text: "Both moods are merged into a single search." },
      { tag: "Pool", title: "Thirty titles", text: "Each one rated and available to stream in India." },
      { tag: "Swipe", title: "Privately", text: "Each person swipes on their own phone." },
      { tag: "Match", title: "The first mutual yes", text: "With where to watch it. No match? A refined second round, then a final pick." },
    ],
    facts: [
      { value: "30", label: "Titles per round" },
      { value: "2", label: "Phones, kept in sync" },
      { value: "2", label: "Rounds before a final pick" },
    ],
  },
  {
    slug: "hireup",
    name: "HireUp",
    label: "Hiring software · Start-up",
    kicker: "Scores every CV against the same rubric and drafts the reply.",
    what: "The rubric comes from the company's past hires. Each CV is scored three times and the median is kept, every quote is checked against the CV, and the invite, hold or reject decision is made in code. Replies go out only after the founder confirms.",
    outcome: "Consistent screening that can be explained, with no silent rejections.",
    proof: ["Median of three passes", "Personal details stored apart", "Founder confirms every reply"],
    context: "A start-up founder, hiring",
    stack: "Next.js, Neon, Gemini, Resend",
    motto: "The same rubric, every time.",
    motif: "print",
    turns: false,
    live: true,
    url: "https://soft-taffy-6a9a78.netlify.app",
    host: "soft-taffy-6a9a78.netlify.app",
    cta: "Visit",
    brief: "A founder screening CVs by hand is slow and inconsistent. An automatic rejection that nobody reviews is worse.",
    briefMore: "The aim: the same standard applied to every applicant, each score explained with quotes from the CV, and the founder in control of every reply.",
    steps: [
      { tag: "Rubric", title: "From past hires", text: "Criteria and weights tested against the people the company actually hired." },
      { tag: "Read", title: "Personal details apart", text: "Names and contacts are separated before any scoring." },
      { tag: "Score", title: "Three passes", text: "The median is kept, and every quote is checked against the CV." },
      { tag: "Decide", title: "Invite, hold or reject", text: "Decided in code from the scores, never by the model." },
      { tag: "Reply", title: "After confirmation", text: "Drafted for each candidate, sent only when the founder confirms." },
    ],
    facts: [
      { value: "8", label: "Past hires used to test the rubric" },
      { value: "3", label: "Scoring passes per CV" },
      { value: "33", label: "Automated tests" },
      { value: "0", label: "Unreviewed rejections" },
    ],
  },
  {
    slug: "market-signal-triage",
    name: "Market Signal Triage",
    label: "Hackathon · Squad 14",
    kicker: "Turns a week of market observations into a short list of actions, each with an owner.",
    what: "Team members log what they see. Each signal is scored with adjustable weights and assigned an owner, and a review step approves the shortlist before the weekly brief is exported.",
    outcome: "Every signal ends the week with a named owner.",
    proof: ["Adjustable weights", "Named owners", "Excel brief"],
    context: "A product team, weekly",
    stack: "Node, Express, Neon",
    motto: "Each signal, an owner.",
    motif: "waves",
    turns: false,
    live: true,
    url: "https://market-workflow-mesa20.vercel.app",
    host: "market-workflow-mesa20.vercel.app",
    cta: "Visit",
    brief: "The team noticed plenty of market signals. Nobody owned them, so nothing happened.",
    briefMore: "The finding that shaped the build: the bottleneck was ownership, not speed of collection. So every signal gets a score, an owner and a human review.",
    steps: [
      { tag: "Collect", title: "Log the week", text: "Anyone on the team adds what they saw, until the weekly cut-off." },
      { tag: "Score", title: "Adjustable weights", text: "Priorities the team sets and can change at any time." },
      { tag: "Route", title: "A named owner", text: "Each item is assigned to the person responsible for that area." },
      { tag: "Review", title: "A human checkpoint", text: "The shortlist is approved before anything goes out." },
      { tag: "Brief", title: "Ready for the meeting", text: "Exported as an Excel brief." },
    ],
    facts: [],
  },
  {
    slug: "tata-1mg-assistant",
    name: "Tata 1mg Assistant",
    label: "Healthcare chatbot · Midterm",
    kicker: "Answers questions about medicines from the 1mg catalogue, and says when to see a doctor.",
    what: "A chatbot that searches the catalogue before it answers. Emergencies are redirected, prescription-only medicines are handled with care, and attempts to make it break its rules are refused.",
    outcome: "Product answers from the catalogue, with safety rules taking priority.",
    proof: ["Catalogue search first", "Emergency and Schedule H rules", "Refuses rule-breaking prompts"],
    context: "An online pharmacy",
    stack: "Dify, catalogue search, LLM",
    motto: "Safety before speed.",
    motif: "cross",
    turns: false,
    live: true,
    url: "https://udify.app/chat/3balq2tdZij9v350",
    host: "udify.app",
    cta: "Visit",
    brief: "People ask a pharmacy about medicines in situations where a wrong or overconfident answer can hurt.",
    briefMore: "The aim: answers taken from the catalogue, plain about what it does not know, and clear about when to see a doctor or pharmacist.",
    steps: [
      { tag: "Ask", title: "A question", text: "About a medicine, a need, or a comparison." },
      { tag: "Search", title: "The catalogue first", text: "The answer starts from what the catalogue holds." },
      { tag: "Check", title: "Safety rules", text: "Emergencies redirected, prescription-only items handled with care." },
      { tag: "Answer", title: "With a caution", text: "Facts from the catalogue and a reminder to consult a professional." },
    ],
    facts: [],
  },
  {
    slug: "founderbot",
    name: "Founderbot",
    label: "Content software · Case study",
    kicker: "Turns a founder's Telegram notes into LinkedIn drafts written in her voice.",
    what: "Three mornings a week it ranks her saved notes. She picks one, and a draft arrives with a recent news angle, checked against her style rules and her list of verified facts. She approves it before anything is posted.",
    outcome: "Three posts a week, about fifteen minutes each, all approved by her.",
    proof: ["115 automated tests", "Style rules checked by code", "Facts from her own list"],
    context: "A skincare-brand founder",
    stack: "Python, Telegram, Supabase, Gemini",
    motto: "Her voice, on schedule.",
    motif: "nib",
    turns: false,
    live: true,
    url: "https://founderbot-one.vercel.app",
    host: "founderbot-one.vercel.app",
    cta: "Explore the demo",
    note: "Open to everyone as a read-only demo. Capturing notes and approving drafts need a personal access link.",
    access: true,
    brief: "A founder saved sixty ideas in Telegram over eight months and turned none of them into posts. Each post she did write took hours.",
    briefMore: "The aim: keep her habit exactly as it is, and turn her own notes into drafts that sound like her, which she approves in minutes.",
    steps: [
      { tag: "Capture", title: "Notes as usual", text: "She keeps writing into her Telegram channel. Nothing changes for her." },
      { tag: "Shortlist", title: "Three mornings a week", text: "The strongest notes are ranked, with a one-line reason each." },
      { tag: "Draft", title: "In her voice", text: "With a recent news angle, or none if nothing fits." },
      { tag: "Check", title: "Style and facts", text: "Her style rules and her verified facts are checked in code." },
      { tag: "Approve", title: "She decides", text: "Approve, revise or reject. She posts it herself." },
    ],
    facts: [
      { value: "3", label: "Shortlists a week" },
      { value: "15", label: "Target minutes per post" },
      { value: "115", label: "Automated tests" },
      { value: "0", label: "Posts published without her" },
    ],
  },
  {
    slug: "group-trip-planner",
    name: "Group Trip Planner",
    label: "Group travel · Assessment",
    kicker: "Helps a group of friends agree on trip dates.",
    what: "Everyone enters their limits and preferences. Dates that do not work for someone are removed, the rest are ranked so the least satisfied person is as satisfied as possible, the group votes, and the final dates go out as a calendar invite.",
    outcome: "Dates agreed, and in everyone's calendar.",
    proof: ["Fair ranking", "Calendar invite", "Reminder emails"],
    context: "A group of friends",
    stack: "Next.js, Supabase, Gemini",
    motto: "Agreed, together.",
    motif: "globe",
    turns: false,
    live: false,
    note: "Temporarily offline while its database is paused. Request access to help bring it back sooner.",
    brief: "Group trips stall in the group chat. Polls change overnight and nobody wants to be the one who overrules a friend.",
    briefMore: "The aim: collect everyone's limits once, rule out what is impossible, and rank the rest fairly, so the decision is easy to accept.",
    steps: [
      { tag: "Invite", title: "Up to twenty friends", text: "The organiser creates the trip and shares one link." },
      { tag: "Limits", title: "Each says what won't work", text: "Hard limits and preferences, including holidays." },
      { tag: "Rank", title: "Fair options", text: "Impossible dates are removed, and the rest are ordered for the least happy person." },
      { tag: "Vote", title: "Yes, OK or No", text: "A quick vote on the top options." },
      { tag: "Lock", title: "In the calendar", text: "A calendar invite for everyone, then gentle reminders." },
    ],
    facts: [
      { value: "20", label: "People per trip" },
      { value: "3", label: "Vote options: Yes, OK, No" },
      { value: "10", label: "Automated tests" },
    ],
  },
];

export const restingSlugs = projects.filter((p) => !p.live).map((p) => p.slug);
export const liveCount = projects.filter((p) => p.live).length;
export const restingCount = projects.length - liveCount;

export function pieceNo(slug: string): string {
  const i = projects.findIndex((p) => p.slug === slug);
  return String(i + 1).padStart(2, "0");
}

/** Contact details shown on the site. Leave a value empty to hide its button. */
export const contact = {
  email: "srish_kulkarni@pg27.mesaschool.co",
  linkedin: "https://www.linkedin.com/in/srish-kulkarni-7096711ab",
  github: "https://github.com/Ksrish018",
};
