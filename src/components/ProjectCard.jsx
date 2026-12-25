import { ArrowUpRight, ArrowRight } from "lucide-react";

export function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      <a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer"
        aria-label={"GitHub repository for " + project.title}>GitHub <ArrowUpRight /></a>
      {project.live && <a className="text-link" href={project.live} target="_blank" rel="noopener noreferrer"
        aria-label={"Live demo of " + project.title}>Live demo <ArrowUpRight /></a>}
    </div>
  );
}

export function TechList({ tech }) {
  return <ul className="technology meta">{tech.map(item => <li key={item}>{item}</li>)}</ul>;
}

export default function ProjectCard({ project, number, open }) {
  return (
    <article className="feature">
      <button className={"cover " + project.theme} data-cursor="View" onClick={open}
        aria-label={"View " + project.title + " case study"} aria-haspopup="dialog">
        <span className="cover-art">
          <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
        </span>
        <ArrowUpRight className="cover-arrow" />
      </button>
      <div className="project-copy">
        <div className="meta project-label">
          <span className="project-index"><span>0{number}</span></span>{project.category}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <TechList tech={project.tech} />
        <button className="pill" aria-haspopup="dialog" onClick={open}>Case study <ArrowRight /></button>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
