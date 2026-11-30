export type TagKind = "baseline" | "derived" | "verified" | "target";

export type Metric = {
  value: string;
  unit?: string;
  text: string;
  tag: TagKind;
  /** Underline this number in saffron: the one that matters most. */
  hl?: boolean;
};

/** One row of the "sample output" visual: left label, status pill, right value. */
export type SampleRow = { a: string; pill?: string; kind?: "yes" | "no" | "wait" | "none"; b?: string };

export type Case = {
  slug: string;
  name: string;
  sector: string;
  kind: string;
  /** One sentence under the name. */
  line: string;
  url: string;
  cta: string;
  /** Show a "Request full access" link (read-only demo with signed personal links). */
  access?: boolean;
  note?: string;
  client: string;
  role: string;
  status: string;
  /** The metric shown on the homepage card. */
  lead: Metric;
  /** The card sentence on the homepage. */
  cardLine: string;
  sample: { title: string; right?: string; rows: SampleRow[]; foot?: string; caption: string };
  impactTitle: string;
  metrics: [Metric, Metric, Metric];
  problem: string[];
  serves: string[];
  flowTitle: string;
  flow: { t: string; d: string }[];
  decisions: { d: string; why: string; trade: string }[];
  proof: { t: string; d: string }[];
  stack: string[];
};
