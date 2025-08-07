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

// Import state update component
import { StateUpdateComponent } from './state-update-component';

// Default component for unhandled event types
const DefaultEventComponent: React.FC<{ event: ParsedEvent }> = ({ event }) => {
  const availableToolTypes = EventComponentFactory.getAvailableToolTypes();
  const isToolTypeValid = event.toolType ? availableToolTypes.includes(event.toolType as any) : false;
  
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
        <span className="text-sm font-medium text-gray-700">Event Type: {event.type}</span>
        {event.toolType && (
          <span className={`text-sm ${isToolTypeValid ? 'text-green-600' : 'text-red-600'}`}>
            Tool: {event.toolType} {isToolTypeValid ? '✅' : '❌'}
          </span>
        )}
      </div>
      
      {event.toolType && !isToolTypeValid && (
        <div className="text-xs text-red-600 mb-2 bg-red-50 p-2 rounded">
          <strong>❌ Tool Type Not Found!</strong> The tool type "{event.toolType}" is not in the available types.
        </div>
      )}
      
      <div className="text-xs text-gray-600 mb-2">
        <strong>Available Event Types:</strong> {EventComponentFactory.getAvailableEventTypes().join(', ')}
      </div>
      <div className="text-xs text-gray-600 mb-2">
        <strong>Available Tool Types:</strong> {availableToolTypes.join(', ')}
      </div>
      <pre className="text-xs text-gray-600 overflow-x-auto">
        {JSON.stringify(event.data, null, 2)}
      </pre>
      
    </div>
  );
};

export class EventComponentFactory {
  // Map for general event types
  private static eventComponentMap: Record<EventType, React.ComponentType<any>> = {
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

  // Map for specific tool response types
  private static toolComponentMap: Record<ToolResponseType, React.ComponentType<any>> = {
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

  static createComponent(event: ParsedEvent): React.ReactElement {
    console.log('Creating component for event:', event);
    console.log('Event type:', typeof event);
    console.log('Event keys:', Object.keys(event));
    console.log('Event details:', {
      type: event.type,
      toolType: event.toolType,
      data: event.data,
      availableToolTypes: EventComponentFactory.getAvailableToolTypes(),
      isToolTypeValid: event.toolType ? EventComponentFactory.getAvailableToolTypes().includes(event.toolType as any) : false
    });
    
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
      const ToolComponent = EventComponentFactory.toolComponentMap[event.toolType];
      console.log('Looking for tool component:', event.toolType, 'Found:', !!ToolComponent);
      if (ToolComponent && ToolComponent !== DefaultEventComponent) {
        console.log('Using specialized tool component');
        return <ToolComponent event={event} />;
      }
    }
    
    // Fall back to the general event type component
    const EventComponent = EventComponentFactory.eventComponentMap[event.type];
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
    return Object.keys(EventComponentFactory.eventComponentMap) as EventType[];
  }

  // Helper method to get available tool types
  static getAvailableToolTypes(): ToolResponseType[] {
    return Object.keys(EventComponentFactory.toolComponentMap) as ToolResponseType[];
  }

  // Helper method to check if a tool type has a specialized component
  static hasSpecializedComponent(toolType: ToolResponseType): boolean {
    const component = EventComponentFactory.toolComponentMap[toolType];
    return component !== undefined && component !== DefaultEventComponent;
  }
} 