import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certifications, educationData } from "../data/EducationAndCertification";
import "./Background.css";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const timeline = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".progress-line", {
        scaleY: 0, ease: "none",
        scrollTrigger: { trigger: timeline.current, start: "top 75%", end: "bottom 65%", scrub: true },
      });
      for (const row of timeline.current.querySelectorAll("li")) {
        gsap.from(row, {
          y: 24, opacity: 0, duration: .65, ease: "power2.out",
          scrollTrigger: { trigger: row, start: "top 93%", once: true },
        });
      }
    }, timeline);
    return () => media.revert();
  }, []);

  return (
    <section id="education" className="block-section" aria-labelledby="journey-title">
      <div className="wrap split">
        <div>
          <p className="meta eyebrow">Experience & education</p>
          <h2 className="display" id="journey-title">The journey<br/>so far<span className="accent">.</span></h2>
        </div>
        <div ref={timeline} className="timeline">
          <div className="progress-line" aria-hidden="true" />
          <ol>
            <li>
              <p className="meta accent">Selected / Upcoming</p>
              <h3>HashedIn by Deloitte</h3>
              <p>SDE Intern</p>
            </li>
            {educationData.map(item => (
              <li key={item.institution}>
                <p className="meta">{item.year}</p>
                <h3>{item.institution}</h3>
                <p>{item.degree}</p>
                <p>{item.score}</p>
              </li>
            ))}
          </ol>
        </div>
        <h3 className="eyebrow meta">Awards & certificates</h3>
        <div>{certifications.map(item => <div key={item.title}><a className="text-link" href={item.link}>{item.title}</a></div>)}</div>
      </div>
    </section>
  );
}
