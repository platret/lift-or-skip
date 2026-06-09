import type { Metadata } from "next";
import { Anton, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Lift or Skip — the gym excuse generator with no chill",
  description:
    "Roll a brutal gym scenario — rain, 5 hours of sleep, sore legs, a date in 3 hours — and let the iron decide whether real lifters go anyway. Spoiler: they usually do.",
  keywords: ["gym", "lifting", "motivation", "workout", "excuses", "fitness", "generator"],
  authors: [{ name: "Alex" }],
  openGraph: {
    title: "Lift or Skip",
    description:
      "Roll a brutal gym scenario and let the iron decide. Real lifters go anyway.",
    url: siteUrl,
    siteName: "Lift or Skip",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lift or Skip",
    description: "The gym excuse generator with no chill. Roll a scenario, take the verdict.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full">
        <div className="atmosphere" aria-hidden />
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
