import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { SITE_CONTENT } from "@/data/content";
import { assetUrl } from "@/lib/assets";
import { LenisProvider } from "@/lib/lenis";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";
import { IntroLoader } from "@/components/IntroLoader";
import { TopBar } from "@/components/TopBar";
import { PresentationMode } from "@/components/PresentationMode";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_ORIGIN = "https://abidguliyev01.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_ORIGIN}/dector-web/`),
  title: `${SITE_CONTENT.brand.name} — ${SITE_CONTENT.brand.platform}`,
  description: SITE_CONTENT.brand.description,
  referrer: "strict-origin-when-cross-origin",
  icons: {
    icon: [
      { url: assetUrl("/favicon.ico"), sizes: "32x32" },
      { url: assetUrl("/logo.svg"), type: "image/svg+xml" },
    ],
    apple: [
      {
        url: assetUrl("/apple-touch-icon.png"),
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    title: `${SITE_CONTENT.brand.name} — ${SITE_CONTENT.brand.platform}`,
    description: SITE_CONTENT.brand.description,
    url: `${SITE_ORIGIN}/dector-web/`,
    type: "website",
    images: [
      {
        url: assetUrl("/og-image.png"),
        width: 1200,
        height: 630,
        alt: `${SITE_CONTENT.brand.name} — ${SITE_CONTENT.brand.platform}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONTENT.brand.name} — ${SITE_CONTENT.brand.platform}`,
    description: SITE_CONTENT.brand.description,
    images: [assetUrl("/og-image.png")],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const CSP_CONTENT = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} dark`}
    >
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP_CONTENT} />
      </head>
      <body className="bg-black text-white antialiased selection:bg-[#FF2D2D] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:border focus:border-white focus:bg-black focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-white"
        >
          Skip to main content
        </a>

        <LenisProvider>
          <ScrollProgress />
          <CustomCursor />
          <IntroLoader />
          <PresentationMode />
          <TopBar />
          <main id="main-content" className="pt-16">
            {children}
          </main>
        </LenisProvider>
      </body>
    </html>
  );
}
