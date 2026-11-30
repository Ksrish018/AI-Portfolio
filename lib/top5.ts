// Evidence for the AI Build Portfolio (Top 5 Builds) submission. Results were run or checked on 30 Nov 2026.

export type Build = {
  slug: string;
  name: string;
  line: string;
  live: string;
  repo: string;
  map?: { src: string; alt: string };
  results: { t: string; d: string }[];
};

export const checkedOn = "30 Nov 2026";

export const top5: Build[] = [
  {
    slug: "funding-radar", name: "Funding Radar",
    line: "Reads startup funding news daily and drafts the first email to every founder who fits a fund's thesis. Never sends.",
    live: "https://funding-radar-sand.vercel.app", repo: "https://github.com/Ksrish018/MESA_Accelerator_Leads",
    map: { src: "/maps/funding-radar.jpg", alt: "Funding Radar components map" },
    results: [
      { t: "126 automated tests pass", d: "Stage mapping, amount parsing, dedupe, quote and claim checks, and a guard that fails the build if any email-send call appears." },
      { t: "15-case golden set", d: "Includes traps: pre-seed rounds, weekly roundups, one round in three outlets, an injected instruction and a debt-only round." },
      { t: "Live pipeline run", d: "860 articles read, 358 funding rounds found and 233 startups profiled." },
    ],
  },
  {
    slug: "all-in-capital-triage", name: "All In Capital Triage",
    line: "Scores a week of startup applications against a pre-seed fund's thesis with a source for every claim. People decide.",
    live: "https://all-in-capital-three.vercel.app", repo: "https://github.com/Ksrish018/All-in-capital",
    map: { src: "/maps/all-in-capital.jpg", alt: "All In Capital components map" },
    results: [
      { t: "154 automated tests pass", d: "Gates, scoring, intake, research fixtures and the outreach state machine." },
      { t: "Volume test", d: "Twenty applications sent at once, none may vanish." },
      { t: "Sealed-test result", d: "A revised draft prompt moved a sealed test from 0% to 90%, as recorded in the repository's commit history." },
    ],
  },
  {
    slug: "sprinto-outreach", name: "Sprinto Outreach",
    line: "Finds SaaS companies that need a compliance audit, qualifies each Go or No-go with sources and drafts the first email.",
    live: "https://sprinto-outreach.vercel.app", repo: "https://github.com/Ksrish018/Sprinto-outreach",
    map: { src: "/maps/sprinto.jpg", alt: "Sprinto Outreach components map" },
    results: [
      { t: "122 automated tests pass", d: "Type check, lint and unit tests run as one command, with 1 test intentionally skipped because it needs live APIs." },
      { t: "CI on every push", d: "A secret scan and a check that no key reaches the browser bundle." },
      { t: "Quality kill switch", d: "Drafting stops if the rewrite rate passes 50%, and spend against free quotas is shown on a health page." },
    ],
  },
  {
    slug: "basil-brass-rsvp-concierge", name: "Basil & Brass RSVP Concierge",
    line: "Turns one guest list into a dependable headcount in two hours. One AI step reads replies; code decides everything else.",
    live: "https://basil-brass-rsvp-concierge-pkfj.vercel.app", repo: "https://github.com/Ksrish018/Basil-Brass-RSVP-Concierge",
    results: [
      { t: "75 automated tests pass", d: "Rules, upload validation, reply parsing and a full event run end to end." },
      { t: "18 enforced rules", d: "Listed on the app's House rules screen, including never contacting the caterer." },
      { t: "Health endpoint", d: "Reports database, email, model route, gateway and scheduler status without exposing keys." },
    ],
  },
  {
    slug: "freshroots-demand-planner", name: "Freshroots Demand Planner",
    line: "Tells a snacks distributor what to reorder twice a week, with a plain-words reason for every flag.",
    live: "https://freshroots-demand-planner-gold.vercel.app", repo: "https://github.com/Ksrish018/Freshroots",
    map: { src: "/maps/freshroots.jpg", alt: "Freshroots components map" },
    results: [
      { t: "23 engine checks pass", d: "Run with npm run test:engine against five planning rules, covering edge cases from a 62-case specification." },
      { t: "Scheduled and verified live", d: "Run #16 completed on 26 Nov: 3 products to reorder, 920 units, 8 items awaiting review." },
      { t: "Safe by design", d: "Approvals create draft purchase orders only, and bad data stops the run." },
    ],
  },
];

/** Basil & Brass has no drawn map yet, so its architecture is shown as a pipeline. */
export const basilPipeline = [
  "Upload validation", "Guest state machine", "Seat allocation", "Reminder schedule", "Final report",
];
export const basilParser = ["Claude Haiku", "Gemini", "Plain rules"];
