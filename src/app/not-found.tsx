import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/ui/page-hero";
import { TextLink } from "@/components/ui/text-link";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content" className="flex-1 pb-quiet-section">
        <PageHero
          title="This page wandered off."
          lede="This link moved or never existed. Let’s get you back to the work."
        >
          <TextLink href="/" variant="standalone" chevron className="text-quiet-body-lg">
            Back to home
          </TextLink>
        </PageHero>
      </main>
      <Footer />
    </>
  );
}
