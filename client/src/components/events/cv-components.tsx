'use client';
import { ParsedEvent, CVData } from '@/types/events';
import { 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Github, 
  Linkedin, 
  MapPin, 
  Briefcase, 
  Calendar, 
  Code, 
  GraduationCap, 
  Languages,
  ChevronDown, 
  ChevronUp,
  ExternalLink,
  Star
} from 'lucide-react';
import { useState } from 'react';

const ExpandableSection: React.FC<{
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  icon: React.ReactNode;
}> = ({ title, children, defaultExpanded = false, icon }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full bg-gray-50 hover:bg-gray-100 px-4 py-3 flex items-center justify-between text-left transition-colors"
      >
        <div className="flex items-center gap-3">
          {icon}
          <span className="font-semibold text-gray-900">{title}</span>
        </div>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isExpanded && (
        <div className="p-4 bg-white">
          {children}
        </div>
      )}
    </div>
  );
};

const SkillLevel: React.FC<{ level: number }> = ({ level }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Star
        key={i}
        className={`h-4 w-4 ${i <= level ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
      />
    );
  }
  return <div className="flex gap-1">{stars}</div>;
};

export const CVComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.cv) return null;

  const cv: CVData = toolData.cv;

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-4">
          <User className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-blue-900">Complete CV Information</h3>
        </div>
        
        <div className="space-y-4">
          {/* Personal Information */}
          {cv.personal_info && (
            <ExpandableSection
              title="Personal Information"
              icon={<User className="h-5 w-5 text-blue-600" />}
              defaultExpanded={true}
            >
              <div className="space-y-3">
                <div className="text-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{cv.personal_info.name}</h2>
                  <p className="text-lg text-gray-600">{cv.personal_info.title}</p>
                  {cv.personal_info.bio && (
                    <p className="text-sm text-gray-600 mt-2">{cv.personal_info.bio}</p>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {cv.personal_info.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">{cv.personal_info.email}</span>
                    </div>
                  )}
                  {cv.personal_info.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">{cv.personal_info.phone}</span>
                    </div>
                  )}
                  {cv.personal_info.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">{cv.personal_info.location}</span>
                    </div>
                  )}
                  {cv.personal_info.website && (
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-gray-500" />
                      <a href={cv.personal_info.website} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                        {cv.personal_info.website}
                      </a>
                    </div>
                  )}
                  {cv.personal_info.github && (
                    <div className="flex items-center gap-2">
                      <Github className="h-4 w-4 text-gray-500" />
                      <a href={cv.personal_info.github} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                        GitHub
                      </a>
                    </div>
                  )}
                  {cv.personal_info.linkedin && (
                    <div className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-gray-500" />
                      <a href={cv.personal_info.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                        LinkedIn
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </ExpandableSection>
          )}

          {/* Experience */}
          {cv.experience && cv.experience.length > 0 && (
            <ExpandableSection
              title={`Experience (${cv.experience.length})`}
              icon={<Briefcase className="h-5 w-5 text-green-600" />}
              defaultExpanded={true}
            >
              <div className="space-y-4">
                {cv.experience.map((exp, index) => (
                  <div key={index} className="border-l-4 border-green-500 pl-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900">{exp.role}</h4>
                        <p className="text-sm text-gray-600">{exp.company}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Calendar className="h-3 w-3" />
                          <span>{exp.start_date}</span>
                          {exp.end_date && (
                            <>
                              <span>-</span>
                              <span>{exp.end_date}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{exp.description}</p>
                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {exp.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ExpandableSection>
          )}

          {/* Skills */}
          {cv.skills && (
            <ExpandableSection
              title="Skills"
              icon={<Code className="h-5 w-5 text-purple-600" />}
              defaultExpanded={true}
            >
              <div className="space-y-4">
                {cv.skills.technical && cv.skills.technical.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Technical Skills</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {cv.skills.technical.map((skill, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <SkillLevel level={skill.level} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {cv.skills.soft && cv.skills.soft.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Soft Skills</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {cv.skills.soft.map((skill, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <SkillLevel level={skill.level} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ExpandableSection>
          )}

          {/* Projects */}
          {cv.projects && cv.projects.length > 0 && (
            <ExpandableSection
              title={`Projects (${cv.projects.length})`}
              icon={<Code className="h-5 w-5 text-orange-600" />}
              defaultExpanded={true}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cv.projects.map((project, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{project.name}</h4>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 mb-3">{project.description}</p>
                    {project.tech_stack && project.tech_stack.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {project.tech_stack.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-orange-100 text-xs text-orange-700 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ExpandableSection>
          )}

          {/* Education */}
          {cv.education && cv.education.length > 0 && (
            <ExpandableSection
              title={`Education (${cv.education.length})`}
              icon={<GraduationCap className="h-5 w-5 text-indigo-600" />}
              defaultExpanded={true}
            >
              <div className="space-y-4">
                {cv.education.map((edu, index) => (
                  <div key={index} className="border-l-4 border-indigo-500 pl-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900">{edu.degree}</h4>
                        <p className="text-sm text-gray-600">{edu.institution}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Calendar className="h-3 w-3" />
                          <span>{edu.start_date}</span>
                          {edu.end_date && (
                            <>
                              <span>-</span>
                              <span>{edu.end_date}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    {edu.description && (
                      <p className="text-sm text-gray-700">{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </ExpandableSection>
          )}

          {/* Languages */}
          {cv.languages && cv.languages.length > 0 && (
            <ExpandableSection
              title={`Languages (${cv.languages.length})`}
              icon={<Languages className="h-5 w-5 text-teal-600" />}
              defaultExpanded={true}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {cv.languages.map((lang, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-sm text-gray-600">{lang.level}</span>
                  </div>
                ))}
              </div>
            </ExpandableSection>
          )}
        </div>
      </div>
    </div>
  );
}; 