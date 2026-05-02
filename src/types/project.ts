import type { ComponentType } from 'react';

export interface ProjectFrontmatter {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  summary: string;
  tags?: string[];
  coverImage?: string;
  featured?: boolean;
}

export interface ProjectEntry extends ProjectFrontmatter {
  Content: ComponentType<Record<string, unknown>>;
}

export interface MediaItem {
  src: string;
  alt: string;
  caption?: string;
}

