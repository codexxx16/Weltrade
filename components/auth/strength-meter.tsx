"use client";
import { passwordStrength } from "@/lib/validators";

export function StrengthMeter({ password }: { password: string }) {
  const { score, label } = passwordStrength(password);
  const tone = score <= 1 ? "bg-feedback-danger-fg" : score <= 3 ? "bg-action-marketing-bg" : "bg-action-primary-bg";

  return (
    <div className="mt-2">
      <div className="flex gap-1" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={`h-1 flex-1 rounded-pill ${i <= score ? tone : "bg-surface-sunken"}`} />
        ))}
      </div>
      <p className="mt-1 text-caption text-text-secondary" aria-live="polite">
        Password strength: <span className="text-text-primary">{label}</span>
      </p>
    </div>
  );
}
