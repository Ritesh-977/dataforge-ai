import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DataForge AI — Intelligent Data Automation Platform",
  description:
    "Transform your data workflows with AI-powered automation. Build intelligent pipelines, connect 200+ data sources, and scale from 10 to 10 billion records with zero manual intervention.",
  keywords: [
    "data automation",
    "AI pipelines",
    "ETL",
    "data integration",
    "machine learning",
    "data quality",
    "data transformation",
    "enterprise automation",
  ],
  authors: [{ name: "DataForge AI" }],
  creator: "DataForge AI",
  publisher: "DataForge AI",
  openGraph: {
    title: "DataForge AI — Intelligent Data Automation Platform",
    description:
      "Transform your data workflows with AI-powered automation. Build, monitor, and scale intelligent data pipelines.",
    type: "website",
    siteName: "DataForge AI",
    locale: "en_US",
    url: "https://dataforge.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "DataForge AI — Intelligent Data Automation",
    description:
      "AI-powered data automation platform for modern teams.",
    creator: "@dataforgeai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://dataforge.ai",
  },
};

// ─── JSON-LD Structured Data ─────────────────────────────────────────
// Provides rich search engine context for Organization + SoftwareApplication
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "DataForge AI",
      url: "https://dataforge.ai",
      logo: "https://dataforge.ai/logo.png",
      description:
        "AI-powered data automation platform for modern teams.",
      sameAs: [
        "https://twitter.com/dataforgeai",
        "https://github.com/dataforgeai",
        "https://linkedin.com/company/dataforgeai",
      ],
    },
    {
      "@type": "SoftwareApplication",
      name: "DataForge AI",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Transform your data workflows with AI-powered automation. Build intelligent pipelines and scale with zero manual intervention.",
      offers: [
        {
          "@type": "Offer",
          name: "Starter",
          price: "29",
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Pro",
          price: "79",
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Enterprise",
          price: "199",
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "500",
        bestRating: "5",
      },
    },
    {
      "@type": "WebPage",
      name: "DataForge AI — Intelligent Data Automation Platform",
      description:
        "Transform your data workflows with AI-powered automation.",
      url: "https://dataforge.ai",
      mainEntity: {
        "@type": "SoftwareApplication",
        name: "DataForge AI",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is DataForge AI?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "DataForge AI is an intelligent data automation platform that helps you build, monitor, and scale data pipelines with AI-powered transformations.",
          },
        },
        {
          "@type": "Question",
          name: "How much does DataForge AI cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "DataForge AI offers three plans: Starter at $29/month, Pro at $79/month, and Enterprise at $199/month. Annual billing saves 20%.",
          },
        },
        {
          "@type": "Question",
          name: "Does DataForge AI offer a free trial?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, DataForge AI offers a free trial for both the Starter and Pro plans. No credit card required.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* JSON-LD Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Skip navigation link for accessibility */}
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
