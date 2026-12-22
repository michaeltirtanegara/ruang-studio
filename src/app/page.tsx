import { Navbar } from "@/components/navbar";
import { ContactFab } from "@/components/contact-fab";
import { ScrollProgress } from "@/components/scroll-progress";
import { About, Contact, Footer, Hero, Process, Projects, Services } from "@/components/sections";

export default function Home() {
  return <>
    <Navbar />
    <ScrollProgress />
    <ContactFab />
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
