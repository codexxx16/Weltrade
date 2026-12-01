import { SiteNav } from "@/components/marketing/site-nav";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SupportFab } from "@/components/marketing/fab";
import { ReferralBar } from "@/components/promo/referral-bar";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <ReferralBar />
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <SupportFab />
    </div>
  );
}
