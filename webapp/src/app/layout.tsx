import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nightlight Guardian",
  description:
    "A gentle bedtime space that turns spooky shadows into playful stories and peaceful dreams.",
  icons: {
    icon: "/nightlight.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-night-sky text-slate-100 antialiased`}
      >
        <div
          className="noise-overlay pointer-events-none fixed inset-0"
          aria-hidden
        />
        {children}
      </body>
    </html>
  );
}
