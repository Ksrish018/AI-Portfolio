// Resume-style highlights for each piece: what it delivered, the logic behind it, why it is efficient,
// and how it stays safe. Format: "Label|Sentence". Only facts verified in each build are stated.

export const highlights: Record<string, string[]> = {
  sutranet: [
    "Outcome|Turns a plain-language business problem into a defensible recommendation in minutes, exported as a PDF, Word or Excel brief.",
    "Logic|Decomposes the problem, asks a few clarifying questions scaled to how clear it already is, then retrieves from 820 indexed passages across 23 authors and names the framework only at the end.",
    "Efficiency|Grounds each answer in live Hacker News, Reddit and GDELT signals instead of generic advice, so one session replaces a consulting scoping call.",
    "Delivery|Deployed on free tiers (Render, Atlas, Vercel) with a one-click demo account capped at 10 sessions a day, and users can bring their own Gemini key.",
  ],
  "funding-radar": [
    "Outcome|Read 860 articles, found 358 funding rounds and profiled 233 startups for an accelerator partner, with no email sent without his approval.",
    "Logic|Code does the checking and the model does the reading: stage mapping, window maths, exclusions, quote verification and scoring totals are deterministic and unit-tested.",
    "Efficiency|One round reported by five outlets becomes one company and one draft; the fund's criteria live in a versioned database table, so the thesis changes without a deploy.",
    "Safeguard|Every fact keeps its source and verbatim quote or is dropped; the system only creates Gmail drafts, enforced by a test that fails if any send call appears (126 tests).",
  ],
  "aangan-concierge": [
    "Outcome|Answers every enquiry call around the clock and routes it to the right designer, so no lead is missed.",
    "Logic|A voice agent runs five qualifying checks and applies a price check to every quote before anything is promised.",
    "Efficiency|Routed all 39 of 39 labelled test calls correctly, and records the cost of each call so spend per lead is known.",
    "Delivery|Calls, leads and decisions are stored in Neon Postgres, so designers meet only clients who fit.",
  ],
  matchflix: [
    "Outcome|Two people reach one film choice in a single sitting, without scrolling through streaming menus.",
    "Logic|Each person swipes through 30 titles; a second round narrows the shared picks to a single match, with no ties.",
    "Efficiency|Keeps two phones in sync in real time and shows where each title streams in India.",
    "Resilience|Falls back to TMDB watch providers and ratings when the paid API quota runs out, and shows a clear error instead of spinning forever.",
  ],
  hireup: [
    "Outcome|Gives a small company consistent CV screening it can explain, with no silent rejections.",
    "Logic|Scores each CV three times against the role rubric and takes the median, which damps out the variance of any single model pass.",
    "Efficiency|Tested the rubric against 8 past hires before use, and covered the scoring and routing code with 33 automated tests.",
    "Safeguard|Stores personal details apart from the scoring data, and the founder confirms every reply before it is sent.",
  ],
  "market-signal-triage": [
    "Outcome|Every market signal ends the week with a named owner instead of sitting in a shared document.",
    "Logic|Signals are scored with adjustable weights, so a team can change what matters without touching code.",
    "Efficiency|Produces a ready Excel brief from one run, replacing a manual weekly roll-up.",
    "Delivery|A Node and Express service on Neon Postgres, built to be explained and changed by the team that uses it.",
  ],
  "tata-1mg-assistant": [
    "Outcome|Answers product questions from the real catalogue rather than from the model's memory.",
    "Logic|Searches the catalogue first and answers only from what it finds; Emergency and Schedule H rules take priority over everything else.",
    "Efficiency|Built in Dify with retrieval and rules as separate steps, so safety logic can be changed without retraining anything.",
    "Safeguard|Refuses prompts that try to break the rules, and sends emergencies to professional help instead of answering.",
  ],
  founderbot: [
    "Outcome|Aims at three LinkedIn posts a week in about fifteen minutes each, from a founder's own Telegram notes, with nothing published without her approval.",
    "Logic|Ranks notes three mornings a week, then drafts with a recent news angle checked against her style rules and a list of verified facts.",
    "Efficiency|Style rules (banned phrases, word range, spelling, no hashtags) are linted in code and retried automatically, so she reviews drafts that already pass.",
    "Safeguard|A fact check traces every claim to the note, her fact bank or the news snippet; 115 automated tests cover the rules.",
  ],
  "freshroots-demand-planner": [
    "Outcome|Replaced a two-day monthly Excel exercise with a twice-weekly run that flags what to reorder, pause or watch for 15 products.",
    "Logic|Applies five written planning rules and 62 documented edge cases in code, including a 25% festival-season uplift, so every outcome is reproducible.",
    "Efficiency|Gemini writes only the one-line reason for each flag, and every figure in it is checked against the calculation before it is shown.",
    "Safeguard|A data check stops bad runs, approvals create draft purchase orders only, and real losses from wrong suggestions can trigger a kill switch.",
  ],
  "sprinto-outreach": [
    "Outcome|Does the 15 to 20 minutes of research per prospect before Monday and leaves a personal draft in Gmail for the Growth Lead.",
    "Logic|Scrapes, extracts and qualifies each company Go or No-go with sourced reasons, then finds the right person with Hunter.io; unproven gates go to a human.",
    "Efficiency|Stores every correction the Growth Lead makes and uses it in the next draft, and tracks API credits against free quotas.",
    "Safeguard|Every claim in a draft maps to a source; drafting stops if the rewrite rate passes 50%; 122 tests run in CI with a secret scan and a bundle check.",
  ],
  "all-in-capital-triage": [
    "Outcome|Targets the nineteen days a quarter an associate spends on first-pass reading, cutting it to minutes per application.",
    "Logic|Scores each application criterion by criterion against a thesis reconstructed from public material, with a source behind every claim and every gap named.",
    "Efficiency|Flags likely passes before research to save cost, and processes a whole week's pile without losing any application (a 20-at-once test).",
    "Safeguard|The associate decides, the partner signs off, and outreach runs in simulate mode until people say otherwise; 154 automated tests.",
  ],
  "basil-brass-rsvp-concierge": [
    "Outcome|Gives an events agency a reliable final headcount and kitchen notes within two hours of uploading a guest list, with nobody chasing guests.",
    "Logic|A state machine with exactly one AI step, reading a guest's reply in English, Hindi or Hinglish; the model fills named fields with verbatim evidence and code decides everything else.",
    "Efficiency|Seats VIPs first, then others by reply order, counts plus-ones against venue capacity, and waitlists the rest, which removes the over-ordering that cost 40,000 to 60,000 an event.",
    "Safeguard|18 enforced rules, never contacts the caterer, resists prompt injection, falls back from Claude Haiku to Gemini to plain rules, and is covered by 75 tests.",
  ],
  "group-trip-planner": [
    "Outcome|Helps up to twenty friends agree on trip dates and destination without a group-chat poll that changes overnight.",
    "Logic|Removes dates that do not work for anyone, then ranks the rest by the least satisfied person's score, so the final choice is easy to accept.",
    "Efficiency|Gemini proposes destinations from the group's stated vibes and limits; a Yes, OK or No vote picks the winner.",
    "Delivery|Migrated from a paused Supabase project to Neon Postgres behind the same storage interface, with the full flow verified on the live site.",
  ],
};
