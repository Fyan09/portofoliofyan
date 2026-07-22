export type SectionId =
  | "home"
  | "about"
  | "experience"
  | "skills"
  | "projects"
  | "certificates"
  | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  tags: string[];
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  video?: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  year: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  credentialUrl?: string;
}

export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: string;
}
