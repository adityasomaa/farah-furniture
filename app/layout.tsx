import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

import { AnalyticsGate } from "@/components/site/analytics-gate";
import { CookieConsent } from "@/components/site/cookie-consent";
import { FloatingContact } from "@/components/site/floating-contact";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { TransitionProvider } from "@/components/site/transition-provider";
import { services, site, social } from "@/lib/site";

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

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://farah-furniture.vercel.app"),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Farah Interior Design & Furniture is a four-person interior and furniture studio in Jakarta. Interiors, architecture, custom joinery, and site supervision across Indonesia.",
  keywords: [
    "interior design Jakarta",
    "architectural designer Indonesia",
    "desain interior Jakarta",
    "jasa arsitek Jakarta",
    "home decor",
    "custom joinery",
    "japandi interior",
  ],
  authors: [{ name: site.founder }],
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.tagline}`,
    description:
      "Interiors, architecture, custom joinery, and site supervision. Jakarta, and on site across Indonesia.",
    siteName: site.name,
    locale: "en_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description:
      "Interior and architectural design studio. Jakarta, Indonesia.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f5f1ea",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  // Never block zoom.
  maximumScale: 5,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="flex min-h-[100dvh] flex-col bg-bone">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "InteriorDesign",
              name: site.name,
              description:
                "Interior and architectural design studio in Jakarta, Indonesia.",
              url: "https://farah-furniture.vercel.app",
              telephone: site.phoneHref,
              email: site.email,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Jakarta Selatan",
                addressRegion: "DKI Jakarta",
                addressCountry: "ID",
              },
              areaServed: ["Jakarta", "Bandung", "Yogyakarta", "Bali"],
              foundingDate: String(site.founded),
              knowsLanguage: ["id", "en"],
              sameAs: social.map((s) => s.href),
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Services",
                itemListElement: services.map((s) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: s.title,
                    description: s.summary,
                  },
                })),
              },
            }),
          }}
        />
        <TransitionProvider>
          <SmoothScroll />

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-bone"
          >
            Skip to content
          </a>

          <Header />

          <main id="main" className="flex-1">
            {children}
          </main>

          <Footer />

          <FloatingContact />
          <CookieConsent />
          <AnalyticsGate />
        </TransitionProvider>
      </body>
    </html>
  );
}
