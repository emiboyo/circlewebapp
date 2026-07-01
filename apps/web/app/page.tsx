import Link from "next/link";
import { ArrowRight, BookOpen, Compass, HeartHandshake, MessageCircle, ShieldCheck, Sparkles, Sprout, UsersRound } from "lucide-react";
import { CirclePathQuiz } from "../components/quiz/CirclePathQuiz";
import { StoriesPopup, TestimonialsSection } from "../components/testimonials";
import { Badge, Button, Card } from "../components/ui";
import { nav } from "../lib/data";

const stages = [
  { title: "Preparing for love", text: "Grow before dating seriously.", Icon: Sprout },
  { title: "Intentional dating", text: "Meet with clarity and values.", Icon: Compass },
  { title: "Currently dating", text: "Strengthen communication and direction.", Icon: MessageCircle },
  { title: "Committed relationships", text: "Keep growing together with structure.", Icon: HeartHandshake },
  { title: "Relationship education", text: "Learn foundations for healthier connection.", Icon: BookOpen },
  { title: "Guided support", text: "Use prompts, reflection and future coaching tools.", Icon: UsersRound }
];

const steps = [
  "Understand where you are",
  "Build relationship foundations",
  "Match through values",
  "Communicate with guidance",
  "Grow beyond the first connection"
];

export default function Home() {
  return (
    <main className="bg-linen">
      <header className="sticky top-0 z-20 border-b border-ink/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xl font-bold">Circle</Link>
          <nav className="hidden gap-5 text-sm font-semibold text-ink/70 md:flex">{nav.map(([label, href]) => <Link className="hover:text-coral" key={href} href={href}>{label}</Link>)}</nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden text-sm font-semibold text-ink/70 hover:text-coral sm:inline">Login</Link>
            <Button href="#circle-path-quiz">Start</Button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid min-h-[72vh] max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div>
          <Badge tone="success">Relationship development platform</Badge>
          <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-tight md:text-7xl">Find your path to healthier love.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/72">Circle helps you understand where you are, grow in relationship readiness, and connect with the right support whether you are single, dating, committed, or simply ready to grow.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#circle-path-quiz">Start Your Circle <ArrowRight className="ml-2 h-4 w-4" /></Button>
            <Button href="/how-it-works" variant="secondary">How Circle Works</Button>
          </div>
        </div>
        <Card className="bg-white">
          <div className="grid gap-4">
            {["Readiness", "Education", "Values", "Matching", "Guidance", "Relationship Success"].map((item, index) => (
              <div className="flex items-center gap-3 rounded-md bg-cream p-3" key={item}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-sm font-bold text-coral">{index + 1}</span>
                <span className="font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <CirclePathQuiz />
      </section>

      <TestimonialsSection />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <Badge tone="warning">Inclusive by design</Badge>
          <h2 className="mt-4 text-3xl font-bold">Circle is for every relationship stage</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {stages.map(({ title, text, Icon }) => (
              <Card key={title}>
                <Icon className="h-6 w-6 text-coral" />
                <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">{text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div>
            <Badge tone="success">How Circle helps</Badge>
            <h2 className="mt-4 text-3xl font-bold">Not just dating. Relationship development.</h2>
            <p className="mt-4 leading-7 text-ink/72">Circle is built to support people before, during and after dating. Whether you want to prepare, meet someone aligned, improve communication, or grow in a committed relationship, Circle gives you a clearer path.</p>
            <div className="mt-6"><Button href="#circle-path-quiz">Start Your Circle</Button></div>
          </div>
          <div className="grid gap-3">
            {steps.map((step, index) => (
              <div className="flex items-center gap-3 rounded-md bg-white p-4 shadow-soft" key={step}>
                <Sparkles className="h-5 w-5 text-coral" />
                <span className="text-sm font-semibold text-ink/55">0{index + 1}</span>
                <span className="font-semibold">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <ShieldCheck className="h-7 w-7 text-coral" />
            <h2 className="mt-3 text-3xl font-bold">A clearer path starts with one honest answer.</h2>
            <p className="mt-2 max-w-2xl text-white/72">Take the quiz, get your Circle Path, and save it when you create your account.</p>
          </div>
          <Button href="#circle-path-quiz" variant="secondary">Start Your Circle</Button>
        </div>
      </section>
      <StoriesPopup />
    </main>
  );
}
