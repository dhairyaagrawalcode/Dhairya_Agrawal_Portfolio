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
  title: "Dhairya Agrawal — CS Student, Web Developer & Competitive Programmer",
  description:
    "First-year B.Tech CS & AI student at Newton School of Technology building web apps, Chrome extensions, and practicing algorithms on Codeforces.",
  openGraph: {
    title: "Dhairya Agrawal — CS Student, Web Developer & Competitive Programmer",
    description:
      "Selected projects with live demos and source code, live Codeforces stats, skills, and contact.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a09",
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
      <body className="min-h-full bg-[#0a0a09] text-[#d8d4ca] font-sans selection:bg-[#ffd900] selection:text-[#0a0a09] flex flex-col overflow-x-hidden">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
