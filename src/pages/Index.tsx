import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CurrentFocus from "@/components/CurrentFocus";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <CurrentFocus />
      <Projects />
      <Experience />
      <Skills />
      <Achievements />
      <Contact />
    </div>
  );
};

export default Index;
