import { educationData } from "../data/EducationAndCertification";
import "./Background.css";

export default function Education() {
  return (
    <section id="education" className="block-section" aria-labelledby="journey-title">
      <div className="wrap split">
        <div>
          <p className="meta eyebrow">Experience & education</p>
          <h2 className="display" id="journey-title">The journey<br/>so far<span className="accent">.</span></h2>
        </div>
        <div className="timeline">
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
      </div>
    </section>
  );
}
