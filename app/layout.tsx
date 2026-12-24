import type { Metadata } from "next";
import { Geist, Geist_Mono, Permanent_Marker, Caveat } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const permanentMarker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "Abdullah Metlo | Data, Operations & Systems Analyst",
  description:
    "Portfolio of Abdullah Metlo - Computer Science Graduate from Swansea University, experienced in data analysis, e-commerce operations and systems, with full-stack web applications, automated web-scraping scripts, and adaptive machine learning systems as proof.",
  keywords: [
    "Abdullah Metlo",
    "Data Analyst",
    "Operations Analyst",
    "Systems Analyst",
    "Swansea University",
    "E-Commerce Operations",
    "Machine Learning",
    "Data Analysis",
    "Web Scraping",
    "London UK",
    "Next.js",
    "Python",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon", type: "image/png" },
    ],
  },
};

import { ThemeProvider } from "./context/ThemeContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${permanentMarker.variable} ${caveat.variable} scroll-smooth antialiased dark`}
    >
      <body className="min-h-screen bg-[#f8fafc] dark:bg-[#05070c] text-slate-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-[#0072b1] selection:text-white transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

