import axios from 'axios';
import {
  CreateSessionRequest,
  CreateSessionResponse,
  RunRequest,
  RunResponse,
  ErrorResponse,
  ChatMessage,
  MessageContent,
  MessagePart,
  ChatEvent
} from '@/types/api';
import { EventParser } from './event-parser';
import { ParsedEvent } from '@/types/events';

// Use local API routes instead of direct backend calls
const API_BASE_URL = '/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API Service Class
export class ChatbotAPI {
  private appName: string | null = null;
  private userId: string | null = null;
  private sessionId: string | null = null;

  // Initialize the chatbot by getting available apps and selecting the first one
  async initialize(): Promise<{ appName: string; userId: string }> {
    try {
      // Get available apps from local API route
      const appsResponse = await api.get<string[]>('/list-apps');
      const apps = appsResponse.data;
      
      if (!apps || apps.length === 0) {
        throw new Error('No available apps found');
      }

      // Select the first app automatically
      this.appName = apps[0];
      
      // Generate a unique user ID (you might want to use a real user ID from your auth system)
      this.userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      return { appName: this.appName, userId: this.userId };
    } catch (error) {
      console.error('Failed to initialize chatbot:', error);
      throw error;
    }
  }

  // Restore session state from saved data
  restoreSession(appName: string, userId: string, sessionId: string): void {
    this.appName = appName;
    this.userId = userId;
    this.sessionId = sessionId;
  }

  // Validate if a session exists on the backend
  async validateSession(): Promise<boolean> {
    if (!this.appName || !this.userId || !this.sessionId) {
      console.log('Cannot validate session - missing data:', {
        appName: this.appName,
        userId: this.userId,
        sessionId: this.sessionId
      });
      return false;
    }

    try {
      console.log('Validating session:', {
        appName: this.appName,
        userId: this.userId,
        sessionId: this.sessionId
      });

      const response = await api.post('/sessions/validate', {
        appName: this.appName,
        userId: this.userId,
        sessionId: this.sessionId
      });

      const exists = response.data.exists;
      console.log('Session validation result:', exists);
      return exists;
    } catch (error) {
      console.error('Failed to validate session:', error);
      return false;
    }
  }

  // Ensure session exists, create if it doesn't
  async ensureSession(): Promise<string> {
    if (!this.appName || !this.userId) {
      throw new Error('Chatbot not initialized. Call initialize() first.');
    }

    console.log('ensureSession called with current state:', {
      appName: this.appName,
      userId: this.userId,
      sessionId: this.sessionId
    });

    // If we have a session ID, validate it
    if (this.sessionId) {
      const isValid = await this.validateSession();
      if (isValid) {
        console.log('Using existing session:', this.sessionId);
        return this.sessionId;
      }
    }

    // Session doesn't exist or is invalid, create a new one
    console.log('Session not found or invalid, creating new session...');
    const newSessionId = await this.createSession();
    console.log('New session created, sessionId now:', this.sessionId);
    return this.sessionId!;
  }

  // Create a new session
  async createSession(): Promise<string> {
    if (!this.appName || !this.userId) {
      throw new Error('Chatbot not initialized. Call initialize() first.');
    }

    try {
      const requestBody: CreateSessionRequest = {
        state: {},
        events: []
      };

      const response = await api.post<CreateSessionResponse>(
        '/sessions',
        {
          appName: this.appName,
          userId: this.userId,
          sessionData: requestBody
        }
      );

      // The backend returns 'id' not 'sessionId'
      this.sessionId = response.data.id;
      console.log('Session created successfully:', {
        appName: this.appName,
        userId: this.userId,
        sessionId: this.sessionId
      });
      return this.sessionId;
    } catch (error) {
      console.error('Failed to create session:', error);
      throw error;
    }
  }

  // Send a message and get response
  async sendMessage(message: string, streaming: boolean = false): Promise<RunResponse> {
    if (!this.appName || !this.userId) {
      throw new Error('Chatbot not initialized. Call initialize() first.');
    }

    // Ensure we have a valid session
    const sessionId = await this.ensureSession();
    
    if (!sessionId) {
      throw new Error('Failed to create or validate session');
    }

    console.log('Current session state before sending message:', {
      appName: this.appName,
      userId: this.userId,
      sessionId: sessionId
    });

    try {
      const messageContent: MessageContent = {
        parts: [
          {
            text: message
          }
        ],
        role: 'user'
      };

      const requestBody: RunRequest = {
        appName: this.appName,
        userId: this.userId,
        sessionId: sessionId,
        newMessage: messageContent,
        streaming
      };

      console.log('Sending message with request body:', requestBody);

      const endpoint = streaming ? '/run-sse' : '/run';
      const response = await api.post<RunResponse>(endpoint, requestBody);
      
      return response.data;
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  }

  // Send message with streaming support
  async sendMessageStream(message: string, onChunk: (chunk: any) => void): Promise<void> {
    if (!this.appName || !this.userId) {
      throw new Error('Chatbot not initialized. Call initialize() first.');
    }

    // Ensure we have a valid session
    const sessionId = await this.ensureSession();
    
    if (!sessionId) {
      throw new Error('Failed to create or validate session');
    }

    try {
      const messageContent: MessageContent = {
        parts: [
          {
            text: message
          }
        ],
        role: 'user'
      };

      const requestBody: RunRequest = {
        appName: this.appName,
        userId: this.userId,
        sessionId: sessionId,
        newMessage: messageContent,
        streaming: true
      };

      const response = await fetch(`${API_BASE_URL}/run-sse`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body reader available');
      }

      const decoder = new TextDecoder();
      
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data !== '[DONE]') {
              try {
                const parsed = JSON.parse(data);
                onChunk(parsed);
              } catch (e) {
                console.warn('Failed to parse SSE chunk:', e);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('Failed to send streaming message:', error);
      throw error;
    }
  }

  // Get current session info
  getSessionInfo() {
    return {
      appName: this.appName,
      userId: this.userId,
      sessionId: this.sessionId
    };
  }

  // Reset session
  resetSession() {
    this.sessionId = null;
  }

  // Check if session is initialized
  isSessionInitialized(): boolean {
    return !!(this.appName && this.userId && this.sessionId);
  }
}

// Enhanced utility function to extract text content from API response
export function extractTextFromResponse(response: RunResponse): string {
  // Convert RunResponse to array of ChatEvent
  const events: ChatEvent[] = [];
  
  if (response && typeof response === 'object' && response.length > 0) {
    for (let i = 0; i < response.length; i++) {
      if (response[i]) {
        events.push(response[i]);
      }
    }
  }
  
  if (events.length === 0) {
    return '';
  }

  // Use the new EventParser to extract summary
  return EventParser.extractSummary(events);
}

// Enhanced utility function to convert API response to ChatMessage with events
export function convertResponseToChatMessage(response: RunResponse): ChatMessage {
  // Convert RunResponse to array of ChatEvent
  const events: ChatEvent[] = [];
  
  if (response && typeof response === 'object' && response.length > 0) {
    for (let i = 0; i < response.length; i++) {
      if (response[i]) {
        events.push(response[i]);
      }
    }
  }
  
  const content = extractTextFromResponse(response);
  const parsedEvents = EventParser.parseEvents(events);
  
  return {
    id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    content,
    role: 'assistant',
    timestamp: new Date(),
    events: events, // Store the original events for rich display
  };
}

// Create a singleton instance
export const chatbotAPI = new ChatbotAPI(); 