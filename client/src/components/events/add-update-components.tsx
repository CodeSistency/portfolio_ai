'use client';
import { ParsedEvent } from '@/types/events';
import { CheckCircle, Plus, Edit, User, FolderOpen, Briefcase, Code, ChevronDown, ChevronUp } from 'lucide-react';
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
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-semibold text-gray-900">{title}</span>
        </div>
        {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      {isExpanded && (
        <div className="p-4 bg-white">
          {children}
        </div>
      )}
    </div>
  );
};

// Add Project Component
export const AddProjectComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.added_project) return null;
  
  const addedProject = toolData.added_project;
  
  return (
    <div className="space-y-4">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold text-green-900">Project Added Successfully</h3>
        </div>
        
        <ExpandableSection 
          title="Project Details" 
          icon={<FolderOpen className="h-5 w-5 text-blue-600" />}
          defaultExpanded={true}
        >
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{addedProject.name}</h3>
              <p className="text-sm text-gray-600">{addedProject.description}</p>
            </div>
            
            {addedProject.url && (
              <div className="mb-3">
                <span className="text-sm font-medium text-gray-700">URL: </span>
                <a href={addedProject.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm">
                  {addedProject.url}
                </a>
              </div>
            )}
            
            {addedProject.tech_stack && addedProject.tech_stack.length > 0 && (
              <div className="mb-3">
                <span className="text-sm font-medium text-gray-700">Tech Stack: </span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {addedProject.tech_stack.map((tech, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {addedProject.start_date && addedProject.end_date && (
              <div className="text-sm text-gray-600">
                <span className="font-medium">Duration: </span>
                {addedProject.start_date} - {addedProject.end_date}
              </div>
            )}
          </div>
        </ExpandableSection>
      </div>
    </div>
  );
};

// Add Experience Component
export const AddExperienceComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.added_experience) return null;
  
  const addedExperience = toolData.added_experience;
  
  return (
    <div className="space-y-4">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold text-green-900">Experience Added Successfully</h3>
        </div>
        
        <ExpandableSection 
          title="Experience Details" 
          icon={<Briefcase className="h-5 w-5 text-green-600" />}
          defaultExpanded={true}
        >
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{addedExperience.role}</h3>
              <p className="text-blue-600 font-medium mb-2">{addedExperience.company}</p>
              <p className="text-sm text-gray-600">{addedExperience.description}</p>
            </div>
            
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-medium text-gray-700">Duration: </span>
                <span className="text-gray-600">{addedExperience.start_date} - {addedExperience.end_date || 'Present'}</span>
              </div>
              
              {addedExperience.location && (
                <div>
                  <span className="font-medium text-gray-700">Location: </span>
                  <span className="text-gray-600">{addedExperience.location}</span>
                </div>
              )}
            </div>
          </div>
        </ExpandableSection>
      </div>
    </div>
  );
};

// Add Skill Component
export const AddSkillComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.added_skill) return null;
  
  const addedSkill = toolData.added_skill;
  
  return (
    <div className="space-y-4">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold text-green-900">Skill Added Successfully</h3>
        </div>
        
        <ExpandableSection 
          title="Skill Details" 
          icon={<Code className="h-5 w-5 text-purple-600" />}
          defaultExpanded={true}
        >
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{addedSkill.name}</h3>
              <p className="text-sm text-gray-600">{addedSkill.description}</p>
            </div>
            
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-gray-700">Level: </span>
                <span className="text-sm text-gray-600">{addedSkill.level}%</span>
              </div>
              
              <div>
                <span className="text-sm font-medium text-gray-700">Category: </span>
                <span className="text-sm text-gray-600 capitalize">{addedSkill.category}</span>
              </div>
              
              {addedSkill.years_experience && (
                <div>
                  <span className="text-sm font-medium text-gray-700">Years of Experience: </span>
                  <span className="text-sm text-gray-600">{addedSkill.years_experience}</span>
                </div>
              )}
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${addedSkill.level}%` }}
                ></div>
              </div>
            </div>
          </div>
        </ExpandableSection>
      </div>
    </div>
  );
};

// Update Personal Info Component
export const UpdatePersonalInfoComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const toolData = event.data.toolData;
  if (!toolData || toolData.status === 'error' || !toolData.updated_personal_info) return null;
  
  const updatedInfo = toolData.updated_personal_info;
  
  return (
    <div className="space-y-4">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold text-green-900">Personal Information Updated Successfully</h3>
        </div>
        
        <ExpandableSection 
          title="Updated Information" 
          icon={<User className="h-5 w-5 text-blue-600" />}
          defaultExpanded={true}
        >
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="space-y-3">
              {updatedInfo.name && (
                <div>
                  <span className="text-sm font-medium text-gray-700">Name: </span>
                  <span className="text-sm text-gray-900">{updatedInfo.name}</span>
                </div>
              )}
              
              {updatedInfo.title && (
                <div>
                  <span className="text-sm font-medium text-gray-700">Title: </span>
                  <span className="text-sm text-gray-900">{updatedInfo.title}</span>
                </div>
              )}
              
              {updatedInfo.email && (
                <div>
                  <span className="text-sm font-medium text-gray-700">Email: </span>
                  <span className="text-sm text-gray-900">{updatedInfo.email}</span>
                </div>
              )}
              
              {updatedInfo.phone && (
                <div>
                  <span className="text-sm font-medium text-gray-700">Phone: </span>
                  <span className="text-sm text-gray-900">{updatedInfo.phone}</span>
                </div>
              )}
              
              {updatedInfo.website && (
                <div>
                  <span className="text-sm font-medium text-gray-700">Website: </span>
                  <a href={updatedInfo.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm">
                    {updatedInfo.website}
                  </a>
                </div>
              )}
              
              {updatedInfo.github && (
                <div>
                  <span className="text-sm font-medium text-gray-700">GitHub: </span>
                  <a href={updatedInfo.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm">
                    {updatedInfo.github}
                  </a>
                </div>
              )}
              
              {updatedInfo.linkedin && (
                <div>
                  <span className="text-sm font-medium text-gray-700">LinkedIn: </span>
                  <a href={updatedInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-sm">
                    {updatedInfo.linkedin}
                  </a>
                </div>
              )}
              
              {updatedInfo.bio && (
                <div>
                  <span className="text-sm font-medium text-gray-700">Bio: </span>
                  <p className="text-sm text-gray-900 mt-1">{updatedInfo.bio}</p>
                </div>
              )}
            </div>
          </div>
        </ExpandableSection>
      </div>
    </div>
  );
}; 