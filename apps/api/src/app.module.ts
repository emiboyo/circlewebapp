import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { ConfigModule } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { AppController } from "./app.controller";
import { PrismaService } from "./prisma/prisma.service";
import { AuthService } from "./auth/auth.service";
import { MatchingService } from "./matching/matching.service";
import { OnboardingService } from "./onboarding/onboarding.service";
import { SafetyService } from "./safety/safety.service";
import { ChatGateway } from "./chat.gateway";
import { jwtSecret } from "./auth/jwt-secret";
import { MatchmakingCandidateService } from "./matchmaking-candidate.service";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 120 }]),
    JwtModule.register({
      secret: jwtSecret(),
      signOptions: { expiresIn: "7d" }
    })
  ],
  controllers: [AppController],
  providers: [
    PrismaService,
    AuthService,
    MatchingService,
    OnboardingService,
    MatchmakingCandidateService,
    SafetyService,
    ChatGateway,
    { provide: APP_GUARD, useClass: ThrottlerGuard }
  ]
})
export class AppModule {}
