import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Services from "@/components/Services";
import CareerGoals from "@/components/CareerGoals";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

/**
 * Xubayer.Here — portfolio.
 * Section order: hero, projects carousel, about, skills, education,
 * how can I help, career goals, contact, footer.
 */
export default function Home() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[1024px] border-x border-line bg-column">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Education />
        <Services />
        <CareerGoals />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
