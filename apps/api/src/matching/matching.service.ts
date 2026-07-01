import { Injectable } from "@nestjs/common";

export interface MatchCandidate {
  values: string[];
  intention?: string | null;
  growthStage?: string | null;
  characterTraits: string[];
  communicationStyle?: string | null;
  lifestyle?: string | null;
  interests: string[];
  verificationStatus?: string | null;
}

@Injectable()
export class MatchingService {
  score(a: MatchCandidate, b: MatchCandidate) {
    const overlap = (left: string[], right: string[]) => left.filter((item) => right.includes(item));
    const values = overlap(a.values, b.values).length > 0 ? 25 : 0;
    const intention = a.intention === b.intention ? 20 : 8;
    const readiness = a.growthStage === b.growthStage ? 15 : 8;
    const character = Math.min(overlap(a.characterTraits, b.characterTraits).length * 5, 15);
    const communication = a.communicationStyle === b.communicationStyle ? 10 : 4;
    const lifestyle = Math.min(overlap(a.interests, b.interests).length * 3, 10) + (a.lifestyle === b.lifestyle ? 2 : 0);
    const trust = a.verificationStatus === "APPROVED" && b.verificationStatus === "APPROVED" ? 5 : 2;
    return Math.min(100, values + intention + readiness + character + communication + lifestyle + trust);
  }

  explain(a: MatchCandidate, b: MatchCandidate) {
    const sharedValues = a.values.filter((value) => b.values.includes(value)).slice(0, 3);
    const interestOverlap = a.interests.filter((value) => b.interests.includes(value)).slice(0, 3);
    return {
      summary: `You both show strong alignment in ${sharedValues.join(", ") || "clarity"}, respectful communication, and growth.`,
      sharedValues,
      complementaryStrengths: ["consistency", "emotional maturity"],
      interestOverlap,
      growthStageAlignment: a.growthStage === b.growthStage ? "You are growing at a similar pace." : "Your growth stages can complement each other with care.",
      suggestedFirstQuestion: "What does a peaceful relationship look like to you?"
    };
  }
}
