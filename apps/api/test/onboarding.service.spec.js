"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const onboarding_service_1 = require("../src/onboarding/onboarding.service");
describe("OnboardingService", () => {
    it("unlocks explore and messaging according to education progress", () => {
        const service = new onboarding_service_1.OnboardingService();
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
