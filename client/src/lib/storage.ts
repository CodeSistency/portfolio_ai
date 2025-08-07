import { ChatMessage, ChatSession } from '@/types/api';

const STORAGE_KEYS = {
  CHAT_SESSIONS: 'chatbot_sessions',
  CURRENT_SESSION: 'chatbot_current_session',
  SETTINGS: 'chatbot_settings',
} as const;

export interface ChatSettings {
  theme: 'light' | 'dark';
  autoScroll: boolean;
  soundEnabled: boolean;
}

// Helper function to check if we're in a browser environment
const isBrowser = () => typeof window !== 'undefined' && typeof localStorage !== 'undefined';

export class ChatStorage {
  // Chat Sessions Management
  static getChatSessions(): ChatSession[] {
    if (!isBrowser()) return [];
    
    try {
      const sessions = localStorage.getItem(STORAGE_KEYS.CHAT_SESSIONS);
      if (!sessions) return [];
      
      const parsedSessions = JSON.parse(sessions);
      
      // Convert string dates back to Date objects
      return parsedSessions.map((session: any) => ({
        ...session,
        createdAt: new Date(session.createdAt),
        messages: session.messages.map((message: any) => ({
          ...message,
          timestamp: new Date(message.timestamp),
        })),
      }));
    } catch (error) {
      console.error('Error reading chat sessions from localStorage:', error);
      return [];
    }
  }

  static saveChatSessions(sessions: ChatSession[]): void {
    if (!isBrowser()) return;
    
    try {
      // Convert Date objects to strings for localStorage
      const serializedSessions = sessions.map(session => ({
        ...session,
        createdAt: session.createdAt.toISOString(),
        messages: session.messages.map(message => ({
          ...message,
          timestamp: message.timestamp.toISOString(),
        })),
      }));
      
      localStorage.setItem(STORAGE_KEYS.CHAT_SESSIONS, JSON.stringify(serializedSessions));
    } catch (error) {
      console.error('Error saving chat sessions to localStorage:', error);
    }
  }

  static addChatSession(session: ChatSession): void {
    if (!isBrowser()) return;
    
    const sessions = this.getChatSessions();
    sessions.unshift(session); // Add to beginning
    this.saveChatSessions(sessions);
  }

  static updateChatSession(sessionId: string, messages: ChatMessage[]): void {
    if (!isBrowser()) return;
    
    const sessions = this.getChatSessions();
    const sessionIndex = sessions.findIndex(s => s.id === sessionId);
    
    if (sessionIndex !== -1) {
      sessions[sessionIndex].messages = messages;
      this.saveChatSessions(sessions);
    }
  }

  static deleteChatSession(sessionId: string): void {
    if (!isBrowser()) return;
    
    const sessions = this.getChatSessions();
    const filteredSessions = sessions.filter(s => s.id !== sessionId);
    this.saveChatSessions(filteredSessions);
  }

  static getChatSession(sessionId: string): ChatSession | null {
    if (!isBrowser()) return null;
    
    const sessions = this.getChatSessions();
    return sessions.find(s => s.id === sessionId) || null;
  }

  // Current Session Management
  static getCurrentSession(): ChatSession | null {
    if (!isBrowser()) return null;
    
    try {
      const session = localStorage.getItem(STORAGE_KEYS.CURRENT_SESSION);
      if (!session) return null;
      
      const parsedSession = JSON.parse(session);
      
      // Convert string dates back to Date objects
      return {
        ...parsedSession,
        createdAt: new Date(parsedSession.createdAt),
        messages: parsedSession.messages.map((message: any) => ({
          ...message,
          timestamp: new Date(message.timestamp),
        })),
      };
    } catch (error) {
      console.error('Error reading current session from localStorage:', error);
      return null;
    }
  }

  static setCurrentSession(session: ChatSession | null): void {
    if (!isBrowser()) return;
    
    try {
      if (session) {
        // Convert Date objects to strings for localStorage
        const serializedSession = {
          ...session,
          createdAt: session.createdAt.toISOString(),
          messages: session.messages.map(message => ({
            ...message,
            timestamp: message.timestamp.toISOString(),
          })),
        };
        localStorage.setItem(STORAGE_KEYS.CURRENT_SESSION, JSON.stringify(serializedSession));
      } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION);
      }
    } catch (error) {
      console.error('Error saving current session to localStorage:', error);
    }
  }

  // Settings Management
  static getSettings(): ChatSettings {
    if (!isBrowser()) {
      return {
        theme: 'light',
        autoScroll: true,
        soundEnabled: false,
      };
    }
    
    try {
      const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return settings ? JSON.parse(settings) : {
        theme: 'light',
        autoScroll: true,
        soundEnabled: false,
      };
    } catch (error) {
      console.error('Error reading settings from localStorage:', error);
      return {
        theme: 'light',
        autoScroll: true,
        soundEnabled: false,
      };
    }
  }

  static saveSettings(settings: ChatSettings): void {
    if (!isBrowser()) return;
    
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings to localStorage:', error);
    }
  }

  // Utility functions
  static clearAllData(): void {
    if (!isBrowser()) return;
    
    try {
      localStorage.removeItem(STORAGE_KEYS.CHAT_SESSIONS);
      localStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION);
      localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }

  static getStorageSize(): number {
    if (!isBrowser()) return 0;
    
    try {
      let totalSize = 0;
      for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          totalSize += localStorage[key].length;
        }
      }
      return totalSize;
    } catch (error) {
      console.error('Error calculating storage size:', error);
      return 0;
    }
  }

  // Auto-cleanup old sessions (keep only last 50 sessions)
  static cleanupOldSessions(): void {
    if (!isBrowser()) return;
    
    const sessions = this.getChatSessions();
    if (sessions.length > 50) {
      const sortedSessions = sessions.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      this.saveChatSessions(sortedSessions.slice(0, 50));
    }
  }
} 

// Detailed View Settings
export const DetailedViewStorage = {
  getDetailedView: (): boolean => {
    if (typeof window === 'undefined') return false;
    try {
      const stored = localStorage.getItem('detailed-view');
      return stored ? JSON.parse(stored) : false;
    } catch (error) {
      console.error('Error reading detailed view setting:', error);
      return false;
    }
  },

  setDetailedView: (enabled: boolean): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('detailed-view', JSON.stringify(enabled));
    } catch (error) {
      console.error('Error saving detailed view setting:', error);
    }
  },

  toggleDetailedView: (): boolean => {
    const current = DetailedViewStorage.getDetailedView();
    const newValue = !current;
    DetailedViewStorage.setDetailedView(newValue);
    return newValue;
  }
}; 