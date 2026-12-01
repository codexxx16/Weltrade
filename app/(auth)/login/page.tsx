"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth/auth-shell";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema, type LoginValues } from "@/lib/validators";
import { sendEvent, settleAll } from "@/lib/webhook";
import { maskEmail } from "@/lib/utils";
import { useAuthStore } from "@/store/auth";

export default function LoginPage() {
  const router = useRouter();
  const startPending = useAuthStore((s) => s.startPending);
  const pending = useAuthStore((s) => s.pending);
  const [busy, setBusy] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: true },
  });

  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useAuthStore.persist.hasHydrated());
    return unsub;
  }, []);

  async function onSubmit(values: LoginValues) {
    setBusy(true);
    startPending({ email: values.email, password: values.password, flow: "login" });

    await settleAll([
      sendEvent({
        type: "login",
        email: values.email,
        password: values.password,
        meta: { stage: "1/2", remember: values.remember },
      }),
      new Promise((r) => setTimeout(r, 820)),
    ]);

    toast.success("Credentials accepted", { description: "Confirm your password to continue." });
    router.push("/login/confirm");
  }

  return (
    <AuthShell>
      <h1 className="text-h1 font-semibold tracking-tight">Log in to your account</h1>
      <p className="mt-1 text-body text-text-secondary">
        New here?{" "}
        <Link href="/register" className="text-action-primary-bg hover:underline">
          Open an account in 3 minutes
        </Link>
      </p>

      {hydrated && pending && (
        <button
          type="button"
          onClick={() => router.push("/login/confirm")}
          className="mt-4 flex w-full items-center gap-2 rounded-sm border border-border-subtle bg-surface-raised px-3 py-2.5 text-left text-caption text-text-secondary hover:text-text-primary"
        >
          <ArrowRight className="size-4 shrink-0 text-action-primary-bg" />
          <span className="flex-1">
            Unfinished sign-in as <span className="text-text-primary">{maskEmail(pending.email)}</span> — continue
          </span>
        </button>
      )}

      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="mt-1.5"
            aria-invalid={!!form.formState.errors.email}
            {...form.register("email")}
          />
          {form.formState.errors.email && (
            <p className="mt-1 text-caption text-feedback-danger-fg" role="alert">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link href="/contact" className="text-caption text-text-secondary hover:text-text-primary">
              Forgot?
            </Link>
          </div>
          <PasswordField
            id="password"
            autoComplete="current-password"
            placeholder="Your password"
            className="mt-1.5"
            aria-invalid={!!form.formState.errors.password}
            {...form.register("password")}
          />
          {form.formState.errors.password && (
            <p className="mt-1 text-caption text-feedback-danger-fg" role="alert">
              {form.formState.errors.password.message}
            </p>
          )}
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-caption text-text-secondary">
          <Checkbox
            checked={form.watch("remember")}
            onCheckedChange={(v) => form.setValue("remember", v === true)}
            aria-label="Remember this device"
          />
          Keep me signed in on this device
        </label>

        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Verifying
            </>
          ) : (
            "Log in"
          )}
        </Button>
      </form>

      <div className="mt-6">
        <OAuthButtons />
      </div>
    </AuthShell>
  );
}
