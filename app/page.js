import Capabilities from "./components/homepage/skills";
import ContactSection from "./components/homepage/contact";
import Experience from "./components/homepage/experience";
import HeroSection from "./components/homepage/hero-section";
import Projects from "./components/homepage/projects";
import Recommendations from "./components/homepage/recommendations";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Experience />
      <Projects />
      <Capabilities />
      <Recommendations />
      <ContactSection />
    </>
  );
}
