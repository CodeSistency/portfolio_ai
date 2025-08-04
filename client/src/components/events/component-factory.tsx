'use client';
import React from 'react';
import { ParsedEvent, EventType, ToolResponseType } from '@/types/events';

// Import all event components
import { ToolCallComponent } from './tool-call-component';
import { ToolResponseComponent } from './tool-response-component';
import { TextResponseComponent } from './text-response-component';
import { ErrorResponseComponent } from './error-response-component';

// Import portfolio data components
import { 
  ProjectsComponent, 
  ExperienceComponent, 
  SkillsComponent, 
  PersonalInfoComponent 
} from './portfolio-data-components';

// Import action components
import { 
  CVDownloadComponent, 
  CVPreviewComponent,
  CodeSnippetComponent, 
  ProjectSummaryComponent, 
  RecruiterQuestionComponent 
} from './action-components';

// Import add/update components
import {
  AddProjectComponent,
  AddExperienceComponent,
  AddSkillComponent,
  UpdatePersonalInfoComponent
} from './add-update-components';

// Import CV components
import { CVComponent } from './cv-components';

// Default component for unhandled event types
const DefaultEventComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
    <div className="flex items-center gap-2 mb-2">
      <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
      <span className="text-sm font-medium text-gray-700">Event Type: {event.type}</span>
    </div>
    <pre className="text-xs text-gray-600 overflow-x-auto">
      {JSON.stringify(event.data, null, 2)}
    </pre>
  </div>
);

export class EventComponentFactory {
  // Map for general event types
  private static get eventComponentMap(): Record<EventType, React.ComponentType<any>> {
    return {
      tool_call: ToolCallComponent,
      tool_response: ToolResponseComponent,
      text_response: TextResponseComponent,
      error_response: ErrorResponseComponent,
      state_update: DefaultEventComponent, // TODO: Implement state update component
      portfolio_data: DefaultEventComponent, // TODO: Implement portfolio data component
      cv_download: CVDownloadComponent,
      code_snippet: CodeSnippetComponent,
      project_summary: ProjectSummaryComponent,
      recruiter_question: RecruiterQuestionComponent
    };
  }

  // Map for specific tool response types
  private static get toolComponentMap(): Record<ToolResponseType, React.ComponentType<any>> {
    return {
      get_projects_tool: ProjectsComponent,
      get_experience_tool: ExperienceComponent,
      get_skills_tool: SkillsComponent,
      get_personal_info_tool: PersonalInfoComponent,
      download_cv_tool: CVDownloadComponent,
      cv_preview_tool: CVPreviewComponent,
      get_cv_tool: CVComponent,
      summarize_project_tool: ProjectSummaryComponent,
      show_code_snippet_tool: CodeSnippetComponent,
      ask_recruiter_question_tool: RecruiterQuestionComponent,
      add_project_tool: AddProjectComponent,
      add_experience_tool: AddExperienceComponent,
      add_skill_tool: AddSkillComponent,
      update_personal_info_tool: UpdatePersonalInfoComponent,
      get_portfolio_summary_tool: DefaultEventComponent // TODO: Implement portfolio summary component
    };
  }

  // Map for CV preview tool (new tool you mentioned)
  private static get cvPreviewComponentMap(): Record<string, React.ComponentType<any>> {
    return {
      'cv_preview_tool': CVPreviewComponent
    };
  };

  static createComponent(event: ParsedEvent): React.ReactElement {
    // For tool responses, try to use the specialized tool component first
    if (event.type === 'tool_response' && event.toolType) {
      // Check if it's a CV preview tool
      if (event.toolType === 'cv_preview_tool' || event.toolType.includes('cv_preview')) {
        const CVPreviewComponent = this.cvPreviewComponentMap['cv_preview_tool'];
        if (CVPreviewComponent) {
          return <CVPreviewComponent event={event} />;
        }
      }
      
      // Check for specialized tool components
      const ToolComponent = this.toolComponentMap[event.toolType];
      if (ToolComponent && ToolComponent !== DefaultEventComponent) {
        return <ToolComponent event={event} />;
      }
    }
    
    // Fall back to the general event type component
    const EventComponent = this.eventComponentMap[event.type];
    if (EventComponent) {
      return <EventComponent event={event} />;
    }
    
    return <DefaultEventComponent event={event} />;
  }

  // Helper method to get available event types
  static getAvailableEventTypes(): EventType[] {
    return Object.keys(this.eventComponentMap) as EventType[];
  }

  // Helper method to get available tool types
  static getAvailableToolTypes(): ToolResponseType[] {
    return Object.keys(this.toolComponentMap) as ToolResponseType[];
  }

  // Helper method to check if a tool type has a specialized component
  static hasSpecializedComponent(toolType: ToolResponseType): boolean {
    const component = this.toolComponentMap[toolType];
    return component !== undefined && component !== DefaultEventComponent;
  }
} 