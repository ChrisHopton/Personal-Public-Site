import { PageIntro } from '../components/PageIntro';
import { ResumeSnapshot } from '../components/ResumeSnapshot';
import { resumeData, resumePdfUrl } from '../content/site';

export function ResumePage() {
  return (
    <div className="page-stack">
      <PageIntro
        eyebrow=""
        title="Resume"
        description={
          <p>
          </p>
        }
        actions={
          <>
            <a className="button button-primary" href={resumePdfUrl} target="_blank" rel="noreferrer">
              Open PDF
            </a>
            <a className="button button-secondary" href={resumePdfUrl} download>
              Download PDF
            </a>
          </>
        }
      />

      <section className="panel">
        <div className="pdf-embed-topline">
          <span className="eyebrow">Resume PDF</span>
          <span>{resumeData.name}</span>
        </div>
        <object
          data={resumePdfUrl}
          type="application/pdf"
          aria-label={`${resumeData.name} resume`}
          className="pdf-frame resume-frame"
        >
          <p>
            Inline PDF rendering is unavailable here.{' '}
            <a href={resumePdfUrl} target="_blank" rel="noreferrer">
              Open the resume PDF
            </a>
            .
          </p>
        </object>
      </section>

      <ResumeSnapshot />
    </div>
  );
}
