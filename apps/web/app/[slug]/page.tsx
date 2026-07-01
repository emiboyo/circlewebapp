import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, CreditCard, ShieldCheck, Sparkles } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";
import { aboutPageData } from "../../lib/about-page-data";
import { howItWorksPageData } from "../../lib/how-it-works-page-data";
import { pricingPageData } from "../../lib/pricing-page-data";
import { journey, plans } from "../../lib/data";

const content: Record<string, { title: string; body: string; points: string[] }> = {
  about: { title: "About Circle", body: "Circle helps people become ready for love, meet compatible people, and build healthy long-term relationships.", points: ["Values-based", "Warm and inclusive", "Practical growth"] },
  "how-it-works": { title: "How Circle works", body: "Move through readiness, education, values, matching, and guidance with clear progress.", points: journey },
  safety: { title: "Safety and verification", body: "Safety is built into every plan, including reporting, blocking, verification, and moderation.", points: ["Report user", "Block user", "Pause profile", "Community standards"] },
  pricing: { title: "Pricing", body: "Start free and upgrade when you want deeper education, profile insight, and compatibility support.", points: plans.map((plan) => plan.name) },
  privacy: { title: "Privacy", body: "Circle is designed to protect personal data and avoid exposing private compatibility scoring.", points: ["Private scores", "Secure auth", "Delete account"] },
  terms: { title: "Terms", body: "Use Circle with honesty, respect, and care for the community.", points: ["Adults 18+", "Respectful conduct", "No harassment"] },
  "community-guidelines": { title: "Community guidelines", body: "Healthy relationships begin with everyday respect.", points: ["Be truthful", "Move at a mutual pace", "Use safety tools freely"] },
  contact: { title: "Contact", body: "Reach Circle support for account, safety, or billing questions.", points: ["support@circle.local", "Safety review", "Billing support"] }
};

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (params.slug === "about") {
    return {
      title: aboutPageData.seo.title,
      description: aboutPageData.seo.description
    };
  }
  if (params.slug === "how-it-works") {
    return {
      title: howItWorksPageData.seo.title,
      description: howItWorksPageData.seo.description
    };
  }
  if (params.slug === "pricing") {
    return {
      title: pricingPageData.seo.title,
      description: pricingPageData.seo.description
    };
  }

  const page = content[params.slug];
  return {
    title: page ? `${page.title} | Circle` : "Circle",
    description: page?.body
  };
}

export default function PublicPage({ params }: { params: { slug: string } }) {
  if (params.slug === "about") return <AboutPage />;
  if (params.slug === "how-it-works") return <HowItWorksPage />;
  if (params.slug === "pricing") return <PricingPageV2 />;

  const page = content[params.slug];
  if (!page) notFound();
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Link href="/" className="text-xl font-bold">Circle</Link>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-semibold text-ink/70 hover:text-ink">Log in</Link>
          <Button href="/register">Join Circle</Button>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <Badge>Circle</Badge>
        <h1 className="mt-4 text-4xl font-bold">{page.title}</h1>
        <p className="mt-4 max-w-2xl text-ink/70">{page.body}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{page.points.map((point) => <Card key={point}><p className="font-semibold">{point}</p></Card>)}</div>
      </section>
    </main>
  );
}

function PricingPageV2() {
  const data = pricingPageData;
  const premium = data.plans.find((plan) => plan.key === "premium");
  const free = data.plans.find((plan) => plan.key === "free");
  const growth = data.plans.find((plan) => plan.key === "growth");
  const orderedPlans = [free, premium, growth].filter(Boolean) as typeof data.plans;

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf8f3] text-ink">
      <header className="absolute left-0 right-0 top-0 z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-white">
        <Link href="/" className="text-xl font-bold">Circle</Link>
        <nav className="hidden gap-5 text-sm text-white/85 md:flex">
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/how-it-works" className="hover:text-white">How it works</Link>
          <Link href="/safety" className="hover:text-white">Safety</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm font-semibold text-white/85 hover:text-white sm:inline">Log in</Link>
          <Link href="/register" className="inline-flex min-h-10 items-center rounded-md bg-white px-4 text-sm font-semibold text-ink transition hover:bg-cream">
            Join Circle
          </Link>
        </div>
      </header>

      <section className="relative bg-ink text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#fbf8f3] to-transparent" />
        <div className="relative mx-auto grid min-h-[78vh] max-w-6xl items-center gap-10 px-5 pb-28 pt-28 lg:grid-cols-[1fr_430px]">
          <div>
            <Badge tone="success">Simple Pricing</Badge>
            <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-tight md:text-7xl">Choose the pace of support that fits your journey.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82">
              Start free with the foundations. Upgrade only when deeper education, profile insight, and guided tools would genuinely help.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/register">Start free</Button>
              <Button href="#compare" variant="secondary">Compare plans</Button>
            </div>
          </div>

          <div className="rounded-lg border border-white/15 bg-white/10 p-5 backdrop-blur">
            <p className="text-sm font-semibold text-white/70">Most people start here</p>
            <div className="mt-4 rounded-lg bg-white p-5 text-ink">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-coral">{premium?.eyebrow}</p>
                  <h2 className="mt-2 text-3xl font-bold">{premium?.name}</h2>
                </div>
                <Badge tone="warning">Balanced</Badge>
              </div>
              <p className="mt-4 text-4xl font-bold">{premium?.price}<span className="ml-2 text-sm font-medium text-ink/55">{premium?.cadence}</span></p>
              <p className="mt-4 text-sm leading-6 text-ink/70">{premium?.description}</p>
              <div className="mt-5 grid gap-2">
                {premium?.features.slice(0, 4).map((feature) => (
                  <div key={feature} className="flex items-center gap-2 rounded-md bg-cream px-3 py-2 text-sm font-medium">
                    <Check className="h-4 w-4 text-sage" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-8">
        <div className="-mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Safety is free", "Report, block, unmatch, pause, and delete account are never premium extras.", ShieldCheck],
            ["Stripe-ready", "Production checkout can use Stripe; local development can use mock checkout.", CreditCard],
            ["Values-led", "Paid plans add insight and support without turning compatibility into cold scores.", Sparkles]
          ].map(([title, text, Icon]) => (
            <div key={String(title)} className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
              <Icon className="h-5 w-5 text-coral" />
              <h2 className="mt-3 font-semibold">{String(title)}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/65">{String(text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="plans" className="mx-auto max-w-6xl px-5 py-12">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Badge>Plans</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">Clear options, no pressure.</h2>
            <p className="mt-3 leading-7 text-ink/70">Every plan supports intentional dating. Upgrades are for depth, visibility, and guided growth.</p>
          </div>
          <div className="inline-flex w-fit rounded-full border border-ink/10 bg-white p-1 text-sm font-semibold shadow-soft">
            <span className="rounded-full bg-ink px-4 py-2 text-white">Monthly</span>
            <span className="px-4 py-2 text-ink/55">Annual later</span>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {orderedPlans.map((plan) => (
            <article key={plan.key} className={`rounded-lg border bg-white p-6 ${plan.featured ? "border-coral shadow-soft ring-4 ring-coral/10" : "border-ink/10"}`}>
              <div className="flex min-h-16 items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-coral">{plan.eyebrow}</p>
                  <h3 className="mt-2 text-3xl font-bold">{plan.name}</h3>
                </div>
                {plan.featured ? <Badge tone="warning">Best fit</Badge> : null}
              </div>
              <p className="mt-5 text-4xl font-bold">{plan.price}<span className="ml-2 text-sm font-medium text-ink/55">{plan.cadence}</span></p>
              <p className="mt-4 min-h-20 text-sm leading-6 text-ink/68">{plan.description}</p>
              <Link
                href={plan.cta.href}
                className={`mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md px-5 text-sm font-semibold transition ${plan.featured ? "bg-ink text-white hover:bg-black" : "border border-ink/15 bg-white text-ink hover:border-coral"}`}
              >
                {plan.cta.label}
              </Link>
              <div className="mt-6 h-px bg-ink/10" />
              <ul className="mt-6 space-y-3 text-sm text-ink/75">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-sage" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge tone="success">Non-negotiable</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">Safety never sits behind a paywall.</h2>
            <p className="mt-4 leading-7 text-ink/70">Circle can charge for deeper guidance, but basic protection belongs to everyone.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.guarantees.map((item) => (
              <div key={item} className="rounded-lg border border-sage/20 bg-sage/5 p-5">
                <ShieldCheck className="h-5 w-5 text-sage" />
                <p className="mt-3 text-sm font-semibold leading-6">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="compare" className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8 max-w-2xl">
          <Badge>Compare</Badge>
          <h2 className="mt-4 text-4xl font-bold leading-tight">Scan the differences quickly.</h2>
        </div>
        <div className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
          <div className="grid grid-cols-4 bg-ink px-5 py-4 text-sm font-semibold text-white">
            <div>Feature</div>
            <div>Free</div>
            <div>Premium</div>
            <div>Growth</div>
          </div>
          {data.comparisonRows.map((row) => (
            <div key={row[0]} className="grid grid-cols-4 border-b border-ink/10 px-5 py-4 text-sm last:border-b-0">
              <div className="font-semibold">{row[0]}</div>
              {row.slice(1).map((cell, index) => (
                <div key={`${row[0]}-${index}`} className={cell === "Included" ? "font-semibold text-sage" : "text-ink/60"}>{cell}</div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Badge tone="success">{data.stripe.eyebrow}</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">{data.stripe.title}</h2>
            <p className="mt-4 leading-7 text-white/75">{data.stripe.body}</p>
          </div>
          <div className="rounded-lg bg-white p-6 text-ink">
            {["Plan selected", "Account confirmed", "Stripe checkout or local mock checkout", "Subscription status updated"].map((step, index) => (
              <div key={step} className="flex items-center gap-4 border-b border-ink/10 py-4 first:pt-0 last:border-b-0 last:pb-0">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-coral text-sm font-bold text-white">{index + 1}</span>
                <span className="font-semibold">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Badge>FAQ</Badge>
            <h2 className="mt-4 text-4xl font-bold">Pricing questions</h2>
          </div>
          <div className="grid gap-3">
            {data.faqs.map((faq) => (
              <details key={faq.question} className="group rounded-lg border border-ink/10 bg-white p-5">
                <summary className="cursor-pointer list-none text-lg font-semibold">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-ink/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function PricingPage() {
  const data = pricingPageData;

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf8f3]">
      <header className="absolute left-0 right-0 top-0 z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-white">
        <Link href="/" className="text-xl font-bold">Circle</Link>
        <nav className="hidden gap-5 text-sm md:flex">
          <Link href="/about">About</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/safety">Safety</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm font-semibold text-white/85 hover:text-white sm:inline">Log in</Link>
          <Button href={data.hero.primaryCta.href} variant="secondary">{data.hero.primaryCta.label}</Button>
        </div>
      </header>

      <section className="relative min-h-[76vh] bg-ink text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-28" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/35" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#fbf8f3] to-transparent" />
        <div className="relative mx-auto grid min-h-[76vh] max-w-6xl items-center gap-10 px-5 pb-24 pt-28 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <Badge tone="success">{data.hero.badge}</Badge>
            <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-tight md:text-7xl">{data.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">{data.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={data.hero.primaryCta.href}>{data.hero.primaryCta.label}</Button>
              <Button href={data.hero.secondaryCta.href} variant="secondary">{data.hero.secondaryCta.label}</Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="rounded-lg border border-white/15 bg-white/10 p-5 backdrop-blur">
              <p className="text-sm font-semibold text-white/70">Always included</p>
              <div className="mt-4 grid gap-3">
                {data.guarantees.slice(0, 3).map((item) => (
                  <div key={item} className="rounded-md bg-white/10 px-4 py-3 text-sm font-semibold">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="plans" className="mx-auto max-w-6xl px-5 py-12">
        <div className="mb-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge>Plans</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">Choose the support level that fits your season.</h2>
          </div>
          <p className="text-lg leading-8 text-ink/70">
            Every plan supports intentional dating. Upgrades add more learning, insight and guidance, while core safety tools stay available to everyone.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {data.plans.map((plan) => (
            <div key={plan.key} className={`relative rounded-lg border p-6 ${plan.featured ? "border-coral bg-white shadow-soft" : "border-ink/10 bg-white"}`}>
              {plan.featured ? <div className="absolute right-5 top-5"><Badge tone="warning">Most balanced</Badge></div> : null}
              <p className="text-sm font-semibold text-coral">{plan.eyebrow}</p>
              <h3 className="mt-4 text-3xl font-bold">{plan.name}</h3>
              <div className="mt-4 flex items-end gap-2">
                <p className="text-4xl font-bold">{plan.price}</p>
                <p className="pb-1 text-sm text-ink/60">{plan.cadence}</p>
              </div>
              <p className="mt-4 min-h-20 text-sm leading-6 text-ink/70">{plan.description}</p>
              <div className="mt-6">
                <Button href={plan.cta.href} variant={plan.featured ? "primary" : "secondary"}>{plan.cta.label}</Button>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-ink/75">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-sage" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge tone="success">Safety stays free</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">Protection is part of the product, not an upgrade.</h2>
            <p className="mt-4 leading-7 text-ink/70">
              Circle’s safety posture is simple: users should never need to pay for protection, reporting, blocking or account control.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.guarantees.map((item) => (
              <div key={item} className="rounded-lg border border-sage/20 bg-sage/5 p-5 text-sm font-semibold text-ink/80">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8 max-w-2xl">
          <Badge>Compare</Badge>
          <h2 className="mt-4 text-4xl font-bold leading-tight">A simple view of what each plan unlocks.</h2>
        </div>
        <div className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-ink text-white">
                <tr>
                  <th className="px-5 py-4">Feature</th>
                  <th className="px-5 py-4">Free</th>
                  <th className="px-5 py-4">Premium</th>
                  <th className="px-5 py-4">Growth</th>
                </tr>
              </thead>
              <tbody>
                {data.comparisonRows.map((row) => (
                  <tr key={row[0]} className="border-b border-ink/10 last:border-b-0">
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className={`px-5 py-4 ${index === 0 ? "font-semibold" : "text-ink/70"}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Badge tone="success">{data.stripe.eyebrow}</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">{data.stripe.title}</h2>
            <p className="mt-4 leading-7 text-white/75">{data.stripe.body}</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white p-6 text-ink shadow-soft">
            <p className="text-sm font-semibold text-coral">Checkout path</p>
            <div className="mt-5 grid gap-3">
              {["Choose a plan", "Create or sign in to your account", "Start Stripe checkout or local mock checkout", "Return to Circle with your subscription status"].map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-md bg-cream px-4 py-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs font-bold text-white">{index + 1}</span>
                  <span className="font-semibold">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Badge>FAQ</Badge>
            <h2 className="mt-4 text-4xl font-bold">Pricing questions</h2>
          </div>
          <div className="grid gap-3">
            {data.faqs.map((faq) => (
              <div key={faq.question} className="rounded-lg border border-ink/10 bg-white p-5">
                <h3 className="text-lg font-semibold">{faq.question}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/70">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="relative overflow-hidden rounded-lg bg-white p-8 shadow-soft md:p-10">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-20 md:block" />
          <div className="relative max-w-2xl">
            <Badge tone="success">Start free</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">Build the foundation first. Upgrade only when it helps.</h2>
            <p className="mt-3 leading-7 text-ink/70">Join Circle and move through readiness, values, education and matching with clarity.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/register">Join Circle</Button>
              <Button href="/how-it-works" variant="secondary">See how it works</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function HowItWorksPage() {
  const data = howItWorksPageData;
  const featuredSteps = data.journeySteps.slice(0, 3);
  const laterSteps = data.journeySteps.slice(3);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf8f3]">
      <header className="absolute left-0 right-0 top-0 z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-white">
        <Link href="/" className="text-xl font-bold">Circle</Link>
        <nav className="hidden gap-5 text-sm md:flex">
          <Link href="/about">About</Link>
          <Link href="/safety">Safety</Link>
          <Link href="/pricing">Pricing</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm font-semibold text-white/85 hover:text-white sm:inline">Log in</Link>
          <Button href={data.hero.primaryCta.href} variant="secondary">{data.hero.primaryCta.label}</Button>
        </div>
      </header>

      <section className="relative min-h-[88vh] bg-ink text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/35" />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#fbf8f3] to-transparent" />
        <div className="relative mx-auto grid min-h-[88vh] max-w-6xl items-center gap-10 px-5 pb-28 pt-28 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Badge tone="success">{data.hero.badge}</Badge>
            <h1 className="mt-5 text-5xl font-bold leading-tight md:text-7xl">{data.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">{data.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={data.hero.primaryCta.href}>{data.hero.primaryCta.label}</Button>
              <Button href={data.hero.secondaryCta.href} variant="secondary">{data.hero.secondaryCta.label}</Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="rounded-lg border border-white/15 bg-white/10 p-5 shadow-soft backdrop-blur">
              <p className="text-sm font-semibold text-white/70">The Circle path</p>
              <div className="mt-5 space-y-3">
                {data.intro.journeyFlow.map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-md bg-white/10 px-4 py-3">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-coral text-sm font-bold text-white">{index + 1}</span>
                    <span className="font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="mx-auto max-w-6xl px-5 pt-10">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Badge>{data.intro.eyebrow}</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">{data.intro.title}</h2>
          </div>
          <p className="text-lg leading-8 text-ink/70">{data.intro.body}</p>
        </div>
        <div className="mt-8 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
          <div className="grid md:grid-cols-6">
            {data.intro.journeyFlow.map((item, index) => (
              <div key={item} className="border-b border-ink/10 p-4 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
                <p className="text-xs font-bold uppercase text-coral">0{index + 1}</p>
                <p className="mt-2 min-h-10 font-semibold leading-tight">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8 max-w-2xl">
          <Badge>Start here</Badge>
          <h2 className="mt-4 text-4xl font-bold leading-tight">The first steps are designed to slow dating down in the right way.</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {featuredSteps.map((step) => (
            <Card key={step.step} className="relative overflow-hidden p-6">
              <p className="text-sm font-bold text-coral">{step.step}</p>
              <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-2 font-medium text-ink/80">{step.subtitle}</p>
              <p className="mt-4 text-sm leading-6 text-ink/65">{step.description}</p>
              <div className="mt-6">
                <Button href={step.cta.href} variant="secondary">{step.cta.label}</Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Badge>{data.processHighlight.eyebrow}</Badge>
              <h2 className="mt-4 text-4xl font-bold leading-tight">{data.processHighlight.title}</h2>
              <p className="mt-4 leading-7 text-ink/70">{data.processHighlight.body}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {data.processHighlight.cards.map((card) => (
                <div key={card.title} className="rounded-lg border border-ink/10 bg-[#fbf8f3] p-5">
                  <h3 className="text-lg font-semibold">{card.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/70">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="space-y-5">
          {laterSteps.map((step, index) => (
            <div key={step.step} className="grid gap-5 lg:grid-cols-[220px_1fr]">
              <div className="lg:pt-6">
                <p className="text-5xl font-bold text-coral">{step.step}</p>
                <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
              </div>
              <div className={`rounded-lg border border-ink/10 p-6 ${index % 2 === 0 ? "bg-white shadow-soft" : "bg-linen"}`}>
                <p className="text-xl font-semibold">{step.subtitle}</p>
                <p className="mt-3 leading-7 text-ink/70">{step.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {step.features.map((feature) => (
                    <span key={feature} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink/70">{feature}</span>
                  ))}
                </div>
                <div className="mt-6">
                  <Button href={step.cta.href} variant="secondary">{step.cta.label}</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Badge tone="success">{data.matchingSection.eyebrow}</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">{data.matchingSection.title}</h2>
            <p className="mt-4 leading-7 text-white/75">{data.matchingSection.body}</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white p-6 text-ink shadow-soft">
            <p className="text-sm font-semibold text-coral">{data.matchingSection.example.title}</p>
            <p className="mt-4 text-2xl font-semibold leading-9">{data.matchingSection.example.text}</p>
            <div className="mt-6 grid gap-3">
              {data.matchingSection.example.highlights.map((highlight) => (
                <div key={highlight} className="rounded-md bg-cream px-4 py-3 text-sm font-medium text-ink/75">{highlight}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Badge>{data.educationSection.eyebrow}</Badge>
          <h2 className="mt-4 text-4xl font-bold leading-tight">{data.educationSection.title}</h2>
          <p className="mt-4 leading-7 text-ink/70">{data.educationSection.body}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.educationSection.modules.map((module, index) => (
            <div key={module} className="rounded-lg border border-ink/10 bg-white p-4">
              <p className="text-xs font-bold text-coral">Module {index + 1}</p>
              <p className="mt-2 font-semibold">{module}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[1fr_1fr]">
          <div>
            <Badge>{data.safetySection.eyebrow}</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">{data.safetySection.title}</h2>
            <p className="mt-4 leading-7 text-ink/70">{data.safetySection.body}</p>
            <div className="mt-6"><Button href={data.safetySection.cta.href} variant="secondary">{data.safetySection.cta.label}</Button></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.safetySection.features.map((feature) => (
              <div key={feature} className="rounded-lg border border-sage/20 bg-sage/5 p-4 text-sm font-semibold text-ink/80">{feature}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <Badge>{data.comparison.eyebrow}</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">{data.comparison.title}</h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <ComparisonCard title={data.comparison.traditional.title} items={data.comparison.traditional.points} muted />
            <ComparisonCard title={data.comparison.circle.title} items={data.comparison.circle.points} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Badge>FAQ</Badge>
            <h2 className="mt-4 text-4xl font-bold">Questions people ask</h2>
          </div>
          <div className="grid gap-3">
          {data.faqs.map((faq) => (
            <div key={faq.question} className="rounded-lg border border-ink/10 bg-white p-5">
              <h3 className="text-lg font-semibold">{faq.question}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/70">{faq.answer}</p>
            </div>
          ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="relative overflow-hidden rounded-lg bg-ink p-8 text-white shadow-soft md:p-12">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[url('https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-25 md:block" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl font-bold leading-tight">{data.finalCta.title}</h2>
            <p className="mt-3 leading-7 text-white/75">{data.finalCta.subtitle}</p>
            <div className="mt-7 flex flex-wrap gap-3">
            <Button href={data.finalCta.primaryCta.href}>{data.finalCta.primaryCta.label}</Button>
            <Button href={data.finalCta.secondaryCta.href} variant="secondary">{data.finalCta.secondaryCta.label}</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function AboutPage() {
  const data = aboutPageData;

  return (
    <main className="min-h-screen overflow-hidden bg-cream">
      <header className="absolute left-0 right-0 top-0 z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-white">
        <Link href="/" className="text-xl font-bold">Circle</Link>
        <nav className="hidden gap-5 text-sm md:flex">
          <Link href="/how-it-works">How it works</Link>
          <Link href="/safety">Safety</Link>
          <Link href="/pricing">Pricing</Link>
        </nav>
        <Button href={data.hero.primaryCta.href} variant="secondary">{data.hero.primaryCta.label}</Button>
      </header>

      <section className="relative min-h-[82vh] bg-ink text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="relative mx-auto flex min-h-[82vh] max-w-6xl items-center px-5 pb-20 pt-28">
          <div className="max-w-3xl">
            <Badge tone="success">{data.hero.badge}</Badge>
            <h1 className="mt-5 text-5xl font-bold leading-tight md:text-7xl">{data.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">{data.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={data.hero.primaryCta.href}>{data.hero.primaryCta.label}</Button>
              <Button href={data.hero.secondaryCta.href} variant="secondary">{data.hero.secondaryCta.label}</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="-mt-12 mx-auto grid max-w-6xl gap-4 px-5 md:grid-cols-3">
        {[data.mission, data.philosophy, data.userPromise].map((section) => (
          <Card key={section.eyebrow}>
            <Badge>{section.eyebrow}</Badge>
            <h2 className="mt-4 text-2xl font-semibold leading-tight">{section.title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/70">{section.body}</p>
          </Card>
        ))}
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Badge>{data.positioning.eyebrow}</Badge>
          <h2 className="mt-4 text-4xl font-bold leading-tight">{data.positioning.title}</h2>
          <p className="mt-4 leading-7 text-ink/70">{data.positioning.body}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <ComparisonCard title={data.positioning.comparison.traditionalApps.title} items={data.positioning.comparison.traditionalApps.items} muted />
          <ComparisonCard title={data.positioning.comparison.circle.title} items={data.positioning.comparison.circle.items} />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <Badge>{data.whatMakesCircleDifferent.eyebrow}</Badge>
          <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-tight">{data.whatMakesCircleDifferent.title}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.whatMakesCircleDifferent.cards.map((card) => (
              <Card key={card.title} className="shadow-none">
                <h3 className="text-xl font-semibold">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/70">{card.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge>{data.values.eyebrow}</Badge>
            <h2 className="mt-4 text-4xl font-bold leading-tight">{data.values.title}</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {data.values.items.map((item) => (
              <div key={item.title} className="rounded-lg border border-ink/10 bg-white p-5">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 md:grid-cols-2">
          {data.sections.map((section, index) => (
            <div key={section.title} className="rounded-lg border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-coral">0{index + 1}</p>
              <h3 className="mt-3 text-2xl font-semibold">{section.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/75">{section.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="rounded-lg bg-white p-8 shadow-soft md:p-10">
          <Badge tone="success">Start with clarity</Badge>
          <h2 className="mt-4 max-w-2xl text-4xl font-bold leading-tight">{data.finalCta.title}</h2>
          <p className="mt-3 max-w-2xl leading-7 text-ink/70">{data.finalCta.subtitle}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={data.finalCta.primaryCta.href}>{data.finalCta.primaryCta.label}</Button>
            <Button href={data.finalCta.secondaryCta.href} variant="secondary">{data.finalCta.secondaryCta.label}</Button>
          </div>
        </div>
      </section>
    </main>
  );
}

function ComparisonCard({ title, items, muted = false }: { title: string; items: string[]; muted?: boolean }) {
  return (
    <Card className={muted ? "bg-linen shadow-none" : "border-coral/30 shadow-soft"}>
      <h3 className="text-xl font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm text-ink/75">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className={`mt-1 h-2 w-2 rounded-full ${muted ? "bg-ink/35" : "bg-coral"}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
