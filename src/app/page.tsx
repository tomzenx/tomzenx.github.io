import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { Clients } from "@/components/sections/clients";
import { About } from "@/components/sections/about";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Work />
        <Clients />
        <About />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
