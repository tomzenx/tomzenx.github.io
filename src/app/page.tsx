import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Intro } from "@/components/home/intro";
import { WorkIndex } from "@/components/home/work-index";
import { AboutMe } from "@/components/home/about-me";
import { Testimonials } from "@/components/home/testimonials";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content" className="flex-1">
        <Intro />
        <WorkIndex />
        <AboutMe />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
