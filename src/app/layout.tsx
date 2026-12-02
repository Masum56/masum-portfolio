import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion-primitives";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Preloader } from "@/components/preloader";
import { BackToTop } from "@/components/back-to-top";
import { personalBrand, siteConfig, socialLinks } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090B12" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.pageTitle,
    template: "%s | Masum",
  },
  description: siteConfig.metaDescription,
  keywords: [
    "Md. Moshiur Rahaman Masum",
    "Masum",
    "Digital Marketer",
    "Creative Designer",
    "SEO",
    "Graphic Design",
    "Prompt Engineering",
    "Rajshahi Bangladesh",
    "Portfolio",
  ],
  authors: [{ name: personalBrand.fullName }],
  creator: personalBrand.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "MASUM.",
    title: siteConfig.pageTitle,
    description: siteConfig.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.pageTitle,
    description: siteConfig.metaDescription,
  },
  verification: siteConfig.googleVerification
    ? { google: siteConfig.googleVerification }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = socialLinks
    .map((s) => s.url)
    .filter((url): url is string => Boolean(url && url.trim().length > 0));

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalBrand.fullName,
    alternateName: personalBrand.shortName,
    description: personalBrand.professionalDescription,
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}${personalBrand.profileImage.src}`,
    email: `mailto:${personalBrand.email}`,
    telephone: personalBrand.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rajshahi",
      addressCountry: "BD",
    },
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Rajshahi Polytechnic Institute",
      },
      {
        "@type": "EducationalOrganization",
        name: "Hamidpur Nawdapara Pilot High School",
      },
    ],
    knowsAbout: [
      "Digital Marketing",
      "SEO",
      "Graphic Design",
      "Prompt Engineering",
      "Microsoft Excel",
      "Microsoft Office",
      "Electronics Engineering",
      "Blockchain Technology",
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-accent selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MotionProvider>
            <Preloader />
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <BackToTop />
          </MotionProvider>
        </ThemeProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        {siteConfig.enableVercelAnalytics ? <Analytics /> : null}

        {siteConfig.gaMeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${siteConfig.gaMeasurementId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
