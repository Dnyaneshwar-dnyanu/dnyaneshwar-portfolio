import { useLayoutEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, X } from "lucide-react";
import ProjectCard, { ProjectLinks, TechList } from "../components/ProjectCard";
import { archive, featured } from "../data/ProjectList";
import "./Projects.css";

function Presentation({ project, dismiss }) {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} className="presentation" data-lenis-prevent aria-labelledby="case-title"
      onCancel={dismiss} onClick={event => { if (event.target === dialog.current) dismiss(); }}>
      <div>
        <header>
          <p className="meta accent">{project.category}</p>
          <button aria-label="Close project" onClick={dismiss}><X /></button>
        </header>
        <h3 id="case-title">{project.title}</h3>
        <img src={project.image} alt={project.alt} />
        <p>{project.description}</p>
        <TechList tech={project.tech} />
        {project.details?.map(([heading, text]) => (
          <section key={heading}><h4>{heading}</h4><p>{text}</p></section>
        ))}
        <ProjectLinks project={project} />
      </div>
    </dialog>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState(null);
  return (
    <section className="block-section projects" id="projects" aria-labelledby="works-heading">
      <div className="wrap">
        <div className="work-title">
          <p className="meta eyebrow">Selected works</p>
          <h2 className="display" id="works-heading">
            I build things<br/>that solve<br/>real problems<span className="accent">.</span>
          </h2>
          <ArrowDownRight strokeWidth={1.1} aria-hidden="true"/>
        </div>
        {featured.map((project, index) => (
          <ProjectCard key={project.title} project={project} number={index + 1} open={() => setSelected(project)} />
        ))}
        <div className="archive">
          <h3 className="meta eyebrow">More projects</h3>
          {archive.map(project => (
            <button key={project.title} onClick={() => setSelected(project)} aria-haspopup="dialog" data-cursor="Open">
              {project.title}<span className="meta">{project.category}</span><ArrowUpRight />
            </button>
          ))}
        </div>
      </div>
      {selected && <Presentation project={selected} dismiss={() => setSelected(null)} />}
    </section>
  );
}
