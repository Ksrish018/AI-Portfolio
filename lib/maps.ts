// Components map shown on the back of each project card and on its case page.
// "drawn" maps were drawn for this site from how the build works; the others are the original course diagrams.

export type MapInfo = { src: string; drawn: boolean };

export const maps: Record<string, MapInfo> = {
  "sutranet": { src: "/maps/sutranet.svg", drawn: true },
  "funding-radar": { src: "/maps/funding-radar.jpg", drawn: false },
  "aangan-concierge": { src: "/maps/aangan.jpg", drawn: false },
  "matchflix": { src: "/maps/matchflix.svg", drawn: true },
  "hireup": { src: "/maps/hireup.jpg", drawn: false },
  "market-signal-triage": { src: "/maps/market-signal-triage.svg", drawn: true },
  "tata-1mg-assistant": { src: "/maps/tata-1mg-assistant.svg", drawn: true },
  "founderbot": { src: "/maps/founderbot.svg", drawn: true },
  "freshroots-demand-planner": { src: "/maps/freshroots.jpg", drawn: false },
  "sprinto-outreach": { src: "/maps/sprinto.jpg", drawn: false },
  "all-in-capital-triage": { src: "/maps/all-in-capital.jpg", drawn: false },
  "basil-brass-rsvp-concierge": { src: "/maps/basil-brass-rsvp-concierge.svg", drawn: true },
  "group-trip-planner": { src: "/maps/trip-planner.jpg", drawn: false },
};
