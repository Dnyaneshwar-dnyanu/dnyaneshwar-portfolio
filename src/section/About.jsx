import { Pause, Play } from "lucide-react";
import { useState } from "react";

function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee" data-paused={paused}>
      <div className="ribbon display">
        {[0,1,2].map(i => (
          <span key={i} aria-hidden={i !== 0}>Build · Experiment · Learn · Improve · Repeat ·&nbsp;</span>
        ))}
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play marquee" : "Pause marquee"}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="block-section about" aria-labelledby="about-title">
      <div className="wrap split">
        <figure>
          <div className="portrait">
            <img src="/profile-img.jpeg" loading="lazy" width="686" height="935" alt="Dnyaneshwar Bhajantri" />
          </div>
          <figcaption className="meta">Dnyaneshwar Bhajantri <span>Bengaluru, IN</span></figcaption>
        </figure>
        <div className="story">
          <p className="meta eyebrow">About me</p>
          <h2 id="about-title" className="display">More than<br/>just code<span className="accent">.</span></h2>
          <p>I’m Dnyaneshwar, a software engineer studying computer science at MS Ramaiah Institute of Technology in Bengaluru.</p>
          <p>I like problems I can explain to a friend. Who still owes money after a group dinner? How can a teacher compare feedback from a whole class? Those questions became an expense splitter and a peer review system.</p>
          <p>I work across the stack, from React interfaces to REST APIs and databases. Lately I’ve been exploring how to keep services independent and how to give AI answers a source people can check.</p>
        </div>
      </div>
      <Marquee />
    </section>
  );
}
