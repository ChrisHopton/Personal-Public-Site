import { Link, Navigate, useParams } from 'react-router-dom';

import { getProjectBySlug } from '../lib/projects';

export function ProjectDetailPage() {
  const { slug } = useParams();

  if (!slug) {
    return <Navigate to="/projects" replace />;
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const Content = project.Content;

  return (
    <article className="project-detail page-stack">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/projects">Projects</Link>
        <span>/</span>
        <span>{project.title}</span>
      </nav>

      <header className="project-hero panel">
        <span className="eyebrow">Project detail</span>
        <div className="project-hero-heading">
          <div>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
          </div>
          <span className="project-date-chip">{project.dateLabel}</span>
        </div>

        {project.tags?.length ? (
          <ul className="tag-list">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </header>

      <section className="project-body panel">
        <Content />
      </section>
    </article>
  );
}

