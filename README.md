# Circle MVP

Circle is a responsive relationship-development dating platform MVP. It is designed around this journey:

Readiness -> Education -> Values -> Matching -> Guidance -> Relationship Success

The UI avoids casual swipe positioning and uses warm, practical, values-led language.

## Stack

- Next.js 14 App Router, React, TypeScript, Tailwind CSS
- React Hook Form and Zod shared validation
- NestJS, TypeScript, Prisma ORM, PostgreSQL
- Socket.IO-ready chat gateway
- Redis-ready local Docker service, with no Redis requirement for local app boot
- Stripe-ready subscription placeholders with mock checkout when keys are absent
- Local upload simulation for profile photos

## Structure

```txt
circle/
  apps/
    web/      Next.js frontend
    api/      NestJS backend
  packages/
    shared/   Types, constants, Zod schemas
```

## Local Setup

```bash
cd circle
cp .env.example .env
npm install
docker compose up -d
npm run db:generate
npm run db:migrate
npm run db:seed
```

Run the apps in two terminals:

```bash
npm run dev:api
npm run dev:web
```

- Web: http://localhost:3000
- API: http://localhost:4000

## Seed Credentials

Admin:

- Email: `admin@circle.local`
- Password: `Password123!`

Test user:

- Email: `user1@circle.local`
- Password: `Password123!`

Second test user:

- Email: `user2@circle.local`
- Password: `Password123!`

## Environment Variables

See `.env.example`.

- `DATABASE_URL` is required for Prisma.
- `JWT_SECRET` should be changed outside local development.
- `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` are optional. If absent, checkout returns mock mode.
- `REDIS_URL` is optional in this MVP.
- `UPLOAD_PROVIDER=local` keeps upload behavior as placeholder/local simulation.

## Database

The Prisma schema includes:

- Auth and sessions: `User`, `UserSession`, `AdminRole`
- Profile and verification: `Profile`, `ProfilePhoto`, `VerificationRequest`
- Readiness and values: `ReadinessQuestion`, `ReadinessAnswer`, `ReadinessResult`, `ValuesQuestion`, `ValuesAnswer`
- Education: `EducationModule`, `EducationLesson`, `EducationProgress`
- Matching and chat: `Like`, `Pass`, `Match`, `MatchExplanation`, `Conversation`, `Message`, `ConversationPrompt`
- Safety and moderation: `Block`, `Report`, `ModerationAction`, `AuditLog`
- Subscription: `SubscriptionPlan`, `Subscription`, `Payment`
- Analytics: `AnalyticsEvent`

## Key Product Flows

- Public pages: `/`, `/about`, `/how-it-works`, `/safety`, `/pricing`, `/privacy`, `/terms`, `/community-guidelines`, `/contact`
- Auth pages: `/register`, `/login`, `/verify-email`, `/verify-phone`, `/forgot-password`, `/reset-password`
- User app: `/app/dashboard`, `/app/onboarding`, `/app/verification`, `/app/profile`, `/app/intention`, `/app/readiness`, `/app/values`, `/app/education`, `/app/explore`, `/app/matches`, `/app/chat`, `/app/subscription`, `/app/safety`, `/app/settings`
- Admin: `/admin/dashboard`, `/admin/users`, `/admin/verifications`, `/admin/profiles`, `/admin/photos`, `/admin/reports`, `/admin/moderation`, `/admin/education`, `/admin/questions`, `/admin/subscriptions`, `/admin/payments`, `/admin/analytics`, `/admin/audit-logs`

## API Surface

The Nest controller exposes the requested endpoint families:

- `/auth/*`
- `/me`, `/profiles/*`, `/verification/*`, `/onboarding/*`
- `/education/*`
- `/explore/*`, `/likes/:userId`, `/matches/*`
- `/conversations/*`
- `/users/:userId/block`, `/reports`, `/safety/*`
- `/subscriptions/*`
- `/admin/*`

Additional MVP hardening included in the review pass:

- Authenticated checkout, education progress, profile reads, match reads, conversation reads, and chat mutations.
- Match and conversation membership checks before exposing messages or explanations.
- Explore feed filtering for passed users, blocked users, incomplete profiles, unavailable accounts, and unapproved photos.
- Admin role checks are verified against the database, not just the JWT payload.
- Admin photo moderation, moderation actions, profiles, questions, subscriptions, and payments endpoints.
- Onboarding consent and community-standard acceptance timestamps.
- Structured validation errors for Zod-validated request bodies.
- Dev-only JWT fallback that refuses to run in production without `JWT_SECRET`.

## Tests

```bash
npm run test
```

Current backend unit coverage focuses on:

- Matching score and explanation behavior
- Onboarding unlock logic
- Report/block safety interaction logic
- Auth service coverage scaffold

## Admin User Creation

The seed script creates the local admin automatically. For manual creation, create a `User`, hash the password with bcrypt, then add an `AdminRole` row with `SUPER_ADMIN` or another admin role.

## Known Limitations

- Email, phone OTP, selfie upload, Stripe checkout, and Stripe webhooks are local placeholders.
- Redis is available in Docker Compose but not required by the current service layer.
- Frontend route protection checks the auth cookie and JWT role claims for admin navigation. The API remains the authority through database-backed role checks.
- Chat has persistence endpoints and a Socket.IO gateway, but the frontend chat screen uses MVP static state until wired to live sockets.
- Prisma migrations are generated locally with `prisma migrate dev`; this scaffold includes the schema and seed script, not a checked-in generated migration folder.
- This environment did not have Node/npm on PATH during implementation, so install/build/test commands still need to be run on a machine with Node.js available.

## Suggested Next Steps

1. Wire frontend screens to API data with authenticated fetch helpers.
2. Add full JWT refresh/session persistence.
3. Implement real file upload provider behind the local upload abstraction.
4. Expand admin audit logging from key moderation/content mutations to every admin read/write workflow that compliance needs.
5. Add Playwright smoke tests for public, auth, user, and admin navigation.
