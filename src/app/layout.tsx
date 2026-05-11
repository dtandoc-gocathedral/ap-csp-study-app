import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { AppHeader } from "@/components/app-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AP CSP Review Companion",
  description:
    "A local-first AP Computer Science Principles study app with guided review, flashcards, adaptive practice, code tracing, and relay race game mode.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-[var(--color-cream)] text-slate-950 antialiased">
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(255,215,0,0.3),transparent_40%),radial-gradient(circle_at_top_right,rgba(125,211,252,0.22),transparent_32%),linear-gradient(180deg,#fffdf6_0%,#fff7e6_100%)]">
          <AppHeader />
          <main className="pb-14">{children}</main>
        </div>
      </body>
    </html>
  );
}
