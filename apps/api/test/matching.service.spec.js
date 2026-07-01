"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const matching_service_1 = require("../src/matching/matching.service");
describe("MatchingService", () => {
    it("scores values-led compatibility without exposing a public character score", () => {
        const service = new matching_service_1.MatchingService();
        const score = service.score({
            values: ["honesty", "growth"],
            intention: "Intentional long-term partnership",
            growthStage: "Growth ready",
            characterTraits: ["consistency"],
            communicationStyle: "Reflective",
            lifestyle: "Community",
            interests: ["books"],
            verificationStatus: "APPROVED"
        }, {
            values: ["honesty", "growth"],
            intention: "Intentional long-term partnership",
            growthStage: "Growth ready",
            characterTraits: ["consistency"],
            communicationStyle: "Reflective",
            lifestyle: "Community",
            interests: ["books"],
            verificationStatus: "APPROVED"
        });
        expect(score).toBeGreaterThanOrEqual(80);
        expect(service.explain({ values: ["growth"], characterTraits: [], interests: [] }, { values: ["growth"], characterTraits: [], interests: [] }).summary).not.toContain("Character score");
    });
});
