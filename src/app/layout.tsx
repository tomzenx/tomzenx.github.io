import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/custom-cursor";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Tommy Truong — Portfolio",
  description:
    "Enterprise discipline. Startup speed. Product designer helping founders and venture-backed teams turn complex ideas into experiences people remember.",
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
      </body>
    </html>
  );
}
