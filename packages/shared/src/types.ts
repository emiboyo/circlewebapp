export type UserStatus =
  | "PENDING_VERIFICATION"
  | "ACTIVE"
  | "PAUSED"
  | "SUSPENDED"
  | "BANNED"
  | "DELETED";

export type VerificationStatus = "NOT_STARTED" | "PENDING" | "APPROVED" | "REJECTED";
export type ReportStatus = "OPEN" | "IN_REVIEW" | "RESOLVED" | "DISMISSED";
export type MatchStatus = "ACTIVE" | "CLOSED" | "BLOCKED";
export type SubscriptionStatus = "FREE" | "ACTIVE" | "PAST_DUE" | "CANCELLED" | "EXPIRED";
export type AdminRoleName = "SUPER_ADMIN" | "ADMIN" | "MODERATOR" | "CONTENT_MANAGER" | "SUPPORT" | "ANALYST";

export interface PublicProfile {
  id: string;
  displayName: string;
  age: number;
  city: string;
  country: string;
  intention: string;
  growthStage: string;
  interests: string[];
  sharedValues: string[];
  sharedInterests: string[];
  verificationStatus: VerificationStatus;
  educationBadge?: string;
  photos: string[];
}

export interface MatchExplanation {
  matchId: string;
  summary: string;
  sharedValues: string[];
  complementaryStrengths: string[];
  interestOverlap: string[];
  growthStageAlignment: string;
  suggestedFirstQuestion: string;
}
