import { ChatEvent } from '@/types/api';
import { ParsedEvent, EventType, ToolResponseType } from '@/types/events';

export class EventParser {
  static parseEvent(event: ChatEvent): ParsedEvent {
    const eventType = this.determineEventType(event);
    const toolType = this.extractToolType(event);
    const data = this.extractEventData(event, toolType);
    
    return {
      type: eventType,
      toolType,
      data,
      timestamp: event.timestamp,
      id: event.id,
      originalEvent: event
    };
  }

  private static determineEventType(event: ChatEvent): EventType {
    if (event.content?.parts) {
      for (const part of event.content.parts) {
        if (part.functionCall) return 'tool_call';
        if (part.functionResponse) return 'tool_response';
        if (part.text) return 'text_response';
      }
    }
    
    // Check for error responses
    if (event.errorCode || event.errorMessage) {
      return 'error_response';
    }
    
    // Check for state updates
    if (event.actions?.stateDelta) {
      return 'state_update';
    }
    
    return 'text_response';
  }

  private static extractToolType(event: ChatEvent): ToolResponseType | undefined {
    if (event.content?.parts) {
      for (const part of event.content.parts) {
        if (part.functionCall) {
          return part.functionCall.name as ToolResponseType;
        }
        if (part.functionResponse) {
          return part.functionResponse.name as ToolResponseType;
        }
      }
    }
    return undefined;
  }

  private static extractEventData(event: ChatEvent, toolType?: ToolResponseType): any {
    const data: any = {};

    // Determine event type based on content structure
    if (event.content?.parts) {
      for (const part of event.content.parts) {
        if (part.functionCall) {
          data.toolName = part.functionCall.name;
          data.toolArgs = part.functionCall.args;
          break;
        }
        if (part.functionResponse) {
          data.toolData = part.functionResponse.response;
          data.toolName = part.functionResponse.name;
          break;
        }
        if (part.text !== undefined && part.text !== null) {
          data.text = part.text;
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
                case 'get_projects_tool':
                  const projects = event.data.toolData.projects || [];
                  summaries.push(`✅ ${toolName}: Found ${projects.length} project${projects.length !== 1 ? 's' : ''}`);
                  break;
                
                case 'get_experience_tool':
                  const experience = event.data.toolData.experience || [];
                  summaries.push(`✅ ${toolName}: Found ${experience.length} experience entry${experience.length !== 1 ? 'ies' : 'y'}`);
                  break;
                
                case 'get_skills_tool':
                  const skills = event.data.toolData.skills || [];
                  summaries.push(`✅ ${toolName}: Found ${skills.length} skill${skills.length !== 1 ? 's' : ''}`);
                  break;
                
                case 'get_personal_info_tool':
                  summaries.push(`✅ ${toolName}: Retrieved personal information`);
                  break;
                
                case 'download_cv_tool':
                  summaries.push(`✅ ${toolName}: CV ready for download`);
                  break;
                
                                    case 'cv_preview_tool':
                      summaries.push(`✅ ${toolName}: CV preview generated`);
                      break;
                    case 'get_cv_tool':
                      summaries.push(`✅ ${toolName}: Complete CV information retrieved`);
                      break;
                
                case 'summarize_project_tool':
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