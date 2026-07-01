import Link from "next/link";
import { RegisterForm } from "../../components/auth-form";
import { SavedCirclePathNotice } from "../../components/quiz/SavedCirclePathNotice";
import { RegisterTestimonialCard } from "../../components/testimonials";

export default function RegisterPage() {
  return <main className="grid min-h-screen place-items-center px-5 py-10"><div><div className="flex items-center justify-between gap-6"><Link href="/" className="text-xl font-bold">Circle</Link><Link href="/login" className="text-sm font-semibold text-coral hover:text-ink">Log in</Link></div><h1 className="mt-6 text-3xl font-bold">Join Circle</h1><p className="mb-6 mt-2 text-ink/70">Start with clarity, safety, and healthy foundations.</p><SavedCirclePathNotice compact /><RegisterTestimonialCard /><RegisterForm /><p className="mt-5 text-center text-sm text-ink/65">Already have an account? <Link href="/login" className="font-semibold text-coral hover:text-ink">Log in</Link></p></div></main>;
}
