import { ArrowDown, ArrowDownRight, Download, Globe } from "lucide-react";
import HeroScene from "../components/HeroScene";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="wrap hero-inner">
        <div className="hero-info meta">
          <p><i /> Software engineer <span>·</span> Bengaluru, India</p>
          <p><Globe size={17} strokeWidth={1.5} /> Building digital experiences</p>
        </div>
        <div className="hero-body">
          <div className="hero-copy">
            <p className="greeting">Hello, world. I'm</p>
            <h1 className="display hero-name" aria-label="Dnyaneshwar Bhajantri">
              <span><span>Dnyaneshwar</span></span>{" "}
              <span><span>Bhajantri<b className="accent">.</b></span></span>
            </h1>
            <p className="intro">I'm a software engineer passionate about building practical, scalable applications and exploring the intersection of software engineering and AI.</p>
            <div className="hero-actions">
              <a className="pill primary" href="#projects">Explore my work <ArrowDownRight /></a>
              <a className="pill" href="/resume.pdf" download="Dnyaneshwar-Bhajantri-Resume.pdf">Download resume <Download /></a>
            </div>
          </div>
          <HeroScene />
        </div>
        <div className="hero-foot meta">
          <a href="#projects"><span><ArrowDown size={16} /></span> Scroll to explore</a>
          <div className="signature">
            <svg width="38" height="38" viewBox="-20 -20 40 40" fill="none" aria-hidden="true">
              {Array.from({length: 6}, (_, i) => <path key={i} transform={"rotate(" + (30 * i) + ")"} d="M0 -20V20" stroke="currentColor" strokeWidth="4"/>)}
            </svg>
            <p>I build digital<br/>experiences.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
