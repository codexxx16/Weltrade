import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="rounded-lg border border-border-subtle bg-wallet p-6 sm:p-10">
        <h2 className="max-w-md text-h1 font-semibold tracking-tight">Your first trade is 3 minutes away</h2>
        <p className="mt-2 max-w-md text-body text-text-primary/80">
          Verify your email, pick an account type and deposit from $5. Demo stays available forever, no card needed.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="marketing" size="lg" className="rounded-pill">
            <Link href="/register">Create my account</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-pill border-text-primary/40">
            <Link href="/accounts">Compare accounts</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
