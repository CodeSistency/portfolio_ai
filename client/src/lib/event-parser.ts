import { ChatEvent } from '@/types/api';
import { ParsedEvent, EventType, ToolResponseType } from '@/types/events';

export class EventParser {
  static parseEvent(event: ChatEvent): ParsedEvent {
    const eventType = this.determineEventType(event);
    const toolType = this.extractToolType(event);
    const data = this.extractEventData(event, toolType);
    
    const parsedEvent = {
      type: eventType,
      toolType,
      data,
      timestamp: event.timestamp,
      id: event.id,
      originalEvent: event
    };
    
    console.log('Parsed event result:', parsedEvent);
    return parsedEvent;
  }

  private static determineEventType(event: ChatEvent): EventType {
    console.log('Determining event type for:', event);
    
    if (event.content?.parts) {
      console.log('Event has content parts:', event.content.parts);
      for (const part of event.content.parts) {
        console.log('Processing part:', part);
        if (part.functionCall) {
          console.log('Found functionCall, returning tool_call');
          return 'tool_call';
        }
        if (part.functionResponse) {
          console.log('Found functionResponse, returning tool_response');
          return 'tool_response';
        }
        if (part.text) {
          // Check if the text contains tool information
          const text = part.text.toLowerCase();
          if (text.includes('get projects tool') || 
              text.includes('get experience tool') ||
              text.includes('get skills tool') ||
              text.includes('found') && (text.includes('project') || text.includes('experience') || text.includes('skill'))) {
            console.log('Text contains tool information, returning tool_response');
            return 'tool_response';
          }
          console.log('Found text, returning text_response');
          return 'text_response';
        }
      }
    }
    
    // Check for error responses
    if (event.errorCode || event.errorMessage) {
      console.log('Found error, returning error_response');
      return 'error_response';
    }
    
    // Check for state updates
    if (event.actions?.stateDelta) {
      console.log('Found stateDelta, returning state_update');
      return 'state_update';
    }
    
    console.log('Defaulting to text_response');
    return 'text_response';
  }

  private static extractToolType(event: ChatEvent): ToolResponseType | undefined {
    console.log('Extracting tool type for event:', event);
    
    if (event.content?.parts) {
      console.log('Event has content parts for tool extraction:', event.content.parts);
      for (const part of event.content.parts) {
        console.log('Processing part for tool extraction:', part);
        if (part.functionCall) {
          console.log('Found functionCall with name:', part.functionCall.name);
          // Convert _tool suffix to match frontend expectations
          const toolName = part.functionCall.name.replace('_tool', '') as ToolResponseType;
          console.log('Converted tool name:', toolName);
          return toolName;
        }
        if (part.functionResponse) {
          console.log('Found functionResponse with name:', part.functionResponse.name);
          // Convert _tool suffix to match frontend expectations
          const toolName = part.functionResponse.name.replace('_tool', '') as ToolResponseType;
          console.log('Converted tool name:', toolName);
          return toolName;
        }
        if (part.text) {
          // Extract tool type from text
          const text = part.text.toLowerCase();
          console.log('Extracting tool type from text:', text);
          
          if (text.includes('get projects tool') || text.includes('found') && text.includes('project')) {
            console.log('Detected get_projects tool');
            return 'get_projects';
          }
          if (text.includes('get experience tool') || text.includes('found') && text.includes('experience')) {
            console.log('Detected get_experience tool');
            return 'get_experience';
          }
          if (text.includes('get skills tool') || text.includes('found') && text.includes('skill')) {
            console.log('Detected get_skills tool');
            return 'get_skills';
          }
          if (text.includes('get personal info tool')) {
            console.log('Detected get_personal_info tool');
            return 'get_personal_info';
          }
          if (text.includes('download cv tool')) {
            console.log('Detected download_cv tool');
            return 'download_cv';
          }
          if (text.includes('summarize project tool')) {
            console.log('Detected summarize_project tool');
            return 'summarize_project';
          }
          if (text.includes('show code snippet tool')) {
            console.log('Detected show_code_snippet tool');
            return 'show_code_snippet';
          }
          if (text.includes('ask recruiter question tool')) {
            console.log('Detected ask_recruiter_question tool');
            return 'ask_recruiter_question';
          }
        }
      }
    }
    console.log('No tool type found');
    return undefined;
  }

  private static extractEventData(event: ChatEvent, toolType?: ToolResponseType): any {
    const data: any = {};
    console.log('Extracting event data for event:', event);

    // Determine event type based on content structure
    if (event.content?.parts) {
      console.log('Processing content parts for data extraction:', event.content.parts);
      for (const part of event.content.parts) {
        console.log('Processing part for data extraction:', part);
        if (part.functionCall) {
          console.log('Found functionCall in part');
          data.toolName = part.functionCall.name.replace('_tool', '');
          data.toolArgs = part.functionCall.args;
          break;
        }
        if (part.functionResponse) {
          console.log('Found functionResponse in part');
          data.toolData = part.functionResponse.response;
          data.toolName = part.functionResponse.name.replace('_tool', '');
          break;
        }
        if (part.text !== undefined && part.text !== null) {
          console.log('Found text in part:', part.text);
          data.text = part.text;
          
          // Try to extract tool data from text
          const text = part.text.toLowerCase();
          if (text.includes('get projects tool') || text.includes('found') && text.includes('project')) {
            // Extract project information from text
            data.toolData = {
              status: 'success',
              projects: [], // We'll need to parse this from the text
              total_count: 0,
              filter_applied: false
            };
            data.toolName = 'get_projects';
          }
          break;
        }
      }
    }
    
    // Handle error responses
    if (event.errorCode || event.errorMessage) {
      data.errorMessage = event.errorMessage;
      data.errorCode = event.errorCode;
    }
    
    // Handle state updates
    if (event.actions?.stateDelta) {
      data.stateDelta = event.actions.stateDelta;
    }



    return data;
  }

  // Parse multiple events and group them logically
  static parseEvents(events: ChatEvent[]): ParsedEvent[] {
    return events.map(event => this.parseEvent(event));
  }

  // Group events by conversation turn
  static groupEventsByTurn(events: ChatEvent[]): ParsedEvent[][] {
    const grouped: ParsedEvent[][] = [];
    let currentGroup: ParsedEvent[] = [];
    let currentInvocationId: string | null = null;

    for (const event of events) {
      const parsedEvent = this.parseEvent(event);
      
      // Start new group if invocation ID changes
      if (event.invocationId !== currentInvocationId) {
        if (currentGroup.length > 0) {
          grouped.push(currentGroup);
        }
        currentGroup = [parsedEvent];
        currentInvocationId = event.invocationId;
      } else {
        currentGroup.push(parsedEvent);
      }
    }

    // Add the last group
    if (currentGroup.length > 0) {
      grouped.push(currentGroup);
    }

    return grouped;
  }

  // Extract human-readable summary from events
  static extractSummary(events: ChatEvent[]): string {
    const parsedEvents = this.parseEvents(events);
    const summaries: string[] = [];



    for (const event of parsedEvents) {
      switch (event.type) {
        case 'tool_call':
          const toolName = event.toolType?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Unknown Tool';
          summaries.push(`🔧 Calling ${toolName}...`);
          break;
        
        case 'tool_response':
          if (event.data.toolData) {
            const status = event.data.toolData.status;
            const message = event.data.toolData.message;
            
            if (status === 'error') {
              summaries.push(`❌ ${event.toolType}: ${message || 'Failed'}`);
            } else if (status === 'success') {
              // Add specific summaries for different tool types
              const toolName = event.toolType?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Tool';
              
              switch (event.toolType) {
                case 'get_projects':
                  const projects = event.data.toolData.projects || [];
                  summaries.push(`✅ ${toolName}: Found ${projects.length} project${projects.length !== 1 ? 's' : ''}`);
                  break;
                
                case 'get_experience':
                  const experience = event.data.toolData.experience || [];
                  summaries.push(`✅ ${toolName}: Found ${experience.length} experience entry${experience.length !== 1 ? 'ies' : 'y'}`);
                  break;
                
                case 'get_skills':
                  const skills = event.data.toolData.skills || [];
                  summaries.push(`✅ ${toolName}: Found ${skills.length} skill${skills.length !== 1 ? 's' : ''}`);
                  break;
                
                case 'get_personal_info':
                  summaries.push(`✅ ${toolName}: Retrieved personal information`);
                  break;
                
                case 'download_cv':
                  summaries.push(`✅ ${toolName}: CV ready for download`);
                  break;
                
                case 'cv_preview':
                  summaries.push(`✅ ${toolName}: CV preview generated`);
                  break;
                case 'get_cv':
                  summaries.push(`✅ ${toolName}: Complete CV information retrieved`);
                  break;
                
                case 'summarize_project':
                  summaries.push(`✅ ${toolName}: Project summary created`);
                  break;
                
                case 'show_code_snippet_tool':
                  summaries.push(`✅ ${toolName}: Code snippet retrieved`);
                  break;
                
                case 'ask_recruiter_question_tool':
                  summaries.push(`✅ ${toolName}: Question and answer prepared`);
                  break;
                
                case 'add_project_tool':
                  summaries.push(`✅ ${toolName}: Project added successfully`);
                  break;
                
                case 'add_experience_tool':
                  summaries.push(`✅ ${toolName}: Experience added successfully`);
                  break;
                
                case 'add_skill_tool':
                  summaries.push(`✅ ${toolName}: Skill added successfully`);
                  break;
                
                case 'update_personal_info_tool':
                  summaries.push(`✅ ${toolName}: Personal information updated`);
                  break;
                
                case 'get_portfolio_summary_tool':
                  summaries.push(`✅ ${toolName}: Portfolio summary generated`);
                  break;
                
                default:
                  summaries.push(`✅ ${toolName}: Completed`);
              }
            } else {
              summaries.push(`⏳ ${event.toolType}: ${message || 'In progress'}`);
            }
          }
          break;
        
        case 'text_response':

          if (event.data && event.data.text && typeof event.data.text === 'string' && event.data.text.trim()) {
            summaries.push(event.data.text);
          }
          break;
        
        case 'error_response':
          summaries.push(`❌ Error: ${event.data.errorMessage || event.data.errorCode || 'Unknown error'}`);
          break;
        
        case 'state_update':
          summaries.push(`📊 State updated`);
          break;
      }
    }
    
    return summaries.join('\n\n');
  }
} 