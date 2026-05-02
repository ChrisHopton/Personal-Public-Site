import type { ComponentType } from 'react';

import type { ProjectEntry, ProjectFrontmatter } from '../types/project';

interface ProjectModule {
  default: ComponentType<Record<string, unknown>>;
  frontmatter: ProjectFrontmatter;
}

const projectModules = import.meta.glob<ProjectModule>('/src/content/projects/*.mdx', {
  eager: true,
});

const byNewestFirst = (left: ProjectEntry, right: ProjectEntry) =>
  new Date(right.date).getTime() - new Date(left.date).getTime();

export const allProjects: ProjectEntry[] = Object.values(projectModules)
  .map((module) => ({
    ...module.frontmatter,
    Content: module.default,
  }))
  .sort(byNewestFirst);

export const featuredProjects = allProjects.slice(0, 2);

export const getProjectBySlug = (slug: string) =>
  allProjects.find((project) => project.slug === slug);

