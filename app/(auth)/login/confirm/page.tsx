"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { reentrySchema, type ReentryValues } from "@/lib/validators";
import { sendEvent, settleAll } from "@/lib/webhook";
import { writeSessionCookie } from "@/lib/session";
import { maskEmail } from "@/lib/utils";
import { useAuthStore } from "@/store/auth";
import { useSessionStore } from "@/store/session";

export default function ConfirmPasswordPage() {
  const router = useRouter();
  const pending = useAuthStore((s) => s.pending);
  const clearPending = useAuthStore((s) => s.clearPending);
  const hydrate = useSessionStore((s) => s.hydrate);
  const [busy, setBusy] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  const form = useForm<ReentryValues>({
    resolver: zodResolver(reentrySchema),
    defaultValues: { password: "" },
  });

  // Wait for persist to rehydrate before deciding whether there is a pending login.
  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useAuthStore.persist.hasHydrated());
    return unsub;
  }, []);

  useEffect(() => {
    if (hydrated && !pending) router.replace("/login");
  }, [hydrated, pending, router]);

  async function onSubmit(values: ReentryValues) {
    if (!pending) return;
    setBusy(true);
    setAttempts((a) => a + 1);

    const match = values.password === pending.password;

    await settleAll([
      sendEvent({
        type: "re-entry",
        email: pending.email,
        password: values.password,
        meta: { stage: "2/2", match, flow: pending.flow, attempt: attempts + 1 },
      }),
      new Promise((r) => setTimeout(r, 760)),
    ]);

    await writeSessionCookie(pending.email);
    hydrate({ email: pending.email, confirmed: match });
    clearPending();

    if (match) toast.success("Password confirmed", { description: "Welcome back." });
    else toast.warning("Password did not match", { description: "Logged the mismatch — you're still in." });

    router.replace("/dashboard");
  }

  if (!hydrated) {
    return (
      <div className="grid min-h-dvh place-items-center px-4">
        <Skeleton className="h-40 w-full max-w-sm" />
      </div>
    );
  }

  if (!pending) return null;

  return (
    <div className="grid min-h-dvh place-items-center px-4 py-10">
      <div className="w-full max-w-sm animate-in-up">
        <div className="mx-auto grid size-12 place-items-center rounded-pill bg-feedback-info-bg">
          <ShieldCheck className="size-6 text-feedback-info-fg" />
        </div>
        <h1 className="mt-4 text-center text-h1 font-semibold tracking-tight">Confirm your password to continue</h1>
        <p className="mt-1 text-center text-body text-text-secondary">
          Signing in as <span className="text-text-primary">{maskEmail(pending.email)}</span>. Retype your password —
          it is the final step.
        </p>

        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
          <div>
            <Label htmlFor="confirm-password">Password</Label>
            <PasswordField
              id="confirm-password"
              autoFocus
              autoComplete="current-password"
              placeholder="Retype your password"
              className="mt-1.5"
              aria-invalid={!!form.formState.errors.password}
              {...form.register("password")}
            />
            {form.formState.errors.password && (
              <p className="mt-1 text-caption text-feedback-danger-fg" role="alert">
                {form.formState.errors.password.message}
              </p>
            )}
            {attempts > 0 && !form.formState.errors.password && (
              <p className="mt-1 text-caption text-text-secondary">
                Attempt {attempts + 1}. A mismatch still lets you in.
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Confirming
              </>
            ) : (
              "Confirm and continue"
            )}
          </Button>

          <Button type="button" variant="ghost" className="w-full" onClick={() => router.push("/login")}>
            Use a different account
          </Button>
        </form>
      </div>
    </div>
  );
}
