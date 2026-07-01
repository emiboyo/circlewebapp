import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import { loginSchema, registerSchema } from "@circle/shared";
import { PrismaService } from "../prisma/prisma.service";
import { parseBody } from "../validation";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService
  ) {}

  async register(input: unknown) {
    const data = parseBody(registerSchema, input);
    const passwordHash = await bcrypt.hash(data.password, 12);
    if (!this.prisma.databaseAvailable && process.env.NODE_ENV !== "production" && process.env.REQUIRE_DATABASE !== "true") {
      return this.sign({
        id: "local-dev-user",
        email: data.email.toLowerCase(),
        roles: []
      });
    }

    try {
      const user = await this.prisma.user.create({
        data: {
          email: data.email.toLowerCase(),
          passwordHash,
          phoneNumber: data.phoneNumber,
          dateOfBirth: data.dateOfBirth,
          city: data.city,
          country: data.country,
          profile: {
            create: {
              displayName: data.email.split("@")[0],
              relationshipIntention: "Intentional long-term partnership",
              relationshipPace: "Steady and clear"
            }
          }
        },
        include: { profile: true, roles: true }
      });
      return this.sign(user);
    } catch (error) {
      throw error;
    }
  }

  async login(email: string, password: string) {
    const data = parseBody(loginSchema, { email, password });
    if (!this.prisma.databaseAvailable && process.env.NODE_ENV !== "production" && process.env.REQUIRE_DATABASE !== "true") {
      return this.sign({
        id: "local-dev-user",
        email: data.email.toLowerCase(),
        roles: []
      });
    }

    try {
      const user = await this.prisma.user.findUnique({ where: { email: data.email.toLowerCase() }, include: { roles: true } });
      if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
        throw new UnauthorizedException("Invalid email or password.");
      }
      if (["BANNED", "DELETED"].includes(user.status)) {
        throw new UnauthorizedException("This account is not available.");
      }
      return this.sign(user);
    } catch (error) {
      throw error;
    }
  }

  sign(user: { id: string; email: string; roles?: { role: string }[] }) {
    const roles = user.roles?.map((role) => role.role) ?? [];
    const accessToken = this.jwt.sign({ sub: user.id, email: user.email, roles });
    return { accessToken, user: { id: user.id, email: user.email, roles } };
  }
}
