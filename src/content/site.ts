import type { ResumeData } from '../types/resume';
import resumeDataSource from './resume-data.json';

export const resumeData = resumeDataSource as ResumeData;

export const aboutParagraphs = [
  'I enjoy learning new approaches to problems. My experince has included seeing problems from a software and electrical standpoint, allowing me to take both sides into consideration when solving problems.',
  'I push and test new skills by working on personal projects that capture my interest, ranging from electrical design to embedded software. Two of my most recent projects are highlighted below. I am also pursuing my masters in ECE as I continue working full time.'
];

export const heroHighlights = [
  'Embedded + full stack engineering',
  'Python, C#, React, SQL, Docker',
  'Hardware test automation and controls',
];

export const resumePdfUrl = '/assets/resume/mathew-chris-hopton-resume.pdf';

export const siteMeta = {
  title: 'Chris Hopton',
  role: 'Software Engineer',
  location: 'Oklahoma City, OK / Tulsa, OK',
};

