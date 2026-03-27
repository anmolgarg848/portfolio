import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import { profile } from "@/lib/data";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: `${profile.name} | ${profile.title}`,
  description:
    "Premium portfolio of Anmol Garg, a Data & AI Engineer building intelligent systems across data platforms, LLM workflows, RAG, vector search, and cloud-scale pipelines.",
  keywords: [
    profile.name,
    profile.title,
    "Data and AI Engineer",
    "AI Data Engineer",
    "Spark",
    "Kafka",
    "AWS",
    "Azure",
    "Airflow",
    "LLM",
    "RAG",
    "Vector Search",
    "Portfolio"
  ],
  openGraph: {
    title: `${profile.name} | ${profile.title}`,
    description: "Premium dark-mode portfolio for a Data & AI Engineer, designed to impress recruiters and hiring managers.",
    url: "https://example.com",
    siteName: `${profile.name} Portfolio`,
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.title}`,
    description: "Premium dark-mode portfolio for a Data & AI Engineer, designed to impress recruiters and hiring managers."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-background font-[var(--font-sans)] text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
