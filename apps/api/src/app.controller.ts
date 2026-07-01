import { BadRequestException, Body, Controller, Delete, ForbiddenException, Get, NotFoundException, Param, Patch, Post, Req, Res, UnauthorizedException, UseGuards } from "@nestjs/common";
import type { Response } from "express";
import { profileSchema, reportSchema, uploadPhotoSchema } from "@circle/shared";
import { AuthService } from "./auth/auth.service";
import { AuthGuard } from "./auth/auth.guard";
import { RolesGuard } from "./auth/roles.guard";
import { PrismaService } from "./prisma/prisma.service";
import { MatchingService } from "./matching/matching.service";
import { OnboardingService } from "./onboarding/onboarding.service";
import { ChatGateway } from "./chat.gateway";
import { MatchmakingCandidateService } from "./matchmaking-candidate.service";
import { parseBody } from "./validation";

const currentUserId = (request: { user?: { sub: string } }) => {
  if (!request.user?.sub) throw new UnauthorizedException("Authentication required.");
  return request.user.sub;
};

const localCirclePathResults: any[] = [];
const localGuidedBookings: any[] = [];
const localGuidedIntakes: any[] = [];
const localGuidedProposals: any[] = [];
const localGuidedSessions: any[] = [];
const localGuidedFeedback: any[] = [];
const localPurposePreferences: any[] = [];
const localHostApplications: any[] = [];
const localServiceChallengeProgress: any[] = [];
const localCommunityRegistrations: any[] = [];
const localLeadershipNotes: any[] = [];

const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;

function cookieOptions() {
  const crossSiteCookies = process.env.COOKIE_SAME_SITE === "none";
  return {
    httpOnly: true,
    sameSite: crossSiteCookies ? "none" as const : "lax" as const,
    secure: process.env.NODE_ENV === "production" || crossSiteCookies,
    path: "/",
    maxAge: sevenDaysMs
  };
}

function clearCookieOptions() {
  const { maxAge, ...options } = cookieOptions();
  return options;
}

@Controller()
export class AppController {
  constructor(
    private readonly auth: AuthService,
    private readonly prisma: PrismaService,
    private readonly matching: MatchingService,
    private readonly onboarding: OnboardingService,
    private readonly chat: ChatGateway,
    private readonly candidateService: MatchmakingCandidateService
  ) {}

  private async assertConversationMember(conversationId: string, userId: string) {
    const conversation = await this.prisma.conversation.findUnique({
      where: { id: conversationId },
      include: { match: true }
    });
    if (!conversation) throw new NotFoundException("Conversation not found.");
    if (![conversation.match.userAId, conversation.match.userBId].includes(userId)) {
      throw new ForbiddenException("This conversation is only available to matched users.");
    }
    if (conversation.match.status !== "ACTIVE") throw new ForbiddenException("This match is no longer active.");
    return conversation;
  }

  private async assertMatchMember(matchId: string, userId: string) {
    const match = await this.prisma.match.findUnique({ where: { id: matchId } });
    if (!match) throw new NotFoundException("Match not found.");
    if (![match.userAId, match.userBId].includes(userId)) throw new ForbiddenException("This match is unavailable.");
    return match;
  }

  private audit(actorId: string, action: string, entity: string, entityId?: string, metadata?: unknown) {
    return this.prisma.auditLog.create({ data: { actorId, action, entity, entityId, metadata: metadata as any } });
  }

  private tokenUserId(request: any) {
    const token = request.cookies?.circle_token;
    if (!token) return undefined;
    try {
      const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString("utf8"));
      return typeof payload.sub === "string" ? payload.sub : undefined;
    } catch {
      return undefined;
    }
  }

  private async analyticsEvent(name: string, metadata?: unknown, userId?: string) {
    if (!this.prisma.databaseAvailable) return { ok: true, mode: "local-fallback" };
    return this.prisma.analyticsEvent.create({ data: { name, userId, metadata: metadata as any } });
  }

  @Post("auth/register")
  async register(@Body() body: unknown, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.register(body);
    response.cookie("circle_token", result.accessToken, cookieOptions());
    return result;
  }

  @Post("auth/login")
  async login(@Body() body: { email: string; password: string }, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.login(body.email, body.password);
    response.cookie("circle_token", result.accessToken, cookieOptions());
    return result;
  }

  @Post("auth/logout")
  logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie("circle_token", clearCookieOptions());
    return { ok: true };
  }

  @Post("auth/refresh") refresh() { return { ok: true, mode: "cookie-ready" }; }
  @Post("auth/request-email-verification") requestEmailVerification() { return { ok: true, message: "Verification email placeholder sent." }; }
  @Post("auth/verify-email") verifyEmail() { return { ok: true, message: "Email verification placeholder accepted." }; }
  @Post("auth/request-phone-otp") requestPhoneOtp() { return { ok: true, message: "Phone code placeholder sent." }; }
  @Post("auth/verify-phone") verifyPhone() { return { ok: true, message: "Phone verification placeholder accepted." }; }
  @Post("auth/forgot-password") forgotPassword() { return { ok: true, message: "Password reset placeholder sent." }; }
  @Post("auth/reset-password") resetPassword() { return { ok: true, message: "Password reset placeholder accepted." }; }

  @UseGuards(AuthGuard)
  @Get("me")
  me(@Req() request: any) {
    if (!this.prisma.databaseAvailable && request.user) {
      return { id: request.user.sub, email: request.user.email, city: null, country: null, status: "LOCAL_FALLBACK", emailVerified: false, phoneVerified: false, roles: request.user.roles ?? [] };
    }
    return this.prisma.user.findUnique({
      where: { id: currentUserId(request) },
      select: { id: true, email: true, city: true, country: true, status: true, emailVerified: true, phoneVerified: true, roles: true }
    });
  }

  @UseGuards(AuthGuard)
  @Patch("me")
  patchMe(@Req() request: any, @Body() body: any) {
    return this.prisma.user.update({ where: { id: currentUserId(request) }, data: { city: body.city, country: body.country } });
  }

  @UseGuards(AuthGuard)
  @Get("profiles/me")
  profileMe(@Req() request: any) {
    return this.prisma.profile.findUnique({ where: { userId: currentUserId(request) }, include: { photos: true, interests: true, readinessResult: true } });
  }

  @UseGuards(AuthGuard)
  @Patch("profiles/me")
  patchProfile(@Req() request: any, @Body() body: any) {
    const data = parseBody(profileSchema.partial(), body);
    return this.prisma.profile.update({
      where: { userId: currentUserId(request) },
      data: {
        displayName: data.displayName,
        gender: data.gender,
        bio: data.bio,
        occupation: data.occupation,
        education: data.education,
        relationshipIntention: data.relationshipIntention,
        relationshipPace: data.relationshipPace,
        profileCompletionPercentage: 85
      }
    });
  }

  @UseGuards(AuthGuard)
  @Get("profiles/:userId")
  profile(@Param("userId") userId: string) {
    return this.prisma.profile.findUnique({
      where: { userId },
      select: {
        id: true,
        userId: true,
        displayName: true,
        bio: true,
        relationshipIntention: true,
        relationshipPace: true,
        verificationStatus: true,
        growthStage: true,
        user: { select: { city: true, country: true, dateOfBirth: true } },
        photos: { where: { moderationStatus: "APPROVED" }, select: { id: true, url: true, isPrimary: true } },
        interests: { select: { name: true } }
      }
    });
  }

  @UseGuards(AuthGuard)
  @Post("profiles/photos")
  async uploadPhoto(@Req() request: any, @Body() body: { url?: string }) {
    const data = parseBody(uploadPhotoSchema, body);
    const profile = await this.prisma.profile.findUniqueOrThrow({ where: { userId: currentUserId(request) } });
    return this.prisma.profilePhoto.create({ data: { profileId: profile.id, url: data.url ?? "/placeholder-profile.jpg", moderationStatus: "PENDING" } });
  }

  @UseGuards(AuthGuard)
  @Delete("profiles/photos/:photoId")
  async deletePhoto(@Req() request: any, @Param("photoId") photoId: string) {
    const photo = await this.prisma.profilePhoto.findUnique({ where: { id: photoId }, include: { profile: true } });
    if (!photo) throw new NotFoundException("Photo not found.");
    if (photo.profile.userId !== currentUserId(request)) throw new ForbiddenException("You can only delete your own photos.");
    return this.prisma.profilePhoto.delete({ where: { id: photoId } });
  }

  @UseGuards(AuthGuard)
  @Patch("profiles/visibility")
  visibility(@Req() request: any, @Body() body: { visibilityStatus: string }) {
    return this.prisma.profile.update({ where: { userId: currentUserId(request) }, data: { visibilityStatus: body.visibilityStatus } });
  }

  @UseGuards(AuthGuard)
  @Delete("account")
  deleteAccount(@Req() request: any) {
    return this.prisma.user.update({ where: { id: currentUserId(request) }, data: { status: "DELETED" } });
  }

  @UseGuards(AuthGuard)
  @Get("verification/status")
  verificationStatus(@Req() request: any) {
    return this.prisma.profile.findUnique({ where: { userId: currentUserId(request) }, select: { verificationStatus: true } });
  }

  @UseGuards(AuthGuard)
  @Post("verification/selfie")
  async selfie(@Req() request: any) {
    const userId = currentUserId(request);
    await this.prisma.profile.update({ where: { userId }, data: { verificationStatus: "PENDING" } });
    return this.prisma.verificationRequest.create({ data: { userId, type: "SELFIE" } });
  }

  @UseGuards(AuthGuard)
  @Post("verification/request-review")
  async requestReview(@Req() request: any) {
    const userId = currentUserId(request);
    await this.prisma.profile.update({ where: { userId }, data: { verificationStatus: "PENDING" } });
    return this.prisma.verificationRequest.create({ data: { userId, type: "MANUAL_REVIEW" } });
  }

  @UseGuards(AuthGuard)
  @Get("onboarding/status")
  async onboardingStatus(@Req() request: any) {
    const profile = await this.prisma.profile.findUnique({ where: { userId: currentUserId(request) }, include: { readinessResult: true, interests: true } });
    return this.onboarding.status({
      hasBasicProfile: Boolean(profile?.displayName),
      hasConsent: Boolean(profile?.privacyConsentAt),
      hasStandardsAccepted: Boolean(profile?.communityStandardsAcceptedAt),
      hasIntention: Boolean(profile?.relationshipIntention),
      hasReadiness: Boolean(profile?.readinessResult),
      hasValues: Boolean(profile?.values.length),
      hasInterests: Boolean(profile?.interests.length),
      hasFirstLesson: true,
      verificationStarted: profile?.verificationStatus !== "NOT_STARTED",
      educationPercent: 50
    });
  }

  @UseGuards(AuthGuard)
  @Post("onboarding/basic-profile")
  basicProfile(@Req() request: any, @Body() body: any) { return this.patchProfile(request, body); }
  @UseGuards(AuthGuard)
  @Post("onboarding/privacy-consent")
  privacyConsent(@Req() request: any) { return this.prisma.profile.update({ where: { userId: currentUserId(request) }, data: { privacyConsentAt: new Date() } }); }
  @UseGuards(AuthGuard)
  @Post("onboarding/community-standards")
  communityStandards(@Req() request: any) { return this.prisma.profile.update({ where: { userId: currentUserId(request) }, data: { communityStandardsAcceptedAt: new Date() } }); }
  @UseGuards(AuthGuard)
  @Post("onboarding/intention")
  intention(@Req() request: any, @Body() body: any) { return this.prisma.profile.update({ where: { userId: currentUserId(request) }, data: { relationshipIntention: body.relationshipIntention } }); }
  @UseGuards(AuthGuard)
  @Post("onboarding/readiness")
  async readiness(@Req() request: any, @Body() body: { score?: number }) {
    const profile = await this.prisma.profile.findUniqueOrThrow({ where: { userId: currentUserId(request) } });
    const score = body.score ?? 78;
    return this.prisma.readinessResult.upsert({
      where: { profileId: profile.id },
      update: { score, outcome: score >= 70 ? "Ready to date" : "Complete more learning first" },
      create: { profileId: profile.id, score, outcome: score >= 70 ? "Ready to date" : "Complete more learning first", summary: "Your readiness insight points to steady growth and clear next steps." }
    });
  }
  @UseGuards(AuthGuard)
  @Post("onboarding/values")
  values(@Req() request: any, @Body() body: { values?: string[] }) { return this.prisma.profile.update({ where: { userId: currentUserId(request) }, data: { values: body.values ?? ["honesty", "growth", "respect"] } }); }
  @UseGuards(AuthGuard)
  @Post("onboarding/interests")
  async interests(@Req() request: any, @Body() body: { interests?: string[] }) {
    const profile = await this.prisma.profile.findUniqueOrThrow({ where: { userId: currentUserId(request) } });
    await this.prisma.userInterest.deleteMany({ where: { profileId: profile.id } });
    return this.prisma.userInterest.createMany({ data: (body.interests ?? ["books", "walking"]).map((name) => ({ profileId: profile.id, name })) });
  }
  @UseGuards(AuthGuard)
  @Post("onboarding/complete")
  completeOnboarding(@Req() request: any) {
    return this.prisma.profile.update({ where: { userId: currentUserId(request) }, data: { onboardingCompletedAt: new Date(), profileCompletionPercentage: 85 } });
  }

  @Post("quiz/circle-path")
  async saveCirclePath(@Req() request: any, @Body() body: any) {
    const userId = this.tokenUserId(request);
    const pathKey = body?.result?.pathKey ?? body?.pathKey ?? "foundations";
    const data = {
      userId,
      anonymousId: body?.anonymousId,
      pathKey,
      answers: body?.answers ?? {},
      result: body?.result ?? {}
    };
    await this.analyticsEvent("quiz_completed", { pathKey }, userId);
    if (!this.prisma.databaseAvailable) {
      const local = { id: `local-${Date.now()}`, ...data, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      localCirclePathResults.unshift(local);
      return { ...local, mode: "local-fallback" };
    }
    return (this.prisma as any).circlePathQuizResult.create({ data: data as any });
  }

  @UseGuards(AuthGuard)
  @Get("quiz/circle-path/me")
  async myCirclePath(@Req() request: any) {
    const userId = currentUserId(request);
    await this.analyticsEvent("quiz_result_viewed", undefined, userId);
    if (!this.prisma.databaseAvailable) return localCirclePathResults.find((result) => result.userId === userId) ?? null;
    return (this.prisma as any).circlePathQuizResult.findFirst({ where: { userId }, orderBy: { createdAt: "desc" } });
  }

  @Get("education/modules")
  modules() { return this.prisma.educationModule.findMany({ include: { lessons: true }, orderBy: { order: "asc" } }); }
  @Get("education/modules/:moduleId")
  module(@Param("moduleId") moduleId: string) { return this.prisma.educationModule.findUnique({ where: { id: moduleId }, include: { lessons: true } }); }
  @Get("education/lessons/:lessonId")
  lesson(@Param("lessonId") lessonId: string) { return this.prisma.educationLesson.findUnique({ where: { id: lessonId } }); }
  @UseGuards(AuthGuard)
  @Post("education/lessons/:lessonId/complete")
  completeLesson(@Req() request: any, @Param("lessonId") lessonId: string) {
    return this.prisma.educationProgress.upsert({
      where: { userId_lessonId: { userId: currentUserId(request), lessonId } },
      update: { completed: true, completedAt: new Date() },
      create: { userId: currentUserId(request), lessonId, completed: true, completedAt: new Date() }
    });
  }
  @UseGuards(AuthGuard)
  @Post("education/quizzes/:quizId/submit") quiz() { return { ok: true, passed: true }; }
  @UseGuards(AuthGuard)
  @Post("education/reflections") reflection() { return { ok: true }; }
  @UseGuards(AuthGuard)
  @Get("education/progress") async educationProgress(@Req() request: any) {
    const [completed, total] = await Promise.all([
      this.prisma.educationProgress.count({ where: { userId: currentUserId(request), completed: true } }),
      this.prisma.educationLesson.count()
    ]);
    const percent = total ? Math.round((completed / total) * 100) : 0;
    return { percent, badge: percent >= 100 ? "Growth Ready" : "Foundation in progress" };
  }

  @UseGuards(AuthGuard)
  @Get("explore/feed")
  async feed(@Req() request: any) {
    const userId = currentUserId(request);
    const onboarding = await this.onboardingStatus(request);
    if (!onboarding.limitedExplore) throw new ForbiddenException("Complete intention and Readiness Insight to unlock Explore.");
    const [passes, blocks] = await Promise.all([
      this.prisma.pass.findMany({ where: { fromUserId: userId }, select: { toUserId: true } }),
      this.prisma.block.findMany({ where: { OR: [{ blockerId: userId }, { blockedUserId: userId }] } })
    ]);
    const excluded = new Set<string>([userId, ...passes.map((pass) => pass.toUserId)]);
    for (const block of blocks) {
      excluded.add(block.blockerId === userId ? block.blockedUserId : block.blockerId);
    }
    return this.prisma.profile.findMany({
      where: {
        userId: { notIn: Array.from(excluded) },
        visibilityStatus: "VISIBLE",
        profileCompletionPercentage: { gte: 70 },
        photos: { some: { moderationStatus: "APPROVED" } },
        user: { status: "ACTIVE" }
      },
      include: { photos: { where: { moderationStatus: "APPROVED" } }, interests: true, user: { select: { city: true, country: true, dateOfBirth: true } } },
      take: 10
    });
  }
  @UseGuards(AuthGuard)
  @Get("explore/profile/:userId") exploreProfile(@Param("userId") userId: string) { return this.profile(userId); }
  @UseGuards(AuthGuard)
  @Post("explore/pass/:userId")
  pass(@Req() request: any, @Param("userId") userId: string) {
    const fromUserId = currentUserId(request);
    if (fromUserId === userId) throw new BadRequestException("You cannot pass on your own profile.");
    return this.prisma.pass.create({ data: { fromUserId, toUserId: userId } });
  }
  @UseGuards(AuthGuard)
  @Post("likes/:userId")
  async like(@Req() request: any, @Param("userId") userId: string) {
    const fromUserId = currentUserId(request);
    if (fromUserId === userId) throw new BadRequestException("You cannot like your own profile.");
    const block = await this.prisma.block.findFirst({ where: { OR: [{ blockerId: fromUserId, blockedUserId: userId }, { blockerId: userId, blockedUserId: fromUserId }] } });
    if (block) throw new ForbiddenException("This interaction is unavailable.");
    await this.prisma.like.upsert({ where: { fromUserId_toUserId: { fromUserId, toUserId: userId } }, update: {}, create: { fromUserId, toUserId: userId } });
    const reciprocal = await this.prisma.like.findUnique({ where: { fromUserId_toUserId: { fromUserId: userId, toUserId: fromUserId } } });
    if (!reciprocal) return { liked: true, matched: false };
    const existing = await this.prisma.match.findFirst({ where: { OR: [{ userAId: fromUserId, userBId: userId }, { userAId: userId, userBId: fromUserId }] } });
    const match = existing ?? await this.prisma.match.create({ data: { userAId: fromUserId, userBId: userId } });
    const a = await this.prisma.profile.findUniqueOrThrow({ where: { userId: fromUserId }, include: { interests: true } });
    const b = await this.prisma.profile.findUniqueOrThrow({ where: { userId }, include: { interests: true } });
    const explanation = this.matching.explain(
      { values: a.values, intention: a.relationshipIntention, growthStage: a.growthStage, characterTraits: a.characterTraits, communicationStyle: a.communicationStyle, lifestyle: a.lifestyle, interests: a.interests.map((i) => i.name), verificationStatus: a.verificationStatus },
      { values: b.values, intention: b.relationshipIntention, growthStage: b.growthStage, characterTraits: b.characterTraits, communicationStyle: b.communicationStyle, lifestyle: b.lifestyle, interests: b.interests.map((i) => i.name), verificationStatus: b.verificationStatus }
    );
    await this.prisma.matchExplanation.upsert({ where: { matchId: match.id }, update: explanation, create: { matchId: match.id, ...explanation } });
    await this.prisma.conversation.upsert({ where: { matchId: match.id }, update: {}, create: { matchId: match.id } });
    return { liked: true, matched: true, matchId: match.id };
  }
  @UseGuards(AuthGuard)
  @Get("matches")
  matches(@Req() request: any) { return this.prisma.match.findMany({ where: { OR: [{ userAId: currentUserId(request) }, { userBId: currentUserId(request) }] }, include: { explanation: true, conversation: true } }); }
  @UseGuards(AuthGuard)
  @Get("matches/:matchId") async match(@Req() request: any, @Param("matchId") matchId: string) {
    await this.assertMatchMember(matchId, currentUserId(request));
    return this.prisma.match.findUnique({ where: { id: matchId }, include: { explanation: true, conversation: true } });
  }
  @UseGuards(AuthGuard)
  @Get("matches/:matchId/explanation") async matchExplanation(@Req() request: any, @Param("matchId") matchId: string) {
    await this.assertMatchMember(matchId, currentUserId(request));
    return this.prisma.matchExplanation.findUnique({ where: { matchId } });
  }
  @UseGuards(AuthGuard)
  @Delete("matches/:matchId") async closeMatch(@Req() request: any, @Param("matchId") matchId: string) {
    await this.assertMatchMember(matchId, currentUserId(request));
    return this.prisma.match.update({ where: { id: matchId }, data: { status: "CLOSED" } });
  }

  @UseGuards(AuthGuard)
  @Get("conversations")
  conversations(@Req() request: any) { return this.prisma.conversation.findMany({ where: { match: { OR: [{ userAId: currentUserId(request) }, { userBId: currentUserId(request) }] } }, include: { match: true, messages: true } }); }
  @UseGuards(AuthGuard)
  @Get("conversations/:conversationId") async conversation(@Req() request: any, @Param("conversationId") conversationId: string) {
    await this.assertConversationMember(conversationId, currentUserId(request));
    return this.prisma.conversation.findUnique({ where: { id: conversationId }, include: { messages: true, prompts: true } });
  }
  @UseGuards(AuthGuard)
  @Get("conversations/:conversationId/messages") async messages(@Req() request: any, @Param("conversationId") conversationId: string) {
    await this.assertConversationMember(conversationId, currentUserId(request));
    return this.prisma.message.findMany({ where: { conversationId }, orderBy: { createdAt: "asc" } });
  }
  @UseGuards(AuthGuard)
  @Post("conversations/:conversationId/messages")
  async sendMessage(@Req() request: any, @Param("conversationId") conversationId: string, @Body() body: { body: string }) {
    const userId = currentUserId(request);
    await this.assertConversationMember(conversationId, userId);
    if (!body.body?.trim()) throw new BadRequestException("Message body is required.");
    const message = await this.prisma.message.create({ data: { conversationId, senderId: userId, body: body.body.trim() } });
    this.chat.emitMessage(conversationId, message);
    return message;
  }
  @UseGuards(AuthGuard)
  @Post("conversations/:conversationId/closure") async closure(@Req() request: any, @Param("conversationId") conversationId: string, @Body() body: { message: string }) {
    const conversation = await this.assertConversationMember(conversationId, currentUserId(request));
    await this.prisma.match.update({ where: { id: conversation.matchId }, data: { status: "CLOSED" } });
    return { conversationId, closure: body.message };
  }
  @UseGuards(AuthGuard)
  @Post("conversations/:conversationId/report") reportConversation(@Req() request: any, @Body() body: any) { return this.report(request, body); }

  @UseGuards(AuthGuard)
  @Post("users/:userId/block")
  block(@Req() request: any, @Param("userId") userId: string) {
    const blockerId = currentUserId(request);
    if (blockerId === userId) throw new BadRequestException("You cannot block your own account.");
    return this.prisma.block.upsert({ where: { blockerId_blockedUserId: { blockerId, blockedUserId: userId } }, update: {}, create: { blockerId, blockedUserId: userId } });
  }
  @UseGuards(AuthGuard)
  @Delete("users/:userId/block")
  unblock(@Req() request: any, @Param("userId") userId: string) {
    return this.prisma.block.delete({ where: { blockerId_blockedUserId: { blockerId: currentUserId(request), blockedUserId: userId } } });
  }
  @UseGuards(AuthGuard)
  @Post("reports")
  report(@Req() request: any, @Body() body: any) {
    const data = parseBody(reportSchema, body);
    if (!data.reportedUserId && !data.messageId) throw new BadRequestException("A report must reference a user or message.");
    return this.prisma.report.create({ data: { reporterId: currentUserId(request), reportedUserId: data.reportedUserId, messageId: data.messageId, reason: data.reason, details: data.details } });
  }
  @Get("safety/guidelines") guidelines() { return { title: "Community guidelines", rules: ["Lead with respect.", "Be honest about your intentions.", "Use report and block whenever you need safety support."] }; }
  @Get("safety/date-tips") dateTips() { return { tips: ["Meet in public first.", "Tell a trusted person your plan.", "Move at a pace that feels clear and respectful."] }; }
  @Post("analytics/events") analyticsEventPost(@Req() request: any, @Body() body: any) {
    return this.analyticsEvent(body?.name ?? "unknown_event", body?.metadata, this.tokenUserId(request));
  }

  @Get("guided-matchmaking/packages")
  guidedPackages() {
    return [
      { key: "starter", name: "Starter Curated Introduction", price: 2900, currency: "gbp", numberOfProposals: 1, includesSession: true },
      { key: "deep", name: "Deep Compatibility Review", price: 5900, currency: "gbp", numberOfProposals: 2, includesSession: true },
      { key: "premium", name: "Premium Matchmaking Support", price: 14900, currency: "gbp", numberOfProposals: 3, includesSession: true }
    ];
  }

  @UseGuards(AuthGuard)
  @Post("guided-matchmaking/checkout")
  async guidedCheckout(@Req() request: any, @Body() body: any) {
    const userId = currentUserId(request);
    const booking = { id: `gm-${Date.now()}`, userId, packageKey: body.packageKey ?? "starter", status: "ACTIVE", paymentStatus: "PAID", checkoutUrl: "/app/guided-matchmaking/intake", mode: process.env.STRIPE_SECRET_KEY ? "stripe" : "mock" };
    localGuidedBookings.unshift(booking);
    await this.analyticsEvent("guided_matchmaking_checkout", booking, userId);
    return booking;
  }

  @UseGuards(AuthGuard)
  @Get("guided-matchmaking/bookings")
  guidedBookings(@Req() request: any) {
    const userId = currentUserId(request);
    return localGuidedBookings.filter((booking) => booking.userId === userId);
  }

  @UseGuards(AuthGuard)
  @Get("guided-matchmaking/bookings/:bookingId")
  guidedBooking(@Param("bookingId") bookingId: string) {
    return localGuidedBookings.find((booking) => booking.id === bookingId) ?? { id: bookingId, status: "ACTIVE", paymentStatus: "PAID" };
  }

  @UseGuards(AuthGuard)
  @Post("guided-matchmaking/intake")
  async guidedIntake(@Req() request: any, @Body() body: any) {
    const userId = currentUserId(request);
    const intake = { id: `intake-${Date.now()}`, userId, bookingId: body.bookingId ?? localGuidedBookings[0]?.id ?? "local-booking", ...body, createdAt: new Date().toISOString() };
    localGuidedIntakes.unshift(intake);
    await this.analyticsEvent("guided_matchmaking_intake_submitted", { bookingId: intake.bookingId }, userId);
    return intake;
  }

  @UseGuards(AuthGuard)
  @Get("guided-matchmaking/proposals")
  guidedProposals(@Req() request: any) {
    const userId = currentUserId(request);
    return localGuidedProposals.filter((proposal) => [proposal.userOneId, proposal.userTwoId].includes(userId));
  }

  @UseGuards(AuthGuard)
  @Get("guided-matchmaking/proposals/:proposalId")
  guidedProposal(@Param("proposalId") proposalId: string) {
    return localGuidedProposals.find((proposal) => proposal.id === proposalId) ?? { id: proposalId, status: "WAITING_FOR_CONSENT" };
  }

  @UseGuards(AuthGuard)
  @Post("guided-matchmaking/proposals/:proposalId/consent")
  guidedConsent(@Req() request: any, @Param("proposalId") proposalId: string, @Body() body: any) {
    const consent = { id: `consent-${Date.now()}`, proposalId, userId: currentUserId(request), response: body.response, responseNote: body.responseNote };
    return consent;
  }

  @UseGuards(AuthGuard)
  @Get("guided-matchmaking/sessions")
  guidedSessions(@Req() request: any) {
    const userId = currentUserId(request);
    return localGuidedSessions.filter((session) => session.participants?.includes(userId));
  }

  @UseGuards(AuthGuard)
  @Get("guided-matchmaking/sessions/:sessionId")
  guidedSession(@Param("sessionId") sessionId: string) {
    return localGuidedSessions.find((session) => session.id === sessionId) ?? { id: sessionId, status: "SCHEDULED", videoRoomUrl: "https://whereby.com/circle-guided-demo" };
  }

  @UseGuards(AuthGuard)
  @Post("guided-matchmaking/sessions/:sessionId/feedback")
  guidedFeedback(@Req() request: any, @Param("sessionId") sessionId: string, @Body() body: any) {
    const feedback = { id: `feedback-${Date.now()}`, sessionId, userId: currentUserId(request), ...body, createdAt: new Date().toISOString() };
    localGuidedFeedback.unshift(feedback);
    return feedback;
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/matchmaking/bookings")
  adminGuidedBookings() { return localGuidedBookings; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/matchmaking/bookings/:bookingId")
  adminGuidedBooking(@Param("bookingId") bookingId: string) { return this.guidedBooking(bookingId); }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/matchmaking/bookings/:bookingId/assign")
  adminAssignMatchmaker(@Param("bookingId") bookingId: string, @Body() body: any) {
    const booking = localGuidedBookings.find((item) => item.id === bookingId) ?? { id: bookingId };
    booking.assignedMatchmakerId = body.matchmakerId;
    return booking;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/matchmaking/intakes/:bookingId")
  adminGuidedIntake(@Param("bookingId") bookingId: string) { return localGuidedIntakes.find((intake) => intake.bookingId === bookingId) ?? null; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/matchmaking/candidates/:bookingId")
  adminGuidedCandidates() { return this.candidateService.suggestCandidates(); }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/matchmaking/proposals")
  adminCreateProposal(@Body() body: any) {
    const proposal = { id: `proposal-${Date.now()}`, status: "DRAFT", ...body, createdAt: new Date().toISOString() };
    localGuidedProposals.unshift(proposal);
    return proposal;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/matchmaking/proposals/:proposalId")
  adminUpdateProposal(@Param("proposalId") proposalId: string, @Body() body: any) {
    const proposal = localGuidedProposals.find((item) => item.id === proposalId) ?? { id: proposalId };
    Object.assign(proposal, body);
    return proposal;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/matchmaking/proposals/:proposalId/send")
  adminSendProposal(@Param("proposalId") proposalId: string) {
    return this.adminUpdateProposal(proposalId, { status: "WAITING_FOR_CONSENT" });
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/matchmaking/sessions")
  adminCreateSession(@Body() body: any) {
    const session = { id: `session-${Date.now()}`, status: "SCHEDULED", videoProvider: "placeholder", videoRoomUrl: "https://whereby.com/circle-guided-demo", ...body };
    localGuidedSessions.unshift(session);
    return session;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/matchmaking/sessions/:sessionId")
  adminUpdateSession(@Param("sessionId") sessionId: string, @Body() body: any) {
    const session = localGuidedSessions.find((item) => item.id === sessionId) ?? { id: sessionId };
    Object.assign(session, body);
    return session;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/matchmaking/feedback/:sessionId")
  adminGuidedFeedback(@Param("sessionId") sessionId: string) { return localGuidedFeedback.filter((item) => item.sessionId === sessionId); }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/matchmaking/:proposalId/unlock-chat")
  adminUnlockGuidedChat(@Param("proposalId") proposalId: string) { return { proposalId, status: "CHAT_UNLOCKED", ok: true }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/matchmakers")
  adminMatchmakers() { return [{ id: "matchmaker-1", displayName: "Nadia Cole", isActive: true }]; }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/matchmakers")
  createMatchmaker(@Body() body: any) { return { id: `matchmaker-${Date.now()}`, ...body, isActive: true }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/matchmakers/:id")
  updateMatchmaker(@Param("id") id: string, @Body() body: any) { return { id, ...body }; }

  @UseGuards(AuthGuard)
  @Get("growth-path/me")
  growthPathMe(@Req() request: any) {
    const userId = currentUserId(request);
    return {
      userId,
      profile: this.growthPathProfile(),
      preferences: localPurposePreferences.find((item) => item.userId === userId) ?? { faithFriendlyPreference: "maybe_later", growthAreas: [] },
      progress: { educationCompletion: 48, serviceChallengesCompleted: localServiceChallengeProgress.filter((item) => item.userId === userId && item.status === "COMPLETED").length, consistencyStreak: 3 }
    };
  }

  @UseGuards(AuthGuard)
  @Post("growth-path/preferences")
  async savePurposePreferences(@Req() request: any, @Body() body: any) {
    const userId = currentUserId(request);
    const existing = localPurposePreferences.find((item) => item.userId === userId);
    const preference = { userId, growthAreas: body.growthAreas ?? [], faithFriendlyPreference: body.faithFriendlyPreference ?? "maybe_later", leadershipInterest: Boolean(body.leadershipInterest), serviceInterest: Boolean(body.serviceInterest), communityInterest: Boolean(body.communityInterest), updatedAt: new Date().toISOString() };
    if (existing) Object.assign(existing, preference); else localPurposePreferences.unshift(preference);
    await this.analyticsEvent("purpose_preferences_completed", preference, userId);
    if (preference.faithFriendlyPreference === "yes") await this.analyticsEvent("faith_friendly_opted_in", undefined, userId);
    if (preference.faithFriendlyPreference === "no") await this.analyticsEvent("faith_friendly_opted_out", undefined, userId);
    return preference;
  }

  @UseGuards(AuthGuard)
  @Get("growth-path/profile")
  growthPathProfile() {
    return { profileType: "The Community Builder", summary: "Your strongest growth theme is connection, inclusion and bringing people together.", strengths: ["connection", "encouragement", "service"], recommendedNextSteps: ["Continue Circle Academy", "Complete a service challenge", "Explore community events"] };
  }

  @Get("circle-academy/categories")
  academyCategories() {
    return [
      "Relationship Foundations", "Emotional Maturity", "Communication", "Conflict and Forgiveness", "Boundaries", "Character Over Chemistry", "Purpose and Direction", "Servant Leadership", "Community Impact", "Family and Legacy", "Faith-Friendly Conversations"
    ];
  }
  @UseGuards(AuthGuard)
  @Get("circle-academy/recommended")
  academyRecommended() { return { modules: ["Responding instead of reacting", "Listening well", "Clarifying your values", "Leading through service"] }; }

  @UseGuards(AuthGuard)
  @Get("service-challenges")
  serviceChallenges() {
    return [
      { id: "encourage", title: "Encourage Someone", status: "NOT_STARTED" },
      { id: "peace", title: "Resolve Peacefully", status: "NOT_STARTED" },
      { id: "community", title: "Serve Your Community", status: "NOT_STARTED" }
    ];
  }
  @UseGuards(AuthGuard)
  @Post("service-challenges/:challengeId/start")
  async startServiceChallenge(@Req() request: any, @Param("challengeId") challengeId: string) {
    const progress = { id: `challenge-${Date.now()}`, userId: currentUserId(request), challengeId, status: "IN_PROGRESS" };
    localServiceChallengeProgress.unshift(progress);
    await this.analyticsEvent("service_challenge_started", { challengeId }, progress.userId);
    return progress;
  }
  @UseGuards(AuthGuard)
  @Post("service-challenges/:challengeId/complete")
  async completeServiceChallenge(@Req() request: any, @Param("challengeId") challengeId: string, @Body() body: any) {
    const progress = { id: `challenge-${Date.now()}`, userId: currentUserId(request), challengeId, status: "COMPLETED", reflectionNote: body.reflectionNote, completedAt: new Date().toISOString() };
    localServiceChallengeProgress.unshift(progress);
    await this.analyticsEvent("service_challenge_completed", { challengeId }, progress.userId);
    return progress;
  }

  @Get("community/groups")
  communityGroups() { return [{ name: "Communication Circle", isFaithFriendly: false }, { name: "Purpose and Direction", isFaithFriendly: false }]; }
  @UseGuards(AuthGuard)
  @Get("community/groups/faith-friendly")
  faithFriendlyGroups(@Req() request: any) {
    const preference = localPurposePreferences.find((item) => item.userId === currentUserId(request));
    if (preference?.faithFriendlyPreference !== "yes") return [];
    return [{ name: "Faith-Friendly Conversations", partnerName: "Circle" }, { name: "Zenith Community Events", partnerName: "Zenith Community Church" }];
  }
  @Get("community/events")
  communityEvents() { return [{ id: "event-1", title: "Healthy Communication Circle", isFaithFriendly: false }, { id: "event-2", title: "Purpose & Leadership Reflection", isFaithFriendly: true, requiresOptIn: true }]; }
  @UseGuards(AuthGuard)
  @Post("community/events/:eventId/register")
  async registerCommunityEvent(@Req() request: any, @Param("eventId") eventId: string, @Body() body: any) {
    const registration = { id: `registration-${Date.now()}`, eventId, userId: currentUserId(request), status: "REGISTERED", consentAccepted: Boolean(body.consentAccepted) };
    localCommunityRegistrations.unshift(registration);
    await this.analyticsEvent("community_event_registered", { eventId }, registration.userId);
    return registration;
  }

  @UseGuards(AuthGuard)
  @Get("leadership-path")
  async leadershipPath(@Req() request: any) {
    await this.analyticsEvent("leadership_path_viewed", undefined, currentUserId(request));
    return { stages: ["Growth Participant", "Consistent Grower", "Community Contributor", "Circle Host", "Leadership Cohort"], consentRequired: true };
  }
  @UseGuards(AuthGuard)
  @Post("host-application")
  async hostApplication(@Req() request: any, @Body() body: any) {
    const application = { id: `host-${Date.now()}`, userId: currentUserId(request), status: "SUBMITTED", ...body, createdAt: new Date().toISOString() };
    localHostApplications.unshift(application);
    await this.analyticsEvent("host_application_submitted", undefined, application.userId);
    return application;
  }
  @UseGuards(AuthGuard)
  @Get("host-application/me")
  hostApplicationMe(@Req() request: any) { return localHostApplications.find((item) => item.userId === currentUserId(request)) ?? null; }
  @UseGuards(AuthGuard)
  @Post("preferences/faith-friendly")
  faithFriendlyPreference(@Req() request: any, @Body() body: any) {
    return this.savePurposePreferences(request, { faithFriendlyPreference: body.preference ?? body.faithFriendlyPreference ?? "maybe_later" });
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/leadership-pipeline")
  adminLeadershipPipeline() { return [{ user: "Amara", growthProfile: "The Peacemaker", leadershipInterest: true, faithFriendlyPreference: "yes", educationCompletion: 72, serviceChallengesCompleted: 3, hostApplicationStatus: "IN_REVIEW", cohortMembership: "none", lastActivity: "today" }]; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/leadership-pipeline/:userId")
  adminLeadershipUser(@Param("userId") userId: string) { return { userId, privateDatingMessagesIncluded: false, romanticCompatibilityUsed: false }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/leadership-pipeline/:userId/notes")
  adminLeadershipNote(@Req() request: any, @Param("userId") userId: string, @Body() body: any) {
    const note = { id: `note-${Date.now()}`, userId, adminId: currentUserId(request), note: body.note, visibility: "PRIVATE" };
    localLeadershipNotes.unshift(note);
    return note;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/community-hosts")
  adminCommunityHosts() { return [{ displayName: "Amara", areas: ["communication", "service"], isActive: true }]; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/host-applications")
  adminHostApplications() { return localHostApplications; }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/host-applications/:id")
  adminPatchHostApplication(@Param("id") id: string, @Body() body: any) { return { id, ...body }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/service-challenges")
  adminServiceChallenges() { return this.serviceChallenges(); }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/service-challenges")
  adminCreateServiceChallenge(@Body() body: any) { return { id: `service-${Date.now()}`, ...body }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/service-challenges/:id")
  adminPatchServiceChallenge(@Param("id") id: string, @Body() body: any) { return { id, ...body }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/community-groups")
  adminCommunityGroups() { return this.communityGroups(); }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/community-groups")
  adminCreateCommunityGroup(@Body() body: any) { return { id: `group-${Date.now()}`, ...body }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/community-groups/:id")
  adminPatchCommunityGroup(@Param("id") id: string, @Body() body: any) { return { id, ...body }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/community-events")
  adminCommunityEvents() { return this.communityEvents(); }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/community-events")
  adminCreateCommunityEvent(@Body() body: any) { return { id: `event-${Date.now()}`, ...body }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/community-events/:id")
  adminPatchCommunityEvent(@Param("id") id: string, @Body() body: any) { return { id, ...body }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/leadership-cohorts")
  adminLeadershipCohorts() { return [{ name: "General Leadership Cohort", isFaithFriendly: false }, { name: "Faith-Friendly Leadership Cohort", isFaithFriendly: true }]; }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/leadership-cohorts")
  adminCreateLeadershipCohort(@Body() body: any) { return { id: `cohort-${Date.now()}`, ...body }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/leadership-cohorts/:id")
  adminPatchLeadershipCohort(@Param("id") id: string, @Body() body: any) { return { id, ...body }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/leadership-cohorts/:id/invite")
  async adminInviteLeadershipCohort(@Param("id") id: string, @Body() body: any) {
    await this.analyticsEvent("leadership_cohort_invited", { cohortId: id, userId: body.userId }, body.userId);
    return { cohortId: id, userId: body.userId, status: "INVITED", consentRequired: true };
  }

  @Get("subscriptions/plans") plans() { return this.prisma.subscriptionPlan.findMany({ where: { active: true } }); }
  @UseGuards(AuthGuard)
  @Post("subscriptions/checkout") checkout() { return { mode: process.env.STRIPE_SECRET_KEY ? "stripe" : "mock", checkoutUrl: "/app/subscription?checkout=mock" }; }
  @Post("subscriptions/webhook") webhook() { return { ok: true, mode: "placeholder" }; }
  @UseGuards(AuthGuard)
  @Get("subscriptions/me")
  subscription(@Req() request: any) { return this.prisma.subscription.findUnique({ where: { userId: currentUserId(request) }, include: { plan: true } }); }
  @UseGuards(AuthGuard)
  @Post("subscriptions/cancel") cancelSubscription(@Req() request: any) {
    return this.prisma.subscription.update({ where: { userId: currentUserId(request) }, data: { status: "CANCELLED" } });
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/users") adminUsers() { return this.prisma.user.findMany({ include: { profile: true, roles: true } }); }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/users/:userId") adminUser(@Param("userId") userId: string) { return this.prisma.user.findUnique({ where: { id: userId }, include: { profile: true, roles: true } }); }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/users/:userId/status")
  async adminStatus(@Req() request: any, @Param("userId") userId: string, @Body() body: any) {
    const user = await this.prisma.user.update({ where: { id: userId }, data: { status: body.status } });
    await this.audit(currentUserId(request), "USER_STATUS_CHANGED", "User", userId, body);
    return user;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/profiles") adminProfiles() { return this.prisma.profile.findMany({ include: { photos: true, interests: true, user: true } }); }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/photos") adminPhotos() { return this.prisma.profilePhoto.findMany({ include: { profile: true }, orderBy: { createdAt: "desc" } }); }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/photos/:photoId/approve")
  async approvePhoto(@Req() request: any, @Param("photoId") photoId: string) {
    const photo = await this.prisma.profilePhoto.update({ where: { id: photoId }, data: { moderationStatus: "APPROVED" } });
    await this.audit(currentUserId(request), "PHOTO_APPROVED", "ProfilePhoto", photoId);
    return photo;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/photos/:photoId/reject")
  async rejectPhoto(@Req() request: any, @Param("photoId") photoId: string) {
    const photo = await this.prisma.profilePhoto.update({ where: { id: photoId }, data: { moderationStatus: "REJECTED" } });
    await this.audit(currentUserId(request), "PHOTO_REJECTED", "ProfilePhoto", photoId);
    return photo;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/photos/:photoId/remove")
  async removePhoto(@Req() request: any, @Param("photoId") photoId: string) {
    const photo = await this.prisma.profilePhoto.update({ where: { id: photoId }, data: { moderationStatus: "REMOVED" } });
    await this.audit(currentUserId(request), "PHOTO_REMOVED", "ProfilePhoto", photoId);
    return photo;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/verifications") adminVerifications() { return this.prisma.verificationRequest.findMany(); }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/verifications/:id/approve") async approveVerification(@Req() request: any, @Param("id") id: string) {
    const verification = await this.prisma.verificationRequest.update({ where: { id }, data: { status: "APPROVED" } });
    await this.prisma.profile.update({ where: { userId: verification.userId }, data: { verificationStatus: "APPROVED" } });
    await this.audit(currentUserId(request), "VERIFICATION_APPROVED", "VerificationRequest", id);
    return verification;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/verifications/:id/reject") async rejectVerification(@Req() request: any, @Param("id") id: string) {
    const verification = await this.prisma.verificationRequest.update({ where: { id }, data: { status: "REJECTED" } });
    await this.prisma.profile.update({ where: { userId: verification.userId }, data: { verificationStatus: "REJECTED" } });
    await this.audit(currentUserId(request), "VERIFICATION_REJECTED", "VerificationRequest", id);
    return verification;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/reports") adminReports() { return this.prisma.report.findMany({ include: { reporter: true, reportedUser: true, actions: true } }); }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/reports/:reportId") adminReport(@Req() request: any, @Param("reportId") reportId: string, @Body() body: any) {
    return this.prisma.$transaction([
      this.prisma.report.update({ where: { id: reportId }, data: { status: body.status } }),
      this.prisma.auditLog.create({ data: { actorId: currentUserId(request), action: "REPORT_UPDATED", entity: "Report", entityId: reportId, metadata: body } })
    ]);
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/moderation/actions")
  async moderationAction(@Req() request: any, @Body() body: { reportId?: string; action: string; note?: string }) {
    const actorId = currentUserId(request);
    const action = await this.prisma.moderationAction.create({ data: { adminId: actorId, reportId: body.reportId, action: body.action, note: body.note } });
    await this.audit(actorId, "MODERATION_ACTION_CREATED", "ModerationAction", action.id, body);
    return action;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/education") adminEducation() { return this.modules(); }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/education/modules") async createModule(@Req() request: any, @Body() body: any) {
    const module = await this.prisma.educationModule.create({ data: body });
    await this.audit(currentUserId(request), "EDUCATION_MODULE_CREATED", "EducationModule", module.id, body);
    return module;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Post("admin/education/lessons") async createLesson(@Req() request: any, @Body() body: any) {
    const lesson = await this.prisma.educationLesson.create({ data: body });
    await this.audit(currentUserId(request), "EDUCATION_LESSON_CREATED", "EducationLesson", lesson.id, body);
    return lesson;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Patch("admin/education/lessons/:lessonId") async updateLesson(@Req() request: any, @Param("lessonId") lessonId: string, @Body() body: any) {
    const lesson = await this.prisma.educationLesson.update({ where: { id: lessonId }, data: body });
    await this.audit(currentUserId(request), "EDUCATION_LESSON_UPDATED", "EducationLesson", lessonId, body);
    return lesson;
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/questions") adminQuestions() {
    return Promise.all([
      this.prisma.readinessQuestion.findMany(),
      this.prisma.valuesQuestion.findMany()
    ]).then(([readiness, values]) => ({ readiness, values }));
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/subscriptions") adminSubscriptions() { return this.prisma.subscription.findMany({ include: { user: true, plan: true } }); }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/payments") adminPayments() { return this.prisma.payment.findMany({ orderBy: { createdAt: "desc" } }); }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/analytics") analytics() { return { users: 11, matches: 1, reportsOpen: 1, educationCompletionAverage: 42 }; }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/quiz-results")
  async adminQuizResults() {
    const results = this.prisma.databaseAvailable ? await (this.prisma as any).circlePathQuizResult.findMany({ orderBy: { createdAt: "desc" }, take: 50 }) : localCirclePathResults;
    const distribution = results.reduce((acc: Record<string, number>, item: any) => {
      acc[item.pathKey] = (acc[item.pathKey] ?? 0) + 1;
      return acc;
    }, {});
    return {
      totalCompletions: results.length,
      distribution,
      mostCommonAnswers: ["relationship readiness", "communication", "shared values"],
      conversionToRegistration: "placeholder",
      latestResults: results.slice(0, 10)
    };
  }
  @UseGuards(AuthGuard, RolesGuard)
  @Get("admin/audit-logs") auditLogs() { return this.prisma.auditLog.findMany({ orderBy: { createdAt: "desc" } }); }
}
