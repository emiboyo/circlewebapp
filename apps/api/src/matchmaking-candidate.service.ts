import { Injectable } from "@nestjs/common";

@Injectable()
export class MatchmakingCandidateService {
  suggestCandidates() {
    return [
      {
        candidateProfile: { id: "candidate-1", displayName: "Daniel", city: "Bristol", growthStage: "Building foundations" },
        compatibilitySummary: "Shared long-term intention, growth mindset, and communication values.",
        sharedValues: ["growth", "family", "communication"],
        potentialConcerns: ["Prefers slower introductions"],
        suggestedIntroductionAngle: "Begin with values around pace, family, and peaceful communication."
      },
      {
        candidateProfile: { id: "candidate-2", displayName: "Maya", city: "Manchester", growthStage: "Growth ready" },
        compatibilitySummary: "Strong overlap in emotional maturity, clarity, and intentional dating.",
        sharedValues: ["honesty", "commitment", "respect"],
        potentialConcerns: ["Distance may need discussion"],
        suggestedIntroductionAngle: "Open with expectations for communication and consistency."
      }
    ];
  }
}
