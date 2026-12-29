import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { contact, disciplines } from "@/lib/data";

// Legacy: only the frozen routes set Playfair (/presentation-design, the
// tabled Flux case study, cards.tsx, next-case-study.tsx). 400 italic + 700.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

// Fallback in `--font-quiet` after the Apple system faces. 400/600 = Quiet;
// 500 = `font-medium` in the frozen cards.tsx / presentation-design.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: true,
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tommytruong.design";

const title = "Tommy Truong — Product Designer";

const description =
  "Product designer, currently at Cisco Systems. I lead design of People Central, bringing Cisco’s fragmented HR experience into one portal for every employee.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s",
  },
  description,
  applicationName: title,
  authors: [{ name: "Tommy Truong" }],
  creator: "Tommy Truong",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Tommy Truong",
    title,
    description,
    images: [
      {
        url: "/assets/cs-hiring-overview/hub-sketch.webp",
        width: 1920,
        height: 1080,
        alt: "Tommy Truong — selected work. A wireframe of an onboarding hub with cards for recruiters, hiring managers, and interviewers.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/cs-hiring-overview/hub-sketch.webp"],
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
  sameAs: [contact.linkedin],
  worksFor: { "@type": "Organization", name: "Cisco" },
  description,
  // Mirrors the visible /about Disciplines (hidden ones excluded; P4).
  knowsAbout: disciplines.filter((d) => !d.hidden).map((d) => d.name),
};

// Mirrors `quiet-canvas`; the only raw hex allowed in TS (metadata can't read CSS vars).
export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* Without JS, Reveal content would stay at its SSR opacity: 0. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      {/* flex-col + <main className="flex-1"> (404, home) pins the footer to the
          bottom edge on short pages. */}
      <body className="flex min-h-screen flex-col overflow-x-clip bg-quiet-canvas font-quiet text-quiet-ink antialiased">
        <a
          href="#main-content"
          className="fixed -top-24 left-4 z-60 rounded-quiet-full bg-quiet-accent px-4 py-2 text-quiet-caption font-semibold text-quiet-ink-inverse focus:top-4"
        >
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
