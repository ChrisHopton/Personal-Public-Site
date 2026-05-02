import { Link } from 'react-router-dom';

import type { ProjectEntry } from '../types/project';

interface ProjectCardProps {
  project: ProjectEntry;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-topline">
        <span className="eyebrow">Project</span>
        <span className="project-date">{project.dateLabel}</span>
      </div>

      <h3>{project.title}</h3>
      <p>{project.summary}</p>

      {project.tags?.length ? (
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      ) : null}

      <Link className="card-link" to={`/projects/${project.slug}`}>
        View details
      </Link>
    </article>
  );
}

