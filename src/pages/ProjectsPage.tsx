import { PageIntro } from '../components/PageIntro';
import { ProjectCard } from '../components/ProjectCard';
import { allProjects } from '../lib/projects';

export function ProjectsPage() {
  return (
    <div className="page-stack">
      <PageIntro
        eyebrow="Projects"
        title="Selected engineering and software work."
        description={
          <p>
          </p>
        }
      />

      <div className="card-grid">
        {allProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}

