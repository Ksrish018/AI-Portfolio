// Three impact bullets per project for the homepage cards: [bold lead, rest of the sentence].
// Every figure comes from the client brief, the build's tests or a live check, as stated on its case page.

export const bullets: Record<string, [string, string][]> = {
  "sutranet": [
    ["23 authors", "and 820 indexed passages behind every recommendation"],
    ["About 5 minutes", "from problem to a brief you can share as PDF, Word or Excel"],
    ["Live market signals", "from Hacker News, Reddit and GDELT, not generic advice"],
  ],
  "funding-radar": [
    ["860 → 233", "articles read to startups profiled, in a live run"],
    ["0 emails sent", "without the partner. A test blocks any send"],
    ["126 tests pass", "plus a 15-case set of tricky examples"],
  ],
  "aangan-concierge": [
    ["About 100 a month", "of 200 enquiries went unanswered. Every call is now picked up"],
    ["39 of 39", "labelled enquiries routed correctly"],
    ["No prices spoken", "a guardrail rewrites any reply that quotes a figure"],
  ],
  "matchflix": [
    ["30 → 1", "titles to one shared pick, in one sitting"],
    ["No duplicate matches", "even when both people swipe at once"],
    ["Never runs dry", "falls back to TMDB when the paid API runs out"],
  ],
  "hireup": [
    ["41 of 60", "CVs had never been opened after 11 weeks, and no offers were made"],
    ["3 scoring passes", "with the median taken and every quote checked in code"],
    ["0 auto-rejects", "every email waits for the founder's click"],
  ],
  "market-signal-triage": [
    ["Same week", "every signal gets a named owner (the target)"],
    ["3 severity tiers", "so 'worth flagging' has a clear definition"],
    ["A person confirms", "every item before anything is routed"],
  ],
  "tata-1mg-assistant": [
    ["16,944 products", "searched before any answer is given"],
    ["Emergencies first", "helplines come before everything else"],
    ["No dosage advice", "by rule. It says 'not in our catalogue' when unsure"],
  ],
  "founderbot": [
    ["90–180 → 15 min", "per post: the stall before, and the target now"],
    ["115 tests pass", "covering style rules, facts and the review flow"],
    ["She approves", "every post and publishes it herself"],
  ],
  "freshroots-demand-planner": [
    ["2 days → 2 runs a week", "a monthly Excel job became a twice-weekly plan"],
    ["23 checks pass", "against five rules, with 62 edge cases specified"],
    ["Drafts only", "approved orders wait for procurement to issue them"],
  ],
  "sprinto-outreach": [
    ["2–5 hours a week", "of research and drafting, done before Monday"],
    ["122 tests pass", "with a secret scan on every push"],
    ["Stops itself", "drafting pauses if rewrites pass 50%"],
  ],
  "all-in-capital-triage": [
    ["19+ days a quarter", "of first-pass reading cut to minutes per application"],
    ["154 tests pass", "including 20 applications at once, none lost"],
    ["Two sign-offs", "the associate, then the partner, on every yes"],
  ],
  "basil-brass-rsvp-concierge": [
    ["₹2–3 lakh a month", "of over-ordering at risk, from the brief's own numbers"],
    ["75 tests, 18 rules", "enforced in code, with one AI step"],
    ["Never emails the caterer", "the host gets one sealed headcount"],
  ],
  "group-trip-planner": [
    ["Up to 20 friends", "agree on dates by Yes, OK or No votes"],
    ["Fair by design", "ranked so the least happy person is as happy as possible"],
    ["Back from a paused database", "moved to Neon by changing one module"],
  ],
};
