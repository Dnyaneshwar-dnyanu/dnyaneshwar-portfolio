import { ArrowUpRight, Plus } from "lucide-react";
import { certifications } from "../data/EducationAndCertification";

export default function Achievements() {
  return (
    <section id="achievements" className="block-section awards" aria-labelledby="achievements-title">
      <div className="wrap">
        <h2 className="eyebrow meta" id="achievements-title">Achievements & certificates</h2>
        <div className="award-list">
          {certifications.map(item => item.image ? (
            <details key={item.title} name="awards">
              <summary>{item.title}<span className="meta">{item.result}</span><Plus /></summary>
              <div className="credential">
                <img loading="lazy" src={item.image} alt={item.title + " certificate"} />
                <div>
                  <p>{item.description}</p>
                  <a href={item.link} className="text-link" target="_blank" rel="noopener noreferrer">
                    View certificate <ArrowUpRight />
                  </a>
                </div>
              </div>
            </details>
          ) : (
            <p key={item.title}>{item.title}<span className="meta">{item.result}</span></p>
          ))}
        </div>
      </div>
    </section>
  );
}
