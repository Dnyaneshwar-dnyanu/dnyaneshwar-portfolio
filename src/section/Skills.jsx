import { skillGroups } from "../data/SkillSet";
import "./Capabilities.css";

export default function Skills() {
  return (
    <section className="block-section stack" id="skills" aria-labelledby="stack-title">
      <div className="wrap">
        <p className="meta eyebrow">Technical stack</p>
        <h2 className="display" id="stack-title">Tools of the trade<span className="accent">.</span></h2>
        <dl>
          {skillGroups.map(([group, skills], index) => (
            <div key={group} className="stack-row">
              <dt className="meta"><span aria-hidden="true">0{index + 1}</span>{group}</dt>
              <dd>{skills.map(skill => <span key={skill}>{skill}</span>)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
