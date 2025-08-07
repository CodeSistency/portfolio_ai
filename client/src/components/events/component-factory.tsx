'use client';
import React from 'react';
import { ParsedEvent, EventType, ToolResponseType } from '@/types/events';

// Import all event components
import { ToolCallComponent } from './tool-call-component';
import { ToolResponseComponent } from './tool-response-component';
import { TextResponseComponent } from './text-response-component';
import { ErrorResponseComponent } from './error-response-component';
import { 
  SimpleTextResponse, 
  SimpleStateUpdate, 
  SimpleToolCall, 
  SimpleToolResponse, 
  SimpleProjectsComponent, 
  SimpleCVDownload 
} from './simple-view-components';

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

// Import state update component
import { StateUpdateComponent } from './state-update-component';

// Default component for unhandled event types
const DefaultEventComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const availableToolTypes = EventComponentFactory.getAvailableToolTypes();
  const isToolTypeValid = event.toolType ? availableToolTypes.includes(event.toolType as any) : false;
  
  return (
    <div className="glass-event border border-white/8 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
        <span className="text-sm font-medium text-white/70">Event Type: {event.type}</span>
        {event.toolType && (
          <span className={`text-sm ${isToolTypeValid ? 'text-green-400' : 'text-red-400'}`}>
            Tool: {event.toolType} {isToolTypeValid ? '✅' : '❌'}
          </span>
        )}
      </div>
      
      {event.toolType && !isToolTypeValid && (
        <div className="text-xs text-red-300 mb-2 glass-event p-2 rounded">
          <strong>❌ Tool Type Not Found!</strong> The tool type "{event.toolType}" is not in the available types.
        </div>
      )}
      
      <div className="text-xs text-white/50 mb-2">
        <strong>Available Event Types:</strong> {EventComponentFactory.getAvailableEventTypes().join(', ')}
      </div>
      <div className="text-xs text-white/50 mb-2">
        <strong>Available Tool Types:</strong> {availableToolTypes.join(', ')}
      </div>
      <pre className="text-xs text-white/60 overflow-x-auto">
        {JSON.stringify(event.data, null, 2)}
      </pre>
      
    </div>
  );
};

export class EventComponentFactory {
  // Map for detailed view components
  private static detailedEventComponentMap: Record<EventType, React.ComponentType<any>> = {
    tool_call: ToolCallComponent,
    tool_response: ToolResponseComponent,
    text_response: TextResponseComponent,
    error_response: ErrorResponseComponent,
    state_update: StateUpdateComponent,
    portfolio_data: DefaultEventComponent, // TODO: Implement portfolio data component
    cv_download: CVDownloadComponent,
    code_snippet: CodeSnippetComponent,
    project_summary: ProjectSummaryComponent,
    recruiter_question: RecruiterQuestionComponent
  };

  // Map for simple view components
  // private static simpleEventComponentMap: Record<EventType, React.ComponentType<any>> = {
  //   tool_call: SimpleToolCall,
  //   tool_response: SimpleToolResponse,
  //   text_response: SimpleTextResponse,
  //   error_response: ErrorResponseComponent, // Keep error component for both views
  //   state_update: SimpleStateUpdate,
  //   portfolio_data: DefaultEventComponent,
  //   cv_download: SimpleCVDownload,
  //   code_snippet: CodeSnippetComponent,
  //   project_summary: ProjectSummaryComponent,
  //   recruiter_question: RecruiterQuestionComponent
  // };
  private static simpleEventComponentMap: Record<EventType, React.ComponentType<any>> = {
    tool_call: ToolCallComponent,
    tool_response: ToolResponseComponent,
    text_response: SimpleTextResponse,
    error_response: ErrorResponseComponent, // Keep error component for both views
    state_update: SimpleStateUpdate,
    portfolio_data: DefaultEventComponent,
    cv_download: SimpleCVDownload,
    code_snippet: CodeSnippetComponent,
    project_summary: ProjectSummaryComponent,
    recruiter_question: RecruiterQuestionComponent
  };

  // Map for specific tool response types (detailed view)
  private static detailedToolComponentMap: Record<ToolResponseType, React.ComponentType<any>> = {
    get_projects: ProjectsComponent,
    get_experience: ExperienceComponent,
    get_skills: SkillsComponent,
    get_personal_info: PersonalInfoComponent,
    download_cv: CVDownloadComponent,
    cv_preview: CVPreviewComponent,
    get_cv: CVComponent,
    summarize_project: ProjectSummaryComponent,
    show_code_snippet: CodeSnippetComponent,
    ask_recruiter_question: RecruiterQuestionComponent,
    add_project: AddProjectComponent,
    add_experience: AddExperienceComponent,
    add_skill: AddSkillComponent,
    update_personal_info: UpdatePersonalInfoComponent,
    get_portfolio_summary: DefaultEventComponent // TODO: Implement portfolio summary component
  };

  // Map for specific tool response types (simple view)
  // private static simpleToolComponentMap: Record<ToolResponseType, React.ComponentType<any>> = {
  //   get_projects: SimpleProjectsComponent,
  //   get_experience: ExperienceComponent, // Keep detailed for experience
  //   get_skills: SkillsComponent, // Keep detailed for skills
  //   get_personal_info: PersonalInfoComponent, // Keep detailed for personal info
  //   download_cv: SimpleCVDownload,
  //   cv_preview: CVPreviewComponent,
  //   get_cv: CVComponent,
  //   summarize_project: ProjectSummaryComponent,
  //   show_code_snippet: CodeSnippetComponent,
  //   ask_recruiter_question: RecruiterQuestionComponent,
  //   add_project: AddProjectComponent,
  //   add_experience: AddExperienceComponent,
  //   add_skill: AddSkillComponent,
  //   update_personal_info: UpdatePersonalInfoComponent,
  //   get_portfolio_summary: DefaultEventComponent
  // };
  private static simpleToolComponentMap: Record<ToolResponseType, React.ComponentType<any>> = {
    get_projects: ProjectsComponent,
    get_experience: ExperienceComponent,
    get_skills: SkillsComponent,
    get_personal_info: PersonalInfoComponent,
    download_cv: CVDownloadComponent,
    cv_preview: CVPreviewComponent,
    get_cv: CVComponent,
    summarize_project: ProjectSummaryComponent,
    show_code_snippet: CodeSnippetComponent,
    ask_recruiter_question: RecruiterQuestionComponent,
    add_project: AddProjectComponent,
    add_experience: AddExperienceComponent,
    add_skill: AddSkillComponent,
    update_personal_info: UpdatePersonalInfoComponent,
    get_portfolio_summary: DefaultEventComponent // TODO: Implement portfolio summary component
  };

  // Map for CV preview tool (new tool you mentioned)
  private static cvPreviewComponentMap: Record<string, React.ComponentType<any>> = {
    'cv_preview': CVPreviewComponent
  };

  static createComponent(event: ParsedEvent, isDetailedView: boolean = true, isNewQuery: boolean = false): React.ReactElement {
    console.log('Creating component for event:', event, 'Detailed view:', isDetailedView, 'New query:', isNewQuery);
    
    // Choose the appropriate component map based on view mode
    const eventComponentMap = isDetailedView 
      ? EventComponentFactory.detailedEventComponentMap 
      : EventComponentFactory.simpleEventComponentMap;
    
    const toolComponentMap = isDetailedView 
      ? EventComponentFactory.detailedToolComponentMap 
      : EventComponentFactory.simpleToolComponentMap;
    
    // For tool responses, try to use the specialized tool component first
    if (event.type === 'tool_response' && event.toolType) {
      console.log('Processing tool_response with toolType:', event.toolType);
      
      // Check if it's a CV preview tool
      if (event.toolType === 'cv_preview' || event.toolType.includes('cv_preview')) {
        const CVPreviewComponent = EventComponentFactory.cvPreviewComponentMap['cv_preview'];
        if (CVPreviewComponent) {
          console.log('Using CVPreviewComponent');
          return <CVPreviewComponent event={event} />;
        }
      }
      
      // Check for specialized tool components
      const ToolComponent = toolComponentMap[event.toolType];
      console.log('Looking for tool component:', event.toolType, 'Found:', !!ToolComponent);
      if (ToolComponent && ToolComponent !== DefaultEventComponent) {
        console.log('Using specialized tool component');
        return <ToolComponent event={event} />;
      }
    }
    
    // For tool calls, pass the isNewQuery prop
    if (event.type === 'tool_call') {
      const ToolCallComponent = eventComponentMap[event.type];
      if (ToolCallComponent) {
        console.log('Using ToolCallComponent with isNewQuery:', isNewQuery);
        return <ToolCallComponent event={event} isNewQuery={isNewQuery} />;
      }
    }
    
    // Fall back to the general event type component
    const EventComponent = eventComponentMap[event.type];
    console.log('Looking for event component:', event.type, 'Found:', !!EventComponent);
    if (EventComponent) {
      console.log('Using general event component');
      return <EventComponent event={event} />;
    }
    
    console.log('Using DefaultEventComponent');
    return <DefaultEventComponent event={event} />;
  }

  // Helper method to get available event types
  static getAvailableEventTypes(): EventType[] {
    return Object.keys(EventComponentFactory.detailedEventComponentMap) as EventType[];
  }

  // Helper method to get available tool types
  static getAvailableToolTypes(): ToolResponseType[] {
    return Object.keys(EventComponentFactory.detailedToolComponentMap) as ToolResponseType[];
  }

  // Helper method to check if a tool type has a specialized component
  static hasSpecializedComponent(toolType: ToolResponseType): boolean {
    const component = EventComponentFactory.detailedToolComponentMap[toolType];
    return component !== undefined && component !== DefaultEventComponent;
  }
} 