export interface ContactInfo {
  phone: string;
  email: string;
  linkedin: string;
  linkedinLabel: string;
  locations: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface EducationEntry {
  school: string;
  degree: string;
  secondaryDegree?: string;
  dateLabel: string;
}

export interface CertificationEntry {
  title: string;
  dateLabel: string;
}

export interface ExperienceEntry {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface ResumeData {
  name: string;
  shortName: string;
  headline: string;
  summary: string;
  contact: ContactInfo;
  skills: SkillGroup[];
  education: EducationEntry[];
  certifications: CertificationEntry[];
  experience: ExperienceEntry[];
}

