import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Dhairya Agrawal — Engineer, Builder & Competitive Programmer",
  description:
    "Personal portfolio and 4-year engineering chronicle of Dhairya Agrawal — B.Tech at Newton School of Technology, building software and solving algorithms on Codeforces.",
  openGraph: {
    title: "Dhairya Agrawal — Engineer, Builder & Competitive Programmer",
    description:
      "Projects, live Codeforces telemetry, skills, and engineering journey (2026–2030).",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070707",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#070707] text-[#d5d1c7] font-sans selection:bg-[#ffd900] selection:text-[#070707] flex flex-col overflow-x-hidden">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
