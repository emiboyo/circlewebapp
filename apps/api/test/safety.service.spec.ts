import { BadRequestException } from "@nestjs/common";
import { SafetyService } from "../src/safety/safety.service";

describe("SafetyService", () => {
  it("prevents blocked users from interacting", () => {
    const service = new SafetyService();
    expect(() => service.assertCanInteract(true, false)).toThrow(BadRequestException);
  });

  it("allows normal interactions", () => {
    const service = new SafetyService();
    expect(service.assertCanInteract(false, false)).toBe(true);
  });
});
