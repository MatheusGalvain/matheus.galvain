import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { HowIWork } from "@/components/HowIWork";
import { Career } from "@/components/Career";
import { Projects } from "@/components/Projects";
import { Tools } from "@/components/Tools";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <HowIWork />
        <Career />
        <Projects />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
