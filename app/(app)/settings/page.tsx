"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { clearSessionCookie } from "@/lib/session";
import { useSessionStore } from "@/store/session";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const router = useRouter();
  const email = useSessionStore((s) => s.email);
  const displayName = useSessionStore((s) => s.displayName);
  const logout = useSessionStore((s) => s.logout);
  const [dragging, setDragging] = useState(false);
  const [mfa, setMfa] = useState({ app: true, sms: false });

  async function handleLogout() {
    logout();
    await clearSessionCookie();
    router.replace("/login");
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-h1 font-semibold tracking-tight">Settings</h1>

      <section className="rounded-lg border border-border-subtle bg-surface-raised p-4">
        <h2 className="text-h2 font-medium">Profile</h2>
        <dl className="mt-3 space-y-2 text-caption">
          <div className="flex justify-between border-b border-border-subtle pb-2">
            <dt className="text-text-secondary">Name</dt>
            <dd>{displayName}</dd>
          </div>
          <div className="flex justify-between border-b border-border-subtle pb-2">
            <dt className="text-text-secondary">Email</dt>
            <dd className="truncate pl-4">{email}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-text-secondary">Verification</dt>
            <dd className="text-feedback-info-fg">Email verified</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-lg border border-border-subtle bg-surface-raised p-4">
        <h2 className="text-h2 font-medium">Identity verification (KYC)</h2>
        <p className="mt-1 text-caption text-text-secondary">
          Upload a passport or national ID. Review usually completes in under an hour.
        </p>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); toast.success("Document received", { description: "We'll email you when review finishes." }); }}
          className={cn(
            "mt-3 grid place-items-center rounded-md border border-dashed p-6 text-center transition-colors",
            dragging ? "border-action-primary-bg bg-feedback-info-bg/40" : "border-border-subtle",
          )}
        >
          <UploadCloud className="size-6 text-text-secondary" aria-hidden />
          <p className="mt-2 text-body">Drag a file here</p>
          <p className="text-caption text-text-secondary">JPG, PNG or PDF · up to 8 MB</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => toast.success("Document received", { description: "We'll email you when review finishes." })}
          >
            Browse files
          </Button>
        </div>
      </section>

      <section className="rounded-lg border border-border-subtle bg-surface-raised p-4">
        <h2 className="text-h2 font-medium">Two-factor authentication</h2>
        {[
          { key: "app" as const, title: "Authenticator app", body: "TOTP codes from Google or Authy." },
          { key: "sms" as const, title: "SMS backup", body: "Fallback codes to your phone number." },
        ].map((row) => (
          <div key={row.key} className="mt-3 flex items-start justify-between gap-4 border-t border-border-subtle pt-3">
            <div>
              <Label htmlFor={`mfa-${row.key}`} className="text-body text-text-primary">{row.title}</Label>
              <p className="text-caption text-text-secondary">{row.body}</p>
            </div>
            <Switch
              id={`mfa-${row.key}`}
              checked={mfa[row.key]}
              onCheckedChange={(v) => {
                setMfa((s) => ({ ...s, [row.key]: v }));
                toast.success(`${row.title} ${v ? "enabled" : "disabled"}`);
              }}
            />
          </div>
        ))}
      </section>

      <Button variant="outline" className="w-full" onClick={handleLogout}>Log out and clear this device</Button>
    </div>
  );
}
