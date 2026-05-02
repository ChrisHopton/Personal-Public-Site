import { resumeData } from '../content/site';

export function ResumeSnapshot() {
  return (
    <section className="resume-snapshot">
      <div className="resume-grid">
        <article className="panel">
          <span className="eyebrow">Summary</span>
          <p>{resumeData.summary}</p>
        </article>

        <article className="panel">
          <span className="eyebrow">Contact</span>
          <ul className="detail-list">
            <li>
              <a href={`mailto:${resumeData.contact.email}`}>{resumeData.contact.email}</a>
            </li>
            <li>
              <a href={resumeData.contact.linkedin} target="_blank" rel="noreferrer">
                {resumeData.contact.linkedinLabel}
              </a>
            </li>
            <li>{resumeData.contact.phone}</li>
            {resumeData.contact.locations.map((location) => (
              <li key={location}>{location}</li>
            ))}
          </ul>
        </article>
      </div>

      <section className="panel-stack">
        <article className="panel">
          <span className="eyebrow">Skills</span>
          <div className="skills-grid">
            {resumeData.skills.map((group) => (
              <section key={group.label} className="skill-group">
                <h3>{group.label}</h3>
                <p>{group.items.join(' • ')}</p>
              </section>
            ))}
          </div>
        </article>

        <article className="panel">
          <span className="eyebrow">Experience</span>
          <div className="timeline">
            {resumeData.experience.map((role) => (
              <section key={`${role.company}-${role.title}`} className="timeline-item">
                <div className="timeline-heading">
                  <div>
                    <h3>{role.title}</h3>
                    <p>
                      {role.company} • {role.location}
                    </p>
                  </div>
                  <span>{role.period}</span>
                </div>
                <ul>
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </article>

        <div className="resume-grid">
          <article className="panel">
            <span className="eyebrow">Education</span>
            <div className="stack-list">
              {resumeData.education.map((entry) => (
                <section key={entry.school}>
                  <h3>{entry.school}</h3>
                  <p>{entry.degree}</p>
                  {entry.secondaryDegree ? <p>{entry.secondaryDegree}</p> : null}
                  <span>{entry.dateLabel}</span>
                </section>
              ))}
            </div>
          </article>

          <article className="panel">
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
      </section>
    </section>
  );
}

