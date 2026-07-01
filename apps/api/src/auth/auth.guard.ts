import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "../prisma/prisma.service";
import { jwtSecret } from "./jwt-secret";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService
  ) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const header = request.headers.authorization as string | undefined;
    const token = header?.startsWith("Bearer ") ? header.slice(7) : request.cookies?.circle_token;
    if (!token) throw new UnauthorizedException("Authentication required.");
    const payload = this.jwt.verify(token, { secret: jwtSecret() });
    if (!this.prisma.databaseAvailable && process.env.NODE_ENV !== "production" && process.env.REQUIRE_DATABASE !== "true") {
      request.user = payload;
      return true;
    }
    const user = await this.prisma.user.findUnique({ where: { id: payload.sub }, select: { status: true } });
    if (!user || ["SUSPENDED", "BANNED", "DELETED"].includes(user.status)) {
      throw new UnauthorizedException("This account is not available.");
    }
    request.user = payload;
    return true;
  }
}
