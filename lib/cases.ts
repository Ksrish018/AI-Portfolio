import type { Case } from "./case-types";
import { allInCapital, basilBrass, freshroots, founderbot, fundingRadar, sprinto, sutranet, tripPlanner } from "./cases-a";
import { aangan, hireup, marketSignal, matchflix, tata1mg } from "./cases-b";

/** Display order. */
export const cases: Case[] = [
  sutranet, fundingRadar, aangan, matchflix, hireup, marketSignal, tata1mg,
  founderbot, freshroots, sprinto, allInCapital, basilBrass, tripPlanner,
];

export const caseNo = (slug: string) => String(cases.findIndex((c) => c.slug === slug) + 1).padStart(2, "0");
export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
