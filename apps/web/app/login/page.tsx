import Link from "next/link";
import { SimpleAuthForm } from "../../components/auth-form";

export default function LoginPage({ searchParams }: { searchParams?: { registered?: string } }) {
  const registered = searchParams?.registered === "1";

  return <main className="grid min-h-screen place-items-center px-5"><div><div className="flex items-center justify-between gap-6"><Link href="/" className="text-xl font-bold">Circle</Link><Link href="/register" className="text-sm font-semibold text-coral hover:text-ink">Join Circle</Link></div><h1 className="mt-6 text-3xl font-bold">Welcome back</h1><p className="mb-6 mt-2 text-ink/70">Continue your relationship growth journey.</p>{registered ? <p className="mb-4 rounded-md bg-sage/10 p-3 text-sm font-medium text-sage">Account created. Log in to continue.</p> : null}<SimpleAuthForm mode="login" /><p className="mt-5 text-center text-sm text-ink/65">New to Circle? <Link href="/register" className="font-semibold text-coral hover:text-ink">Create an account</Link></p></div></main>;
}
