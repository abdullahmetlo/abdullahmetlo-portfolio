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
  metadataBase: new URL("https://www.abdullahmetlo.com"),
  title: {
    default: "Abdullah Metlo | Data, Operations & Systems Analyst",
    template: "%s",
  },
  description:
    "London-based Data, Operations & Systems Analyst and Swansea Computer Science graduate. Portfolio of data, automation, AI review and systems projects.",
  applicationName: "Abdullah Metlo",
  authors: [{ name: "Abdullah Metlo", url: "https://www.abdullahmetlo.com" }],
  creator: "Abdullah Metlo",
  publisher: "Abdullah Metlo",
  category: "portfolio",
  referrer: "origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: {
    canonical: "/",
    languages: {
      "en-GB": "/",
      "x-default": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_GB",
    url: "https://www.abdullahmetlo.com",
    siteName: "Abdullah Metlo",
    title: "Abdullah Metlo | Data, Operations & Systems Analyst",
    description:
      "London-based Data, Operations & Systems Analyst and Swansea Computer Science graduate. Portfolio of data, automation, AI review and systems projects.",
    firstName: "Abdullah",
    lastName: "Metlo",
    images: [{ url: "/profile.webp", width: 640, height: 853, alt: "Abdullah Metlo", type: "image/webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullah Metlo | Data, Operations & Systems Analyst",
    description:
      "London-based Data, Operations & Systems Analyst and Swansea Computer Science graduate. Portfolio of data, automation, AI review and systems projects.",
    images: [{ url: "/profile.webp", alt: "Abdullah Metlo" }],
  },
  keywords: [
    "Abdullah Metlo",
    "Data Analyst London",
    "Operations Analyst London",
    "Systems Analyst London",
    "Swansea Computer Science graduate",
    "SQL",
    "Python",
    "Power BI",
    "workflow automation",
    "AI output evaluation",
  ],
  other: {
    "geo.region": "GB-LND",
    "geo.placename": "London",
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 96x96 192x192 256x256", type: "image/x-icon" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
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
      lang="en-GB"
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
      <body className="min-h-svh bg-[#f8fafc] dark:bg-[#05070c] text-slate-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-[#0072b1] selection:text-white transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

