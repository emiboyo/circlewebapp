import { BadRequestException, Injectable } from "@nestjs/common";

@Injectable()
export class SafetyService {
  assertCanInteract(isBlocked: boolean, isBannedOrSuspended: boolean) {
    if (isBlocked) throw new BadRequestException("This interaction is unavailable.");
    if (isBannedOrSuspended) throw new BadRequestException("This account is not available.");
    return true;
  }
}
