"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { loginSchema, registerSchema, type LoginInput, type RegisterInput } from "@circle/shared";
import { Button, Card, Field } from "./ui";

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formMessage, setFormMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterInput) => {
    setFormMessage(null);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        setFormMessage("We could not create your account yet. Please check your details and try again.");
        return;
      }

      const savedAnswers = localStorage.getItem("circle_path_quiz");
      const savedResult = localStorage.getItem("circle_path_result");
      if (savedAnswers && savedResult) {
        try {
          await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/quiz/circle-path`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ answers: JSON.parse(savedAnswers), result: JSON.parse(savedResult) })
          });
        } catch {
          // Local storage keeps the result available if the API cannot save it yet.
        }
      }

      router.push("/login?registered=1");
      router.refresh();
    } catch {
      setFormMessage("The local API is not running yet, so account creation cannot complete. Your password field is working, but registration needs the backend.");
    }
  };

  return (
    <Card className="w-full max-w-xl">
      <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <FormField
          label="Email"
          error={errors.email?.message}
          input={<input autoComplete="email" className="mt-1 w-full rounded-md border border-ink/15 px-3 py-2" type="email" {...register("email")} />}
        />

        <div>
          <label className="text-sm font-medium">
            Password
            <div className="mt-1 flex rounded-md border border-ink/15 bg-white focus-within:outline focus-within:outline-3 focus-within:outline-coral/40">
              <input
                autoComplete="new-password"
                className="min-w-0 flex-1 rounded-md px-3 py-2 outline-none"
                type={showPassword ? "text" : "password"}
                {...register("password")}
              />
              <button
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="grid w-11 place-items-center text-ink/60 hover:text-ink"
                onClick={() => setShowPassword((value) => !value)}
                type="button"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>
          <p className="mt-1 text-xs text-ink/55">Use at least 8 characters, including one uppercase letter and one number.</p>
          {errors.password?.message ? <p className="mt-1 text-xs font-semibold text-coral">{errors.password.message}</p> : null}
        </div>

        <FormField
          label="Phone number"
          error={errors.phoneNumber?.message}
          input={<input autoComplete="tel" className="mt-1 w-full rounded-md border border-ink/15 px-3 py-2" {...register("phoneNumber")} />}
        />

        <FormField
          label="Date of birth"
          error={errors.dateOfBirth?.message}
          input={<input className="mt-1 w-full rounded-md border border-ink/15 px-3 py-2" type="date" {...register("dateOfBirth")} />}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label="City"
            error={errors.city?.message}
            input={<input autoComplete="address-level2" className="mt-1 w-full rounded-md border border-ink/15 px-3 py-2" {...register("city")} />}
          />
          <FormField
            label="Country"
            error={errors.country?.message}
            input={<input autoComplete="country-name" className="mt-1 w-full rounded-md border border-ink/15 px-3 py-2" {...register("country")} />}
          />
        </div>

        {formMessage ? <p className="rounded-md bg-cream p-3 text-sm text-ink/75">{formMessage}</p> : null}

        <button
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Creating account" : "Create account"}
        </button>
      </form>
    </Card>
  );
}

function FormField({ label, input, error }: { label: string; input: React.ReactNode; error?: string }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      {input}
      {error ? <p className="mt-1 text-xs font-semibold text-coral">{error}</p> : null}
    </label>
  );
}

export function SimpleAuthForm({ mode }: { mode: string }) {
  const router = useRouter();
  const [formMessage, setFormMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onLogin = async (data: LoginInput) => {
    setFormMessage(null);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        setFormMessage("We could not log you in with those details.");
        return;
      }

      router.push("/app/onboarding");
      router.refresh();
    } catch {
      setFormMessage("The local API is not reachable, so login cannot complete yet.");
    }
  };

  if (mode === "login") {
    return (
      <Card className="w-full max-w-md">
        <form className="grid gap-4" onSubmit={handleSubmit(onLogin)}>
          <FormField
            label="Email"
            error={errors.email?.message}
            input={<input autoComplete="email" className="mt-1 w-full rounded-md border border-ink/15 px-3 py-2" type="email" {...register("email")} />}
          />
          <FormField
            label="Password"
            error={errors.password?.message}
            input={<input autoComplete="current-password" className="mt-1 w-full rounded-md border border-ink/15 px-3 py-2" type="password" {...register("password")} />}
          />
          {formMessage ? <p className="rounded-md bg-cream p-3 text-sm text-ink/75">{formMessage}</p> : null}
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Logging in" : "Log in"}
          </button>
        </form>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <form className="grid gap-4">
        <Field label="Email" />
        <Button>Continue</Button>
      </form>
    </Card>
  );
}
