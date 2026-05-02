import { PageIntro } from '../components/PageIntro';
import { resumeData } from '../content/site';

const contactCards = [
  {
    label: 'Email',
    value: resumeData.contact.email,
    href: `mailto:${resumeData.contact.email}`,
  },
  {
    label: 'LinkedIn',
    value: resumeData.contact.linkedinLabel,
    href: resumeData.contact.linkedin,
  },
  {
    label: 'Phone',
    value: resumeData.contact.phone,
    href: `tel:${resumeData.contact.phone.replace(/[^+\d]/g, '')}`,
  },
];

export function ContactPage() {
  return (
    <div className="page-stack">
      <PageIntro
        eyebrow=""
        title="Contact"
        description={
          <p>
          </p>
        }
      />

      <div className="resume-grid">
        {contactCards.map((card) => (
          <a
            key={card.label}
            className="panel contact-card"
            href={card.href}
            target={card.href.startsWith('http') ? '_blank' : undefined}
            rel={card.href.startsWith('http') ? 'noreferrer' : undefined}
          >
            <span className="eyebrow">{card.label}</span>
            <h2>{card.value}</h2>
          </a>
        ))}

        <article className="panel contact-card">
          <span className="eyebrow">Location</span>
          <h2>{resumeData.contact.locations[0]}</h2>
          <p>{resumeData.contact.locations[1]}</p>
        </article>
      </div>
    </div>
  );
}

