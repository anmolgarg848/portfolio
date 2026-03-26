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
    "Premium portfolio built with Next.js, Tailwind CSS, and Framer Motion.",
  keywords: [
    profile.name,
    profile.title,
    "Portfolio"
  ],
  openGraph: {
    title: `${profile.name} | ${profile.title}`,
    description: "Modern portfolio with a live-resume feel and premium minimal presentation.",
    url: "https://example.com",
    siteName: `${profile.name} Portfolio`,
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.title}`,
    description: "Modern portfolio with a live-resume feel and premium minimal presentation."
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
