import { Injectable } from "@nestjs/common";

export interface OnboardingState {
  hasBasicProfile: boolean;
  hasConsent: boolean;
  hasStandardsAccepted: boolean;
  hasIntention: boolean;
  hasReadiness: boolean;
  hasValues: boolean;
  hasInterests: boolean;
  hasFirstLesson: boolean;
  verificationStarted: boolean;
  educationPercent: number;
}

@Injectable()
export class OnboardingService {
  status(state: OnboardingState) {
    const required = [
      state.hasBasicProfile,
      state.hasConsent,
      state.hasStandardsAccepted,
      state.hasIntention,
      state.hasReadiness,
      state.hasValues,
      state.hasInterests,
      state.hasFirstLesson
    ];
    const completedSteps = required.filter(Boolean).length;
    return {
      completedSteps,
      totalSteps: required.length,
      complete: completedSteps === required.length,
      profileVisible: completedSteps >= 4 && state.verificationStarted,
      limitedExplore: state.hasIntention && state.hasReadiness,
      fullExplore: state.educationPercent >= 30,
      messagingUnlocked: state.educationPercent >= 50,
      growthReadyBadge: state.educationPercent >= 100
    };
  }
}
