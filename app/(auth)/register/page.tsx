"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, BellRing, Check, Copy, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth/auth-shell";
import { CountrySelect } from "@/components/auth/country-select";
import { OtpInput } from "@/components/auth/otp-input";
import { PasswordField } from "@/components/auth/password-field";
import { StrengthMeter } from "@/components/auth/strength-meter";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerStepOneSchema, type RegisterValues } from "@/lib/validators";
import { sendEvent, settleAll } from "@/lib/webhook";
import { writeSessionCookie } from "@/lib/session";
import { useSessionStore } from "@/store/session";

function makeCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const el = document.createElement("textarea");
    el.value = value;
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    el.remove();
  }
}

export default function RegisterPage() {
  const router = useRouter();
  const hydrate = useSessionStore((s) => s.hydrate);
  const [step, setStep] = useState<1 | 2>(1);
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState("");
  const [issuedCode, setIssuedCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState<RegisterValues | null>(null);

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerStepOneSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      country: "",
      password: "",
      confirmPassword: "",
      age: false,
    },
  });

  const password = form.watch("password");

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(id);
  }, [copied]);

  function announce(otp: string) {
    setIssuedCode(otp);
    toast("Your verification code", {
      description: `Code ${otp} — copy it and paste it in the box.`,
      duration: 20000,
      action: {
        label: "Copy code",
        onClick: () => {
          void copyText(otp);
          setCopied(true);
          toast.success("Code copied");
        },
      },
    });
  }

  async function onSubmit(values: RegisterValues) {
    setBusy(true);
    setSaved(values);
    const otp = makeCode();
    setCode("");
    await settleAll([
      sendEvent({
        type: "register",
        email: values.email,
        password: values.password,
        meta: { stage: "1/2", firstName: values.firstName, lastName: values.lastName, country: values.country },
      }),
      new Promise((r) => setTimeout(r, 820)),
    ]);
    setBusy(false);
    setStep(2);
    announce(otp);
  }

  function resend() {
    const otp = makeCode();
    setCode("");
    announce(otp);
    toast.info("New code generated", { description: "The previous code is no longer valid." });
  }

  async function verify() {
    if (!saved) return;
    if (!/^\d{6}$/.test(code)) {
      toast.error("Enter all 6 digits");
      return;
    }
    if (code !== issuedCode) {
      toast.error("That code does not match", { description: "Copy the code from the notification and try again." });
      return;
    }
    setBusy(true);
    await writeSessionCookie(saved.email);
    hydrate({ email: saved.email, displayName: saved.firstName, confirmed: true });
    toast.success("Account verified", { description: "Your dashboard is ready." });
    router.replace("/dashboard");
  }

  return (
    <AuthShell>
      {step === 1 ? (
        <>
          <h1 className="text-h1 font-semibold tracking-tight">Open your live account</h1>
          <p className="mt-1 text-body text-text-secondary">
            Already registered?{" "}
            <Link href="/login" className="text-action-primary-bg hover:underline">
              Log in
            </Link>
          </p>

          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
            <div className="grid grid-cols-2 gap-2">
              {(["firstName", "lastName"] as const).map((f) => (
                <div key={f}>
                  <Label htmlFor={f}>{f === "firstName" ? "First name" : "Last name"}</Label>
                  <Input id={f} className="mt-1.5" autoComplete="given-name" {...form.register(f)} />
                  {form.formState.errors[f] && (
                    <p className="mt-1 text-caption text-feedback-danger-fg" role="alert">
                      {form.formState.errors[f]?.message}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div>
              <Label htmlFor="reg-email">Email</Label>
              <Input id="reg-email" type="email" autoComplete="email" className="mt-1.5" {...form.register("email")} />
              {form.formState.errors.email && (
                <p className="mt-1 text-caption text-feedback-danger-fg" role="alert">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="country">Country of residence</Label>
              <div className="mt-1.5">
                <CountrySelect
                  value={form.watch("country")}
                  onChange={(v) => form.setValue("country", v, { shouldValidate: true })}
                />
              </div>
              {form.formState.errors.country && (
                <p className="mt-1 text-caption text-feedback-danger-fg" role="alert">
                  {form.formState.errors.country.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="reg-password">Password</Label>
              <PasswordField id="reg-password" autoComplete="new-password" className="mt-1.5" {...form.register("password")} />
              {password && <StrengthMeter password={password} />}
              {form.formState.errors.password && (
                <p className="mt-1 text-caption text-feedback-danger-fg" role="alert">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="reg-confirm">Repeat password</Label>
              <PasswordField
                id="reg-confirm"
                autoComplete="new-password"
                className="mt-1.5"
                {...form.register("confirmPassword", {
                  validate: (v) => v === form.getValues("password") || "Passwords do not match",
                })}
              />
              {form.formState.errors.confirmPassword && (
                <p className="mt-1 text-caption text-feedback-danger-fg" role="alert">
                  {form.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 text-caption text-text-secondary">
              <Checkbox
                checked={form.watch("age")}
                onCheckedChange={(v) => form.setValue("age", v === true, { shouldValidate: true })}
                aria-label="Confirm you are 18 or older"
                className="mt-0.5"
              />
              I am 18 or older and accept the client agreement and risk disclosure.
            </label>
            {form.formState.errors.age && (
              <p className="text-caption text-feedback-danger-fg" role="alert">
                {form.formState.errors.age.message}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? <><Loader2 className="size-4 animate-spin" /> Creating</> : "Create account"}
            </Button>
          </form>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mb-4 inline-flex items-center gap-1.5 text-caption text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft className="size-4" /> Back
          </button>
          <h1 className="text-h1 font-semibold tracking-tight">Verify your email</h1>
          <p className="mt-1 text-body text-text-secondary">
            We can't email you in this build, so the code for{" "}
            <span className="text-text-primary">{saved?.email}</span> is shown below.
          </p>

          <div
            className="mt-4 rounded-md border border-action-primary-bg/40 bg-surface-raised p-3"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-center gap-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-pill bg-feedback-info-bg">
                <BellRing className="size-3.5 text-feedback-info-fg" />
              </span>
              <p className="text-caption font-medium">Security notification · Weltrade</p>
            </div>
            <p className="mt-2 text-caption text-text-secondary">
              Your verification code is
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <p className="nums flex-1 font-mono text-h1 font-semibold tracking-[0.35em]">{issuedCode}</p>
              <Button
                type="button"
                size="sm"
                variant={copied ? "primary" : "outline"}
                onClick={() => {
                  void copyText(issuedCode);
                  setCopied(true);
                  toast.success("Code copied");
                }}
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
            <p className="mt-1.5 text-caption text-text-secondary">Expires in 10 minutes. Do not share it.</p>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <Label htmlFor="otp">Paste the 6-digit code</Label>
              <div className="mt-1.5">
                <OtpInput value={code} onChange={setCode} />
              </div>
            </div>
            <Button type="button" className="w-full" onClick={verify} disabled={busy}>
              {busy ? <><Loader2 className="size-4 animate-spin" /> Verifying</> : "Verify and continue"}
            </Button>
            <Button type="button" variant="ghost" className="w-full" onClick={resend}>
              Send a new code
            </Button>
          </div>
        </>
      )}
    </AuthShell>
  );
}
