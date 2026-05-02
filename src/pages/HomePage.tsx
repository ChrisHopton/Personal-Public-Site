import { Link } from 'react-router-dom';

import { PageIntro } from '../components/PageIntro';
import { ProjectCard } from '../components/ProjectCard';
import { aboutParagraphs, heroHighlights, resumeData, siteMeta } from '../content/site';
import { featuredProjects } from '../lib/projects';

export function HomePage() {
  return (
    <div className="page-stack home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Automation Engineer</span>
          <h1>
            {siteMeta.title}
            <span>{resumeData.headline}</span>
          </h1>
          <p className="hero-summary">{resumeData.summary}</p>

          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">
              View projects
            </Link>
            <Link className="button button-secondary" to="/resume">
              Open resume
            </Link>
          </div>
        </div>

        <div className="hero-aside panel">
          <span className="eyebrow">Current focus</span>
          <ul className="detail-list">
            {heroHighlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <div className="hero-meta">
            <div>
              <span className="meta-label">Based in: </span>
              <strong>{siteMeta.location}</strong>
            </div>
            <div>
              <span className="meta-label">Reach me at: </span>
              <strong>{resumeData.contact.email}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="panel section-stack home-about-panel">
        <PageIntro
          eyebrow="About"
          title="About Me"
          description={
            <>
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </>
          }
        />

        <div className="resume-grid">
          <article className="panel subtle-panel">
            <span className="eyebrow">Education</span>
            {resumeData.education.map((entry) => (
              <section key={entry.school} className="stack-list-block">
                <h3>{entry.school}</h3>
                <p>{entry.degree}</p>
                {entry.secondaryDegree ? <p>{entry.secondaryDegree}</p> : null}
                <span>{entry.dateLabel}</span>
              </section>
            ))}
          </article>

          <article className="panel subtle-panel">
            <span className="eyebrow">Certifications</span>
            <div className="stack-list">
              {resumeData.certifications.map((entry) => (
                <section key={entry.title}>
                  <h3>{entry.title}</h3>
                  <span>{entry.dateLabel}</span>
                </section>
              ))}
            </div>
          </article>
        </div>

        <article className="panel subtle-panel">
          <span className="eyebrow">Core stack</span>
          <div className="skills-grid">
            {resumeData.skills.slice(0, 4).map((group) => (
              <section key={group.label} className="skill-group">
                <h3>{group.label}</h3>
                <p>{group.items.join(' • ')}</p>
              </section>
            ))}
          </div>
        </article>
      </section>

      <section className="section-stack home-featured-section">
        <PageIntro
          eyebrow="Featured work"
          title="Two recent projects at a glance."
          description={
            <p>
              These cards are driven by project metadata, so the home page will naturally
              surface the latest work as you add more projects over time.
            </p>
          }
        />

        <div className="card-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
