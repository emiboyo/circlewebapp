"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const safety_service_1 = require("../src/safety/safety.service");
describe("SafetyService", () => {
    it("prevents blocked users from interacting", () => {
        const service = new safety_service_1.SafetyService();
        expect(() => service.assertCanInteract(true, false)).toThrow(common_1.BadRequestException);
    });
    it("allows normal interactions", () => {
        const service = new safety_service_1.SafetyService();
        expect(service.assertCanInteract(false, false)).toBe(true);
    });
});
