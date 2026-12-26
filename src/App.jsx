import { useLayoutEffect } from "react";
import Motion from "./components/Motion";
import Navbar from "./components/Navbar";
import Hero from "./section/Hero";
import About from "./section/About";
import Skills from "./section/Skills";
import Projects from "./section/ProjectShowcase";
import Education from "./section/Education";
import Achievements from "./section/Achievements";
import Contact from "./section/Contact";
import Footer from "./components/Footer";

export default function App() {
  useLayoutEffect(() => {
    // The browser may try to resolve a fragment before React mounts its target.
    const { hash } = window.location;
    const target = document.getElementById(hash.slice(1));
    if (!target || window.scrollY !== 0) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled && location.hash === hash && window.scrollY === 0) {
        target.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <a className="skip pill primary" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Education />
        <About />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
