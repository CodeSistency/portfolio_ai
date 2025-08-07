'use client';
import { ParsedEvent } from '@/types/events';
import { Download, Code, FileText, MessageSquare, ExternalLink, Eye, File, Calendar, User, Mail, Phone, Globe, Github, Linkedin, ChevronDown, ChevronUp } from 'lucide-react';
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
    <div className="glass-event border border-white/8 rounded-xl overflow-hidden">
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

// CV Download Component
export const CVDownloadComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.cv_download) return null;
  
  const cvDownload = toolData.cv_download;
  
  return (
    <div className="space-y-4">
      <div className="glass-event border border-green-400/20 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <Download className="h-5 w-5 text-green-400" />
          <h3 className="font-semibold text-green-300">CV Download Ready</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <File className="h-4 w-4 text-white/50" />
              <span className="font-medium text-white/90">{cvDownload.filename}</span>
            </div>
            <span className="text-sm text-white/50">{cvDownload.file_size}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-white/60">
            <Calendar className="h-4 w-4" />
            <span>Generated: {cvDownload.generated_at}</span>
          </div>
          
          <div className="flex gap-2">
            <a
              href={cvDownload.download_url}
              download={cvDownload.filename}
              className="inline-flex items-center gap-2 px-4 py-2 glass-button text-white hover:glow-blue"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <button className="inline-flex items-center gap-2 px-4 py-2 glass-button text-white hover:glow-blue">
              <Eye className="h-4 w-4" />
              Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// CV Preview Component (for the new tool you mentioned)
export const CVPreviewComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.cv_preview) return null;
  
  const cvPreview = toolData.cv_preview;
  
  return (
    <div className="space-y-4">
      <ExpandableSection 
        title="CV Preview" 
        icon={<FileText className="h-5 w-5 text-blue-400" />}
        defaultExpanded={true}
      >
        <div className="glass-event border border-white/8 rounded-xl p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">{cvPreview.name}</h1>
            <p className="text-lg text-white/70 mb-4">{cvPreview.title}</p>
            <div className="flex justify-center gap-4 text-sm text-white/60">
              {cvPreview.email && (
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  <span>{cvPreview.email}</span>
                </div>
              )}
              {cvPreview.phone && (
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  <span>{cvPreview.phone}</span>
                </div>
              )}
              {cvPreview.website && (
                <div className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  <a href={cvPreview.website} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                    {cvPreview.website}
                  </a>
                </div>
              )}
            </div>
          </div>
          
          {/* Bio */}
          {cvPreview.bio && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-2">About</h2>
              <p className="text-white/80 leading-relaxed">{cvPreview.bio}</p>
            </div>
          )}
          
          {/* Experience */}
          {cvPreview.experience && cvPreview.experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Experience</h2>
              <div className="space-y-4">
                {cvPreview.experience.map((exp, index) => (
                  <div key={index} className="border-l-4 border-blue-400 pl-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-semibold text-white/90">{exp.role}</h3>
                      <span className="text-sm text-white/50">{exp.start_date} - {exp.end_date || 'Present'}</span>
                    </div>
                    <p className="text-blue-400 font-medium mb-1">{exp.company}</p>
                    <p className="text-white/70 text-sm">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Skills */}
          {cvPreview.skills && cvPreview.skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {cvPreview.skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-400/15 text-blue-300 rounded-full text-sm border border-blue-400/25">
                    {skill.name} ({skill.level}%)
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {/* Projects */}
          {cvPreview.projects && cvPreview.projects.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-3">Projects</h2>
              <div className="space-y-3">
                {cvPreview.projects.map((project, index) => (
                  <div key={index} className="glass-event border border-white/8 rounded-xl p-3">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-white/90">{project.name}</h3>
                      {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="text-gray-700 text-sm mb-2">{project.description}</p>
                    {project.tech_stack && project.tech_stack.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {project.tech_stack.map((tech, techIndex) => (
                          <span key={techIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </ExpandableSection>
    </div>
  );
};

// Code Snippet Component with syntax highlighting
export const CodeSnippetComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.code_snippet) return null;
  
  const codeSnippet = toolData.code_snippet;
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div className="space-y-4">
      <ExpandableSection 
        title={`Code Snippet: ${codeSnippet.filename}`} 
        icon={<Code className="h-5 w-5 text-purple-600" />}
        defaultExpanded={true}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Language: {codeSnippet.language}</span>
            <span>Lines: {codeSnippet.line_count}</span>
          </div>
          
          <div className="bg-gray-900 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800">
              <span className="text-gray-300 text-sm">{codeSnippet.filename}</span>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-gray-400 hover:text-gray-200"
              >
                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </div>
            <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-none' : 'max-h-96'}`}>
              <pre className="p-4 text-gray-100 text-sm overflow-x-auto">
                <code>{codeSnippet.code}</code>
              </pre>
            </div>
          </div>
          
          {codeSnippet.description && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">{codeSnippet.description}</p>
            </div>
          )}
        </div>
      </ExpandableSection>
    </div>
  );
};

// Project Summary Component
export const ProjectSummaryComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.project_summary) return null;
  
  const projectSummary = toolData.project_summary;
  
  return (
    <div className="space-y-4">
      <ExpandableSection 
        title={`Project Summary: ${projectSummary.project_name}`} 
        icon={<FileText className="h-5 w-5 text-green-600" />}
        defaultExpanded={true}
      >
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{projectSummary.project_name}</h3>
            <p className="text-gray-600 text-sm">{projectSummary.description}</p>
          </div>
          
          <div className="space-y-3">
            {projectSummary.key_features && projectSummary.key_features.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Key Features</h4>
                <ul className="space-y-1">
                  {projectSummary.key_features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-green-500 mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {projectSummary.technologies && projectSummary.technologies.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {projectSummary.technologies.map((tech, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {projectSummary.challenges && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Challenges & Solutions</h4>
                <p className="text-sm text-gray-700">{projectSummary.challenges}</p>
              </div>
            )}
            
            {projectSummary.results && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Results & Impact</h4>
                <p className="text-sm text-gray-700">{projectSummary.results}</p>
              </div>
            )}
          </div>
        </div>
      </ExpandableSection>
    </div>
  );
};

// Recruiter Question Component
export const RecruiterQuestionComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.recruiter_question) return null;
  
  const recruiterQuestion = toolData.recruiter_question;
  
  return (
    <div className="space-y-4">
      <ExpandableSection 
        title="Recruiter Q&A" 
        icon={<MessageSquare className="h-5 w-5 text-orange-600" />}
        defaultExpanded={true}
      >
        <div className="space-y-4">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="h-4 w-4 text-orange-600" />
              <h3 className="font-semibold text-orange-900">Question</h3>
            </div>
            <p className="text-orange-800">{recruiterQuestion.question}</p>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <User className="h-4 w-4 text-green-600" />
              <h3 className="font-semibold text-green-900">Answer</h3>
            </div>
            <p className="text-green-800">{recruiterQuestion.answer}</p>
          </div>
          
          {recruiterQuestion.context && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                <strong>Context:</strong> {recruiterQuestion.context}
              </p>
            </div>
          )}
        </div>
      </ExpandableSection>
    </div>
  );
}; 