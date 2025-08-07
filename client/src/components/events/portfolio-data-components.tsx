'use client';
import { ParsedEvent, ProjectData, ExperienceData, SkillData, PersonalInfoData } from '@/types/events';
import { FolderOpen, Briefcase, Code, ExternalLink, Calendar, MapPin, ChevronDown, ChevronUp, User, Mail, Phone, Globe, Github, Linkedin } from 'lucide-react';
import { useState } from 'react';

// Helper component for expandable sections
const ExpandableSection: React.FC<{ 
  title: string; 
  children: React.ReactNode; 
  defaultExpanded?: boolean;
  icon?: React.ReactNode;
}> = ({ title, children, defaultExpanded = false, icon }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  
  return (
    <div className="glass-event rounded-xl overflow-hidden border border-white/8">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 glass-event bg-white/3 hover:bg-white/5 flex items-center justify-between text-left transition-all duration-300"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-semibold text-white/90">{title}</span>
        </div>
        {isExpanded ? <ChevronUp className="h-5 w-5 text-white/50" /> : <ChevronDown className="h-5 w-5 text-white/50" />}
      </button>
      {isExpanded && (
        <div className="p-4 bg-white/3">
          {children}
        </div>
      )}
    </div>
  );
};

// Project Card Component
const ProjectCard: React.FC<{ project: ProjectData }> = ({ project }) => (
  <div className="glass-event p-4 rounded-xl border border-white/8 hover:border-white/15 transition-all duration-300 glass-hover">
    <div className="flex items-start justify-between mb-3">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-white/90 mb-1">{project.name}</h3>
        <p className="text-sm text-white/60 mb-2">{project.description}</p>
      </div>
      {project.url && (
        <a 
          href={project.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 ml-2 transition-colors duration-200"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      )}
    </div>
    
    {project.tech_stack && project.tech_stack.length > 0 && (
      <div className="mb-3">
        <div className="flex flex-wrap gap-1">
          {project.tech_stack.map((tech, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-blue-400/15 text-blue-300 text-xs rounded-full border border-blue-400/25"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    )}
    
    {project.start_date && project.end_date && (
      <div className="text-xs text-white/40">
        {project.start_date} - {project.end_date}
      </div>
    )}
  </div>
);

// Experience Timeline Component
const ExperienceCard: React.FC<{ experience: ExperienceData }> = ({ experience }) => (
  <div className="relative pl-8 pb-6">
    <div className="absolute left-0 top-0 w-3 h-3 bg-blue-400 rounded-full border-2 border-white shadow-sm"></div>
    <div className="glass-event p-4 rounded-xl border border-white/8">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-semibold text-white/90">{experience.role}</h3>
          <p className="text-blue-400 font-medium">{experience.company}</p>
        </div>
        <div className="text-right text-sm text-white/50">
          {experience.start_date} - {experience.end_date || 'Present'}
        </div>
      </div>
      <p className="text-white/60 text-sm mb-2">{experience.description}</p>
      {experience.location && (
        <div className="flex items-center text-xs text-white/40">
          <MapPin className="h-3 w-3 mr-1" />
          {experience.location}
        </div>
      )}
    </div>
  </div>
);

// Skills Group Component
const SkillsGroup: React.FC<{ category: string; skills: SkillData[] }> = ({ category, skills }) => (
      <div className="mb-6">
      <h3 className="text-lg font-semibold text-white/90 mb-3 capitalize">{category}</h3>
      <div className="space-y-3">
        {skills.map((skill, index) => (
          <div key={index} className="glass-event p-3 rounded-xl border border-white/8">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-white/90">{skill.name}</span>
              <span className="text-sm text-white/50">{skill.level}%</span>
            </div>
            <div className="w-full bg-white/8 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
);

// Personal Info Profile Card
const PersonalInfoCard: React.FC<{ personalInfo: PersonalInfoData }> = ({ personalInfo }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-6">
    <div className="flex items-center mb-4">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
        <User className="h-8 w-8 text-blue-600" />
      </div>
      <div>
        <h2 className="text-xl font-bold text-gray-900">{personalInfo.name}</h2>
        <p className="text-gray-600">{personalInfo.title}</p>
      </div>
    </div>
    
    <div className="space-y-3">
      {personalInfo.email && (
        <div className="flex items-center text-sm">
          <Mail className="h-4 w-4 text-gray-400 mr-2" />
          <span className="text-gray-700">{personalInfo.email}</span>
        </div>
      )}
      
      {personalInfo.phone && (
        <div className="flex items-center text-sm">
          <Phone className="h-4 w-4 text-gray-400 mr-2" />
          <span className="text-gray-700">{personalInfo.phone}</span>
        </div>
      )}
      
      {personalInfo.website && (
        <div className="flex items-center text-sm">
          <Globe className="h-4 w-4 text-gray-400 mr-2" />
          <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
            {personalInfo.website}
          </a>
        </div>
      )}
      
      {personalInfo.github && (
        <div className="flex items-center text-sm">
          <Github className="h-4 w-4 text-gray-400 mr-2" />
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
            GitHub Profile
          </a>
        </div>
      )}
      
      {personalInfo.linkedin && (
        <div className="flex items-center text-sm">
          <Linkedin className="h-4 w-4 text-gray-400 mr-2" />
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
            LinkedIn Profile
          </a>
        </div>
      )}
    </div>
    
    {personalInfo.bio && (
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-gray-700 text-sm leading-relaxed">{personalInfo.bio}</p>
      </div>
    )}
  </div>
);

// Projects Component
export const ProjectsComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  
  if (!toolData || toolData.status === 'error') {
    return null;
  }
  
  const projects = toolData.projects || [];
  const filterInfo = toolData.filter_info;
  
  return (
    <div className="space-y-4">
      {filterInfo && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            <strong>Filter:</strong> {filterInfo}
          </p>
        </div>
      )}
      
      <ExpandableSection 
        title={`Projects (${projects.length})`} 
        icon={<FolderOpen className="h-5 w-5 text-blue-600" />}
        defaultExpanded={true}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </ExpandableSection>
    </div>
  );
};

// Experience Component
export const ExperienceComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error') return null;
  
  const experience = toolData.experience || [];
  const filterInfo = toolData.filter_info;
  
  return (
    <div className="space-y-4">
      {filterInfo && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            <strong>Filter:</strong> {filterInfo}
          </p>
        </div>
      )}
      
      <ExpandableSection 
        title={`Experience (${experience.length})`} 
        icon={<Briefcase className="h-5 w-5 text-blue-600" />}
        defaultExpanded={true}
      >
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          <div className="space-y-0">
            {experience.map((exp, index) => (
              <ExperienceCard key={index} experience={exp} />
            ))}
          </div>
        </div>
      </ExpandableSection>
    </div>
  );
};

// Skills Component
export const SkillsComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error') return null;
  
  const skills = toolData.skills || [];
  const filterInfo = toolData.filter_info;
  
  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, SkillData[]>);
  
  return (
    <div className="space-y-4">
      {filterInfo && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            <strong>Filter:</strong> {filterInfo}
          </p>
        </div>
      )}
      
      <ExpandableSection 
        title={`Skills (${skills.length})`} 
        icon={<Code className="h-5 w-5 text-blue-600" />}
        defaultExpanded={true}
      >
        <div className="space-y-6">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <SkillsGroup key={category} category={category} skills={categorySkills} />
          ))}
        </div>
      </ExpandableSection>
    </div>
  );
};

// Personal Info Component
export const PersonalInfoComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error') return null;
  
  const personalInfo = toolData.personal_info;
  if (!personalInfo) return null;
  
  return (
    <div className="space-y-4">
      <ExpandableSection 
        title="Personal Information" 
        icon={<User className="h-5 w-5 text-blue-600" />}
        defaultExpanded={true}
      >
        <PersonalInfoCard personalInfo={personalInfo} />
      </ExpandableSection>
    </div>
  );
}; 