import type { Metadata } from "next";
import { Geist, Geist_Mono, Permanent_Marker } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: true,
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const permanentMarker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker",
  preload: false,
  display: "swap",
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
      className={`${geistSans.variable} ${geistMono.variable} ${permanentMarker.variable} scroll-smooth antialiased dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&(new URLSearchParams(location.search).has('intro')||!sessionStorage.getItem('hero-card-intro-v10')))document.documentElement.classList.add('intro-active')}catch(e){}" }} />
        {/* Phone gets the small WebP hero; desktop preloads the full-size WebP (same 640x853 resolution) */}
        <link
          rel="preload"
          as="image"
          media="(max-width: 767px)"
          imageSrcSet="/profile-320.webp 320w, /profile-480.webp 480w"
          imageSizes="160px"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          media="(min-width: 768px)"
          href="/profile.webp"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-screen bg-[#f8fafc] dark:bg-[#05070c] text-slate-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-[#0072b1] selection:text-white transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

