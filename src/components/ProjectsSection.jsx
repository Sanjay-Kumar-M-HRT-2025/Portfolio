import { Plus } from 'lucide-react';
import { OTHER_PROJECTS } from '../data/siteContent';
import { ProjectIcon } from './drawings';

export default function ProjectsSection() {
  return (
    <section id="projects" className="section shell">
      <h2>Before that</h2>
      <div className="projects">
        {OTHER_PROJECTS.map((project) => (
          <details key={project.name}>
            <summary>
              <ProjectIcon name={project.icon} />
              <h3>{project.name}</h3>
              <span className="project-meta">
                {project.kind}, {project.year}
              </span>
              <Plus className="project-toggle" aria-hidden="true" />
            </summary>
            <div className="project-body">
              <p className="lead-text">{project.text}</p>
              <p className="muted">{project.stack}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
