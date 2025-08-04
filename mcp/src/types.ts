export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  topics: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  startDate: string;
  endDate?: string;
}

export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  description: string;
  technologies?: string[];
}

export interface Skill {
  name: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  yearsOfExperience?: number;
}

export interface PersonalInfo {
  name: string;
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  location?: string;
  summary?: string;
}

export interface ProjectSummary {
  projectName: string;
  summary: string;
  keyFeatures: string[];
  technologies: string[];
}

export interface CodeSnippet {
  projectName: string;
  topic: string;
  snippet: string;
  language: string;
  description: string;
}

export interface RecruiterQuestion {
  question: string;
  context: string;
  recruiterName?: string;
}

export interface CVDownload {
  url: string;
  filename: string;
  expiresAt?: string;
} 