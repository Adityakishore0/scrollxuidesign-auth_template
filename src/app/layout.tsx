import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./Clientbody";

export const metadata: Metadata = {
  title: "ScrollX UI Auth Template — Fullstack Authentication System",
  description:
    "A production-ready fullstack authentication system built with Next.js 16, Tailwind CSS v4, TypeScript, and ScrollX UI components.",
};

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased select-none`}>
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}