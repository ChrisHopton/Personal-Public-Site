import { useState } from 'react';
import type { MDXComponents } from 'mdx/types';
import type { ReactNode } from 'react';

import type { MediaItem } from '../types/project';

interface ProjectSectionProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

interface CalloutProps {
  children: ReactNode;
  tone?: 'default' | 'accent';
}

interface PdfEmbedProps {
  src: string;
  title: string;
  minHeight?: number;
}

interface MediaGalleryProps {
  items: MediaItem[];
}

interface ImageCarouselProps {
  items: MediaItem[];
}

function ProjectSection({ title, subtitle, children }: ProjectSectionProps) {
  return (
    <section className="project-section">
      <header className="project-section-header">
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
      </header>
      <div className="project-section-body">{children}</div>
    </section>
  );
}

function Callout({ children, tone = 'default' }: CalloutProps) {
  return <aside className={`callout callout-${tone}`}>{children}</aside>;
}

function PdfEmbed({ src, title, minHeight = 480 }: PdfEmbedProps) {
  return (
    <div className="pdf-embed">
      <div className="pdf-embed-topline">
        <span className="eyebrow">Embedded PDF</span>
        <a href={src} target="_blank" rel="noreferrer">
          Open in new tab
        </a>
      </div>
      <object
        data={src}
        type="application/pdf"
        aria-label={title}
        className="pdf-frame"
        style={{ minHeight }}
      >
        <p>
          This browser could not render the PDF inline.{' '}
          <a href={src} target="_blank" rel="noreferrer">
            Open {title}
          </a>
          .
        </p>
      </object>
    </div>
  );
}

function MediaGallery({ items }: MediaGalleryProps) {
  if (!items.length) {
    return null;
  }

  return (
    <div className="media-gallery">
      {items.map((item) => (
        <figure key={item.src} className="media-card">
          <img src={item.src} alt={item.alt} loading="lazy" />
          {item.caption ? <figcaption>{item.caption}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}

function ImageCarousel({ items }: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) {
    return null;
  }

  const activeItem = items[activeIndex];

  return (
    <section className="image-carousel">
      <figure className="carousel-stage">
        <img src={activeItem.src} alt={activeItem.alt} loading="lazy" />
        {activeItem.caption ? <figcaption>{activeItem.caption}</figcaption> : null}
      </figure>

      {items.length > 1 ? (
        <div className="carousel-controls">
          <button
            type="button"
            onClick={() =>
              setActiveIndex((current) => (current === 0 ? items.length - 1 : current - 1))
            }
          >
            Previous
          </button>
          <span>
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={() =>
              setActiveIndex((current) => (current === items.length - 1 ? 0 : current + 1))
            }
          >
            Next
          </button>
        </div>
      ) : null}

      {items.length > 1 ? (
        <div className="carousel-thumbs" aria-label="Carousel thumbnails">
          {items.map((item, index) => (
            <button
              key={item.src}
              type="button"
              className={index === activeIndex ? 'thumb-active' : ''}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
            >
              <img src={item.src} alt="" aria-hidden="true" />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export const mdxComponents: MDXComponents = {
  ProjectSection,
  Callout,
  PdfEmbed,
  MediaGallery,
  ImageCarousel,
};
