import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { About, Contact, Footer, Hero, Process, Projects, Services } from "@/components/sections";

export default function Home() {
  return <>
    <Navbar />
    <ScrollProgress />
    <main>
      <Hero />
      <Services />
      <Projects />
      <About />
      <Process />
      <Contact />
    </main>
    <Footer />
  </>;
}
