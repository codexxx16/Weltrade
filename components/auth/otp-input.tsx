"use client";
import { useRef } from "react";

export function OtpInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = value.padEnd(6, " ").slice(0, 6).split("");

  function setDigit(i: number, char: string) {
    const next = digits.map((d, idx) => (idx === i ? char : d === " " ? "" : d)).join("");
    onChange(next.replace(/\s/g, "").slice(0, 6));
    if (char && i < 5) refs.current[i + 1]?.focus();
  }

  return (
    <div className="flex gap-2" role="group" aria-label="6-digit verification code">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          aria-label={`Digit ${i + 1}`}
          value={d.trim()}
          onChange={(e) => setDigit(i, e.target.value.replace(/\D/g, ""))}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !d.trim() && i > 0) refs.current[i - 1]?.focus();
          }}
          className="nums h-12 w-full rounded-sm border border-border-subtle bg-surface-sunken text-center text-h2 focus:border-focus-ring focus:outline-none"
        />
      ))}
    </div>
  );
}
