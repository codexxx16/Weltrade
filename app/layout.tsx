import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const REFERRAL_TITLE = "Log in to your Weltrade account and get $500";
const REFERRAL_DESCRIPTION =
  "You've been invited. Use this referral link to log in to Weltrade and get $500 credited to your trading account. Offer expires soon.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${REFERRAL_TITLE} — Weltrade`, template: "%s · Weltrade" },
  description: REFERRAL_DESCRIPTION,
  applicationName: "Weltrade",
  keywords: ["Weltrade", "referral bonus", "forex", "CFD trading", "MT5"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Weltrade",
    url: SITE,
    locale: "en_GB",
    title: REFERRAL_TITLE,
    description: REFERRAL_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: REFERRAL_TITLE,
    description: REFERRAL_DESCRIPTION,
  },
  icons: {
    icon: [
      { url: "https://www.weltrade.com/images/wt90x90.png", sizes: "90x90", type: "image/png" },
      { url: "https://www.weltrade.com/favicon.ico", sizes: "any" },
    ],
    shortcut: ["https://www.weltrade.com/favicon.ico"],
    apple: [{ url: "https://www.weltrade.com/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#121413",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={inter.variable}>
      <body className="min-h-dvh font-sans antialiased">
        {children}
        <Toaster theme="dark" position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
