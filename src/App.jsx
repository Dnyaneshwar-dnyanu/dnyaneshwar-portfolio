import Navbar from "./components/Navbar";
import Hero from "./section/Hero";
import About from "./section/About";
import Skills from "./section/Skills";
import Projects from "./section/ProjectShowcase";
import Education from "./section/Education";
import Activity from "./section/Activity";
import Contact from "./section/Contact";
import Footer from "./components/Footer";

export default function App() {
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
        <Activity />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
