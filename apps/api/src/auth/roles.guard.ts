import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const userId = request.user?.sub;
    if (!userId) throw new ForbiddenException("Admin role required.");
    if (!this.prisma.databaseAvailable && process.env.NODE_ENV !== "production" && process.env.REQUIRE_DATABASE !== "true") {
      const roles = request.user?.roles;
      if (Array.isArray(roles) && roles.length) return true;
      throw new ForbiddenException("Admin role required.");
    }
    const roles = await this.prisma.adminRole.findMany({ where: { userId } });
    if (!roles.length) throw new ForbiddenException("Admin role required.");
    return true;
  }
}
