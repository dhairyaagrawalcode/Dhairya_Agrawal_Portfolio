/**
 * Root Layout (`app/layout.tsx`)
 * Configures Google Fonts (Geist Sans, Geist Mono, Instrument Serif),
 * SEO/OpenGraph metadata, dark viewport theme, and Vercel Analytics.
 */
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

// Load primary sans-serif, monospace (for telemetry/labels), and italic serif display fonts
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

// Global SEO & OpenGraph metadata for search engines and link previews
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
  themeColor: "#070707",
  colorScheme: "dark",
};

// Wraps every route in the application with font CSS variables and dark theme styling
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
