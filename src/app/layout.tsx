import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/custom-cursor";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  preload: true,
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tommytruong.design";

const description =
  "Enterprise discipline. Startup speed. Product designer helping founders and venture-backed teams turn complex ideas into experiences people remember.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tommy Truong — Portfolio",
    template: "%s",
  },
  description,
  applicationName: "Tommy Truong — Portfolio",
  authors: [{ name: "Tommy Truong" }],
  creator: "Tommy Truong",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Tommy Truong",
    title: "Tommy Truong — Portfolio",
    description,
    images: [
      {
        url: "/assets/cs-hiring-overview/ui-preview.webp",
        width: 1200,
        height: 630,
        alt: "Tommy Truong — selected work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tommy Truong — Portfolio",
    description,
    images: ["/assets/cs-hiring-overview/ui-preview.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tommy Truong",
  jobTitle: "Product Designer",
  url: siteUrl,
  sameAs: ["https://linkedin.com/in/tomzenx"],
  worksFor: { "@type": "Organization", name: "Cisco" },
  description,
  knowsAbout: [
    "Product Design",
    "Design Systems",
    "Data Interfaces",
    "Investor Materials",
    "User Research",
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
      className={`${playfair.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-cream text-dark font-sans">
        <a
          href="#main-content"
          className="skip-link fixed -top-24 left-4 z-[9999] bg-gold text-dark px-4 py-2 text-xs font-semibold no-underline transition-[top] duration-200 focus:top-4"
        >
          Skip to main content
        </a>
        <CustomCursor />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
