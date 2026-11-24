import type { Metadata } from "next";
import type { ReactNode } from "react";

// P6: the legacy page stays live but unlisted. `page.tsx` is a client
// component and can't export metadata, so the noindex lives here.
// Never add a robots.txt Disallow: crawlers would never see this tag.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function PresentationDesignLayout({ children }: { children: ReactNode }) {
  return children;
}
