import { OnboardingService } from "../src/onboarding/onboarding.service";

describe("OnboardingService", () => {
  it("unlocks explore and messaging according to education progress", () => {
    const service = new OnboardingService();
    const status = service.status({
      hasBasicProfile: true,
      hasConsent: true,
      hasStandardsAccepted: true,
      hasIntention: true,
      hasReadiness: true,
      hasValues: true,
      hasInterests: true,
      hasFirstLesson: true,
      verificationStarted: true,
      educationPercent: 50
    });
    expect(status.complete).toBe(true);
    expect(status.fullExplore).toBe(true);
    expect(status.messagingUnlocked).toBe(true);
  });
});
