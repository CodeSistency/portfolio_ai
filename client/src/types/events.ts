import { ChatEvent } from './api';

// Event Types
export type EventType = 
  | 'tool_call'
  | 'tool_response' 
  | 'text_response'
  | 'error_response'
  | 'state_update'
  | 'portfolio_data'
  | 'cv_download'
  | 'code_snippet'
  | 'project_summary'
  | 'recruiter_question';

// Tool Response Types based on the Python tools
export type ToolResponseType =
  | 'get_projects_tool'
  | 'get_experience_tool'
  | 'get_skills_tool'
  | 'get_personal_info_tool'
  | 'download_cv_tool'
  | 'cv_preview_tool' // New CV preview tool
  | 'get_cv_tool' // New complete CV tool
  | 'summarize_project_tool'
  | 'show_code_snippet_tool'
  | 'ask_recruiter_question_tool'
  | 'add_project_tool'
  | 'add_experience_tool'
  | 'add_skill_tool'
  | 'update_personal_info_tool'
  | 'get_portfolio_summary_tool';

// Parsed Event Interface
export interface ParsedEvent {
  type: EventType;
  toolType?: ToolResponseType;
  data: any;
  timestamp: number;
  id: string;
  originalEvent: ChatEvent;
}

// Tool Response Data Interfaces
export interface ProjectData {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  topics: string[];
  github_url?: string;
  live_url?: string;
  image_url?: string;
  start_date: string;
  end_date?: string;
  institution?: string;
  location?: string;
}

export interface ExperienceData {
  id: string;
  company: string;
  role: string;
  description: string;
  start_date: string;
  end_date?: string;
  location?: string;
  technologies: string[];
  achievements: string[];
}

export interface SkillData {
  id: string;
  name: string;
  category: string;
  level: string;
  description: string;
  years_experience: number;
}

export interface PersonalInfoData {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
  education: string;
  languages: string[];
}

export interface CVDownloadData {
  id: string;
  download_url: string;
  filename: string;
  file_size: string;
  download_count: number;
  created_at: string;
  expires_at?: string;
}

export interface CodeSnippetData {
  id: string;
  project_name: string;
  topic: string;
  code: string;
  language: string;
  description: string;
}

export interface ProjectSummaryData {
  id: string;
  project_name: string;
  summary: string;
  key_features: string[];
  challenges: string[];
  technologies_used: string[];
}

export interface RecruiterQuestionData {
  question: string;
  context: string;
  recruiter_name?: string;
}

export interface PortfolioSummaryData {
  total_projects: number;
  total_experience: number;
  total_skills: number;
  total_project_summaries: number;
  total_code_snippets: number;
  total_cv_downloads: number;
  has_personal_info: boolean;
  last_updated: string;
  portfolio_completeness: {
    projects: boolean;
    experience: boolean;
    skills: boolean;
    personal_info: boolean;
  };
}

// Tool Response Status
export interface ToolResponseStatus {
  status: 'success' | 'error';
  message?: string;
}

// Specific Tool Response Interfaces
export interface ProjectsToolResponse extends ToolResponseStatus {
  projects?: ProjectData[];
  total_count: number;
  filter_applied: boolean;
  filter_value?: string;
}

export interface ExperienceToolResponse extends ToolResponseStatus {
  experience?: ExperienceData[];
  total_count: number;
  filter_applied: boolean;
  filter_value?: string;
}

export interface SkillsToolResponse extends ToolResponseStatus {
  skills?: SkillData[] | Record<string, SkillData[]>;
  total_count: number;
  filter_applied: boolean;
  filter_value?: string;
  grouped: boolean;
}

export interface PersonalInfoToolResponse extends ToolResponseStatus {
  personal_info?: PersonalInfoData;
  info_type: string;
}

export interface CVDownloadToolResponse extends ToolResponseStatus {
  cv_download?: CVDownloadData;
}

export interface CodeSnippetToolResponse extends ToolResponseStatus {
  code_snippet?: CodeSnippetData;
  project_name: string;
  topic: string;
}

export interface ProjectSummaryToolResponse extends ToolResponseStatus {
  project_summary?: ProjectSummaryData;
  project_name: string;
}

export interface RecruiterQuestionToolResponse extends ToolResponseStatus {
  question: string;
  context: string;
  recruiter_name?: string;
}

export interface PortfolioSummaryToolResponse extends ToolResponseStatus {
  portfolio_summary?: PortfolioSummaryData;
} 

// CV Preview Data Structure
export interface CVPreviewData {
  name: string;
  title: string;
  email?: string;
  phone?: string;
  website?: string;
  github?: string;
  linkedin?: string;
  bio?: string;
  experience?: Array<{
    role: string;
    company: string;
    start_date: string;
    end_date?: string;
    description: string;
  }>;
  skills?: Array<{
    name: string;
    level: number;
  }>;
  projects?: Array<{
    name: string;
    description: string;
    url?: string;
    tech_stack?: string[];
  }>;
}

// CV Preview Tool Response
export interface CVPreviewToolResponse extends ToolResponseStatus {
  cv_preview?: CVPreviewData;
}

// Complete CV Data Structure
export interface CVData {
  id?: string;
  personal_info?: {
    name: string;
    title: string;
    email?: string;
    phone?: string;
    website?: string;
    github?: string;
    linkedin?: string;
    bio?: string;
    location?: string;
  };
  experience?: Array<{
    role: string;
    company: string;
    start_date: string;
    end_date?: string;
    description: string;
    technologies?: string[];
  }>;
  skills?: {
    technical?: Array<{
      name: string;
      level: number;
      category?: string;
    }>;
    soft?: Array<{
      name: string;
      level: number;
    }>;
  };
  projects?: Array<{
    name: string;
    description: string;
    url?: string;
    tech_stack?: string[];
    start_date?: string;
    end_date?: string;
  }>;
  education?: Array<{
    degree: string;
    institution: string;
    start_date: string;
    end_date?: string;
    description?: string;
  }>;
  languages?: Array<{
    name: string;
    level: string;
  }>;
}

// Complete CV Tool Response
export interface CVToolResponse extends ToolResponseStatus {
  cv?: CVData;
} 