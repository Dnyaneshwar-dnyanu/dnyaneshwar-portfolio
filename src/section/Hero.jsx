import { useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowDownRight, Download, Globe } from "lucide-react";
import gsap from "gsap";
import HeroScene from "../components/HeroScene";
import "./Hero.css";

export default function Hero() {
  const hero = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (window.scrollY > window.innerHeight) return;
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-info, .greeting", { y: 12, opacity: 0, duration: .55 })
        .from(".hero-name > span > span", { yPercent: 108, stagger: .11, duration: .86 }, .08)
        .from(".sculpture", { scale: .85, rotation: -12, opacity: 0, duration: 1.2 }, .06)
        .from(".intro, .hero-actions, .hero-foot", { opacity: 0, y: 18, stagger: .08, duration: .6 }, .44);
    }, hero);
    return () => media.revert();
  }, []);

  return (
    <section id="hero" ref={hero} className="hero">
      <div className="wrap hero-inner">
        <div className="hero-info meta">
          <p><i /> Software engineer <span>·</span> Bengaluru, India</p>
          <p><Globe size={17} strokeWidth={1.5} /> Building digital experiences</p>
        </div>
        <div className="hero-body">
          <div className="hero-copy">
            <p className="greeting">Hello, world. I'm</p>
            <h1 className="display hero-name">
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
